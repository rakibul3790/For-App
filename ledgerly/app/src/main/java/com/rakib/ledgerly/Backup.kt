package com.rakib.ledgerly

import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.IntentSenderRequest
import androidx.activity.result.contract.ActivityResultContracts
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
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Cloud
import androidx.compose.material.icons.outlined.Folder
import androidx.compose.material.icons.outlined.Lock
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.documentfile.provider.DocumentFile
import androidx.work.CoroutineWorker
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import com.google.android.gms.auth.api.identity.AuthorizationRequest
import com.google.android.gms.auth.api.identity.AuthorizationResult
import com.google.android.gms.auth.api.identity.Identity
import com.google.android.gms.common.api.ApiException
import com.google.android.gms.common.api.Scope
import com.google.android.gms.tasks.Task
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.suspendCancellableCoroutine
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.net.HttpURLConnection
import java.net.URL
import java.net.URLEncoder
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import java.util.concurrent.TimeUnit
import kotlin.coroutines.resume
import kotlin.coroutines.resumeWithException

/* ---------------------------------------------------------------- settings */

/** Automatic backup settings (kept apart from the main preferences). */
object BackupPrefs {
    private var sp: SharedPreferences? = null

    var on by mutableStateOf(false); private set
    var every by mutableIntStateOf(1); private set              // days between backups: 1, 2, 7 or 30
    var folderOn by mutableStateOf(false); private set
    var folderUri by mutableStateOf(""); private set            // the folder the user picked (Ledgerly Backup is made inside it)
    var driveOn by mutableStateOf(false); private set
    var driveEmail by mutableStateOf(""); private set
    var autoDelete by mutableStateOf(false); private set
    var keepDays by mutableIntStateOf(10); private set
    var last by mutableLongStateOf(0L); private set
    var lastPhone by mutableStateOf(""); private set           // "ok" | "fail" | ""
    var lastDrive by mutableStateOf(""); private set
    var count by mutableIntStateOf(0); private set

    fun init(ctx: Context) {
        if (sp != null) return
        val p = ctx.applicationContext.getSharedPreferences("backup", Context.MODE_PRIVATE)
        sp = p
        on = p.getBoolean("on", false); every = p.getInt("every", 1)
        folderOn = p.getBoolean("folderOn", false); folderUri = p.getString("folderUri", "") ?: ""
        driveOn = p.getBoolean("driveOn", false); driveEmail = p.getString("driveEmail", "") ?: ""
        autoDelete = p.getBoolean("autoDelete", false); keepDays = p.getInt("keepDays", 10)
        last = p.getLong("last", 0L); lastPhone = p.getString("lastPhone", "") ?: ""; lastDrive = p.getString("lastDrive", "") ?: ""
        count = p.getInt("count", 0)
    }

    private fun edit(block: SharedPreferences.Editor.() -> Unit) { sp?.edit()?.apply(block)?.apply() }
    fun updateOn(v: Boolean) { on = v; edit { putBoolean("on", v) } }
    fun updateEvery(v: Int) { every = v; edit { putInt("every", v) } }
    fun setFolder(uri: String) { folderUri = uri; folderOn = uri.isNotBlank(); edit { putString("folderUri", uri); putBoolean("folderOn", folderOn) } }
    fun updateFolderOn(v: Boolean) { folderOn = v; edit { putBoolean("folderOn", v) } }
    fun setDrive(on: Boolean, email: String) { driveOn = on; driveEmail = email; edit { putBoolean("driveOn", on); putString("driveEmail", email) } }
    fun updateAutoDelete(v: Boolean) { autoDelete = v; edit { putBoolean("autoDelete", v) } }
    fun updateKeepDays(v: Int) { keepDays = v.coerceIn(1, 365); edit { putInt("keepDays", keepDays) } }
    fun setResult(at: Long, phone: String, drive: String, kept: Int) {
        last = at; lastPhone = phone; lastDrive = drive; count = kept
        edit { putLong("last", at); putString("lastPhone", phone); putString("lastDrive", drive); putInt("count", kept) }
    }
}

/* ---------------------------------------------------------------- the backup itself */

/**
 * Copies of the data (the same file as "Full backup") go into a "Ledgerly Backup" folder on the phone and/or in
 * Google Drive. With auto-delete on, only the backups of the last [BackupPrefs.keepDays] days are kept.
 * Only Ledgerly's own backup files are ever deleted — the records inside the app are never touched.
 */
