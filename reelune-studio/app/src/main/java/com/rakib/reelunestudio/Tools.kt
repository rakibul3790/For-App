package com.rakib.reelunestudio

import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.LinearProgressIndicator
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
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

@Composable
fun ToolScreen(name: String) {
    val title = toolSections.firstOrNull { it.id == name }?.title ?: "Tools"
    Column(Modifier.fillMaxSize()) {
        TopBar(title, onBack = { Store.back() }) { ThemeButton() }
        Column(
            Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .padding(horizontal = 16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            when (name) {
                "preview" -> PreviewTool()
                "links" -> LinksTool()
                "backup" -> BackupTool()
                else -> ActivityTool()
            }
            Spacer(Modifier.size(80.dp))
        }
    }
}

// ---------------- Phone preview ----------------

private fun accentOf(hex: String): Color {
    val h = hex.trim().removePrefix("#")
    return h.takeIf { it.length == 6 }?.toLongOrNull(16)?.let { Color(0xFF000000 or it) } ?: Color(0xFFF5B83D)
}

/** A rough picture of the app's Home, from what is saved now. */
@Composable
private fun PreviewTool() {
    val cfg = Store.config
    var light by remember { mutableStateOf(cfg.defaultTheme == "light") }
    val accent = accentOf(cfg.accent)
    val bg = if (light) Color(0xFFF6F6F9) else Color(0xFF0B0B10)
    val ink = if (light) Color(0xFF15151C) else Color.White
    val dim = if (light) Color(0xFF6D6D7A) else Color(0xFFA0A0AE)
    val shown = Store.titles.filter { it.visible }
    val hero = when (cfg.heroSource) {
        "off" -> null
        "banners" -> Store.banners.firstOrNull { it.visible }?.let { it.image to it.title.ifBlank { Store.titles.firstOrNull { t -> t.id == it.titleId }?.title.orEmpty() } }
        else -> null
    } ?: if (cfg.heroSource == "off") null else shown.firstOrNull { it.featured }?.let { it.banner.ifBlank { it.poster } to it.title }
    val topTabs = listOf("For You") + Store.categories.filter { it.visible && it.asTab && shown.any { t -> it.id in t.categories } }.map { it.name }
    val rows = Store.categories.filter { it.visible && it.onHome }.map { c -> c to shown.filter { c.id in it.categories } }.filter { it.second.isNotEmpty() }

    Hint("A quick look at the app's Home with what is saved now. The real app also adds its built-in free films.")
    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        Pill("Dark", !light) { light = false }
        Pill("Light", light) { light = true }
    }
    Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.Center) {
        Column(
            Modifier
                .width(300.dp)
                .clip(RoundedCornerShape(34.dp))
                .border(6.dp, if (Look.dark) Color(0xFF2B2C3A) else Color(0xFF1C1C22), RoundedCornerShape(34.dp))
                .background(bg),
        ) {
            Box(Modifier.fillMaxWidth().height(250.dp)) {
                if (hero != null) Thumb(hero.first, Modifier.fillMaxSize(), ratio = 300f / 250f, corner = 0)
                Box(Modifier.fillMaxSize().background(Brush.verticalGradient(listOf(Color.Black.copy(alpha = 0.45f), Color.Transparent, bg))))
                Column(Modifier.padding(start = 14.dp, top = 18.dp, end = 14.dp)) {
                    Text(cfg.appTitle.ifBlank { "REELUNE" }, color = accent, fontWeight = FontWeight.Black, fontSize = 18.sp, letterSpacing = 1.sp)
                    Spacer(Modifier.height(8.dp))
                    Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                        topTabs.forEachIndexed { i, t ->
                            Text(t, color = if (i == 0) Color.White else Color.White.copy(alpha = 0.7f), fontWeight = if (i == 0) FontWeight.Bold else FontWeight.Normal, fontSize = 12.sp)
                        }
                    }
                }
                Column(Modifier.align(Alignment.BottomCenter).padding(bottom = 14.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                    Text(hero?.second?.ifBlank { null } ?: "Featured title", color = ink, fontWeight = FontWeight.Bold, fontSize = 18.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    Spacer(Modifier.height(6.dp))
                    Text("Play", color = Color.Black, fontWeight = FontWeight.Bold, fontSize = 12.sp, modifier = Modifier.clip(RoundedCornerShape(8.dp)).background(Color.White).padding(horizontal = 16.dp, vertical = 5.dp))
                }
            }
            if (rows.isEmpty()) {
                Text("No category rows with titles yet.", color = dim, fontSize = 12.sp, modifier = Modifier.padding(14.dp))
            }
            rows.take(4).forEach { (c, list) ->
                Text(c.name, color = ink, fontWeight = FontWeight.Bold, fontSize = 13.sp, modifier = Modifier.padding(start = 12.dp, top = 10.dp, bottom = 6.dp))
                Row(Modifier.horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    list.take(8).forEach { t ->
                        val poster = c.style == "poster"
                        Column(Modifier.width(if (poster) 70.dp else if (c.style == "large") 170.dp else 120.dp)) {
                            Thumb(if (poster) t.poster.ifBlank { t.banner } else t.banner.ifBlank { t.poster }, Modifier.fillMaxWidth(), ratio = if (poster) 2f / 3f else 16f / 9f, corner = 8)
                            Text(t.title, color = dim, fontSize = 10.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        }
                    }
                }
            }
            Spacer(Modifier.height(12.dp))
            Row(
                Modifier
                    .fillMaxWidth()
                    .padding(10.dp)
                    .clip(RoundedCornerShape(24.dp))
                    .background(if (light) Color.White else Color(0xFF1A1A22))
                    .padding(vertical = 10.dp, horizontal = 6.dp),
                horizontalArrangement = Arrangement.SpaceEvenly,
            ) {
                navNames(cfg).forEachIndexed { i, n ->
                    Text(
                        n,
                        color = if (i == 0) Color.Black else dim,
                        fontSize = 10.sp,
                        fontWeight = if (i == 0) FontWeight.Bold else FontWeight.Normal,
                        maxLines = 1,
                        modifier = if (i == 0) Modifier.clip(RoundedCornerShape(12.dp)).background(accent).padding(horizontal = 8.dp, vertical = 3.dp) else Modifier.padding(vertical = 3.dp),
                    )
                }
            }
        }
    }
    if (cfg.maintenance.on) Hint("Maintenance is on, so right now people see the maintenance message instead.", Danger)
}

// ---------------- Link check ----------------

@Composable
private fun LinksTool() {
    val context = LocalContext.current
    val total = Store.titles.sumOf { t -> (if (t.video.isNotBlank()) 1 else 0) + t.episodes.count { it.video.isNotBlank() } + (if (t.poster.isNotBlank()) 1 else 0) + (if (t.banner.isNotBlank()) 1 else 0) }
    Panel {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconBadge(StudioIcons.Link, Coral)
            Spacer(Modifier.width(12.dp))
            Column(Modifier.weight(1f)) {
                Text("Check every link", color = TextMain, fontWeight = FontWeight.Bold)
                Text("$total video and picture links in your titles", color = TextDim, style = MaterialTheme.typography.labelMedium)
            }
        }
        if (Store.checking) {
            LinearProgressIndicator(
                progress = { if (Store.checkTotal == 0) 0f else Store.checkDone.toFloat() / Store.checkTotal },
                modifier = Modifier.fillMaxWidth().height(6.dp).clip(CircleShape),
                color = Gold,
                trackColor = CardHi,
            )
            Text("Checked ${Store.checkDone} of ${Store.checkTotal}...", color = TextDim, style = MaterialTheme.typography.labelMedium)
        } else {
            GoldButton(if (Store.lastCheck > 0) "Check again" else "Start checking", { Store.checkLinks() }, Modifier.fillMaxWidth(), enabled = total > 0)
        }
        Hint("Studio asks each link for its first byte, like the app does. Some sites block checks but still play, so test a flagged link before deleting it.")
    }
    val bad = Store.badLinks
    if (bad != null && !Store.checking) {
        if (bad.isEmpty()) {
            EmptyState(StudioIcons.Link, "Every link works", "Checked ${ago(Store.lastCheck)}.")
        } else {
            GroupLabel("${bad.size} links with a problem")
            bad.forEach { b ->
                Panel {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            Text(b.title, color = TextMain, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            Text("${b.what}: ${b.problem}", color = Danger, style = MaterialTheme.typography.labelMedium)
                        }
                    }
                    Text(b.url, color = TextDim, style = MaterialTheme.typography.labelSmall, maxLines = 2, overflow = TextOverflow.Ellipsis)
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        TextButton(onClick = { Store.open(Page.EditTitle(b.titleId)) }) { Text("Fix the title", color = Gold, fontWeight = FontWeight.Bold) }
                        TextButton(onClick = { openLink(context, b.url) }) { Text("Test it", color = TextMain) }
                    }
                }
            }
        }
    }
}

