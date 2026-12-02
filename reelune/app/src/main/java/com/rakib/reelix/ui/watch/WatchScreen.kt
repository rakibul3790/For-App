package com.rakib.reelix.ui.watch

import android.content.pm.ActivityInfo
import android.net.Uri
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.animateContentSize
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import android.content.res.Configuration
import androidx.compose.ui.platform.LocalConfiguration
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.layout.wrapContentHeight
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
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.widthIn
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.TextButton
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowRight
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Info
import androidx.compose.material.icons.filled.Send
import androidx.compose.material.icons.filled.Share
import androidx.compose.material.icons.filled.ThumbUp
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.painter.Painter
import androidx.compose.ui.graphics.vector.rememberVectorPainter
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.core.view.WindowInsetsControllerCompat
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.media3.common.C
import coil.compose.AsyncImage
import com.rakib.reelix.R
import com.rakib.reelix.SL
import com.rakib.reelix.data.PlayerLook
import com.rakib.reelix.data.Comment
import com.rakib.reelix.data.Remote
import com.rakib.reelix.data.Commons
import com.rakib.reelix.data.CommonsInfo
import com.rakib.reelix.ui.free.lengthLabel
import com.rakib.reelix.data.FileInfo
import com.rakib.reelix.data.FreeCatalog
import com.rakib.reelix.data.FreeTitle
import com.rakib.reelix.player.CastController
import com.rakib.reelix.player.CastMedia
import com.rakib.reelix.player.PlayRequest
import com.rakib.reelix.player.Playback
import com.rakib.reelix.player.TrackOption
import com.rakib.reelix.player.WatchController
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.common.openLink
import com.rakib.reelix.ui.common.shareText
import com.rakib.reelix.ui.common.toast
import com.rakib.reelix.ui.downloads.queueDownload
import com.rakib.reelix.ui.downloads.queueDownloads
import com.rakib.reelix.ui.theme.OnAccent
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.AppLook
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.BrandBrush
import com.rakib.reelix.ui.theme.Gold
import com.rakib.reelix.ui.theme.Line
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.Surface2
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.text.DateFormat
import java.util.Date

/**
 * The watch page. A video opens small at the top, like on YouTube, with its details,
 * episodes, comments and more videos below. It only goes full screen when asked.
 */