object Backup {
    const val FOLDER = "Ledgerly Backup"
    private const val PREFIX = "ledgerly-backup-"
    private const val WORK = "ledgerly-auto-backup"

    fun fileName(d: LocalDate) = "$PREFIX$d.zip"
    private fun dateOf(name: String): LocalDate? =
        if (!name.startsWith(PREFIX)) null else runCatching { LocalDate.parse(name.removePrefix(PREFIX).removeSuffix(".zip").removeSuffix(".json")) }.getOrNull()

    /** Checks twice a day; a backup is made once the chosen number of days has passed. */
    fun schedule(ctx: Context) {
        val wm = WorkManager.getInstance(ctx.applicationContext)
        if (BackupPrefs.on && (BackupPrefs.folderOn || BackupPrefs.driveOn)) {
            val req = PeriodicWorkRequestBuilder<BackupWorker>(12, TimeUnit.HOURS).build()
            wm.enqueueUniquePeriodicWork(WORK, ExistingPeriodicWorkPolicy.UPDATE, req)
        } else wm.cancelUniqueWork(WORK)
    }

    fun isDue(now: Long = System.currentTimeMillis()): Boolean =
        now - BackupPrefs.last >= BackupPrefs.every * 24L * 3600 * 1000 - 3L * 3600 * 1000

    data class Outcome(val phone: String, val drive: String, val error: String?)

    /** Makes one backup now to every destination that is switched on. */
    suspend fun run(ctx: Context): Outcome = withContext(Dispatchers.IO) {
        Boot.ensure(ctx); BackupPrefs.init(ctx)
        val today = LocalDate.now()
        val json = FullBackup.exportZip(ctx)
        var phone = ""; var drive = ""; var error: String? = null; var kept = 0
        if (BackupPrefs.folderOn && BackupPrefs.folderUri.isNotBlank()) {
            phone = try { kept = maxOf(kept, toFolder(ctx, json, today)); "ok" } catch (e: Exception) { error = e.message; "fail" }
        }
        if (BackupPrefs.driveOn) {
            drive = try { kept = maxOf(kept, toDrive(ctx, json, today)); "ok" } catch (e: Exception) { error = error ?: e.message; "fail" }
        }
        if (phone == "ok" || drive == "ok") BackupPrefs.setResult(System.currentTimeMillis(), phone, drive, kept)
        else if (phone.isNotEmpty() || drive.isNotEmpty()) BackupPrefs.setResult(BackupPrefs.last, phone, drive, BackupPrefs.count)
        Outcome(phone, drive, error)
    }

    /** Phone: <picked folder>/Ledgerly Backup/ledgerly-backup-YYYY-MM-DD.json (the folder is made if it isn't there). */
    private fun toFolder(ctx: Context, data: ByteArray, today: LocalDate): Int {
        val tree = DocumentFile.fromTreeUri(ctx, Uri.parse(BackupPrefs.folderUri)) ?: error("folder missing")
        if (!tree.canWrite()) error("no permission for the folder")
        val dir = tree.findFile(FOLDER)?.takeIf { it.isDirectory } ?: tree.createDirectory(FOLDER) ?: error("couldn't make the folder")
        val name = fileName(today)
        dir.findFile(name)?.delete()
        val file = dir.createFile("application/zip", name) ?: error("couldn't make the file")
        ctx.contentResolver.openOutputStream(file.uri, "w")?.use { it.write(data) } ?: error("couldn't write")
        // rename if the provider added its own extension ("….zip.zip")
        if (file.name != name) runCatching { file.renameTo(name) }
        if (BackupPrefs.autoDelete) {
            val cutoff = today.minusDays((BackupPrefs.keepDays - 1).toLong())
            dir.listFiles().forEach { f -> val d = f.name?.let(::dateOf); if (d != null && d.isBefore(cutoff)) f.delete() }
        }
        return dir.listFiles().count { f -> f.name?.let(::dateOf) != null }
    }

