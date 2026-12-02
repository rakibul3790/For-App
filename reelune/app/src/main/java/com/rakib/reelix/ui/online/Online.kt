package com.rakib.reelix.ui.online

import android.Manifest
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyListScope
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.grid.GridCells
import androidx.compose.foundation.lazy.grid.LazyVerticalGrid
import androidx.compose.foundation.lazy.grid.items
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.DialogProperties
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import androidx.work.CoroutineWorker
import androidx.work.ExistingPeriodicWorkPolicy
import androidx.work.PeriodicWorkRequestBuilder
import androidx.work.WorkManager
import androidx.work.WorkerParameters
import coil.compose.AsyncImage
import com.rakib.reelix.MainActivity
import com.rakib.reelix.R
import com.rakib.reelix.SL
import com.rakib.reelix.data.FreeTitle
import com.rakib.reelix.data.RCategory
import com.rakib.reelix.data.Remote
import com.rakib.reelix.player.Playback
import com.rakib.reelix.ui.LocalNavBarSpace
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.common.BackTopBar
import com.rakib.reelix.ui.common.SectionHeader
import com.rakib.reelix.ui.common.openLink
import com.rakib.reelix.ui.free.FreeWideCard
import com.rakib.reelix.ui.free.lengthLabel
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.OnAccent
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.Surface2
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import java.util.concurrent.TimeUnit
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

// ---------------- Remembering what was already shown ----------------

private fun seen(context: Context) = context.getSharedPreferences("backend_seen", Context.MODE_PRIVATE)

private fun wasShown(context: Context, key: String) = seen(context).getBoolean(key, false)

private fun markShown(context: Context, key: String) = seen(context).edit().putBoolean(key, true).apply()

// ---------------- Cards ----------------

/** A tall poster card (2:3), for categories set to the poster style in Studio. */
@Composable
fun FreePosterCard(t: FreeTitle, width: Dp? = null, onClick: () -> Unit) {
    Column(
        (if (width != null) Modifier.width(width) else Modifier.fillMaxWidth())
            .clip(RoundedCornerShape(12.dp))
            .clickable(onClick = onClick),
    ) {
        Box(
            Modifier
                .fillMaxWidth()
                .aspectRatio(2f / 3f)
                .clip(RoundedCornerShape(12.dp))
                .background(Surface2),
        ) {
            AsyncImage(t.image, t.title, contentScale = ContentScale.Crop, modifier = Modifier.fillMaxSize())
            if (t.rating > 0) {
                Text(
                    "★ ${"%.1f".format(t.rating)}",
                    color = Color.White,
                    fontSize = 10.sp,
                    fontWeight = FontWeight.Bold,
                    modifier = Modifier
                        .align(Alignment.TopStart)
                        .padding(6.dp)
                        .clip(RoundedCornerShape(5.dp))
                        .background(Color.Black.copy(alpha = 0.65f))
                        .padding(horizontal = 5.dp, vertical = 1.dp),
                )
            }
            val badge = if (t.isSeries) "${t.episodes.size} ep" else t.minutes.takeIf { it > 0 }?.let { lengthLabel(it) }
            if (badge != null) Text(
                badge,
                color = Color.White,
                fontSize = 10.sp,
                fontWeight = FontWeight.SemiBold,
                modifier = Modifier
                    .align(Alignment.BottomEnd)
                    .padding(6.dp)
                    .clip(RoundedCornerShape(5.dp))
                    .background(Color.Black.copy(alpha = 0.7f))
                    .padding(horizontal = 5.dp, vertical = 1.dp),
            )
        }
        Spacer(Modifier.height(6.dp))
        Text(t.title, color = TextMain, style = MaterialTheme.typography.titleSmall, maxLines = 1, overflow = TextOverflow.Ellipsis)
        val line = listOfNotNull(t.year.takeIf { it > 0 }?.toString(), t.genres.firstOrNull()).joinToString(" • ")
        if (line.isNotBlank()) Text(line, color = TextDim, style = MaterialTheme.typography.labelSmall, maxLines = 1)
    }
}

