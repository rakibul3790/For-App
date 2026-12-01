package com.rakib.reelix.ui.search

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
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Clear
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.DateRange
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.TextField
import androidx.compose.material3.TextFieldDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import com.rakib.reelix.SL
import com.rakib.reelix.data.KidsMode
import com.rakib.reelix.data.Img
import com.rakib.reelix.data.MediaItem
import com.rakib.reelix.data.friendly
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.common.ErrorBox
import com.rakib.reelix.ui.common.LoadingBox
import com.rakib.reelix.ui.common.MessageBox
import com.rakib.reelix.ui.common.PosterCard
import com.rakib.reelix.ui.common.PosterImage
import com.rakib.reelix.ui.common.SectionHeader
import com.rakib.reelix.ui.common.typeLabel
import com.rakib.reelix.ui.list.FilterChips
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.Gold
import com.rakib.reelix.ui.theme.Surface2
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch

class SearchViewModel : ViewModel() {
    var query by mutableStateOf("")
        private set
    var results by mutableStateOf<List<MediaItem>>(emptyList())
        private set
    var loading by mutableStateOf(false)
        private set
    var error by mutableStateOf<String?>(null)
        private set
    var trending by mutableStateOf<List<MediaItem>>(emptyList())
        private set
    var searched by mutableStateOf(false)
        private set
    private var job: Job? = null

    init {
        viewModelScope.launch {
            runCatching { SL.api.trendingToday().results.filter(::kidsOk) }
                .onSuccess { list -> trending = list.filter { it.isPlayable }.distinctBy { it.id }.take(10) }
        }
    }

    fun onQuery(q: String, instant: Boolean = false) {
        query = q
        job?.cancel()
        if (q.isBlank()) {
            results = emptyList()
            loading = false
            error = null
            searched = false
            return
        }
        job = viewModelScope.launch {
            if (!instant) delay(450)
            loading = true
            error = null
            try {
                val found = SL.api.search(q.trim()).results
                results = found.filter { it.isPlayable }.distinctBy { it.id }
                searched = true
            } catch (e: CancellationException) {
                throw e
            } catch (e: Exception) {
                error = e.friendly()
            } finally {
                loading = false
            }
        }
    }

    fun retry() = onQuery(query, instant = true)
}

