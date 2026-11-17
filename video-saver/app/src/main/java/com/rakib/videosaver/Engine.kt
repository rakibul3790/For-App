package com.rakib.videosaver

import android.content.Context
import com.yausername.ffmpeg.FFmpeg
import com.yausername.youtubedl_android.YoutubeDL
import com.yausername.youtubedl_android.YoutubeDLRequest
import kotlinx.coroutines.CompletableDeferred
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.coroutineScope
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext
import kotlinx.coroutines.withTimeoutOrNull
import org.json.JSONArray
import org.json.JSONObject
import java.net.HttpURLConnection
import java.net.URL
import java.util.Locale
import java.util.concurrent.ConcurrentHashMap

enum class Kind { VIDEO, AUDIO }

/** A direct media URL whose size can be asked from the server when yt-dlp doesn't know it. */
data class Probe(val url: String, val headers: Map<String, String>)

/** One choice in the quality list, e.g. "1080p" or "MP3 320 kbps". */
data class DownloadOption(
    val kind: Kind,
    val label: String,
    val badge: String,
    val detail: String,
    val sizeBytes: Long,
    /** true = size comes from the server (exact); false = estimated from bitrate */
    val sizeExact: Boolean,
    val args: List<String>,
    val fps: Int = 0,
    val probes: List<Probe> = emptyList(),
    /** bytes added on top of the probed size (a track whose size is already known exactly) */
    val probeExtra: Long = 0,
)

data class MediaInfo(
    val url: String,
    val title: String,
    val thumbnail: String?,
    val durationSec: Int,
    val uploader: String?,
    val site: String,
    val video: List<DownloadOption>,
    val audio: List<DownloadOption>,
    val sizesResolved: Boolean = false,
)

/**
 * Wraps the yt-dlp engine (Python + yt-dlp + FFmpeg bundled inside the app).
 * yt-dlp is what actually understands YouTube, Facebook, Instagram, TikTok and 1000+ other sites.
 */
object Engine {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private val ready = CompletableDeferred<Unit>()
    private val updateLock = Mutex()
    private lateinit var appContext: Context

    private val _status = MutableStateFlow("Starting…")
    val status: StateFlow<String> = _status

    private val _busy = MutableStateFlow(true)
    val busy: StateFlow<Boolean> = _busy

    private const val UPDATE_EVERY_MS = 12L * 60 * 60 * 1000

    fun start(context: Context) {
        appContext = context.applicationContext
        scope.launch {
            try {
                _status.value = "Preparing engine…"
                YoutubeDL.init(appContext)
                FFmpeg.init(appContext)
                val prefs = appContext.getSharedPreferences("engine", Context.MODE_PRIVATE)
                val last = prefs.getLong("last_update", 0L)
                if (last == 0L) {
                    // The engine bundled in the APK is older than the sites' latest changes,
                    // so on the very first launch we update it before the first download.
                    _status.value = "Updating engine (first time only)…"
                    update()
                    ready.complete(Unit)
                } else {
                    ready.complete(Unit)
                    if (System.currentTimeMillis() - last > UPDATE_EVERY_MS) update()
                }
                showVersion()
            } catch (t: Throwable) {
                _status.value = "Engine failed to start: ${t.message?.take(80)}"
                ready.completeExceptionally(t)
            } finally {
                _busy.value = false
            }
        }
    }

    private fun showVersion() {
        val v = runCatching { YoutubeDL.versionName(appContext) ?: YoutubeDL.version(appContext) }.getOrNull()
        _status.value = if (v.isNullOrBlank()) "Engine ready" else "Engine $v"
    }

    suspend fun awaitReady() = ready.await()

