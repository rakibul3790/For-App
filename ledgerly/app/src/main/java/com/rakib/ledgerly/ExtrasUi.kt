package com.rakib.ledgerly

import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.Canvas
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
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.ReceiptLong
import androidx.compose.material.icons.filled.ArrowDownward
import androidx.compose.material.icons.filled.ArrowUpward
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowLeft
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowRight
import androidx.compose.material.icons.automirrored.outlined.StickyNote2
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material.icons.outlined.AccountBalanceWallet
import androidx.compose.material.icons.outlined.EmojiEvents
import androidx.compose.material.icons.outlined.LocalFireDepartment
import androidx.compose.material.icons.outlined.TouchApp
import androidx.compose.material.icons.outlined.Widgets
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import java.time.DayOfWeek
import java.time.LocalDate
import java.time.YearMonth

private val Green = Color(0xFF1E9E61)

/* ---------------------------------------------------------------- split a bill */

/**
 * Split a bill equally. Your share becomes an expense; everyone else's share goes to Lent & borrowed
 * (they owe you if you paid, you owe the payer if someone else paid).
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun SplitBillSheet(today: LocalDate, onDone: (String?) -> Unit) {
    var what by remember { mutableStateOf("") }
    var total by remember { mutableStateOf("") }
    var nameInput by remember { mutableStateOf("") }
    val people = remember { mutableStateListOf<String>() }
    var payer by remember { mutableStateOf<String?>(null) }    // null = me
    var cats by remember { mutableStateOf(setOf("food")) }
    var saved by remember { mutableStateOf<String?>(null) }
    val amt = amountOf(total)
    val n = people.size + 1
    val share = if (amt != null && n > 0) amt / n else 0.0
    fun addName() { nameInput.split(",").map { it.trim() }.filter { it.isNotBlank() && it !in people }.forEach { people += it }; nameInput = "" }
    AppSheet(onDismiss = { onDone(saved) }) { ctl ->
        Row(Modifier.fillMaxWidth().padding(start = 20.dp, end = 16.dp, bottom = 12.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(S.splitBill, style = MaterialTheme.typography.titleLarge, color = P.text, modifier = Modifier.weight(1f))
            val ok = amt != null && people.isNotEmpty()
            Box(
                Modifier.height(44.dp).clip(RoundedCornerShape(14.dp)).background(if (ok) P.accent else P.line)
                    .clickable(enabled = ok) {
                        val label = what.trim().ifBlank { S.splitBill }
                        if (payer == null) {
                            Store.add(Expense(Store.newId(), label, share, cat, millisOf(today), note = S.splitNote(n), currency = Prefs.currencyCode, rateDate = Fx.lockKey()))
                            people.forEach { Money.upsertDebt(Debt(Money.newId(), it, share, theyOwe = true, note = label)) }
                        } else {
                            Store.add(Expense(Store.newId(), label, share, cat, millisOf(today), note = S.splitNote(n), currency = Prefs.currencyCode, rateDate = Fx.lockKey()))
                            Money.upsertDebt(Debt(Money.newId(), payer!!, share, theyOwe = false, note = label))
                        }
                        saved = S.splitSaved(money(share))
                        ctl.close()
                    }.padding(horizontal = 18.dp),
                contentAlignment = Alignment.Center,
            ) { Text(S.save, style = MaterialTheme.typography.labelLarge, color = P.onAccent, fontWeight = FontWeight.Bold) }
        }
        Column(Modifier.fillMaxWidth().weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = 20.dp)) {
            OutlinedTextField(what, { what = it }, label = { Text(S.splitWhat) }, singleLine = true, shape = RoundedCornerShape(16.dp), colors = fieldColors(), modifier = Modifier.fillMaxWidth())
            Spacer(Modifier.height(10.dp))
            OutlinedTextField(total, { total = it }, label = { Text(S.splitTotal + " (" + Prefs.currency + ")") }, singleLine = true,
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal), shape = RoundedCornerShape(16.dp), colors = fieldColors(), modifier = Modifier.fillMaxWidth())
            Spacer(Modifier.height(14.dp))
            Text(S.splitWith, style = MaterialTheme.typography.labelLarge, color = P.muted)
            Spacer(Modifier.height(8.dp))
            Row(verticalAlignment = Alignment.CenterVertically) {
                OutlinedTextField(nameInput, { nameInput = it }, placeholder = { Text(S.splitNameHint) }, singleLine = true, shape = RoundedCornerShape(16.dp), colors = fieldColors(), modifier = Modifier.weight(1f))
                Spacer(Modifier.width(8.dp))
                Box(Modifier.size(52.dp).clip(RoundedCornerShape(16.dp)).background(P.accent).clickable { addName() }, contentAlignment = Alignment.Center) {
                    Icon(Icons.Filled.Add, null, tint = P.onAccent)
                }
            }
            Spacer(Modifier.height(10.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                people.forEach { p ->
                    Row(Modifier.clip(RoundedCornerShape(16.dp)).background(P.accentSoft).padding(start = 12.dp, end = 4.dp, top = 4.dp, bottom = 4.dp), verticalAlignment = Alignment.CenterVertically) {
                        Text(p, style = MaterialTheme.typography.labelLarge, color = P.text)
                        Box(Modifier.size(28.dp).clip(CircleShape).clickable { people.remove(p); if (payer == p) payer = null }, contentAlignment = Alignment.Center) {
                            Icon(Icons.Filled.Close, null, tint = P.muted, modifier = Modifier.size(15.dp))
                        }
                    }
                }
            }
            if (people.isNotEmpty()) {
                Spacer(Modifier.height(16.dp))
                Text(S.splitPaidBy, style = MaterialTheme.typography.labelLarge, color = P.muted)
                Spacer(Modifier.height(8.dp))
                FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    (listOf<String?>(null) + people).forEach { p ->
                        val sel = payer == p
                        Text(
                            p ?: S.me, style = MaterialTheme.typography.labelLarge, color = if (sel) P.onAccent else P.text,
                            modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(if (sel) P.accent else P.card).border(1.dp, if (sel) P.accent else P.line, RoundedCornerShape(14.dp))
                                .clickable { payer = p }.padding(horizontal = 12.dp, vertical = 8.dp),
                        )
                    }
                }
            }
            Spacer(Modifier.height(14.dp))
            Text(S.category, style = MaterialTheme.typography.labelLarge, color = P.muted)
            Spacer(Modifier.height(8.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Category.entries.forEach { c ->
                    val sel = c.key == cat
                    Row(
                        Modifier.clip(RoundedCornerShape(16.dp)).background(if (sel) c.color().copy(alpha = 0.18f) else P.card).border(1.dp, if (sel) c.color() else P.line, RoundedCornerShape(16.dp))
                            .clickable { cat = c.key }.padding(horizontal = 10.dp, vertical = 7.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Icon(c.icon(), null, tint = c.color(), modifier = Modifier.size(15.dp)); Spacer(Modifier.width(5.dp))
                        Text(S.categoryName(c), style = MaterialTheme.typography.labelLarge, color = P.text)
                    }
                }
            }
            if (amt != null && people.isNotEmpty()) {
                Spacer(Modifier.height(16.dp))
                Panel {
                    Text(S.splitEach(money(share), n), style = MaterialTheme.typography.titleMedium, color = P.text, fontWeight = FontWeight.SemiBold)
                    Spacer(Modifier.height(4.dp))
                    Text(if (payer == null) S.splitTheyOwe(people.size, money(share)) else S.splitIOwe(payer!!, money(share)), style = MaterialTheme.typography.bodyMedium, color = P.muted)
                }
            }
            Spacer(Modifier.height(240.dp))
        }
    }
}

/* ---------------------------------------------------------------- calendar */

