package com.rakib.videosaver

import android.content.ContentValues
import android.content.Context
import android.content.Intent
import android.media.MediaScannerConnection
import android.net.Uri
import android.os.Build
import android.os.Environment
import android.provider.MediaStore
import android.webkit.MimeTypeMap
import android.widget.Toast
import androidx.core.content.ContextCompat
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.update
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.util.UUID
import java.util.concurrent.CountDownLatch
import java.util.concurrent.TimeUnit

enum class Status { QUEUED, DOWNLOADING, PROCESSING, DONE, FAILED, CANCELED }

data class DownloadItem(
    val id: String,
    val url: String,
    val title: String,
    val thumbnail: String?,
    val quality: String,
    val kind: Kind,
    val args: List<String>,
    val status: Status = Status.QUEUED,
    val progress: Float = 0f,
    val etaSec: Long = -1,
    val error: String? = null,
    val uri: String? = null,
    val mime: String? = null,
    val time: Long = System.currentTimeMillis(),
) {
    val active get() = status == Status.QUEUED || status == Status.DOWNLOADING || status == Status.PROCESSING
}

/** In-memory list of downloads (active + history). Finished ones are saved between launches. */
object Downloads {
    private val _items = MutableStateFlow<List<DownloadItem>>(emptyList())
    val items: StateFlow<List<DownloadItem>> = _items
    private lateinit var appContext: Context

    fun init(context: Context) {
        appContext = context.applicationContext
        _items.value = load()
    }

    fun get(id: String) = _items.value.firstOrNull { it.id == id }

    fun put(item: DownloadItem) {
        _items.update { list -> listOf(item) + list.filterNot { it.id == item.id } }
        save()
    }

    fun change(id: String, block: (DownloadItem) -> DownloadItem) {
        var finished = false
        _items.update { list ->
            list.map { if (it.id == id) block(it).also { n -> finished = !n.active } else it }
        }
        if (finished) save()
    }

    fun remove(id: String) {
        _items.update { list -> list.filterNot { it.id == id } }
        save()
    }

    fun clearFinished() {
        _items.update { list -> list.filter { it.active } }
        save()
    }

    /** Starts a download in the background service. */
    fun start(context: Context, info: MediaInfo, option: DownloadOption) {
        val label = if (option.kind == Kind.VIDEO) option.label else "${option.label} · ${option.detail.substringBefore(" ·")}"
        startItem(
            context,
            DownloadItem(
                id = UUID.randomUUID().toString(),
                url = info.url,
                title = info.title,
                thumbnail = info.thumbnail,
                quality = label,
                kind = option.kind,
                args = option.args,
            ),
        )
    }

    fun retry(context: Context, old: DownloadItem) {
        remove(old.id)
        startItem(context, old.copy(id = UUID.randomUUID().toString(), status = Status.QUEUED, progress = 0f, error = null, uri = null, time = System.currentTimeMillis()))
    }

    private fun startItem(context: Context, item: DownloadItem) {
        put(item)
        val intent = Intent(context, DownloadService::class.java)
            .setAction(DownloadService.ACTION_START)
            .putExtra(DownloadService.EXTRA_ID, item.id)
        ContextCompat.startForegroundService(context, intent)
        Toast.makeText(context, "Download started — see progress in notifications", Toast.LENGTH_SHORT).show()
    }

    fun cancel(context: Context, id: String) {
        context.startService(
            Intent(context, DownloadService::class.java)
                .setAction(DownloadService.ACTION_CANCEL)
                .putExtra(DownloadService.EXTRA_ID, id),
        )
    }

