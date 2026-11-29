@file:OptIn(ExperimentalMaterial3Api::class)

package com.rakib.ledgerly

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.ime
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.union
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.animation.togetherWith
import androidx.compose.material.icons.outlined.Person
import androidx.compose.ui.unit.sp
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.Send
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.ChevronLeft
import androidx.compose.material.icons.filled.ChevronRight
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import java.time.LocalDate
import java.time.YearMonth
import kotlin.math.roundToInt

/* ---------------------------------------------------------------- shared pieces */

@Composable
fun ScreenTitle(title: String, subtitle: String? = null, trailing: (@Composable () -> Unit)? = null) {
    Row(Modifier.fillMaxWidth().statusBarsPadding().padding(start = 20.dp, end = 12.dp, top = 16.dp, bottom = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text(title, style = MaterialTheme.typography.headlineSmall, color = P.text)
            if (subtitle != null) Text(subtitle, style = MaterialTheme.typography.bodyMedium, color = P.muted)
        }
        trailing?.invoke()
    }
}

@Composable
fun SubTopBar(title: String, onBack: () -> Unit) {
    Column {
        TopAppBar(
            title = { Text(title, style = MaterialTheme.typography.titleLarge, maxLines = 1, overflow = TextOverflow.Ellipsis) },
            navigationIcon = { IconButton(onClick = onBack) { Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = null) } },
            colors = TopAppBarDefaults.topAppBarColors(containerColor = P.bg, titleContentColor = P.text, navigationIconContentColor = P.text),
        )
        Box(Modifier.fillMaxWidth().height(1.dp).background(P.line))
    }
}

