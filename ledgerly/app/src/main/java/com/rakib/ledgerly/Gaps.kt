package com.rakib.ledgerly

import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.time.Instant
import java.time.LocalDate
import java.time.LocalTime
import java.time.YearMonth
import java.time.ZoneId
import kotlin.math.abs

private val GOrange = Color(0xFFE0782A)
private val GGreen = Color(0xFF1E9E61)

private fun dayOf(t: Long) = Instant.ofEpochMilli(t).atZone(ZoneId.systemDefault()).toLocalDate()

/* ================================================================ charges + missing transactions on a wallet page */

/** This month's cash-out / send charges of a wallet. */
fun chargesThisMonth(walletId: String): Double {
    val ym = YearMonth.now()
    return Store.inMonth(ym).filter { it.wallet.ifBlank { Money.CASH } == walletId && it.note.contains("#charge") }.sumOf { it.shown }
}

/** Charges card + a list of unexplained gaps to sort out. Shown under the wallet's balance. */
@Composable
fun WalletAlerts(w: Wallet, onResolve: (Adjust) -> Unit) {
    val fees = chargesThisMonth(w.id)
    val gaps = Money.adjusts.filter { it.wallet == w.id && it.pending }.sortedByDescending { it.time }
    if (fees > 0) {
        Spacer(Modifier.height(10.dp))
        Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(GOrange.copy(alpha = 0.09f)).border(1.dp, GOrange.copy(alpha = 0.25f), RoundedCornerShape(18.dp)).padding(14.dp), verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.size(38.dp).clip(RoundedCornerShape(12.dp)).background(GOrange.copy(alpha = 0.15f)), contentAlignment = Alignment.Center) { Icon(Icons.Outlined.Percent, null, tint = GOrange, modifier = Modifier.size(20.dp)) }
            Spacer(Modifier.width(12.dp))
            Column(Modifier.weight(1f)) {
                Text(S.chargesTitle, style = MaterialTheme.typography.titleSmall, color = P.text, fontWeight = FontWeight.SemiBold)
                Text(S.chargesSub, style = MaterialTheme.typography.labelMedium, color = P.muted)
            }
            Text(money(fees), style = MaterialTheme.typography.titleMedium, color = GOrange, fontWeight = FontWeight.Bold)
        }
    }
    if (gaps.isNotEmpty()) {
        Spacer(Modifier.height(10.dp))
        Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(P.danger.copy(alpha = 0.06f)).border(1.dp, P.danger.copy(alpha = 0.25f), RoundedCornerShape(18.dp)).padding(vertical = 6.dp)) {
            Row(Modifier.padding(horizontal = 14.dp, vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                Icon(Icons.Outlined.HelpOutline, null, tint = P.danger, modifier = Modifier.size(18.dp))
                Spacer(Modifier.width(8.dp))
                Column(Modifier.weight(1f)) {
                    Text(S.missingTitle(gaps.size), style = MaterialTheme.typography.titleSmall, color = P.text, fontWeight = FontWeight.SemiBold)
                    Text(S.missingSub, style = MaterialTheme.typography.labelMedium, color = P.muted)
                }
            }
            gaps.forEach { g ->
                Row(Modifier.fillMaxWidth().clickable { onResolve(g) }.padding(horizontal = 14.dp, vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
                    val dt = Instant.ofEpochMilli(g.time).atZone(ZoneId.systemDefault())
                    Text(dateShort(dt.toLocalDate()) + " · " + digits("%02d:%02d".format(dt.hour, dt.minute)), style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.weight(1f))
                    Text((if (g.delta >= 0) "+" else "−") + money(abs(Money.adjustShown(g))), style = MaterialTheme.typography.titleSmall, color = if (g.delta >= 0) GGreen else P.text, fontWeight = FontWeight.Bold)
                    Spacer(Modifier.width(10.dp))
                    Text(S.sortIt, style = MaterialTheme.typography.labelLarge, color = P.onAccent, modifier = Modifier.clip(RoundedCornerShape(10.dp)).background(P.accent).padding(horizontal = 10.dp, vertical = 6.dp))
                }
            }
        }
    }
}

