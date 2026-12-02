@file:OptIn(ExperimentalLayoutApi::class, ExperimentalFoundationApi::class)

package com.rakib.reelunestudio

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Build
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Info
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material.icons.filled.KeyboardArrowRight
import androidx.compose.material.icons.filled.KeyboardArrowUp
import androidx.compose.material.icons.filled.Notifications
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.Star
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.FloatingActionButton
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.util.Calendar

private data class HomeTab(val label: String, val icon: ImageVector)

private val homeTabs = listOf(
    HomeTab("Home", Icons.Filled.Home),
    HomeTab("Titles", StudioIcons.Movie),
    HomeTab("Categories", StudioIcons.Grid),
    HomeTab("Banners", StudioIcons.Image),
    HomeTab("App", Icons.Filled.Settings),
)

@Composable
fun HomeScreen(tab: Int) {
    Scaffold(
        containerColor = Bg,
        topBar = {
            TopBar(
                if (tab == 0) "Reelune Studio" else homeTabs[tab].label,
                subtitle = if (tab == 0) Store.api.projectId else "",
                actions = {
                    ThemeButton()
                    IconButton(onClick = { Store.reload() }) { Icon(Icons.Filled.Refresh, contentDescription = "Reload", tint = TextMain) }
                },
            )
        },
        bottomBar = {
            NavigationBar(containerColor = Card, tonalElevation = 0.dp) {
                homeTabs.forEachIndexed { i, t ->
                    NavigationBarItem(
                        selected = i == tab,
                        onClick = { Store.goHome(i) },
                        icon = { Icon(t.icon, contentDescription = null) },
                        label = { Text(t.label, maxLines = 1, fontSize = 11.sp) },
                        colors = NavigationBarItemDefaults.colors(
                            selectedIconColor = Ink,
                            indicatorColor = Gold,
                            selectedTextColor = Gold,
                            unselectedIconColor = TextDim,
                            unselectedTextColor = TextDim,
                        ),
                    )
                }
            }
        },
        floatingActionButton = {
            val add: (() -> Unit)? = when (tab) {
                1 -> ({ Store.open(Page.EditTitle(null)) })
                2 -> ({ Store.open(Page.EditCategory(null)) })
                3 -> ({ Store.open(Page.EditBanner(null)) })
                else -> null
            }
            if (add != null) {
                FloatingActionButton(onClick = add, containerColor = Gold, contentColor = Ink, shape = RoundedCornerShape(18.dp)) {
                    Icon(Icons.Filled.Add, contentDescription = "Add")
                }
            }
        },
    ) { pad ->
        Column(Modifier.padding(pad).fillMaxSize()) {
            if (Store.loading) LinearProgressIndicator(Modifier.fillMaxWidth(), color = Gold, trackColor = Card)
            when (tab) {
                0 -> Dashboard()
                1 -> TitlesTab()
                2 -> CategoriesTab()
                3 -> BannersTab()
                else -> AppTab()
            }
        }
    }
}

// ---------------- Dashboard ----------------

private fun greeting(): String = when (Calendar.getInstance().get(Calendar.HOUR_OF_DAY)) {
    in 5..11 -> "Good morning"
    in 12..16 -> "Good afternoon"
    in 17..21 -> "Good evening"
    else -> "Working late"
}

private fun openTitles(filter: String) {
    Store.titlesFilter = filter
    Store.goHome(1)
}

private data class Quick(val label: String, val icon: ImageVector, val go: () -> Unit)

