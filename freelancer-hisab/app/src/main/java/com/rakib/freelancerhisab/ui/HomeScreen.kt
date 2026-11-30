package com.rakib.freelancerhisab.ui

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowRight
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.runtime.snapshots.SnapshotStateMap
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.rakib.freelancerhisab.R
import com.rakib.freelancerhisab.data.HisabTransaction
import com.rakib.freelancerhisab.data.Wallet
import com.rakib.freelancerhisab.ledger.Gap
import com.rakib.freelancerhisab.parser.TxnType
import com.rakib.freelancerhisab.ui.components.AppIcons
import com.rakib.freelancerhisab.ui.components.CollapsingScreen
import com.rakib.freelancerhisab.ui.components.Pill
import com.rakib.freelancerhisab.ui.components.SectionLabel
import com.rakib.freelancerhisab.ui.components.WalletBadge
import com.rakib.freelancerhisab.ui.components.entrance
import com.rakib.freelancerhisab.ui.components.rememberEntrance
import com.rakib.freelancerhisab.ui.components.springClick
import com.rakib.freelancerhisab.ui.components.tnum
import com.rakib.freelancerhisab.ui.theme.Warning
import com.rakib.freelancerhisab.ui.theme.hc
import java.util.Calendar

private const val DAY_MS = 24L * 60 * 60 * 1000

@Composable
fun relativeTime(t: Long): String {
    val d = System.currentTimeMillis() - t
    return when {
        d < 60_000 -> stringResource(R.string.just_now)
        d < 3_600_000 -> stringResource(R.string.min_ago, (d / 60_000).toInt())
        d < DAY_MS -> stringResource(R.string.hours_ago, (d / 3_600_000).toInt())
        d < 30 * DAY_MS -> stringResource(R.string.days_ago, (d / DAY_MS).toInt())
        else -> formatShortDate(t)
    }
}

@Composable
private fun greeting(): String {
    val h = Calendar.getInstance().get(Calendar.HOUR_OF_DAY)
    return stringResource(
        when (h) {
            in 5..11 -> R.string.good_morning
            in 12..16 -> R.string.good_afternoon
            else -> R.string.good_evening
        }
    )
}

/** Shows ৳••••• when the balance is hidden. */
fun maskedMoney(v: Double, hidden: Boolean) = if (hidden) "৳ ••••••" else formatMoney(v)

/**
 * Home: a collapsing balance hero, a "needs attention" card when money is missing,
 * and one card per wallet. Wallet cards report their position so the floating + can be dropped on them.
 */
