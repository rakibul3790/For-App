package com.rakib.reelix.ui.home

import com.rakib.reelix.ui.LocalNavBarSpace
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.ExperimentalFoundationApi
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
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Info
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.Star
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.Color
import androidx.compose.runtime.DisposableEffect
import androidx.core.view.WindowCompat
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import coil.compose.AsyncImage
import com.rakib.reelix.R
import com.rakib.reelix.SL
import com.rakib.reelix.data.KidsMode
import com.rakib.reelix.ui.free.freeHeroItem
import com.rakib.reelix.ui.free.currentFreeTabs
import com.rakib.reelix.data.Remote
import androidx.compose.runtime.snapshotFlow
import kotlinx.coroutines.flow.combine
import com.rakib.reelix.ui.free.freeRowItems
import com.rakib.reelix.ui.theme.OnAccent
import com.rakib.reelix.ui.theme.BrandBrush
import androidx.compose.foundation.Image
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.TextStyle
import com.rakib.reelix.data.Feed
import com.rakib.reelix.data.Feeds
import com.rakib.reelix.data.Genre
import com.rakib.reelix.data.Img
import com.rakib.reelix.data.MediaItem
import com.rakib.reelix.data.SavedItem
import com.rakib.reelix.data.WatchEntry
import com.rakib.reelix.data.friendly
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.common.ContinueCard
import com.rakib.reelix.ui.common.ErrorBox
import com.rakib.reelix.ui.common.MediaRow
import com.rakib.reelix.ui.common.MessageBox
import com.rakib.reelix.ui.common.RowSkeleton
import com.rakib.reelix.ui.common.SectionHeader
import com.rakib.reelix.ui.common.TagPill
import com.rakib.reelix.ui.common.playVideo
import com.rakib.reelix.ui.common.typeLabel
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.AppLook
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.Gold
import com.rakib.reelix.ui.theme.OnHero
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.Surface2
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import kotlinx.coroutines.async
import kotlinx.coroutines.awaitAll
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

/** TMDB genre ids to names, for the hero banner and cards. */
val GenreNames = mapOf(
    28 to "Action", 12 to "Adventure", 16 to "Animation", 35 to "Comedy", 80 to "Crime",
    99 to "Documentary", 18 to "Drama", 10751 to "Family", 14 to "Fantasy", 36 to "History",
    27 to "Horror", 10402 to "Music", 9648 to "Mystery", 10749 to "Romance", 878 to "Sci-Fi",
    10770 to "TV Movie", 53 to "Thriller", 10752 to "War", 37 to "Western",
    10759 to "Action & Adventure", 10762 to "Kids", 10763 to "News", 10764 to "Reality",
    10765 to "Sci-Fi & Fantasy", 10766 to "Soap", 10767 to "Talk", 10768 to "War & Politics",
)

data class TabData(
    val loading: Boolean = true,
    val error: String? = null,
    val hero: List<MediaItem> = emptyList(),
    val rows: List<Pair<Feed, List<MediaItem>>> = emptyList(),
    val genres: List<Genre> = emptyList(),
)

class HomeViewModel : ViewModel() {
    var selected by mutableIntStateOf(0)
        private set
    var hasKey by mutableStateOf(false)
        private set
    val data = mutableStateMapOf<Int, TabData>()
    private var lastKey: String? = null

    init {
        viewModelScope.launch {
            // Studio can turn the TMDB part off for everyone.
            combine(SL.prefs.apiKey, snapshotFlow { Remote.features.tmdb }) { k, allowed -> if (allowed) k else "" }.collect { key ->
                if (lastKey != null && lastKey != key) data.clear()
                lastKey = key
                val had = hasKey
                hasKey = key.isNotBlank()
                if (had != hasKey) selected = 0 // the tabs change, so start again at the first one
                if (hasKey && selected > 0) ensure(selected)
            }
        }
    }

