package com.rakib.ledgerly

import androidx.compose.animation.animateContentSize
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.ArrowDownward
import androidx.compose.material.icons.filled.ArrowUpward
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.outlined.AccountBalance
import androidx.compose.material.icons.outlined.AccountBalanceWallet
import androidx.compose.material.icons.outlined.CreditCard
import androidx.compose.material.icons.outlined.DeleteOutline
import androidx.compose.material.icons.outlined.EventRepeat
import androidx.compose.material.icons.outlined.Flag
import androidx.compose.material.icons.outlined.Handshake
import androidx.compose.material.icons.outlined.Info
import androidx.compose.material.icons.outlined.UploadFile
import androidx.compose.material.icons.outlined.SouthWest
import androidx.compose.material.icons.outlined.CallSplit
import androidx.compose.material.icons.outlined.Image
import androidx.compose.material.icons.outlined.AddPhotoAlternate
import androidx.compose.material.icons.outlined.ManageSearch
import androidx.compose.material.icons.outlined.Description
import androidx.compose.material.icons.outlined.Share
import java.time.ZoneId
import java.time.Instant
import androidx.compose.material.icons.automirrored.outlined.ReceiptLong
import androidx.compose.material.icons.outlined.Notifications
import androidx.compose.material.icons.outlined.Sms
import androidx.compose.material.icons.outlined.Mic
import androidx.compose.material.icons.outlined.Edit
import androidx.compose.material.icons.outlined.Tune
import androidx.compose.material.icons.outlined.SwapHoriz
import androidx.compose.material.icons.outlined.CalendarToday
import androidx.compose.material.icons.outlined.Schedule
import androidx.compose.material.icons.outlined.Payments
import androidx.compose.material.icons.outlined.PhoneAndroid
import androidx.compose.material.icons.outlined.Savings
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import java.time.LocalDate
import java.time.YearMonth

/** Amount typed with Latin or Bangla digits. */
fun amountOf(s: String): Double? {
    val bn = "০১২৩৪৫৬৭৮৯"
    val t = s.map { c -> val i = bn.indexOf(c); if (i >= 0) ('0' + i) else c }.joinToString("").replace(",", "").trim()
    return t.toDoubleOrNull()?.takeIf { it > 0 }
}

fun walletIcon(kind: String): ImageVector = when (kind) {
    "cash" -> Icons.Outlined.Payments
    "mobile" -> Icons.Outlined.PhoneAndroid
    "bank" -> Icons.Outlined.AccountBalance
    "card" -> Icons.Outlined.CreditCard
    else -> Icons.Outlined.AccountBalanceWallet
}

/* ---------------------------------------------------------------- page */

/**
 * Everything beyond daily spending, on one calm page: balance, wallets, income, budget,
 * goals, monthly bills and money lent/borrowed. The home screen stays as it was.
 */
@OptIn(ExperimentalLayoutApi::class)
private val Green = Color(0xFF1E9E61)
private val Orange = Color(0xFFE0782A)

/** Soft colour per wallet type, used for the wallet cards. */
private fun walletColor(kind: String): Color = when (kind) {
    "cash" -> Color(0xFF1E9E61)
    "mobile" -> Color(0xFFD6336C)
    "bank" -> Color(0xFF2F6FDE)
    "card" -> Color(0xFF7C3AED)
    else -> Color(0xFF6B7A90)
}

/** Steady colour per name for the little letter avatars. */
private fun personColor(name: String): Color {
    val colors = listOf(0xFF2F6FDE, 0xFFD6336C, 0xFF1E9E61, 0xFFE0782A, 0xFF7C3AED, 0xFF0E9AA7, 0xFFB7791F, 0xFF5B6BBF)
    return Color(colors[(name.trim().lowercase().hashCode() and 0x7fffffff) % colors.size])
}

