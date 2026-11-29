@file:OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)

package com.rakib.ledgerly

import android.Manifest
import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Bundle
import android.speech.RecognizerIntent
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.isImeVisible
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.BarChart
import androidx.compose.material.icons.filled.CalendarMonth
import androidx.compose.material.icons.filled.Forum
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.Stop
import androidx.compose.material.icons.filled.Today
import androidx.compose.material.icons.outlined.BarChart
import androidx.compose.material.icons.outlined.CalendarMonth
import androidx.compose.material.icons.outlined.Forum
import androidx.compose.material.icons.outlined.Settings
import androidx.compose.material.icons.outlined.Today
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.NavigationBar
import androidx.compose.material3.NavigationBarItem
import androidx.compose.material3.NavigationBarItemDefaults
import androidx.compose.material3.Scaffold
import androidx.compose.material3.SnackbarDuration
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.SnackbarResult
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.SideEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import androidx.core.content.ContextCompat
import androidx.core.view.WindowCompat
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.time.LocalDate
import java.time.YearMonth

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        Prefs.init(applicationContext)
        Store.init(applicationContext)
        setContent {
            val dark = when (Prefs.theme) { "dark" -> true; "light" -> false; else -> isSystemInDarkTheme() }
            val view = LocalView.current
            SideEffect {
                val w = (view.context as Activity).window
                WindowCompat.getInsetsController(w, view).apply {
                    isAppearanceLightStatusBars = !dark
                    isAppearanceLightNavigationBars = !dark
                }
            }
            LedgerlyTheme(dark) { App() }
        }
    }
}

enum class Tab { TODAY, HISTORY, REPORTS, ASSISTANT, SETTINGS }

sealed interface Route {
    data class MonthView(val ym: YearMonth) : Route
    data class DayView(val date: LocalDate) : Route
}

data class EditorRequest(val initial: Expense?, val date: LocalDate, val prefill: String = "")

enum class VoicePhase { IDLE, RECORDING, PROCESSING }

/** Shared actions the screens call. */
class Actions(
    val startVoice: (LocalDate) -> Unit,
    val quickAdd: (String, LocalDate) -> Unit,
    val openEditor: (EditorRequest) -> Unit,
    val openMonth: (YearMonth) -> Unit,
    val openDay: (LocalDate) -> Unit,
    val back: () -> Unit,
    val toast: (String) -> Unit,
)