/** A month at a glance: how much went out each day (shaded), and dots for bills and money due. */
@Composable
fun CalendarScreen(today: LocalDate, a: Actions) {
    var ym by remember { mutableStateOf(YearMonth.from(today)) }
    var sel by remember { mutableStateOf(today) }
    val byDay = Store.inMonth(ym).groupBy { it.date }.mapValues { it.value.total() }
    val max = (byDay.values.maxOrNull() ?: 0.0).coerceAtLeast(1.0)
    fun billsOn(d: LocalDate) = Money.bills.filter { it.active && d.dayOfMonth == it.day.coerceIn(1, YearMonth.from(d).lengthOfMonth()) && (it.lastPosted != YearMonth.from(d).toString() || d <= today) }
    fun debtsOn(d: LocalDate) = Money.debts.filter { !it.settled && it.due == d.toString() }
    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.calendar, a.back)
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(16.dp)) {
            item {
                Panel {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        IconButton(onClick = { ym = ym.minusMonths(1) }) { Icon(Icons.AutoMirrored.Filled.KeyboardArrowLeft, null, tint = P.text) }
                        Text(monthTitle(ym), style = MaterialTheme.typography.titleMedium, color = P.text, modifier = Modifier.weight(1f), textAlign = TextAlign.Center)
                        IconButton(onClick = { ym = ym.plusMonths(1) }) { Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, null, tint = P.text) }
                    }
                    Spacer(Modifier.height(6.dp))
                    Row(Modifier.fillMaxWidth()) {
                        DayOfWeek.entries.forEach { d -> Text(dayShort(d), style = MaterialTheme.typography.labelMedium, color = P.muted, modifier = Modifier.weight(1f), textAlign = TextAlign.Center, maxLines = 1) }
                    }
                    Spacer(Modifier.height(6.dp))
                    val first = ym.atDay(1)
                    val lead = first.dayOfWeek.value - 1
                    val cells = lead + ym.lengthOfMonth()
                    val rows = (cells + 6) / 7
                    AnimatedContent(ym, label = "month", transitionSpec = { fadeIn(tween(180)) togetherWith fadeOut(tween(120)) }) { month ->
                        Column {
                            for (r in 0 until rows) {
                                Row(Modifier.fillMaxWidth()) {
                                    for (c in 0 until 7) {
                                        val idx = r * 7 + c - lead
                                        if (idx < 0 || idx >= month.lengthOfMonth()) { Spacer(Modifier.weight(1f).aspectRatio(1f)); continue }
                                        val d = month.atDay(idx + 1)
                                        val v = byDay[d] ?: 0.0
                                        val k = (v / max).toFloat()
                                        val isSel = d == sel
                                        Box(
                                            Modifier.weight(1f).aspectRatio(1f).padding(3.dp).clip(RoundedCornerShape(12.dp))
                                                .background(if (isSel) P.accent else if (v > 0) P.accent.copy(alpha = 0.10f + 0.40f * k) else Color.Transparent)
                                                .then(if (d == today && !isSel) Modifier.border(1.5.dp, P.accent, RoundedCornerShape(12.dp)) else Modifier)
                                                .clickable { sel = d },
                                            contentAlignment = Alignment.Center,
                                        ) {
                                            Text(digits(d.dayOfMonth), style = MaterialTheme.typography.labelLarge, color = if (isSel) P.onAccent else P.text)
                                            val bills = billsOn(d).isNotEmpty()
                                            val debts = debtsOn(d).isNotEmpty()
                                            if (bills || debts) Row(Modifier.align(Alignment.BottomCenter).padding(bottom = 4.dp), horizontalArrangement = Arrangement.spacedBy(3.dp)) {
                                                if (bills) Box(Modifier.size(5.dp).clip(CircleShape).background(if (isSel) P.onAccent else Color(0xFFE0A100)))
                                                if (debts) Box(Modifier.size(5.dp).clip(CircleShape).background(if (isSel) P.onAccent else P.danger))
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                    Spacer(Modifier.height(10.dp))
                    Row(horizontalArrangement = Arrangement.spacedBy(14.dp)) {
                        Legend(Color(0xFFE0A100), S.bills)
                        Legend(P.danger, S.debts)
                    }
                }
            }
            item {
                Spacer(Modifier.height(16.dp))
                SectionLabel(dateLong(sel))
                val spent = Store.onDay(sel)
                val bills = billsOn(sel)
                val debts = debtsOn(sel)
                Panel(padding = 0.dp) {
                    if (spent.isEmpty() && bills.isEmpty() && debts.isEmpty()) {
                        Text(S.nothingThisDay, style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.padding(16.dp))
                    }
                    bills.forEach { b ->
                        Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                            Box(Modifier.size(8.dp).clip(CircleShape).background(Color(0xFFE0A100))); Spacer(Modifier.width(10.dp))
                            Text(b.item, style = MaterialTheme.typography.bodyLarge, color = P.text, modifier = Modifier.weight(1f))
                            Text((if (b.income) "+" else "") + money(b.amount), style = MaterialTheme.typography.bodyLarge, color = if (b.income) Green else P.text)
                        }
                    }
                    debts.forEach { d ->
                        Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                            Box(Modifier.size(8.dp).clip(CircleShape).background(P.danger)); Spacer(Modifier.width(10.dp))
                            Text(d.person + " · " + (if (d.theyOwe) S.theyOweMe else S.iOwe), style = MaterialTheme.typography.bodyLarge, color = P.text, modifier = Modifier.weight(1f))
                            Text(money(d.amount), style = MaterialTheme.typography.bodyLarge, color = if (d.theyOwe) Green else P.danger)
                        }
                    }
                    spent.forEach { e -> ExpenseRow(e, showDate = false) { a.openEditor(EditorRequest(e, e.date)) } }
                }
            }
        }
    }
}

@Composable
private fun Legend(c: Color, label: String) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.size(8.dp).clip(CircleShape).background(c)); Spacer(Modifier.width(6.dp))
        Text(label, style = MaterialTheme.typography.labelMedium, color = P.muted)
    }
}

