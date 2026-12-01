package com.rakib.reelix.ui.explore

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ArrowDropDown
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.lifecycle.ViewModel
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import androidx.lifecycle.viewModelScope
import androidx.lifecycle.viewmodel.compose.viewModel
import com.rakib.reelix.SL
import com.rakib.reelix.data.Feed
import com.rakib.reelix.data.Genre
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.common.MessageBox
import com.rakib.reelix.ui.list.PagedFeedViewModel
import com.rakib.reelix.ui.list.PagedGrid
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.Line
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.Surface2
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import kotlinx.coroutines.launch
import java.text.SimpleDateFormat
import java.util.Calendar
import java.util.Date
import java.util.Locale

private val types = listOf("Movies", "TV Shows", "Anime")
private val sorts = listOf("Popular", "Top Rated", "Newest", "Most Voted")
private val languages = listOf(
    "Any" to "", "English" to "en", "Korean" to "ko", "Japanese" to "ja", "Hindi" to "hi",
    "Chinese" to "zh", "Spanish" to "es", "French" to "fr", "Bengali" to "bn", "Tamil" to "ta",
    "Telugu" to "te", "Turkish" to "tr", "Thai" to "th", "German" to "de", "Italian" to "it",
)
private val years: List<String> = listOf("Any") +
    (Calendar.getInstance().get(Calendar.YEAR) downTo 1970).map { it.toString() }

class ExploreViewModel : ViewModel() {
    var type by mutableIntStateOf(0)
    var sort by mutableIntStateOf(0)
    var genre by mutableStateOf<Genre?>(null)
    var language by mutableIntStateOf(0)
    var year by mutableIntStateOf(0)
    val genres = mutableStateMapOf<String, List<Genre>>()

    private val mediaType get() = if (type == 0) "movie" else "tv"

    fun loadGenres() {
        val t = mediaType
        if (genres[t] != null) return
        viewModelScope.launch {
            runCatching { SL.api.genres(t) }.onSuccess { genres[t] = it }
        }
    }

    fun currentGenres(): List<Genre> {
        val list = genres[mediaType].orEmpty()
        return if (type == 2) list.filter { it.id != 16 } else list
    }

    fun feed(): Feed {
        val t = mediaType
        val today = SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())
        val p = mutableMapOf<String, String>()
        when (sort) {
            0 -> p["sort_by"] = "popularity.desc"
            1 -> { p["sort_by"] = "vote_average.desc"; p["vote_count.gte"] = if (type == 2) "150" else "300" }
            2 -> {
                p["sort_by"] = if (t == "movie") "primary_release_date.desc" else "first_air_date.desc"
                p[if (t == "movie") "primary_release_date.lte" else "first_air_date.lte"] = today
                p["vote_count.gte"] = "3"
            }
            else -> p["sort_by"] = "vote_count.desc"
        }
        val genreId = genre?.id
        if (type == 2) {
            p["with_genres"] = if (genreId != null) "16,$genreId" else "16"
            p["with_original_language"] = "ja"
        } else {
            if (genreId != null) p["with_genres"] = genreId.toString()
            val lang = languages[language].second
            if (lang.isNotEmpty()) p["with_original_language"] = lang
        }
        if (year > 0) p[if (t == "movie") "primary_release_year" else "first_air_date_year"] = years[year]
        p["include_adult"] = "false"
        return Feed("Explore", "discover/$t", t, p.toMap())
    }
}

