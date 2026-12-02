@file:OptIn(ExperimentalLayoutApi::class)

package com.rakib.reelunestudio

import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material.icons.filled.KeyboardArrowUp
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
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
import androidx.compose.ui.unit.sp
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp

/** A scrolling form page with Save in the top bar. */
@Composable
private fun FormPage(
    title: String,
    canSave: Boolean = true,
    onSave: () -> Unit,
    onDelete: (() -> Unit)? = null,
    extra: @Composable () -> Unit = {},
    content: @Composable () -> Unit,
) {
    Column(Modifier.fillMaxSize()) {
        TopBar(title, onBack = { Store.back() }) {
            extra()
            TextButton(onClick = onSave, enabled = canSave && !Store.busy) {
                Text(if (Store.busy) "Saving..." else "Save", color = if (canSave) Gold else TextDim, fontWeight = FontWeight.Bold)
            }
        }
        Column(
            Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            content()
            GoldButton(if (Store.busy) "Saving..." else "Save", onSave, Modifier.fillMaxWidth(), enabled = canSave && !Store.busy)
            if (onDelete != null) {
                PlainButton("Delete", onDelete, Modifier.fillMaxWidth(), color = Danger)
            }
            Spacer(Modifier.size(120.dp))
        }
    }
}

/** A warning under a link box when the link won't play in the app. */
@Composable
private fun LinkCheck(url: String, video: Boolean) {
    if (url.isBlank()) return
    val context = LocalContext.current
    when {
        !looksLikeLink(url) -> Hint("A link starts with https://", Danger)
        video && pageNotVideo(url) -> Hint(
            "This looks like a web page, not a video file. The app's player can't play YouTube, Facebook or Drive pages. Use a direct link to an MP4, WebM or M3U8 file.",
            Danger,
        )
        else -> TextButton(onClick = { openLink(context, url) }, contentPadding = androidx.compose.foundation.layout.PaddingValues(0.dp)) {
            Text(if (video) "Test this link" else "Open this link", color = Gold)
        }
    }
}

// ---------------- Title ----------------

private data class EpDraft(
    val key: String = newId(),
    val title: String = "",
    val video: String = "",
    val thumb: String = "",
    val minutes: String = "",
    val description: String = "",
)

