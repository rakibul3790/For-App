package com.rakib.reelix.data

import android.net.Uri
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Locale

enum class RowStyle { Poster, Ranked, Wide }

/** One list of titles from TMDB: a path, its query and the media type it holds. */
data class Feed(
    val title: String,
    val path: String,
    val type: String, // "movie", "tv" or "all"
    val params: Map<String, String> = emptyMap(),
    val style: RowStyle = RowStyle.Poster,
) {
    val key: String get() = "$path?${params.entries.sortedBy { it.key }.joinToString("&") { "${it.key}=${it.value}" }}"

    fun route(): String {
        val p = params.entries.joinToString("&") { "${it.key}=${it.value}" }
        return "list?title=${Uri.encode(title)}&path=${Uri.encode(path)}&type=$type&params=${Uri.encode(p)}"
    }

    companion object {
        fun decodeParams(raw: String?): Map<String, String> =
            raw.orEmpty().split("&").filter { it.contains("=") }.associate {
                val parts = it.split("=", limit = 2)
                parts[0] to parts[1]
            }
    }
}

data class HomeTab(
    val title: String,
    val hero: Feed,
    val rows: List<Feed>,
    val genreType: String?,
    val showContinue: Boolean = false,
)

object Feeds {
    private val anime = mapOf("with_genres" to "16", "with_original_language" to "ja")
    private val kdrama = mapOf("with_original_language" to "ko", "without_genres" to "16,10764,10767")
    private val popular = mapOf("sort_by" to "popularity.desc")

    private fun day(offset: Int): String {
        val c = Calendar.getInstance()
        c.add(Calendar.DAY_OF_YEAR, offset)
        return SimpleDateFormat("yyyy-MM-dd", Locale.US).format(c.time)
    }

    private fun genre(title: String, type: String, id: String) =
        Feed(title, "discover/$type", type, popular + ("with_genres" to id) + ("vote_count.gte" to "50"))

    val tabs: List<HomeTab> by lazy {
        listOf(
            HomeTab(
                title = "For You",
                hero = Feed("Trending", "trending/all/week", "all"),
                rows = listOf(
                    Feed("Top 10 Today", "trending/all/day", "all", style = RowStyle.Ranked),
                    Feed("Trending Movies", "trending/movie/week", "movie"),
                    Feed("Trending Series", "trending/tv/week", "tv", style = RowStyle.Wide),
                    Feed("Popular Anime", "discover/tv", "tv", anime + popular),
                    Feed("Blockbuster Hits", "movie/top_rated", "movie"),
                    Feed("K-Drama Picks", "discover/tv", "tv", kdrama + popular),
                    Feed("Coming Soon", "movie/upcoming", "movie", style = RowStyle.Wide),
                ),
                genreType = null,
                showContinue = true,
            ),
            HomeTab(
                title = "Movies",
                hero = Feed("Now Playing", "movie/now_playing", "movie"),
                rows = listOf(
                    Feed("In Theatres", "movie/now_playing", "movie"),
                    Feed("Top 10 Movies This Week", "trending/movie/week", "movie", style = RowStyle.Ranked),
                    Feed("Popular Movies", "movie/popular", "movie"),
                    Feed("Top Rated", "movie/top_rated", "movie"),
                    Feed("Coming Soon", "movie/upcoming", "movie", style = RowStyle.Wide),
                    genre("Action", "movie", "28"),
                    genre("Comedy", "movie", "35"),
                    genre("Horror", "movie", "27"),
                    genre("Sci-Fi", "movie", "878"),
                    genre("Romance", "movie", "10749"),
                    genre("Family & Animation", "movie", "16"),
                ),
                genreType = "movie",
            ),
            HomeTab(
                title = "TV Shows",
                hero = Feed("Trending Series", "trending/tv/week", "tv"),
                rows = listOf(
                    Feed("Airing Today", "tv/airing_today", "tv"),
                    Feed("Top 10 Series Today", "trending/tv/day", "tv", style = RowStyle.Ranked),
                    Feed("Popular Series", "tv/popular", "tv"),
                    Feed("On The Air", "tv/on_the_air", "tv", style = RowStyle.Wide),
                    Feed("Top Rated Series", "tv/top_rated", "tv"),
                    genre("Crime", "tv", "80"),
                    genre("Drama", "tv", "18"),
                    genre("Sci-Fi & Fantasy", "tv", "10765"),
                    genre("Mystery", "tv", "9648"),
                    genre("Documentary", "tv", "99"),
                ),
                genreType = "tv",
            ),
            HomeTab(
                title = "Anime",
                hero = Feed("Trending Anime", "discover/tv", "tv", anime + popular),
                rows = listOf(
                    Feed("Airing This Week", "discover/tv", "tv",
                        anime + popular + ("air_date.gte" to day(-7)) + ("air_date.lte" to day(7))),
                    Feed("Top 10 Anime", "discover/tv", "tv",
                        anime + ("sort_by" to "vote_average.desc") + ("vote_count.gte" to "800"), RowStyle.Ranked),
                    Feed("Popular Anime", "discover/tv", "tv", anime + popular),
                    Feed("Anime Movies", "discover/movie", "movie", anime + popular, RowStyle.Wide),
                    Feed("Top Rated Anime", "discover/tv", "tv",
                        anime + ("sort_by" to "vote_average.desc") + ("vote_count.gte" to "300")),
                    Feed("Action & Adventure", "discover/tv", "tv",
                        anime + popular + ("with_genres" to "16,10759")),
                    Feed("Fantasy Worlds", "discover/tv", "tv",
                        anime + popular + ("with_genres" to "16,10765")),
                    Feed("Comedy Anime", "discover/tv", "tv",
                        anime + popular + ("with_genres" to "16,35")),
                ),
                genreType = null,
            ),
            HomeTab(
                title = "K-Drama",
                hero = Feed("Popular K-Drama", "discover/tv", "tv", kdrama + popular),
                rows = listOf(
                    Feed("Popular K-Drama", "discover/tv", "tv", kdrama + popular),
                    Feed("Top 10 K-Drama", "discover/tv", "tv",
                        kdrama + ("sort_by" to "vote_average.desc") + ("vote_count.gte" to "200"), RowStyle.Ranked),
                    Feed("New K-Drama", "discover/tv", "tv",
                        kdrama + ("sort_by" to "first_air_date.desc") + ("first_air_date.lte" to day(0)) + ("vote_count.gte" to "5")),
                    Feed("Korean Movies", "discover/movie", "movie",
                        popular + ("with_original_language" to "ko"), RowStyle.Wide),
                    Feed("C-Drama", "discover/tv", "tv",
                        popular + ("with_original_language" to "zh") + ("without_genres" to "16,10764,10767")),
                    Feed("J-Drama", "discover/tv", "tv",
                        popular + ("with_original_language" to "ja") + ("without_genres" to "16,10764,10767")),
                    Feed("Bollywood Movies", "discover/movie", "movie",
                        popular + ("with_original_language" to "hi")),
                ),
                genreType = null,
            ),
        )
    }

    fun trendingAll() = Feed("Trending", "trending/all/day", "all")
}