@Composable
fun WatchScreen(nav: Nav) {
    val context = LocalContext.current
    val activity = remember(context) { context.findActivity() }
    val controller = remember { WatchController(context.applicationContext) }
    val request = Playback.current
    var fullscreen by rememberSaveable { mutableStateOf(false) }
    var resizeMode by remember { mutableIntStateOf(0) }
    var showSettings by remember { mutableStateOf(false) }
    /** True when the quality button under the video opened the settings: then only quality is shown. */
    var qualityOnly by remember { mutableStateOf(false) }
    val landscape = LocalConfiguration.current.orientation == Configuration.ORIENTATION_LANDSCAPE
    val autoNext by SL.prefs.autoNext.collectAsStateWithLifecycle(true)
    val lifecycleOwner = LocalLifecycleOwner.current
    val cast = remember { CastController(context.applicationContext) }
    var showCast by remember { mutableStateOf(false) }
    var inPip by remember { mutableStateOf(false) }
    val pipSupported = remember(activity) { activity != null && pipAvailable(activity) }

    // Picture-in-picture: know when the small window opens or closes.
    DisposableEffect(activity) {
        val act = activity as? androidx.activity.ComponentActivity
        val listener = androidx.core.util.Consumer<androidx.core.app.PictureInPictureModeChangedInfo> { info ->
            inPip = info.isInPictureInPictureMode
        }
        act?.addOnPictureInPictureModeChangedListener(listener)
        onDispose { act?.removeOnPictureInPictureModeChangedListener(listener) }
    }
    // Pressing Home while a video plays moves it to a small window.
    DisposableEffect(activity, controller.isPlaying, controller.videoAspect, pipSupported, PlayerLook.audioOnly) {
        val act = activity
        if (act != null && pipSupported) {
            // In audio-only mode Home just leaves the sound playing, with no small window.
            setAutoPip(act, controller.isPlaying && !PlayerLook.audioOnly, controller.videoAspect)
            PipBridge.onUserLeave = { if (controller.isPlaying && !PlayerLook.audioOnly) enterPip(act, controller.videoAspect) }
        }
        onDispose {
            PipBridge.onUserLeave = null
            if (act != null && pipSupported) setAutoPip(act, false, controller.videoAspect)
        }
    }
    // While casting, the phone's own player stays paused.
    LaunchedEffect(cast.connectedTo) { if (cast.connectedTo != null) controller.player.pause() }

    LaunchedEffect(request) { request?.let { controller.load(it) } }

    DisposableEffect(lifecycleOwner) {
        val observer = LifecycleEventObserver { _, event ->
            if (event == Lifecycle.Event.ON_STOP && !PlayerLook.audioOnly) controller.player.pause()
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
    }

    DisposableEffect(Unit) {
        onDispose {
            controller.release()
            cast.release()
            activity?.requestedOrientation = ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED
            activity?.window?.let { w ->
                val bars = WindowCompat.getInsetsController(w, w.decorView)
                bars.show(WindowInsetsCompat.Type.systemBars())
                bars.isAppearanceLightStatusBars = AppLook.palette.light
            }
            resetWindow(activity)
        }
    }

    // Small in portrait; full screen only when the button is pressed.
    LaunchedEffect(fullscreen, controller.isVertical, inPip) {
        val act = activity ?: return@LaunchedEffect
        if (inPip) return@LaunchedEffect
        act.requestedOrientation = when {
            fullscreen && controller.isVertical -> ActivityInfo.SCREEN_ORIENTATION_PORTRAIT
            fullscreen -> ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
            else -> ActivityInfo.SCREEN_ORIENTATION_PORTRAIT
        }
        val bars = WindowCompat.getInsetsController(act.window, act.window.decorView)
        if (fullscreen) {
            bars.systemBarsBehavior = WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            bars.hide(WindowInsetsCompat.Type.systemBars())
        } else {
            bars.show(WindowInsetsCompat.Type.systemBars())
        }
        // The player sits under the status bar, so its icons stay light in both themes.
        bars.isAppearanceLightStatusBars = false
    }

    BackHandler(enabled = fullscreen) { fullscreen = false }

    val free = request?.free
    val episode = request?.episode ?: 0
    val nextEpisode = if (free != null && free.isSeries && episode + 1 < free.episodes.size) episode + 1 else null
    val playNext: () -> Unit = { if (free != null && nextEpisode != null) Playback.playFree(free, nextEpisode) }

    LaunchedEffect(controller.ended, nextEpisode, autoNext) {
        if (controller.ended && autoNext && nextEpisode != null && !controller.sleepStopped && cast.connectedTo == null) {
            delay(1500)
            playNext()
        }
    }

    if (request == null) {
        Box(Modifier.fillMaxSize().background(Bg), contentAlignment = Alignment.Center) {
            Text("Nothing is playing", color = TextDim)
        }
        return
    }

    if (inPip) {
        PlayerSurface(
            c = controller,
            fullscreen = true,
            resizeMode = resizeMode,
            hasNext = false,
            onNext = {},
            onToggleFullscreen = {},
            onBack = {},
            onSettings = {},
            pip = true,
            modifier = Modifier.fillMaxSize(),
        )
        return
    }

    Box(Modifier.fillMaxSize()) {
    Column(
        Modifier
            .fillMaxSize()
            .background(if (fullscreen) Color.Black else Bg),
    ) {
        Box {
        PlayerSurface(
            c = controller,
            fullscreen = fullscreen,
            resizeMode = resizeMode,
            hasNext = nextEpisode != null,
            onNext = playNext,
            onToggleFullscreen = { fullscreen = !fullscreen },
            onBack = { if (fullscreen) fullscreen = false else nav.back() },
            onSettings = { qualityOnly = false; showSettings = true },
            onQuality = { qualityOnly = true; showSettings = true },
            topActions = {
                if (cast.available && Remote.features.cast) {
                    IconButton(onClick = { showCast = true }) {
                        Icon(painterResource(R.drawable.ic_cast), "Cast to TV", tint = if (cast.connectedTo != null) Accent else Color.White)
                    }
                }
                if (pipSupported) {
                    IconButton(onClick = { activity?.let { enterPip(it, controller.videoAspect) } }) {
                        Icon(painterResource(R.drawable.ic_pip), "Small window", tint = Color.White)
                    }
                }
            },
            modifier = if (fullscreen) {
                Modifier.fillMaxSize()
            } else {
                Modifier
                    .background(Color.Black)
                    .statusBarsPadding()
                    .fillMaxWidth()
                    .aspectRatio(16f / 9f)
            },
        )
        cast.connectedTo?.let { tv ->
            CastingOverlay(
                tv = tv,
                title = request.title,
                playing = cast.remotePlaying,
                onToggle = cast::togglePlay,
                onBack = { cast.seekBy(-WatchController.SKIP_MS) },
                onForward = { cast.seekBy(WatchController.SKIP_MS) },
                onStop = cast::stop,
                modifier = Modifier
                    .matchParentSize()
                    .then(if (fullscreen) Modifier else Modifier.statusBarsPadding()),
            )
        }
        }
        if (!fullscreen) {
            WatchDetails(
                nav = nav,
                request = request,
                free = free,
                episode = episode,
                controller = controller,
                onOpenSettings = { qualityOnly = false; showSettings = true },
                modifier = Modifier.weight(1f),
            )
        }
    }

    // In landscape the settings open as a slim panel on the right, over the video, like YouTube.
    if (showSettings && landscape) {
        BackHandler { showSettings = false }
        PlayerSettingsPanel(
            controller = controller,
            resizeMode = resizeMode,
            onResize = { resizeMode = it },
            isSeries = free?.isSeries == true,
            autoNext = autoNext,
            qualityOnly = qualityOnly,
            onDismiss = { showSettings = false },
        )
    }
    }

    if (showCast) {
        CastPicker(
            cast = cast,
            canCast = controller.currentUrl != null,
            onPick = { device ->
                val url = controller.currentUrl ?: return@CastPicker
                cast.connect(
                    device,
                    CastMedia(url, request.title, request.subtitle, request.image, controller.player.currentPosition),
                ) { tvPosition -> if (tvPosition > 0) controller.seekTo(tvPosition) }
                showCast = false
            },
            onMirror = {
                showCast = false
                openScreenMirroring(context)
            },
            onDismiss = { showCast = false },
        )
    }

    if (showSettings && !landscape) {
        PlayerSettingsSheet(
            controller = controller,
            resizeMode = resizeMode,
            onResize = { resizeMode = it },
            isSeries = free?.isSeries == true,
            autoNext = autoNext,
            qualityOnly = qualityOnly,
            onDismiss = { showSettings = false },
        )
    }
}

// ======================================================================
// Details below the player
// ======================================================================

@Composable
private fun WatchDetails(
    nav: Nav,
    request: PlayRequest,
    free: FreeTitle?,
    episode: Int,
    controller: WatchController,
    onOpenSettings: () -> Unit,
    modifier: Modifier,
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val liked by SL.prefs.liked.collectAsStateWithLifecycle(emptyList())
    val comments by remember(request.uri) { SL.prefs.comments(request.uri) }.collectAsStateWithLifecycle(emptyList())
    val name by SL.prefs.displayName.collectAsStateWithLifecycle("")
    var expanded by remember(request.uri) { mutableStateOf(false) }
    var info by remember(request.uri) { mutableStateOf<FileInfo?>(null) }
    var draft by remember(request.uri) { mutableStateOf("") }
    var episodesOpen by rememberSaveable { mutableStateOf(true) }
    var pickEpisode by remember { mutableStateOf(false) }
    var seasonAsk by remember { mutableStateOf(false) }
    val file = free?.fileFor(episode)
    val ep = free?.episodes?.getOrNull(episode)
    val isLike = request.uri in liked

    LaunchedEffect(file) { info = if (file != null && file.isNotBlank()) CommonsInfo.load(file) else null }

    // re-read when tracks change, so the audio and subtitle line stays true
    val audioLabel = remember(controller.tracksVersion) {
        controller.options(C.TRACK_TYPE_AUDIO).let { list ->
            when {
                list.isEmpty() -> free?.audio ?: "Original"
                list.size == 1 -> free?.audio ?: list.first().label
                else -> (list.firstOrNull { it.selected } ?: list.first()).label + "  (${list.size} available)"
            }
        }
    }
    val subLabel = remember(controller.tracksVersion) {
        val list = controller.options(C.TRACK_TYPE_TEXT)
        when {
            list.isEmpty() -> "None"
            list.none { it.selected } -> "Off  (${list.size} available)"
            else -> list.first { it.selected }.label
        }
    }

    if (pickEpisode && free != null && free.isSeries) {
        EpisodePicker(
            count = free.episodes.size,
            numbers = free.episodes.map { it.number },
            current = episode,
            onPick = { i ->
                pickEpisode = false
                if (i != episode) Playback.playFree(free, i)
            },
            onDismiss = { pickEpisode = false },
        )
    }

    LazyColumn(modifier.fillMaxWidth(), contentPadding = PaddingValues(bottom = 32.dp)) {
        // ---------- title ----------
        item(key = "title") {
            Column(
                Modifier
                    .fillMaxWidth()
                    .clickable { expanded = !expanded }
                    .padding(horizontal = 16.dp, vertical = 14.dp)
                    .animateContentSize(),
            ) {
                Text(
                    if (ep != null) "${request.title}: ${ep.title}" else request.title,
                    color = TextMain,
                    style = MaterialTheme.typography.titleLarge,
                    maxLines = if (expanded) 4 else 2,
                    overflow = TextOverflow.Ellipsis,
                )
                Spacer(Modifier.height(6.dp))
                val meta = when {
                    free != null && ep != null -> listOfNotNull(
                        "Episode ${ep.number}",
                        ep.year.takeIf { it > 0 }?.toString(),
                        ep.minutes.takeIf { it > 0 }?.let { "$it min" },
                    ).joinToString(" • ")
                    free != null -> free.meta
                    else -> request.subtitle
                }
                Row(verticalAlignment = Alignment.CenterVertically) {
                    if (free != null) {
                        Pill("FREE", Gold, Color.Black)
                        Spacer(Modifier.width(6.dp))
                    }
                    Text(meta, color = TextDim, style = MaterialTheme.typography.bodySmall, maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.weight(1f, fill = false))
                    Spacer(Modifier.width(6.dp))
                    Text(if (expanded) "less" else "...more", color = TextMain, style = MaterialTheme.typography.labelMedium)
                }
                if (expanded) {
                    Spacer(Modifier.height(12.dp))
                    val about = ep?.about?.let { "$it\n\n${free?.about.orEmpty()}" } ?: free?.about
                        ?: if (request.uri.startsWith("content:") || request.uri.startsWith("file:")) "A video from this phone." else "A video from your own link."
                    Text(about, color = TextMain.copy(alpha = 0.9f), style = MaterialTheme.typography.bodyMedium)
                    if (free != null) {
                        Spacer(Modifier.height(12.dp))
                        InfoLine("Genre", free.genres.joinToString(", "))
                        InfoLine("Made by", free.credit)
                        InfoLine("License", info?.license?.takeIf { it.isNotBlank() } ?: ep?.license ?: free.license)
                        info?.author?.takeIf { it.isNotBlank() }?.let { InfoLine("Author", it) }
                        Spacer(Modifier.height(6.dp))
                        Text(
                            "Streams from Wikimedia Commons, so it needs internet. Free to watch and share with credit under its license.",
                            color = TextDim,
                            style = MaterialTheme.typography.labelSmall,
                        )
                    }
                }
            }
        }

        // ---------- actions ----------
        item(key = "actions") {
            LazyRow(
                contentPadding = PaddingValues(horizontal = 16.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                item {
                    ActionPill(rememberVectorPainter(Icons.Filled.ThumbUp), if (isLike) "Liked" else "Like", active = isLike) {
                        scope.launch { SL.prefs.toggleLike(request.uri) }
                    }
                }
                item {
                    ActionPill(painterResource(R.drawable.ic_audio), "Audio & subtitles") { onOpenSettings() }
                }
                if (free != null && file != null) {
                    if (Remote.features.share) item {
                        ActionPill(rememberVectorPainter(Icons.Filled.Share), "Share") {
                            context.shareText("Watch \"${request.title}\" free: ${com.rakib.reelix.data.FreeCatalog.shareLink(free, episode)}")
                        }
                    }
                    if (Remote.features.downloads) item {
                        ActionPill(painterResource(R.drawable.ic_download), "Download") {
                            queueDownload(context, downloadUrl(free, episode), if (ep != null) "${request.title} - ${ep.title}" else request.title)
                        }
                    }
                    if (free.episodes.size > 1 && Remote.features.downloads) {
                        item {
                            ActionPill(painterResource(R.drawable.ic_download), "Download all ${free.episodes.size}") { seasonAsk = true }
                        }
                    }
                } else if (request.uri.startsWith("http")) {
                    if (Remote.features.share) item {
                        ActionPill(rememberVectorPainter(Icons.Filled.Share), "Share link") { context.shareText(request.uri) }
                    }
                    if (Remote.features.downloads) item {
                        ActionPill(painterResource(R.drawable.ic_download), "Download") {
                            queueDownload(context, request.uri, request.title)
                        }
                    }
                }
                if (request.tmdbType != null && request.tmdbType != "free" && request.tmdbId > 0) {
                    item {
                        ActionPill(rememberVectorPainter(Icons.Filled.Info), "Title info") { nav.details(request.tmdbType, request.tmdbId) }
                    }
                }
            }
            if (seasonAsk && free != null) {
                SeasonDownloadDialog(
                    title = free.title,
                    count = free.episodes.size,
                    onConfirm = { wifi ->
                        seasonAsk = false
                        val items = free.episodes.indices.map { i -> downloadUrl(free, i) to "${free.title} - ${free.episodes[i].title}" }
                        val started = queueDownloads(context, items, wifi)
                        context.toast(
                            if (started == 0) "Couldn't start the downloads"
                            else if (wifi) "$started episodes download on Wi-Fi. See them in Library."
                            else "Downloading $started episodes. See them in Library.",
                        )
                    },
                    onDismiss = { seasonAsk = false },
                )
            }
        }

        // ---------- audio and subtitles ----------
        item(key = "tracks") {
            Row(
                Modifier
                    .padding(horizontal = 16.dp, vertical = 14.dp)
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(14.dp))
                    .background(Surface1)
                    .clickable(onClick = onOpenSettings)
                    .padding(14.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Column(Modifier.weight(1f)) {
                    TrackLine(painterResource(R.drawable.ic_audio), "Audio / Dub", audioLabel)
                    Spacer(Modifier.height(10.dp))
                    TrackLine(painterResource(R.drawable.ic_subtitles), "Subtitles", subLabel)
                }
                Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, "Change", tint = TextDim)
            }
        }

        // ---------- episodes ----------
        if (free != null && free.isSeries) {
            item(key = "ep-head") {
                Row(
                    Modifier.padding(start = 16.dp, end = 8.dp, top = 14.dp, bottom = 6.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text("Episodes", color = TextMain, style = MaterialTheme.typography.titleMedium)
                    Spacer(Modifier.width(8.dp))
                    Text("${episode + 1} of ${free.episodes.size}", color = TextDim, style = MaterialTheme.typography.titleSmall)
                    Spacer(Modifier.weight(1f))
                    Row(
                        Modifier
                            .clip(RoundedCornerShape(50))
                            .clickable { episodesOpen = !episodesOpen }
                            .padding(horizontal = 10.dp, vertical = 6.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Text(if (episodesOpen) "Hide" else "Show list", color = TextDim, style = MaterialTheme.typography.labelLarge)
                        Icon(
                            painterResource(if (episodesOpen) R.drawable.ic_expand_less else R.drawable.ic_expand_more),
                            null,
                            tint = TextDim,
                            modifier = Modifier.size(20.dp),
                        )
                    }
                }
            }
            if (!episodesOpen) item(key = "ep-chips") {
                // Quick picker: "All" opens a grid of every episode number; the numbers scroll sideways.
                val chips = rememberLazyListState(initialFirstVisibleItemIndex = episode.coerceAtLeast(0))
                LazyRow(
                    state = chips,
                    contentPadding = PaddingValues(horizontal = 16.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                    modifier = Modifier.padding(bottom = 6.dp),
                ) {
                    item(key = "all") {
                        Row(
                            Modifier
                                .height(38.dp)
                                .clip(RoundedCornerShape(12.dp))
                                .background(Surface2)
                                .clickable { pickEpisode = true }
                                .padding(horizontal = 12.dp),
                            verticalAlignment = Alignment.CenterVertically,
                        ) {
                            Icon(painterResource(R.drawable.ic_grid), null, tint = TextMain, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(6.dp))
                            Text("All", color = TextMain, fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                        }
                    }
                    itemsIndexed(free.episodes, key = { _, e -> "chip-${e.number}-${e.file}" }) { i, e ->
                        EpisodeChip(e.number, playing = i == episode) { if (i != episode) Playback.playFree(free, i) }
                    }
                }
            }
            if (episodesOpen) itemsIndexed(free.episodes, key = { _, e -> "ep-${e.file}" }) { i, e ->
                val playing = i == episode
                Row(
                    Modifier
                        .fillMaxWidth()
                        .clickable { if (!playing) Playback.playFree(free, i) }
                        .background(if (playing) Accent.copy(alpha = 0.10f) else Color.Transparent)
                        .padding(horizontal = 16.dp, vertical = 8.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Box(
                        Modifier
                            .width(132.dp)
                            .aspectRatio(16f / 9f)
                            .clip(RoundedCornerShape(10.dp))
                            .background(Surface2),
                    ) {
                        AsyncImage(e.image, e.title, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
                        if (playing) {
                            Box(Modifier.fillMaxSize().background(Color.Black.copy(alpha = 0.45f)), contentAlignment = Alignment.Center) {
                                Text("PLAYING", color = Color.White, fontWeight = FontWeight.Black, fontSize = 11.sp, letterSpacing = 1.sp)
                            }
                        }
                        if (e.minutes > 0) Text(
                            "${e.minutes} min",
                            color = Color.White,
                            fontSize = 10.sp,
                            modifier = Modifier
                                .align(Alignment.BottomEnd)
                                .padding(4.dp)
                                .clip(RoundedCornerShape(4.dp))
                                .background(Color.Black.copy(alpha = 0.7f))
                                .padding(horizontal = 4.dp, vertical = 1.dp),
                        )
                    }
                    Spacer(Modifier.width(12.dp))
                    Column(Modifier.weight(1f)) {
                        Text("Episode ${e.number}", color = if (playing) Accent else TextDim, style = MaterialTheme.typography.labelMedium)
                        Text(e.title, color = TextMain, style = MaterialTheme.typography.titleSmall, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Text(e.about, color = TextDim, style = MaterialTheme.typography.bodySmall, maxLines = 2, overflow = TextOverflow.Ellipsis)
                    }
                }
            }
        }

        // ---------- comments ----------
        if (Remote.features.comments) {
        item(key = "c-head") { SectionTitle("Comments", "${comments.size}") }
        item(key = "c-input") {
            Column(Modifier.padding(horizontal = 16.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Avatar(name.ifBlank { "You" })
                    Spacer(Modifier.width(10.dp))
                    OutlinedTextField(
                        value = draft,
                        onValueChange = { draft = it.take(500) },
                        placeholder = { Text("Add a comment...", color = TextDim) },
                        maxLines = 4,
                        shape = RoundedCornerShape(14.dp),
                        colors = OutlinedTextFieldDefaults.colors(
                            focusedBorderColor = Accent,
                            unfocusedBorderColor = Line,
                            focusedTextColor = TextMain,
                            unfocusedTextColor = TextMain,
                            cursorColor = Accent,
                        ),
                        trailingIcon = {
                            IconButton(
                                onClick = {
                                    val text = draft.trim()
                                    if (text.isNotEmpty()) {
                                        val comment = Comment(System.currentTimeMillis(), name.ifBlank { "You" }, text, System.currentTimeMillis())
                                        scope.launch { SL.prefs.addComment(request.uri, comment) }
                                        draft = ""
                                    }
                                },
                                enabled = draft.isNotBlank(),
                            ) { Icon(Icons.Filled.Send, "Post comment", tint = if (draft.isNotBlank()) Accent else TextDim) }
                        },
                        modifier = Modifier.weight(1f),
                    )
                }
                Text(
                    "Comments are saved on this phone only.",
                    color = TextDim,
                    style = MaterialTheme.typography.labelSmall,
                    modifier = Modifier.padding(start = 46.dp, top = 6.dp, bottom = 6.dp),
                )
            }
        }
        items(comments, key = { "c-${it.id}" }) { cm ->
            Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 8.dp)) {
                Avatar(cm.author)
                Spacer(Modifier.width(10.dp))
                Column(Modifier.weight(1f)) {
                    Text(
                        "${cm.author}  •  ${DateFormat.getDateTimeInstance(DateFormat.MEDIUM, DateFormat.SHORT).format(Date(cm.at))}",
                        color = TextDim,
                        style = MaterialTheme.typography.labelSmall,
                    )
                    Spacer(Modifier.height(2.dp))
                    Text(cm.text, color = TextMain, style = MaterialTheme.typography.bodyMedium)
                }
                IconButton(onClick = { scope.launch { SL.prefs.removeComment(request.uri, cm.id) } }, modifier = Modifier.size(32.dp)) {
                    Icon(Icons.Filled.Close, "Delete comment", tint = TextDim, modifier = Modifier.size(16.dp))
                }
            }
        }

        }

        // ---------- more to watch ----------
        item(key = "more-head") { SectionTitle("More to watch", null) }
        items(FreeCatalog.related(free).take(10), key = { "more-${it.id}" }) { t ->
            RelatedRow(t) { Playback.playFree(t) }
        }
    }
}

@Composable
private fun Pill(text: String, bg: Color, fg: Color) {
    Text(
        text,
        color = fg,
        fontSize = 10.sp,
        fontWeight = FontWeight.Black,
        modifier = Modifier
            .clip(RoundedCornerShape(4.dp))
            .background(bg)
            .padding(horizontal = 6.dp, vertical = 2.dp),
    )
}

@Composable
private fun InfoLine(label: String, value: String) {
    if (value.isBlank()) return
    Row(Modifier.padding(vertical = 2.dp)) {
        Text(label, color = TextDim, style = MaterialTheme.typography.bodySmall, modifier = Modifier.width(76.dp))
        Text(value, color = TextMain, style = MaterialTheme.typography.bodySmall, modifier = Modifier.weight(1f))
    }
}

@Composable
private fun ActionPill(icon: Painter, label: String, active: Boolean = false, onClick: () -> Unit) {
    Row(
        Modifier
            .clip(RoundedCornerShape(50))
            .background(if (active) Accent.copy(alpha = 0.22f) else Surface2)
            .clickable(onClick = onClick)
            .padding(horizontal = 14.dp, vertical = 9.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Icon(icon, null, tint = if (active) Accent else TextMain, modifier = Modifier.size(18.dp))
        Spacer(Modifier.width(7.dp))
        Text(label, color = TextMain, style = MaterialTheme.typography.labelLarge)
    }
}

@Composable
private fun TrackLine(icon: Painter, label: String, value: String) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Icon(icon, null, tint = Accent, modifier = Modifier.size(18.dp))
        Spacer(Modifier.width(10.dp))
        Text(label, color = TextDim, style = MaterialTheme.typography.bodySmall, modifier = Modifier.width(92.dp))
        Text(value, color = TextMain, style = MaterialTheme.typography.bodyMedium, maxLines = 1, overflow = TextOverflow.Ellipsis)
    }
}

@Composable
private fun EpisodeChip(number: Int, playing: Boolean, onClick: () -> Unit) {
    Box(
        Modifier
            .height(38.dp)
            .widthIn(min = 44.dp)
            .clip(RoundedCornerShape(12.dp))
            .then(if (playing) Modifier.background(BrandBrush) else Modifier.background(Surface1).border(1.dp, Line, RoundedCornerShape(12.dp)))
            .clickable(onClick = onClick)
            .padding(horizontal = 12.dp),
        contentAlignment = Alignment.Center,
    ) {
        Text("$number", color = if (playing) OnAccent else TextMain, fontWeight = if (playing) FontWeight.Bold else FontWeight.Medium, fontSize = 14.sp)
    }
}

/** The copy to save: 480p when there is one, else the closest smaller size. */
private fun downloadUrl(free: com.rakib.reelix.data.FreeTitle, episode: Int): String {
    val all = free.sourcesFor(episode).filter { it.label != "Original" }
    val pick = all.firstOrNull { it.height == 480 } ?: all.filter { it.height < 480 }.maxByOrNull { it.height } ?: all.firstOrNull()
    return pick?.url ?: free.linkFor(episode).takeIf { it.isNotBlank() } ?: Commons.transcode(free.fileFor(episode), 480)
}

/** Asks before saving every episode, with a Wi-Fi only choice. */
@Composable
private fun SeasonDownloadDialog(title: String, count: Int, onConfirm: (Boolean) -> Unit, onDismiss: () -> Unit) {
    var wifi by remember { mutableStateOf(true) }
    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = Surface1,
        title = { Text("Download all episodes?", color = TextMain) },
        text = {
            Column {
                Text("$count episodes of $title will be saved in 480p to Library.", color = TextDim, fontSize = 14.sp)
                Spacer(Modifier.height(12.dp))
                Row(
                    Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(12.dp))
                        .clickable { wifi = !wifi }
                        .padding(vertical = 4.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text("Download on Wi-Fi only", color = TextMain, fontSize = 14.sp, modifier = Modifier.weight(1f))
                    Switch(checked = wifi, onCheckedChange = { wifi = it }, colors = SwitchDefaults.colors(checkedTrackColor = Accent))
                }
            }
        },
        confirmButton = {
            TextButton(onClick = { onConfirm(wifi) }) { Text("Download", color = com.rakib.reelix.ui.theme.AccentInk, fontWeight = FontWeight.SemiBold) }
        },
        dismissButton = {
            TextButton(onClick = onDismiss) { Text("Cancel", color = TextDim) }
        },
    )
}

/** A grid of every episode number, so you can jump straight to one. */
@Composable
private fun EpisodePicker(count: Int, numbers: List<Int>, current: Int, onPick: (Int) -> Unit, onDismiss: () -> Unit) {
    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = Surface1,
        title = { Text("Go to episode", color = TextMain) },
        text = {
            LazyVerticalGrid(
                columns = GridCells.Adaptive(52.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
                verticalArrangement = Arrangement.spacedBy(8.dp),
                modifier = Modifier.heightIn(max = 360.dp),
            ) {
                items(count) { i ->
                    Box(
                        Modifier
                            .aspectRatio(1f)
                            .clip(RoundedCornerShape(12.dp))
                            .then(if (i == current) Modifier.background(BrandBrush) else Modifier.background(Surface2))
                            .clickable { onPick(i) },
                        contentAlignment = Alignment.Center,
                    ) {
                        Text(
                            "${numbers.getOrElse(i) { i + 1 }}",
                            color = if (i == current) OnAccent else TextMain,
                            fontWeight = FontWeight.SemiBold,
                            fontSize = 15.sp,
                        )
                    }
                }
            }
        },
        confirmButton = { TextButton(onClick = onDismiss) { Text("Close", color = TextDim) } },
    )
}

@Composable
private fun SectionTitle(title: String, count: String?) {
    Row(
        Modifier.padding(start = 16.dp, end = 16.dp, top = 18.dp, bottom = 8.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Text(title, color = TextMain, style = MaterialTheme.typography.titleMedium)
        if (count != null) {
            Spacer(Modifier.width(8.dp))
            Text(count, color = TextDim, style = MaterialTheme.typography.titleSmall)
        }
    }
}

@Composable
private fun Avatar(name: String) {
    Box(
        Modifier
            .size(36.dp)
            .clip(CircleShape)
            .background(Surface2),
        contentAlignment = Alignment.Center,
    ) {
        Text(name.trim().take(1).uppercase().ifBlank { "Y" }, color = TextMain, fontWeight = FontWeight.Bold)
    }
}

@Composable
fun RelatedRow(t: FreeTitle, onClick: () -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(horizontal = 16.dp, vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            Modifier
                .width(160.dp)
                .aspectRatio(16f / 9f)
                .clip(RoundedCornerShape(10.dp))
                .background(Surface2),
        ) {
            AsyncImage(t.image, t.title, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
            Text(
                if (t.isSeries) "${t.episodes.size} EP" else if (t.minutes > 0) lengthLabel(t.minutes) else "Film",
                color = Color.White,
                fontSize = 10.sp,
                fontWeight = FontWeight.SemiBold,
                modifier = Modifier
                    .align(Alignment.BottomEnd)
                    .padding(4.dp)
                    .clip(RoundedCornerShape(4.dp))
                    .background(Color.Black.copy(alpha = 0.72f))
                    .padding(horizontal = 4.dp, vertical = 1.dp),
            )
        }
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text(t.title, color = TextMain, style = MaterialTheme.typography.titleSmall, maxLines = 2, overflow = TextOverflow.Ellipsis)
            Spacer(Modifier.height(3.dp))
            Text(t.meta, color = TextDim, style = MaterialTheme.typography.labelSmall, maxLines = 1)
            Text(t.about, color = TextDim.copy(alpha = 0.8f), style = MaterialTheme.typography.labelSmall, maxLines = 2, overflow = TextOverflow.Ellipsis)
        }
    }
}

// ======================================================================
// Player settings: audio (dub), subtitles, speed, size
// ======================================================================

private enum class SettingsPage { Main, Quality, Audio, Subtitles, SubStyle, Speed, Size, Sleep }

private val speeds = listOf(0.25f, 0.5f, 0.75f, 1f, 1.25f, 1.5f, 1.75f, 2f)

private fun speedLabel(s: Float) = if (s == 1f) "Normal" else "${s.toString().removeSuffix(".0")}x"

/** The player settings as a bottom sheet (phone held upright). */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun PlayerSettingsSheet(
    controller: WatchController,
    resizeMode: Int,
    onResize: (Int) -> Unit,
    isSeries: Boolean,
    autoNext: Boolean,
    qualityOnly: Boolean,
    onDismiss: () -> Unit,
) {
    val state = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = state,
        containerColor = Surface1,
        dragHandle = null,
        shape = RoundedCornerShape(topStart = 20.dp, topEnd = 20.dp),
    ) {
        Column(
            Modifier
                .fillMaxWidth()
                .navigationBarsPadding()
                .padding(bottom = 8.dp),
        ) {
            Box(
                Modifier
                    .padding(top = 10.dp, bottom = 4.dp)
                    .align(Alignment.CenterHorizontally)
                    .size(width = 32.dp, height = 4.dp)
                    .clip(CircleShape)
                    .background(Line),
            )
            PlayerSettingsBody(controller, resizeMode, onResize, isSeries, autoNext, qualityOnly, onDismiss)
        }
    }
}

/** The player settings as a slim panel on the right side of the video (phone turned sideways). */
@Composable
private fun PlayerSettingsPanel(
    controller: WatchController,
    resizeMode: Int,
    onResize: (Int) -> Unit,
    isSeries: Boolean,
    autoNext: Boolean,
    qualityOnly: Boolean,
    onDismiss: () -> Unit,
) {
    Box(
        Modifier
            .fillMaxSize()
            .background(Color.Black.copy(alpha = 0.4f))
            .clickable(
                interactionSource = remember { androidx.compose.foundation.interaction.MutableInteractionSource() },
                indication = null,
                onClick = onDismiss,
            ),
    ) {
        Column(
            Modifier
                .align(Alignment.CenterEnd)
                .padding(12.dp)
                .width(320.dp)
                .wrapContentHeight()
                .heightIn(max = 520.dp)
                .clip(RoundedCornerShape(16.dp))
                .background(Surface1)
                .border(1.dp, Line, RoundedCornerShape(16.dp))
                // Taps inside the panel must not close it.
                .clickable(
                    interactionSource = remember { androidx.compose.foundation.interaction.MutableInteractionSource() },
                    indication = null,
                    onClick = {},
                )
                .verticalScroll(rememberScrollState())
                .padding(vertical = 6.dp),
        ) {
            PlayerSettingsBody(controller, resizeMode, onResize, isSeries, autoNext, qualityOnly, onDismiss)
        }
    }
}

/** What is inside the settings: the main list and each page (quality, audio, subtitles...). */
@Composable
private fun PlayerSettingsBody(
    controller: WatchController,
    resizeMode: Int,
    onResize: (Int) -> Unit,
    isSeries: Boolean,
    autoNext: Boolean,
    qualityOnly: Boolean,
    onDismiss: () -> Unit,
) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var page by remember { mutableStateOf(if (qualityOnly) SettingsPage.Quality else SettingsPage.Main) }
    val version = controller.tracksVersion
    val audio = remember(version) { controller.options(C.TRACK_TYPE_AUDIO) }
    val subs = remember(version) { controller.options(C.TRACK_TYPE_TEXT) }

    val pickSub = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri: Uri? ->
        if (uri != null) {
            if (controller.addSubtitleFile(uri)) {
                context.toast("Subtitle added")
                onDismiss()
            } else {
                context.toast("Pick a .srt, .vtt or .ass subtitle file")
            }
        }
    }

    Column(Modifier.fillMaxWidth()) {
    when (page) {
        SettingsPage.Main -> {
            SheetTitle("Player settings")
            val audioNow = (audio.firstOrNull { it.selected } ?: audio.firstOrNull())?.label ?: "Original"
            if (controller.qualities.size > 1) {
                val now = controller.playingQuality
                SheetRow(
                    painterResource(R.drawable.ic_quality),
                    "Quality",
                    if (controller.quality == "Auto") "Auto${now?.let { " ($it)" } ?: ""}" else controller.quality,
                ) { page = SettingsPage.Quality }
            }
            SheetRow(painterResource(R.drawable.ic_audio), "Audio / Dub", if (audio.size > 1) "$audioNow  •  ${audio.size} tracks" else audioNow) {
                page = SettingsPage.Audio
            }
            SheetRow(
                painterResource(R.drawable.ic_subtitles),
                "Subtitles",
                subs.firstOrNull { it.selected }?.label ?: if (subs.isEmpty()) "None in this video" else "Off",
            ) { page = SettingsPage.Subtitles }
            SheetRow(painterResource(R.drawable.ic_speed), "Playback speed", speedLabel(controller.speed)) { page = SettingsPage.Speed }
            SheetRow(painterResource(R.drawable.ic_aspect), "Video size", resizeLabels[resizeMode]) { page = SettingsPage.Size }
            SheetRow(painterResource(R.drawable.ic_sleep), "Sleep timer", controller.sleepLabel() ?: "Off") { page = SettingsPage.Sleep }
            if (Remote.features.audioOnly) SwitchRow(painterResource(R.drawable.ic_headphones), "Audio only", "Keeps playing with the screen off", PlayerLook.audioOnly) { on ->
                controller.setAudioOnly(on)
                if (on) context.toast("Audio only: you can turn the screen off")
            }
            if (isSeries) {
                Row(
                    Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 20.dp, vertical = 8.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Icon(painterResource(R.drawable.ic_skip_next), null, tint = TextMain, modifier = Modifier.size(22.dp))
                    Spacer(Modifier.width(16.dp))
                    Text("Play next episode", color = TextMain, style = MaterialTheme.typography.bodyLarge, modifier = Modifier.weight(1f))
                    Switch(
                        checked = autoNext,
                        onCheckedChange = { v -> scope.launch { SL.prefs.setAutoNext(v) } },
                        colors = SwitchDefaults.colors(checkedTrackColor = Accent),
                    )
                }
            }
        }

        SettingsPage.Quality -> {
            if (qualityOnly) SheetTitle("Quality") else SheetBack("Quality") { page = SettingsPage.Main }
            Text(
                "Auto picks 480p and drops lower on a slow connection.",
                color = TextDim,
                style = MaterialTheme.typography.bodySmall,
                modifier = Modifier.padding(horizontal = 20.dp, vertical = 4.dp),
            )
            (listOf("Auto") + controller.qualities.filter { it != "Auto" && it != "Original" }.reversed() + controller.qualities.filter { it == "Original" }).forEach { q ->
                val label = when (q) {
                    "Auto" -> "Auto (recommended)"
                    "1080p" -> "1080p  Full HD"
                    "720p" -> "720p  HD"
                    "Original" -> "Original file (largest)"
                    else -> q
                }
                ChoiceRow(label, controller.quality == q) {
                    controller.chooseQuality(q)
                    if (qualityOnly) { onDismiss() } else { page = SettingsPage.Main }
                }
            }
        }
        SettingsPage.Audio -> {
            SheetBack("Audio / Dub") { page = SettingsPage.Main }
            if (audio.isEmpty()) {
                SheetNote("No audio tracks found yet. Wait for the video to start.")
            } else {
                if (audio.size == 1) SheetNote("This video has one audio track. Videos with more dubs (for example MKV files) show every language here.")
                audio.forEach { opt -> ChoiceRow(opt.label, opt.selected) { controller.select(opt); page = SettingsPage.Main } }
            }
        }

        SettingsPage.Subtitles -> {
            SheetBack("Subtitles") { page = SettingsPage.Main }
            ChoiceRow("Off", subs.none { it.selected }) { controller.subtitlesOff(); page = SettingsPage.Main }
            subs.forEach { opt: TrackOption ->
                ChoiceRow(opt.label, opt.selected) { controller.select(opt); page = SettingsPage.Main }
            }
            HorizontalDivider(color = Line, modifier = Modifier.padding(vertical = 6.dp))
            SheetRow(painterResource(R.drawable.ic_folder), "Load subtitle file", controller.externalSubtitle ?: ".srt, .vtt or .ass from this phone") {
                pickSub.launch(arrayOf("*/*"))
            }
            SheetRow(
                painterResource(R.drawable.ic_tune),
                "Subtitle style",
                "${PlayerLook.sizeLabels[PlayerLook.subSize.coerceIn(0, 3)]}  •  ${PlayerLook.colorLabels[PlayerLook.subColor.coerceIn(0, 2)]}",
            ) { page = SettingsPage.SubStyle }
        }

        SettingsPage.SubStyle -> {
            SheetBack("Subtitle style") { page = SettingsPage.Subtitles }
            StyleLabel("Text size")
            OptionChips(PlayerLook.sizeLabels, PlayerLook.subSize) { i ->
                PlayerLook.subSize = i
                scope.launch { SL.prefs.setSubSize(i) }
            }
            StyleLabel("Text color")
            OptionChips(PlayerLook.colorLabels, PlayerLook.subColor) { i ->
                PlayerLook.subColor = i
                scope.launch { SL.prefs.setSubColor(i) }
            }
            SwitchRow(null, "Dark box behind text", "Easier to read on bright scenes", PlayerLook.subBox) { on ->
                PlayerLook.subBox = on
                scope.launch { SL.prefs.setSubBox(on) }
            }
            // A small preview of how subtitles will look.
            Box(
                Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 18.dp, vertical = 10.dp)
                    .height(64.dp)
                    .clip(RoundedCornerShape(12.dp))
                    .background(Color(0xFF3A4150)),
                contentAlignment = Alignment.Center,
            ) {
                Text(
                    "This is how subtitles look",
                    color = Color(PlayerLook.colorArgb[PlayerLook.subColor.coerceIn(0, 2)]),
                    fontSize = (PlayerLook.sizeSp[PlayerLook.subSize.coerceIn(0, 3)] * 0.8f).sp,
                    fontWeight = FontWeight.Medium,
                    modifier = Modifier
                        .background(if (PlayerLook.subBox) Color.Black.copy(alpha = 0.7f) else Color.Transparent)
                        .padding(horizontal = 6.dp, vertical = 2.dp),
                )
            }
        }

        SettingsPage.Speed -> {
            SheetBack("Playback speed") { page = SettingsPage.Main }
            speeds.forEach { s -> ChoiceRow(speedLabel(s), controller.speed == s) { controller.setSpeed(s); page = SettingsPage.Main } }
        }

        SettingsPage.Sleep -> {
            SheetBack("Sleep timer") { page = SettingsPage.Main }
            SheetNote("The video pauses by itself when the timer runs out.")
            sleepChoices.forEach { (minutes, label) ->
                ChoiceRow(label, controller.sleepMinutes == minutes) {
                    controller.setSleep(minutes)
                    if (minutes != 0) context.toast(if (minutes == -1) "Stops when this video ends" else "Sleep timer: $label")
                    page = SettingsPage.Main
                }
            }
        }

        SettingsPage.Size -> {
            SheetBack("Video size") { page = SettingsPage.Main }
            resizeLabels.forEachIndexed { i, label -> ChoiceRow(label, resizeMode == i) { onResize(i); page = SettingsPage.Main } }
        }
    }
    }
}