    /** Google Drive: "Ledgerly Backup" folder in My Drive (made if it isn't there). */
    private suspend fun toDrive(ctx: Context, data: ByteArray, today: LocalDate): Int {
        val token = DriveAuth.silentToken(ctx) ?: error("Google Drive needs to be connected again")
        val folder = Drive.findOrCreateFolder(token, FOLDER)
        val name = fileName(today)
        val files = Drive.list(token, folder)
        files.filter { it.second == name }.forEach { Drive.delete(token, it.first) }
        Drive.upload(token, folder, name, data)
        var left = files.count { dateOf(it.second) != null && it.second != name } + 1
        if (BackupPrefs.autoDelete) {
            val cutoff = today.minusDays((BackupPrefs.keepDays - 1).toLong())
            files.forEach { (id, n) -> val d = dateOf(n); if (d != null && d.isBefore(cutoff)) { Drive.delete(token, id); left-- } }
        }
        return left
    }
}

class BackupWorker(ctx: Context, params: WorkerParameters) : CoroutineWorker(ctx, params) {
    override suspend fun doWork(): Result {
        Boot.ensure(applicationContext); BackupPrefs.init(applicationContext)
        if (!BackupPrefs.on || !Backup.isDue()) return Result.success()
        val r = Backup.run(applicationContext)
        return if (r.phone == "fail" && r.drive != "ok" || r.drive == "fail" && r.phone != "ok") Result.retry() else Result.success()
    }
}

/* ---------------------------------------------------------------- Google Drive */

/** Sign-in for Drive: only files this app makes are visible to it (drive.file). */
object DriveAuth {
    private val request: AuthorizationRequest
        get() = AuthorizationRequest.builder().setRequestedScopes(listOf(Scope("https://www.googleapis.com/auth/drive.file"))).build()

    fun authorize(ctx: Context): Task<AuthorizationResult> = Identity.getAuthorizationClient(ctx).authorize(request)

    fun resultFrom(ctx: Context, data: Intent?): AuthorizationResult = Identity.getAuthorizationClient(ctx).getAuthorizationResultFromIntent(data)

    /** A fresh token without any screen, or null if the user has to connect again. */
    suspend fun silentToken(ctx: Context): String? = try {
        val r = authorize(ctx).await()
        if (r.hasResolution()) null else r.accessToken
    } catch (_: Exception) { null }

    /** "Not set up in Google Cloud yet" shows up as status code 10. */
    fun isSetupMissing(e: Exception) = (e as? ApiException)?.statusCode == 10
}

private suspend fun <T> Task<T>.await(): T = suspendCancellableCoroutine { c ->
    addOnSuccessListener { c.resume(it) }
    addOnFailureListener { c.resumeWithException(it) }
}

/** The few Drive REST calls the backup needs. */
object Drive {
    private const val API = "https://www.googleapis.com/drive/v3"
    private const val UPLOAD = "https://www.googleapis.com/upload/drive/v3"
    private const val FOLDER_MIME = "application/vnd.google-apps.folder"

    private fun call(method: String, url: String, token: String, body: ByteArray? = null, type: String = "application/json"): String {
        val c = (URL(url).openConnection() as HttpURLConnection).apply {
            requestMethod = method; connectTimeout = 15000; readTimeout = 30000
            setRequestProperty("Authorization", "Bearer $token")
            if (body != null) { doOutput = true; setRequestProperty("Content-Type", type) }
        }
        try {
            if (body != null) c.outputStream.use { it.write(body) }
            val code = c.responseCode
            val text = (if (code in 200..299) c.inputStream else c.errorStream)?.bufferedReader()?.use { it.readText() } ?: ""
            if (code !in 200..299) error("Drive $code")
            return text
        } finally { c.disconnect() }
    }

    private fun q(s: String) = URLEncoder.encode(s, "UTF-8")

    fun email(token: String): String =
        JSONObject(call("GET", "$API/about?fields=user(emailAddress)", token)).optJSONObject("user")?.optString("emailAddress") ?: ""

    fun findOrCreateFolder(token: String, name: String): String {
        val found = JSONObject(call("GET", "$API/files?spaces=drive&fields=files(id)&q=" +
            q("name = '$name' and mimeType = '$FOLDER_MIME' and trashed = false"), token)).optJSONArray("files")
        if (found != null && found.length() > 0) return found.getJSONObject(0).getString("id")
        val body = JSONObject().put("name", name).put("mimeType", FOLDER_MIME).toString().toByteArray()
        return JSONObject(call("POST", "$API/files?fields=id", token, body)).getString("id")
    }

