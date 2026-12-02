@file:OptIn(ExperimentalLayoutApi::class)

package com.rakib.reelunestudio

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material.icons.filled.KeyboardArrowUp
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp

private val accentPresets = listOf(
    "" to "Gold (default)",
    "#E50914" to "Red",
    "#3D8BFF" to "Blue",
    "#2ECC71" to "Green",
    "#9B5CFF" to "Purple",
    "#FF4F9A" to "Pink",
    "#1EC8C8" to "Teal",
    "#FF8A00" to "Orange",
)

private fun hexColor(hex: String): Color? {
    val h = hex.trim().removePrefix("#")
    if (h.length != 6) return null
    return h.toLongOrNull(16)?.let { Color(0xFF000000 or it) }
}

/** One settings page. Changes stay on the phone until Save. */
@Composable
fun ControlScreen(section: String) {
    val name = controlSections.firstOrNull { it.id == section }?.title ?: "Settings"
    var c by remember(section, Store.config.contentVersion) { mutableStateOf(Store.config) }
    val changed = c != Store.config
    val saves = section != "account" && section != "announcement" && section != "update"

    Column(Modifier.fillMaxSize()) {
        TopBar(name, onBack = { Store.back() }) {
            if (saves) {
                TextButton(onClick = { Store.saveConfig(c) }, enabled = changed && !Store.busy) {
                    Text(if (Store.busy) "Saving..." else "Save", color = if (changed) Gold else TextDim, fontWeight = FontWeight.Bold)
                }
            }
        }
        Column(
            Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            when (section) {
                "look" -> LookSection(c) { c = it }
                "home" -> HomeLayoutSection(c) { c = it }
                "nav" -> NavSection(c) { c = it }
                "features" -> FeaturesSection(c) { c = it }
                "maintenance" -> MaintenanceSection(c) { c = it }
                "update" -> UpdateSection()
                "announcement" -> AnnouncementSection()
                "website" -> WebsiteSection(c) { c = it }
                else -> AccountSection()
            }
            if (saves) {
                GoldButton(if (changed) "Save changes" else "No changes", { Store.saveConfig(c) }, Modifier.fillMaxWidth(), enabled = changed && !Store.busy)
                Hint("Apps pick up changes the next time they open, or within a minute.")
            }
            Spacer(Modifier.size(120.dp))
        }
    }
}

@Composable
private fun LookSection(c: AppConfig, set: (AppConfig) -> Unit) {
    Panel {
        SectionTitle("App name")
        Field("Name at the top of Home", c.appTitle, { set(c.copy(appTitle = it)) }, placeholder = "REELUNE")
    }
    Panel {
        SectionTitle("Main colour")
        FlowRow(horizontalArrangement = Arrangement.spacedBy(10.dp), verticalArrangement = Arrangement.spacedBy(10.dp)) {
            accentPresets.forEach { (hex, label) ->
                val col = hexColor(hex) ?: Gold
                val on = c.accent.equals(hex, true)
                Column(horizontalAlignment = Alignment.CenterHorizontally, modifier = Modifier.clickable { set(c.copy(accent = hex)) }) {
                    Box(
                        Modifier
                            .size(40.dp)
                            .clip(CircleShape)
                            .background(col)
                            .border(if (on) 3.dp else 0.dp, if (on) TextMain else Color.Transparent, CircleShape),
                    )
                    Text(label.substringBefore(" ("), color = if (on) TextMain else TextDim, style = MaterialTheme.typography.labelSmall)
                }
            }
        }
        Field("Or type a colour code", c.accent, { set(c.copy(accent = it.trim().take(7))) }, placeholder = "#F2B33D")
        if (c.accent.isNotBlank() && hexColor(c.accent) == null) Hint("A colour code looks like #F2B33D.", Danger)
        Hint("Buttons, highlights and the logo use this colour.")
    }
    Panel {
        SectionTitle("Theme for new users")
        Choices(listOf("dark" to "Dark", "light" to "Light", "system" to "Same as phone"), c.defaultTheme) { set(c.copy(defaultTheme = it)) }
        Hint("People who already picked a theme in the app keep theirs.")
    }
}

