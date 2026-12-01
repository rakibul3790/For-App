package com.rakib.reelix.ui.common

import android.content.ActivityNotFoundException
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.widget.Toast
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowRight
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Star
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import coil.compose.AsyncImage
import com.rakib.reelix.data.Img
import com.rakib.reelix.data.MediaItem
import com.rakib.reelix.data.RowStyle
import com.rakib.reelix.data.WatchEntry
import com.rakib.reelix.data.FreeCatalog
import com.rakib.reelix.player.PlayRequest
import com.rakib.reelix.player.Playback
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.Gold
import com.rakib.reelix.ui.theme.Line
import com.rakib.reelix.ui.theme.RankNumber
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.Surface2
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain

// ---------------- small pieces ----------------

@Composable
fun RatingPill(rating: Double, modifier: Modifier = Modifier) {
    Row(
        modifier
            .clip(RoundedCornerShape(6.dp))
            .background(Color.Black.copy(alpha = 0.65f))
            .padding(horizontal = 5.dp, vertical = 2.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Icon(Icons.Filled.Star, null, tint = Gold, modifier = Modifier.size(11.dp))
        Spacer(Modifier.width(2.dp))
        Text(String.format(java.util.Locale.US, "%.1f", rating), color = Color.White, fontSize = 11.sp, fontWeight = FontWeight.SemiBold)
    }
}

@Composable
fun TagPill(text: String, modifier: Modifier = Modifier, color: Color = Accent) {
    Text(
        text,
        modifier
            .clip(RoundedCornerShape(5.dp))
            .background(color)
            .padding(horizontal = 6.dp, vertical = 2.dp),
        color = Color.White,
        fontSize = 10.sp,
        fontWeight = FontWeight.Bold,
    )
}

@Composable
fun PosterImage(url: String?, title: String, modifier: Modifier = Modifier) {
    Box(modifier.background(Surface2), contentAlignment = Alignment.Center) {
        if (url == null) {
            Text(
                title.take(18),
                color = TextDim,
                style = MaterialTheme.typography.labelMedium,
                textAlign = TextAlign.Center,
                modifier = Modifier.padding(8.dp),
            )
        } else {
            AsyncImage(
                model = url,
                contentDescription = title,
                contentScale = ContentScale.Crop,
                modifier = Modifier.fillMaxSize(),
            )
        }
    }
}

@Composable
fun PosterCard(
    title: String,
    posterUrl: String?,
    rating: Double,
    modifier: Modifier = Modifier,
    width: Dp? = 116.dp,
    subtitle: String? = null,
    badge: String? = null,
    onClick: () -> Unit,
) {
    Column(
        (if (width != null) modifier.width(width) else modifier)
            .clip(RoundedCornerShape(10.dp))
            .clickable(onClick = onClick),
    ) {
        Box(
            Modifier
                .fillMaxWidth()
                .aspectRatio(2f / 3f)
                .clip(RoundedCornerShape(10.dp)),
        ) {
            PosterImage(posterUrl, title, Modifier.fillMaxSize())
            if (rating > 0) RatingPill(rating, Modifier.align(Alignment.TopStart).padding(5.dp))
            if (badge != null) TagPill(badge, Modifier.align(Alignment.TopEnd).padding(5.dp))
        }
        Spacer(Modifier.height(6.dp))
        Text(
            title,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
            style = MaterialTheme.typography.bodySmall,
            fontWeight = FontWeight.Medium,
            color = TextMain,
            modifier = Modifier.padding(horizontal = 2.dp),
        )
        if (!subtitle.isNullOrBlank()) {
            Text(
                subtitle,
                maxLines = 1,
                style = MaterialTheme.typography.labelSmall,
                color = TextDim,
                modifier = Modifier.padding(horizontal = 2.dp),
            )
        }
    }
}

@Composable
fun WideCard(item: MediaItem, onClick: () -> Unit) {
    Column(
        Modifier
            .width(250.dp)
            .clip(RoundedCornerShape(10.dp))
            .clickable(onClick = onClick),
    ) {
        Box(
            Modifier
                .fillMaxWidth()
                .aspectRatio(16f / 9f)
                .clip(RoundedCornerShape(10.dp)),
        ) {
            PosterImage(Img.backdrop(item.backdropPath) ?: Img.poster(item.posterPath), item.displayTitle, Modifier.fillMaxSize())
            Box(
                Modifier
                    .fillMaxSize()
                    .background(Brush.verticalGradient(listOf(Color.Transparent, Color.Black.copy(alpha = 0.8f)))),
            )
            if (item.voteAverage > 0) RatingPill(item.voteAverage, Modifier.align(Alignment.TopStart).padding(6.dp))
            Text(
                item.displayTitle,
                color = Color.White,
                style = MaterialTheme.typography.titleSmall,
                maxLines = 1,
                overflow = TextOverflow.Ellipsis,
                modifier = Modifier
                    .align(Alignment.BottomStart)
                    .padding(10.dp),
            )
        }
        val sub = listOf(item.year, if (item.mediaType == "tv") "Series" else "Movie").filter { it.isNotBlank() }.joinToString(" • ")
        Spacer(Modifier.height(5.dp))
        Text(sub, color = TextDim, style = MaterialTheme.typography.labelSmall, modifier = Modifier.padding(horizontal = 2.dp))
    }
}

@Composable
fun RankedCard(rank: Int, item: MediaItem, onClick: () -> Unit) {
    Box(
        Modifier
            .width(if (rank >= 10) 186.dp else 158.dp)
            .height(172.dp)
            .clickable(onClick = onClick),
    ) {
        Text(
            rank.toString(),
            style = RankNumber,
            color = Line,
            modifier = Modifier
                .align(Alignment.BottomStart)
                .offset(y = 18.dp),
        )
        Box(
            Modifier
                .align(Alignment.BottomEnd)
                .width(112.dp)
                .aspectRatio(2f / 3f)
                .clip(RoundedCornerShape(10.dp))
                .border(1.dp, Color.White.copy(alpha = 0.06f), RoundedCornerShape(10.dp)),
        ) {
            PosterImage(Img.poster(item.posterPath), item.displayTitle, Modifier.fillMaxSize())
            if (rank <= 3) TagPill("TOP $rank", Modifier.align(Alignment.TopEnd).padding(5.dp))
        }
    }
}

@Composable
fun SectionHeader(title: String, onSeeAll: (() -> Unit)? = null, modifier: Modifier = Modifier) {
    Row(
        modifier
            .fillMaxWidth()
            .padding(start = 16.dp, end = 6.dp, top = 22.dp, bottom = 10.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            Modifier
                .width(3.dp)
                .height(16.dp)
                .clip(RoundedCornerShape(2.dp))
                .background(Accent),
        )
        Spacer(Modifier.width(8.dp))
        Text(title, style = MaterialTheme.typography.titleMedium, color = TextMain, modifier = Modifier.weight(1f))
        if (onSeeAll != null) {
            Row(
                Modifier
                    .clip(RoundedCornerShape(8.dp))
                    .clickable(onClick = onSeeAll)
                    .padding(horizontal = 8.dp, vertical = 4.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text("See all", color = TextDim, style = MaterialTheme.typography.labelLarge)
                Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, null, tint = TextDim, modifier = Modifier.size(18.dp))
            }
        }
    }
}

/** A titled horizontal row of titles in one of three styles. */
@Composable
fun MediaRow(
    title: String,
    items: List<MediaItem>,
    style: RowStyle,
    onOpen: (MediaItem) -> Unit,
    onSeeAll: (() -> Unit)?,
) {
    if (items.isEmpty()) return
    Column {
        SectionHeader(title, onSeeAll)
        LazyRow(
            contentPadding = PaddingValues(horizontal = 16.dp),
            horizontalArrangement = Arrangement.spacedBy(if (style == RowStyle.Ranked) 4.dp else 12.dp),
        ) {
            when (style) {
                RowStyle.Ranked -> itemsIndexed(items.take(10), key = { _, m -> m.id }) { i, item ->
                    RankedCard(i + 1, item) { onOpen(item) }
                }
                RowStyle.Wide -> itemsIndexed(items, key = { _, m -> m.id }) { _, item ->
                    WideCard(item) { onOpen(item) }
                }
                RowStyle.Poster -> itemsIndexed(items, key = { _, m -> m.id }) { _, item ->
                    PosterCard(
                        title = item.displayTitle,
                        posterUrl = Img.poster(item.posterPath),
                        rating = item.voteAverage,
                        subtitle = item.year,
                    ) { onOpen(item) }
                }
            }
        }
    }
}

@Composable
fun ContinueCard(entry: WatchEntry, onClick: () -> Unit, onRemove: () -> Unit) {
    Column(Modifier.width(220.dp)) {
        Box(
            Modifier
                .fillMaxWidth()
                .aspectRatio(16f / 9f)
                .clip(RoundedCornerShape(10.dp))
                .background(Surface2)
                .clickable(onClick = onClick),
        ) {
            if (entry.image != null) {
                AsyncImage(entry.image, entry.title, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
            }
            Box(Modifier.fillMaxSize().background(Color.Black.copy(alpha = 0.25f)))
            Box(
                Modifier
                    .align(Alignment.Center)
                    .size(42.dp)
                    .clip(CircleShape)
                    .background(Color.Black.copy(alpha = 0.55f))
                    .border(1.5.dp, Color.White.copy(alpha = 0.8f), CircleShape),
                contentAlignment = Alignment.Center,
            ) {
                Icon(Icons.Filled.PlayArrow, "Play", tint = Color.White)
            }
            IconButton(onClick = onRemove, modifier = Modifier.align(Alignment.TopEnd).size(34.dp)) {
                Icon(Icons.Filled.Close, "Remove", tint = Color.White, modifier = Modifier.size(18.dp))
            }
            LinearProgressIndicator(
                progress = { entry.progress },
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .fillMaxWidth()
                    .height(3.dp),
                color = Accent,
                trackColor = Color.White.copy(alpha = 0.25f),
            )
        }
        Spacer(Modifier.height(6.dp))
        Text(entry.title, maxLines = 1, overflow = TextOverflow.Ellipsis, style = MaterialTheme.typography.bodySmall, color = TextMain)
        Text(
            listOf(entry.subtitle, "${formatTime(entry.duration - entry.position)} left").filter { it.isNotBlank() }.joinToString(" • "),
            maxLines = 1,
            style = MaterialTheme.typography.labelSmall,
            color = TextDim,
        )
    }
}

// ---------------- states ----------------

@Composable
fun LoadingBox(modifier: Modifier = Modifier) {
    Box(modifier.fillMaxSize(), contentAlignment = Alignment.Center) {
        CircularProgressIndicator(color = Accent, strokeWidth = 3.dp, modifier = Modifier.size(36.dp))
    }
}

@Composable
fun MessageBox(
    title: String,
    message: String,
    modifier: Modifier = Modifier,
    icon: ImageVector? = null,
    actionLabel: String? = null,
    onAction: (() -> Unit)? = null,
) {
    Column(
        modifier
            .fillMaxSize()
            .padding(32.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center,
    ) {
        if (icon != null) {
            Box(
                Modifier
                    .size(64.dp)
                    .clip(CircleShape)
                    .background(Surface2),
                contentAlignment = Alignment.Center,
            ) { Icon(icon, null, tint = Accent, modifier = Modifier.size(30.dp)) }
            Spacer(Modifier.height(16.dp))
        }
        Text(title, style = MaterialTheme.typography.titleLarge, color = TextMain, textAlign = TextAlign.Center)
        Spacer(Modifier.height(8.dp))
        Text(message, style = MaterialTheme.typography.bodyMedium, color = TextDim, textAlign = TextAlign.Center)
        if (actionLabel != null && onAction != null) {
            Spacer(Modifier.height(20.dp))
            Button(onClick = onAction, colors = ButtonDefaults.buttonColors(containerColor = Accent)) { Text(actionLabel) }
        }
    }
}

@Composable
fun ErrorBox(message: String, onRetry: () -> Unit, modifier: Modifier = Modifier) {
    MessageBox("Couldn't load", message, modifier, Icons.Filled.Refresh, "Try again", onRetry)
}

/** Grey blocks shown while a row loads. */
@Composable
fun RowSkeleton() {
    Column {
        Box(
            Modifier
                .padding(start = 16.dp, top = 24.dp, bottom = 12.dp)
                .width(140.dp)
                .height(16.dp)
                .clip(RoundedCornerShape(4.dp))
                .background(Surface1),
        )
        Row(Modifier.padding(horizontal = 16.dp), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
            repeat(4) {
                Box(
                    Modifier
                        .width(116.dp)
                        .aspectRatio(2f / 3f)
                        .clip(RoundedCornerShape(10.dp))
                        .background(Surface1),
                )
            }
        }
    }
}

@Composable
fun BackTopBar(
    title: String,
    onBack: () -> Unit,
    actions: @Composable () -> Unit = {},
) {
    Row(
        Modifier
            .fillMaxWidth()
            .background(Bg)
            .statusBarsPadding()
            .height(56.dp)
            .padding(horizontal = 4.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        IconButton(onClick = onBack) { Icon(Icons.AutoMirrored.Filled.ArrowBack, "Back", tint = TextMain) }
        Text(
            title,
            style = MaterialTheme.typography.titleLarge,
            color = TextMain,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
            modifier = Modifier.weight(1f),
        )
        actions()
    }
}

// ---------------- helpers ----------------

fun formatTime(ms: Long): String {
    val total = (ms.coerceAtLeast(0) / 1000).toInt()
    val h = total / 3600
    val m = (total % 3600) / 60
    val s = total % 60
    return if (h > 0) "${h}h ${m}m" else if (m > 0) "${m}m" else "${s}s"
}

fun typeLabel(item: MediaItem): String = when {
    item.isAnime -> "Anime"
    item.mediaType == "tv" -> "Series"
    else -> "Movie"
}

fun Context.toast(text: String) = Toast.makeText(this, text, Toast.LENGTH_SHORT).show()

fun Context.openLink(url: String) {
    try {
        startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
    } catch (e: ActivityNotFoundException) {
        toast("No app found to open this link")
    }
}

fun Context.openYoutube(key: String) = openLink("https://www.youtube.com/watch?v=$key")

fun Context.shareText(text: String) {
    val send = Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text)
    startActivity(Intent.createChooser(send, "Share").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
}

/**
 * Opens the watch page for [uri]. Free catalog titles (and their history entries) open
 * as that title, so the watch page shows episodes, credits and the license.
 */
@Suppress("UnusedReceiverParameter")
fun Context.playVideo(
    uri: String,
    title: String,
    subtitle: String = "",
    image: String? = null,
    tmdbType: String? = null,
    tmdbId: Int = 0,
) {
    for (t in FreeCatalog.titles) {
        val count = maxOf(1, t.episodes.size)
        for (ep in 0 until count) {
            if (FreeCatalog.keyFor(t, ep) == uri) {
                Playback.playFree(t, ep)
                return
            }
        }
    }
    Playback.play(
        PlayRequest(
            uri = uri,
            title = title,
            subtitle = subtitle,
            image = image,
            tmdbType = tmdbType?.takeIf { it != "free" },
            tmdbId = tmdbId,
        ),
    )
}
