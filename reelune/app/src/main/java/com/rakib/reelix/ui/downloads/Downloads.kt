package com.rakib.reelix.ui.downloads

import com.rakib.reelix.data.PlayerLook
import com.rakib.reelix.ui.LocalNavBarSpace
import android.app.DownloadManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Environment
import android.provider.OpenableColumns
import android.text.format.Formatter
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.BorderStroke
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
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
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
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import coil.compose.AsyncImage
import com.rakib.reelix.R
import com.rakib.reelix.SL
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.theme.OnAccent
import com.rakib.reelix.ui.theme.AccentInk
import com.rakib.reelix.ui.theme.AccentSoft
import androidx.compose.foundation.border
import androidx.compose.ui.graphics.painter.Painter
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.sp
import com.rakib.reelix.data.DownloadJob
import com.rakib.reelix.data.MyVideo
import com.rakib.reelix.ui.common.SectionHeader
import com.rakib.reelix.ui.common.ContinueCard
import com.rakib.reelix.ui.common.playVideo
import com.rakib.reelix.ui.common.toast
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.Line
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.Surface2
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.io.File

/** One small icon button on a video row. */
private class RowAction(val icon: ImageVector, val label: String, val onClick: () -> Unit)

private fun downloadDir(context: Context): File =
    File(context.getExternalFilesDir(Environment.DIRECTORY_MOVIES) ?: context.filesDir, "Reelix").apply { mkdirs() }

private fun listDownloads(context: Context): List<File> =
    downloadDir(context).listFiles()?.filter { it.isFile && it.length() > 0 && !it.name.startsWith(".") }
        ?.sortedByDescending { it.lastModified() }.orEmpty()

fun startDownload(context: Context, url: String, title: String, wifiOnly: Boolean = PlayerLook.wifiOnly): DownloadJob? {
    val uri = Uri.parse(url)
    val path = uri.path.orEmpty().lowercase()
    if (path.endsWith(".m3u8")) {
        context.toast("Streams (.m3u8) can't be downloaded. Play them instead.")
        return null
    }
    val ext = path.substringAfterLast('.', "").takeIf { it in setOf("mp4", "mkv", "webm", "mov", "m4v", "3gp", "avi") } ?: "mp4"
    val safe = title.replace(Regex("[^A-Za-z0-9 ._-]"), "").trim().ifBlank { "video" }.take(60)
    val fileName = "$safe.$ext".let { name ->
        if (File(downloadDir(context), name).exists()) "$safe-${System.currentTimeMillis() % 100000}.$ext" else name
    }
    return try {
        val dm = context.getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager
        val request = DownloadManager.Request(uri)
            .setTitle(title)
            .setDescription("Reelune download")
            .setNotificationVisibility(DownloadManager.Request.VISIBILITY_VISIBLE_NOTIFY_COMPLETED)
            .setDestinationInExternalFilesDir(context, Environment.DIRECTORY_MOVIES, "Reelix/$fileName")
            .setAllowedNetworkTypes(
                if (wifiOnly) DownloadManager.Request.NETWORK_WIFI
                else DownloadManager.Request.NETWORK_WIFI or DownloadManager.Request.NETWORK_MOBILE,
            )
            .setAllowedOverMetered(!wifiOnly)
        val id = dm.enqueue(request)
        DownloadJob(id, title, fileName, System.currentTimeMillis())
    } catch (e: Exception) {
        context.toast("Couldn't start the download")
        null
    }
}

/** Starts a download from anywhere in the app and lists it in Library. */
fun queueDownload(context: Context, url: String, title: String, wifiOnly: Boolean = PlayerLook.wifiOnly) {
    val job = startDownload(context, url, title, wifiOnly) ?: return
    SL.appScope.launch { SL.prefs.addDownload(job) }
    context.toast(if (wifiOnly) "\"$title\" downloads on Wi-Fi. See it in Library." else "Downloading \"$title\". See it in Library.")
}

/** Queues many downloads at once (a whole season). Returns how many started. */
fun queueDownloads(context: Context, items: List<Pair<String, String>>, wifiOnly: Boolean): Int {
    val jobs = items.mapNotNull { (url, title) -> startDownload(context, url, title, wifiOnly) }
    if (jobs.isNotEmpty()) SL.appScope.launch { jobs.forEach { SL.prefs.addDownload(it) } }
    return jobs.size
}

private data class Progress(val status: Int, val done: Long, val total: Long)

