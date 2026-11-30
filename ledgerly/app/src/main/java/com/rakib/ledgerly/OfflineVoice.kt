package com.rakib.ledgerly

import android.content.Context
import android.content.Intent
import android.os.Build
import android.provider.Settings
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import androidx.compose.animation.AnimatedContent
import androidx.compose.foundation.background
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
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.outlined.CloudDownload
import androidx.compose.material.icons.outlined.ErrorOutline
import androidx.compose.material.icons.outlined.Schedule
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import java.util.Locale

/**
 * Downloads the phone's offline speech model for the voice language and reports real progress
 * (Android 14+ gives a percentage; Android 13 only "started"). Checks first whether it is already
 * installed, so nothing is downloaded twice.
 */
object OfflineVoice {
    enum class St { CHECKING, INSTALLED, DOWNLOADING, SCHEDULED, DONE, UNSUPPORTED, FAILED }

    var state by mutableStateOf(St.CHECKING)
    var progress by mutableIntStateOf(-1)
    private var rec: SpeechRecognizer? = null

    private fun same(a: String, b: String): Boolean {
        val x = a.replace('_', '-').lowercase(Locale.US)
        val y = b.replace('_', '-').lowercase(Locale.US)
        return x == y || x.substringBefore('-') == y.substringBefore('-')
    }

    fun start(ctx: Context) {
        stop()
        progress = -1
        state = St.CHECKING
        if (Build.VERSION.SDK_INT < 33) { state = St.UNSUPPORTED; return }
        val ok = try { SpeechRecognizer.isOnDeviceRecognitionAvailable(ctx) } catch (_: Exception) { false }
        if (!ok) { state = St.UNSUPPORTED; return }
        val r = try { SpeechRecognizer.createOnDeviceSpeechRecognizer(ctx) } catch (_: Exception) { null }
        if (r == null) { state = St.UNSUPPORTED; return }
        rec = r
        val lang = speechLanguage()
        val intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang)
        try {
            r.checkRecognitionSupport(intent, ctx.mainExecutor, object : android.speech.RecognitionSupportCallback {
                override fun onSupportResult(s: android.speech.RecognitionSupport) {
                    when {
                        s.installedOnDeviceLanguages.any { same(it, lang) } -> state = St.INSTALLED
                        s.pendingOnDeviceLanguages.any { same(it, lang) } || s.supportedOnDeviceLanguages.any { same(it, lang) } -> download(ctx, intent)
                        s.onlineLanguages.any { same(it, lang) } && s.supportedOnDeviceLanguages.isEmpty() && s.installedOnDeviceLanguages.isEmpty() -> download(ctx, intent)
                        else -> state = St.UNSUPPORTED
                    }
                }
                override fun onError(error: Int) { download(ctx, intent) }   // can't tell — just try
            })
        } catch (_: Exception) {
            download(ctx, intent)
        }
    }

    private fun download(ctx: Context, intent: Intent) {
        val r = rec ?: return
        try {
            if (Build.VERSION.SDK_INT >= 34) {
                state = St.DOWNLOADING
                r.triggerModelDownload(intent, ctx.mainExecutor, object : android.speech.ModelDownloadListener {
                    override fun onProgress(completedPercent: Int) { state = St.DOWNLOADING; progress = completedPercent.coerceIn(0, 100) }
                    override fun onSuccess() { progress = 100; state = St.DONE }
                    override fun onScheduled() { state = St.SCHEDULED }
                    override fun onError(error: Int) { state = St.FAILED }
                })
            } else if (Build.VERSION.SDK_INT >= 33) {
                r.triggerModelDownload(intent)
                state = St.SCHEDULED
            } else state = St.UNSUPPORTED
        } catch (_: Exception) {
            state = St.FAILED
        }
    }

    fun stop() {
        try { rec?.destroy() } catch (_: Exception) { }
        rec = null
    }
}

