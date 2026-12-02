package com.rakib.reelix.ui.me

import com.rakib.reelix.ui.LocalNavBarSpace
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
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.rakib.reelix.SL
import com.rakib.reelix.data.Profile
import com.rakib.reelix.data.Img
import com.rakib.reelix.data.SavedItem
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.Routes
import com.rakib.reelix.ui.common.ContinueCard
import com.rakib.reelix.ui.common.PosterCard
import com.rakib.reelix.ui.common.SectionHeader
import com.rakib.reelix.ui.common.playVideo
import com.rakib.reelix.ui.common.shareText
import com.rakib.reelix.ui.theme.AccentInk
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
    val profiles by SL.prefs.profiles.collectAsStateWithLifecycle(emptyList())
    val active by SL.prefs.activeProfile.collectAsStateWithLifecycle(Profile(Profile.MAIN, "Me"))
    val kidsPin by SL.prefs.kidsPin.collectAsStateWithLifecycle("")
    val themeMode by SL.prefs.themeMode.collectAsStateWithLifecycle("dark")
    var editing by remember { mutableStateOf<Profile?>(null) }
    var adding by remember { mutableStateOf(false) }
    var showTheme by remember { mutableStateOf(false) }
    // What to do once a grown-up passes the Kids mode check.
    var gateThen by remember { mutableStateOf<(() -> Unit)?>(null) }
    var pinFor by remember { mutableStateOf<Profile?>(null) }
    val kids = active.kids
    fun guarded(action: () -> Unit) {
        if (kids) gateThen = action else action()
    }

    val shownName = active.name.ifBlank { name.ifBlank { "Guest" } }
    val continueList = history.filter { it.unfinished }

    LazyColumn(
        Modifier
            .fillMaxSize()
            .background(Bg),
        contentPadding = PaddingValues(bottom = 28.dp + LocalNavBarSpace.current),
    ) {
        // ---------- profile header ----------
        item(key = "profile") {
            Box(
                Modifier
                    .fillMaxWidth()
                    .background(Bg),
            ) {
                Column(
                    Modifier
                        .statusBarsPadding()
                        .padding(horizontal = 16.dp, vertical = 12.dp),
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text("Me", style = MaterialTheme.typography.headlineMedium, color = TextMain, modifier = Modifier.weight(1f))
                        IconButton(onClick = { guarded(nav::settings) }) { Icon(Icons.Filled.Settings, "Settings", tint = TextMain) }
                    }
                    Spacer(Modifier.height(12.dp))
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        ProfileAvatar(active, 56.dp)
                        Spacer(Modifier.width(14.dp))
                        Column(Modifier.weight(1f)) {
                            Text(shownName, style = MaterialTheme.typography.titleLarge, color = TextMain)
                            Text(
                                when {
                                    kids -> "Kids mode is on"
                                    else -> "Movie & series fan"
                                },
                                style = MaterialTheme.typography.bodySmall,
                                color = if (kids) Accent else TextDim,
                            )
                        }
                    }
                    Spacer(Modifier.height(14.dp))
                    Text("Who's watching?", color = TextDim, style = MaterialTheme.typography.labelMedium)
                    Spacer(Modifier.height(8.dp))
                    ProfileStrip(
                        profiles = profiles,
                        active = active,
                        canEdit = !kids,
                        onPick = { p ->
                            val switch = { scope.launch { SL.prefs.setActiveProfile(p.id) }; Unit }
                            // A locked profile asks for its own PIN first.
                            val go: () -> Unit = { if (p.locked) pinFor = p else switch(); Unit }
                            if (kids && !p.kids) gateThen = go else go()
                        },
                        onEdit = { editing = it },
                        onAdd = { adding = true },
                    )
                    Spacer(Modifier.height(16.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        StatTile("${watchlist.size}", "My List", Modifier.weight(1f)) { nav.watchlist() }
                        StatTile("${history.size}", "Watched", Modifier.weight(1f)) { nav.history() }
                        StatTile("${myVideos.size}", "My Videos", Modifier.weight(1f)) { nav.tab(Routes.DOWNLOADS) }
                    }
                }
            }
        }

        // ---------- watch stats ----------
        if (history.isNotEmpty()) {
            item(key = "stats") { WatchStats(history) }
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
                MenuRow(Icons.Filled.PlayArrow, "Library", "Phone videos, downloads and your links") { nav.tab(Routes.DOWNLOADS) }
                MenuDivider()
                MenuRow(Icons.Filled.Star, "Theme", themeLabel(themeMode)) { showTheme = true }
                MenuDivider()
                MenuRow(Icons.Filled.Settings, "Settings", "Name, data saver, Kids PIN and more") { guarded(nav::settings) }
                MenuDivider()
                MenuRow(Icons.Filled.Share, "Share Reelune", "Tell a friend about the app") {
                    context.shareText("I'm using Reelune to watch free films, anime and my own videos.")
                }
                MenuDivider()
                MenuRow(Icons.Filled.Info, "About", "Version 2.3") { showAbout = true }
            }
        }
    }

    if (showAbout) AboutDialog { showAbout = false }

    if (showTheme) {
        ThemeDialog(themeMode, onPick = { m -> scope.launch { SL.prefs.setThemeMode(m) } }, onDismiss = { showTheme = false })
    }

    if (adding || editing != null) {
        ProfileDialog(
            existing = editing,
            onSave = { p ->
                scope.launch {
                    SL.prefs.saveProfile(p)
                    if (p.id == Profile.MAIN) SL.prefs.setDisplayName(p.name)
                    if (adding) SL.prefs.setActiveProfile(p.id)
                }
                adding = false
                editing = null
            },
            onDelete = { p ->
                scope.launch { SL.prefs.removeProfile(p.id) }
                editing = null
            },
            onDismiss = {
                adding = false
                editing = null
            },
        )
    }

    pinFor?.let { p ->
        ProfilePinDialog(
            p,
            onPassed = {
                pinFor = null
                scope.launch { SL.prefs.setActiveProfile(p.id) }
            },
            onDismiss = { pinFor = null },
        )
    }

    gateThen?.let { then ->
        KidsGateDialog(
            pin = kidsPin,
            onPassed = {
                gateThen = null
                then()
            },
            onDismiss = { gateThen = null },
        )
    }
}