/** A card in the style the category asks for. */
@Composable
fun StyledCard(style: String, t: FreeTitle, inRow: Boolean, onClick: () -> Unit) {
    when (style) {
        "poster" -> FreePosterCard(t, if (inRow) 120.dp else null, onClick)
        "large" -> FreeWideCard(t, if (inRow) 300.dp else null, onClick)
        else -> FreeWideCard(t, if (inRow) 228.dp else null, onClick)
    }
}

/** One Home row for a Studio category. */
fun LazyListScope.categoryRow(nav: Nav, c: RCategory) {
    val list = Remote.titlesIn(c.id)
    if (list.isEmpty()) return
    item(key = "cat-row-${c.id}") {
        Column {
            SectionHeader(c.name, onSeeAll = { nav.category(c.id) })
            LazyRow(
                contentPadding = PaddingValues(horizontal = 16.dp),
                horizontalArrangement = Arrangement.spacedBy(12.dp),
            ) {
                items(list, key = { "cat-${c.id}-${it.id}" }) { t -> StyledCard(c.style, t, inRow = true) { Playback.playFree(t) } }
            }
        }
    }
}

/** Every title in one category: from "See all", or as its own bottom tab. */
@Composable
fun CategoryScreen(nav: Nav, id: String, asTab: Boolean) {
    val c = Remote.category(id)
    val list = Remote.titlesIn(id)
    Column(
        Modifier
            .fillMaxSize()
            .background(Bg),
    ) {
        if (asTab) {
            Text(
                c?.name ?: "Category",
                style = MaterialTheme.typography.headlineMedium,
                color = TextMain,
                modifier = Modifier
                    .statusBarsPadding()
                    .padding(start = 16.dp, top = 12.dp, bottom = 4.dp),
            )
        } else {
            BackTopBar(c?.name ?: "Category", onBack = nav::back)
        }
        if (c == null || list.isEmpty()) {
            Text(
                if (c == null) "This category is not available right now." else "Nothing here yet.",
                color = TextDim,
                style = MaterialTheme.typography.bodyMedium,
                modifier = Modifier.padding(24.dp),
            )
            return@Column
        }
        Text(
            "${list.size} title${if (list.size == 1) "" else "s"}",
            color = TextDim,
            style = MaterialTheme.typography.labelMedium,
            modifier = Modifier.padding(horizontal = 16.dp),
        )
        LazyVerticalGrid(
            columns = GridCells.Adaptive(if (c.style == "poster") 108.dp else 160.dp),
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 28.dp + LocalNavBarSpace.current),
            horizontalArrangement = Arrangement.spacedBy(12.dp),
            verticalArrangement = Arrangement.spacedBy(16.dp),
            modifier = Modifier.fillMaxSize(),
        ) {
            items(list, key = { it.id }) { t -> StyledCard(c.style, t, inRow = false) { Playback.playFree(t) } }
        }
    }
}

// ---------------- Maintenance, update and announcement ----------------

/** Everything the backend can put in front of the app. Draw it over the whole app. */
@Composable
fun BackendOverlays() {
    if (!Remote.enabled) return
    val context = LocalContext.current
    val cfg = Remote.config

    // Ask once for permission to show announcements as notifications (Android 13+).
    val askPermission = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { }
    LaunchedEffect(Unit) {
        if (Build.VERSION.SDK_INT >= 33 && !wasShown(context, "asked_notify") &&
            ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
        ) {
            markShown(context, "asked_notify")
            askPermission.launch(Manifest.permission.POST_NOTIFICATIONS)
        }
    }

    if (cfg.maintenance.on) return

    val installed = remember { Remote.installedVersion(context) }
    val up = cfg.update
    var laterFor by remember { mutableStateOf(0) }
    if (up.versionCode > installed && up.apkUrl.isNotBlank() && (up.force || laterFor != up.versionCode)) {
        UpdateDialog(
            name = up.versionName,
            notes = up.notes,
            force = up.force,
            onUpdate = { context.openLink(up.apkUrl) },
            onLater = { laterFor = up.versionCode },
        )
        return
    }

    val a = cfg.announcement
    var closed by remember { mutableStateOf("") }
    if (a.on && a.id.isNotBlank() && closed != a.id && !wasShown(context, "ann_${a.id}")) {
        AnnouncementDialog(
            title = a.title,
            message = a.message,
            image = a.image,
            buttonText = a.buttonText,
            onButton = if (a.buttonUrl.isNotBlank()) ({ context.openLink(a.buttonUrl) }) else null,
            onClose = {
                markShown(context, "ann_${a.id}")
                closed = a.id
            },
        )
    }
}

