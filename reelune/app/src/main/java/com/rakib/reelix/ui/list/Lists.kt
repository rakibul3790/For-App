package com.rakib.reelix.ui.list

import com.rakib.reelix.ui.LocalNavBarSpace
import android.text.format.DateUtils
import androidx.compose.foundation.background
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
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.GridItemSpan
import androidx.compose.foundation.lazy.grid.LazyGridScope
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.grid.rememberLazyGridState
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.DateRange
import androidx.compose.material.icons.filled.Favorite
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.runtime.snapshotFlow
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import coil.compose.AsyncImage
import com.rakib.reelix.SL
import com.rakib.reelix.data.Feed
import com.rakib.reelix.data.Img
import com.rakib.reelix.data.MediaItem
import com.rakib.reelix.data.friendly
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.common.BackTopBar
import com.rakib.reelix.ui.common.ErrorBox
import com.rakib.reelix.ui.common.LoadingBox
import com.rakib.reelix.ui.common.MessageBox
import com.rakib.reelix.ui.common.PosterCard
import com.rakib.reelix.ui.common.formatTime
import com.rakib.reelix.ui.common.playVideo
import com.rakib.reelix.ui.common.typeLabel
import com.rakib.reelix.ui.theme.AccentInk
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.Surface2
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.launch

/** Loads a feed page by page for an endless grid. */
class PagedFeedViewModel : ViewModel() {
    val items = mutableStateListOf<MediaItem>()
    var loading by mutableStateOf(false)
        private set
    var error by mutableStateOf<String?>(null)
        private set
    var endReached by mutableStateOf(false)
        private set
    private var feed: Feed? = null
    private var page = 0
    private var generation = 0

    fun setFeed(newFeed: Feed) {
        if (feed == newFeed) return
        feed = newFeed
        generation++
        items.clear()
        page = 0
        endReached = false
        error = null
        loading = false
        loadMore()
    }

    fun retry() {
        error = null
        loadMore()
    }

    fun loadMore() {
        val f = feed ?: return
        if (loading || endReached || error != null) return
        loading = true
        val gen = generation
        viewModelScope.launch {
            try {
                val result = SL.api.page(f, page + 1)
                if (gen != generation) return@launch
                page = result.page
                if (page >= minOf(result.totalPages, 500) || result.results.isEmpty()) endReached = true
                val seen = items.map { it.id }.toHashSet()
                items.addAll(result.results.filter { it.isPlayable && it.id !in seen })
            } catch (e: CancellationException) {
                throw e
            } catch (e: Exception) {
                if (gen == generation) error = e.friendly()
            } finally {
                if (gen == generation) loading = false
            }
        }
    }
}

/** Endless poster grid for a [PagedFeedViewModel]. */
@Composable
fun PagedGrid(
    vm: PagedFeedViewModel,
    onOpen: (MediaItem) -> Unit,
    modifier: Modifier = Modifier,
    emptyText: String = "No titles match.",
) {
    val state = rememberLazyGridState()
    LaunchedEffect(state, vm) {
        snapshotFlow {
            val info = state.layoutInfo
            (info.visibleItemsInfo.lastOrNull()?.index ?: -1) to info.totalItemsCount
        }.collect { (last, total) ->
            if (total > 0 && last >= total - 9) vm.loadMore()
        }
    }
    val error = vm.error
    Box(modifier.fillMaxSize()) {
        when {
            vm.items.isEmpty() && vm.loading -> LoadingBox()
            vm.items.isEmpty() && error != null -> ErrorBox(error, vm::retry)
            vm.items.isEmpty() && vm.endReached -> MessageBox("Nothing here", emptyText)
            else -> LazyVerticalGrid(
                columns = GridCells.Adaptive(106.dp),
                state = state,
                contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 16.dp, bottom = 16.dp + LocalNavBarSpace.current),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp),
                modifier = Modifier.fillMaxSize(),
            ) {
                items(vm.items, key = { it.id }) { item ->
                    PosterCard(
                        title = item.displayTitle,
                        posterUrl = Img.poster(item.posterPath),
                        rating = item.voteAverage,
                        width = null,
                        subtitle = listOf(item.year, typeLabel(item)).filter { it.isNotBlank() }.joinToString(" • "),
                    ) { onOpen(item) }
                }
                gridFooter(vm)
            }
        }
    }
}