@Composable
private fun HomeLayoutSection(c: AppConfig, set: (AppConfig) -> Unit) {
    Panel {
        SectionTitle("Big slider at the top")
        Choices(listOf("banners" to "My banners", "featured" to "Featured titles", "off" to "Off"), c.heroSource) { set(c.copy(heroSource = it)) }
        Hint("With \"My banners\" and no banners yet, it shows featured titles.")
    }
    Panel {
        SectionTitle("Built-in free films")
        SwitchRow("Include the built-in free catalog", c.builtInCatalog, { set(c.copy(builtInCatalog = it)) }, "The public-domain and free films that come with the app.")
        SwitchRow("Their tabs at the top (Movies, Anime...)", c.builtInTabs, { set(c.copy(builtInTabs = it)) }, enabled = c.builtInCatalog)
        SwitchRow("Their rows on Home", c.builtInRows, { set(c.copy(builtInRows = it)) }, enabled = c.builtInCatalog)
        SwitchRow("Genre rows (Comedy, Sci-fi...)", c.genreRows, { set(c.copy(genreRows = it)) })
    }
    Panel {
        SectionTitle("Rows")
        SwitchRow("Shorts row", c.features.shortsRow, { set(c.copy(features = c.features.copy(shortsRow = it))) })
        SwitchRow("\"Because you watched\" row", c.features.becauseYouWatched, { set(c.copy(features = c.features.copy(becauseYouWatched = it))) })
        Hint("Your own categories' rows are set in each category. Their order is the order in the Categories tab.")
    }
    Panel {
        SectionTitle("Footer")
        Field("Small text at the bottom of Home", c.footer, { set(c.copy(footer = it)) }, singleLine = false, minLines = 2)
    }
}

@Composable
private fun NavSection(c: AppConfig, set: (AppConfig) -> Unit) {
    val nav = c.nav
    fun setNav(n: List<NavTab>) = set(c.copy(nav = n))
    val shown = nav.count { it.visible }

    Hint("These are the tabs at the bottom of the app. Home is always first and always on. The app shows up to 6 tabs.")
    if (shown > 6) Hint("$shown tabs are on. Only the first 6 show.", Gold)
    nav.forEachIndexed { i, tab ->
        val isHome = tab.id == "home"
        val cat = if (tab.id.startsWith("cat:")) Store.categories.firstOrNull { it.id == tab.id.removePrefix("cat:") } else null
        val defaultName = builtInTabNames[tab.id] ?: cat?.name ?: "Missing category"
        fun edit(n: NavTab) = setNav(nav.toMutableList().also { it[i] = n })
        Panel {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) {
                    Text(tab.label.ifBlank { defaultName }, color = if (tab.visible) TextMain else TextDim, fontWeight = FontWeight.SemiBold)
                    Text(if (cat != null || tab.id.startsWith("cat:")) "Category: $defaultName" else "Built-in page", color = TextDim, style = MaterialTheme.typography.labelSmall)
                }
                if (!isHome) {
                    IconButton(onClick = { setNav(nav.toMutableList().also { val x = it.removeAt(i); it.add(i - 1, x) }) }, enabled = i > 1) {
                        Icon(Icons.Filled.KeyboardArrowUp, contentDescription = "Move up")
                    }
                    IconButton(onClick = { setNav(nav.toMutableList().also { val x = it.removeAt(i); it.add(i + 1, x) }) }, enabled = i < nav.lastIndex) {
                        Icon(Icons.Filled.KeyboardArrowDown, contentDescription = "Move down")
                    }
                }
                Switch(
                    checked = tab.visible || isHome,
                    onCheckedChange = { edit(tab.copy(visible = it)) },
                    enabled = !isHome,
                    colors = SwitchDefaults.colors(checkedTrackColor = Gold, checkedThumbColor = Ink),
                )
            }
            Field("Name on the tab", tab.label, { edit(tab.copy(label = it)) }, placeholder = defaultName)
            if (tab.id.startsWith("cat:")) {
                Text("Icon", color = TextDim, style = MaterialTheme.typography.labelMedium)
                Choices(tabIcons.map { it to it.replaceFirstChar { ch -> ch.uppercase() } }, tab.icon) { edit(tab.copy(icon = it)) }
                TextButton(onClick = { setNav(nav.filterIndexed { j, _ -> j != i }) }) {
                    Icon(Icons.Filled.Delete, contentDescription = null, tint = Danger)
                    Spacer(Modifier.size(6.dp))
                    Text("Remove this tab", color = Danger)
                }
            }
        }
    }
    // Built-in pages someone removed by mistake can come back.
    val missing = builtInTabNames.keys.filter { id -> nav.none { it.id == id } }
    val free = Store.categories.filter { cat -> nav.none { it.id == "cat:${cat.id}" } }
    if (missing.isNotEmpty() || free.isNotEmpty()) {
        Panel {
            SectionTitle("Add a tab")
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                missing.forEach { id ->
                    Pill("+ ${builtInTabNames.getValue(id)}", false) {
                        val n = NavTab(id, builtInTabNames.getValue(id))
                        setNav(if (id == "home") listOf(n) + nav else nav + n)
                    }
                }
                free.forEach { cat -> Pill("+ ${cat.name}", false) { setNav(nav + NavTab("cat:${cat.id}", cat.name, true, "grid")) } }
            }
            Hint("A category tab opens a page with all its titles.")
        }
    }
    PlainButton("Back to the normal tabs", { setNav(defaultNav) }, Modifier.fillMaxWidth())
}

