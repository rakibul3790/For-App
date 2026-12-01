package com.rakib.reelix.ui.me

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowRight
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material.icons.filled.Info
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.Share
import androidx.compose.material.icons.filled.Star
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.rakib.reelix.SL
import com.rakib.reelix.data.Img
import com.rakib.reelix.data.SavedItem
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.Routes
import com.rakib.reelix.ui.common.ContinueCard
import com.rakib.reelix.ui.common.PosterCard
import com.rakib.reelix.ui.common.SectionHeader
import com.rakib.reelix.ui.common.playVideo
import com.rakib.reelix.ui.common.shareText
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.Gold
import com.rakib.reelix.ui.theme.Line
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.Surface2
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import kotlinx.coroutines.launch

@Composable
fun MeScreen(nav: Nav) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val name by SL.prefs.displayName.collectAsStateWithLifecycle("")
    val key by SL.prefs.apiKey.collectAsStateWithLifecycle("")
    val history by SL.prefs.history.collectAsStateWithLifecycle(emptyList())
    val watchlist by SL.prefs.watchlist.collectAsStateWithLifecycle(emptyList())
    val viewed by SL.prefs.recentlyViewed.collectAsStateWithLifecycle(emptyList())
    val myVideos by SL.prefs.myVideos.collectAsStateWithLifecycle(emptyList())
    var showAbout by remember { mutableStateOf(false) }

    val shownName = name.ifBlank { "Guest" }
    val continueList = history.filter { it.unfinished }

    LazyColumn(
        Modifier
            .fillMaxSize()
            .background(Bg),
        contentPadding = PaddingValues(bottom = 28.dp),
    ) {
        // ---------- profile header ----------
        item(key = "profile") {
            Box(
                Modifier
                    .fillMaxWidth()
                    .background(Brush.verticalGradient(listOf(Accent.copy(alpha = 0.28f), Bg))),
            ) {
                Column(
                    Modifier
                        .statusBarsPadding()
                        .padding(horizontal = 16.dp, vertical = 12.dp),
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text("Me", style = MaterialTheme.typography.headlineMedium, color = TextMain, modifier = Modifier.weight(1f))
                        IconButton(onClick = nav::settings) { Icon(Icons.Filled.Settings, "Settings", tint = TextMain) }
                    }
                    Spacer(Modifier.height(12.dp))
                    Row(
                        Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(16.dp))
                            .clickable(onClick = nav::settings)
                            .padding(vertical = 6.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Box(
                            Modifier
                                .size(64.dp)
                                .clip(CircleShape)
                                .background(Brush.linearGradient(listOf(Accent, Gold))),
                            contentAlignment = Alignment.Center,
                        ) {
                            Text(
                                shownName.first().uppercase(),
                                color = TextMain,
                                fontSize = 28.sp,
                                fontWeight = FontWeight.Bold,
                            )
                        }
                        Spacer(Modifier.width(14.dp))
                        Column(Modifier.weight(1f)) {
                            Text(shownName, style = MaterialTheme.typography.titleLarge, color = TextMain)
                            Text(
                                if (name.isBlank()) "Tap to set your name" else if (key.isBlank()) "TMDB key not added yet" else "Movie & series fan",
                                style = MaterialTheme.typography.bodySmall,
                                color = if (key.isBlank() && name.isNotBlank()) Accent else TextDim,
                            )
                        }
                        Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, null, tint = TextDim)
                    }
                    Spacer(Modifier.height(16.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        StatTile("${watchlist.size}", "My List", Modifier.weight(1f)) { nav.watchlist() }
                        StatTile("${history.size}", "Watched", Modifier.weight(1f)) { nav.history() }
                        StatTile("${myVideos.size}", "My Videos", Modifier.weight(1f)) { nav.tab(Routes.DOWNLOADS) }
                    }
                }
            }
        }

        // ---------- continue watching ----------
        if (continueList.isNotEmpty()) {
            item(key = "continue") {
                Column {
                    SectionHeader("Continue Watching", onSeeAll = nav::history)
                    LazyRow(
                        contentPadding = PaddingValues(horizontal = 16.dp),
                        horizontalArrangement = Arrangement.spacedBy(12.dp),
                    ) {
                        items(continueList, key = { it.key }) { e ->
                            ContinueCard(
                                e,
                                onClick = { context.playVideo(e.key, e.title, e.subtitle, e.image, e.tmdbType, e.tmdbId) },
                                onRemove = { scope.launch { SL.prefs.removeHistory(e.key) } },
                            )
                        }
                    }
                }
            }
        }

        // ---------- my list ----------
        item(key = "mylist") {
            SavedRow("My List", watchlist, emptyText = "Tap My List on any title to save it here.", onSeeAll = nav::watchlist) {
                nav.details(it.type, it.id)
            }
        }

        // ---------- recently viewed ----------
        if (viewed.isNotEmpty()) {
            item(key = "viewed") {
                SavedRow("Recently Viewed", viewed, emptyText = "", onSeeAll = nav::history) { nav.details(it.type, it.id) }
            }
        }

        // ---------- menu ----------
        item(key = "menu") {
            Column(
                Modifier
                    .padding(start = 16.dp, end = 16.dp, top = 24.dp)
                    .clip(RoundedCornerShape(16.dp))
                    .background(Surface1),
            ) {
                MenuRow(Icons.Filled.Favorite, "My List", "${watchlist.size} saved") { nav.watchlist() }
                MenuDivider()
                MenuRow(Icons.Filled.Refresh, "Watch History", "Watched and recently viewed") { nav.history() }
                MenuDivider()
                MenuRow(Icons.Filled.PlayArrow, "Downloads & My Videos", "Offline files, links and free films") { nav.tab(Routes.DOWNLOADS) }
                MenuDivider()
                MenuRow(Icons.Filled.Settings, "Settings", if (key.isBlank()) "Add your TMDB key" else "Key, name, data saver") { nav.settings() }
                MenuDivider()
                MenuRow(Icons.Filled.Share, "Share Reelix", "Tell a friend about the app") {
                    context.shareText("I'm using Reelix to browse movies, series and anime.")
                }
                MenuDivider()
                MenuRow(Icons.Filled.Info, "About", "Version 1.0") { showAbout = true }
            }
        }
    }

    if (showAbout) AboutDialog { showAbout = false }
}

