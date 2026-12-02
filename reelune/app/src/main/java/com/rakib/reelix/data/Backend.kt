package com.rakib.reelix.data

import android.content.Context
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.decodeFromJsonElement
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.jsonArray
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.longOrNull
import okhttp3.OkHttpClient
import okhttp3.Request

/*
 * The online backend (Firebase Cloud Firestore, read through its public REST address).
 * Everything here is added and changed in the Reelune Studio admin app:
 *
 *   config/app      look, navigation, features, maintenance, update and announcement
 *   categories/{id}  category name, order, where it shows and its card style
 *   titles/{id}      titles added by link: title, description, pictures, video link, episodes
 *   banners/{id}     slides for the big banner on Home
 *
 * The same data can feed a website later, since anyone may read it (only the admin may write).
 * Without a project in assets/backend.json the app simply works as before.
 */

// ---------- What the backend holds ----------

@Serializable
data class RMaintenance(val on: Boolean = false, val title: String = "", val message: String = "")

@Serializable
data class RUpdate(
    val versionCode: Int = 0,
    val versionName: String = "",
    val apkUrl: String = "",
    val notes: String = "",
    val force: Boolean = false,
)

@Serializable
data class RAnnouncement(
    val on: Boolean = false,
    val id: String = "",
    val title: String = "",
    val message: String = "",
    val image: String = "",
    val buttonText: String = "",
    val buttonUrl: String = "",
    val notify: Boolean = false,
)

@Serializable
data class RFeatures(
    val search: Boolean = true,
    val cast: Boolean = true,
    val comments: Boolean = true,
    val downloads: Boolean = true,
    val share: Boolean = true,
    val audioOnly: Boolean = true,
    val tmdb: Boolean = true,
    val phoneVideos: Boolean = true,
    val shortsRow: Boolean = true,
    val becauseYouWatched: Boolean = true,
)

/** One bottom tab. Built-in ids: home, shorts, explore, library, me. "cat:ID" opens a category. */
@Serializable
data class RNavTab(val id: String = "", val label: String = "", val visible: Boolean = true, val icon: String = "grid")

@Serializable
data class RWebsite(
    val title: String = "",
    val tagline: String = "",
    val about: String = "",
    val contact: String = "",
    val downloadUrl: String = "",
)

@Serializable
data class AppConfig(
    val appTitle: String = "REELUNE",
    val accent: String = "",
    val defaultTheme: String = "dark",
    /** banners, featured or off */
    val heroSource: String = "banners",
    val builtInCatalog: Boolean = true,
    val builtInTabs: Boolean = true,
    val builtInRows: Boolean = true,
    val genreRows: Boolean = true,
    val footer: String = "",
    val contentVersion: Long = 0,
    val maintenance: RMaintenance = RMaintenance(),
    val update: RUpdate = RUpdate(),
    val announcement: RAnnouncement = RAnnouncement(),
    val features: RFeatures = RFeatures(),
    val nav: List<RNavTab> = emptyList(),
    val website: RWebsite = RWebsite(),
)

@Serializable
data class RCategory(
    val id: String = "",
    val name: String = "",
    val order: Int = 0,
    val visible: Boolean = true,
    val onHome: Boolean = true,
    val asTab: Boolean = false,
    /** wide, poster or large */
    val style: String = "wide",
)

@Serializable
data class REpisode(
    val number: Int = 0,
    val title: String = "",
    val video: String = "",
    val thumb: String = "",
    val minutes: Int = 0,
    val description: String = "",
)

@Serializable
data class RTitle(
    val id: String = "",
    val title: String = "",
    val description: String = "",
    val poster: String = "",
    val banner: String = "",
    val video: String = "",
    val type: String = "movie",
    val categories: List<String> = emptyList(),
    val year: Int = 0,
    val minutes: Int = 0,
    val genres: List<String> = emptyList(),
    val rating: Double = 0.0,
    val credit: String = "",
    val featured: Boolean = false,
    val kids: Boolean = false,
    val visible: Boolean = true,
    val order: Int = 0,
    val subtitle: String = "",
    val subtitleLang: String = "en",
    val createdAt: Long = 0,
    val episodes: List<REpisode> = emptyList(),
)

@Serializable
data class RBanner(
    val id: String = "",
    val image: String = "",
    val title: String = "",
    val subtitle: String = "",
    val titleId: String = "",
    val link: String = "",
    val order: Int = 0,
    val visible: Boolean = true,
)