@Composable
fun PeriodSwitcher(title: String, canPrev: Boolean, canNext: Boolean, onPrev: () -> Unit, onNext: () -> Unit) {
    Row(Modifier.fillMaxWidth().padding(horizontal = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        IconButton(onClick = onPrev, enabled = canPrev) { Icon(Icons.Filled.ChevronLeft, null, tint = if (canPrev) P.text else P.line) }
        Text(title, style = MaterialTheme.typography.titleMedium, color = P.text, modifier = Modifier.weight(1f), textAlign = androidx.compose.ui.text.style.TextAlign.Center)
        IconButton(onClick = onNext, enabled = canNext) { Icon(Icons.Filled.ChevronRight, null, tint = if (canNext) P.text else P.line) }
    }
}

/** Typing + mic bar used to add expenses. */
@Composable
fun EntryBar(onSend: (String) -> Unit, onMic: () -> Unit, onPlus: () -> Unit, coverNavBar: Boolean) {
    var text by remember { mutableStateOf("") }
    val insets = if (coverNavBar) Modifier.windowInsetsPadding(WindowInsets.ime.union(WindowInsets.navigationBars)) else Modifier.imePadding()
    Column(Modifier.fillMaxWidth().background(P.card).then(insets)) {
        Box(Modifier.fillMaxWidth().height(1.dp).background(P.line))
        Row(Modifier.fillMaxWidth().padding(start = 6.dp, end = 12.dp, top = 10.dp, bottom = 10.dp), verticalAlignment = Alignment.CenterVertically) {
            IconButton(onClick = onPlus) { Icon(Icons.Filled.Add, contentDescription = S.addExpense, tint = P.muted) }
            Box(
                Modifier.weight(1f).clip(RoundedCornerShape(24.dp)).background(P.bg).border(1.dp, P.line, RoundedCornerShape(24.dp))
                    .padding(horizontal = 16.dp, vertical = 13.dp),
            ) {
                if (text.isEmpty()) Text(S.typeHint, style = MaterialTheme.typography.bodyLarge, color = P.faint, maxLines = 1)
                BasicTextField(
                    value = text,
                    onValueChange = { text = it },
                    singleLine = true,
                    textStyle = MaterialTheme.typography.bodyLarge.copy(color = P.text),
                    cursorBrush = SolidColor(P.accent),
                    keyboardOptions = KeyboardOptions(imeAction = ImeAction.Send),
                    keyboardActions = KeyboardActions(onSend = { if (text.isNotBlank()) { onSend(text); text = "" } }),
                    modifier = Modifier.fillMaxWidth(),
                )
            }
            Spacer(Modifier.width(10.dp))
            val sending = text.isNotBlank()
            Box(
                Modifier.size(50.dp).clip(CircleShape).background(P.accent)
                    .clickable { if (sending) { onSend(text); text = "" } else onMic() },
                contentAlignment = Alignment.Center,
            ) {
                Icon(
                    if (sending) Icons.AutoMirrored.Filled.Send else Icons.Filled.Mic,
                    contentDescription = if (sending) S.add else S.voice,
                    tint = MaterialTheme.colorScheme.onPrimary,
                    modifier = Modifier.size(if (sending) 22.dp else 26.dp),
                )
            }
        }
    }
}

@Composable
private fun EntriesPanel(list: List<Expense>, a: Actions, showDate: Boolean = false) {
    Panel(Modifier.padding(horizontal = 16.dp), padding = 0.dp) {
        Spacer(Modifier.height(4.dp))
        list.forEachIndexed { i, e ->
            if (i > 0) Divider()
            ExpenseRow(e, showDate) { a.openEditor(EditorRequest(e, e.date)) }
        }
        Spacer(Modifier.height(4.dp))
    }
}

/* ---------------------------------------------------------------- today */

/** Money that counts up/down smoothly when it changes. */
@Composable
fun AnimatedMoney(amount: Double, style: androidx.compose.ui.text.TextStyle, color: androidx.compose.ui.graphics.Color, modifier: Modifier = Modifier) {
    val v by androidx.compose.animation.core.animateFloatAsState(amount.toFloat(), androidx.compose.animation.core.tween(700), label = "money")
    val shown = if (kotlin.math.abs(v - amount.toFloat()) < 0.01f) amount else kotlin.math.round(v.toDouble())
    Text(money(shown), style = style, color = color, modifier = modifier, maxLines = 1)
}

@Composable
private fun HeroCard(today: LocalDate, list: List<Expense>, monthTotal: Double, a: Actions) {
    val month = YearMonth.from(today)
    Column(
        Modifier.padding(horizontal = 16.dp).fillMaxWidth().clip(RoundedCornerShape(24.dp)).background(P.hero).padding(20.dp),
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            LogoMark(26.dp)
            Spacer(Modifier.width(8.dp))
            Text("Ledgerly", style = MaterialTheme.typography.titleMedium, color = P.heroText, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
            if (Prefs.signedIn) {
                if (Cloud.syncing) androidx.compose.material3.CircularProgressIndicator(color = P.heroText, strokeWidth = 2.dp, modifier = Modifier.size(16.dp).padding(end = 0.dp))
                Spacer(Modifier.width(10.dp))
                Box(Modifier.clip(CircleShape).clickable { a.openAccount() }) { Avatar(Prefs.accountEmail, 34.dp) }
            } else {
                Box(
                    Modifier.size(34.dp).clip(CircleShape).background(P.heroText.copy(alpha = 0.14f)).clickable { a.openAccount() },
                    contentAlignment = Alignment.Center,
                ) { Icon(Icons.Outlined.Person, contentDescription = S.profile, tint = P.heroText, modifier = Modifier.size(20.dp)) }
            }
        }
        Spacer(Modifier.height(18.dp))
        Text(dateLong(today), style = MaterialTheme.typography.bodyMedium, color = P.heroMuted)
        Spacer(Modifier.height(10.dp))
        Text(S.todaySpending, style = MaterialTheme.typography.bodyMedium, color = P.heroMuted)
        AnimatedMoney(list.total(), MaterialTheme.typography.headlineLarge.copy(fontSize = 40.sp), P.heroText)
        Spacer(Modifier.height(14.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            HeroPill(S.entries(list.size)) {}
            HeroPill(S.thisMonth + " " + money(monthTotal)) { a.openMonth(month) }
        }
    }
}

@Composable
private fun HeroPill(text: String, onClick: () -> Unit) {
    Text(
        text, style = MaterialTheme.typography.labelLarge, color = P.heroText,
        modifier = Modifier.clip(RoundedCornerShape(20.dp)).background(P.heroText.copy(alpha = 0.13f)).clickable(onClick = onClick)
            .padding(horizontal = 12.dp, vertical = 7.dp),
    )
}

/** Draggable spending chart with Bar/Graph switch (and Days/Months when [allowMonths]). */
@Composable
fun TrendCard(today: LocalDate, a: Actions, title: String, height: androidx.compose.ui.unit.Dp, allowMonths: Boolean) {
    var gran by remember { mutableStateOf(Granularity.DAY) }
    Panel(Modifier.padding(horizontal = 16.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(title, style = MaterialTheme.typography.titleMedium, color = P.text, modifier = Modifier.weight(1f))
            MiniToggle(listOf(S.bar, S.lineGraph), if (Prefs.chartType == "line") 1 else 0) { Prefs.updateChartType(if (it == 1) "line" else "bar") }
        }
        if (allowMonths) {
            Spacer(Modifier.height(10.dp))
            MiniToggle(listOf(S.daysTab, S.monthsTab), if (gran == Granularity.DAY) 0 else 1) { gran = if (it == 0) Granularity.DAY else Granularity.MONTH }
        }
        Spacer(Modifier.height(12.dp))
        TrendChart(today, gran, Prefs.chartType, height = height, onOpen = { d -> a.openDay(d) })
        Spacer(Modifier.height(6.dp))
        Text(S.dragHint, style = MaterialTheme.typography.labelMedium, color = P.faint)
    }
}

@Composable
private fun EntryCard(e: Expense, first: Boolean, last: Boolean, a: Actions, showDate: Boolean = false, modifier: Modifier = Modifier) {
    val shape = RoundedCornerShape(
        topStart = if (first) 16.dp else 0.dp, topEnd = if (first) 16.dp else 0.dp,
        bottomStart = if (last) 16.dp else 0.dp, bottomEnd = if (last) 16.dp else 0.dp,
    )
    Column(modifier.padding(horizontal = 16.dp).fillMaxWidth().clip(shape).background(P.card)) {
        if (first) Spacer(Modifier.height(4.dp))
        ExpenseRow(e, showDate) { a.openEditor(EditorRequest(e, e.date)) }
        if (!last) Divider() else Spacer(Modifier.height(4.dp))
    }
}

@Composable
fun TodayScreen(today: LocalDate, a: Actions) {
    val list = Store.expenses.filter { it.date == today }.sortedByDescending { it.time }
    val month = YearMonth.from(today)
    val monthTotal = Store.expenses.filter { it.month == month }.total()
    Column(Modifier.fillMaxSize()) {
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(bottom = 20.dp)) {
            item { Spacer(Modifier.statusBarsPadding().height(10.dp)) }
            item { HeroCard(today, list, monthTotal, a) }
            item { Spacer(Modifier.height(14.dp)); TrendCard(today, a, S.recentDays, 150.dp, allowMonths = false) }
            item {
                Row(Modifier.fillMaxWidth().padding(start = 20.dp, end = 20.dp, top = 22.dp, bottom = 10.dp), verticalAlignment = Alignment.CenterVertically) {
                    Text(S.todaySpending, style = MaterialTheme.typography.titleMedium, color = P.text, modifier = Modifier.weight(1f))
                    Text(S.entries(list.size), style = MaterialTheme.typography.bodyMedium, color = P.muted)
                }
            }
            if (list.isEmpty()) {
                item { EmptyState(S.noEntriesToday, S.noEntriesHint) }
            } else {
                itemsIndexed(list, key = { _, e -> e.id }) { i, e ->
                    EntryCard(e, i == 0, i == list.lastIndex, a, modifier = Modifier.animateItem())
                }
            }
        }
        EntryBar(
            onSend = { a.quickAdd(it, today) },
            onMic = { a.startVoice(today) },
            onPlus = { a.openEditor(EditorRequest(null, today)) },
            coverNavBar = false,
        )
    }
}

/* ---------------------------------------------------------------- one day */

@Composable
fun DayScreen(date: LocalDate, today: LocalDate, a: Actions) {
    val list = Store.expenses.filter { it.date == date }.sortedByDescending { it.time }
    Column(Modifier.fillMaxSize()) {
        SubTopBar(dateLong(date), a.back)
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(top = 16.dp, bottom = 16.dp)) {
            item {
                Panel(Modifier.padding(horizontal = 16.dp)) {
                    Row {
                        StatBlock(S.dayTotal, money(list.total()), Modifier.weight(1f))
                        StatBlock(S.entriesLabel, digits(list.size), Modifier.weight(1f))
                    }
                }
                Spacer(Modifier.height(16.dp))
            }
            if (list.isEmpty()) item { EmptyState(S.noData) } else item { EntriesPanel(list, a) }
        }
        if (!date.isAfter(today)) {
            EntryBar(
                onSend = { a.quickAdd(it, date) },
                onMic = { a.startVoice(date) },
                onPlus = { a.openEditor(EditorRequest(null, date)) },
                coverNavBar = true,
            )
        }
    }
}

