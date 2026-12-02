package com.rakib.reelunestudio

import android.content.Context
import android.content.SharedPreferences
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.launch
import kotlinx.serialization.Serializable
import kotlinx.serialization.decodeFromString
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json
import okhttp3.OkHttpClient
import okhttp3.Request
import java.util.concurrent.TimeUnit
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.encodeToJsonElement
import kotlinx.serialization.json.jsonObject

/** Where the app is. */
sealed interface Page {
    data object Login : Page
    data class Home(val tab: Int = 0) : Page
    data class EditTitle(val id: String?) : Page
    data class EditCategory(val id: String?) : Page
    data class EditBanner(val id: String?) : Page
    data class Control(val section: String) : Page
    data class Tool(val name: String) : Page
    data object Help : Page
}

/** One line of "what changed", kept on this phone. */
@Serializable
data class LogEntry(val at: Long = 0, val text: String = "")

/** A link that didn't answer when checked. */
data class BadLink(val titleId: String, val title: String, val what: String, val url: String, val problem: String)

/** Everything in the backend, as one file. */
@Serializable
data class Backup(
    val app: String = "Reelune Studio backup",
    val exportedAt: Long = 0,
    val config: AppConfig = AppConfig(),
    val categories: List<Category> = emptyList(),
    val titles: List<Title> = emptyList(),
    val banners: List<Banner> = emptyList(),
)

