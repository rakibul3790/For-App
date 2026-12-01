package com.rakib.reelix.ui.library

import android.Manifest
import android.content.ContentUris
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.provider.MediaStore
import android.provider.Settings
import android.text.format.Formatter
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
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
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.GridItemSpan
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import androidx.lifecycle.compose.LocalLifecycleOwner
import coil.compose.AsyncImage
import com.rakib.reelix.R
import com.rakib.reelix.player.PlayRequest
import com.rakib.reelix.player.Playback
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.common.BackTopBar
import com.rakib.reelix.ui.theme.AccentInk
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.Line
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.Surface2
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import com.rakib.reelix.ui.watch.clock
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext

data class PhoneVideo(
    val uri: Uri,
    val name: String,
    val folder: String,
    val duration: Long,
    val size: Long,
    val added: Long,
    val width: Int,
    val height: Int,
)

private enum class Sort(val label: String) { Newest("Newest first"), Oldest("Oldest first"), Name("Name A to Z"), Size("Largest first"), Length("Longest first") }

private enum class Access { Full, Partial, None }

private fun videoPermissions(): Array<String> = when {
    Build.VERSION.SDK_INT >= 34 -> arrayOf(Manifest.permission.READ_MEDIA_VIDEO, Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED)
    Build.VERSION.SDK_INT >= 33 -> arrayOf(Manifest.permission.READ_MEDIA_VIDEO)
    else -> arrayOf(Manifest.permission.READ_EXTERNAL_STORAGE)
}

private fun granted(context: Context, permission: String) =
    ContextCompat.checkSelfPermission(context, permission) == PackageManager.PERMISSION_GRANTED

private fun access(context: Context): Access = when {
    Build.VERSION.SDK_INT >= 33 && granted(context, Manifest.permission.READ_MEDIA_VIDEO) -> Access.Full
    Build.VERSION.SDK_INT >= 34 && granted(context, Manifest.permission.READ_MEDIA_VISUAL_USER_SELECTED) -> Access.Partial
    Build.VERSION.SDK_INT < 33 && granted(context, Manifest.permission.READ_EXTERNAL_STORAGE) -> Access.Full
    else -> Access.None
}

private fun queryVideos(context: Context): List<PhoneVideo> {
    val collection = if (Build.VERSION.SDK_INT >= 29) {
        MediaStore.Video.Media.getContentUri(MediaStore.VOLUME_EXTERNAL)
    } else {
        MediaStore.Video.Media.EXTERNAL_CONTENT_URI
    }
    val projection = arrayOf(
        MediaStore.Video.Media._ID,
        MediaStore.Video.Media.DISPLAY_NAME,
        MediaStore.Video.Media.BUCKET_DISPLAY_NAME,
        MediaStore.Video.Media.DURATION,
        MediaStore.Video.Media.SIZE,
        MediaStore.Video.Media.DATE_ADDED,
        MediaStore.Video.Media.WIDTH,
        MediaStore.Video.Media.HEIGHT,
    )
    val out = mutableListOf<PhoneVideo>()
    try {
        context.contentResolver.query(collection, projection, null, null, "${MediaStore.Video.Media.DATE_ADDED} DESC")?.use { c ->
            val id = c.getColumnIndexOrThrow(MediaStore.Video.Media._ID)
            val name = c.getColumnIndexOrThrow(MediaStore.Video.Media.DISPLAY_NAME)
            val bucket = c.getColumnIndexOrThrow(MediaStore.Video.Media.BUCKET_DISPLAY_NAME)
            val dur = c.getColumnIndexOrThrow(MediaStore.Video.Media.DURATION)
            val size = c.getColumnIndexOrThrow(MediaStore.Video.Media.SIZE)
            val added = c.getColumnIndexOrThrow(MediaStore.Video.Media.DATE_ADDED)
            val w = c.getColumnIndexOrThrow(MediaStore.Video.Media.WIDTH)
            val h = c.getColumnIndexOrThrow(MediaStore.Video.Media.HEIGHT)
            while (c.moveToNext()) {
                out += PhoneVideo(
                    uri = ContentUris.withAppendedId(collection, c.getLong(id)),
                    name = c.getString(name) ?: "Video",
                    folder = c.getString(bucket) ?: "Other",
                    duration = c.getLong(dur),
                    size = c.getLong(size),
                    added = c.getLong(added),
                    width = c.getInt(w),
                    height = c.getInt(h),
                )
            }
        }
    } catch (e: Exception) {
        // no access or no media store; show what we have
    }
    return out
}

