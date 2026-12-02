package com.rakib.reelix.data

import android.content.Context
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
import androidx.datastore.preferences.core.intPreferencesKey
import androidx.datastore.preferences.core.stringPreferencesKey
import androidx.datastore.preferences.preferencesDataStore
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.distinctUntilChanged
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.flow.map
import kotlinx.serialization.decodeFromString
import kotlinx.serialization.encodeToString
import kotlinx.serialization.json.Json

private val Context.store by preferencesDataStore(name = "reelix")

class Prefs(private val context: Context) {

    private val json = Json { ignoreUnknownKeys = true; coerceInputValues = true }

    private object K {
        val apiKey = stringPreferencesKey("tmdb_key")
        val name = stringPreferencesKey("display_name")
        val dataSaver = booleanPreferencesKey("data_saver")
        val watchlist = stringPreferencesKey("watchlist")
        val viewed = stringPreferencesKey("recently_viewed")
        val videos = stringPreferencesKey("my_videos")
        val attached = stringPreferencesKey("attached_videos")
        val history = stringPreferencesKey("watch_history")
        val searches = stringPreferencesKey("recent_searches")
        val downloads = stringPreferencesKey("download_jobs")
        val comments = stringPreferencesKey("comments")
        val liked = stringPreferencesKey("liked_videos")
        val autoNext = booleanPreferencesKey("auto_next")
        val profiles = stringPreferencesKey("profiles")
        val activeProfile = stringPreferencesKey("active_profile")
        val theme = stringPreferencesKey("theme_mode")
        val kidsGate = stringPreferencesKey("kids_pin")
        val subSize = intPreferencesKey("sub_size")
        val subColor = intPreferencesKey("sub_color")
        val subBox = booleanPreferencesKey("sub_box")
        val wifiOnly = booleanPreferencesKey("wifi_only_downloads")
    }

    /** Each profile keeps its own list, history and likes; the first profile uses the original keys. */
    private fun profileKey(p: Preferences, base: Preferences.Key<String>): Preferences.Key<String> {
        val id = p[K.activeProfile]
        return if (id.isNullOrBlank() || id == Profile.MAIN) base else stringPreferencesKey("${base.name}__$id")
    }

    private val data get() = context.store.data

    // ----- simple values -----
    val apiKey: Flow<String> = data.map { it[K.apiKey].orEmpty() }.distinctUntilChanged()
    suspend fun setApiKey(value: String) = context.store.edit { it[K.apiKey] = value.trim() }

    val displayName: Flow<String> = data.map { it[K.name].orEmpty() }.distinctUntilChanged()
    suspend fun setDisplayName(value: String) = context.store.edit { it[K.name] = value.trim() }

    val dataSaver: Flow<Boolean> = data.map { it[K.dataSaver] ?: false }.distinctUntilChanged()
    suspend fun setDataSaver(value: Boolean) = context.store.edit { it[K.dataSaver] = value }

    // ----- my list -----
    val watchlist: Flow<List<SavedItem>> = data.map { list<SavedItem>(it, profileKey(it, K.watchlist)) }

    suspend fun toggleWatchlist(item: SavedItem) = context.store.edit { p ->
        val key = profileKey(p, K.watchlist)
        val items = list<SavedItem>(p, key).toMutableList()
        val index = items.indexOfFirst { it.id == item.id && it.type == item.type }
        if (index >= 0) items.removeAt(index) else items.add(0, item.copy(addedAt = System.currentTimeMillis()))
        p[key] = json.encodeToString(items)
    }

    // ----- recently viewed titles -----
    val recentlyViewed: Flow<List<SavedItem>> = data.map { list<SavedItem>(it, K.viewed) }

    suspend fun addViewed(item: SavedItem) = context.store.edit { p ->
        val items = list<SavedItem>(p, K.viewed).filterNot { it.id == item.id && it.type == item.type }
        p[K.viewed] = json.encodeToString((listOf(item.copy(addedAt = System.currentTimeMillis())) + items).take(40))
    }

    suspend fun clearViewed() = context.store.edit { it.remove(K.viewed) }

    // ----- my links / files -----
    val myVideos: Flow<List<MyVideo>> = data.map { list<MyVideo>(it, K.videos) }

    suspend fun addVideo(video: MyVideo) = context.store.edit { p ->
        val items = list<MyVideo>(p, K.videos).filterNot { it.uri == video.uri }
        p[K.videos] = json.encodeToString(listOf(video) + items)
    }