@Composable
private fun Dashboard() {
    val cfg = Store.config
    val titles = Store.titles
    val showing = titles.count { it.visible }
    val noPicture = titles.count { it.poster.isBlank() && it.banner.isBlank() }
    val noCategory = titles.count { it.categories.isEmpty() }
    val emptyCats = Store.categories.count { c -> c.visible && titles.none { c.id in it.categories && it.visible } }
    val broken = Store.badLinks?.size ?: 0

    LazyColumn(contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 4.dp, bottom = 24.dp), verticalArrangement = Arrangement.spacedBy(14.dp)) {
        item { HeroCard() }

        if (!Store.hasConfig && !Store.loading) {
            item {
                Panel {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        IconBadge(Icons.Filled.Star)
                        Spacer(Modifier.width(12.dp))
                        Text("First step", color = TextMain, fontWeight = FontWeight.Bold)
                    }
                    Text("Your backend is empty. Set it up once, with the app's normal look and four starting categories.", color = TextDim)
                    GoldButton("Set up the backend", { Store.setUpStarter() }, Modifier.fillMaxWidth(), enabled = !Store.busy)
                }
            }
        }

        item {
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                StatCard("Titles", "${titles.size}", "$showing showing", StudioIcons.Movie, Gold, Modifier.weight(1f)) { openTitles("all") }
                StatCard("Categories", "${Store.categories.size}", "${Store.categories.count { it.asTab }} as tabs", StudioIcons.Grid, Coral, Modifier.weight(1f)) { Store.goHome(2) }
            }
        }
        item {
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                StatCard("Banners", "${Store.banners.size}", "${Store.banners.count { it.visible }} showing", StudioIcons.Image, Good, Modifier.weight(1f)) { Store.goHome(3) }
                StatCard("Episodes", "${titles.sumOf { it.episodes.size }}", "${titles.count { it.episodes.isNotEmpty() }} series", Icons.Filled.PlayArrow, Color(0xFF7C8CFF), Modifier.weight(1f)) { openTitles("series") }
            }
        }

        item {
            Panel {
                SectionTitle("Live in the app")
                StatusLine(
                    if (cfg.maintenance.on) "Maintenance is on: the app shows a message" else "Open for everyone",
                    if (cfg.maintenance.on) Danger else Good,
                ) { Store.open(Page.Control("maintenance")) }
                StatusLine(
                    if (cfg.update.versionCode > 0) "Update offered: ${cfg.update.versionName.ifBlank { "number ${cfg.update.versionCode}" }}" + if (cfg.update.force) " (forced)" else ""
                    else "No update offered",
                    if (cfg.update.versionCode > 0) Gold else TextDim,
                ) { Store.open(Page.Control("update")) }
                StatusLine(
                    if (cfg.announcement.on) "Notice showing: ${cfg.announcement.title.ifBlank { "untitled" }}" else "No notice showing",
                    if (cfg.announcement.on) Gold else TextDim,
                ) { Store.open(Page.Control("announcement")) }
                StatusLine("Bottom tabs: " + navNames(cfg).joinToString(", "), TextDim) { Store.open(Page.Control("nav")) }
            }
        }

        val issues = buildList {
            if (titles.size - showing > 0) add(Triple("${titles.size - showing} hidden titles", "hidden", TextDim))
            if (noPicture > 0) add(Triple("$noPicture titles without a picture", "nopic", Gold))
            if (noCategory > 0) add(Triple("$noCategory titles in no category", "nocat", Gold))
            if (emptyCats > 0) add(Triple("$emptyCats categories with nothing showing", "emptycats", Gold))
            if (broken > 0) add(Triple("$broken links not working", "links", Danger))
        }
        item {
            Panel {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    SectionTitle("Health check")
                    Spacer(Modifier.weight(1f))
                    if (issues.isEmpty()) Tag("All good", Good) else Tag("${issues.size} to look at", Gold)
                }
                if (issues.isEmpty()) {
                    Text(if (titles.isEmpty()) "Add titles and Studio checks them for you." else "Every title has a picture and a category.", color = TextDim, style = MaterialTheme.typography.bodySmall)
                }
                issues.forEach { (text, key, color) ->
                    StatusLine(text, color) {
                        when (key) {
                            "emptycats" -> Store.goHome(2)
                            "links" -> Store.open(Page.Tool("links"))
                            else -> openTitles(key)
                        }
                    }
                }
                val checked = Store.lastCheck
                Text(
                    if (Store.checking) "Checking links... ${Store.checkDone} of ${Store.checkTotal}"
                    else if (checked > 0) "Links checked ${ago(checked)}. Tap to check again." else "Tap to check that every video link works.",
                    color = Gold,
                    style = MaterialTheme.typography.labelMedium,
                    modifier = Modifier.clickable { Store.open(Page.Tool("links")) }.padding(vertical = 4.dp),
                )
            }
        }

        item { GroupLabel("Quick actions") }
        item {
            val actions = listOf(
                Quick("Add a title", StudioIcons.Movie) { Store.open(Page.EditTitle(null)) },
                Quick("New category", StudioIcons.Grid) { Store.open(Page.EditCategory(null)) },
                Quick("Send a notice", Icons.Filled.Notifications) { Store.open(Page.Control("announcement")) },
                Quick("Offer update", StudioIcons.Cloud) { Store.open(Page.Control("update")) },
                Quick("Preview app", StudioIcons.Phone) { Store.open(Page.Tool("preview")) },
                Quick("Change look", StudioIcons.Paint) { Store.open(Page.Control("look")) },
            )
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                actions.chunked(3).forEach { row ->
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        row.forEach { q -> QuickAction(q.label, q.icon, Modifier.weight(1f), q.go) }
                    }
                }
            }
        }

        val recent = titles.sortedByDescending { it.createdAt }.take(10)
        if (recent.isNotEmpty()) {
            item { GroupLabel("Recently added", action = "See all") { openTitles("all") } }
            item {
                LazyRow(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                    items(recent, key = { it.id }) { t ->
                        Column(Modifier.width(112.dp).clickable { Store.open(Page.EditTitle(t.id)) }) {
                            Box {
                                Thumb(t.poster.ifBlank { t.banner }, Modifier.fillMaxWidth(), ratio = 2f / 3f, corner = 14)
                                if (!t.visible) Box(Modifier.padding(6.dp)) { Tag("Hidden", Danger) }
                            }
                            Spacer(Modifier.height(6.dp))
                            Text(t.title, color = TextMain, style = MaterialTheme.typography.labelLarge, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            Text(ago(t.createdAt), color = TextDim, style = MaterialTheme.typography.labelSmall)
                        }
                    }
                }
            }
        }

        if (Store.activity.isNotEmpty()) {
            item { GroupLabel("Recent changes", action = "See all") { Store.open(Page.Tool("activity")) } }
            item {
                Panel {
                    Store.activity.take(4).forEach { e ->
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Dot(Gold)
                            Spacer(Modifier.width(10.dp))
                            Text(e.text, color = TextMain, style = MaterialTheme.typography.bodySmall, modifier = Modifier.weight(1f), maxLines = 2, overflow = TextOverflow.Ellipsis)
                            Spacer(Modifier.width(8.dp))
                            Text(ago(e.at), color = TextDim, style = MaterialTheme.typography.labelSmall)
                        }
                    }
                }
            }
        }
    }
}

