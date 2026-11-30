package com.rakib.freelancerhisab.ui

import android.Manifest
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowRight
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.rotate
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.lifecycle.viewmodel.compose.viewModel
import com.rakib.freelancerhisab.R
import com.rakib.freelancerhisab.data.Catalog
import com.rakib.freelancerhisab.data.SaveResult
import com.rakib.freelancerhisab.data.ScanItem
import com.rakib.freelancerhisab.data.ScanReport
import com.rakib.freelancerhisab.data.SenderRegistry
import com.rakib.freelancerhisab.parser.TxnType
import com.rakib.freelancerhisab.scanner.ScannerViewModel
import com.rakib.freelancerhisab.ui.components.AppIcons
import com.rakib.freelancerhisab.ui.components.Chip
import com.rakib.freelancerhisab.ui.components.CollapsingScreen
import com.rakib.freelancerhisab.ui.components.GlassCard
import com.rakib.freelancerhisab.ui.components.PrimaryButton
import com.rakib.freelancerhisab.ui.components.SecondaryButton
import com.rakib.freelancerhisab.ui.components.WalletBadge
import com.rakib.freelancerhisab.ui.components.entrance
import com.rakib.freelancerhisab.ui.components.rememberEntrance
import com.rakib.freelancerhisab.ui.components.springClick
import com.rakib.freelancerhisab.ui.components.tnum
import com.rakib.freelancerhisab.ui.theme.Expense
import com.rakib.freelancerhisab.ui.theme.Income
import com.rakib.freelancerhisab.ui.theme.hc
import kotlinx.coroutines.launch

@Composable
fun ScannerScreen(bottomPadding: Dp, onMessage: (String) -> Unit, onImport: () -> Unit) {
    val vm: ScannerViewModel = viewModel()
    val c = hc
    val state by vm.state.collectAsState()
    val senders by vm.senders.collectAsState()
    val enabled = senders.filter { it.isEnabled }
    val entrance = rememberEntrance()

    val permLauncher = rememberLauncherForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) { res ->
        if (res[Manifest.permission.READ_SMS] == true) vm.scanInbox()
    }
    val scan = { if (!vm.state.value.busy) permLauncher.launch(arrayOf(Manifest.permission.READ_SMS, Manifest.permission.RECEIVE_SMS)) }

    CollapsingScreen(
        title = stringResource(R.string.tab_scanner),
        subtitle = stringResource(R.string.scanner_subtitle),
        bottomPadding = bottomPadding,
        pinned = {
            Row(
                Modifier.springClick(onClick = scan).clip(RoundedCornerShape(50)).background(c.accent).padding(horizontal = 14.dp, vertical = 7.dp),
                verticalAlignment = Alignment.CenterVertically
            ) {
                Icon(AppIcons.Sync, null, tint = c.onAccent, modifier = Modifier.size(16.dp))
                Spacer(Modifier.width(6.dp))
                Text(stringResource(R.string.scan), style = MaterialTheme.typography.labelMedium, color = c.onAccent)
            }
        },
        header = {
            Spacer(Modifier.height(16.dp))
            ScanOrb(state.busy, state.lastScan, scan)
        }
    ) {
        if (state.pending.isNotEmpty() || state.pendingFake > 0) {
            item(key = "pending") { PendingCard(state.pending, state.pendingFake, state.busy, vm::saveAllPending, vm::clearPending) }
        }
        state.report?.let { r ->
            item(key = "report") {
                Column {
                    ReportBlock(r)
                    if (r.rejectedFake > 0) {
                        Spacer(Modifier.height(8.dp))
                        Text(stringResource(R.string.fake_note, r.rejectedFake), style = MaterialTheme.typography.bodySmall, color = Expense)
                    }
                    Spacer(Modifier.height(8.dp))
                    SecondaryButton(stringResource(R.string.done), Modifier.fillMaxWidth()) { vm.clearPending() }
                }
            }
        }
        item(key = "import") {
            FeatureCard(
                AppIcons.Document, stringResource(R.string.import_statement), stringResource(R.string.import_statement_card),
                Modifier.entrance(entrance, "import", 0), onImport
            )
        }
        item(key = "single") { Expandable(AppIcons.Message, stringResource(R.string.single_sms), stringResource(R.string.single_sms_hint), Modifier.entrance(entrance, "single", 1)) { SingleSms(vm, enabled, onMessage) } }
        item(key = "bulk") { Expandable(AppIcons.Message, stringResource(R.string.bulk_scan), stringResource(R.string.bulk_scan_hint), Modifier.entrance(entrance, "bulk", 2)) { BulkPaste(enabled, state.busy) { t, s -> vm.scanPasted(t, s) } } }
        item(key = "senders") { Expandable(AppIcons.Shield, stringResource(R.string.registered_senders), stringResource(R.string.registered_senders_hint), Modifier.entrance(entrance, "senders", 3)) { Senders(senders, vm) } }
    }

    if (state.noPermission) {
        AlertDialog(
            onDismissRequest = vm::dismissPermission,
            title = { Text(stringResource(R.string.sms_permission_needed)) },
            text = { Text(stringResource(R.string.sms_permission_body)) },
            confirmButton = { TextButton(onClick = vm::dismissPermission) { Text(stringResource(R.string.ok)) } }
        )
    }
}