@Composable
fun MoneyScreen(today: LocalDate, a: Actions, focus: String? = null) {
    val ym = YearMonth.from(today)
    var sheet by remember { mutableStateOf<String?>(null) }
    var editWallet by remember { mutableStateOf<Wallet?>(null) }
    var editGoal by remember { mutableStateOf<Goal?>(null) }
    var editBill by remember { mutableStateOf<Bill?>(null) }
    var editDebt by remember { mutableStateOf<Debt?>(null) }
    var debtPerson by remember { mutableStateOf("") }          // pre-filled name for a new entry
    var personKey by remember { mutableStateOf<String?>(null) }
    var walletsAll by remember { mutableStateOf(false) }
    var budgetKey by remember { mutableStateOf<String?>(null) }

    val income = Money.incomeIn(ym)
    val spent = Money.spentIn(ym)
    val listState = androidx.compose.foundation.lazy.rememberLazyListState()
    androidx.compose.runtime.LaunchedEffect(focus) { if (focus == "debts") { kotlinx.coroutines.delay(250); listState.animateScrollToItem(4) } }

    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.moneyTitle, a.back)
        LazyColumn(Modifier.weight(1f), state = listState, contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 8.dp, bottom = 40.dp)) {
            // 0 · balance
            item {
                BalanceCard(income, spent, onIncome = { sheet = "income" }, onWallet = { editWallet = null; sheet = "wallet" })
                // a wallet below zero almost always means its starting balance was never set
                val negative = Money.wallets.firstOrNull { Money.balance(it.id) < -0.005 && it.opening == 0.0 }
                if (negative != null) {
                    Spacer(Modifier.height(10.dp))
                    Row(
                        Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Orange.copy(alpha = 0.10f))
                            .clickable { editWallet = negative; sheet = "wallet" }.padding(horizontal = 14.dp, vertical = 11.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Icon(Icons.Outlined.Info, null, tint = Orange, modifier = Modifier.size(18.dp))
                        Spacer(Modifier.width(10.dp))
                        Text(S.openingHint(Money.walletName(negative.id)), style = MaterialTheme.typography.bodySmall, color = P.text, modifier = Modifier.weight(1f))
                        Text(S.setIt, style = MaterialTheme.typography.labelLarge, color = Orange, fontWeight = FontWeight.SemiBold)
                    }
                }
            }
            // 1 · quick actions: four equal buttons
            item {
                Spacer(Modifier.height(14.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    MoneyQuick(Icons.Outlined.Payments, S.addIncome, Green, Modifier.weight(1f)) { sheet = "income" }
                    MoneyQuick(Icons.Outlined.SwapHoriz, S.transferWord, Color(0xFF2F6FDE), Modifier.weight(1f)) { sheet = "transfer" }
                    MoneyQuick(Icons.Outlined.Handshake, S.debtsShort, Orange, Modifier.weight(1f)) { editDebt = null; debtPerson = ""; sheet = "debt" }
                    MoneyQuick(Icons.Outlined.CallSplit, S.splitShort, Color(0xFF7C3AED), Modifier.weight(1f)) { a.openSplit() }
                }
            }
            // 2 · wallets
            item {
                if (Money.wallets.size >= 3) MoneySection(S.wallets, if (walletsAll) S.showLess else S.seeAll(Money.wallets.size)) { walletsAll = !walletsAll }
                else MoneySection(S.wallets, S.add) { editWallet = null; sheet = "wallet" }
                Box(Modifier.animateContentSize()) { Wallets(ym, walletsAll) { w -> a.openWallet(w.id) } }
                val hiddenCount = Money.wallets.count { it.hidden }
                if (hiddenCount > 0) {
                    val ctx = androidx.compose.ui.platform.LocalContext.current
                    Text(
                        if (PlusState.showHidden) S.hideHidden else S.showHidden(hiddenCount), style = MaterialTheme.typography.labelLarge, color = P.muted,
                        modifier = Modifier.padding(top = 10.dp, start = 4.dp).clip(RoundedCornerShape(10.dp)).clickable {
                            if (PlusState.showHidden) PlusState.showHidden = false
                            else if (Prefs.lockType != "none" && biometricAvailable(ctx)) askBiometric(ctx, S.showHidden(hiddenCount), onOk = { PlusState.showHidden = true })
                            else PlusState.showHidden = true
                        }.padding(horizontal = 6.dp, vertical = 4.dp),
                    )
                }
                if (Money.wallets.size >= 3) Text(
                    "+ " + S.addWallet, style = MaterialTheme.typography.labelLarge, color = P.accent, fontWeight = FontWeight.SemiBold,
                    modifier = Modifier.padding(top = 10.dp, start = 4.dp).clip(RoundedCornerShape(10.dp)).clickable { editWallet = null; sheet = "wallet" }.padding(horizontal = 6.dp, vertical = 4.dp),
                )
            }
            item {
                ForecastCard(today)
                RecurringCard(today) { a.toast(S.billAdded(it)) }
            }
            // 1 · lent & borrowed, right under the balance
            item {
                MoneySection(S.debts, S.add) { editDebt = null; debtPerson = ""; sheet = "debt" }
                DebtsCard(today, onPerson = { personKey = it }, onAdd = { editDebt = null; debtPerson = ""; sheet = "debt" })
            }
            // 3 · budget
            item {
                MoneySection(S.monthlyBudget, if (Money.budgets.isEmpty()) S.add else S.edit) { budgetKey = "all"; sheet = "budget" }
                BudgetCard(today, spent, onEdit = { budgetKey = it; sheet = "budget" })
            }
            // 4 · income this month
            val monthIncome = Money.incomes.filter { it.isIncome && YearMonth.from(it.date) == ym }.sortedByDescending { it.time }
            item {
                MoneySection(S.incomeThisMonth, S.add) { sheet = "income" }
                Card {
                    if (monthIncome.isEmpty()) EmptyLine(Icons.Outlined.Payments, S.incomeEmpty) { sheet = "income" }
                    monthIncome.forEachIndexed { i, inc ->
                        if (i > 0) Divider(64.dp)
                        Row(Modifier.fillMaxWidth().padding(horizontal = 14.dp, vertical = 11.dp), verticalAlignment = Alignment.CenterVertically) {
                            IconTile(Icons.Outlined.Payments, Green)
                            Spacer(Modifier.width(12.dp))
                            Column(Modifier.weight(1f)) {
                                Text(inc.title.ifBlank { S.income }, style = MaterialTheme.typography.bodyLarge, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                Text(dateShort(inc.date) + " · " + Money.walletName(inc.wallet), style = MaterialTheme.typography.labelMedium, color = P.muted)
                            }
                            Text("+" + money(Money.incomeShown(inc)), style = MaterialTheme.typography.bodyLarge, color = Green, fontWeight = FontWeight.SemiBold)
                            Box(Modifier.padding(start = 4.dp).size(32.dp).clip(CircleShape).clickable { Money.deleteIncome(inc.id); a.toastUndo(S.deleted) { Money.addIncome(inc) } }, contentAlignment = Alignment.Center) {
                                Icon(Icons.Outlined.DeleteOutline, null, tint = P.faint, modifier = Modifier.size(18.dp))
                            }
                        }
                    }
                }
            }
            // 5 · goals
            item {
                MoneySection(S.goals, S.add) { editGoal = null; sheet = "goal" }
                Card {
                    if (Money.goals.isEmpty()) EmptyLine(Icons.Outlined.Flag, S.goalsEmpty) { editGoal = null; sheet = "goal" }
                    Money.goals.forEachIndexed { i, g ->
                        if (i > 0) Divider(14.dp)
                        val gs = Money.goalSaved(g)
                        val k = if (g.target > 0) (gs / g.target).toFloat().coerceIn(0f, 1f) else 0f
                        val anim by animateFloatAsState(k, tween(700), label = "goal")
                        Column(Modifier.fillMaxWidth().clickable { editGoal = g; sheet = "goal" }.padding(14.dp)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                IconTile(Icons.Outlined.Flag, P.accent)
                                Spacer(Modifier.width(12.dp))
                                Column(Modifier.weight(1f)) {
                                    Text(g.name, style = MaterialTheme.typography.bodyLarge, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                    Text((if (g.wallet.isNotBlank()) Money.walletName(g.wallet) + " · " else "") + money(gs) + " / " + money(g.target) + (goalHint(g, today)?.let { " · $it" } ?: ""), style = MaterialTheme.typography.labelMedium, color = P.muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                }
                                Text(digits((k * 100).toInt()) + "%", style = MaterialTheme.typography.titleSmall, color = P.accent, fontWeight = FontWeight.SemiBold)
                            }
                            Spacer(Modifier.height(10.dp))
                            Progress(anim, P.accent)
                        }
                    }
                }
            }
            // 6 · monthly bills & salary
            item {
                MoneySection(S.bills, S.add) { editBill = null; sheet = "bill" }
                Card {
                    if (Money.bills.isEmpty()) EmptyLine(Icons.Outlined.EventRepeat, S.billsEmpty) { editBill = null; sheet = "bill" }
                    Money.bills.sortedBy { Money.nextDate(it, today) }.forEachIndexed { i, b ->
                        if (i > 0) Divider(64.dp)
                        Row(Modifier.fillMaxWidth().clickable { editBill = b; sheet = "bill" }.padding(horizontal = 14.dp, vertical = 11.dp), verticalAlignment = Alignment.CenterVertically) {
                            if (b.income) IconTile(Icons.Outlined.Payments, Green) else CategoryBadge(Category.of(b.category))
                            Spacer(Modifier.width(12.dp))
                            Column(Modifier.weight(1f)) {
                                Text(b.item, style = MaterialTheme.typography.bodyLarge, color = if (b.active) P.text else P.faint, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                Text(S.everyMonthOn(b.day) + " · " + S.next + " " + dateShort(Money.nextDate(b, today)), style = MaterialTheme.typography.labelMedium, color = P.muted, maxLines = 1)
                            }
                            Text((if (b.income) "+" else "") + money(b.amount), style = MaterialTheme.typography.bodyLarge, color = if (b.income) Green else P.text, fontWeight = FontWeight.SemiBold)
                        }
                    }
                }
            }
            // last · more tools
            item {
                MoneySection(S.toolsTitle, "") {}
                ToolsGrid(a)
            }
        }
    }

    personKey?.let { k ->
        PersonSheet(k, today, onEntry = { editDebt = it; debtPerson = ""; sheet = "debt" }, onAdd = { name -> editDebt = null; debtPerson = name; sheet = "debt" }, onDismiss = { personKey = null })
    }
    when (sheet) {
        "income" -> IncomeSheet(today, onDone = { sheet = null; if (it) a.toast(S.incomeAdded) })
        "wallet" -> WalletSheet(editWallet, a.toastUndo, onDone = { sheet = null })
        "budget" -> BudgetSheet(budgetKey, onDone = { sheet = null })
        "goal" -> GoalSheet(editGoal, a.toastUndo, onDone = { sheet = null })
        "bill" -> BillSheet(editBill, a.toastUndo, onDone = { sheet = null })
        "debt" -> DebtSheet(editDebt, a.toastUndo, prefill = debtPerson, onDone = { sheet = null; debtPerson = "" })
        "transfer" -> TransferSheet(Money.CASH, a.toastUndo, onDone = { sheet = null })
    }
}

@Composable
private fun BalanceCard(income: Double, spent: Double, onIncome: () -> Unit, onWallet: () -> Unit) {
    val total = Money.totalBalance()
    Column(
        Modifier.fillMaxWidth().shadow(14.dp, RoundedCornerShape(28.dp), spotColor = P.hero.copy(alpha = 0.45f)).clip(RoundedCornerShape(28.dp))
            .background(Brush.linearGradient(listOf(P.hero, P.heroEnd))).padding(20.dp),
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(S.totalBalance, style = MaterialTheme.typography.labelLarge, color = P.heroMuted, modifier = Modifier.weight(1f))
            Text(S.walletCount(Money.wallets.size), style = MaterialTheme.typography.labelMedium, color = P.heroText,
                modifier = Modifier.clip(RoundedCornerShape(10.dp)).background(Color.White.copy(alpha = 0.14f)).padding(horizontal = 8.dp, vertical = 3.dp))
        }
        Spacer(Modifier.height(4.dp))
        AnimatedMoney(total, MaterialTheme.typography.headlineLarge.copy(fontWeight = FontWeight.Bold), P.heroText)
        Spacer(Modifier.height(16.dp))
        Row(
            Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(Color.White.copy(alpha = 0.10f)).padding(horizontal = 12.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            HeroFigure(S.incomeThisMonth, money(income), Modifier.weight(1f))
            Box(Modifier.width(1.dp).height(28.dp).background(Color.White.copy(alpha = 0.18f)))
            HeroFigure(S.spentThisMonth, money(spent), Modifier.weight(1f).padding(start = 10.dp))
            Box(Modifier.width(1.dp).height(28.dp).background(Color.White.copy(alpha = 0.18f)))
            HeroFigure(S.savedThisMonth, money(income - spent), Modifier.weight(1f).padding(start = 10.dp))
        }
    }
}

/** One of the four equal quick buttons under the balance. */
@Composable
private fun MoneyQuick(icon: ImageVector, label: String, tint: Color, modifier: Modifier, onClick: () -> Unit) {
    Column(
        modifier.height(88.dp).clip(RoundedCornerShape(20.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(20.dp)).clickable(onClick = onClick).padding(horizontal = 4.dp),
        horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center,
    ) {
        Box(Modifier.size(38.dp).clip(RoundedCornerShape(12.dp)).background(tint.copy(alpha = 0.13f)), contentAlignment = Alignment.Center) {
            Icon(icon, null, tint = tint, modifier = Modifier.size(20.dp))
        }
        Spacer(Modifier.height(7.dp))
        Text(label, style = MaterialTheme.typography.labelMedium, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis, textAlign = androidx.compose.ui.text.style.TextAlign.Center)
    }
}

/** All open debts of one person (names match ignoring upper/lower case and extra spaces). */
private class PersonDebts(val key: String, val name: String, val entries: List<Debt>) {
    val owedToMe = entries.filter { it.theyOwe }.sumOf { it.amount }
    val iOwe = entries.filter { !it.theyOwe }.sumOf { it.amount }
    val net = owedToMe - iOwe
    val theyOwe = net >= 0
    /** When the first entry for this person was added. */
    val added: LocalDate = entries.minOf { createdOf(it) }
    /** The due date that matters most: the earliest one. */
    val due: Debt? = entries.filter { it.due.isNotBlank() }.minByOrNull { it.due }
}

private fun personKey(name: String) = name.trim().replace(Regex("\\s+"), " ").lowercase()

/** Creation day of a debt (older saves without a time use the id, which is a timestamp). */
private fun createdOf(d: Debt): LocalDate {
    val ms = if (d.time > 0) d.time else d.id
    return java.time.Instant.ofEpochMilli(ms).atZone(java.time.ZoneId.systemDefault()).toLocalDate()
}

private fun groupDebts(): List<PersonDebts> =
    Money.debts.filter { !it.settled }.groupBy { personKey(it.person) }.map { (k, list) ->
        // show the most recently used spelling of the name
        PersonDebts(k, list.maxBy { it.time }.person.trim(), list.sortedByDescending { it.time })
    }.sortedWith(compareBy<PersonDebts>({ it.due?.due ?: "9999" }, { -kotlin.math.abs(it.net) }))

/** Lent & borrowed: two totals side by side, then one row per person (soonest due first). */
@Composable
private fun DebtsCard(today: LocalDate, onPerson: (String) -> Unit, onAdd: () -> Unit) {
    val people = groupDebts()
    var all by remember { mutableStateOf(false) }
    Card {
        Row(Modifier.fillMaxWidth().padding(10.dp), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            DebtTotal(S.theyOweMe, Money.owedToMe(), people.count { it.net > 0.004 }, Green, Icons.Filled.ArrowDownward, Modifier.weight(1f))
            DebtTotal(S.iOwe, Money.iOwe(), people.count { it.net < -0.004 }, Orange, Icons.Filled.ArrowUpward, Modifier.weight(1f))
        }
        if (people.isEmpty()) {
            Box(Modifier.padding(start = 4.dp, end = 4.dp, bottom = 4.dp)) { EmptyLine(Icons.Outlined.Handshake, S.debtsEmpty, onAdd) }
            return@Card
        }
        val shown = if (all) people else people.take(4)
        Column(Modifier.animateContentSize()) {
            shown.forEach { pd ->
                Box(Modifier.padding(horizontal = 14.dp).fillMaxWidth().height(1.dp).background(P.line))
                PersonRow(pd, today) { onPerson(pd.key) }
            }
            if (people.size > 4) {
                Box(Modifier.fillMaxWidth().height(1.dp).background(P.line))
                Text(
                    if (all) S.showLess else S.showAll(people.size), style = MaterialTheme.typography.labelLarge, color = P.accent, fontWeight = FontWeight.SemiBold,
                    textAlign = androidx.compose.ui.text.style.TextAlign.Center,
                    modifier = Modifier.fillMaxWidth().clickable { all = !all }.padding(vertical = 13.dp),
                )
            }
        }
    }
}

@Composable
private fun PersonRow(pd: PersonDebts, today: LocalDate, onClick: () -> Unit) {
    val color = if (pd.theyOwe) Green else Orange
    Row(Modifier.fillMaxWidth().clickable(onClick = onClick).padding(horizontal = 14.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
        Avatar(pd.name)
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(pd.name, style = MaterialTheme.typography.bodyLarge, color = P.text, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.weight(1f, fill = false))
                Spacer(Modifier.width(6.dp))
                DirPill(pd.theyOwe)
                if (pd.entries.size > 1) {
                    Spacer(Modifier.width(4.dp))
                    Text(digits(pd.entries.size), style = MaterialTheme.typography.labelSmall, color = P.muted, fontWeight = FontWeight.Bold,
                        modifier = Modifier.clip(RoundedCornerShape(6.dp)).background(P.line).padding(horizontal = 6.dp, vertical = 1.dp))
                }
            }
            Spacer(Modifier.height(3.dp))
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(Icons.Outlined.CalendarToday, null, tint = P.faint, modifier = Modifier.size(12.dp))
                Spacer(Modifier.width(4.dp))
                Text(S.addedOn(dateFull(pd.added)), style = MaterialTheme.typography.labelMedium, color = P.muted, maxLines = 1)
            }
        }
        Spacer(Modifier.width(8.dp))
        Column(horizontalAlignment = Alignment.End) {
            Text(money(kotlin.math.abs(pd.net)), style = MaterialTheme.typography.titleSmall, color = color, fontWeight = FontWeight.Bold)
            Spacer(Modifier.height(4.dp))
            DueChip(pd.due, today)
        }
    }
}

@Composable
private fun Avatar(name: String, size: Int = 40) {
    Box(Modifier.size(size.dp).clip(CircleShape).background(personColor(name).copy(alpha = 0.15f)), contentAlignment = Alignment.Center) {
        Text(name.trim().take(1).uppercase(), style = MaterialTheme.typography.titleSmall, color = personColor(name), fontWeight = FontWeight.Bold)
    }
}

@Composable
private fun DirPill(theyOwe: Boolean) {
    val c = if (theyOwe) Green else Orange
    Text(if (theyOwe) S.theyOweMe else S.iOwe, style = MaterialTheme.typography.labelSmall, color = c, fontWeight = FontWeight.SemiBold,
        modifier = Modifier.clip(RoundedCornerShape(7.dp)).background(c.copy(alpha = 0.12f)).padding(horizontal = 6.dp, vertical = 1.dp))
}

/** The give/get-back date on the right: grey normally, yellow on the day, red once it has passed. */
@Composable
private fun DueChip(d: Debt?, today: LocalDate) {
    val due = d?.due?.let { runCatching { LocalDate.parse(it) }.getOrNull() }
    if (due == null) { Text(S.noDueDate, style = MaterialTheme.typography.labelSmall, color = P.faint); return }
    val days = (due.toEpochDay() - today.toEpochDay()).toInt()
    val (bg, fg) = when {
        days < 0 -> P.danger.copy(alpha = 0.12f) to P.danger
        days == 0 -> Color(0xFFFFB020).copy(alpha = 0.16f) to Color(0xFFB7791F)
        else -> P.line.copy(alpha = 0.7f) to P.muted
    }
    val text = when {
        days < 0 -> dateShort(due) + " · " + S.daysLate(-days)
        days == 0 -> S.dueToday
        else -> dateFull(due) + " · " + S.daysLeft(days)
    }
    Row(Modifier.clip(RoundedCornerShape(8.dp)).background(bg).padding(horizontal = 7.dp, vertical = 3.dp), verticalAlignment = Alignment.CenterVertically) {
        Icon(Icons.Outlined.Schedule, null, tint = fg, modifier = Modifier.size(11.dp))
        Spacer(Modifier.width(3.dp))
        Text(text, style = MaterialTheme.typography.labelSmall, color = fg, fontWeight = FontWeight.SemiBold, maxLines = 1)
    }
}

/** Everything with one person: each entry with the day it was added and its own due date. */
@Composable
private fun PersonSheet(key: String, today: LocalDate, onEntry: (Debt) -> Unit, onAdd: (String) -> Unit, onDismiss: () -> Unit) {
    val pd = groupDebts().firstOrNull { it.key == key }
    if (pd == null) { onDismiss(); return }
    AppSheet(onDismiss = onDismiss) { ctl ->
        Column(Modifier.fillMaxWidth().verticalScroll(rememberScrollState()).padding(horizontal = 20.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Avatar(pd.name, 48)
                Spacer(Modifier.width(12.dp))
                Column(Modifier.weight(1f)) {
                    Text(pd.name, style = MaterialTheme.typography.titleLarge, color = P.text, fontWeight = FontWeight.Bold, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    Text(S.entriesCount(pd.entries.size), style = MaterialTheme.typography.bodySmall, color = P.muted)
                }
                Column(horizontalAlignment = Alignment.End) {
                    DirPill(pd.theyOwe)
                    Text(money(kotlin.math.abs(pd.net)), style = MaterialTheme.typography.titleLarge, color = if (pd.theyOwe) Green else Orange, fontWeight = FontWeight.Bold)
                }
            }
            if (pd.owedToMe > 0 && pd.iOwe > 0) {
                Spacer(Modifier.height(6.dp))
                Text(S.theyOweMe + " " + money(pd.owedToMe) + " · " + S.iOwe + " " + money(pd.iOwe), style = MaterialTheme.typography.bodySmall, color = P.muted)
            }
            if (pd.net != 0.0) {
                Spacer(Modifier.height(12.dp))
                val ctx = androidx.compose.ui.platform.LocalContext.current
                Row(
                    Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(P.accentSoft)
                        .clickable { shareDebtReminder(ctx, pd.name, kotlin.math.abs(pd.net), pd.theyOwe, pd.due?.due ?: "") }
                        .padding(horizontal = 14.dp, vertical = 11.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Icon(Icons.Outlined.Share, null, tint = P.accent, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(10.dp))
                    Text(if (pd.theyOwe) S.sendReminder else S.sendUpdate, style = MaterialTheme.typography.labelLarge, color = P.accent, fontWeight = FontWeight.SemiBold)
                }
            }
            Spacer(Modifier.height(14.dp))
            Card {
                pd.entries.forEachIndexed { i, d ->
                    if (i > 0) Box(Modifier.padding(horizontal = 14.dp).fillMaxWidth().height(1.dp).background(P.line))
                    Row(Modifier.fillMaxWidth().clickable { ctl.close(); onEntry(d) }.padding(horizontal = 14.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                DirPill(d.theyOwe)
                                if (d.note.isNotBlank()) {
                                    Spacer(Modifier.width(6.dp))
                                    Text(d.note, style = MaterialTheme.typography.bodySmall, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                }
                            }
                            Spacer(Modifier.height(4.dp))
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Icon(Icons.Outlined.CalendarToday, null, tint = P.faint, modifier = Modifier.size(12.dp))
                                Spacer(Modifier.width(4.dp))
                                Text(S.addedOn(dateFull(createdOf(d))), style = MaterialTheme.typography.labelMedium, color = P.muted)
                            }
                        }
                        Column(horizontalAlignment = Alignment.End) {
                            Text(money(d.amount), style = MaterialTheme.typography.titleSmall, color = if (d.theyOwe) Green else Orange, fontWeight = FontWeight.Bold)
                            Spacer(Modifier.height(4.dp))
                            DueChip(d, today)
                        }
                    }
                }
            }
            Spacer(Modifier.height(12.dp))
            Row(
                Modifier.fillMaxWidth().height(50.dp).clip(RoundedCornerShape(16.dp)).background(P.accentSoft).clickable { ctl.close(); onAdd(pd.name) },
                verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.Center,
            ) {
                Icon(Icons.Filled.Add, null, tint = P.accent, modifier = Modifier.size(18.dp))
                Spacer(Modifier.width(6.dp))
                Text(S.addForPerson(pd.name), style = MaterialTheme.typography.labelLarge, color = P.accent, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
            }
            Spacer(Modifier.height(24.dp))
        }
    }
}

/** Wallets fill the row: one full width, two side by side, three or more swipe sideways (with a peek and dots). */
@Composable
private fun Wallets(ym: YearMonth, expanded: Boolean, onWallet: (Wallet) -> Unit) = Column(Modifier.fillMaxWidth()) {
    val list = Money.wallets.filter { !it.hidden || PlusState.showHidden }
    if (list.isEmpty()) return@Column
    when {
        list.size == 1 -> {
            val w = list[0]; val c = walletColor(w.kind); val bal = Money.balance(w.id)
            Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(22.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(22.dp)).clickable { onWallet(w) }) {
                Box(Modifier.fillMaxWidth().height(4.dp).background(Brush.horizontalGradient(listOf(c, c.copy(alpha = 0.35f)))))
                Row(Modifier.padding(16.dp), verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(44.dp).clip(RoundedCornerShape(13.dp)).background(c.copy(alpha = 0.13f)), contentAlignment = Alignment.Center) {
                        Icon(walletIcon(w.kind), null, tint = c, modifier = Modifier.size(22.dp))
                    }
                    Spacer(Modifier.width(14.dp))
                    Column(Modifier.weight(1f)) {
                        Text(Money.walletName(w.id), style = MaterialTheme.typography.labelLarge, color = P.muted)
                        FitText(money(bal), MaterialTheme.typography.headlineSmall, if (bal < -0.005) P.danger else P.text, fontWeight = FontWeight.Bold)
                        foreignLine(w, bal)?.let { Text(it, style = MaterialTheme.typography.labelMedium, color = P.muted) }
                    }
                    Column(horizontalAlignment = Alignment.End) {
                        Text(S.spentThisMonth, style = MaterialTheme.typography.labelMedium, color = P.muted)
                        Text(money(Store.inMonth(ym).filter { it.wallet.ifBlank { Money.CASH } == w.id }.sumOf { it.shown }), style = MaterialTheme.typography.titleSmall, color = P.text, fontWeight = FontWeight.SemiBold)
                    }
                }
            }
        }
        list.size == 2 || expanded -> {
            // two per row (also used for "see all")
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                list.chunked(2).forEach { pair ->
                    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                        pair.forEach { w -> WalletCard(w, Modifier.weight(1f)) { onWallet(w) } }
                        if (pair.size == 1) Spacer(Modifier.weight(1f))
                    }
                }
            }
        }
        else -> {
            val state = androidx.compose.foundation.lazy.rememberLazyListState()
            BoxWithConstraints(Modifier.fillMaxWidth()) {
                val cardW = (maxWidth - 10.dp) / 2.25f            // the third card peeks in, so it's clear you can swipe
                LazyRow(state = state, horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.fillMaxWidth()) {
                    items(list, key = { it.id }) { w -> WalletCard(w, Modifier.width(cardW)) { onWallet(w) } }
                }
            }
            Spacer(Modifier.height(10.dp))
            val first by remember { androidx.compose.runtime.derivedStateOf { state.firstVisibleItemIndex } }
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.Center) {
                repeat(list.size - 1) { i ->
                    val on = i == first.coerceAtMost(list.size - 2)
                    Box(Modifier.padding(horizontal = 2.5.dp).height(6.dp).width(if (on) 16.dp else 6.dp).clip(RoundedCornerShape(3.dp)).background(if (on) P.accent else P.line))
                }
            }
        }
    }
}