/* ---------------------------------------------------------------- history: years → months */

@Composable
fun HistoryScreen(today: LocalDate, a: Actions) {
    val minYear = (Store.expenses.minOfOrNull { it.date.year } ?: today.year).coerceAtMost(today.year)
    var year by remember { mutableIntStateOf(today.year) }
    val yearList = Store.expenses.filter { it.date.year == year }
    val byMonth = yearList.groupBy { it.date.monthValue }.mapValues { it.value.total() }
    val lastMonth = if (year == today.year) today.monthValue else 12
    val months = (lastMonth downTo 1).toList()
    val maxMonth = (byMonth.values.maxOrNull() ?: 0.0).coerceAtLeast(1.0)

    Column(Modifier.fillMaxSize()) {
        ScreenTitle(S.tabHistory)
        PeriodSwitcher(digits(year), year > minYear, year < today.year, { year-- }, { year++ })
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 8.dp, bottom = 24.dp)) {
            item {
                Panel {
                    Text(S.yearTotal, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                    Spacer(Modifier.height(2.dp))
                    Text(money(yearList.total()), style = MaterialTheme.typography.headlineSmall, color = P.text)
                    Spacer(Modifier.height(14.dp))
                    Row {
                        val activeMonths = if (year == today.year) today.monthValue else 12
                        StatBlock(S.monthlyAverage, money(yearList.total() / activeMonths), Modifier.weight(1f))
                        StatBlock(S.entriesLabel, digits(yearList.size), Modifier.weight(1f))
                    }
                }
                Spacer(Modifier.height(20.dp))
                SectionLabel(S.month)
            }
            item {
                Panel(padding = 0.dp) {
                    months.forEachIndexed { i, m ->
                        if (i > 0) Divider(16.dp)
                        val v = byMonth[m] ?: 0.0
                        val running = year == today.year && m == today.monthValue
                        Row(
                            Modifier.fillMaxWidth().clickable { a.openMonth(YearMonth.of(year, m)) }.padding(horizontal = 16.dp, vertical = 14.dp),
                            verticalAlignment = Alignment.CenterVertically,
                        ) {
                            Column(Modifier.weight(1f)) {
                                Row(verticalAlignment = Alignment.CenterVertically) {
                                    Text(monthName(m), style = MaterialTheme.typography.bodyLarge, color = if (v > 0) P.text else P.faint)
                                    if (running) {
                                        Spacer(Modifier.width(8.dp))
                                        Text(
                                            S.running, style = MaterialTheme.typography.labelMedium, color = P.accent,
                                            modifier = Modifier.clip(RoundedCornerShape(6.dp)).background(P.accentSoft).padding(horizontal = 6.dp, vertical = 2.dp),
                                        )
                                    }
                                }
                                Spacer(Modifier.height(6.dp))
                                Box(Modifier.fillMaxWidth(0.7f).height(4.dp).clip(RoundedCornerShape(2.dp)).background(P.line)) {
                                    if (v > 0) Box(Modifier.fillMaxWidth((v / maxMonth).toFloat().coerceIn(0.02f, 1f)).height(4.dp).background(P.accent))
                                }
                            }
                            Text(money(v), style = MaterialTheme.typography.titleMedium, color = if (v > 0) P.text else P.faint, fontWeight = FontWeight.SemiBold)
                            Icon(Icons.Filled.ChevronRight, null, tint = P.faint, modifier = Modifier.padding(start = 4.dp).size(20.dp))
                        }
                    }
                }
            }
        }
    }
}