    /** Downloads the newest yt-dlp from its official GitHub releases. Returns a short result message. */
    suspend fun update(): String = withContext(Dispatchers.IO) {
        updateLock.withLock {
            _busy.value = true
            try {
                val res = YoutubeDL.updateYoutubeDL(appContext, YoutubeDL.UpdateChannel.STABLE)
                appContext.getSharedPreferences("engine", Context.MODE_PRIVATE)
                    .edit().putLong("last_update", System.currentTimeMillis()).apply()
                showVersion()
                if (res == YoutubeDL.UpdateStatus.ALREADY_UP_TO_DATE) "Engine is already up to date" else "Engine updated"
            } catch (t: Throwable) {
                showVersion()
                "Update failed: ${friendly(t)}"
            } finally {
                _busy.value = false
            }
        }
    }

    suspend fun fetchInfo(url: String): MediaInfo = withContext(Dispatchers.IO) {
        awaitReady()
        val req = YoutubeDLRequest(url).apply {
            addOption("--dump-single-json")
            addOption("--no-playlist")
            addOption("--no-warnings")
            addOption("--socket-timeout", "20")
        }
        val resp = YoutubeDL.execute(req, null, null)
        val text = resp.out.trim()
        val start = text.indexOf('{')
        if (start < 0) throw IllegalStateException("Could not read video information")
        var json = JSONObject(text.substring(start))
        // Posts with several videos (e.g. an Instagram carousel) come back as a list: use the first video.
        if (!json.has("formats") && json.optJSONArray("entries") != null) {
            val entries = json.getJSONArray("entries")
            for (i in 0 until entries.length()) {
                val e = entries.optJSONObject(i) ?: continue
                if (e.has("formats") || e.has("url")) { json = e; break }
            }
        }
        parse(json, url, Settings.now.preferH264)
    }

    // ---------------------------------------------------------------- real file sizes

    private val sizeCache = ConcurrentHashMap<String, Long>()

    /**
     * Many sites (Instagram, Facebook, TikTok…) don't tell yt-dlp the file size.
     * Here we ask the media server directly so every quality shows its real size.
     */
    suspend fun resolveSizes(info: MediaInfo): MediaInfo = withContext(Dispatchers.IO) {
        val result = withTimeoutOrNull(12_000) {
            coroutineScope {
                val video = info.video.map { o -> async { resolveOne(o) } }
                val audio = info.audio.map { o -> async { resolveOne(o) } }
                info.copy(video = video.awaitAll(), audio = audio.awaitAll(), sizesResolved = true)
            }
        }
        result ?: info.copy(sizesResolved = true)
    }

    private suspend fun resolveOne(o: DownloadOption): DownloadOption = coroutineScope {
        if (o.probes.isEmpty()) return@coroutineScope o
        val sizes = o.probes.map { p -> async { contentLength(p) } }.awaitAll()
        if (sizes.any { it <= 0 }) o
        else o.copy(sizeBytes = sizes.sum() + o.probeExtra, sizeExact = true)
    }

    private fun contentLength(p: Probe): Long {
        sizeCache[p.url]?.let { return it }
        fun open(method: String): HttpURLConnection =
            (URL(p.url).openConnection() as HttpURLConnection).apply {
                requestMethod = method
                connectTimeout = 7000
                readTimeout = 7000
                instanceFollowRedirects = true
                p.headers.forEach { (k, v) -> setRequestProperty(k, v) }
                if (method == "GET") setRequestProperty("Range", "bytes=0-0")
            }
        val head = runCatching {
            val c = open("HEAD")
            try {
                if (c.responseCode in 200..299) c.getHeaderField("Content-Length")?.toLongOrNull() ?: -1L else -1L
            } finally { c.disconnect() }
        }.getOrDefault(-1L)
        val size = if (head > 0) head else runCatching {
            // Some servers refuse HEAD: ask for one byte and read the total from Content-Range.
            val c = open("GET")
            try {
                val total = c.getHeaderField("Content-Range")?.substringAfterLast('/')?.toLongOrNull()
                total ?: if (c.responseCode == 200) (c.getHeaderField("Content-Length")?.toLongOrNull() ?: -1L) else -1L
            } finally { c.disconnect() }
        }.getOrDefault(-1L)
        if (size > 0) sizeCache[p.url] = size
        return size
    }

