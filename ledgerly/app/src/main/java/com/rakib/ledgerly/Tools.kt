package com.rakib.ledgerly

import android.content.Context
import android.graphics.Paint
import android.graphics.pdf.PdfDocument
import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.core.*
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.Checkbox
import androidx.compose.material3.CheckboxDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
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
import org.json.JSONArray
import org.json.JSONObject
import java.time.Instant
import java.time.LocalDate
import java.time.YearMonth
import java.time.ZoneId
import kotlin.math.abs
import kotlin.math.pow

private val TGreen = Color(0xFF1E9E61)

/* ================================================================ L · loans / EMI */

object Loans {
    fun emi(l: Loan): Double {
        if (l.emiFixed > 0) return l.emiFixed
        if (l.months <= 0) return l.principal
        val r = l.ratePct / 12.0 / 100.0
        if (r <= 0) return l.principal / l.months
        val f = (1 + r).pow(l.months)
        return l.principal * r * f / (f - 1)
    }

    class Row(val n: Int, val pay: Double, val interest: Double, val principal: Double, val left: Double)

    fun schedule(l: Loan): List<Row> {
        val e = emi(l); val r = l.ratePct / 12.0 / 100.0
        var bal = l.principal
        return (1..l.months).map { k ->
            val i = bal * r
            val p = minOf(bal, e - i)
            bal = maxOf(0.0, bal - p)
            Row(k, e, i, p, bal)
        }
    }

    fun left(l: Loan): Double = schedule(l).getOrNull(l.paid - 1)?.left ?: l.principal
    fun totalInterest(l: Loan): Double = emi(l) * l.months - l.principal

    /** Pays this month's instalment from the loan's wallet (an expense) and counts it. */
    fun pay(l: Loan): () -> Unit {
        val e = Expense(Store.newId(), S.emiItem(l.name), emi(l), "bills", System.currentTimeMillis(), currency = Prefs.currencyCode, rateDate = Fx.lockKey(), wallet = l.wallet)
        Store.add(e)
        Money.upsertLoan(l.copy(paid = minOf(l.months, l.paid + 1)))
        return { Store.delete(e.id); Money.loans.firstOrNull { it.id == l.id }?.let { Money.upsertLoan(it.copy(paid = maxOf(0, it.paid - 1))) } }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun LoansScreen(a: Actions) {
    var edit by remember { mutableStateOf<Loan?>(null) }
    var adding by remember { mutableStateOf(false) }
    var open by remember { mutableStateOf<Long?>(null) }
    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.loansTitle, a.back)
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(16.dp)) {
            item {
                val active = Money.loans.filter { it.paid < it.months }
                if (active.isNotEmpty()) {
                    Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(24.dp)).background(Brush.linearGradient(listOf(P.hero, P.heroEnd))).padding(18.dp)) {
                        Column(Modifier.weight(1f)) {
                            Text(S.loanLeftTotal, style = MaterialTheme.typography.labelLarge, color = P.heroMuted)
                            Text(money(active.sumOf { Loans.left(it) }), style = MaterialTheme.typography.headlineSmall, color = P.heroText, fontWeight = FontWeight.Bold)
                        }
                        Column(horizontalAlignment = Alignment.End) {
                            Text(S.emiMonthly, style = MaterialTheme.typography.labelLarge, color = P.heroMuted)
                            Text(money(active.sumOf { Loans.emi(it) }), style = MaterialTheme.typography.titleMedium, color = P.heroText, fontWeight = FontWeight.Bold)
                        }
                    }
                    Spacer(Modifier.height(14.dp))
                }
            }
            if (Money.loans.isEmpty()) item {
                PCard {
                    Column(Modifier.padding(20.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                        Icon(Icons.Outlined.AccountBalance, null, tint = P.accent, modifier = Modifier.size(36.dp))
                        Spacer(Modifier.height(8.dp))
                        Text(S.loansEmpty, style = MaterialTheme.typography.bodyMedium, color = P.muted, textAlign = TextAlign.Center)
                    }
                }
                Spacer(Modifier.height(12.dp))
            }
            Money.loans.forEach { l ->
                item(key = l.id) {
                    val k = if (l.months > 0) l.paid.toFloat() / l.months else 0f
                    PCard(Modifier.padding(bottom = 10.dp).clickable { open = l.id }) {
                        Column(Modifier.padding(14.dp)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Column(Modifier.weight(1f)) {
                                    Text(l.name, style = MaterialTheme.typography.titleMedium, color = P.text, fontWeight = FontWeight.SemiBold)
                                    Text(S.loanSub(money(Loans.emi(l)), l.day, l.paid, l.months), style = MaterialTheme.typography.labelMedium, color = P.muted)
                                }
                                Text(money(Loans.left(l)), style = MaterialTheme.typography.titleMedium, color = if (l.paid >= l.months) TGreen else P.text, fontWeight = FontWeight.Bold)
                            }
                            Spacer(Modifier.height(10.dp))
                            Progress(k, if (l.paid >= l.months) TGreen else P.accent)
                        }
                    }
                }
            }
            item { PButton("+ " + S.addLoan) { edit = null; adding = true } }
        }
    }
    if (adding) LoanSheet(edit, a) { adding = false }
    open?.let { id ->
        val l = Money.loans.firstOrNull { it.id == id }
        if (l == null) open = null else LoanDetail(l, a, onEdit = { open = null; edit = l; adding = true }) { open = null }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun LoanSheet(l: Loan?, a: Actions, onDone: () -> Unit) {
    var name by remember { mutableStateOf(l?.name ?: "") }
    var principal by remember { mutableStateOf(l?.principal?.let { plainAmount(it) } ?: "") }
    var rate by remember { mutableStateOf(l?.ratePct?.let { plainAmount(it) } ?: "") }
    var months by remember { mutableStateOf(l?.months?.toString() ?: "12") }
    var day by remember { mutableStateOf(l?.day?.toString() ?: LocalDate.now().dayOfMonth.toString()) }
    var paid by remember { mutableStateOf(l?.paid?.toString() ?: "0") }
    var emi by remember { mutableStateOf(l?.emiFixed?.takeIf { it > 0 }?.let { plainAmount(it) } ?: "") }
    var wallet by remember { mutableStateOf(l?.wallet ?: Money.CASH) }
    val p = amountOf(principal); val m = months.toIntOrNull()
    AppSheet(onDismiss = onDone) { ctl ->
        Column(Modifier.fillMaxWidth().verticalScroll(rememberScrollState()).padding(horizontal = 20.dp)) {
            Text(if (l == null) S.addLoan else l.name, style = MaterialTheme.typography.titleLarge, color = P.text, fontWeight = FontWeight.Bold)
            Spacer(Modifier.height(14.dp))
            PField(name, { name = it }, S.loanName)
            PField(principal, { principal = it }, S.loanPrincipal, number = true)
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                PField(rate, { rate = it }, S.loanRate, number = true, modifier = Modifier.weight(1f).padding(bottom = 10.dp))
                PField(months, { months = it.filter { c -> c.isDigit() } }, S.loanMonths, number = true, modifier = Modifier.weight(1f).padding(bottom = 10.dp))
            }
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                PField(day, { day = it.filter { c -> c.isDigit() } }, S.loanDay, number = true, modifier = Modifier.weight(1f).padding(bottom = 10.dp))
                PField(paid, { paid = it.filter { c -> c.isDigit() } }, S.loanPaid, number = true, modifier = Modifier.weight(1f).padding(bottom = 10.dp))
            }
            PField(emi, { emi = it }, S.loanEmiFixed, number = true)
            if (p != null && m != null && m > 0) {
                val preview = Loan(0, "", p, rate.toDoubleOrNull() ?: 0.0, m, "", emiFixed = amountOf(emi) ?: 0.0)
                Text(S.loanPreview(money(Loans.emi(preview)), money(maxOf(0.0, Loans.totalInterest(preview)))), style = MaterialTheme.typography.bodySmall, color = P.accent, modifier = Modifier.padding(bottom = 12.dp))
            }
            Text(S.walletLabel, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.padding(bottom = 8.dp))
            WalletChips(wallet) { wallet = it }
            Spacer(Modifier.height(16.dp))
            PButton(S.save, enabled = name.isNotBlank() && p != null && m != null && m > 0) {
                Money.upsertLoan(Loan(l?.id ?: Money.newId(), name.trim(), p!!, rate.toDoubleOrNull() ?: 0.0, m!!, l?.start ?: LocalDate.now().toString(),
                    (paid.toIntOrNull() ?: 0).coerceIn(0, m), wallet, (day.toIntOrNull() ?: 1).coerceIn(1, 31), amountOf(emi) ?: 0.0))
                ctl.close()
            }
            if (l != null) {
                Spacer(Modifier.height(8.dp))
                Text(S.delete, style = MaterialTheme.typography.labelLarge, color = P.danger, textAlign = TextAlign.Center,
                    modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).clickable { Money.deleteLoan(l.id); a.toastUndo(S.deleted) { Money.upsertLoan(l) }; ctl.close() }.padding(12.dp))
            }
            Spacer(Modifier.height(24.dp))
        }
    }
}