/** The big welcome card at the top of the dashboard. */
@Composable
private fun HeroCard() {
    val cfg = Store.config
    Box(
        Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(24.dp))
            .background(Brush.linearGradient(listOf(Gold, Coral)))
            .padding(20.dp),
    ) {
        Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
            Text(greeting(), color = Ink.copy(alpha = 0.75f), style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.SemiBold)
            Text(cfg.appTitle.ifBlank { "REELUNE" }, color = Ink, fontSize = 28.sp, fontWeight = FontWeight.Black, letterSpacing = 1.sp)
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.size(8.dp).clip(CircleShape).background(if (cfg.maintenance.on) Color(0xFF8B0000) else Color(0xFF0B5D34)))
                Spacer(Modifier.width(6.dp))
                Text(
                    (if (cfg.maintenance.on) "Closed for maintenance" else "Live for everyone") +
                        if (cfg.contentVersion > 0) " · changed ${ago(cfg.contentVersion)}" else "",
                    color = Ink.copy(alpha = 0.85f),
                    style = MaterialTheme.typography.bodySmall,
                )
            }
            Spacer(Modifier.height(6.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                HeroChip("Add title") { Store.open(Page.EditTitle(null)) }
                HeroChip("Preview") { Store.open(Page.Tool("preview")) }
            }
        }
    }
}

