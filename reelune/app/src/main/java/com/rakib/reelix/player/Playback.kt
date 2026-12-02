package com.rakib.reelix.player

import android.content.Context
import android.net.Uri
import android.provider.OpenableColumns
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.media3.common.C
import androidx.media3.common.Format
import androidx.media3.common.MediaItem
import androidx.media3.common.MimeTypes
import androidx.media3.common.PlaybackException
import androidx.media3.common.Player
import androidx.media3.common.TrackSelectionOverride
import androidx.media3.common.Tracks
import androidx.media3.common.VideoSize
import androidx.media3.datasource.DefaultDataSource
import androidx.media3.datasource.DefaultHttpDataSource
import androidx.media3.datasource.HttpDataSource
import androidx.media3.datasource.okhttp.OkHttpDataSource
import androidx.media3.exoplayer.DefaultLoadControl
import androidx.media3.exoplayer.DefaultRenderersFactory
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.exoplayer.source.DefaultMediaSourceFactory
import com.rakib.reelix.SL
import com.rakib.reelix.data.Commons
import com.rakib.reelix.data.FreeCatalog
import com.rakib.reelix.data.FreeTitle
import com.rakib.reelix.data.Img
import com.rakib.reelix.data.PlayerLook
import com.rakib.reelix.data.WatchEntry
import com.rakib.reelix.ui.widget.ContinueWidget
import kotlinx.coroutines.flow.MutableSharedFlow
import kotlinx.coroutines.launch
import java.util.Locale

/** Something to watch. [uri] is also the key for history and resume points. */
data class PlayRequest(
    val uri: String,
    val title: String,
    val subtitle: String = "",
    val image: String? = null,
    val tmdbType: String? = null,
    val tmdbId: Int = 0,
    val freeId: String? = null,
    val episode: Int = 0,
) {
    val free: FreeTitle? get() = FreeCatalog.byId(freeId)
}

/** The one place every screen sends "play this" to. The app opens the watch page for it. */
object Playback {
    val requests = MutableSharedFlow<PlayRequest>(extraBufferCapacity = 8)
    var current by mutableStateOf<PlayRequest?>(null)

    /** A request made before the app's screens were ready, such as "Play with Reelune" at launch. */
    var pending: PlayRequest? = null

    fun play(request: PlayRequest) {
        if (requests.subscriptionCount.value == 0) pending = request else requests.tryEmit(request)
    }

    fun playFree(title: FreeTitle, episode: Int = 0) {
        val ep = title.episodes.getOrNull(episode)
        play(
            PlayRequest(
                uri = FreeCatalog.keyFor(title, episode),
                title = title.title,
                subtitle = if (ep != null) "Episode ${ep.number} • ${ep.title}" else title.meta,
                image = title.imageFor(episode),
                freeId = title.id,
                episode = episode,
            ),
        )
    }
}

/** An ExoPlayer set up for streaming from Wikimedia Commons: its own name, steady buffering, decoder fallback. */
fun reeluneExoBuilder(context: Context): ExoPlayer.Builder = ExoPlayer.Builder(context)
    // Falls back to another decoder if the phone's video chip can't handle a file.
    .setRenderersFactory(DefaultRenderersFactory(context).setEnableDecoderFallback(true))
    .setMediaSourceFactory(
        DefaultMediaSourceFactory(
            DefaultDataSource.Factory(
                context,
                // The same OkHttp client that loads the pictures (HTTP/2, steady connections, the app's name).
                OkHttpDataSource.Factory(SL.http).setUserAgent(WatchController.USER_AGENT),
            ),
        ),
    )
    // Starts after 1.5 s of video and keeps up to 50 s ready, so playback doesn't stutter.
    .setLoadControl(
        DefaultLoadControl.Builder()
            .setBufferDurationsMs(15_000, 50_000, 1_500, 3_000)
            .setPrioritizeTimeOverSizeThresholds(true)
            .build(),
    )

/** One audio or subtitle choice in the player settings. */
data class TrackOption(val group: Tracks.Group, val index: Int, val label: String, val selected: Boolean)

/**
 * Owns the ExoPlayer for the watch page: loading with fallbacks, resume points,
 * audio and subtitle tracks, speed, and saving progress.
 */
class WatchController(private val context: Context) {

    val player: ExoPlayer = reeluneExoBuilder(context)
        .setSeekBackIncrementMs(SKIP_MS)
        .setSeekForwardIncrementMs(SKIP_MS)
        .build()