/* ---------------------------------------------------------------- charts */

/** Income vs spending for the last six months, where the month's money went, and tags. */
@Composable
fun ChartsScreen(today: LocalDate, a: Actions) {
    var ym by remember { mutableStateOf(YearMonth.from(today)) }
    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.charts, a.back)
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(16.dp)) {
            item {
                SectionLabel(S.incomeVsSpending)
                Panel { IncomeVsSpending(YearMonth.from(today)) }
            }
            item {
                Spacer(Modifier.height(20.dp))
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.weight(1f)) { SectionLabel(S.whereMoneyWent) }
                    IconButton(onClick = { ym = ym.minusMonths(1) }) { Icon(Icons.AutoMirrored.Filled.KeyboardArrowLeft, null, tint = P.text) }
                    Text(monthTitle(ym), style = MaterialTheme.typography.labelLarge, color = P.text)
                    IconButton(onClick = { if (ym < YearMonth.from(today)) ym = ym.plusMonths(1) }) { Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, null, tint = if (ym < YearMonth.from(today)) P.text else P.faint) }
                }
                Panel { CategoryDonut(ym) }
            }
            item {
                Spacer(Modifier.height(20.dp))
                SectionLabel(S.tags)
                val tags = allTags()
                Panel(padding = if (tags.isEmpty()) 16.dp else 0.dp) {
                    if (tags.isEmpty()) Text(S.tagsEmpty, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                    tags.take(20).forEachIndexed { i, (t, v) ->
                        if (i > 0) Divider(16.dp)
                        Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                            Text(t, style = MaterialTheme.typography.bodyLarge, color = P.accent, fontWeight = FontWeight.SemiBold, modifier = Modifier.weight(1f))
                            Text(money(v), style = MaterialTheme.typography.bodyLarge, color = P.text)
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun IncomeVsSpending(now: YearMonth) {
    val months = (5 downTo 0).map { now.minusMonths(it.toLong()) }
    val inc = months.map { Money.incomeIn(it) }
    val out = months.map { Money.spentIn(it) }
    val max = (inc + out).maxOrNull()?.coerceAtLeast(1.0) ?: 1.0
    val grow = remember { Animatable(0f) }
    LaunchedEffect(Unit) { grow.animateTo(1f, tween(900, easing = FastOutSlowInEasing)) }
    val incC = Green
    val outC = P.accent
    val line = P.line
    Canvas(Modifier.fillMaxWidth().height(170.dp)) {
        val gw = size.width / months.size
        val bw = gw * 0.26f
        drawLine(line, Offset(0f, size.height), Offset(size.width, size.height), strokeWidth = 1.dp.toPx())
        months.indices.forEach { i ->
            val x = gw * i + gw / 2f
            val hi = (inc[i] / max * size.height * 0.95 * grow.value).toFloat()
            val ho = (out[i] / max * size.height * 0.95 * grow.value).toFloat()
            drawRoundRect(incC, topLeft = Offset(x - bw - 2f, size.height - hi), size = Size(bw, hi), cornerRadius = CornerRadius(bw / 2.5f))
            drawRoundRect(outC, topLeft = Offset(x + 2f, size.height - ho), size = Size(bw, ho), cornerRadius = CornerRadius(bw / 2.5f))
        }
    }
    Row(Modifier.fillMaxWidth().padding(top = 6.dp)) {
        months.forEach { m -> Text(monthShort(m.monthValue), style = MaterialTheme.typography.labelMedium, color = P.muted, modifier = Modifier.weight(1f), textAlign = TextAlign.Center, maxLines = 1) }
    }
    Spacer(Modifier.height(10.dp))
    Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
        Legend(incC, S.income + " · " + money(inc.last()))
        Legend(outC, S.spentThisMonth + " · " + money(out.last()))
    }
}

@Composable
private fun CategoryDonut(ym: YearMonth) {
    val rows = Store.inMonth(ym).byCategory()
    val total = rows.sumOf { it.second }
    if (total <= 0.0) { Text(S.noData, style = MaterialTheme.typography.bodyMedium, color = P.muted); return }
    val sweep = remember(ym) { Animatable(0f) }
    LaunchedEffect(ym) { sweep.snapTo(0f); sweep.animateTo(1f, tween(900, easing = FastOutSlowInEasing)) }
    val colors = rows.map { it.first.color() }
    Row(verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.size(150.dp), contentAlignment = Alignment.Center) {
            Canvas(Modifier.fillMaxSize()) {
                val stroke = 22.dp.toPx()
                var start = -90f
                rows.forEachIndexed { i, (_, v) ->
                    val sw = (v / total * 360f).toFloat() * sweep.value
                    drawArc(colors[i], start, (sw - 1.5f).coerceAtLeast(0.5f), false, topLeft = Offset(stroke / 2, stroke / 2), size = Size(size.width - stroke, size.height - stroke), style = Stroke(stroke, cap = StrokeCap.Butt))
                    start += sw
                }
            }
            Column(horizontalAlignment = Alignment.CenterHorizontally) {
                Text(S.total, style = MaterialTheme.typography.labelMedium, color = P.muted)
                FitText(money(total), MaterialTheme.typography.titleMedium, P.text, Modifier.padding(horizontal = 26.dp))
            }
        }
        Spacer(Modifier.width(14.dp))
        Column(Modifier.weight(1f)) {
            rows.take(7).forEach { (c, v) ->
                Row(Modifier.padding(vertical = 3.dp), verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(9.dp).clip(CircleShape).background(c.color())); Spacer(Modifier.width(7.dp))
                    Text(S.categoryName(c), style = MaterialTheme.typography.labelMedium, color = P.text, modifier = Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                    Text(digits((v / total * 100).toInt()) + "%", style = MaterialTheme.typography.labelMedium, color = P.muted)
                }
            }
        }
    }
}

/* ---------------------------------------------------------------- challenges & streak */

@OptIn(ExperimentalLayoutApi::class)
@Composable
fun ChallengesScreen(today: LocalDate, a: Actions) {
    var newOpen by remember { mutableStateOf(false) }
    val streak = Streaks.current(today)
    val best = Streaks.best()
    val markedToday = today.toString() in Money.noSpendDays
    val spentToday = Store.day(today).isNotEmpty()
    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.challenges, a.back)
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(16.dp)) {
            item {
                Column(
                    Modifier.fillMaxWidth().clip(RoundedCornerShape(26.dp))
                        .background(androidx.compose.ui.graphics.Brush.linearGradient(listOf(P.hero, P.heroEnd))).padding(20.dp),
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        val pulse by animateFloatAsState(if (streak > 0) 1f else 0.85f, spring(dampingRatio = 0.4f), label = "flame")
                        Icon(Icons.Outlined.LocalFireDepartment, null, tint = Color(0xFFFFB020), modifier = Modifier.size(44.dp).graphicsLayer { scaleX = pulse; scaleY = pulse })
                        Spacer(Modifier.width(12.dp))
                        Column {
                            Text(S.streakDays(streak), style = MaterialTheme.typography.headlineSmall, color = P.heroText)
                            Text(S.bestStreak(best), style = MaterialTheme.typography.labelMedium, color = P.heroMuted)
                        }
                    }
                    Spacer(Modifier.height(14.dp))
                    Text(S.streakHelp, style = MaterialTheme.typography.bodyMedium, color = P.heroMuted)
                    if (!spentToday) {
                        Spacer(Modifier.height(12.dp))
                        Row(
                            Modifier.clip(RoundedCornerShape(16.dp)).background(Color.White.copy(alpha = if (markedToday) 0.28f else 0.16f))
                                .clickable { if (markedToday) Money.noSpendDays.remove(today.toString()) else Money.noSpendDays.add(today.toString()); Money.save() }
                                .padding(horizontal = 14.dp, vertical = 9.dp),
                            verticalAlignment = Alignment.CenterVertically,
                        ) {
                            Icon(if (markedToday) Icons.Filled.Check else Icons.Filled.Add, null, tint = Color.White, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(6.dp))
                            Text(if (markedToday) S.noSpendMarked else S.markNoSpend, style = MaterialTheme.typography.labelLarge, color = Color.White)
                        }
                    }
                }
            }
            item {
                Spacer(Modifier.height(20.dp))
                Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.weight(1f)) { SectionLabel(S.challenges) }
                    Text(S.newChallenge, style = MaterialTheme.typography.labelLarge, color = P.accent, modifier = Modifier.padding(bottom = 8.dp).clip(RoundedCornerShape(10.dp)).clickable { newOpen = true }.padding(horizontal = 8.dp, vertical = 4.dp))
                }
            }
            val list = Money.challenges.sortedByDescending { it.start }
            if (list.isEmpty()) item {
                Panel {
                    Text(S.challengesEmpty, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                    Spacer(Modifier.height(10.dp))
                    Text(S.newChallenge, style = MaterialTheme.typography.labelLarge, color = P.onAccent, modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(P.accent).clickable { newOpen = true }.padding(horizontal = 14.dp, vertical = 10.dp))
                }
            }
            items(list.size, key = { list[it].id }) { i ->
                val c = list[i]
                val pr = progressOf(c, today)
                val k = if (c.type == "limit" || c.type == "category") (pr.value / pr.goal).toFloat() else (pr.value / pr.goal).toFloat()
                val anim by animateFloatAsState(k.coerceIn(0f, 1f), tween(700), label = "ch")
                val color = when (pr.state) { ChallengeState.WON -> Green; ChallengeState.FAILED -> P.danger; else -> P.accent }
                Panel(Modifier.padding(bottom = 10.dp)) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Box(Modifier.size(38.dp).clip(RoundedCornerShape(12.dp)).background(color.copy(alpha = 0.13f)), contentAlignment = Alignment.Center) {
                            Icon(if (pr.state == ChallengeState.WON) Icons.Outlined.EmojiEvents else Icons.Outlined.LocalFireDepartment, null, tint = color, modifier = Modifier.size(20.dp))
                        }
                        Spacer(Modifier.width(12.dp))
                        Column(Modifier.weight(1f)) {
                            Text(challengeTitle(c), style = MaterialTheme.typography.bodyLarge, color = P.text, fontWeight = FontWeight.SemiBold)
                            Text(
                                when (pr.state) { ChallengeState.WON -> S.challengeWon; ChallengeState.FAILED -> S.challengeFailed; else -> S.daysLeft(pr.daysLeft) },
                                style = MaterialTheme.typography.labelMedium, color = color,
                            )
                        }
                        Box(Modifier.size(34.dp).clip(CircleShape).clickable {
                            val removed = c
                            Money.challenges.remove(c); Money.save()
                            a.toastUndo(S.deleted) { Money.challenges.add(removed); Money.save() }
                        }, contentAlignment = Alignment.Center) { Icon(Icons.Filled.Close, null, tint = P.faint, modifier = Modifier.size(16.dp)) }
                    }
                    Spacer(Modifier.height(10.dp))
                    Progress(anim, color)
                    Spacer(Modifier.height(6.dp))
                    Text(
                        if (c.type == "limit" || c.type == "category") money(pr.value) + " / " + money(pr.goal) else digits(pr.value.toInt()) + " / " + digits(pr.goal.toInt()),
                        style = MaterialTheme.typography.labelMedium, color = P.muted,
                    )
                }
            }
        }
    }
    if (newOpen) NewChallengeSheet(today) { newOpen = false }
}