private fun LazyGridScope.gridFooter(vm: PagedFeedViewModel) {
    item(span = { GridItemSpan(maxLineSpan) }, key = "footer") {
        Box(
            Modifier
                .fillMaxWidth()
                .padding(vertical = 16.dp)
                .navigationBarsPadding(),
            contentAlignment = Alignment.Center,
        ) {
            when {
                vm.loading -> CircularProgressIndicator(color = Accent, strokeWidth = 2.dp, modifier = Modifier.size(26.dp))
                vm.error != null -> TextButton(onClick = vm::retry) { Text("Couldn't load more. Tap to retry", color = AccentInk) }
                vm.endReached -> Text("You've reached the end", color = TextDim, style = MaterialTheme.typography.labelMedium)
            }
        }
    }
}

// ---------------- See all ----------------

@Composable
fun FeedListScreen(nav: Nav, feed: Feed, vm: PagedFeedViewModel = viewModel()) {
    LaunchedEffect(feed) { vm.setFeed(feed) }
    Column(
        Modifier
            .fillMaxSize()
            .background(Bg),
    ) {
        BackTopBar(feed.title, nav::back)
        PagedGrid(vm, onOpen = { nav.details(it.mediaType ?: feed.type, it.id) })
    }
}

// ---------------- My List ----------------

@Composable
fun WatchlistScreen(nav: Nav) {
    val all by SL.prefs.watchlist.collectAsStateWithLifecycle(emptyList())
    var filter by rememberSaveable { mutableIntStateOf(0) }
    val shown = when (filter) {
        1 -> all.filter { it.type == "movie" }
        2 -> all.filter { it.type == "tv" }
        else -> all
    }
    Column(
        Modifier
            .fillMaxSize()
            .background(Bg),
    ) {
        BackTopBar("My List", nav::back)
        FilterChips(listOf("All (${all.size})", "Movies", "Series"), filter) { filter = it }
        if (shown.isEmpty()) {
            MessageBox(
                "Your list is empty",
                "Tap \"My List\" on any movie or series to save it here.",
                icon = Icons.Filled.Favorite,
            )
        } else {
            LazyVerticalGrid(
                columns = GridCells.Adaptive(106.dp),
                contentPadding = PaddingValues(16.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp),
                modifier = Modifier.fillMaxSize(),
            ) {
                items(shown, key = { "${it.type}-${it.id}" }) { s ->
                    PosterCard(
                        title = s.title,
                        posterUrl = Img.poster(s.posterPath),
                        rating = s.rating,
                        width = null,
                        subtitle = listOf(s.year, if (s.type == "tv") "Series" else "Movie").filter { it.isNotBlank() }.joinToString(" • "),
                    ) { nav.details(s.type, s.id) }
                }
            }
        }
    }
}

@Composable
fun FilterChips(labels: List<String>, selected: Int, onSelect: (Int) -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .padding(horizontal = 16.dp, vertical = 6.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        labels.forEachIndexed { i, label ->
            val on = i == selected
            Text(
                label,
                color = if (on) com.rakib.reelix.ui.theme.OnAccent else TextMain,
                style = MaterialTheme.typography.labelLarge,
                modifier = Modifier
                    .clip(RoundedCornerShape(50))
                    .background(if (on) Accent else Surface2)
                    .clickable { onSelect(i) }
                    .padding(horizontal = 14.dp, vertical = 8.dp),
            )
        }
    }
}

// ---------------- History ----------------