/** How much you've watched: total time, finished titles, this week, and favourite genres. */
@Composable
private fun WatchStats(history: List<com.rakib.reelix.data.WatchEntry>) {
    val stats = remember(history) {
        val now = System.currentTimeMillis()
        val weekAgo = now - 7L * 24 * 60 * 60 * 1000
        val totalMs = history.sumOf { minOf(it.position, it.duration).coerceAtLeast(0) }
        val weekMs = history.filter { it.updatedAt >= weekAgo }.sumOf { minOf(it.position, it.duration).coerceAtLeast(0) }
        val finished = history.count { it.duration > 0 && it.position >= it.duration - 15_000 }
        val genres = history
            .mapNotNull { com.rakib.reelix.data.FreeCatalog.byKey(it.key)?.first }
            .flatMap { it.genres }
            .groupingBy { it }
            .eachCount()
            .entries
            .sortedByDescending { it.value }
            .take(3)
            .map { it.key }
        WatchNumbers(totalMs, weekMs, finished, genres)
    }
    Column(
        Modifier
            .padding(horizontal = 16.dp, vertical = 8.dp)
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .background(Surface1)
            .padding(14.dp),
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Icon(painterResource(com.rakib.reelix.R.drawable.ic_stats), null, tint = AccentInk, modifier = Modifier.size(20.dp))
            Spacer(Modifier.width(8.dp))
            Text("Your watching", color = TextMain, style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.SemiBold)
        }
        Spacer(Modifier.height(12.dp))
        Row {
            StatNumber(watchTime(stats.totalMs), "Watched in total", Modifier.weight(1f))
            StatNumber(watchTime(stats.weekMs), "This week", Modifier.weight(1f))
            StatNumber("${stats.finished}", "Finished", Modifier.weight(1f))
        }
        if (stats.genres.isNotEmpty()) {
            Spacer(Modifier.height(12.dp))
            Text("Favourite genres", color = TextDim, style = MaterialTheme.typography.labelSmall)
            Spacer(Modifier.height(6.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                stats.genres.forEach { g ->
                    Text(
                        g,
                        color = AccentInk,
                        style = MaterialTheme.typography.labelMedium,
                        fontWeight = FontWeight.SemiBold,
                        modifier = Modifier
                            .clip(RoundedCornerShape(50))
                            .background(com.rakib.reelix.ui.theme.AccentSoft)
                            .padding(horizontal = 12.dp, vertical = 5.dp),
                    )
                }
            }
        }
    }
}

private data class WatchNumbers(val totalMs: Long, val weekMs: Long, val finished: Int, val genres: List<String>)

private fun watchTime(ms: Long): String {
    val minutes = ms / 60_000
    return when {
        minutes < 1 -> "0m"
        minutes < 60 -> "${minutes}m"
        else -> "${minutes / 60}h ${minutes % 60}m"
    }
}

@Composable
private fun StatNumber(value: String, label: String, modifier: Modifier) {
    Column(modifier) {
        Text(value, color = TextMain, style = MaterialTheme.typography.titleLarge, fontWeight = FontWeight.Bold)
        Text(label, color = TextDim, style = MaterialTheme.typography.labelSmall)
    }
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
        icon = { Icon(Icons.Filled.Star, null, tint = AccentInk) },
        title = { Text("Reelune 2.0", color = TextMain) },
        text = {
            Text(
                "Watch free, openly licensed films, anime and shorts, browse movies and series, and play the videos on your phone.\n\n" +
                    "Movie and show data and images come from TMDB. This product uses the TMDB API but is not endorsed or certified by TMDB.\n\n" +
                    "Free titles stream from Wikimedia Commons; each one shows its creator and license (mostly Creative Commons Attribution). Trailers open on YouTube.",
                color = TextDim,
                style = MaterialTheme.typography.bodyMedium,
            )
        },
        confirmButton = { TextButton(onClick = onDismiss) { Text("OK", color = AccentInk) } },
    )
}
