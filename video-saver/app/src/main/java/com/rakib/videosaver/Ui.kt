package com.rakib.videosaver

import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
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
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.AsyncImage
import kotlinx.coroutines.launch

// ----------------------------------------------------------------- palette

object C {
    val Bg = Color(0xFF0E0F13)
    val Surface = Color(0xFF17181F)
    val Surface2 = Color(0xFF20222B)
    val Line = Color(0xFF2A2C36)
    val Coral = Color(0xFFFF5A5F)
    val Violet = Color(0xFF7B5CFF)
    val Text = Color(0xFFF4F5F8)
    val Muted = Color(0xFF9AA0AE)
    val Green = Color(0xFF3DD68C)
    val Red = Color(0xFFFF6B6B)
    val Accent = Brush.linearGradient(listOf(Coral, Violet))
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

@Composable
fun GradientButton(text: String, modifier: Modifier = Modifier, enabled: Boolean = true, icon: Int? = null, onClick: () -> Unit) {
    Row(
        modifier
            .clip(RoundedCornerShape(16.dp))
            .background(if (enabled) C.Accent else Brush.linearGradient(listOf(C.Surface2, C.Surface2)))
            .clickable(enabled = enabled, onClick = onClick)
            .heightIn(min = 52.dp)
            .padding(horizontal = 20.dp),
        verticalAlignment = Alignment.CenterVertically,
        horizontalArrangement = Arrangement.Center,
    ) {
        if (icon != null) {
            Icon(painterResource(icon), null, tint = Color.White, modifier = Modifier.size(20.dp))
            Spacer(Modifier.width(8.dp))
        }
        Text(text, color = if (enabled) Color.White else C.Muted, fontWeight = FontWeight.SemiBold, fontSize = 16.sp)
    }
}

@Composable
fun OutlineButton(text: String, modifier: Modifier = Modifier, icon: Int? = null, onClick: () -> Unit) {
    Row(
        modifier
            .clip(RoundedCornerShape(14.dp))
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
        Text(text, color = C.Text, fontWeight = FontWeight.Medium, fontSize = 14.sp)
    }
}

// ----------------------------------------------------------------- quality picker

private sealed interface PickState {
    data object Loading : PickState
    data class Failed(val message: String) : PickState
    data class Loaded(val info: MediaInfo) : PickState
}

/**
 * Reads the link, then lists every available resolution (video) and audio format.
 * [onPicked] is called after a download has been started.
 */
@Composable
fun QualityPicker(url: String, onPicked: () -> Unit) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var attempt by remember { mutableIntStateOf(0) }
    var state by remember { mutableStateOf<PickState>(PickState.Loading) }
    var updating by remember { mutableStateOf(false) }
    val engineStatus by Engine.status.collectAsState()

    LaunchedEffect(url, attempt) {
        state = PickState.Loading
        state = try {
            PickState.Loaded(Engine.fetchInfo(url))
        } catch (t: Throwable) {
            PickState.Failed(Engine.friendly(t))
        }
    }