/** Turns Firestore's typed JSON ({"stringValue": "x"}) into plain JSON. */
object Fs {
    fun value(v: JsonElement?): JsonElement {
        val o = v as? JsonObject ?: return JsonNull
        o["stringValue"]?.let { return JsonPrimitive(it.jsonPrimitive.content) }
        o["integerValue"]?.let { return JsonPrimitive(it.jsonPrimitive.content.toLongOrNull() ?: 0L) }
        o["doubleValue"]?.let { return JsonPrimitive(it.jsonPrimitive.doubleOrNull ?: 0.0) }
        o["booleanValue"]?.let { return JsonPrimitive(it.jsonPrimitive.booleanOrNull ?: false) }
        o["timestampValue"]?.let { return JsonPrimitive(it.jsonPrimitive.content) }
        o["arrayValue"]?.let { a ->
            val list = (a as? JsonObject)?.get("values") as? JsonArray ?: return JsonArray(emptyList())
            return JsonArray(list.map { value(it) })
        }
        o["mapValue"]?.let { m -> return fields((m as? JsonObject)?.get("fields") as? JsonObject) }
        return JsonNull
    }

    fun fields(f: JsonObject?): JsonObject = JsonObject(f.orEmpty().mapValues { value(it.value) })

    /** A document as plain JSON, with its own id added. */
    fun doc(d: JsonElement): JsonObject {
        val o = d.jsonObject
        val id = o["name"]?.jsonPrimitive?.content.orEmpty().substringAfterLast('/')
        val plain = fields(o["fields"] as? JsonObject)
        return JsonObject(plain + ("id" to JsonPrimitive(id)))
    }
}

/** A link added in Studio, shown in the app like any other free title. */
private fun RTitle.toFree(): FreeTitle {
    val kinds = mutableSetOf<FreeKind>()
    when (type.lowercase()) {
        "series" -> kinds += FreeKind.Series
        "anime" -> kinds += FreeKind.Anime
        "short" -> kinds += FreeKind.Short
        "classic" -> kinds += FreeKind.Classic
        "documentary" -> kinds += FreeKind.Documentary
        else -> kinds += FreeKind.Movie
    }
    if (episodes.isNotEmpty() && FreeKind.Short !in kinds) kinds += FreeKind.Series
    return FreeTitle(
        id = "o_$id",
        title = title,
        kinds = kinds,
        year = year,
        minutes = minutes,
        genres = genres,
        about = description,
        credit = credit,
        file = "",
        audio = "Original",
        kids = kids,
        featured = featured,
        link = video.trim(),
        thumbUrl = poster.trim().ifBlank { null },
        wideUrl = banner.trim().ifBlank { null },
        cats = categories,
        subUrl = subtitle.trim().ifBlank { null },
        subLang = subtitleLang.ifBlank { "en" },
        rating = rating,
        online = true,
        episodes = episodes.sortedBy { it.number }.mapIndexed { i, e ->
            FreeEpisode(
                number = if (e.number > 0) e.number else i + 1,
                title = e.title.ifBlank { "Episode ${i + 1}" },
                file = "",
                minutes = e.minutes,
                about = e.description,
                link = e.video.trim(),
                thumbUrl = e.thumb.trim().ifBlank { null },
            )
        },
    )
}

object Remote {
    private val json = Json { ignoreUnknownKeys = true; coerceInputValues = true; explicitNulls = false }

    var config by mutableStateOf(AppConfig())
        private set
    var categories by mutableStateOf(emptyList<RCategory>())
        private set
    var banners by mutableStateOf(emptyList<RBanner>())
        private set
    /** True once a project is set and something came from it (now or from the saved copy). */
    var live by mutableStateOf(false)
        private set

    private var projectId = ""
    private var apiKey = ""
    private var lastRefresh = 0L
    private const val CACHE = "backend_cache.json"

    val enabled: Boolean get() = projectId.isNotBlank() && apiKey.isNotBlank()
    val features: RFeatures get() = config.features

    private val base get() = "https://firestore.googleapis.com/v1/projects/$projectId/databases/(default)/documents"

    fun category(id: String): RCategory? = categories.firstOrNull { it.id == id }

    /** Reads the project from assets/backend.json, then the last saved copy, so the app opens instantly. */
    fun init(context: Context) {
        try {
            val text = context.assets.open("backend.json").bufferedReader().use { it.readText() }
            val o = json.parseToJsonElement(text).jsonObject
            projectId = o["projectId"]?.jsonPrimitive?.content.orEmpty().trim()
            apiKey = o["apiKey"]?.jsonPrimitive?.content.orEmpty().trim()
        } catch (e: Exception) {
            projectId = ""
            apiKey = ""
        }
        if (!enabled) return
        try {
            val f = java.io.File(context.filesDir, CACHE)
            if (f.exists()) apply(json.parseToJsonElement(f.readText()).jsonObject)
        } catch (e: Exception) {
            // A broken saved copy is ignored; the next refresh replaces it.
        }
    }

