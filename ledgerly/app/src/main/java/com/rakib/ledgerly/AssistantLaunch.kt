package com.rakib.ledgerly

import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.outlined.Info
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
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
import androidx.compose.ui.unit.dp

/**
 * "Ledgerly Voice" is a second app-drawer entry that opens quick voice directly. Voice assistants can open any
 * app by its name, so "Hey Google, open Ledgerly Voice" or "Hi Bixby, open Ledgerly Voice" (or a Bixby quick
 * command / Google routine that opens it) goes straight to listening.
 */
object VoiceShortcut {
    const val ALIAS = "com.rakib.ledgerly.VoiceLauncher"
    const val BIXBY = "com.samsung.android.bixby.agent"
    private val google = listOf("com.google.android.apps.bard", "com.google.android.googlequicksearchbox")

    private fun cn(ctx: Context) = ComponentName(ctx.packageName, ALIAS)

    fun enabled(ctx: Context): Boolean = try {
        ctx.packageManager.getComponentEnabledSetting(cn(ctx)) != PackageManager.COMPONENT_ENABLED_STATE_DISABLED
    } catch (_: Exception) { true }

    fun setEnabled(ctx: Context, on: Boolean) {
        try {
            ctx.packageManager.setComponentEnabledSetting(
                cn(ctx),
                if (on) PackageManager.COMPONENT_ENABLED_STATE_ENABLED else PackageManager.COMPONENT_ENABLED_STATE_DISABLED,
                PackageManager.DONT_KILL_APP,
            )
        } catch (_: Exception) { }
    }

    fun hasBixby(ctx: Context) = ctx.packageManager.getLaunchIntentForPackage(BIXBY) != null
    fun hasGoogle(ctx: Context) = google.any { ctx.packageManager.getLaunchIntentForPackage(it) != null }

    fun openBixby(ctx: Context) = open(ctx, listOf(BIXBY))
    fun openGoogle(ctx: Context) = open(ctx, google)

    private fun open(ctx: Context, packages: List<String>): Boolean {
        for (p in packages) {
            val i = ctx.packageManager.getLaunchIntentForPackage(p) ?: continue
            return try { ctx.startActivity(i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); true } catch (_: Exception) { false }
        }
        return false
    }

    /** Opens quick voice exactly the way an assistant would. */
    fun test(ctx: Context) {
        try {
            ctx.startActivity(Intent(Intent.ACTION_MAIN).setComponent(cn(ctx)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
        } catch (_: Exception) {
            try { ctx.startActivity(Intent(ctx, VoiceActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) } catch (_: Exception) { }
        }
    }
}

@Composable
fun VoiceAssistantsSheet(onDismiss: () -> Unit) {
    val ctx = LocalContext.current
    var shown by remember { mutableStateOf(VoiceShortcut.enabled(ctx)) }
    val bixby = remember { VoiceShortcut.hasBixby(ctx) }
    val google = remember { VoiceShortcut.hasGoogle(ctx) }
    AppSheet(onDismiss = onDismiss) { _ ->
        Column(Modifier.fillMaxWidth().verticalScroll(rememberScrollState()).padding(horizontal = 20.dp).navigationBarsPadding()) {
            Text(S.vaTitle, style = MaterialTheme.typography.titleLarge, color = P.text, fontWeight = FontWeight.Bold)
            Spacer(Modifier.height(4.dp))
            Text(S.vaIntro, style = MaterialTheme.typography.bodyMedium, color = P.muted)
            Spacer(Modifier.height(16.dp))

            AssistantCard(
                name = "Google Assistant · Gemini", colors = listOf(Color(0xFF4285F4), Color(0xFFEA4335), Color(0xFFFBBC05), Color(0xFF34A853)),
                say = "Hey Google, open Ledgerly Voice", shorterTitle = S.vaGoogleShorter, steps = S.vaGoogleSteps,
                openLabel = if (google) S.vaOpenGoogle else null, onOpen = { VoiceShortcut.openGoogle(ctx) },
            )
            Spacer(Modifier.height(12.dp))
            AssistantCard(
                name = "Bixby", colors = listOf(Color(0xFF1428A0), Color(0xFF3E5BD6)),
                say = "Hi Bixby, open Ledgerly Voice", shorterTitle = S.vaBixbyShorter, steps = S.vaBixbySteps,
                openLabel = if (bixby) S.vaOpenBixby else null, onOpen = { VoiceShortcut.openBixby(ctx) },
            )

            Spacer(Modifier.height(14.dp))
            Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(P.accentSoft).padding(12.dp), verticalAlignment = Alignment.Top) {
                Icon(Icons.Outlined.Info, null, tint = P.accent, modifier = Modifier.size(18.dp))
                Spacer(Modifier.width(10.dp))
                Text(S.vaNotes, style = MaterialTheme.typography.bodySmall, color = P.text)
            }

            Spacer(Modifier.height(10.dp))
            Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).clickable { shown = !shown; VoiceShortcut.setEnabled(ctx, shown) }.padding(vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) {
                    Text(S.vaShowIcon, style = MaterialTheme.typography.bodyLarge, color = P.text)
                    Text(S.vaShowIconDesc, style = MaterialTheme.typography.bodySmall, color = P.muted)
                }
                Spacer(Modifier.width(12.dp))
                Switch(
                    checked = shown, onCheckedChange = { shown = it; VoiceShortcut.setEnabled(ctx, it) },
                    colors = SwitchDefaults.colors(checkedTrackColor = P.accent, checkedThumbColor = P.onAccent, uncheckedTrackColor = P.line, uncheckedBorderColor = P.line),
                )
            }

            Spacer(Modifier.height(10.dp))
            Row(
                Modifier.fillMaxWidth().height(52.dp).clip(RoundedCornerShape(18.dp)).background(P.accent).clickable { VoiceShortcut.test(ctx) },
                verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.Center,
            ) {
                Icon(Icons.Filled.PlayArrow, null, tint = P.onAccent, modifier = Modifier.size(20.dp))
                Spacer(Modifier.width(6.dp))
                Text(S.vaTry, style = MaterialTheme.typography.labelLarge, color = P.onAccent, fontWeight = FontWeight.Bold)
            }
            Spacer(Modifier.height(24.dp))
        }
    }
}