@Composable
fun TitleEditor(id: String?) {
    val old = remember(id) { Store.titles.firstOrNull { it.id == id } ?: Title() }
    var t by remember(id) { mutableStateOf(old) }
    var year by remember(id) { mutableStateOf(old.year.takeIf { it > 0 }?.toString().orEmpty()) }
    var minutes by remember(id) { mutableStateOf(old.minutes.takeIf { it > 0 }?.toString().orEmpty()) }
    var rating by remember(id) { mutableStateOf(old.rating.takeIf { it > 0 }?.toString().orEmpty()) }
    var order by remember(id) { mutableStateOf(old.order.toString()) }
    var genres by remember(id) { mutableStateOf(old.genres.joinToString(", ")) }
    var eps by remember(id) {
        mutableStateOf(
            old.episodes.sortedBy { it.number }.map {
                EpDraft(title = it.title, video = it.video, thumb = it.thumb, minutes = it.minutes.takeIf { m -> m > 0 }?.toString().orEmpty(), description = it.description)
            },
        )
    }
    var askDelete by remember { mutableStateOf(false) }
    var pasting by remember { mutableStateOf(false) }
    var pasted by remember { mutableStateOf("") }

    val hasVideo = t.video.isNotBlank() || eps.any { it.video.isNotBlank() }
    val canSave = t.title.isNotBlank() && hasVideo

    fun save() {
        val built = t.copy(
            title = t.title.trim(),
            description = t.description.trim(),
            poster = t.poster.trim(),
            banner = t.banner.trim(),
            video = t.video.trim(),
            subtitle = t.subtitle.trim(),
            credit = t.credit.trim(),
            year = year.toIntOrNull() ?: 0,
            minutes = minutes.toIntOrNull() ?: 0,
            rating = (rating.toDoubleOrNull() ?: 0.0).coerceIn(0.0, 10.0),
            order = order.toIntOrNull() ?: 0,
            genres = genres.split(",").map { it.trim() }.filter { it.isNotEmpty() },
            episodes = eps.filter { it.video.isNotBlank() }.mapIndexed { i, e ->
                Episode(i + 1, e.title.trim(), e.video.trim(), e.thumb.trim(), e.minutes.toIntOrNull() ?: 0, e.description.trim())
            },
        )
        Store.saveTitle(built)
    }

    FormPage(
        if (id == null) "New title" else "Edit title",
        canSave = canSave,
        onSave = ::save,
        onDelete = if (id != null) ({ askDelete = true }) else null,
        extra = {
            if (id != null) {
                IconButton(onClick = { Store.duplicateTitle(old) }, enabled = !Store.busy) {
                    Icon(StudioIcons.Copy, contentDescription = "Make a copy", tint = TextMain)
                }
            }
        },
    ) {
        TitlePreview(t, year, minutes, eps.size)
        Panel {
            SectionTitle("About")
            Field("Title", t.title, { t = t.copy(title = it) })
            Field("Description", t.description, { t = t.copy(description = it) }, singleLine = false, minLines = 3)
            Text("Type", color = TextDim, style = MaterialTheme.typography.labelMedium)
            Choices(titleTypes, t.type) { t = t.copy(type = it) }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                NumberField("Year", year, { year = it.take(4) }, Modifier.weight(1f))
                NumberField("Minutes", minutes, { minutes = it.take(4) }, Modifier.weight(1f))
                NumberField("Rating /10", rating, { rating = it.take(4) }, Modifier.weight(1f), decimal = true)
            }
            Field("Genres", genres, { genres = it }, placeholder = "Action, Comedy")
        }

        Panel {
            SectionTitle("Pictures")
            Row(horizontalArrangement = Arrangement.spacedBy(12.dp), verticalAlignment = Alignment.Top) {
                Thumb(t.poster, Modifier.width(90.dp), ratio = 2f / 3f)
                Column(Modifier.weight(1f)) {
                    Field("Poster image link (tall)", t.poster, { t = t.copy(poster = it) }, placeholder = "https://...jpg")
                    LinkCheck(t.poster, video = false)
                }
            }
            Thumb(t.banner, Modifier.fillMaxWidth(), ratio = 16f / 9f)
            Field("Wide image link (thumbnail)", t.banner, { t = t.copy(banner = it) }, placeholder = "https://...jpg")
            LinkCheck(t.banner, video = false)
            Hint("The app uses the wide image on wide cards and the poster on poster cards. One of them is enough.")
        }

        Panel {
            SectionTitle("Video")
            Field("Video link", t.video, { t = t.copy(video = it) }, placeholder = "https://.../movie.mp4")
            LinkCheck(t.video, video = true)
            val guess = if (t.title.isBlank() && looksLikeLink(t.video)) nameFromLink(t.video) else ""
            if (guess.isNotBlank()) {
                TextButton(onClick = { t = t.copy(title = guess) }, contentPadding = androidx.compose.foundation.layout.PaddingValues(0.dp)) {
                    Text("Use \"$guess\" as the title", color = Gold)
                }
            }
            Hint("Use a direct link to an MP4, WebM or M3U8 file. For a series you can leave this empty and add episodes below.")
            Field("Subtitle link (optional)", t.subtitle, { t = t.copy(subtitle = it) }, placeholder = "https://.../subs.vtt")
            if (t.subtitle.isNotBlank()) Field("Subtitle language code", t.subtitleLang, { t = t.copy(subtitleLang = it.trim().take(5)) }, placeholder = "en")
            Field("Credit or source (optional)", t.credit, { t = t.copy(credit = it) }, placeholder = "Shown under the title")
        }

        Panel {
            SectionTitle("Episodes (${eps.size})")
            if (eps.isEmpty()) Hint("Only for series and anime. Each episode needs its own video link.")
            eps.forEachIndexed { i, e ->
                fun edit(n: EpDraft) { eps = eps.toMutableList().also { it[i] = n } }
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text("Episode ${i + 1}", color = TextMain, fontWeight = FontWeight.SemiBold, modifier = Modifier.weight(1f))
                        IconButton(onClick = { eps = eps.toMutableList().also { val x = it.removeAt(i); it.add(i - 1, x) } }, enabled = i > 0) {
                            Icon(Icons.Filled.KeyboardArrowUp, contentDescription = "Move up")
                        }
                        IconButton(onClick = { eps = eps.toMutableList().also { val x = it.removeAt(i); it.add(i + 1, x) } }, enabled = i < eps.lastIndex) {
                            Icon(Icons.Filled.KeyboardArrowDown, contentDescription = "Move down")
                        }
                        IconButton(onClick = { eps = eps.filterIndexed { j, _ -> j != i } }) {
                            Icon(Icons.Filled.Delete, contentDescription = "Remove", tint = Danger)
                        }
                    }
                    Field("Episode title", e.title, { edit(e.copy(title = it)) }, placeholder = "Episode ${i + 1}")
                    Field("Video link", e.video, { edit(e.copy(video = it)) })
                    LinkCheck(e.video, video = true)
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        Field("Picture link (optional)", e.thumb, { edit(e.copy(thumb = it)) }, Modifier.weight(2f))
                        NumberField("Minutes", e.minutes, { edit(e.copy(minutes = it.take(4))) }, Modifier.weight(1f))
                    }
                    Field("Short description (optional)", e.description, { edit(e.copy(description = it)) }, singleLine = false, minLines = 2)
                    if (i < eps.lastIndex) Spacer(Modifier.size(4.dp))
                }
            }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                PlainButton("Add one", { eps = eps + EpDraft() }, Modifier.weight(1f))
                PlainButton("Paste many links", { pasting = true }, Modifier.weight(1f))
            }
        }

        Panel {
            SectionTitle("Categories")
            if (Store.categories.isEmpty()) {
                Hint("You have no categories yet. Make some in the Categories tab.")
            } else {
                FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
                    Store.categories.forEach { c ->
                        val on = c.id in t.categories
                        Pill(c.name, on) {
                            t = t.copy(categories = if (on) t.categories - c.id else t.categories + c.id)
                        }
                    }
                }
                Hint("A title can be in several categories.")
            }
        }

        Panel {
            SectionTitle("Showing")
            SwitchRow("Show in the app", t.visible, { t = t.copy(visible = it) }, "Turn off to hide it without deleting.")
            SwitchRow("Featured", t.featured, { t = t.copy(featured = it) }, "Can appear in the big slider at the top of Home.")
            SwitchRow("For kids", t.kids, { t = t.copy(kids = it) }, "Shows in kids profiles.")
            NumberField("Order (smaller shows first)", order, { order = it.take(5) })
        }

        if (!canSave) {
            Hint(if (t.title.isBlank()) "Add a title to save." else "Add a video link, or at least one episode with a link, to save.", Gold)
        }
    }

    if (askDelete && id != null) {
        Confirm("Delete \"${t.title}\"?", "It disappears from everyone's app. You can undo right after.", "Delete", { Store.deleteTitle(id) }) { askDelete = false }
    }
    if (pasting) {
        androidx.compose.material3.AlertDialog(
            onDismissRequest = { pasting = false },
            containerColor = Card,
            title = { Text("Paste episode links", color = TextMain) },
            text = {
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Hint("One episode per line. Just the link, or a name, a | and the link:  Pilot | https://.../ep1.mp4")
                    Field("Links", pasted, { pasted = it }, singleLine = false, minLines = 5)
                }
            },
            confirmButton = {
                TextButton(onClick = {
                    val added = pasted.lines().map { it.trim() }.filter { it.isNotEmpty() }.mapNotNull { line ->
                        val name = if ('|' in line) line.substringBefore('|').trim() else ""
                        val link = if ('|' in line) line.substringAfter('|').trim() else line
                        if (looksLikeLink(link)) EpDraft(title = name, video = link) else null
                    }
                    eps = eps + added
                    Store.message = if (added.isEmpty()) "No links found in that text." else "Added ${added.size} episodes. Save to keep them."
                    pasted = ""
                    pasting = false
                }) { Text("Add them", color = Gold, fontWeight = FontWeight.Bold) }
            },
            dismissButton = { TextButton(onClick = { pasting = false }) { Text("Cancel", color = TextMain) } },
        )
    }
}

