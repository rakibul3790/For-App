@file:OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)

package com.rakib.ledgerly

import androidx.compose.material.icons.outlined.Image
import androidx.compose.material.icons.outlined.PhotoCamera
import android.Manifest
import android.os.Build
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
        ChatState.init(applicationContext)
        Fx.init(applicationContext)
        Money.init(applicationContext)
        BackupPrefs.init(applicationContext)
        DetectPrefs.init(applicationContext)
        PlusPrefs.init(applicationContext)
        Speaker.init(applicationContext)
        Boot.ready = true
        if (!Prefs.demoSeeded) { seedDemoData(); Prefs.demoSeeded = true }
        Cloud.start()
        // keep the home-screen widget in step with every change
        val synced = Store.onChange
        Store.onChange = { synced?.invoke(); Widget.refresh(applicationContext) }
        Reminders.schedule(applicationContext)
        Backup.schedule(applicationContext)
        DebtReminders.syncAll(applicationContext)
        Launch.take(intent)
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
            LedgerlyTheme(dark) { App(showIntro = coldStart && Launch.pending == null) }
        }
    }

    override fun onNewIntent(intent: android.content.Intent) { super.onNewIntent(intent); Launch.take(intent) }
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
    data object Language : Route
    data object Backup : Route
    data object AutoDetect : Route
    data object Tools : Route
    data object Loans : Route
    data object Zakat : Route
    data object ZeroBudget : Route
    data object Rules : Route
    data object Badges : Route
    data object YearReview : Route
    data object ImportStatement : Route
    data object AiMonth : Route
    data class WalletDetail(val id: String) : Route
    data object Money : Route
    data object Debts : Route
    data object Calendar : Route
    data object Charts : Route
    data object Challenges : Route
}

data class EditorRequest(val initial: Expense?, val date: LocalDate, val prefill: String = "")