@Composable
private fun LoanDetail(l: Loan, a: Actions, onEdit: () -> Unit, onDone: () -> Unit) {
    AppSheet(onDismiss = onDone) { ctl ->
        Column(Modifier.fillMaxWidth().padding(horizontal = 20.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(l.name, style = MaterialTheme.typography.titleLarge, color = P.text, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
                Text(S.edit, style = MaterialTheme.typography.labelLarge, color = P.accent, modifier = Modifier.clip(RoundedCornerShape(10.dp)).clickable { ctl.close(); onEdit() }.padding(8.dp))
            }
            Text(S.loanDetailSub(money(l.principal), plainAmount(l.ratePct), l.months), style = MaterialTheme.typography.bodySmall, color = P.muted)
            Spacer(Modifier.height(12.dp))
            if (l.paid < l.months) PButton(S.payEmi(money(Loans.emi(l)))) {
                val undo = Loans.pay(l); a.toastUndo(S.emiPaid(l.paid + 1, l.months), undo); ctl.close()
            } else Text(S.loanDone, style = MaterialTheme.typography.titleSmall, color = TGreen, fontWeight = FontWeight.SemiBold)
            Spacer(Modifier.height(14.dp))
            Row(Modifier.padding(horizontal = 4.dp)) {
                listOf(S.emiNo, S.emiPrincipal, S.emiInterest, S.emiLeft).forEachIndexed { i, h ->
                    Text(h, style = MaterialTheme.typography.labelMedium, color = P.muted, modifier = Modifier.weight(if (i == 0) 0.6f else 1f), textAlign = if (i == 0) TextAlign.Start else TextAlign.End)
                }
            }
            LazyColumn(Modifier.heightIn(max = 420.dp)) {
                Loans.schedule(l).forEach { r ->
                    item {
                        val done = r.n <= l.paid
                        Row(Modifier.fillMaxWidth().padding(horizontal = 4.dp, vertical = 6.dp).alpha(if (done) 0.5f else 1f)) {
                            Text(digits(r.n) + if (done) " ✓" else "", style = MaterialTheme.typography.bodySmall, color = P.text, modifier = Modifier.weight(0.6f))
                            Text(money(r.principal), style = MaterialTheme.typography.bodySmall, color = P.text, modifier = Modifier.weight(1f), textAlign = TextAlign.End)
                            Text(money(r.interest), style = MaterialTheme.typography.bodySmall, color = P.muted, modifier = Modifier.weight(1f), textAlign = TextAlign.End)
                            Text(money(r.left), style = MaterialTheme.typography.bodySmall, color = P.text, modifier = Modifier.weight(1f), textAlign = TextAlign.End)
                        }
                    }
                }
            }
            Spacer(Modifier.height(20.dp))
        }
    }
}

/* ================================================================ T · zakat */

@Composable
fun ZakatScreen(a: Actions) {
    val cash = Money.wallets.sumOf { maxOf(0.0, Money.balance(it.id)) }
    val owedToMe = Money.debts.filter { !it.settled && it.theyOwe }.sumOf { it.amount }
    val iOwe = Money.debts.filter { !it.settled && !it.theyOwe }.sumOf { it.amount } +
        Money.loans.filter { it.paid < it.months }.sumOf { l -> Loans.emi(l) * minOf(12, l.months - l.paid) }
    var gold by remember { mutableStateOf("") }
    var silver by remember { mutableStateOf("") }
    var invest by remember { mutableStateOf("") }
    var stock by remember { mutableStateOf("") }
    var nisab by remember { mutableStateOf(PlusPrefs.nisab.takeIf { it > 0 }?.let { plainAmount(it) } ?: "") }
    val assets = cash + owedToMe + (amountOf(gold) ?: 0.0) + (amountOf(silver) ?: 0.0) + (amountOf(invest) ?: 0.0) + (amountOf(stock) ?: 0.0)
    val net = assets - iOwe
    val nis = amountOf(nisab)
    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.zakatTitle, a.back)
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(16.dp)) {
            PCard {
                PLine(S.zakatCash, money(cash), sub = S.zakatAuto)
                Divider(16.dp)
                PLine(S.zakatOwedToMe, money(owedToMe), sub = S.zakatAuto)
                Divider(16.dp)
                PLine(S.zakatDebts, "−" + money(iOwe), sub = S.zakatDebtsSub)
            }
            Spacer(Modifier.height(14.dp))
            PField(gold, { gold = it }, S.zakatGold, number = true)
            PField(silver, { silver = it }, S.zakatSilver, number = true)
            PField(invest, { invest = it }, S.zakatInvest, number = true)
            PField(stock, { stock = it }, S.zakatStock, number = true)
            PField(nisab, { nisab = it; amountOf(it)?.let { v -> PlusPrefs.updateNisab(v) } }, S.zakatNisab, number = true)
            Text(S.zakatNisabHint, style = MaterialTheme.typography.bodySmall, color = P.muted, modifier = Modifier.padding(bottom = 14.dp))
            Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(24.dp)).background(Brush.linearGradient(listOf(TGreen, TGreen.copy(alpha = 0.8f)))).padding(18.dp)) {
                Text(S.zakatNet, style = MaterialTheme.typography.labelLarge, color = Color.White.copy(alpha = 0.8f))
                Text(money(net), style = MaterialTheme.typography.titleLarge, color = Color.White, fontWeight = FontWeight.Bold)
                Spacer(Modifier.height(10.dp))
                Text(S.zakatDue, style = MaterialTheme.typography.labelLarge, color = Color.White.copy(alpha = 0.8f))
                when {
                    nis == null -> Text(S.zakatNeedNisab, style = MaterialTheme.typography.bodyMedium, color = Color.White)
                    net < nis -> Text(S.zakatBelow, style = MaterialTheme.typography.bodyMedium, color = Color.White)
                    else -> Text(money(net * 0.025), style = MaterialTheme.typography.headlineMedium, color = Color.White, fontWeight = FontWeight.Bold)
                }
            }
            Spacer(Modifier.height(12.dp))
            Text(S.zakatNote, style = MaterialTheme.typography.bodySmall, color = P.muted)
            Spacer(Modifier.height(24.dp))
        }
    }
}