    AnimatedContent(targetState = state, transitionSpec = { fadeIn() togetherWith fadeOut() }, label = "pick") { s ->
        when (s) {
            PickState.Loading -> Column(
                Modifier.fillMaxWidth().padding(vertical = 40.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                CircularProgressIndicator(color = C.Coral, strokeWidth = 3.dp, modifier = Modifier.size(42.dp), strokeCap = StrokeCap.Round)
                Spacer(Modifier.height(16.dp))
                Text("Reading video…", color = C.Text, fontWeight = FontWeight.SemiBold)
                Spacer(Modifier.height(4.dp))
                Text(
                    if (engineStatus.startsWith("Engine ")) "Finding all available qualities" else engineStatus,
                    color = C.Muted, fontSize = 13.sp,
                )
            }

            is PickState.Failed -> Column(
                Modifier.fillMaxWidth().padding(vertical = 28.dp, horizontal = 8.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Icon(painterResource(R.drawable.ic_error), null, tint = C.Red, modifier = Modifier.size(44.dp))
                Spacer(Modifier.height(12.dp))
                Text("Couldn't get this video", color = C.Text, fontWeight = FontWeight.SemiBold, fontSize = 17.sp)
                Spacer(Modifier.height(6.dp))
                Text(s.message, color = C.Muted, fontSize = 14.sp, lineHeight = 20.sp)
                Spacer(Modifier.height(20.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    OutlineButton("Try again", icon = R.drawable.ic_refresh) { attempt++ }
                    GradientButton(if (updating) "Updating…" else "Update engine & retry", enabled = !updating) {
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

            is PickState.Loaded -> LoadedView(s.info) { option ->
                Downloads.start(context, s.info, option)
                onPicked()
            }
        }
    }
}

@Composable
private fun LoadedView(info: MediaInfo, onPick: (DownloadOption) -> Unit) {
    var tab by remember { mutableIntStateOf(0) }
    Column(Modifier.fillMaxWidth().verticalScroll(rememberScrollState())) {
        Box(
            Modifier.fillMaxWidth().aspectRatio(16f / 9f).clip(RoundedCornerShape(18.dp)).background(C.Surface2),
        ) {
            if (info.thumbnail != null) {
                AsyncImage(info.thumbnail, null, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
            }
            Box(Modifier.fillMaxSize().background(Brush.verticalGradient(listOf(Color.Transparent, Color(0xAA000000)))))
            val d = formatDuration(info.durationSec)
            if (d.isNotEmpty()) {
                Text(
                    d, color = Color.White, fontSize = 12.sp, fontWeight = FontWeight.SemiBold,
                    modifier = Modifier.align(Alignment.BottomEnd).padding(10.dp)
                        .clip(RoundedCornerShape(8.dp)).background(Color(0xCC000000)).padding(horizontal = 8.dp, vertical = 3.dp),
                )
            }
            if (info.site.isNotBlank()) {
                Text(
                    info.site, color = Color.White, fontSize = 12.sp, fontWeight = FontWeight.SemiBold,
                    modifier = Modifier.align(Alignment.TopStart).padding(10.dp)
                        .clip(RoundedCornerShape(8.dp)).background(C.Accent).padding(horizontal = 8.dp, vertical = 3.dp),
                )
            }
        }
        Spacer(Modifier.height(12.dp))
        Text(info.title, color = C.Text, fontWeight = FontWeight.SemiBold, fontSize = 16.sp, maxLines = 2, overflow = TextOverflow.Ellipsis, lineHeight = 22.sp)
        if (!info.uploader.isNullOrBlank()) {
            Spacer(Modifier.height(2.dp))
            Text(info.uploader, color = C.Muted, fontSize = 13.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        Spacer(Modifier.height(16.dp))

        // Video / Audio switch
        Row(
            Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(C.Surface2).padding(4.dp),
        ) {
            listOf("Video" to R.drawable.ic_movie, "Audio" to R.drawable.ic_music).forEachIndexed { i, (label, icon) ->
                val selected = tab == i
                Row(
                    Modifier.weight(1f).clip(RoundedCornerShape(11.dp))
                        .background(if (selected) C.Accent else Brush.linearGradient(listOf(Color.Transparent, Color.Transparent)))
                        .clickable { tab = i }.padding(vertical = 10.dp),
                    horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically,
                ) {
                    Icon(painterResource(icon), null, tint = if (selected) Color.White else C.Muted, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(6.dp))
                    Text(label, color = if (selected) Color.White else C.Muted, fontWeight = FontWeight.SemiBold)
                }
            }
        }
        Spacer(Modifier.height(12.dp))
        val options = if (tab == 0) info.video else info.audio
        options.forEach { o ->
            OptionRow(o) { onPick(o) }
            Spacer(Modifier.height(8.dp))
        }
    }
}

@Composable
private fun OptionRow(o: DownloadOption, onClick: () -> Unit) {
    Row(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(C.Surface2)
            .clickable(onClick = onClick).padding(horizontal = 14.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            Modifier.size(42.dp).clip(RoundedCornerShape(12.dp)).background(C.Bg),
            contentAlignment = Alignment.Center,
        ) {
            Icon(
                painterResource(if (o.kind == Kind.VIDEO) R.drawable.ic_movie else R.drawable.ic_music),
                null, tint = if (o.kind == Kind.VIDEO) C.Coral else C.Violet, modifier = Modifier.size(20.dp),
            )
        }
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text(o.label, color = C.Text, fontWeight = FontWeight.Bold, fontSize = 16.sp)
            Text(o.detail, color = C.Muted, fontSize = 12.sp)
        }
        val size = formatSize(o.sizeBytes)
        if (size.isNotEmpty()) {
            Text("~$size", color = C.Muted, fontSize = 13.sp)
            Spacer(Modifier.width(10.dp))
        }
        Box(Modifier.size(36.dp).clip(CircleShape).background(C.Accent), contentAlignment = Alignment.Center) {
            Icon(painterResource(R.drawable.ic_download), "Download", tint = Color.White, modifier = Modifier.size(18.dp))
        }
    }
}

// ----------------------------------------------------------------- downloads list row

@Composable
fun DownloadRow(item: DownloadItem) {
    val context = LocalContext.current
    Column(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(C.Surface)
            .clickable(enabled = item.status == Status.DONE) { Downloads.open(context, item) }
            .padding(10.dp),
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.width(96.dp).aspectRatio(16f / 9f).clip(RoundedCornerShape(10.dp)).background(C.Surface2)) {
                if (item.thumbnail != null) {
                    AsyncImage(item.thumbnail, null, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
                }
                if (item.status == Status.DONE) {
                    Box(Modifier.fillMaxSize().background(Color(0x55000000)), contentAlignment = Alignment.Center) {
                        Icon(
                            painterResource(if (item.kind == Kind.AUDIO) R.drawable.ic_music else R.drawable.ic_play),
                            null, tint = Color.White, modifier = Modifier.size(22.dp),
                        )
                    }
                }
            }
            Spacer(Modifier.width(12.dp))
            Column(Modifier.weight(1f)) {
                Text(item.title, color = C.Text, fontSize = 14.sp, fontWeight = FontWeight.Medium, maxLines = 2, overflow = TextOverflow.Ellipsis, lineHeight = 19.sp)
                Spacer(Modifier.height(3.dp))
                val (statusText, color) = when (item.status) {
                    Status.QUEUED -> "Waiting…" to C.Muted
                    Status.DOWNLOADING -> "${item.progress.toInt()}%" + (if (item.etaSec > 0) " · ${item.etaSec}s left" else "") to C.Coral
                    Status.PROCESSING -> "Finishing…" to C.Violet
                    Status.DONE -> "Saved" to C.Green
                    Status.FAILED -> "Failed" to C.Red
                    Status.CANCELED -> "Canceled" to C.Muted
                }
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(item.quality, color = C.Muted, fontSize = 12.sp)
                    Text("  •  ", color = C.Line, fontSize = 12.sp)
                    Text(statusText, color = color, fontSize = 12.sp, fontWeight = FontWeight.SemiBold)
                }
            }
            // action buttons
            when {
                item.active -> IconBtn(R.drawable.ic_close, "Cancel") { Downloads.cancel(context, item.id) }
                item.status == Status.DONE -> Row {
                    IconBtn(R.drawable.ic_share, "Share") { Downloads.share(context, item) }
                    IconBtn(R.drawable.ic_delete, "Remove from list") { Downloads.remove(item.id) }
                }
                else -> Row {
                    IconBtn(R.drawable.ic_refresh, "Retry") { Downloads.retry(context, item) }
                    IconBtn(R.drawable.ic_delete, "Remove from list") { Downloads.remove(item.id) }
                }
            }
        }
        if (item.active) {
            Spacer(Modifier.height(10.dp))
            val p by animateFloatAsState(item.progress / 100f, label = "p")
            if (item.status == Status.DOWNLOADING && item.progress > 0f) {
                LinearProgressIndicator(
                    progress = { p }, color = C.Coral, trackColor = C.Surface2, strokeCap = StrokeCap.Round,
                    modifier = Modifier.fillMaxWidth().height(5.dp),
                )
            } else {
                LinearProgressIndicator(color = C.Violet, trackColor = C.Surface2, strokeCap = StrokeCap.Round, modifier = Modifier.fillMaxWidth().height(5.dp))
            }
        }
        if (item.status == Status.FAILED && item.error != null) {
            Spacer(Modifier.height(6.dp))
            Text(item.error, color = C.Muted, fontSize = 12.sp, lineHeight = 16.sp)
        }
    }
}

@Composable
fun IconBtn(icon: Int, desc: String, onClick: () -> Unit) {
    Box(
        Modifier.size(40.dp).clip(CircleShape).clickable(onClick = onClick),
        contentAlignment = Alignment.Center,
    ) {
        Icon(painterResource(icon), desc, tint = C.Muted, modifier = Modifier.size(20.dp))
    }
}