/* ---------------------------------------------------------------- one month */

@Composable
fun MonthScreen(ym: YearMonth, today: LocalDate, a: Actions) {
    val list = Store.expenses.filter { it.month == ym }
    val total = list.total()
    val isCurrent = ym == YearMonth.from(today)
    val daysCounted = when {
        isCurrent -> today.dayOfMonth
        ym.isAfter(YearMonth.from(today)) -> 1
        else -> ym.lengthOfMonth()
    }
    val byDay = list.groupBy { it.date }.toSortedMap(Comparator.reverseOrder())

    Column(Modifier.fillMaxSize()) {
        SubTopBar(monthTitle(ym), a.back)
        LazyColumn(
            Modifier.weight(1f).windowInsetsPadding(WindowInsets.navigationBars),
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 16.dp, bottom = 24.dp),
        ) {
            item {
                Panel {
                    Text(S.monthTotal, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                    Spacer(Modifier.height(2.dp))
                    Text(money(total), style = MaterialTheme.typography.headlineSmall, color = P.text)
                    Spacer(Modifier.height(14.dp))
                    Row {
                        StatBlock(S.dailyAverage, money(total / daysCounted), Modifier.weight(1f))
                        StatBlock(S.entriesLabel, digits(list.size), Modifier.weight(1f))
                    }
                }
                Spacer(Modifier.height(20.dp))
            }
            if (list.isEmpty()) {
                item { EmptyState(S.noData) }
            } else {
                item {
                    SectionLabel(S.weeks)
                    Panel(padding = 0.dp) {
                        val len = ym.lengthOfMonth()
                        var start = 1
                        var first = true
                        while (start <= len) {
                            val end = minOf(start + 6, len)
                            val s = start
                            val v = list.filter { it.date.dayOfMonth in s..end }.total()
                            val running = isCurrent && today.dayOfMonth in s..end
                            if (!first) Divider(16.dp)
                            first = false
                            Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 13.dp), verticalAlignment = Alignment.CenterVertically) {
                                Text(S.weekRange(s, end), style = MaterialTheme.typography.bodyLarge, color = P.text, modifier = Modifier.weight(1f))
                                if (running) {
                                    Text(S.running, style = MaterialTheme.typography.labelMedium, color = P.accent, modifier = Modifier.padding(end = 10.dp))
                                }
                                Text(money(v), style = MaterialTheme.typography.titleMedium, color = if (v > 0) P.text else P.faint, fontWeight = FontWeight.SemiBold)
                            }
                            start = end + 1
                        }
                    }
                    Spacer(Modifier.height(20.dp))
                    SectionLabel(S.byCategory)
                    Panel { CategoryBreakdown(list) }
                    Spacer(Modifier.height(20.dp))
                    SectionLabel(S.days)
                }
                item {
                    Panel(padding = 0.dp) {
                        var first = true
                        byDay.forEach { (d, items) ->
                            if (!first) Divider(16.dp)
                            first = false
                            Row(
                                Modifier.fillMaxWidth().clickable { a.openDay(d) }.padding(horizontal = 16.dp, vertical = 12.dp),
                                verticalAlignment = Alignment.CenterVertically,
                            ) {
                                Column(
                                    Modifier.size(44.dp).clip(RoundedCornerShape(10.dp)).background(if (d == today) P.accentSoft else P.bg),
                                    horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center,
                                ) {
                                    Text(digits(d.dayOfMonth), style = MaterialTheme.typography.titleMedium, color = if (d == today) P.accent else P.text, fontWeight = FontWeight.SemiBold)
                                    Text(dayShort(d.dayOfWeek), style = MaterialTheme.typography.labelMedium, color = P.muted, maxLines = 1)
                                }
                                Spacer(Modifier.width(12.dp))
                                Column(Modifier.weight(1f)) {
                                    Text(dayName(d.dayOfWeek), style = MaterialTheme.typography.bodyLarge, color = P.text)
                                    Text(S.entries(items.size), style = MaterialTheme.typography.bodyMedium, color = P.muted)
                                }
                                Text(money(items.total()), style = MaterialTheme.typography.titleMedium, color = P.text, fontWeight = FontWeight.SemiBold)
                                Icon(Icons.Filled.ChevronRight, null, tint = P.faint, modifier = Modifier.padding(start = 4.dp).size(20.dp))
                            }
                        }
                    }
                }
            }
        }
    }
}