@Composable
private fun AssistantCard(name: String, colors: List<Color>, say: String, shorterTitle: String, steps: List<String>, openLabel: String?, onOpen: () -> Unit) {
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(22.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(22.dp)).padding(16.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.size(34.dp).clip(CircleShape).background(Brush.linearGradient(colors)), contentAlignment = Alignment.Center) {
                Icon(Icons.Filled.Mic, null, tint = Color.White, modifier = Modifier.size(18.dp))
            }
            Spacer(Modifier.width(10.dp))
            Text(name, style = MaterialTheme.typography.titleMedium, color = P.text, fontWeight = FontWeight.SemiBold)
        }
        Spacer(Modifier.height(12.dp))
        Text(S.vaSay, style = MaterialTheme.typography.labelMedium, color = P.muted)
        Spacer(Modifier.height(4.dp))
        Text(
            "“$say”", style = MaterialTheme.typography.titleSmall, color = P.text, fontWeight = FontWeight.SemiBold,
            modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(P.bg).padding(horizontal = 12.dp, vertical = 10.dp),
        )
        Spacer(Modifier.height(12.dp))
        Text(shorterTitle, style = MaterialTheme.typography.labelLarge, color = P.text, fontWeight = FontWeight.SemiBold)
        steps.forEachIndexed { i, s ->
            Row(Modifier.padding(top = 6.dp), verticalAlignment = Alignment.Top) {
                Box(Modifier.size(20.dp).clip(CircleShape).background(P.accentSoft), contentAlignment = Alignment.Center) {
                    Text(digits(i + 1), style = MaterialTheme.typography.labelSmall, color = P.accent, fontWeight = FontWeight.Bold)
                }
                Spacer(Modifier.width(8.dp))
                Text(s, style = MaterialTheme.typography.bodySmall, color = P.muted, modifier = Modifier.weight(1f))
            }
        }
        if (openLabel != null) {
            Spacer(Modifier.height(12.dp))
            Text(
                openLabel, style = MaterialTheme.typography.labelLarge, color = P.accent, fontWeight = FontWeight.SemiBold,
                modifier = Modifier.clip(RoundedCornerShape(12.dp)).background(P.accentSoft).clickable(onClick = onOpen).padding(horizontal = 14.dp, vertical = 8.dp),
            )
        }
    }
}
