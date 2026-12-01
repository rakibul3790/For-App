package com.rakib.reelix.player

import android.content.Context
import android.net.Uri
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.mediarouter.media.MediaRouteSelector
import androidx.mediarouter.media.MediaRouter
import com.google.android.gms.cast.CastMediaControlIntent
import com.google.android.gms.cast.MediaInfo
import com.google.android.gms.cast.MediaLoadRequestData
import com.google.android.gms.cast.MediaMetadata
import com.google.android.gms.cast.framework.CastContext
import com.google.android.gms.cast.framework.CastOptions
import com.google.android.gms.cast.framework.CastSession
import com.google.android.gms.cast.framework.OptionsProvider
import com.google.android.gms.cast.framework.SessionManagerListener
import com.google.android.gms.cast.framework.SessionProvider
import com.google.android.gms.cast.framework.media.RemoteMediaClient
import com.google.android.gms.common.images.WebImage

/** Tells Google Cast to use the standard receiver on the TV, so no receiver app of our own is needed. */
class CastOptionsProvider : OptionsProvider {
    override fun getCastOptions(context: Context): CastOptions =
        CastOptions.Builder()
            .setReceiverApplicationId(CastMediaControlIntent.DEFAULT_MEDIA_RECEIVER_APPLICATION_ID)
            .build()

    override fun getAdditionalSessionProviders(context: Context): List<SessionProvider>? = null
}

/** A TV or speaker found on the Wi-Fi. */
data class CastDevice(val id: String, val name: String, val about: String)

/** What to send to the TV. Only web addresses can be cast; files on the phone can't. */
data class CastMedia(val url: String, val title: String, val subtitle: String, val image: String?, val positionMs: Long)

/**
 * Finds Chromecast and Google TV devices, connects, and plays a video on the TV
 * while the phone becomes the remote.
 */
class CastController(private val context: Context) {

    private val castContext: CastContext? = try {
        @Suppress("DEPRECATION")
        CastContext.getSharedInstance(context)
    } catch (e: Throwable) {
        null // no Google Play services on this phone
    }

    private val router: MediaRouter? = if (castContext != null) {
        try {
            MediaRouter.getInstance(context)
        } catch (e: Throwable) {
            null
        }
    } else {
        null
    }

    private val selector = MediaRouteSelector.Builder()
        .addControlCategory(CastMediaControlIntent.categoryForCast(CastMediaControlIntent.DEFAULT_MEDIA_RECEIVER_APPLICATION_ID))
        .build()

    /** False when the phone has no Google Play services, so casting can't work. */
    val available: Boolean get() = castContext != null && router != null

    var devices by mutableStateOf<List<CastDevice>>(emptyList())
        private set

    /** The TV's name while casting, or null. */
    var connectedTo by mutableStateOf<String?>(null)
        private set
    var remotePlaying by mutableStateOf(false)
        private set
    var connecting by mutableStateOf(false)
        private set
    var lastError by mutableStateOf<String?>(null)
        private set

    private var pending: CastMedia? = null
    private var onEnded: ((Long) -> Unit)? = null

    private val routerCallback = object : MediaRouter.Callback() {
        override fun onRouteAdded(router: MediaRouter, route: MediaRouter.RouteInfo) = refresh()
        override fun onRouteRemoved(router: MediaRouter, route: MediaRouter.RouteInfo) = refresh()
        override fun onRouteChanged(router: MediaRouter, route: MediaRouter.RouteInfo) = refresh()
    }

    private val clientCallback = object : RemoteMediaClient.Callback() {
        override fun onStatusUpdated() {
            remotePlaying = client()?.isPlaying == true
        }
    }

    private val sessionListener = object : SessionManagerListener<CastSession> {
        override fun onSessionStarting(session: CastSession) {
            connecting = true
        }

        override fun onSessionStarted(session: CastSession, sessionId: String) = connected(session)
        override fun onSessionResumed(session: CastSession, wasSuspended: Boolean) = connected(session)

        override fun onSessionStartFailed(session: CastSession, error: Int) {
            connecting = false
            lastError = "Couldn't connect to the TV. Make sure it's on the same Wi-Fi."
        }

        override fun onSessionEnding(session: CastSession) {
            val pos = try {
                session.remoteMediaClient?.approximateStreamPosition ?: -1L
            } catch (e: Throwable) {
                -1L
            }
            if (pos >= 0) lastPosition = pos
        }

        override fun onSessionEnded(session: CastSession, error: Int) = ended()
        override fun onSessionResuming(session: CastSession, sessionId: String) {}
        override fun onSessionResumeFailed(session: CastSession, error: Int) = ended()
        override fun onSessionSuspended(session: CastSession, reason: Int) {}
    }