    /** With a TMDB key, 0 is the Free tab and 1 and up are the TMDB tabs. Without one, every tab is a free category. */
    fun select(index: Int) {
        selected = index
        if (hasKey && index > 0) ensure(index)
    }

    fun retry() {
        if (selected == 0 || !hasKey) return
        data.remove(selected)
        ensure(selected)
    }

    private fun ensure(index: Int) {
        val current = data[index]
        if (current != null && (current.loading || current.error == null)) return
        load(index)
    }

    private fun clean(list: List<MediaItem>) =
        list.filter { it.isPlayable && it.posterPath != null }.distinctBy { it.id }

    private fun load(index: Int) {
        val tab = Feeds.tabs[index - 1]
        data[index] = TabData(loading = true)
        viewModelScope.launch {
            val heroJob = async { runCatching { SL.api.page(tab.hero, 1).results } }
            val rowJobs = tab.rows.map { feed -> async { feed to runCatching { SL.api.page(feed, 1).results } } }
            val genreJob = async {
                val t = tab.genreType
                if (t == null) emptyList() else runCatching { SL.api.genres(t) }.getOrDefault(emptyList())
            }
            val hero = heroJob.await()
            val rows = rowJobs.awaitAll()
            val firstError = (listOf(hero.exceptionOrNull()) + rows.map { it.second.exceptionOrNull() }).firstOrNull { it != null }
            val goodRows = rows.mapNotNull { (feed, result) -> result.getOrNull()?.let { feed to clean(it) } }
                .filter { it.second.isNotEmpty() }
            val heroItems = clean(hero.getOrDefault(emptyList())).take(8)
            data[index] = if (goodRows.isEmpty() && heroItems.isEmpty()) {
                TabData(loading = false, error = firstError?.friendly() ?: "Nothing to show right now.")
            } else {
                TabData(loading = false, hero = heroItems, rows = goodRows, genres = genreJob.await())
            }
        }
    }
}

