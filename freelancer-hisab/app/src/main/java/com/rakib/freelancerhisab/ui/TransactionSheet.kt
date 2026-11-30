package com.rakib.freelancerhisab.ui

import android.app.DatePickerDialog
import android.app.TimePickerDialog
import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.DateRange
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import com.google.mlkit.vision.common.InputImage
import com.google.mlkit.vision.text.TextRecognition
import com.google.mlkit.vision.text.latin.TextRecognizerOptions
import com.rakib.freelancerhisab.R
import com.rakib.freelancerhisab.data.HisabTransaction
import com.rakib.freelancerhisab.data.SaveResult
import com.rakib.freelancerhisab.data.Wallet
import com.rakib.freelancerhisab.parser.ParsedTransaction
import com.rakib.freelancerhisab.parser.SmsParser
import com.rakib.freelancerhisab.parser.TxnType
import com.rakib.freelancerhisab.security.LockGuard
import com.rakib.freelancerhisab.ui.components.Chip
import com.rakib.freelancerhisab.ui.components.PrimaryButton
import com.rakib.freelancerhisab.ui.components.Segmented
import com.rakib.freelancerhisab.ui.components.WalletBadge
import com.rakib.freelancerhisab.ui.components.tnum
import com.rakib.freelancerhisab.ui.theme.Expense
import com.rakib.freelancerhisab.ui.theme.Income
import com.rakib.freelancerhisab.ui.theme.hc
import kotlinx.coroutines.launch
import java.util.Calendar

/** Editable form state shared by the quick-entry sheet and the scanner review form. */
class TxnForm(init: ParsedTransaction? = null, existing: HisabTransaction? = null) {
    var type by mutableStateOf(existing?.type ?: init?.type ?: TxnType.CASH_IN)
    var amount by mutableStateOf((existing?.amount ?: init?.amount)?.let { formatPlain(it) } ?: "")
    var fee by mutableStateOf((existing?.fee ?: init?.fee)?.takeIf { it > 0 }?.let { formatPlain(it) } ?: "")
    var balance by mutableStateOf((existing?.balanceAfter ?: init?.balanceAfter)?.let { formatPlain(it) } ?: "")
    var number by mutableStateOf(existing?.counterparty ?: init?.counterparty ?: "")
    var trxId by mutableStateOf(existing?.trxId ?: init?.trxId ?: "")
    var note by mutableStateOf(existing?.note ?: "")
    var time by mutableLongStateOf(existing?.timestamp ?: init?.timestamp ?: System.currentTimeMillis())
    var raw by mutableStateOf(init?.rawText ?: "")

    fun fill(p: ParsedTransaction) {
        type = p.type; amount = formatPlain(p.amount)
        fee = if (p.fee > 0) formatPlain(p.fee) else ""
        balance = p.balanceAfter?.let { formatPlain(it) } ?: ""
        number = p.counterparty ?: ""; trxId = p.trxId ?: ""
        p.timestamp?.let { time = it }
        raw = p.rawText
    }

    fun amountValue() = amount.replace(",", "").toDoubleOrNull()

    fun toParsed(): ParsedTransaction? {
        val a = amountValue() ?: return null
        if (a <= 0) return null
        return ParsedTransaction(
            type = type, amount = a,
            fee = fee.replace(",", "").toDoubleOrNull() ?: 0.0,
            balanceAfter = balance.replace(",", "").toDoubleOrNull(),
            counterparty = number.trim().ifEmpty { null },
            trxId = trxId.trim().ifEmpty { null },
            timestamp = time, rawText = raw
        )
    }
}

@Composable
private fun fieldColors() = OutlinedTextFieldDefaults.colors(
    unfocusedBorderColor = hc.line, focusedBorderColor = hc.accent,
    unfocusedContainerColor = hc.card, focusedContainerColor = hc.card
)