@Composable
fun ExploreScreen(nav: Nav, vm: ExploreViewModel = viewModel(), grid: PagedFeedViewModel = viewModel()) {
    val apiKey by SL.prefs.apiKey.collectAsStateWithLifecycle("?")
    val feed = vm.feed()
    LaunchedEffect(vm.type) { vm.loadGenres() }
    LaunchedEffect(feed, apiKey) { if (apiKey.isNotBlank() && apiKey != "?") grid.setFeed(feed) }

    Column(
        Modifier
            .fillMaxSize()
            .background(Bg)
            .statusBarsPadding(),
    ) {
        Text(
            "Explore",
            style = MaterialTheme.typography.headlineMedium,
            color = TextMain,
            modifier = Modifier.padding(start = 16.dp, top = 12.dp, bottom = 10.dp),
        )
        // Search entry
        Row(
            Modifier
                .padding(horizontal = 16.dp)
                .fillMaxWidth()
                .height(46.dp)
                .clip(RoundedCornerShape(12.dp))
                .background(Surface2)
                .clickable(onClick = nav::search)
                .padding(horizontal = 14.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Icon(Icons.Filled.Search, null, tint = TextDim)
            Spacer(Modifier.width(10.dp))
            Text("Search movies, series, anime", color = TextDim)
        }
        Spacer(Modifier.height(12.dp))

        ChipRow(types, vm.type) {
            if (vm.type != it) {
                vm.type = it
                vm.genre = null
            }
        }
        ChipRow(sorts, vm.sort) { vm.sort = it }
        Row(
            Modifier
                .fillMaxWidth()
                .horizontalScroll(rememberScrollState())
                .padding(horizontal = 16.dp, vertical = 6.dp),
            horizontalArrangement = Arrangement.spacedBy(8.dp),
        ) {
            val genreOptions = listOf("All genres") + vm.currentGenres().map { it.name }
            DropPill(
                label = vm.genre?.name ?: "All genres",
                options = genreOptions,
                active = vm.genre != null,
            ) { i -> vm.genre = if (i == 0) null else vm.currentGenres().getOrNull(i - 1) }
            if (vm.type != 2) {
                DropPill(
                    label = if (vm.language == 0) "Any language" else languages[vm.language].first,
                    options = languages.map { it.first },
                    active = vm.language != 0,
                ) { vm.language = it }
            }
            DropPill(
                label = if (vm.year == 0) "Any year" else years[vm.year],
                options = years,
                active = vm.year != 0,
            ) { vm.year = it }
        }
        Box(
            Modifier
                .fillMaxWidth()
                .padding(top = 4.dp)
                .height(1.dp)
                .background(Line),
        )
        if (apiKey.isBlank()) {
            MessageBox(
                "Add your TMDB key",
                "Explore needs your free TMDB API key. Add it in Settings.",
                icon = Icons.Filled.Search,
                actionLabel = "Open Settings",
                onAction = nav::settings,
            )
        } else {
            PagedGrid(grid, onOpen = { nav.details(it.mediaType ?: feed.type, it.id) }, emptyText = "No titles match these filters. Try fewer filters.")
        }
    }
}

@Composable
private fun ChipRow(labels: List<String>, selected: Int, onSelect: (Int) -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .horizontalScroll(rememberScrollState())
            .padding(horizontal = 16.dp, vertical = 5.dp),
        horizontalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        labels.forEachIndexed { i, label ->
            val on = i == selected
            Text(
                label,
                color = if (on) Color.White else TextDim,
                fontWeight = if (on) FontWeight.SemiBold else FontWeight.Normal,
                style = MaterialTheme.typography.labelLarge,
                modifier = Modifier
                    .clip(RoundedCornerShape(50))
                    .background(if (on) Accent else Surface1)
                    .clickable { onSelect(i) }
                    .padding(horizontal = 14.dp, vertical = 7.dp),
            )
        }
    }
}

@Composable
private fun DropPill(label: String, options: List<String>, active: Boolean, onPick: (Int) -> Unit) {
    var open by remember { mutableStateOf(false) }
    Box {
        Row(
            Modifier
                .clip(RoundedCornerShape(50))
                .background(if (active) Accent.copy(alpha = 0.18f) else Surface2)
                .clickable { open = true }
                .padding(start = 14.dp, end = 8.dp, top = 6.dp, bottom = 6.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Text(label, color = if (active) Accent else TextMain, style = MaterialTheme.typography.labelLarge)
            Icon(Icons.Filled.ArrowDropDown, null, tint = if (active) Accent else TextDim, modifier = Modifier.size(20.dp))
        }
        DropdownMenu(
            expanded = open,
            onDismissRequest = { open = false },
            modifier = Modifier
                .background(Surface1)
                .heightIn(max = 380.dp),
        ) {
            options.forEachIndexed { i, option ->
                DropdownMenuItem(
                    text = { Text(option, color = TextMain) },
                    onClick = {
                        open = false
                        onPick(i)
                    },
                )
            }
        }
    }
}