/* ================================================================ Z · zero-based budget */

@Composable
fun ZeroBudgetScreen(today: LocalDate, a: Actions) {
    val ym = YearMonth.from(today)
    val got = Money.incomeIn(ym)
    val expected = Money.bills.filter { it.active && it.income }.sumOf { it.amount }
    val income = maxOf(got, expected)
    val values = remember { mutableStateMapOf<String, String>().apply { Category.entries.forEach { c -> Money.budgets[c.key]?.let { put(c.key, plainAmount(it)) } } } }
    val assigned = Category.entries.sumOf { amountOf(values[it.key] ?: "") ?: 0.0 }
    val left = income - assigned
    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.zeroTitle, a.back)
        Column(Modifier.fillMaxWidth().padding(horizontal = 16.dp)) {
            val ok = abs(left) < 0.5 && income > 0
            Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(22.dp)).background(if (ok) TGreen else if (left < 0) P.danger else P.hero).padding(16.dp)) {
                Text(S.zeroIncome(money(income)), style = MaterialTheme.typography.labelLarge, color = Color.White.copy(alpha = 0.85f))
                Text(if (ok) S.zeroDone else if (left < 0) S.zeroOver(money(-left)) else S.zeroLeft(money(left)),
                    style = MaterialTheme.typography.titleLarge, color = Color.White, fontWeight = FontWeight.Bold)
            }
            Text(S.zeroHint, style = MaterialTheme.typography.bodySmall, color = P.muted, modifier = Modifier.padding(vertical = 10.dp))
        }
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(start = 16.dp, end = 16.dp, bottom = 24.dp)) {
            Category.entries.forEach { c ->
                item(key = c.key) {
                    val spent = Money.spentIn(ym, c.key)
                    Row(Modifier.fillMaxWidth().padding(bottom = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                        Box(Modifier.size(38.dp).clip(RoundedCornerShape(12.dp)).background(c.color().copy(alpha = 0.13f)), contentAlignment = Alignment.Center) {
                            Icon(c.icon(), null, tint = c.color(), modifier = Modifier.size(20.dp))
                        }
                        Spacer(Modifier.width(10.dp))
                        Column(Modifier.weight(1f)) {
                            Text(S.categoryName(c), style = MaterialTheme.typography.bodyLarge, color = P.text, maxLines = 1)
                            Text(S.spentSoFar(money(spent)), style = MaterialTheme.typography.labelMedium, color = P.muted)
                        }
                        PField(values[c.key] ?: "", { values[c.key] = it }, Prefs.currency, number = true, modifier = Modifier.width(120.dp))
                    }
                }
            }
            item {
                Spacer(Modifier.height(8.dp))
                PButton(S.save) {
                    Category.entries.forEach { c -> Money.setBudget(c.key, amountOf(values[c.key] ?: "")) }
                    if (assigned > 0) Money.setBudget("all", assigned)
                    a.toast(S.saved); a.back()
                }
            }
        }
    }
}