@Composable
private fun DebtTotal(label: String, amount: Double, people: Int, color: Color, icon: ImageVector, modifier: Modifier) {
    Column(modifier.clip(RoundedCornerShape(18.dp)).background(color.copy(alpha = 0.09f)).padding(12.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.size(24.dp).clip(CircleShape).background(color.copy(alpha = 0.16f)), contentAlignment = Alignment.Center) {
                Icon(icon, null, tint = color, modifier = Modifier.size(14.dp))
            }
            Spacer(Modifier.width(6.dp))
            Text(label, style = MaterialTheme.typography.labelLarge, color = color, fontWeight = FontWeight.SemiBold, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        Spacer(Modifier.height(8.dp))
        FitText(money(amount), MaterialTheme.typography.titleLarge, P.text, fontWeight = FontWeight.Bold)
        Text(S.peopleCount(people), style = MaterialTheme.typography.labelMedium, color = P.muted)
    }
}

@Composable
private fun WalletCard(w: Wallet, modifier: Modifier = Modifier, onClick: () -> Unit) {
    val c = walletColor(w.kind)
    val bal = Money.balance(w.id)
    Column(
        modifier.clip(RoundedCornerShape(22.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(22.dp))
            .clickable(onClick = onClick),
    ) {
        Box(Modifier.fillMaxWidth().height(4.dp).background(Brush.horizontalGradient(listOf(c, c.copy(alpha = 0.35f)))))
        Column(Modifier.padding(start = 14.dp, end = 14.dp, top = 12.dp, bottom = 14.dp)) {
            Box(Modifier.size(34.dp).clip(RoundedCornerShape(11.dp)).background(c.copy(alpha = 0.13f)), contentAlignment = Alignment.Center) {
                Icon(walletIcon(w.kind), null, tint = c, modifier = Modifier.size(18.dp))
            }
            Spacer(Modifier.height(12.dp))
            Text(Money.walletName(w.id), style = MaterialTheme.typography.labelLarge, color = P.muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Spacer(Modifier.height(2.dp))
            FitText(money(bal), MaterialTheme.typography.titleMedium, if (bal < -0.005) P.danger else P.text, fontWeight = FontWeight.SemiBold)
            foreignLine(w, bal)?.let { Text(it, style = MaterialTheme.typography.labelMedium, color = P.muted, maxLines = 1) }
            if (w.hidden) Text(S.hiddenWord, style = MaterialTheme.typography.labelSmall, color = P.faint)
        }
    }
}

/** Overall budget as a ring with what's left per day; category budgets as slim bars under it. */
@Composable
private fun BudgetCard(today: LocalDate, spent: Double, onEdit: (String?) -> Unit) {
    val ym = YearMonth.from(today)
    val all = Money.budgets["all"]
    Card {
        if (all == null && Money.budgets.isEmpty()) { EmptyLine(Icons.Outlined.Savings, S.budgetEmpty) { onEdit("all") }; return@Card }
        if (all != null) {
            val k = if (all > 0) (spent / all).toFloat() else 0f
            val anim by animateFloatAsState(k.coerceIn(0f, 1f), tween(800), label = "ring")
            val color = when { k >= 1f -> P.danger; k >= 0.8f -> Color(0xFFE0A100); else -> P.accent }
            val track = P.line
            val daysLeft = ym.lengthOfMonth() - today.dayOfMonth + 1
            Row(Modifier.fillMaxWidth().clickable { onEdit("all") }.padding(14.dp), verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.size(84.dp), contentAlignment = Alignment.Center) {
                    androidx.compose.foundation.Canvas(Modifier.size(84.dp)) {
                        val sw = 9.dp.toPx()
                        val st = androidx.compose.ui.graphics.drawscope.Stroke(sw, cap = androidx.compose.ui.graphics.StrokeCap.Round)
                        val inset = sw / 2
                        val sz = androidx.compose.ui.geometry.Size(size.width - sw, size.height - sw)
                        val tl = androidx.compose.ui.geometry.Offset(inset, inset)
                        drawArc(track, -90f, 360f, false, tl, sz, style = st)
                        if (anim > 0f) drawArc(color, -90f, 360f * anim, false, tl, sz, style = st)
                    }
                    Text(digits((k * 100).toInt().coerceAtMost(999)) + "%", style = MaterialTheme.typography.titleMedium, color = P.text, fontWeight = FontWeight.Bold)
                }
                Spacer(Modifier.width(16.dp))
                Column(Modifier.weight(1f)) {
                    Text(S.allSpending, style = MaterialTheme.typography.labelLarge, color = P.muted)
                    FitText(if (k >= 1f) S.overBy(money(spent - all)) else S.leftAmount(money(all - spent)), MaterialTheme.typography.titleLarge, if (k >= 1f) P.danger else P.text, fontWeight = FontWeight.Bold)
                    Text(money(spent) + " / " + money(all), style = MaterialTheme.typography.labelMedium, color = P.muted)
                    if (k < 1f && daysLeft > 0) Text(S.perDayLeft(money((all - spent) / daysLeft)), style = MaterialTheme.typography.labelMedium, color = P.accent, fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(top = 2.dp))
                }
            }
        }
        val cats = Money.budgets.filterKeys { it != "all" }
        cats.entries.forEachIndexed { i, (key, limit) ->
            if (i > 0 || all != null) Divider(14.dp)
            Box(Modifier.padding(horizontal = 14.dp, vertical = 10.dp)) { BudgetBar(catLabel(key), Money.spentIn(ym, key), limit) { onEdit(key) } }
        }
        Divider(14.dp)
        Text(S.addCategoryBudget, style = MaterialTheme.typography.labelLarge, color = P.accent, fontWeight = FontWeight.SemiBold,
            modifier = Modifier.fillMaxWidth().clickable { onEdit(null) }.padding(horizontal = 14.dp, vertical = 12.dp))
    }
}

/** White rounded card used by every section on this page. */
@Composable
private fun Card(content: @Composable ColumnScope.() -> Unit) {
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(22.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(22.dp)), content = content)
}

@Composable
private fun IconTile(icon: ImageVector, color: Color) {
    Box(Modifier.size(38.dp).clip(RoundedCornerShape(12.dp)).background(color.copy(alpha = 0.13f)), contentAlignment = Alignment.Center) {
        Icon(icon, null, tint = color, modifier = Modifier.size(20.dp))
    }
}

@Composable
private fun MoneySection(title: String, action: String, onAction: () -> Unit) {
    Row(Modifier.fillMaxWidth().padding(top = 22.dp, bottom = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        Text(title, style = MaterialTheme.typography.titleMedium, color = P.text, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f).padding(start = 4.dp))
        if (action.isNotEmpty()) Row(
            Modifier.clip(RoundedCornerShape(12.dp)).background(P.accentSoft).clickable(onClick = onAction).padding(start = 8.dp, end = 10.dp, top = 5.dp, bottom = 5.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            if (action == S.add) { Icon(Icons.Filled.Add, null, tint = P.accent, modifier = Modifier.size(15.dp)); Spacer(Modifier.width(3.dp)) }
            Text(action, style = MaterialTheme.typography.labelLarge, color = P.accent, fontWeight = FontWeight.SemiBold)
        }
    }
}

/** A one-line empty state: small icon, hint, tap to add. */
@Composable
private fun EmptyLine(icon: ImageVector, text: String, onClick: () -> Unit) {
    Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).clickable(onClick = onClick).padding(horizontal = 14.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.size(32.dp).clip(RoundedCornerShape(10.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
            Icon(icon, null, tint = P.accent, modifier = Modifier.size(17.dp))
        }
        Spacer(Modifier.width(12.dp))
        Text(text, style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.weight(1f), maxLines = 2, overflow = TextOverflow.Ellipsis)
    }
}

private fun goalHint(g: Goal, today: LocalDate): String? {
    if (g.deadline.isBlank() || g.saved >= g.target) return null
    val end = runCatching { YearMonth.parse(g.deadline.take(7)) }.getOrNull() ?: return null
    val months = (end.year - today.year) * 12 + (end.monthValue - today.monthValue)
    if (months <= 0) return null
    return S.perMonth(money((g.target - g.saved) / months))
}

@Composable
private fun HeroFigure(label: String, value: String, modifier: Modifier) {
    Column(modifier) {
        Text(label, style = MaterialTheme.typography.labelMedium, color = P.heroMuted, maxLines = 1, overflow = TextOverflow.Ellipsis)
        FitText(value, MaterialTheme.typography.titleSmall, P.heroText, fontWeight = FontWeight.SemiBold)
    }
}

@Composable
private fun HeroButton(label: String, onClick: () -> Unit) {
    Row(
        Modifier.clip(RoundedCornerShape(16.dp)).background(Color.White.copy(alpha = 0.16f)).clickable(onClick = onClick).padding(horizontal = 12.dp, vertical = 8.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Icon(Icons.Filled.Add, null, tint = Color.White, modifier = Modifier.size(16.dp))
        Spacer(Modifier.width(4.dp))
        Text(label, style = MaterialTheme.typography.labelLarge, color = Color.White)
    }
}

@Composable
fun Progress(k: Float, color: Color, modifier: Modifier = Modifier) {
    Box(modifier.fillMaxWidth().height(8.dp).clip(RoundedCornerShape(4.dp)).background(P.line)) {
        Box(Modifier.fillMaxWidth(k.coerceIn(0f, 1f)).height(8.dp).clip(RoundedCornerShape(4.dp)).background(color))
    }
}

@Composable
private fun BudgetBar(label: String, spent: Double, limit: Double, onClick: () -> Unit) {
    val k = if (limit > 0) (spent / limit).toFloat() else 0f
    val anim by animateFloatAsState(k.coerceIn(0f, 1f), tween(700), label = "budget")
    val color = when { k >= 1f -> P.danger; k >= 0.8f -> Color(0xFFE0A100); else -> P.accent }
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(12.dp)).clickable(onClick = onClick).padding(vertical = 2.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(label, style = MaterialTheme.typography.bodyMedium, color = P.text, modifier = Modifier.weight(1f), maxLines = 1)
            Text(money(spent) + " / " + money(limit), style = MaterialTheme.typography.labelMedium, color = P.muted)
        }
        Spacer(Modifier.height(6.dp))
        Progress(anim, color)
        Spacer(Modifier.height(4.dp))
        Text(if (k >= 1f) S.overBy(money(spent - limit)) else S.leftAmount(money(limit - spent)), style = MaterialTheme.typography.labelMedium, color = if (k >= 1f) P.danger else P.muted)
    }
}

/* ---------------------------------------------------------------- sheets */

/** Sheet with the actions in its header, so Save is always in view however long the form is. */
@Composable
private fun FormSheet(title: String, onDismiss: () -> Unit, onSave: () -> Unit, canSave: Boolean, onDelete: (() -> Unit)? = null, content: @Composable ColumnScope.() -> Unit) {
    AppSheet(onDismiss = onDismiss) { ctl ->
        Row(Modifier.fillMaxWidth().padding(start = 20.dp, end = 16.dp, bottom = 12.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(title, style = MaterialTheme.typography.titleLarge, color = P.text, modifier = Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
            if (onDelete != null) {
                Box(
                    Modifier.padding(end = 8.dp).size(44.dp).clip(RoundedCornerShape(14.dp)).background(P.danger.copy(alpha = 0.1f)).clickable { onDelete(); ctl.close() },
                    contentAlignment = Alignment.Center,
                ) { Icon(Icons.Outlined.DeleteOutline, contentDescription = S.delete, tint = P.danger) }
            }
            Box(
                Modifier.height(44.dp).clip(RoundedCornerShape(14.dp)).background(if (canSave) P.accent else P.line)
                    .clickable(enabled = canSave) { onSave(); ctl.close() }.padding(horizontal = 18.dp),
                contentAlignment = Alignment.Center,
            ) { Text(S.save, style = MaterialTheme.typography.labelLarge, color = P.onAccent, fontWeight = FontWeight.Bold) }
        }
        Column(Modifier.fillMaxWidth().weight(1f).verticalScroll(rememberScrollState()).imePadding().padding(horizontal = 20.dp)) {
            content()
            Spacer(Modifier.height(240.dp))   // room to scroll the last field above the keyboard / fold
        }
    }
}

@Composable
private fun Field(value: String, onChange: (String) -> Unit, label: String, number: Boolean = false, placeholder: String? = null) {
    OutlinedTextField(
        value = value, onValueChange = onChange, label = { Text(label) }, singleLine = true,
        placeholder = placeholder?.let { { Text(it) } },
        keyboardOptions = KeyboardOptions(keyboardType = if (number) KeyboardType.Decimal else KeyboardType.Text),
        shape = RoundedCornerShape(16.dp), colors = fieldColors(), modifier = Modifier.fillMaxWidth().padding(bottom = 10.dp),
    )
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun WalletChips(selected: String, onSelect: (String) -> Unit) {
    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(bottom = 10.dp)) {
        Money.wallets.forEach { w ->
            val sel = w.id == selected.ifBlank { Money.CASH }
            Row(
                Modifier.clip(RoundedCornerShape(16.dp)).background(if (sel) P.accent else P.card).border(1.dp, if (sel) P.accent else P.line, RoundedCornerShape(16.dp))
                    .clickable { onSelect(w.id) }.padding(horizontal = 12.dp, vertical = 8.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Icon(walletIcon(w.kind), null, tint = if (sel) P.onAccent else P.accent, modifier = Modifier.size(16.dp))
                Spacer(Modifier.width(6.dp))
                Text(Money.walletName(w.id), style = MaterialTheme.typography.labelLarge, color = if (sel) P.onAccent else P.text)
            }
        }
    }
}

@Composable
private fun IncomeSheet(today: LocalDate, onDone: (Boolean) -> Unit) {
    var title by remember { mutableStateOf("") }
    var amount by remember { mutableStateOf("") }
    var wallet by remember { mutableStateOf(Money.CASH) }
    val amt = amountOf(amount)
    FormSheet(S.addIncome, onDismiss = { onDone(false) }, canSave = amt != null, onSave = {
        Money.addIncome(Income(Money.newId(), title.trim(), amt!!, Prefs.currencyCode, wallet, millisOf(today), Fx.lockKey()))
        onDone(true)
    }) {
        Field(title, { title = it }, S.incomeFrom, placeholder = S.incomeFromHint)
        Field(amount, { amount = it }, S.amount + " (" + Prefs.currency + ")", number = true)
        Text(S.toWallet, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.padding(bottom = 8.dp))
        WalletChips(wallet) { wallet = it }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun WalletSheet(w: Wallet?, undo: (String, () -> Unit) -> Unit, onDone: () -> Unit) {
    var name by remember { mutableStateOf(if (w != null) Money.walletName(w.id) else "") }
    var kind by remember { mutableStateOf(w?.kind ?: "mobile") }
    var opening by remember { mutableStateOf(w?.opening?.takeIf { it != 0.0 }?.let { plainAmount(it) } ?: "") }
    val isCash = w?.id == Money.CASH
    var link by remember { mutableStateOf(w?.link ?: "") }
    var hidden by remember { mutableStateOf(w?.hidden ?: false) }
    var wcur by remember { mutableStateOf(w?.currency ?: "") }
    var senders by remember { mutableStateOf(w?.senders ?: "") }
    FormSheet(
        if (w == null) S.addWallet else S.editWallet, onDismiss = onDone, canSave = name.isNotBlank() || isCash,
        onDelete = if (w != null && !isCash) ({ Money.deleteWallet(w.id); undo(S.deleted) { Money.upsertWallet(w) } }) else null,
        onSave = {
            val open = amountOf(opening) ?: opening.trim().toDoubleOrNull() ?: 0.0
            Money.upsertWallet(Wallet(w?.id ?: ("w" + Money.newId()), if (isCash && name == S.walletCash) "" else name.trim(), if (isCash) "cash" else kind, open, link, hidden, wcur,
                senders.split(',', '\n').map { it.trim() }.filter { it.isNotBlank() }.joinToString(",")))
        },
    ) {
        if (w == null) {
            // quick picks
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(bottom = 12.dp)) {
                listOf("bKash" to "mobile", "Nagad" to "mobile", "Rocket" to "mobile", S.walletBank to "bank", S.walletCard to "card").forEach { (n, k) ->
                    Text(
                        n, style = MaterialTheme.typography.labelLarge, color = P.text,
                        modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(P.accentSoft).clickable { name = n; kind = k }.padding(horizontal = 12.dp, vertical = 8.dp),
                    )
                }
            }
        }
        Field(name, { name = it }, S.walletName)
        if (!isCash) {
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(bottom = 10.dp)) {
                listOf("mobile" to S.walletMobile, "bank" to S.walletBank, "card" to S.walletCard, "other" to S.others).forEach { (k, label) ->
                    val sel = kind == k
                    Row(
                        Modifier.clip(RoundedCornerShape(16.dp)).background(if (sel) P.accent else P.card).border(1.dp, if (sel) P.accent else P.line, RoundedCornerShape(16.dp))
                            .clickable { kind = k }.padding(horizontal = 12.dp, vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Icon(walletIcon(k), null, tint = if (sel) P.onAccent else P.accent, modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(6.dp))
                        Text(label, style = MaterialTheme.typography.labelLarge, color = if (sel) P.onAccent else P.text)
                    }
                }
            }
        }
        Field(opening, { opening = it }, S.openingBalance, number = true)
        if (!isCash) {
            Text(S.walletLink, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.padding(bottom = 8.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(bottom = 10.dp)) {
                listOf("" to S.linkAuto, "bkash" to "bKash", "nagad" to "Nagad", "rocket" to "Rocket", "upay" to "Upay", "bank" to S.bankWord, "none" to S.linkNone).forEach { (k, label) ->
                    val sel = link.substringBefore(":") == k
                    Text(label, style = MaterialTheme.typography.labelLarge, color = if (sel) P.onAccent else P.text,
                        modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(if (sel) P.accent else P.accentSoft).clickable { link = k }.padding(horizontal = 12.dp, vertical = 8.dp))
                }
            }
            Text(S.walletLinkHint, style = MaterialTheme.typography.bodySmall, color = P.muted, modifier = Modifier.padding(bottom = 12.dp))
            Field(senders, { senders = it }, S.walletSenders, placeholder = "01XXXXXXXXX, 16216")
            Text(S.walletSendersHint, style = MaterialTheme.typography.bodySmall, color = P.muted)
        }
        Spacer(Modifier.height(14.dp))
        Text(S.walletCurrency, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.padding(bottom = 8.dp))
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(bottom = 6.dp)) {
            (listOf("" to Prefs.currencyCode) + listOf("USD", "EUR", "GBP", "INR", "SAR", "AED", "MYR", "SGD").filter { it != Prefs.currencyCode }.map { it to it }).forEach { (k, label) ->
                val sel = wcur == k
                Text(label, style = MaterialTheme.typography.labelLarge, color = if (sel) P.onAccent else P.text,
                    modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(if (sel) P.accent else P.accentSoft).clickable { wcur = k }.padding(horizontal = 12.dp, vertical = 8.dp))
            }
        }
        Text(S.walletCurrencyHint, style = MaterialTheme.typography.bodySmall, color = P.muted, modifier = Modifier.padding(bottom = 12.dp))
        if (!isCash) Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).clickable { hidden = !hidden }.padding(vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
            Column(Modifier.weight(1f)) {
                Text(S.hideWallet, style = MaterialTheme.typography.bodyLarge, color = P.text)
                Text(S.hideWalletDesc, style = MaterialTheme.typography.bodySmall, color = P.muted)
            }
            androidx.compose.material3.Switch(checked = hidden, onCheckedChange = { hidden = it })
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun BudgetSheet(key0: String?, onDone: () -> Unit) {
    // the budget covers "all" spending, or one or more categories together ("food+health")
    var sel by remember { mutableStateOf(if (key0 == null) setOf(Category.entries.firstOrNull { !Money.budgets.containsKey(it.key) }?.key ?: "all") else catSet(key0)) }
    val key = if ("all" in sel) "all" else Category.entries.map { it.key }.filter { it in sel }.joinToString("+")
    var limit by remember { mutableStateOf(Money.budgets[key0 ?: key]?.let { plainAmount(it) } ?: "") }
    FormSheet(
        S.monthlyBudget, onDismiss = onDone, canSave = key.isNotBlank() && (amountOf(limit) != null || limit.isBlank()),
        onDelete = if (key0 != null && Money.budgets.containsKey(key0)) ({ Money.setBudget(key0, null) }) else null,
        onSave = {
            if (key0 != null && key0 != key) Money.setBudget(key0, null)
            Money.setBudget(key, amountOf(limit))
        },
    ) {
        Text(S.budgetFor, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.padding(bottom = 4.dp))
        Text(S.budgetMultiHint, style = MaterialTheme.typography.bodySmall, color = P.muted, modifier = Modifier.padding(bottom = 8.dp))
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(bottom = 12.dp)) {
            (listOf("all") + Category.entries.map { it.key }).forEach { k ->
                val on = k in sel
                Text(
                    if (k == "all") S.allSpending else S.categoryName(Category.of(k)),
                    style = MaterialTheme.typography.labelLarge, color = if (on) P.onAccent else P.text,
                    modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(if (on) P.accent else P.card).border(1.dp, if (on) P.accent else P.line, RoundedCornerShape(14.dp))
                        .clickable {
                            sel = when {
                                k == "all" -> setOf("all")
                                on -> (sel - k).ifEmpty { sel }
                                else -> sel - "all" + k
                            }
                            if (key0 == null) limit = Money.budgets[if ("all" in sel) "all" else Category.entries.map { it.key }.filter { it in sel }.joinToString("+")]?.let { plainAmount(it) } ?: ""
                        }.padding(horizontal = 12.dp, vertical = 8.dp),
                )
            }
        }
        Field(limit, { limit = it }, S.limitPerMonth + " (" + Prefs.currency + ")", number = true)
        Text(S.budgetAlertNote, style = MaterialTheme.typography.labelMedium, color = P.muted)
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun GoalSheet(g: Goal?, undo: (String, () -> Unit) -> Unit, onDone: () -> Unit) {
    var name by remember { mutableStateOf(g?.name ?: "") }
    var target by remember { mutableStateOf(g?.target?.let { plainAmount(it) } ?: "") }
    var saved by remember { mutableStateOf(g?.saved?.takeIf { it > 0 }?.let { plainAmount(it) } ?: "") }
    var add by remember { mutableStateOf("") }
    var deadline by remember { mutableStateOf(g?.deadline ?: "") }
    var gw by remember { mutableStateOf(g?.wallet ?: "") }
    FormSheet(
        if (g == null) S.newGoal else g.name, onDismiss = onDone, canSave = name.isNotBlank() && amountOf(target) != null,
        onDelete = g?.let { { Money.deleteGoal(it.id); undo(S.deleted) { Money.upsertGoal(it) } } },
        onSave = {
            val base = amountOf(saved) ?: 0.0
            Money.upsertGoal(Goal(g?.id ?: Money.newId(), name.trim(), amountOf(target)!!, base + (amountOf(add) ?: 0.0), deadline.trim(), gw))
        },
    ) {
        Field(name, { name = it }, S.goalName, placeholder = S.goalNameHint)
        Field(target, { target = it }, S.targetAmount, number = true)
        Text(S.goalWallet, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.padding(bottom = 8.dp))
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(bottom = 6.dp)) {
            (listOf("" to S.linkNone) + Money.wallets.map { it.id to Money.walletName(it.id) }).forEach { (id, label) ->
                val sel = gw == id
                Text(label, style = MaterialTheme.typography.labelLarge, color = if (sel) P.onAccent else P.text,
                    modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(if (sel) P.accent else P.accentSoft).clickable { gw = id }.padding(horizontal = 12.dp, vertical = 8.dp))
            }
        }
        Text(S.goalWalletHint, style = MaterialTheme.typography.bodySmall, color = P.muted, modifier = Modifier.padding(bottom = 10.dp))
        if (gw.isBlank()) {
            Field(saved, { saved = it }, S.savedSoFar, number = true)
            if (g != null) Field(add, { add = it }, S.addToGoal, number = true)
        }
        DateField(S.goalByLabel, deadline) { deadline = it }
    }
}

@Composable
private fun BillSheet(b: Bill?, undo: (String, () -> Unit) -> Unit, onDone: () -> Unit) {
    var item by remember { mutableStateOf(b?.item ?: "") }
    var amount by remember { mutableStateOf(b?.amount?.let { plainAmount(it) } ?: "") }
    var day by remember { mutableStateOf((b?.day ?: LocalDate.now().dayOfMonth).toString()) }
    var cat by remember { mutableStateOf(b?.category ?: "bills") }
    var wallet by remember { mutableStateOf(b?.wallet ?: Money.CASH) }
    var income by remember { mutableStateOf(b?.income ?: false) }
    var active by remember { mutableStateOf(b?.active ?: true) }
    val d = day.toIntOrNull()?.takeIf { it in 1..31 }
    FormSheet(
        if (b == null) S.newBill else b.item, onDismiss = onDone, canSave = item.isNotBlank() && amountOf(amount) != null && d != null,
        onDelete = b?.let { { Money.deleteBill(it.id); undo(S.deleted) { Money.upsertBill(it) } } },
        onSave = {
            // a new bill whose day has already passed this month starts from next month
            val today = LocalDate.now()
            val last = b?.lastPosted ?: if (d!! < today.dayOfMonth) YearMonth.from(today).toString() else ""
            Money.upsertBill(Bill(b?.id ?: Money.newId(), item.trim(), amountOf(amount)!!, cat, wallet, d!!, income, last, active))
        },
    ) {
        Segmented(listOf(S.billExpense, S.billIncome), if (income) 1 else 0) { income = it == 1 }
        Spacer(Modifier.height(12.dp))
        Field(item, { item = it }, S.billName, placeholder = if (income) S.salary else S.billNameHint)
        Field(amount, { amount = it }, S.amount + " (" + Prefs.currency + ")", number = true)
        Field(day, { day = it }, S.dayOfMonth, number = true)
        if (!income) {
            Text(S.category, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.padding(bottom = 8.dp))
            CategoryPickRow(cat) { cat = it }
        }
        Text(S.walletLabel, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.padding(bottom = 8.dp))
        WalletChips(wallet) { wallet = it }
        if (b != null) Row(verticalAlignment = Alignment.CenterVertically) {
            Text(S.active, style = MaterialTheme.typography.bodyLarge, color = P.text, modifier = Modifier.weight(1f))
            Switch(active, { active = it }, colors = SwitchDefaults.colors(checkedTrackColor = P.accent))
        }
        Text(S.billAutoNote, style = MaterialTheme.typography.labelMedium, color = P.muted)
    }
}

@Composable
private fun CategoryPickRow(selected: String, onPick: (String) -> Unit) {
    LazyRow(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(bottom = 12.dp)) {
        items(Category.entries.toList()) { c ->
            val sel = c.key == selected
            Row(
                Modifier.clip(RoundedCornerShape(16.dp)).background(if (sel) c.color().copy(alpha = 0.18f) else P.card)
                    .border(1.dp, if (sel) c.color() else P.line, RoundedCornerShape(16.dp)).clickable { onPick(c.key) }.padding(horizontal = 10.dp, vertical = 7.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Icon(c.icon(), null, tint = c.color(), modifier = Modifier.size(16.dp))
                Spacer(Modifier.width(5.dp))
                Text(S.categoryName(c), style = MaterialTheme.typography.labelLarge, color = P.text)
            }
        }
    }
}

@Composable
private fun DebtSheet(d: Debt?, undo: (String, () -> Unit) -> Unit, prefill: String = "", onDone: () -> Unit) {
    var person by remember { mutableStateOf(d?.person ?: prefill) }
    var amount by remember { mutableStateOf(d?.amount?.let { plainAmount(it) } ?: "") }
    var theyOwe by remember { mutableStateOf(d?.theyOwe ?: true) }
    var note by remember { mutableStateOf(d?.note ?: "") }
    var due by remember { mutableStateOf(d?.due ?: "") }
    var phone by remember { mutableStateOf(d?.phone ?: "") }
    var remind by remember { mutableStateOf((d?.remindAt ?: 0L) > 0 && d?.reminded != true) }
    var remindAt by remember { mutableStateOf(d?.remindAt ?: 0L) }
    val ctx = androidx.compose.ui.platform.LocalContext.current
    FormSheet(
        if (d == null) S.newDebt else d.person, onDismiss = onDone, canSave = person.isNotBlank() && amountOf(amount) != null,
        onDelete = d?.let { { Money.deleteDebt(it.id); undo(S.deleted) { Money.upsertDebt(it) } } },
        onSave = {
            val nd = Debt(d?.id ?: Money.newId(), person.trim(), amountOf(amount)!!, theyOwe, note.trim(), due.trim(), d?.settled ?: false, d?.time ?: System.currentTimeMillis(),
                phone.trim(), if (remind) remindAt else 0L, if (remind && remindAt == d?.remindAt) d.reminded else false)
            Money.upsertDebt(nd); DebtReminders.sync(ctx, nd)
        },
    ) {
        Segmented(listOf(S.theyOweMe, S.iOwe), if (theyOwe) 0 else 1) { theyOwe = it == 0 }
        Spacer(Modifier.height(12.dp))
        PersonField(person, phone) { n, p -> person = n; phone = p }
        Field(amount, { amount = it }, S.amount + " (" + Prefs.currency + ")", number = true)
        DateField(S.dueDateLabel, due) { due = it }
        ReminderFields(remind, remindAt) { on, at -> remind = on; remindAt = at }
        Field(note, { note = it }, S.note)
        if (d != null && !d.settled) {
            Row(
                Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(Color(0xFF1E9E61).copy(alpha = 0.12f))
                    .clickable { Money.upsertDebt(d.copy(settled = true)); onDone() }.padding(14.dp),
                verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.Center,
            ) {
                Icon(Icons.Filled.Check, null, tint = Color(0xFF1E9E61), modifier = Modifier.size(18.dp))
                Spacer(Modifier.width(6.dp))
                Text(S.markSettled, style = MaterialTheme.typography.labelLarge, color = Color(0xFF1E9E61), fontWeight = FontWeight.SemiBold)
            }
        }
    }
}


/** Tap to pick a date from a calendar (stored as YYYY-MM-DD); "×" clears it. */
@Composable
private fun DateField(label: String, value: String, onChange: (String) -> Unit) {
    val ctx = androidx.compose.ui.platform.LocalContext.current
    val d = runCatching { LocalDate.parse(value) }.getOrNull()
    Row(
        Modifier.fillMaxWidth().padding(bottom = 10.dp).clip(RoundedCornerShape(16.dp)).border(1.dp, P.line, RoundedCornerShape(16.dp))
            .clickable {
                val base = d ?: LocalDate.now().plusDays(7)
                android.app.DatePickerDialog(ctx, { _, y, m, day -> onChange(LocalDate.of(y, m + 1, day).toString()) }, base.year, base.monthValue - 1, base.dayOfMonth).show()
            }.padding(horizontal = 16.dp, vertical = 14.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Icon(androidx.compose.material.icons.Icons.Outlined.EventRepeat, null, tint = P.accent, modifier = Modifier.size(20.dp))
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text(label, style = MaterialTheme.typography.labelMedium, color = P.muted)
            Text(if (d != null) dateMedium(d) else S.pickDate, style = MaterialTheme.typography.bodyLarge, color = if (d != null) P.text else P.faint)
        }
        if (d != null) Box(Modifier.size(32.dp).clip(CircleShape).clickable { onChange("") }, contentAlignment = Alignment.Center) {
            Icon(androidx.compose.material.icons.Icons.Filled.Close, null, tint = P.faint, modifier = Modifier.size(16.dp))
        }
    }
}

/* ---------------------------------------------------------------- one wallet: balance + every transaction */

private class WLine(val key: String, val time: Long, val title: String, val sub: String, val delta: Double,
                    val icon: ImageVector, val tint: Color, val source: String, val open: () -> Unit)

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun WalletScreen(id: String, a: Actions) {
    val w = Money.wallets.firstOrNull { it.id == id }
    if (w == null) { LaunchedEffect(id) { a.back() }; return }
    val c = walletColor(w.kind)
    val bal = Money.balance(w.id)
    val ym = YearMonth.now()
    var sheet by remember { mutableStateOf<String?>(null) }
    var picked by remember { mutableStateOf<WLine?>(null) }
    var gap by remember { mutableStateOf<Adjust?>(null) }

    val lines = buildList {
        Store.expenses.filter { it.wallet.ifBlank { Money.CASH } == w.id }.forEach { e ->
            val cat = Category.of(e.category)
            add(WLine("e:${e.id}", e.time, e.item.ifBlank { S.categoryName(cat) }, S.categoryName(cat), -e.shown, cat.icon(), cat.color(), Money.sources["e:${e.id}"] ?: "") {
                a.openEditor(EditorRequest(e, e.date))
            })
        }
        Money.incomes.filter { it.wallet.ifBlank { Money.CASH } == w.id }.forEach { i ->
            add(WLine("i:${i.id}", i.time, i.title.ifBlank { if (i.isIncome) S.income else S.moneyInWord }, if (i.isIncome) S.income else S.moneyInWord, Money.incomeShown(i),
                if (i.isIncome) Icons.Outlined.Payments else Icons.Outlined.SouthWest, Green, Money.sources["i:${i.id}"] ?: "") {})
        }
        Money.transfers.filter { it.from == w.id || it.to == w.id }.forEach { t ->
            val out = t.from == w.id
            add(WLine("t:${t.id}", t.time,
                if (out) S.movedTo(Money.walletName(t.to)) else S.movedFrom(Money.walletName(t.from)),
                t.note.ifBlank { S.transferWord }, if (out) -Money.transferShown(t) else Money.transferShown(t),
                Icons.Outlined.SwapHoriz, Color(0xFF2F6FDE), Money.sources["t:${t.id}"] ?: "") {})
        }
        Money.adjusts.filter { it.wallet == w.id }.forEach { j ->
            add(WLine("a:${j.id}", j.time, j.note.ifBlank { S.balanceFixed }, S.balanceFixed, Money.adjustShown(j), Icons.Outlined.Tune, P.muted, Money.sources["a:${j.id}"] ?: "") {})
        }
    }.sortedByDescending { it.time }
    val monthIn = lines.filter { it.delta > 0 && YearMonth.from(Instant.ofEpochMilli(it.time).atZone(ZoneId.systemDefault())) == ym }.sumOf { it.delta }
    val monthOut = lines.filter { it.delta < 0 && YearMonth.from(Instant.ofEpochMilli(it.time).atZone(ZoneId.systemDefault())) == ym }.sumOf { -it.delta }

    Column(Modifier.fillMaxSize()) {
        SubTopBar(Money.walletName(w.id), a.back)
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 8.dp, bottom = 40.dp)) {
            item {
                Column(
                    Modifier.fillMaxWidth().clip(RoundedCornerShape(26.dp)).background(Brush.linearGradient(listOf(c, c.copy(alpha = 0.78f)))).padding(20.dp),
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Box(Modifier.size(40.dp).clip(RoundedCornerShape(12.dp)).background(Color.White.copy(alpha = 0.18f)), contentAlignment = Alignment.Center) {
                            Icon(walletIcon(w.kind), null, tint = Color.White, modifier = Modifier.size(21.dp))
                        }
                        Spacer(Modifier.width(12.dp))
                        Text(S.balanceWord, style = MaterialTheme.typography.labelLarge, color = Color.White.copy(alpha = 0.8f), modifier = Modifier.weight(1f))
                        val prov = Money.providerOf(w)
                        if (prov.isNotBlank() && prov != "none" && DetectPrefs.on) Text(S.autoOn, style = MaterialTheme.typography.labelSmall, color = Color.White,
                            modifier = Modifier.clip(RoundedCornerShape(8.dp)).background(Color.White.copy(alpha = 0.18f)).padding(horizontal = 8.dp, vertical = 3.dp))
                    }
                    Spacer(Modifier.height(10.dp))
                    AnimatedMoney(bal, MaterialTheme.typography.headlineLarge.copy(fontWeight = FontWeight.Bold), Color.White)
                    foreignLine(w, bal)?.let { Text(it, style = MaterialTheme.typography.titleSmall, color = Color.White.copy(alpha = 0.85f)) }
                    Spacer(Modifier.height(12.dp))
                    Row {
                        Column(Modifier.weight(1f)) {
                            Text(S.inThisMonth, style = MaterialTheme.typography.labelMedium, color = Color.White.copy(alpha = 0.75f))
                            Text("+" + money(monthIn), style = MaterialTheme.typography.titleSmall, color = Color.White, fontWeight = FontWeight.SemiBold)
                        }
                        Column(Modifier.weight(1f)) {
                            Text(S.outThisMonth, style = MaterialTheme.typography.labelMedium, color = Color.White.copy(alpha = 0.75f))
                            Text("−" + money(monthOut), style = MaterialTheme.typography.titleSmall, color = Color.White, fontWeight = FontWeight.SemiBold)
                        }
                    }
                }
                Spacer(Modifier.height(12.dp))
                // six equal buttons, two rows of three
                Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        WAction(Icons.Outlined.ManageSearch, S.quickScan, Modifier.weight(1f)) { sheet = "scan" }
                        WAction(Icons.Outlined.AddPhotoAlternate, S.fromPhotoShort, Modifier.weight(1f)) { sheet = "photo" }
                        WAction(Icons.Outlined.UploadFile, S.importShort, Modifier.weight(1f)) { sheet = "import" }
                    }
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        WAction(Icons.Outlined.Tune, S.setBalance, Modifier.weight(1f)) { sheet = "balance" }
                        WAction(Icons.Outlined.Description, S.statementShort, Modifier.weight(1f)) { sheet = "statement" }
                        WAction(Icons.Outlined.Edit, S.edit, Modifier.weight(1f)) { sheet = "edit" }
                    }
                }
                WalletAlerts(w) { gap = it }
                MoneySection(S.walletTxns, S.transferWord) { sheet = "transfer" }
                if (lines.isEmpty()) Card { EmptyLine(Icons.AutoMirrored.Outlined.ReceiptLong, S.noWalletTxns) { sheet = "transfer" } }
            }
            val byDay = lines.groupBy { Instant.ofEpochMilli(it.time).atZone(ZoneId.systemDefault()).toLocalDate() }
            byDay.forEach { (day, list) ->
                item(key = "d$day") {
                    Row(Modifier.fillMaxWidth().padding(start = 6.dp, end = 6.dp, top = 12.dp, bottom = 6.dp)) {
                        Text(dateFull(day), style = MaterialTheme.typography.labelLarge, color = P.muted, fontWeight = FontWeight.SemiBold, modifier = Modifier.weight(1f))
                        val net = list.sumOf { it.delta }
                        Text((if (net >= 0) "+" else "−") + money(kotlin.math.abs(net)), style = MaterialTheme.typography.labelLarge, color = P.muted)
                    }
                    Card {
                        list.forEachIndexed { i, l ->
                            if (i > 0) Box(Modifier.padding(horizontal = 14.dp).fillMaxWidth().height(1.dp).background(P.line))
                            Row(Modifier.fillMaxWidth().clickable { if (l.key.startsWith("e:")) l.open() else picked = l }.padding(horizontal = 14.dp, vertical = 11.dp), verticalAlignment = Alignment.CenterVertically) {
                                IconTile(l.icon, l.tint)
                                Spacer(Modifier.width(12.dp))
                                Column(Modifier.weight(1f)) {
                                    Text(l.title, style = MaterialTheme.typography.bodyLarge, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                    Row(verticalAlignment = Alignment.CenterVertically) {
                                        val dt = Instant.ofEpochMilli(l.time).atZone(ZoneId.systemDefault())
                                        Text(digits("%02d:%02d".format(dt.hour, dt.minute)) + " · " + l.sub, style = MaterialTheme.typography.labelMedium, color = P.muted, maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.weight(1f, fill = false))
                                        SourceChip(l.source)
                                    }
                                }
                                Spacer(Modifier.width(8.dp))
                                Text((if (l.delta >= 0) "+" else "−") + money(kotlin.math.abs(l.delta)), style = MaterialTheme.typography.titleSmall,
                                    color = if (l.delta >= 0) Green else P.text, fontWeight = FontWeight.SemiBold)
                            }
                        }
                    }
                }
            }
        }
    }

    when (sheet) {
        "transfer" -> TransferSheet(w.id, a.toastUndo, onDone = { sheet = null })
        "balance" -> SetBalanceSheet(w.id, onDone = { sheet = null })
        "edit" -> WalletSheet(w, a.toastUndo, onDone = { sheet = null })
        "statement" -> StatementSheet(w.id, a, onDone = { sheet = null })
        "scan" -> QuickScanSheet(w, a, onDone = { sheet = null })
        "import" -> WalletImportSheet(w, a, onDone = { sheet = null })
        "photo" -> PhotoReadSheet(w, a, onDone = { sheet = null })
    }
    gap?.let { g -> ResolveGapSheet(g, a) { gap = null } }
    picked?.let { l ->
        AppSheet(onDismiss = { picked = null }) { ctl ->
            Column(Modifier.fillMaxWidth().padding(horizontal = 20.dp)) {
                Text(l.title, style = MaterialTheme.typography.titleLarge, color = P.text, fontWeight = FontWeight.Bold)
                val dt = Instant.ofEpochMilli(l.time).atZone(ZoneId.systemDefault())
                Text(dateFull(dt.toLocalDate()) + " " + digits("%02d:%02d".format(dt.hour, dt.minute)) + " · " + l.sub, style = MaterialTheme.typography.bodySmall, color = P.muted)
                Spacer(Modifier.height(10.dp))
                Text((if (l.delta >= 0) "+" else "−") + money(kotlin.math.abs(l.delta)), style = MaterialTheme.typography.headlineSmall, color = if (l.delta >= 0) Green else P.text, fontWeight = FontWeight.Bold)
                Spacer(Modifier.height(16.dp))
                Row(
                    Modifier.fillMaxWidth().height(50.dp).clip(RoundedCornerShape(16.dp)).background(P.danger.copy(alpha = 0.1f)).clickable {
                        val (k, idText) = l.key.split(":").let { it[0] to it[1] }
                        val pid = idText.toLong()
                        when (k) {
                            "i" -> Money.incomes.firstOrNull { it.id == pid }?.let { inc -> Money.deleteIncome(pid); a.toastUndo(S.deleted) { Money.addIncome(inc) } }
                            "t" -> Money.transfers.firstOrNull { it.id == pid }?.let { t -> Money.deleteTransfer(pid); a.toastUndo(S.deleted) { Money.addTransfer(t) } }
                            "a" -> Money.adjusts.firstOrNull { it.id == pid }?.let { j -> Money.deleteAdjust(pid); a.toastUndo(S.deleted) { Money.addAdjust(j) } }
                        }
                        ctl.close()
                    },
                    verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.Center,
                ) {
                    Icon(Icons.Outlined.DeleteOutline, null, tint = P.danger, modifier = Modifier.size(18.dp))
                    Spacer(Modifier.width(6.dp))
                    Text(S.delete, style = MaterialTheme.typography.labelLarge, color = P.danger, fontWeight = FontWeight.SemiBold)
                }
                Spacer(Modifier.height(24.dp))
            }
        }
    }
}

@Composable
private fun WAction(icon: ImageVector, label: String, modifier: Modifier, onClick: () -> Unit) {
    Column(
        modifier.height(74.dp).clip(RoundedCornerShape(18.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(18.dp)).clickable(onClick = onClick).padding(horizontal = 4.dp),
        horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center,
    ) {
        Icon(icon, null, tint = P.accent, modifier = Modifier.size(20.dp))
        Spacer(Modifier.height(4.dp))
        Text(label, style = MaterialTheme.typography.labelMedium, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis)
    }
}

/** Small marker for entries that came from voice, an SMS or a notification. */
@Composable
private fun SourceChip(source: String) {
    val (icon, label) = when (source) {
        "voice" -> Icons.Outlined.Mic to S.voiceWord
        "sms" -> Icons.Outlined.Sms to "SMS"
        "notif" -> Icons.Outlined.Notifications to S.notifWord
        "photo" -> Icons.Outlined.Image to S.photoWord
        else -> return
    }
    Spacer(Modifier.width(6.dp))
    Row(Modifier.clip(RoundedCornerShape(6.dp)).background(P.accentSoft).padding(horizontal = 5.dp, vertical = 1.dp), verticalAlignment = Alignment.CenterVertically) {
        Icon(icon, null, tint = P.accent, modifier = Modifier.size(10.dp))
        Spacer(Modifier.width(3.dp))
        Text(label, style = MaterialTheme.typography.labelSmall, color = P.accent)
    }
}

/** Move money between two wallets. */
@Composable
private fun TransferSheet(from0: String, undo: (String, () -> Unit) -> Unit, onDone: () -> Unit) {
    var from by remember { mutableStateOf(from0) }
    var to by remember { mutableStateOf(Money.wallets.firstOrNull { it.id != from0 }?.id ?: Money.CASH) }
    var amount by remember { mutableStateOf("") }
    var note by remember { mutableStateOf("") }
    FormSheet(
        S.transferWord, onDismiss = onDone, canSave = amountOf(amount) != null && from != to,
        onSave = {
            val t = Transfer(Money.newId(), from, to, amountOf(amount)!!, Prefs.currencyCode, System.currentTimeMillis(), note.trim(), Fx.lockKey())
            Money.addTransfer(t)
        },
    ) {
        Text(S.fromWallet, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.padding(bottom = 8.dp))
        WalletChips(from) { from = it }
        Text(S.toWallet, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.padding(bottom = 8.dp))
        WalletChips(to) { to = it }
        Field(amount, { amount = it }, S.amount + " (" + Prefs.currency + ")", number = true)
        Field(note, { note = it }, S.note)
    }
}

/** Set the exact balance (adds a correction for the difference). */
@Composable
private fun SetBalanceSheet(walletId: String, onDone: () -> Unit) {
    var value by remember { mutableStateOf(plainAmount(Money.balance(walletId))) }
    FormSheet(
        S.setBalance, onDismiss = onDone, canSave = amountOf(value) != null || value.trim().toDoubleOrNull() != null,
        onSave = { Money.setBalance(walletId, amountOf(value) ?: value.trim().toDouble(), S.balanceFixed) },
    ) {
        Text(S.setBalanceHint, style = MaterialTheme.typography.bodySmall, color = P.muted, modifier = Modifier.padding(bottom = 10.dp))
        Field(value, { value = it }, S.balanceWord + " (" + Prefs.currency + ")", number = true)
    }
}
