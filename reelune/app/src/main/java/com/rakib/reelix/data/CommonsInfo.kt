package com.rakib.reelix.data

import android.net.Uri
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import com.rakib.reelix.player.WatchController
import okhttp3.OkHttpClient
import okhttp3.Request
import java.util.concurrent.TimeUnit

/** License and author of a file, as its Wikimedia Commons page states them. */
data class FileInfo(val license: String, val author: String)

object CommonsInfo {
    private val client = OkHttpClient.Builder()
        .connectTimeout(12, TimeUnit.SECONDS)
        .readTimeout(15, TimeUnit.SECONDS)
        .build()
    private val json = Json { ignoreUnknownKeys = true; isLenient = true }
    private val cache = mutableMapOf<String, FileInfo>()

    suspend fun load(file: String): FileInfo? {
        cache[file]?.let { return it }
        return withContext(Dispatchers.IO) {
            try {
                val title = "File:" + file.trim().replace(' ', '_')
                val url = "https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo" +
                    "&iiprop=extmetadata&iiextmetadatafilter=LicenseShortName%7CArtist&titles=" + Uri.encode(title)
                val request = Request.Builder()
                    .url(url)
                    .header("User-Agent", WatchController.USER_AGENT)
                    .build()
                client.newCall(request).execute().use { response ->
                    if (!response.isSuccessful) return@withContext null
                    val root = json.parseToJsonElement(response.body?.string().orEmpty()).jsonObject
                    val pages = root["query"]?.jsonObject?.get("pages")?.jsonObject ?: return@withContext null
                    val page = pages.values.firstOrNull()?.jsonObject ?: return@withContext null
                    val info = (page["imageinfo"] as? kotlinx.serialization.json.JsonArray)?.firstOrNull()?.jsonObject
                        ?: return@withContext null
                    val meta = info["extmetadata"]?.jsonObject ?: return@withContext null
                    val license = value(meta, "LicenseShortName")
                    val author = value(meta, "Artist")
                    if (license.isBlank() && author.isBlank()) return@withContext null
                    FileInfo(license, author).also { cache[file] = it }
                }
            } catch (e: Exception) {
                null
            }
        }
    }

    private fun value(meta: JsonObject, name: String): String {
        val raw = meta[name]?.jsonObject?.get("value")?.jsonPrimitive?.content.orEmpty()
        return raw.replace(Regex("<[^>]*>"), " ")
            .replace("&amp;", "&")
            .replace("&quot;", "\"")
            .replace("&#039;", "'")
            .replace(Regex("\\s+"), " ")
            .trim()
            .take(160)
    }
}