    var request by mutableStateOf<PlayRequest?>(null)
        private set
    var isPlaying by mutableStateOf(false)
        private set
    var buffering by mutableStateOf(false)
        private set
    var ended by mutableStateOf(false)
        private set
    var error by mutableStateOf<String?>(null)
        private set
    /** A short technical note under the error (error name and web status), to find the cause. */
    var errorDetail by mutableStateOf<String?>(null)
        private set
    var position by mutableLongStateOf(0L)
        private set
    var duration by mutableLongStateOf(0L)
        private set
    var buffered by mutableLongStateOf(0L)
        private set
    @set:JvmName("updateSpeedState")
    var speed by mutableFloatStateOf(1f)
        private set
    var videoAspect by mutableFloatStateOf(16f / 9f)
        private set
    var tracksVersion by mutableIntStateOf(0)
        private set
    var externalSubtitle by mutableStateOf<String?>(null)
        private set

    /** Sleep timer: minutes chosen (0 = off, -1 = when this video ends) and when it stops. */
    var sleepMinutes by mutableIntStateOf(0)
        private set
    var sleepEndsAt by mutableLongStateOf(0L)
        private set
    var introSkipped by mutableStateOf(false)
        private set
    /** True after the "when this video ends" sleep timer stopped playback, so no next episode starts. */
    var sleepStopped by mutableStateOf(false)
        private set

    /** Each attempt is one copy of the video (one quality). */
    private data class Attempt(val url: String, val label: String)

    private var attempts: List<Attempt> = emptyList()
    private var attemptIndex = 0
    /** Turned on if the online subtitles fail to load, so the video still plays. */
    private var onlineSubsOff = false

    /** "Auto" or a label such as "480p". Kept for the whole time the app is open. */
    var quality by mutableStateOf(chosenQuality)
        private set
    /** The quality labels this video has, for the settings sheet. */
    var qualities by mutableStateOf<List<String>>(emptyList())
        private set
    /** What is really playing, such as "480p". */
    val playingQuality: String? get() = attempts.getOrNull(attemptIndex)?.label?.takeIf { it.isNotEmpty() }
    private var externalSubUri: Uri? = null

    init {
        player.addListener(object : Player.Listener {
            override fun onIsPlayingChanged(playing: Boolean) {
                isPlaying = playing
                if (!playing) saveProgress()
            }

            override fun onPlaybackStateChanged(state: Int) {
                buffering = state == Player.STATE_BUFFERING
                ended = state == Player.STATE_ENDED
                if (state == Player.STATE_READY) {
                    error = null
                    errorDetail = null
                    duration = player.duration.takeIf { it != C.TIME_UNSET } ?: 0L
                }
                if (state == Player.STATE_ENDED) {
                    saveProgress(finished = true)
                    if (sleepMinutes == -1) {
                        sleepMinutes = 0 // the "end of video" timer has done its job
                        sleepStopped = true
                    }
                }
            }

            override fun onPlayerError(e: PlaybackException) {
                val at = player.currentPosition.coerceAtLeast(0)
                val free = request?.free
                if (!onlineSubsOff && free != null && free.subs.isNotEmpty()) {
                    onlineSubsOff = true // maybe a subtitle file is missing: try again without them
                    startAttempt(at)
                } else if (attemptIndex + 1 < attempts.size) {
                    android.util.Log.w("Reelune", "Copy ${attempts[attemptIndex].label} failed: ${describe(e)}")
                    attemptIndex++ // the next copy, usually a smaller one
                    startAttempt(at)
                } else {
                    errorDetail = describe(e)
                    error = if (e.errorCode in NETWORK_ERRORS) {
                        "No connection. Check your internet and try again."
                    } else {
                        "This video can't be played right now. Try again in a moment."
                    }
                }
            }

            override fun onTracksChanged(tracks: Tracks) {
                tracksVersion++
            }

            override fun onVideoSizeChanged(size: VideoSize) {
                if (size.width > 0 && size.height > 0) {
                    videoAspect = size.width * size.pixelWidthHeightRatio / size.height
                }
            }
        })
    }

    val isVertical: Boolean get() = videoAspect < 0.95f

    /** The web address now playing, for casting. Null for files on the phone. */
    val currentUrl: String?
        get() = attempts.getOrNull(attemptIndex)?.url?.takeIf { it.startsWith("http://") || it.startsWith("https://") }