@Composable
fun HomeScreen(nav: Nav, vm: HomeViewModel = viewModel()) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val watchlist by SL.prefs.watchlist.collectAsStateWithLifecycle(emptyList())
    val history by SL.prefs.history.collectAsStateWithLifecycle(emptyList())
    val listState = rememberLazyListState()
    val kids = KidsMode.on
    LaunchedEffect(kids) { if (kids && vm.selected != 0) vm.select(0) }
    // TMDB settings live only in Settings. Without a key, Home shows the free catalog in categories.
    val onFree = kids || !vm.hasKey || vm.selected == 0
    val freeTabList = currentFreeTabs()
    val freeTab = if (!kids && !vm.hasKey) freeTabList.getOrNull(vm.selected) else null
    // Studio removed the open tab: go back to the first one.
    LaunchedEffect(freeTabList.size) { if (!vm.hasKey && vm.selected >= freeTabList.size) vm.select(0) }
    val tab = if (onFree) null else Feeds.tabs.getOrNull(vm.selected - 1)
    val tabData = if (onFree) null else vm.data[vm.selected]
    val tabTitles = when {
        kids -> listOf("For Kids")
        vm.hasKey -> listOf("Free") + Feeds.tabs.map { it.title }
        else -> freeTabList.map { it.title }
    }

    val solidTop by remember {
        derivedStateOf { listState.firstVisibleItemIndex > 0 || listState.firstVisibleItemScrollOffset > 420 }
    }
    val topAlpha by animateFloatAsState(if (solidTop) 0.97f else 0f, label = "top")
    val light = AppLook.palette.light
    val barT = (topAlpha / 0.97f).coerceIn(0f, 1f)
    // Text on the bar: white over the picture, the page's own colors once the bar is solid.
    val barText = lerp(Color.White, TextMain, barT)
    val barDim = lerp(Color.White.copy(alpha = 0.78f), TextDim, barT)
    val homeView = LocalView.current
    LaunchedEffect(solidTop, light) {
        val w = (homeView.context as? android.app.Activity)?.window ?: return@LaunchedEffect
        WindowCompat.getInsetsController(w, homeView).isAppearanceLightStatusBars = light && solidTop
    }
    DisposableEffect(Unit) {
        onDispose {
            val w = (homeView.context as? android.app.Activity)?.window
            if (w != null) WindowCompat.getInsetsController(w, homeView).isAppearanceLightStatusBars = AppLook.palette.light
        }
    }

    Box(
        Modifier
            .fillMaxSize()
            .background(Bg),
    ) {
        LazyColumn(
            state = listState,
            modifier = Modifier.fillMaxSize(),
            contentPadding = PaddingValues(bottom = 28.dp + LocalNavBarSpace.current),
        ) {
            if (onFree) {
                freeHeroItem(freeTab)
            } else item(key = "hero-${vm.selected}") {
                Hero(
                    items = tabData?.hero.orEmpty(),
                    loading = tabData == null || tabData.loading,
                    watchlist = watchlist,
                    onOpen = { nav.details(it.mediaType ?: "movie", it.id) },
                    onToggle = { item ->
                        scope.launch {
                            SL.prefs.toggleWatchlist(
                                SavedItem(item.id, item.mediaType ?: "movie", item.displayTitle, item.posterPath, item.year, item.voteAverage),
                            )
                        }
                    },
                )
            }

            if (onFree) freeRowItems(nav, freeTab, history)

            val genres = tabData?.genres.orEmpty()
            val genreType = tab?.genreType
            if (genres.isNotEmpty() && genreType != null) {
                item(key = "genres-${vm.selected}") {
                    GenreChips(genres) { g ->
                        nav.feed(
                            Feed(g.name, "discover/$genreType", genreType,
                                mapOf("with_genres" to g.id.toString(), "sort_by" to "popularity.desc")),
                        )
                    }
                }
            }

            when {
                onFree -> Unit
                tabData == null || tabData.loading -> items(3) { RowSkeleton() }
                tabData?.error != null -> item(key = "error") {
                    ErrorBox(tabData?.error.orEmpty(), onRetry = vm::retry, modifier = Modifier.height(320.dp))
                }
                else -> items(tabData?.rows.orEmpty(), key = { "${vm.selected}-${it.first.title}-${it.first.key}" }) { (feed, list) ->
                    MediaRow(
                        title = feed.title,
                        items = list,
                        style = feed.style,
                        onOpen = { nav.details(it.mediaType ?: feed.type, it.id) },
                        onSeeAll = { nav.feed(feed) },
                    )
                }
            }

            item(key = "footer") {
                Text(
                    when {
                        !onFree -> "Movie and show data from TMDB. Reelune is not endorsed or certified by TMDB."
                        Remote.config.footer.isNotBlank() -> Remote.config.footer
                        Remote.config.builtInCatalog -> "Free titles are public domain or Creative Commons and stream from Wikimedia Commons."
                        else -> ""
                    },
                    color = TextDim.copy(alpha = 0.6f),
                    style = MaterialTheme.typography.labelSmall,
                    modifier = Modifier.padding(start = 16.dp, end = 16.dp, top = 28.dp),
                )
            }
        }

        // Top bar with logo, actions and category tabs. Fades to solid when scrolling.
        Column(
            Modifier
                .fillMaxWidth()
                .background(
                    // Over the picture the bar is clear with a soft dark shade, in both themes,
                    // and it turns into the page color once the list scrolls.
                    Brush.verticalGradient(
                        if (light) {
                            listOf(lerp(Color.Black.copy(alpha = 0.5f), Bg, barT), Bg.copy(alpha = barT))
                        } else {
                            listOf(Bg.copy(alpha = maxOf(topAlpha, 0.8f)), Bg.copy(alpha = maxOf(topAlpha, 0f)))
                        },
                    ),
                )
                .statusBarsPadding(),
        ) {
            Row(
                Modifier
                    .fillMaxWidth()
                    .height(52.dp)
                    .padding(start = 16.dp, end = 4.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Logo(barText)
                Spacer(Modifier.weight(1f))
                if (Remote.features.search) IconButton(onClick = nav::search) { Icon(Icons.Filled.Search, "Search", tint = barText) }
                IconButton(onClick = nav::settings) { Icon(Icons.Filled.Settings, "Settings", tint = barText) }
            }
            Row(
                Modifier
                    .fillMaxWidth()
                    .horizontalScroll(rememberScrollState())
                    .padding(start = 10.dp, end = 10.dp, bottom = 8.dp),
            ) {
                tabTitles.forEachIndexed { i, title ->
                    val selected = i == vm.selected || (kids && i == 0)
                    Column(
                        Modifier
                            .clip(RoundedCornerShape(8.dp))
                            .clickable { vm.select(i) }
                            .padding(horizontal = 10.dp, vertical = 6.dp),
                        horizontalAlignment = Alignment.CenterHorizontally,
                    ) {
                        Text(
                            title,
                            color = if (selected) barText else barDim,
                            fontSize = if (selected) 17.sp else 15.sp,
                            fontWeight = if (selected) FontWeight.Bold else FontWeight.Medium,
                        )
                        Spacer(Modifier.height(4.dp))
                        Box(
                            Modifier
                                .width(if (selected) 18.dp else 0.dp)
                                .height(3.dp)
                                .clip(RoundedCornerShape(2.dp))
                                .background(Accent),
                        )
                    }
                }
            }
        }
    }
}