@Composable
private fun FeaturesSection(c: AppConfig, set: (AppConfig) -> Unit) {
    val f = c.features
    fun s(n: Features) = set(c.copy(features = n))
    Panel {
        SectionTitle("Watching")
        SwitchRow("Search", f.search, { s(f.copy(search = it)) }, "The search button on Home.")
        SwitchRow("Downloads", f.downloads, { s(f.copy(downloads = it)) }, "Save videos to watch offline.")
        SwitchRow("Audio only", f.audioOnly, { s(f.copy(audioOnly = it)) }, "Listen with the screen off.")
        SwitchRow("Cast to TV", f.cast, { s(f.copy(cast = it)) })
        SwitchRow("Share", f.share, { s(f.copy(share = it)) })
        SwitchRow("Comments", f.comments, { s(f.copy(comments = it)) }, "The comments area under videos.")
    }
    Panel {
        SectionTitle("Extras")
        SwitchRow("Movie info from TMDB", f.tmdb, { s(f.copy(tmdb = it)) }, "The TMDB key box in Settings and the info it adds.")
        SwitchRow("Phone videos", f.phoneVideos, { s(f.copy(phoneVideos = it)) }, "Play videos saved on the phone.")
        SwitchRow("Shorts row on Home", f.shortsRow, { s(f.copy(shortsRow = it)) })
        SwitchRow("\"Because you watched\" row", f.becauseYouWatched, { s(f.copy(becauseYouWatched = it)) })
    }
}

@Composable
private fun MaintenanceSection(c: AppConfig, set: (AppConfig) -> Unit) {
    val m = c.maintenance
    Panel {
        SwitchRow(
            "Maintenance mode",
            m.on,
            { set(c.copy(maintenance = m.copy(on = it))) },
            "When on, everyone sees your message instead of the app.",
        )
        Field("Heading", m.title, { set(c.copy(maintenance = m.copy(title = it))) }, placeholder = "Back soon")
        Field("Message", m.message, { set(c.copy(maintenance = m.copy(message = it))) }, singleLine = false, minLines = 3, placeholder = "We're improving Reelune. Please try again in a little while.")
    }
    if (m.on) Hint("Remember to turn this off when you're done.", Gold)
}