    // ---------------------------------------------------------------- parsing

    private class Fmt(
        val id: String,
        val ext: String,
        val vcodec: String?,
        val acodec: String?,
        val short: Int,
        val fps: Int,
        val tbr: Double,
        val size: Long,
        val exact: Boolean,
        val url: String?,
        val protocol: String,
        val headers: Map<String, String>,
    ) {
        val hasVideo get() = short > 0 || (vcodec != null && vcodec != "none")
        val audioOnly get() = vcodec == "none" && acodec != null && acodec != "none"
        val isH264 get() = vcodec?.let { it.startsWith("avc") || it.startsWith("h264") } == true
        val probe: Probe?
            get() = if (url != null && (protocol == "https" || protocol == "http" || protocol.isEmpty()) && !url.contains(".m3u8"))
                Probe(url, headers) else null
        val codecName: String
            get() {
                val v = vcodec ?: return ""
                return when {
                    isH264 -> "H.264"
                    v.startsWith("vp9") || v.startsWith("vp09") -> "VP9"
                    v.startsWith("av01") -> "AV1"
                    v.startsWith("hev") || v.startsWith("hvc") || v.startsWith("h265") || v.contains("bytevc1") -> "H.265"
                    else -> ""
                }
            }
    }

    private fun JSONObject.str(key: String): String? =
        if (!has(key) || isNull(key)) null else optString(key).takeIf { it.isNotBlank() && it != "null" }

    private fun JSONObject.num(key: String): Double {
        val d = optDouble(key, Double.NaN)
        return if (d.isNaN() || d < 0) 0.0 else d
    }

    private fun headersOf(o: JSONObject): Map<String, String> {
        val h = o.optJSONObject("http_headers") ?: return emptyMap()
        val m = HashMap<String, String>()
        h.keys().forEach { k -> h.str(k)?.let { m[k] = it } }
        return m
    }

