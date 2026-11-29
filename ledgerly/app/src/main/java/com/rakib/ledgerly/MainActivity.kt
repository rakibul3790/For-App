@file:OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)

package com.rakib.ledgerly

import android.Manifest
import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Bundle
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer
import android.view.WindowManager
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.slideOutVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.isImeVisible
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.CalendarMonth
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Insights
import androidx.compose.material.icons.automirrored.filled.StickyNote2
import androidx.compose.material.icons.automirrored.outlined.StickyNote2
import androidx.compose.material.icons.outlined.Home
import androidx.compose.material.icons.outlined.Insights
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.animation.animateContentSize
import androidx.compose.material.icons.outlined.CalendarMonth
import androidx.compose.material.icons.outlined.Settings
import androidx.compose.material3.Button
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
import androidx.compose.runtime.DisposableEffect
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
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import androidx.core.content.ContextCompat
import androidx.core.view.WindowCompat
import androidx.fragment.app.FragmentActivity
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.time.LocalDate
import java.time.YearMonth

class MainActivity : FragmentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        Prefs.init(applicationContext)
        Store.init(applicationContext)
        Notes.init(applicationContext)
        Fx.init(applicationContext)
        if (!Prefs.demoSeeded) { seedDemoData(); Prefs.demoSeeded = true }
        Cloud.start()
        val coldStart = savedInstanceState == null
        if (coldStart) AppLock.onColdStart()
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
            LaunchedEffect(Prefs.secureScreen) {
                if (Prefs.secureScreen) window.addFlags(WindowManager.LayoutParams.FLAG_SECURE)
                else window.clearFlags(WindowManager.LayoutParams.FLAG_SECURE)
            }
            LedgerlyTheme(dark) { App(showIntro = coldStart) }
        }
    }

    override fun onStart() { super.onStart(); AppLock.onStart() }
    override fun onResume() { super.onResume(); AppLock.onResume() }
    override fun onStop() { super.onStop(); AppLock.onStop() }
}

enum class Tab { TODAY, HISTORY, NOTES, REPORTS, SETTINGS }

sealed interface Route {
    data class MonthView(val ym: YearMonth) : Route
    data class DayView(val date: LocalDate) : Route
    data object Account : Route
    data object Privacy : Route
    data object Assistant : Route
    data object FxHistory : Route
}

data class EditorRequest(val initial: Expense?, val date: LocalDate, val prefill: String = "")

enum class VoicePhase { IDLE, LISTENING, RECORDING, PROCESSING }

/** Shared actions the screens call. */
class Actions(
    val startVoice: (LocalDate) -> Unit,
    val quickAdd: (String, LocalDate) -> Unit,
    val openEditor: (EditorRequest) -> Unit,
    val openMonth: (YearMonth) -> Unit,
    val openDay: (LocalDate) -> Unit,
    val openAccount: () -> Unit,
    val openPrivacy: () -> Unit,
    val openAssistant: () -> Unit,
    val openNotes: () -> Unit,
    val openReports: () -> Unit,
    val openFxHistory: () -> Unit,
    val back: () -> Unit,
    val toast: (String) -> Unit,
    val toastUndo: (String, () -> Unit) -> Unit,
)

/** What is on screen: a tab, or a pushed page on top of the tabs. */
private data class Screen(val depth: Int, val route: Route?, val tab: Tab)