@Composable
private fun UpdateSection() {
    val cur = Store.config.update
    var code by remember { mutableStateOf(cur.versionCode.takeIf { it > 0 }?.toString().orEmpty()) }
    var name by remember { mutableStateOf(cur.versionName) }
    var url by remember { mutableStateOf(cur.apkUrl.ifBlank { "https://github.com/rakibul3790/for-app/releases/download/reelune-latest/reelune.apk" }) }
    var notes by remember { mutableStateOf(cur.notes) }
    var force by remember { mutableStateOf(cur.force) }

    Panel {
        SectionTitle("Now")
        Text(
            if (cur.versionCode > 0) "Offering ${cur.versionName.ifBlank { "version ${cur.versionCode}" }} (number ${cur.versionCode})" + if (cur.force) ", forced." else "."
            else "No update offered.",
            color = TextMain,
        )
    }
    Panel {
        SectionTitle("Offer an update")
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            NumberField("Version number", code, { code = it.take(6) }, Modifier.weight(1f))
            Field("Version name", name, { name = it }, Modifier.weight(1f), placeholder = "2.5")
        }
        Hint("Every app with a lower version number sees the popup. Reelune 2.6 is number 8, so the next build is 9.")
        Field("Download link", url, { url = it })
        Field("What's new", notes, { notes = it }, singleLine = false, minLines = 3)
        SwitchRow("Force the update", force, { force = it }, "The popup can't be closed, so people must update to keep using the app.")
        GoldButton(
            "Send update to all apps",
            {
                Store.saveConfig(
                    Store.config.copy(update = UpdateInfo(code.toIntOrNull() ?: 0, name.trim(), url.trim(), notes.trim(), force)),
                    "Update sent. Apps show it when they open.",
                )
            },
            Modifier.fillMaxWidth(),
            enabled = (code.toIntOrNull() ?: 0) > 0 && looksLikeLink(url) && !Store.busy,
        )
        if (cur.versionCode > 0) {
            PlainButton("Stop offering the update", { Store.saveConfig(Store.config.copy(update = UpdateInfo()), "Update popup turned off.") }, Modifier.fillMaxWidth())
        }
    }
}

@Composable
private fun AnnouncementSection() {
    val cur = Store.config.announcement
    var title by remember { mutableStateOf(cur.title) }
    var message by remember { mutableStateOf(cur.message) }
    var image by remember { mutableStateOf(cur.image) }
    var button by remember { mutableStateOf(cur.buttonText) }
    var link by remember { mutableStateOf(cur.buttonUrl) }
    var notify by remember { mutableStateOf(cur.notify) }

    Panel {
        SectionTitle("Now")
        Text(if (cur.on) "Showing: ${cur.title.ifBlank { "untitled" }}" else "No notice showing.", color = TextMain)
    }
    Panel {
        SectionTitle("New notice")
        Field("Heading", title, { title = it })
        Field("Message", message, { message = it }, singleLine = false, minLines = 3)
        Field("Picture link (optional)", image, { image = it })
        if (image.isNotBlank()) Thumb(image, Modifier.fillMaxWidth(), ratio = 16f / 9f)
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            Field("Button text (optional)", button, { button = it }, Modifier.weight(1f), placeholder = "Watch now")
            Field("Button link", link, { link = it }, Modifier.weight(1f))
        }
        SwitchRow("Also send a phone notification", notify, { notify = it }, "Apps check about once an hour, so it can arrive up to an hour later.")
        GoldButton(
            "Send to everyone",
            {
                val a = Announcement(true, newId(), title.trim(), message.trim(), image.trim(), button.trim(), link.trim(), notify)
                Store.rememberNotice(a)
                Store.saveConfig(Store.config.copy(announcement = a), "Notice sent. Each person sees it once.")
            },
            Modifier.fillMaxWidth(),
            enabled = (title.isNotBlank() || message.isNotBlank()) && !Store.busy,
        )
        Hint("Each person sees a notice once. Sending again shows it again as a new notice.")
        if (cur.on) {
            PlainButton("Take the notice down", { Store.saveConfig(Store.config.copy(announcement = cur.copy(on = false)), "Notice taken down.") }, Modifier.fillMaxWidth())
        }
    }
    if (Store.notices.isNotEmpty()) {
        Panel {
            SectionTitle("Sent before")
            Store.notices.forEach { n ->
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Column(Modifier.weight(1f)) {
                        Text(n.title.ifBlank { "Untitled" }, color = TextMain, fontWeight = FontWeight.SemiBold, maxLines = 1)
                        if (n.message.isNotBlank()) Text(n.message, color = TextDim, maxLines = 1, style = MaterialTheme.typography.labelMedium)
                    }
                    TextButton(onClick = {
                        title = n.title; message = n.message; image = n.image; button = n.buttonText; link = n.buttonUrl; notify = n.notify
                        Store.message = "Filled in. Check it, then send."
                    }) { Text("Use again", color = Gold) }
                }
            }
        }
    }
}

