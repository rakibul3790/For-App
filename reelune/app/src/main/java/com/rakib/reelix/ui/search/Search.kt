package com.rakib.reelix.ui.search

import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Intent
import android.speech.RecognizerIntent
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import com.rakib.reelix.R
import com.rakib.reelix.ui.common.toast
import com.rakib.reelix.ui.theme.AccentSoft
import com.rakib.reelix.ui.theme.OnAccent
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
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
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.DateRange
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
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
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalSoftwareKeyboardController
import androidx.compose.ui.text.TextStyle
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
import com.rakib.reelix.data.FreeCatalog
import com.rakib.reelix.data.FreeKind
import com.rakib.reelix.data.FreeTitle
import com.rakib.reelix.data.Img
import com.rakib.reelix.data.KidsMode
import com.rakib.reelix.data.MediaItem
import com.rakib.reelix.data.friendly
import com.rakib.reelix.player.Playback
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.common.MessageBox
import com.rakib.reelix.ui.common.PosterCard
import com.rakib.reelix.ui.common.PosterImage
import com.rakib.reelix.ui.common.typeLabel
import com.rakib.reelix.ui.list.FilterChips
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.AccentInk
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.Line
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.Surface2
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Job
import kotlinx.coroutines.delay
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.launch

class SearchViewModel : ViewModel() {
    var query by mutableStateOf("")
        private set

    /** Matches from the free videos inside the app. Found at once, no key and no internet needed. */
    var free by mutableStateOf<List<FreeTitle>>(emptyList())
        private set

    /** Matches from TMDB, only when a TMDB key is set in Settings. */
    var results by mutableStateOf<List<MediaItem>>(emptyList())
        private set
    var loading by mutableStateOf(false)
        private set
    var error by mutableStateOf<String?>(null)
        private set
    var trending by mutableStateOf<List<MediaItem>>(emptyList())
        private set
    var hasKey by mutableStateOf(false)
        private set
    private var job: Job? = null

    init {
        viewModelScope.launch {
            hasKey = SL.prefs.apiKey.first().isNotBlank()
            if (!hasKey) return@launch
            runCatching { SL.api.trendingToday().results.filter(::kidsOk) }
                .onSuccess { list -> trending = list.filter { it.isPlayable }.distinctBy { it.id }.take(10) }
        }
    }