@Composable
private fun ScanOrb(busy: Boolean, lastScan: Long, onClick: () -> Unit) {
    val c = hc
    val t = rememberInfiniteTransition(label = "orb")
    val ring by t.animateFloat(1f, 1.22f, infiniteRepeatable(tween(1100), RepeatMode.Restart), label = "ring")
    val ringAlpha by t.animateFloat(0.45f, 0f, infiniteRepeatable(tween(1100), RepeatMode.Restart), label = "ringA")
    val spin by t.animateFloat(0f, 360f, infiniteRepeatable(tween(1400)), label = "spin")
    GlassCard(Modifier.fillMaxWidth(), padding = 22.dp) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.size(118.dp), contentAlignment = Alignment.Center) {
                if (busy) Box(Modifier.size(100.dp).scale(ring).border(2.dp, c.accent.copy(alpha = ringAlpha), CircleShape))
                Box(
                    Modifier.size(100.dp).springClick(pressedScale = 0.92f, onClick = onClick).clip(CircleShape).background(c.accent),
                    contentAlignment = Alignment.Center
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Icon(AppIcons.Sync, null, tint = c.onAccent, modifier = Modifier.size(28.dp).rotate(if (busy) spin else 0f))
                        Spacer(Modifier.height(2.dp))
                        Text(stringResource(R.string.scan), style = MaterialTheme.typography.labelLarge, color = c.onAccent)
                    }
                }
            }
            Spacer(Modifier.width(16.dp))
            Column(Modifier.weight(1f)) {
                Text(stringResource(R.string.scan_inbox), style = MaterialTheme.typography.titleMedium, color = c.ink)
                Spacer(Modifier.height(4.dp))
                Text(stringResource(R.string.scan_hint), style = MaterialTheme.typography.bodySmall, color = c.muted)
                if (lastScan > 0) {
                    Spacer(Modifier.height(6.dp))
                    Text(stringResource(R.string.last_scan, relativeTime(lastScan)), style = MaterialTheme.typography.labelSmall, color = c.faint)
                }
            }
        }
    }
}

@Composable
private fun FeatureCard(icon: ImageVector, title: String, desc: String, modifier: Modifier, onClick: () -> Unit) {
    val c = hc
    GlassCard(modifier.fillMaxWidth().springClick(pressedScale = 0.98f, onClick = onClick)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.size(44.dp).clip(RoundedCornerShape(14.dp)).background(c.accentSoft), contentAlignment = Alignment.Center) {
                Icon(icon, null, tint = c.accent, modifier = Modifier.size(22.dp))
            }
            Spacer(Modifier.width(14.dp))
            Column(Modifier.weight(1f)) {
                Text(title, style = MaterialTheme.typography.titleMedium, color = c.ink)
                Text(desc, style = MaterialTheme.typography.bodySmall, color = c.muted)
            }
            Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, null, tint = c.muted)
        }
    }
}

