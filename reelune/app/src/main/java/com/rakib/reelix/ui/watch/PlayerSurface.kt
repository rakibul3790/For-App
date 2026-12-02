package com.rakib.reelix.ui.watch

import android.app.Activity
import android.content.Context
import android.content.ContextWrapper
import android.media.AudioManager
import android.provider.Settings
import android.view.ViewGroup
import android.view.WindowManager
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.offset
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.IntOffset
import com.rakib.reelix.ui.theme.OnAccent
import com.rakib.reelix.ui.theme.Accent2
import com.rakib.reelix.ui.theme.BrandBrush
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Slider
import androidx.compose.material3.SliderDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.media3.ui.AspectRatioFrameLayout
import androidx.media3.ui.PlayerView
import com.rakib.reelix.data.PlayerLook
import androidx.media3.ui.CaptionStyleCompat
import android.util.TypedValue
import com.rakib.reelix.R
import com.rakib.reelix.player.WatchController
import com.rakib.reelix.ui.theme.Accent
import kotlinx.coroutines.delay
import kotlin.math.abs
import kotlin.math.roundToInt

fun Context.findActivity(): Activity? {
    var c: Context? = this
    while (c is ContextWrapper) {
        if (c is Activity) return c
        c = c.baseContext
    }
    return null
}

fun clock(ms: Long): String {
    val s = (ms.coerceAtLeast(0) / 1000)
    val h = s / 3600
    val m = (s % 3600) / 60
    val sec = s % 60
    return if (h > 0) String.format(java.util.Locale.US, "%d:%02d:%02d", h, m, sec)
    else String.format(java.util.Locale.US, "%d:%02d", m, sec)
}

private enum class BubbleKind { Brightness, Volume }

private data class Bubble(val kind: BubbleKind, val level: Float)

val resizeLabels = listOf("Fit to screen", "Zoom to fill", "Stretch")

private fun resizeModeOf(index: Int) = when (index) {
    1 -> AspectRatioFrameLayout.RESIZE_MODE_ZOOM
    2 -> AspectRatioFrameLayout.RESIZE_MODE_FILL
    else -> AspectRatioFrameLayout.RESIZE_MODE_FIT
}

private fun windowBrightness(activity: Activity?): Float {
    val set = activity?.window?.attributes?.screenBrightness ?: -1f
    if (set >= 0f) return set
    val resolver = activity?.contentResolver ?: return 0.5f
    return try {
        Settings.System.getInt(resolver, Settings.System.SCREEN_BRIGHTNESS) / 255f
    } catch (e: Exception) {
        0.5f
    }
}

fun setWindowBrightness(activity: Activity?, value: Float) {
    val window = activity?.window ?: return
    val lp = window.attributes
    lp.screenBrightness = value
    window.attributes = lp
}

/**
 * The video with its own controls and touch gestures:
 * tap shows controls, double tap left or right skips 10 seconds,
 * drag left or right anywhere seeks, drag up or down on the left side changes brightness
 * and on the right side changes volume.
 */