    fun load(r: PlayRequest) {
        if (request?.uri == r.uri && error == null) return
        saveProgress()
        request = r
        error = null
        errorDetail = null
        ended = false
        position = 0
        duration = 0
        introSkipped = false
        sleepStopped = false
        externalSubUri = null
        externalSubtitle = null
        onlineSubsOff = false
        buildAttempts(r)
        SL.appScope.launch {
            val resume = SL.prefs.positionFor(r.uri)
            kotlinx.coroutines.withContext(kotlinx.coroutines.Dispatchers.Main) {
                if (request?.uri == r.uri) startAttempt(resume)
            }
        }
    }

    private fun buildAttempts(r: PlayRequest) {
        val free = r.free
        if (free != null) {
            val all = free.sourcesFor(r.episode)
            qualities = listOf("Auto") + all.sortedBy { if (it.label == "Original") Int.MAX_VALUE else it.height }.map { it.label }
            val q = quality.takeIf { it in qualities } ?: "Auto"
            attempts = Commons.ordered(all, q, Img.dataSaver).map { Attempt(it.url, it.label) }
        } else {
            qualities = emptyList()
            attempts = listOf(Attempt(r.uri, ""))
        }
        attemptIndex = 0
    }

    /** Switches to another quality and carries on from the same moment. */
    fun chooseQuality(label: String) {
        val r = request ?: return
        quality = label
        chosenQuality = label
        val at = player.currentPosition.coerceAtLeast(0)
        error = null
        buildAttempts(r)
        startAttempt(at)
    }

    fun retry() {
        val r = request ?: return
        request = null
        load(r)
    }

    private fun startAttempt(startAt: Long) {
        val r = request ?: return
        val attempt = attempts.getOrNull(attemptIndex) ?: return
        val subs = mutableListOf<MediaItem.SubtitleConfiguration>()
        val free = r.free
        if (!onlineSubsOff && free != null && free.subUrl != null) {
            val su = free.subUrl
            subs += MediaItem.SubtitleConfiguration.Builder(Uri.parse(su))
                .setMimeType(mimeFor(su))
                .setLanguage(free.subLang)
                .setLabel(free.subLang.uppercase())
                .build()
        }
        if (!onlineSubsOff && free != null && free.subUrl == null) {
            val file = free.fileFor(r.episode)
            free.subs.forEach { s ->
                subs += MediaItem.SubtitleConfiguration.Builder(Uri.parse(Commons.subtitle(file, s.lang)))
                    .setMimeType(MimeTypes.APPLICATION_SUBRIP)
                    .setLanguage(s.lang)
                    .setLabel(s.label)
                    .build()
            }
        }
        externalSubUri?.let { uri ->
            subs += MediaItem.SubtitleConfiguration.Builder(uri)
                .setMimeType(mimeFor(externalSubtitle.orEmpty()))
                .setLanguage("und")
                .setLabel("My subtitle")
                .setSelectionFlags(C.SELECTION_FLAG_DEFAULT)
                .build()
        }
        val item = MediaItem.Builder()
            .setUri(attempt.url)
            .setSubtitleConfigurations(subs)
            .apply {
                val u = attempt.url.lowercase()
                if (u.contains(".m3u8")) setMimeType(MimeTypes.APPLICATION_M3U8)
                else if (u.contains(".mpd")) setMimeType(MimeTypes.APPLICATION_MPD)
            }
            .build()
        player.setMediaItem(item, startAt)
        player.prepare()
        player.playWhenReady = true
    }

    /** Adds a subtitle file from the phone (.srt, .vtt, .ass). Returns false if the type is wrong. */
    fun addSubtitleFile(uri: Uri): Boolean {
        val name = displayName(uri) ?: uri.lastPathSegment ?: ""
        val lower = name.lowercase()
        if (!(lower.endsWith(".srt") || lower.endsWith(".vtt") || lower.endsWith(".ass") || lower.endsWith(".ssa"))) return false
        externalSubUri = uri
        externalSubtitle = name
        player.trackSelectionParameters = player.trackSelectionParameters.buildUpon()
            .setTrackTypeDisabled(C.TRACK_TYPE_TEXT, false)
            .clearOverridesOfType(C.TRACK_TYPE_TEXT)
            .build()
        startAttempt(player.currentPosition.coerceAtLeast(0))
        return true
    }