private fun quality(v: PhoneVideo): String? {
    val p = minOf(v.width, v.height)
    return when {
        p >= 2000 -> "4K"
        p >= 1000 -> "1080p"
        p >= 700 -> "720p"
        p > 0 -> "${p}p"
        else -> null
    }
}

/** Every video on the phone, by folder, once the user allows access to videos. */
@Composable
fun PhoneVideosScreen(nav: Nav) {
    val context = LocalContext.current
    val lifecycleOwner = LocalLifecycleOwner.current
    var accessState by remember { mutableStateOf(access(context)) }
    var videos by remember { mutableStateOf<List<PhoneVideo>?>(null) }
    var refresh by remember { mutableIntStateOf(0) }
    var folder by remember { mutableStateOf<String?>(null) }
    var query by remember { mutableStateOf("") }
    var searching by remember { mutableStateOf(false) }
    var sort by remember { mutableStateOf(Sort.Newest) }
    var sortMenu by remember { mutableStateOf(false) }
    var asked by remember { mutableStateOf(false) }

    val request = rememberLauncherForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) {
        asked = true
        accessState = access(context)
        refresh++
    }

    // Check again when coming back from the phone's settings.
    DisposableEffect(lifecycleOwner) {
        val observer = LifecycleEventObserver { _, event ->
            if (event == Lifecycle.Event.ON_RESUME) {
                val now = access(context)
                if (now != accessState) {
                    accessState = now
                    refresh++
                }
            }
        }
        lifecycleOwner.lifecycle.addObserver(observer)
        onDispose { lifecycleOwner.lifecycle.removeObserver(observer) }
    }

    LaunchedEffect(accessState, refresh) {
        videos = if (accessState == Access.None) emptyList() else withContext(Dispatchers.IO) { queryVideos(context) }
    }

    val all = videos.orEmpty()
    val folders = remember(all) { all.groupingBy { it.folder }.eachCount().toList().sortedByDescending { it.second } }
    val shown = remember(all, folder, query, sort) {
        all.filter { (folder == null || it.folder == folder) && (query.isBlank() || it.name.contains(query.trim(), ignoreCase = true)) }
            .let { list ->
                when (sort) {
                    Sort.Newest -> list.sortedByDescending { it.added }
                    Sort.Oldest -> list.sortedBy { it.added }
                    Sort.Name -> list.sortedBy { it.name.lowercase() }
                    Sort.Size -> list.sortedByDescending { it.size }
                    Sort.Length -> list.sortedByDescending { it.duration }
                }
            }
    }

    Column(
        Modifier
            .fillMaxSize()
            .background(Bg),
    ) {
        BackTopBar("Phone videos", onBack = nav::back) {
            if (accessState != Access.None) {
                IconButton(onClick = { searching = !searching; if (!searching) query = "" }) {
                    Icon(if (searching) Icons.Filled.Close else Icons.Filled.Search, "Search", tint = TextMain)
                }
                Box {
                    IconButton(onClick = { sortMenu = true }) { Icon(painterResource(R.drawable.ic_sort), "Sort", tint = TextMain) }
                    DropdownMenu(expanded = sortMenu, onDismissRequest = { sortMenu = false }, containerColor = Surface1) {
                        Sort.entries.forEach { s ->
                            DropdownMenuItem(
                                text = { Text(s.label, color = if (s == sort) Accent else TextMain) },
                                onClick = {
                                    sort = s
                                    sortMenu = false
                                },
                            )
                        }
                    }
                }
            }
        }

        if (accessState == Access.None) {
            AskAccess(
                deniedBefore = asked,
                onAllow = { request.launch(videoPermissions()) },
                onSettings = {
                    context.startActivity(
                        Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.fromParts("package", context.packageName, null))
                            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
                    )
                },
            )
            return@Column
        }

        if (searching) {
            OutlinedTextField(
                value = query,
                onValueChange = { query = it },
                placeholder = { Text("Search video names", color = TextDim) },
                singleLine = true,
                leadingIcon = { Icon(Icons.Filled.Search, null, tint = TextDim) },
                shape = RoundedCornerShape(14.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    focusedBorderColor = Accent,
                    unfocusedBorderColor = Line,
                    focusedTextColor = TextMain,
                    unfocusedTextColor = TextMain,
                    cursorColor = Accent,
                ),
                modifier = Modifier
                    .fillMaxWidth()
                    .padding(horizontal = 16.dp, vertical = 4.dp),
            )
        }

        if (accessState == Access.Partial) {
            Row(
                Modifier
                    .padding(horizontal = 16.dp, vertical = 6.dp)
                    .fillMaxWidth()
                    .clip(RoundedCornerShape(12.dp))
                    .background(Surface1)
                    .padding(horizontal = 14.dp, vertical = 10.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Text("You allowed only some videos.", color = TextMain, style = MaterialTheme.typography.bodySmall, modifier = Modifier.weight(1f))
                TextButton(onClick = { request.launch(videoPermissions()) }) { Text("Allow all", color = AccentInk) }
            }
        }

        // folders
        if (folders.size > 1) {
            LazyRow(
                contentPadding = PaddingValues(horizontal = 16.dp, vertical = 8.dp),
                horizontalArrangement = Arrangement.spacedBy(8.dp),
            ) {
                item { FolderChip("All", all.size, folder == null) { folder = null } }
                items(folders, key = { it.first }) { (name, count) ->
                    FolderChip(name, count, folder == name) { folder = if (folder == name) null else name }
                }
            }
        }

        val list = videos
        when {
            list == null -> Text("Looking for videos...", color = TextDim, modifier = Modifier.padding(24.dp))
            shown.isEmpty() -> Text(
                if (all.isEmpty()) "No videos found on this phone." else "No videos match.",
                color = TextDim,
                modifier = Modifier.padding(24.dp),
            )
            else -> LazyVerticalGrid(
                columns = GridCells.Fixed(2),
                contentPadding = PaddingValues(start = 12.dp, end = 12.dp, top = 4.dp, bottom = 28.dp),
                horizontalArrangement = Arrangement.spacedBy(10.dp),
                verticalArrangement = Arrangement.spacedBy(14.dp),
                modifier = Modifier.weight(1f),
            ) {
                item(span = { GridItemSpan(maxLineSpan) }) {
                    Text(
                        "${shown.size} video${if (shown.size == 1) "" else "s"}" + (folder?.let { " in $it" } ?: ""),
                        color = TextDim,
                        style = MaterialTheme.typography.labelMedium,
                        modifier = Modifier.padding(horizontal = 4.dp),
                    )
                }
                items(shown, key = { it.uri.toString() }) { v ->
                    VideoTile(context, v) {
                        Playback.play(PlayRequest(uri = v.uri.toString(), title = v.name.substringBeforeLast('.'), subtitle = "${v.folder} • On this phone", image = v.uri.toString()))
                    }
                }
            }
        }
    }
}

