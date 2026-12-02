package com.rakib.reelix.ui.shorts

import android.net.Uri
import android.view.ViewGroup
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.pager.VerticalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Share
import androidx.compose.material.icons.filled.ThumbUp
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.painter.Painter
import androidx.compose.ui.graphics.vector.rememberVectorPainter
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.viewinterop.AndroidView
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.media3.common.C
import androidx.media3.common.MediaItem
import androidx.media3.common.PlaybackException
import androidx.media3.common.Player
import androidx.media3.exoplayer.ExoPlayer
import androidx.media3.ui.AspectRatioFrameLayout
import androidx.media3.ui.PlayerView
import coil.compose.AsyncImage
import com.rakib.reelix.R
import com.rakib.reelix.SL
import com.rakib.reelix.data.Commons
import com.rakib.reelix.player.reeluneExoBuilder
import com.rakib.reelix.data.FreeCatalog
import com.rakib.reelix.data.FreeKind
import com.rakib.reelix.data.FreeTitle
import com.rakib.reelix.data.Img
import com.rakib.reelix.player.Playback
import com.rakib.reelix.ui.common.shareText
import com.rakib.reelix.ui.theme.Accent
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

/** A full-screen vertical feed of short free videos. Swipe up for the next one. */
@Composable
fun ShortsScreen() {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val shorts = remember { FreeCatalog.of(FreeKind.Short) }
    val pager = rememberPagerState { shorts.size }
    val liked by SL.prefs.liked.collectAsStateWithLifecycle(emptyList())
    val lifecycleOwner = LocalLifecycleOwner.current

    val exo = remember {
        reeluneExoBuilder(context.applicationContext).build().apply {
            repeatMode = Player.REPEAT_MODE_ONE
            playWhenReady = true
        }
    }
    var playing by remember { mutableStateOf(true) }
    var buffering by remember { mutableStateOf(true) }
    var progress by remember { mutableFloatStateOf(0f) }
    var userPaused by remember { mutableStateOf(false) }
    var muted by remember { mutableStateOf(false) }
    var sourceIndex by remember { mutableStateOf(0) }
    var failed by remember { mutableStateOf(false) }

    fun load(title: FreeTitle, index: Int) {
        val sources = Commons.ordered(title.sourcesFor(0), "Auto", dataSaver = true)
        val url = sources.getOrNull(index)?.url ?: return
        exo.setMediaItem(MediaItem.fromUri(Uri.parse(url)))
        exo.prepare()
        exo.playWhenReady = !userPaused
    }

    DisposableEffect(Unit) {
        val listener = object : Player.Listener {
            override fun onIsPlayingChanged(isPlaying: Boolean) {
                playing = isPlaying
            }

            override fun onPlaybackStateChanged(state: Int) {
                buffering = state == Player.STATE_BUFFERING || state == Player.STATE_IDLE
            }

            override fun onPlayerError(error: PlaybackException) {
                val title = shorts.getOrNull(pager.currentPage) ?: return
                val next = sourceIndex + 1
                if (next < title.sourcesFor(0).size) {
                    sourceIndex = next
                    load(title, next)
                } else {
                    failed = true
                }
            }
        }
        exo.addListener(listener)
        onDispose {
            exo.removeListener(listener)
            exo.release()
        }
    }

    DisposableEffect(lifecycleOwner) {
        val observer = LifecycleEventObserver { _, event ->
            when (event) {
                Lifecycle.Event.ON_STOP -> exo.pause()
                Lifecycle.Event.ON_START -> if (!userPaused) exo.play()
                else -> Unit
            }
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
    }

    LaunchedEffect(pager.settledPage) {
        val title = shorts.getOrNull(pager.settledPage) ?: return@LaunchedEffect
        userPaused = false
        failed = false
        sourceIndex = 0
        progress = 0f
        load(title, 0)
    }

    LaunchedEffect(Unit) {
        while (true) {
            val d = exo.duration
            progress = if (d != C.TIME_UNSET && d > 0) (exo.currentPosition.toFloat() / d).coerceIn(0f, 1f) else 0f
            delay(200)
        }
    }

    LaunchedEffect(muted) { exo.volume = if (muted) 0f else 1f }

    Box(
        Modifier
            .fillMaxSize()
            .background(Color.Black),
    ) {
        VerticalPager(
            state = pager,
            modifier = Modifier.fillMaxSize(),
            key = { shorts[it].id },
        ) { page ->
            val t = shorts[page]
            val active = page == pager.settledPage
            Box(
                Modifier
                    .fillMaxSize()
                    .pointerInput(active) {
                        detectTapGestures(
                            onTap = {
                                if (!active) return@detectTapGestures
                                if (exo.isPlaying) {
                                    userPaused = true
                                    exo.pause()
                                } else {
                                    userPaused = false
                                    exo.play()
                                }
                            },
                            onDoubleTap = {
                                scope.launch { if (com.rakib.reelix.data.FreeCatalog.keyFor(t, 0) !in liked) SL.prefs.toggleLike(com.rakib.reelix.data.FreeCatalog.keyFor(t, 0)) }
                            },
                        )
                    },
            ) {
                AsyncImage(
                    t.wideImage,
                    t.title,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier.fillMaxSize(),
                )
                if (active) {
                    AndroidView(
                        factory = { ctx ->
                            PlayerView(ctx).apply {
                                layoutParams = ViewGroup.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
                                useController = false
                                resizeMode = AspectRatioFrameLayout.RESIZE_MODE_ZOOM
                                setShutterBackgroundColor(android.graphics.Color.TRANSPARENT)
                                keepScreenOn = true
                                this.player = exo
                            }
                        },
                        modifier = Modifier.fillMaxSize(),
                    )
                }

                // shade for text
                Box(
                    Modifier
                        .fillMaxSize()
                        .background(
                            Brush.verticalGradient(
                                0f to Color.Black.copy(alpha = 0.35f),
                                0.18f to Color.Transparent,
                                0.62f to Color.Transparent,
                                1f to Color.Black.copy(alpha = 0.78f),
                            ),
                        ),
                )

                if (active && buffering && !failed) {
                    CircularProgressIndicator(color = Color.White, strokeWidth = 3.dp, modifier = Modifier.align(Alignment.Center).size(42.dp))
                }
                if (active && !playing && userPaused) {
                    Box(
                        Modifier
                            .align(Alignment.Center)
                            .size(72.dp)
                            .clip(CircleShape)
                            .background(Color.Black.copy(alpha = 0.45f)),
                        contentAlignment = Alignment.Center,
                    ) {
                        Icon(painterResource(R.drawable.ic_play), "Play", tint = Color.White, modifier = Modifier.size(44.dp))
                    }
                }
                if (active && failed) {
                    Text(
                        "This clip can't load right now. Swipe for the next one.",
                        color = Color.White,
                        modifier = Modifier.align(Alignment.Center).padding(32.dp),
                    )
                }

                // right side actions
                val key = com.rakib.reelix.data.FreeCatalog.keyFor(t, 0)
                val isLiked = key in liked
                Column(
                    Modifier
                        .align(Alignment.BottomEnd)
                        .padding(end = 10.dp, bottom = 36.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                    verticalArrangement = Arrangement.spacedBy(18.dp),
                ) {
                    SideAction(rememberVectorPainter(Icons.Filled.ThumbUp), if (isLiked) "Liked" else "Like", isLiked) {
                        scope.launch { SL.prefs.toggleLike(key) }
                    }
                    SideAction(painterResource(R.drawable.ic_comment), "Comments", false) { Playback.playFree(t) }
                    SideAction(rememberVectorPainter(Icons.Filled.Share), "Share", false) {
                        context.shareText("Watch \"${t.title}\" free: ${com.rakib.reelix.data.FreeCatalog.shareLink(t, 0)}")
                    }
                    SideAction(painterResource(if (muted) R.drawable.ic_volume_off else R.drawable.ic_volume), if (muted) "Muted" else "Sound", muted) {
                        muted = !muted
                    }
                }

                // bottom info
                Column(
                    Modifier
                        .align(Alignment.BottomStart)
                        .fillMaxWidth()
                        .padding(start = 16.dp, end = 84.dp, bottom = 22.dp),
                ) {
                    Text(t.title, color = Color.White, fontWeight = FontWeight.Bold, fontSize = 17.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    Spacer(Modifier.height(4.dp))
                    Text(t.about, color = Color.White.copy(alpha = 0.88f), fontSize = 13.sp, maxLines = 2, overflow = TextOverflow.Ellipsis)
                    Spacer(Modifier.height(8.dp))
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(
                            t.license,
                            color = Color.White,
                            fontSize = 11.sp,
                            modifier = Modifier
                                .clip(RoundedCornerShape(6.dp))
                                .background(Color.White.copy(alpha = 0.18f))
                                .padding(horizontal = 8.dp, vertical = 3.dp),
                        )
                        Spacer(Modifier.width(8.dp))
                        Text(
                            "Watch on the full page",
                            color = Accent,
                            fontSize = 12.sp,
                            fontWeight = FontWeight.SemiBold,
                            modifier = Modifier
                                .clip(RoundedCornerShape(6.dp))
                                .clickable { Playback.playFree(t) }
                                .padding(horizontal = 6.dp, vertical = 3.dp),
                        )
                    }
                }

                if (active) {
                    LinearProgressIndicator(
                        progress = { progress },
                        color = Color.White,
                        trackColor = Color.White.copy(alpha = 0.2f),
                        modifier = Modifier
                            .align(Alignment.BottomCenter)
                            .fillMaxWidth()
                            .height(2.dp),
                    )
                }
            }
        }

        // header
        Row(
            Modifier
                .fillMaxWidth()
                .statusBarsPadding()
                .padding(horizontal = 16.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text("Shorts", color = Color.White, fontWeight = FontWeight.Black, fontSize = 22.sp)
            Spacer(Modifier.weight(1f))
            Text("${pager.currentPage + 1} / ${shorts.size}", color = Color.White.copy(alpha = 0.7f), fontSize = 13.sp)
        }
    }
}

@Composable
private fun SideAction(icon: Painter, label: String, active: Boolean, onClick: () -> Unit) {
    Column(
        Modifier
            .clip(RoundedCornerShape(12.dp))
            .clickable(onClick = onClick)
            .padding(4.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Box(
            Modifier
                .size(46.dp)
                .clip(CircleShape)
                .background(Color.Black.copy(alpha = 0.35f)),
            contentAlignment = Alignment.Center,
        ) {
            Icon(icon, label, tint = if (active) Accent else Color.White, modifier = Modifier.size(24.dp))
        }
        Spacer(Modifier.height(4.dp))
        Text(label, color = Color.White, fontSize = 11.sp, fontWeight = FontWeight.Medium)
    }
}
