package com.rakib.freelancerhisab.ui

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.rakib.freelancerhisab.R
import com.rakib.freelancerhisab.data.HisabTransaction
import com.rakib.freelancerhisab.data.Wallet
import com.rakib.freelancerhisab.parser.TxnType
import com.rakib.freelancerhisab.ui.components.AppIcons
import com.rakib.freelancerhisab.ui.components.Chip
import com.rakib.freelancerhisab.ui.components.CollapsingScreen
import com.rakib.freelancerhisab.ui.components.GlassCard
import com.rakib.freelancerhisab.ui.components.SectionLabel
import com.rakib.freelancerhisab.ui.components.Segmented
import com.rakib.freelancerhisab.ui.components.WalletBadge
import com.rakib.freelancerhisab.ui.components.entrance
import com.rakib.freelancerhisab.ui.components.rememberEntrance
import com.rakib.freelancerhisab.ui.components.springClick
import com.rakib.freelancerhisab.ui.components.tnum
import com.rakib.freelancerhisab.ui.theme.Expense
import com.rakib.freelancerhisab.ui.theme.Income
import com.rakib.freelancerhisab.ui.theme.hc

private const val DAY = 24L * 60 * 60 * 1000

@Composable
fun HistoryScreen(
    wallets: List<Wallet>,
    transactions: List<HisabTransaction>,
    bottomPadding: Dp,
    onOpen: (HisabTransaction) -> Unit
) {
    val c = hc
    var query by rememberSaveable { mutableStateOf("") }
    var walletFilter by rememberSaveable { mutableIntStateOf(-1) }
    var typeFilter by rememberSaveable { mutableStateOf("all") } // all, in, out, or a type key
    var range by rememberSaveable { mutableStateOf("month") }    // all, 7, 30, month
    var lineChart by rememberSaveable { mutableStateOf(false) }
    var typeMenu by remember { mutableStateOf(false) }
    val entrance = rememberEntrance()

    val now = System.currentTimeMillis()
    val from = when (range) {
        "7" -> startOfDay(now) - 6 * DAY
        "30" -> startOfDay(now) - 29 * DAY
        "month" -> startOfMonth()
        else -> 0L
    }
    val walletById = wallets.associateBy { it.id }
    val q = query.trim().lowercase()
    val inRange = transactions.filter { (walletFilter == -1 || it.walletId == walletFilter) && it.timestamp >= from }
    val filtered = inRange.filter { t ->
        when (typeFilter) {
            "all" -> true
            "in" -> TxnType.isIncome(t.type)
            "out" -> TxnType.isExpense(t.type)
            else -> t.type == typeFilter
        } && (q.isEmpty() || listOfNotNull(t.counterparty, t.note, t.trxId, formatPlain(t.amount), walletById[t.walletId]?.name)
            .any { it.lowercase().contains(q) })
    }
    val income = inRange.filter { TxnType.isIncome(it.type) }.sumOf { it.amount }
    val expense = inRange.filter { TxnType.isExpense(it.type) }.sumOf { it.amount + it.fee }
    val net = income - expense
    val grouped = filtered.groupBy { startOfDay(it.timestamp) }
    val rangeLabels = listOf("month" to stringResource(R.string.range_month), "7" to stringResource(R.string.range_7), "30" to stringResource(R.string.range_30), "all" to stringResource(R.string.range_all))

    CollapsingScreen(
        title = stringResource(R.string.tab_history),
        bottomPadding = bottomPadding,
        pinned = {
            Text(formatSigned(net), style = MaterialTheme.typography.titleSmall.tnum(), color = if (net >= 0) Income else Expense)
            Spacer(Modifier.width(6.dp))
        },
        header = {
            Spacer(Modifier.height(16.dp))
            Segmented(rangeLabels, range, { range = it }, Modifier.fillMaxWidth())
            Spacer(Modifier.height(14.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                SummaryTile(stringResource(R.string.income), formatMoney(income), Income, Modifier.weight(1f))
                SummaryTile(stringResource(R.string.expense), formatMoney(expense), Expense, Modifier.weight(1f))
                SummaryTile(stringResource(R.string.net), formatSigned(net), c.ink, Modifier.weight(1f))
            }
        }
    ) {
        item(key = "chart") {
            GlassCard(Modifier.fillMaxWidth().entrance(entrance, "chart", 0)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(stringResource(R.string.last_14_days), style = MaterialTheme.typography.titleMedium, color = c.ink, modifier = Modifier.weight(1f))
                    Segmented(listOf(false to stringResource(R.string.bars), true to stringResource(R.string.line)), lineChart, { lineChart = it }, Modifier.width(140.dp))
                }
                Spacer(Modifier.height(16.dp))
                FourteenDayChart(transactions.filter { walletFilter == -1 || it.walletId == walletFilter }, lineChart)
            }
        }
        item(key = "search") {
            OutlinedTextField(
                query, { query = it }, singleLine = true,
                placeholder = { Text(stringResource(R.string.search_hint), maxLines = 1, overflow = TextOverflow.Ellipsis) },
                leadingIcon = { Icon(Icons.Default.Search, null, tint = c.muted) },
                shape = RoundedCornerShape(18.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    unfocusedContainerColor = c.card, focusedContainerColor = c.card,
                    unfocusedBorderColor = c.line, focusedBorderColor = c.accent
                ),
                modifier = Modifier.fillMaxWidth().entrance(entrance, "search", 1)
            )
        }
        item(key = "filters") {
            Row(
                Modifier.horizontalScroll(rememberScrollState()).entrance(entrance, "filters", 2),
                horizontalArrangement = Arrangement.spacedBy(8.dp), verticalAlignment = Alignment.CenterVertically
            ) {
                Box {
                    Row(
                        Modifier.springClick { typeMenu = true }.clip(RoundedCornerShape(50)).background(c.ink)
                            .padding(horizontal = 12.dp, vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Icon(AppIcons.Tune, null, tint = c.bg, modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(6.dp))
                        Text(
                            when (typeFilter) {
                                "all" -> stringResource(R.string.all_types)
                                "in" -> stringResource(R.string.income)
                                "out" -> stringResource(R.string.expense)
                                else -> stringResource(typeLabelRes(typeFilter))
                            }, style = MaterialTheme.typography.labelMedium, color = c.bg
                        )
                    }
                    DropdownMenu(typeMenu, { typeMenu = false }) {
                        (listOf("all" to stringResource(R.string.all_types), "in" to stringResource(R.string.income), "out" to stringResource(R.string.expense)) +
                            TxnType.all.map { it to stringResource(typeLabelRes(it)) }).forEach { (k, label) ->
                            DropdownMenuItem(text = { Text(label) }, onClick = { typeFilter = k; typeMenu = false })
                        }
                    }
                }
                Chip(stringResource(R.string.all_wallets), walletFilter == -1) { walletFilter = -1 }
                wallets.forEach { w -> Chip(w.name, walletFilter == w.id, Color(w.brandColor)) { walletFilter = w.id } }
            }
        }
        if (filtered.isEmpty()) {
            item(key = "empty") {
                Column(Modifier.fillMaxWidth().padding(vertical = 48.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                    Icon(AppIcons.History, null, tint = c.faint, modifier = Modifier.size(40.dp))
                    Spacer(Modifier.height(10.dp))
                    Text(stringResource(R.string.no_transactions), style = MaterialTheme.typography.bodyMedium, color = c.muted)
                }
            }
        }
        var idx = 3
        grouped.forEach { (day, list) ->
            val dayNet = list.sumOf { TxnType.balanceDelta(it.type, it.amount, it.fee) }
            val i0 = idx++
            item(key = "d$day") {
                SectionLabel(formatDay(day), Modifier.padding(top = 8.dp).entrance(entrance, "d$day", i0)) {
                    Text(formatSigned(dayNet), style = MaterialTheme.typography.labelMedium.tnum(), color = if (dayNet >= 0) Income else Expense)
                }
            }
            items(list, key = { it.id }) { t ->
                TxnRow(t, walletById[t.walletId], Modifier.entrance(entrance, t.id, i0 + 1)) { onOpen(t) }
            }
        }
    }
}

@Composable
private fun SummaryTile(label: String, value: String, color: Color, modifier: Modifier) {
    val c = hc
    Column(modifier.clip(RoundedCornerShape(18.dp)).background(c.card).padding(horizontal = 12.dp, vertical = 12.dp)) {
        Text(label, style = MaterialTheme.typography.labelSmall, color = c.muted, maxLines = 1)
        Spacer(Modifier.height(4.dp))
        Text(value, style = MaterialTheme.typography.titleSmall.tnum(), color = color, maxLines = 1, overflow = TextOverflow.Ellipsis)
    }
}

/** One transaction card (History and wallet page). */
@Composable
fun TxnRow(t: HisabTransaction, wallet: Wallet?, modifier: Modifier = Modifier, showWallet: Boolean = true, onClick: () -> Unit) {
    val c = hc
    val inflow = TxnType.isInflow(t.type)
    val adjust = TxnType.isAdjustment(t.type)
    Row(
        modifier.fillMaxWidth().springClick(onClick = onClick).clip(RoundedCornerShape(20.dp)).background(c.card)
            .padding(horizontal = 14.dp, vertical = 13.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        if (showWallet) WalletBadge(wallet?.type ?: "custom", 38.dp, wallet?.brandColor)
        else Box(
            Modifier.size(38.dp).clip(RoundedCornerShape(12.dp)).background((if (inflow) Income else Expense).copy(alpha = 0.12f)),
            contentAlignment = Alignment.Center
        ) { Text(if (inflow) "↓" else "↑", style = MaterialTheme.typography.titleMedium, color = if (inflow) Income else Expense) }
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text(stringResource(typeLabelRes(t.type)), style = MaterialTheme.typography.titleSmall, color = c.ink, maxLines = 1)
            Text(
                listOfNotNull(if (showWallet) wallet?.name else null, t.counterparty, t.note?.takeIf { it.isNotBlank() }, formatTime(t.timestamp)).joinToString(" · "),
                style = MaterialTheme.typography.bodySmall, color = c.muted, maxLines = 1, overflow = TextOverflow.Ellipsis
            )
        }
        Spacer(Modifier.width(8.dp))
        Column(horizontalAlignment = Alignment.End) {
            Text(
                (if (inflow) "+" else "−") + formatMoney(t.amount).removePrefix("−"),
                style = MaterialTheme.typography.titleSmall.tnum(), color = if (adjust) c.muted else if (inflow) Income else Expense
            )
            Text(
                if (t.fee > 0) stringResource(R.string.fee) + " " + formatMoney(t.fee) else stringResource(sourceLabelRes(t.source)),
                style = MaterialTheme.typography.labelSmall, color = c.faint, maxLines = 1
            )
        }
    }
}

/** Income vs expense for each of the last 14 days, as bars or lines. Tap a day to see its numbers. */
@Composable
private fun FourteenDayChart(transactions: List<HisabTransaction>, line: Boolean) {
    val c = hc
    val today = startOfDay(System.currentTimeMillis())
    val days = (13 downTo 0).map { today - it * DAY }
    val inc = DoubleArray(14); val exp = DoubleArray(14)
    transactions.forEach { t ->
        val i = ((startOfDay(t.timestamp) - days.first()) / DAY).toInt()
        if (i in 0..13) {
            if (TxnType.isIncome(t.type)) inc[i] += t.amount else if (TxnType.isExpense(t.type)) exp[i] += t.amount + t.fee
        }
    }
    val max = maxOf(inc.maxOrNull() ?: 0.0, exp.maxOrNull() ?: 0.0, 1.0)
    var selected by remember { mutableIntStateOf(13) }
    val grow = remember { Animatable(0f) }
    LaunchedEffect(line, transactions.size) { grow.snapTo(0f); grow.animateTo(1f, tween(700, easing = FastOutSlowInEasing)) }
    Column {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(formatDay(days[selected]), style = MaterialTheme.typography.labelMedium, color = c.muted, modifier = Modifier.weight(1f))
            Dot(Income); Spacer(Modifier.width(4.dp))
            Text(formatMoney(inc[selected]), style = MaterialTheme.typography.labelMedium.tnum(), color = c.ink)
            Spacer(Modifier.width(10.dp))
            Dot(Expense); Spacer(Modifier.width(4.dp))
            Text(formatMoney(exp[selected]), style = MaterialTheme.typography.labelMedium.tnum(), color = c.ink)
        }
        Spacer(Modifier.height(12.dp))
        Canvas(
            Modifier.fillMaxWidth().height(150.dp).pointerInput(Unit) {
                detectTapGestures { o -> selected = (o.x / (size.width / 14f)).toInt().coerceIn(0, 13) }
            }
        ) {
            val w = size.width; val h = size.height
            for (g in 0..3) {
                val y = h * g / 3f
                drawLine(c.line, Offset(0f, y), Offset(w, y), strokeWidth = 1f)
            }
            val slot = w / 14f
            drawRoundRect(c.cardAlt, Offset(slot * selected + 2f, 0f), Size(slot - 4f, h), CornerRadius(10f))
            if (!line) {
                val bw = slot * 0.26f
                for (i in 0 until 14) {
                    val x = slot * i + slot / 2f
                    val hi = (inc[i] / max * h * grow.value).toFloat()
                    val he = (exp[i] / max * h * grow.value).toFloat()
                    if (hi > 0) drawRoundRect(Income, Offset(x - bw - 2f, h - hi), Size(bw, hi), CornerRadius(bw / 2))
                    if (he > 0) drawRoundRect(Expense, Offset(x + 2f, h - he), Size(bw, he), CornerRadius(bw / 2))
                }
            } else {
                fun path(v: DoubleArray) = Path().apply {
                    for (i in 0 until 14) {
                        val x = slot * i + slot / 2f
                        val y = h - (v[i] / max * h * grow.value).toFloat()
                        if (i == 0) moveTo(x, y) else lineTo(x, y)
                    }
                }
                drawPath(path(inc), Income, style = Stroke(width = 6f, cap = StrokeCap.Round))
                drawPath(path(exp), Expense, style = Stroke(width = 6f, cap = StrokeCap.Round))
                val x = slot * selected + slot / 2f
                drawCircle(Income, 8f, Offset(x, h - (inc[selected] / max * h * grow.value).toFloat()))
                drawCircle(Expense, 8f, Offset(x, h - (exp[selected] / max * h * grow.value).toFloat()))
            }
        }
        Spacer(Modifier.height(6.dp))
        Row(Modifier.fillMaxWidth()) {
            days.forEachIndexed { i, d ->
                val cal = java.util.Calendar.getInstance().apply { timeInMillis = d }
                Text(
                    if (i % 2 == 1 || i == selected) cal.get(java.util.Calendar.DAY_OF_MONTH).toString() else "",
                    modifier = Modifier.weight(1f), style = MaterialTheme.typography.labelSmall,
                    color = if (i == selected) c.ink else c.faint, textAlign = TextAlign.Center
                )
            }
        }
    }
}

@Composable
private fun Dot(color: Color) = Box(Modifier.size(8.dp).clip(CircleShape).background(color))