/** Say what a missing amount was: it becomes that entry, at the same time, so the balance stays right. */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun ResolveGapSheet(g: Adjust, a: Actions, onDone: () -> Unit) {
    val inbound = g.delta >= 0
    val amount = abs(g.delta)
    var kind by remember { mutableStateOf(if (inbound) "in" else "spend") }
    var title by remember { mutableStateOf("") }
    var cat by remember { mutableStateOf(Category.OTHER) }
    var other by remember { mutableStateOf(Money.wallets.firstOrNull { it.id != g.wallet }?.id ?: Money.CASH) }
    AppSheet(onDismiss = onDone) { ctl ->
        Column(Modifier.fillMaxWidth().verticalScroll(rememberScrollState()).padding(horizontal = 20.dp)) {
            Text(S.whatWasIt, style = MaterialTheme.typography.titleLarge, color = P.text, fontWeight = FontWeight.Bold)
            Text((if (inbound) "+" else "−") + moneyIn(amount, g.currency) + " · " + dateFull(dayOf(g.time)), style = MaterialTheme.typography.bodyMedium, color = P.muted)
            Spacer(Modifier.height(14.dp))
            val options = buildList {
                if (inbound) add(Triple("in", Icons.Outlined.SouthWest, S.moneyInWord)) else add(Triple("spend", Icons.Outlined.ShoppingBag, S.spendWord))
                add(Triple("move", Icons.Outlined.SwapHoriz, if (inbound) S.fromOtherWallet else S.toOtherWallet))
                if (!inbound) add(Triple("fee", Icons.Outlined.Percent, S.feeWord))
                if (inbound) add(Triple("income", Icons.Outlined.Payments, S.income))
                add(Triple("fix", Icons.Outlined.Tune, S.justCorrection))
            }
            // equal option cards, two per row
            options.chunked(2).forEach { row ->
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.padding(bottom = 10.dp)) {
                    row.forEach { (k, ic, label) -> ChoiceCard(ic, label, kind == k, Modifier.weight(1f)) { kind = k } }
                    if (row.size == 1) Spacer(Modifier.weight(1f))
                }
            }
            when (kind) {
                "in", "income" -> PField(title, { title = it }, S.whatFor)
                "spend" -> {
                    PField(title, { title = it; cat = ExpenseParser.categorize(it) }, S.whatFor)
                    FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp), modifier = Modifier.padding(bottom = 10.dp)) {
                        Category.entries.forEach { c -> PChip(S.categoryName(c), c == cat) { cat = c } }
                    }
                }
                "move" -> { Text(if (inbound) S.fromWallet else S.toWallet, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.padding(bottom = 8.dp)); WalletChips(other) { other = it } }
            }
            Spacer(Modifier.height(10.dp))
            PButton(S.save, enabled = kind != "move" || other != g.wallet) {
                val time = g.time - 1
                val src = "fixed"
                when (kind) {
                    "fix" -> { val i = Money.adjusts.indexOfFirst { it.id == g.id }; if (i >= 0) Money.adjusts[i] = g.copy(pending = false, note = S.balanceFixed); Money.save() }
                    else -> {
                        Money.deleteAdjust(g.id)
                        when (kind) {
                            "in", "income" -> { val x = Income(Money.newId(), title.trim().ifBlank { if (kind == "in") S.moneyInWord else S.income }, amount, g.currency, g.wallet, time, g.rateDate, kind = if (kind == "in") "in" else ""); Money.addIncome(x); Money.markSource("i", x.id, src) }
                            "spend" -> { val e = Expense(Store.newId(), title.trim(), amount, cat.key, time, currency = g.currency, rateDate = g.rateDate, wallet = g.wallet); Store.add(e); Money.markSource("e", e.id, src) }
                            "fee" -> { val e = Expense(Store.newId(), S.feeItem(Money.walletName(g.wallet)), amount, "bills", time, note = "#charge", currency = g.currency, rateDate = g.rateDate, wallet = g.wallet); Store.add(e); Money.markSource("e", e.id, src) }
                            "move" -> { val t = Transfer(Money.newId(), if (inbound) other else g.wallet, if (inbound) g.wallet else other, amount, g.currency, time, "", g.rateDate); Money.addTransfer(t, src) }
                        }
                    }
                }
                a.toast(S.saved); ctl.close()
            }
            Spacer(Modifier.height(24.dp))
        }
    }
}

@Composable
private fun ChoiceCard(icon: ImageVector, label: String, selected: Boolean, modifier: Modifier, onClick: () -> Unit) {
    Column(
        modifier.height(80.dp).clip(RoundedCornerShape(18.dp)).background(if (selected) P.accentSoft else P.card)
            .border(if (selected) 1.5.dp else 1.dp, if (selected) P.accent else P.line, RoundedCornerShape(18.dp)).clickable(onClick = onClick).padding(horizontal = 8.dp),
        horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center,
    ) {
        Icon(icon, null, tint = if (selected) P.accent else P.muted, modifier = Modifier.size(22.dp))
        Spacer(Modifier.height(6.dp))
        Text(label, style = MaterialTheme.typography.labelLarge, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis, textAlign = TextAlign.Center)
    }
}