fun challengeTitle(c: Challenge): String = when (c.type) {
    "nospend" -> S.chNoSpendTitle(c.target.toInt(), c.days)
    "streak" -> S.chStreakTitle(c.days)
    "category" -> S.chCategoryTitle(catLabel(c.category), money(c.target), c.days)
    else -> S.chLimitTitle(money(c.target), c.days)
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun NewChallengeSheet(today: LocalDate, onDone: () -> Unit) {
    var type by remember { mutableStateOf("limit") }
    var days by remember { mutableIntStateOf(7) }
    var target by remember { mutableStateOf("") }
    var cat by remember { mutableStateOf("food") }
    val needsAmount = type == "limit" || type == "category"
    val t = if (needsAmount) amountOf(target) else (target.toIntOrNull() ?: amountOf(target)?.toInt())?.toDouble()
    val ok = when (type) { "streak" -> true; "nospend" -> t != null && t >= 1 && t <= days; else -> t != null }
    AppSheet(onDismiss = onDone) { ctl ->
        Row(Modifier.fillMaxWidth().padding(start = 20.dp, end = 16.dp, bottom = 12.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(S.newChallenge, style = MaterialTheme.typography.titleLarge, color = P.text, modifier = Modifier.weight(1f))
            Box(
                Modifier.height(44.dp).clip(RoundedCornerShape(14.dp)).background(if (ok) P.accent else P.line)
                    .clickable(enabled = ok) {
                        Money.challenges.add(Challenge(Money.newId(), type, if (type == "streak") days.toDouble() else t!!, today.toString(), days, if (type == "category") cats.joinToString("+") else ""))
                        Money.save(); ctl.close()
                    }.padding(horizontal = 18.dp),
                contentAlignment = Alignment.Center,
            ) { Text(S.start, style = MaterialTheme.typography.labelLarge, color = P.onAccent, fontWeight = FontWeight.Bold) }
        }
        Column(Modifier.fillMaxWidth().weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = 20.dp)) {
            listOf("limit" to S.chLimit, "category" to S.chCategory, "nospend" to S.chNoSpend, "streak" to S.chStreak).forEach { (k, label) ->
                val sel = type == k
                Row(
                    Modifier.fillMaxWidth().padding(bottom = 8.dp).clip(RoundedCornerShape(16.dp)).background(if (sel) P.accentSoft else P.card)
                        .border(1.dp, if (sel) P.accent else P.line, RoundedCornerShape(16.dp)).clickable { type = k; target = "" }.padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text(label, style = MaterialTheme.typography.bodyLarge, color = P.text, modifier = Modifier.weight(1f))
                    if (sel) Icon(Icons.Filled.Check, null, tint = P.accent, modifier = Modifier.size(18.dp))
                }
            }
            Spacer(Modifier.height(8.dp))
            Text(S.howLong, style = MaterialTheme.typography.labelLarge, color = P.muted)
            Spacer(Modifier.height(8.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                listOf(7, 14, 30).forEach { d ->
                    val sel = days == d
                    Text(S.daysCount(d), style = MaterialTheme.typography.labelLarge, color = if (sel) P.onAccent else P.text,
                        modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(if (sel) P.accent else P.card).border(1.dp, if (sel) P.accent else P.line, RoundedCornerShape(14.dp)).clickable { days = d }.padding(horizontal = 14.dp, vertical = 8.dp))
                }
            }
            if (type == "category") {
                Spacer(Modifier.height(14.dp))
                FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                    Category.entries.forEach { c ->
                        val sel = c.key in cats
                        Text(S.categoryName(c), style = MaterialTheme.typography.labelLarge, color = if (sel) P.onAccent else P.text,
                            modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(if (sel) c.color() else P.card).border(1.dp, if (sel) c.color() else P.line, RoundedCornerShape(14.dp))
                                .clickable { cats = if (sel) (cats - c.key).ifEmpty { cats } else cats + c.key }.padding(horizontal = 12.dp, vertical = 8.dp))
                    }
                }
            }
            if (type != "streak") {
                Spacer(Modifier.height(14.dp))
                OutlinedTextField(
                    target, { target = it }, singleLine = true, shape = RoundedCornerShape(16.dp), colors = fieldColors(), modifier = Modifier.fillMaxWidth(),
                    label = { Text(if (needsAmount) S.spendAtMost + " (" + Prefs.currency + ")" else S.noSpendDaysCount) },
                    keyboardOptions = KeyboardOptions(keyboardType = if (needsAmount) KeyboardType.Decimal else KeyboardType.Number),
                )
            }
            Spacer(Modifier.height(240.dp))
        }
    }
}

/* ---------------------------------------------------------------- first-run tour */

/** A short welcome the first time: four friendly cards, swipe or tap Next. */
@Composable
fun TourOverlay(onDone: () -> Unit) {
    var page by remember { mutableIntStateOf(0) }
    val pages = listOf(
        Triple(Icons.Filled.Mic, S.tour1Title, S.tour1Text),
        Triple(Icons.Outlined.TouchApp, S.tour2Title, S.tour2Text),
        Triple(Icons.AutoMirrored.Outlined.StickyNote2, S.tour3Title, S.tour3Text),
        Triple(Icons.Outlined.AccountBalanceWallet, S.tour4Title, S.tour4Text),
        Triple(Icons.Outlined.Widgets, S.tour5Title, S.tour5Text),
    )
    val show = remember { Animatable(0f) }
    LaunchedEffect(Unit) { show.animateTo(1f, spring(dampingRatio = 0.8f, stiffness = 240f)) }
    Box(
        Modifier.fillMaxSize().graphicsLayer { alpha = show.value.coerceIn(0f, 1f) }.background(Color.Black.copy(alpha = 0.55f))
            .clickable(interactionSource = remember { androidx.compose.foundation.interaction.MutableInteractionSource() }, indication = null) {},
        contentAlignment = Alignment.BottomCenter,
    ) {
        Column(
            Modifier.fillMaxWidth().navigationBarsPadding().padding(16.dp)
                .graphicsLayer { translationY = (1f - show.value) * 120.dp.toPx() }
                .clip(RoundedCornerShape(28.dp)).background(P.card).padding(22.dp),
        ) {
            AnimatedContent(page, label = "tour", transitionSpec = {
                (slideInHorizontally { it / 3 } + fadeIn()) togetherWith (slideOutHorizontally { -it / 3 } + fadeOut())
            }) { p ->
                val (icon, title, text) = pages[p]
                Column {
                    Box(Modifier.size(56.dp).clip(RoundedCornerShape(18.dp)).background(androidx.compose.ui.graphics.Brush.linearGradient(listOf(P.hero, P.heroEnd))), contentAlignment = Alignment.Center) {
                        Icon(icon, null, tint = Color.White, modifier = Modifier.size(28.dp))
                    }
                    Spacer(Modifier.height(16.dp))
                    Text(title, style = MaterialTheme.typography.titleLarge, color = P.text)
                    Spacer(Modifier.height(6.dp))
                    Text(text, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                }
            }
            Spacer(Modifier.height(20.dp))
            Row(verticalAlignment = Alignment.CenterVertically) {
                Row(Modifier.weight(1f), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                    pages.indices.forEach { i ->
                        val w by animateFloatAsState(if (i == page) 20f else 7f, spring(dampingRatio = 0.7f), label = "dot")
                        Box(Modifier.height(7.dp).width(w.dp).clip(CircleShape).background(if (i == page) P.accent else P.line))
                    }
                }
                Text(S.skip, style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.clip(RoundedCornerShape(12.dp)).clickable { onDone() }.padding(horizontal = 12.dp, vertical = 10.dp))
                Spacer(Modifier.width(6.dp))
                Text(
                    if (page == pages.lastIndex) S.getStarted else S.next2, style = MaterialTheme.typography.labelLarge, color = P.onAccent, fontWeight = FontWeight.Bold,
                    modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(P.accent).clickable { if (page < pages.lastIndex) page++ else onDone() }.padding(horizontal = 18.dp, vertical = 11.dp),
                )
            }
        }
    }
}

/* ---------------------------------------------------------------- "who owes whom?" */

/**
 * Shown when a sentence sounds like a debt but the direction isn't clear.
 * [onPick]: theyOwe = true (they'll pay me), false (I'll pay them), null (it's just spending).
 */
@Composable
fun DebtChoice(g: DebtParser.Guess, heard: String, onPick: (person: String, theyOwe: Boolean?) -> Unit) {
    var name by remember { mutableStateOf(g.person) }
    var needName by remember { mutableStateOf(false) }
    val amount = moneyIn(g.amount, resolveCurrency(g.currency))
    val who = name.trim().ifBlank { "…" }
    Column(Modifier.fillMaxWidth()) {
        Text(S.debtWhich, style = MaterialTheme.typography.titleLarge, color = P.text, fontWeight = FontWeight.Bold)
        Spacer(Modifier.height(4.dp))
        Text("“" + heard.trim().take(120) + "”", style = MaterialTheme.typography.bodyMedium, color = P.muted)
        Spacer(Modifier.height(14.dp))
        OutlinedTextField(
            value = name, onValueChange = { name = it; needName = false }, singleLine = true,
            label = { Text(S.person) }, isError = needName,
            supportingText = if (needName) { { Text(S.debtNeedsName) } } else null,
            trailingIcon = { Text(amount, style = MaterialTheme.typography.titleMedium, color = P.text, fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(end = 14.dp)) },
            shape = RoundedCornerShape(16.dp), colors = fieldColors(), modifier = Modifier.fillMaxWidth(),
        )
        Spacer(Modifier.height(12.dp))
        @Composable
        fun Option(icon: androidx.compose.ui.graphics.vector.ImageVector, tint: Color, title: String, sub: String, onClick: () -> Unit) {
            Row(
                Modifier.fillMaxWidth().padding(vertical = 4.dp).clip(RoundedCornerShape(18.dp)).background(tint.copy(alpha = 0.09f))
                    .clickable(onClick = onClick).padding(horizontal = 14.dp, vertical = 12.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Box(Modifier.size(40.dp).clip(CircleShape).background(tint.copy(alpha = 0.16f)), contentAlignment = Alignment.Center) {
                    Icon(icon, null, tint = tint, modifier = Modifier.size(22.dp))
                }
                Spacer(Modifier.width(12.dp))
                Column(Modifier.weight(1f)) {
                    Text(title, style = MaterialTheme.typography.titleSmall, color = P.text, fontWeight = FontWeight.SemiBold)
                    Text(sub, style = MaterialTheme.typography.bodySmall, color = P.muted, maxLines = 1, overflow = androidx.compose.ui.text.style.TextOverflow.Ellipsis)
                }
            }
        }
        fun pick(theyOwe: Boolean) { if (name.isBlank()) needName = true else onPick(name.trim(), theyOwe) }
        Option(Icons.Filled.ArrowDownward, Green, S.theyOweMe, S.debtTheyPay(who)) { pick(true) }
        Option(Icons.Filled.ArrowUpward, Color(0xFFE0782A), S.iOwe, S.debtIPay(who)) { pick(false) }
        Option(Icons.AutoMirrored.Outlined.ReceiptLong, P.accent, S.debtAsExpense, S.debtAsExpenseSub) { onPick(name.trim(), null) }
    }
}