@Composable
fun App() {
    val ctx = LocalContext.current
    val scope = rememberCoroutineScope()
    val snackbar = remember { SnackbarHostState() }

    // The calendar day rolls over by itself at midnight: a new, empty "today" starts and yesterday is kept in history.
    var today by remember { mutableStateOf(LocalDate.now()) }
    LaunchedEffect(Unit) {
        while (true) {
            delay(15_000)
            val now = LocalDate.now()
            if (now != today) today = now
        }
    }

    var tab by remember { mutableStateOf(Tab.TODAY) }
    val stack = remember { mutableStateListOf<Route>() }
    var editor by remember { mutableStateOf<EditorRequest?>(null) }

    if (tab == Tab.ASSISTANT && !Prefs.hasKey) tab = Tab.SETTINGS

    fun toast(msg: String) { scope.launch { snackbar.currentSnackbarData?.dismiss(); snackbar.showSnackbar(msg) } }

    fun saveParsed(items: List<ParsedItem>, date: LocalDate) {
        val base = millisOf(date)
        val list = items.mapIndexed { i, p ->
            Expense(Store.newId(), p.item, p.amount, p.category.key, base + i)
        }
        Store.addAll(list)
        val summary = list.joinToString(" · ") { (it.item.ifBlank { S.categoryName(Category.of(it.category)) }) + " " + money(it.amount) }
        scope.launch {
            snackbar.currentSnackbarData?.dismiss()
            val r = snackbar.showSnackbar(S.addedItems(list.size) + "\n" + summary, actionLabel = S.undo, duration = SnackbarDuration.Long)
            if (r == SnackbarResult.ActionPerformed) Store.deleteAll(list.map { it.id })
        }
    }

    /** Text from typing or the free voice: parse offline first, Gemini only as a backup. */
    fun handleText(text: String, date: LocalDate) {
        val t = text.trim()
        if (t.isEmpty()) return
        val items = ExpenseParser.parse(t)
        if (items.isNotEmpty()) { saveParsed(items, date); return }
        if (Prefs.hasKey) {
            scope.launch {
                try {
                    val r = Gemini.expensesFromText(t)
                    if (r.items.isNotEmpty()) saveParsed(r.items, date)
                    else { toast(S.couldNotUnderstand); editor = EditorRequest(null, date, t) }
                } catch (e: Exception) {
                    toast(S.couldNotUnderstand); editor = EditorRequest(null, date, t)
                }
            }
        } else {
            toast(S.couldNotUnderstand)
            editor = EditorRequest(null, date, t)
        }
    }

    /* ---- voice ---- */

    var voiceDate by remember { mutableStateOf(today) }
    var phase by remember { mutableStateOf(VoicePhase.IDLE) }
    var level by remember { mutableFloatStateOf(0f) }
    val recorder = remember { VoiceRecorder(ctx.applicationContext) }

    val speechLauncher = rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) { r ->
        if (r.resultCode == Activity.RESULT_OK) {
            val text = r.data?.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS)?.firstOrNull()
            if (!text.isNullOrBlank()) handleText(text, voiceDate)
        }
    }

    fun launchFreeVoice() {
        val code = Prefs.voiceLang
        val primary = if (code == "auto") (if (isBn) "bn-BD" else "en-US") else code
        val i = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
            putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            putExtra(RecognizerIntent.EXTRA_LANGUAGE, primary)
            putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, primary)
            putExtra(RecognizerIntent.EXTRA_PROMPT, S.voicePrompt)
            putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1)
            if (code == "auto") {
                // Newer Google speech services can detect between these languages automatically.
                putExtra("android.speech.extra.ENABLE_LANGUAGE_DETECTION", true)
                putStringArrayListExtra("android.speech.extra.LANGUAGE_DETECTION_ALLOWED_LANGUAGES", arrayListOf("bn-BD", "en-US", "en-IN"))
                putExtra("android.speech.extra.ENABLE_LANGUAGE_SWITCH", "balanced")
                putStringArrayListExtra("android.speech.extra.EXTRA_ADDITIONAL_LANGUAGES", arrayListOf("en-US"))
            }
        }
        try { speechLauncher.launch(i) } catch (_: ActivityNotFoundException) { toast(S.voiceUnavailable) }
    }

    fun startRecording() {
        try {
            recorder.start()
            phase = VoicePhase.RECORDING
        } catch (_: Exception) {
            recorder.cancel()
            launchFreeVoice()
        }
    }

    val micPermission = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
        if (granted) startRecording() else { toast(S.micPermission); launchFreeVoice() }
    }

    fun startVoice(date: LocalDate) {
        voiceDate = date
        if (Prefs.hasKey && Prefs.smartVoice) {
            if (ContextCompat.checkSelfPermission(ctx, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) startRecording()
            else micPermission.launch(Manifest.permission.RECORD_AUDIO)
        } else launchFreeVoice()
    }

    fun finishRecording() {
        if (phase != VoicePhase.RECORDING) return
        val ok = recorder.stop()
        if (!ok) { phase = VoicePhase.IDLE; return }
        phase = VoicePhase.PROCESSING
        scope.launch {
            try {
                val r = Gemini.expensesFromAudio(recorder.file)
                phase = VoicePhase.IDLE
                when {
                    r.items.isNotEmpty() -> saveParsed(r.items, voiceDate)
                    r.transcript.isNotBlank() -> handleText(r.transcript, voiceDate)
                    else -> toast(S.couldNotUnderstand)
                }
            } catch (e: GeminiException) {
                phase = VoicePhase.IDLE
                toast(e.userMessage() + " — " + S.smartFailedFallback)
                launchFreeVoice()
            } catch (e: Exception) {
                phase = VoicePhase.IDLE
                toast(S.smartFailedFallback)
                launchFreeVoice()
            }
        }
    }

    LaunchedEffect(phase) {
        var elapsed = 0L
        while (phase == VoicePhase.RECORDING) {
            level = recorder.level()
            delay(70)
            elapsed += 70
            if (elapsed > 90_000) finishRecording() // safety stop after 90 s
        }
    }

    /* ---- navigation ---- */

    val actions = Actions(
        startVoice = { startVoice(it) },
        quickAdd = { t, d -> handleText(t, d) },
        openEditor = { editor = it },
        openMonth = { stack.add(Route.MonthView(it)) },
        openDay = { stack.add(Route.DayView(it)) },
        back = { if (stack.isNotEmpty()) stack.removeAt(stack.lastIndex) },
        toast = { toast(it) },
    )

    BackHandler(enabled = stack.isNotEmpty()) { stack.removeAt(stack.lastIndex) }
    BackHandler(enabled = stack.isEmpty() && tab != Tab.TODAY) { tab = Tab.TODAY }

    val tabs = Tab.entries.filter { it != Tab.ASSISTANT || Prefs.hasKey }
    val imeOpen = WindowInsets.isImeVisible

    Scaffold(
        containerColor = P.bg,
        contentWindowInsets = WindowInsets(0, 0, 0, 0),
        snackbarHost = { SnackbarHost(snackbar) },
        bottomBar = {
            if (stack.isEmpty() && !imeOpen) {
                Column {
                    Box(Modifier.fillMaxWidth().height(1.dp).background(P.line))
                    NavigationBar(containerColor = P.card, tonalElevation = 0.dp) {
                        tabs.forEach { t ->
                            val (label, on, off) = tabInfo(t)
                            NavigationBarItem(
                                selected = tab == t,
                                onClick = { tab = t },
                                icon = { Icon(if (tab == t) on else off, contentDescription = label) },
                                label = { Text(label, maxLines = 1) },
                                colors = NavigationBarItemDefaults.colors(
                                    selectedIconColor = P.accent, selectedTextColor = P.accent,
                                    indicatorColor = P.accentSoft, unselectedIconColor = P.muted, unselectedTextColor = P.muted,
                                ),
                            )
                        }
                    }
                }
            }
        },
    ) { pad ->
        Box(Modifier.fillMaxSize().padding(pad)) {
            when (val top = stack.lastOrNull()) {
                is Route.MonthView -> MonthScreen(top.ym, today, actions)
                is Route.DayView -> DayScreen(top.date, today, actions)
                null -> when (tab) {
                    Tab.TODAY -> TodayScreen(today, actions)
                    Tab.HISTORY -> HistoryScreen(today, actions)
                    Tab.REPORTS -> ReportsScreen(today, actions)
                    Tab.ASSISTANT -> AssistantScreen(today, actions)
                    Tab.SETTINGS -> SettingsScreen(actions)
                }
            }
        }
    }

    editor?.let { req ->
        ExpenseEditor(
            initial = req.initial,
            defaultDate = req.date,
            prefillItem = req.prefill,
            onSave = { e -> if (req.initial == null) Store.add(e) else Store.update(e); editor = null },
            onDelete = { e ->
                Store.delete(e.id); editor = null
                scope.launch {
                    snackbar.currentSnackbarData?.dismiss()
                    if (snackbar.showSnackbar(S.deleted, actionLabel = S.undo) == SnackbarResult.ActionPerformed) Store.add(e)
                }
            },
            onDismiss = { editor = null },
        )
    }

    if (phase != VoicePhase.IDLE) {
        VoiceDialog(phase, level, onStop = { finishRecording() }, onCancel = { recorder.cancel(); phase = VoicePhase.IDLE })
    }
}

