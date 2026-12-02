package com.rakib.reelunestudio

import kotlinx.serialization.Serializable

// The same shapes the Reelune app reads (see reelune/.../data/Backend.kt). Keep the two in step.

@Serializable
data class Maintenance(val on: Boolean = false, val title: String = "", val message: String = "")

@Serializable
data class UpdateInfo(
    val versionCode: Int = 0,
    val versionName: String = "",
    val apkUrl: String = "",
    val notes: String = "",
    val force: Boolean = false,
)

@Serializable
data class Announcement(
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
data class Features(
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

@Serializable
data class NavTab(val id: String = "", val label: String = "", val visible: Boolean = true, val icon: String = "grid")

@Serializable
data class Website(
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
    val heroSource: String = "banners",
    val builtInCatalog: Boolean = true,
    val builtInTabs: Boolean = true,
    val builtInRows: Boolean = true,
    val genreRows: Boolean = true,
    val footer: String = "",
    val contentVersion: Long = 0,
    val maintenance: Maintenance = Maintenance(),
    val update: UpdateInfo = UpdateInfo(),
    val announcement: Announcement = Announcement(),
    val features: Features = Features(),
    val nav: List<NavTab> = defaultNav,
    val website: Website = Website(),
)

val defaultNav = listOf(
    NavTab("home", "Home"),
    NavTab("shorts", "Shorts"),
    NavTab("explore", "Explore"),
    NavTab("library", "Library"),
    NavTab("me", "Me"),
)

val builtInTabNames = mapOf(
    "home" to "Home",
    "shorts" to "Shorts",
    "explore" to "Explore",
    "library" to "Library",
    "me" to "Me",
)

/** Icons a category tab can use in the app. */
val tabIcons = listOf("grid", "tv", "play", "folder", "explore", "shorts", "library", "music", "star")

@Serializable
data class Category(
    val id: String = "",
    val name: String = "",
    val order: Int = 0,
    val visible: Boolean = true,
    val onHome: Boolean = true,
    val asTab: Boolean = false,
    val style: String = "wide",
)

@Serializable
data class Episode(
    val number: Int = 0,
    val title: String = "",
    val video: String = "",
    val thumb: String = "",
    val minutes: Int = 0,
    val description: String = "",
)

@Serializable
data class Title(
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
    val episodes: List<Episode> = emptyList(),
)

@Serializable
data class Banner(
    val id: String = "",
    val image: String = "",
    val title: String = "",
    val subtitle: String = "",
    val titleId: String = "",
    val link: String = "",
    val order: Int = 0,
    val visible: Boolean = true,
)

val titleTypes = listOf(
    "movie" to "Movie",
    "series" to "Series",
    "anime" to "Anime",
    "short" to "Short",
    "classic" to "Classic",
    "documentary" to "Documentary",
)

val cardStyles = listOf("wide" to "Wide cards", "poster" to "Posters", "large" to "Large cards")

/** A short random id for new documents. */
fun newId(): String {
    val chars = "abcdefghijkmnpqrstuvwxyz23456789"
    return (1..12).map { chars.random() }.joinToString("")
}