/** A sentence that sounds like a debt but the direction isn't clear: the user picks (or it's spending after all). */
class DebtAsk(val guess: DebtParser.Guess, val heard: String, val fromVoice: Boolean, val asSpending: () -> Unit)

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
    val openLanguage: () -> Unit,
    val openBackup: () -> Unit,
    val openWallet: (String) -> Unit,
    val openAutoDetect: () -> Unit,
    val go: (Route) -> Unit,
    val openMoney: () -> Unit,
    val openDebts: () -> Unit,
    val openCalendar: () -> Unit,
    val openCharts: () -> Unit,
    val openChallenges: () -> Unit,
    val openSplit: () -> Unit,
    val scanReceipt: () -> Unit,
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
    var scanChooser by remember { mutableStateOf(false) }
    var splitOpen by remember { mutableStateOf(false) }
    var scanning by remember { mutableStateOf(false) }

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
    fun toastUndo(msg: String, undo: () -> Unit) {
        scope.launch {
            snackbar.currentSnackbarData?.dismiss()
            if (snackbar.showSnackbar(msg, actionLabel = S.undo, duration = SnackbarDuration.Long) == SnackbarResult.ActionPerformed) undo()
        }
    }
    /** Voice feedback lives in the mic pill only (snackbar just when no entry bar is on screen). */
    fun voiceNotice(msg: String) { if (!VoiceToasts.show(msg, "", error = true)) toast(msg) }
    var voiceProblem by remember { mutableStateOf<String?>(null) }
    var voiceMode by remember { mutableStateOf(VoiceMode.AUTO) }

    var pendingWallet by remember { mutableStateOf("") }
    var pendingIncome by remember { mutableStateOf(false) }

    /** After spending: new 80% / 100% budget crossings show up a moment later (after the "added" message). */
    fun afterSpend() {
        if (!Prefs.budgetAlerts) return
        val alerts = Money.budgetAlerts(today)
        if (alerts.isEmpty()) return
        alerts.forEachIndexed { i, msg -> Notify.show(ctx, 40 + i, S.budgetTitle, msg, "money") }
        scope.launch { delay(2600); alerts.forEach { toast(it); delay(4200) } }
    }

    /** "রহিমের কাছে ৫০০ পাই" / "I owe Rahim 500" → Lent & borrowed (never shown on the home screen). */
    fun saveDebt(h: DebtParser.Hit, fromVoice: Boolean) {
        val d = DebtParser.save(h, today)
        val title = S.debtAdded
        val sub = d.person + " · " + (if (d.theyOwe) S.theyOweMe else S.iOwe) + " " + money(d.amount)
        if (fromVoice && VoiceToasts.show(title, sub) { Money.deleteDebt(d.id) }) return
        toastUndo(title + "\n" + sub) { Money.deleteDebt(d.id) }
    }

    var debtAsk by remember { mutableStateOf<DebtAsk?>(null) }

    /**
     * Sounds like a debt but who owes whom isn't clear: Gemini decides when it can, otherwise the user picks.
     * Returns false when the sentence doesn't sound like a debt at all.
     */
    fun askDebt(text: String, fromVoice: Boolean, asSpending: () -> Unit): Boolean {
        val g = DebtParser.suspect(text) ?: return false
        if (!(Prefs.hasKey && isOnline(ctx))) { debtAsk = DebtAsk(g, text, fromVoice, asSpending); return true }
        if (fromVoice) VoiceToasts.show(S.debtChecking, "")
        scope.launch {
            val c = try { kotlinx.coroutines.withTimeout(9000) { Gemini.debtCheck(text) } } catch (_: Exception) { null }
            val who = c?.person?.takeIf { it.isNotBlank() && it.length <= 40 } ?: g.person
            when {
                (c?.kind == "lent" || c?.kind == "borrowed") && who.isNotBlank() ->
                    saveDebt(DebtParser.Hit(who, g.amount, g.currency, theyOwe = c.kind == "lent"), fromVoice)
                c?.kind == "expense" || c?.kind == "income" -> asSpending()
                else -> debtAsk = DebtAsk(g.copy(person = who), text, fromVoice, asSpending)
            }
        }
        return true
    }

    var walletAsk by remember { mutableStateOf<Triple<WalletCmd, String, Boolean>?>(null) }
    var walletAskDate by remember { mutableStateOf(LocalDate.now()) }

    /** A spoken/typed wallet move (cash out, cash in, between wallets…). */
    fun saveWalletCmd(c: WalletCmd, date: LocalDate, fromVoice: Boolean) {
        val r = VoiceWallet.apply(c, date)
        Widget.refresh(ctx)
        val undo: (() -> Unit)? = if (r.duplicate) null else r.undo
        if (fromVoice && VoiceToasts.show(r.title, r.sub, undo = undo)) return
        scope.launch {
            snackbar.currentSnackbarData?.dismiss()
            val res = snackbar.showSnackbar(r.title + "\n" + r.sub, actionLabel = if (undo != null) S.undo else null, duration = SnackbarDuration.Long)
            if (res == SnackbarResult.ActionPerformed) undo?.invoke()
        }
    }

    fun saveIncome(items: List<ParsedItem>, date: LocalDate, wallet: String, fromVoice: Boolean) {
        val base = millisOf(date)
        val list = items.mapIndexed { i, p -> Income(Money.newId(), p.item, p.amount, resolveCurrency(p.currency), wallet.ifBlank { Money.CASH }, base + i, Fx.lockKey()) }
        list.forEach { Money.addIncome(it) }
        val summary = list.joinToString(" · ") { it.title.ifBlank { S.income } + " +" + moneyIn(it.amount, it.currency) }
        if (fromVoice && VoiceToasts.show(S.incomeAdded, summary) { list.forEach { Money.deleteIncome(it.id) } }) return
        scope.launch {
            snackbar.currentSnackbarData?.dismiss()
            val r = snackbar.showSnackbar(S.incomeAdded + "\n" + summary, actionLabel = S.undo, duration = SnackbarDuration.Long)
            if (r == SnackbarResult.ActionPerformed) list.forEach { Money.deleteIncome(it.id) }
        }
    }

    var pendingTag by remember { mutableStateOf<String?>(null) }
    fun saveParsed(items: List<ParsedItem>, date: LocalDate, fromVoice: Boolean = false, wallet: String = "", income: Boolean = false) {
        if (income) { saveIncome(items, date, wallet, fromVoice); return }
        val base = millisOf(date)
        val lock = Fx.lockKey()
        val tag = pendingTag
        pendingTag = null
        val list = items.mapIndexed { i, p ->
            val name = if (tag != null) p.item.replace(Regex("(?i)(ট্যাগ|tag)\\s+\\S+"), "").trim() else p.item
            Expense(Store.newId(), name, p.amount, p.category.key, base + i, note = tag ?: "", currency = resolveCurrency(p.currency), rateDate = lock, wallet = wallet)
        }
        Store.addAll(list)
        afterSpend()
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
    fun saveVoice(items: List<ParsedItem>, note: String, date: LocalDate, wallet: String = "", income: Boolean = false) {
        if (items.isNotEmpty()) saveParsed(items, date, fromVoice = true, wallet = wallet, income = income)
        if (note.isNotBlank()) {
            val n = Notes.add(note)
            if (items.isEmpty() && !VoiceToasts.show(S.noteSaved, note.take(80)) { Notes.delete(n.id) }) {
                scope.launch { snackbar.currentSnackbarData?.dismiss(); snackbar.showSnackbar(S.noteSaved + "\n" + note.take(80)) }
            }
        }
    }

    fun commitVoice(items: List<ParsedItem>, note: String, raw: String = "") {
        val wallet = Money.detectWallet(raw.ifBlank { note }) ?: ""
        pendingTag = spokenTag(raw.ifBlank { note })
        pendingWallet = wallet
        pendingIncome = false
        when (voiceMode) {
            // dropped on +: only transactions; no amount = failed, and nothing goes to notes
            VoiceMode.EXPENSE -> {
                val list = items.ifEmpty { if (raw.isNotBlank()) ExpenseParser.parse(raw) else emptyList() }
                if (list.isEmpty()) { voiceNotice(if (raw.isBlank() && note.isBlank()) S.nothingHeard else S.noAmountFailed); return }
                if (Prefs.autoConfirm) saveVoice(list, "", voiceDate, wallet) else pending = list to ""
            }
            // dropped on Notes: everything said becomes one note, even with amounts
            VoiceMode.NOTE -> {
                val text = raw.ifBlank { note }.trim()
                if (text.isBlank()) { voiceNotice(S.nothingHeard); return }
                if (Prefs.autoConfirm) saveVoice(emptyList(), text, voiceDate) else pending = emptyList<ParsedItem>() to text
            }
            VoiceMode.AUTO -> {
                if (items.isEmpty() && note.isBlank()) { voiceNotice(S.nothingHeard); return }
                val said = raw.ifBlank { note }
                DebtParser.parse(said)?.let { saveDebt(it, fromVoice = true); return }
                VoiceWallet.parse(said)?.let { saveWalletCmd(it, voiceDate, fromVoice = true); return }
                // "… থেকে ৫০০ টাকা বের করলাম" but the wallet's name wasn't caught: ask, never save it as spending
                VoiceWallet.unresolved(said)?.let { walletAskDate = voiceDate; walletAsk = Triple(it, said, true); return }
                val tag = pendingTag
                fun asSpending() {
                    pendingTag = tag
                    // "বেতন পেলাম ২০০০০ টাকা" / "got paid 500 dollars" → income, not spending
                    if (items.isNotEmpty() && Money.isIncomeText(said)) {
                        pendingIncome = true
                        if (Prefs.autoConfirm) saveVoice(items, "", voiceDate, wallet, income = true) else pending = items to ""
                        return
                    }
                    if (Prefs.autoConfirm) saveVoice(items, note, voiceDate, wallet) else pending = items to note
                }
                if (askDebt(said, fromVoice = true) { asSpending() }) return
                asSpending()
            }
        }
    }

    fun handleSpendingText(t: String, date: LocalDate) {
        pendingTag = spokenTag(t)
        val items = ExpenseParser.parse(t)
        val wallet = Money.detectWallet(t) ?: ""
        val income = Money.isIncomeText(t)
        if (items.isNotEmpty()) { saveParsed(items, date, wallet = wallet, income = income); return }
        if (Prefs.hasKey && isOnline(ctx)) {
            scope.launch {
                try {
                    val r = Gemini.expensesFromText(t)
                    if (r.items.isNotEmpty()) saveParsed(r.items, date, wallet = wallet, income = income)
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

    /** Text from typing: parse offline first, Gemini only as a backup. */
    fun handleText(text: String, date: LocalDate) {
        val t = text.trim()
        if (t.isEmpty()) return
        DebtParser.parse(t)?.let { saveDebt(it, fromVoice = false); return }
        VoiceWallet.parse(t)?.let { saveWalletCmd(it, date, fromVoice = false); return }
        VoiceWallet.unresolved(t)?.let { walletAskDate = date; walletAsk = Triple(it, t, false); return }
        if (askDebt(t, fromVoice = false) { handleSpendingText(t, date) }) return
        handleSpendingText(t, date)
    }

    /* ---- receipt scan ---- */

    fun readReceipt(file: java.io.File) {
        if (!Prefs.hasKey) { toast(S.scanNeedsKey); return }
        pendingTag = null
        scanning = true
        scope.launch {
            try {
                val r = Gemini.expensesFromImage(file)
                if (r.items.isEmpty()) toast(S.scanNothing)
                else { voiceDate = today; pendingWallet = ""; pendingIncome = false; pending = r.items to "" }
            } catch (e: GeminiException) {
                toast(e.userMessage())
            } catch (_: Exception) {
                toast(S.scanNothing)
            } finally {
                scanning = false
                file.delete()
            }
        }
    }
    val receiptFile = remember { java.io.File(java.io.File(ctx.cacheDir, "receipts").apply { mkdirs() }, "receipt.jpg") }
    val takePhoto = rememberLauncherForActivityResult(ActivityResultContracts.TakePicture()) { ok ->
        AppLock.external = false
        if (ok && receiptFile.length() > 0) {
            // shrink big camera photos before sending
            scope.launch {
                val f = withContextIO { shrinkPhoto(receiptFile) }
                readReceipt(f)
            }
        }
    }
    val pickPhoto = rememberLauncherForActivityResult(ActivityResultContracts.PickVisualMedia()) { uri ->
        AppLock.external = false
        if (uri != null) scope.launch {
            val f = withContextIO {
                ctx.contentResolver.openInputStream(uri)?.use { input -> receiptFile.outputStream().use { input.copyTo(it) } }
                shrinkPhoto(receiptFile)
            }
            readReceipt(f)
        }
    }

    // monthly bills/salary whose day has come are added by themselves
    LaunchedEffect(today) {
        val posted = Money.postDueBills(today)
        if (posted.isNotEmpty()) { delay(1500); toast(S.billsPosted(posted.joinToString(", "))) }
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
            if (!text.isNullOrBlank()) { val v = ExpenseParser.parseVoice(text); commitVoice(v.items, v.note, text) }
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
        heard = ""; heardPartial = ""; level = 0f; voiceProblem = null
        val s = SpeechSession(ctx, object : SpeechSession.Listener {
            override fun onText(full: String, partial: String) { heard = full; heardPartial = partial }
            override fun onLevel(level0: Float) { level = level0 }
            override fun onModeChanged(offline: Boolean) { offlineMode = offline }
            override fun onProblem(code: Int) {
                // remembered, shown only if nothing usable was heard (one notice, never two)
                voiceProblem = (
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
                val problem = voiceProblem
                voiceProblem = null
                if (text.isNotBlank()) { val r = ExpenseParser.parseVoice(text); commitVoice(r.items, r.note, text) } else voiceNotice(problem ?: S.nothingHeard)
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
        // a note needs the exact words, so note-only always uses normal listening
        if (voiceMode != VoiceMode.NOTE && Prefs.hasKey && Prefs.smartVoice && isOnline(ctx)) startRecording() else startListening()
    }

    val micPermission = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { granted ->
        if (granted) beginVoice() else toast(S.micNeeded)
    }

    fun startVoice(date: LocalDate) {
        voiceDate = date
        voiceMode = VoiceUi.pendingMode
        VoiceUi.pendingMode = VoiceMode.AUTO
        if (ContextCompat.checkSelfPermission(ctx, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) beginVoice()
        else { AppLock.external = true; micPermission.launch(Manifest.permission.RECORD_AUDIO) }
    }

    fun finishRecording() {
        if (phase != VoicePhase.RECORDING) return
        val ok = recorder.stop()
        if (!ok) { phase = VoicePhase.IDLE; voiceNotice(S.nothingHeard); return }
        phase = VoicePhase.PROCESSING
        scope.launch {
            try {
                val r = Gemini.expensesFromAudio(recorder.file)
                phase = VoicePhase.IDLE
                when {
                    r.items.isNotEmpty() || r.note.isNotBlank() -> commitVoice(r.items, r.note, r.transcript)
                    r.transcript.isNotBlank() -> { val p = ExpenseParser.parseVoice(r.transcript); commitVoice(p.items, p.note, r.transcript) }
                    else -> voiceNotice(S.nothingHeard)
                }
            } catch (e: GeminiException) {
                phase = VoicePhase.IDLE
                startListening()   // quietly falls back to normal listening (the panel's chip shows the mode)
            } catch (e: Exception) {
                phase = VoicePhase.IDLE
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
        openLanguage = { stack.add(Route.Language) },
        openBackup = { stack.add(Route.Backup) },
        openWallet = { stack.add(Route.WalletDetail(it)) },
        openAutoDetect = { stack.add(Route.AutoDetect) },
        go = { stack.add(it) },
        openMoney = { stack.add(Route.Money) },
        openDebts = { stack.add(Route.Debts) },
        openCalendar = { stack.add(Route.Calendar) },
        openCharts = { stack.add(Route.Charts) },
        openChallenges = { stack.add(Route.Challenges) },
        openSplit = { splitOpen = true },
        scanReceipt = { scanChooser = true },
        back = { if (stack.isNotEmpty()) stack.removeAt(stack.lastIndex) },
        toast = { toast(it) },
        toastUndo = { msg, undo -> toastUndo(msg, undo) },
    )

    // widgets and app-icon shortcuts follow the app's language and colour
    LaunchedEffect(Prefs.lang, Prefs.palette, Prefs.currencyCode) { Widget.refresh(ctx); Shortcuts.publish(ctx) }

    // opened from the widget or a notification
    LaunchedEffect(Launch.pending, intro, AppLock.locked) {
        val what = Launch.pending ?: return@LaunchedEffect
        if (intro || AppLock.locked) return@LaunchedEffect
        Launch.pending = null
        when (what) {
            "voice" -> { stack.clear(); tab = Tab.TODAY; delay(350); startVoice(today) }
            "add" -> editor = EditorRequest(null, today)
            "money" -> if (stack.lastOrNull() != Route.Money) stack.add(Route.Money)
            "scan" -> scanChooser = true
        }
    }

    BackHandler(enabled = stack.isNotEmpty()) { stack.removeAt(stack.lastIndex) }
    BackHandler(enabled = stack.isEmpty() && tab != Tab.TODAY) { tab = Tab.TODAY }

    val tabs = Tab.entries
    val imeOpen = WindowInsets.isImeVisible

    if (intro) {
        SplashChart(onDone = { intro = false })
        return
    }
    if (AppLock.locked) {
        LockScreen(onUnlocked = { AppLock.locked = false }, toast = { toast(it) })
        return
    }

    Box(Modifier.fillMaxSize()) {
    Scaffold(
        modifier = Modifier.graphicsLayer {
            val v = VoiceUi.progress
            if (v > 0f) {
                val k = (v / 0.5f).coerceIn(0f, 1f)
                scaleX = 1f - 0.05f * k; scaleY = 1f - 0.05f * k
                renderEffect = if (Build.VERSION.SDK_INT >= 31 && k > 0.02f) androidx.compose.ui.graphics.BlurEffect(18.dp.toPx() * k, 18.dp.toPx() * k) else null
            } else renderEffect = null
        },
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
                    Route.Language -> LanguageScreen(actions)
                    Route.Backup -> BackupScreen(actions)
                    Route.AutoDetect -> AutoDetectScreen(actions)
                    Route.Tools -> ToolsScreen(actions)
                    Route.Loans -> LoansScreen(actions)
                    Route.Zakat -> ZakatScreen(actions)
                    Route.ZeroBudget -> ZeroBudgetScreen(today, actions)
                    Route.Rules -> RulesScreen(actions)
                    Route.Badges -> BadgesScreen(actions)
                    Route.YearReview -> RecapScreen(today, actions)
                    Route.ImportStatement -> ImportStatementScreen(actions)
                    Route.AiMonth -> AiMonthScreen(today, actions)
                    is Route.WalletDetail -> WalletScreen(top.id, actions)
                    Route.Money -> MoneyScreen(today, actions)
                    Route.Debts -> MoneyScreen(today, actions, focus = "debts")
                    Route.Calendar -> CalendarScreen(today, actions)
                    Route.Charts -> ChartsScreen(today, actions)
                    Route.Challenges -> ChallengesScreen(today, actions)
                    Route.Assistant -> AssistantScreen(today, actions)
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
            onSave = { e ->
                // the user picked a different category than the guess: remember it for next time
                if (e.item.isNotBlank() && ExpenseParser.categorize(e.item).key != e.category) Money.learnRule(e.item, e.category)
                if (req.initial == null) Store.add(e) else Store.update(e); editor = null; afterSpend()
            },
            onScan = { editor = null; scanChooser = true },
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

    if (splitOpen) SplitBillSheet(today) { msg -> splitOpen = false; if (msg != null) toast(msg) }
    walletAsk?.let { (c, heard, fromVoice) ->
        AppSheet(onDismiss = { walletAsk = null }) { ctl ->
            Column(Modifier.fillMaxWidth().padding(horizontal = 20.dp)) {
                Text(S.whichWallet, style = MaterialTheme.typography.titleLarge, color = P.text, fontWeight = FontWeight.Bold)
                Spacer(Modifier.height(4.dp))
                Text("“" + heard + "”", style = MaterialTheme.typography.bodyMedium, color = P.muted)
                Spacer(Modifier.height(4.dp))
                Text(if (c.move == WalletMove.CASH_OUT) S.whichWalletOut(moneyIn(c.amount, resolveCurrency(c.currency))) else S.whichWalletIn(moneyIn(c.amount, resolveCurrency(c.currency))),
                    style = MaterialTheme.typography.bodySmall, color = P.muted)
                Spacer(Modifier.height(14.dp))
                Money.wallets.filter { it.id != Money.CASH || c.move == WalletMove.RECEIVED }.forEach { w ->
                    Row(
                        Modifier.fillMaxWidth().padding(bottom = 8.dp).clip(RoundedCornerShape(16.dp)).background(P.card)
                            .clickable { saveWalletCmd(VoiceWallet.pick(c, w.id), walletAskDate, fromVoice); walletAsk = null; ctl.close() }
                            .padding(horizontal = 16.dp, vertical = 14.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Text(Money.walletName(w.id), style = MaterialTheme.typography.bodyLarge, color = P.text, fontWeight = FontWeight.SemiBold, modifier = Modifier.weight(1f))
                        Text(money(Money.balance(w.id)), style = MaterialTheme.typography.bodyMedium, color = P.muted)
                    }
                }
                Spacer(Modifier.height(16.dp))
            }
        }
    }
    debtAsk?.let { ask ->
        AppSheet(onDismiss = { debtAsk = null }) { ctl ->
            Column(Modifier.fillMaxWidth().verticalScroll(rememberScrollState()).padding(horizontal = 20.dp, vertical = 4.dp)) {
                DebtChoice(ask.guess, ask.heard) { person, theyOwe ->
                    if (theyOwe == null) ask.asSpending()
                    else saveDebt(DebtParser.Hit(person, ask.guess.amount, ask.guess.currency, theyOwe), ask.fromVoice)
                    ctl.close()
                }
            }
        }
    }
    if (!intro && !AppLock.locked && !Prefs.tourDone) TourOverlay { Prefs.updateTourDone() }

    if (scanChooser) {
        AppSheet(onDismiss = { scanChooser = false }) { ctl ->
            Column(Modifier.fillMaxWidth().padding(horizontal = 20.dp).navigationBarsPadding()) {
                Text(S.scanReceipt, style = MaterialTheme.typography.titleLarge, color = P.text)
                Text(S.scanReceiptDesc, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                Spacer(Modifier.height(16.dp))
                listOf(Triple(Icons.Outlined.PhotoCamera, S.takePhoto, 0), Triple(Icons.Outlined.Image, S.fromGallery, 1)).forEach { (icon, label, k) ->
                    Row(
                        Modifier.fillMaxWidth().padding(bottom = 10.dp).clip(RoundedCornerShape(18.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(18.dp))
                            .clickable {
                                ctl.close(); scanChooser = false
                                AppLock.external = true
                                if (k == 0) {
                                    val uri = androidx.core.content.FileProvider.getUriForFile(ctx, ctx.packageName + ".files", receiptFile)
                                    try { takePhoto.launch(uri) } catch (_: Exception) { AppLock.external = false; toast(S.failed) }
                                } else pickPhoto.launch(androidx.activity.result.PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly))
                            }.padding(16.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Box(Modifier.size(40.dp).clip(RoundedCornerShape(12.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
                            Icon(icon, null, tint = P.accent, modifier = Modifier.size(22.dp))
                        }
                        Spacer(Modifier.width(14.dp))
                        Text(label, style = MaterialTheme.typography.bodyLarge, color = P.text)
                    }
                }
                Spacer(Modifier.height(20.dp))
            }
        }
    }
    if (scanning) {
        Dialog(onDismissRequest = {}) {
            Row(Modifier.clip(RoundedCornerShape(20.dp)).background(P.card).padding(22.dp), verticalAlignment = Alignment.CenterVertically) {
                CircularProgressIndicator(color = P.accent, strokeWidth = 3.dp, modifier = Modifier.size(26.dp))
                Spacer(Modifier.width(16.dp))
                Text(S.readingReceipt, style = MaterialTheme.typography.bodyLarge, color = P.text)
            }
        }
    }

    pending?.let { (items, note) ->
        VoiceConfirmSheet(items, note, onSave = { its, n -> pending = null; saveVoice(its, n, voiceDate, pendingWallet, pendingIncome) }, onDismiss = { pending = null })
    }

    // listening panel: the mic lifts off as an orb, flies to the centre and unfolds into the panel
    val voiceOpen = phase != VoicePhase.IDLE
    var shownPhase by remember { mutableStateOf(VoicePhase.LISTENING) }
    if (voiceOpen) shownPhase = phase
    val cancelVoice = {
        session?.cancel(); session = null
        recorder.cancel()
        phase = VoicePhase.IDLE
    }
    BackHandler(enabled = voiceOpen) { if (phase != VoicePhase.PROCESSING) cancelVoice() }
    AssistantFloating(visible = ChatState.minimized && stack.lastOrNull() != Route.Assistant && !intro, onOpen = { stack.add(Route.Assistant) })
    VoiceDragLayer()
    VoiceOverlay(
        open = voiceOpen, phase = shownPhase, level = level, heard = heard, partial = heardPartial, offline = offlineMode,
        onDone = { if (phase == VoicePhase.RECORDING) finishRecording() else session?.stop() },
        onCancel = { cancelVoice() },
        mode = voiceMode,
    )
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

private suspend fun <T> withContextIO(block: () -> T): T = kotlinx.coroutines.withContext(kotlinx.coroutines.Dispatchers.IO) { block() }

/** Scales a camera/gallery photo down to ~1600 px and re-saves it as JPEG. */
private fun shrinkPhoto(f: java.io.File): java.io.File {
    return try {
        val o = android.graphics.BitmapFactory.Options().apply { inJustDecodeBounds = true }
        android.graphics.BitmapFactory.decodeFile(f.absolutePath, o)
        var sample = 1
        while (maxOf(o.outWidth, o.outHeight) / sample > 2400) sample *= 2
        val bmp = android.graphics.BitmapFactory.decodeFile(f.absolutePath, android.graphics.BitmapFactory.Options().apply { inSampleSize = sample }) ?: return f
        val scale = 1600f / maxOf(bmp.width, bmp.height)
        val out = if (scale < 1f) android.graphics.Bitmap.createScaledBitmap(bmp, (bmp.width * scale).toInt(), (bmp.height * scale).toInt(), true) else bmp
        val dst = java.io.File(f.parentFile, "receipt_small.jpg")
        dst.outputStream().use { out.compress(android.graphics.Bitmap.CompressFormat.JPEG, 88, it) }
        dst
    } catch (_: Exception) { f }
}