private fun tabInfo(t: Tab): Triple<String, ImageVector, ImageVector> = when (t) {
    Tab.TODAY -> Triple(S.tabToday, Icons.Filled.Today, Icons.Outlined.Today)
    Tab.HISTORY -> Triple(S.tabHistory, Icons.Filled.CalendarMonth, Icons.Outlined.CalendarMonth)
    Tab.REPORTS -> Triple(S.tabReports, Icons.Filled.BarChart, Icons.Outlined.BarChart)
    Tab.ASSISTANT -> Triple(S.tabAssistant, Icons.Filled.Forum, Icons.Outlined.Forum)
    Tab.SETTINGS -> Triple(S.tabSettings, Icons.Filled.Settings, Icons.Outlined.Settings)
}

@Composable
private fun VoiceDialog(phase: VoicePhase, level: Float, onStop: () -> Unit, onCancel: () -> Unit) {
    val scale by animateFloatAsState(1f + level * 0.45f, label = "lvl")
    Dialog(
        onDismissRequest = { if (phase == VoicePhase.RECORDING) onCancel() },
        properties = DialogProperties(dismissOnClickOutside = false, usePlatformDefaultWidth = false),
    ) {
        Column(
            Modifier.padding(24.dp).fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(P.card)
                .border(1.dp, P.line, RoundedCornerShape(20.dp)).padding(24.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            Box(Modifier.size(120.dp), contentAlignment = Alignment.Center) {
                if (phase == VoicePhase.RECORDING) {
                    Box(Modifier.size(84.dp).scale(scale).clip(CircleShape).background(P.accent.copy(alpha = 0.15f)))
                    Box(Modifier.size(64.dp).clip(CircleShape).background(P.accent), contentAlignment = Alignment.Center) {
                        Icon(Icons.Filled.Mic, null, tint = MaterialTheme.colorScheme.onPrimary, modifier = Modifier.size(30.dp))
                    }
                } else {
                    CircularProgressIndicator(color = P.accent, strokeWidth = 3.dp, modifier = Modifier.size(48.dp))
                }
            }
            Spacer(Modifier.height(8.dp))
            Text(if (phase == VoicePhase.RECORDING) S.listening else S.understanding, style = MaterialTheme.typography.titleLarge, color = P.text)
            if (phase == VoicePhase.RECORDING) {
                Spacer(Modifier.height(6.dp))
                Text(S.listeningHint, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                Spacer(Modifier.height(20.dp))
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                    TextButton(onClick = onCancel) { Text(S.cancel, color = P.muted) }
                    androidx.compose.material3.Button(onClick = onStop, shape = RoundedCornerShape(12.dp)) {
                        Icon(Icons.Filled.Stop, null, modifier = Modifier.size(18.dp))
                        Spacer(Modifier.width(6.dp))
                        Text(S.stop)
                    }
                }
            }
        }
    }
}