/* ================================================================ wallet statement import: the statement replaces that period */

private class Plan(val keepCount: Int, val removeE: List<Expense>, val removeI: List<Income>, val removeA: List<Adjust>, val add: List<StmtLine>, val from: LocalDate, val to: LocalDate, val closing: Double?)

private fun planFor(w: Wallet, lines: List<StmtLine>): Plan {
    val from = lines.minOf { it.date }; val to = lines.maxOf { it.date }
    val inR = { d: LocalDate -> !d.isBefore(from) && !d.isAfter(to) }
    val exp = Store.expenses.filter { it.wallet.ifBlank { Money.CASH } == w.id && inR(it.date) }.toMutableList()
    val inc = Money.incomes.filter { it.wallet.ifBlank { Money.CASH } == w.id && inR(it.date) }.toMutableList()
    val trIn = Money.transfers.filter { it.to == w.id && inR(dayOf(it.time)) }.toMutableList()
    val trOut = Money.transfers.filter { it.from == w.id && inR(dayOf(it.time)) }.toMutableList()
    val adj = Money.adjusts.filter { it.wallet == w.id && inR(dayOf(it.time)) }
    val add = ArrayList<StmtLine>(); var keep = 0
    // a statement line that matches something already here keeps that entry (its category, transfer, note…)
    lines.forEach { l ->
        val m: Boolean = if (l.credit) {
            inc.firstOrNull { it.date == l.date && abs(it.amount - l.amount) < 0.01 }?.let { inc.remove(it); true }
                ?: trIn.firstOrNull { dayOf(it.time) == l.date && abs(it.amount - l.amount) < 0.01 }?.let { trIn.remove(it); true } ?: false
        } else {
            exp.firstOrNull { it.date == l.date && abs(it.amount - l.amount) < 0.01 }?.let { exp.remove(it); true }
                ?: trOut.firstOrNull { dayOf(it.time) == l.date && abs(it.amount - l.amount) < 0.01 }?.let { trOut.remove(it); true } ?: false
        }
        if (m) keep++ else add += l
    }
    // what's left in that period isn't in the statement: it goes (transfers are kept — they belong to two wallets)
    val closing = lines.lastOrNull { it.balance != null }?.balance
    return Plan(keep, exp, inc, adj, add, from, to, closing)
}