/** Card with a header that expands to show its content. */
@Composable
private fun Expandable(icon: ImageVector, title: String, desc: String, modifier: Modifier, content: @Composable () -> Unit) {
    val c = hc
    var open by remember { mutableStateOf(false) }
    val rot by androidx.compose.animation.core.animateFloatAsState(if (open) 180f else 0f, label = "rot")
    GlassCard(modifier.fillMaxWidth(), padding = 0.dp) {
        Row(Modifier.fillMaxWidth().clickable { open = !open }.padding(18.dp), verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.size(44.dp).clip(RoundedCornerShape(14.dp)).background(c.cardAlt), contentAlignment = Alignment.Center) {
                Icon(icon, null, tint = c.ink, modifier = Modifier.size(21.dp))
            }
            Spacer(Modifier.width(14.dp))
            Column(Modifier.weight(1f)) {
                Text(title, style = MaterialTheme.typography.titleMedium, color = c.ink)
                Text(desc, style = MaterialTheme.typography.bodySmall, color = c.muted, maxLines = if (open) 4 else 1, overflow = TextOverflow.Ellipsis)
            }
            Icon(Icons.Default.KeyboardArrowDown, null, tint = c.muted, modifier = Modifier.rotate(rot))
        }
        AnimatedVisibility(open, enter = expandVertically() + fadeIn(), exit = shrinkVertically() + fadeOut()) {
            Column(Modifier.padding(start = 18.dp, end = 18.dp, bottom = 18.dp)) { content() }
        }
    }
}

@Composable
private fun PendingCard(items: List<ScanItem>, fake: Int, busy: Boolean, onSave: () -> Unit, onClear: () -> Unit) {
    val c = hc
    val newOnes = items.count { it.parsed != null && !it.duplicate }
    val dup = items.count { it.duplicate }
    val bad = items.count { it.parsed == null }
    Column {
        ReportBlock(ScanReport(items.size, newOnes, dup, bad, fake))
        Spacer(Modifier.height(10.dp))
        GlassCard(Modifier.fillMaxWidth()) {
            Text(stringResource(R.string.scan_found), style = MaterialTheme.typography.titleMedium, color = c.ink)
            Spacer(Modifier.height(6.dp))
            items.filter { it.parsed != null }.take(25).forEach { item ->
                val p = item.parsed!!
                val income = TxnType.isIncome(p.type)
                Row(Modifier.fillMaxWidth().padding(vertical = 7.dp), verticalAlignment = Alignment.CenterVertically) {
                    WalletBadge(item.walletType, 30.dp)
                    Spacer(Modifier.width(10.dp))
                    Column(Modifier.weight(1f)) {
                        Text(stringResource(typeLabelRes(p.type)), style = MaterialTheme.typography.titleSmall, color = c.ink)
                        Text(
                            listOfNotNull(p.trxId, (p.timestamp ?: item.smsTime)?.let { formatShortDate(it) }).joinToString(" · "),
                            style = MaterialTheme.typography.bodySmall, color = c.muted, maxLines = 1, overflow = TextOverflow.Ellipsis
                        )
                    }
                    Column(horizontalAlignment = Alignment.End) {
                        Text(formatMoney(p.amount), style = MaterialTheme.typography.titleSmall.tnum(), color = if (income) Income else Expense)
                        Text(
                            stringResource(if (item.duplicate) R.string.badge_duplicate else R.string.badge_new),
                            style = MaterialTheme.typography.labelSmall, color = if (item.duplicate) c.faint else c.accent
                        )
                    }
                }
            }
            Spacer(Modifier.height(12.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                SecondaryButton(stringResource(R.string.clear), Modifier.weight(1f), onClick = onClear)
                PrimaryButton(stringResource(R.string.save_new_n, newOnes), Modifier.weight(1.4f), !busy && newOnes > 0, onClick = onSave)
            }
        }
    }
}

@Composable
private fun fieldColors() = OutlinedTextFieldDefaults.colors(
    unfocusedBorderColor = hc.line, focusedBorderColor = hc.accent,
    unfocusedContainerColor = hc.card, focusedContainerColor = hc.card
)

@Composable
private fun SenderPicker(senders: List<SenderRegistry>, selected: SenderRegistry?, onPick: (SenderRegistry) -> Unit) {
    Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        senders.forEach { s -> Chip(s.displayName, selected?.senderId == s.senderId, Color(Catalog.kind(s.walletType).color)) { onPick(s) } }
    }
}

