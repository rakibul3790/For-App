package com.rakib.reelix.data

import android.content.Context
import android.net.Uri
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import java.security.MessageDigest
import kotlinx.serialization.Serializable
import kotlinx.serialization.decodeFromString
import kotlinx.serialization.json.Json

/**
 * Free titles. Videos and subtitles stream from Wikimedia Commons; thumbnails ship inside the app.
 * The list lives in assets/catalog.json, written at build time by tools/fetch_media.py.
 *
 * Only titles under licenses that allow commercial use are listed here
 * (Creative Commons Attribution, Attribution-ShareAlike, CC0 or public domain).
 * Wikimedia Commons itself accepts only such free licenses. The license and author
 * shown in the app are also read live from the file's Commons page.
 */
enum class FreeKind(val label: String) {
    Movie("Movies"),
    Anime("Anime & Animation"),
    Series("Series"),
    Short("Shorts"),
    Classic("Classics"),
    Documentary("Documentaries"),
}

@Serializable
data class FreeSub(val lang: String, val label: String)

/** One playable copy of a video: 240p, 360p, 480p, 720p, 1080p or the original file. */
@Serializable
data class FreeSource(val label: String, val height: Int = 0, val url: String)

@Serializable
data class FreeEpisode(
    val number: Int,
    val title: String,
    val file: String,
    val year: Int = 0,
    val minutes: Int = 0,
    val durationSec: Int = 0,
    val about: String = "",
    val license: String = "",
    val thumb: String? = null,
    val sources: List<FreeSource> = emptyList(),
    /** A direct video link added in Reelune Studio (instead of a Commons file). */
    val link: String = "",
    val thumbUrl: String? = null,
) {
    val image: String get() = thumbUrl ?: thumb?.let(::asset) ?: if (file.isBlank()) "" else Commons.thumb(file)
}

@Serializable
data class FreeTitle(
    val id: String,
    val title: String,
    val kinds: Set<FreeKind> = emptySet(),
    val year: Int = 0,
    val minutes: Int = 0,
    val durationSec: Int = 0,
    val genres: List<String> = emptyList(),
    val about: String = "",
    val credit: String = "",
    val license: String = "",
    val file: String = "",
    val audio: String = "English",
    val subs: List<FreeSub> = emptyList(),
    val episodes: List<FreeEpisode> = emptyList(),
    val kids: Boolean = false,
    val featured: Boolean = false,
    val thumb: String? = null,
    val wide: String? = null,
    val sources: List<FreeSource> = emptyList(),
    // ---- Titles added by link in Reelune Studio ----
    val link: String = "",
    val thumbUrl: String? = null,
    val wideUrl: String? = null,
    val cats: List<String> = emptyList(),
    val subUrl: String? = null,
    val subLang: String = "en",
    val rating: Double = 0.0,
    val online: Boolean = false,
) {
    val isSeries: Boolean get() = episodes.isNotEmpty()

    /** Pictures ship inside the app, so they show at once, even offline. */
    val image: String get() = thumbUrl ?: thumb?.let(::asset) ?: if (file.isBlank()) (wideUrl ?: "") else Commons.thumb(file)
    val wideImage: String get() = wideUrl ?: wide?.let(::asset) ?: thumbUrl ?: thumb?.let(::asset) ?: if (file.isBlank()) "" else Commons.thumb(file, 960)
    val meta: String
        get() = listOfNotNull(
            year.takeIf { it > 0 }?.toString(),
            if (isSeries) "${episodes.size} episode${if (episodes.size == 1) "" else "s"}" else minutes.takeIf { it > 0 }?.let { "$it min" },
            genres.firstOrNull(),
        ).joinToString(" • ")

    fun fileFor(episode: Int): String = episodes.getOrNull(episode)?.file ?: file
    fun imageFor(episode: Int): String = episodes.getOrNull(episode)?.image?.takeIf { it.isNotBlank() } ?: image

    /** The direct link of this title or episode, when it was added by link. */
    fun linkFor(episode: Int): String = episodes.getOrNull(episode)?.link?.takeIf { it.isNotBlank() } ?: link

    /** Every copy Commons has of this video, smallest first. */
    fun sourcesFor(episode: Int): List<FreeSource> {
        val direct = linkFor(episode)
        if (direct.isNotBlank()) return listOf(FreeSource("Original", 720, direct))
        val ep = episodes.getOrNull(episode)
        val list = if (ep != null) ep.sources else sources
        return list.ifEmpty { Commons.guessSources(fileFor(episode)) }
    }
}