@Composable
private fun AskAccess(deniedBefore: Boolean, onAllow: () -> Unit, onSettings: () -> Unit) {
    Column(
        Modifier
            .fillMaxSize()
            .padding(32.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
        verticalArrangement = Arrangement.Center,
    ) {
        Box(
            Modifier
                .size(84.dp)
                .clip(RoundedCornerShape(24.dp))
                .background(Accent.copy(alpha = 0.16f)),
            contentAlignment = Alignment.Center,
        ) {
            Icon(painterResource(R.drawable.ic_phone), null, tint = Accent, modifier = Modifier.size(42.dp))
        }
        Spacer(Modifier.height(20.dp))
        Text("Watch videos from this phone", color = TextMain, style = MaterialTheme.typography.titleLarge, textAlign = TextAlign.Center)
        Spacer(Modifier.height(8.dp))
        Text(
            "Allow access to videos and every video on your phone shows up here, sorted by folder. " +
                "Nothing is uploaded; videos stay on your phone.",
            color = TextDim,
            style = MaterialTheme.typography.bodyMedium,
            textAlign = TextAlign.Center,
        )
        Spacer(Modifier.height(22.dp))
        Button(
            onClick = onAllow,
            colors = ButtonDefaults.buttonColors(containerColor = Accent),
            shape = RoundedCornerShape(14.dp),
            modifier = Modifier.fillMaxWidth().height(50.dp),
        ) { Text("Allow access to videos", fontWeight = FontWeight.SemiBold) }
        if (deniedBefore) {
            Spacer(Modifier.height(8.dp))
            TextButton(onClick = onSettings) { Text("Open phone settings", color = TextDim) }
            Text(
                "If the request doesn't show, allow \"Photos and videos\" for Reelune in the phone settings.",
                color = TextDim,
                style = MaterialTheme.typography.labelSmall,
                textAlign = TextAlign.Center,
            )
        }
    }
}

@Composable
private fun FolderChip(name: String, count: Int, selected: Boolean, onClick: () -> Unit) {
    Row(
        Modifier
            .clip(RoundedCornerShape(50))
            .background(if (selected) Accent else Surface2)
            .clickable(onClick = onClick)
            .padding(horizontal = 14.dp, vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (name != "All") {
            Icon(painterResource(R.drawable.ic_folder), null, tint = if (selected) Color.White else TextDim, modifier = Modifier.size(15.dp))
            Spacer(Modifier.width(6.dp))
        }
        Text(name, color = if (selected) Color.White else TextMain, style = MaterialTheme.typography.labelLarge, maxLines = 1)
        Spacer(Modifier.width(6.dp))
        Text("$count", color = if (selected) Color.White.copy(alpha = 0.8f) else TextDim, style = MaterialTheme.typography.labelMedium)
    }
}

@Composable
private fun VideoTile(context: Context, v: PhoneVideo, onClick: () -> Unit) {
    Column(
        Modifier
            .clip(RoundedCornerShape(12.dp))
            .clickable(onClick = onClick),
    ) {
        Box(
            Modifier
                .fillMaxWidth()
                .aspectRatio(16f / 10f)
                .clip(RoundedCornerShape(12.dp))
                .background(Surface2),
        ) {
            AsyncImage(v.uri, v.name, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
            if (v.duration > 0) {
                Text(
                    clock(v.duration),
                    color = Color.White,
                    fontSize = 11.sp,
                    fontWeight = FontWeight.SemiBold,
                    modifier = Modifier
                        .align(Alignment.BottomEnd)
                        .padding(6.dp)
                        .clip(RoundedCornerShape(5.dp))
                        .background(Color.Black.copy(alpha = 0.72f))
                        .padding(horizontal = 5.dp, vertical = 1.dp),
                )
            }
            quality(v)?.let { q ->
                Text(
                    q,
                    color = Color.White,
                    fontSize = 10.sp,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier
                        .align(Alignment.TopStart)
                        .padding(6.dp)
                        .clip(RoundedCornerShape(5.dp))
                        .background(Color.Black.copy(alpha = 0.6f))
                        .padding(horizontal = 5.dp, vertical = 1.dp),
                )
            }
        }
        Spacer(Modifier.height(6.dp))
        Text(v.name.substringBeforeLast('.'), color = TextMain, style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Medium, maxLines = 2, overflow = TextOverflow.Ellipsis)
        Text(
            "${Formatter.formatShortFileSize(context, v.size)} • ${v.folder}",
            color = TextDim,
            style = MaterialTheme.typography.labelSmall,
            maxLines = 1,
            overflow = TextOverflow.Ellipsis,
        )
    }
}