@Composable
fun App(showIntro: Boolean = false) {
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

    var intro by remember { mutableStateOf(showIntro) }
    // exchange rates: refreshed at most once a day (cached 24 h), and again when the app comes back
    LaunchedEffect(Unit) { Fx.refresh() }
    val lifecycle = androidx.lifecycle.compose.LocalLifecycleOwner.current
    DisposableEffect(lifecycle) {
        val obs = androidx.lifecycle.LifecycleEventObserver { _, ev -> if (ev == androidx.lifecycle.Lifecycle.Event.ON_RESUME) scope.launch { Fx.refresh() } }
        lifecycle.lifecycle.addObserver(obs)
        onDispose { lifecycle.lifecycle.removeObserver(obs) }
    }
    var voiceDate by remember { mutableStateOf(today) }
    var pending by remember { mutableStateOf<Pair<List<ParsedItem>, String>?>(null) }

    fun toast(msg: String) { scope.launch { snackbar.currentSnackbarData?.dismiss(); snackbar.showSnackbar(msg) } }

    fun saveParsed(items: List<ParsedItem>, date: LocalDate, fromVoice: Boolean = false) {
        val base = millisOf(date)
        val lock = Fx.lockKey()
        val list = items.mapIndexed { i, p ->
            Expense(Store.newId(), p.item, p.amount, p.category.key, base + i, currency = resolveCurrency(p.currency), rateDate = lock)
        }
        Store.addAll(list)
        val summary = list.joinToString(" · ") { (it.item.ifBlank { S.categoryName(Category.of(it.category)) }) + " " + moneyIn(it.amount, it.currency) }
        // voice results grow out of the mic button (when an entry bar is on screen)
        if (fromVoice && VoiceToasts.show(S.addedItems(list.size), summary) { Store.deleteAll(list.map { it.id }) }) return
        scope.launch {
            snackbar.currentSnackbarData?.dismiss()
            val r = snackbar.showSnackbar(S.addedItems(list.size) + "\n" + summary, actionLabel = S.undo, duration = SnackbarDuration.Long)
            if (r == SnackbarResult.ActionPerformed) Store.deleteAll(list.map { it.id })
        }
    }

    /** Saves expenses (and the leftover words as a quick note) right away, or asks first when auto-confirm is off. */
    fun saveVoice(items: List<ParsedItem>, note: String, date: LocalDate) {
        if (items.isNotEmpty()) saveParsed(items, date, fromVoice = true)
        if (note.isNotBlank()) {
            val n = Notes.add(note)
            if (items.isEmpty() && !VoiceToasts.show(S.noteSaved, note.take(80)) { Notes.delete(n.id) }) {
                scope.launch { snackbar.currentSnackbarData?.dismiss(); snackbar.showSnackbar(S.noteSaved + "\n" + note.take(80)) }
            }
        }
    }

    fun commitVoice(items: List<ParsedItem>, note: String) {
        if (items.isEmpty() && note.isBlank()) { toast(S.nothingHeard); return }
        if (Prefs.autoConfirm) saveVoice(items, note, voiceDate) else pending = items to note
    }

    /** Text from typing: parse offline first, Gemini only as a backup. */
    fun handleText(text: String, date: LocalDate) {
        val t = text.trim()
        if (t.isEmpty()) return
        val items = ExpenseParser.parse(t)
        if (items.isNotEmpty()) { saveParsed(items, date); return }
        if (Prefs.hasKey && isOnline(ctx)) {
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

    var phase by remember { mutableStateOf(VoicePhase.IDLE) }
    var level by remember { mutableFloatStateOf(0f) }
    var heard by remember { mutableStateOf("") }
    var heardPartial by remember { mutableStateOf("") }
    var offlineMode by remember { mutableStateOf(false) }
    val recorder = remember { VoiceRecorder(ctx.applicationContext) }
    var session by remember { mutableStateOf<SpeechSession?>(null) }

    // Fallback for phones without a usable SpeechRecognizer service: the system voice dialog.
    val speechLauncher = rememberLauncherForActivityResult(ActivityResultContracts.StartActivityForResult()) { r ->
        if (r.resultCode == Activity.RESULT_OK) {
            val text = r.data?.getStringArrayListExtra(RecognizerIntent.EXTRA_RESULTS)?.firstOrNull()
            if (!text.isNullOrBlank()) { val v = ExpenseParser.parseVoice(text); commitVoice(v.items, v.note) }
        }
    }

    fun systemDialogVoice() {
        val i = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
            putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            putExtra(RecognizerIntent.EXTRA_LANGUAGE, speechLanguage())
            putExtra(RecognizerIntent.EXTRA_PROMPT, S.voicePrompt)
        }
        AppLock.external = true
        try { speechLauncher.launch(i) } catch (_: ActivityNotFoundException) { AppLock.external = false; toast(S.voiceUnavailable) }
    }

    fun startListening() {
        if (!SpeechSession.available(ctx)) { systemDialogVoice(); return }
        heard = ""; heardPartial = ""; level = 0f
        val s = SpeechSession(ctx, object : SpeechSession.Listener {
            override fun onText(full: String, partial: String) { heard = full; heardPartial = partial }
            override fun onLevel(level0: Float) { level = level0 }
            override fun onModeChanged(offline: Boolean) { offlineMode = offline }
            override fun onProblem(code: Int) {
                toast(
                    when (code) {
                        12, 13 -> S.offlineVoiceMissing
                        SpeechRecognizer.ERROR_NETWORK, SpeechRecognizer.ERROR_NETWORK_TIMEOUT, SpeechRecognizer.ERROR_SERVER ->
                            if (offlineMode) S.offlineVoiceMissing else S.voiceNetworkProblem
                        SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS -> S.micNeeded
                        else -> S.voiceGeneric
                    }
                )
            }
            override fun onFinished(text: String) {
                phase = VoicePhase.IDLE
                session = null
                if (text.isNotBlank()) { val r = ExpenseParser.parseVoice(text); commitVoice(r.items, r.note) } else toast(S.nothingHeard)
            }
        })
        session = s
        phase = VoicePhase.LISTENING
        s.start()
    }

    fun startRecording() {
        try { recorder.start(); phase = VoicePhase.RECORDING } catch (_: Exception) { recorder.cancel(); startListening() }
    }

    fun beginVoice() {
        if (Prefs.hasKey && Prefs.smartVoice && isOnline(ctx)) startRecording() else startListening()
    }

    val micPermission = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
        if (granted) beginVoice() else toast(S.micNeeded)
    }

    fun startVoice(date: LocalDate) {
        voiceDate = date
        if (ContextCompat.checkSelfPermission(ctx, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) beginVoice()
        else { AppLock.external = true; micPermission.launch(Manifest.permission.RECORD_AUDIO) }
    }

    fun finishRecording() {
        if (phase != VoicePhase.RECORDING) return
        val ok = recorder.stop()
        if (!ok) { phase = VoicePhase.IDLE; toast(S.nothingHeard); return }
        phase = VoicePhase.PROCESSING
        scope.launch {
            try {
                val r = Gemini.expensesFromAudio(recorder.file)
                phase = VoicePhase.IDLE
                when {
                    r.items.isNotEmpty() || r.note.isNotBlank() -> commitVoice(r.items, r.note)
                    r.transcript.isNotBlank() -> { val p = ExpenseParser.parseVoice(r.transcript); commitVoice(p.items, p.note) }
                    else -> toast(S.nothingHeard)
                }
            } catch (e: GeminiException) {
                phase = VoicePhase.IDLE
                toast(e.userMessage() + " — " + S.smartFailedFallback)
                startListening()
            } catch (e: Exception) {
                phase = VoicePhase.IDLE
                toast(S.smartFailedFallback)
                startListening()
            }
        }
    }

    LaunchedEffect(phase) {
        var elapsed = 0L
        var spoke = false
        var quiet = 0L
        while (phase == VoicePhase.RECORDING) {
            level = recorder.level()
            delay(70)
            elapsed += 70
            if (level > 0.12f) { spoke = true; quiet = 0 } else if (level < 0.05f) quiet += 70
            // Said something, then stayed quiet for ~3.5 s: stop and understand it.
            if (spoke && quiet > 3500) finishRecording()
            if (elapsed > 180_000) finishRecording() // safety stop after 3 minutes
        }
    }
    DisposableEffect(Unit) { onDispose { session?.cancel(); recorder.cancel() } }

    /* ---- navigation ---- */

    val actions = Actions(
        startVoice = { startVoice(it) },
        quickAdd = { t, d -> handleText(t, d) },
        openEditor = { editor = it },
        openMonth = { stack.add(Route.MonthView(it)) },
        openDay = { stack.add(Route.DayView(it)) },
        openAccount = { stack.add(Route.Account) },
        openPrivacy = { stack.add(Route.Privacy) },
        openAssistant = { stack.add(Route.Assistant) },
        openNotes = { stack.clear(); tab = Tab.NOTES },
        openReports = { stack.clear(); tab = Tab.REPORTS },
        openFxHistory = { stack.add(Route.FxHistory) },
        back = { if (stack.isNotEmpty()) stack.removeAt(stack.lastIndex) },
        toast = { toast(it) },
        toastUndo = { msg, undo ->
            scope.launch {
                snackbar.currentSnackbarData?.dismiss()
                if (snackbar.showSnackbar(msg, actionLabel = S.undo, duration = SnackbarDuration.Long) == SnackbarResult.ActionPerformed) undo()
            }
        },
    )

    BackHandler(enabled = stack.isNotEmpty()) { stack.removeAt(stack.lastIndex) }
    BackHandler(enabled = stack.isEmpty() && tab != Tab.TODAY) { tab = Tab.TODAY }

    val tabs = Tab.entries
    val imeOpen = WindowInsets.isImeVisible

    if (intro) {
        IntroScreen(onDone = { intro = false })
        return
    }
    if (AppLock.locked) {
        LockScreen(onUnlocked = { AppLock.locked = false }, toast = { toast(it) })
        return
    }

    Box(Modifier.fillMaxSize()) {
    Scaffold(
        containerColor = P.bg,
        contentWindowInsets = WindowInsets(0, 0, 0, 0),
        snackbarHost = { AppSnackbarHost(snackbar) },
        bottomBar = {
            AnimatedVisibility(
                visible = stack.isEmpty() && !imeOpen,
                enter = slideInVertically { it } + fadeIn(), exit = slideOutVertically { it } + fadeOut(),
            ) {
                FloatingNav(tabs, tab) { tab = it }
            }
        },
    ) { pad ->
        val screen = Screen(stack.size, stack.lastOrNull(), tab)
        AnimatedContent(
            targetState = screen,
            modifier = Modifier.fillMaxSize().padding(pad),
            label = "nav",
            transitionSpec = {
                when {
                    targetState.depth > initialState.depth ->
                        (slideInHorizontally(tween(300)) { it / 4 } + fadeIn(tween(300))) togetherWith (slideOutHorizontally(tween(300)) { -it / 8 } + fadeOut(tween(200)))
                    targetState.depth < initialState.depth ->
                        (slideInHorizontally(tween(300)) { -it / 8 } + fadeIn(tween(300))) togetherWith (slideOutHorizontally(tween(300)) { it / 4 } + fadeOut(tween(200)))
                    else -> fadeIn(tween(220)) togetherWith fadeOut(tween(150))
                }
            },
        ) { sc ->
            Box(Modifier.fillMaxSize()) {
                when (val top = sc.route) {
                    is Route.MonthView -> MonthScreen(top.ym, today, actions)
                    is Route.DayView -> DayScreen(top.date, today, actions)
                    Route.Account -> AccountScreen(actions)
                    Route.Privacy -> PrivacyScreen(actions)
                    Route.FxHistory -> ConversionHistoryScreen(actions)
                    Route.Assistant -> Column(Modifier.fillMaxSize()) { SubTopBar(S.assistantTitle, actions.back); Box(Modifier.weight(1f)) { AssistantScreen(today, actions, showTitle = false) } }
                    null -> when (sc.tab) {
                        Tab.TODAY -> TodayScreen(today, actions)
                        Tab.HISTORY -> HistoryScreen(today, actions)
                        Tab.REPORTS -> ReportsScreen(today, actions)
                        Tab.NOTES -> NotesScreen(today, actions)
                        Tab.SETTINGS -> SettingsScreen(actions)
                    }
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
                    if (snackbar.showSnackbar(S.deleted, actionLabel = S.undo) == SnackbarResult.ActionPerformed) Store.restore(e)
                }
            },
            onDismiss = { editor = null },
        )
    }

    pending?.let { (items, note) ->
        VoiceConfirmSheet(items, note, onSave = { its, n -> pending = null; saveVoice(its, n, voiceDate) }, onDismiss = { pending = null })
    }

    // listening panel: grows out of the mic corner with a springy scale, over a fading scrim
    val voiceOpen = phase != VoicePhase.IDLE
    var shownPhase by remember { mutableStateOf(VoicePhase.LISTENING) }
    if (voiceOpen) shownPhase = phase
    val cancelVoice = {
        session?.cancel(); session = null
        recorder.cancel()
        phase = VoicePhase.IDLE
    }
    BackHandler(enabled = voiceOpen) { if (phase != VoicePhase.PROCESSING) cancelVoice() }
    AnimatedVisibility(voiceOpen, enter = fadeIn(tween(220)), exit = fadeOut(tween(220))) {
        Box(
            Modifier.fillMaxSize().background(androidx.compose.ui.graphics.Color.Black.copy(alpha = 0.45f))
                .clickable(interactionSource = remember { androidx.compose.foundation.interaction.MutableInteractionSource() }, indication = null) {
                    if (phase != VoicePhase.PROCESSING) cancelVoice()
                },
        )
    }
    Box(Modifier.fillMaxSize(), contentAlignment = Alignment.BottomCenter) {
        AnimatedVisibility(
            voiceOpen,
            enter = androidx.compose.animation.scaleIn(
                androidx.compose.animation.core.spring(dampingRatio = 0.72f, stiffness = 340f), initialScale = 0.2f,
                transformOrigin = androidx.compose.ui.graphics.TransformOrigin(if (Prefs.micLeft) 0.08f else 0.92f, 1f),
            ) + fadeIn(tween(160)) + slideInVertically(androidx.compose.animation.core.spring(dampingRatio = 0.8f, stiffness = 300f)) { it / 5 },
            exit = androidx.compose.animation.scaleOut(
                tween(220), targetScale = 0.3f,
                transformOrigin = androidx.compose.ui.graphics.TransformOrigin(if (Prefs.micLeft) 0.08f else 0.92f, 1f),
            ) + fadeOut(tween(200)),
        ) {
            Box(Modifier.navigationBarsPadding().padding(bottom = 70.dp)) {
                VoicePanel(
                    phase = shownPhase, level = level, heard = heard, partial = heardPartial, offline = offlineMode,
                    onDone = { if (phase == VoicePhase.RECORDING) finishRecording() else session?.stop() },
                    onCancel = { cancelVoice() },
                )
            }
        }
    }
}
}

private fun tabInfo(t: Tab): Triple<String, ImageVector, ImageVector> = when (t) {
    Tab.TODAY -> Triple(S.tabToday, Icons.Filled.Home, Icons.Outlined.Home)
    Tab.HISTORY -> Triple(S.tabHistory, Icons.Filled.CalendarMonth, Icons.Outlined.CalendarMonth)
    Tab.NOTES -> Triple(S.tabNotes, Icons.AutoMirrored.Filled.StickyNote2, Icons.AutoMirrored.Outlined.StickyNote2)
    Tab.REPORTS -> Triple(S.tabReports, Icons.Filled.Insights, Icons.Outlined.Insights)
    Tab.SETTINGS -> Triple(S.tabSettings, Icons.Filled.Settings, Icons.Outlined.Settings)
}

/** Floating pill navigation: the selected tab grows a soft pill with its label. */
@Composable
private fun FloatingNav(tabs: List<Tab>, selected: Tab, onSelect: (Tab) -> Unit) {
    Box(Modifier.fillMaxWidth().background(androidx.compose.ui.graphics.Brush.verticalGradient(listOf(P.bg.copy(alpha = 0f), P.bg)))) {
        Row(
            Modifier.navigationBarsPadding().padding(start = 14.dp, end = 14.dp, bottom = 10.dp, top = 4.dp).fillMaxWidth().height(66.dp)
                .shadow(12.dp, RoundedCornerShape(33.dp)).clip(RoundedCornerShape(33.dp)).background(P.card)
                .border(1.dp, P.line, RoundedCornerShape(33.dp)).padding(horizontal = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.SpaceBetween,
        ) {
            tabs.forEach { t ->
                val (label, on, off) = tabInfo(t)
                val sel = t == selected
                val bg by androidx.compose.animation.animateColorAsState(if (sel) P.accentSoft else P.card, label = "navbg")
                val tint by androidx.compose.animation.animateColorAsState(if (sel) P.accent else P.muted, label = "navtint")
                Row(
                    Modifier.clip(RoundedCornerShape(24.dp)).background(bg)
                        .clickable(interactionSource = remember { androidx.compose.foundation.interaction.MutableInteractionSource() }, indication = null) { onSelect(t) }
                        .animateContentSize(androidx.compose.animation.core.spring(stiffness = androidx.compose.animation.core.Spring.StiffnessMediumLow))
                        .padding(horizontal = if (sel) 14.dp else 12.dp, vertical = 10.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Icon(if (sel) on else off, contentDescription = label, tint = tint, modifier = Modifier.size(22.dp))
                    if (sel) {
                        Spacer(Modifier.width(6.dp))
                        Text(label, style = MaterialTheme.typography.labelLarge, color = tint, maxLines = 1, fontWeight = FontWeight.SemiBold)
                    }
                }
            }
        }
    }
}

/** Opening animation: the logo's bars grow in, the name rises, then it fades into the app. */
@Composable
private fun IntroScreen(onDone: () -> Unit) {
    val prog = remember { androidx.compose.animation.core.Animatable(0f) }
    val scale = remember { androidx.compose.animation.core.Animatable(0.7f) }
    val word = remember { androidx.compose.animation.core.Animatable(0f) }
    val out = remember { androidx.compose.animation.core.Animatable(1f) }
    LaunchedEffect(Unit) {
        launch { scale.animateTo(1f, androidx.compose.animation.core.spring(dampingRatio = 0.55f, stiffness = 260f)) }
        prog.animateTo(1f, tween(750, easing = androidx.compose.animation.core.FastOutSlowInEasing))
        word.animateTo(1f, tween(420))
        delay(380)
        out.animateTo(0f, tween(300))
        onDone()
    }
    Box(
        Modifier.fillMaxSize().background(P.bg).graphicsLayer { alpha = out.value },
        contentAlignment = Alignment.Center,
    ) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Box(
                Modifier.graphicsLayer { scaleX = scale.value; scaleY = scale.value }
                    .shadow(18.dp, RoundedCornerShape(30.dp), ambientColor = P.accent, spotColor = P.accent).clip(RoundedCornerShape(30.dp)),
            ) { LogoMark(108.dp, progress = prog.value) }
            Spacer(Modifier.height(22.dp))
            Text(
                "Ledgerly", style = MaterialTheme.typography.headlineLarge, color = P.text,
                modifier = Modifier.graphicsLayer { alpha = word.value; translationY = (1f - word.value) * 24f },
            )
            Spacer(Modifier.height(4.dp))
            Text(
                if (isBn) "বলুন · হিসাব রাখুন · সঞ্চয় করুন" else "Speak · Track · Save",
                style = MaterialTheme.typography.bodyMedium, color = P.muted,
                modifier = Modifier.graphicsLayer { alpha = word.value * 0.9f; translationY = (1f - word.value) * 30f },
            )
        }
    }
}

/** Listening screen: live waveform, live transcript, Done / Cancel. */
@Composable
private fun VoicePanel(phase: VoicePhase, level: Float, heard: String, partial: String, offline: Boolean, onDone: () -> Unit, onCancel: () -> Unit) {
    val lvl by animateFloatAsState(level, tween(90), label = "lvl")
    var tick by remember { mutableStateOf(0) }
    LaunchedEffect(phase) { while (phase != VoicePhase.PROCESSING) { delay(60); tick++ } }
    run {
        Column(
            Modifier.padding(horizontal = 14.dp).fillMaxWidth().shadow(24.dp, RoundedCornerShape(28.dp)).clip(RoundedCornerShape(28.dp)).background(P.card)
                .border(1.dp, P.line, RoundedCornerShape(28.dp))
                .clickable(interactionSource = remember { androidx.compose.foundation.interaction.MutableInteractionSource() }, indication = null) {}
                .padding(22.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            // mode chip
            Text(
                when { phase == VoicePhase.RECORDING || phase == VoicePhase.PROCESSING -> S.listeningSmart; offline -> S.listeningOffline; else -> S.listeningOnline },
                style = MaterialTheme.typography.labelMedium, color = P.accent,
                modifier = Modifier.clip(RoundedCornerShape(20.dp)).background(P.accentSoft).padding(horizontal = 10.dp, vertical = 4.dp),
            )
            Spacer(Modifier.height(18.dp))
            // waveform
            Box(Modifier.height(84.dp).fillMaxWidth(), contentAlignment = Alignment.Center) {
                if (phase == VoicePhase.PROCESSING) {
                    CircularProgressIndicator(color = P.accent, strokeWidth = 3.dp, modifier = Modifier.size(44.dp))
                } else {
                    Row(horizontalArrangement = Arrangement.spacedBy(5.dp), verticalAlignment = Alignment.CenterVertically) {
                        val n = 17
                        for (i in 0 until n) {
                            val center = 1f - kotlin.math.abs(i - n / 2) / (n / 2f)
                            val wobble = (kotlin.math.sin((tick * 0.35f) + i * 0.9f) + 1f) / 2f
                            val h = 8f + (14f + 56f * lvl) * (0.35f + 0.65f * center) * (0.55f + 0.45f * wobble)
                            Box(Modifier.width(5.dp).height(h.dp).clip(RoundedCornerShape(3.dp)).background(if (i == n / 2) P.accent else P.accent.copy(alpha = 0.35f + 0.5f * center)))
                        }
                    }
                }
            }
            Spacer(Modifier.height(16.dp))
            Text(
                if (phase == VoicePhase.PROCESSING) S.understanding else S.listening,
                style = MaterialTheme.typography.titleLarge, color = P.text,
            )
            Spacer(Modifier.height(6.dp))
            Text(S.keepTalking, style = MaterialTheme.typography.bodyMedium, color = P.muted, textAlign = androidx.compose.ui.text.style.TextAlign.Center)
            if (phase == VoicePhase.LISTENING) {
                Spacer(Modifier.height(16.dp))
                Box(
                    Modifier.fillMaxWidth().heightIn(min = 64.dp, max = 160.dp).clip(RoundedCornerShape(14.dp)).background(P.bg).padding(14.dp)
                        .verticalScroll(rememberScrollState(), reverseScrolling = true),
                ) {
                    val shown = buildString {
                        append(heard)
                        if (partial.isNotBlank()) { if (isNotEmpty()) append(", "); append(partial) }
                    }
                    Text(
                        shown.ifBlank { "…" },
                        style = MaterialTheme.typography.bodyLarge, color = if (shown.isBlank()) P.faint else P.text,
                    )
                }
                val live = remember(heard, partial) { ExpenseParser.parseVoice(listOf(heard, partial).filter { it.isNotBlank() }.joinToString(", ")) }
                Spacer(Modifier.height(10.dp))
                if (live.items.isEmpty()) {
                    Text(S.currencyHint, style = MaterialTheme.typography.labelMedium, color = P.faint, textAlign = androidx.compose.ui.text.style.TextAlign.Center)
                } else {
                    androidx.compose.foundation.layout.FlowRow(
                        horizontalArrangement = Arrangement.spacedBy(6.dp, Alignment.CenterHorizontally),
                        verticalArrangement = Arrangement.spacedBy(6.dp),
                    ) {
                        live.items.forEach { p ->
                            val appear = remember(p) { androidx.compose.animation.core.MutableTransitionState(false).apply { targetState = true } }
                            androidx.compose.animation.AnimatedVisibility(visibleState = appear, enter = scaleIn() + fadeIn()) {
                                Row(
                                    Modifier.clip(RoundedCornerShape(16.dp)).background(P.accentSoft).padding(horizontal = 10.dp, vertical = 6.dp),
                                    verticalAlignment = Alignment.CenterVertically,
                                ) {
                                    Icon(p.category.icon(), null, tint = p.category.color(), modifier = Modifier.size(14.dp))
                                    Spacer(Modifier.width(5.dp))
                                    Text((p.item.ifBlank { S.categoryName(p.category) }) + " · " + moneyIn(p.amount, resolveCurrency(p.currency)), style = MaterialTheme.typography.labelMedium, color = P.text)
                                }
                            }
                        }
                    }
                }
            }
            Spacer(Modifier.height(20.dp))
            if (phase != VoicePhase.PROCESSING) {
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween, verticalAlignment = Alignment.CenterVertically) {
                    TextButton(onClick = onCancel) { Text(S.cancel, color = P.muted) }
                    Button(onClick = onDone, shape = RoundedCornerShape(14.dp), modifier = Modifier.height(48.dp)) {
                        Icon(Icons.Filled.Check, null, modifier = Modifier.size(18.dp))
                        Spacer(Modifier.width(6.dp))
                        Text(S.done)
                    }
                }
            }
        }
    }
}