    suspend fun removeVideo(id: String) = context.store.edit { p ->
        p[K.videos] = json.encodeToString(list<MyVideo>(p, K.videos).filterNot { it.id == id })
    }

    // ----- own videos attached to titles: "movie:123" or "tv:55:s1e3" -> address -----
    val attached: Flow<Map<String, String>> = data.map { map(it, K.attached) }

    suspend fun attach(key: String, uri: String?) = context.store.edit { p ->
        val m = map(p, K.attached).toMutableMap()
        if (uri.isNullOrBlank()) m.remove(key) else m[key] = uri
        p[K.attached] = json.encodeToString(m.toMap())
    }

    // ----- watch history and resume points -----
    val history: Flow<List<WatchEntry>> =
        data.map { list<WatchEntry>(it, profileKey(it, K.history)).sortedByDescending { e -> e.updatedAt } }

    suspend fun saveProgress(entry: WatchEntry) = context.store.edit { p ->
        val key = profileKey(p, K.history)
        val items = list<WatchEntry>(p, key).filterNot { it.key == entry.key }
        p[key] = json.encodeToString((listOf(entry.copy(updatedAt = System.currentTimeMillis())) + items).take(100))
    }

    suspend fun positionFor(key: String): Long =
        data.first().let { p -> list<WatchEntry>(p, profileKey(p, K.history)).firstOrNull { it.key == key } }
            ?.takeIf { it.unfinished }?.position ?: 0L

    suspend fun removeHistory(key: String) = context.store.edit { p ->
        val k = profileKey(p, K.history)
        p[k] = json.encodeToString(list<WatchEntry>(p, k).filterNot { it.key == key })
    }

    suspend fun clearHistory() = context.store.edit { it.remove(profileKey(it, K.history)) }

    // ----- recent searches -----
    val recentSearches: Flow<List<String>> = data.map { list<String>(it, K.searches) }

    suspend fun addSearch(query: String) = context.store.edit { p ->
        val q = query.trim()
        if (q.isEmpty()) return@edit
        val items = list<String>(p, K.searches).filterNot { it.equals(q, ignoreCase = true) }
        p[K.searches] = json.encodeToString((listOf(q) + items).take(15))
    }

    suspend fun removeSearch(query: String) = context.store.edit { p ->
        p[K.searches] = json.encodeToString(list<String>(p, K.searches).filterNot { it == query })
    }

    suspend fun clearSearches() = context.store.edit { it.remove(K.searches) }

    // ----- running downloads -----
    val downloads: Flow<List<DownloadJob>> = data.map { list<DownloadJob>(it, K.downloads) }

    suspend fun addDownload(job: DownloadJob) = context.store.edit { p ->
        p[K.downloads] = json.encodeToString(listOf(job) + list<DownloadJob>(p, K.downloads))
    }

    suspend fun removeDownload(id: Long) = context.store.edit { p ->
        p[K.downloads] = json.encodeToString(list<DownloadJob>(p, K.downloads).filterNot { it.id == id })
    }

    // ----- comments on videos (this phone only) -----
    private fun commentMap(p: Preferences): Map<String, List<Comment>> {
        val raw = p[K.comments]
        if (raw.isNullOrBlank()) return emptyMap()
        return try {
            json.decodeFromString<Map<String, List<Comment>>>(raw)
        } catch (e: Exception) {
            emptyMap()
        }
    }

    fun comments(key: String): Flow<List<Comment>> = data.map { commentMap(it)[key].orEmpty() }

    suspend fun addComment(key: String, comment: Comment) = context.store.edit { p ->
        val m = commentMap(p).toMutableMap()
        m[key] = (listOf(comment) + m[key].orEmpty()).take(200)
        p[K.comments] = json.encodeToString(m.toMap())
    }

    suspend fun removeComment(key: String, id: Long) = context.store.edit { p ->
        val m = commentMap(p).toMutableMap()
        m[key] = m[key].orEmpty().filterNot { it.id == id }
        p[K.comments] = json.encodeToString(m.toMap())
    }

    // ----- liked videos -----
    val liked: Flow<List<String>> = data.map { list<String>(it, profileKey(it, K.liked)) }

    suspend fun toggleLike(key: String) = context.store.edit { p ->
        val k = profileKey(p, K.liked)
        val items = list<String>(p, k)
        p[k] = json.encodeToString(if (key in items) items - key else listOf(key) + items)
    }