@Composable
private fun HeroChip(text: String, onClick: () -> Unit) {
    Text(
        text,
        color = Ink,
        fontWeight = FontWeight.Bold,
        style = MaterialTheme.typography.labelLarge,
        modifier = Modifier
            .clip(RoundedCornerShape(20.dp))
            .background(Color.White.copy(alpha = 0.35f))
            .clickable(onClick = onClick)
            .padding(horizontal = 14.dp, vertical = 8.dp),
    )
}

@Composable
private fun StatCard(label: String, value: String, sub: String, icon: ImageVector, tint: Color, modifier: Modifier, onClick: () -> Unit) {
    Panel(modifier.clickable(onClick = onClick)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconBadge(icon, tint, size = 34)
            Spacer(Modifier.weight(1f))
            Text(value, color = TextMain, fontSize = 26.sp, fontWeight = FontWeight.Black)
        }
        Column {
            Text(label, color = TextMain, fontWeight = FontWeight.SemiBold)
            Text(sub, color = TextDim, style = MaterialTheme.typography.labelSmall)
        }
    }
}

@Composable
private fun QuickAction(label: String, icon: ImageVector, modifier: Modifier, onClick: () -> Unit) {
    Column(
        modifier
            .clip(RoundedCornerShape(18.dp))
            .background(Card)
            .border(1.dp, Line.copy(alpha = if (Look.dark) 0.6f else 1f), RoundedCornerShape(18.dp))
            .clickable(onClick = onClick)
            .padding(vertical = 14.dp, horizontal = 6.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.spacedBy(8.dp),
    ) {
        IconBadge(icon, size = 38)
        Text(label, color = TextMain, style = MaterialTheme.typography.labelMedium, maxLines = 1, overflow = TextOverflow.Ellipsis)
    }
}

@Composable
private fun StatusLine(text: String, color: Color, onClick: () -> Unit) {
    Row(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(10.dp)).clickable(onClick = onClick).padding(vertical = 7.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Dot(color)
        Spacer(Modifier.width(10.dp))
        Text(text, color = TextMain, modifier = Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium, maxLines = 2, overflow = TextOverflow.Ellipsis)
        Icon(Icons.Filled.KeyboardArrowRight, contentDescription = null, tint = TextDim, modifier = Modifier.size(18.dp))
    }
}

/** The names the app shows on its bottom tabs. */
fun navNames(cfg: AppConfig): List<String> = cfg.nav.filter { it.visible }.take(6).map { n ->
    n.label.ifBlank { builtInTabNames[n.id] ?: Store.categories.firstOrNull { "cat:${it.id}" == n.id }?.name ?: "Tab" }
}

// ---------------- Titles ----------------

private val titleFilters = listOf(
    "all" to "All",
    "showing" to "Showing",
    "hidden" to "Hidden",
    "featured" to "Featured",
    "series" to "With episodes",
    "kids" to "For kids",
    "nopic" to "No picture",
    "nocat" to "No category",
)

private val titleSorts = listOf("new" to "Newest", "az" to "A to Z", "order" to "App order", "year" to "Year")

@Composable
private fun TitlesTab() {
    var query by rememberSaveable { mutableStateOf("") }
    val filter = Store.titlesFilter
    var cat by rememberSaveable { mutableStateOf("") }
    var sort by rememberSaveable { mutableStateOf("new") }
    var selected by remember { mutableStateOf(emptySet<String>()) }
    var askDelete by remember { mutableStateOf(false) }
    var catDialog by remember { mutableStateOf(false) }

    val list = Store.titles.filter { t ->
        (query.isBlank() || t.title.contains(query, true) || t.genres.any { it.contains(query, true) } || t.description.contains(query, true)) &&
            (cat.isEmpty() || cat in t.categories) &&
            when (filter) {
                "showing" -> t.visible
                "hidden" -> !t.visible
                "featured" -> t.featured
                "series" -> t.episodes.isNotEmpty()
                "kids" -> t.kids
                "nopic" -> t.poster.isBlank() && t.banner.isBlank()
                "nocat" -> t.categories.isEmpty()
                else -> true
            }
    }.let { l ->
        when (sort) {
            "az" -> l.sortedBy { it.title.lowercase() }
            "order" -> l.sortedWith(compareBy<Title> { it.order }.thenByDescending { it.createdAt })
            "year" -> l.sortedByDescending { it.year }
            else -> l.sortedByDescending { it.createdAt }
        }
    }
    val selecting = selected.isNotEmpty()

    Column(Modifier.fillMaxSize()) {
        AnimatedVisibility(selecting) {
            Row(
                Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 12.dp, vertical = 6.dp)
                    .clip(RoundedCornerShape(16.dp))
                    .background(Gold)
                    .padding(horizontal = 4.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                IconButton(onClick = { selected = emptySet() }) { Icon(Icons.Filled.Close, contentDescription = "Stop selecting", tint = Ink) }
                Text("${selected.size}", color = Ink, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
                IconButton(onClick = { selected = list.map { it.id }.toSet() }) { Icon(Icons.Filled.Check, contentDescription = "Select all", tint = Ink) }
                IconButton(onClick = { Store.showMany(selected, true); selected = emptySet() }) { Icon(StudioIcons.Eye, contentDescription = "Show", tint = Ink) }
                IconButton(onClick = { Store.showMany(selected, false); selected = emptySet() }) { Icon(StudioIcons.EyeOff, contentDescription = "Hide", tint = Ink) }
                IconButton(onClick = { Store.featureMany(selected, true); selected = emptySet() }) { Icon(Icons.Filled.Star, contentDescription = "Feature", tint = Ink) }
                IconButton(onClick = { catDialog = true }) { Icon(StudioIcons.Grid, contentDescription = "Categories", tint = Ink) }
                IconButton(onClick = { askDelete = true }) { Icon(Icons.Filled.Delete, contentDescription = "Delete", tint = Ink) }
            }
        }
        LazyColumn(contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 4.dp, bottom = 96.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            item { SearchField("Search titles, genres, words", query, { query = it }) }
            item {
                LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    items(titleFilters, key = { it.first }) { (id, label) ->
                        val n = when (id) {
                            "hidden" -> Store.titles.count { !it.visible }
                            "nopic" -> Store.titles.count { it.poster.isBlank() && it.banner.isBlank() }
                            "nocat" -> Store.titles.count { it.categories.isEmpty() }
                            else -> -1
                        }
                        Pill(if (n > 0) "$label ($n)" else label, filter == id) { Store.titlesFilter = id }
                    }
                }
            }
            if (Store.categories.isNotEmpty()) {
                item {
                    LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        item { Pill("Any category", cat.isEmpty()) { cat = "" } }
                        items(Store.categories, key = { it.id }) { c ->
                            Pill("${c.name} (${Store.titles.count { c.id in it.categories }})", cat == c.id) { cat = if (cat == c.id) "" else c.id }
                        }
                    }
                }
            }
            item {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text("${list.size} title${if (list.size == 1) "" else "s"}", color = TextDim, style = MaterialTheme.typography.labelMedium, modifier = Modifier.weight(1f))
                    Icon(StudioIcons.Sort, contentDescription = null, tint = TextDim, modifier = Modifier.size(16.dp))
                    titleSorts.forEach { (id, label) ->
                        Text(
                            label,
                            color = if (sort == id) Gold else TextDim,
                            fontWeight = if (sort == id) FontWeight.Bold else FontWeight.Normal,
                            style = MaterialTheme.typography.labelMedium,
                            modifier = Modifier.clickable { sort = id }.padding(horizontal = 5.dp, vertical = 4.dp),
                        )
                    }
                }
            }
            if (!selecting && list.size > 1) item { Hint("Tip: press and hold a title to select several at once.") }
            if (list.isEmpty()) {
                item {
                    if (Store.titles.isEmpty()) {
                        EmptyState(StudioIcons.Movie, "No titles yet", "Add your first film or series by link.", "Add a title") { Store.open(Page.EditTitle(null)) }
                    } else {
                        EmptyState(Icons.Filled.Info, "Nothing matches", "Try another word or filter.")
                    }
                }
            }
            items(list, key = { it.id }) { t ->
                val on = t.id in selected
                TitleRow(
                    t,
                    selected = on,
                    selecting = selecting,
                    onClick = {
                        if (selecting) {
                            selected = if (on) selected - t.id else selected + t.id
                        } else {
                            Store.open(Page.EditTitle(t.id))
                        }
                    },
                    onLongClick = { selected = if (on) selected - t.id else selected + t.id },
                )
            }
        }
    }

    if (askDelete) {
        Confirm(
            "Delete ${selected.size} titles?",
            "They disappear from everyone's app. You can undo right after.",
            "Delete",
            { Store.deleteMany(selected); selected = emptySet() },
        ) { askDelete = false }
    }
    if (catDialog) {
        AlertDialog(
            onDismissRequest = { catDialog = false },
            containerColor = Card,
            title = { Text("Categories for ${selected.size} titles", color = TextMain) },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(6.dp)) {
                    if (Store.categories.isEmpty()) Text("Make a category first.", color = TextDim)
                    Store.categories.forEach { c ->
                        val all = Store.titles.filter { it.id in selected }.all { c.id in it.categories }
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text(c.name, color = TextMain, modifier = Modifier.weight(1f))
                            TextButton(onClick = { Store.categoryMany(selected, c.id, !all); catDialog = false }) {
                                Text(if (all) "Take out" else "Add", color = if (all) Danger else Gold, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                }
            },
            confirmButton = { TextButton(onClick = { catDialog = false }) { Text("Done", color = TextMain) } },
        )
    }
}