/** How the title looks, while editing. */
@Composable
private fun TitlePreview(t: Title, year: String, minutes: String, episodes: Int) {
    Row(
        Modifier
            .fillMaxWidth()
            .clip(androidx.compose.foundation.shape.RoundedCornerShape(20.dp))
            .background(Card)
            .padding(12.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Thumb(t.poster.ifBlank { t.banner }, Modifier.width(78.dp), ratio = 2f / 3f, corner = 12)
        Spacer(Modifier.width(14.dp))
        Column(Modifier.weight(1f), verticalArrangement = Arrangement.spacedBy(4.dp)) {
            Text(t.title.ifBlank { "Untitled" }, color = TextMain, fontWeight = FontWeight.Bold, fontSize = 18.sp, maxLines = 2)
            val type = titleTypes.firstOrNull { it.first == t.type }?.second ?: t.type
            Text(
                listOfNotNull(type, year.ifBlank { null }, if (episodes > 0) "$episodes episodes" else minutes.ifBlank { null }?.let { "$it min" }).joinToString(" · "),
                color = TextDim,
                style = MaterialTheme.typography.labelMedium,
            )
            Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                Tag(if (t.visible) "Showing" else "Hidden", if (t.visible) Good else Danger)
                if (t.featured) Tag("Featured", Gold)
                if (t.kids) Tag("Kids", Good)
            }
        }
    }
}