/** Everything Studio shows, and every change it can make. One copy for the whole app. */
object Store {
    lateinit var api: Api
        private set
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main)
    val json = Json { ignoreUnknownKeys = true; coerceInputValues = true; encodeDefaults = true }

    var page by mutableStateOf<Page>(Page.Login)
    private val history = ArrayDeque<Page>()

    var config by mutableStateOf(AppConfig())
        private set
    /** False until the backend has a config document (first run). */
    var hasConfig by mutableStateOf(true)
        private set
    var titles by mutableStateOf(emptyList<Title>())
        private set
    var categories by mutableStateOf(emptyList<Category>())
        private set
    var banners by mutableStateOf(emptyList<Banner>())
        private set

    var loading by mutableStateOf(false)
        private set
    var busy by mutableStateOf(false)
        private set
    var message by mutableStateOf<String?>(null)
    var error by mutableStateOf<String?>(null)
    /** When set, the next message gets an Undo button that runs this. */
    var undo by mutableStateOf<(() -> Unit)?>(null)
    /** A filter the Titles tab opens with (set from the dashboard). */
    var titlesFilter by mutableStateOf("all")

    var activity by mutableStateOf(emptyList<LogEntry>())
        private set
    var notices by mutableStateOf(emptyList<Announcement>())
        private set

    var checking by mutableStateOf(false)
        private set
    var checkDone by mutableStateOf(0)
        private set
    var checkTotal by mutableStateOf(0)
        private set
    /** Null until links were checked once. */
    var badLinks by mutableStateOf<List<BadLink>?>(null)
        private set
    var lastCheck by mutableStateOf(0L)
        private set

    private var prefs: SharedPreferences? = null
    private val http by lazy {
        OkHttpClient.Builder()
            .connectTimeout(10, TimeUnit.SECONDS)
            .readTimeout(10, TimeUnit.SECONDS)
            .callTimeout(20, TimeUnit.SECONDS)
            .followRedirects(true)
            .build()
    }

    fun init(context: Context) {
        if (::api.isInitialized) return
        Look.init(context)
        prefs = context.applicationContext.getSharedPreferences("studio_data", Context.MODE_PRIVATE)
        activity = prefs?.getString("activity", null)?.let { runCatching { json.decodeFromString<List<LogEntry>>(it) }.getOrNull() }.orEmpty()
        notices = prefs?.getString("notices", null)?.let { runCatching { json.decodeFromString<List<Announcement>>(it) }.getOrNull() }.orEmpty()
        api = Api(context.applicationContext)
        if (api.signedIn) {
            page = Page.Home()
            reload()
        }
    }

    // ---------- Moving around ----------

    fun open(p: Page) {
        history.addLast(page)
        page = p
    }

    /** Returns false when there is nowhere to go back to. */
    fun back(): Boolean {
        val prev = history.removeLastOrNull() ?: return false
        page = prev
        return true
    }

    fun goHome(tab: Int) {
        history.clear()
        page = Page.Home(tab)
    }

    // ---------- Reading ----------

    private inline fun <reified T> decode(list: List<JsonObject>): List<T> =
        list.mapNotNull { runCatching { json.decodeFromJsonElement<T>(it) }.getOrNull() }

    fun reload() {
        scope.launch {
            loading = true
            try {
                val cfg = api.get("config/app")
                hasConfig = cfg != null && cfg.keys.any { it != "id" && it != "contentVersion" }
                categories = decode<Category>(api.list("categories")).sortedBy { it.order }
                titles = decode<Title>(api.list("titles")).sortedWith(compareBy<Title> { it.order }.thenByDescending { it.createdAt })
                banners = decode<Banner>(api.list("banners")).sortedBy { it.order }
                val read = cfg?.let { runCatching { json.decodeFromJsonElement<AppConfig>(it) }.getOrNull() } ?: AppConfig()
                val fixed = repair(read)
                config = fixed
                // Studio 1.0 lost the ids inside the setup when saving; put them back once.
                if (hasConfig && fixed != read) runCatching {
                    val c = fixed.copy(contentVersion = System.currentTimeMillis())
                    api.set("config/app", obj(c))
                    config = c
                }
                error = null
            } catch (e: Exception) {
                error = e.message ?: "Could not load."
            }
            loading = false
        }
    }

    /** Gives back ids that Studio 1.0 dropped from bottom tabs and the notice. */
    private fun repair(c: AppConfig): AppConfig {
        var out = c
        if (c.nav.any { it.id.isBlank() }) {
            val used = c.nav.map { it.id }.filter { it.isNotBlank() }.toMutableSet()
            val order = defaultNav.map { it.id }
            out = out.copy(
                nav = c.nav.mapIndexed { i, n ->
                    if (n.id.isNotBlank()) return@mapIndexed n
                    val name = n.label.trim().lowercase()
                    val guess = builtInTabNames.entries.firstOrNull { it.key == name || it.value.lowercase() == name }?.key
                        ?: categories.firstOrNull { it.name.trim().lowercase() == name }?.let { "cat:${it.id}" }
                        ?: order.getOrNull(i)
                    val id = guess?.takeIf { it !in used } ?: order.firstOrNull { it !in used } ?: "cat:${newId()}"
                    used += id
                    n.copy(id = id)
                },
            )
        }
        val a = c.announcement
        if (a.id.isBlank() && (a.title.isNotBlank() || a.message.isNotBlank())) out = out.copy(announcement = a.copy(id = newId()))
        return out
    }

    // ---------- This phone's history ----------

    private fun log(text: String) {
        activity = (listOf(LogEntry(System.currentTimeMillis(), text)) + activity).take(60)
        prefs?.edit()?.putString("activity", json.encodeToString(activity))?.apply()
    }

    fun clearActivity() {
        activity = emptyList()
        prefs?.edit()?.remove("activity")?.apply()
    }

    /** Keeps sent notices, so one can be sent again later. */
    fun rememberNotice(a: Announcement) {
        notices = (listOf(a) + notices.filter { it.title != a.title || it.message != a.message }).take(20)
        prefs?.edit()?.putString("notices", json.encodeToString(notices))?.apply()
    }

    // ---------- Writing ----------

    private fun run(done: String?, after: () -> Unit = {}, block: suspend () -> Unit) {
        if (busy) return
        scope.launch {
            busy = true
            undo = null
            try {
                block()
                if (done != null) {
                    message = done
                    log(done)
                }
                after()
            } catch (e: Exception) {
                error = e.message ?: "Could not save."
            }
            busy = false
        }
    }

    private inline fun <reified T> obj(value: T): JsonObject = json.encodeToJsonElement(value).jsonObject

    fun signIn(project: String, key: String, email: String, password: String) {
        run(null, after = { goHome(0); reload() }) { api.signIn(project, key, email, password) }
    }

    fun signOut() {
        api.signOut()
        titles = emptyList()
        categories = emptyList()
        banners = emptyList()
        history.clear()
        page = Page.Login
    }

    /** Saves the whole app setup (look, navigation, features, update, announcement...). */
    fun saveConfig(newConfig: AppConfig, done: String = "Saved. Apps pick it up when they open.", after: () -> Unit = {}) {
        val c = newConfig.copy(contentVersion = System.currentTimeMillis())
        run(done, after = after) {
            api.set("config/app", obj(c))
            config = c
            hasConfig = true
        }
    }

    /** First run: a starting setup and a few categories, so the app has something to show. */
    fun setUpStarter() {
        run("Backend is ready. Now add your first title.") {
            val starter = listOf(
                Category(newId(), "Trending now", 0, onHome = true, asTab = false, style = "wide"),
                Category(newId(), "Movies", 1, onHome = true, asTab = true, style = "poster"),
                Category(newId(), "Series", 2, onHome = true, asTab = true, style = "poster"),
                Category(newId(), "Anime", 3, onHome = true, asTab = true, style = "wide"),
            )
            if (categories.isEmpty()) {
                starter.forEach { api.set("categories/${it.id}", obj(it)) }
                categories = starter
            }
            val c = config.copy(contentVersion = System.currentTimeMillis())
            api.set("config/app", obj(c))
            config = c
            hasConfig = true
        }
    }

    fun saveTitle(t: Title) {
        val title = t.copy(
            id = t.id.ifBlank { newId() },
            createdAt = if (t.createdAt > 0) t.createdAt else System.currentTimeMillis(),
        )
        run("Saved \"${title.title}\".", after = { back() }) {
            api.set("titles/${title.id}", obj(title))
            api.touch()
            titles = (titles.filter { it.id != title.id } + title).sortedWith(compareBy<Title> { it.order }.thenByDescending { it.createdAt })
        }
    }

    fun deleteTitle(id: String) {
        val gone = titles.firstOrNull { it.id == id } ?: return
        run("Deleted \"${gone.title}\".", after = { back(); undo = { putBack(listOf(gone)) } }) {
            api.delete("titles/$id")
            api.touch()
            titles = titles.filter { it.id != id }
        }
    }

    private fun putBack(list: List<Title>) {
        run(if (list.size == 1) "\"${list[0].title}\" is back." else "${list.size} titles are back.") {
            list.forEach { api.set("titles/${it.id}", obj(it)) }
            api.touch()
            titles = (titles.filter { t -> list.none { it.id == t.id } } + list).sortedWith(compareBy<Title> { it.order }.thenByDescending { it.createdAt })
        }
    }

    /** A hidden copy to start a similar title from. Opens the copy. */
    fun duplicateTitle(t: Title) {
        val copy = t.copy(id = newId(), title = "${t.title} (copy)", visible = false, createdAt = System.currentTimeMillis())
        run("Copy made. It stays hidden until you turn it on.", after = { page = Page.EditTitle(copy.id) }) {
            api.set("titles/${copy.id}", obj(copy))
            api.touch()
            titles = (titles + copy).sortedWith(compareBy<Title> { it.order }.thenByDescending { it.createdAt })
        }
    }

    // ---------- Many titles at once ----------

    private fun changeMany(ids: Set<String>, done: String, change: (Title) -> Title) {
        run(done) {
            val changed = titles.filter { it.id in ids }.map(change).filter { n -> titles.first { it.id == n.id } != n }
            changed.forEach { api.set("titles/${it.id}", obj(it)) }
            if (changed.isNotEmpty()) api.touch()
            titles = titles.map { t -> changed.firstOrNull { it.id == t.id } ?: t }
        }
    }

    fun showMany(ids: Set<String>, visible: Boolean) =
        changeMany(ids, if (visible) "${ids.size} titles now showing." else "${ids.size} titles hidden.") { it.copy(visible = visible) }

    fun featureMany(ids: Set<String>, featured: Boolean) =
        changeMany(ids, if (featured) "${ids.size} titles featured." else "${ids.size} titles no longer featured.") { it.copy(featured = featured) }

    fun categoryMany(ids: Set<String>, categoryId: String, add: Boolean) {
        val name = categories.firstOrNull { it.id == categoryId }?.name ?: "the category"
        changeMany(ids, if (add) "Added ${ids.size} titles to $name." else "Took ${ids.size} titles out of $name.") {
            it.copy(categories = if (add) (it.categories + categoryId).distinct() else it.categories - categoryId)
        }
    }

    fun deleteMany(ids: Set<String>) {
        val gone = titles.filter { it.id in ids }
        if (gone.isEmpty()) return
        run("Deleted ${gone.size} titles.", after = { undo = { putBack(gone) } }) {
            gone.forEach { api.delete("titles/${it.id}") }
            api.touch()
            titles = titles.filter { it.id !in ids }
        }
    }

    /** Quick show or hide from the list. */
    fun setTitleVisible(t: Title, visible: Boolean) {
        val n = t.copy(visible = visible)
        run(if (visible) "Now showing in the app." else "Hidden from the app.") {
            api.set("titles/${n.id}", obj(n))
            api.touch()
            titles = titles.map { if (it.id == n.id) n else it }
        }
    }

    fun saveCategory(c: Category) {
        val cat = c.copy(id = c.id.ifBlank { newId() }, order = if (c.id.isBlank()) (categories.maxOfOrNull { it.order } ?: -1) + 1 else c.order)
        run("Saved \"${cat.name}\".", after = { back() }) {
            api.set("categories/${cat.id}", obj(cat))
            api.touch()
            categories = (categories.filter { it.id != cat.id } + cat).sortedBy { it.order }
        }
    }

    fun deleteCategory(id: String) {
        run("Category deleted. Its titles stay.", after = { back() }) {
            api.delete("categories/$id")
            // Titles keep their other categories; the deleted one is removed from them.
            titles.filter { id in it.categories }.forEach { t ->
                val n = t.copy(categories = t.categories - id)
                api.set("titles/${n.id}", obj(n))
            }
            // A bottom tab for this category is removed too.
            if (config.nav.any { it.id == "cat:$id" }) {
                val c = config.copy(nav = config.nav.filter { it.id != "cat:$id" })
                api.set("config/app", obj(c))
                config = c
            }
            api.touch()
            categories = categories.filter { it.id != id }
            titles = titles.map { if (id in it.categories) it.copy(categories = it.categories - id) else it }
        }
    }

    /** Moves a category up (-1) or down (+1) in the app's order. */
    fun moveCategory(id: String, by: Int) {
        val list = categories.toMutableList()
        val i = list.indexOfFirst { it.id == id }
        val j = i + by
        if (i < 0 || j !in list.indices) return
        val a = list[i]
        list[i] = list[j]
        list[j] = a
        val renumbered = list.mapIndexed { n, c -> c.copy(order = n) }
        run(null) {
            renumbered.filter { c -> categories.firstOrNull { it.id == c.id }?.order != c.order }
                .forEach { api.set("categories/${it.id}", obj(it)) }
            api.touch()
            categories = renumbered
        }
    }

    fun saveBanner(b: Banner) {
        val banner = b.copy(id = b.id.ifBlank { newId() }, order = if (b.id.isBlank()) (banners.maxOfOrNull { it.order } ?: -1) + 1 else b.order)
        run("Banner saved.", after = { back() }) {
            api.set("banners/${banner.id}", obj(banner))
            api.touch()
            banners = (banners.filter { it.id != banner.id } + banner).sortedBy { it.order }
        }
    }

    fun deleteBanner(id: String) {
        val gone = banners.firstOrNull { it.id == id } ?: return
        run("Banner deleted.", after = { back(); undo = { saveBannerQuiet(gone) } }) {
            api.delete("banners/$id")
            api.touch()
            banners = banners.filter { it.id != id }
        }
    }

    private fun saveBannerQuiet(b: Banner) {
        run("Banner is back.") {
            api.set("banners/${b.id}", obj(b))
            api.touch()
            banners = (banners.filter { it.id != b.id } + b).sortedBy { it.order }
        }
    }

    fun setBannerVisible(b: Banner, visible: Boolean) {
        val n = b.copy(visible = visible)
        run(if (visible) "Banner showing." else "Banner hidden.") {
            api.set("banners/${n.id}", obj(n))
            api.touch()
            banners = banners.map { if (it.id == n.id) n else it }
        }
    }

    fun moveBanner(id: String, by: Int) {
        val list = banners.toMutableList()
        val i = list.indexOfFirst { it.id == id }
        val j = i + by
        if (i < 0 || j !in list.indices) return
        val a = list[i]
        list[i] = list[j]
        list[j] = a
        val renumbered = list.mapIndexed { n, c -> c.copy(order = n) }
        run(null) {
            renumbered.forEach { api.set("banners/${it.id}", obj(it)) }
            api.touch()
            banners = renumbered
        }
    }

    // ---------- Tools ----------

    /** Tries every video and picture link and lists the ones that don't answer. */
    fun checkLinks() {
        if (checking) return
        val jobs = buildList {
            titles.forEach { t ->
                if (t.video.isNotBlank()) add(Triple(t, "Video", t.video))
                t.episodes.forEach { e -> if (e.video.isNotBlank()) add(Triple(t, "Episode ${e.number}", e.video)) }
                if (t.poster.isNotBlank()) add(Triple(t, "Poster", t.poster))
                if (t.banner.isNotBlank()) add(Triple(t, "Wide image", t.banner))
            }
        }
        scope.launch {
            checking = true
            checkDone = 0
            checkTotal = jobs.size
            val bad = mutableListOf<BadLink>()
            jobs.chunked(6).forEach { chunk ->
                val found = chunk.map { (t, what, url) ->
                    async(Dispatchers.IO) {
                        val video = what == "Video" || what.startsWith("Episode")
                        val problem = if (video && pageNotVideo(url)) "A web page, not a video file" else probe(url)
                        problem?.let { BadLink(t.id, t.title, what, url, it) }
                    }
                }.awaitAll()
                bad += found.filterNotNull()
                checkDone += chunk.size
            }
            badLinks = bad
            lastCheck = System.currentTimeMillis()
            checking = false
            val text = if (jobs.isEmpty()) "No links to check yet." else if (bad.isEmpty()) "All ${jobs.size} links work." else "${bad.size} of ${jobs.size} links have a problem."
            message = text
            log("Link check: $text")
        }
    }

    private fun probe(url: String): String? {
        if (!looksLikeLink(url)) return "Not a link"
        return try {
            val req = Request.Builder().url(url.trim()).header("Range", "bytes=0-0").get().build()
            http.newCall(req).execute().use { r ->
                when {
                    r.isSuccessful -> null
                    r.code == 404 -> "Not found (404)"
                    r.code == 403 -> "Not allowed (403)"
                    else -> "Error ${r.code}"
                }
            }
        } catch (e: Exception) {
            "Can't reach it"
        }
    }

    fun backupText(): String = json.encodeToString(Backup(exportedAt = System.currentTimeMillis(), config = config, categories = categories, titles = titles, banners = banners))

    fun readBackup(text: String): Backup? = runCatching { json.decodeFromString<Backup>(text) }.getOrNull()
        ?.takeIf { it.titles.isNotEmpty() || it.categories.isNotEmpty() || it.banners.isNotEmpty() || it.config != AppConfig() }

    /** Writes a backup into the backend. Adds and replaces; anything not in the file stays. */
    fun restore(b: Backup) {
        run("Restored ${b.titles.size} titles, ${b.categories.size} categories and ${b.banners.size} banners.", after = { reload() }) {
            b.categories.filter { it.id.isNotBlank() }.forEach { api.set("categories/${it.id}", obj(it)) }
            b.titles.filter { it.id.isNotBlank() }.forEach { api.set("titles/${it.id}", obj(it)) }
            b.banners.filter { it.id.isNotBlank() }.forEach { api.set("banners/${it.id}", obj(it)) }
            val c = b.config.copy(contentVersion = System.currentTimeMillis())
            api.set("config/app", obj(c))
            config = c
            hasConfig = true
        }
    }

    fun noteSaved(what: String) = log(what)
}
