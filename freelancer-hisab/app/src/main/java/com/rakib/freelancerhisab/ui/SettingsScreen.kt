package com.rakib.freelancerhisab.ui

import android.Manifest
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.provider.Settings
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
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
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Delete
import androidx.compose.material.icons.filled.Edit
import androidx.compose.material.icons.filled.KeyboardArrowRight
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.RadioButton
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import androidx.lifecycle.compose.LifecycleResumeEffect
import com.rakib.freelancerhisab.R
import com.rakib.freelancerhisab.data.Catalog
import com.rakib.freelancerhisab.data.HisabTransaction
import com.rakib.freelancerhisab.data.Prefs
import com.rakib.freelancerhisab.data.Wallet
import com.rakib.freelancerhisab.security.LockType
import com.rakib.freelancerhisab.security.SecurityManager
import com.rakib.freelancerhisab.service.AutoDetectService
import com.rakib.freelancerhisab.service.HisabNotificationListener
import com.rakib.freelancerhisab.ui.components.Chip
import com.rakib.freelancerhisab.ui.components.Divider
import com.rakib.freelancerhisab.ui.components.GlassCard
import com.rakib.freelancerhisab.ui.components.SecondaryButton
import com.rakib.freelancerhisab.ui.components.SectionLabel
import com.rakib.freelancerhisab.ui.components.Segmented
import com.rakib.freelancerhisab.ui.components.WalletBadge
import com.rakib.freelancerhisab.ui.theme.Income

val languages = listOf("en" to "English", "bn" to "বাংলা", "hi" to "हिन्दी", "ur" to "اردو", "ar" to "العربية")

