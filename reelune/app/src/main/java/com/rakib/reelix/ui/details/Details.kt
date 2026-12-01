package com.rakib.reelix.ui.details

import android.content.Intent
import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.animateContentSize
import androidx.compose.foundation.BorderStroke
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
import androidx.compose.foundation.layout.navigationBarsPadding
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
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Edit
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Share
import androidx.compose.material.icons.filled.Star
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import coil.compose.AsyncImage
import com.rakib.reelix.SL
import com.rakib.reelix.data.Details
import com.rakib.reelix.data.Episode
import com.rakib.reelix.data.Img
import com.rakib.reelix.data.RowStyle
import com.rakib.reelix.data.SavedItem
import com.rakib.reelix.data.SeasonDetails
import com.rakib.reelix.data.Video
import com.rakib.reelix.data.friendly
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.common.ErrorBox
import com.rakib.reelix.ui.common.LoadingBox
import com.rakib.reelix.ui.common.MediaRow
import com.rakib.reelix.ui.common.PosterImage
import com.rakib.reelix.ui.common.SectionHeader
import com.rakib.reelix.ui.common.TagPill
import com.rakib.reelix.ui.common.openYoutube
import com.rakib.reelix.ui.common.playVideo
import com.rakib.reelix.ui.common.shareText
import com.rakib.reelix.ui.common.toast
import com.rakib.reelix.ui.theme.AccentInk
import com.rakib.reelix.ui.theme.OnAccent
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.Gold
import com.rakib.reelix.ui.theme.Good
import com.rakib.reelix.ui.theme.Line
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.Surface2
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.launch
import java.util.Locale

sealed interface DetailsState {
    data object Loading : DetailsState
    data class Ready(val d: Details) : DetailsState
    data class Failed(val message: String) : DetailsState
}

class DetailsViewModel : ViewModel() {
    var state by mutableStateOf<DetailsState>(DetailsState.Loading)
        private set
    var season by mutableIntStateOf(-1)
        private set
    val seasons = mutableStateMapOf<Int, SeasonDetails>()
    var seasonLoading by mutableStateOf(false)
        private set
    var seasonError by mutableStateOf<String?>(null)
        private set
    private var type = ""
    private var id = 0

    fun start(type: String, id: Int) {
        if (this.type == type && this.id == id && state !is DetailsState.Failed) return
        this.type = type
        this.id = id
        load()
    }

    fun load() {
        state = DetailsState.Loading
        viewModelScope.launch {
            state = try {
                val d = SL.api.details(type, id)
                SL.prefs.addViewed(SavedItem(d.id, type, d.displayTitle, d.posterPath, d.year, d.voteAverage))
                if (type == "tv" && season < 0) {
                    val first = d.seasons.firstOrNull { it.seasonNumber >= 1 && it.episodeCount > 0 }
                        ?: d.seasons.firstOrNull()
                    if (first != null) selectSeason(first.seasonNumber)
                }
                DetailsState.Ready(d)
            } catch (e: CancellationException) {
                throw e
            } catch (e: Exception) {
                DetailsState.Failed(e.friendly())
            }
        }
    }

    fun selectSeason(number: Int) {
        season = number
        if (seasons[number] != null) return
        seasonLoading = true
        seasonError = null
        viewModelScope.launch {
            try {
                seasons[number] = SL.api.season(id, number)
            } catch (e: CancellationException) {
                throw e
            } catch (e: Exception) {
                seasonError = e.friendly()
            } finally {
                seasonLoading = false
            }
        }
    }
}

private fun bestTrailer(videos: List<Video>): Video? {
    val yt = videos.filter { it.site == "YouTube" && it.key.isNotBlank() }
    return yt.firstOrNull { it.type == "Trailer" && it.official }
        ?: yt.firstOrNull { it.type == "Trailer" }
        ?: yt.firstOrNull { it.type == "Teaser" }
        ?: yt.firstOrNull()
}

private fun languageName(code: String?): String =
    if (code.isNullOrBlank()) "" else Locale(code).getDisplayLanguage(Locale.ENGLISH).ifBlank { code }

