package com.rakib.ledgerly

import android.Manifest
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.compose.setContent
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.spring
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.animation.scaleOut
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.outlined.ErrorOutline
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.core.content.ContextCompat
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import java.time.LocalDate

/** Saving a spoken sentence without the app's screen: debt → income → expenses (+ leftover note) → note. */
object QuickSave {
    data class Result(val title: String, val sub: String, val undo: () -> Unit)

    fun debt(h: DebtParser.Hit, today: LocalDate): Result {
        val d = DebtParser.save(h, today)
        return Result(S.debtAdded, d.person + " · " + (if (d.theyOwe) S.theyOweMe else S.iOwe) + " " + money(d.amount)) { Money.deleteDebt(d.id) }
    }

    fun commit(text: String, today: LocalDate): Result? {
        if (text.isBlank()) return null
        DebtParser.parse(text)?.let { return debt(it, today) }
        VoiceWallet.parse(text)?.let { c -> val r = VoiceWallet.apply(c, today); return Result(r.title, r.sub, r.undo) }
        // a wallet move whose wallet wasn't caught: save nothing (it must not become spending) and ask to say it again
        VoiceWallet.unresolved(text)?.let { return Result(S.walletNotHeard, "“$text”") {} }
        val v = ExpenseParser.parseVoice(text)
        val wallet = Money.detectWallet(text) ?: ""
        val tag = spokenTag(text)
        val base = millisOf(today)
        if (v.items.isNotEmpty() && Money.isIncomeText(text)) {
            val list = v.items.mapIndexed { i, p -> Income(Money.newId(), p.item, p.amount, resolveCurrency(p.currency), wallet.ifBlank { Money.CASH }, base + i, Fx.lockKey()) }
            list.forEach { Money.addIncome(it) }
            return Result(S.incomeAdded, list.joinToString(" · ") { it.title.ifBlank { S.income } + " +" + moneyIn(it.amount, it.currency) }) { list.forEach { Money.deleteIncome(it.id) } }
        }
        if (v.items.isNotEmpty()) {
            val list = v.items.mapIndexed { i, p ->
                Expense(Store.newId(), p.item, p.amount, p.category.key, base + i, note = tag ?: "", currency = resolveCurrency(p.currency), rateDate = Fx.lockKey(), wallet = wallet)
            }
            Store.addAll(list)
            val note = if (v.note.isNotBlank()) Notes.add(v.note) else null
            return Result(S.addedItems(list.size), list.joinToString(" · ") { it.item.ifBlank { S.categoryName(Category.of(it.category)) } + " " + moneyIn(it.amount, it.currency) }) {
                Store.deleteAll(list.map { it.id }); note?.let { Notes.delete(it.id) }
            }
        }
        if (v.note.isNotBlank()) {
            val n = Notes.add(v.note)
            return Result(S.noteSaved, v.note.take(80)) { Notes.delete(n.id) }
        }
        return null
    }
}

/**
 * Voice from a widget or the app-icon shortcut, right on the home screen: the panel floats over
 * whatever is behind, saves what you say, shows what was added (with Undo) and disappears.
 */
class VoiceActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        Boot.ensure(this)
        // the orb rises from the bottom of the home screen, not from where the app's mic last was
        VoiceUi.launchFrom = null
        VoiceUi.micCenter = null
        // opened by Google Assistant / Bixby ("open Ledgerly Voice"): give the assistant a moment to finish talking and free the mic
        val fromAssistant = intent?.component?.className?.endsWith("VoiceLauncher") == true
        setContent {
            val dark = when (Prefs.theme) { "dark" -> true; "light" -> false; else -> isSystemInDarkTheme() }
            LedgerlyTheme(dark) { QuickVoiceScreen(startDelay = if (fromAssistant) 900L else 0L, onClose = { finish(); @Suppress("DEPRECATION") overridePendingTransition(0, 0) }) }
        }
    }

    override fun onStop() {
        super.onStop()
        if (!isChangingConfigurations) finish()
    }
}

