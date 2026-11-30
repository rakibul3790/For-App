package com.rakib.freelancerhisab.ui

import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.horizontalScroll
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Info
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material.icons.filled.Warning
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import com.rakib.freelancerhisab.R
import com.rakib.freelancerhisab.data.ScanReport
import com.rakib.freelancerhisab.data.Wallet
import com.rakib.freelancerhisab.ledger.Gap
import com.rakib.freelancerhisab.parser.SmsParser
import com.rakib.freelancerhisab.parser.TxnType
import com.rakib.freelancerhisab.scanner.ImportState
import com.rakib.freelancerhisab.scanner.ScannerViewModel
import com.rakib.freelancerhisab.security.LockGuard
import com.rakib.freelancerhisab.ui.components.Chip
import com.rakib.freelancerhisab.ui.components.GlassCard
import com.rakib.freelancerhisab.ui.components.Pill
import com.rakib.freelancerhisab.ui.components.PrimaryButton
import com.rakib.freelancerhisab.ui.components.SecondaryButton
import com.rakib.freelancerhisab.ui.components.WalletBadge
import com.rakib.freelancerhisab.ui.components.tnum
import com.rakib.freelancerhisab.ui.theme.Expense
import com.rakib.freelancerhisab.ui.theme.Income
import com.rakib.freelancerhisab.ui.theme.Warning
import com.rakib.freelancerhisab.ui.theme.hc
import kotlin.math.abs

@OptIn(ExperimentalMaterial3Api::class)
@Composable
private fun AppSheet(onDismiss: () -> Unit, content: @Composable () -> Unit) {
    ModalBottomSheet(
        onDismissRequest = onDismiss,
        sheetState = rememberModalBottomSheetState(skipPartiallyExpanded = true),
        containerColor = hc.bg,
        shape = RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp)
    ) {
        Column(
            Modifier.fillMaxWidth().verticalScroll(rememberScrollState())
                .padding(horizontal = 20.dp).navigationBarsPadding().imePadding()
        ) {
            content()
            Spacer(Modifier.height(24.dp))
        }
    }
}

@Composable
private fun SheetHeader(icon: androidx.compose.ui.graphics.vector.ImageVector, tint: Color, title: String, subtitle: String?) {
    val c = hc
    Box(Modifier.size(52.dp).clip(RoundedCornerShape(18.dp)).background(tint.copy(alpha = 0.13f)), contentAlignment = Alignment.Center) {
        Icon(icon, null, tint = tint, modifier = Modifier.size(26.dp))
    }
    Spacer(Modifier.height(14.dp))
    Text(title, style = MaterialTheme.typography.headlineSmall, color = c.ink)
    if (subtitle != null) {
        Spacer(Modifier.height(4.dp))
        Text(subtitle, style = MaterialTheme.typography.bodyMedium, color = c.muted)
    }
    Spacer(Modifier.height(18.dp))
}

@Composable
private fun sheetFieldColors() = OutlinedTextFieldDefaults.colors(
    unfocusedBorderColor = hc.line, focusedBorderColor = hc.accent,
    unfocusedContainerColor = hc.card, focusedContainerColor = hc.card
)