@Composable
private fun StatTile(value: String, label: String, modifier: Modifier, onClick: () -> Unit) {
    Column(
        modifier
            .clip(RoundedCornerShape(12.dp))
            .background(Surface1)
            .clickable(onClick = onClick)
            .padding(vertical = 12.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Text(value, style = MaterialTheme.typography.titleLarge, color = TextMain, fontWeight = FontWeight.Bold)
        Text(label, style = MaterialTheme.typography.labelSmall, color = TextDim)
    }
}

@Composable
private fun SavedRow(
    title: String,
    items: List<SavedItem>,
    emptyText: String,
    onSeeAll: () -> Unit,
    onOpen: (SavedItem) -> Unit,
) {
    Column {
        SectionHeader(title, onSeeAll = if (items.isNotEmpty()) onSeeAll else null)
        if (items.isEmpty()) {
            Text(emptyText, color = TextDim, style = MaterialTheme.typography.bodySmall, modifier = Modifier.padding(horizontal = 16.dp))
        } else {
            LazyRow(
                contentPadding = PaddingValues(horizontal = 16.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                items(items.take(20), key = { "${it.type}-${it.id}" }) { s ->
                    PosterCard(
                        title = s.title,
                        posterUrl = Img.poster(s.posterPath),
                        rating = s.rating,
                        width = 104.dp,
                        subtitle = listOf(s.year, if (s.type == "tv") "Series" else "Movie").filter { it.isNotBlank() }.joinToString(" • "),
                    ) { onOpen(s) }
                }
            }
        }
    }
}

@Composable
private fun MenuRow(icon: ImageVector, title: String, subtitle: String, onClick: () -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(horizontal = 14.dp, vertical = 13.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            Modifier
                .size(36.dp)
                .clip(RoundedCornerShape(10.dp))
                .background(Surface2),
            contentAlignment = Alignment.Center,
        ) { Icon(icon, null, tint = Accent, modifier = Modifier.size(20.dp)) }
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text(title, color = TextMain, style = MaterialTheme.typography.bodyLarge)
            Text(subtitle, color = TextDim, style = MaterialTheme.typography.labelSmall)
        }
        Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, null, tint = TextDim)
    }
}

@Composable
private fun MenuDivider() = HorizontalDivider(color = Line, thickness = 0.5.dp, modifier = Modifier.padding(start = 62.dp))

@Composable
fun AboutDialog(onDismiss: () -> Unit) {
    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = Surface1,
        icon = { Icon(Icons.Filled.Star, null, tint = Accent) },
        title = { Text("Reelix 1.0", color = TextMain) },
        text = {
            Text(
                "Browse movies, TV shows, anime and K-dramas, watch trailers, and play your own videos.\n\n" +
                    "Movie and show data and images come from TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.\n\n" +
                    "Free Films are open movies by the Blender Foundation (Creative Commons Attribution). Trailers open on YouTube.",
                color = TextDim,
                style = MaterialTheme.typography.bodyMedium,
            )
        },
        confirmButton = { TextButton(onClick = onDismiss) { Text("OK", color = Accent) } },
    )
}
