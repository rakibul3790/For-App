package com.rakib.ledgerly

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Lock
import androidx.compose.material.icons.outlined.LockOpen
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.launch
import java.time.LocalDate

/** Every expense spent in another currency: original amount, locked rate, today's rate and the converted amount. */
@Composable
fun ConversionHistoryScreen(a: Actions) {
    val scope = rememberCoroutineScope()
    LaunchedEffect(Unit) { Fx.refresh() }
    val target = Prefs.currencyCode
    val list = Store.expenses.filter { it.currency != target }.sortedByDescending { it.time }

    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.conversionHistory, a.back)
        LazyColumn(
            Modifier.weight(1f).navigationBarsPadding(),
            contentPadding = PaddingValues(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            item {
                Column {
                    Row(
                        Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(P.accentSoft).padding(12.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Icon(if (Prefs.rateLock) Icons.Outlined.Lock else Icons.Outlined.LockOpen, null, tint = P.accent, modifier = Modifier.size(20.dp))
                        Spacer(Modifier.width(10.dp))
                        Column(Modifier.weight(1f)) {
                            Text(S.rateLock + " · " + (if (Prefs.rateLock) "ON" else "OFF"), style = MaterialTheme.typography.titleMedium, color = P.text)
                            Text(S.rateLockDesc, style = MaterialTheme.typography.labelMedium, color = P.muted)
                        }
                    }
                    Spacer(Modifier.height(10.dp))
                    RateSourceLine { scope.launch { Fx.refresh(force = true) } }
                    if (list.isNotEmpty()) {
                        Spacer(Modifier.height(12.dp))
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Text(S.converted, style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.weight(1f))
                            Text(money(list.total()), style = MaterialTheme.typography.titleLarge, color = P.text)
                        }
                    }
                }
            }
            if (list.isEmpty()) {
                item { EmptyState(S.noConversions, S.noConversionsHint) }
            }
            items(list, key = { it.id }) { e -> ConversionCard(e, target) }
        }
    }
}

@Composable
private fun ConversionCard(e: Expense, target: String) {
    val locked = Fx.tables[e.rateDate]
    val lockedRate = Fx.rate(locked, e.currency, target)
    val todayRate = Fx.rate(Fx.latest, e.currency, target)
    val usingLock = Prefs.rateLock
    val c = Currencies.byCode(e.currency)
    Column(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(18.dp)).padding(16.dp),
    ) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.size(38.dp).clip(CircleShape).background(P.bg), contentAlignment = Alignment.Center) { Text(c?.flag ?: "💱", fontSize = 20.sp) }
            Spacer(Modifier.width(10.dp))
            Column(Modifier.weight(1f)) {
                Text(e.item.ifBlank { S.categoryName(Category.of(e.category)) }, style = MaterialTheme.typography.bodyLarge, color = P.text)
                Text(dateMedium(e.date), style = MaterialTheme.typography.labelMedium, color = P.muted)
            }
            Column(horizontalAlignment = Alignment.End) {
                Text(money(e.shown), style = MaterialTheme.typography.titleMedium, color = P.text, fontWeight = FontWeight.SemiBold)
                Text(S.converted, style = MaterialTheme.typography.labelMedium, color = P.muted)
            }
        }
        Spacer(Modifier.height(12.dp))
        Box(Modifier.fillMaxWidth().height(1.dp).background(P.line))
        Spacer(Modifier.height(10.dp))
        FxLine(S.original, moneyIn(e.amount, e.currency), highlight = false)
        FxLine(
            S.lockedRate + (if (locked != null) " (" + dateShort(LocalDate.parse(locked.date)) + ")" else ""),
            if (lockedRate != null) "1 ${e.currency} = ${rateText(lockedRate)} $target" else "—",
            highlight = usingLock,
        )
        FxLine(S.todayRate, if (todayRate != null) "1 ${e.currency} = ${rateText(todayRate)} $target" else S.ratesNone, highlight = !usingLock)
        if (Fx.approximate(e)) {
            Spacer(Modifier.height(4.dp))
            Text(S.approxRate, style = MaterialTheme.typography.labelMedium, color = P.accent2)
        }
    }
}

@Composable
private fun FxLine(label: String, value: String, highlight: Boolean) {
    Row(Modifier.fillMaxWidth().padding(vertical = 3.dp), verticalAlignment = Alignment.CenterVertically) {
        if (highlight) Box(Modifier.size(6.dp).clip(CircleShape).background(P.accent)) else Spacer(Modifier.width(6.dp))
        Spacer(Modifier.width(8.dp))
        Text(label, style = MaterialTheme.typography.bodyMedium, color = if (highlight) P.text else P.muted, modifier = Modifier.weight(1f))
        Text(value, style = MaterialTheme.typography.bodyMedium, color = if (highlight) P.accent else P.text, fontWeight = if (highlight) FontWeight.SemiBold else FontWeight.Normal)
    }
}