@Composable
private fun TitleRow(t: Title, selected: Boolean, selecting: Boolean, onClick: () -> Unit, onLongClick: () -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(18.dp))
            .background(if (selected) Gold.copy(alpha = 0.16f) else Card)
            .border(1.dp, if (selected) Gold else Line.copy(alpha = if (Look.dark) 0.6f else 1f), RoundedCornerShape(18.dp))
            .combinedClickable(onClick = onClick, onLongClick = onLongClick)
            .padding(10.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box {
            Thumb(t.poster.ifBlank { t.banner }, Modifier.width(58.dp), ratio = 2f / 3f, corner = 10)
            if (selected) {
                Box(Modifier.padding(4.dp).size(20.dp).clip(CircleShape).background(Gold), contentAlignment = Alignment.Center) {
                    Icon(Icons.Filled.Check, contentDescription = null, tint = Ink, modifier = Modifier.size(14.dp))
                }
            }
        }
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
            Text(t.title.ifBlank { "Untitled" }, color = if (t.visible) TextMain else TextDim, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
            val type = titleTypes.firstOrNull { it.first == t.type }?.second ?: t.type
            val bits = listOfNotNull(
                type,
                t.year.takeIf { it > 0 }?.toString(),
                if (t.episodes.isNotEmpty()) "${t.episodes.size} episodes" else t.minutes.takeIf { it > 0 }?.let { "$it min" },
            )
            Text(bits.joinToString(" · "), color = TextDim, style = MaterialTheme.typography.labelMedium)
            val cats = t.categories.mapNotNull { id -> Store.categories.firstOrNull { it.id == id }?.name }
            FlowRow(horizontalArrangement = Arrangement.spacedBy(4.dp), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                if (t.featured) Tag("Featured", Gold)
                if (!t.visible) Tag("Hidden", Danger)
                if (t.kids) Tag("Kids", Good)
                if (Store.badLinks?.any { it.titleId == t.id } == true) Tag("Link problem", Danger)
                cats.take(2).forEach { Tag(it) }
                if (cats.size > 2) Tag("+${cats.size - 2}")
            }
        }
        if (!selecting) {
            Switch(checked = t.visible, onCheckedChange = { Store.setTitleVisible(t, it) }, colors = studioSwitchColors())
        }
    }
}