@Composable
fun HomeScreen(
    wallets: List<Wallet>,
    transactions: List<HisabTransaction>,
    gaps: Map<Int, List<Gap>>,
    walletBounds: SnapshotStateMap<Int, Rect>,
    dragPos: Offset?,
    bottomPadding: Dp,
    onWalletClick: (Wallet) -> Unit,
    onAddWallet: () -> Unit
) {
    val c = hc
    var hidden by rememberSaveable { mutableStateOf(false) }
    val total = wallets.sumOf { it.balance }
    val monthStart = remember(transactions) { startOfMonth() }
    val month = transactions.filter { it.timestamp >= monthStart }
    val income = month.filter { TxnType.isIncome(it.type) }.sumOf { it.amount }
    val expense = month.filter { TxnType.isExpense(it.type) }.sumOf { it.amount + it.fee }
    val lastByWallet = remember(transactions) { transactions.groupBy { it.walletId }.mapValues { it.value.maxByOrNull { t -> t.timestamp } } }
    val allGaps = gaps.values.flatten()
    val entrance = rememberEntrance()
    val count = remember { Animatable(0f) }
    LaunchedEffect(Unit) { count.animateTo(1f, tween(1100, easing = FastOutSlowInEasing)) }

    CollapsingScreen(
        title = greeting(),
        subtitle = formatDay(System.currentTimeMillis()),
        bottomPadding = bottomPadding,
        actions = {
            IconButton(onClick = { hidden = !hidden }) {
                Icon(if (hidden) AppIcons.EyeOff else AppIcons.Eye, stringResource(R.string.hide_balance), tint = c.muted)
            }
        },
        pinned = {
            Text(maskedMoney(total, hidden), style = MaterialTheme.typography.titleMedium.tnum(), color = c.ink)
            Spacer(Modifier.width(6.dp))
        },
        header = {
            Spacer(Modifier.height(18.dp))
            BalanceHero(total * count.value, income, expense, hidden, transactions)
        }
    ) {
        if (allGaps.isNotEmpty()) {
            item(key = "attention") {
                val firstWallet = wallets.firstOrNull { (gaps[it.id] ?: emptyList()).isNotEmpty() }
                AttentionCard(allGaps, wallets, Modifier.entrance(entrance, "attention", 0)) { firstWallet?.let(onWalletClick) }
            }
        }
        item(key = "wallets-label") {
            SectionLabel(stringResource(R.string.your_wallets), Modifier.entrance(entrance, "wl", 1)) {
                Text(
                    "+ " + stringResource(R.string.add_wallet), style = MaterialTheme.typography.labelLarge, color = c.accent,
                    modifier = Modifier.springClick(onClick = onAddWallet).padding(4.dp)
                )
            }
        }
        items(wallets, key = { it.id }) { w ->
            val idx = 2 + wallets.indexOf(w)
            val hovered = dragPos != null && walletBounds[w.id]?.contains(dragPos) == true
            WalletCard(
                w, lastByWallet[w.id], (gaps[w.id] ?: emptyList()).size, hidden, hovered,
                Modifier.entrance(entrance, "w${w.id}", idx).onGloballyPositioned { walletBounds[w.id] = it.boundsInRoot() }
            ) { onWalletClick(w) }
        }
        item(key = "hint") {
            Text(
                stringResource(R.string.drag_hint), style = MaterialTheme.typography.bodySmall, color = c.faint,
                modifier = Modifier.fillMaxWidth().padding(top = 6.dp).entrance(entrance, "hint", 2 + wallets.size),
                textAlign = androidx.compose.ui.text.style.TextAlign.Center
            )
        }
    }
}

