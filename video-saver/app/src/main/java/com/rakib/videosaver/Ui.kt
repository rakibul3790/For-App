package com.rakib.videosaver

import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.darkColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.AsyncImage
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

// ----------------------------------------------------------------- palette

object C {
    val Bg = Color(0xFF08090C)
    val Surface = Color(0xFF111318)
    val Surface2 = Color(0xFF181B22)
    val Surface3 = Color(0xFF21252E)
    val Line = Color(0xFF282C36)
    val Coral = Color(0xFFFF4D6D)
    val Violet = Color(0xFF7C5CFF)
    val Gold = Color(0xFFFFC857)
    val Text = Color(0xFFF5F6F8)
    val Muted = Color(0xFF8B91A0)
    val Faint = Color(0xFF5A606E)
    val Green = Color(0xFF34D399)
    val Red = Color(0xFFFF6B6B)
    val Accent = Brush.linearGradient(listOf(Coral, Violet))
    val AccentSoft = Brush.linearGradient(listOf(Coral.copy(alpha = 0.16f), Violet.copy(alpha = 0.16f)))
    val None = Brush.linearGradient(listOf(Color.Transparent, Color.Transparent))
}

fun platformBrush(site: String): Brush = when (site) {
    "YouTube" -> Brush.linearGradient(listOf(Color(0xFFFF3B30), Color(0xFFD70015)))
    "Facebook" -> Brush.linearGradient(listOf(Color(0xFF1877F2), Color(0xFF0A5BD3)))
    "Instagram" -> Brush.linearGradient(listOf(Color(0xFFF58529), Color(0xFFDD2A7B), Color(0xFF8134AF)))
    "TikTok" -> Brush.linearGradient(listOf(Color(0xFF25F4EE), Color(0xFFFE2C55)))
    else -> C.Accent
}

fun platformColor(site: String): Color = when (site) {
    "YouTube" -> Color(0xFFFF3B30)
    "Facebook" -> Color(0xFF1877F2)
    "Instagram" -> Color(0xFFDD2A7B)
    "TikTok" -> Color(0xFF25F4EE)
    else -> C.Violet
}

@Composable
fun AppTheme(content: @Composable () -> Unit) {
    MaterialTheme(
        colorScheme = darkColorScheme(
            primary = C.Coral, secondary = C.Violet, background = C.Bg, surface = C.Surface,
            onPrimary = Color.White, onBackground = C.Text, onSurface = C.Text, surfaceVariant = C.Surface2,
        ),
        content = content,
    )
}

// ----------------------------------------------------------------- small building blocks

@Composable
fun shimmer(): Brush {
    val t = rememberInfiniteTransition(label = "shimmer")
    val x by t.animateFloat(-400f, 1200f, infiniteRepeatable(tween(1300, easing = LinearEasing)), label = "x")
    return Brush.linearGradient(listOf(C.Surface2, C.Surface3, C.Surface2), start = Offset(x, 0f), end = Offset(x + 400f, 0f))
}

@Composable
fun SkeletonBox(modifier: Modifier, radius: Dp = 10.dp) {
    Box(modifier.clip(RoundedCornerShape(radius)).background(shimmer()))
}

