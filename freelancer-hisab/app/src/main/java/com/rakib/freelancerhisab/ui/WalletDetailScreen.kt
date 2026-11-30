package com.rakib.freelancerhisab.ui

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
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowRight
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.MoreVert
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import com.rakib.freelancerhisab.R
import com.rakib.freelancerhisab.data.HisabTransaction
import com.rakib.freelancerhisab.data.Wallet
import com.rakib.freelancerhisab.ledger.Gap
import com.rakib.freelancerhisab.parser.TxnType
import com.rakib.freelancerhisab.ui.components.ActionTile
import com.rakib.freelancerhisab.ui.components.AppIcons
import com.rakib.freelancerhisab.ui.components.CollapsingScreen
import com.rakib.freelancerhisab.ui.components.SectionLabel
import com.rakib.freelancerhisab.ui.components.WalletBadge
import com.rakib.freelancerhisab.ui.components.entrance
import com.rakib.freelancerhisab.ui.components.rememberEntrance
import com.rakib.freelancerhisab.ui.components.springClick
import com.rakib.freelancerhisab.ui.components.tnum
import com.rakib.freelancerhisab.ui.theme.Expense
import com.rakib.freelancerhisab.ui.theme.Income
import com.rakib.freelancerhisab.ui.theme.Warning
import com.rakib.freelancerhisab.ui.theme.hc