/* ================================================================ C · category rules */

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun RulesScreen(a: Actions) {
    var word by remember { mutableStateOf("") }
    var cat by remember { mutableStateOf(Category.FOOD) }
    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.rulesTitle, a.back)
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(16.dp)) {
            item {
                Text(S.rulesHint, style = MaterialTheme.typography.bodySmall, color = P.muted, modifier = Modifier.padding(bottom = 12.dp))
                PCard {
                    Column(Modifier.padding(14.dp)) {
                        PField(word, { word = it }, S.ruleWord)
                        FlowRow(horizontalArrangement = Arrangement.spacedBy(6.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                            Category.entries.forEach { c -> PChip(S.categoryName(c), c == cat) { cat = c } }
                        }
                        Spacer(Modifier.height(12.dp))
                        PButton(S.add, enabled = word.trim().length >= 2) { Money.learnRule(word, cat.key); word = "" }
                    }
                }
                Spacer(Modifier.height(14.dp))
            }
            val list = Money.rules.entries.sortedBy { it.key }
            if (list.isEmpty()) item { Text(S.rulesEmpty, style = MaterialTheme.typography.bodyMedium, color = P.muted) }
            list.forEach { (k, v) ->
                item(key = k) {
                    val c = Category.of(v)
                    Row(Modifier.fillMaxWidth().padding(bottom = 8.dp).clip(RoundedCornerShape(16.dp)).background(P.card).padding(horizontal = 14.dp, vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
                        Text("“$k”", style = MaterialTheme.typography.bodyLarge, color = P.text, modifier = Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Icon(c.icon(), null, tint = c.color(), modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(6.dp))
                        Text(S.categoryName(c), style = MaterialTheme.typography.labelLarge, color = P.muted)
                        Box(Modifier.padding(start = 6.dp).size(32.dp).clip(CircleShape).clickable { Money.deleteRule(k); a.toastUndo(S.deleted) { Money.learnRule(k, v) } }, contentAlignment = Alignment.Center) {
                            Icon(Icons.Outlined.DeleteOutline, null, tint = P.faint, modifier = Modifier.size(18.dp))
                        }
                    }
                }
            }
        }
    }
}

/* ================================================================ N · badges */

class Badge(val key: String, val icon: ImageVector, val title: String, val desc: String, val earned: Boolean, val progress: String = "")

object Badges {
    private fun longestStreak(days: Set<LocalDate>): Int {
        var best = 0
        days.forEach { d -> if (d.minusDays(1) !in days) { var n = 1; var x = d; while (x.plusDays(1) in days) { n++; x = x.plusDays(1) }; best = maxOf(best, n) } }
        return best
    }

    fun all(): List<Badge> {
        val n = Store.expenses.size
        val streak = longestStreak(Store.expenses.map { it.date }.toSet())
        val noSpend = Money.noSpendDays.size
        val months = Store.expenses.map { YearMonth.from(it.date) }.distinct().filter { it < YearMonth.now() }
        val budgetKept = Money.budgets["all"]?.let { lim -> months.any { m -> val s = Money.spentIn(m); s > 0 && s <= lim } } ?: false
        val saver = (Money.incomes.map { YearMonth.from(it.date) }.distinct()).any { m -> val i = Money.incomeIn(m); i > 0 && Money.spentIn(m) <= i * 0.8 }
        val voice = Money.sources.values.count { it == "voice" }
        val goal = Money.goals.any { it.target > 0 && Money.goalSaved(it) >= it.target }
        val debtFree = Money.debts.isNotEmpty() && Money.debts.none { !it.settled && !it.theyOwe }
        val loanDone = Money.loans.any { it.paid >= it.months }
        return listOf(
            Badge("first", Icons.Outlined.Flag, S.bFirst, S.bFirstD, n >= 1),
            Badge("e100", Icons.Outlined.Receipt, S.bHundred, S.bHundredD, n >= 100, "${digits(minOf(n, 100))}/${digits(100)}"),
            Badge("s7", Icons.Outlined.LocalFireDepartment, S.bStreak7, S.bStreak7D, streak >= 7, "${digits(minOf(streak, 7))}/${digits(7)}"),
            Badge("s30", Icons.Outlined.Whatshot, S.bStreak30, S.bStreak30D, streak >= 30, "${digits(minOf(streak, 30))}/${digits(30)}"),
            Badge("ns3", Icons.Outlined.Savings, S.bNoSpend3, S.bNoSpend3D, noSpend >= 3, "${digits(minOf(noSpend, 3))}/${digits(3)}"),
            Badge("ns7", Icons.Outlined.Spa, S.bNoSpend7, S.bNoSpend7D, noSpend >= 7, "${digits(minOf(noSpend, 7))}/${digits(7)}"),
            Badge("budget", Icons.Outlined.TaskAlt, S.bBudget, S.bBudgetD, budgetKept),
            Badge("saver", Icons.Outlined.TrendingUp, S.bSaver, S.bSaverD, saver),
            Badge("goal", Icons.Outlined.EmojiEvents, S.bGoal, S.bGoalD, goal),
            Badge("debtfree", Icons.Outlined.Handshake, S.bDebtFree, S.bDebtFreeD, debtFree),
            Badge("voice", Icons.Outlined.Mic, S.bVoice, S.bVoiceD, voice >= 10, "${digits(minOf(voice, 10))}/${digits(10)}"),
            Badge("loan", Icons.Outlined.AccountBalance, S.bLoan, S.bLoanD, loanDone),
        )
    }
}

@Composable
fun BadgesScreen(a: Actions) {
    val list = remember { Badges.all() }
    val fresh = remember { list.filter { it.earned && it.key !in PlusPrefs.seenBadges }.map { it.key }.toSet() }
    LaunchedEffect(Unit) { if (fresh.isNotEmpty()) PlusPrefs.markSeen(fresh) }
    Box(Modifier.fillMaxSize()) {
        Column(Modifier.fillMaxSize()) {
            SubTopBar(S.badgesTitle, a.back)
            Text(S.badgesCount(list.count { it.earned }, list.size), style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.padding(horizontal = 20.dp))
            LazyColumn(contentPadding = PaddingValues(16.dp)) {
                list.chunked(2).forEach { row ->
                    item {
                        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.padding(bottom = 10.dp)) {
                            row.forEach { b ->
                                val isNew = b.key in fresh
                                val pulse by rememberInfiniteTransition(label = "b").animateFloat(1f, if (isNew) 1.08f else 1f, infiniteRepeatable(tween(700), RepeatMode.Reverse), label = "p")
                                Column(
                                    Modifier.weight(1f).scale(pulse).clip(RoundedCornerShape(20.dp)).background(if (b.earned) P.accentSoft else P.card)
                                        .border(1.dp, if (isNew) P.accent else P.line, RoundedCornerShape(20.dp)).padding(14.dp),
                                    horizontalAlignment = Alignment.CenterHorizontally,
                                ) {
                                    Box(Modifier.size(52.dp).clip(CircleShape).background(if (b.earned) P.accent else P.line), contentAlignment = Alignment.Center) {
                                        Icon(b.icon, null, tint = if (b.earned) P.onAccent else P.faint, modifier = Modifier.size(26.dp))
                                    }
                                    Spacer(Modifier.height(8.dp))
                                    Text(b.title, style = MaterialTheme.typography.titleSmall, color = if (b.earned) P.text else P.muted, fontWeight = FontWeight.SemiBold, textAlign = TextAlign.Center)
                                    Text(b.desc, style = MaterialTheme.typography.labelMedium, color = P.muted, textAlign = TextAlign.Center, maxLines = 2)
                                    if (!b.earned && b.progress.isNotBlank()) Text(b.progress, style = MaterialTheme.typography.labelMedium, color = P.accent, modifier = Modifier.padding(top = 4.dp))
                                    if (isNew) Text(S.newWord, style = MaterialTheme.typography.labelSmall, color = P.onAccent, modifier = Modifier.padding(top = 6.dp).clip(RoundedCornerShape(8.dp)).background(P.accent).padding(horizontal = 8.dp, vertical = 2.dp))
                                }
                            }
                            if (row.size == 1) Spacer(Modifier.weight(1f))
                        }
                    }
                }
            }
        }
        if (fresh.isNotEmpty()) Confetti()
    }
}

/** A short burst of falling paper, for a newly earned badge. */
@Composable
fun Confetti() {
    val t = remember { Animatable(0f) }
    LaunchedEffect(Unit) { t.animateTo(1f, tween(2600, easing = LinearEasing)) }
    if (t.value >= 1f) return
    val bits = remember { List(70) { Triple(Math.random().toFloat(), Math.random().toFloat(), (Math.random() * 6).toInt()) } }
    val colors = listOf(Color(0xFFE0A100), Color(0xFF1E9E61), Color(0xFF2F6FDE), Color(0xFFD6336C), Color(0xFF7C3AED), Color(0xFFE0782A))
    Canvas(Modifier.fillMaxSize()) {
        bits.forEach { (x, d, c) ->
            val p = (t.value * (0.8f + d * 0.6f)).coerceAtMost(1.2f)
            val y = -40f + p * (size.height + 80f)
            val sway = kotlin.math.sin((p * 8 + x * 10).toDouble()).toFloat() * 30f
            drawRect(colors[c].copy(alpha = (1f - t.value).coerceIn(0f, 1f)), Offset(x * size.width + sway, y), Size(14f, 22f))
        }
    }
}