@Composable
fun WalletImportSheet(w: Wallet, a: Actions, onDone: () -> Unit) {
    val ctx = LocalContext.current
    val scope = rememberCoroutineScope()
    var busy by remember { mutableStateOf(false) }
    var error by remember { mutableStateOf<String?>(null) }
    var plan by remember { mutableStateOf<Plan?>(null) }
    val pick = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri: Uri? ->
        if (uri == null) return@rememberLauncherForActivityResult
        busy = true; error = null
        scope.launch {
            try {
                val mime = ctx.contentResolver.getType(uri) ?: ""
                val bytes = withContext(Dispatchers.IO) { ctx.contentResolver.openInputStream(uri)?.use { it.readBytes() } } ?: ByteArray(0)
                var lines = if (mime.contains("pdf")) emptyList() else Statements.parseText(String(bytes))
                if (lines.isEmpty()) {
                    if (!Prefs.hasKey) error = if (mime.contains("pdf")) S.importPdfNeedsKey else S.importNothing
                    else lines = Statements.parseWithAi(bytes, if (mime.contains("pdf")) "application/pdf" else "text/plain")
                }
                lines = lines.sortedBy { it.date }
                if (lines.isNotEmpty()) plan = planFor(w, lines) else if (error == null) error = S.importNothing
            } catch (e: Exception) { error = S.importFailed }
            busy = false
        }
    }
    AppSheet(onDismiss = onDone) { ctl ->
        Column(Modifier.fillMaxWidth().padding(horizontal = 20.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.size(40.dp).clip(RoundedCornerShape(12.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) { Icon(Icons.Outlined.UploadFile, null, tint = P.accent, modifier = Modifier.size(22.dp)) }
                Spacer(Modifier.width(12.dp))
                Column(Modifier.weight(1f)) {
                    Text(S.importStatementTitle, style = MaterialTheme.typography.titleLarge, color = P.text, fontWeight = FontWeight.Bold)
                    Text(S.importStatementSub(Money.walletName(w.id)), style = MaterialTheme.typography.bodySmall, color = P.muted)
                }
            }
            Spacer(Modifier.height(14.dp))
            error?.let { Text(it, style = MaterialTheme.typography.bodySmall, color = P.danger, modifier = Modifier.padding(bottom = 10.dp)) }
            val p = plan
            if (busy) Box(Modifier.fillMaxWidth().height(120.dp), contentAlignment = Alignment.Center) { CircularProgressIndicator(color = P.accent) }
            else if (p == null) {
                Text(S.importStatementHint, style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.padding(bottom = 14.dp))
                PButton(S.importPick) { AppLock.external = true; pick.launch(arrayOf("application/pdf", "text/*", "text/csv", "text/comma-separated-values", "application/vnd.ms-excel", "*/*")) }
            } else {
                Text(S.periodOf(dateFull(p.from), dateFull(p.to)), style = MaterialTheme.typography.titleSmall, color = P.text, fontWeight = FontWeight.SemiBold)
                Spacer(Modifier.height(10.dp))
                // three equal number tiles
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    listOf(Triple(S.planKeep, p.keepCount, GGreen), Triple(S.planAdd, p.add.size, P.accent), Triple(S.planRemove, p.removeE.size + p.removeI.size + p.removeA.size, P.danger)).forEach { (lab, n, col) ->
                        Column(Modifier.weight(1f).height(76.dp).clip(RoundedCornerShape(16.dp)).background(col.copy(alpha = 0.09f)), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center) {
                            Text(digits(n), style = MaterialTheme.typography.titleLarge, color = col, fontWeight = FontWeight.Bold)
                            Text(lab, style = MaterialTheme.typography.labelMedium, color = P.muted, maxLines = 1)
                        }
                    }
                }
                p.closing?.let { Text(S.planClosing(money(it)), style = MaterialTheme.typography.bodySmall, color = P.muted, modifier = Modifier.padding(top = 10.dp)) }
                if (p.removeE.isNotEmpty() || p.removeI.isNotEmpty()) {
                    Text(S.planRemoveList, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.padding(top = 12.dp, bottom = 4.dp))
                    LazyColumn(Modifier.heightIn(max = 160.dp)) {
                        p.removeE.forEach { e -> item { Text("− " + e.item.ifBlank { S.categoryName(Category.of(e.category)) } + " · " + dateShort(e.date) + " · " + money(e.shown), style = MaterialTheme.typography.bodySmall, color = P.text, maxLines = 1) } }
                        p.removeI.forEach { i -> item { Text("+ " + i.title + " · " + dateShort(i.date) + " · " + money(Money.incomeShown(i)), style = MaterialTheme.typography.bodySmall, color = P.text, maxLines = 1) } }
                    }
                }
                Spacer(Modifier.height(14.dp))
                PButton(S.planApply) {
                    val addedE = ArrayList<Long>(); val addedI = ArrayList<Long>()
                    p.removeE.forEach { Store.delete(it.id) }
                    p.removeI.forEach { Money.deleteIncome(it.id) }
                    p.removeA.forEach { Money.deleteAdjust(it.id) }
                    p.add.forEach { l ->
                        val time = millisOf(l.date, LocalTime.NOON)
                        if (l.credit) { val x = Income(Money.newId(), l.desc, l.amount, Prefs.currencyCode, w.id, time, Fx.lockKey(), kind = "in"); Money.addIncome(x); Money.markSource("i", x.id, "statement"); addedI += x.id }
                        else { val e = Expense(Store.newId(), l.desc, l.amount, ExpenseParser.categorize(l.desc).key, time, note = S.importedTag, currency = Prefs.currencyCode, rateDate = Fx.lockKey(), wallet = w.id); Store.add(e); Money.markSource("e", e.id, "statement"); addedE += e.id }
                    }
                    val adjBefore = Money.adjusts.map { it.id }.toSet()
                    p.closing?.let { Money.setBalance(w.id, it, S.balanceFromStatement, "statement") }
                    val newAdj = Money.adjusts.map { it.id }.filter { it !in adjBefore }
                    a.toastUndo(S.planDone(p.add.size, p.removeE.size + p.removeI.size)) {
                        Store.deleteAll(addedE); addedI.forEach { Money.deleteIncome(it) }
                        p.removeE.forEach { Store.restore(it) }; p.removeI.forEach { Money.addIncome(it) }; p.removeA.forEach { Money.addAdjust(it) }
                        newAdj.forEach { Money.deleteAdjust(it) }
                    }
                    ctl.close()
                }
            }
            Spacer(Modifier.height(24.dp))
        }
    }
}