    fun onQuery(q: String, instant: Boolean = false) {
        query = q
        job?.cancel()
        free = searchFree(q)
        results = emptyList()
        error = null
        loading = false
        if (q.isBlank() || !hasKey) return
        job = viewModelScope.launch {
            if (!instant) delay(400)
            loading = true
            try {
                results = SL.api.search(q.trim()).results.filter { it.isPlayable }.distinctBy { it.id }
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

private fun norm(s: String) = s.lowercase().replace(Regex("[^a-z0-9 ]"), " ").replace(Regex("\\s+"), " ").trim()

/** Looks through titles, genres, makers, kinds, years and episode names. Every word typed must match. */
fun searchFree(q: String): List<FreeTitle> {
    val words = norm(q).split(' ').filter { it.isNotEmpty() }
    if (words.isEmpty()) return emptyList()
    val scored = FreeCatalog.visible.mapNotNull { t ->
        val title = norm(t.title)
        val hay = buildString {
            append(title).append(' ')
            t.genres.forEach { append(norm(it)).append(' ') }
            t.kinds.forEach { append(norm(it.label)).append(' ') }
            append(norm(t.credit)).append(' ')
            if (t.year > 0) append(t.year).append(' ')
            t.episodes.forEach { append(norm(it.title)).append(' ') }
        }
        if (!words.all { hay.contains(it) }) return@mapNotNull null
        val whole = words.joinToString(" ")
        val score = when {
            title.startsWith(whole) -> 0
            title.contains(whole) -> 1
            words.all { title.contains(it) } -> 2
            else -> 3
        }
        t to score
    }
    return scored.sortedWith(compareBy({ it.second }, { it.first.title })).map { it.first }
}

/** Sort, length and era picked in the Filters sheet. */
data class SearchFilters(val sort: Int = 0, val length: Int = 0, val era: Int = 0) {
    val active: Int get() = listOf(sort, length, era).count { it != 0 }

    companion object {
        val sorts = listOf("Best match", "Newest", "Oldest", "A to Z", "Shortest", "Longest")
        val lengths = listOf("Any length", "Under 30 min", "30 to 90 min", "Over 90 min")
        val eras = listOf("Any year", "Before 1950", "1950 to 1979", "1980 to 1999", "2000 and later")
    }
}

private fun lengthOk(minutes: Int, f: Int) = when (f) {
    1 -> minutes in 1 until 30
    2 -> minutes in 30..90
    3 -> minutes > 90
    else -> true
}

private fun eraOk(year: Int, f: Int) = when (f) {
    1 -> year in 1 until 1950
    2 -> year in 1950..1979
    3 -> year in 1980..1999
    4 -> year >= 2000
    else -> true
}

fun List<FreeTitle>.applyFilters(f: SearchFilters): List<FreeTitle> {
    val kept = filter { t ->
        val mins = if (t.isSeries) t.episodes.sumOf { it.minutes } else t.minutes
        lengthOk(mins, f.length) && eraOk(t.year, f.era)
    }
    return when (f.sort) {
        1 -> kept.sortedByDescending { it.year }
        2 -> kept.sortedBy { if (it.year > 0) it.year else 9999 }
        3 -> kept.sortedBy { it.title.lowercase() }
        4 -> kept.sortedBy { if (it.minutes > 0) it.minutes else 9999 }
        5 -> kept.sortedByDescending { it.minutes }
        else -> kept
    }
}

private fun List<MediaItem>.applyTmdb(f: SearchFilters): List<MediaItem> {
    val kept = filter { eraOk(it.year.toIntOrNull() ?: 0, f.era) || f.era == 0 }
    return when (f.sort) {
        1 -> kept.sortedByDescending { it.year }
        2 -> kept.sortedBy { it.year.ifBlank { "9999" } }
        3 -> kept.sortedBy { it.displayTitle.lowercase() }
        else -> kept
    }
}

private fun freeMatches(t: FreeTitle, filter: Int): Boolean = when (filter) {
    1 -> !t.isSeries && (FreeKind.Movie in t.kinds || FreeKind.Classic in t.kinds || FreeKind.Documentary in t.kinds)
    2 -> t.isSeries || FreeKind.Series in t.kinds
    3 -> FreeKind.Anime in t.kinds
    else -> true
}

@Composable
fun SearchScreen(nav: Nav, vm: SearchViewModel = viewModel()) {
    val scope = rememberCoroutineScope()
    val keyboard = LocalSoftwareKeyboardController.current
    val focus = remember { FocusRequester() }
    val recent by SL.prefs.recentSearches.collectAsStateWithLifecycle(emptyList())
    var filter by remember { mutableIntStateOf(0) }
    var filters by remember { mutableStateOf(SearchFilters()) }
    var showFilters by remember { mutableStateOf(false) }
    val context = LocalContext.current

    LaunchedEffect(Unit) { if (vm.query.isEmpty()) runCatching { focus.requestFocus() } }

    // Voice search with the phone's own speech recognizer.
    val voice = rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) { r ->
        val said = r.data?.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS)?.firstOrNull()
        if (r.resultCode == Activity.RESULT_OK && !said.isNullOrBlank()) {
            keyboard?.hide()
            scope.launch { SL.prefs.addSearch(said) }
            vm.onQuery(said, instant = true)
        }
    }
    fun listen() {
        val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            .putExtra(RecognizerIntent.EXTRA_PROMPT, "Say a title or a genre")
        try {
            voice.launch(intent)
        } catch (e: ActivityNotFoundException) {
            context.toast("Voice search isn't available on this phone")
        }
    }

    fun submit(q: String) {
        if (q.isBlank()) return
        keyboard?.hide()
        scope.launch { SL.prefs.addSearch(q) }
        vm.onQuery(q, instant = true)
    }

    fun openFree(t: FreeTitle) {
        keyboard?.hide()
        scope.launch { SL.prefs.addSearch(vm.query.ifBlank { t.title }) }
        Playback.playFree(t)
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
                .padding(start = 4.dp, end = 16.dp, top = 8.dp, bottom = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            IconButton(onClick = nav::back) { Icon(Icons.AutoMirrored.Filled.ArrowBack, "Back", tint = TextMain) }
            SearchBar(
                value = vm.query,
                onChange = { vm.onQuery(it) },
                onSearch = { submit(vm.query) },
                onVoice = ::listen,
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
                onGenre = { submit(it) },
                onFree = ::openFree,
                onOpen = { nav.details(it.mediaType ?: "movie", it.id) },
            )
            return@Column
        }

        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.weight(1f)) { FilterChips(listOf("All", "Movies", "Series", "Anime"), filter) { filter = it } }
            FiltersButton(filters.active) { showFilters = true }
        }
        if (showFilters) FiltersSheet(filters, onChange = { filters = it }, onDismiss = { showFilters = false })

        val freeShown = vm.free.filter { freeMatches(it, filter) }.applyFilters(filters)
        val tmdbShown = when (filter) {
            1 -> vm.results.filter { it.mediaType == "movie" && !it.isAnime }
            2 -> vm.results.filter { it.mediaType == "tv" && !it.isAnime }
            3 -> vm.results.filter { it.isAnime }
            else -> vm.results
        }.filter(::kidsOk).applyTmdb(filters)

        if (freeShown.isEmpty() && tmdbShown.isEmpty() && !vm.loading) {
            MessageBox(
                "No results",
                if (vm.hasKey) {
                    "Nothing found for \"${vm.query}\". Check the spelling or try another name."
                } else {
                    "No free video matches \"${vm.query}\". Try a genre like Comedy or Sci-Fi. To search every movie and show, add a TMDB API key in Settings."
                },
                icon = Icons.Filled.Search,
            )
            return@Column
        }

        LazyColumn(Modifier.fillMaxSize(), contentPadding = PaddingValues(bottom = 24.dp)) {
            if (freeShown.isNotEmpty()) {
                item(key = "free-head") { ResultsHeader("Free to watch", freeShown.size) }
                items(freeShown, key = { "f-${it.id}" }) { t -> FreeResultRow(t) { openFree(t) } }
            }
            if (vm.hasKey) {
                if (tmdbShown.isNotEmpty() || vm.loading || vm.error != null) {
                    item(key = "tmdb-head") { ResultsHeader("Movies and shows", tmdbShown.size.takeIf { it > 0 }) }
                }
                when {
                    vm.loading && tmdbShown.isEmpty() -> item(key = "tmdb-loading") {
                        Box(Modifier.fillMaxWidth().padding(24.dp), contentAlignment = Alignment.Center) {
                            CircularProgressIndicator(color = Accent, strokeWidth = 2.5.dp, modifier = Modifier.size(26.dp))
                        }
                    }
                    vm.error != null && tmdbShown.isEmpty() -> item(key = "tmdb-error") {
                        Row(
                            Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically,
                        ) {
                            Text(vm.error.orEmpty(), color = TextDim, fontSize = 13.sp, modifier = Modifier.weight(1f))
                            TextButton(onClick = vm::retry) { Text("Try again", color = AccentInk) }
                        }
                    }
                    else -> items(tmdbShown.chunked(3), key = { row -> "t-" + row.joinToString("-") { "${it.mediaType}${it.id}" } }) { row ->
                        Row(
                            Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 8.dp),
                            horizontalArrangement = Arrangement.spacedBy(12.dp),
                        ) {
                            row.forEach { item ->
                                Box(Modifier.weight(1f)) {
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
                            repeat(3 - row.size) { Spacer(Modifier.weight(1f)) }
                        }
                    }
                }
            }
        }
    }
}

/** A slim, rounded search field: 46 dp tall, like the search bars people know. */
@Composable
private fun SearchBar(value: String, onChange: (String) -> Unit, onSearch: () -> Unit, onVoice: () -> Unit, modifier: Modifier = Modifier) {
    Row(
        modifier
            .height(46.dp)
            .clip(RoundedCornerShape(23.dp))
            .background(Surface1)
            .border(1.dp, Line, RoundedCornerShape(23.dp))
            .padding(start = 14.dp, end = 4.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Icon(Icons.Filled.Search, null, tint = TextDim, modifier = Modifier.size(20.dp))
        Spacer(Modifier.width(10.dp))
        Box(Modifier.weight(1f), contentAlignment = Alignment.CenterStart) {
            if (value.isEmpty()) {
                Text("Search movies, series, anime", color = TextDim, fontSize = 15.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
            }
            BasicTextField(
                value = value,
                onValueChange = onChange,
                singleLine = true,
                textStyle = TextStyle(color = TextMain, fontSize = 15.sp),
                cursorBrush = SolidColor(Accent),
                keyboardOptions = KeyboardOptions(imeAction = ImeAction.Search),
                keyboardActions = KeyboardActions(onSearch = { onSearch() }),
                modifier = Modifier.fillMaxWidth(),
            )
        }
        if (value.isNotEmpty()) {
            IconButton(onClick = { onChange("") }, modifier = Modifier.size(38.dp)) {
                Icon(Icons.Filled.Close, "Clear", tint = TextDim, modifier = Modifier.size(18.dp))
            }
        } else {
            IconButton(onClick = onVoice, modifier = Modifier.size(38.dp)) {
                Icon(painterResource(R.drawable.ic_mic), "Voice search", tint = TextDim, modifier = Modifier.size(20.dp))
            }
        }
    }
}

@Composable
private fun FiltersButton(active: Int, onClick: () -> Unit) {
    Row(
        Modifier
            .padding(end = 16.dp)
            .clip(RoundedCornerShape(50))
            .background(if (active > 0) AccentSoft else Surface2)
            .clickable(onClick = onClick)
            .padding(horizontal = 12.dp, vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Icon(painterResource(R.drawable.ic_tune), "Filters", tint = if (active > 0) AccentInk else TextMain, modifier = Modifier.size(16.dp))
        if (active > 0) {
            Spacer(Modifier.width(4.dp))
            Text("$active", color = AccentInk, fontSize = 13.sp, fontWeight = FontWeight.Bold)
        }
    }
}

@OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)
@Composable
private fun FiltersSheet(value: SearchFilters, onChange: (SearchFilters) -> Unit, onDismiss: () -> Unit) {
    ModalBottomSheet(onDismissRequest = onDismiss, containerColor = Surface1) {
        Column(
            Modifier
                .fillMaxWidth()
                .padding(start = 18.dp, end = 18.dp, bottom = 28.dp),
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text("Filters", color = TextMain, fontSize = 17.sp, fontWeight = FontWeight.SemiBold, modifier = Modifier.weight(1f))
                if (value.active > 0) TextButton(onClick = { onChange(SearchFilters()) }) { Text("Reset", color = AccentInk) }
            }
            FilterGroup("Sort by", SearchFilters.sorts, value.sort) { onChange(value.copy(sort = it)) }
            FilterGroup("Length", SearchFilters.lengths, value.length) { onChange(value.copy(length = it)) }
            FilterGroup("Year", SearchFilters.eras, value.era) { onChange(value.copy(era = it)) }
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun FilterGroup(title: String, labels: List<String>, selected: Int, onPick: (Int) -> Unit) {
    Text(title, color = TextDim, fontSize = 13.sp, modifier = Modifier.padding(top = 14.dp, bottom = 8.dp))
    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
        labels.forEachIndexed { i, label ->
            val on = i == selected
            Text(
                label,
                color = if (on) OnAccent else TextMain,
                fontSize = 13.sp,
                fontWeight = if (on) FontWeight.SemiBold else FontWeight.Medium,
                modifier = Modifier
                    .clip(RoundedCornerShape(50))
                    .background(if (on) Accent else Surface2)
                    .clickable { onPick(i) }
                    .padding(horizontal = 14.dp, vertical = 8.dp),
            )
        }
    }
}

@Composable
private fun ResultsHeader(title: String, count: Int?) {
    Row(
        Modifier
            .fillMaxWidth()
            .padding(start = 16.dp, end = 16.dp, top = 14.dp, bottom = 6.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Text(title, color = TextMain, fontSize = 16.sp, fontWeight = FontWeight.SemiBold)
        if (count != null) {
            Spacer(Modifier.width(8.dp))
            Text("$count", color = TextDim, fontSize = 14.sp)
        }
    }
}

@Composable
private fun FreeResultRow(t: FreeTitle, onClick: () -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(horizontal = 16.dp, vertical = 7.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            Modifier
                .width(128.dp)
                .aspectRatio(16f / 9f)
                .clip(RoundedCornerShape(10.dp)),
        ) {
            PosterImage(t.image, t.title, Modifier.fillMaxSize())
        }
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text(t.title, color = TextMain, fontSize = 15.sp, fontWeight = FontWeight.SemiBold, maxLines = 2, overflow = TextOverflow.Ellipsis)
            Spacer(Modifier.height(3.dp))
            Text(t.meta, color = TextDim, fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
            if (t.license.isNotBlank()) {
                Spacer(Modifier.height(2.dp))
                Text(t.license, color = TextDim, fontSize = 11.sp, maxLines = 1)
            }
        }
        Icon(Icons.Filled.PlayArrow, "Play", tint = AccentInk, modifier = Modifier.size(22.dp))
    }
}

@Composable
private fun SearchHome(
    recent: List<String>,
    trending: List<MediaItem>,
    onRecent: (String) -> Unit,
    onRemoveRecent: (String) -> Unit,
    onClearRecent: () -> Unit,
    onGenre: (String) -> Unit,
    onFree: (FreeTitle) -> Unit,
    onOpen: (MediaItem) -> Unit,
) {
    val genres = remember(KidsMode.on) {
        FreeCatalog.visible.flatMap { it.genres }.groupingBy { it }.eachCount()
            .entries.sortedByDescending { it.value }.map { it.key }.take(12)
    }
    val picks = remember(KidsMode.on) { FreeCatalog.featured.take(6) }
    LazyColumn(Modifier.fillMaxSize(), contentPadding = PaddingValues(bottom = 24.dp)) {
        if (recent.isNotEmpty()) {
            item(key = "recent-head") {
                Row(
                    Modifier
                        .fillMaxWidth()
                        .padding(start = 16.dp, end = 8.dp, top = 8.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text("Recent searches", color = TextMain, fontSize = 16.sp, fontWeight = FontWeight.SemiBold, modifier = Modifier.weight(1f))
                    TextButton(onClick = onClearRecent) { Text("Clear", color = TextDim) }
                }
            }
            itemsIndexed(recent.take(6), key = { _, q -> "r-$q" }) { _, q ->
                Row(
                    Modifier
                        .fillMaxWidth()
                        .clickable { onRecent(q) }
                        .padding(start = 16.dp, end = 4.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Icon(Icons.Filled.DateRange, null, tint = TextDim, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(12.dp))
                    Text(q, color = TextMain, fontSize = 14.sp, modifier = Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                    IconButton(onClick = { onRemoveRecent(q) }) { Icon(Icons.Filled.Close, "Remove", tint = TextDim, modifier = Modifier.size(18.dp)) }
                }
            }
        }
        if (genres.isNotEmpty()) {
            item(key = "genre-head") { ResultsHeader("Browse by genre", null) }
            item(key = "genres") {
                Row(
                    Modifier
                        .fillMaxWidth()
                        .horizontalScroll(rememberScrollState())
                        .padding(horizontal = 16.dp),
                    horizontalArrangement = Arrangement.spacedBy(8.dp),
                ) {
                    genres.forEach { g ->
                        Text(
                            g,
                            color = TextMain,
                            fontSize = 13.sp,
                            fontWeight = FontWeight.Medium,
                            modifier = Modifier
                                .clip(RoundedCornerShape(50))
                                .background(Surface2)
                                .clickable { onGenre(g) }
                                .padding(horizontal = 14.dp, vertical = 8.dp),
                        )
                    }
                }
            }
        }
        if (picks.isNotEmpty()) {
            item(key = "picks-head") { ResultsHeader("Free picks", null) }
            items(picks, key = { "p-${it.id}" }) { t -> FreeResultRow(t) { onFree(t) } }
        }
        if (trending.isNotEmpty()) {
            item(key = "trend-head") { ResultsHeader("Trending on TMDB", null) }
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
                        color = if (i < 3) AccentInk else TextDim,
                        fontSize = 18.sp,
                        fontWeight = FontWeight.Black,
                        modifier = Modifier.width(30.dp),
                    )
                    Box(
                        Modifier
                            .width(48.dp)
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