/* ================================================================ Y · year review */

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun YearReviewScreen(today: LocalDate, a: Actions) {
    val years = remember { (Store.expenses.map { it.date.year } + today.year).distinct().sortedDescending() }
    var year by remember { mutableIntStateOf(years.first()) }
    val list = Store.expenses.filter { it.date.year == year }
    val total = list.sumOf { it.shown }
    val income = Money.incomes.filter { it.isIncome && it.date.year == year }.sumOf { Money.incomeShown(it) }
    val byCat = list.byCategory().map { java.util.AbstractMap.SimpleEntry(it.first.key, it.second) }
    val biggest = list.maxByOrNull { it.shown }
    val byMonth = list.groupBy { YearMonth.from(it.date) }.mapValues { (_, v) -> v.sumOf { it.shown } }
    val topMonth = byMonth.maxByOrNull { it.value }
    val days = list.map { it.date }.toSet()
    val activeMonths = maxOf(1, byMonth.size)
    val pages = 6
    val pager = rememberPagerState { pages }
    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.yearTitle, a.back)
        Row(Modifier.padding(horizontal = 16.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            years.take(4).forEach { y -> PChip(digits(y), y == year) { year = y } }
        }
        Spacer(Modifier.height(12.dp))
        if (list.isEmpty()) {
            Text(S.yearEmpty, style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.padding(20.dp))
            return@Column
        }
        HorizontalPager(pager, Modifier.weight(1f), contentPadding = PaddingValues(horizontal = 24.dp), pageSpacing = 12.dp) { page ->
            val colors = listOf(listOf(P.hero, P.heroEnd), listOf(Color(0xFF7C3AED), Color(0xFFB794F4)), listOf(Color(0xFFE0782A), Color(0xFFF6AD55)),
                listOf(Color(0xFF0E9AA7), Color(0xFF4FD1C5)), listOf(Color(0xFF1E9E61), Color(0xFF68D391)), listOf(Color(0xFFD6336C), Color(0xFFF687B3)))[page]
            val shown = pager.currentPage == page
            val k by animateFloatAsState(if (shown) 1f else 0f, tween(600), label = "k")
            Column(
                Modifier.fillMaxSize().clip(RoundedCornerShape(30.dp)).background(Brush.linearGradient(colors)).padding(26.dp),
                verticalArrangement = Arrangement.Center,
            ) {
                @Composable fun Small(t: String) = Text(t, style = MaterialTheme.typography.titleMedium, color = Color.White.copy(alpha = 0.85f), modifier = Modifier.alpha(k))
                @Composable fun Big(t: String) = Text(t, style = MaterialTheme.typography.displaySmall, color = Color.White, fontWeight = FontWeight.Bold, modifier = Modifier.alpha(k).scale(0.85f + 0.15f * k))
                when (page) {
                    0 -> { Small(S.yearHello(digits(year))); Spacer(Modifier.height(10.dp)); Big(digits(list.size)); Small(S.yearEntries(days.size)) }
                    1 -> { Small(S.yearSpent); Spacer(Modifier.height(10.dp)); Big(money(total * k)); Small(S.yearAvg(money(total / activeMonths))) }
                    2 -> {
                        val top = byCat.firstOrNull()
                        Small(S.yearTopCat); Spacer(Modifier.height(10.dp))
                        if (top != null) {
                            val c = Category.of(top.key)
                            Icon(c.icon(), null, tint = Color.White, modifier = Modifier.size(48.dp).alpha(k))
                            Big(S.categoryName(c))
                            Small(money(top.value) + " · " + digits(((top.value / total) * 100).toInt()) + "%")
                            byCat.drop(1).take(3).forEach { e -> Text(S.categoryName(Category.of(e.key)) + "  " + money(e.value), style = MaterialTheme.typography.bodyLarge, color = Color.White.copy(alpha = 0.85f), modifier = Modifier.alpha(k).padding(top = 6.dp)) }
                        }
                    }
                    3 -> {
                        Small(S.yearBiggest); Spacer(Modifier.height(10.dp))
                        if (biggest != null) { Big(money(biggest.shown)); Small(biggest.item.ifBlank { S.categoryName(Category.of(biggest.category)) } + " · " + dateFull(biggest.date)) }
                        topMonth?.let { Spacer(Modifier.height(18.dp)); Small(S.yearTopMonth(monthTitle(it.key), money(it.value))) }
                    }
                    4 -> {
                        Small(S.yearIncome); Spacer(Modifier.height(10.dp)); Big(money(income * k))
                        if (income > 0) Small(S.yearSaved(money(income - total), digits((((income - total) / income) * 100).toInt().coerceAtLeast(-999))))
                    }
                    else -> {
                        Small(S.yearDone(digits(year))); Spacer(Modifier.height(10.dp))
                        Text(S.yearSummary(money(total), digits(list.size), byCat.firstOrNull()?.let { S.categoryName(Category.of(it.key)) } ?: "-"), style = MaterialTheme.typography.titleLarge, color = Color.White, fontWeight = FontWeight.SemiBold, modifier = Modifier.alpha(k))
                        Spacer(Modifier.height(10.dp))
                        Small(S.yearBadges(Badges.all().count { it.earned }))
                    }
                }
            }
        }
        Row(Modifier.fillMaxWidth().padding(16.dp), horizontalArrangement = Arrangement.Center) {
            repeat(pages) { i -> Box(Modifier.padding(3.dp).height(6.dp).width(if (i == pager.currentPage) 18.dp else 6.dp).clip(RoundedCornerShape(3.dp)).background(if (i == pager.currentPage) P.accent else P.line)) }
        }
    }
}

/* ================================================================ A · AI monthly report */

@Composable
fun AiMonthScreen(today: LocalDate, a: Actions) {
    val ctx = LocalContext.current
    val scope = rememberCoroutineScope()
    var ym by remember { mutableStateOf(YearMonth.from(today)) }
    var busy by remember { mutableStateOf(false) }
    var error by remember { mutableStateOf<String?>(null) }
    val prev = ym.minusMonths(1)
    val spent = Money.spentIn(ym); val before = Money.spentIn(prev)
    val cats = Category.entries.map { it to Money.spentIn(ym, it.key) }.filter { it.second > 0 }.sortedByDescending { it.second }
    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.aiMonthTitle, a.back)
        PeriodSwitcher(monthTitle(ym), true, ym < YearMonth.from(today), { ym = ym.minusMonths(1) }, { ym = ym.plusMonths(1) })
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(16.dp)) {
            PCard {
                PLine(S.monthSpent, money(spent), sub = if (before > 0) S.vsLast + " " + (if (spent >= before) "+" else "") + digits(((spent - before) / before * 100).toInt()) + "%" else null)
                Divider(16.dp)
                PLine(S.monthIncome, money(Money.incomeIn(ym)), TGreen)
                cats.take(4).forEach { (c, v) -> Divider(16.dp); PLine(S.categoryName(c), money(v), sub = digits(((v / maxOf(spent, 1.0)) * 100).toInt()) + "%") }
            }
            Spacer(Modifier.height(14.dp))
            val text = Money.aiMonth[ym.toString()]
            if (text != null) PCard { Text(formatReply(text), style = MaterialTheme.typography.bodyMedium, color = P.text, modifier = Modifier.padding(16.dp)) }
            error?.let { Text(it, style = MaterialTheme.typography.bodySmall, color = P.danger, modifier = Modifier.padding(vertical = 8.dp)) }
            Spacer(Modifier.height(12.dp))
            when {
                !Prefs.hasKey -> Text(S.aiNeedsKey, style = MaterialTheme.typography.bodySmall, color = P.muted)
                else -> PButton(if (busy) S.aiWriting else if (text == null) S.aiMake else S.aiRemake, enabled = !busy && spent > 0) {
                    if (!isOnline(ctx)) { error = S.noInternet; return@PButton }
                    busy = true; error = null
                    scope.launch {
                        try {
                            val summary = buildString {
                                append("Month ${ym}: spent ${plainAmount(spent)}, previous month ${plainAmount(before)}, income ${plainAmount(Money.incomeIn(ym))}.\n")
                                append("By category: " + cats.joinToString { it.first.key + "=" + plainAmount(it.second) } + "\n")
                                append("Previous month by category: " + Category.entries.map { it.key to Money.spentIn(prev, it.key) }.filter { it.second > 0 }.joinToString { it.first + "=" + plainAmount(it.second) } + "\n")
                                Money.budgets.takeIf { it.isNotEmpty() }?.let { b -> append("Budgets: " + b.entries.joinToString { it.key + "=" + plainAmount(it.value) } + "\n") }
                                val big = Store.inMonth(ym).sortedByDescending { it.shown }.take(5)
                                append("Biggest: " + big.joinToString { it.item + " " + plainAmount(it.shown) })
                            }
                            val q = "Write my monthly money report for $ym from these numbers. Sections with short bullets: 1) the month in one line, " +
                                "2) compared with last month, 3) top 3 categories, 4) anything unusual, 5) three concrete ways to save next month, 6) one goal for next month. No greeting.\n\n$summary"
                            val r = Gemini.generate(JSONArray().put(Gemini.userText(q)), system = Gemini.assistantSystem(ym.atEndOfMonth()))
                            Money.aiMonth[ym.toString()] = r; Money.save(touch = false)
                        } catch (e: Exception) { error = S.aiFailed }
                        busy = false
                    }
                }
            }
            Spacer(Modifier.height(24.dp))
        }
    }
}