    private fun get(client: OkHttpClient, url: String): JsonObject? {
        val req = Request.Builder().url(url).build()
        client.newCall(req).execute().use { r ->
            if (!r.isSuccessful) return null
            val text = r.body?.string() ?: return null
            return json.parseToJsonElement(text).jsonObject
        }
    }

    private fun list(client: OkHttpClient, collection: String): JsonArray {
        val out = mutableListOf<JsonElement>()
        var token: String? = null
        var guard = 0
        do {
            val url = "$base/$collection?pageSize=300&key=$apiKey" + (token?.let { "&pageToken=$it" } ?: "")
            val page = get(client, url) ?: break
            (page["documents"] as? JsonArray)?.forEach { out += Fs.doc(it) }
            token = page["nextPageToken"]?.jsonPrimitive?.content
            guard++
        } while (token != null && guard < 20)
        return JsonArray(out)
    }

    /**
     * Reads the backend. The small config document is read every time; the lists are read again
     * only when Studio changed something (contentVersion), which keeps the free Firebase limits far away.
     */
    fun refresh(context: Context, client: OkHttpClient, force: Boolean = false) {
        if (!enabled) return
        val now = System.currentTimeMillis()
        if (!force && now - lastRefresh < 60_000) return
        lastRefresh = now
        try {
            val cfgDoc = get(client, "$base/config/app?key=$apiKey") ?: return
            val cfg = Fs.fields(cfgDoc["fields"] as? JsonObject)
            val version = cfg["contentVersion"]?.jsonPrimitive?.longOrNull ?: 0L
            val file = java.io.File(context.filesDir, CACHE)
            val old = runCatching { json.parseToJsonElement(file.readText()).jsonObject }.getOrNull()
            val oldVersion = (old?.get("config") as? JsonObject)?.get("contentVersion")?.jsonPrimitive?.longOrNull ?: -1L
            val whole = if (old != null && version == oldVersion && version != 0L) {
                JsonObject(old + ("config" to cfg))
            } else {
                JsonObject(
                    mapOf(
                        "config" to cfg,
                        "categories" to list(client, "categories"),
                        "titles" to list(client, "titles"),
                        "banners" to list(client, "banners"),
                    ),
                )
            }
            file.writeText(whole.toString())
            apply(whole)
        } catch (e: Exception) {
            // Offline or not set up yet: keep what we have.
        }
    }

    private inline fun <reified T> decodeList(e: JsonElement?): List<T> =
        (e as? JsonArray)?.mapNotNull { runCatching { json.decodeFromJsonElement<T>(it) }.getOrNull() }.orEmpty()

    private fun apply(whole: JsonObject) {
        val raw = whole["config"]?.let { runCatching { json.decodeFromJsonElement<AppConfig>(it) }.getOrNull() } ?: AppConfig()
        // Older Studio builds saved the announcement without its id; make one from its words.
        val ann = raw.announcement
        val cfg = if (ann.id.isBlank() && (ann.title.isNotBlank() || ann.message.isNotBlank())) {
            raw.copy(announcement = ann.copy(id = "a" + (ann.title + "|" + ann.message + "|" + ann.image).hashCode().toUInt().toString(16)))
        } else raw
        config = cfg
        categories = decodeList<RCategory>(whole["categories"]).filter { it.visible && it.name.isNotBlank() }.sortedBy { it.order }
        banners = decodeList<RBanner>(whole["banners"]).filter { it.visible && it.image.isNotBlank() }.sortedBy { it.order }
        val titles = decodeList<RTitle>(whole["titles"])
            .filter { it.visible && it.title.isNotBlank() && (it.video.isNotBlank() || it.episodes.any { e -> e.video.isNotBlank() }) }
            .sortedWith(compareBy<RTitle> { it.order }.thenByDescending { it.createdAt })
        FreeCatalog.setOnline(titles.map { it.toFree() })
        live = true
    }

    /** Titles in one category, in the order set in Studio. */
    fun titlesIn(categoryId: String): List<FreeTitle> = FreeCatalog.visible.filter { categoryId in it.cats }

    /** The installed version, to compare with the one Studio announces. */
    fun installedVersion(context: Context): Int = try {
        val info = context.packageManager.getPackageInfo(context.packageName, 0)
        if (android.os.Build.VERSION.SDK_INT >= 28) info.longVersionCode.toInt() else @Suppress("DEPRECATION") info.versionCode
    } catch (e: Exception) {
        0
    }
}