/** "Set real balance": type (or screenshot) the balance shown in the bKash / Nagad app. */
@Composable
fun RealBalanceSheet(wallet: Wallet, onDismiss: () -> Unit, onSave: (Double, String?) -> Unit) {
    val c = hc
    val context = LocalContext.current
    var text by remember { mutableStateOf(formatPlain(wallet.balance)) }
    var note by remember { mutableStateOf("") }
    var busy by remember { mutableStateOf(false) }
    var error by remember { mutableStateOf<String?>(null) }
    val msgOcr = stringResource(R.string.ocr_failed)
    val real = text.replace(",", "").toDoubleOrNull()
    val diff = real?.let { it - wallet.balance }

    val picker = rememberLauncherForActivityResult(ActivityResultContracts.GetContent()) { uri: Uri? ->
        if (uri == null) return@rememberLauncherForActivityResult
        busy = true
        try {
            TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS).process(InputImage.fromFilePath(context, uri))
                .addOnSuccessListener { r ->
                    busy = false
                    val v = SmsParser.balance(r.text) ?: SmsParser.mainAmount(r.text)
                    if (v != null) { text = formatPlain(v); error = null } else error = msgOcr
                }
                .addOnFailureListener { busy = false; error = msgOcr }
        } catch (_: Exception) { busy = false; error = msgOcr }
    }

    AppSheet(onDismiss) {
        SheetHeader(Icons.Default.CheckCircle, c.accent, stringResource(R.string.real_balance_title), stringResource(R.string.real_balance_desc, wallet.name))
        GlassCard(Modifier.fillMaxWidth()) {
            Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally) {
                Text(stringResource(R.string.balance_in_app, wallet.name), style = MaterialTheme.typography.labelMedium, color = c.muted)
                Spacer(Modifier.height(6.dp))
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text("৳", style = MaterialTheme.typography.headlineLarge, color = c.faint)
                    Spacer(Modifier.width(6.dp))
                    BasicTextField(
                        text, { v -> text = v.filter { it.isDigit() || it == '.' || it == ',' }.take(12) }, singleLine = true,
                        textStyle = MaterialTheme.typography.displaySmall.tnum().copy(color = c.ink),
                        cursorBrush = SolidColor(c.accent),
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal),
                        modifier = Modifier.width((maxOf(1, text.length) * 22 + 12).dp)
                    )
                }
                Spacer(Modifier.height(12.dp))
                val d = diff
                when {
                    d == null -> {}
                    abs(d) < 0.01 -> Pill(stringResource(R.string.balance_matches), Income)
                    else -> Pill(stringResource(R.string.balance_off_by, formatSigned(d)), if (d > 0) Income else Expense)
                }
            }
        }
        Spacer(Modifier.height(12.dp))
        if (busy) Row(verticalAlignment = Alignment.CenterVertically) {
            CircularProgressIndicator(Modifier.size(20.dp), strokeWidth = 2.dp, color = c.accent)
            Spacer(Modifier.width(10.dp)); Text(stringResource(R.string.reading_image), color = c.ink)
        } else SecondaryButton(stringResource(R.string.read_balance_screenshot), Modifier.fillMaxWidth()) {
            LockGuard.skipNext(); picker.launch("image/*")
        }
        Spacer(Modifier.height(12.dp))
        OutlinedTextField(
            note, { note = it }, label = { Text(stringResource(R.string.note)) }, singleLine = true,
            shape = RoundedCornerShape(14.dp), colors = sheetFieldColors(), modifier = Modifier.fillMaxWidth()
        )
        error?.let { Spacer(Modifier.height(8.dp)); Text(it, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodySmall) }
        Spacer(Modifier.height(10.dp))
        Text(stringResource(R.string.real_balance_note), style = MaterialTheme.typography.bodySmall, color = c.muted)
        Spacer(Modifier.height(16.dp))
        PrimaryButton(stringResource(R.string.save_real_balance), Modifier.fillMaxWidth(), real != null) {
            real?.let { onSave(it, note) }
        }
    }
}

/** A missing transaction found from the SMS balances. */
@Composable
fun GapSheet(gap: Gap, walletName: String, onDismiss: () -> Unit, onAdd: (String, String?) -> Unit, onIgnore: () -> Unit) {
    val c = hc
    val incoming = gap.diff > 0
    val types = if (incoming) listOf(TxnType.CASH_RECEIVE, TxnType.CASH_IN, TxnType.FREELANCE_INCOME)
    else listOf(TxnType.PAYMENT, TxnType.SEND_MONEY, TxnType.CASH_OUT, TxnType.FEE)
    var type by remember { mutableStateOf(types.first()) }
    var note by remember { mutableStateOf("") }
    AppSheet(onDismiss) {
        SheetHeader(
            Icons.Default.Warning, Warning,
            stringResource(if (incoming) R.string.gap_title_in else R.string.gap_title_out, formatMoney(gap.amount)),
            stringResource(R.string.gap_desc, walletName, formatShortDate(gap.fromTime), formatShortDate(gap.toTime))
        )
        GlassCard(Modifier.fillMaxWidth()) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(stringResource(R.string.missing_amount), style = MaterialTheme.typography.bodyMedium, color = c.muted, modifier = Modifier.weight(1f))
                Text(formatSigned(gap.diff), style = MaterialTheme.typography.titleLarge.tnum(), color = if (incoming) Income else Expense)
            }
            Spacer(Modifier.height(14.dp))
            Text(stringResource(R.string.what_was_it), style = MaterialTheme.typography.labelMedium, color = c.muted)
            Spacer(Modifier.height(8.dp))
            Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                types.forEach { t -> Chip(stringResource(typeLabelRes(t)), type == t, if (incoming) Income else Expense) { type = t } }
            }
        }
        Spacer(Modifier.height(12.dp))
        OutlinedTextField(
            note, { note = it }, label = { Text(stringResource(R.string.note)) }, singleLine = true,
            shape = RoundedCornerShape(14.dp), colors = sheetFieldColors(), modifier = Modifier.fillMaxWidth()
        )
        Spacer(Modifier.height(10.dp))
        Text(stringResource(R.string.gap_balance_note), style = MaterialTheme.typography.bodySmall, color = c.muted)
        Spacer(Modifier.height(16.dp))
        PrimaryButton(stringResource(R.string.add_missing), Modifier.fillMaxWidth()) { onAdd(type, note) }
        Spacer(Modifier.height(10.dp))
        SecondaryButton(stringResource(R.string.ignore_gap), Modifier.fillMaxWidth(), onClick = onIgnore)
    }
}

