@file:OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)

package com.rakib.ledgerly

import androidx.compose.material.icons.outlined.Widgets
import androidx.compose.material.icons.filled.Mic
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.draw.drawBehind
import androidx.compose.material.icons.filled.DarkMode
import androidx.compose.material.icons.filled.LightMode
import androidx.compose.material.icons.outlined.Translate
import android.content.Intent
import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.Send
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.ChevronRight
import androidx.compose.material.icons.outlined.DeleteSweep
import androidx.compose.material.icons.outlined.Download
import androidx.compose.material.icons.outlined.Person
import androidx.compose.material.icons.outlined.Shield
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.launch
import org.json.JSONArray
import java.time.LocalDate

/* ---------------------------------------------------------------- settings */

private val voiceLanguages = listOf(
    "auto" to "",
    "bn-BD" to "বাংলা (বাংলাদেশ)", "bn-IN" to "বাংলা (ভারত)",
    "en-US" to "English (US)", "en-GB" to "English (UK)", "en-IN" to "English (India)",
    "hi-IN" to "हिन्दी", "ur-PK" to "اردو", "ar-SA" to "العربية", "es-ES" to "Español", "fr-FR" to "Français",
    "de-DE" to "Deutsch", "pt-BR" to "Português", "ru-RU" to "Русский", "tr-TR" to "Türkçe", "id-ID" to "Bahasa Indonesia",
    "ms-MY" to "Bahasa Melayu", "zh-CN" to "中文", "ja-JP" to "日本語", "ko-KR" to "한국어",
)

fun voiceLangName() = voiceLabel(Prefs.voiceLang)
private fun voiceLabel(code: String) = if (code == "auto") S.voiceAuto else voiceLanguages.firstOrNull { it.first == code }?.second ?: code


