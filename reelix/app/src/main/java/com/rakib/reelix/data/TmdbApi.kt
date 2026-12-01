package com.rakib.reelix.data

import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.serialization.SerializationException
import kotlinx.serialization.decodeFromString
import kotlinx.serialization.json.Json
import okhttp3.HttpUrl.Companion.toHttpUrl
import okhttp3.OkHttpClient
import okhttp3.Request
import java.net.SocketTimeoutException
import java.net.UnknownHostException
import java.util.concurrent.TimeUnit

class TmdbException(msg: String) : Exception(msg)
class MissingKeyException : Exception("Add your TMDB API key in Settings to load movies and shows.")

fun Throwable.friendly(): String = when (this) {
    is MissingKeyException, is TmdbException -> message ?: "Something went wrong"
    is UnknownHostException -> "No internet connection. Check your network and try again."
    is SocketTimeoutException -> "The connection timed out. Try again."
    else -> message ?: "Something went wrong"
}

object Img {
    var dataSaver: Boolean = false
    fun poster(path: String?): String? = path?.let { "https://image.tmdb.org/t/p/${if (dataSaver) "w185" else "w342"}$it" }
    fun posterLarge(path: String?): String? = path?.let { "https://image.tmdb.org/t/p/${if (dataSaver) "w342" else "w780"}$it" }
    fun backdrop(path: String?): String? = path?.let { "https://image.tmdb.org/t/p/${if (dataSaver) "w780" else "w1280"}$it" }
    fun still(path: String?): String? = path?.let { "https://image.tmdb.org/t/p/${if (dataSaver) "w185" else "w300"}$it" }
    fun profile(path: String?): String? = path?.let { "https://image.tmdb.org/t/p/w185$it" }
    fun youtubeThumb(key: String) = "https://img.youtube.com/vi/$key/hqdefault.jpg"

}

class TmdbApi(private val keyProvider: suspend () -> String) {

    private val client = OkHttpClient.Builder()
        .connectTimeout(15, TimeUnit.SECONDS)
        .readTimeout(25, TimeUnit.SECONDS)
        .build()

    private val json = Json {
        ignoreUnknownKeys = true
        coerceInputValues = true
        explicitNulls = false
        isLenient = true
    }

    suspend fun page(feed: Feed, page: Int): Paged {
        val params = feed.params + ("page" to page.toString())
        val result = get<Paged>(feed.path, params)
        return result.copy(results = result.results.map { item ->
            if (item.mediaType == null && feed.type != "all") item.copy(mediaType = feed.type) else item
        })
    }

    suspend fun genres(type: String): List<Genre> = get<GenreList>("genre/$type/list").genres

    suspend fun search(query: String, page: Int = 1): Paged =
        get("search/multi", mapOf("query" to query, "page" to page.toString(), "include_adult" to "false"))

    suspend fun trendingToday(): Paged = get("trending/all/day")

    suspend fun details(type: String, id: Int): Details =
        get("$type/$id", mapOf("append_to_response" to "credits,videos,recommendations,similar"))

    suspend fun season(tvId: Int, season: Int): SeasonDetails = get("tv/$tvId/season/$season")

    /** Checks a key without saving it. Throws with a readable message if it does not work. */
    suspend fun testKey(key: String) {
        get<GenreList>("genre/movie/list", key = key)
    }

    private suspend inline fun <reified T> get(
        path: String,
        params: Map<String, String> = emptyMap(),
        key: String? = null,
    ): T {
        val k = (key ?: keyProvider()).trim()
        if (k.isEmpty()) throw MissingKeyException()
        val body = fetch(path, params, k)
        return try {
            json.decodeFromString<T>(body)
        } catch (e: SerializationException) {
            throw TmdbException("TMDB sent data the app could not read.")
        } catch (e: IllegalArgumentException) {
            throw TmdbException("TMDB sent data the app could not read.")
        }
    }

    private suspend fun fetch(path: String, params: Map<String, String>, key: String): String =
        withContext(Dispatchers.IO) {
            val builder = "https://api.themoviedb.org/3/$path".toHttpUrl().newBuilder()
            params.forEach { (name, value) -> builder.addQueryParameter(name, value) }
            builder.addQueryParameter("language", "en-US")
            // v4 "API Read Access Token" is a long JWT that starts with eyJ; v3 key is 32 characters.
            val bearer = key.startsWith("eyJ")
            if (!bearer) builder.addQueryParameter("api_key", key)
            val request = Request.Builder()
                .url(builder.build())
                .header("Accept", "application/json")
                .apply { if (bearer) header("Authorization", "Bearer $key") }
                .build()
            client.newCall(request).execute().use { response ->
                val text = response.body?.string().orEmpty()
                when {
                    response.code == 401 -> throw TmdbException("TMDB did not accept this API key. Check it in Settings.")
                    response.code == 404 -> throw TmdbException("This title was not found on TMDB.")
                    response.code == 429 -> throw TmdbException("Too many requests. Wait a moment and try again.")
                    !response.isSuccessful -> throw TmdbException("TMDB error ${response.code}. Try again later.")
                }
                text
            }
        }
}