// ---------------- Categories ----------------

@Composable
private fun CategoriesTab() {
    val list = Store.categories
    LazyColumn(contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 4.dp, bottom = 96.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        item { Hint("This order is the order of the rows on the app's Home. Use the arrows to move them.") }
        if (list.isEmpty()) item { EmptyState(StudioIcons.Grid, "No categories yet", "Categories become rows and tabs in the app.", "New category") { Store.open(Page.EditCategory(null)) } }
        itemsIndexed(list, key = { _, c -> c.id }) { i, c ->
            val inIt = Store.titles.filter { c.id in it.categories }
            Panel(Modifier.clickable { Store.open(Page.EditCategory(c.id)) }) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        Text(c.name, color = if (c.visible) TextMain else TextDim, fontWeight = FontWeight.Bold, fontSize = 17.sp)
                        Text("${inIt.size} titles · ${cardStyles.firstOrNull { it.first == c.style }?.second ?: c.style}", color = TextDim, style = MaterialTheme.typography.labelMedium)
                    }
                    Column {
                        IconButton(onClick = { Store.moveCategory(c.id, -1) }, enabled = i > 0) {
                            Icon(Icons.Filled.KeyboardArrowUp, contentDescription = "Move up", tint = if (i > 0) TextMain else Line)
                        }
                        IconButton(onClick = { Store.moveCategory(c.id, 1) }, enabled = i < list.lastIndex) {
                            Icon(Icons.Filled.KeyboardArrowDown, contentDescription = "Move down", tint = if (i < list.lastIndex) TextMain else Line)
                        }
                    }
                }
                if (inIt.isNotEmpty()) {
                    val few = inIt.take(5)
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        few.forEach { t -> Thumb(t.poster.ifBlank { t.banner }, Modifier.weight(1f), ratio = 2f / 3f, corner = 8) }
                        repeat(5 - few.size) { Spacer(Modifier.weight(1f)) }
                    }
                }
                FlowRow(horizontalArrangement = Arrangement.spacedBy(4.dp), verticalArrangement = Arrangement.spacedBy(3.dp)) {
                    if (!c.visible) Tag("Hidden", Danger)
                    if (c.visible && c.onHome) Tag("Home row")
                    if (c.visible && c.asTab) Tag("Top tab")
                    if (Store.config.nav.any { it.id == "cat:${c.id}" && it.visible }) Tag("Bottom tab", Gold)
                    if (c.visible && inIt.none { it.visible }) Tag("Nothing showing", Gold)
                }
            }
        }
    }
}

