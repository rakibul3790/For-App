package com.rakib.reelix.ui.watch

import android.app.Activity
import android.app.PictureInPictureParams
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.provider.Settings
import android.util.Rational
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.rakib.reelix.R
import com.rakib.reelix.player.CastController
import com.rakib.reelix.player.CastDevice
import com.rakib.reelix.ui.theme.AccentInk
import com.rakib.reelix.ui.theme.OnAccent
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Line
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain

// ======================================================================
// Picture-in-picture
// ======================================================================

/** Lets the activity ask the watch page to shrink into a small window when Home is pressed (Android 8 to 11). */
object PipBridge {
    var onUserLeave: (() -> Unit)? = null
}

fun pipAvailable(activity: Activity): Boolean =
    Build.VERSION.SDK_INT >= Build.VERSION_CODES.O &&
        activity.packageManager.hasSystemFeature(PackageManager.FEATURE_PICTURE_IN_PICTURE)

private fun pipRatio(aspect: Float): Rational {
    // Android accepts shapes between 1:2.39 and 2.39:1.
    val a = aspect.takeIf { it.isFinite() && it > 0f } ?: (16f / 9f)
    val clamped = a.coerceIn(0.42f, 2.38f)
    return Rational((clamped * 1000).toInt(), 1000)
}

fun enterPip(activity: Activity, aspect: Float) {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.O) return
    try {
        activity.enterPictureInPictureMode(
            PictureInPictureParams.Builder().setAspectRatio(pipRatio(aspect)).build(),
        )
    } catch (e: Exception) {
        // some phones turn picture-in-picture off in settings
    }
}

/** On Android 12 and newer the system moves a playing video to a small window by itself. */
fun setAutoPip(activity: Activity, enabled: Boolean, aspect: Float) {
    if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S) return
    try {
        activity.setPictureInPictureParams(
            PictureInPictureParams.Builder()
                .setAspectRatio(pipRatio(aspect))
                .setAutoEnterEnabled(enabled)
                .setSeamlessResizeEnabled(true)
                .build(),
        )
    } catch (e: Exception) {
        // ignore
    }
}

// ======================================================================
// Cast to TV
// ======================================================================

fun openScreenMirroring(context: Context) {
    val tries = listOf(
        Intent(Settings.ACTION_CAST_SETTINGS),
        Intent("android.settings.WIFI_DISPLAY_SETTINGS"),
        Intent(Settings.ACTION_WIRELESS_SETTINGS),
    )
    for (intent in tries) {
        try {
            context.startActivity(intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
            return
        } catch (e: Exception) {
            // try the next one
        }
    }
}

/** Lists TVs on the Wi-Fi. Also offers screen mirroring, which works for videos on the phone too. */
@Composable
fun CastPicker(
    cast: CastController,
    canCast: Boolean,
    onPick: (CastDevice) -> Unit,
    onMirror: () -> Unit,
    onDismiss: () -> Unit,
) {
    DisposableEffect(Unit) {
        cast.startSearch()
        onDispose { cast.stopSearch() }
    }
    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = Surface1,
        icon = { Icon(painterResource(R.drawable.ic_cast), null, tint = AccentInk) },
        title = { Text(if (cast.connectedTo != null) "Casting to ${cast.connectedTo}" else "Cast to TV", color = TextMain) },
        text = {
            Column {
                if (!canCast) {
                    Text(
                        "Videos from this phone can't be sent to a Chromecast directly. Use screen mirroring below instead.",
                        color = TextDim,
                        style = MaterialTheme.typography.bodySmall,
                    )
                } else if (cast.devices.isEmpty()) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        CircularProgressIndicator(color = Accent, strokeWidth = 2.dp, modifier = Modifier.size(18.dp))
                        Spacer(Modifier.width(12.dp))
                        Text("Looking for Chromecast and Google TV on your Wi-Fi...", color = TextDim, style = MaterialTheme.typography.bodySmall)
                    }
                } else {
                    cast.devices.forEach { d ->
                        Row(
                            Modifier
                                .fillMaxWidth()
                                .clip(RoundedCornerShape(10.dp))
                                .clickable { onPick(d) }
                                .padding(vertical = 10.dp, horizontal = 4.dp),
                            verticalAlignment = Alignment.CenterVertically,
                        ) {
                            Icon(painterResource(R.drawable.ic_tv), null, tint = TextMain, modifier = Modifier.size(22.dp))
                            Spacer(Modifier.width(14.dp))
                            Column(Modifier.weight(1f)) {
                                Text(d.name, color = TextMain, style = MaterialTheme.typography.bodyLarge, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                if (d.about.isNotBlank()) Text(d.about, color = TextDim, style = MaterialTheme.typography.labelSmall, maxLines = 1)
                            }
                        }
                    }
                }
                cast.lastError?.let {
                    Spacer(Modifier.height(8.dp))
                    Text(it, color = Color(0xFFFF6B6B), style = MaterialTheme.typography.labelSmall)
                }
                HorizontalDivider(color = Line, modifier = Modifier.padding(vertical = 10.dp))
                Row(
                    Modifier
                        .fillMaxWidth()
                        .clip(RoundedCornerShape(10.dp))
                        .clickable(onClick = onMirror)
                        .padding(vertical = 8.dp, horizontal = 4.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Icon(painterResource(R.drawable.ic_phone), null, tint = TextMain, modifier = Modifier.size(22.dp))
                    Spacer(Modifier.width(14.dp))
                    Column {
                        Text("Mirror my screen", color = TextMain, style = MaterialTheme.typography.bodyLarge)
                        Text("Opens the phone's Cast / Smart View settings", color = TextDim, style = MaterialTheme.typography.labelSmall)
                    }
                }
            }
        },
        confirmButton = {
            if (cast.connectedTo != null) {
                TextButton(onClick = {
                    cast.stop()
                    onDismiss()
                }) { Text("Stop casting", color = AccentInk) }
            } else {
                TextButton(onClick = onDismiss) { Text("Close", color = TextDim) }
            }
        },
    )
}