    fun open(context: Context, item: DownloadItem) {
        val uri = item.uri ?: return
        val intent = Intent(Intent.ACTION_VIEW)
            .setDataAndType(Uri.parse(uri), item.mime ?: "*/*")
            .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)
        runCatching { context.startActivity(intent) }.onFailure {
            Toast.makeText(context, "No app found to open this file", Toast.LENGTH_SHORT).show()
        }
    }

    fun share(context: Context, item: DownloadItem) {
        val uri = item.uri ?: return
        val send = Intent(Intent.ACTION_SEND)
            .setType(item.mime ?: "*/*")
            .putExtra(Intent.EXTRA_STREAM, Uri.parse(uri))
            .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        context.startActivity(Intent.createChooser(send, "Share").addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
    }

    // ------------------------------------------------------------ persistence

    private fun prefs() = appContext.getSharedPreferences("downloads", Context.MODE_PRIVATE)

    private fun save() {
        val arr = JSONArray()
        _items.value.filter { it.status == Status.DONE || it.status == Status.FAILED }.take(150).forEach { d ->
            arr.put(
                JSONObject()
                    .put("id", d.id).put("url", d.url).put("title", d.title).put("thumb", d.thumbnail ?: "")
                    .put("quality", d.quality).put("kind", d.kind.name).put("args", JSONArray(d.args))
                    .put("status", d.status.name).put("error", d.error ?: "").put("uri", d.uri ?: "")
                    .put("mime", d.mime ?: "").put("time", d.time),
            )
        }
        prefs().edit().putString("items", arr.toString()).apply()
    }

    private fun load(): List<DownloadItem> = runCatching {
        val arr = JSONArray(prefs().getString("items", "[]"))
        (0 until arr.length()).map { i ->
            val o = arr.getJSONObject(i)
            val a = o.optJSONArray("args") ?: JSONArray()
            DownloadItem(
                id = o.getString("id"),
                url = o.optString("url"),
                title = o.optString("title"),
                thumbnail = o.optString("thumb").ifBlank { null },
                quality = o.optString("quality"),
                kind = runCatching { Kind.valueOf(o.optString("kind")) }.getOrDefault(Kind.VIDEO),
                args = (0 until a.length()).map { a.getString(it) },
                status = runCatching { Status.valueOf(o.optString("status")) }.getOrDefault(Status.DONE),
                progress = 100f,
                error = o.optString("error").ifBlank { null },
                uri = o.optString("uri").ifBlank { null },
                mime = o.optString("mime").ifBlank { null },
                time = o.optLong("time"),
            )
        }
    }.getOrDefault(emptyList())
}

/** Copies a finished file into the phone's public Movies / Music folder so it shows in Gallery and music apps. */
object Storage {
    const val FOLDER = "Video Saver"

    fun mimeOf(file: File): String = when (file.extension.lowercase()) {
        "mp4" -> "video/mp4"
        "webm" -> "video/webm"
        "mkv" -> "video/x-matroska"
        "mov" -> "video/quicktime"
        "mp3" -> "audio/mpeg"
        "m4a" -> "audio/mp4"
        "opus", "ogg" -> "audio/ogg"
        "aac" -> "audio/aac"
        else -> MimeTypeMap.getSingleton().getMimeTypeFromExtension(file.extension.lowercase()) ?: "application/octet-stream"
    }

    fun save(context: Context, file: File): Pair<Uri, String> {
        val mime = mimeOf(file)
        val audio = mime.startsWith("audio")
        val resolver = context.contentResolver
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            val collection = if (audio) MediaStore.Audio.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY)
            else MediaStore.Video.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY)
            val values = ContentValues().apply {
                put(MediaStore.MediaColumns.DISPLAY_NAME, file.name)
                put(MediaStore.MediaColumns.MIME_TYPE, mime)
                put(MediaStore.MediaColumns.RELATIVE_PATH, (if (audio) Environment.DIRECTORY_MUSIC else Environment.DIRECTORY_MOVIES) + "/" + FOLDER)
                put(MediaStore.MediaColumns.IS_PENDING, 1)
            }
            val uri = resolver.insert(collection, values) ?: error("Could not create the file in storage")
            try {
                resolver.openOutputStream(uri)!!.use { out -> file.inputStream().use { it.copyTo(out, 1 shl 16) } }
                values.clear()
                values.put(MediaStore.MediaColumns.IS_PENDING, 0)
                resolver.update(uri, values, null, null)
            } catch (t: Throwable) {
                resolver.delete(uri, null, null)
                throw t
            }
            return uri to mime
        } else {
            @Suppress("DEPRECATION")
            val base = Environment.getExternalStoragePublicDirectory(if (audio) Environment.DIRECTORY_MUSIC else Environment.DIRECTORY_MOVIES)
            val dir = File(base, FOLDER).apply { mkdirs() }
            var dest = File(dir, file.name)
            var n = 1
            while (dest.exists()) dest = File(dir, "${file.nameWithoutExtension} ($n).${file.extension}").also { n++ }
            file.copyTo(dest)
            var result: Uri? = null
            val latch = CountDownLatch(1)
            MediaScannerConnection.scanFile(context, arrayOf(dest.absolutePath), arrayOf(mime)) { _, uri ->
                result = uri; latch.countDown()
            }
            latch.await(10, TimeUnit.SECONDS)
            return (result ?: Uri.fromFile(dest)) to mime
        }
    }
}