/* ================================================================ P · bank statement import */

class StmtLine(val date: LocalDate, val desc: String, val amount: Double, val credit: Boolean, val balance: Double? = null)

object Statements {
    private val dateRx = listOf(
        Regex("""(\d{4})-(\d{1,2})-(\d{1,2})""") to "ymd",
        Regex("""(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})""") to "dmy",
        Regex("""(\d{1,2})[ -]([A-Za-z]{3})[a-z]*[ -,]*(\d{2,4})""") to "dMy",
    )
    private val months = listOf("jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec")

    private fun dateOf(s: String): LocalDate? {
        for ((rx, f) in dateRx) {
            val m = rx.find(s) ?: continue
            val g = m.groupValues
            return runCatching {
                when (f) {
                    "ymd" -> LocalDate.of(g[1].toInt(), g[2].toInt(), g[3].toInt())
                    "dmy" -> LocalDate.of(g[3].toInt(), g[2].toInt(), g[1].toInt())
                    else -> { val mo = months.indexOf(g[2].lowercase().take(3)) + 1; var y = g[3].toInt(); if (y < 100) y += 2000; LocalDate.of(y, mo, g[1].toInt()) }
                }
            }.getOrNull() ?: continue
        }
        return null
    }

    private fun splitCsv(line: String): List<String> {
        val sep = if (line.count { it == ';' } > line.count { it == ',' }) ';' else if ('\t' in line) '\t' else ','
        val out = ArrayList<String>(); val sb = StringBuilder(); var q = false
        for (c in line) { when { c == '"' -> q = !q; c == sep && !q -> { out += sb.toString().trim(); sb.clear() }; else -> sb.append(c) } }
        out += sb.toString().trim(); return out
    }

    private fun numOf(s: String): Double? {
        val t = ExpenseParser.normalize(s).replace(",", "").replace(Regex("[^0-9.()-]"), "")
        if (t.isBlank()) return null
        val neg = t.startsWith("-") || (t.startsWith("(") && t.endsWith(")"))
        return t.replace(Regex("[()\\-]"), "").toDoubleOrNull()?.let { if (neg) -it else it }
    }

    /** CSV / text statement, offline. Uses debit/credit columns when the header has them. */
    fun parseText(text: String): List<StmtLine> {
        val lines = text.lines().filter { it.isNotBlank() }
        if (lines.isEmpty()) return emptyList()
        val head = splitCsv(lines.first()).map { it.lowercase() }
        val iDebit = head.indexOfFirst { it.contains("debit") || it.contains("withdraw") || it == "dr" }
        val iCredit = head.indexOfFirst { it.contains("credit") || it.contains("deposit") || it == "cr" }
        val iAmount = head.indexOfFirst { it.contains("amount") }
        val iDesc = head.indexOfFirst { it.contains("desc") || it.contains("particular") || it.contains("narration") || it.contains("details") || it.contains("remarks") }
        val iBal = head.indexOfFirst { it.contains("balance") }
        val out = ArrayList<StmtLine>()
        for (raw in lines) {
            val cells = splitCsv(raw)
            val date = cells.firstNotNullOfOrNull { dateOf(it) } ?: continue
            val desc = (if (iDesc >= 0) cells.getOrNull(iDesc) else null)?.takeIf { it.isNotBlank() }
                ?: cells.filter { dateOf(it) == null && numOf(it) == null }.maxByOrNull { it.length } ?: ""
            var amount: Double? = null; var credit = false
            if (iDebit >= 0 || iCredit >= 0) {
                val d = cells.getOrNull(iDebit)?.let { numOf(it) }?.takeIf { it != 0.0 }
                val c = cells.getOrNull(iCredit)?.let { numOf(it) }?.takeIf { it != 0.0 }
                if (c != null) { amount = abs(c); credit = true } else if (d != null) amount = abs(d)
            } else {
                val v = (if (iAmount >= 0) cells.getOrNull(iAmount)?.let { numOf(it) } else null)
                    ?: cells.withIndex().filter { it.index != iBal && dateOf(it.value) == null }.mapNotNull { numOf(it.value) }.firstOrNull { it != 0.0 }
                if (v != null) { amount = abs(v); credit = v > 0 && (raw.contains(" cr", true) || raw.contains("credit", true) || raw.contains("deposit", true)) || (v > 0 && iAmount >= 0 && raw.contains("+")) }
                if (v != null && v < 0) credit = false
            }
            if (amount == null || amount <= 0) continue
            out += StmtLine(date, desc.take(60), amount, credit, if (iBal >= 0) cells.getOrNull(iBal)?.let { numOf(it) } else null)
        }
        return out
    }