/** Shown instead of the whole app while maintenance mode is on in Studio. */
@Composable
fun MaintenanceScreen(title: String, message: String) {
    val context = LocalContext.current
    val scope = rememberCoroutineScope()
    var checking by remember { mutableStateOf(false) }
    Box(
        Modifier
            .fillMaxSize()
            .background(Bg),
        contentAlignment = Alignment.Center,
    ) {
        Column(
            Modifier.padding(32.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            Image(painterResource(R.drawable.ic_logo), null, modifier = Modifier.size(72.dp))
            Spacer(Modifier.height(20.dp))
            Text(
                title.ifBlank { "We'll be right back" },
                color = TextMain,
                style = MaterialTheme.typography.headlineSmall,
                textAlign = TextAlign.Center,
            )
            Spacer(Modifier.height(10.dp))
            Text(
                message.ifBlank { "Reelune is getting an upgrade. Please check again in a little while." },
                color = TextDim,
                style = MaterialTheme.typography.bodyMedium,
                textAlign = TextAlign.Center,
            )
            Spacer(Modifier.height(24.dp))
            Button(
                onClick = {
                    checking = true
                    scope.launch {
                        withContext(Dispatchers.IO) { Remote.refresh(context.applicationContext, SL.http, force = true) }
                        checking = false
                    }
                },
                enabled = !checking,
                colors = ButtonDefaults.buttonColors(containerColor = Accent, contentColor = OnAccent),
                shape = RoundedCornerShape(12.dp),
            ) { Text(if (checking) "Checking..." else "Try again", fontWeight = FontWeight.Bold) }
        }
    }
}

@Composable
private fun UpdateDialog(name: String, notes: String, force: Boolean, onUpdate: () -> Unit, onLater: () -> Unit) {
    AlertDialog(
        onDismissRequest = { if (!force) onLater() },
        properties = DialogProperties(dismissOnBackPress = !force, dismissOnClickOutside = !force),
        containerColor = Surface1,
        icon = { Image(painterResource(R.drawable.ic_logo), null, modifier = Modifier.size(40.dp)) },
        title = { Text(if (name.isNotBlank()) "Update to $name" else "Update available", color = TextMain) },
        text = {
            Column {
                Text(
                    if (force) "This version of Reelune is no longer supported. Please install the update to keep watching."
                    else "A new version of Reelune is ready.",
                    color = TextDim,
                )
                if (notes.isNotBlank()) {
                    Spacer(Modifier.height(10.dp))
                    Text(notes, color = TextMain, style = MaterialTheme.typography.bodyMedium)
                }
            }
        },
        confirmButton = {
            Button(
                onClick = onUpdate,
                colors = ButtonDefaults.buttonColors(containerColor = Accent, contentColor = OnAccent),
            ) { Text("Update", fontWeight = FontWeight.Bold) }
        },
        dismissButton = { if (!force) TextButton(onClick = onLater) { Text("Later", color = TextDim) } },
    )
}

@Composable
private fun AnnouncementDialog(
    title: String,
    message: String,
    image: String,
    buttonText: String,
    onButton: (() -> Unit)?,
    onClose: () -> Unit,
) {
    AlertDialog(
        onDismissRequest = onClose,
        containerColor = Surface1,
        title = { Text(title.ifBlank { "Reelune" }, color = TextMain) },
        text = {
            Column {
                if (image.isNotBlank()) {
                    AsyncImage(
                        image,
                        null,
                        contentScale = ContentScale.Crop,
                        modifier = Modifier
                            .fillMaxWidth()
                            .aspectRatio(16f / 9f)
                            .clip(RoundedCornerShape(12.dp))
                            .background(Surface2),
                    )
                    Spacer(Modifier.height(12.dp))
                }
                if (message.isNotBlank()) Text(message, color = TextMain, style = MaterialTheme.typography.bodyMedium)
            }
        },
        confirmButton = {
            if (onButton != null) {
                Button(
                    onClick = { onButton(); onClose() },
                    colors = ButtonDefaults.buttonColors(containerColor = Accent, contentColor = OnAccent),
                ) { Text(buttonText.ifBlank { "Open" }, fontWeight = FontWeight.Bold) }
            } else {
                TextButton(onClick = onClose) { Text("OK", color = Accent) }
            }
        },
        dismissButton = { if (onButton != null) TextButton(onClick = onClose) { Text("Close", color = TextDim) } },
    )
}

// ---------------- Notifications ----------------

/** Looks at the backend about once an hour and turns a new announcement or update into a notification. */
class BackendWorker(context: Context, params: WorkerParameters) : CoroutineWorker(context, params) {
    override suspend fun doWork(): Result {
        val ctx = applicationContext
        if (!Remote.enabled) return Result.success()
        Remote.refresh(ctx, SL.http, force = true)
        val cfg = Remote.config
        val a = cfg.announcement
        if (a.on && a.notify && a.id.isNotBlank() && !wasShown(ctx, "notified_${a.id}")) {
            if (notify(ctx, a.id.hashCode(), a.title.ifBlank { "Reelune" }, a.message)) markShown(ctx, "notified_${a.id}")
        }
        val up = cfg.update
        if (up.versionCode > Remote.installedVersion(ctx) && up.apkUrl.isNotBlank() && !wasShown(ctx, "notified_v${up.versionCode}")) {
            val text = "Version ${up.versionName.ifBlank { up.versionCode.toString() }} is ready. Open Reelune to update."
            if (notify(ctx, 4242, "Reelune update available", text)) markShown(ctx, "notified_v${up.versionCode}")
        }
        return Result.success()
    }

    companion object {
        private const val CHANNEL = "reelune_news"

        fun schedule(context: Context) {
            if (!Remote.enabled) return
            val req = PeriodicWorkRequestBuilder<BackendWorker>(1, TimeUnit.HOURS).build()
            WorkManager.getInstance(context).enqueueUniquePeriodicWork("reelune_backend", ExistingPeriodicWorkPolicy.KEEP, req)
        }

        private fun notify(context: Context, id: Int, title: String, text: String): Boolean {
            if (Build.VERSION.SDK_INT >= 33 &&
                ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
            ) return false
            val manager = context.getSystemService(NotificationManager::class.java)
            if (Build.VERSION.SDK_INT >= 26 && manager.getNotificationChannel(CHANNEL) == null) {
                manager.createNotificationChannel(NotificationChannel(CHANNEL, "News and updates", NotificationManager.IMPORTANCE_DEFAULT))
            }
            val open = PendingIntent.getActivity(
                context,
                id,
                Intent(context, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),
                PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT,
            )
            val n = NotificationCompat.Builder(context, CHANNEL)
                .setSmallIcon(R.drawable.ic_play)
                .setContentTitle(title)
                .setContentText(text)
                .setStyle(NotificationCompat.BigTextStyle().bigText(text))
                .setContentIntent(open)
                .setAutoCancel(true)
                .build()
            return try {
                NotificationManagerCompat.from(context).notify(id, n)
                true
            } catch (e: SecurityException) {
                false
            }
        }
    }
}
