package com.rakib.ledgerly

import androidx.compose.animation.animateContentSize
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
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
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.outlined.AccountBalance
import androidx.compose.material.icons.outlined.AccountBalanceWallet
import androidx.compose.material.icons.outlined.CreditCard
import androidx.compose.material.icons.outlined.DeleteOutline
import androidx.compose.material.icons.outlined.EventRepeat
import androidx.compose.material.icons.outlined.Flag
import androidx.compose.material.icons.outlined.Handshake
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
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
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
@Composable
fun MoneyScreen(today: LocalDate, a: Actions, focus: String? = null) {
    val ym = YearMonth.from(today)
    var sheet by remember { mutableStateOf<String?>(null) }
    var editWallet by remember { mutableStateOf<Wallet?>(null) }
    var editGoal by remember { mutableStateOf<Goal?>(null) }
    var editBill by remember { mutableStateOf<Bill?>(null) }
    var editDebt by remember { mutableStateOf<Debt?>(null) }
    var budgetKey by remember { mutableStateOf<String?>(null) }

    val income = Money.incomeIn(ym)
    val spent = Money.spentIn(ym)
    val listState = androidx.compose.foundation.lazy.rememberLazyListState()
    val hasIncome = Money.incomes.any { YearMonth.from(it.date) == ym }
    androidx.compose.runtime.LaunchedEffect(focus) { if (focus == "debts") { kotlinx.coroutines.delay(250); listState.animateScrollToItem(if (hasIncome) 6 else 5) } }

    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.moneyTitle, a.back)
        LazyColumn(Modifier.weight(1f), state = listState, contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 12.dp, bottom = 32.dp)) {
            // balance
            item {
                Column(
                    Modifier.fillMaxWidth().clip(RoundedCornerShape(26.dp)).background(Brush.linearGradient(listOf(P.hero, P.heroEnd))).padding(20.dp),
                ) {
                    Text(S.totalBalance, style = MaterialTheme.typography.labelLarge, color = P.heroMuted)
                    Spacer(Modifier.height(2.dp))
                    AnimatedMoney(Money.totalBalance(), MaterialTheme.typography.headlineLarge, P.heroText)
                    Spacer(Modifier.height(14.dp))
                    Row(Modifier.fillMaxWidth()) {
                        HeroFigure(S.incomeThisMonth, money(income), Modifier.weight(1f))
                        HeroFigure(S.spentThisMonth, money(spent), Modifier.weight(1f))
                        HeroFigure(S.savedThisMonth, money(income - spent), Modifier.weight(1f))
                    }
                    Spacer(Modifier.height(14.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        HeroButton(S.addIncome) { sheet = "income" }
                        HeroButton(S.addWallet) { editWallet = null; sheet = "wallet" }
                    }
                }
            }
            // wallets
            item {
                Spacer(Modifier.height(20.dp))
                SectionLabel(S.wallets)
                LazyRow(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    items(Money.wallets.toList(), key = { it.id }) { w ->
                        Column(
                            Modifier.widthIn(min = 132.dp).clip(RoundedCornerShape(20.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(20.dp))
                                .clickable { editWallet = w; sheet = "wallet" }.padding(14.dp),
                        ) {
                            Box(Modifier.size(34.dp).clip(RoundedCornerShape(11.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
                                Icon(walletIcon(w.kind), null, tint = P.accent, modifier = Modifier.size(18.dp))
                            }
                            Spacer(Modifier.height(10.dp))
                            Text(Money.walletName(w.id), style = MaterialTheme.typography.labelLarge, color = P.muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
                            Text(money(Money.balance(w.id)), style = MaterialTheme.typography.titleMedium, color = P.text, fontWeight = FontWeight.SemiBold, maxLines = 1)
                        }
                    }
                }
            }
            // income this month
            val monthIncome = Money.incomes.filter { YearMonth.from(it.date) == ym }.sortedByDescending { it.time }
            if (monthIncome.isNotEmpty()) item {
                Spacer(Modifier.height(20.dp))
                SectionLabel(S.incomeThisMonth)
                Panel(padding = 0.dp) {
                    monthIncome.forEachIndexed { i, inc ->
                        if (i > 0) Divider(16.dp)
                        Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                            Column(Modifier.weight(1f)) {
                                Text(inc.title.ifBlank { S.income }, style = MaterialTheme.typography.bodyLarge, color = P.text, maxLines = 1)
                                Text(dateShort(inc.date) + " · " + Money.walletName(inc.wallet), style = MaterialTheme.typography.labelMedium, color = P.muted)
                            }
                            Text("+" + money(Money.incomeShown(inc)), style = MaterialTheme.typography.bodyLarge, color = Color(0xFF1E9E61), fontWeight = FontWeight.SemiBold)
                            Box(Modifier.padding(start = 6.dp).size(32.dp).clip(CircleShape).clickable { Money.deleteIncome(inc.id); a.toastUndo(S.deleted) { Money.addIncome(inc) } }, contentAlignment = Alignment.Center) {
                                Icon(Icons.Outlined.DeleteOutline, null, tint = P.faint, modifier = Modifier.size(18.dp))
                            }
                        }
                    }
                }
            }
            // budget
            item {
                Spacer(Modifier.height(20.dp))
                SectionHeader(S.monthlyBudget, S.edit) { budgetKey = "all"; sheet = "budget" }
                Panel {
                    val all = Money.budgets["all"]
                    if (all == null && Money.budgets.isEmpty()) {
                        EmptyRow(Icons.Outlined.Savings, S.budgetEmpty) { budgetKey = "all"; sheet = "budget" }
                    } else {
                        if (all != null) BudgetBar(S.allSpending, spent, all) { budgetKey = "all"; sheet = "budget" }
                        Money.budgets.filterKeys { it != "all" }.forEach { (k, limit) ->
                            Spacer(Modifier.height(12.dp))
                            BudgetBar(S.categoryName(Category.of(k)), Money.spentIn(ym, k), limit) { budgetKey = k; sheet = "budget" }
                        }
                        Spacer(Modifier.height(10.dp))
                        Text(S.addCategoryBudget, style = MaterialTheme.typography.labelLarge, color = P.accent, modifier = Modifier.clip(RoundedCornerShape(10.dp)).clickable { budgetKey = null; sheet = "budget" }.padding(vertical = 6.dp))
                    }
                }
            }
            // goals
            item {
                Spacer(Modifier.height(20.dp))
                SectionHeader(S.goals, S.add) { editGoal = null; sheet = "goal" }
                Panel(padding = if (Money.goals.isEmpty()) 16.dp else 0.dp) {
                    if (Money.goals.isEmpty()) EmptyRow(Icons.Outlined.Flag, S.goalsEmpty) { editGoal = null; sheet = "goal" }
                    Money.goals.forEachIndexed { i, g ->
                        if (i > 0) Divider(16.dp)
                        val k = if (g.target > 0) (g.saved / g.target).toFloat().coerceIn(0f, 1f) else 0f
                        val anim by animateFloatAsState(k, tween(700), label = "goal")
                        Column(Modifier.fillMaxWidth().clickable { editGoal = g; sheet = "goal" }.padding(16.dp)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Text(g.name, style = MaterialTheme.typography.bodyLarge, color = P.text, modifier = Modifier.weight(1f), maxLines = 1)
                                Text(digits((k * 100).toInt()) + "%", style = MaterialTheme.typography.labelLarge, color = P.accent, fontWeight = FontWeight.SemiBold)
                            }
                            Spacer(Modifier.height(8.dp))
                            Progress(anim, P.accent)
                            Spacer(Modifier.height(6.dp))
                            Text(money(g.saved) + " / " + money(g.target) + (goalHint(g, today)?.let { " · $it" } ?: ""), style = MaterialTheme.typography.labelMedium, color = P.muted)
                        }
                    }
                }
            }
            // bills
            item {
                Spacer(Modifier.height(20.dp))
                SectionHeader(S.bills, S.add) { editBill = null; sheet = "bill" }
                Panel(padding = if (Money.bills.isEmpty()) 16.dp else 0.dp) {
                    if (Money.bills.isEmpty()) EmptyRow(Icons.Outlined.EventRepeat, S.billsEmpty) { editBill = null; sheet = "bill" }
                    Money.bills.sortedBy { Money.nextDate(it, today) }.forEachIndexed { i, b ->
                        if (i > 0) Divider(66.dp)
                        Row(Modifier.fillMaxWidth().clickable { editBill = b; sheet = "bill" }.padding(horizontal = 16.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                            if (b.income) Box(Modifier.size(38.dp).clip(RoundedCornerShape(10.dp)).background(Color(0xFF1E9E61).copy(alpha = 0.13f)), contentAlignment = Alignment.Center) {
                                Icon(Icons.Outlined.Payments, null, tint = Color(0xFF1E9E61), modifier = Modifier.size(20.dp))
                            } else CategoryBadge(Category.of(b.category))
                            Spacer(Modifier.width(12.dp))
                            Column(Modifier.weight(1f)) {
                                Text(b.item, style = MaterialTheme.typography.bodyLarge, color = if (b.active) P.text else P.faint, maxLines = 1)
                                Text(S.everyMonthOn(b.day) + " · " + S.next + " " + dateShort(Money.nextDate(b, today)), style = MaterialTheme.typography.labelMedium, color = P.muted)
                            }
                            Text((if (b.income) "+" else "") + money(b.amount), style = MaterialTheme.typography.bodyLarge, color = if (b.income) Color(0xFF1E9E61) else P.text, fontWeight = FontWeight.SemiBold)
                        }
                    }
                }
            }
            // debts
            item {
                Spacer(Modifier.height(20.dp))
                SectionHeader(S.debts, S.add) { editDebt = null; sheet = "debt" }
                Panel(padding = 0.dp) {
                    Row(Modifier.fillMaxWidth().padding(16.dp)) {
                        StatBlock(S.theyOweMe, money(Money.owedToMe()), Modifier.weight(1f), valueColor = Color(0xFF1E9E61))
                        StatBlock(S.iOwe, money(Money.iOwe()), Modifier.weight(1f), valueColor = P.danger)
                    }
                    val open = Money.debts.filter { !it.settled }.sortedBy { it.due.ifBlank { "9999" } }
                    if (open.isEmpty()) Box(Modifier.padding(start = 16.dp, end = 16.dp, bottom = 16.dp)) { EmptyRow(Icons.Outlined.Handshake, S.debtsEmpty) { editDebt = null; sheet = "debt" } }
                    open.forEach { d ->
                        Divider(16.dp)
                        Row(Modifier.fillMaxWidth().clickable { editDebt = d; sheet = "debt" }.padding(horizontal = 16.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                            Column(Modifier.weight(1f)) {
                                Text(d.person, style = MaterialTheme.typography.bodyLarge, color = P.text, maxLines = 1)
                                Text(
                                    (if (d.theyOwe) S.theyOweMe else S.iOwe) + (if (d.due.isNotBlank()) " · " + S.dueOn + " " + runCatching { dateShort(LocalDate.parse(d.due)) }.getOrDefault(d.due) else ""),
                                    style = MaterialTheme.typography.labelMedium, color = P.muted,
                                )
                            }
                            Text(money(d.amount), style = MaterialTheme.typography.bodyLarge, color = if (d.theyOwe) Color(0xFF1E9E61) else P.danger, fontWeight = FontWeight.SemiBold)
                        }
                    }
                }
            }
        }
    }

    when (sheet) {
        "income" -> IncomeSheet(today, onDone = { sheet = null; if (it) a.toast(S.incomeAdded) })
        "wallet" -> WalletSheet(editWallet, a.toastUndo, onDone = { sheet = null })
        "budget" -> BudgetSheet(budgetKey, onDone = { sheet = null })
        "goal" -> GoalSheet(editGoal, a.toastUndo, onDone = { sheet = null })
        "bill" -> BillSheet(editBill, a.toastUndo, onDone = { sheet = null })
        "debt" -> DebtSheet(editDebt, a.toastUndo, onDone = { sheet = null })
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
private fun SectionHeader(title: String, action: String, onAction: () -> Unit) {
    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.weight(1f)) { SectionLabel(title) }
        Text(action, style = MaterialTheme.typography.labelLarge, color = P.accent, modifier = Modifier.padding(bottom = 8.dp).clip(RoundedCornerShape(10.dp)).clickable(onClick = onAction).padding(horizontal = 8.dp, vertical = 4.dp))
    }
}

@Composable
private fun EmptyRow(icon: ImageVector, text: String, onClick: () -> Unit) {
    Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).clickable(onClick = onClick).padding(vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.size(38.dp).clip(RoundedCornerShape(11.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
            Icon(icon, null, tint = P.accent, modifier = Modifier.size(20.dp))
        }
        Spacer(Modifier.width(12.dp))
        Text(text, style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.weight(1f))
        Icon(Icons.Filled.Add, null, tint = P.accent, modifier = Modifier.size(20.dp))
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
    FormSheet(
        if (w == null) S.addWallet else S.editWallet, onDismiss = onDone, canSave = name.isNotBlank() || isCash,
        onDelete = if (w != null && !isCash) ({ Money.deleteWallet(w.id); undo(S.deleted) { Money.upsertWallet(w) } }) else null,
        onSave = {
            val open = amountOf(opening) ?: opening.trim().toDoubleOrNull() ?: 0.0
            Money.upsertWallet(Wallet(w?.id ?: ("w" + Money.newId()), if (isCash && name == S.walletCash) "" else name.trim(), if (isCash) "cash" else kind, open))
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
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun BudgetSheet(key0: String?, onDone: () -> Unit) {
    var key by remember { mutableStateOf(key0 ?: (Category.entries.firstOrNull { !Money.budgets.containsKey(it.key) }?.key ?: "all")) }
    var limit by remember { mutableStateOf(Money.budgets[key]?.let { plainAmount(it) } ?: "") }
    FormSheet(
        S.monthlyBudget, onDismiss = onDone, canSave = amountOf(limit) != null || limit.isBlank(),
        onDelete = if (Money.budgets.containsKey(key)) ({ Money.setBudget(key, null) }) else null,
        onSave = { Money.setBudget(key, amountOf(limit)) },
    ) {
        Text(S.budgetFor, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.padding(bottom = 8.dp))
        FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(bottom = 12.dp)) {
            (listOf("all") + Category.entries.map { it.key }).forEach { k ->
                val sel = k == key
                Text(
                    if (k == "all") S.allSpending else S.categoryName(Category.of(k)),
                    style = MaterialTheme.typography.labelLarge, color = if (sel) P.onAccent else P.text,
                    modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(if (sel) P.accent else P.card).border(1.dp, if (sel) P.accent else P.line, RoundedCornerShape(14.dp))
                        .clickable { key = k; limit = Money.budgets[k]?.let { plainAmount(it) } ?: "" }.padding(horizontal = 12.dp, vertical = 8.dp),
                )
            }
        }
        Field(limit, { limit = it }, S.limitPerMonth + " (" + Prefs.currency + ")", number = true)
        Text(S.budgetAlertNote, style = MaterialTheme.typography.labelMedium, color = P.muted)
    }
}

@Composable
private fun GoalSheet(g: Goal?, undo: (String, () -> Unit) -> Unit, onDone: () -> Unit) {
    var name by remember { mutableStateOf(g?.name ?: "") }
    var target by remember { mutableStateOf(g?.target?.let { plainAmount(it) } ?: "") }
    var saved by remember { mutableStateOf(g?.saved?.takeIf { it > 0 }?.let { plainAmount(it) } ?: "") }
    var add by remember { mutableStateOf("") }
    var deadline by remember { mutableStateOf(g?.deadline ?: "") }
    FormSheet(
        if (g == null) S.newGoal else g.name, onDismiss = onDone, canSave = name.isNotBlank() && amountOf(target) != null,
        onDelete = g?.let { { Money.deleteGoal(it.id); undo(S.deleted) { Money.upsertGoal(it) } } },
        onSave = {
            val base = amountOf(saved) ?: 0.0
            Money.upsertGoal(Goal(g?.id ?: Money.newId(), name.trim(), amountOf(target)!!, base + (amountOf(add) ?: 0.0), deadline.trim()))
        },
    ) {
        Field(name, { name = it }, S.goalName, placeholder = S.goalNameHint)
        Field(target, { target = it }, S.targetAmount, number = true)
        Field(saved, { saved = it }, S.savedSoFar, number = true)
        if (g != null) Field(add, { add = it }, S.addToGoal, number = true)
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
private fun DebtSheet(d: Debt?, undo: (String, () -> Unit) -> Unit, onDone: () -> Unit) {
    var person by remember { mutableStateOf(d?.person ?: "") }
    var amount by remember { mutableStateOf(d?.amount?.let { plainAmount(it) } ?: "") }
    var theyOwe by remember { mutableStateOf(d?.theyOwe ?: true) }
    var note by remember { mutableStateOf(d?.note ?: "") }
    var due by remember { mutableStateOf(d?.due ?: "") }
    FormSheet(
        if (d == null) S.newDebt else d.person, onDismiss = onDone, canSave = person.isNotBlank() && amountOf(amount) != null,
        onDelete = d?.let { { Money.deleteDebt(it.id); undo(S.deleted) { Money.upsertDebt(it) } } },
        onSave = { Money.upsertDebt(Debt(d?.id ?: Money.newId(), person.trim(), amountOf(amount)!!, theyOwe, note.trim(), due.trim(), d?.settled ?: false, d?.time ?: System.currentTimeMillis())) },
    ) {
        Segmented(listOf(S.theyOweMe, S.iOwe), if (theyOwe) 0 else 1) { theyOwe = it == 0 }
        Spacer(Modifier.height(12.dp))
        Field(person, { person = it }, S.person)
        Field(amount, { amount = it }, S.amount + " (" + Prefs.currency + ")", number = true)
        DateField(S.dueDateLabel, due) { due = it }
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