/* ---------------------------------------------------------------- reports */

private val enInitials = listOf("J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D")

@Composable
fun ReportsScreen(today: LocalDate, a: Actions) {
    var mode by remember { mutableIntStateOf(0) }
    var ym by remember { mutableStateOf(YearMonth.from(today)) }
    var yr by remember { mutableIntStateOf(today.year) }
    val minYear = (Store.expenses.minOfOrNull { it.date.year } ?: today.year).coerceAtMost(today.year)
    val minYm = Store.expenses.minOfOrNull { it.month }?.let { if (it.isBefore(YearMonth.from(today))) it else YearMonth.from(today) } ?: YearMonth.from(today)

    Column(Modifier.fillMaxSize()) {
        ScreenTitle(S.tabReports)
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(top = 4.dp, bottom = 24.dp)) {
            item { TrendCard(today, a, S.trend, 200.dp, allowMonths = true) }
            item {
                Spacer(Modifier.height(20.dp))
                Box(Modifier.padding(horizontal = 16.dp)) { Segmented(listOf(S.month, S.year), mode) { mode = it } }
                Spacer(Modifier.height(6.dp))
                if (mode == 0) PeriodSwitcher(monthTitle(ym), ym.isAfter(minYm), ym.isBefore(YearMonth.from(today)), { ym = ym.minusMonths(1) }, { ym = ym.plusMonths(1) })
                else PeriodSwitcher(digits(yr), yr > minYear, yr < today.year, { yr-- }, { yr++ })
            }
            item {
                Box(Modifier.padding(horizontal = 16.dp)) {
                    androidx.compose.animation.AnimatedContent(
                        targetState = if (mode == 0) "m$ym" else "y$yr", label = "period",
                        transitionSpec = { androidx.compose.animation.fadeIn(androidx.compose.animation.core.tween(220)) togetherWith androidx.compose.animation.fadeOut(androidx.compose.animation.core.tween(150)) },
                    ) { key ->
                        if (key.startsWith("m")) MonthReport(ym, today, a) else YearReport(yr, today, a)
                    }
                }
            }
        }
    }
}