@Composable
private fun SheetTitle(text: String) {
    Text(text, color = TextMain, fontSize = 15.sp, fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(horizontal = 18.dp, vertical = 10.dp))
}

@Composable
private fun SheetNote(text: String) {
    Text(text, color = TextDim, fontSize = 12.sp, lineHeight = 16.sp, modifier = Modifier.padding(horizontal = 18.dp, vertical = 4.dp))
}

@Composable
private fun SheetBack(title: String, onBack: () -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .clickable(onClick = onBack)
            .padding(horizontal = 10.dp, vertical = 4.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Icon(
            painterResource(R.drawable.ic_back),
            "Back",
            tint = TextMain,
            modifier = Modifier.size(32.dp).padding(6.dp),
        )
        Spacer(Modifier.width(4.dp))
        Text(title, color = TextMain, fontSize = 15.sp, fontWeight = FontWeight.SemiBold)
    }
}

@Composable
private fun SheetRow(icon: Painter, label: String, value: String, onClick: () -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(horizontal = 18.dp, vertical = 11.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Icon(icon, null, tint = TextMain, modifier = Modifier.size(20.dp))
        Spacer(Modifier.width(14.dp))
        Text(label, color = TextMain, fontSize = 14.sp, modifier = Modifier.weight(1f))
        Text(value, color = TextDim, fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.padding(start = 10.dp).widthIn(max = 150.dp))
        Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, null, tint = TextDim, modifier = Modifier.size(18.dp))
    }
}

