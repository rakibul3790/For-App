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
import androidx.compose.foundation.background
import androidx.compose.foundation.border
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
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Switch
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
import androidx.compose.ui.draw.scale
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.lifecycle.viewmodel.compose.viewModel
import com.rakib.freelancerhisab.R
import com.rakib.freelancerhisab.data.Catalog
import com.rakib.freelancerhisab.data.SaveResult
import com.rakib.freelancerhisab.data.ScanItem
import com.rakib.freelancerhisab.data.ScanReport
import com.rakib.freelancerhisab.data.SenderRegistry
import com.rakib.freelancerhisab.scanner.ScannerViewModel
import com.rakib.freelancerhisab.ui.components.Chip
import com.rakib.freelancerhisab.ui.components.GlassCard
import com.rakib.freelancerhisab.ui.components.PrimaryButton
import com.rakib.freelancerhisab.ui.components.SecondaryButton
import com.rakib.freelancerhisab.ui.components.SectionLabel
import com.rakib.freelancerhisab.ui.components.WalletBadge
import com.rakib.freelancerhisab.ui.components.springClick
import com.rakib.freelancerhisab.ui.theme.Expense
import com.rakib.freelancerhisab.ui.theme.Income
import kotlinx.coroutines.launch

@Composable
fun ScannerScreen(contentPadding: PaddingValues, onMessage: (String) -> Unit) {
    val vm: ScannerViewModel = viewModel()
    val state by vm.state.collectAsState()
    val senders by vm.senders.collectAsState()
    val enabled = senders.filter { it.isEnabled }

    val permLauncher = rememberLauncherForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) { res ->
        if (res[Manifest.permission.READ_SMS] == true) vm.scanInbox()
    }

    LazyColumn(Modifier.fillMaxSize(), contentPadding = contentPadding, verticalArrangement = Arrangement.spacedBy(14.dp)) {
        item {
            Column(Modifier.padding(start = 4.dp)) {
                Text(stringResource(R.string.tab_scanner), style = MaterialTheme.typography.headlineLarge)
                Text(stringResource(R.string.scanner_subtitle), color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        }
        item {
            ScanButton(state.busy) {
                if (vm.state.value.busy) return@ScanButton
                permLauncher.launch(arrayOf(Manifest.permission.READ_SMS, Manifest.permission.RECEIVE_SMS))
            }
        }
        if (state.pending.isNotEmpty() || state.pendingFake > 0) {
            item { PendingCard(state.pending, state.pendingFake, state.busy, vm::saveAllPending, vm::clearPending) }
        }
        state.report?.let { r -> item { ReportCard(r) { vm.clearPending() } } }
        item { SingleSmsCard(vm, enabled, onMessage) }
        item { BulkPasteCard(enabled, state.busy) { text, s -> vm.scanPasted(text, s) } }
        item { SendersCard(senders, vm) }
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
private fun ScanButton(busy: Boolean, onClick: () -> Unit) {
    val pulse = rememberInfiniteTransition(label = "pulse")
    val ring by pulse.animateFloat(1f, 1.18f, infiniteRepeatable(tween(900), RepeatMode.Reverse), label = "ring")
    val primary = MaterialTheme.colorScheme.primary
    Column(Modifier.fillMaxWidth().padding(vertical = 8.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        Box(contentAlignment = Alignment.Center, modifier = Modifier.size(190.dp)) {
            Box(
                Modifier.size(160.dp).scale(if (busy) ring else 1.06f)
                    .border(2.dp, primary.copy(alpha = if (busy) 0.5f else 0.18f), CircleShape)
            )
            Box(
                Modifier.size(146.dp).springClick(onClick = onClick).background(primary, CircleShape),
                contentAlignment = Alignment.Center
            ) {
                if (busy) CircularProgressIndicator(color = MaterialTheme.colorScheme.onPrimary, strokeWidth = 3.dp)
                else Text(
                    stringResource(R.string.scan), color = MaterialTheme.colorScheme.onPrimary,
                    fontSize = 26.sp, fontWeight = FontWeight.Bold, letterSpacing = 2.sp
                )
            }
        }
        Text(
            stringResource(R.string.scan_hint), textAlign = TextAlign.Center,
            style = MaterialTheme.typography.bodyMedium, color = MaterialTheme.colorScheme.onSurfaceVariant,
            modifier = Modifier.padding(horizontal = 24.dp)
        )
    }
}

@Composable
private fun PendingCard(items: List<ScanItem>, fake: Int, busy: Boolean, onSave: () -> Unit, onClear: () -> Unit) {
    val newOnes = items.count { it.parsed != null && !it.duplicate }
    val dup = items.count { it.duplicate }
    val bad = items.count { it.parsed == null }
    GlassCard(Modifier.fillMaxWidth()) {
        Text(stringResource(R.string.scan_found), style = MaterialTheme.typography.titleMedium)
        Spacer(Modifier.height(12.dp))
        CountsRow(ScanReport(items.size, newOnes, dup, bad, fake))
        Spacer(Modifier.height(14.dp))
        items.filter { it.parsed != null }.take(25).forEach { item ->
            val p = item.parsed!!
            val income = com.rakib.freelancerhisab.parser.TxnType.isIncome(p.type)
            Row(Modifier.fillMaxWidth().padding(vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
                WalletBadge(item.walletType, 30.dp)
                Spacer(Modifier.width(10.dp))
                Column(Modifier.weight(1f)) {
                    Text(stringResource(typeLabelRes(p.type)), fontWeight = FontWeight.Medium)
                    Text(
                        listOfNotNull(p.trxId, (p.timestamp ?: item.smsTime)?.let { formatDateTime(it) }).joinToString(" · "),
                        fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant, maxLines = 1, overflow = TextOverflow.Ellipsis
                    )
                }
                Column(horizontalAlignment = Alignment.End) {
                    Text(formatMoney(p.amount), color = if (income) Income else Expense, fontWeight = FontWeight.SemiBold)
                    Text(
                        stringResource(if (item.duplicate) R.string.badge_duplicate else R.string.badge_new),
                        fontSize = 11.sp,
                        color = if (item.duplicate) MaterialTheme.colorScheme.onSurfaceVariant else MaterialTheme.colorScheme.primary
                    )
                }
            }
        }
        Spacer(Modifier.height(12.dp))
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
            SecondaryButton(stringResource(R.string.clear), Modifier.weight(1f), onClear)
            PrimaryButton(stringResource(R.string.save_new_n, newOnes), Modifier.weight(1.4f), !busy && newOnes > 0, onSave)
        }
    }
}

@Composable
private fun CountsRow(r: ScanReport) {
    Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
        Count(r.scanned, stringResource(R.string.r_scanned))
        Count(r.newCount, stringResource(R.string.r_new), MaterialTheme.colorScheme.primary)
        Count(r.duplicate, stringResource(R.string.r_duplicate))
        Count(r.unreadable, stringResource(R.string.r_unreadable))
        Count(r.rejectedFake, stringResource(R.string.r_fake), Expense)
    }
}

@Composable
private fun Count(n: Int, label: String, color: Color = MaterialTheme.colorScheme.onSurface) {
    Column(horizontalAlignment = Alignment.CenterHorizontally) {
        Text(n.toString(), fontSize = 22.sp, fontWeight = FontWeight.SemiBold, color = color)
        Text(label, fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
    }
}

@Composable
private fun ReportCard(r: ScanReport, onDone: () -> Unit) {
    GlassCard(Modifier.fillMaxWidth()) {
        Text(stringResource(R.string.scan_report), style = MaterialTheme.typography.titleMedium)
        Spacer(Modifier.height(12.dp))
        CountsRow(r)
        if (r.rejectedFake > 0) {
            Spacer(Modifier.height(10.dp))
            Text(stringResource(R.string.fake_note, r.rejectedFake), fontSize = 13.sp, color = Expense)
        }
        Spacer(Modifier.height(12.dp))
        SecondaryButton(stringResource(R.string.done), Modifier.fillMaxWidth(), onDone)
    }
}

@Composable
private fun SenderPicker(senders: List<SenderRegistry>, selected: SenderRegistry?, onPick: (SenderRegistry) -> Unit) {
    Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        senders.forEach { s -> Chip(s.displayName, selected?.senderId == s.senderId, Color(Catalog.kind(s.walletType).color)) { onPick(s) } }
    }
}

@Composable
private fun SingleSmsCard(vm: ScannerViewModel, senders: List<SenderRegistry>, onMessage: (String) -> Unit) {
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

    GlassCard(Modifier.fillMaxWidth()) {
        Text(stringResource(R.string.single_sms), style = MaterialTheme.typography.titleMedium)
        Text(stringResource(R.string.single_sms_hint), fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
        Spacer(Modifier.height(12.dp))
        SectionLabel(stringResource(R.string.from_sender))
        SenderPicker(senders, chosen) { sender = it; form = null }
        Spacer(Modifier.height(10.dp))
        OutlinedTextField(text, { text = it; form = null; error = null }, label = { Text(stringResource(R.string.paste_sms_here)) }, minLines = 3, modifier = Modifier.fillMaxWidth())
        Spacer(Modifier.height(10.dp))
        if (form == null) {
            PrimaryButton(stringResource(R.string.read_sms), Modifier.fillMaxWidth(), text.isNotBlank() && chosen != null) {
                val p = vm.parseSingle(chosen!!, text.trim())
                if (p == null) error = msgUnreadable else { form = TxnForm(init = p); error = null }
            }
        }
        AnimatedVisibility(form != null) {
            Column {
                Spacer(Modifier.height(6.dp))
                Text(stringResource(R.string.review_then_save), fontSize = 13.sp, color = MaterialTheme.colorScheme.primary)
                Spacer(Modifier.height(10.dp))
                form?.let { f ->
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
            }
        }
        error?.let { Spacer(Modifier.height(8.dp)); Text(it, color = MaterialTheme.colorScheme.error, fontSize = 13.sp) }
    }
}

@Composable
private fun BulkPasteCard(senders: List<SenderRegistry>, busy: Boolean, onScan: (String, SenderRegistry) -> Unit) {
    var sender by remember { mutableStateOf<SenderRegistry?>(null) }
    var text by remember { mutableStateOf("") }
    val chosen = sender ?: senders.firstOrNull()
    GlassCard(Modifier.fillMaxWidth()) {
        Text(stringResource(R.string.bulk_scan), style = MaterialTheme.typography.titleMedium)
        Text(stringResource(R.string.bulk_scan_hint), fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
        Spacer(Modifier.height(12.dp))
        SectionLabel(stringResource(R.string.from_sender))
        SenderPicker(senders, chosen) { sender = it }
        Spacer(Modifier.height(10.dp))
        OutlinedTextField(text, { text = it }, label = { Text(stringResource(R.string.paste_many_here)) }, minLines = 5, modifier = Modifier.fillMaxWidth())
        Spacer(Modifier.height(10.dp))
        PrimaryButton(stringResource(R.string.scan_all), Modifier.fillMaxWidth(), !busy && text.isNotBlank() && chosen != null) {
            onScan(text, chosen!!); text = ""
        }
    }
}

@Composable
private fun SendersCard(senders: List<SenderRegistry>, vm: ScannerViewModel) {
    var newId by remember { mutableStateOf("") }
    var newName by remember { mutableStateOf("") }
    var newType by remember { mutableStateOf("bank") }
    var toDelete by remember { mutableStateOf<SenderRegistry?>(null) }
    GlassCard(Modifier.fillMaxWidth()) {
        Text(stringResource(R.string.registered_senders), style = MaterialTheme.typography.titleMedium)
        Text(stringResource(R.string.registered_senders_hint), fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
        Spacer(Modifier.height(10.dp))
        senders.forEach { s ->
            Row(Modifier.fillMaxWidth().padding(vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) {
                WalletBadge(s.walletType, 32.dp)
                Spacer(Modifier.width(10.dp))
                Column(Modifier.weight(1f)) {
                    Text(s.displayName, fontWeight = FontWeight.Medium)
                    Text(
                        s.senderId + if (s.isBuiltIn) " · " + stringResource(R.string.built_in) else "",
                        fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
                    )
                }
                Switch(s.isEnabled, { vm.toggleSender(s, it) })
                if (!s.isBuiltIn) IconButton(onClick = { toDelete = s }) {
                    Icon(Icons.Default.Delete, stringResource(R.string.delete), tint = MaterialTheme.colorScheme.error)
                }
            }
        }
        Spacer(Modifier.height(12.dp))
        SectionLabel(stringResource(R.string.add_sender))
        OutlinedTextField(newId, { newId = it }, label = { Text(stringResource(R.string.sender_id_hint)) }, singleLine = true, modifier = Modifier.fillMaxWidth())
        Spacer(Modifier.height(8.dp))
        OutlinedTextField(newName, { newName = it }, label = { Text(stringResource(R.string.display_name)) }, singleLine = true, modifier = Modifier.fillMaxWidth())
        Spacer(Modifier.height(10.dp))
        Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            Catalog.smsTypes.forEach { t ->
                Chip(Catalog.kind(t).label, newType == t, Color(Catalog.kind(t).color)) { newType = t }
            }
        }
        Spacer(Modifier.height(12.dp))
        PrimaryButton(stringResource(R.string.add), Modifier.fillMaxWidth(), newId.isNotBlank()) {
            vm.addSender(newId, newName, newType); newId = ""; newName = ""
        }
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
