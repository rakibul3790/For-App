package com.rakib.freelancerhisab.ui

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloatAsState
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
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.runtime.snapshots.SnapshotStateMap
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.rakib.freelancerhisab.R
import com.rakib.freelancerhisab.data.HisabTransaction
import com.rakib.freelancerhisab.data.Wallet
import com.rakib.freelancerhisab.parser.TxnType
import com.rakib.freelancerhisab.ui.components.WalletBadge
import com.rakib.freelancerhisab.ui.components.springClick
import com.rakib.freelancerhisab.ui.theme.LocalHisabColors

/**
 * Clean home: total balance hero + one slim row per wallet. Nothing else.
 * Rows report their position so the floating + can be dropped onto them.
 */
@Composable
fun HomeScreen(
    wallets: List<Wallet>,
    transactions: List<HisabTransaction>,
    walletBounds: SnapshotStateMap<Int, Rect>,
    dragPos: Offset?,
    contentPadding: PaddingValues,
    onWalletClick: (Wallet) -> Unit,
    onAddWallet: () -> Unit
) {
    val total = wallets.sumOf { it.balance }
    val monthStart = remember(transactions) { startOfMonth() }
    val month = transactions.filter { it.timestamp >= monthStart }
    val income = month.filter { TxnType.isIncome(it.type) }.sumOf { it.amount }
    val expense = month.filter { !TxnType.isIncome(it.type) }.sumOf { it.amount + it.fee } +
        month.filter { TxnType.isIncome(it.type) }.sumOf { it.fee }
    val c = LocalHisabColors.current

    LazyColumn(
        Modifier.fillMaxSize(),
        contentPadding = contentPadding,
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        item {
            Text(
                stringResource(R.string.app_name), style = MaterialTheme.typography.titleMedium,
                color = MaterialTheme.colorScheme.onSurfaceVariant, modifier = Modifier.padding(start = 4.dp, bottom = 6.dp)
            )
        }
        item {
            Column(
                Modifier.fillMaxWidth().clip(RoundedCornerShape(28.dp)).background(c.heroStart).padding(22.dp)
            ) {
                Text(stringResource(R.string.total_balance), color = c.heroText.copy(alpha = 0.72f), style = MaterialTheme.typography.labelLarge)
                Spacer(Modifier.height(6.dp))
                Text(formatMoney(total), color = c.heroText, fontSize = 36.sp, fontWeight = FontWeight.SemiBold, letterSpacing = (-0.6).sp)
                Spacer(Modifier.height(18.dp))
                Row {
                    HeroStat(stringResource(R.string.this_month_in), "+" + formatMoney(income), Modifier.weight(1f))
                    Box(Modifier.width(1.dp).height(36.dp).background(c.heroText.copy(alpha = 0.18f)))
                    Spacer(Modifier.width(16.dp))
                    HeroStat(stringResource(R.string.this_month_out), "−" + formatMoney(expense).removePrefix("−"), Modifier.weight(1f))
                }
            }
        }
        item { Spacer(Modifier.height(6.dp)) }
        items(wallets, key = { it.id }) { w ->
            val hovered = dragPos != null && walletBounds[w.id]?.contains(dragPos) == true
            WalletRow(w, hovered, Modifier.onGloballyPositioned { walletBounds[w.id] = it.boundsInRoot() }) { onWalletClick(w) }
        }
        item {
            Box(Modifier.fillMaxWidth().padding(top = 4.dp), contentAlignment = Alignment.Center) {
                Text(
                    "+ " + stringResource(R.string.add_wallet), color = MaterialTheme.colorScheme.primary,
                    fontWeight = FontWeight.Medium,
                    modifier = Modifier.springClick(onClick = onAddWallet).padding(12.dp)
                )
            }
        }
    }
}

@Composable
private fun HeroStat(label: String, value: String, modifier: Modifier) {
    val c = LocalHisabColors.current
    Column(modifier) {
        Text(label, color = c.heroText.copy(alpha = 0.65f), style = MaterialTheme.typography.labelMedium)
        Spacer(Modifier.height(2.dp))
        Text(value, color = c.heroText, fontWeight = FontWeight.Medium, fontSize = 15.sp)
    }
}

@Composable
private fun WalletRow(w: Wallet, hovered: Boolean, modifier: Modifier, onClick: () -> Unit) {
    val c = LocalHisabColors.current
    val scale by animateFloatAsState(if (hovered) 1.04f else 1f, label = "hover")
    val border by animateColorAsState(if (hovered) Color(w.brandColor) else c.glassBorder, label = "hoverBorder")
    val bw by animateDpAsState(if (hovered) 2.dp else 1.dp, label = "bw")
    Row(
        modifier
            .scale(scale)
            .fillMaxWidth()
            .springClick(onClick = onClick)
            .clip(RoundedCornerShape(20.dp))
            .background(c.glass)
            .border(bw, border, RoundedCornerShape(20.dp))
            .padding(horizontal = 14.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        WalletBadge(w.type, 40.dp, w.brandColor)
        Spacer(Modifier.width(14.dp))
        Text(w.name, style = MaterialTheme.typography.titleMedium, modifier = Modifier.weight(1f))
        Text(formatMoney(w.balance), style = MaterialTheme.typography.titleMedium, fontWeight = FontWeight.SemiBold)
    }
}