@Composable
fun PlayerSurface(
    c: WatchController,
    fullscreen: Boolean,
    resizeMode: Int,
    hasNext: Boolean,
    onNext: () -> Unit,
    onToggleFullscreen: () -> Unit,
    onBack: () -> Unit,
    onSettings: () -> Unit,
    onQuality: (() -> Unit)? = null,
    modifier: Modifier = Modifier,
    pip: Boolean = false,
    topActions: @Composable RowScope.() -> Unit = {},
) {
    val context = LocalContext.current
    val activity = remember(context) { context.findActivity() }
    val audio = remember(context) { context.getSystemService(Context.AUDIO_SERVICE) as AudioManager }

    var showControls by remember { mutableStateOf(true) }
    var locked by remember { mutableStateOf(false) }
    var interaction by remember { mutableIntStateOf(0) }
    var bubble by remember { mutableStateOf<Bubble?>(null) }
    var bubbleHold by remember { mutableStateOf(false) }
    var seekPreview by remember { mutableStateOf<Long?>(null) }
    var skipFlash by remember { mutableIntStateOf(0) } // -1 back, 1 forward
    var skipCount by remember { mutableIntStateOf(0) }
    var dragging by remember { mutableFloatStateOf(-1f) }

    LaunchedEffect(Unit) {
        while (true) {
            c.tick()
            delay(250)
        }
    }
    LaunchedEffect(showControls, c.isPlaying, interaction, locked) {
        if (showControls && (c.isPlaying || locked)) {
            delay(if (locked) 2000 else 3500)
            showControls = false
        }
    }
    LaunchedEffect(bubble, bubbleHold) {
        if (bubble != null && !bubbleHold) {
            delay(700)
            bubble = null
        }
    }
    LaunchedEffect(skipFlash, skipCount) {
        if (skipFlash != 0) {
            delay(650)
            skipFlash = 0
        }
    }
    LaunchedEffect(fullscreen) { if (!fullscreen) locked = false }

    Box(
        modifier
            .background(Color.Black)
            .clipToBounds(),
    ) {
        AndroidView(
            factory = { ctx ->
                PlayerView(ctx).apply {
                    layoutParams = ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
                    useController = false
                    setShowBuffering(PlayerView.SHOW_BUFFERING_NEVER)
                    keepScreenOn = true
                    setShutterBackgroundColor(android.graphics.Color.BLACK)
                    player = c.player
                }
            },
            update = { view ->
                if (view.player !== c.player) view.player = c.player
                view.resizeMode = resizeModeOf(resizeMode)
                // In audio-only mode the screen may turn off while the sound keeps going.
                view.keepScreenOn = !PlayerLook.audioOnly
                // Subtitle look from the player settings: size, color and an optional dark box.
                view.subtitleView?.apply {
                    setApplyEmbeddedStyles(false)
                    setApplyEmbeddedFontSizes(false)
                    setFixedTextSize(TypedValue.COMPLEX_UNIT_SP, PlayerLook.sizeSp[PlayerLook.subSize.coerceIn(0, 3)])
                    setStyle(
                        CaptionStyleCompat(
                            PlayerLook.colorArgb[PlayerLook.subColor.coerceIn(0, 2)],
                            if (PlayerLook.subBox) 0xB3000000.toInt() else android.graphics.Color.TRANSPARENT,
                            android.graphics.Color.TRANSPARENT,
                            if (PlayerLook.subBox) CaptionStyleCompat.EDGE_TYPE_NONE else CaptionStyleCompat.EDGE_TYPE_OUTLINE,
                            android.graphics.Color.BLACK,
                            null,
                        ),
                    )
                    setBottomPaddingFraction(0.06f)
                }
            },
            modifier = Modifier.fillMaxSize(),
        )

        if (PlayerLook.audioOnly) {
            Box(Modifier.fillMaxSize().background(Color.Black), contentAlignment = Alignment.Center) {
                Column(horizontalAlignment = Alignment.CenterHorizontally, modifier = Modifier.padding(horizontal = 24.dp)) {
                    Icon(painterResource(R.drawable.ic_headphones), null, tint = Color.White.copy(alpha = 0.9f), modifier = Modifier.size(40.dp))
                    Spacer(Modifier.height(8.dp))
                    Text("Audio only", color = Color.White, fontSize = 14.sp, fontWeight = FontWeight.SemiBold)
                    Text(
                        "Sound keeps playing with the screen off",
                        color = Color.White.copy(alpha = 0.7f),
                        fontSize = 12.sp,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis,
                    )
                }
            }
        }

        // ---------- touch layer ----------
        Box(
            Modifier
                .fillMaxSize()
                .pointerInput(locked) {
                    detectTapGestures(
                        onTap = {
                            showControls = !showControls
                            interaction++
                        },
                        onDoubleTap = { offset ->
                            if (locked) return@detectTapGestures
                            val forward = offset.x > size.width / 2f
                            c.skip(if (forward) WatchController.SKIP_MS else -WatchController.SKIP_MS)
                            skipFlash = if (forward) 1 else -1
                            skipCount++
                        },
                    )
                }
                .pointerInput(locked) {
                    if (locked) return@pointerInput
                    var mode = 0 // 0 = not decided, 1 = seek, 2 = brightness / volume
                    var total = Offset.Zero
                    var startX = 0f
                    var startPos = 0L
                    var target = 0L
                    var level = 0f
                    var maxVolume = 1
                    detectDragGestures(
                        onDragStart = { offset ->
                            mode = 0
                            total = Offset.Zero
                            startX = offset.x
                            startPos = c.player.currentPosition.coerceAtLeast(0)
                            target = startPos
                            maxVolume = audio.getStreamMaxVolume(AudioManager.STREAM_MUSIC).coerceAtLeast(1)
                        },
                        onDragEnd = {
                            if (mode == 1) c.seekTo(target)
                            seekPreview = null
                            bubbleHold = false
                            mode = 0
                        },
                        onDragCancel = {
                            seekPreview = null
                            bubbleHold = false
                            mode = 0
                        },
                        onDrag = { change, amount ->
                            change.consume()
                            total += amount
                            val slop = 14.dp.toPx()
                            if (mode == 0 && (abs(total.x) > slop || abs(total.y) > slop)) {
                                mode = if (abs(total.x) > abs(total.y)) 1 else 2
                                if (mode == 2) {
                                    level = if (startX < size.width / 2f) {
                                        windowBrightness(activity)
                                    } else {
                                        audio.getStreamVolume(AudioManager.STREAM_MUSIC).toFloat() / maxVolume
                                    }
                                }
                            }
                            when (mode) {
                                1 -> {
                                    val d = c.duration
                                    val range = if (d > 0) d.coerceIn(30_000L, 150_000L) else 90_000L
                                    val raw = startPos + (total.x / size.width * range).toLong()
                                    target = if (d > 0) raw.coerceIn(0L, d) else raw.coerceAtLeast(0L)
                                    seekPreview = target
                                }
                                2 -> {
                                    level = (level - amount.y / size.height * 1.4f).coerceIn(0f, 1f)
                                    bubbleHold = true
                                    if (startX < size.width / 2f) {
                                        setWindowBrightness(activity, level.coerceAtLeast(0.01f))
                                        bubble = Bubble(BubbleKind.Brightness, level)
                                    } else {
                                        audio.setStreamVolume(AudioManager.STREAM_MUSIC, (level * maxVolume).roundToInt(), 0)
                                        bubble = Bubble(BubbleKind.Volume, level)
                                    }
                                }
                            }
                        },
                    )
                },
        )

        // ---------- controls ----------
        AnimatedVisibility(
            visible = showControls && !locked && !pip,
            enter = fadeIn(),
            exit = fadeOut(),
            modifier = Modifier.fillMaxSize(),
        ) {
            Box(
                Modifier
                    .fillMaxSize()
                    .background(Color.Black.copy(alpha = 0.42f)),
            ) {
                // top
                Row(
                    Modifier
                        .align(Alignment.TopStart)
                        .fillMaxWidth()
                        .background(Brush.verticalGradient(listOf(Color.Black.copy(alpha = 0.5f), Color.Transparent)))
                        .padding(horizontal = if (fullscreen) 20.dp else 4.dp, vertical = if (fullscreen) 10.dp else 2.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    IconButton(onClick = onBack) {
                        Icon(Icons.Filled.KeyboardArrowDown, if (fullscreen) "Exit full screen" else "Close", tint = Color.White, modifier = Modifier.size(30.dp))
                    }
                    if (fullscreen) {
                        Column(Modifier.weight(1f)) {
                            Text(
                                c.request?.title.orEmpty(),
                                color = Color.White,
                                fontWeight = FontWeight.Bold,
                                fontSize = 16.sp,
                                maxLines = 1,
                                overflow = TextOverflow.Ellipsis,
                            )
                            val sub = c.request?.subtitle.orEmpty()
                            if (sub.isNotBlank()) {
                                Text(sub, color = Color.White.copy(alpha = 0.7f), fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            }
                        }
                        IconButton(onClick = {
                            locked = true
                            showControls = true
                            interaction++
                        }) {
                            Icon(painterResource(R.drawable.ic_lock), "Lock screen", tint = Color.White)
                        }
                    } else {
                        Spacer(Modifier.weight(1f))
                    }
                    topActions()
                    IconButton(onClick = onSettings) { Icon(Icons.Filled.Settings, "Settings", tint = Color.White) }
                }

                // center (hidden while an error card shows, so nothing overlaps)
                if (c.error == null) Row(
                    Modifier.align(Alignment.Center),
                    horizontalArrangement = Arrangement.spacedBy(if (fullscreen) 56.dp else 36.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    SkipButton(back = true) {
                        c.skip(-WatchController.SKIP_MS)
                        interaction++
                    }
                    Box(
                        Modifier
                            .size(if (fullscreen) 68.dp else 58.dp)
                            .clip(CircleShape)
                            .background(Color.Black.copy(alpha = 0.35f))
                            .clickable {
                                c.togglePlay()
                                interaction++
                            },
                        contentAlignment = Alignment.Center,
                    ) {
                        if (!c.buffering) {
                            Icon(
                                painterResource(
                                    when {
                                        c.ended -> R.drawable.ic_replay
                                        c.isPlaying -> R.drawable.ic_pause
                                        else -> R.drawable.ic_play
                                    },
                                ),
                                if (c.isPlaying) "Pause" else "Play",
                                tint = Color.White,
                                modifier = Modifier.size(if (fullscreen) 42.dp else 36.dp),
                            )
                        }
                    }
                    SkipButton(back = false) {
                        c.skip(WatchController.SKIP_MS)
                        interaction++
                    }
                }

                // bottom
                Column(
                    Modifier
                        .align(Alignment.BottomStart)
                        .fillMaxWidth()
                        .background(Brush.verticalGradient(listOf(Color.Transparent, Color.Black.copy(alpha = 0.55f))))
                        .padding(horizontal = if (fullscreen) 24.dp else 12.dp)
                        .padding(bottom = if (fullscreen) 14.dp else 2.dp),
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        val shown = if (dragging >= 0f) (dragging * c.duration).toLong() else c.position
                        Text(
                            buildAnnotatedString {
                                withStyle(SpanStyle(color = Color.White, fontWeight = FontWeight.SemiBold)) { append(clock(shown)) }
                                withStyle(SpanStyle(color = Color.White.copy(alpha = 0.6f))) { append("  /  ${clock(c.duration)}") }
                            },
                            fontSize = 12.sp,
                        )
                        c.sleepLabel()?.let { label ->
                            Spacer(Modifier.width(8.dp))
                            Chip(label)
                        }
                        Spacer(Modifier.weight(1f))
                        c.playingQuality?.let { q ->
                            Chip(if (c.quality == "Auto") "Auto • $q" else q, onClick = onQuality ?: onSettings)
                            Spacer(Modifier.width(4.dp))
                        }
                        if (hasNext) {
                            IconButton(onClick = onNext, modifier = Modifier.size(40.dp)) {
                                Icon(painterResource(R.drawable.ic_skip_next), "Next episode", tint = Color.White)
                            }
                        }
                        IconButton(onClick = onToggleFullscreen, modifier = Modifier.size(40.dp)) {
                            Icon(
                                painterResource(if (fullscreen) R.drawable.ic_fullscreen_exit else R.drawable.ic_fullscreen),
                                if (fullscreen) "Exit full screen" else "Full screen",
                                tint = Color.White,
                            )
                        }
                    }
                    val fraction = if (c.duration > 0) (c.position.toFloat() / c.duration).coerceIn(0f, 1f) else 0f
                    val bufferedFraction = if (c.duration > 0) (c.buffered.toFloat() / c.duration).coerceIn(0f, 1f) else 0f
                    TimeBar(
                        played = if (dragging >= 0f) dragging else fraction,
                        buffered = bufferedFraction,
                        duration = c.duration,
                        dragging = dragging >= 0f,
                        onDrag = {
                            dragging = it
                            interaction++
                        },
                        onDone = {
                            if (dragging >= 0f && c.duration > 0) c.seekTo((dragging * c.duration).toLong())
                            dragging = -1f
                        },
                        modifier = Modifier
                            .fillMaxWidth()
                            .height(if (fullscreen) 34.dp else 26.dp),
                    )
                }
            }
        }

        // ---------- skip intro ----------
        if (c.showSkipIntro && !locked && !pip) {
            Text(
                "Skip intro",
                color = Color.Black,
                fontWeight = FontWeight.Bold,
                fontSize = 13.sp,
                modifier = Modifier
                    .align(Alignment.BottomEnd)
                    .padding(end = if (fullscreen) 28.dp else 12.dp, bottom = if (fullscreen) 86.dp else 52.dp)
                    .clip(RoundedCornerShape(10.dp))
                    .background(Color.White.copy(alpha = 0.92f))
                    .clickable { c.skipIntro() }
                    .padding(horizontal = 14.dp, vertical = 8.dp),
            )
        }

        // thin progress line when controls are hidden (mini player only)
        if (!showControls && !fullscreen && !pip && c.duration > 0) {
            LinearProgressIndicator(
                progress = { (c.position.toFloat() / c.duration).coerceIn(0f, 1f) },
                color = Accent,
                trackColor = Color.White.copy(alpha = 0.2f),
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .fillMaxWidth()
                    .height(2.dp),
            )
        }

        // ---------- locked ----------
        if (locked && showControls) {
            Box(
                Modifier
                    .align(Alignment.CenterStart)
                    .padding(start = 32.dp)
                    .size(56.dp)
                    .clip(CircleShape)
                    .background(Color.Black.copy(alpha = 0.6f))
                    .clickable {
                        locked = false
                        showControls = true
                        interaction++
                    },
                contentAlignment = Alignment.Center,
            ) {
                Icon(painterResource(R.drawable.ic_lock_open), "Unlock", tint = Color.White)
            }
        }

        // ---------- buffering ----------
        if (c.buffering && c.error == null) {
            CircularProgressIndicator(
                color = Color.White,
                strokeWidth = 3.dp,
                modifier = Modifier
                    .align(Alignment.Center)
                    .size(if (fullscreen) 52.dp else 44.dp),
            )
        }

        // ---------- double tap flash ----------
        if (skipFlash != 0) {
            Box(
                Modifier
                    .align(if (skipFlash < 0) Alignment.CenterStart else Alignment.CenterEnd)
                    .fillMaxHeight()
                    .fillMaxWidth(0.38f)
                    .clip(
                        if (skipFlash < 0) RoundedCornerShape(topEndPercent = 50, bottomEndPercent = 50)
                        else RoundedCornerShape(topStartPercent = 50, bottomStartPercent = 50),
                    )
                    .background(Color.White.copy(alpha = 0.12f)),
                contentAlignment = Alignment.Center,
            ) {
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Icon(
                        painterResource(if (skipFlash < 0) R.drawable.ic_replay else R.drawable.ic_forward),
                        null,
                        tint = Color.White,
                        modifier = Modifier.size(30.dp),
                    )
                    Text(if (skipFlash < 0) "-10 seconds" else "+10 seconds", color = Color.White, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
                }
            }
        }

        // ---------- swipe seek preview ----------
        val preview = seekPreview
        if (preview != null) {
            val from = c.player.currentPosition.coerceAtLeast(0)
            SeekPreviewCard(
                target = preview,
                from = from,
                duration = c.duration,
                big = fullscreen,
                modifier = Modifier.align(Alignment.Center),
            )
        }

        // ---------- brightness / volume bubble ----------
        val b = bubble
        if (b != null) {
            Row(
                Modifier
                    .align(Alignment.TopCenter)
                    .padding(top = if (fullscreen) 36.dp else 14.dp)
                    .clip(RoundedCornerShape(50))
                    .background(Color.Black.copy(alpha = 0.72f))
                    .padding(horizontal = 14.dp, vertical = 8.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Icon(
                    painterResource(
                        when {
                            b.kind == BubbleKind.Brightness -> R.drawable.ic_brightness
                            b.level <= 0.001f -> R.drawable.ic_volume_off
                            else -> R.drawable.ic_volume
                        },
                    ),
                    if (b.kind == BubbleKind.Brightness) "Brightness" else "Volume",
                    tint = Color.White,
                    modifier = Modifier.size(18.dp),
                )
                Spacer(Modifier.width(10.dp))
                LinearProgressIndicator(
                    progress = { b.level },
                    color = Color.White,
                    trackColor = Color.White.copy(alpha = 0.25f),
                    modifier = Modifier
                        .width(110.dp)
                        .height(4.dp)
                        .clip(CircleShape),
                )
                Spacer(Modifier.width(10.dp))
                Text("${(b.level * 100).roundToInt()}%", color = Color.White, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
            }
        }

        // ---------- error ----------
        val err = c.error
        if (err != null && !pip) {
            Column(
                Modifier
                    .align(Alignment.Center)
                    .padding(horizontal = 28.dp)
                    .clip(RoundedCornerShape(18.dp))
                    .background(Color(0xE6121218))
                    .border(1.dp, Color.White.copy(alpha = 0.08f), RoundedCornerShape(18.dp))
                    .padding(horizontal = 20.dp, vertical = 16.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Text(err, color = Color.White, style = MaterialTheme.typography.bodyMedium, textAlign = TextAlign.Center)
                c.errorDetail?.let { detail ->
                    Spacer(Modifier.height(4.dp))
                    Text(detail, color = Color.White.copy(alpha = 0.5f), fontSize = 11.sp, textAlign = TextAlign.Center)
                }
                Spacer(Modifier.height(12.dp))
                Row(
                    Modifier
                        .clip(RoundedCornerShape(10.dp))
                        .background(Color.White)
                        .clickable(onClick = c::retry)
                        .padding(horizontal = 16.dp, vertical = 8.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Icon(Icons.Filled.Refresh, null, tint = Color(0xFF111114), modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(6.dp))
                    Text("Try again", color = Color(0xFF111114), fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                }
            }
        }
    }
}

@Composable
private fun Chip(text: String, onClick: (() -> Unit)? = null) {
    Text(
        text,
        color = Color.White,
        fontSize = 11.sp,
        fontWeight = FontWeight.Medium,
        maxLines = 1,
        modifier = Modifier
            .clip(RoundedCornerShape(50))
            .background(Color.White.copy(alpha = 0.16f))
            .then(if (onClick != null) Modifier.clickable(onClick = onClick) else Modifier)
            .padding(horizontal = 9.dp, vertical = 3.dp),
    )
}

/**
 * The video's time line: a slim rounded track, the part already loaded, the watched part in the
 * brand gradient and a round handle that grows while you drag it, with the time shown above it.
 */
@Composable
private fun TimeBar(
    played: Float,
    buffered: Float,
    duration: Long,
    dragging: Boolean,
    onDrag: (Float) -> Unit,
    onDone: () -> Unit,
    modifier: Modifier = Modifier,
) {
    val track by animateDpAsState(if (dragging) 6.dp else 3.5.dp, label = "track")
    val knob by animateDpAsState(if (dragging) 18.dp else 12.dp, label = "knob")
    val density = LocalDensity.current
    BoxWithConstraints(
        modifier
            .pointerInput(duration) {
                detectTapGestures(
                    onPress = { o ->
                        onDrag((o.x / size.width).coerceIn(0f, 1f))
                        // a drag takes over from here if the finger moves; then the drag ends it
                        if (tryAwaitRelease()) onDone()
                    },
                )
            }
            .pointerInput(duration) {
                detectHorizontalDragGestures(
                    onDragStart = { o -> onDrag((o.x / size.width).coerceIn(0f, 1f)) },
                    onDragEnd = onDone,
                    onDragCancel = onDone,
                    onHorizontalDrag = { change, _ ->
                        change.consume()
                        onDrag((change.position.x / size.width).coerceIn(0f, 1f))
                    },
                )
            },
        contentAlignment = Alignment.CenterStart,
    ) {
        val widthPx = with(density) { maxWidth.toPx() }
        Canvas(Modifier.fillMaxWidth().height(knob)) {
            val y = size.height / 2f
            val h = track.toPx()
            val r = CornerRadius(h / 2f, h / 2f)
            drawRoundRect(Color.White.copy(alpha = 0.22f), Offset(0f, y - h / 2f), Size(size.width, h), r)
            drawRoundRect(Color.White.copy(alpha = 0.42f), Offset(0f, y - h / 2f), Size(size.width * buffered, h), r)
            val playedW = size.width * played
            if (playedW > 0f) {
                drawRoundRect(
                    Brush.horizontalGradient(listOf(Accent, Accent2), startX = 0f, endX = size.width.coerceAtLeast(1f)),
                    Offset(0f, y - h / 2f),
                    Size(playedW, h),
                    r,
                )
            }
            val kr = knob.toPx() / 2f
            val cx = playedW.coerceIn(kr, size.width - kr)
            if (dragging) drawCircle(Accent2.copy(alpha = 0.28f), kr * 1.7f, Offset(cx, y))
            drawCircle(Color.White, kr, Offset(cx, y))
            drawCircle(Accent2, kr * 0.42f, Offset(cx, y))
        }
        if (dragging && duration > 0) {
            val label = clock((played * duration).toLong())
            val bubbleW = with(density) { 64.dp.toPx() }
            val x = (widthPx * played - bubbleW / 2f).coerceIn(0f, (widthPx - bubbleW).coerceAtLeast(0f))
            Text(
                label,
                color = Color.White,
                fontWeight = FontWeight.Bold,
                fontSize = 12.sp,
                textAlign = TextAlign.Center,
                modifier = Modifier
                    .offset { IntOffset(x.roundToInt(), (-30).dp.roundToPx()) }
                    .width(64.dp)
                    .clip(RoundedCornerShape(8.dp))
                    .background(Color.Black.copy(alpha = 0.8f))
                    .padding(vertical = 3.dp),
            )
        }
    }
}

/**
 * Shown while you swipe across the video to seek: the time you will land on, how far that is
 * from where you were, and where it sits in the whole video.
 */
@Composable
private fun SeekPreviewCard(target: Long, from: Long, duration: Long, big: Boolean, modifier: Modifier = Modifier) {
    val delta = target - from
    val forward = delta >= 0
    Column(
        modifier
            .width(if (big) 230.dp else 190.dp)
            .clip(RoundedCornerShape(20.dp))
            .background(Color(0xD90E0E14))
            .border(1.dp, Color.White.copy(alpha = 0.08f), RoundedCornerShape(20.dp))
            .padding(horizontal = 16.dp, vertical = 12.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Row(
            Modifier
                .clip(RoundedCornerShape(50))
                .background(BrandBrush)
                .padding(horizontal = 10.dp, vertical = 3.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Icon(
                painterResource(if (forward) R.drawable.ic_forward_arrow else R.drawable.ic_back),
                null,
                tint = OnAccent,
                modifier = Modifier.size(14.dp),
            )
            Spacer(Modifier.width(4.dp))
            Text("${if (forward) "+" else "-"}${clock(abs(delta))}", color = OnAccent, fontWeight = FontWeight.Bold, fontSize = 12.sp)
        }
        Spacer(Modifier.height(6.dp))
        Text(clock(target), color = Color.White, fontWeight = FontWeight.Black, fontSize = if (big) 30.sp else 24.sp)
        if (duration > 0) {
            Spacer(Modifier.height(8.dp))
            val f = (target.toFloat() / duration).coerceIn(0f, 1f)
            val start = (from.toFloat() / duration).coerceIn(0f, 1f)
            Canvas(Modifier.fillMaxWidth().height(6.dp)) {
                val r = CornerRadius(size.height / 2f, size.height / 2f)
                drawRoundRect(Color.White.copy(alpha = 0.18f), cornerRadius = r)
                drawRoundRect(
                    Brush.horizontalGradient(listOf(Accent, Accent2), endX = size.width.coerceAtLeast(1f)),
                    size = Size(size.width * f, size.height),
                    cornerRadius = r,
                )
                drawCircle(Color.White.copy(alpha = 0.7f), size.height * 0.45f, Offset(size.width * start, size.height / 2f))
            }
            Spacer(Modifier.height(4.dp))
            Text(clock(duration), color = Color.White.copy(alpha = 0.55f), fontSize = 11.sp, modifier = Modifier.align(Alignment.End))
        }
    }
}

@Composable
private fun SkipButton(back: Boolean, onClick: () -> Unit) {
    Box(
        Modifier
            .size(48.dp)
            .clip(CircleShape)
            .clickable(onClick = onClick),
        contentAlignment = Alignment.Center,
    ) {
        Icon(
            painterResource(if (back) R.drawable.ic_replay else R.drawable.ic_forward),
            if (back) "Back 10 seconds" else "Forward 10 seconds",
            tint = Color.White,
            modifier = Modifier.size(36.dp),
        )
        Text("10", color = Color.White, fontSize = 10.sp, fontWeight = FontWeight.Bold, modifier = Modifier.padding(top = 4.dp))
    }
}

/** Keeps the screen awake and restores brightness when the watch page closes. */
fun resetWindow(activity: Activity?) {
    setWindowBrightness(activity, WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_NONE)
}