    private fun mimeFor(name: String): String {
        val lower = name.lowercase()
        return when {
            lower.endsWith(".vtt") -> MimeTypes.TEXT_VTT
            lower.endsWith(".ass") || lower.endsWith(".ssa") -> MimeTypes.TEXT_SSA
            else -> MimeTypes.APPLICATION_SUBRIP
        }
    }

    // ---------- tracks ----------

    fun options(type: Int): List<TrackOption> {
        val out = mutableListOf<TrackOption>()
        var n = 0
        player.currentTracks.groups.filter { it.type == type }.forEach { group ->
            for (i in 0 until group.length) {
                if (!group.isTrackSupported(i)) continue
                n++
                out += TrackOption(group, i, label(group.getTrackFormat(i), type, n), group.isTrackSelected(i))
            }
        }
        return out
    }

    fun subtitlesOn(): Boolean = options(C.TRACK_TYPE_TEXT).any { it.selected }

    fun select(option: TrackOption) {
        player.trackSelectionParameters = player.trackSelectionParameters.buildUpon()
            .setTrackTypeDisabled(option.group.type, false)
            .setOverrideForType(TrackSelectionOverride(option.group.mediaTrackGroup, option.index))
            .build()
    }

    fun subtitlesOff() {
        player.trackSelectionParameters = player.trackSelectionParameters.buildUpon()
            .clearOverridesOfType(C.TRACK_TYPE_TEXT)
            .setTrackTypeDisabled(C.TRACK_TYPE_TEXT, true)
            .build()
    }

    private fun label(f: Format, type: Int, n: Int): String {
        val language = f.language?.takeIf { it.isNotBlank() && it != "und" }?.let {
            Locale.forLanguageTag(it).getDisplayLanguage(Locale.ENGLISH).ifBlank { it }
        }
        val base = f.label?.takeIf { it.isNotBlank() } ?: language ?: if (type == C.TRACK_TYPE_AUDIO) "Audio $n" else "Subtitle $n"
        if (type != C.TRACK_TYPE_AUDIO) return base
        val channels = when (f.channelCount) {
            1 -> "Mono"
            2 -> "Stereo"
            6 -> "5.1"
            8 -> "7.1"
            else -> null
        }
        return listOfNotNull(base, channels?.takeIf { !base.contains(it) }).joinToString(" • ")
    }

    // ---------- playback ----------

    fun togglePlay() {
        if (ended) {
            player.seekTo(0)
            player.play()
        } else if (player.isPlaying) {
            player.pause()
        } else {
            player.play()
        }
    }

    fun seekTo(ms: Long) {
        val d = duration
        player.seekTo(if (d > 0) ms.coerceIn(0, d) else ms.coerceAtLeast(0))
        position = player.currentPosition
    }

    fun skip(deltaMs: Long) = seekTo(player.currentPosition + deltaMs)

    fun setSpeed(value: Float) {
        speed = value
        player.setPlaybackSpeed(value)
    }

    // ---------- sleep timer ----------

    /** True when the next episode should not start because the sleep timer is set to stop at the end. */
    val sleepAtEnd: Boolean get() = sleepMinutes == -1

    fun setSleep(minutes: Int) {
        sleepMinutes = minutes
        sleepEndsAt = if (minutes > 0) System.currentTimeMillis() + minutes * 60_000L else 0L
    }

    fun sleepLabel(now: Long = System.currentTimeMillis()): String? = when {
        sleepMinutes == -1 -> "Stops at the end"
        sleepEndsAt > 0 -> "Stops in ${((sleepEndsAt - now).coerceAtLeast(0) / 60_000L) + 1} min"
        else -> null
    }

    // ---------- skip intro ----------

    /**
     * Where the opening titles probably end. Shown for series episodes and long videos from the phone
     * (like anime episodes); the point is an estimate: 12% of the video, at most 90 seconds.
     */
    val introEnd: Long
        get() {
            val r = request ?: return 0L
            val d = duration
            if (d <= 0) return 0L
            val seriesEpisode = r.free?.isSeries == true
            val longLocal = (r.uri.startsWith("content:") || r.uri.startsWith("file:")) && d >= 10 * 60_000L
            return if (seriesEpisode || longLocal) minOf(90_000L, (d * 0.12).toLong()) else 0L
        }