private fun queryProgress(context: Context, ids: List<Long>): Map<Long, Progress> {
    if (ids.isEmpty()) return emptyMap()
    val dm = context.getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager
    val out = HashMap<Long, Progress>()
    try {
        dm.query(DownloadManager.Query().setFilterById(*ids.toLongArray()))?.use { c ->
            val idCol = c.getColumnIndexOrThrow(DownloadManager.COLUMN_ID)
            val statusCol = c.getColumnIndexOrThrow(DownloadManager.COLUMN_STATUS)
            val doneCol = c.getColumnIndexOrThrow(DownloadManager.COLUMN_BYTES_DOWNLOADED_SO_FAR)
            val totalCol = c.getColumnIndexOrThrow(DownloadManager.COLUMN_TOTAL_SIZE_BYTES)
            while (c.moveToNext()) {
                out[c.getLong(idCol)] = Progress(c.getInt(statusCol), c.getLong(doneCol), c.getLong(totalCol))
            }
        }
    } catch (e: Exception) {
        // ignore; the next poll tries again
    }
    return out
}

private fun displayName(context: Context, uri: Uri): String? = try {
    context.contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use { c ->
        if (c.moveToFirst()) c.getString(0) else null
    }
} catch (e: Exception) {
    null
}

@Composable
fun DownloadsScreen(nav: Nav) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    val myVideos by SL.prefs.myVideos.collectAsStateWithLifecycle(emptyList())
    val jobs by SL.prefs.downloads.collectAsStateWithLifecycle(emptyList())
    val history by SL.prefs.history.collectAsStateWithLifecycle(emptyList())
    var refresh by remember { mutableIntStateOf(0) }
    var files by remember { mutableStateOf<List<File>>(emptyList()) }
    var progress by remember { mutableStateOf<Map<Long, Progress>>(emptyMap()) }
    var showAdd by remember { mutableStateOf(false) }
    var deleteFile by remember { mutableStateOf<File?>(null) }

    LaunchedEffect(refresh) { files = withContext(Dispatchers.IO) { listDownloads(context) } }

    // Poll running downloads once a second while this screen is open.
    LaunchedEffect(jobs) {
        while (jobs.isNotEmpty()) {
            val now = withContext(Dispatchers.IO) { queryProgress(context, jobs.map { it.id }) }
            progress = now
            var changed = false
            jobs.forEach { job ->
                val p = now[job.id]
                val finished = p == null || p.status == DownloadManager.STATUS_SUCCESSFUL || p.status == DownloadManager.STATUS_FAILED
                if (finished) {
                    if (p?.status == DownloadManager.STATUS_FAILED) context.toast("Download failed: ${job.title}")
                    SL.prefs.removeDownload(job.id)
                    changed = true
                }
            }
            if (changed) refresh++
            delay(1000)
        }
    }

    val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri: Uri? ->
        if (uri != null) {
            try {
                context.contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION)
            } catch (e: SecurityException) {
                // still playable now
            }
            val name = displayName(context, uri)?.substringBeforeLast('.') ?: "My video"
            scope.launch {
                SL.prefs.addVideo(MyVideo(uri.toString(), name, uri.toString(), System.currentTimeMillis(), isLocal = true))
            }
            context.playVideo(uri.toString(), name, "From this phone")
        }
    }

    fun download(url: String, title: String) {
        val job = startDownload(context, url, title) ?: return
        scope.launch { SL.prefs.addDownload(job) }
        context.toast("Downloading \"$title\"")
    }

    var tab by remember { mutableIntStateOf(0) } // 0 = Downloads, 1 = My videos
    val unfinished = history.filter { it.unfinished }

    LazyColumn(
        Modifier
            .fillMaxSize()
            .background(Bg),
        contentPadding = PaddingValues(bottom = 24.dp + LocalNavBarSpace.current),
    ) {
        // ---------- title and quick actions ----------
        item(key = "head") {
            Row(
                Modifier
                    .statusBarsPadding()
                    .fillMaxWidth()
                    .padding(start = 20.dp, end = 8.dp, top = 14.dp, bottom = 6.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text("Library", fontSize = 28.sp, fontWeight = FontWeight.Bold, color = TextMain, modifier = Modifier.weight(1f))
                IconButton(onClick = { picker.launch(arrayOf("video/*")) }) {
                    Icon(painterResource(R.drawable.ic_folder), "Open a video from this phone", tint = TextMain, modifier = Modifier.size(22.dp))
                }
                IconButton(onClick = { showAdd = true }) {
                    Icon(Icons.Filled.Add, "Add a video link", tint = TextMain)
                }
            }
        }

        item(key = "tiles") {
            Row(
                Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 8.dp),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
            ) {
                if (com.rakib.reelix.data.Remote.features.phoneVideos) QuickTile(painterResource(R.drawable.ic_phone), "Phone", "All videos", Modifier.weight(1f), nav::phoneVideos)
                QuickTile(painterResource(R.drawable.ic_download), "Offline", "${files.size} saved", Modifier.weight(1f)) { tab = 0 }
                QuickTile(painterResource(R.drawable.ic_replay), "History", "${history.size} watched", Modifier.weight(1f), nav::history)
            }
        }

        // ---------- continue watching ----------
        if (unfinished.isNotEmpty()) item(key = "continue") {
            Column {
                SectionHeader("Continue watching", onSeeAll = nav::history)
                LazyRow(
                    contentPadding = PaddingValues(horizontal = 16.dp),
                    horizontalArrangement = Arrangement.spacedBy(12.dp),
                ) {
                    items(unfinished, key = { it.key }) { e ->
                        ContinueCard(
                            e,
                            onClick = { context.playVideo(e.key, e.title, e.subtitle, e.image, e.tmdbType, e.tmdbId) },
                            onRemove = { scope.launch { SL.prefs.removeHistory(e.key) } },
                        )
                    }
                }
            }
        }

        // ---------- Downloads / My videos switch ----------
        item(key = "switch") {
            Row(
                Modifier
                    .padding(start = 16.dp, end = 16.dp, top = 22.dp, bottom = 6.dp)
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(12.dp))
                    .background(Surface1)
                    .border(1.dp, Line, RoundedCornerShape(12.dp))
                    .padding(4.dp),
            ) {
                listOf("Downloads (${files.size + jobs.size})", "My videos (${myVideos.size})").forEachIndexed { i, label ->
                    val on = tab == i
                    Text(
                        label,
                        color = if (on) TextMain else TextDim,
                        fontSize = 14.sp,
                        fontWeight = if (on) FontWeight.SemiBold else FontWeight.Medium,
                        textAlign = TextAlign.Center,
                        modifier = Modifier
                            .weight(1f)
                            .clip(RoundedCornerShape(9.dp))
                            .background(if (on) Surface2 else Color.Transparent)
                            .clickable { tab = i }
                            .padding(vertical = 9.dp),
                    )
                }
            }
        }

        if (tab == 0) {
            // running downloads first
            items(jobs, key = { "job-${it.id}" }) { job ->
                val p = progress[job.id]
                val fraction = if (p != null && p.total > 0) p.done.toFloat() / p.total else 0f
                Row(
                    Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp, vertical = 6.dp)
                        .clip(RoundedCornerShape(12.dp))
                        .background(Surface1)
                        .border(1.dp, Line, RoundedCornerShape(12.dp))
                        .padding(start = 14.dp, top = 12.dp, bottom = 12.dp, end = 4.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Column(Modifier.weight(1f)) {
                        Text(job.title, color = TextMain, fontSize = 14.sp, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Spacer(Modifier.height(8.dp))
                        LinearProgressIndicator(
                            progress = { fraction },
                            color = Accent,
                            trackColor = Surface2,
                            modifier = Modifier.fillMaxWidth().height(3.dp).clip(CircleShape),
                        )
                        Spacer(Modifier.height(6.dp))
                        val text = when {
                            p == null -> "Starting..."
                            p.status == DownloadManager.STATUS_PAUSED -> "Paused, waiting for network"
                            p.status == DownloadManager.STATUS_PENDING -> "Waiting..."
                            p.total > 0 -> "${Formatter.formatShortFileSize(context, p.done)} of ${Formatter.formatShortFileSize(context, p.total)}  •  ${(fraction * 100).toInt()}%"
                            else -> Formatter.formatShortFileSize(context, p.done)
                        }
                        Text(text, color = TextDim, fontSize = 12.sp)
                    }
                    IconButton(onClick = {
                        val dm = context.getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager
                        dm.remove(job.id)
                        scope.launch { SL.prefs.removeDownload(job.id) }
                    }) { Icon(Icons.Filled.Close, "Cancel", tint = TextDim) }
                }
            }
            if (files.isEmpty() && jobs.isEmpty()) {
                item(key = "files-empty") {
                    EmptyState(
                        painterResource(R.drawable.ic_download),
                        "No downloads yet",
                        "Tap Download on a free title or a saved link to watch it without internet.",
                    )
                }
            } else {
                items(files, key = { "file-${it.absolutePath}" }) { f ->
                    VideoRow(
                        image = f,
                        title = f.nameWithoutExtension,
                        subtitle = "${Formatter.formatShortFileSize(context, f.length())}  •  Offline",
                        onPlay = { context.playVideo(Uri.fromFile(f).toString(), f.nameWithoutExtension, "Downloaded") },
                        trailing = listOf(RowAction(Icons.Filled.Delete, "Delete") { deleteFile = f }),
                    )
                }
            }
        } else {
            if (myVideos.isEmpty()) {
                item(key = "mine-empty") {
                    EmptyState(
                        painterResource(R.drawable.ic_open),
                        "Nothing saved yet",
                        "Add a link to a video you own, or open one from this phone. It stays here.",
                        action = "Add a link",
                        onAction = { showAdd = true },
                    )
                }
            } else {
                items(myVideos, key = { "mine-${it.id}" }) { v ->
                    val actions = buildList {
                        if (!v.isLocal) add(RowAction(Icons.Filled.KeyboardArrowDown, "Download") { download(v.uri, v.title) })
                        add(RowAction(Icons.Filled.Delete, "Remove") { scope.launch { SL.prefs.removeVideo(v.id) } })
                    }
                    VideoRow(
                        image = if (v.isLocal) v.uri else null,
                        title = v.title,
                        subtitle = if (v.isLocal) "On this phone" else Uri.parse(v.uri).host ?: "Link",
                        onPlay = { context.playVideo(v.uri, v.title, if (v.isLocal) "From this phone" else "My link") },
                        trailing = actions,
                    )
                }
            }
        }
    }

    if (showAdd) {
        AddLinkDialog(
            onDismiss = { showAdd = false },
            onSave = { title, link, play, alsoDownload ->
                val name = title.ifBlank { Uri.parse(link).lastPathSegment?.substringBeforeLast('.') ?: "My video" }
                scope.launch { SL.prefs.addVideo(MyVideo(link, name, link, System.currentTimeMillis())) }
                showAdd = false
                if (alsoDownload) download(link, name)
                if (play) context.playVideo(link, name, "My link")
            },
        )
    }

    val toDelete = deleteFile
    if (toDelete != null) {
        AlertDialog(
            onDismissRequest = { deleteFile = null },
            containerColor = Surface1,
            title = { Text("Delete download?", color = TextMain) },
            text = { Text("\"${toDelete.nameWithoutExtension}\" will be removed from this phone.", color = TextDim) },
            confirmButton = {
                TextButton(onClick = {
                    toDelete.delete()
                    scope.launch { SL.prefs.removeHistory(Uri.fromFile(toDelete).toString()) }
                    deleteFile = null
                    refresh++
                }) { Text("Delete", color = AccentInk) }
            },
            dismissButton = { TextButton(onClick = { deleteFile = null }) { Text("Cancel", color = TextDim) } },
        )
    }
}