/** Big centred amount input, like a payment app. */
@Composable
fun AmountInput(form: TxnForm) {
    val c = hc
    val color = if (TxnType.isIncome(form.type)) Income else if (TxnType.isAdjustment(form.type)) c.ink else Expense
    Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.CenterHorizontally) {
        Text(stringResource(R.string.amount), style = MaterialTheme.typography.labelMedium, color = c.muted)
        Spacer(Modifier.height(4.dp))
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text("৳", style = MaterialTheme.typography.headlineLarge, color = c.faint)
            Spacer(Modifier.width(6.dp))
            BasicTextField(
                value = form.amount,
                onValueChange = { v -> form.amount = v.filter { it.isDigit() || it == '.' || it == ',' }.take(12) },
                singleLine = true,
                textStyle = MaterialTheme.typography.displaySmall.tnum().copy(color = color, textAlign = TextAlign.Start),
                cursorBrush = SolidColor(c.accent),
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal),
                modifier = Modifier.width(IntrinsicWidthFor(form.amount)),
                decorationBox = { inner ->
                    Box {
                        if (form.amount.isEmpty()) Text("0", style = MaterialTheme.typography.displaySmall, color = c.line)
                        inner()
                    }
                }
            )
        }
    }
}

/** Width that grows with the typed amount so the number stays centred. */
@Composable
private fun IntrinsicWidthFor(text: String) = (maxOf(1, text.length) * 22 + 12).dp

/** The fields of a transaction: type chips, amount, fee, number, TrxID, date, note. */
@Composable
fun TxnFields(form: TxnForm, showBalance: Boolean = true, showAmount: Boolean = true) {
    val context = LocalContext.current
    val c = hc
    if (showAmount) { AmountInput(form); Spacer(Modifier.height(16.dp)) }
    Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
        TxnType.all.forEach { t ->
            Chip(stringResource(typeLabelRes(t)), form.type == t, if (TxnType.isIncome(t)) Income else Expense) { form.type = t }
        }
    }
    Spacer(Modifier.height(16.dp))
    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
        OutlinedTextField(
            form.fee, { form.fee = it.filter { ch -> ch.isDigit() || ch == '.' } },
            label = { Text(stringResource(R.string.fee)) }, singleLine = true, shape = RoundedCornerShape(14.dp), colors = fieldColors(),
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal), modifier = Modifier.weight(1f)
        )
        if (showBalance) OutlinedTextField(
            form.balance, { form.balance = it.filter { ch -> ch.isDigit() || ch == '.' } },
            label = { Text(stringResource(R.string.balance_after)) }, singleLine = true, shape = RoundedCornerShape(14.dp), colors = fieldColors(),
            keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal), modifier = Modifier.weight(1f)
        )
    }
    Spacer(Modifier.height(10.dp))
    OutlinedTextField(
        form.number, { form.number = it }, label = { Text(stringResource(R.string.counterparty)) }, singleLine = true,
        shape = RoundedCornerShape(14.dp), colors = fieldColors(),
        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Phone), modifier = Modifier.fillMaxWidth()
    )
    Spacer(Modifier.height(10.dp))
    Row(horizontalArrangement = Arrangement.spacedBy(10.dp), verticalAlignment = Alignment.CenterVertically) {
        OutlinedTextField(
            form.trxId, { form.trxId = it.trim() }, label = { Text(stringResource(R.string.trx_id)) },
            singleLine = true, shape = RoundedCornerShape(14.dp), colors = fieldColors(), modifier = Modifier.weight(1f)
        )
        Row(
            Modifier.weight(1f).height(56.dp).padding(top = 6.dp)
                .background(c.cardAlt, RoundedCornerShape(14.dp))
                .clickable {
                    val cal = Calendar.getInstance().apply { timeInMillis = form.time }
                    DatePickerDialog(context, { _, y, m, d ->
                        TimePickerDialog(context, { _, h, min ->
                            form.time = Calendar.getInstance().apply { set(y, m, d, h, min, 0) }.timeInMillis
                        }, cal.get(Calendar.HOUR_OF_DAY), cal.get(Calendar.MINUTE), false).show()
                    }, cal.get(Calendar.YEAR), cal.get(Calendar.MONTH), cal.get(Calendar.DAY_OF_MONTH)).show()
                }
                .padding(horizontal = 12.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            Icon(Icons.Default.DateRange, null, Modifier.size(18.dp), tint = c.muted)
            Spacer(Modifier.width(8.dp))
            Text(formatShortDate(form.time), style = MaterialTheme.typography.bodySmall, color = c.ink, maxLines = 2)
        }
    }
    Spacer(Modifier.height(10.dp))
    OutlinedTextField(
        form.note, { form.note = it }, label = { Text(stringResource(R.string.note)) },
        shape = RoundedCornerShape(14.dp), colors = fieldColors(), modifier = Modifier.fillMaxWidth()
    )
}

