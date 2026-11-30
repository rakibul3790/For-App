package com.rakib.freelancerhisab.ui

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.rakib.freelancerhisab.R
import com.rakib.freelancerhisab.data.HisabTransaction
import com.rakib.freelancerhisab.data.Wallet
import com.rakib.freelancerhisab.parser.TxnType
import com.rakib.freelancerhisab.ui.components.Chip
import com.rakib.freelancerhisab.ui.components.GlassCard
import com.rakib.freelancerhisab.ui.components.SectionLabel
import com.rakib.freelancerhisab.ui.components.Segmented
import com.rakib.freelancerhisab.ui.components.WalletBadge
import com.rakib.freelancerhisab.ui.components.springClick
import com.rakib.freelancerhisab.ui.theme.Expense
import com.rakib.freelancerhisab.ui.theme.Income
import com.rakib.freelancerhisab.ui.theme.LocalHisabColors

private const val DAY = 24L * 60 * 60 * 1000

@Composable
fun HistoryScreen(
    wallets: List<Wallet>,
    transactions: List<HisabTransaction>,
    contentPadding: PaddingValues,
    onOpen: (HisabTransaction) -> Unit
) {
    var query by rememberSaveable { mutableStateOf("") }
    var walletFilter by rememberSaveable { mutableStateOf(-1) }
    var typeFilter by rememberSaveable { mutableStateOf("all") } // all, in, out, or a type key
    var range by rememberSaveable { mutableStateOf("all") }       // all, today, 7, 30, month
    var lineChart by rememberSaveable { mutableStateOf(false) }

    val now = System.currentTimeMillis()
    val from = when (range) {
        "today" -> startOfDay(now)
        "7" -> startOfDay(now) - 6 * DAY
        "30" -> startOfDay(now) - 29 * DAY
        "month" -> startOfMonth()
        else -> 0L
    }
    val walletById = wallets.associateBy { it.id }
    val q = query.trim().lowercase()
    val filtered = transactions.filter { t ->
        (walletFilter == -1 || t.walletId == walletFilter) &&
            when (typeFilter) {
                "all" -> true
                "in" -> TxnType.isIncome(t.type)
                "out" -> !TxnType.isIncome(t.type)
                else -> t.type == typeFilter
            } &&
            t.timestamp >= from &&
            (q.isEmpty() || listOfNotNull(t.counterparty, t.note, t.trxId, formatPlain(t.amount), walletById[t.walletId]?.name)
                .any { it.lowercase().contains(q) })
    }
    val grouped = filtered.groupBy { startOfDay(it.timestamp) }

    LazyColumn(Modifier.fillMaxSize(), contentPadding = contentPadding, verticalArrangement = Arrangement.spacedBy(8.dp)) {
        item {
            Text(stringResource(R.string.tab_history), style = MaterialTheme.typography.headlineLarge, modifier = Modifier.padding(start = 4.dp, bottom = 8.dp))
        }
        item {
            GlassCard {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(stringResource(R.string.last_14_days), style = MaterialTheme.typography.titleMedium, modifier = Modifier.weight(1f))
                    Segmented(
                        listOf(false to stringResource(R.string.bars), true to stringResource(R.string.line)),
                        lineChart, { lineChart = it }, Modifier.width(150.dp)
                    )
                }
                Spacer(Modifier.height(14.dp))
                FourteenDayChart(transactions.filter { walletFilter == -1 || it.walletId == walletFilter }, lineChart)
                Spacer(Modifier.height(10.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                    Legend(Income, stringResource(R.string.income))
                    Legend(Expense, stringResource(R.string.expense))
                }
            }
        }
        item {
            OutlinedTextField(
                query, { query = it }, singleLine = true,
                placeholder = { Text(stringResource(R.string.search_hint)) },
                leadingIcon = { Icon(Icons.Default.Search, null) },
                shape = RoundedCornerShape(16.dp),
                colors = OutlinedTextFieldDefaults.colors(
                    unfocusedContainerColor = LocalHisabColors.current.glass,
                    focusedContainerColor = LocalHisabColors.current.glass
                ),
                modifier = Modifier.fillMaxWidth().padding(top = 6.dp)
            )
        }
        item {
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    Chip(stringResource(R.string.all_wallets), walletFilter == -1) { walletFilter = -1 }
                    wallets.forEach { w -> Chip(w.name, walletFilter == w.id, Color(w.brandColor)) { walletFilter = w.id } }
                }
                Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    Chip(stringResource(R.string.all_types), typeFilter == "all") { typeFilter = "all" }
                    Chip(stringResource(R.string.income), typeFilter == "in", Income) { typeFilter = "in" }
                    Chip(stringResource(R.string.expense), typeFilter == "out", Expense) { typeFilter = "out" }
                    TxnType.all.forEach { t -> Chip(stringResource(typeLabelRes(t)), typeFilter == t) { typeFilter = t } }
                }
                Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    listOf(
                        "all" to R.string.range_all, "today" to R.string.range_today, "7" to R.string.range_7,
                        "30" to R.string.range_30, "month" to R.string.range_month
                    ).forEach { (k, r) -> Chip(stringResource(r), range == k) { range = k } }
                }
            }
        }
        if (filtered.isEmpty()) {
            item {
                Box(Modifier.fillMaxWidth().padding(vertical = 48.dp), contentAlignment = Alignment.Center) {
                    Text(stringResource(R.string.no_transactions), color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
            }
        }
        grouped.forEach { (day, list) ->
            item(key = "d$day") {
                val net = list.sumOf { TxnType.balanceDelta(it.type, it.amount, it.fee) }
                Row(Modifier.fillMaxWidth().padding(top = 14.dp)) {
                    SectionLabel(formatDay(day), Modifier.weight(1f))
                    Text(
                        (if (net >= 0) "+" else "") + formatMoney(net), style = MaterialTheme.typography.labelMedium,
                        color = if (net >= 0) Income else Expense
                    )
                }
            }
            items(list, key = { it.id }) { t -> TxnRow(t, walletById[t.walletId]) { onOpen(t) } }
        }
    }
}