    private fun parse(json: JSONObject, url: String, preferH264: Boolean): MediaInfo {
        val duration = json.num("duration")
        val formats: JSONArray = json.optJSONArray("formats") ?: JSONArray().also { arr -> arr.put(json) }
        val topHeaders = headersOf(json)

        val list = mutableListOf<Fmt>()
        for (i in 0 until formats.length()) {
            val o = formats.optJSONObject(i) ?: continue
            val ext = o.str("ext") ?: ""
            val note = (o.str("format_note") ?: "").lowercase(Locale.ROOT)
            if (ext == "mhtml" || note.contains("storyboard")) continue
            val w = o.num("width").toInt()
            val h = o.num("height").toInt()
            val short = if (w > 0 && h > 0) minOf(w, h) else h
            val tbr = o.num("tbr")
            var size = o.num("filesize").toLong()
            val exact = size > 0
            if (size <= 0) size = o.num("filesize_approx").toLong()
            if (size <= 0 && tbr > 0 && duration > 0) size = (tbr * 125 * duration).toLong()
            list += Fmt(
                o.str("format_id") ?: "", ext, o.str("vcodec"), o.str("acodec"), short, o.num("fps").toInt(), tbr,
                size, exact, o.str("url"), o.str("protocol") ?: "", headersOf(o).ifEmpty { topHeaders },
            )
        }

        val bestAudio: Fmt? = list.filter { it.audioOnly }.maxWithOrNull(compareBy<Fmt>({ it.ext == "m4a" }, { it.tbr }))

        val video = mutableListOf<DownloadOption>()
        list.filter { it.hasVideo && it.short > 0 }
            .groupBy { it.short }
            .toSortedMap(compareByDescending<Int> { it })
            .forEach { (p, group) ->
                val pick = group.maxWithOrNull(
                    if (preferH264) compareBy<Fmt>({ it.isH264 }, { it.tbr }) else compareBy<Fmt>({ it.tbr })
                ) ?: return@forEach
                val audioTrack: Fmt? = if (pick.acodec == "none") bestAudio else null
                val size = if (pick.size > 0) pick.size + (audioTrack?.size ?: 0L) else 0L
                val exact = pick.exact && (audioTrack == null || audioTrack.exact)
                val fps = group.maxOf { it.fps }
                // Ask yt-dlp for exactly the tracks we measured, with a safe fallback.
                val selector = buildString {
                    if (pick.id.isNotEmpty()) {
                        if (audioTrack != null && audioTrack.id.isNotEmpty()) append(pick.id).append('+').append(audioTrack.id).append('/')
                        append(pick.id).append('/')
                    }
                    append("bv*+ba/b")
                }
                // Probe every track whose size isn't known exactly.
                val probes = mutableListOf<Probe>()
                var extra = 0L
                var probeable = true
                for (t in listOfNotNull(pick, audioTrack)) {
                    if (t.exact) extra += t.size
                    else t.probe?.let { probes += it } ?: run { probeable = false }
                }
                video += DownloadOption(
                    kind = Kind.VIDEO,
                    label = "${p}p",
                    badge = badgeFor(p),
                    detail = listOf(qualityName(p), "MP4", pick.codecName).filter { it.isNotEmpty() }.joinToString(" · "),
                    sizeBytes = size,
                    sizeExact = exact,
                    fps = fps,
                    args = listOf(
                        "-f", selector,
                        "-S", "res:$p" + if (preferH264) ",vcodec:h264,acodec:aac" else "",
                        "--merge-output-format", "mp4",
                    ),
                    probes = if (probeable) probes else emptyList(),
                    probeExtra = extra,
                )
            }
        if (video.isEmpty()) {
            val only = list.firstOrNull()
            video += DownloadOption(
                Kind.VIDEO, "Best quality", "HQ", "Highest available · MP4", only?.size ?: 0L, only?.exact == true,
                listOf("-f", "bv*+ba/b", "-S", "vcodec:h264,acodec:aac", "--merge-output-format", "mp4"),
                probes = listOfNotNull(only?.takeIf { !it.exact }?.probe),
            )
        }

        val dur = duration.toLong()
        val audioProbe = bestAudio?.takeIf { !it.exact }?.probe
        val audio = listOf(
            DownloadOption(
                Kind.AUDIO, "MP3", "320", "320 kbps · Best quality", if (dur > 0) dur * 40_000L else 0L, dur > 0,
                listOf("-f", "ba/b", "-x", "--audio-format", "mp3", "--audio-quality", "320K"),
            ),
            DownloadOption(
                Kind.AUDIO, "MP3", "128", "128 kbps · Smaller file", if (dur > 0) dur * 16_000L else 0L, dur > 0,
                listOf("-f", "ba/b", "-x", "--audio-format", "mp3", "--audio-quality", "128K"),
            ),
            DownloadOption(
                Kind.AUDIO, "M4A", "AAC", "Original audio · No re-encoding", bestAudio?.size ?: 0L, bestAudio?.exact == true,
                listOf("-f", (bestAudio?.id?.takeIf { it.isNotEmpty() }?.let { "$it/" } ?: "") + "ba[ext=m4a]/ba/b", "-x", "--audio-format", "m4a"),
                probes = listOfNotNull(audioProbe),
            ),
        )

        val title = json.str("title") ?: json.str("fulltitle") ?: "Video"
        return MediaInfo(
            url = json.str("webpage_url") ?: url,
            title = title,
            thumbnail = json.str("thumbnail") ?: bestThumb(json),
            durationSec = dur.toInt(),
            uploader = json.str("uploader") ?: json.str("channel") ?: json.str("uploader_id"),
            site = siteName(json.str("extractor_key") ?: json.str("extractor") ?: ""),
            video = video.take(10),
            audio = audio,
        )
    }