@Composable
fun SettingsScreen(
    vm: MainViewModel,
    wallets: List<Wallet>,
    transactions: List<HisabTransaction>,
    contentPadding: PaddingValues,
    openExternal: (Intent) -> Unit,
    onLanguage: (String) -> Unit,
    onAddWallet: () -> Unit,
    onMessage: (String) -> Unit
) {
    val context = LocalContext.current
    val prefs = remember { Prefs.get(context) }
    val sec = remember { SecurityManager.get(context) }
    val theme by prefs.theme.collectAsState()
    val version by prefs.version.collectAsState()
    var resumeTick by remember { mutableIntStateOf(0) }
    LifecycleResumeEffect(Unit) { resumeTick++; onPauseOrDispose { } }

    // Re-read on every resume / settings change.
    val key = version + resumeTick
    val smsGranted = remember(key) {
        ContextCompat.checkSelfPermission(context, Manifest.permission.READ_SMS) == PackageManager.PERMISSION_GRANTED &&
            ContextCompat.checkSelfPermission(context, Manifest.permission.RECEIVE_SMS) == PackageManager.PERMISSION_GRANTED
    }
    val notifGranted = remember(key) {
        Build.VERSION.SDK_INT < 33 ||
            ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED
    }
    val listenerOn = remember(key) { HisabNotificationListener.isEnabled(context) }
    val installed = remember(key) { Catalog.sourceTypes.associateWith { Catalog.installedPackage(context, it) } }
    var lockType by remember { mutableStateOf(sec.lockType) }

    val permLauncher = rememberLauncherForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) { resumeTick++ }

    var showLanguage by remember { mutableStateOf(false) }
    var editWallet by remember { mutableStateOf<Wallet?>(null) }
    var deleteWallet by remember { mutableStateOf<Wallet?>(null) }
    var pendingLock by remember { mutableStateOf<LockType?>(null) }
    var verifyFor by remember { mutableStateOf<LockType?>(null) }

    val msgNoBio = stringResource(R.string.no_biometric)
    val msgLockSet = stringResource(R.string.lock_updated)
    fun applyLock(t: LockType) {
        when {
            t == LockType.NONE -> { sec.clear(); lockType = LockType.NONE; onMessage(msgLockSet) }
            (t == LockType.BIOMETRIC || t == LockType.FACE) &&
                !SecurityManager.biometricAvailable(context, t == LockType.FACE) -> onMessage(msgNoBio)
            else -> pendingLock = t
        }
    }

    LazyColumn(Modifier.fillMaxSize(), contentPadding = contentPadding, verticalArrangement = Arrangement.spacedBy(14.dp)) {
        item {
            Text(stringResource(R.string.tab_settings), style = MaterialTheme.typography.headlineLarge, modifier = Modifier.padding(start = 4.dp))
        }

        // Appearance: its own selector at the very top.
        item {
            GlassCard(Modifier.fillMaxWidth()) {
                SectionLabel(stringResource(R.string.appearance))
                Segmented(
                    listOf("light" to stringResource(R.string.light), "dark" to stringResource(R.string.dark), "system" to stringResource(R.string.system)),
                    theme, { prefs.themeMode = it }, Modifier.fillMaxWidth()
                )
                Spacer(Modifier.height(14.dp))
                Row(
                    Modifier.fillMaxWidth().clickable { showLanguage = true }.padding(vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Column(Modifier.weight(1f)) {
                        Text(stringResource(R.string.language), fontWeight = FontWeight.Medium)
                        Text(
                            languages.firstOrNull { it.first == prefs.language }?.second ?: "English",
                            fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                    Icon(Icons.Default.KeyboardArrowRight, null)
                }
            }
        }

        // Step 1
        item {
            StepCard(1, stringResource(R.string.step1_title), stringResource(R.string.step1_desc)) {
                PermissionRow(stringResource(R.string.perm_sms), smsGranted) {
                    permLauncher.launch(arrayOf(Manifest.permission.READ_SMS, Manifest.permission.RECEIVE_SMS))
                }
                if (Build.VERSION.SDK_INT >= 33) PermissionRow(stringResource(R.string.perm_notifications), notifGranted) {
                    permLauncher.launch(arrayOf(Manifest.permission.POST_NOTIFICATIONS))
                }
                PermissionRow(stringResource(R.string.perm_listener), listenerOn) {
                    openExternal(Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS))
                }
                Spacer(Modifier.height(8.dp))
                Divider()
                Spacer(Modifier.height(8.dp))
                Catalog.sourceTypes.filter { Catalog.kind(it).packages.isNotEmpty() }.forEach { t ->
                    val k = Catalog.kind(t)
                    Row(Modifier.fillMaxWidth().padding(vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
                        WalletBadge(t, 30.dp)
                        Spacer(Modifier.width(10.dp))
                        Text(k.label, Modifier.weight(1f), fontWeight = FontWeight.Medium)
                        val ok = installed[t] != null
                        Text(
                            stringResource(if (ok) R.string.installed else R.string.not_installed),
                            fontSize = 13.sp, color = if (ok) Income else MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }
        }

        // Step 2
        item {
            StepCard(2, stringResource(R.string.step2_title), stringResource(R.string.step2_desc)) {
                SwitchRow(stringResource(R.string.run_in_background), stringResource(R.string.run_in_background_desc), prefs.backgroundService) {
                    prefs.backgroundService = it; AutoDetectService.sync(context)
                }
                SwitchRow(stringResource(R.string.notify_on_save), null, prefs.notifyOnSave) { prefs.notifyOnSave = it }
                Spacer(Modifier.height(6.dp))
                Divider()
                Spacer(Modifier.height(6.dp))
                Row(Modifier.fillMaxWidth()) {
                    Spacer(Modifier.weight(1f))
                    Text(stringResource(R.string.col_sms), Modifier.width(64.dp), fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                    Text(stringResource(R.string.col_app), Modifier.width(64.dp), fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
                Catalog.sourceTypes.forEach { t ->
                    val k = Catalog.kind(t)
                    val appInstalled = installed[t] != null
                    Row(Modifier.fillMaxWidth().padding(vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) {
                        WalletBadge(t, 30.dp)
                        Spacer(Modifier.width(10.dp))
                        Column(Modifier.weight(1f)) {
                            Text(k.label, fontWeight = FontWeight.Medium)
                            if (!appInstalled && k.packages.isNotEmpty()) Text(
                                stringResource(R.string.app_not_installed_note), fontSize = 11.sp,
                                color = MaterialTheme.colorScheme.onSurfaceVariant
                            )
                        }
                        Box(Modifier.width(64.dp)) {
                            if (t in Catalog.smsTypes) Switch(prefs.smsTracked(t), { prefs.setSmsTracked(t, it) })
                        }
                        Box(Modifier.width(64.dp)) {
                            if (k.packages.isNotEmpty()) Switch(
                                appInstalled && prefs.notifTracked(t), { prefs.setNotifTracked(t, it) },
                                enabled = appInstalled
                            )
                        }
                    }
                }
                if (!listenerOn) {
                    Spacer(Modifier.height(6.dp))
                    Text(stringResource(R.string.listener_off_note), fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
            }
        }

        // Step 3
        item {
            StepCard(3, stringResource(R.string.step3_title), stringResource(R.string.step3_desc)) {
                wallets.forEach { w ->
                    Row(Modifier.fillMaxWidth().padding(vertical = 4.dp), verticalAlignment = Alignment.CenterVertically) {
                        WalletBadge(w.type, 34.dp, w.brandColor)
                        Spacer(Modifier.width(10.dp))
                        Column(Modifier.weight(1f)) {
                            Text(w.name, fontWeight = FontWeight.Medium)
                            Text(formatMoney(w.balance), fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        IconButton(onClick = { editWallet = w }) { Icon(Icons.Default.Edit, stringResource(R.string.edit)) }
                        if (wallets.size > 1) IconButton(onClick = { deleteWallet = w }) {
                            Icon(Icons.Default.Delete, stringResource(R.string.delete), tint = MaterialTheme.colorScheme.error)
                        }
                    }
                }
                Spacer(Modifier.height(8.dp))
                SecondaryButton("+ " + stringResource(R.string.add_wallet), Modifier.fillMaxWidth(), onAddWallet)
            }
        }

        // Step 4
        item {
            StepCard(4, stringResource(R.string.step4_title), stringResource(R.string.step4_desc)) {
                listOf(
                    LockType.NONE to R.string.lock_none, LockType.PIN to R.string.lock_pin,
                    LockType.PASSWORD to R.string.lock_password, LockType.BIOMETRIC to R.string.lock_biometric,
                    LockType.FACE to R.string.lock_face
                ).forEach { (t, label) ->
                    Row(
                        Modifier.fillMaxWidth().clickable {
                            if (t == lockType) return@clickable
                            if (lockType != LockType.NONE) verifyFor = t else applyLock(t)
                        }.padding(vertical = 2.dp),
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        RadioButton(lockType == t, onClick = null)
                        Spacer(Modifier.width(10.dp))
                        Text(stringResource(label))
                    }
                }
            }
        }

        // Step 5
        item {
            val enabledSms = Catalog.sourceTypes.count { it in Catalog.smsTypes && prefs.smsTracked(it) }
            val enabledApps = Catalog.sourceTypes.count { prefs.notifTracked(it) && installed[it] != null }
            StepCard(5, stringResource(R.string.step5_title), stringResource(R.string.step5_desc)) {
                SummaryRow(stringResource(R.string.sum_wallets), wallets.size.toString())
                SummaryRow(stringResource(R.string.sum_total), formatMoney(wallets.sumOf { it.balance }))
                SummaryRow(stringResource(R.string.sum_transactions), transactions.size.toString())
                SummaryRow(stringResource(R.string.sum_sms_sources), enabledSms.toString())
                SummaryRow(stringResource(R.string.sum_app_sources), enabledApps.toString())
                SummaryRow(stringResource(R.string.sum_sms_access), stringResource(if (smsGranted) R.string.on else R.string.off))
                SummaryRow(stringResource(R.string.sum_listener), stringResource(if (listenerOn) R.string.on else R.string.off))
                SummaryRow(stringResource(R.string.sum_background), stringResource(if (prefs.backgroundService) R.string.on else R.string.off))
                SummaryRow(
                    stringResource(R.string.sum_security), stringResource(
                        when (lockType) {
                            LockType.NONE -> R.string.lock_none; LockType.PIN -> R.string.lock_pin
                            LockType.PASSWORD -> R.string.lock_password; LockType.BIOMETRIC -> R.string.lock_biometric
                            LockType.FACE -> R.string.lock_face
                        }
                    )
                )
            }
        }
        item {
            Text(
                stringResource(R.string.sideload_note), fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant,
                modifier = Modifier.padding(horizontal = 6.dp)
            )
        }
    }

    // ----- dialogs -----
    if (showLanguage) {
        AlertDialog(
            onDismissRequest = { showLanguage = false },
            title = { Text(stringResource(R.string.language)) },
            text = {
                Column {
                    languages.forEach { (code, name) ->
                        Row(
                            Modifier.fillMaxWidth().clickable { showLanguage = false; onLanguage(code) }.padding(vertical = 10.dp),
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            RadioButton(prefs.language == code, onClick = null)
                            Spacer(Modifier.width(12.dp))
                            Text(name, fontSize = 16.sp)
                        }
                    }
                }
            },
            confirmButton = { TextButton(onClick = { showLanguage = false }) { Text(stringResource(R.string.cancel)) } }
        )
    }

    editWallet?.let { w ->
        WalletEditDialog(w, onDismiss = { editWallet = null }) { name, bal ->
            vm.updateWallet(w.copy(name = name, balance = bal)); editWallet = null
        }
    }

    deleteWallet?.let { w ->
        AlertDialog(
            onDismissRequest = { deleteWallet = null },
            title = { Text(stringResource(R.string.delete_wallet_q, w.name)) },
            text = { Text(stringResource(R.string.delete_wallet_body)) },
            confirmButton = { TextButton(onClick = { vm.deleteWallet(w); deleteWallet = null }) { Text(stringResource(R.string.delete), color = MaterialTheme.colorScheme.error) } },
            dismissButton = { TextButton(onClick = { deleteWallet = null }) { Text(stringResource(R.string.cancel)) } }
        )
    }

    verifyFor?.let { target ->
        SecretDialog(
            title = stringResource(R.string.verify_current),
            digits = sec.usesDigits, confirm = false,
            onDismiss = { verifyFor = null }
        ) { input ->
            if (sec.verify(input)) { verifyFor = null; applyLock(target); true } else false
        }
    }

    pendingLock?.let { target ->
        when (target) {
            LockType.NONE -> Unit
            LockType.BIOMETRIC, LockType.FACE -> {
                SecretDialog(
                    title = stringResource(R.string.set_backup_pin), digits = true, confirm = true,
                    onDismiss = { pendingLock = null }
                ) { pin -> sec.setBiometric(target, pin); lockType = target; pendingLock = null; onMessage(msgLockSet); true }
            }
            else -> SecretDialog(
                title = stringResource(if (target == LockType.PIN) R.string.set_pin else R.string.set_password),
                digits = target == LockType.PIN, confirm = true,
                onDismiss = { pendingLock = null }
            ) { s -> sec.setSecret(target, s); lockType = target; pendingLock = null; onMessage(msgLockSet); true }
        }
    }
}

@Composable
private fun StepCard(n: Int, title: String, desc: String, content: @Composable () -> Unit) {
    GlassCard(Modifier.fillMaxWidth()) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(
                Modifier.size(30.dp).background(MaterialTheme.colorScheme.primary, CircleShape),
                contentAlignment = Alignment.Center
            ) { Text(n.toString(), color = MaterialTheme.colorScheme.onPrimary, fontWeight = FontWeight.Bold) }
            Spacer(Modifier.width(12.dp))
            Column {
                Text(stringResource(R.string.step_n, n), fontSize = 11.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
                Text(title, style = MaterialTheme.typography.titleMedium)
            }
        }
        Spacer(Modifier.height(6.dp))
        Text(desc, fontSize = 13.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
        Spacer(Modifier.height(10.dp))
        content()
    }
}

@Composable
private fun PermissionRow(label: String, granted: Boolean, onGrant: () -> Unit) {
    Row(Modifier.fillMaxWidth().padding(vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
        Text(label, Modifier.weight(1f), fontWeight = FontWeight.Medium)
        if (granted) Text("✓ " + stringResource(R.string.allowed), color = Income, fontSize = 14.sp)
        else TextButton(onClick = onGrant) { Text(stringResource(R.string.allow)) }
    }
}

@Composable
private fun SwitchRow(title: String, desc: String?, checked: Boolean, onChange: (Boolean) -> Unit) {
    Row(Modifier.fillMaxWidth().padding(vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text(title, fontWeight = FontWeight.Medium)
            if (desc != null) Text(desc, fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
        }
        Switch(checked, onChange)
    }
}

@Composable
private fun SummaryRow(label: String, value: String) {
    Row(Modifier.fillMaxWidth().padding(vertical = 5.dp)) {
        Text(label, Modifier.weight(1f), color = MaterialTheme.colorScheme.onSurfaceVariant)
        Text(value, fontWeight = FontWeight.Medium)
    }
}

@Composable
fun WalletEditDialog(w: Wallet, onDismiss: () -> Unit, onSave: (String, Double) -> Unit) {
    var name by remember { mutableStateOf(w.name) }
    var bal by remember { mutableStateOf(formatPlain(w.balance)) }
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(stringResource(R.string.edit_wallet)) },
        text = {
            Column {
                OutlinedTextField(name, { name = it }, label = { Text(stringResource(R.string.wallet_name)) }, singleLine = true)
                Spacer(Modifier.height(10.dp))
                OutlinedTextField(
                    bal, { bal = it.filter { c -> c.isDigit() || c == '.' || c == '-' } },
                    label = { Text(stringResource(R.string.current_balance)) }, singleLine = true,
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal)
                )
                Spacer(Modifier.height(6.dp))
                Text(stringResource(R.string.balance_edit_note), fontSize = 12.sp, color = MaterialTheme.colorScheme.onSurfaceVariant)
            }
        },
        confirmButton = {
            TextButton(onClick = { onSave(name.trim().ifEmpty { w.name }, bal.toDoubleOrNull() ?: w.balance) }) { Text(stringResource(R.string.save)) }
        },
        dismissButton = { TextButton(onClick = onDismiss) { Text(stringResource(R.string.cancel)) } }
    )
}

@Composable
fun AddWalletDialog(onDismiss: () -> Unit, onAdd: (String, String, Double) -> Unit) {
    var name by remember { mutableStateOf("") }
    var type by remember { mutableStateOf("custom") }
    var opening by remember { mutableStateOf("") }
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(stringResource(R.string.add_wallet)) },
        text = {
            Column {
                Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    Catalog.kinds.forEach { k ->
                        Chip(k.label, type == k.type, Color(k.color)) {
                            type = k.type
                            if (name.isBlank() || Catalog.kinds.any { it.label == name }) name = if (k.type == "custom") "" else k.label
                        }
                    }
                }
                Spacer(Modifier.height(12.dp))
                OutlinedTextField(name, { name = it }, label = { Text(stringResource(R.string.wallet_name)) }, singleLine = true)
                Spacer(Modifier.height(10.dp))
                OutlinedTextField(
                    opening, { opening = it.filter { c -> c.isDigit() || c == '.' } },
                    label = { Text(stringResource(R.string.opening_balance)) }, singleLine = true,
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal)
                )
            }
        },
        confirmButton = {
            TextButton(onClick = { onAdd(name, type, opening.toDoubleOrNull() ?: 0.0) }) { Text(stringResource(R.string.add)) }
        },
        dismissButton = { TextButton(onClick = onDismiss) { Text(stringResource(R.string.cancel)) } }
    )
}

/**
 * Asks for a PIN (exactly 6 digits) or password (4+ chars).
 * With [confirm], asks twice. [onSubmit] returns false to show "wrong".
 */
@Composable
fun SecretDialog(title: String, digits: Boolean, confirm: Boolean, onDismiss: () -> Unit, onSubmit: (String) -> Boolean) {
    var first by remember { mutableStateOf("") }
    var second by remember { mutableStateOf("") }
    var error by remember { mutableStateOf<String?>(null) }
    val msgPin = stringResource(R.string.pin_rule)
    val msgPass = stringResource(R.string.password_rule)
    val msgMismatch = stringResource(R.string.mismatch)
    val msgWrong = stringResource(if (digits) R.string.wrong_pin else R.string.wrong_password)
    fun valid(s: String) = if (digits) s.length == 6 && s.all { it.isDigit() } else s.length >= 4
    val kb = KeyboardOptions(keyboardType = if (digits) KeyboardType.NumberPassword else KeyboardType.Password)
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(title) },
        text = {
            Column {
                OutlinedTextField(
                    first, { first = if (digits) it.filter(Char::isDigit).take(6) else it; error = null },
                    label = { Text(stringResource(if (digits) R.string.pin else R.string.password)) },
                    singleLine = true, visualTransformation = PasswordVisualTransformation(), keyboardOptions = kb
                )
                if (confirm) {
                    Spacer(Modifier.height(10.dp))
                    OutlinedTextField(
                        second, { second = if (digits) it.filter(Char::isDigit).take(6) else it; error = null },
                        label = { Text(stringResource(R.string.confirm)) },
                        singleLine = true, visualTransformation = PasswordVisualTransformation(), keyboardOptions = kb
                    )
                }
                error?.let { Spacer(Modifier.height(8.dp)); Text(it, color = MaterialTheme.colorScheme.error, fontSize = 13.sp) }
            }
        },
        confirmButton = {
            TextButton(onClick = {
                when {
                    confirm && !valid(first) -> error = if (digits) msgPin else msgPass
                    confirm && first != second -> error = msgMismatch
                    !onSubmit(first) -> { error = msgWrong; first = "" }
                }
            }) { Text(stringResource(R.string.ok)) }
        },
        dismissButton = { TextButton(onClick = onDismiss) { Text(stringResource(R.string.cancel)) } }
    )
}