@Composable
fun GradientButton(text: String, modifier: Modifier = Modifier, enabled: Boolean = true, icon: Int? = null, trailing: String? = null, onClick: () -> Unit) {
    val pressScale by animateFloatAsState(if (enabled) 1f else 0.98f, label = "btn")
    Row(
        modifier
            .scale(pressScale)
            .clip(RoundedCornerShape(18.dp))
            .background(if (enabled) C.Accent else Brush.linearGradient(listOf(C.Surface3, C.Surface3)))
            .clickable(enabled = enabled, onClick = onClick)
            .heightIn(min = 56.dp)
            .padding(horizontal = 20.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.Center,
    ) {
        if (icon != null) {
            Icon(painterResource(icon), null, tint = Color.White, modifier = Modifier.size(20.dp))
            Spacer(Modifier.width(10.dp))
        }
        Text(text, color = if (enabled) Color.White else C.Muted, fontWeight = FontWeight.Bold, fontSize = 16.sp)
        if (!trailing.isNullOrEmpty()) {
            Spacer(Modifier.width(10.dp))
            Box(Modifier.size(4.dp).clip(CircleShape).background(Color.White.copy(alpha = 0.6f)))
            Spacer(Modifier.width(10.dp))
            Text(trailing, color = Color.White.copy(alpha = 0.92f), fontWeight = FontWeight.SemiBold, fontSize = 15.sp)
        }
    }
}

@Composable
fun OutlineButton(text: String, modifier: Modifier = Modifier, icon: Int? = null, onClick: () -> Unit) {
    Row(
        modifier
            .clip(RoundedCornerShape(14.dp))
            .background(C.Surface2)
            .border(1.dp, C.Line, RoundedCornerShape(14.dp))
            .clickable(onClick = onClick)
            .heightIn(min = 46.dp)
            .padding(horizontal = 16.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.Center,
    ) {
        if (icon != null) {
            Icon(painterResource(icon), null, tint = C.Text, modifier = Modifier.size(18.dp))
            Spacer(Modifier.width(8.dp))
        }
        Text(text, color = C.Text, fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
    }
}

@Composable
fun Chip(text: String, icon: Int? = null, onClick: () -> Unit) {
    Row(
        Modifier.clip(RoundedCornerShape(12.dp)).background(C.Surface2).border(1.dp, C.Line, RoundedCornerShape(12.dp))
            .clickable(onClick = onClick).padding(horizontal = 12.dp, vertical = 9.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (icon != null) {
            Icon(painterResource(icon), null, tint = C.Text, modifier = Modifier.size(15.dp))
            Spacer(Modifier.width(6.dp))
        }
        Text(text, color = C.Text, fontSize = 13.sp, fontWeight = FontWeight.Medium)
    }
}

@Composable
fun Pill(text: String, brush: Brush, textColor: Color = Color.White, modifier: Modifier = Modifier) {
    Text(
        text, color = textColor, fontSize = 11.sp, fontWeight = FontWeight.Bold, letterSpacing = 0.4.sp,
        modifier = modifier.clip(RoundedCornerShape(7.dp)).background(brush).padding(horizontal = 7.dp, vertical = 2.dp),
    )
}

@Composable
fun IconBtn(icon: Int, desc: String, tint: Color = C.Muted, onClick: () -> Unit) {
    Box(
        Modifier.size(40.dp).clip(CircleShape).clickable(onClick = onClick),
        contentAlignment = Alignment.Center,
    ) {
        Icon(painterResource(icon), desc, tint = tint, modifier = Modifier.size(20.dp))
    }
}

/** Thin gradient progress bar. [fraction] < 0 = indeterminate. */
@Composable
fun GradientProgress(fraction: Float, modifier: Modifier = Modifier) {
    BoxWithConstraints(modifier.height(6.dp).clip(RoundedCornerShape(3.dp)).background(C.Surface3)) {
        if (fraction >= 0f) {
            val p by animateFloatAsState(fraction.coerceIn(0f, 1f), label = "p")
            Box(Modifier.fillMaxHeight().fillMaxWidth(p).clip(RoundedCornerShape(3.dp)).background(C.Accent))
        } else {
            val t = rememberInfiniteTransition(label = "ind")
            val x by t.animateFloat(-0.35f, 1f, infiniteRepeatable(tween(1100, easing = LinearEasing)), label = "x")
            Box(
                Modifier.offset(x = maxWidth * x).fillMaxHeight().width(maxWidth * 0.35f)
                    .clip(RoundedCornerShape(3.dp)).background(C.Accent),
            )
        }
    }
}

/** Two-tab switch with a sliding gradient indicator. */
@Composable
fun Segmented(labels: List<Pair<String, Int?>>, selected: Int, onSelect: (Int) -> Unit, modifier: Modifier = Modifier) {
    BoxWithConstraints(
        modifier.fillMaxWidth().height(50.dp).clip(RoundedCornerShape(16.dp)).background(C.Surface2).padding(4.dp),
    ) {
        val w = maxWidth / labels.size
        val off by animateDpAsState(w * selected, spring(dampingRatio = 0.8f, stiffness = 500f), label = "seg")
        Box(Modifier.offset(x = off).width(w).fillMaxHeight().clip(RoundedCornerShape(12.dp)).background(C.Accent))
        Row(Modifier.fillMaxSize()) {
            labels.forEachIndexed { i, (label, icon) ->
                val on = i == selected
                Row(
                    Modifier.weight(1f).fillMaxHeight().clip(RoundedCornerShape(12.dp)).clickable { onSelect(i) },
                    horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically,
                ) {
                    if (icon != null) {
                        Icon(painterResource(icon), null, tint = if (on) Color.White else C.Muted, modifier = Modifier.size(17.dp))
                        Spacer(Modifier.width(7.dp))
                    }
                    Text(label, color = if (on) Color.White else C.Muted, fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                }
            }
        }
    }
}

// ----------------------------------------------------------------- quality picker

private sealed interface PickState {
    data object Loading : PickState
    data class Failed(val message: String) : PickState
    data class Loaded(val info: MediaInfo) : PickState
}

/**
 * Reads the link, then lists every available resolution (video) and audio format with its file size.
 * [onPicked] is called after a download has been started.
 */
@Composable
fun ColumnScope.QualityPicker(url: String, onPicked: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var attempt by remember { mutableIntStateOf(0) }
    var state by remember { mutableStateOf<PickState>(PickState.Loading) }
    var updating by remember { mutableStateOf(false) }
    val engineStatus by Engine.status.collectAsState()

    LaunchedEffect(url, attempt) {
        state = PickState.Loading
        val info = try {
            Engine.fetchInfo(url)
        } catch (t: Throwable) {
            state = PickState.Failed(Engine.friendly(t)); return@LaunchedEffect
        }
        state = PickState.Loaded(info)
        state = PickState.Loaded(Engine.resolveSizes(info))
    }

    AnimatedContent(
        targetState = state,
        contentKey = { it::class },
        transitionSpec = { fadeIn(tween(250)) togetherWith fadeOut(tween(150)) },
        label = "pick",
        modifier = Modifier.weight(1f, fill = false),
    ) { s ->
        when (s) {
            PickState.Loading -> LoadingSkeleton(engineStatus)

            is PickState.Failed -> Column(
                Modifier.fillMaxWidth().padding(vertical = 28.dp, horizontal = 8.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Box(Modifier.size(72.dp).clip(CircleShape).background(C.Red.copy(alpha = 0.12f)), contentAlignment = Alignment.Center) {
                    Icon(painterResource(R.drawable.ic_error), null, tint = C.Red, modifier = Modifier.size(36.dp))
                }
                Spacer(Modifier.height(14.dp))
                Text("Couldn't get this video", color = C.Text, fontWeight = FontWeight.Bold, fontSize = 18.sp)
                Spacer(Modifier.height(6.dp))
                Text(s.message, color = C.Muted, fontSize = 14.sp, lineHeight = 20.sp)
                Spacer(Modifier.height(22.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    OutlineButton("Try again", icon = R.drawable.ic_refresh) { attempt++ }
                    GradientButton(if (updating) "Updating…" else "Update engine", enabled = !updating, icon = R.drawable.ic_bolt) {
                        updating = true
                        scope.launch {
                            val msg = Engine.update()
                            android.widget.Toast.makeText(context, msg, android.widget.Toast.LENGTH_SHORT).show()
                            updating = false
                            attempt++
                        }
                    }
                }
            }

            is PickState.Loaded -> LoadedView(s.info, onPicked)
        }
    }
}

@Composable
private fun LoadingSkeleton(engineStatus: String) {
    Column(Modifier.fillMaxWidth()) {
        SkeletonBox(Modifier.fillMaxWidth().aspectRatio(16f / 9f), 22.dp)
        Spacer(Modifier.height(14.dp))
        SkeletonBox(Modifier.fillMaxWidth(0.85f).height(18.dp))
        Spacer(Modifier.height(8.dp))
        SkeletonBox(Modifier.fillMaxWidth(0.45f).height(14.dp))
        Spacer(Modifier.height(18.dp))
        SkeletonBox(Modifier.fillMaxWidth().height(50.dp), 16.dp)
        repeat(3) {
            Spacer(Modifier.height(10.dp))
            SkeletonBox(Modifier.fillMaxWidth().height(72.dp), 18.dp)
        }
        Spacer(Modifier.height(14.dp))
        Text(
            if (engineStatus.startsWith("Engine ")) "Finding every quality and its size…" else engineStatus,
            color = C.Muted, fontSize = 13.sp, modifier = Modifier.align(Alignment.CenterHorizontally),
        )
    }
}

@Composable
private fun LoadedView(info: MediaInfo, onPicked: () -> Unit) {
    val context = LocalContext.current
    val haptic = LocalHapticFeedback.current
    val clipboard = LocalClipboardManager.current
    val scope = rememberCoroutineScope()
    var tab by remember { mutableIntStateOf(0) }
    var videoSel by remember { mutableIntStateOf(0) }
    var audioSel by remember { mutableIntStateOf(0) }
    var started by remember { mutableStateOf(false) }

    val options = if (tab == 0) info.video else info.audio
    val sel = if (tab == 0) videoSel else audioSel
    val chosen = options.getOrNull(sel)

    if (started) {
        Column(Modifier.fillMaxWidth().padding(vertical = 48.dp), horizontalAlignment = Alignment.CenterHorizontally) {
            var shown by remember { mutableStateOf(false) }
            LaunchedEffect(Unit) { shown = true }
            val s by animateFloatAsState(if (shown) 1f else 0.3f, spring(dampingRatio = 0.45f, stiffness = 300f), label = "ok")
            Box(Modifier.size(84.dp).scale(s).clip(CircleShape).background(C.Accent), contentAlignment = Alignment.Center) {
                Icon(painterResource(R.drawable.ic_done), null, tint = Color.White, modifier = Modifier.size(44.dp))
            }
            Spacer(Modifier.height(16.dp))
            Text("Download started", color = C.Text, fontWeight = FontWeight.Bold, fontSize = 18.sp)
            Text("Progress is in your notifications", color = C.Muted, fontSize = 13.sp)
        }
        LaunchedEffect(Unit) { delay(1100); onPicked() }
        return
    }

    Column(Modifier.fillMaxWidth()) {
        Column(Modifier.weight(1f, fill = false).verticalScroll(rememberScrollState())) {
            // ---- media card
            Box(Modifier.fillMaxWidth().aspectRatio(16f / 9f).clip(RoundedCornerShape(22.dp)).background(C.Surface2)) {
                if (info.thumbnail != null) {
                    AsyncImage(info.thumbnail, null, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
                }
                Box(Modifier.fillMaxSize().background(Brush.verticalGradient(0.45f to Color.Transparent, 1f to Color(0xE6000000))))
                Row(Modifier.align(Alignment.TopStart).padding(12.dp), verticalAlignment = Alignment.CenterVertically) {
                    Pill(info.site.uppercase(), platformBrush(info.site))
                }
                val d = formatDuration(info.durationSec)
                if (d.isNotEmpty()) {
                    Text(
                        d, color = Color.White, fontSize = 12.sp, fontWeight = FontWeight.SemiBold,
                        modifier = Modifier.align(Alignment.TopEnd).padding(12.dp)
                            .clip(RoundedCornerShape(8.dp)).background(Color(0x99000000)).padding(horizontal = 8.dp, vertical = 3.dp),
                    )
                }
                Column(Modifier.align(Alignment.BottomStart).padding(14.dp)) {
                    Text(
                        info.title, color = Color.White, fontWeight = FontWeight.Bold, fontSize = 16.sp,
                        maxLines = 2, overflow = TextOverflow.Ellipsis, lineHeight = 21.sp,
                    )
                    if (!info.uploader.isNullOrBlank()) {
                        Spacer(Modifier.height(6.dp))
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Box(
                                Modifier.size(20.dp).clip(CircleShape).background(platformBrush(info.site)),
                                contentAlignment = Alignment.Center,
                            ) {
                                Text(info.uploader.take(1).uppercase(), color = Color.White, fontSize = 10.sp, fontWeight = FontWeight.Bold)
                            }
                            Spacer(Modifier.width(7.dp))
                            Text(info.uploader, color = Color.White.copy(alpha = 0.8f), fontSize = 13.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        }
                    }
                }
            }

            Spacer(Modifier.height(12.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Chip("Save thumbnail", R.drawable.ic_image) {
                    scope.launch {
                        val ok = Downloads.saveThumbnail(context, info)
                        android.widget.Toast.makeText(context, if (ok) "Thumbnail saved to Pictures" else "Couldn't save thumbnail", android.widget.Toast.LENGTH_SHORT).show()
                    }
                }
                Chip("Copy link", R.drawable.ic_link) {
                    clipboard.setText(AnnotatedString(info.url))
                    android.widget.Toast.makeText(context, "Link copied", android.widget.Toast.LENGTH_SHORT).show()
                }
            }

            Spacer(Modifier.height(16.dp))
            Segmented(
                listOf("Video  ${info.video.size}" to R.drawable.ic_movie, "Audio  ${info.audio.size}" to R.drawable.ic_music),
                tab, { tab = it },
            )
            Spacer(Modifier.height(12.dp))
            options.forEachIndexed { i, o ->
                OptionCard(
                    o, selected = i == sel, best = i == 0, resolving = !info.sizesResolved,
                ) {
                    haptic.performHapticFeedback(HapticFeedbackType.TextHandleMove)
                    if (tab == 0) videoSel = i else audioSel = i
                }
                Spacer(Modifier.height(10.dp))
            }
            Spacer(Modifier.height(4.dp))
        }

        // ---- sticky download button
        if (chosen != null) {
            Spacer(Modifier.height(6.dp))
            val sizeText = sizeLabel(chosen, !info.sizesResolved)
            GradientButton(
                "Download ${chosen.label}", Modifier.fillMaxWidth(), icon = R.drawable.ic_download,
                trailing = sizeText.takeIf { it.isNotEmpty() && it != "…" },
            ) {
                haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                Downloads.start(context, info, chosen)
                started = true
            }
        }
    }
}

private fun sizeLabel(o: DownloadOption, resolving: Boolean): String = when {
    o.sizeBytes > 0 && o.sizeExact -> formatSize(o.sizeBytes)
    resolving && o.probes.isNotEmpty() -> "…"
    o.sizeBytes > 0 -> "~" + formatSize(o.sizeBytes)
    else -> ""
}

@Composable
private fun OptionCard(o: DownloadOption, selected: Boolean, best: Boolean, resolving: Boolean, onClick: () -> Unit) {
    val shape = RoundedCornerShape(18.dp)
    Row(
        Modifier.fillMaxWidth().clip(shape)
            .background(if (selected) C.Surface3 else C.Surface2)
            .then(if (selected) Modifier.border(1.5.dp, C.Accent, shape) else Modifier.border(1.dp, C.Line, shape))
            .clickable(onClick = onClick)
            .padding(horizontal = 14.dp, vertical = 14.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        // quality badge
        Box(
            Modifier.size(width = 54.dp, height = 46.dp).clip(RoundedCornerShape(13.dp))
                .background(if (selected) C.Accent else C.AccentSoft),
            contentAlignment = Alignment.Center,
        ) {
            if (selected) {
                Text(o.badge, color = Color.White, fontWeight = FontWeight.ExtraBold, fontSize = 15.sp)
            } else {
                Text(o.badge, style = TextStyle(brush = C.Accent, fontWeight = FontWeight.ExtraBold, fontSize = 15.sp))
            }
        }
        Spacer(Modifier.width(14.dp))
        Column(Modifier.weight(1f)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(o.label, color = C.Text, fontWeight = FontWeight.Bold, fontSize = 17.sp)
                if (o.fps >= 50) {
                    Spacer(Modifier.width(6.dp))
                    Pill("${o.fps} FPS", C.AccentSoft, C.Coral)
                }
                if (best) {
                    Spacer(Modifier.width(6.dp))
                    Pill("BEST", Brush.linearGradient(listOf(C.Gold, Color(0xFFFF9F43))), Color(0xFF2A1A00))
                }
            }
            Spacer(Modifier.height(2.dp))
            Text(o.detail, color = C.Muted, fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        Spacer(Modifier.width(8.dp))
        // size
        Column(horizontalAlignment = Alignment.End) {
            val label = sizeLabel(o, resolving)
            when {
                label == "…" -> SkeletonBox(Modifier.size(width = 62.dp, height = 16.dp), 6.dp)
                label.isEmpty() -> Text("Size N/A", color = C.Faint, fontSize = 12.sp)
                else -> {
                    Text(label.removePrefix("~"), color = C.Text, fontWeight = FontWeight.Bold, fontSize = 15.sp)
                    Text(if (label.startsWith("~")) "approx." else "file size", color = C.Faint, fontSize = 11.sp)
                }
            }
        }
        Spacer(Modifier.width(12.dp))
        // radio
        Box(
            Modifier.size(22.dp).clip(CircleShape)
                .background(if (selected) C.Accent else C.None)
                .border(if (selected) 0.dp else 2.dp, if (selected) Color.Transparent else C.Line, CircleShape),
            contentAlignment = Alignment.Center,
        ) {
            if (selected) Icon(painterResource(R.drawable.ic_tick), null, tint = Color.White, modifier = Modifier.size(14.dp))
        }
    }
}

// ----------------------------------------------------------------- downloads list row

@Composable
fun DownloadRow(item: DownloadItem) {
    val context = LocalContext.current
    val shape = RoundedCornerShape(20.dp)
    Column(
        Modifier.fillMaxWidth().clip(shape).background(C.Surface).border(1.dp, C.Line.copy(alpha = 0.6f), shape)
            .clickable(enabled = item.status == Status.DONE) { Downloads.open(context, item) }
            .padding(12.dp),
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.width(108.dp).aspectRatio(16f / 10f).clip(RoundedCornerShape(14.dp)).background(C.Surface2)) {
                if (item.thumbnail != null) {
                    AsyncImage(item.thumbnail, null, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
                }
                Box(Modifier.fillMaxSize().background(Brush.verticalGradient(listOf(Color.Transparent, Color(0x88000000)))))
                if (item.status == Status.DONE) {
                    Box(
                        Modifier.align(Alignment.Center).size(30.dp).clip(CircleShape).background(Color(0x66000000))
                            .border(1.dp, Color.White.copy(alpha = 0.5f), CircleShape),
                        contentAlignment = Alignment.Center,
                    ) {
                        Icon(
                            painterResource(if (item.kind == Kind.AUDIO) R.drawable.ic_music else R.drawable.ic_play),
                            null, tint = Color.White, modifier = Modifier.size(16.dp),
                        )
                    }
                }
                Pill(
                    item.quality.substringBefore(" ·"), if (item.kind == Kind.AUDIO) Brush.linearGradient(listOf(C.Violet, C.Violet)) else C.Accent,
                    modifier = Modifier.align(Alignment.BottomStart).padding(6.dp),
                )
            }
            Spacer(Modifier.width(12.dp))
            Column(Modifier.weight(1f)) {
                Text(item.title, color = C.Text, fontSize = 14.sp, fontWeight = FontWeight.SemiBold, maxLines = 2, overflow = TextOverflow.Ellipsis, lineHeight = 19.sp)
                Spacer(Modifier.height(5.dp))
                val (statusText, color) = when (item.status) {
                    Status.QUEUED -> "Waiting in queue" to C.Muted
                    Status.DOWNLOADING -> "Downloading" + (if (item.part > 1) " · part ${item.part}" else "") to C.Coral
                    Status.PROCESSING -> "Finishing up…" to C.Violet
                    Status.DONE -> "Saved" to C.Green
                    Status.FAILED -> "Failed" to C.Red
                    Status.CANCELED -> "Canceled" to C.Muted
                }
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(7.dp).clip(CircleShape).background(color))
                    Spacer(Modifier.width(6.dp))
                    Text(statusText, color = color, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
                    val size = if (item.fileBytes > 0) item.fileBytes else item.expectedBytes
                    if (!item.active && size > 0) {
                        Text("  ·  ${formatSize(size)}", color = C.Muted, fontSize = 12.sp)
                    }
                }
            }
            when {
                item.active -> IconBtn(R.drawable.ic_close, "Cancel") { Downloads.cancel(context, item.id) }
                item.status == Status.DONE -> Column {
                    IconBtn(R.drawable.ic_share, "Share") { Downloads.share(context, item) }
                    IconBtn(R.drawable.ic_delete, "Remove from list", C.Faint) { Downloads.remove(item.id) }
                }
                else -> Column {
                    IconBtn(R.drawable.ic_refresh, "Retry", C.Text) { Downloads.retry(context, item) }
                    IconBtn(R.drawable.ic_delete, "Remove from list", C.Faint) { Downloads.remove(item.id) }
                }
            }
        }
        if (item.active) {
            Spacer(Modifier.height(12.dp))
            val determinate = item.status == Status.DOWNLOADING && item.progress > 0f
            GradientProgress(if (determinate) item.progress / 100f else -1f, Modifier.fillMaxWidth())
            Spacer(Modifier.height(8.dp))
            Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                Text(
                    if (determinate) "${item.progress.toInt()}%" else if (item.status == Status.PROCESSING) "Merging & saving" else "Starting…",
                    color = C.Text, fontSize = 12.sp, fontWeight = FontWeight.Bold,
                )
                if (determinate && item.totalBytes > 0) {
                    val done = (item.totalBytes * item.progress / 100f).toLong()
                    Text("  ${formatSize(done)} / ${formatSize(item.totalBytes)}", color = C.Muted, fontSize = 12.sp)
                }
                Spacer(Modifier.weight(1f))
                val right = listOf(item.speed, formatEta(item.etaSec)).filter { it.isNotEmpty() && item.status == Status.DOWNLOADING }.joinToString(" · ")
                if (right.isNotEmpty()) Text(right, color = C.Muted, fontSize = 12.sp)
            }
        }
        if (item.status == Status.FAILED && item.error != null) {
            Spacer(Modifier.height(10.dp))
            Text(
                item.error, color = C.Muted, fontSize = 12.sp, lineHeight = 17.sp,
                modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(10.dp)).background(C.Red.copy(alpha = 0.08f)).padding(10.dp),
            )
        }
    }
}

/** Success pop used when nothing else should move. */
@Composable
fun PopIn(content: @Composable () -> Unit) {
    AnimatedContent(true, transitionSpec = { scaleIn() togetherWith fadeOut() }, label = "pop") { content() }
}