private fun asset(path: String) = "file:///android_asset/$path"

/** Builds Wikimedia Commons addresses from a file name, the way Commons stores them. */
object Commons {
    private const val UPLOAD = "https://upload.wikimedia.org/wikipedia/commons"

    private fun key(file: String) = file.trim().replace(' ', '_')

    private fun hash(file: String): String {
        val bytes = MessageDigest.getInstance("MD5").digest(key(file).toByteArray(Charsets.UTF_8))
        return bytes.joinToString("") { "%02x".format(it) }
    }

    private fun enc(file: String): String = Uri.encode(key(file), "_-.()!,~")

    private fun dir(file: String): String {
        val h = hash(file)
        return "${h.substring(0, 1)}/${h.substring(0, 2)}"
    }

    fun original(file: String) = "$UPLOAD/${dir(file)}/${enc(file)}"

    /** A smaller copy that Commons makes for streaming (VP9 WebM). */
    fun transcode(file: String, height: Int) =
        "$UPLOAD/transcoded/${dir(file)}/${enc(file)}/${enc(file)}.${height}p.vp9.webm"

    // 500 and 960 are sizes Commons keeps ready, so they load fast.
    fun thumb(file: String, width: Int = 500) =
        "$UPLOAD/thumb/${dir(file)}/${enc(file)}/${width}px--${enc(file)}.jpg"

    fun page(file: String) = "https://commons.wikimedia.org/wiki/File:${enc(file)}"

    fun subtitle(file: String, lang: String) =
        "https://commons.wikimedia.org/w/index.php?title=TimedText:${enc(file)}.$lang.srt&action=raw"

    /** Used only when the build couldn't check the file: the usual Commons copies. */
    fun guessSources(file: String): List<FreeSource> {
        val list = listOf(360, 480, 720).map { FreeSource("${it}p", it, transcode(file, it)) }
        // Old Theora (.ogv) originals can't be decoded on Android, so only the copies work.
        return if (file.endsWith(".ogv", ignoreCase = true)) list else list + FreeSource("Original", 1080, original(file))
    }

    /**
     * The order to try copies in. "Auto" starts at 480p (360p with data saver), which plays smoothly
     * on almost any phone and connection, then steps down, then up.
     */
    fun ordered(all: List<FreeSource>, quality: String, dataSaver: Boolean): List<FreeSource> {
        if (all.isEmpty()) return all
        val picked = all.firstOrNull { it.label == quality }
        val target = picked?.height ?: if (dataSaver) 360 else 480
        val notOriginal = all.filter { it.label != "Original" }
        val down = notOriginal.filter { it.height <= target }.sortedByDescending { it.height }
        val up = notOriginal.filter { it.height > target }.sortedBy { it.height }
        val original = all.filter { it.label == "Original" }
        return (listOfNotNull(picked) + down + up + original).distinctBy { it.url }
    }
}

object FreeCatalog {
    private val json = Json { ignoreUnknownKeys = true; coerceInputValues = true }

    /**
     * Filled from the catalog that ships inside the app (checked against Commons when the app was built),
     * or from a newer copy the app downloaded from the latest build.
     */
    private var builtin: List<FreeTitle> by mutableStateOf(emptyList())

    /** Titles added by link in Reelune Studio (the online backend). */
    var onlineTitles: List<FreeTitle> by mutableStateOf(emptyList())
        private set

    /** Everything: Studio titles first, then the built-in free catalog (unless Studio turned it off). */
    val titles: List<FreeTitle>
        get() = if (Remote.config.builtInCatalog) onlineTitles + builtin else onlineTitles

    fun setOnline(list: List<FreeTitle>) {
        onlineTitles = list
    }

    /** Where each build publishes its catalog, so new free titles reach the app without a new APK. */
    private const val REMOTE = "https://github.com/rakibul3790/For-App/releases/download/reelune-latest/catalog.json"
    private const val CACHE = "catalog_remote.json"

