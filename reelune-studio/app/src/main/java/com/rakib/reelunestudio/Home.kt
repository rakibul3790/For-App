@file:OptIn(ExperimentalLayoutApi::class)

package com.rakib.reelunestudio

import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.List
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material.icons.filled.KeyboardArrowRight
import androidx.compose.material.icons.filled.KeyboardArrowUp
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.Refresh
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.Star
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
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp

private data class HomeTab(val label: String, val icon: ImageVector)

private val homeTabs = listOf(
    HomeTab("Dashboard", Icons.Filled.Home),
    HomeTab("Titles", Icons.Filled.PlayArrow),
    HomeTab("Categories", Icons.AutoMirrored.Filled.List),
    HomeTab("Banners", Icons.Filled.Star),
    HomeTab("App", Icons.Filled.Settings),
)

@Composable
fun HomeScreen(tab: Int) {
    Scaffold(
        containerColor = Bg,
        topBar = {
            TopBar(
                if (tab == 0) "Reelune Studio" else homeTabs[tab].label,
                actions = { IconButton(onClick = { Store.reload() }) { Icon(Icons.Filled.Refresh, contentDescription = "Reload") } },
            )
        },
        bottomBar = {
            NavigationBar(containerColor = Card) {
                homeTabs.forEachIndexed { i, t ->
                    NavigationBarItem(
                        selected = i == tab,
                        onClick = { Store.goHome(i) },
                        icon = { Icon(t.icon, contentDescription = null) },
                        label = { Text(t.label, maxLines = 1) },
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
                FloatingActionButton(onClick = add, containerColor = Gold, contentColor = Ink) {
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

@Composable
private fun Dashboard() {
    val cfg = Store.config
    LazyColumn(contentPadding = PaddingValues(16.dp), verticalArrangement = Arrangement.spacedBy(12.dp)) {
        if (!Store.hasConfig && !Store.loading) {
            item {
                Panel {
                    SectionTitle("First step")
                    Text("Your backend is empty. Set it up once, with the app's normal look and four starting categories.", color = TextMain)
                    GoldButton("Set up the backend", { Store.setUpStarter() }, Modifier.fillMaxWidth(), enabled = !Store.busy)
                }
            }
        }
        item {
            Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                Stat("Titles", Store.titles.size, Modifier.weight(1f)) { Store.goHome(1) }
                Stat("Categories", Store.categories.size, Modifier.weight(1f)) { Store.goHome(2) }
                Stat("Banners", Store.banners.size, Modifier.weight(1f)) { Store.goHome(3) }
            }
        }
        item {
            Panel {
                SectionTitle("Live in the app now")
                StatusLine(
                    if (cfg.maintenance.on) "Maintenance is ON. The app shows a message instead of content." else "App is open for everyone.",
                    if (cfg.maintenance.on) Danger else Good,
                ) { Store.open(Page.Control("maintenance")) }
                StatusLine(
                    if (cfg.update.versionCode > 0) "Update offered: ${cfg.update.versionName.ifBlank { "version ${cfg.update.versionCode}" }}" +
                        if (cfg.update.force) " (forced)" else "" else "No update offered.",
                    if (cfg.update.versionCode > 0) Gold else TextDim,
                ) { Store.open(Page.Control("update")) }
                StatusLine(
                    if (cfg.announcement.on) "Notice showing: ${cfg.announcement.title.ifBlank { "untitled" }}" else "No notice showing.",
                    if (cfg.announcement.on) Gold else TextDim,
                ) { Store.open(Page.Control("announcement")) }
                val hidden = Store.titles.count { !it.visible }
                StatusLine(
                    "${Store.titles.size - hidden} titles showing" + if (hidden > 0) ", $hidden hidden" else "",
                    TextDim,
                ) { Store.goHome(1) }
            }
        }
        item {
            Panel {
                SectionTitle("Quick actions")
                FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    GoldButton("Add a title", { Store.open(Page.EditTitle(null)) })
                    PlainButton("New category", { Store.open(Page.EditCategory(null)) })
                    PlainButton("Send a notice", { Store.open(Page.Control("announcement")) })
                    PlainButton("Offer an update", { Store.open(Page.Control("update")) })
                    PlainButton("Change the look", { Store.open(Page.Control("look")) })
                    PlainButton("Bottom tabs", { Store.open(Page.Control("nav")) })
                }
            }
        }
        val recent = Store.titles.sortedByDescending { it.createdAt }.take(8)
        if (recent.isNotEmpty()) {
            item { SectionTitle("Recently added") }
            item {
                LazyRow(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    items(recent, key = { it.id }) { t ->
                        Column(Modifier.width(120.dp).clickable { Store.open(Page.EditTitle(t.id)) }) {
                            Thumb(t.poster.ifBlank { t.banner }, Modifier.fillMaxWidth(), ratio = 2f / 3f)
                            Text(t.title, color = TextMain, style = MaterialTheme.typography.labelMedium, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        }
                    }
                }
            }
        }
        item {
            Panel(Modifier.clickable { Store.open(Page.Help) }) {
                SectionTitle("Help")
                Text("How adding titles, categories and updates works.", color = TextDim)
            }
        }
        item { Spacer(Modifier.size(80.dp)) }
    }
}

@Composable
private fun Stat(label: String, n: Int, modifier: Modifier, onClick: () -> Unit) {
    Panel(modifier.clickable(onClick = onClick)) {
        Text("$n", color = Gold, style = MaterialTheme.typography.headlineMedium, fontWeight = FontWeight.Bold)
        Text(label, color = TextDim, style = MaterialTheme.typography.labelMedium)
    }
}

@Composable
private fun StatusLine(text: String, color: androidx.compose.ui.graphics.Color, onClick: () -> Unit) {
    Row(
        Modifier.fillMaxWidth().clickable(onClick = onClick).padding(vertical = 6.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Dot(color)
        Spacer(Modifier.width(10.dp))
        Text(text, color = TextMain, modifier = Modifier.weight(1f), style = MaterialTheme.typography.bodyMedium)
        Icon(Icons.Filled.KeyboardArrowRight, contentDescription = null, tint = TextDim)
    }
}

// ---------------- Titles ----------------

@Composable
private fun TitlesTab() {
    var query by rememberSaveable { mutableStateOf("") }
    var cat by rememberSaveable { mutableStateOf("") }
    val list = Store.titles.filter { t ->
        (query.isBlank() || t.title.contains(query, true) || t.genres.any { it.contains(query, true) }) &&
            when (cat) {
                "" -> true
                "-" -> t.categories.isEmpty()
                else -> cat in t.categories
            }
    }
    LazyColumn(contentPadding = PaddingValues(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        item { Field("Search titles", query, { query = it }) }
        item {
            LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                item { Pill("All (${Store.titles.size})", cat == "") { cat = "" } }
                items(Store.categories, key = { it.id }) { c ->
                    Pill("${c.name} (${Store.titles.count { c.id in it.categories }})", cat == c.id) { cat = c.id }
                }
                item { Pill("No category", cat == "-") { cat = "-" } }
            }
        }
        if (list.isEmpty()) {
            item {
                Panel {
                    Text(if (Store.titles.isEmpty()) "No titles yet. Tap + to add your first one." else "Nothing matches.", color = TextDim)
                }
            }
        }
        items(list, key = { it.id }) { t -> TitleRow(t) }
        item { Spacer(Modifier.size(80.dp)) }
    }
}

@Composable
private fun TitleRow(t: Title) {
    Row(
        Modifier
            .fillMaxWidth()
            .clickable { Store.open(Page.EditTitle(t.id)) }
            .padding(vertical = 2.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Thumb(t.poster.ifBlank { t.banner }, Modifier.width(56.dp), ratio = 2f / 3f)
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(3.dp)) {
            Text(t.title.ifBlank { "Untitled" }, color = if (t.visible) TextMain else TextDim, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
            val type = titleTypes.firstOrNull { it.first == t.type }?.second ?: t.type
            val bits = listOfNotNull(
                type,
                t.year.takeIf { it > 0 }?.toString(),
                if (t.episodes.isNotEmpty()) "${t.episodes.size} episodes" else null,
            )
            Text(bits.joinToString(" · "), color = TextDim, style = MaterialTheme.typography.labelMedium)
            val cats = t.categories.mapNotNull { id -> Store.categories.firstOrNull { it.id == id }?.name }
            Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                if (t.featured) Tag("Featured", Gold)
                if (!t.visible) Tag("Hidden", Danger)
                if (cats.isNotEmpty()) Text(cats.joinToString(", "), color = TextDim, style = MaterialTheme.typography.labelSmall, maxLines = 1, overflow = TextOverflow.Ellipsis)
            }
        }
        Switch(
            checked = t.visible,
            onCheckedChange = { Store.setTitleVisible(t, it) },
            colors = SwitchDefaults.colors(checkedTrackColor = Gold, checkedThumbColor = Ink),
        )
    }
}

// ---------------- Categories ----------------

@Composable
private fun CategoriesTab() {
    val list = Store.categories
    LazyColumn(contentPadding = PaddingValues(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        item { Hint("The order here is the order of the rows on the app's Home. Use the arrows to move them.") }
        if (list.isEmpty()) item { Panel { Text("No categories yet. Tap + to add one.", color = TextDim) } }
        itemsIndexed(list, key = { _, c -> c.id }) { i, c ->
            Panel(Modifier.clickable { Store.open(Page.EditCategory(c.id)) }) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                        Text(c.name, color = if (c.visible) TextMain else TextDim, fontWeight = FontWeight.SemiBold)
                        val n = Store.titles.count { c.id in it.categories }
                        Text("$n titles · ${cardStyles.firstOrNull { it.first == c.style }?.second ?: c.style}", color = TextDim, style = MaterialTheme.typography.labelMedium)
                        Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                            if (!c.visible) Tag("Hidden", Danger)
                            if (c.visible && c.onHome) Tag("Home row")
                            if (c.visible && c.asTab) Tag("Top tab")
                            if (Store.config.nav.any { it.id == "cat:${c.id}" && it.visible }) Tag("Bottom tab", Gold)
                        }
                    }
                    Column {
                        IconButton(onClick = { Store.moveCategory(c.id, -1) }, enabled = i > 0) {
                            Icon(Icons.Filled.KeyboardArrowUp, contentDescription = "Move up")
                        }
                        IconButton(onClick = { Store.moveCategory(c.id, 1) }, enabled = i < list.lastIndex) {
                            Icon(Icons.Filled.KeyboardArrowDown, contentDescription = "Move down")
                        }
                    }
                }
            }
        }
        item { Spacer(Modifier.size(80.dp)) }
    }
}

// ---------------- Banners ----------------

@Composable
private fun BannersTab() {
    val list = Store.banners
    LazyColumn(contentPadding = PaddingValues(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        item {
            Hint(
                if (Store.config.heroSource == "banners") "These slide at the top of the app's Home, in this order."
                else "The app's top slider is set to \"${Store.config.heroSource}\", so banners don't show. Change it in App > Home layout.",
                if (Store.config.heroSource == "banners") TextDim else Gold,
            )
        }
        if (list.isEmpty()) item { Panel { Text("No banners yet. Tap + to add one. Without banners the slider shows featured titles.", color = TextDim) } }
        itemsIndexed(list, key = { _, b -> b.id }) { i, b ->
            Panel(Modifier.clickable { Store.open(Page.EditBanner(b.id)) }) {
                Box { Thumb(b.image, Modifier.fillMaxWidth(), ratio = 16f / 7f) }
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Column(Modifier.weight(1f)) {
                        Text(b.title.ifBlank { "No title" }, color = if (b.visible) TextMain else TextDim, fontWeight = FontWeight.SemiBold)
                        val target = Store.titles.firstOrNull { it.id == b.titleId }?.title?.let { "Opens $it" }
                            ?: b.link.takeIf { it.isNotBlank() }?.let { "Opens a web link" } ?: "Opens nothing"
                        Text(target + if (!b.visible) " · Hidden" else "", color = TextDim, style = MaterialTheme.typography.labelMedium)
                    }
                    IconButton(onClick = { Store.moveBanner(b.id, -1) }, enabled = i > 0) { Icon(Icons.Filled.KeyboardArrowUp, contentDescription = "Move up") }
                    IconButton(onClick = { Store.moveBanner(b.id, 1) }, enabled = i < list.lastIndex) { Icon(Icons.Filled.KeyboardArrowDown, contentDescription = "Move down") }
                }
            }
        }
        item { Spacer(Modifier.size(80.dp)) }
    }
}

// ---------------- App ----------------

val controlSections = listOf(
    Triple("look", "Look", "App name, main colour, light or dark"),
    Triple("home", "Home layout", "Top slider, built-in films, rows, footer"),
    Triple("nav", "Bottom tabs", "Show, hide, rename, reorder, add category tabs"),
    Triple("features", "Features", "Turn app features on or off"),
    Triple("update", "App update", "Offer a new version, or force it"),
    Triple("announcement", "Notice", "A popup message for everyone"),
    Triple("maintenance", "Maintenance", "Close the app with a message"),
    Triple("website", "Website", "Text for the website (when you have one)"),
    Triple("account", "Account", "Project, reload, sign out"),
)

@Composable
private fun AppTab() {
    LazyColumn(contentPadding = PaddingValues(16.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
        items(controlSections, key = { it.first }) { (id, title, sub) ->
            Panel(Modifier.clickable { Store.open(Page.Control(id)) }) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Column(Modifier.weight(1f)) {
                        Text(title, color = TextMain, fontWeight = FontWeight.SemiBold)
                        Text(sub, color = TextDim, style = MaterialTheme.typography.labelMedium)
                    }
                    Icon(Icons.Filled.KeyboardArrowRight, contentDescription = null, tint = TextDim)
                }
            }
        }
        item { Spacer(Modifier.size(24.dp)) }
    }
}