    private fun siteName(key: String): String {
        val k = key.lowercase(Locale.ROOT)
        return when {
            k.startsWith("youtube") -> "YouTube"
            k.startsWith("facebook") -> "Facebook"
            k.startsWith("instagram") -> "Instagram"
            k.startsWith("tiktok") -> "TikTok"
            k.startsWith("twitter") -> "X"
            else -> key.removeSuffix("IE").ifBlank { "Web" }
        }
    }

    private fun bestThumb(json: JSONObject): String? {
        val arr = json.optJSONArray("thumbnails") ?: return null
        for (i in arr.length() - 1 downTo 0) {
            val u = arr.optJSONObject(i)?.str("url")
            if (u != null) return u
        }
        return null
    }

    private fun badgeFor(p: Int) = when {
        p >= 4320 -> "8K"
        p >= 2160 -> "4K"
        p >= 1440 -> "2K"
        p >= 1080 -> "FHD"
        p >= 720 -> "HD"
        else -> "SD"
    }

    private fun qualityName(p: Int) = when {
        p >= 2160 -> "Ultra HD"
        p >= 1440 -> "Quad HD"
        p >= 1080 -> "Full HD"
        p >= 720 -> "HD"
        p >= 480 -> "Standard"
        else -> "Low"
    }

    /** Turns raw yt-dlp errors into a short sentence. */
    fun friendly(t: Throwable): String {
        val raw = (t.message ?: t.javaClass.simpleName)
        val msg = raw.lowercase(Locale.ROOT)
        return when {
            "unable to resolve host" in msg || "network is unreachable" in msg || "timed out" in msg ||
                "connection" in msg && "error" in msg -> "No internet connection, or the site did not answer."
            "unsupported url" in msg -> "This link is not supported. Share the video itself (not a profile or page)."
            "private" in msg || "login" in msg || "log in" in msg || "cookies" in msg || "sign in" in msg ->
                "This video is private, age-restricted or needs a login, so it can't be downloaded."
            "not available" in msg || "unavailable" in msg -> "This video is not available (removed or blocked in your region)."
            "no video formats" in msg || "requested format is not available" in msg ->
                "No downloadable video was found at this link."
            else -> raw.lines().firstOrNull { it.contains("ERROR", true) }?.substringAfter("ERROR:")?.trim()?.take(220)
                ?: raw.lines().firstOrNull { it.isNotBlank() }?.take(220) ?: "Something went wrong."
        }
    }
}

fun formatSize(bytes: Long): String = when {
    bytes <= 0 -> ""
    bytes >= 1L shl 30 -> String.format(Locale.US, "%.2f GB", bytes / (1024.0 * 1024 * 1024))
    bytes >= 1L shl 20 -> String.format(Locale.US, "%.1f MB", bytes / (1024.0 * 1024))
    else -> String.format(Locale.US, "%d KB", (bytes / 1024).coerceAtLeast(1))
}

fun formatDuration(sec: Int): String {
    if (sec <= 0) return ""
    val h = sec / 3600; val m = (sec % 3600) / 60; val s = sec % 60
    return if (h > 0) String.format(Locale.US, "%d:%02d:%02d", h, m, s) else String.format(Locale.US, "%d:%02d", m, s)
}

fun formatEta(sec: Long): String = when {
    sec <= 0 -> ""
    sec >= 3600 -> "${sec / 3600}h ${(sec % 3600) / 60}m left"
    sec >= 60 -> "${sec / 60}m ${sec % 60}s left"
    else -> "${sec}s left"
}

object Links {
    private val urlRegex = Regex("""https?://[^\s<>"']+""")
    fun extract(text: CharSequence?): String? =
        text?.let { urlRegex.find(it)?.value?.trimEnd('.', ',', ')', ']', '!', '?') }
}