/** One wallet: brand header with balance and actions, then its history with missing-money markers. */
@Composable
fun WalletDetailScreen(
    wallet: Wallet,
    transactions: List<HisabTransaction>,
    gaps: List<Gap>,
    bottomPadding: Dp,
    onBack: () -> Unit,
    onAdd: () -> Unit,
    onRealBalance: () -> Unit,
    onImport: () -> Unit,
    onEdit: () -> Unit,
    onDelete: () -> Unit,
    onOpenTxn: (HisabTransaction) -> Unit,
    onGap: (Gap) -> Unit
) {
    val c = hc
    val list = remember(transactions, wallet.id) { transactions.filter { it.walletId == wallet.id }.sortedWith(compareByDescending<HisabTransaction> { it.timestamp }.thenByDescending { it.id }) }
    val gapAfter = remember(gaps) { gaps.associateBy { it.afterId } }
    val monthStart = remember { startOfMonth() }
    val month = list.filter { it.timestamp >= monthStart }
    val income = month.filter { TxnType.isIncome(it.type) }.sumOf { it.amount }
    val expense = month.filter { TxnType.isExpense(it.type) }.sumOf { it.amount + it.fee }
    val lastSms = list.firstOrNull { it.balanceAfter != null }
    val brand = Color(wallet.brandColor)
    var menu by remember { mutableStateOf(false) }
    val entrance = rememberEntrance()

    CollapsingScreen(
        title = wallet.name,
        bottomPadding = bottomPadding,
        navigation = {
            IconButton(onClick = onBack) { Icon(Icons.AutoMirrored.Filled.ArrowBack, stringResource(R.string.back), tint = c.ink) }
        },
        actions = {
            Box {
                IconButton(onClick = { menu = true }) { Icon(Icons.Default.MoreVert, null, tint = c.ink) }
                DropdownMenu(menu, { menu = false }) {
                    DropdownMenuItem(text = { Text(stringResource(R.string.edit_wallet)) }, onClick = { menu = false; onEdit() })
                    DropdownMenuItem(text = { Text(stringResource(R.string.delete), color = MaterialTheme.colorScheme.error) }, onClick = { menu = false; onDelete() })
                }
            }
        },
        pinned = {
            Text(formatMoney(wallet.balance), style = MaterialTheme.typography.titleSmall.tnum(), color = c.ink)
            Spacer(Modifier.width(4.dp))
        },
        header = {
            Spacer(Modifier.height(16.dp))
            Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(28.dp)).background(brand).padding(22.dp)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(44.dp).clip(RoundedCornerShape(14.dp)).background(Color.White.copy(alpha = 0.18f)), contentAlignment = Alignment.Center) {
                        WalletBadge(wallet.type, 44.dp, 0x00000000L)
                    }
                    Spacer(Modifier.width(12.dp))
                    Column(Modifier.weight(1f)) {
                        Text(stringResource(R.string.balance), style = MaterialTheme.typography.labelLarge, color = Color.White.copy(alpha = 0.75f))
                        Text(
                            lastSms?.let { stringResource(R.string.verified_by_sms, relativeTime(it.timestamp)) } ?: stringResource(R.string.not_verified),
                            style = MaterialTheme.typography.labelSmall, color = Color.White.copy(alpha = 0.65f), maxLines = 1, overflow = TextOverflow.Ellipsis
                        )
                    }
                }
                Spacer(Modifier.height(14.dp))
                Text(formatMoney(wallet.balance), style = MaterialTheme.typography.displaySmall.tnum(), color = Color.White, maxLines = 1)
                Spacer(Modifier.height(14.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(18.dp)) {
                    Column {
                        Text(stringResource(R.string.this_month_in), style = MaterialTheme.typography.labelSmall, color = Color.White.copy(alpha = 0.7f))
                        Text("+" + formatMoney(income), style = MaterialTheme.typography.titleSmall.tnum(), color = Color.White)
                    }
                    Column {
                        Text(stringResource(R.string.this_month_out), style = MaterialTheme.typography.labelSmall, color = Color.White.copy(alpha = 0.7f))
                        Text("−" + formatMoney(expense), style = MaterialTheme.typography.titleSmall.tnum(), color = Color.White)
                    }
                }
            }
            Spacer(Modifier.height(16.dp))
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceEvenly) {
                ActionTile(Icons.Default.Add, stringResource(R.string.add), Modifier.weight(1f), onClick = onAdd)
                ActionTile(Icons.Default.CheckCircle, stringResource(R.string.real_balance_short), Modifier.weight(1f), onClick = onRealBalance)
                ActionTile(AppIcons.Document, stringResource(R.string.statement_short), Modifier.weight(1f), onClick = onImport)
            }
        }
    ) {
        if (gaps.isNotEmpty()) {
            item(key = "gapsum") {
                Row(
                    Modifier.fillMaxWidth().entrance(entrance, "gapsum", 0).clip(RoundedCornerShape(18.dp))
                        .background(Warning.copy(alpha = if (c.dark) 0.16f else 0.1f)).padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(Icons.Default.Warning, null, tint = Warning, modifier = Modifier.size(20.dp))
                    Spacer(Modifier.width(10.dp))
                    Text(stringResource(R.string.gaps_explain, gaps.size), style = MaterialTheme.typography.bodySmall, color = c.ink)
                }
            }
        }
        item(key = "label") { SectionLabel(stringResource(R.string.transactions), Modifier.entrance(entrance, "label", 1)) }
        if (list.isEmpty()) {
            item(key = "empty") {
                Text(
                    stringResource(R.string.no_transactions), style = MaterialTheme.typography.bodyMedium, color = c.muted,
                    modifier = Modifier.fillMaxWidth().padding(vertical = 36.dp), textAlign = androidx.compose.ui.text.style.TextAlign.Center
                )
            }
        }
        items(list, key = { it.id }) { t ->
            val i = 2 + list.indexOf(t)
            Column(Modifier.entrance(entrance, t.id, i), verticalArrangement = Arrangement.spacedBy(12.dp)) {
                TxnRow(t, wallet, showWallet = false) { onOpenTxn(t) }
                gapAfter[t.id]?.let { g -> GapMarker(g) { onGap(g) } }
            }
        }
    }
}

/** Dashed-looking warning row placed where money is missing (between two SMS balances). */
@Composable
private fun GapMarker(g: Gap, onClick: () -> Unit) {
    val c = hc
    Row(
        Modifier.fillMaxWidth().springClick(onClick = onClick).clip(RoundedCornerShape(18.dp))
            .border(1.5.dp, Warning.copy(alpha = 0.55f), RoundedCornerShape(18.dp))
            .background(Warning.copy(alpha = 0.07f)).padding(horizontal = 14.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        Icon(Icons.Default.Warning, null, tint = Warning, modifier = Modifier.size(18.dp))
        Spacer(Modifier.width(10.dp))
        Column(Modifier.weight(1f)) {
            Text(stringResource(if (g.diff > 0) R.string.gap_row_in else R.string.gap_row_out), style = MaterialTheme.typography.titleSmall, color = c.ink)
            Text(stringResource(R.string.tap_to_fix), style = MaterialTheme.typography.bodySmall, color = c.muted)
        }
        Text(formatSigned(g.diff), style = MaterialTheme.typography.titleSmall.tnum(), color = if (g.diff > 0) Income else Expense)
        Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, null, tint = c.muted)
    }
}