    private fun parse(text: String): List<FreeTitle> = json.decodeFromString<List<FreeTitle>>(text)

    /** Pictures that are not inside this APK fall back to Commons thumbnails. */
    private fun fixThumbs(context: Context, list: List<FreeTitle>): List<FreeTitle> {
        val have = runCatching { context.assets.list("thumbs")?.toSet() }.getOrNull().orEmpty()
        fun ok(path: String?) = path != null && path.substringAfterLast('/') in have
        return list.map { t ->
            t.copy(
                thumb = t.thumb.takeIf(::ok),
                wide = t.wide.takeIf(::ok),
                episodes = t.episodes.map { e -> e.copy(thumb = e.thumb.takeIf(::ok)) },
            )
        }
    }

    fun init(context: Context) {
        if (builtin.isNotEmpty()) return
        val bundled = try {
            context.assets.open("catalog.json").bufferedReader().use { parse(it.readText()) }
        } catch (e: Exception) {
            emptyList()
        }
        // A downloaded copy counts only if it is newer than this install, and only if it is not smaller.
        val cached = try {
            val f = java.io.File(context.filesDir, CACHE)
            val installed = context.packageManager.getPackageInfo(context.packageName, 0).lastUpdateTime
            if (f.exists() && f.lastModified() > installed) fixThumbs(context, parse(f.readText())) else emptyList()
        } catch (e: Exception) {
            emptyList()
        }
        builtin = if (cached.size >= bundled.size && cached.isNotEmpty()) cached else bundled
    }

    /** Fetches the newest catalog in the background. New titles show at once; nothing changes if it fails. */
    fun refresh(context: Context, client: okhttp3.OkHttpClient) {
        try {
            val req = okhttp3.Request.Builder().url(REMOTE).build()
            client.newCall(req).execute().use { r ->
                if (!r.isSuccessful) return
                val text = r.body?.string() ?: return
                if (text.length > 5_000_000) return
                val list = parse(text)
                if (list.size < 5 || list.size < builtin.size) return
                java.io.File(context.filesDir, CACHE).writeText(text)
                val fixed = fixThumbs(context, list)
                if (fixed.map { it.id } != builtin.map { it.id }) builtin = fixed
            }
        } catch (e: Exception) {
            // Offline or the release has no catalog yet: keep what we have.
        }
    }

    /** The free title (and episode) that a history or download address belongs to. */
    fun byKey(key: String): Pair<FreeTitle, Int>? {
        for (t in titles) {
            val count = maxOf(1, t.episodes.size)
            for (ep in 0 until count) if (keyFor(t, ep) == key) return t to ep
        }
        return null
    }

    fun forKids(t: FreeTitle): Boolean = t.kids

    /** Titles the current profile may see. */
    val visible: List<FreeTitle> get() = if (KidsMode.on) titles.filter(::forKids) else titles

    fun byId(id: String?): FreeTitle? = titles.firstOrNull { it.id == id }

    fun of(kind: FreeKind): List<FreeTitle> = visible.filter { kind in it.kinds }

    val featured: List<FreeTitle>
        get() = visible.filter { it.featured }.ifEmpty { visible.filter { FreeKind.Short !in it.kinds } }.take(8)

    /** Titles to suggest under a video. */
    fun related(current: FreeTitle?): List<FreeTitle> {
        val pool = visible.filter { it.id != current?.id && (FreeKind.Short !in it.kinds || it.isSeries) }
        if (current == null) return pool
        val same = pool.filter { t -> t.kinds.any { it in current.kinds && it != FreeKind.Movie } || t.genres.any { it in current.genres } }
        return (same + pool).distinctBy { it.id }
    }

    /** Address used as the history key and for "Continue watching". */
    fun keyFor(title: FreeTitle, episode: Int): String =
        title.linkFor(episode).takeIf { it.isNotBlank() } ?: Commons.original(title.fileFor(episode))

    /** The web page to share for a title: its Commons page, or its own link. */
    fun shareLink(title: FreeTitle, episode: Int): String =
        title.linkFor(episode).takeIf { it.isNotBlank() } ?: Commons.page(title.fileFor(episode))
}

/** On while a Kids profile is in use. Screens hide everything that isn't kid-friendly. */
object KidsMode {
    var on by mutableStateOf(false)
}