@Composable
private fun SingleSms(vm: ScannerViewModel, senders: List<SenderRegistry>, onMessage: (String) -> Unit) {
    val c = hc
    var sender by remember { mutableStateOf<SenderRegistry?>(null) }
    var text by remember { mutableStateOf("") }
    var form by remember { mutableStateOf<TxnForm?>(null) }
    var error by remember { mutableStateOf<String?>(null) }
    val scope = rememberCoroutineScope()
    val chosen = sender ?: senders.firstOrNull()
    val msgUnreadable = stringResource(R.string.sms_unreadable)
    val msgDup = stringResource(R.string.already_saved)
    val msgSaved = stringResource(R.string.saved)
    val msgAmount = stringResource(R.string.enter_amount)

    Text(stringResource(R.string.from_sender), style = MaterialTheme.typography.labelMedium, color = c.muted)
    Spacer(Modifier.height(8.dp))
    SenderPicker(senders, chosen) { sender = it; form = null }
    Spacer(Modifier.height(12.dp))
    OutlinedTextField(
        text, { text = it; form = null; error = null }, label = { Text(stringResource(R.string.paste_sms_here)) }, minLines = 3,
        shape = RoundedCornerShape(14.dp), colors = fieldColors(), modifier = Modifier.fillMaxWidth()
    )
    Spacer(Modifier.height(12.dp))
    val f = form
    if (f == null) {
        PrimaryButton(stringResource(R.string.read_sms), Modifier.fillMaxWidth(), text.isNotBlank() && chosen != null) {
            val p = chosen?.let { vm.parseSingle(it, text.trim()) }
            if (p == null) error = msgUnreadable else { form = TxnForm(init = p); error = null }
        }
    } else {
        Text(stringResource(R.string.review_then_save), style = MaterialTheme.typography.bodySmall, color = c.accent)
        Spacer(Modifier.height(12.dp))
        TxnFields(f)
        Spacer(Modifier.height(14.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            SecondaryButton(stringResource(R.string.cancel), Modifier.weight(1f)) { form = null }
            PrimaryButton(stringResource(R.string.save), Modifier.weight(1f)) {
                val p = f.toParsed()
                val s = chosen
                if (p == null || s == null) { error = msgAmount; return@PrimaryButton }
                scope.launch {
                    when (vm.saveSingle(s.walletType, p, s.senderId, f.note)) {
                        SaveResult.NEW -> { onMessage(msgSaved); form = null; text = "" }
                        SaveResult.DUPLICATE -> { error = msgDup }
                    }
                }
            }
        }
    }
    error?.let { Spacer(Modifier.height(8.dp)); Text(it, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodySmall) }
}

@Composable
private fun BulkPaste(senders: List<SenderRegistry>, busy: Boolean, onScan: (String, SenderRegistry) -> Unit) {
    val c = hc
    var sender by remember { mutableStateOf<SenderRegistry?>(null) }
    var text by remember { mutableStateOf("") }
    val chosen = sender ?: senders.firstOrNull()
    Text(stringResource(R.string.from_sender), style = MaterialTheme.typography.labelMedium, color = c.muted)
    Spacer(Modifier.height(8.dp))
    SenderPicker(senders, chosen) { sender = it }
    Spacer(Modifier.height(12.dp))
    OutlinedTextField(
        text, { text = it }, label = { Text(stringResource(R.string.paste_many_here)) }, minLines = 5,
        shape = RoundedCornerShape(14.dp), colors = fieldColors(), modifier = Modifier.fillMaxWidth()
    )
    Spacer(Modifier.height(12.dp))
    PrimaryButton(stringResource(R.string.scan_all), Modifier.fillMaxWidth(), !busy && text.isNotBlank() && chosen != null) {
        chosen?.let { onScan(text, it) }; text = ""
    }
}

@Composable
private fun Senders(senders: List<SenderRegistry>, vm: ScannerViewModel) {
    val c = hc
    var newId by remember { mutableStateOf("") }
    var newName by remember { mutableStateOf("") }
    var newType by remember { mutableStateOf("bank") }
    var toDelete by remember { mutableStateOf<SenderRegistry?>(null) }
    senders.forEach { s ->
        Row(Modifier.fillMaxWidth().padding(vertical = 5.dp), verticalAlignment = Alignment.CenterVertically) {
            WalletBadge(s.walletType, 32.dp)
            Spacer(Modifier.width(12.dp))
            Column(Modifier.weight(1f)) {
                Text(s.displayName, style = MaterialTheme.typography.titleSmall, color = c.ink)
                Text(
                    s.senderId + if (s.isBuiltIn) " · " + stringResource(R.string.built_in) else "",
                    style = MaterialTheme.typography.bodySmall, color = c.muted
                )
            }
            Switch(s.isEnabled, { vm.toggleSender(s, it) }, colors = SwitchDefaults.colors(checkedTrackColor = c.accent))
            if (!s.isBuiltIn) IconButton(onClick = { toDelete = s }) {
                Icon(Icons.Default.Delete, stringResource(R.string.delete), tint = MaterialTheme.colorScheme.error)
            }
        }
    }
    Spacer(Modifier.height(14.dp))
    Text(stringResource(R.string.add_sender), style = MaterialTheme.typography.labelMedium, color = c.muted)
    Spacer(Modifier.height(8.dp))
    OutlinedTextField(newId, { newId = it }, label = { Text(stringResource(R.string.sender_id_hint)) }, singleLine = true, shape = RoundedCornerShape(14.dp), colors = fieldColors(), modifier = Modifier.fillMaxWidth())
    Spacer(Modifier.height(8.dp))
    OutlinedTextField(newName, { newName = it }, label = { Text(stringResource(R.string.display_name)) }, singleLine = true, shape = RoundedCornerShape(14.dp), colors = fieldColors(), modifier = Modifier.fillMaxWidth())
    Spacer(Modifier.height(10.dp))
    Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        Catalog.smsTypes.forEach { t -> Chip(Catalog.kind(t).label, newType == t, Color(Catalog.kind(t).color)) { newType = t } }
    }
    Spacer(Modifier.height(12.dp))
    PrimaryButton(stringResource(R.string.add), Modifier.fillMaxWidth(), newId.isNotBlank()) {
        vm.addSender(newId, newName, newType); newId = ""; newName = ""
    }
    toDelete?.let { s ->
        AlertDialog(
            onDismissRequest = { toDelete = null },
            title = { Text(stringResource(R.string.delete_sender_q)) },
            text = { Text(s.displayName + " (" + s.senderId + ")") },
            confirmButton = { TextButton(onClick = { vm.deleteSender(s); toDelete = null }) { Text(stringResource(R.string.delete), color = MaterialTheme.colorScheme.error) } },
            dismissButton = { TextButton(onClick = { toDelete = null }) { Text(stringResource(R.string.cancel)) } }
        )
    }
}