/**
 * Quick-entry / edit sheet.
 * [fixedWallet] = opened by dragging + onto a wallet (or from its page): no wallet selection shown.
 */
@OptIn(ExperimentalMaterial3Api::class)
@Composable
fun TransactionSheet(
    vm: MainViewModel,
    wallets: List<Wallet>,
    fixedWallet: Wallet?,
    existing: HisabTransaction?,
    onDismiss: () -> Unit,
    onMessage: (String) -> Unit
) {
    val context = LocalContext.current
    val c = hc
    val scope = rememberCoroutineScope()
    val sheet = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    val form = remember { TxnForm(existing = existing) }
    var walletId by remember { mutableIntStateOf(existing?.walletId ?: fixedWallet?.id ?: wallets.firstOrNull()?.id ?: 0) }
    val wallet = wallets.firstOrNull { it.id == walletId }
    var mode by remember { mutableIntStateOf(0) } // 0 manual, 1 paste, 2 screenshot
    var source by remember { mutableStateOf(existing?.source ?: "manual") }
    var pasted by remember { mutableStateOf("") }
    var busy by remember { mutableStateOf(false) }
    var confirmDelete by remember { mutableStateOf(false) }
    var error by remember { mutableStateOf<String?>(null) }

    val msgUnreadable = stringResource(R.string.sms_unreadable)
    val msgDuplicate = stringResource(R.string.already_saved)
    val msgSaved = stringResource(R.string.saved)
    val msgAmount = stringResource(R.string.enter_amount)
    val msgOcrFail = stringResource(R.string.ocr_failed)

    fun readText(text: String, src: String) {
        val p = SmsParser.parseLoose(wallet?.type ?: "custom", text)
        if (p == null) { error = msgUnreadable; return }
        form.fill(p); source = src; mode = 0; error = null
    }

    val picker = rememberLauncherForActivityResult(ActivityResultContracts.GetContent()) { uri: Uri? ->
        if (uri == null) return@rememberLauncherForActivityResult
        busy = true
        try {
            val image = InputImage.fromFilePath(context, uri)
            TextRecognition.getClient(TextRecognizerOptions.DEFAULT_OPTIONS).process(image)
                .addOnSuccessListener { busy = false; readText(it.text, "screenshot") }
                .addOnFailureListener { busy = false; error = msgOcrFail }
        } catch (_: Exception) {
            busy = false; error = msgOcrFail
        }
    }

    ModalBottomSheet(
        onDismissRequest = onDismiss, sheetState = sheet, containerColor = c.bg,
        shape = RoundedCornerShape(topStart = 28.dp, topEnd = 28.dp)
    ) {
        Column(
            Modifier.fillMaxWidth().verticalScroll(rememberScrollState())
                .padding(horizontal = 20.dp).navigationBarsPadding().imePadding()
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                if (wallet != null) WalletBadge(wallet.type, 42.dp, wallet.brandColor)
                Spacer(Modifier.width(12.dp))
                Column(Modifier.weight(1f)) {
                    Text(
                        stringResource(if (existing != null) R.string.edit_transaction else R.string.new_transaction),
                        style = MaterialTheme.typography.titleLarge, color = c.ink
                    )
                    if (wallet != null) Text(
                        wallet.name + " · " + formatMoney(wallet.balance),
                        style = MaterialTheme.typography.bodySmall.tnum(), color = c.muted
                    )
                }
                if (existing != null) IconButton(onClick = { confirmDelete = true }) {
                    Icon(Icons.Default.Delete, stringResource(R.string.delete), tint = MaterialTheme.colorScheme.error)
                } else IconButton(onClick = onDismiss) { Icon(Icons.Default.Close, stringResource(R.string.cancel), tint = c.muted) }
            }
            Spacer(Modifier.height(16.dp))

            if (fixedWallet == null || existing != null) {
                Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    wallets.forEach { w -> Chip(w.name, w.id == walletId, Color(w.brandColor)) { walletId = w.id } }
                }
                Spacer(Modifier.height(14.dp))
            }

            if (existing == null) {
                Segmented(
                    listOf(0 to stringResource(R.string.mode_manual), 1 to stringResource(R.string.mode_paste), 2 to stringResource(R.string.mode_screenshot)),
                    mode, { mode = it; error = null }, Modifier.fillMaxWidth()
                )
                Spacer(Modifier.height(18.dp))
            }

            AnimatedContent(mode, transitionSpec = { fadeIn() togetherWith fadeOut() }, label = "mode") { m ->
                Column {
                    when (m) {
                        1 -> {
                            OutlinedTextField(
                                pasted, { pasted = it }, label = { Text(stringResource(R.string.paste_sms_here)) },
                                minLines = 5, shape = RoundedCornerShape(16.dp), colors = fieldColors(), modifier = Modifier.fillMaxWidth()
                            )
                            Spacer(Modifier.height(12.dp))
                            PrimaryButton(stringResource(R.string.read_sms), Modifier.fillMaxWidth(), pasted.isNotBlank()) { readText(pasted, "paste") }
                        }
                        2 -> {
                            Text(stringResource(R.string.screenshot_hint), style = MaterialTheme.typography.bodyMedium, color = c.muted)
                            Spacer(Modifier.height(14.dp))
                            if (busy) Row(verticalAlignment = Alignment.CenterVertically) {
                                CircularProgressIndicator(Modifier.size(22.dp), strokeWidth = 2.dp, color = c.accent)
                                Spacer(Modifier.width(10.dp)); Text(stringResource(R.string.reading_image), color = c.ink)
                            } else PrimaryButton(stringResource(R.string.choose_screenshot), Modifier.fillMaxWidth()) {
                                LockGuard.skipNext(); picker.launch("image/*")
                            }
                        }
                        else -> TxnFields(form)
                    }
                }
            }

            error?.let {
                Spacer(Modifier.height(10.dp))
                Text(it, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodySmall)
            }

            if (mode == 0) {
                Spacer(Modifier.height(20.dp))
                PrimaryButton(stringResource(R.string.save), Modifier.fillMaxWidth()) {
                    val p = form.toParsed()
                    if (p == null || wallet == null) { error = msgAmount; return@PrimaryButton }
                    if (existing != null) {
                        vm.update(
                            existing, existing.copy(
                                walletId = wallet.id, type = p.type, amount = p.amount, fee = p.fee,
                                balanceAfter = p.balanceAfter, counterparty = p.counterparty,
                                trxId = p.trxId?.uppercase(), note = form.note.ifBlank { null }, timestamp = form.time
                            )
                        )
                        onMessage(msgSaved); onDismiss()
                    } else scope.launch {
                        when (vm.saveNew(wallet.id, p, source, form.note)) {
                            SaveResult.NEW -> { onMessage(msgSaved); onDismiss() }
                            SaveResult.DUPLICATE -> { error = msgDuplicate }
                        }
                    }
                }
            }
            Spacer(Modifier.height(24.dp))
        }
    }

    if (confirmDelete && existing != null) {
        AlertDialog(
            onDismissRequest = { confirmDelete = false },
            title = { Text(stringResource(R.string.delete_transaction_q)) },
            text = { Text(stringResource(R.string.delete_transaction_body)) },
            confirmButton = {
                TextButton(onClick = { vm.delete(existing); confirmDelete = false; onDismiss() }) {
                    Text(stringResource(R.string.delete), color = MaterialTheme.colorScheme.error)
                }
            },
            dismissButton = { TextButton(onClick = { confirmDelete = false }) { Text(stringResource(R.string.cancel)) } }
        )
    }
}