    // ----- play the next episode on its own -----
    val autoNext: Flow<Boolean> = data.map { it[K.autoNext] ?: true }.distinctUntilChanged()
    suspend fun setAutoNext(value: Boolean) = context.store.edit { it[K.autoNext] = value }

    // ----- profiles and Kids mode -----
    private fun profileList(p: Preferences): List<Profile> {
        val saved = list<Profile>(p, K.profiles)
        val mainName = p[K.name].orEmpty().ifBlank { "Me" }
        return if (saved.none { it.id == Profile.MAIN }) listOf(Profile(Profile.MAIN, mainName, 0)) + saved else saved
    }

    val profiles: Flow<List<Profile>> = data.map { profileList(it) }.distinctUntilChanged()

    val activeProfile: Flow<Profile> = data.map { p ->
        val all = profileList(p)
        all.firstOrNull { it.id == p[K.activeProfile] } ?: all.first()
    }.distinctUntilChanged()

    suspend fun setActiveProfile(id: String) = context.store.edit { it[K.activeProfile] = id }

    suspend fun saveProfile(profile: Profile) = context.store.edit { p ->
        val all = profileList(p).toMutableList()
        val i = all.indexOfFirst { it.id == profile.id }
        if (i >= 0) all[i] = profile else all.add(profile)
        p[K.profiles] = json.encodeToString(all.toList())
    }

    suspend fun removeProfile(id: String) = context.store.edit { p ->
        if (id == Profile.MAIN) return@edit
        p[K.profiles] = json.encodeToString(profileList(p).filterNot { it.id == id })
        listOf(K.watchlist, K.history, K.liked).forEach { base -> p.remove(stringPreferencesKey("${base.name}__$id")) }
        if (p[K.activeProfile] == id) p[K.activeProfile] = Profile.MAIN
    }

    /** A 4-digit PIN that a grown-up sets to leave Kids mode. Empty means a simple sum is asked instead. */
    val kidsPin: Flow<String> = data.map { it[K.kidsGate].orEmpty() }.distinctUntilChanged()
    suspend fun setKidsPin(pin: String) = context.store.edit { it[K.kidsGate] = pin.filter(Char::isDigit).take(4) }

    // ----- light or dark look -----
    val themeMode: Flow<String> = data.map { it[K.theme] ?: Remote.config.defaultTheme.ifBlank { "dark" } }.distinctUntilChanged()
    /** The look the person picked, or null if they never picked one (then Studio's default is used). */
    val themeModeSet: Flow<String?> = data.map { it[K.theme] }.distinctUntilChanged()
    suspend fun setThemeMode(mode: String) = context.store.edit { it[K.theme] = mode }

    // ----- subtitle look: size 0..3, color 0 white / 1 yellow / 2 cyan, box behind the text -----
    val subSize: Flow<Int> = data.map { it[K.subSize] ?: 1 }.distinctUntilChanged()
    suspend fun setSubSize(v: Int) = context.store.edit { it[K.subSize] = v.coerceIn(0, 3) }
    val subColor: Flow<Int> = data.map { it[K.subColor] ?: 0 }.distinctUntilChanged()
    suspend fun setSubColor(v: Int) = context.store.edit { it[K.subColor] = v.coerceIn(0, 2) }
    val subBox: Flow<Boolean> = data.map { it[K.subBox] ?: false }.distinctUntilChanged()
    suspend fun setSubBox(v: Boolean) = context.store.edit { it[K.subBox] = v }

    // ----- downloads only on Wi-Fi -----
    val wifiOnly: Flow<Boolean> = data.map { it[K.wifiOnly] ?: false }.distinctUntilChanged()
    suspend fun setWifiOnly(v: Boolean) = context.store.edit { it[K.wifiOnly] = v }

    // ----- helpers -----
    private inline fun <reified T> list(p: Preferences, key: Preferences.Key<String>): List<T> {
        val raw = p[key]
        if (raw.isNullOrBlank()) return emptyList()
        return try {
            json.decodeFromString<List<T>>(raw)
        } catch (e: Exception) {
            emptyList()
        }
    }

    private fun map(p: Preferences, key: Preferences.Key<String>): Map<String, String> {
        val raw = p[key]
        if (raw.isNullOrBlank()) return emptyMap()
        return try {
            json.decodeFromString<Map<String, String>>(raw)
        } catch (e: Exception) {
            emptyMap()
        }
    }
}