@Composable
fun SearchScreen(nav: Nav, vm: SearchViewModel = viewModel()) {
    val scope = rememberCoroutineScope()
    val keyboard = LocalSoftwareKeyboardController.current
    val focus = remember { FocusRequester() }
    val recent by SL.prefs.recentSearches.collectAsStateWithLifecycle(emptyList())
    var filter by remember { mutableIntStateOf(0) }

    LaunchedEffect(Unit) { if (vm.query.isEmpty()) runCatching { focus.requestFocus() } }

    fun submit(q: String) {
        if (q.isBlank()) return
        keyboard?.hide()
        scope.launch { SL.prefs.addSearch(q) }
        vm.onQuery(q, instant = true)
    }

    Column(
        Modifier
            .fillMaxSize()
            .background(Bg)
            .statusBarsPadding(),
    ) {
        Row(
            Modifier
                .fillMaxWidth()
                .padding(start = 4.dp, end = 12.dp, top = 6.dp, bottom = 6.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            IconButton(onClick = nav::back) { Icon(Icons.AutoMirrored.Filled.ArrowBack, "Back", tint = TextMain) }
            TextField(
                value = vm.query,
                onValueChange = { vm.onQuery(it) },
                placeholder = { Text("Search movies, series, anime", color = TextDim) },
                leadingIcon = { Icon(Icons.Filled.Search, null, tint = TextDim) },
                trailingIcon = {
                    if (vm.query.isNotEmpty()) {
                        IconButton(onClick = { vm.onQuery("") }) { Icon(Icons.Filled.Clear, "Clear", tint = TextDim) }
                    }
                },
                singleLine = true,
                keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
                keyboardActions = KeyboardActions(onSearch = { submit(vm.query) }),
                shape = RoundedCornerShape(14.dp),
                colors = TextFieldDefaults.colors(
                    focusedContainerColor = Surface2,
                    unfocusedContainerColor = Surface2,
                    focusedIndicatorColor = Color.Transparent,
                    unfocusedIndicatorColor = Color.Transparent,
                    cursorColor = Accent,
                    focusedTextColor = TextMain,
                    unfocusedTextColor = TextMain,
                ),
                modifier = Modifier
                    .weight(1f)
                    .focusRequester(focus),
            )
        }

        if (vm.query.isBlank()) {
            SearchHome(
                recent = recent,
                trending = vm.trending,
                onRecent = { submit(it) },
                onRemoveRecent = { q -> scope.launch { SL.prefs.removeSearch(q) } },
                onClearRecent = { scope.launch { SL.prefs.clearSearches() } },
                onOpen = { nav.details(it.mediaType ?: "movie", it.id) },
            )
            return@Column
        }

        val shown = when (filter) {
            1 -> vm.results.filter { it.mediaType == "movie" && !it.isAnime }
            2 -> vm.results.filter { it.mediaType == "tv" && !it.isAnime }
            3 -> vm.results.filter { it.isAnime }
            else -> vm.results
        }.filter(::kidsOk)
        FilterChips(listOf("All", "Movies", "TV Shows", "Anime"), filter) { filter = it }

        val error = vm.error
        when {
            vm.loading && vm.results.isEmpty() -> LoadingBox()
            error != null -> ErrorBox(error, vm::retry)
            vm.searched && shown.isEmpty() -> MessageBox(
                "No results",
                "Nothing found for \"${vm.query}\". Check the spelling or try another name.",
                icon = Icons.Filled.Search,
            )
            else -> LazyVerticalGrid(
                columns = GridCells.Adaptive(106.dp),
                contentPadding = PaddingValues(16.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
                verticalArrangement = Arrangement.spacedBy(16.dp),
                modifier = Modifier.fillMaxSize(),
            ) {
                items(shown, key = { "${it.mediaType}-${it.id}" }) { item ->
                    PosterCard(
                        title = item.displayTitle,
                        posterUrl = Img.poster(item.posterPath),
                        rating = item.voteAverage,
                        width = null,
                        subtitle = listOf(item.year, typeLabel(item)).filter { it.isNotBlank() }.joinToString(" • "),
                    ) {
                        scope.launch { SL.prefs.addSearch(vm.query) }
                        nav.details(item.mediaType ?: "movie", item.id)
                    }
                }
            }
        }
    }
}

@Composable
private fun SearchHome(
    recent: List<String>,
    trending: List<MediaItem>,
    onRecent: (String) -> Unit,
    onRemoveRecent: (String) -> Unit,
    onClearRecent: () -> Unit,
    onOpen: (MediaItem) -> Unit,
) {
    LazyColumn(Modifier.fillMaxSize(), contentPadding = PaddingValues(bottom = 24.dp)) {
        if (recent.isNotEmpty()) {
            item(key = "recent-head") {
                Row(
                    Modifier
                        .fillMaxWidth()
                        .padding(start = 16.dp, end = 8.dp, top = 12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text("Recent Searches", style = MaterialTheme.typography.titleMedium, color = TextMain, modifier = Modifier.weight(1f))
                    TextButton(onClick = onClearRecent) { Text("Clear", color = TextDim) }
                }
            }
            itemsIndexed(recent.take(8), key = { _, q -> "r-$q" }) { _, q ->
                Row(
                    Modifier
                        .fillMaxWidth()
                        .clickable { onRecent(q) }
                        .padding(start = 16.dp, end = 4.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Icon(Icons.Filled.DateRange, null, tint = TextDim, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(12.dp))
                    Text(q, color = TextMain, modifier = Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                    IconButton(onClick = { onRemoveRecent(q) }) { Icon(Icons.Filled.Close, "Remove", tint = TextDim, modifier = Modifier.size(18.dp)) }
                }
            }
        }
        if (trending.isNotEmpty()) {
            item(key = "trend-head") { SectionHeader("Trending Searches") }
            itemsIndexed(trending, key = { _, m -> "t-${m.id}" }) { i, item ->
                Row(
                    Modifier
                        .fillMaxWidth()
                        .clickable { onOpen(item) }
                        .padding(horizontal = 16.dp, vertical = 7.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text(
                        "${i + 1}",
                        color = when (i) { 0 -> Accent; 1 -> Gold; 2 -> Color(0xFF7FB7FF); else -> TextDim },
                        fontSize = 20.sp,
                        fontWeight = FontWeight.Black,
                        modifier = Modifier.width(34.dp),
                    )
                    Box(
                        Modifier
                            .width(52.dp)
                            .aspectRatio(2f / 3f)
                            .clip(RoundedCornerShape(6.dp)),
                    ) { PosterImage(Img.poster(item.posterPath), item.displayTitle, Modifier.fillMaxSize()) }
                    Spacer(Modifier.width(12.dp))
                    Column(Modifier.weight(1f)) {
                        Text(item.displayTitle, color = TextMain, style = MaterialTheme.typography.titleSmall, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Spacer(Modifier.height(2.dp))
                        Text(
                            listOf(typeLabel(item), item.year).filter { it.isNotBlank() }.joinToString(" • "),
                            color = TextDim,
                            style = MaterialTheme.typography.labelMedium,
                        )
                    }
                }
            }
        }
    }
}

/** In Kids mode only family and animation titles show. */
private fun kidsOk(m: MediaItem): Boolean = !KidsMode.on || 10751 in m.genreIds || 16 in m.genreIds