@Composable
private fun StyleLabel(text: String) {
    Text(text, color = TextDim, fontSize = 12.sp, fontWeight = FontWeight.Medium, modifier = Modifier.padding(start = 18.dp, end = 18.dp, top = 10.dp, bottom = 6.dp))
}

@Composable
private fun OptionChips(labels: List<String>, selected: Int, onPick: (Int) -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .horizontalScroll(rememberScrollState())
            .padding(horizontal = 18.dp),
    ) {
        labels.forEachIndexed { i, label ->
            val on = i == selected
            Box(
                Modifier
                    .padding(end = 8.dp)
                    .clip(RoundedCornerShape(50))
                    .background(if (on) Accent else Color.Transparent)
                    .border(1.dp, if (on) Accent else Line, RoundedCornerShape(50))
                    .clickable { onPick(i) }
                    .padding(horizontal = 14.dp, vertical = 7.dp),
            ) {
                Text(label, color = if (on) com.rakib.reelix.ui.theme.OnAccent else TextMain, fontSize = 13.sp, fontWeight = if (on) FontWeight.SemiBold else FontWeight.Normal)
            }
        }
    }
}

@Composable
private fun SwitchRow(icon: Painter?, label: String, note: String?, checked: Boolean, onChange: (Boolean) -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .clickable { onChange(!checked) }
            .padding(horizontal = 18.dp, vertical = 6.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (icon != null) {
            Icon(icon, null, tint = TextMain, modifier = Modifier.size(20.dp))
            Spacer(Modifier.width(14.dp))
        }
        Column(Modifier.weight(1f)) {
            Text(label, color = TextMain, fontSize = 14.sp)
            if (note != null) Text(note, color = TextDim, fontSize = 11.sp)
        }
        Switch(checked = checked, onCheckedChange = onChange, colors = SwitchDefaults.colors(checkedTrackColor = Accent))
    }
}

@Composable
private fun ChoiceRow(label: String, selected: Boolean, onClick: () -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(horizontal = 18.dp, vertical = 10.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(Modifier.size(20.dp), contentAlignment = Alignment.Center) {
            if (selected) Icon(Icons.Filled.Check, "Selected", tint = Accent, modifier = Modifier.size(18.dp))
        }
        Spacer(Modifier.width(14.dp))
        Text(label, color = if (selected) TextMain else TextMain.copy(alpha = 0.86f), fontSize = 14.sp, fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal)
    }
}