@Composable
fun DetailsScreen(nav: Nav, type: String, id: Int) {
    val vm: DetailsViewModel = viewModel(key = "details-$type-$id")
    LaunchedEffect(type, id) { vm.start(type, id) }

    Box(
        Modifier
            .fillMaxSize()
            .background(Bg),
    ) {
        when (val s = vm.state) {
            is DetailsState.Loading -> LoadingBox()
            is DetailsState.Failed -> Column(Modifier.fillMaxSize()) {
                Spacer(Modifier.statusBarsPadding())
                IconButton(onClick = nav::back) { Icon(Icons.AutoMirrored.Filled.ArrowBack, "Back", tint = TextMain) }
                ErrorBox(s.message, vm::load)
            }
            is DetailsState.Ready -> DetailsContent(nav, type, s.d, vm)
        }
    }
}

@Composable
private fun DetailsContent(nav: Nav, type: String, d: Details, vm: DetailsViewModel) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val watchlist by SL.prefs.watchlist.collectAsStateWithLifecycle(emptyList())
    val attached by SL.prefs.attached.collectAsStateWithLifecycle(emptyMap())
    val inList = watchlist.any { it.id == d.id && it.type == type }
    val titleKey = "$type:${d.id}"
    val titleVideo = attached[titleKey]
    val trailer = bestTrailer(d.videos?.results.orEmpty())
    val backdrop = Img.backdrop(d.backdropPath)

    // Attach dialog state
    var attachKey by remember { mutableStateOf<String?>(null) }
    var attachLabel by remember { mutableStateOf("") }
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri: Uri? ->
        val key = attachKey
        if (uri != null && key != null) {
            try {
                context.contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION)
            } catch (e: SecurityException) {
                // Some file apps don't allow it; the video still plays this session.
            }
            scope.launch { SL.prefs.attach(key, uri.toString()) }
            context.toast("Video added")
        }
        attachKey = null
    }

    fun playTitle(url: String) = context.playVideo(
        url, d.displayTitle, listOf(d.year, if (type == "tv") "Series" else "Movie").filter { it.isNotBlank() }.joinToString(" • "),
        backdrop ?: Img.posterLarge(d.posterPath), type, d.id,
    )

    fun playEpisode(url: String, e: Episode) = context.playVideo(
        url, "${d.displayTitle}  S${e.seasonNumber} E${e.episodeNumber}", e.name,
        Img.still(e.stillPath) ?: backdrop, type, d.id,
    )

    LazyColumn(Modifier.fillMaxSize(), contentPadding = PaddingValues(bottom = 32.dp)) {
        // ---------- header ----------
        item(key = "header") {
            Box(
                Modifier
                    .fillMaxWidth()
                    .height(390.dp),
            ) {
                AsyncImage(
                    model = backdrop ?: Img.posterLarge(d.posterPath),
                    contentDescription = null,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(290.dp),
                )
                Box(
                    Modifier
                        .fillMaxWidth()
                        .height(292.dp)
                        .background(
                            Brush.verticalGradient(
                                0f to Bg.copy(alpha = 0.6f),
                                0.3f to Color.Transparent,
                                0.75f to Bg.copy(alpha = 0.7f),
                                1f to Bg,
                            ),
                        ),
                )
                if (trailer != null) {
                    Box(
                        Modifier
                            .align(Alignment.TopCenter)
                            .padding(top = 115.dp)
                            .size(58.dp)
                            .clip(CircleShape)
                            .background(Color.Black.copy(alpha = 0.5f))
                            .border(2.dp, Color.White.copy(alpha = 0.85f), CircleShape)
                            .clickable { context.openYoutube(trailer.key) },
                        contentAlignment = Alignment.Center,
                    ) { Icon(Icons.Filled.PlayArrow, "Play trailer", tint = Color.White, modifier = Modifier.size(32.dp)) }
                }
                Row(
                    Modifier
                        .fillMaxWidth()
                        .statusBarsPadding()
                        .padding(horizontal = 8.dp, vertical = 4.dp),
                ) {
                    RoundIcon(Icons.AutoMirrored.Filled.ArrowBack, "Back", nav::back)
                    Spacer(Modifier.weight(1f))
                    RoundIcon(Icons.Filled.Share, "Share") {
                        context.shareText("${d.displayTitle} (${d.year}) on TMDB: https://www.themoviedb.org/$type/${d.id}")
                    }
                }
                Row(
                    Modifier
                        .align(Alignment.BottomStart)
                        .padding(horizontal = 16.dp),
                    verticalAlignment = Alignment.Bottom,
                ) {
                    Box(
                        Modifier
                            .width(112.dp)
                            .aspectRatio(2f / 3f)
                            .clip(RoundedCornerShape(12.dp))
                            .border(1.dp, Color.White.copy(alpha = 0.12f), RoundedCornerShape(12.dp)),
                    ) { PosterImage(Img.poster(d.posterPath), d.displayTitle, Modifier.fillMaxSize()) }
                    Spacer(Modifier.width(14.dp))
                    Column(Modifier.weight(1f).padding(bottom = 4.dp)) {
                        Text(d.displayTitle, style = MaterialTheme.typography.headlineSmall, color = TextMain, maxLines = 3, overflow = TextOverflow.Ellipsis)
                        Spacer(Modifier.height(8.dp))
                        Row(verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                            if (d.voteAverage > 0) {
                                Row(verticalAlignment = Alignment.CenterVertically) {
                                    Icon(Icons.Filled.Star, null, tint = Gold, modifier = Modifier.size(15.dp))
                                    Spacer(Modifier.width(3.dp))
                                    Text(String.format(Locale.US, "%.1f", d.voteAverage), color = TextMain, fontWeight = FontWeight.Bold, fontSize = 14.sp)
                                }
                            }
                            if (d.year.isNotBlank()) Text(d.year, color = TextDim, fontSize = 13.sp)
                            val extra = if (type == "tv") {
                                d.numberOfSeasons?.let { "$it Season${if (it == 1) "" else "s"}" }.orEmpty()
                            } else d.runtimeText
                            if (extra.isNotBlank()) Text(extra, color = TextDim, fontSize = 13.sp)
                        }
                        Spacer(Modifier.height(8.dp))
                        Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                            TagPill(if (type == "tv") "SERIES" else "MOVIE")
                            if (titleVideo != null) TagPill("MY VIDEO", color = Good)
                        }
                    }
                }
            }
        }

        // ---------- main actions ----------
        item(key = "actions") {
            Column(Modifier.padding(horizontal = 16.dp, vertical = 16.dp)) {
                val primaryLabel: String
                val primaryAction: () -> Unit
                when {
                    titleVideo != null -> { primaryLabel = "Play"; primaryAction = { playTitle(titleVideo) } }
                    trailer != null -> { primaryLabel = "Watch Trailer"; primaryAction = { context.openYoutube(trailer.key) } }
                    else -> {
                        primaryLabel = "Add Your Video"
                        primaryAction = { attachKey = titleKey; attachLabel = d.displayTitle }
                    }
                }
                Button(
                    onClick = primaryAction,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(50.dp),
                    shape = RoundedCornerShape(12.dp),
                    colors = ButtonDefaults.buttonColors(containerColor = Accent, contentColor = OnAccent),
                ) {
                    Icon(if (primaryLabel == "Add Your Video") Icons.Filled.Add else Icons.Filled.PlayArrow, null)
                    Spacer(Modifier.width(8.dp))
                    Text(primaryLabel, fontSize = 16.sp, fontWeight = FontWeight.Bold)
                }
                Spacer(Modifier.height(14.dp))
                Row(Modifier.fillMaxWidth()) {
                    ActionItem(if (inList) Icons.Filled.Check else Icons.Filled.Add, if (inList) "In My List" else "My List", Modifier.weight(1f), highlight = inList) {
                        scope.launch { SL.prefs.toggleWatchlist(SavedItem(d.id, type, d.displayTitle, d.posterPath, d.year, d.voteAverage)) }
                    }
                    if (trailer != null) {
                        ActionItem(Icons.Filled.PlayArrow, "Trailer", Modifier.weight(1f)) { context.openYoutube(trailer.key) }
                    }
                    ActionItem(if (titleVideo != null) Icons.Filled.Edit else Icons.Filled.Add, if (titleVideo != null) "Change Video" else "Add Video", Modifier.weight(1f)) {
                        attachKey = titleKey
                        attachLabel = d.displayTitle
                    }
                    ActionItem(Icons.Filled.Share, "Share", Modifier.weight(1f)) {
                        context.shareText("${d.displayTitle} (${d.year}) on TMDB: https://www.themoviedb.org/$type/${d.id}")
                    }
                }
            }
        }

        // ---------- story ----------
        item(key = "story") {
            Column(Modifier.padding(horizontal = 16.dp)) {
                if (d.genres.isNotEmpty()) {
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp), modifier = Modifier.padding(bottom = 12.dp)) {
                        d.genres.take(4).forEach { g ->
                            Text(
                                g.name,
                                color = TextMain,
                                style = MaterialTheme.typography.labelMedium,
                                modifier = Modifier
                                    .clip(RoundedCornerShape(50))
                                    .border(1.dp, Line, RoundedCornerShape(50))
                                    .padding(horizontal = 10.dp, vertical = 5.dp),
                            )
                        }
                    }
                }
                if (!d.tagline.isNullOrBlank()) {
                    Text("“${d.tagline}”", color = TextDim, fontStyle = FontStyle.Italic, style = MaterialTheme.typography.bodyMedium)
                    Spacer(Modifier.height(8.dp))
                }
                var expanded by remember { mutableStateOf(false) }
                val story = d.overview.orEmpty().ifBlank { "No story summary yet." }
                Text(
                    story,
                    color = TextMain.copy(alpha = 0.88f),
                    style = MaterialTheme.typography.bodyMedium,
                    lineHeight = 21.sp,
                    maxLines = if (expanded) Int.MAX_VALUE else 4,
                    overflow = TextOverflow.Ellipsis,
                    modifier = Modifier
                        .animateContentSize()
                        .clickable { expanded = !expanded },
                )
                if (story.length > 180) {
                    Text(
                        if (expanded) "Show less" else "Read more",
                        color = Accent,
                        style = MaterialTheme.typography.labelLarge,
                        modifier = Modifier
                            .padding(top = 6.dp)
                            .clickable { expanded = !expanded },
                    )
                }
                Spacer(Modifier.height(14.dp))
                InfoGrid(d, type)
            }
        }

        // ---------- seasons & episodes ----------
        if (type == "tv" && d.seasons.isNotEmpty()) {
            item(key = "seasons") {
                Column {
                    SectionHeader("Episodes")
                    LazyRow(
                        contentPadding = PaddingValues(horizontal = 16.dp),
                        horizontalArrangement = Arrangement.spacedBy(8.dp),
                    ) {
                        items(d.seasons, key = { it.seasonNumber }) { s ->
                            val on = s.seasonNumber == vm.season
                            Text(
                                s.name.ifBlank { "Season ${s.seasonNumber}" },
                                color = if (on) Color.White else TextMain,
                                style = MaterialTheme.typography.labelLarge,
                                modifier = Modifier
                                    .clip(RoundedCornerShape(50))
                                    .background(if (on) Accent else Surface2)
                                    .clickable { vm.selectSeason(s.seasonNumber) }
                                    .padding(horizontal = 14.dp, vertical = 8.dp),
                            )
                        }
                    }
                    Spacer(Modifier.height(8.dp))
                }
            }
            val current = vm.seasons[vm.season]
            when {
                current != null -> items(current.episodes, key = { "ep-${it.id}" }) { e ->
                    val epKey = "tv:${d.id}:s${e.seasonNumber}e${e.episodeNumber}"
                    val epVideo = attached[epKey]
                    EpisodeRow(
                        e = e,
                        hasVideo = epVideo != null,
                        onClick = {
                            if (epVideo != null) playEpisode(epVideo, e)
                            else { attachKey = epKey; attachLabel = "S${e.seasonNumber} E${e.episodeNumber}: ${e.name}" }
                        },
                        onAttach = { attachKey = epKey; attachLabel = "S${e.seasonNumber} E${e.episodeNumber}: ${e.name}" },
                    )
                }
                vm.seasonLoading -> item(key = "season-loading") {
                    Box(Modifier.fillMaxWidth().height(120.dp), contentAlignment = Alignment.Center) {
                        CircularProgressIndicator(color = Accent, strokeWidth = 2.dp, modifier = Modifier.size(28.dp))
                    }
                }
                vm.seasonError != null -> item(key = "season-error") {
                    TextButton(onClick = { vm.selectSeason(vm.season) }, modifier = Modifier.padding(horizontal = 8.dp)) {
                        Text("Couldn't load episodes. Tap to retry", color = AccentInk)
                    }
                }
            }
        }

        // ---------- cast ----------
        val cast = d.credits?.cast.orEmpty().take(20)
        if (cast.isNotEmpty()) {
            item(key = "cast") {
                Column {
                    SectionHeader("Cast")
                    LazyRow(
                        contentPadding = PaddingValues(horizontal = 16.dp),
                        horizontalArrangement = Arrangement.spacedBy(14.dp),
                    ) {
                        items(cast) { c ->
                            Column(Modifier.width(78.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                                Box(
                                    Modifier
                                        .size(72.dp)
                                        .clip(CircleShape)
                                        .background(Surface2),
                                    contentAlignment = Alignment.Center,
                                ) {
                                    val photo = Img.profile(c.profilePath)
                                    if (photo != null) {
                                        AsyncImage(photo, c.name, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
                                    } else {
                                        Text(c.name.take(1), color = TextDim, fontSize = 24.sp, fontWeight = FontWeight.Bold)
                                    }
                                }
                                Spacer(Modifier.height(6.dp))
                                Text(c.name, color = TextMain, style = MaterialTheme.typography.labelMedium, maxLines = 1, overflow = TextOverflow.Ellipsis, textAlign = TextAlign.Center)
                                Text(c.character.orEmpty(), color = TextDim, style = MaterialTheme.typography.labelSmall, maxLines = 1, overflow = TextOverflow.Ellipsis, textAlign = TextAlign.Center)
                            }
                        }
                    }
                }
            }
        }

        // ---------- trailers & clips ----------
        val clips = d.videos?.results.orEmpty().filter { it.site == "YouTube" && it.key.isNotBlank() }.take(12)
        if (clips.isNotEmpty()) {
            item(key = "clips") {
                Column {
                    SectionHeader("Trailers & Clips")
                    LazyRow(
                        contentPadding = PaddingValues(horizontal = 16.dp),
                        horizontalArrangement = Arrangement.spacedBy(12.dp),
                    ) {
                        items(clips) { v ->
                            Column(
                                Modifier
                                    .width(210.dp)
                                    .clip(RoundedCornerShape(10.dp))
                                    .clickable { context.openYoutube(v.key) },
                            ) {
                                Box(
                                    Modifier
                                        .fillMaxWidth()
                                        .aspectRatio(16f / 9f)
                                        .clip(RoundedCornerShape(10.dp))
                                        .background(Surface2),
                                ) {
                                    AsyncImage(Img.youtubeThumb(v.key), v.name, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
                                    Box(
                                        Modifier
                                            .align(Alignment.Center)
                                            .size(40.dp)
                                            .clip(CircleShape)
                                            .background(Color.Black.copy(alpha = 0.55f)),
                                        contentAlignment = Alignment.Center,
                                    ) { Icon(Icons.Filled.PlayArrow, null, tint = Color.White) }
                                    TagPill(v.type.uppercase(Locale.US), Modifier.align(Alignment.TopStart).padding(6.dp), color = Color.Black.copy(alpha = 0.6f))
                                }
                                Spacer(Modifier.height(6.dp))
                                Text(v.name, color = TextMain, style = MaterialTheme.typography.labelMedium, maxLines = 2, overflow = TextOverflow.Ellipsis)
                            }
                        }
                    }
                }
            }
        }

        // ---------- more like this ----------
        val more = (d.recommendations?.results.orEmpty().ifEmpty { d.similar?.results.orEmpty() })
            .filter { it.posterPath != null }
            .distinctBy { it.id }
            .map { if (it.mediaType == null) it.copy(mediaType = type) else it }
        if (more.isNotEmpty()) {
            item(key = "more") {
                MediaRow("You May Also Like", more, RowStyle.Poster, onOpen = { nav.details(it.mediaType ?: type, it.id) }, onSeeAll = null)
            }
        }

        item(key = "end") {
            Text(
                "Info and images from TMDB. Trailers open on YouTube.",
                color = TextDim.copy(alpha = 0.6f),
                style = MaterialTheme.typography.labelSmall,
                modifier = Modifier
                    .padding(start = 16.dp, end = 16.dp, top = 28.dp)
                    .navigationBarsPadding(),
            )
        }
    }

    val key = attachKey
    if (key != null) {
        AttachDialog(
            label = attachLabel,
            current = attached[key],
            onDismiss = { attachKey = null },
            onSaveLink = { link ->
                scope.launch { SL.prefs.attach(key, link) }
                context.toast("Video added")
                attachKey = null
            },
            onPickFile = { picker.launch(arrayOf("video/*")) },
            onRemove = {
                scope.launch { SL.prefs.attach(key, null) }
                attachKey = null
            },
        )
    }
}

@Composable
private fun RoundIcon(icon: ImageVector, label: String, onClick: () -> Unit) {
    Box(
        Modifier
            .size(40.dp)
            .clip(CircleShape)
            .background(Color.Black.copy(alpha = 0.45f))
            .clickable(onClick = onClick),
        contentAlignment = Alignment.Center,
    ) { Icon(icon, label, tint = Color.White, modifier = Modifier.size(22.dp)) }
}

@Composable
private fun ActionItem(icon: ImageVector, label: String, modifier: Modifier = Modifier, highlight: Boolean = false, onClick: () -> Unit) {
    Column(
        modifier
            .clip(RoundedCornerShape(10.dp))
            .clickable(onClick = onClick)
            .padding(vertical = 8.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Icon(icon, null, tint = if (highlight) Accent else TextMain, modifier = Modifier.size(24.dp))
        Spacer(Modifier.height(5.dp))
        Text(label, color = if (highlight) Accent else TextDim, style = MaterialTheme.typography.labelSmall, maxLines = 1)
    }
}

@Composable
private fun InfoGrid(d: Details, type: String) {
    val rows = buildList {
        d.status?.takeIf { it.isNotBlank() }?.let { add("Status" to it) }
        val date = (d.releaseDate ?: d.firstAirDate).orEmpty()
        if (date.isNotBlank()) add((if (type == "tv") "First aired" to date else "Release" to date))
        languageName(d.originalLanguage).takeIf { it.isNotBlank() }?.let { add("Language" to it) }
        d.productionCountries.firstOrNull()?.name?.takeIf { it.isNotBlank() }?.let { add("Country" to it) }
        if (type == "tv") {
            d.createdBy.take(2).joinToString(", ") { it.name }.takeIf { it.isNotBlank() }?.let { add("Created by" to it) }
            d.numberOfEpisodes?.let { add("Episodes" to it.toString()) }
        } else {
            d.credits?.crew.orEmpty().filter { it.job == "Director" }.take(2).joinToString(", ") { it.name }
                .takeIf { it.isNotBlank() }?.let { add("Director" to it) }
        }
        if (d.voteCount > 0) add("Votes" to "%,d".format(Locale.US, d.voteCount))
    }
    if (rows.isEmpty()) return
    Column(
        Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(12.dp))
            .background(Surface1)
            .padding(14.dp),
        verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        rows.forEach { (k, v) ->
            Row {
                Text(k, color = TextDim, style = MaterialTheme.typography.bodySmall, modifier = Modifier.width(96.dp))
                Text(v, color = TextMain, style = MaterialTheme.typography.bodySmall, modifier = Modifier.weight(1f))
            }
        }
    }
}

@Composable
private fun EpisodeRow(e: Episode, hasVideo: Boolean, onClick: () -> Unit, onAttach: () -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(horizontal = 16.dp, vertical = 8.dp),
        verticalAlignment = Alignment.Top,
    ) {
        Box(
            Modifier
                .width(132.dp)
                .aspectRatio(16f / 9f)
                .clip(RoundedCornerShape(8.dp))
                .background(Surface2),
            contentAlignment = Alignment.Center,
        ) {
            val still = Img.still(e.stillPath)
            if (still != null) AsyncImage(still, e.name, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
            Box(
                Modifier
                    .size(30.dp)
                    .clip(CircleShape)
                    .background(if (hasVideo) Accent else Color.Black.copy(alpha = 0.55f)),
                contentAlignment = Alignment.Center,
            ) {
                Icon(if (hasVideo) Icons.Filled.PlayArrow else Icons.Filled.Add, null, tint = Color.White, modifier = Modifier.size(18.dp))
            }
        }
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text("${e.episodeNumber}. ${e.name}", color = TextMain, style = MaterialTheme.typography.titleSmall, maxLines = 2, overflow = TextOverflow.Ellipsis)
            val meta = listOfNotNull(e.runtime?.takeIf { it > 0 }?.let { "${it}m" }, e.airDate?.takeIf { it.isNotBlank() }).joinToString(" • ")
            if (meta.isNotBlank()) Text(meta, color = TextDim, style = MaterialTheme.typography.labelSmall)
            if (!e.overview.isNullOrBlank()) {
                Spacer(Modifier.height(3.dp))
                Text(e.overview, color = TextDim, style = MaterialTheme.typography.bodySmall, maxLines = 2, overflow = TextOverflow.Ellipsis)
            }
            if (hasVideo) {
                Text(
                    "Change video",
                    color = Accent,
                    style = MaterialTheme.typography.labelSmall,
                    modifier = Modifier
                        .padding(top = 4.dp)
                        .clickable(onClick = onAttach),
                )
            }
        }
    }
}