    val showSkipIntro: Boolean
        get() {
            val end = introEnd
            return !introSkipped && end > 8_000L && position in 3_000L until (end - 1_500L)
        }

    fun skipIntro() {
        introSkipped = true
        seekTo(introEnd)
    }

    /** Called often by the screen so the time bar moves. */
    fun tick() {
        if (sleepEndsAt > 0 && System.currentTimeMillis() >= sleepEndsAt) {
            player.pause()
            sleepEndsAt = 0L
            sleepMinutes = 0
        }
        position = player.currentPosition.coerceAtLeast(0)
        buffered = player.bufferedPosition.coerceAtLeast(0)
        val d = player.duration
        if (d != C.TIME_UNSET && d > 0) duration = d
    }

    fun saveProgress(finished: Boolean = false) {
        val r = request ?: return
        val d = player.duration
        if (d == C.TIME_UNSET || d <= 0) return
        val entry = WatchEntry(
            key = r.uri,
            title = r.title,
            subtitle = r.subtitle,
            image = r.image ?: r.uri.takeIf { it.startsWith("content:") || it.startsWith("file:") },
            tmdbType = r.tmdbType ?: r.freeId?.let { "free" },
            tmdbId = r.tmdbId,
            position = if (finished) d else player.currentPosition.coerceAtLeast(0),
            duration = d,
        )
        SL.appScope.launch { SL.prefs.saveProgress(entry) }
        ContinueWidget.remember(context, entry, finished)
    }

    /** Sound only: switch the picture off and keep playing with the screen off. */
    fun setAudioOnly(on: Boolean) {
        PlayerLook.audioOnly = on
        player.trackSelectionParameters = player.trackSelectionParameters.buildUpon()
            .setTrackTypeDisabled(C.TRACK_TYPE_VIDEO, on)
            .build()
        player.setWakeMode(if (on) C.WAKE_MODE_NETWORK else C.WAKE_MODE_NONE)
        if (on) {
            AudioService.onStopPressed = {
                player.pause()
                setAudioOnly(false)
            }
            AudioService.start(context, request?.title ?: "Reelune")
        } else {
            AudioService.onStopPressed = null
            AudioService.stop(context)
        }
    }

    fun release() {
        saveProgress()
        if (PlayerLook.audioOnly) {
            PlayerLook.audioOnly = false
            AudioService.onStopPressed = null
            AudioService.stop(context)
        }
        player.release()
    }

    private fun displayName(uri: Uri): String? {
        if (uri.scheme != "content") return uri.lastPathSegment
        return try {
            context.contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use { c ->
                if (c.moveToFirst()) c.getString(0) else null
            }
        } catch (e: Exception) {
            null
        }
    }

    /** "Error 2004 · HTTP 403" style note from a playback error. */
    private fun describe(e: PlaybackException): String {
        var cause: Throwable? = e
        var http: Int? = null
        while (cause != null && http == null) {
            if (cause is HttpDataSource.InvalidResponseCodeException) http = cause.responseCode
            cause = cause.cause
        }
        return buildString {
            append(e.errorCodeName.removePrefix("ERROR_CODE_").lowercase().replace('_', ' '))
            if (http != null) append(" · HTTP $http")
            append(" · ${e.errorCode}")
        }
    }

    companion object {
        const val SKIP_MS = 10_000L
        /** The name the app gives Wikimedia. The build checks which name Wikimedia accepts and stores it in play_ua.txt. */
        const val DEFAULT_USER_AGENT = "Reelune/2.2 (open-source Android video app; plays Wikimedia Commons videos)"
        @Volatile
        var USER_AGENT: String = DEFAULT_USER_AGENT
            private set

        fun loadUserAgent(context: android.content.Context) {
            val fromBuild = runCatching {
                context.assets.open("play_ua.txt").bufferedReader().use { it.readText() }.trim()
            }.getOrNull()
            if (!fromBuild.isNullOrBlank() && fromBuild.length < 200 && fromBuild.none { it == '\n' || it == '\r' }) {
                USER_AGENT = fromBuild
            }
        }
        private var chosenQuality = "Auto"
        private val NETWORK_ERRORS = setOf(
            PlaybackException.ERROR_CODE_IO_NETWORK_CONNECTION_FAILED,
            PlaybackException.ERROR_CODE_IO_NETWORK_CONNECTION_TIMEOUT,
            PlaybackException.ERROR_CODE_TIMEOUT,
        )
    }
}