    /** (id, name) of every file in the folder. */
    fun list(token: String, folder: String): List<Pair<String, String>> {
        val a = JSONObject(call("GET", "$API/files?pageSize=1000&fields=files(id,name)&q=" + q("'$folder' in parents and trashed = false"), token))
            .optJSONArray("files") ?: return emptyList()
        return (0 until a.length()).map { a.getJSONObject(it).let { o -> o.getString("id") to o.getString("name") } }
    }

    fun upload(token: String, folder: String, name: String, data: ByteArray) {
        val boundary = "ledgerly" + System.currentTimeMillis()
        val meta = JSONObject().put("name", name).put("parents", org.json.JSONArray().put(folder)).put("mimeType", "application/zip").toString()
        val out = ByteArrayOutputStream()
        out.write("--$boundary\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n$meta\r\n--$boundary\r\nContent-Type: application/zip\r\n\r\n".toByteArray())
        out.write(data)
        out.write("\r\n--$boundary--".toByteArray())
        call("POST", "$UPLOAD/files?uploadType=multipart&fields=id", token, out.toByteArray(), "multipart/related; boundary=$boundary")
    }

    fun delete(token: String, id: String) { runCatching { call("DELETE", "$API/files/$id", token) } }
}

/* ---------------------------------------------------------------- screen */

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun BackupScreen(a: Actions) {
    val ctx = LocalContext.current
    val scope = rememberCoroutineScope()
    var busy by remember { mutableStateOf(false) }
    var driveBusy by remember { mutableStateOf(false) }
    var driveError by remember { mutableStateOf<String?>(null) }

    fun reschedule() = Backup.schedule(ctx)

    val pickFolder = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocumentTree()) { uri ->
        if (uri != null) {
            runCatching { ctx.contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION) }
            BackupPrefs.setFolder(uri.toString()); reschedule()
        }
    }
    val restore = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) {
            try {
                val bytes = ctx.contentResolver.openInputStream(uri)?.use { it.readBytes() } ?: ByteArray(0)
                val r = FullBackup.importAny(ctx, bytes)
                a.toast(S.fullRestored(r.first))
                if (r.second) FullBackup.restartSoon(ctx)
            } catch (_: Exception) { a.toast(S.restoreFailed) }
        }
    }

    fun connected(token: String?) {
        if (token == null) { driveBusy = false; driveError = S.driveFailed; return }
        scope.launch {
            val email = withContext(Dispatchers.IO) { runCatching { Drive.email(token) }.getOrDefault("") }
            BackupPrefs.setDrive(true, email); driveBusy = false; driveError = null; reschedule()
        }
    }
    val consent = rememberLauncherForActivityResult(ActivityResultContracts.StartIntentSenderForResult()) { res ->
        connected(runCatching { DriveAuth.resultFrom(ctx, res.data).accessToken }.getOrNull())
    }
    fun connectDrive() {
        driveBusy = true; driveError = null; AppLock.external = true
        DriveAuth.authorize(ctx)
            .addOnSuccessListener { r ->
                val pi = r.pendingIntent
                if (r.hasResolution() && pi != null) consent.launch(IntentSenderRequest.Builder(pi.intentSender).build())
                else connected(r.accessToken)
            }
            .addOnFailureListener { e -> driveBusy = false; driveError = if (DriveAuth.isSetupMissing(e)) S.driveSetupMissing else S.driveFailed }
    }

    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.autoBackup, a.back)
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = 16.dp).navigationBarsPadding()) {
            Spacer(Modifier.height(8.dp))
            BCard { BSwitchRow(S.autoBackup, S.autoBackupDesc, BackupPrefs.on) { BackupPrefs.updateOn(it); reschedule() } }

            BLabel(S.backupEvery)
            BCard {
                FlowRow(Modifier.padding(14.dp), horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    listOf(1 to S.everyDay, 2 to S.every2Days, 7 to S.everyWeek, 30 to S.everyMonth).forEach { (d, label) ->
                        val sel = BackupPrefs.every == d
                        Text(label, style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.SemiBold, color = if (sel) P.onAccent else P.muted,
                            modifier = Modifier.clip(RoundedCornerShape(12.dp)).background(if (sel) P.accent else P.line.copy(alpha = 0.6f))
                                .clickable { BackupPrefs.updateEvery(d); reschedule() }.padding(horizontal = 14.dp, vertical = 9.dp))
                    }
                }
            }

            BLabel(S.backupWhere)
            BCard {
                val folderName = remember(BackupPrefs.folderUri) {
                    if (BackupPrefs.folderUri.isBlank()) "" else runCatching { DocumentFile.fromTreeUri(ctx, Uri.parse(BackupPrefs.folderUri))?.name }.getOrNull() ?: ""
                }
                BDestRow(
                    Icons.Outlined.Folder, Color(0xFFE0A100), S.phoneFolder,
                    if (folderName.isBlank()) S.pickFolder else "$folderName / ${Backup.FOLDER} · ${S.change}",
                    checked = BackupPrefs.folderOn,
                    onClick = { AppLock.external = true; pickFolder.launch(null) },
                    onToggle = { if (it && BackupPrefs.folderUri.isBlank()) { AppLock.external = true; pickFolder.launch(null) } else { BackupPrefs.updateFolderOn(it); reschedule() } },
                )
                Divider(16.dp)
                BDestRow(
                    Icons.Outlined.Cloud, Color(0xFF2F6FDE), "Google Drive",
                    when {
                        driveBusy -> S.driveConnecting
                        BackupPrefs.driveOn -> (BackupPrefs.driveEmail.ifBlank { S.driveConnected }) + " · " + Backup.FOLDER
                        else -> S.driveConnect
                    },
                    checked = BackupPrefs.driveOn,
                    onClick = { if (!BackupPrefs.driveOn) connectDrive() },
                    onToggle = { if (it) connectDrive() else { BackupPrefs.setDrive(false, ""); reschedule() } },
                )
                driveError?.let { Text(it, style = MaterialTheme.typography.bodySmall, color = P.danger, modifier = Modifier.padding(start = 16.dp, end = 16.dp, bottom = 12.dp)) }
            }

            BLabel(S.oldBackups)
            BCard {
                BSwitchRow(S.autoDeleteOld, S.autoDeleteDesc, BackupPrefs.autoDelete) { BackupPrefs.updateAutoDelete(it) }
                Divider(16.dp)
                Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                    Column(Modifier.weight(1f)) {
                        Text(S.keepLast, style = MaterialTheme.typography.bodyLarge, color = if (BackupPrefs.autoDelete) P.text else P.faint)
                        Text(S.keepExample(BackupPrefs.keepDays), style = MaterialTheme.typography.bodySmall, color = P.muted)
                    }
                    Stepper(BackupPrefs.keepDays, enabled = BackupPrefs.autoDelete) { BackupPrefs.updateKeepDays(it) }
                }
            }

            Spacer(Modifier.height(14.dp))
            Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(P.accentSoft).padding(12.dp), verticalAlignment = Alignment.Top) {
                Icon(Icons.Outlined.Lock, null, tint = P.accent, modifier = Modifier.size(18.dp))
                Spacer(Modifier.width(10.dp))
                Text(S.backupSafeNote, style = MaterialTheme.typography.bodySmall, color = P.text)
            }

            Spacer(Modifier.height(14.dp))
            BCard {
                Column(Modifier.padding(16.dp)) {
                    Text(S.lastBackup, style = MaterialTheme.typography.bodyLarge, color = P.text)
                    Text(
                        if (BackupPrefs.last == 0L) S.neverBackedUp else buildString {
                            val dt = Instant.ofEpochMilli(BackupPrefs.last).atZone(ZoneId.systemDefault())
                            append(dateShort(dt.toLocalDate())).append(" ").append(digits("%02d:%02d".format(dt.hour, dt.minute)))
                            if (BackupPrefs.lastPhone.isNotEmpty()) append(" · ").append(S.phoneShort).append(if (BackupPrefs.lastPhone == "ok") " ✓" else " ✗")
                            if (BackupPrefs.lastDrive.isNotEmpty()) append(" · Drive").append(if (BackupPrefs.lastDrive == "ok") " ✓" else " ✗")
                            append(" · ").append(S.backupsKept(BackupPrefs.count))
                        },
                        style = MaterialTheme.typography.bodySmall, color = P.muted,
                    )
                }
            }
            Spacer(Modifier.height(12.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                BButton(if (busy) S.backingUp else S.backupNow, primary = true, Modifier.weight(1f), busy) {
                    if (!BackupPrefs.folderOn && !BackupPrefs.driveOn) { a.toast(S.pickWhereFirst); return@BButton }
                    busy = true
                    scope.launch {
                        val r = Backup.run(ctx)
                        busy = false
                        a.toast(if (r.phone != "fail" && r.drive != "fail") S.backupDone else S.backupFailed)
                    }
                }
                BButton(S.restoreBackup, primary = false, Modifier.weight(1f)) {
                    AppLock.external = true; restore.launch(arrayOf("application/zip", "application/json", "text/*", "application/octet-stream", "*/*"))
                }
            }
            Spacer(Modifier.height(28.dp))
        }
    }
}

