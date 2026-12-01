package com.rakib.reelix.player

import android.content.Context
import android.graphics.Color
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.media.AudioManager
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.provider.OpenableColumns
import android.provider.Settings
import android.text.TextUtils
import android.view.Gravity
import android.view.View
import android.view.ViewGroup
import android.view.WindowManager
import android.widget.FrameLayout
import android.widget.ImageButton
import android.widget.LinearLayout
import android.widget.TextView
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.result.contract.ActivityResultContracts
import androidx.annotation.OptIn
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.lifecycle.lifecycleScope
import androidx.media3.common.C
import androidx.media3.common.MediaItem
import androidx.media3.common.MimeTypes
import androidx.media3.common.PlaybackException
import androidx.media3.common.Player
import androidx.media3.common.util.UnstableApi
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.ui.AspectRatioFrameLayout
import androidx.media3.ui.PlayerView
import com.rakib.reelix.R
import com.rakib.reelix.SL
import com.rakib.reelix.data.WatchEntry
import kotlinx.coroutines.launch
import kotlin.math.roundToInt

@OptIn(UnstableApi::class)
class PlayerActivity : ComponentActivity(), GestureFrame.Listener {

    companion object {
        const val EXTRA_URL = "reelix.url"
        const val EXTRA_TITLE = "reelix.title"
        const val EXTRA_SUBTITLE = "reelix.subtitle"
        const val EXTRA_IMAGE = "reelix.image"
        const val EXTRA_TMDB_TYPE = "reelix.tmdb_type"
        const val EXTRA_TMDB_ID = "reelix.tmdb_id"
        private const val SKIP_MS = 10_000L
    }

    private var player: ExoPlayer? = null
    private lateinit var root: GestureFrame
    private lateinit var playerView: PlayerView
    private lateinit var topBar: LinearLayout
    private lateinit var unlockButton: ImageButton
    private lateinit var indicator: TextView

    private var url = ""
    private var videoTitle = ""
    private var videoSubtitle = ""
    private var image: String? = null
    private var tmdbType: String? = null
    private var tmdbId = 0

    private var locked = false
    private var resizeIndex = 0
    private val resizeModes = listOf(
        AspectRatioFrameLayout.RESIZE_MODE_FIT to "Fit to screen",
        AspectRatioFrameLayout.RESIZE_MODE_ZOOM to "Zoom to fill",
        AspectRatioFrameLayout.RESIZE_MODE_FILL to "Stretch",
    )
    private var brightness = -1f
    private var volumeLevel = -1f

    private val handler = Handler(Looper.getMainLooper())
    private val hideIndicator = Runnable { indicator.visibility = View.GONE }
    private val hideUnlock = Runnable { unlockButton.visibility = View.GONE }