    private var lastPosition = -1L

    init {
        castContext?.sessionManager?.addSessionManagerListener(sessionListener, CastSession::class.java)
        val current = castContext?.sessionManager?.currentCastSession
        if (current != null && current.isConnected) {
            connectedTo = current.castDevice?.friendlyName ?: "TV"
            current.remoteMediaClient?.registerCallback(clientCallback)
        }
    }

    private fun client(): RemoteMediaClient? = castContext?.sessionManager?.currentCastSession?.remoteMediaClient

    private fun refresh() {
        val r = router ?: return
        devices = r.routes
            .filter { !it.isDefault && it.isEnabled && it.matchesSelector(selector) }
            .map { CastDevice(it.id, it.name, it.description?.toString().orEmpty()) }
    }

    /** Looks for TVs while the picker is open. */
    fun startSearch() {
        val r = router ?: return
        lastError = null
        r.addCallback(selector, routerCallback, MediaRouter.CALLBACK_FLAG_PERFORM_ACTIVE_SCAN)
        refresh()
    }

    fun stopSearch() {
        router?.removeCallback(routerCallback)
    }

    /** Connects to [device] and plays [media] there once connected. [onStop] gets the TV's position back. */
    fun connect(device: CastDevice, media: CastMedia, onStop: (Long) -> Unit) {
        val r = router ?: return
        val route = r.routes.firstOrNull { it.id == device.id } ?: return
        pending = media
        onEnded = onStop
        if (connectedTo != null) {
            load(media)
            return
        }
        connecting = true
        r.selectRoute(route)
    }

    private fun connected(session: CastSession) {
        connecting = false
        connectedTo = session.castDevice?.friendlyName ?: "TV"
        session.remoteMediaClient?.registerCallback(clientCallback)
        pending?.let { load(it) }
        pending = null
    }

    private fun load(media: CastMedia) {
        val c = client() ?: return
        val meta = MediaMetadata(MediaMetadata.MEDIA_TYPE_MOVIE).apply {
            putString(MediaMetadata.KEY_TITLE, media.title)
            if (media.subtitle.isNotBlank()) putString(MediaMetadata.KEY_SUBTITLE, media.subtitle)
            media.image?.takeIf { it.startsWith("http") }?.let { addImage(WebImage(Uri.parse(it))) }
        }
        val info = MediaInfo.Builder(media.url)
            .setStreamType(MediaInfo.STREAM_TYPE_BUFFERED)
            .setContentType(mimeOf(media.url))
            .setMetadata(meta)
            .build()
        val request = MediaLoadRequestData.Builder()
            .setMediaInfo(info)
            .setAutoplay(true)
            .setCurrentTime(media.positionMs.coerceAtLeast(0))
            .build()
        try {
            c.load(request)
        } catch (e: Throwable) {
            lastError = "The TV couldn't play this video."
        }
    }

    private fun ended() {
        connecting = false
        val was = connectedTo
        connectedTo = null
        remotePlaying = false
        if (was != null) onEnded?.invoke(lastPosition)
        onEnded = null
        lastPosition = -1L
    }

    fun togglePlay() {
        try {
            client()?.togglePlayback()
        } catch (e: Throwable) {
            // ignore
        }
    }

    fun seekBy(deltaMs: Long) {
        val c = client() ?: return
        try {
            @Suppress("DEPRECATION")
            c.seek((c.approximateStreamPosition + deltaMs).coerceAtLeast(0))
        } catch (e: Throwable) {
            // ignore
        }
    }

    /** Stops casting; the phone picks up where the TV was. */
    fun stop() {
        try {
            lastPosition = client()?.approximateStreamPosition ?: -1L
        } catch (e: Throwable) {
            lastPosition = -1L
        }
        castContext?.sessionManager?.endCurrentSession(true)
    }

    fun release() {
        stopSearch()
        client()?.unregisterCallback(clientCallback)
        castContext?.sessionManager?.removeSessionManagerListener(sessionListener, CastSession::class.java)
    }

    companion object {
        fun mimeOf(url: String): String {
            val path = Uri.parse(url).path.orEmpty().lowercase()
            return when {
                path.endsWith(".webm") -> "video/webm"
                path.endsWith(".m3u8") -> "application/x-mpegURL"
                path.endsWith(".mkv") -> "video/x-matroska"
                path.endsWith(".ogv") -> "video/ogg"
                else -> "video/mp4"
            }
        }
    }
}