@Composable
private fun BCard(content: @Composable () -> Unit) {
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(22.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(22.dp))) { content() }
}

@Composable
private fun BLabel(text: String) {
    Text(text, style = MaterialTheme.typography.labelLarge, color = P.muted, fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(start = 6.dp, top = 18.dp, bottom = 8.dp))
}

@Composable
private fun BSwitchRow(title: String, desc: String, checked: Boolean, onChange: (Boolean) -> Unit) {
    Row(Modifier.fillMaxWidth().clickable { onChange(!checked) }.padding(horizontal = 16.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text(title, style = MaterialTheme.typography.bodyLarge, color = P.text)
            Text(desc, style = MaterialTheme.typography.bodySmall, color = P.muted)
        }
        Spacer(Modifier.width(12.dp))
        Switch(checked, onChange, colors = SwitchDefaults.colors(checkedTrackColor = P.accent, checkedThumbColor = P.onAccent, uncheckedTrackColor = P.line, uncheckedBorderColor = P.line))
    }
}

@Composable
private fun BDestRow(icon: ImageVector, tint: Color, title: String, sub: String, checked: Boolean, onClick: () -> Unit, onToggle: (Boolean) -> Unit) {
    Row(Modifier.fillMaxWidth().clickable(onClick = onClick).padding(horizontal = 16.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.size(40.dp).clip(RoundedCornerShape(12.dp)).background(tint.copy(alpha = 0.13f)), contentAlignment = Alignment.Center) {
            Icon(icon, null, tint = tint, modifier = Modifier.size(21.dp))
        }
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text(title, style = MaterialTheme.typography.bodyLarge, color = P.text, fontWeight = FontWeight.SemiBold)
            Text(sub, style = MaterialTheme.typography.bodySmall, color = P.muted)
        }
        Spacer(Modifier.width(12.dp))
        Switch(checked, onToggle, colors = SwitchDefaults.colors(checkedTrackColor = P.accent, checkedThumbColor = P.onAccent, uncheckedTrackColor = P.line, uncheckedBorderColor = P.line))
    }
}