    /** PDF (or anything the offline reader couldn't use) → Gemini. */
    suspend fun parseWithAi(bytes: ByteArray, mime: String): List<StmtLine> {
        val b64 = withContext(Dispatchers.IO) { android.util.Base64.encodeToString(bytes, android.util.Base64.NO_WRAP) }
        val rules = "You read a bank or mobile-banking statement. Return ONLY JSON {\"items\":[{\"date\":\"yyyy-MM-dd\",\"desc\":\"short description\",\"amount\":number,\"type\":\"debit|credit\",\"balance\":number or null}]}. " +
            "One item per transaction line. amount is always positive. Skip opening/closing balance and totals."
        val parts = JSONArray().put(JSONObject().put("inline_data", JSONObject().put("mime_type", mime).put("data", b64))).put(JSONObject().put("text", "List every transaction in this statement."))
        val raw = Gemini.generate(JSONArray().put(JSONObject().put("role", "user").put("parts", parts)), system = rules, json = true)
        val o = JSONObject(raw.trim().removePrefix("```json").removePrefix("```").removeSuffix("```").trim())
        val a = o.optJSONArray("items") ?: return emptyList()
        return (0 until a.length()).mapNotNull { i ->
            val it = a.getJSONObject(i)
            val d = runCatching { LocalDate.parse(it.optString("date")) }.getOrNull() ?: return@mapNotNull null
            val amt = it.optDouble("amount", 0.0); if (amt <= 0) return@mapNotNull null
            StmtLine(d, it.optString("desc").take(60), amt, it.optString("type").lowercase().startsWith("c"), if (it.isNull("balance")) null else it.optDouble("balance").takeIf { b -> !b.isNaN() })
        }
    }
}

@Composable
fun ImportStatementScreen(a: Actions) {
    val ctx = LocalContext.current
    val scope = rememberCoroutineScope()
    var lines by remember { mutableStateOf<List<StmtLine>>(emptyList()) }
    val picked = remember { mutableStateMapOf<Int, Boolean>() }
    var wallet by remember { mutableStateOf(Money.wallets.firstOrNull { it.kind == "bank" }?.id ?: Money.CASH) }
    var busy by remember { mutableStateOf(false) }
    var msg by remember { mutableStateOf<String?>(null) }
    val pick = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri: Uri? ->
        if (uri == null) return@rememberLauncherForActivityResult
        busy = true; msg = null
        scope.launch {
            try {
                val mime = ctx.contentResolver.getType(uri) ?: ""
                val bytes = withContext(Dispatchers.IO) { ctx.contentResolver.openInputStream(uri)?.use { it.readBytes() } } ?: ByteArray(0)
                var out = if (mime.contains("pdf")) emptyList() else Statements.parseText(String(bytes))
                if (out.isEmpty()) {
                    if (!Prefs.hasKey) { msg = if (mime.contains("pdf")) S.importPdfNeedsKey else S.importNothing }
                    else out = Statements.parseWithAi(bytes, if (mime.contains("pdf")) "application/pdf" else "text/plain")
                }
                lines = out.sortedBy { it.date }
                picked.clear()
                // skip ones that are already in the wallet (same day + amount)
                out.forEachIndexed { i, l -> picked[i] = !already(l, wallet) }
                if (out.isEmpty() && msg == null) msg = S.importNothing
            } catch (e: Exception) { msg = S.importFailed }
            busy = false
        }
    }
    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.importTitle, a.back)
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(16.dp)) {
            item {
                Text(S.importHint, style = MaterialTheme.typography.bodySmall, color = P.muted, modifier = Modifier.padding(bottom = 12.dp))
                PButton(if (busy) S.importReading else S.importPick, enabled = !busy) { AppLock.external = true; pick.launch(arrayOf("application/pdf", "text/*", "text/csv", "text/comma-separated-values", "application/vnd.ms-excel", "*/*")) }
                msg?.let { Text(it, style = MaterialTheme.typography.bodySmall, color = P.danger, modifier = Modifier.padding(top = 8.dp)) }
                if (lines.isNotEmpty()) {
                    Spacer(Modifier.height(14.dp))
                    Text(S.importInto, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.padding(bottom = 8.dp))
                    WalletChips(wallet) { wallet = it }
                    Text(S.importFound(lines.size, picked.values.count { it }), style = MaterialTheme.typography.labelLarge, color = P.text, modifier = Modifier.padding(vertical = 8.dp))
                }
            }
            lines.forEachIndexed { i, l ->
                item {
                    Row(Modifier.fillMaxWidth().clickable { picked[i] = !(picked[i] ?: false) }.padding(vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) {
                        Checkbox(picked[i] ?: false, { picked[i] = it }, colors = CheckboxDefaults.colors(checkedColor = P.accent))
                        Column(Modifier.weight(1f)) {
                            Text(l.desc.ifBlank { "—" }, style = MaterialTheme.typography.bodyMedium, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            Text(dateShort(l.date) + (if (already(l, wallet)) " · " + S.seenDup else ""), style = MaterialTheme.typography.labelSmall, color = P.muted)
                        }
                        Text((if (l.credit) "+" else "−") + money(l.amount), style = MaterialTheme.typography.titleSmall, color = if (l.credit) TGreen else P.text, fontWeight = FontWeight.SemiBold)
                    }
                }
            }
            if (lines.isNotEmpty()) item {
                Spacer(Modifier.height(12.dp))
                PButton(S.importDo(picked.values.count { it }), enabled = picked.values.any { it }) {
                    val chosen = lines.filterIndexed { i, _ -> picked[i] == true }
                    val exp = ArrayList<Long>(); val inc = ArrayList<Long>()
                    chosen.forEach { l ->
                        val time = millisOf(l.date, java.time.LocalTime.NOON)
                        if (l.credit) { val x = Income(Money.newId(), l.desc, l.amount, Prefs.currencyCode, wallet, time, Fx.lockKey(), kind = "in"); Money.addIncome(x); inc += x.id }
                        else { val e = Expense(Store.newId(), l.desc, l.amount, ExpenseParser.categorize(l.desc).key, time, note = S.importedTag, currency = Prefs.currencyCode, rateDate = Fx.lockKey(), wallet = wallet); Store.add(e); exp += e.id }
                    }
                    a.toastUndo(S.importedCount(chosen.size)) { Store.deleteAll(exp); inc.forEach { Money.deleteIncome(it) } }
                    a.back()
                }
            }
        }
    }
}

private fun already(l: StmtLine, wallet: String): Boolean =
    if (l.credit) Money.incomes.any { it.wallet == wallet && it.date == l.date && abs(it.amount - l.amount) < 0.01 }
    else Store.expenses.any { it.wallet.ifBlank { Money.CASH } == wallet && it.date == l.date && abs(it.amount - l.amount) < 0.01 }

/* ================================================================ E · wallet statement (CSV / PDF) */

class StmtRow(val time: Long, val text: String, val delta: Double)

object WalletStatement {
    fun rows(walletId: String): List<StmtRow> = buildList {
        Store.expenses.filter { it.wallet.ifBlank { Money.CASH } == walletId }.forEach { add(StmtRow(it.time, it.item.ifBlank { S.categoryName(Category.of(it.category)) }, -it.shown)) }
        Money.incomes.filter { it.wallet.ifBlank { Money.CASH } == walletId }.forEach { add(StmtRow(it.time, it.title.ifBlank { S.income }, Money.incomeShown(it))) }
        Money.transfers.filter { it.from == walletId || it.to == walletId }.forEach { t ->
            val out = t.from == walletId
            add(StmtRow(t.time, if (out) S.movedTo(Money.walletName(t.to)) else S.movedFrom(Money.walletName(t.from)), if (out) -Money.transferShown(t) else Money.transferShown(t)))
        }
        Money.adjusts.filter { it.wallet == walletId }.forEach { add(StmtRow(it.time, it.note.ifBlank { S.balanceFixed }, Money.adjustShown(it))) }
    }.sortedBy { it.time }

