package com.rakib.reelix.ui.downloads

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
import com.rakib.reelix.ui.theme.BrandBrush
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

fun startDownload(context: Context, url: String, title: String): DownloadJob? {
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
        val id = dm.enqueue(request)
        DownloadJob(id, title, fileName, System.currentTimeMillis())
    } catch (e: Exception) {
        context.toast("Couldn't start the download")
        null
    }
}

/** Starts a download from anywhere in the app and lists it in Library. */
fun queueDownload(context: Context, url: String, title: String) {
    val job = startDownload(context, url, title) ?: return
    SL.appScope.launch { SL.prefs.addDownload(job) }
    context.toast("Downloading \"$title\". See it in Library.")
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

    LazyColumn(
        Modifier
            .fillMaxSize()
            .background(Bg),
        contentPadding = PaddingValues(bottom = 28.dp),
    ) {
        item(key = "head") {
            Column(
                Modifier
                    .statusBarsPadding()
                    .padding(horizontal = 16.dp),
            ) {
                Text(
                    "Library",
                    style = MaterialTheme.typography.headlineMedium,
                    color = TextMain,
                    modifier = Modifier.padding(top = 12.dp, bottom = 4.dp),
                )
                Text(
                    "Continue watching, videos on your phone, downloads and saved links.",
                    color = TextDim,
                    style = MaterialTheme.typography.bodySmall,
                )
            }
        }
        // "Continue watching" lives here, so Home stays clean.
        val unfinished = history.filter { it.unfinished }
        if (unfinished.isNotEmpty()) item(key = "continue") {
            Column(Modifier.padding(top = 12.dp)) {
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
        item(key = "head2") {
            Column(Modifier.padding(horizontal = 16.dp)) {
                Spacer(Modifier.height(14.dp))
                PhoneVideosCard(onClick = nav::phoneVideos)
                Spacer(Modifier.height(12.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    Button(
                        onClick = { showAdd = true },
                        colors = ButtonDefaults.buttonColors(containerColor = Accent),
                        shape = RoundedCornerShape(12.dp),
                        modifier = Modifier.weight(1f).height(48.dp),
                    ) {
                        Icon(Icons.Filled.Add, null, modifier = Modifier.size(18.dp))
                        Spacer(Modifier.width(6.dp))
                        Text("Add a link")
                    }
                    OutlinedButton(
                        onClick = { picker.launch(arrayOf("video/*")) },
                        border = BorderStroke(1.dp, Line),
                        shape = RoundedCornerShape(12.dp),
                        modifier = Modifier.weight(1f).height(48.dp),
                    ) { Text("Open from phone", color = TextMain) }
                }
            }
        }

        // ---------- running downloads ----------
        if (jobs.isNotEmpty()) {
            item(key = "running-head") { SectionHeader("Downloading") }
            items(jobs, key = { "job-${it.id}" }) { job ->
                val p = progress[job.id]
                val fraction = if (p != null && p.total > 0) p.done.toFloat() / p.total else 0f
                Row(
                    Modifier
                        .fillMaxWidth()
                        .padding(horizontal = 16.dp, vertical = 6.dp)
                        .clip(RoundedCornerShape(12.dp))
                        .background(Surface1)
                        .padding(12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Column(Modifier.weight(1f)) {
                        Text(job.title, color = TextMain, style = MaterialTheme.typography.titleSmall, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Spacer(Modifier.height(8.dp))
                        LinearProgressIndicator(
                            progress = { fraction },
                            color = Accent,
                            trackColor = Surface2,
                            modifier = Modifier.fillMaxWidth().height(4.dp).clip(CircleShape),
                        )
                        Spacer(Modifier.height(6.dp))
                        val text = when {
                            p == null -> "Starting..."
                            p.status == DownloadManager.STATUS_PAUSED -> "Paused, waiting for network"
                            p.status == DownloadManager.STATUS_PENDING -> "Waiting..."
                            p.total > 0 -> "${Formatter.formatShortFileSize(context, p.done)} of ${Formatter.formatShortFileSize(context, p.total)}  •  ${(fraction * 100).toInt()}%"
                            else -> Formatter.formatShortFileSize(context, p.done)
                        }
                        Text(text, color = TextDim, style = MaterialTheme.typography.labelSmall)
                    }
                    IconButton(onClick = {
                        val dm = context.getSystemService(Context.DOWNLOAD_SERVICE) as DownloadManager
                        dm.remove(job.id)
                        scope.launch { SL.prefs.removeDownload(job.id) }
                    }) { Icon(Icons.Filled.Close, "Cancel", tint = TextDim) }
                }
            }
        }

        // ---------- downloaded files ----------
        item(key = "files-head") { SectionHeader("Downloaded (${files.size})") }
        if (files.isEmpty()) {
            item(key = "files-empty") {
                Text(
                    "Nothing downloaded yet. Tap Download on a free title or a saved link to watch it offline.",
                    color = TextDim,
                    style = MaterialTheme.typography.bodySmall,
                    modifier = Modifier.padding(horizontal = 16.dp),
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

        // ---------- saved links / files ----------
        item(key = "mine-head") { SectionHeader("My Videos (${myVideos.size})") }
        if (myVideos.isEmpty()) {
            item(key = "mine-empty") {
                Text(
                    "Add a link to a video you own, or open one from this phone. Saved videos stay here.",
                    color = TextDim,
                    style = MaterialTheme.typography.bodySmall,
                    modifier = Modifier.padding(horizontal = 16.dp),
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
                }) { Text("Delete", color = Accent) }
            },
            dismissButton = { TextButton(onClick = { deleteFile = null }) { Text("Cancel", color = TextDim) } },
        )
    }
}

@Composable
private fun PhoneVideosCard(onClick: () -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .background(BrandBrush)
            .clickable(onClick = onClick)
            .padding(16.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Box(
            Modifier
                .size(44.dp)
                .clip(RoundedCornerShape(12.dp))
                .background(Color.White.copy(alpha = 0.2f)),
            contentAlignment = Alignment.Center,
        ) { Icon(painterResource(R.drawable.ic_phone), null, tint = Color.White, modifier = Modifier.size(24.dp)) }
        Spacer(Modifier.width(14.dp))
        Column(Modifier.weight(1f)) {
            Text("Phone videos", color = Color.White, style = MaterialTheme.typography.titleMedium)
            Text("Browse and play every video on this phone", color = Color.White.copy(alpha = 0.85f), style = MaterialTheme.typography.bodySmall)
        }
        Icon(painterResource(R.drawable.ic_forward_arrow), null, tint = Color.White)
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
                .width(128.dp)
                .aspectRatio(16f / 9f)
                .clip(RoundedCornerShape(8.dp))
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