// ---------------- Backup ----------------

@Composable
private fun BackupTool() {
    val context = LocalContext.current
    var pending by remember { mutableStateOf<Backup?>(null) }
    val stamp = SimpleDateFormat("yyyy-MM-dd", Locale.US).format(Date())
    val save = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("application/json")) { uri ->
        if (uri == null) return@rememberLauncherForActivityResult
        runCatching {
            context.contentResolver.openOutputStream(uri)?.use { it.write(Store.backupText().toByteArray()) }
        }.onSuccess {
            Store.message = "Backup saved."
            Store.noteSaved("Backup saved to a file")
        }.onFailure { Store.error = "Could not save the file." }
    }
    val open = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri == null) return@rememberLauncherForActivityResult
        val text = runCatching { context.contentResolver.openInputStream(uri)?.use { it.readBytes().decodeToString() } }.getOrNull()
        val b = text?.let { Store.readBackup(it) }
        if (b == null) Store.error = "That file isn't a Reelune Studio backup." else pending = b
    }

    Panel {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconBadge(StudioIcons.Cloud)
            Spacer(Modifier.width(12.dp))
            Column(Modifier.weight(1f)) {
                Text("Save a backup", color = TextMain, fontWeight = FontWeight.Bold)
                Text("${Store.titles.size} titles, ${Store.categories.size} categories, ${Store.banners.size} banners and the whole app setup", color = TextDim, style = MaterialTheme.typography.labelMedium)
            }
        }
        GoldButton("Save to a file", { save.launch("reelune-backup-$stamp.json") }, Modifier.fillMaxWidth())
        Hint("Keep it in Google Drive or on your phone. It holds links and settings only, no passwords.")
    }
    Panel {
        Row(verticalAlignment = Alignment.CenterVertically) {
            IconBadge(StudioIcons.History, Coral)
            Spacer(Modifier.width(12.dp))
            Column(Modifier.weight(1f)) {
                Text("Restore from a file", color = TextMain, fontWeight = FontWeight.Bold)
                Text("Puts a backup back into the app", color = TextDim, style = MaterialTheme.typography.labelMedium)
            }
        }
        PlainButton("Choose a backup file", { open.launch(arrayOf("application/json", "text/plain", "*/*")) }, Modifier.fillMaxWidth())
        Hint("Restoring adds and replaces. Titles that aren't in the file stay as they are.")
    }

    pending?.let { b ->
        val day = SimpleDateFormat("d MMM yyyy, h:mm a", Locale.US).format(Date(b.exportedAt))
        Confirm(
            "Restore this backup?",
            "From $day: ${b.titles.size} titles, ${b.categories.size} categories, ${b.banners.size} banners. It changes everyone's app right away.",
            "Restore",
            { Store.restore(b) },
        ) { pending = null }
    }
}

// ---------------- Activity ----------------

@Composable
private fun ActivityTool() {
    val list = Store.activity
    if (list.isEmpty()) {
        EmptyState(StudioIcons.History, "Nothing yet", "Changes you make from this phone show here.")
        return
    }
    val fmt = SimpleDateFormat("d MMM, h:mm a", Locale.US)
    Panel {
        list.forEach { e ->
            Row(Modifier.padding(vertical = 4.dp), verticalAlignment = Alignment.Top) {
                Box(Modifier.padding(top = 6.dp)) { Dot(Gold) }
                Spacer(Modifier.width(12.dp))
                Column(Modifier.weight(1f)) {
                    Text(e.text, color = TextMain, style = MaterialTheme.typography.bodyMedium)
                    Text(fmt.format(Date(e.at)), color = TextDim, style = MaterialTheme.typography.labelSmall)
                }
            }
        }
    }
    PlainButton("Clear this list", { Store.clearActivity() }, Modifier.fillMaxWidth(), color = Danger)
    Hint("Only this phone's changes are listed. Nothing in the app changes when you clear it.")
}