@Composable
fun Logo(textColor: Color = TextMain) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Image(painterResource(R.drawable.ic_logo), null, modifier = Modifier.size(30.dp))
        Spacer(Modifier.width(8.dp))
        Text(
            Remote.config.appTitle.ifBlank { "REELUNE" },
            style = TextStyle(color = textColor, fontWeight = FontWeight.Black, fontSize = 20.sp, letterSpacing = 2.sp),
        )
    }
}

@OptIn(ExperimentalFoundationApi::class)
@Composable
private fun Hero(
    items: List<MediaItem>,
    loading: Boolean,
    watchlist: List<SavedItem>,
    onOpen: (MediaItem) -> Unit,
    onToggle: (MediaItem) -> Unit,
) {
    val height = 540.dp
    if (items.isEmpty()) {
        Box(
            Modifier
                .fillMaxWidth()
                .height(if (loading) height else 140.dp)
                .background(if (loading) Surface1 else Bg),
        )
        return
    }
    val pager = rememberPagerState(pageCount = { items.size })
    LaunchedEffect(pager, items.size) {
        while (true) {
            delay(5500)
            if (!pager.isScrollInProgress && items.isNotEmpty()) {
                pager.animateScrollToPage((pager.currentPage + 1) % items.size)
            }
        }
    }
    Box(
        Modifier
            .fillMaxWidth()
            .height(height),
    ) {
        HorizontalPager(state = pager, modifier = Modifier.fillMaxSize()) { page ->
            val item = items[page]
            val saved = watchlist.any { it.id == item.id && it.type == (item.mediaType ?: "movie") }
            Box(
                Modifier
                    .fillMaxSize()
                    .clickable { onOpen(item) },
            ) {
                AsyncImage(
                    model = Img.posterLarge(item.posterPath),
                    contentDescription = item.displayTitle,
                    contentScale = ContentScale.Crop,
                    modifier = Modifier.fillMaxSize(),
                )
                Box(
                    Modifier
                        .fillMaxSize()
                        .background(
                            Brush.verticalGradient(
                                0f to (if (AppLook.palette.light) Color.Black.copy(alpha = 0.35f) else Bg.copy(alpha = 0.55f)),
                                0.22f to Color.Transparent,
                                0.55f to Color.Transparent,
                                0.82f to Bg.copy(alpha = 0.85f),
                                1f to Bg,
                            ),
                        ),
                )
                Column(
                    Modifier
                        .align(Alignment.BottomCenter)
                        .fillMaxWidth()
                        .padding(start = 20.dp, end = 20.dp, bottom = 34.dp),
                    horizontalAlignment = Alignment.CenterHorizontally,
                ) {
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.CenterVertically) {
                        TagPill(typeLabel(item))
                        if (item.voteAverage > 0) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Icon(Icons.Filled.Star, null, tint = Gold, modifier = Modifier.size(14.dp))
                                Spacer(Modifier.width(2.dp))
                                Text(String.format(java.util.Locale.US, "%.1f", item.voteAverage), color = OnHero, fontSize = 13.sp, fontWeight = FontWeight.Bold)
                            }
                        }
                        if (item.year.isNotBlank()) Text(item.year, color = OnHero.copy(alpha = 0.85f), fontSize = 13.sp)
                    }
                    Spacer(Modifier.height(8.dp))
                    Text(
                        item.displayTitle,
                        color = OnHero,
                        style = MaterialTheme.typography.headlineLarge,
                        maxLines = 2,
                        overflow = TextOverflow.Ellipsis,
                        textAlign = androidx.compose.ui.text.style.TextAlign.Center,
                    )
                    val genres = item.genreIds.mapNotNull { GenreNames[it] }.take(3)
                    if (genres.isNotEmpty()) {
                        Spacer(Modifier.height(6.dp))
                        Text(genres.joinToString("  •  "), color = OnHero.copy(alpha = 0.8f), fontSize = 13.sp)
                    }
                    Spacer(Modifier.height(16.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                        OutlinedButton(
                            onClick = { onToggle(item) },
                            border = androidx.compose.foundation.BorderStroke(1.dp, Color.White.copy(alpha = 0.5f)),
                            colors = ButtonDefaults.outlinedButtonColors(containerColor = Color.Black.copy(alpha = 0.35f), contentColor = Color.White),
                        ) {
                            Icon(if (saved) Icons.Filled.Check else Icons.Filled.Add, null, modifier = Modifier.size(18.dp))
                            Spacer(Modifier.width(6.dp))
                            Text(if (saved) "In My List" else "My List")
                        }
                        Button(
                            onClick = { onOpen(item) },
                            colors = ButtonDefaults.buttonColors(containerColor = Accent, contentColor = OnAccent),
                        ) {
                            Icon(Icons.Filled.Info, null, modifier = Modifier.size(18.dp))
                            Spacer(Modifier.width(6.dp))
                            Text("Details")
                        }
                    }
                }
            }
        }
        Row(
            Modifier
                .align(Alignment.BottomCenter)
                .padding(bottom = 14.dp),
            horizontalArrangement = Arrangement.spacedBy(5.dp),
        ) {
            repeat(items.size) { i ->
                val active = pager.currentPage == i
                Box(
                    Modifier
                        .height(5.dp)
                        .width(if (active) 18.dp else 5.dp)
                        .clip(CircleShape)
                        .background(if (active) Accent else Color.White.copy(alpha = 0.35f)),
                )
            }
        }
    }
}

@Composable
private fun GenreChips(genres: List<Genre>, onClick: (Genre) -> Unit) {
    LazyRow(
        contentPadding = PaddingValues(horizontal = 16.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
        modifier = Modifier.padding(top = 4.dp),
    ) {
        itemsIndexed(genres, key = { _, g -> g.id }) { _, g ->
            Text(
                g.name,
                color = TextMain,
                style = MaterialTheme.typography.labelLarge,
                modifier = Modifier
                    .clip(RoundedCornerShape(50))
                    .background(Surface2)
                    .clickable { onClick(g) }
                    .padding(horizontal = 14.dp, vertical = 8.dp),
            )
        }
    }
}