    private val pickSubtitle = registerForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) addSubtitle(uri)
    }

    private val audio by lazy { getSystemService(Context.AUDIO_SERVICE) as AudioManager }

    private fun dp(v: Int) = (v * resources.displayMetrics.density).roundToInt()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)

        val fromIntent = intent.getStringExtra(EXTRA_URL) ?: intent.data?.toString()
        if (fromIntent.isNullOrBlank()) {
            Toast.makeText(this, "No video to play", Toast.LENGTH_SHORT).show()
            finish()
            return
        }
        url = fromIntent
        videoTitle = intent.getStringExtra(EXTRA_TITLE)?.takeIf { it.isNotBlank() } ?: displayName(Uri.parse(url)) ?: "Video"
        videoSubtitle = intent.getStringExtra(EXTRA_SUBTITLE).orEmpty()
        tmdbType = intent.getStringExtra(EXTRA_TMDB_TYPE)
        tmdbId = intent.getIntExtra(EXTRA_TMDB_ID, 0)
        image = intent.getStringExtra(EXTRA_IMAGE)
            ?: url.takeIf { it.startsWith("content:") || it.startsWith("file:") || it.startsWith("/") }

        WindowCompat.setDecorFitsSystemWindows(window, false)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            window.attributes = window.attributes.apply {
                layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES
            }
        }

        buildViews()
        hideSystemBars()
        startPlayer()
    }

    // ---------------- views ----------------

    private fun buildViews() {
        root = GestureFrame(this).apply {
            setBackgroundColor(Color.BLACK)
            listener = this@PlayerActivity
        }

        playerView = PlayerView(this).apply {
            layoutParams = FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
            setShowBuffering(PlayerView.SHOW_BUFFERING_WHEN_PLAYING)
            setShowNextButton(false)
            setShowPreviousButton(false)
            setShowSubtitleButton(true)
            controllerShowTimeoutMs = 3500
            controllerAutoShow = true
            keepScreenOn = true
            resizeMode = resizeModes[resizeIndex].first
        }
        root.addView(playerView)

        // Top bar: back, title, subtitles file, resize, lock
        topBar = LinearLayout(this).apply {
            orientation = LinearLayout.HORIZONTAL
            gravity = Gravity.CENTER_VERTICAL
            setPadding(dp(20), dp(10), dp(20), dp(26))
            background = GradientDrawable(
                GradientDrawable.Orientation.TOP_BOTTOM,
                intArrayOf(0xCC000000.toInt(), 0x00000000),
            )
        }
        topBar.addView(iconButton(R.drawable.ic_back, "Back") { finish() })

        val titles = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(8), 0, dp(8), 0)
        }
        titles.addView(TextView(this).apply {
            text = videoTitle
            setTextColor(Color.WHITE)
            textSize = 17f
            typeface = Typeface.DEFAULT_BOLD
            maxLines = 1
            ellipsize = TextUtils.TruncateAt.END
        })
        if (videoSubtitle.isNotBlank()) {
            titles.addView(TextView(this).apply {
                text = videoSubtitle
                setTextColor(0xB3FFFFFF.toInt())
                textSize = 13f
                maxLines = 1
                ellipsize = TextUtils.TruncateAt.END
            })
        }
        topBar.addView(titles, LinearLayout.LayoutParams(0, ViewGroup.LayoutParams.WRAP_CONTENT, 1f))
        topBar.addView(iconButton(R.drawable.ic_subtitles, "Load subtitle file") {
            pickSubtitle.launch(arrayOf("*/*"))
        })
        topBar.addView(iconButton(R.drawable.ic_aspect, "Resize") { cycleResize() })
        topBar.addView(iconButton(R.drawable.ic_lock, "Lock screen") { setLocked(true) })
        root.addView(
            topBar,
            FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.TOP),
        )

        unlockButton = iconButton(R.drawable.ic_lock_open, "Unlock screen") { setLocked(false) }.apply {
            background = GradientDrawable().apply {
                shape = GradientDrawable.OVAL
                setColor(0x99000000.toInt())
            }
            visibility = View.GONE
        }
        root.addView(
            unlockButton,
            FrameLayout.LayoutParams(dp(52), dp(52), Gravity.START or Gravity.CENTER_VERTICAL).apply { marginStart = dp(28) },
        )

        indicator = TextView(this).apply {
            setTextColor(Color.WHITE)
            textSize = 16f
            typeface = Typeface.DEFAULT_BOLD
            setPadding(dp(18), dp(10), dp(18), dp(10))
            background = GradientDrawable().apply {
                cornerRadius = dp(12).toFloat()
                setColor(0xB3000000.toInt())
            }
            visibility = View.GONE
        }
        root.addView(
            indicator,
            FrameLayout.LayoutParams(ViewGroup.LayoutParams.WRAP_CONTENT, ViewGroup.LayoutParams.WRAP_CONTENT, Gravity.CENTER),
        )

        playerView.setControllerVisibilityListener(PlayerView.ControllerVisibilityListener { visibility ->
            topBar.visibility = if (locked) View.GONE else visibility
            if (visibility == View.VISIBLE) hideSystemBars()
        })

        setContentView(root)
    }

    private fun iconButton(icon: Int, label: String, onClick: () -> Unit) = ImageButton(this).apply {
        setImageResource(icon)
        contentDescription = label
        setBackgroundColor(Color.TRANSPARENT)
        setPadding(dp(10), dp(10), dp(10), dp(10))
        setOnClickListener { onClick() }
    }

    // ---------------- playback ----------------

    private fun startPlayer() {
        val exo = ExoPlayer.Builder(this)
            .setSeekBackIncrementMs(SKIP_MS)
            .setSeekForwardIncrementMs(SKIP_MS)
            .build()
        player = exo
        playerView.player = exo
        exo.addListener(object : Player.Listener {
            override fun onPlayerError(error: PlaybackException) {
                showIndicator("Can't play this video", 4000)
                Toast.makeText(
                    this@PlayerActivity,
                    "This video can't be played (${error.errorCodeName}). Check the link or file.",
                    Toast.LENGTH_LONG,
                ).show()
            }
        })
        exo.setMediaItem(MediaItem.fromUri(url))
        exo.prepare()
        exo.playWhenReady = true

        lifecycleScope.launch {
            val position = SL.prefs.positionFor(url)
            if (position > 0) {
                exo.seekTo(position)
                showIndicator("Resumed at ${clock(position)}", 1800)
            }
        }
    }

    private fun addSubtitle(uri: Uri) {
        val exo = player ?: return
        val name = (displayName(uri) ?: uri.lastPathSegment ?: "").lowercase()
        val mime = when {
            name.endsWith(".srt") -> MimeTypes.APPLICATION_SUBRIP
            name.endsWith(".vtt") -> MimeTypes.TEXT_VTT
            name.endsWith(".ass") || name.endsWith(".ssa") -> MimeTypes.TEXT_SSA
            else -> {
                Toast.makeText(this, "Pick a .srt, .vtt or .ass subtitle file", Toast.LENGTH_LONG).show()
                return
            }
        }
        val sub = MediaItem.SubtitleConfiguration.Builder(uri)
            .setMimeType(mime)
            .setLanguage("en")
            .setLabel("My subtitle")
            .setSelectionFlags(C.SELECTION_FLAG_DEFAULT)
            .build()
        val item = MediaItem.Builder()
            .setUri(url)
            .setSubtitleConfigurations(listOf(sub))
            .build()
        val position = exo.currentPosition
        exo.setMediaItem(item, position)
        exo.prepare()
        exo.playWhenReady = true
        showIndicator("Subtitle added", 1500)
    }

    private fun cycleResize() {
        resizeIndex = (resizeIndex + 1) % resizeModes.size
        playerView.resizeMode = resizeModes[resizeIndex].first
        showIndicator(resizeModes[resizeIndex].second, 1200)
    }

    private fun setLocked(value: Boolean) {
        locked = value
        if (value) {
            playerView.hideController()
            playerView.useController = false
            topBar.visibility = View.GONE
            unlockButton.visibility = View.VISIBLE
            handler.removeCallbacks(hideUnlock)
            handler.postDelayed(hideUnlock, 2500)
            showIndicator("Screen locked", 1200)
        } else {
            playerView.useController = true
            unlockButton.visibility = View.GONE
            playerView.showController()
            showIndicator("Screen unlocked", 1000)
        }
    }

    private fun saveProgress() {
        val exo = player ?: return
        val duration = exo.duration
        if (duration == C.TIME_UNSET || duration <= 0) return
        val entry = WatchEntry(
            key = url,
            title = videoTitle,
            subtitle = videoSubtitle,
            image = image,
            tmdbType = tmdbType,
            tmdbId = tmdbId,
            position = exo.currentPosition.coerceAtLeast(0),
            duration = duration,
        )
        SL.appScope.launch { SL.prefs.saveProgress(entry) }
    }

    // ---------------- gestures ----------------

    override fun isLocked() = locked
    override fun unlockView(): View = unlockButton

    override fun onLockedTap() {
        unlockButton.visibility = View.VISIBLE
        handler.removeCallbacks(hideUnlock)
        handler.postDelayed(hideUnlock, 2500)
    }

    override fun onDoubleTap(leftSide: Boolean) {
        val exo = player ?: return
        if (leftSide) {
            exo.seekTo((exo.currentPosition - SKIP_MS).coerceAtLeast(0))
            showIndicator("⏪  10s", 700)
        } else {
            val target = exo.currentPosition + SKIP_MS
            val duration = exo.duration
            exo.seekTo(if (duration > 0) target.coerceAtMost(duration) else target)
            showIndicator("10s  ⏩", 700)
        }
    }

    override fun onVerticalDrag(leftSide: Boolean, fraction: Float) {
        if (leftSide) {
            if (brightness < 0) brightness = currentBrightness()
            brightness = (brightness + fraction * 1.3f).coerceIn(0.02f, 1f)
            window.attributes = window.attributes.apply { screenBrightness = brightness }
            showIndicator("Brightness  ${(brightness * 100).roundToInt()}%", 0)
        } else {
            val max = audio.getStreamMaxVolume(AudioManager.STREAM_MUSIC).coerceAtLeast(1)
            if (volumeLevel < 0) volumeLevel = audio.getStreamVolume(AudioManager.STREAM_MUSIC).toFloat()
            volumeLevel = (volumeLevel + fraction * max * 1.4f).coerceIn(0f, max.toFloat())
            audio.setStreamVolume(AudioManager.STREAM_MUSIC, volumeLevel.roundToInt(), 0)
            showIndicator("Volume  ${(volumeLevel / max * 100).roundToInt()}%", 0)
        }
    }

    override fun onDragEnd() {
        volumeLevel = -1f
        handler.removeCallbacks(hideIndicator)
        handler.postDelayed(hideIndicator, 600)
    }

    private fun currentBrightness(): Float {
        val set = window.attributes.screenBrightness
        if (set >= 0) return set
        return try {
            Settings.System.getInt(contentResolver, Settings.System.SCREEN_BRIGHTNESS) / 255f
        } catch (e: Exception) {
            0.5f
        }
    }

    // ---------------- helpers ----------------

    private fun showIndicator(text: String, hideAfterMs: Long) {
        indicator.text = text
        indicator.visibility = View.VISIBLE
        handler.removeCallbacks(hideIndicator)
        if (hideAfterMs > 0) handler.postDelayed(hideIndicator, hideAfterMs)
    }

    private fun clock(ms: Long): String {
        val s = ms / 1000
        val h = s / 3600
        val m = (s % 3600) / 60
        val sec = s % 60
        return if (h > 0) String.format(java.util.Locale.US, "%d:%02d:%02d", h, m, sec)
        else String.format(java.util.Locale.US, "%d:%02d", m, sec)
    }

    private fun displayName(uri: Uri): String? {
        if (uri.scheme != "content") return uri.lastPathSegment
        return try {
            contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use { c ->
                if (c.moveToFirst()) c.getString(0) else null
            }
        } catch (e: Exception) {
            null
        }
    }

    private fun hideSystemBars() {
        WindowInsetsControllerCompat(window, window.decorView).apply {
            hide(WindowInsetsCompat.Type.systemBars())
            systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
        }
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) hideSystemBars()
    }

    override fun onPause() {
        super.onPause()
        saveProgress()
        player?.pause()
    }

    override fun onDestroy() {
        handler.removeCallbacksAndMessages(null)
        player?.release()
        player = null
        super.onDestroy()
    }
}