@Composable
private fun Stepper(value: Int, enabled: Boolean, onChange: (Int) -> Unit) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        @Composable
        fun Btn(label: String, d: Int) {
            Box(Modifier.size(32.dp).clip(RoundedCornerShape(10.dp)).background(P.line.copy(alpha = 0.6f)).clickable(enabled = enabled) { onChange(value + d) }, contentAlignment = Alignment.Center) {
                Text(label, style = MaterialTheme.typography.titleMedium, color = if (enabled) P.accent else P.faint)
            }
        }
        Btn("−", -1)
        Text(S.daysCount(value), style = MaterialTheme.typography.titleSmall, color = if (enabled) P.text else P.faint, fontWeight = FontWeight.Bold, modifier = Modifier.padding(horizontal = 10.dp))
        Btn("+", 1)
    }
}

@Composable
private fun BButton(text: String, primary: Boolean, modifier: Modifier, busy: Boolean = false, onClick: () -> Unit) {
    Row(
        modifier.height(52.dp).clip(RoundedCornerShape(16.dp)).background(if (primary) P.accent else P.accentSoft).clickable(enabled = !busy, onClick = onClick),
        verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.Center,
    ) {
        if (busy) { CircularProgressIndicator(Modifier.size(18.dp), color = if (primary) P.onAccent else P.accent, strokeWidth = 2.dp); Spacer(Modifier.width(8.dp)) }
        Text(text, style = MaterialTheme.typography.labelLarge, color = if (primary) P.onAccent else P.accent, fontWeight = FontWeight.Bold)
    }
}