@Composable
private fun ChangeChip(now: Double, before: Double) {
    if (before <= 0.0) return
    val pct = ((now - before) / before * 100).roundToInt()
    val up = pct > 0
    val color = if (up) P.up else P.down
    Text(
        (if (up) "▲ " else if (pct < 0) "▼ " else "") + digits("${kotlin.math.abs(pct)}%") + "  " + S.vsLast,
        style = MaterialTheme.typography.labelMedium, color = color,
        modifier = Modifier.clip(RoundedCornerShape(6.dp)).background(color.copy(alpha = 0.10f)).padding(horizontal = 8.dp, vertical = 4.dp),
    )
}

@Composable
private fun MonthReport(ym: YearMonth, today: LocalDate, a: Actions) {
    val list = Store.expenses.filter { it.month == ym }
    val prev = Store.expenses.filter { it.month == ym.minusMonths(1) }.total()
    val total = list.total()
    val isCurrent = ym == YearMonth.from(today)
    val days = if (isCurrent) today.dayOfMonth else ym.lengthOfMonth()
    val perDay = list.groupBy { it.date }.mapValues { it.value.total() }
    val best = perDay.maxByOrNull { it.value }

    Column {
        Panel(Modifier.clickable { a.openMonth(ym) }) {
            Text(S.monthTotal, style = MaterialTheme.typography.bodyMedium, color = P.muted)
            Spacer(Modifier.height(2.dp))
            Row(verticalAlignment = Alignment.CenterVertically) {
                AnimatedMoney(total, MaterialTheme.typography.headlineSmall, P.text, Modifier.weight(1f))
                ChangeChip(total, prev)
            }
            Spacer(Modifier.height(14.dp))
            Row {
                StatBlock(S.dailyAverage, money(total / days), Modifier.weight(1f))
                StatBlock(S.highestDay, if (best != null && best.value > 0) dateShort(best.key) + " · " + money(best.value) else "—", Modifier.weight(1.4f))
            }
        }
        Spacer(Modifier.height(16.dp))
        SectionLabel(S.byCategory)
        Panel { CategoryBreakdown(list) }
    }
}