// ---------------- Banners ----------------

@Composable
private fun BannersTab() {
    val list = Store.banners
    LazyColumn(contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 4.dp, bottom = 96.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        item {
            Hint(
                if (Store.config.heroSource == "banners") "These slide at the top of the app's Home, in this order."
                else "The app's top slider is set to \"${Store.config.heroSource}\", so banners don't show. Change it in App > Home layout.",
                if (Store.config.heroSource == "banners") TextDim else Gold,
            )
        }
        if (list.isEmpty()) item { EmptyState(StudioIcons.Image, "No banners yet", "Without banners the slider shows featured titles.", "New banner") { Store.open(Page.EditBanner(null)) } }
        itemsIndexed(list, key = { _, b -> b.id }) { i, b ->
            Column(
                Modifier
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(20.dp))
                    .background(Card)
                    .clickable { Store.open(Page.EditBanner(b.id)) },
            ) {
                Box {
                    Thumb(b.image, Modifier.fillMaxWidth(), ratio = 2f, corner = 0)
                    Box(
                        Modifier
                            .matchParentSize()
                            .background(Brush.verticalGradient(listOf(Color.Transparent, Color.Black.copy(alpha = 0.75f)))),
                    )
                    Column(Modifier.align(Alignment.BottomStart).padding(14.dp)) {
                        Text(b.title.ifBlank { "No big text" }, color = Color.White, fontWeight = FontWeight.Bold, fontSize = 18.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        if (b.subtitle.isNotBlank()) Text(b.subtitle, color = Color.White.copy(alpha = 0.8f), style = MaterialTheme.typography.labelMedium, maxLines = 1)
                    }
                    Box(Modifier.align(Alignment.TopStart).padding(10.dp)) { Tag("#${i + 1}", Color.White) }
                }
                Row(Modifier.padding(start = 14.dp, end = 4.dp), verticalAlignment = Alignment.CenterVertically) {
                    val target = Store.titles.firstOrNull { it.id == b.titleId }?.title?.let { "Plays $it" }
                        ?: b.link.takeIf { it.isNotBlank() }?.let { "Opens a web link" } ?: "Opens nothing"
                    Text(target, color = TextDim, style = MaterialTheme.typography.labelMedium, modifier = Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                    IconButton(onClick = { Store.moveBanner(b.id, -1) }, enabled = i > 0) { Icon(Icons.Filled.KeyboardArrowUp, contentDescription = "Move up", tint = if (i > 0) TextMain else Line) }
                    IconButton(onClick = { Store.moveBanner(b.id, 1) }, enabled = i < list.lastIndex) { Icon(Icons.Filled.KeyboardArrowDown, contentDescription = "Move down", tint = if (i < list.lastIndex) TextMain else Line) }
                    Switch(checked = b.visible, onCheckedChange = { Store.setBannerVisible(b, it) }, colors = studioSwitchColors())
                }
            }
        }
    }
}

// ---------------- App ----------------

data class Section(val id: String, val title: String, val sub: String, val icon: ImageVector)

val controlSections = listOf(
    Section("look", "Look", "App name, main colour, light or dark", StudioIcons.Paint),
    Section("home", "Home layout", "Top slider, built-in films, rows, footer", Icons.Filled.Home),
    Section("nav", "Bottom tabs", "Show, hide, rename, reorder, add category tabs", StudioIcons.Tabs),
    Section("features", "Features", "Turn app features on or off", StudioIcons.Bolt),
    Section("update", "App update", "Offer a new version, or force it", StudioIcons.Cloud),
    Section("announcement", "Notice", "A popup message for everyone", Icons.Filled.Notifications),
    Section("maintenance", "Maintenance", "Close the app with a message", Icons.Filled.Warning),
    Section("website", "Website", "Text for the website (when you have one)", StudioIcons.Web),
    Section("account", "Account", "Project, reload, sign out", Icons.Filled.Settings),
)

val toolSections = listOf(
    Section("preview", "Phone preview", "See the app's Home as people see it", StudioIcons.Phone),
    Section("links", "Check all links", "Find videos and pictures that don't load", StudioIcons.Link),
    Section("backup", "Backup and restore", "Save everything to a file, or bring it back", StudioIcons.Cloud),
    Section("activity", "Recent changes", "What was changed from this phone", StudioIcons.History),
)

@Composable
private fun AppTab() {
    LazyColumn(contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 4.dp, bottom = 24.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        item { GroupLabel("Studio appearance") }
        item { Panel { ThemePicker() } }
        item { GroupLabel("Control the app") }
        item {
            Panel {
                controlSections.filter { it.id != "account" }.forEach { s ->
                    Tile(s.icon, s.title, s.sub) { Store.open(Page.Control(s.id)) }
                }
            }
        }
        item { GroupLabel("Tools") }
        item {
            Panel {
                toolSections.forEach { s ->
                    Tile(s.icon, s.title, s.sub, tint = Coral) { Store.open(Page.Tool(s.id)) }
                }
            }
        }
        item { GroupLabel("Account") }
        item {
            Panel {
                Tile(Icons.Filled.Settings, "Account", "${Store.api.email} · ${Store.api.projectId}", tint = TextDim) { Store.open(Page.Control("account")) }
                Tile(Icons.Filled.Info, "How it works", "Adding titles, categories and updates", tint = TextDim) { Store.open(Page.Help) }
                Tile(Icons.Filled.Build, "Reload everything", "Read the backend again", tint = TextDim) { Store.reload(); Store.message = "Reloading..." }
            }
        }
        item { Hint("Reelune Studio $STUDIO_VERSION", TextDim.copy(alpha = 0.7f)) }
    }
}

const val STUDIO_VERSION = "1.1"