@Composable
fun OfflineVoiceSheet(onDismiss: () -> Unit) {
    val ctx = LocalContext.current
    DisposableEffect(Unit) { OfflineVoice.start(ctx); onDispose { OfflineVoice.stop() } }
    val st = OfflineVoice.state
    AppSheet(onDismiss = onDismiss) { ctl ->
        Column(Modifier.fillMaxWidth().padding(horizontal = 20.dp).navigationBarsPadding()) {
            Text(S.offlineVoice, style = MaterialTheme.typography.titleLarge, color = P.text)
            Text(S.offlineFor(voiceLangName()), style = MaterialTheme.typography.bodyMedium, color = P.muted)
            Spacer(Modifier.height(20.dp))
            AnimatedContent(st, label = "offline") { s ->
                Column {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        val (icon, tint) = when (s) {
                            OfflineVoice.St.INSTALLED, OfflineVoice.St.DONE -> Icons.Filled.CheckCircle to Color(0xFF1E9E61)
                            OfflineVoice.St.UNSUPPORTED, OfflineVoice.St.FAILED -> Icons.Outlined.ErrorOutline to P.danger
                            OfflineVoice.St.SCHEDULED -> Icons.Outlined.Schedule to P.accent
                            else -> Icons.Outlined.CloudDownload to P.accent
                        }
                        Box(Modifier.size(44.dp).clip(CircleShape).background(tint.copy(alpha = 0.12f)), contentAlignment = Alignment.Center) {
                            Icon(icon, null, tint = tint, modifier = Modifier.size(24.dp))
                        }
                        Spacer(Modifier.width(14.dp))
                        Column(Modifier.weight(1f)) {
                            Text(
                                when (s) {
                                    OfflineVoice.St.CHECKING -> S.offlineChecking
                                    OfflineVoice.St.INSTALLED -> S.offlineInstalled
                                    OfflineVoice.St.DOWNLOADING -> if (OfflineVoice.progress >= 0) S.offlineDownloading + " " + digits(OfflineVoice.progress) + "%" else S.offlineDownloading
                                    OfflineVoice.St.SCHEDULED -> S.offlineScheduled
                                    OfflineVoice.St.DONE -> S.offlineDone
                                    OfflineVoice.St.UNSUPPORTED -> S.offlineUnsupported
                                    OfflineVoice.St.FAILED -> S.offlineFailed
                                },
                                style = MaterialTheme.typography.bodyLarge, color = P.text, fontWeight = FontWeight.SemiBold,
                            )
                            val sub = when (s) {
                                OfflineVoice.St.SCHEDULED -> S.offlineScheduledDesc
                                OfflineVoice.St.UNSUPPORTED, OfflineVoice.St.FAILED -> S.offlineVoiceManual
                                OfflineVoice.St.INSTALLED, OfflineVoice.St.DONE -> S.offlineReadyDesc
                                else -> null
                            }
                            if (sub != null) Text(sub, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                        }
                    }
                    if (s == OfflineVoice.St.DOWNLOADING || s == OfflineVoice.St.CHECKING) {
                        Spacer(Modifier.height(16.dp))
                        if (s == OfflineVoice.St.DOWNLOADING && OfflineVoice.progress >= 0) {
                            LinearProgressIndicator(
                                progress = { OfflineVoice.progress / 100f }, color = P.accent, trackColor = P.line,
                                modifier = Modifier.fillMaxWidth().height(8.dp).clip(RoundedCornerShape(4.dp)),
                            )
                        } else {
                            LinearProgressIndicator(color = P.accent, trackColor = P.line, modifier = Modifier.fillMaxWidth().height(8.dp).clip(RoundedCornerShape(4.dp)))
                        }
                    }
                }
            }
            Spacer(Modifier.height(20.dp))
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                if (st == OfflineVoice.St.UNSUPPORTED || st == OfflineVoice.St.FAILED || st == OfflineVoice.St.SCHEDULED) {
                    Box(
                        Modifier.weight(1f).height(50.dp).clip(RoundedCornerShape(16.dp)).background(P.accentSoft)
                            .clickable {
                                AppLock.external = true
                                try { ctx.startActivity(Intent(Settings.ACTION_VOICE_INPUT_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }
                                catch (_: Exception) { try { ctx.startActivity(Intent(Settings.ACTION_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) } catch (_: Exception) { AppLock.external = false } }
                            },
                        contentAlignment = Alignment.Center,
                    ) { Text(S.openVoiceSettings, style = MaterialTheme.typography.labelLarge, color = P.accent, fontWeight = FontWeight.SemiBold) }
                }
                if (st == OfflineVoice.St.FAILED) {
                    Box(
                        Modifier.weight(1f).height(50.dp).clip(RoundedCornerShape(16.dp)).background(P.accentSoft).clickable { OfflineVoice.start(ctx) },
                        contentAlignment = Alignment.Center,
                    ) { Text(S.retry, style = MaterialTheme.typography.labelLarge, color = P.accent, fontWeight = FontWeight.SemiBold) }
                }
                Box(
                    Modifier.weight(1f).height(50.dp).clip(RoundedCornerShape(16.dp)).background(P.accent).clickable { ctl.close() },
                    contentAlignment = Alignment.Center,
                ) { Text(S.done, style = MaterialTheme.typography.labelLarge, color = P.onAccent, fontWeight = FontWeight.Bold) }
            }
            Spacer(Modifier.height(20.dp))
        }
    }
}