@Composable
private fun BalanceHero(total: Double, income: Double, expense: Double, hidden: Boolean, transactions: List<HisabTransaction>) {
    val c = hc
    val trend = remember(transactions, total) { balanceTrend(transactions, total, 30) }
    Box(Modifier.fillMaxWidth().clip(RoundedCornerShape(28.dp)).background(c.hero)) {
        // Real 30-day balance line, drawn faintly behind the numbers.
        Canvas(Modifier.matchParentSize().padding(top = 70.dp, bottom = 62.dp)) {
            if (trend.size < 2) return@Canvas
            val min = trend.min(); val max = trend.max()
            val range = (max - min).takeIf { it > 0.0 } ?: 1.0
            val stepX = size.width / (trend.size - 1)
            val path = Path()
            trend.forEachIndexed { i, v ->
                val x = i * stepX
                val y = size.height - ((v - min) / range * size.height).toFloat()
                if (i == 0) path.moveTo(x, y) else path.lineTo(x, y)
            }
            drawPath(path, c.heroInk.copy(alpha = 0.22f), style = Stroke(width = 3.dp.toPx(), cap = StrokeCap.Round))
        }
        Column(Modifier.padding(22.dp)) {
            Text(stringResource(R.string.total_balance), style = MaterialTheme.typography.labelLarge, color = c.heroInk.copy(alpha = 0.7f))
            Spacer(Modifier.height(6.dp))
            Text(maskedMoney(total, hidden), style = MaterialTheme.typography.displaySmall.tnum(), color = c.heroInk, maxLines = 1)
            Spacer(Modifier.height(40.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                HeroStat(stringResource(R.string.this_month_in), if (hidden) "••••" else "+" + formatMoney(income), Modifier.weight(1f))
                HeroStat(stringResource(R.string.this_month_out), if (hidden) "••••" else "−" + formatMoney(expense), Modifier.weight(1f))
            }
        }
    }
}

/** Total balance at the end of each of the last [days] days (oldest first). */
private fun balanceTrend(transactions: List<HisabTransaction>, now: Double, days: Int): List<Double> {
    val today = startOfDay(System.currentTimeMillis())
    val out = DoubleArray(days)
    val sorted = transactions.sortedByDescending { it.timestamp }
    var running = now
    var idx = 0
    for (d in days - 1 downTo 0) {
        val endOfDay = today - (days - 1 - d) * DAY_MS + DAY_MS
        while (idx < sorted.size && sorted[idx].timestamp >= endOfDay) {
            running -= TxnType.balanceDelta(sorted[idx].type, sorted[idx].amount, sorted[idx].fee); idx++
        }
        out[d] = running
    }
    return out.toList()
}

@Composable
private fun HeroStat(label: String, value: String, modifier: Modifier) {
    val c = hc
    Column(modifier.clip(RoundedCornerShape(16.dp)).background(c.heroInk.copy(alpha = 0.09f)).padding(horizontal = 14.dp, vertical = 11.dp)) {
        Text(label, style = MaterialTheme.typography.labelSmall, color = c.heroInk.copy(alpha = 0.65f), maxLines = 1)
        Spacer(Modifier.height(2.dp))
        Text(value, style = MaterialTheme.typography.titleSmall.tnum(), color = c.heroInk, maxLines = 1, overflow = TextOverflow.Ellipsis)
    }
}

@Composable
private fun AttentionCard(gaps: List<Gap>, wallets: List<Wallet>, modifier: Modifier, onClick: () -> Unit) {
    val c = hc
    val names = gaps.groupBy { it.walletId }.mapNotNull { (id, list) ->
        wallets.firstOrNull { it.id == id }?.let { w -> w.name + " " + formatSigned(list.sumOf { g -> g.diff }) }
    }.joinToString(" · ")
    Row(
        modifier.fillMaxWidth().springClick(onClick = onClick).clip(RoundedCornerShape(20.dp))
            .background(Warning.copy(alpha = if (c.dark) 0.16f else 0.1f))
            .border(1.dp, Warning.copy(alpha = 0.3f), RoundedCornerShape(20.dp))
            .padding(16.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Box(Modifier.size(38.dp).clip(RoundedCornerShape(12.dp)).background(Warning.copy(alpha = 0.18f)), contentAlignment = Alignment.Center) {
            Icon(Icons.Default.Warning, null, tint = Warning, modifier = Modifier.size(20.dp))
        }
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text(stringResource(R.string.missing_found, gaps.size), style = MaterialTheme.typography.titleSmall, color = c.ink)
            Text(names, style = MaterialTheme.typography.bodySmall.tnum(), color = c.muted, maxLines = 2, overflow = TextOverflow.Ellipsis)
        }
        Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, null, tint = c.muted)
    }
}

@Composable
private fun WalletCard(
    w: Wallet, last: HisabTransaction?, gapCount: Int, hidden: Boolean, hovered: Boolean,
    modifier: Modifier, onClick: () -> Unit
) {
    val c = hc
    val scale by animateFloatAsState(if (hovered) 1.035f else 1f, label = "hover")
    val border by animateColorAsState(if (hovered) Color(w.brandColor) else c.line, label = "hoverBorder")
    val bw by animateDpAsState(if (hovered) 2.dp else 1.dp, label = "bw")
    Row(
        modifier
            .scale(scale)
            .fillMaxWidth()
            .springClick(onClick = onClick)
            .clip(RoundedCornerShape(22.dp))
            .background(c.card)
            .border(bw, border, RoundedCornerShape(22.dp))
            .padding(horizontal = 16.dp, vertical = 15.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        WalletBadge(w.type, 44.dp, w.brandColor)
        Spacer(Modifier.width(14.dp))
        Column(Modifier.weight(1f)) {
            Text(w.name, style = MaterialTheme.typography.titleMedium, color = c.ink, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Spacer(Modifier.height(2.dp))
            if (gapCount > 0) Pill(stringResource(R.string.n_mismatch, gapCount), Warning)
            else Text(
                if (last != null) stringResource(typeLabelRes(last.type)) + " · " + relativeTime(last.timestamp) else stringResource(R.string.no_activity),
                style = MaterialTheme.typography.bodySmall, color = c.muted, maxLines = 1, overflow = TextOverflow.Ellipsis
            )
        }
        Spacer(Modifier.width(8.dp))
        Text(maskedMoney(w.balance, hidden), style = MaterialTheme.typography.titleMedium.tnum(), color = c.ink, maxLines = 1)
    }
}