// ---------------- Category ----------------

@Composable
fun CategoryEditor(id: String?) {
    val old = remember(id) { Store.categories.firstOrNull { it.id == id } ?: Category() }
    var c by remember(id) { mutableStateOf(old) }
    var askDelete by remember { mutableStateOf(false) }
    val inNav = id != null && Store.config.nav.any { it.id == "cat:$id" }

    FormPage(
        if (id == null) "New category" else "Edit category",
        canSave = c.name.isNotBlank(),
        onSave = { Store.saveCategory(c.copy(name = c.name.trim())) },
        onDelete = if (id != null) ({ askDelete = true }) else null,
    ) {
        Panel {
            Field("Name", c.name, { c = c.copy(name = it) }, placeholder = "Action movies")
            Text("Card style", color = TextDim, style = MaterialTheme.typography.labelMedium)
            Choices(cardStyles, c.style) { c = c.copy(style = it) }
            Hint("Posters are tall, wide cards are like YouTube, large cards are big wide cards.")
        }
        Panel {
            SectionTitle("Where it shows")
            SwitchRow("Show this category", c.visible, { c = c.copy(visible = it) }, "Off hides it everywhere. Its titles stay.")
            SwitchRow("Row on Home", c.onHome, { c = c.copy(onHome = it) }, "A row of its titles on the Home page.", enabled = c.visible)
            SwitchRow("Tab at the top of Home", c.asTab, { c = c.copy(asTab = it) }, "Next to For You, at the top of Home.", enabled = c.visible)
            if (id != null) {
                if (inNav) {
                    Hint("This category is also a bottom tab. Change that in App > Bottom tabs.", Gold)
                } else {
                    PlainButton("Also add as a bottom tab", {
                        Store.saveConfig(
                            Store.config.copy(nav = Store.config.nav + NavTab("cat:$id", c.name.trim(), true, "grid")),
                            "Added as a bottom tab.",
                        )
                    }, Modifier.fillMaxWidth())
                }
            }
        }
        if (id != null) {
            val titles = Store.titles.filter { id in it.categories }
            Panel {
                SectionTitle("Titles in it (${titles.size})")
                if (titles.isEmpty()) Hint("None yet. Open a title and tick this category.")
                titles.take(30).forEach { t ->
                    Row(
                        Modifier.fillMaxWidth().clickable { Store.open(Page.EditTitle(t.id)) }.padding(vertical = 4.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Thumb(t.poster.ifBlank { t.banner }, Modifier.width(36.dp), ratio = 2f / 3f)
                        Spacer(Modifier.width(10.dp))
                        Text(t.title, color = if (t.visible) TextMain else TextDim)
                    }
                }
                if (titles.size > 30) Hint("And ${titles.size - 30} more.")
            }
        }
    }

    if (askDelete && id != null) {
        Confirm("Delete \"${c.name}\"?", "The category goes away. Its titles stay in your list and in any other categories.", "Delete", { Store.deleteCategory(id) }) { askDelete = false }
    }
}

// ---------------- Banner ----------------

@Composable
fun BannerEditor(id: String?) {
    val old = remember(id) { Store.banners.firstOrNull { it.id == id } ?: Banner() }
    var b by remember(id) { mutableStateOf(old) }
    var opens by remember(id) { mutableStateOf(if (old.link.isNotBlank() && old.titleId.isBlank()) "link" else if (old.titleId.isNotBlank()) "title" else "title") }
    var pick by remember { mutableStateOf("") }
    var askDelete by remember { mutableStateOf(false) }

    FormPage(
        if (id == null) "New banner" else "Edit banner",
        canSave = b.image.isNotBlank(),
        onSave = {
            Store.saveBanner(
                b.copy(
                    image = b.image.trim(),
                    title = b.title.trim(),
                    subtitle = b.subtitle.trim(),
                    titleId = if (opens == "title") b.titleId else "",
                    link = if (opens == "link") b.link.trim() else "",
                ),
            )
        },
        onDelete = if (id != null) ({ askDelete = true }) else null,
    ) {
        Panel {
            Thumb(b.image, Modifier.fillMaxWidth(), ratio = 16f / 9f)
            Field("Image link (wide)", b.image, { b = b.copy(image = it) }, placeholder = "https://...jpg")
            LinkCheck(b.image, video = false)
            Field("Big text (optional)", b.title, { b = b.copy(title = it) })
            Field("Small text (optional)", b.subtitle, { b = b.copy(subtitle = it) })
        }
        Panel {
            SectionTitle("When tapped")
            Choices(listOf("title" to "Play a title", "link" to "Open a web link"), opens) { opens = it }
            if (opens == "title") {
                val chosen = Store.titles.firstOrNull { it.id == b.titleId }
                Text(chosen?.let { "Plays: ${it.title}" } ?: "No title chosen", color = if (chosen != null) TextMain else TextDim)
                Field("Find a title", pick, { pick = it })
                Store.titles.filter { pick.isNotBlank() && it.title.contains(pick, true) }.take(8).forEach { t ->
                    Row(
                        Modifier.fillMaxWidth().clickable { b = b.copy(titleId = t.id); pick = "" }.padding(vertical = 6.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Thumb(t.poster.ifBlank { t.banner }, Modifier.width(32.dp), ratio = 2f / 3f)
                        Spacer(Modifier.width(10.dp))
                        Text(t.title, color = TextMain)
                    }
                }
            } else {
                Field("Web link", b.link, { b = b.copy(link = it) }, placeholder = "https://...")
                LinkCheck(b.link, video = false)
            }
        }
        Panel {
            SwitchRow("Show this banner", b.visible, { b = b.copy(visible = it) })
        }
    }

    if (askDelete && id != null) {
        Confirm("Delete this banner?", "It disappears from everyone's app.", "Delete", { Store.deleteBanner(id) }) { askDelete = false }
    }
}