@Composable
private fun AttachDialog(
    label: String,
    current: String?,
    onDismiss: () -> Unit,
    onSaveLink: (String) -> Unit,
    onPickFile: () -> Unit,
    onRemove: () -> Unit,
) {
    var link by remember { mutableStateOf(current?.takeIf { it.startsWith("http") }.orEmpty()) }
    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = Surface1,
        title = { Text("Add your video", color = TextMain) },
        text = {
            Column {
                Text(label, color = TextDim, style = MaterialTheme.typography.bodySmall, maxLines = 2, overflow = TextOverflow.Ellipsis)
                Spacer(Modifier.height(12.dp))
                Text(
                    "Use a video you own or are allowed to play: a file on this phone, or a direct link (MP4, MKV, WebM or HLS .m3u8).",
                    color = TextMain,
                    style = MaterialTheme.typography.bodySmall,
                )
                Spacer(Modifier.height(12.dp))
                OutlinedTextField(
                    value = link,
                    onValueChange = { link = it },
                    label = { Text("Video link") },
                    placeholder = { Text("https://...") },
                    singleLine = true,
                    colors = OutlinedTextFieldDefaults.colors(
                        focusedBorderColor = Accent,
                        unfocusedBorderColor = Line,
                        focusedLabelColor = Accent,
                        cursorColor = Accent,
                        focusedTextColor = TextMain,
                        unfocusedTextColor = TextMain,
                    ),
                    modifier = Modifier.fillMaxWidth(),
                )
                Spacer(Modifier.height(12.dp))
                OutlinedButton(
                    onClick = onPickFile,
                    border = BorderStroke(1.dp, Line),
                    modifier = Modifier.fillMaxWidth(),
                ) { Text("Pick a video from this phone", color = TextMain) }
                if (current != null) {
                    TextButton(onClick = onRemove, modifier = Modifier.padding(top = 4.dp)) {
                        Text("Remove the video added here", color = AccentInk)
                    }
                }
            }
        },
        confirmButton = {
            TextButton(
                onClick = { onSaveLink(link.trim()) },
                enabled = link.trim().let { it.startsWith("http://") || it.startsWith("https://") },
            ) { Text("Save link", color = AccentInk) }
        },
        dismissButton = { TextButton(onClick = onDismiss) { Text("Cancel", color = TextDim) } },
    )
}