@Composable
fun HistoryScreen(nav: Nav) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val watched by SL.prefs.history.collectAsStateWithLifecycle(emptyList())
    val viewed by SL.prefs.recentlyViewed.collectAsStateWithLifecycle(emptyList())
    var tab by rememberSaveable { mutableIntStateOf(0) }

    Column(
        Modifier
            .fillMaxSize()
            .background(Bg),
    ) {
        BackTopBar("Watch History", nav::back) {
            val empty = if (tab == 0) watched.isEmpty() else viewed.isEmpty()
            if (!empty) {
                TextButton(onClick = {
                    scope.launch { if (tab == 0) SL.prefs.clearHistory() else SL.prefs.clearViewed() }
                }) { Text("Clear all", color = AccentInk) }
            }
        }
        FilterChips(listOf("Watched", "Recently Viewed"), tab) { tab = it }

        if (tab == 0) {
            if (watched.isEmpty()) {
                MessageBox("Nothing watched yet", "Videos you play in Reelune show up here, so you can carry on where you stopped.", icon = Icons.Filled.DateRange)
            } else {
                LazyColumn(
                    contentPadding = PaddingValues(16.dp),
                    verticalArrangement = Arrangement.spacedBy(14.dp),
                    modifier = Modifier.fillMaxSize(),
                ) {
                    items(watched, key = { it.key }) { e ->
                        Row(
                            Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(10.dp))
                                .clickable { context.playVideo(e.key, e.title, e.subtitle, e.image, e.tmdbType, e.tmdbId) },
                            verticalAlignment = Alignment.CenterVertically,
                        ) {
                            Box(
                                Modifier
                                    .width(140.dp)
                                    .aspectRatio(16f / 9f)
                                    .clip(RoundedCornerShape(8.dp))
                                    .background(Surface2),
                            ) {
                                if (e.image != null) {
                                    AsyncImage(e.image, e.title, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
                                }
                                LinearProgressIndicator(
                                    progress = { e.progress },
                                    color = Accent,
                                    trackColor = Color.White.copy(alpha = 0.25f),
                                    modifier = Modifier
                                        .align(Alignment.BottomCenter)
                                        .fillMaxWidth()
                                        .height(3.dp),
                                )
                            }
                            Spacer(Modifier.width(12.dp))
                            Column(Modifier.weight(1f)) {
                                Text(e.title, color = TextMain, style = MaterialTheme.typography.titleSmall, maxLines = 2, overflow = TextOverflow.Ellipsis)
                                if (e.subtitle.isNotBlank()) Text(e.subtitle, color = TextDim, style = MaterialTheme.typography.labelMedium, maxLines = 1)
                                Spacer(Modifier.height(4.dp))
                                val status = if (e.duration > 0 && !e.unfinished && e.position > 0) "Finished"
                                else "${formatTime(e.position)} of ${formatTime(e.duration)}"
                                Text(
                                    "$status • ${DateUtils.getRelativeTimeSpanString(e.updatedAt)}",
                                    color = TextDim,
                                    style = MaterialTheme.typography.labelSmall,
                                )
                            }
                            IconButton(onClick = { scope.launch { SL.prefs.removeHistory(e.key) } }) {
                                Icon(Icons.Filled.Close, "Remove", tint = TextDim)
                            }
                        }
                    }
                }
            }
        } else {
            if (viewed.isEmpty()) {
                MessageBox("No titles yet", "Movies and series you open show up here.", icon = Icons.Filled.DateRange)
            } else {
                LazyVerticalGrid(
                    columns = GridCells.Adaptive(106.dp),
                    contentPadding = PaddingValues(16.dp),
                    horizontalArrangement = Arrangement.spacedBy(12.dp),
                    verticalArrangement = Arrangement.spacedBy(16.dp),
                    modifier = Modifier
                        .fillMaxSize()
                        .background(Surface1.copy(alpha = 0f)),
                ) {
                    items(viewed, key = { "${it.type}-${it.id}" }) { s ->
                        PosterCard(
                            title = s.title,
                            posterUrl = Img.poster(s.posterPath),
                            rating = s.rating,
                            width = null,
                            subtitle = s.year,
                        ) { nav.details(s.type, s.id) }
                    }
                }
            }
        }
    }
}
