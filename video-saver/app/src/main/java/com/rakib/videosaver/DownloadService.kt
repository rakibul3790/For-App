package com.rakib.videosaver

import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.Context
import android.content.Intent
import android.content.pm.ServiceInfo
import android.net.Uri
import android.os.Build
import android.os.IBinder
import android.os.PowerManager
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.app.ServiceCompat
import com.yausername.youtubedl_android.YoutubeDL
import com.yausername.youtubedl_android.YoutubeDLRequest
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Semaphore
import kotlinx.coroutines.sync.withPermit
import java.io.File
import java.util.Collections
import java.util.concurrent.ConcurrentHashMap

class DownloadService : Service() {

    companion object {
        const val ACTION_START = "start"
        const val ACTION_CANCEL = "cancel"
        const val EXTRA_ID = "id"
        private const val CH_PROGRESS = "progress"
        private const val CH_DONE = "done"
        private const val FG_ID = 1
    }

    private val sizeRegex = Regex("""of\s+~?\s*([\d.]+)\s*([KMG]i?B)""")
    private val speedRegex = Regex("""at\s+([\d.]+)\s*([KMG]i?B)/s""")

    private fun toBytes(n: String, unit: String): Long {
        val v = n.toDoubleOrNull() ?: return 0
        val m = when (unit.first()) { 'K' -> 1024.0; 'M' -> 1024.0 * 1024; 'G' -> 1024.0 * 1024 * 1024; else -> 1.0 }
        return (v * m).toLong()
    }

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)
    private val jobs = ConcurrentHashMap<String, Job>()
    private val canceled = Collections.synchronizedSet(HashSet<String>())
    private val gate = Semaphore(Settings.now.maxParallel)
    private var wakeLock: PowerManager.WakeLock? = null
    @Volatile private var lastNotify = 0L

    override fun onBind(intent: Intent?): IBinder? = null

    override fun onCreate() {
        super.onCreate()
        createChannels(this)
        ServiceCompat.startForeground(
            this, FG_ID, progressNotification("Preparing download…", 0, true),
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) ServiceInfo.FOREGROUND_SERVICE_TYPE_DATA_SYNC else 0,
        )
        wakeLock = (getSystemService(Context.POWER_SERVICE) as PowerManager)
            .newWakeLock(PowerManager.PARTIAL_WAKE_LOCK, "VideoSaver:download").apply {
                setReferenceCounted(false)
                acquire(6 * 60 * 60 * 1000L)
            }
    }

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        val id = intent?.getStringExtra(EXTRA_ID)
        when (intent?.action) {
            ACTION_START -> if (id != null) enqueue(id)
            ACTION_CANCEL -> if (id != null) cancel(id)
        }
        if (jobs.isEmpty()) stopSelfSafely()
        return START_NOT_STICKY
    }

    private fun enqueue(id: String) {
        if (jobs.containsKey(id)) return
        val item = Downloads.get(id) ?: return
        jobs[id] = scope.launch {
            try {
                gate.withPermit { if (!canceled.contains(id)) process(item) }
            } finally {
                jobs.remove(id)
                refreshForeground()
                if (jobs.isEmpty()) stopSelfSafely()
            }
        }
    }

    private fun cancel(id: String) {
        canceled.add(id)
        YoutubeDL.destroyProcessById(id)
        jobs[id]?.let { job -> if (Downloads.get(id)?.status == Status.QUEUED) job.cancel() }
        Downloads.change(id) { it.copy(status = Status.CANCELED, error = null) }
        refreshForeground()
    }

    private suspend fun process(item: DownloadItem) {
        val id = item.id
        val dir = File(cacheDir, "downloads/$id").apply { deleteRecursively(); mkdirs() }
        try {
            Downloads.change(id) { it.copy(status = Status.DOWNLOADING, progress = 0f) }
            refreshForeground(force = true)
            Engine.awaitReady()

            val req = YoutubeDLRequest(item.url).apply {
                addOption("--no-playlist")
                addOption("--no-mtime")
                addOption("--no-part")
                addOption("--socket-timeout", "20")
                addOption("--retries", "5")
                addOption("--fragment-retries", "10")
                addOption("--concurrent-fragments", "4")
                addOption("-o", "${dir.absolutePath}/%(title).90B.%(ext)s")
                addCommands(item.args)
            }
            YoutubeDL.execute(req, id) { progress, eta, line ->
                val processing = line.contains("[Merger]") || line.contains("[ExtractAudio]") ||
                    line.contains("[VideoConvertor]") || line.contains("[FixupM") || line.contains("[Metadata]")
                val newPart = line.contains("Destination:") && line.contains("[download]")
                val total = sizeRegex.find(line)?.let { toBytes(it.groupValues[1], it.groupValues[2]) }
                val speed = speedRegex.find(line)?.let { formatSize(toBytes(it.groupValues[1], it.groupValues[2])) + "/s" }
                Downloads.change(id) {
                    when {
                        processing -> it.copy(status = Status.PROCESSING, progress = 100f, speed = "")
                        newPart -> it.copy(part = if (it.progress > 0f) it.part + 1 else it.part, progress = 0f)
                        !(line.contains("[download]") && line.contains("%")) -> it
                        else -> it.copy(
                            status = Status.DOWNLOADING,
                            progress = if (progress >= 0) progress else it.progress,
                            etaSec = eta,
                            totalBytes = total ?: it.totalBytes,
                            speed = speed ?: it.speed,
                        )
                    }
                }
                refreshForeground()
            }
            if (canceled.contains(id)) throw YoutubeDL.CanceledException()

            Downloads.change(id) { it.copy(status = Status.PROCESSING, progress = 100f) }
            refreshForeground(force = true)
            val out = dir.walkTopDown()
                .filter { it.isFile && !it.name.endsWith(".part") && !it.name.endsWith(".ytdl") && !it.name.endsWith(".temp") }
                .maxByOrNull { it.length() } ?: error("The download finished but no file was found")
            val (uri, mime) = Storage.save(this, out)
            val bytes = out.length()
            Downloads.change(id) { it.copy(status = Status.DONE, progress = 100f, uri = uri.toString(), mime = mime, time = System.currentTimeMillis(), fileBytes = bytes, speed = "") }
            notifyFinished(Downloads.get(id) ?: item, uri, mime, null)
        } catch (e: YoutubeDL.CanceledException) {
            Downloads.change(id) { it.copy(status = Status.CANCELED) }
        } catch (e: CancellationException) {
            Downloads.change(id) { it.copy(status = Status.CANCELED) }
        } catch (t: Throwable) {
            if (canceled.contains(id)) {
                Downloads.change(id) { it.copy(status = Status.CANCELED) }
            } else {
                val msg = Engine.friendly(t)
                Downloads.change(id) { it.copy(status = Status.FAILED, error = msg) }
                notifyFinished(item, null, null, msg)
            }
        } finally {
            dir.deleteRecursively()
        }
    }

    // ---------------------------------------------------------------- notifications

    private fun refreshForeground(force: Boolean = false) {
        val now = System.currentTimeMillis()
        if (!force && now - lastNotify < 700) return
        lastNotify = now
        val active = Downloads.items.value.filter { it.active && jobs.containsKey(it.id) }
        if (active.isEmpty()) return
        val first = active.firstOrNull { it.status != Status.QUEUED } ?: active.first()
        val title = if (active.size > 1) "Downloading ${active.size} files" else first.title
        val text = when (first.status) {
            Status.PROCESSING -> "Finishing ${first.quality}…"
            Status.QUEUED -> "Waiting…"
            else -> listOf(
                "${first.quality} · ${first.progress.toInt()}%",
                first.speed,
                formatEta(first.etaSec),
            ).filter { it.isNotEmpty() }.joinToString(" · ")
        }
        val indeterminate = first.status != Status.DOWNLOADING || first.progress <= 0f
        val n = progressNotification(text, first.progress.toInt(), indeterminate, title)
        runCatching { NotificationManagerCompat.from(this).notify(FG_ID, n) }
    }

    private fun progressNotification(text: String, progress: Int, indeterminate: Boolean, title: String = "Video Saver"): Notification =
        NotificationCompat.Builder(this, CH_PROGRESS)
            .setSmallIcon(R.drawable.ic_notify)
            .setContentTitle(title)
            .setContentText(text)
            .setOnlyAlertOnce(true)
            .setOngoing(true)
            .setSilent(true)
            .setProgress(100, progress, indeterminate)
            .setContentIntent(openAppIntent())
            .setForegroundServiceBehavior(NotificationCompat.FOREGROUND_SERVICE_IMMEDIATE)
            .build()

    private fun openAppIntent(): PendingIntent = PendingIntent.getActivity(
        this, 0, Intent(this, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
        PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT,
    )

    private fun notifyFinished(item: DownloadItem, uri: Uri?, mime: String?, error: String?) {
        val content = if (uri != null) {
            val view = Intent(Intent.ACTION_VIEW).setDataAndType(uri, mime)
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_ACTIVITY_NEW_TASK)
            PendingIntent.getActivity(this, item.id.hashCode(), view, PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT)
        } else openAppIntent()
        val n = NotificationCompat.Builder(this, CH_DONE)
            .setSmallIcon(R.drawable.ic_notify)
            .setContentTitle(if (error == null) "Downloaded · ${item.quality}" else "Download failed")
            .setContentText(if (error == null) item.title else error)
            .setStyle(NotificationCompat.BigTextStyle().bigText(if (error == null) item.title else "${item.title}\n$error"))
            .setAutoCancel(true)
            .setContentIntent(content)
            .build()
        runCatching { NotificationManagerCompat.from(this).notify(item.id.hashCode(), n) }
    }

    private fun stopSelfSafely() {
        ServiceCompat.stopForeground(this, ServiceCompat.STOP_FOREGROUND_REMOVE)
        stopSelf()
    }

    override fun onDestroy() {
        scope.cancel()
        runCatching { wakeLock?.release() }
        super.onDestroy()
    }
}

fun createChannels(context: Context) {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return
    val nm = context.getSystemService(NotificationManager::class.java)
    nm.createNotificationChannel(NotificationChannel("progress", "Download progress", NotificationManager.IMPORTANCE_LOW))
    nm.createNotificationChannel(NotificationChannel("done", "Finished downloads", NotificationManager.IMPORTANCE_DEFAULT))
}
