package com.rakib.reelix.data

import kotlinx.serialization.SerialName
import kotlinx.serialization.Serializable

// ---------- TMDB ----------

@Serializable
data class Paged(
    val page: Int = 1,
    val results: List<MediaItem> = emptyList(),
    @SerialName("total_pages") val totalPages: Int = 1,
    @SerialName("total_results") val totalResults: Int = 0,
)

@Serializable
data class MediaItem(
    val id: Int = 0,
    val title: String? = null,
    val name: String? = null,
    @SerialName("original_language") val originalLanguage: String? = null,
    @SerialName("poster_path") val posterPath: String? = null,
    @SerialName("backdrop_path") val backdropPath: String? = null,
    val overview: String? = null,
    @SerialName("vote_average") val voteAverage: Double = 0.0,
    @SerialName("release_date") val releaseDate: String? = null,
    @SerialName("first_air_date") val firstAirDate: String? = null,
    @SerialName("media_type") val mediaType: String? = null,
    @SerialName("genre_ids") val genreIds: List<Int> = emptyList(),
) {
    val displayTitle: String get() = title ?: name ?: ""
    val year: String get() = (releaseDate ?: firstAirDate).orEmpty().take(4)
    val isAnime: Boolean get() = 16 in genreIds && originalLanguage == "ja"
    val isPlayable: Boolean get() = mediaType == "movie" || mediaType == "tv"
}

@Serializable
data class Genre(val id: Int = 0, val name: String = "")

@Serializable
data class GenreList(val genres: List<Genre> = emptyList())

@Serializable
data class Language(@SerialName("english_name") val englishName: String = "", val name: String = "")

@Serializable
data class Country(val name: String = "")

@Serializable
data class Person(val id: Int = 0, val name: String = "")

@Serializable
data class Credits(val cast: List<Cast> = emptyList(), val crew: List<Crew> = emptyList())

@Serializable
data class Cast(
    val id: Int = 0,
    val name: String = "",
    val character: String? = null,
    @SerialName("profile_path") val profilePath: String? = null,
)

@Serializable
data class Crew(val id: Int = 0, val name: String = "", val job: String = "")

@Serializable
data class Videos(val results: List<Video> = emptyList())

@Serializable
data class Video(
    val key: String = "",
    val site: String = "",
    val type: String = "",
    val name: String = "",
    val official: Boolean = false,
)

@Serializable
data class Season(
    val id: Int = 0,
    val name: String = "",
    @SerialName("season_number") val seasonNumber: Int = 0,
    @SerialName("episode_count") val episodeCount: Int = 0,
    @SerialName("poster_path") val posterPath: String? = null,
    @SerialName("air_date") val airDate: String? = null,
)

@Serializable
data class SeasonDetails(
    val id: Int = 0,
    val name: String = "",
    @SerialName("season_number") val seasonNumber: Int = 0,
    val episodes: List<Episode> = emptyList(),
)

@Serializable
data class Episode(
    val id: Int = 0,
    val name: String = "",
    val overview: String? = null,
    @SerialName("episode_number") val episodeNumber: Int = 0,
    @SerialName("season_number") val seasonNumber: Int = 0,
    @SerialName("still_path") val stillPath: String? = null,
    val runtime: Int? = null,
    @SerialName("air_date") val airDate: String? = null,
    @SerialName("vote_average") val voteAverage: Double = 0.0,
)

@Serializable
data class Details(
    val id: Int = 0,
    val title: String? = null,
    val name: String? = null,
    val tagline: String? = null,
    val overview: String? = null,
    @SerialName("poster_path") val posterPath: String? = null,
    @SerialName("backdrop_path") val backdropPath: String? = null,
    @SerialName("vote_average") val voteAverage: Double = 0.0,
    @SerialName("vote_count") val voteCount: Int = 0,
    @SerialName("release_date") val releaseDate: String? = null,
    @SerialName("first_air_date") val firstAirDate: String? = null,
    val runtime: Int? = null,
    @SerialName("episode_run_time") val episodeRunTime: List<Int> = emptyList(),
    @SerialName("number_of_seasons") val numberOfSeasons: Int? = null,
    @SerialName("number_of_episodes") val numberOfEpisodes: Int? = null,
    val genres: List<Genre> = emptyList(),
    val status: String? = null,
    @SerialName("original_language") val originalLanguage: String? = null,
    @SerialName("spoken_languages") val spokenLanguages: List<Language> = emptyList(),
    @SerialName("production_countries") val productionCountries: List<Country> = emptyList(),
    @SerialName("created_by") val createdBy: List<Person> = emptyList(),
    val credits: Credits? = null,
    val videos: Videos? = null,
    val recommendations: Paged? = null,
    val similar: Paged? = null,
    val seasons: List<Season> = emptyList(),
) {
    val displayTitle: String get() = title ?: name ?: ""
    val year: String get() = (releaseDate ?: firstAirDate).orEmpty().take(4)
    val runtimeText: String
        get() {
            val m = runtime ?: episodeRunTime.firstOrNull() ?: 0
            return when {
                m <= 0 -> ""
                m >= 60 -> "${m / 60}h ${m % 60}m"
                else -> "${m}m"
            }
        }
}

// ---------- Stored on the phone ----------

@Serializable
data class SavedItem(
    val id: Int,
    val type: String,
    val title: String,
    val posterPath: String? = null,
    val year: String = "",
    val rating: Double = 0.0,
    val addedAt: Long = 0,
)

@Serializable
data class MyVideo(
    val id: String,
    val title: String,
    val uri: String,
    val addedAt: Long = 0,
    val isLocal: Boolean = false,
)

/** One entry in the watch history. key = the video address (link or file). */
@Serializable
data class WatchEntry(
    val key: String,
    val title: String,
    val subtitle: String = "",
    val image: String? = null,
    val tmdbType: String? = null,
    val tmdbId: Int = 0,
    val position: Long = 0,
    val duration: Long = 0,
    val updatedAt: Long = 0,
) {
    val progress: Float get() = if (duration > 0) (position.toFloat() / duration).coerceIn(0f, 1f) else 0f
    val unfinished: Boolean get() = duration > 0 && position > 5_000 && position < duration - 15_000
}

@Serializable
data class DownloadJob(
    val id: Long,
    val title: String,
    val fileName: String,
    val startedAt: Long = 0,
)

/** A comment someone wrote on a video. Saved on this phone only. */
@Serializable
data class Comment(
    val id: Long,
    val author: String,
    val text: String,
    val at: Long,
)

/** Someone who watches on this phone. Kids profiles see only kid-friendly titles. */
@Serializable
data class Profile(
    val id: String,
    val name: String,
    val color: Int = 0,
    val kids: Boolean = false,
    /** A 4-digit PIN asked before switching to this profile. Empty means no lock. */
    val pin: String = "",
) {
    val locked: Boolean get() = pin.length == 4

    companion object {
        const val MAIN = "main"
    }
}