@Composable
fun TxnRow(t: HisabTransaction, wallet: Wallet?, onClick: () -> Unit) {
    val income = TxnType.isIncome(t.type)
    GlassCard(Modifier.fillMaxWidth().springClick(onClick = onClick), RoundedCornerShape(18.dp), padding = 14.dp) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            WalletBadge(wallet?.type ?: "custom", 36.dp, wallet?.brandColor)
            Spacer(Modifier.width(12.dp))
            Column(Modifier.weight(1f)) {
                Text(stringResource(typeLabelRes(t.type)), style = MaterialTheme.typography.titleMedium)
                Text(
                    listOfNotNull(wallet?.name, t.counterparty, formatTime(t.timestamp)).joinToString(" · "),
                    style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant,
                    maxLines = 1, overflow = TextOverflow.Ellipsis
                )
                if (!t.note.isNullOrBlank()) Text(
                    t.note, style = MaterialTheme.typography.bodyMedium, maxLines = 1, overflow = TextOverflow.Ellipsis,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
            Column(horizontalAlignment = Alignment.End) {
                Text(
                    (if (income) "+" else "−") + formatMoney(t.amount).removePrefix("−"),
                    color = if (income) Income else Expense, fontWeight = FontWeight.SemiBold
                )
                if (t.fee > 0) Text(
                    stringResource(R.string.fee) + " " + formatMoney(t.fee), fontSize = 12.sp,
                    color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Text(stringResource(sourceLabelRes(t.source)), fontSize = 11.sp, color = LocalHisabColors.current.muted)
            }
        }
    }
}

@Composable
private fun Legend(color: Color, label: String) {
    Row(verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.size(8.dp).padding(0.dp)) { Canvas(Modifier.size(8.dp)) { drawCircle(color) } }
        Spacer(Modifier.width(6.dp))
        Text(label, style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
    }
}

/** Income vs expense for each of the last 14 days, as bars or lines. */
@Composable
private fun FourteenDayChart(transactions: List<HisabTransaction>, line: Boolean) {
    val today = startOfDay(System.currentTimeMillis())
    val days = (13 downTo 0).map { today - it * DAY }
    val inc = DoubleArray(14); val exp = DoubleArray(14)
    transactions.forEach { t ->
        val idx = ((startOfDay(t.timestamp) - days.first()) / DAY).toInt()
        if (idx in 0..13) {
            if (TxnType.isIncome(t.type)) inc[idx] += t.amount else exp[idx] += t.amount + t.fee
        }
    }
    val max = maxOf(inc.maxOrNull() ?: 0.0, exp.maxOrNull() ?: 0.0, 1.0)
    val grow = remember { Animatable(0f) }
    LaunchedEffect(line, transactions.size) { grow.snapTo(0f); grow.animateTo(1f, tween(650)) }
    val grid = MaterialTheme.colorScheme.outlineVariant
    val labelColor = MaterialTheme.colorScheme.onSurfaceVariant
    Column {
        Canvas(Modifier.fillMaxWidth().height(140.dp)) {
            val w = size.width; val h = size.height
            for (g in 0..3) {
                val y = h * g / 3f
                drawLine(grid, Offset(0f, y), Offset(w, y), strokeWidth = 1f)
            }
            val slot = w / 14f
            if (!line) {
                val bw = slot * 0.28f
                for (i in 0 until 14) {
                    val x = slot * i + slot / 2f
                    val hi = (inc[i] / max * h * grow.value).toFloat()
                    val he = (exp[i] / max * h * grow.value).toFloat()
                    if (hi > 0) drawRoundRect(Income, Offset(x - bw - 1.5f, h - hi), Size(bw, hi), CornerRadius(bw / 2))
                    if (he > 0) drawRoundRect(Expense, Offset(x + 1.5f, h - he), Size(bw, he), CornerRadius(bw / 2))
                }
            } else {
                fun path(v: DoubleArray): Path = Path().apply {
                    for (i in 0 until 14) {
                        val x = slot * i + slot / 2f
                        val y = h - (v[i] / max * h * grow.value).toFloat()
                        if (i == 0) moveTo(x, y) else lineTo(x, y)
                    }
                }
                drawPath(path(inc), Income, style = Stroke(width = 5f, cap = StrokeCap.Round))
                drawPath(path(exp), Expense, style = Stroke(width = 5f, cap = StrokeCap.Round))
                for (i in 0 until 14) {
                    val x = slot * i + slot / 2f
                    drawCircle(Income, 5f, Offset(x, h - (inc[i] / max * h * grow.value).toFloat()))
                    drawCircle(Expense, 5f, Offset(x, h - (exp[i] / max * h * grow.value).toFloat()))
                }
            }
        }
        Spacer(Modifier.height(6.dp))
        Row(Modifier.fillMaxWidth()) {
            days.forEachIndexed { i, d ->
                val cal = java.util.Calendar.getInstance().apply { timeInMillis = d }
                Text(
                    if (i % 2 == 1 || i == 13) cal.get(java.util.Calendar.DAY_OF_MONTH).toString() else "",
                    modifier = Modifier.weight(1f), fontSize = 10.sp, color = labelColor,
                    textAlign = androidx.compose.ui.text.style.TextAlign.Center
                )
            }
        }
        if (inc.all { it == 0.0 } && exp.all { it == 0.0 }) {
            Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.Center) {
                Text(stringResource(R.string.no_activity_yet), fontSize = 12.sp, color = labelColor)
            }
        }
    }
}