/** Import a bKash / Nagad statement PDF. */
@Composable
fun ImportStatementSheet(vm: ScannerViewModel, walletHint: String?, onDismiss: () -> Unit) {
    val c = hc
    val state by vm.importState.collectAsState()
    var password by remember { mutableStateOf("") }
    val picker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { uri: Uri? ->
        if (uri != null) { password = ""; vm.openStatement(uri, null, walletHint) }
    }
    val close = { vm.closeImport(); onDismiss() }

    AppSheet(close) {
        SheetHeader(Icons.Default.Info, c.accent, stringResource(R.string.import_statement), stringResource(R.string.import_statement_desc))
        AnimatedContent(state, transitionSpec = { fadeIn() togetherWith fadeOut() }, contentKey = { it::class }, label = "import") { s ->
            Column {
                when (s) {
                    is ImportState.Idle -> {
                        GlassCard(Modifier.fillMaxWidth()) {
                            listOf(R.string.import_step1, R.string.import_step2, R.string.import_step3).forEachIndexed { i, r ->
                                Row(Modifier.padding(vertical = 6.dp), verticalAlignment = Alignment.Top) {
                                    Box(Modifier.size(24.dp).clip(CircleShape).background(c.accentSoft), contentAlignment = Alignment.Center) {
                                        Text("${i + 1}", style = MaterialTheme.typography.labelMedium, color = c.accent)
                                    }
                                    Spacer(Modifier.width(12.dp))
                                    Text(stringResource(r), style = MaterialTheme.typography.bodyMedium, color = c.ink)
                                }
                            }
                        }
                        Spacer(Modifier.height(16.dp))
                        PrimaryButton(stringResource(R.string.choose_pdf), Modifier.fillMaxWidth()) {
                            LockGuard.skipNext(); picker.launch(arrayOf("application/pdf"))
                        }
                    }
                    is ImportState.Reading -> Row(Modifier.padding(vertical = 20.dp), verticalAlignment = Alignment.CenterVertically) {
                        CircularProgressIndicator(Modifier.size(22.dp), strokeWidth = 2.dp, color = c.accent)
                        Spacer(Modifier.width(12.dp)); Text(stringResource(R.string.reading_statement), color = c.ink)
                    }
                    is ImportState.NeedPassword -> {
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Icon(Icons.Default.Lock, null, tint = c.muted, modifier = Modifier.size(18.dp))
                            Spacer(Modifier.width(8.dp))
                            Text(stringResource(R.string.pdf_locked), style = MaterialTheme.typography.bodyMedium, color = c.ink)
                        }
                        Spacer(Modifier.height(12.dp))
                        OutlinedTextField(
                            password, { password = it }, label = { Text(stringResource(R.string.pdf_password)) }, singleLine = true,
                            visualTransformation = PasswordVisualTransformation(), shape = RoundedCornerShape(14.dp), colors = sheetFieldColors(),
                            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password), modifier = Modifier.fillMaxWidth()
                        )
                        if (s.wrong) { Spacer(Modifier.height(6.dp)); Text(stringResource(R.string.wrong_password), color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodySmall) }
                        Spacer(Modifier.height(8.dp))
                        Text(stringResource(R.string.pdf_password_hint), style = MaterialTheme.typography.bodySmall, color = c.muted)
                        Spacer(Modifier.height(14.dp))
                        PrimaryButton(stringResource(R.string.open), Modifier.fillMaxWidth(), password.isNotEmpty()) {
                            vm.openStatement(s.uri, password, walletHint)
                        }
                    }
                    is ImportState.Preview -> {
                        val newOnes = s.items.count { !it.duplicate }
                        GlassCard(Modifier.fillMaxWidth()) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                WalletBadge(s.walletType, 36.dp)
                                Spacer(Modifier.width(12.dp))
                                Column(Modifier.weight(1f)) {
                                    Text(stringResource(R.string.rows_found, s.items.size), style = MaterialTheme.typography.titleMedium, color = c.ink)
                                    Text(stringResource(R.string.rows_new_dup, newOnes, s.items.size - newOnes), style = MaterialTheme.typography.bodySmall, color = c.muted)
                                }
                            }
                            Spacer(Modifier.height(10.dp))
                            s.items.sortedByDescending { it.parsed?.timestamp ?: 0L }.take(40).forEach { item ->
                                val p = item.parsed
                                val inflow = p != null && TxnType.isIncome(p.type)
                                if (p != null) Row(Modifier.fillMaxWidth().padding(vertical = 7.dp), verticalAlignment = Alignment.CenterVertically) {
                                    Column(Modifier.weight(1f)) {
                                        Text(stringResource(typeLabelRes(p.type)), style = MaterialTheme.typography.titleSmall, color = c.ink)
                                        Text(
                                            listOfNotNull(p.timestamp?.let { formatShortDate(it) }, p.trxId).joinToString(" · "),
                                            style = MaterialTheme.typography.bodySmall, color = c.muted, maxLines = 1, overflow = TextOverflow.Ellipsis
                                        )
                                    }
                                    Column(horizontalAlignment = Alignment.End) {
                                        Text((if (inflow) "+" else "−") + formatMoney(p.amount), style = MaterialTheme.typography.titleSmall.tnum(), color = if (inflow) Income else Expense)
                                        if (item.duplicate) Text(stringResource(R.string.badge_duplicate), style = MaterialTheme.typography.labelSmall, color = c.faint)
                                    }
                                }
                            }
                        }
                        Spacer(Modifier.height(16.dp))
                        PrimaryButton(stringResource(R.string.save_new_n, newOnes), Modifier.fillMaxWidth(), newOnes > 0) { vm.saveStatement() }
                    }
                    is ImportState.Done -> {
                        ReportBlock(s.report)
                        Spacer(Modifier.height(16.dp))
                        PrimaryButton(stringResource(R.string.done), Modifier.fillMaxWidth()) { close() }
                    }
                    is ImportState.Error -> {
                        GlassCard(Modifier.fillMaxWidth()) {
                            Text(stringResource(R.string.statement_unreadable), style = MaterialTheme.typography.bodyMedium, color = c.ink)
                            if (s.message.isNotBlank()) Text(s.message, style = MaterialTheme.typography.bodySmall, color = c.muted)
                        }
                        Spacer(Modifier.height(16.dp))
                        PrimaryButton(stringResource(R.string.choose_pdf), Modifier.fillMaxWidth()) {
                            LockGuard.skipNext(); picker.launch(arrayOf("application/pdf"))
                        }
                    }
                }
            }
        }
    }
}

/** Scanned / new / duplicate / unreadable / fake counts. */
@Composable
fun ReportBlock(r: ScanReport) {
    val c = hc
    GlassCard(Modifier.fillMaxWidth()) {
        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
            listOf(
                Triple(r.scanned, R.string.r_scanned, c.ink), Triple(r.newCount, R.string.r_new, c.accent),
                Triple(r.duplicate, R.string.r_duplicate, c.muted), Triple(r.unreadable, R.string.r_unreadable, c.muted),
                Triple(r.rejectedFake, R.string.r_fake, Expense)
            ).forEach { (n, label, color) ->
                Column(horizontalAlignment = Alignment.CenterHorizontally) {
                    Text(n.toString(), style = MaterialTheme.typography.headlineSmall.tnum(), color = color)
                    Text(stringResource(label), style = MaterialTheme.typography.labelSmall, color = c.muted, textAlign = TextAlign.Center)
                }
            }
        }
    }
}
