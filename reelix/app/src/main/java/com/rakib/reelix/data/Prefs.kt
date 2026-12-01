package com.rakib.reelix.data

import android.content.Context
import androidx.datastore.preferences.core.Preferences
import androidx.datastore.preferences.core.booleanPreferencesKey
import androidx.datastore.preferences.core.edit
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
    val watchlist: Flow<List<SavedItem>> = data.map { list<SavedItem>(it, K.watchlist) }

    suspend fun toggleWatchlist(item: SavedItem) = context.store.edit { p ->
        val items = list<SavedItem>(p, K.watchlist).toMutableList()
        val index = items.indexOfFirst { it.id == item.id && it.type == item.type }
        if (index >= 0) items.removeAt(index) else items.add(0, item.copy(addedAt = System.currentTimeMillis()))
        p[K.watchlist] = json.encodeToString(items)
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
    val history: Flow<List<WatchEntry>> = data.map { list<WatchEntry>(it, K.history).sortedByDescending { e -> e.updatedAt } }

    suspend fun saveProgress(entry: WatchEntry) = context.store.edit { p ->
        val items = list<WatchEntry>(p, K.history).filterNot { it.key == entry.key }
        p[K.history] = json.encodeToString((listOf(entry.copy(updatedAt = System.currentTimeMillis())) + items).take(100))
    }

    suspend fun positionFor(key: String): Long =
        data.first().let { p -> list<WatchEntry>(p, K.history).firstOrNull { it.key == key } }
            ?.takeIf { it.unfinished }?.position ?: 0L

    suspend fun removeHistory(key: String) = context.store.edit { p ->
        p[K.history] = json.encodeToString(list<WatchEntry>(p, K.history).filterNot { it.key == key })
    }

    suspend fun clearHistory() = context.store.edit { it.remove(K.history) }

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