@Composable
private fun QuickVoiceScreen(startDelay: Long = 0L, onClose: () -> Unit) {
    val ctx = LocalContext.current
    val today = remember { LocalDate.now() }
    var phase by remember { mutableStateOf(VoicePhase.LISTENING) }
    var open by remember { mutableStateOf(false) }
    var level by remember { mutableFloatStateOf(0f) }
    var heard by remember { mutableStateOf("") }
    var partial by remember { mutableStateOf("") }
    var offline by remember { mutableStateOf(false) }
    var result by remember { mutableStateOf<QuickSave.Result?>(null) }
    var message by remember { mutableStateOf<String?>(null) }
    var session by remember { mutableStateOf<SpeechSession?>(null) }
    var ask by remember { mutableStateOf<DebtParser.Guess?>(null) }
    var said by remember { mutableStateOf("") }
    val scope = androidx.compose.runtime.rememberCoroutineScope()

    var started by remember { mutableStateOf(0L) }
    var retried by remember { mutableStateOf(false) }
    fun begin() {
        if (!SpeechSession.available(ctx)) { message = S.voiceUnavailable; return }
        started = System.currentTimeMillis()
        val s = SpeechSession(ctx, object : SpeechSession.Listener {
            override fun onText(full: String, partial0: String) { heard = full; partial = partial0 }
            override fun onLevel(l: Float) { level = l }
            override fun onModeChanged(o: Boolean) { offline = o }
            override fun onProblem(code: Int) {}
            override fun onFinished(text: String) {
                session = null
                // the mic was still busy (an assistant just spoke): try once more instead of failing
                if (text.isBlank() && !retried && System.currentTimeMillis() - started < 2500) {
                    retried = true
                    scope.launch { delay(700); begin() }
                    return
                }
                open = false
                said = text
                val g = if (DebtParser.parse(text) == null && VoiceWallet.parse(text) == null && VoiceWallet.unresolved(text) == null) DebtParser.suspect(text) else null
                if (g == null) {
                    val r = QuickSave.commit(text, today)
                    Widget.refresh(ctx)
                    if (r != null) { result = r; Speaker.say(r.title + ". " + r.sub) } else message = S.nothingHeard
                } else if (Prefs.hasKey && isOnline(ctx)) {
                    // sounds like a debt but the direction is unclear: Gemini first, then ask (the orb keeps "thinking" meanwhile)
                    phase = VoicePhase.PROCESSING
                    open = true
                    scope.launch {
                        val c = try { kotlinx.coroutines.withTimeout(9000) { Gemini.debtCheck(text) } } catch (_: Exception) { null }
                        val who = c?.person?.takeIf { it.isNotBlank() && it.length <= 40 } ?: g.person
                        when {
                            (c?.kind == "lent" || c?.kind == "borrowed") && who.isNotBlank() -> result = QuickSave.debt(DebtParser.Hit(who, g.amount, g.currency, c.kind == "lent"), today)
                            c?.kind == "expense" || c?.kind == "income" -> result = QuickSave.commit(text, today) ?: run { message = S.nothingHeard; null }
                            else -> ask = g.copy(person = who)
                        }
                        open = false
                        Widget.refresh(ctx)
                    }
                } else ask = g
            }
        })
        session = s
        heard = ""; partial = ""
        phase = VoicePhase.LISTENING
        open = true
        s.start()
    }
    val permission = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { ok -> if (ok) begin() else { message = S.micNeeded } }
    LaunchedEffect(Unit) {
        if (startDelay > 0) { open = true; delay(startDelay) }
        if (ContextCompat.checkSelfPermission(ctx, Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED) begin()
        else permission.launch(Manifest.permission.RECORD_AUDIO)
    }
    DisposableEffect(Unit) { onDispose { session?.cancel() } }
    BackHandler { session?.cancel(); onClose() }

    // close by itself a moment after showing what was saved
    LaunchedEffect(result, message) {
        if (result != null || message != null) { delay(if (result != null) 3200 else 2200); onClose() }
    }

    Box(Modifier.fillMaxSize()) {
        VoiceOverlay(
            open = open, phase = phase, level = level, heard = heard, partial = partial, offline = offline,
            onDone = { session?.stop() },
            onCancel = { session?.cancel(); onClose() },
        )
        AnimatedVisibility(
            ask != null && result == null, modifier = Modifier.align(Alignment.Center),
            enter = scaleIn(spring(dampingRatio = 0.7f, stiffness = 320f), initialScale = 0.8f) + fadeIn(),
            exit = scaleOut() + fadeOut(),
        ) {
            val g = ask
            if (g != null) Column(Modifier.padding(20.dp).fillMaxWidth().shadow(24.dp, RoundedCornerShape(28.dp)).clip(RoundedCornerShape(28.dp)).background(P.card).padding(20.dp)) {
                DebtChoice(g, said) { person, theyOwe ->
                    result = if (theyOwe == null) QuickSave.commit(said, today) else QuickSave.debt(DebtParser.Hit(person, g.amount, g.currency, theyOwe), today)
                    if (result == null) message = S.nothingHeard
                    ask = null
                    Widget.refresh(ctx)
                }
            }
        }
        AnimatedVisibility(
            result != null || message != null, modifier = Modifier.align(Alignment.Center),
            enter = scaleIn(spring(dampingRatio = 0.6f, stiffness = 320f), initialScale = 0.6f) + fadeIn(),
            exit = scaleOut() + fadeOut(),
        ) {
            Column(
                Modifier.padding(28.dp).fillMaxWidth().shadow(24.dp, RoundedCornerShape(28.dp)).clip(RoundedCornerShape(28.dp)).background(P.card).padding(24.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                val r = result
                Box(Modifier.size(56.dp).clip(CircleShape).background(if (r != null) Color(0xFF1E9E61).copy(alpha = 0.14f) else P.danger.copy(alpha = 0.12f)), contentAlignment = Alignment.Center) {
                    Icon(if (r != null) Icons.Filled.Check else androidx.compose.material.icons.Icons.Outlined.ErrorOutline, null, tint = if (r != null) Color(0xFF1E9E61) else P.danger, modifier = Modifier.size(30.dp))
                }
                Spacer(Modifier.height(14.dp))
                Text(r?.title ?: (message ?: ""), style = MaterialTheme.typography.titleLarge, color = P.text, textAlign = TextAlign.Center)
                if (r != null) {
                    Spacer(Modifier.height(4.dp))
                    Text(r.sub, style = MaterialTheme.typography.bodyMedium, color = P.muted, textAlign = TextAlign.Center)
                    Spacer(Modifier.height(18.dp))
                    Row {
                        Text(
                            S.undo, style = MaterialTheme.typography.labelLarge, color = P.accent, fontWeight = FontWeight.SemiBold,
                            modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(P.accentSoft).clickable { r.undo(); Widget.refresh(ctx); onClose() }.padding(horizontal = 18.dp, vertical = 10.dp),
                        )
                        Spacer(Modifier.width(10.dp))
                        Text(
                            S.openApp, style = MaterialTheme.typography.labelLarge, color = P.onAccent, fontWeight = FontWeight.SemiBold,
                            modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(P.accent).clickable {
                                ctx.startActivity(Intent(ctx, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)); onClose()
                            }.padding(horizontal = 18.dp, vertical = 10.dp),
                        )
                    }
                }
            }
        }
    }
}

/** Long-press the app icon: Voice, Add expense, Scan receipt. */
object Shortcuts {
    fun publish(ctx: Context) {
        try {
            val voice = androidx.core.content.pm.ShortcutInfoCompat.Builder(ctx, "voice")
                .setShortLabel(S.voice).setLongLabel(S.shortcutVoice)
                .setIcon(androidx.core.graphics.drawable.IconCompat.createWithResource(ctx, R.drawable.ic_sc_mic))
                .setIntent(Intent(ctx, VoiceActivity::class.java).setAction(Intent.ACTION_VIEW)).build()
            val add = androidx.core.content.pm.ShortcutInfoCompat.Builder(ctx, "add")
                .setShortLabel(S.add).setLongLabel(S.addExpense)
                .setIcon(androidx.core.graphics.drawable.IconCompat.createWithResource(ctx, R.drawable.ic_sc_add))
                .setIntent(Intent(ctx, MainActivity::class.java).setAction(Intent.ACTION_VIEW).putExtra(Launch.EXTRA, "add")).build()
            val scan = androidx.core.content.pm.ShortcutInfoCompat.Builder(ctx, "scan")
                .setShortLabel(S.scanShort).setLongLabel(S.scanReceipt)
                .setIcon(androidx.core.graphics.drawable.IconCompat.createWithResource(ctx, R.drawable.ic_sc_scan))
                .setIntent(Intent(ctx, MainActivity::class.java).setAction(Intent.ACTION_VIEW).putExtra(Launch.EXTRA, "scan")).build()
            androidx.core.content.pm.ShortcutManagerCompat.setDynamicShortcuts(ctx, listOf(voice, add, scan))
        } catch (_: Exception) { }
    }
}