    /** Rows inside [from]..[to] plus the balance before them. */
    fun period(walletId: String, from: LocalDate?, to: LocalDate?): Pair<Double, List<StmtRow>> {
        val all = rows(walletId)
        val start = from?.atStartOfDay(ZoneId.systemDefault())?.toInstant()?.toEpochMilli() ?: Long.MIN_VALUE
        val end = to?.plusDays(1)?.atStartOfDay(ZoneId.systemDefault())?.toInstant()?.toEpochMilli() ?: Long.MAX_VALUE
        val after = all.filter { it.time >= start }.sumOf { it.delta }
        val opening = Money.balance(walletId) - after
        return opening to all.filter { it.time in start until end }
    }

    private fun day(t: Long) = Instant.ofEpochMilli(t).atZone(ZoneId.systemDefault()).toLocalDate()

    fun csv(walletId: String, from: LocalDate?, to: LocalDate?): String {
        val (opening, list) = period(walletId, from, to)
        val sb = StringBuilder("\uFEFFDate,Details,In,Out,Balance\n")
        var bal = opening
        sb.append(",Opening balance,,,${"%.2f".format(bal)}\n")
        list.forEach { r ->
            bal += r.delta
            sb.append(day(r.time)).append(',').append('"').append(r.text.replace("\"", "'")).append('"').append(',')
                .append(if (r.delta > 0) "%.2f".format(r.delta) else "").append(',').append(if (r.delta < 0) "%.2f".format(-r.delta) else "").append(',').append("%.2f".format(bal)).append('\n')
        }
        return sb.toString()
    }

    fun pdf(ctx: Context, uri: Uri, walletId: String, from: LocalDate?, to: LocalDate?) {
        val (opening, list) = period(walletId, from, to)
        val doc = PdfDocument()
        val w = 595; val h = 842
        val title = Paint().apply { textSize = 18f; isFakeBoldText = true; isAntiAlias = true }
        val small = Paint().apply { textSize = 10f; isAntiAlias = true; color = android.graphics.Color.DKGRAY }
        val body = Paint().apply { textSize = 10.5f; isAntiAlias = true }
        val right = Paint(body).apply { textAlign = Paint.Align.RIGHT }
        var page = doc.startPage(PdfDocument.PageInfo.Builder(w, h, 1).create()); var c = page.canvas; var y = 50f; var pageNo = 1
        fun header() {
            c.drawText("Ledgerly · " + Money.walletName(walletId), 40f, y, title); y += 18f
            c.drawText(S.statementPeriod(from?.let { dateFull(it) } ?: S.statementStart, to?.let { dateFull(it) } ?: dateFull(LocalDate.now())), 40f, y, small); y += 24f
            listOf(S.date to 40f, S.statementDetails to 115f).forEach { (t, x) -> c.drawText(t, x, y, small) }
            c.drawText(S.statementIn, 405f, y, Paint(small).apply { textAlign = Paint.Align.RIGHT })
            c.drawText(S.statementOut, 470f, y, Paint(small).apply { textAlign = Paint.Align.RIGHT })
            c.drawText(S.balanceWord, 555f, y, Paint(small).apply { textAlign = Paint.Align.RIGHT }); y += 6f
            c.drawLine(40f, y, 555f, y, small); y += 14f
        }
        header()
        var bal = opening
        c.drawText(S.openingBalance, 115f, y, body); c.drawText(plainMoney(bal), 555f, y, right); y += 16f
        list.forEach { r ->
            if (y > h - 50) { doc.finishPage(page); pageNo++; page = doc.startPage(PdfDocument.PageInfo.Builder(w, h, pageNo).create()); c = page.canvas; y = 50f; header() }
            bal += r.delta
            c.drawText(day(r.time).toString(), 40f, y, body)
            c.drawText(r.text.take(44), 115f, y, body)
            if (r.delta > 0) c.drawText(plainMoney(r.delta), 405f, y, right)
            if (r.delta < 0) c.drawText(plainMoney(-r.delta), 470f, y, right)
            c.drawText(plainMoney(bal), 555f, y, right); y += 16f
        }
        y += 6f; c.drawLine(40f, y, 555f, y, small); y += 16f
        c.drawText(S.closingBalance, 115f, y, Paint(body).apply { isFakeBoldText = true }); c.drawText(plainMoney(bal), 555f, y, Paint(right).apply { isFakeBoldText = true })
        doc.finishPage(page)
        ctx.contentResolver.openOutputStream(uri)?.use { doc.writeTo(it) }
        doc.close()
    }

    private fun plainMoney(v: Double) = "%,.2f".format(v)
}

@Composable
fun StatementSheet(walletId: String, a: Actions, onDone: () -> Unit) {
    val ctx = LocalContext.current
    var range by remember { mutableIntStateOf(0) }   // 0 this month, 1 last month, 2 all
    val now = YearMonth.now()
    val (from, to) = when (range) { 0 -> now.atDay(1) to now.atEndOfMonth(); 1 -> now.minusMonths(1).atDay(1) to now.minusMonths(1).atEndOfMonth(); else -> null to null }
    val name = "ledgerly-" + Money.walletName(walletId).replace(Regex("[^A-Za-z0-9]+"), "-").trim('-').ifBlank { "wallet" } + "-" + (from?.let { YearMonth.from(it).toString() } ?: "all")
    val csv = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("text/csv")) { uri ->
        if (uri != null) runCatching { ctx.contentResolver.openOutputStream(uri)?.use { it.write(WalletStatement.csv(walletId, from, to).toByteArray()) } }.onSuccess { a.toast(S.saved) }.onFailure { a.toast(S.importFailed) }
        onDone()
    }
    val pdf = rememberLauncherForActivityResult(ActivityResultContracts.CreateDocument("application/pdf")) { uri ->
        if (uri != null) runCatching { WalletStatement.pdf(ctx, uri, walletId, from, to) }.onSuccess { a.toast(S.saved) }.onFailure { a.toast(S.importFailed) }
        onDone()
    }
    AppSheet(onDismiss = onDone) { _ ->
        Column(Modifier.fillMaxWidth().padding(horizontal = 20.dp)) {
            Text(S.statementTitle, style = MaterialTheme.typography.titleLarge, color = P.text, fontWeight = FontWeight.Bold)
            Spacer(Modifier.height(12.dp))
            Segmented(listOf(S.thisMonth, S.lastMonth, S.allTime), range) { range = it }
            Spacer(Modifier.height(14.dp))
            Text(S.statementCount(WalletStatement.period(walletId, from, to).second.size), style = MaterialTheme.typography.bodySmall, color = P.muted)
            Spacer(Modifier.height(14.dp))
            PButton("PDF") { AppLock.external = true; pdf.launch("$name.pdf") }
            Spacer(Modifier.height(8.dp))
            PButton("Excel (CSV)") { AppLock.external = true; csv.launch("$name.csv") }
            Spacer(Modifier.height(24.dp))
        }
    }
}