@Composable
private fun WebsiteSection(c: AppConfig, set: (AppConfig) -> Unit) {
    val w = c.website
    fun s(n: Website) = set(c.copy(website = n))
    Hint("Reelune has no website yet. A website built later can read these and the same titles and categories, so it stays in step with the app.")
    Panel {
        Field("Site title", w.title, { s(w.copy(title = it)) }, placeholder = "Reelune")
        Field("Tagline", w.tagline, { s(w.copy(tagline = it)) })
        Field("About", w.about, { s(w.copy(about = it)) }, singleLine = false, minLines = 3)
        Field("Contact", w.contact, { s(w.copy(contact = it)) })
        Field("App download link", w.downloadUrl, { s(w.copy(downloadUrl = it)) })
    }
}

@Composable
private fun AccountSection() {
    var askOut by remember { mutableStateOf(false) }
    Panel {
        SectionTitle("Look")
        ThemePicker()
    }
    Panel {
        SectionTitle("Connected to")
        Text("Project: ${Store.api.projectId}", color = TextMain)
        Text("Signed in as ${Store.api.email}", color = TextDim)
    }
    PlainButton("Reload everything", { Store.reload(); Store.message = "Reloading..." }, Modifier.fillMaxWidth())
    PlainButton("How it works", { Store.open(Page.Help) }, Modifier.fillMaxWidth())
    PlainButton("Sign out", { askOut = true }, Modifier.fillMaxWidth(), color = Danger)
    Hint("Reelune Studio $STUDIO_VERSION")
    if (askOut) Confirm("Sign out?", "You'll need your password to come back in.", "Sign out", { Store.signOut() }) { askOut = false }
}

@Composable
fun HelpScreen() {
    Column(Modifier.fillMaxSize()) {
        TopBar("How it works", onBack = { Store.back() })
        Column(
            Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            HelpBlock(
                "Setting up (once)",
                "1. In Firebase, make a project, a Firestore database and an Email/Password user for yourself.\n" +
                    "2. Paste the security rules with your email, so only you can change things.\n" +
                    "3. Sign in here with the Project ID, Web API key, your email and password.\n" +
                    "4. On the Dashboard, tap \"Set up the backend\".",
            )
            HelpBlock(
                "Adding a title",
                "Titles > +. Give it a name, a picture link and a video link, tick its categories and Save. " +
                    "It shows in everyone's app the next time they open it.",
            )
            HelpBlock(
                "Video links",
                "Use a direct link to a video file: MP4, WebM or M3U8 (HLS). YouTube, Facebook and Google Drive pages are web pages, not files, so the player can't play them. " +
                    "Only add videos you have the right to share.",
            )
            HelpBlock(
                "Categories",
                "Each category can be a row on Home, a tab at the top of Home and a tab at the bottom. Its card style picks posters or wide cards. Move them up and down to change the order.",
            )
            HelpBlock(
                "Updates",
                "Build a new APK with a higher version number, then App > App update. Every older app shows the popup. Force it to make people update.",
            )
            HelpBlock(
                "Notices and notifications",
                "App > Notice shows a popup once to each person. With notifications on, phones get it within about an hour, because the app checks on its own every hour.",
            )
            Spacer(Modifier.size(80.dp))
        }
    }
}

@Composable
private fun HelpBlock(title: String, text: String) {
    Panel {
        SectionTitle(title)
        Text(text, color = TextMain, style = MaterialTheme.typography.bodyMedium)
    }
}