/** Covers the player while the video plays on the TV; the phone becomes the remote. */
@Composable
fun CastingOverlay(
    tv: String,
    title: String,
    playing: Boolean,
    onToggle: () -> Unit,
    onBack: () -> Unit,
    onForward: () -> Unit,
    onStop: () -> Unit,
    modifier: Modifier = Modifier,
) {
    Box(modifier.background(Color(0xF0101018)), contentAlignment = Alignment.Center) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(painterResource(R.drawable.ic_cast), null, tint = Accent, modifier = Modifier.size(18.dp))
                Spacer(Modifier.width(8.dp))
                Text("Playing on $tv", color = Color.White, fontWeight = FontWeight.SemiBold, fontSize = 14.sp, maxLines = 1)
            }
            Text(title, color = Color.White.copy(alpha = 0.7f), fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Spacer(Modifier.height(12.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(22.dp), verticalAlignment = Alignment.CenterVertically) {
                RoundIcon(R.drawable.ic_replay, "Back 10 seconds", onBack)
                Box(
                    Modifier
                        .size(54.dp)
                        .clip(CircleShape)
                        .background(Accent)
                        .clickable(onClick = onToggle),
                    contentAlignment = Alignment.Center,
                ) {
                    Icon(painterResource(if (playing) R.drawable.ic_pause else R.drawable.ic_play), if (playing) "Pause" else "Play", tint = OnAccent, modifier = Modifier.size(30.dp))
                }
                RoundIcon(R.drawable.ic_forward, "Forward 10 seconds", onForward)
            }
            Spacer(Modifier.height(10.dp))
            Text(
                "Stop casting",
                color = Color.White,
                fontSize = 12.sp,
                modifier = Modifier
                    .clip(RoundedCornerShape(50))
                    .background(Color.White.copy(alpha = 0.14f))
                    .clickable(onClick = onStop)
                    .padding(horizontal = 14.dp, vertical = 6.dp),
            )
        }
    }
}

@Composable
private fun RoundIcon(icon: Int, label: String, onClick: () -> Unit) {
    Box(
        Modifier
            .size(42.dp)
            .clip(CircleShape)
            .clickable(onClick = onClick),
        contentAlignment = Alignment.Center,
    ) { Icon(painterResource(icon), label, tint = Color.White, modifier = Modifier.size(28.dp)) }
}

/** Sleep timer choices: minutes, -1 for "when this video ends", 0 for off. */
val sleepChoices = listOf(0 to "Off", 15 to "15 minutes", 30 to "30 minutes", 45 to "45 minutes", 60 to "1 hour", 90 to "1 hour 30 minutes", -1 to "When this video ends")