@Composable
private fun YearReport(yr: Int, today: LocalDate, a: Actions) {
    val list = Store.expenses.filter { it.date.year == yr }
    val prev = Store.expenses.filter { it.date.year == yr - 1 }.total()
    val total = list.total()
    val months = if (yr == today.year) today.monthValue else 12
    val perMonth = (1..12).map { m -> list.filter { it.date.monthValue == m }.total() }
    val best = perMonth.withIndex().maxByOrNull { it.value }

    Column {
        Panel {
            Text(S.yearTotal, style = MaterialTheme.typography.bodyMedium, color = P.muted)
            Spacer(Modifier.height(2.dp))
            Row(verticalAlignment = Alignment.CenterVertically) {
                AnimatedMoney(total, MaterialTheme.typography.headlineSmall, P.text, Modifier.weight(1f))
                ChangeChip(total, prev)
            }
            Spacer(Modifier.height(14.dp))
            Row {
                StatBlock(S.monthlyAverage, money(total / months), Modifier.weight(1f))
                StatBlock(S.highestMonth, if (best != null && best.value > 0) monthName(best.index + 1) + " · " + money(best.value) else "—", Modifier.weight(1.4f))
            }
        }
        Spacer(Modifier.height(16.dp))
        SectionLabel(S.monthlySpending)
        Panel {
            BarChart(perMonth, (1..12).map { if (isBn) digits(it) else enInitials[it - 1] }, highlight = if (yr == today.year) today.monthValue - 1 else -1)
            Spacer(Modifier.height(8.dp))
            perMonth.forEachIndexed { i, v ->
                if (v > 0) {
                    Row(
                        Modifier.fillMaxWidth().clip(RoundedCornerShape(8.dp)).clickable { a.openMonth(YearMonth.of(yr, i + 1)) }.padding(vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Text(monthName(i + 1), style = MaterialTheme.typography.bodyMedium, color = P.text, modifier = Modifier.weight(1f))
                        Text(money(v), style = MaterialTheme.typography.bodyMedium, color = P.text, fontWeight = FontWeight.SemiBold)
                    }
                }
            }
        }
        Spacer(Modifier.height(16.dp))
        SectionLabel(S.byCategory)
        Panel { CategoryBreakdown(list) }
    }
}
