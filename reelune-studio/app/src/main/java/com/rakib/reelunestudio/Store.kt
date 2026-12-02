package com.rakib.reelunestudio

import android.content.Context
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch
import kotlinx.serialization.json.Json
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
    data object Help : Page
}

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

    fun init(context: Context) {
        if (::api.isInitialized) return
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
                config = cfg?.let { runCatching { json.decodeFromJsonElement<AppConfig>(it) }.getOrNull() } ?: AppConfig()
                categories = decode<Category>(api.list("categories")).sortedBy { it.order }
                titles = decode<Title>(api.list("titles")).sortedWith(compareBy<Title> { it.order }.thenByDescending { it.createdAt })
                banners = decode<Banner>(api.list("banners")).sortedBy { it.order }
                error = null
            } catch (e: Exception) {
                error = e.message ?: "Could not load."
            }
            loading = false
        }
    }

    // ---------- Writing ----------

    private fun run(done: String?, after: () -> Unit = {}, block: suspend () -> Unit) {
        if (busy) return
        scope.launch {
            busy = true
            try {
                block()
                if (done != null) message = done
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
        run("Title deleted.", after = { back() }) {
            api.delete("titles/$id")
            api.touch()
            titles = titles.filter { it.id != id }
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
        run("Banner deleted.", after = { back() }) {
            api.delete("banners/$id")
            api.touch()
            banners = banners.filter { it.id != id }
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
}