/** A small square shortcut card: soft icon, name and a count. */
@Composable
private fun QuickTile(icon: Painter, title: String, note: String, modifier: Modifier = Modifier, onClick: () -> Unit) {
    Column(
        modifier
            .clip(RoundedCornerShape(14.dp))
            .background(Surface1)
            .border(1.dp, Line, RoundedCornerShape(14.dp))
            .clickable(onClick = onClick)
            .padding(horizontal = 12.dp, vertical = 14.dp),
    ) {
        Box(
            Modifier
                .size(36.dp)
                .clip(RoundedCornerShape(10.dp))
                .background(AccentSoft),
            contentAlignment = Alignment.Center,
        ) { Icon(icon, null, tint = AccentInk, modifier = Modifier.size(20.dp)) }
        Spacer(Modifier.height(12.dp))
        Text(title, color = TextMain, fontSize = 14.sp, fontWeight = FontWeight.SemiBold, maxLines = 1)
        Text(note, color = TextDim, fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
    }
}

/** What an empty list shows: a quiet icon, one line of title, one of help, and maybe one action. */
@Composable
private fun EmptyState(icon: Painter, title: String, text: String, action: String? = null, onAction: () -> Unit = {}) {
    Column(
        Modifier
            .fillMaxWidth()
            .padding(horizontal = 40.dp, vertical = 36.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Box(
            Modifier
                .size(56.dp)
                .clip(CircleShape)
                .background(Surface1)
                .border(1.dp, Line, CircleShape),
            contentAlignment = Alignment.Center,
        ) { Icon(icon, null, tint = TextDim, modifier = Modifier.size(24.dp)) }
        Spacer(Modifier.height(14.dp))
        Text(title, color = TextMain, fontSize = 16.sp, fontWeight = FontWeight.SemiBold)
        Spacer(Modifier.height(4.dp))
        Text(text, color = TextDim, fontSize = 13.sp, lineHeight = 18.sp, textAlign = TextAlign.Center)
        if (action != null) {
            Spacer(Modifier.height(14.dp))
            Text(
                action,
                color = OnAccent,
                fontSize = 14.sp,
                fontWeight = FontWeight.SemiBold,
                modifier = Modifier
                    .clip(RoundedCornerShape(10.dp))
                    .background(Accent)
                    .clickable(onClick = onAction)
                    .padding(horizontal = 18.dp, vertical = 9.dp),
            )
        }
    }
}

@Composable
private fun VideoRow(
    image: Any?,
    title: String,
    subtitle: String,
    onPlay: () -> Unit,
    trailing: List<RowAction>,
) {
    Row(
        Modifier
            .fillMaxWidth()
            .clickable(onClick = onPlay)
            .padding(horizontal = 16.dp, vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            Modifier
                .width(132.dp)
                .aspectRatio(16f / 9f)
                .clip(RoundedCornerShape(10.dp))
                .background(Surface2),
            contentAlignment = Alignment.Center,
        ) {
            if (image != null) AsyncImage(image, title, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
            Box(
                Modifier
                    .size(32.dp)
                    .clip(CircleShape)
                    .background(Color.Black.copy(alpha = 0.55f)),
                contentAlignment = Alignment.Center,
            ) { Icon(Icons.Filled.PlayArrow, "Play", tint = Color.White, modifier = Modifier.size(20.dp)) }
        }
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text(title, color = TextMain, style = MaterialTheme.typography.titleSmall, maxLines = 2, overflow = TextOverflow.Ellipsis)
            Spacer(Modifier.height(3.dp))
            Text(subtitle, color = TextDim, style = MaterialTheme.typography.labelSmall, maxLines = 2, overflow = TextOverflow.Ellipsis)
        }
        trailing.forEach { a ->
            IconButton(onClick = a.onClick) { Icon(a.icon, a.label, tint = TextDim) }
        }
    }
}

@Composable
private fun AddLinkDialog(onDismiss: () -> Unit, onSave: (title: String, link: String, play: Boolean, download: Boolean) -> Unit) {
    var title by remember { mutableStateOf("") }
    var link by remember { mutableStateOf("") }
    val valid = link.trim().let { it.startsWith("http://") || it.startsWith("https://") }
    val fieldColors = OutlinedTextFieldDefaults.colors(
        focusedBorderColor = Accent,
        unfocusedBorderColor = Line,
        focusedLabelColor = Accent,
        cursorColor = Accent,
        focusedTextColor = TextMain,
        unfocusedTextColor = TextMain,
    )
    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = Surface1,
        title = { Text("Add a video link", color = TextMain) },
        text = {
            Column {
                Text(
                    "Paste a direct link to a video you own or are allowed to watch (MP4, MKV, WebM or HLS .m3u8).",
                    color = TextDim,
                    style = MaterialTheme.typography.bodySmall,
                )
                Spacer(Modifier.height(12.dp))
                OutlinedTextField(link, { link = it }, label = { Text("Video link") }, singleLine = true, colors = fieldColors, modifier = Modifier.fillMaxWidth())
                Spacer(Modifier.height(8.dp))
                OutlinedTextField(title, { title = it }, label = { Text("Name (optional)") }, singleLine = true, colors = fieldColors, modifier = Modifier.fillMaxWidth())
                Spacer(Modifier.height(12.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    OutlinedButton(
                        onClick = { onSave(title.trim(), link.trim(), false, true) },
                        enabled = valid,
                        border = BorderStroke(1.dp, Line),
                        modifier = Modifier.weight(1f),
                    ) { Text("Download", color = if (valid) TextMain else TextDim) }
                    OutlinedButton(
                        onClick = { onSave(title.trim(), link.trim(), true, false) },
                        enabled = valid,
                        border = BorderStroke(1.dp, Line),
                        modifier = Modifier.weight(1f),
                    ) { Text("Play now", color = if (valid) TextMain else TextDim) }
                }
            }
        },
        confirmButton = {
            TextButton(onClick = { onSave(title.trim(), link.trim(), false, false) }, enabled = valid) { Text("Save", color = if (valid) Accent else TextDim) }
        },
        dismissButton = { TextButton(onClick = onDismiss) { Text("Cancel", color = TextDim) } },
    )
}