@Composable
private fun SettingRow(title: String, value: String? = null, color: androidx.compose.ui.graphics.Color = P.text, onClick: (() -> Unit)? = null, trailing: (@Composable () -> Unit)? = null) {
    // Title on top, value underneath — long titles and values never squeeze each other.
    Row(
        Modifier.fillMaxWidth().then(if (onClick != null) Modifier.clickable(onClick = onClick) else Modifier).padding(horizontal = 16.dp, vertical = 14.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column(Modifier.weight(1f)) {
            Text(title, style = MaterialTheme.typography.bodyLarge, color = color)
            if (value != null) {
                Spacer(Modifier.height(2.dp))
                Text(value, style = MaterialTheme.typography.bodyMedium, color = P.muted)
            }
        }
        if (trailing != null) trailing()
        else if (onClick != null) Icon(Icons.Filled.ChevronRight, null, tint = P.faint, modifier = Modifier.padding(start = 8.dp).size(20.dp))
    }
}

/** One switch row: title, explanation underneath, switch on the right. */
@Composable
private fun SwitchRow(title: String, desc: String, checked: Boolean, enabled: Boolean = true, onChange: (Boolean) -> Unit) {
    Row(Modifier.fillMaxWidth().clickable(enabled = enabled) { onChange(!checked) }.padding(horizontal = 16.dp, vertical = 14.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text(title, style = MaterialTheme.typography.bodyLarge, color = P.text)
            Spacer(Modifier.height(2.dp))
            Text(desc, style = MaterialTheme.typography.bodyMedium, color = P.muted)
        }
        Spacer(Modifier.width(14.dp))
        Switch(
            checked = checked, enabled = enabled, onCheckedChange = onChange,
            colors = SwitchDefaults.colors(checkedTrackColor = P.accent, checkedThumbColor = P.onAccent, uncheckedTrackColor = P.line, uncheckedBorderColor = P.line),
        )
    }
}

@Composable
fun SettingsScreen(a: Actions) {
    val ctx = LocalContext.current
    val scope = rememberCoroutineScope()
    var showVoiceLang by remember { mutableStateOf(false) }
    var showOffline by remember { mutableStateOf(false) }
    var showAssistants by remember { mutableStateOf(false) }
    var showKey by remember { mutableStateOf(false) }
    var confirmWipe by remember { mutableStateOf(false) }
    var confirmRemoveKey by remember { mutableStateOf(false) }
    var showCurrency by remember { mutableStateOf(false) }

    val exportLauncher = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("text/csv")) { uri ->
        if (uri != null) try {
            ctx.contentResolver.openOutputStream(uri)?.use { it.write(("\uFEFF" + Store.toCsv()).toByteArray(Charsets.UTF_8)) }
            a.toast(S.exported(Store.expenses.size))
        } catch (_: Exception) { a.toast(S.failed) }
    }
    val importLauncher = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        if (uri != null) try {
            val text = ctx.contentResolver.openInputStream(uri)?.use { it.readBytes().toString(Charsets.UTF_8) } ?: ""
            a.toast(S.imported(Store.importCsv(text)))
        } catch (_: Exception) { a.toast(S.failed) }
    }
    val fullExport = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("application/zip")) { uri ->
        AppLock.external = false
        if (uri != null) try {
            ctx.contentResolver.openOutputStream(uri)?.use { it.write(FullBackup.exportZip(ctx)) }
            a.toast(S.fullBackupSaved)
        } catch (_: Exception) { a.toast(S.failed) }
    }
    val fullImport = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri ->
        AppLock.external = false
        if (uri != null) try {
            val bytes = ctx.contentResolver.openInputStream(uri)?.use { it.readBytes() } ?: ByteArray(0)
            val r = FullBackup.importAny(ctx, bytes)
            a.toast(S.fullRestored(r.first))
            if (r.second) FullBackup.restartSoon(ctx)
        } catch (_: Exception) { a.toast(S.fullRestoreFailed) }
    }
    val notifyPermission = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { AppLock.external = false }
    fun askNotify() {
        if (!Notify.allowed(ctx) && android.os.Build.VERSION.SDK_INT >= 33) { AppLock.external = true; notifyPermission.launch(android.Manifest.permission.POST_NOTIFICATIONS) }
    }
    val version = try { ctx.packageManager.getPackageInfo(ctx.packageName, 0).versionName ?: "" } catch (_: Exception) { "" }

    Column(Modifier.fillMaxSize()) {
        ScreenTitle(S.tabSettings, trailing = { ThemeSwitch() })
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = 16.dp)) {
            Spacer(Modifier.height(8.dp))
            // profile / account
            Panel(padding = 0.dp) {
                Row(Modifier.fillMaxWidth().clickable { a.openAccount() }.padding(16.dp), verticalAlignment = Alignment.CenterVertically) {
                    if (Prefs.signedIn) Avatar(Prefs.accountEmail, 46.dp)
                    else Box(Modifier.size(46.dp).clip(CircleShape).background(P.accentSoft), contentAlignment = Alignment.Center) {
                        Icon(Icons.Outlined.Person, null, tint = P.accent)
                    }
                    Spacer(Modifier.width(14.dp))
                    Column(Modifier.weight(1f)) {
                        Text(if (Prefs.signedIn) Prefs.accountEmail else S.signInPrompt, style = MaterialTheme.typography.titleMedium, color = P.text, maxLines = 1)
                        Text(
                            if (Prefs.signedIn) (Cloud.syncError ?: if (Prefs.lastSync > 0) S.syncedAt(relTime(Prefs.lastSync)) else S.neverSynced) else S.signInPromptDesc,
                            style = MaterialTheme.typography.bodyMedium, color = if (Prefs.signedIn && Cloud.syncError != null) P.danger else P.muted,
                        )
                    }
                    Icon(Icons.Filled.ChevronRight, null, tint = P.faint, modifier = Modifier.size(20.dp))
                }
            }
            Spacer(Modifier.height(12.dp))
            Panel(padding = 0.dp) {
                Row(Modifier.fillMaxWidth().clickable { a.openPrivacy() }.padding(horizontal = 16.dp, vertical = 14.dp), verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(36.dp).clip(RoundedCornerShape(10.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
                        Icon(Icons.Outlined.Shield, null, tint = P.accent, modifier = Modifier.size(20.dp))
                    }
                    Spacer(Modifier.width(12.dp))
                    Column(Modifier.weight(1f)) {
                        Text(S.privacy, style = MaterialTheme.typography.bodyLarge, color = P.text)
                        Text(
                            S.privacyDesc + " · " + when (Prefs.lockType) { "pin" -> S.lockPin; "password" -> S.lockPassword; "biometric" -> S.lockBiometric; else -> S.lockNone },
                            style = MaterialTheme.typography.bodyMedium, color = P.muted, maxLines = 1,
                        )
                    }
                    Icon(Icons.Filled.ChevronRight, null, tint = P.faint, modifier = Modifier.size(20.dp))
                }
            }

            Spacer(Modifier.height(12.dp))
            Panel(padding = 0.dp) {
                Row(Modifier.fillMaxWidth().clickable { a.openLanguage() }.padding(horizontal = 16.dp, vertical = 14.dp), verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(36.dp).clip(RoundedCornerShape(10.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
                        Icon(Icons.Outlined.Translate, null, tint = P.accent, modifier = Modifier.size(20.dp))
                    }
                    Spacer(Modifier.width(12.dp))
                    Column(Modifier.weight(1f)) {
                        Text(S.language, style = MaterialTheme.typography.bodyLarge, color = P.text)
                        Text(Tr.languages.firstOrNull { it.code == Prefs.lang }?.native ?: "English", style = MaterialTheme.typography.bodyMedium, color = P.muted, maxLines = 1)
                    }
                    Icon(Icons.Filled.ChevronRight, null, tint = P.faint, modifier = Modifier.size(20.dp))
                }
            }

            Spacer(Modifier.height(20.dp))
            SectionLabel(S.colorTheme)
            Panel(padding = 14.dp) {
                Text(S.colorThemeDesc, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                Spacer(Modifier.height(12.dp))
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                    paletteKeys.forEach { k ->
                        val pal = paletteFor(k, false)
                        val sel = Prefs.palette == k
                        val ring by androidx.compose.animation.core.animateDpAsState(if (sel) 2.5.dp else 0.dp, label = "ring")
                        Column(
                            Modifier.clip(RoundedCornerShape(14.dp)).clickable {
                                if (!sel) { Prefs.updatePalette(k); AppIcon.apply(ctx, k); a.toast(S.paletteName(k) + " · " + S.iconChangeNote) }
                            }.padding(4.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                        ) {
                            Box(
                                Modifier.size(54.dp).clip(RoundedCornerShape(16.dp)).border(ring, pal.accent, RoundedCornerShape(16.dp))
                                    .border(1.dp, P.line, RoundedCornerShape(16.dp)).background(androidx.compose.ui.graphics.Color.White),
                                contentAlignment = Alignment.Center,
                            ) { LogoMark(44.dp, palette = pal, tile = false) }
                            Spacer(Modifier.height(6.dp))
                            Text(S.paletteName(k), style = MaterialTheme.typography.labelMedium, color = if (sel) P.accent else P.muted, fontWeight = if (sel) FontWeight.SemiBold else FontWeight.Normal)
                        }
                    }
                }
            }


            Spacer(Modifier.height(20.dp))
            SectionLabel(S.textSize)
            Panel(padding = 14.dp) {
                val sizes = listOf(0.9f, 1f, 1.12f, 1.25f)
                Segmented(listOf(S.textSmall, S.textNormal, S.textLarge, S.textHuge), sizes.indexOfFirst { kotlin.math.abs(it - PlusPrefs.textScale) < 0.01f }.coerceAtLeast(1)) { PlusPrefs.updateTextScale(sizes[it]) }
                Spacer(Modifier.height(8.dp))
                Text(S.textSizeDesc, style = MaterialTheme.typography.bodySmall, color = P.muted)
            }

            Spacer(Modifier.height(20.dp))
            SectionLabel(S.voice)
            Panel(padding = 0.dp) {
                SettingRow(S.voiceLanguage, voiceLabel(Prefs.voiceLang), onClick = { showVoiceLang = true })
                Divider(16.dp)
                Row(
                    Modifier.fillMaxWidth().clickable {
                        showOffline = true
                    }.padding(horizontal = 16.dp, vertical = 12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Column(Modifier.weight(1f)) {
                        Text(S.offlineVoice, style = MaterialTheme.typography.bodyLarge, color = P.text)
                        Text(S.offlineVoiceDesc, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                    }
                    Icon(Icons.Outlined.Download, null, tint = P.accent, modifier = Modifier.padding(start = 8.dp).size(22.dp))
                }
                Divider(16.dp)
                Row(
                    Modifier.fillMaxWidth().clickable { showAssistants = true }.padding(horizontal = 16.dp, vertical = 12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Column(Modifier.weight(1f)) {
                        Text(S.vaRow, style = MaterialTheme.typography.bodyLarge, color = P.text)
                        Text(S.vaRowDesc, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                    }
                    Icon(Icons.Filled.Mic, null, tint = P.accent, modifier = Modifier.padding(start = 8.dp).size(22.dp))
                }
                Divider(16.dp)
                SwitchRow(S.autoConfirm, S.autoConfirmDesc, Prefs.autoConfirm) { Prefs.updateAutoConfirm(it) }
                Divider(16.dp)
                SwitchRow(S.voiceReply, S.voiceReplyDesc, PlusPrefs.voiceReply) { PlusPrefs.updateVoiceReply(it); if (it) { Speaker.init(ctx); Speaker.say(S.voiceReplyTest) } }
                if (Prefs.hasKey) {
                    Divider(16.dp)
                    SwitchRow(S.smartVoice, S.smartVoiceDesc, Prefs.smartVoice) { Prefs.updateSmartVoice(it) }
                }
                Divider(16.dp)
                Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 14.dp), verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(32.dp).clip(RoundedCornerShape(10.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
                        Icon(Icons.Filled.Mic, null, tint = P.accent, modifier = Modifier.size(18.dp))
                    }
                    Spacer(Modifier.width(12.dp))
                    Text(S.micDragTip, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                }
            }

            Spacer(Modifier.height(20.dp))
            SectionLabel(S.reminders)
            Panel(padding = 0.dp) {
                SwitchRow(S.dailyReminder, S.dailyReminderDesc, Prefs.reminderOn) { on ->
                    if (on) askNotify()
                    Prefs.updateReminder(on); Reminders.schedule(ctx)
                }
                if (Prefs.reminderOn) {
                    Divider(16.dp)
                    SettingRow(S.reminderAt, clock(java.time.LocalTime.parse(Prefs.reminderTime.padStart(5, '0'))), onClick = {
                        val (h, m) = Prefs.reminderTime.split(":").map { it.toIntOrNull() ?: 0 }.let { it[0] to it.getOrElse(1) { 0 } }
                        android.app.TimePickerDialog(ctx, { _, hh, mm ->
                            Prefs.updateReminder(true, "%02d:%02d".format(hh, mm)); Reminders.schedule(ctx)
                        }, h, m, false).show()
                    })
                }
                Divider(16.dp)
                SwitchRow(S.billAlerts, S.billAlertsDesc, Prefs.billAlerts) { on -> if (on) askNotify(); Prefs.updateBillAlerts(on); Reminders.schedule(ctx) }
                Divider(16.dp)
                SwitchRow(S.budgetAlertsTitle, S.budgetAlertsDesc, Prefs.budgetAlerts) { on -> Prefs.updateBudgetAlerts(on) }
                Divider(16.dp)
                Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 14.dp), verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(32.dp).clip(RoundedCornerShape(10.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
                        Icon(Icons.Outlined.Widgets, null, tint = P.accent, modifier = Modifier.size(18.dp))
                    }
                    Spacer(Modifier.width(12.dp))
                    Text(S.widgetTip, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                }
            }

            Spacer(Modifier.height(20.dp))
            SectionLabel(S.aiSection)
            Panel(padding = 0.dp) {
                SettingRow(
                    if (Prefs.hasKey) S.changeKey else S.addKey,
                    if (Prefs.hasKey) S.keySet else S.keyNotSet,
                    onClick = { showKey = true },
                )
                if (Prefs.hasKey) {
                    Divider(16.dp)
                    SettingRow(S.removeKey, color = P.danger, onClick = { confirmRemoveKey = true }, trailing = {})
                }
                Divider(16.dp)
                SettingRow(S.getFreeKey, color = P.accent, onClick = {
                    try { ctx.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://aistudio.google.com/apikey"))) } catch (_: Exception) {}
                })
                Divider(16.dp)
                SwitchRow(S.avatarTitle, S.avatarDesc, Prefs.assistantAvatar) { Prefs.updateAssistantAvatar(it) }
            }
            if (!Prefs.hasKey) {
                Text(S.smartVoiceNeedsKey, style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.padding(start = 4.dp, top = 8.dp, end = 4.dp))
            }

            Spacer(Modifier.height(20.dp))
            SectionLabel(S.currency)
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Currencies.presets.mapNotNull { Currencies.byCode(it) }.forEach { c ->
                    val sel = Prefs.currencyCode == c.code
                    Row(
                        Modifier.clip(RoundedCornerShape(12.dp)).background(if (sel) P.accentSoft else P.card)
                            .border(1.dp, if (sel) P.accent else P.line, RoundedCornerShape(12.dp))
                            .clickable { Prefs.updateCurrency(c.symbol, c.code) }.padding(horizontal = 12.dp, vertical = 9.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Text(c.flag)
                        Spacer(Modifier.width(6.dp))
                        Text(c.symbol.trim() + " " + c.code, style = MaterialTheme.typography.labelLarge, color = if (sel) P.accent else P.text)
                    }
                }
                val custom = Currencies.presets.none { it == Prefs.currencyCode }
                Row(
                    Modifier.clip(RoundedCornerShape(12.dp)).background(if (custom) P.accentSoft else P.card)
                        .border(1.dp, if (custom) P.accent else P.line, RoundedCornerShape(12.dp))
                        .clickable { showCurrency = true }.padding(horizontal = 12.dp, vertical = 9.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    if (custom) {
                        Currencies.byCode(Prefs.currencyCode)?.let { Text(it.flag); Spacer(Modifier.width(6.dp)) }
                        Text(Prefs.currency.trim() + " " + Prefs.currencyCode, style = MaterialTheme.typography.labelLarge, color = P.accent)
                    } else Text(S.others, style = MaterialTheme.typography.labelLarge, color = P.text)
                    Icon(Icons.Filled.ChevronRight, null, tint = P.faint, modifier = Modifier.size(18.dp))
                }
            }

            Spacer(Modifier.height(20.dp))
            SectionLabel(S.conversion)
            Panel(padding = 0.dp) {
                SwitchRow(S.rateLock, S.rateLockDesc, Prefs.rateLock) { Prefs.updateRateLock(it) }
                Divider(16.dp)
                SettingRow(S.conversionHistory, S.conversionHistoryDesc, onClick = { a.openFxHistory() })
                Box(Modifier.padding(start = 12.dp, end = 12.dp, bottom = 12.dp)) { RateSourceLine { scope.launch { Fx.refresh(force = true) } } }
            }

            Spacer(Modifier.height(20.dp))
            SectionLabel(S.data)
            Panel(padding = 0.dp) {
                SettingRow(S.totalEntries, digits(Store.expenses.size))
                Divider(16.dp)
                SettingRow(S.autoBackup, if (BackupPrefs.on) S.backupOnLabel else S.autoBackupRowDesc, onClick = { a.openBackup() })
                Divider(16.dp)
                SettingRow(S.autoDetect, if (DetectPrefs.on) S.autoOn else S.autoDetectRow, onClick = { a.openAutoDetect() })
                Divider(16.dp)
                SettingRow(S.toolsTitle, S.toolsRow, onClick = { a.go(Route.Tools) })
                Divider(16.dp)
                SettingRow(S.importTitle, onClick = { a.go(Route.ImportStatement) })
                Divider(16.dp)
                SettingRow(S.fullBackup, onClick = { AppLock.external = true; fullExport.launch("ledgerly-full-${LocalDate.now()}.zip") })
                Divider(16.dp)
                SettingRow(S.fullRestore, onClick = { AppLock.external = true; fullImport.launch(arrayOf("application/zip", "application/json", "text/*", "application/octet-stream", "*/*")) })
                Divider(16.dp)
                SettingRow(S.exportCsv, onClick = { AppLock.external = true; exportLauncher.launch("ledgerly-backup-${LocalDate.now()}.csv") })
                Divider(16.dp)
                SettingRow(S.importCsv, onClick = { AppLock.external = true; importLauncher.launch(arrayOf("text/*", "application/csv", "application/octet-stream", "*/*")) })
                Divider(16.dp)
                SettingRow(S.deleteAll, color = P.danger, onClick = { confirmWipe = true }, trailing = {})
            }

            Spacer(Modifier.height(20.dp))
            SectionLabel(S.about)
            Panel {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text("Ledgerly", style = MaterialTheme.typography.titleMedium, color = P.accent, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
                    Text(S.version + " " + digits(version), style = MaterialTheme.typography.bodyMedium, color = P.muted)
                }
                Spacer(Modifier.height(8.dp))
                Text(S.aboutBody, style = MaterialTheme.typography.bodyMedium, color = P.muted)
            }
            Spacer(Modifier.height(32.dp))
        }
    }

    if (showVoiceLang) {
        AlertDialog(
            onDismissRequest = { showVoiceLang = false },
            containerColor = P.card,
            title = { Text(S.voiceLanguage) },
            text = {
                Column(Modifier.verticalScroll(rememberScrollState())) {
                    voiceLanguages.forEach { (code, _) ->
                        val sel = Prefs.voiceLang == code
                        Row(
                            Modifier.fillMaxWidth().clip(RoundedCornerShape(8.dp)).clickable { Prefs.updateVoiceLang(code); showVoiceLang = false }
                                .padding(horizontal = 8.dp, vertical = 12.dp),
                            verticalAlignment = Alignment.CenterVertically,
                        ) {
                            Text(voiceLabel(code), style = MaterialTheme.typography.bodyLarge, color = if (sel) P.accent else P.text, modifier = Modifier.weight(1f))
                            if (sel) Icon(Icons.Filled.Check, null, tint = P.accent, modifier = Modifier.size(18.dp))
                        }
                    }
                }
            },
            confirmButton = { TextButton(onClick = { showVoiceLang = false }) { Text(S.cancel) } },
        )
    }

    if (showKey) {
        var key by remember { mutableStateOf(Prefs.apiKey) }
        var checking by remember { mutableStateOf(false) }
        var err by remember { mutableStateOf<String?>(null) }
        AlertDialog(
            onDismissRequest = { if (!checking) showKey = false },
            containerColor = P.card,
            title = { Text(S.aiSection) },
            text = {
                Column {
                    Text(S.keyDialogBody, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                    Spacer(Modifier.height(12.dp))
                    OutlinedTextField(
                        value = key, onValueChange = { key = it.trim(); err = null },
                        singleLine = true, placeholder = { Text("AIza…") },
                        visualTransformation = PasswordVisualTransformation(),
                        isError = err != null,
                        supportingText = {
                            val e = err
                            if (e != null) Text(e) else if (checking) Text(S.checking)
                        },
                        colors = fieldColors(), modifier = Modifier.fillMaxWidth(),
                    )
                    TextButton(onClick = {
                        try { ctx.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse("https://aistudio.google.com/apikey"))) } catch (_: Exception) {}
                    }) { Text(S.getFreeKey, color = P.accent) }
                }
            },
            confirmButton = {
                TextButton(enabled = key.isNotBlank() && !checking, onClick = {
                    checking = true
                    scope.launch {
                        try {
                            Gemini.testKey(key)
                            Prefs.updateKey(key)
                            a.toast(S.keyWorks)
                            showKey = false
                        } catch (e: GeminiException) {
                            if (e.kind == GeminiException.Kind.BAD_KEY) err = e.userMessage()
                            else {
                                // Can't verify right now (offline / busy) — keep it; it'll be used when possible.
                                Prefs.updateKey(key)
                                a.toast(e.userMessage())
                                showKey = false
                            }
                        } catch (e: Exception) {
                            Prefs.updateKey(key); showKey = false
                        } finally {
                            checking = false
                        }
                    }
                }) { Text(S.save) }
            },
            dismissButton = { TextButton(enabled = !checking, onClick = { showKey = false }) { Text(S.cancel) } },
        )
    }

    if (showCurrency) CurrencyPickerSheet(onDismiss = { showCurrency = false })

    if (showOffline) OfflineVoiceSheet(onDismiss = { showOffline = false })
    if (showAssistants) VoiceAssistantsSheet(onDismiss = { showAssistants = false })
    if (confirmRemoveKey) {
        ConfirmDialog(S.removeKey, S.smartVoiceNeedsKey, S.removeKey, onConfirm = { Prefs.updateKey(""); ChatState.clearAll() }, onDismiss = { confirmRemoveKey = false })
    }
    if (confirmWipe) {
        ConfirmDialog(S.deleteAll, S.deleteAllBody, S.delete, onConfirm = { Store.clear() }, onDismiss = { confirmWipe = false })
    }
}


/** Day/night switch for the top corner of Settings: the knob slides and turns from sun to moon. */
@Composable
fun ThemeSwitch() {
    val sysDark = androidx.compose.foundation.isSystemInDarkTheme()
    val dark = when (Prefs.theme) { "dark" -> true; "light" -> false; else -> sysDark }
    val k by androidx.compose.animation.core.animateFloatAsState(
        if (dark) 1f else 0f, androidx.compose.animation.core.spring(dampingRatio = 0.62f, stiffness = 420f), label = "night",
    )
    val dayTrack = androidx.compose.ui.graphics.Color(0xFFFFE9B8)
    val nightTrack = androidx.compose.ui.graphics.Color(0xFF1B2342)
    val track = androidx.compose.ui.graphics.lerp(dayTrack, nightTrack, k.coerceIn(0f, 1f))
    Box(
        Modifier.padding(end = 6.dp).size(width = 66.dp, height = 36.dp).clip(RoundedCornerShape(18.dp)).background(track)
            .border(1.dp, P.line, RoundedCornerShape(18.dp))
            .clickable(onClickLabel = if (dark) S.lightMode else S.darkMode) { Prefs.updateTheme(if (dark) "light" else "dark") }
            .drawBehind {
                // tiny stars fade in at night
                val a = k.coerceIn(0f, 1f)
                listOf(0.22f to 0.30f, 0.36f to 0.62f, 0.18f to 0.72f, 0.44f to 0.26f).forEach { (x, y) ->
                    drawCircle(androidx.compose.ui.graphics.Color.White.copy(alpha = 0.8f * a), radius = 1.3.dp.toPx(), center = androidx.compose.ui.geometry.Offset(size.width * x, size.height * y))
                }
            },
    ) {
        Box(
            Modifier.padding(4.dp).size(28.dp)
                .graphicsLayer { translationX = k * 30.dp.toPx(); rotationZ = k * 200f }
                .clip(CircleShape)
                .background(if (k < 0.5f) androidx.compose.ui.graphics.Color(0xFFFFB020) else androidx.compose.ui.graphics.Color(0xFFE8ECF8)),
            contentAlignment = Alignment.Center,
        ) {
            Icon(
                if (k < 0.5f) Icons.Filled.LightMode else Icons.Filled.DarkMode, contentDescription = if (dark) S.darkMode else S.lightMode,
                tint = if (k < 0.5f) androidx.compose.ui.graphics.Color.White else nightTrack, modifier = Modifier.size(17.dp),
            )
        }
    }
}

/** App language page: every language with its own name; tapping switches the whole app at once. */
@Composable
fun LanguageScreen(a: Actions) {
    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.appLanguage, a.back)
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(16.dp)) {
            Text(S.languagePageDesc, style = MaterialTheme.typography.bodyMedium, color = P.muted)
            Spacer(Modifier.height(14.dp))
            Panel(padding = 0.dp) {
                Tr.languages.forEachIndexed { i, l ->
                    if (i > 0) Divider()
                    val sel = Prefs.lang == l.code
                    val bg by androidx.compose.animation.animateColorAsState(if (sel) P.accentSoft else androidx.compose.ui.graphics.Color.Transparent, label = "langbg")
                    Row(
                        Modifier.fillMaxWidth().background(bg).clickable { if (!sel) Prefs.updateLang(l.code) }.padding(horizontal = 16.dp, vertical = 15.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Box(
                            Modifier.size(38.dp).clip(RoundedCornerShape(11.dp)).background(if (sel) P.accent else P.bg),
                            contentAlignment = Alignment.Center,
                        ) {
                            Text(
                                when (l.code) { "bn" -> "বা"; "hi" -> "हि"; else -> l.code.uppercase() },
                                style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.Bold,
                                color = if (sel) P.onAccent else P.muted,
                            )
                        }
                        Spacer(Modifier.width(14.dp))
                        Column(Modifier.weight(1f)) {
                            Text(l.native, style = MaterialTheme.typography.bodyLarge, color = P.text, fontWeight = if (sel) FontWeight.SemiBold else FontWeight.Normal)
                            if (l.english != l.native) Text(l.english, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                        }
                        androidx.compose.animation.AnimatedVisibility(
                            sel,
                            enter = androidx.compose.animation.scaleIn(androidx.compose.animation.core.spring(dampingRatio = 0.5f)) + androidx.compose.animation.fadeIn(),
                            exit = androidx.compose.animation.scaleOut() + androidx.compose.animation.fadeOut(),
                        ) {
                            Box(Modifier.size(26.dp).clip(CircleShape).background(P.accent), contentAlignment = Alignment.Center) {
                                Icon(Icons.Filled.Check, null, tint = P.onAccent, modifier = Modifier.size(16.dp))
                            }
                        }
                    }
                }
            }
        }
    }
}
