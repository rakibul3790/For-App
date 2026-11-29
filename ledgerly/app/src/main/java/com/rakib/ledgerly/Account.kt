@file:OptIn(ExperimentalMaterial3Api::class)

package com.rakib.ledgerly

import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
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
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.ChevronRight
import androidx.compose.material.icons.outlined.CloudDone
import androidx.compose.material.icons.outlined.CloudOff
import androidx.compose.material.icons.outlined.CloudSync
import androidx.compose.material.icons.outlined.Email
import androidx.compose.material.icons.outlined.Visibility
import androidx.compose.material.icons.outlined.VisibilityOff
import androidx.compose.material.icons.rounded.Verified
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.FocusRequester
import androidx.compose.ui.focus.focusRequester
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import org.json.JSONObject
import java.time.Instant
import java.time.ZoneId

/* ---------------------------------------------------------------- shared inputs */

/** 6-box code input. */
@Composable
fun CodeField(value: String, onChange: (String) -> Unit, onFull: (() -> Unit)? = null) {
    val focus = remember { FocusRequester() }
    LaunchedEffect(Unit) { try { focus.requestFocus() } catch (_: Exception) {} }
    BasicTextField(
        value = value,
        onValueChange = { v ->
            val d = ExpenseParser.normalize(v).filter { it.isDigit() }.take(6)
            onChange(d)
            if (d.length == 6) onFull?.invoke()
        },
        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.NumberPassword),
        modifier = Modifier.focusRequester(focus),
        decorationBox = {
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                repeat(6) { i ->
                    val ch = value.getOrNull(i)
                    val active = i == value.length
                    Box(
                        Modifier.size(width = 42.dp, height = 52.dp).clip(RoundedCornerShape(10.dp)).background(P.card)
                            .border(if (active) 2.dp else 1.dp, if (active) P.accent else P.line, RoundedCornerShape(10.dp)),
                        contentAlignment = Alignment.Center,
                    ) {
                        Text(ch?.let { digits(it.toString()) } ?: "", fontSize = 22.sp, fontWeight = FontWeight.SemiBold, color = P.text)
                    }
                }
            }
        },
    )
}

@Composable
private fun PasswordField(value: String, onChange: (String) -> Unit, label: String, imeAction: ImeAction = ImeAction.Next, onDone: () -> Unit = {}, supporting: String? = null) {
    var show by remember { mutableStateOf(false) }
    OutlinedTextField(
        value = value, onValueChange = onChange, label = { Text(label) }, singleLine = true,
        visualTransformation = if (show) VisualTransformation.None else PasswordVisualTransformation(),
        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password, imeAction = imeAction),
        keyboardActions = KeyboardActions(onDone = { onDone() }),
        trailingIcon = { IconButton(onClick = { show = !show }) { Icon(if (show) Icons.Outlined.VisibilityOff else Icons.Outlined.Visibility, null, tint = P.muted) } },
        supportingText = { if (supporting != null) Text(supporting) },
        colors = fieldColors(), modifier = Modifier.fillMaxWidth(),
    )
}

@Composable
private fun EmailField(value: String, onChange: (String) -> Unit) {
    OutlinedTextField(
        value = value, onValueChange = { onChange(it.trim()) }, label = { Text(S.email) }, singleLine = true,
        leadingIcon = { Icon(Icons.Outlined.Email, null, tint = P.muted) },
        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Email, imeAction = ImeAction.Next),
        colors = fieldColors(), modifier = Modifier.fillMaxWidth(),
    )
}

@Composable
fun PrimaryButton(text: String, busy: Boolean, enabled: Boolean = true, onClick: () -> Unit) {
    Button(
        onClick = onClick, enabled = enabled && !busy, shape = RoundedCornerShape(14.dp),
        modifier = Modifier.fillMaxWidth().height(52.dp),
    ) {
        if (busy) CircularProgressIndicator(color = MaterialTheme.colorScheme.onPrimary, strokeWidth = 2.dp, modifier = Modifier.size(20.dp))
        else Text(text, style = MaterialTheme.typography.titleMedium)
    }
}

/* ---------------------------------------------------------------- account route */

@Composable
fun AccountScreen(a: Actions) {
    Column(Modifier.fillMaxSize()) {
        SubTopBar(if (Prefs.signedIn) S.profile else S.account, a.back)
        AnimatedContent(Prefs.signedIn, label = "acct", transitionSpec = { fadeIn() togetherWith fadeOut() }) { signed ->
            if (signed) ProfileView(a) else AuthFlow(a)
        }
    }
}

private enum class Step { LOGIN, REGISTER, VERIFY, TWOFA, FORGOT, RESET }

@Composable
private fun AuthFlow(a: Actions) {
    val scope = rememberCoroutineScope()
    var step by remember { mutableStateOf(Step.LOGIN) }
    var email by remember { mutableStateOf(Prefs.accountEmail) }
    var password by remember { mutableStateOf("") }
    var confirm by remember { mutableStateOf("") }
    var code by remember { mutableStateOf("") }
    var sentTo by remember { mutableStateOf("") }
    var busy by remember { mutableStateOf(false) }
    var err by remember { mutableStateOf<String?>(null) }
    var cooldown by remember { mutableIntStateOf(0) }
    LaunchedEffect(cooldown) { if (cooldown > 0) { delay(1000); cooldown-- } }

    fun sentList(o: JSONObject): String {
        val arr = o.optJSONArray("sentTo") ?: return email
        return (0 until arr.length()).joinToString(", ") { arr.optString(it) }.ifBlank { email }
    }

    /** Runs a request and routes the answer to the next step. */
    fun run(action: String, body: JSONObject) {
        busy = true; err = null
        scope.launch {
            try {
                val o = Cloud.call(action, body)
                when (o.optString("status")) {
                    "ok" -> { Cloud.acceptSession(o); a.toast(S.welcome) }
                    "verify" -> { sentTo = sentList(o); code = ""; cooldown = 30; step = Step.VERIFY }
                    "2fa" -> { sentTo = sentList(o); code = ""; cooldown = 30; step = Step.TWOFA }
                    "sent" -> { sentTo = sentList(o); code = ""; cooldown = 30; if (step == Step.FORGOT) step = Step.RESET }
                }
            } catch (e: CloudException) {
                err = e.userMessage()
                if (e.code == "NO_ACCOUNT" && step == Step.LOGIN) { /* stay; message tells them to create one */ }
            } finally { busy = false }
        }
    }

    fun creds() = JSONObject().put("email", email).put("password", password)

    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).imePadding().navigationBarsPadding().padding(horizontal = 22.dp),
    ) {
        Spacer(Modifier.height(24.dp))
        Row(verticalAlignment = Alignment.CenterVertically) {
            LogoMark(44.dp)
            Spacer(Modifier.width(12.dp))
            Column {
                Text(
                    when (step) { Step.LOGIN -> S.login; Step.REGISTER -> S.createAccount; Step.VERIFY -> S.verifyEmail
                        Step.TWOFA -> S.twoStep; Step.FORGOT, Step.RESET -> S.resetPassword },
                    style = MaterialTheme.typography.headlineSmall, color = P.text,
                )
                Text(S.signInPromptDesc, style = MaterialTheme.typography.bodyMedium, color = P.muted)
            }
        }
        Spacer(Modifier.height(26.dp))

        AnimatedContent(
            step, label = "step",
            transitionSpec = { (slideInHorizontally { it / 3 } + fadeIn()) togetherWith (slideOutHorizontally { -it / 3 } + fadeOut()) },
        ) { s ->
            Column {
                when (s) {
                    Step.LOGIN, Step.REGISTER -> {
                        Segmented(listOf(S.login, S.createAccount), if (s == Step.LOGIN) 0 else 1) {
                            step = if (it == 0) Step.LOGIN else Step.REGISTER; err = null
                        }
                        Spacer(Modifier.height(18.dp))
                        EmailField(email) { email = it; err = null }
                        Spacer(Modifier.height(10.dp))
                        PasswordField(password, { password = it; err = null }, S.password,
                            imeAction = if (s == Step.LOGIN) ImeAction.Done else ImeAction.Next,
                            onDone = { if (s == Step.LOGIN && email.isNotBlank() && password.isNotBlank()) run("login", creds()) },
                            supporting = if (s == Step.REGISTER) S.passwordRule else null)
                        if (s == Step.REGISTER) {
                            Spacer(Modifier.height(4.dp))
                            PasswordField(confirm, { confirm = it; err = null }, S.confirmPassword, imeAction = ImeAction.Done)
                        }
                        Spacer(Modifier.height(18.dp))
                        PrimaryButton(if (s == Step.LOGIN) S.login else S.createAccount, busy, email.isNotBlank() && password.isNotBlank()) {
                            if (s == Step.REGISTER) {
                                if (password.length < 8) { err = S.cloudError("WEAK_PASSWORD", 0); return@PrimaryButton }
                                if (password != confirm) { err = S.passwordsDontMatch; return@PrimaryButton }
                                run("register", creds())
                            } else run("login", creds())
                        }
                        if (s == Step.LOGIN) {
                            TextButton(onClick = { step = Step.FORGOT; err = null }, modifier = Modifier.align(Alignment.CenterHorizontally)) {
                                Text(S.forgotPassword, color = P.accent)
                            }
                        }
                    }
                    Step.VERIFY, Step.TWOFA -> {
                        Text(S.codeSentTo(sentTo), style = MaterialTheme.typography.bodyLarge, color = P.muted)
                        Spacer(Modifier.height(18.dp))
                        Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.Center) {
                            CodeField(code, { code = it; err = null }) {
                                run(if (s == Step.VERIFY) "verify" else "login2fa", JSONObject().put("email", email).put("code", code))
                            }
                        }
                        Spacer(Modifier.height(20.dp))
                        PrimaryButton(S.continueBtn, busy, code.length == 6) {
                            run(if (s == Step.VERIFY) "verify" else "login2fa", JSONObject().put("email", email).put("code", code))
                        }
                        Spacer(Modifier.height(6.dp))
                        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                            TextButton(onClick = { step = Step.LOGIN; err = null }) { Text(S.back, color = P.muted) }
                            TextButton(enabled = cooldown == 0 && !busy, onClick = {
                                run("resend", JSONObject().put("email", email).put("purpose", if (s == Step.VERIFY) "verify" else "login"))
                            }) { Text(if (cooldown > 0) S.resendIn(cooldown) else S.resend, color = if (cooldown > 0) P.faint else P.accent) }
                        }
                    }
                    Step.FORGOT -> {
                        EmailField(email) { email = it; err = null }
                        Spacer(Modifier.height(18.dp))
                        PrimaryButton(S.sendCode, busy, email.isNotBlank()) { run("forgot", JSONObject().put("email", email)) }
                        TextButton(onClick = { step = Step.LOGIN; err = null }, modifier = Modifier.align(Alignment.CenterHorizontally)) { Text(S.back, color = P.muted) }
                    }
                    Step.RESET -> {
                        Text(S.codeSentTo(sentTo), style = MaterialTheme.typography.bodyLarge, color = P.muted)
                        Spacer(Modifier.height(18.dp))
                        Box(Modifier.fillMaxWidth(), contentAlignment = Alignment.Center) { CodeField(code, { code = it; err = null }) }
                        Spacer(Modifier.height(16.dp))
                        PasswordField(password, { password = it; err = null }, S.newPassword, supporting = S.passwordRule)
                        Spacer(Modifier.height(4.dp))
                        PasswordField(confirm, { confirm = it; err = null }, S.confirmPassword, imeAction = ImeAction.Done)
                        Spacer(Modifier.height(18.dp))
                        PrimaryButton(S.resetPassword, busy, code.length == 6 && password.isNotBlank()) {
                            if (password.length < 8) { err = S.cloudError("WEAK_PASSWORD", 0); return@PrimaryButton }
                            if (password != confirm) { err = S.passwordsDontMatch; return@PrimaryButton }
                            run("reset", JSONObject().put("email", email).put("code", code).put("password", password))
                        }
                        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                            TextButton(onClick = { step = Step.LOGIN; err = null }) { Text(S.back, color = P.muted) }
                            TextButton(enabled = cooldown == 0 && !busy, onClick = { run("resend", JSONObject().put("email", email).put("purpose", "reset")) }) {
                                Text(if (cooldown > 0) S.resendIn(cooldown) else S.resend, color = if (cooldown > 0) P.faint else P.accent)
                            }
                        }
                    }
                }
            }
        }
        if (err != null) {
            Spacer(Modifier.height(12.dp))
            Text(
                err!!, color = P.danger, style = MaterialTheme.typography.bodyMedium,
                modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(10.dp)).background(P.danger.copy(alpha = 0.08f)).padding(12.dp),
            )
        }
        Spacer(Modifier.height(32.dp))
    }
}

/* ---------------------------------------------------------------- profile */

@Composable
private fun ProfileView(a: Actions) {
    val scope = rememberCoroutineScope()
    val p = Cloud.profile
    val email = p?.email ?: Prefs.accountEmail
    var dialog by remember { mutableStateOf<String?>(null) }   // "backup" | "password" | "delete" | "signout"
    var busy by remember { mutableStateOf(false) }

    LaunchedEffect(Unit) {
        try { Cloud.updateProfile(Profile.from(Cloud.call("me", authed = true).getJSONObject("profile"))) }
        catch (e: CloudException) { if (e.code == "SIGNED_OUT") Cloud.signOut() }
    }

    fun settings(body: JSONObject, action: String = "settings") {
        busy = true
        scope.launch {
            try {
                val o = Cloud.call(action, body, authed = true)
                o.optJSONObject("profile")?.let { Cloud.updateProfile(Profile.from(it)) }
                if (o.has("token")) Cloud.acceptSession(o)
            } catch (e: CloudException) { a.toast(e.userMessage()) } finally { busy = false }
        }
    }

    Column(Modifier.fillMaxSize().verticalScroll(rememberScrollState()).navigationBarsPadding().padding(16.dp)) {
        // identity card
        Panel {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Avatar(email, 56.dp)
                Spacer(Modifier.width(14.dp))
                Column(Modifier.weight(1f)) {
                    Text(email, style = MaterialTheme.typography.titleMedium, color = P.text, maxLines = 1)
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        if (p?.verified == true) {
                            Icon(Icons.Rounded.Verified, null, tint = P.accent, modifier = Modifier.size(16.dp))
                            Spacer(Modifier.width(4.dp))
                            Text(S.verified, style = MaterialTheme.typography.labelMedium, color = P.accent)
                            Spacer(Modifier.width(10.dp))
                        }
                        if (p != null && p.created > 0) {
                            val d = Instant.ofEpochMilli(p.created).atZone(ZoneId.systemDefault()).toLocalDate()
                            Text(S.memberSince(dateMedium(d)), style = MaterialTheme.typography.labelMedium, color = P.muted)
                        }
                    }
                }
            }
        }
        Spacer(Modifier.height(18.dp))

        // sync card
        SectionLabel(S.cloudSync)
        Panel {
            Row(verticalAlignment = Alignment.CenterVertically) {
                val icon = when { Cloud.syncing -> Icons.Outlined.CloudSync; Cloud.syncError != null -> Icons.Outlined.CloudOff; else -> Icons.Outlined.CloudDone }
                Box(Modifier.size(42.dp).clip(RoundedCornerShape(12.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
                    Icon(icon, null, tint = if (Cloud.syncError != null) P.danger else P.accent)
                }
                Spacer(Modifier.width(12.dp))
                Column(Modifier.weight(1f)) {
                    Text(
                        when { Cloud.syncing -> S.syncingNow; Prefs.lastSync > 0 -> S.syncedAt(relTime(Prefs.lastSync)); else -> S.neverSynced },
                        style = MaterialTheme.typography.bodyLarge, color = P.text,
                    )
                    Text(Cloud.syncError ?: S.entries(Store.expenses.size), style = MaterialTheme.typography.bodyMedium, color = if (Cloud.syncError != null) P.danger else P.muted)
                }
            }
            Spacer(Modifier.height(14.dp))
            OutlinedButton(
                onClick = { scope.launch { Cloud.syncNow() } }, enabled = !Cloud.syncing,
                shape = RoundedCornerShape(12.dp), modifier = Modifier.fillMaxWidth(),
            ) { Text(S.syncNow, color = P.accent) }
        }
        Spacer(Modifier.height(18.dp))

        // security
        SectionLabel(S.security)
        Panel(padding = 0.dp) {
            Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) {
                    Text(S.twoStep, style = MaterialTheme.typography.bodyLarge, color = P.text)
                    Text(if (p?.mail == false) S.twoStepNeedsMail else S.twoStepDesc, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                }
                Spacer(Modifier.width(12.dp))
                Switch(
                    checked = p?.twofa == true, enabled = p?.mail == true && !busy,
                    onCheckedChange = { settings(JSONObject().put("twofa", it)) },
                    colors = SwitchDefaults.colors(checkedTrackColor = P.accent, checkedThumbColor = MaterialTheme.colorScheme.onPrimary),
                )
            }
            Divider(16.dp)
            Row(
                Modifier.fillMaxWidth().clickable(enabled = p?.mail == true) { if (p?.backupEmail == null) dialog = "backup" }
                    .padding(horizontal = 16.dp, vertical = 14.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Column(Modifier.weight(1f)) {
                    Text(S.backupEmail, style = MaterialTheme.typography.bodyLarge, color = P.text)
                    Text(p?.backupEmail ?: S.backupEmailDesc, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                }
                if (p?.backupEmail != null) TextButton(onClick = { settings(JSONObject(), "backupRemove") }) { Text(S.remove, color = P.danger) }
                else Text(S.addBackupEmail, style = MaterialTheme.typography.labelLarge, color = if (p?.mail == true) P.accent else P.faint)
            }
            Divider(16.dp)
            SettingsLink(S.changePassword) { dialog = "password" }
            Divider(16.dp)
            SettingsLink(S.signOutOthers) {
                busy = true
                scope.launch {
                    try { Cloud.acceptSession(Cloud.call("logoutAll", authed = true)); a.toast(S.signedOutOthers) }
                    catch (e: CloudException) { a.toast(e.userMessage()) } finally { busy = false }
                }
            }
        }
        Spacer(Modifier.height(18.dp))
        OutlinedButton(onClick = { dialog = "signout" }, shape = RoundedCornerShape(12.dp), modifier = Modifier.fillMaxWidth().height(50.dp)) {
            Text(S.signOut, color = P.text)
        }
        TextButton(onClick = { dialog = "delete" }, modifier = Modifier.align(Alignment.CenterHorizontally)) { Text(S.deleteAccount, color = P.danger) }
        Spacer(Modifier.height(24.dp))
    }

    when (dialog) {
        "signout" -> ConfirmDialog(S.signOut, S.signOutBody, S.signOut, onConfirm = { Cloud.signOut() }, onDismiss = { dialog = null })
        "backup" -> BackupEmailDialog(onDone = { prof -> Cloud.updateProfile(prof); dialog = null; a.toast(S.saved) }, onDismiss = { dialog = null })
        "password" -> ChangePasswordDialog(onDone = { dialog = null; a.toast(S.passwordChanged) }, onDismiss = { dialog = null })
        "delete" -> DeleteAccountDialog(onDone = { dialog = null; Cloud.signOut(); a.toast(S.accountDeleted) }, onDismiss = { dialog = null })
    }
}

@Composable
fun SettingsLink(title: String, color: androidx.compose.ui.graphics.Color = P.text, onClick: () -> Unit) {
    Row(Modifier.fillMaxWidth().clickable(onClick = onClick).padding(horizontal = 16.dp, vertical = 15.dp), verticalAlignment = Alignment.CenterVertically) {
        Text(title, style = MaterialTheme.typography.bodyLarge, color = color, modifier = Modifier.weight(1f))
        Icon(Icons.Filled.ChevronRight, null, tint = P.faint, modifier = Modifier.size(20.dp))
    }
}

fun relTime(ms: Long): String {
    val dt = Instant.ofEpochMilli(ms).atZone(ZoneId.systemDefault())
    val d = dt.toLocalDate()
    return (if (d == java.time.LocalDate.now()) S.today else dateShort(d)) + ", " + clock(dt.toLocalTime())
}

@Composable
private fun BackupEmailDialog(onDone: (Profile) -> Unit, onDismiss: () -> Unit) {
    val scope = rememberCoroutineScope()
    var email by remember { mutableStateOf("") }
    var code by remember { mutableStateOf("") }
    var sent by remember { mutableStateOf<String?>(null) }
    var busy by remember { mutableStateOf(false) }
    var err by remember { mutableStateOf<String?>(null) }
    AlertDialog(
        onDismissRequest = { if (!busy) onDismiss() }, containerColor = P.card,
        title = { Text(S.addBackupEmail) },
        text = {
            Column {
                if (sent == null) {
                    Text(S.backupEmailDesc, color = P.muted); Spacer(Modifier.height(12.dp))
                    EmailField(email) { email = it; err = null }
                } else {
                    Text(S.codeSentTo(sent!!), color = P.muted); Spacer(Modifier.height(12.dp))
                    CodeField(code, { code = it; err = null })
                }
                if (err != null) { Spacer(Modifier.height(8.dp)); Text(err!!, color = P.danger) }
            }
        },
        confirmButton = {
            TextButton(enabled = !busy && (if (sent == null) email.isNotBlank() else code.length == 6), onClick = {
                busy = true; err = null
                scope.launch {
                    try {
                        if (sent == null) {
                            val o = Cloud.call("backupEmail", JSONObject().put("email", email), authed = true)
                            sent = o.optJSONArray("sentTo")?.optString(0) ?: email
                        } else {
                            val o = Cloud.call("backupVerify", JSONObject().put("code", code), authed = true)
                            onDone(Profile.from(o.getJSONObject("profile")))
                        }
                    } catch (e: CloudException) { err = e.userMessage() } finally { busy = false }
                }
            }) { Text(if (sent == null) S.sendCode else S.continueBtn) }
        },
        dismissButton = { TextButton(enabled = !busy, onClick = onDismiss) { Text(S.cancel) } },
    )
}

@Composable
private fun ChangePasswordDialog(onDone: () -> Unit, onDismiss: () -> Unit) {
    val scope = rememberCoroutineScope()
    var old by remember { mutableStateOf("") }
    var new by remember { mutableStateOf("") }
    var confirm by remember { mutableStateOf("") }
    var busy by remember { mutableStateOf(false) }
    var err by remember { mutableStateOf<String?>(null) }
    AlertDialog(
        onDismissRequest = { if (!busy) onDismiss() }, containerColor = P.card,
        title = { Text(S.changePassword) },
        text = {
            Column {
                PasswordField(old, { old = it; err = null }, S.currentPassword)
                Spacer(Modifier.height(6.dp))
                PasswordField(new, { new = it; err = null }, S.newPassword, supporting = S.passwordRule)
                PasswordField(confirm, { confirm = it; err = null }, S.confirmPassword, imeAction = ImeAction.Done)
                if (err != null) { Spacer(Modifier.height(8.dp)); Text(err!!, color = P.danger) }
            }
        },
        confirmButton = {
            TextButton(enabled = !busy && old.isNotBlank() && new.isNotBlank(), onClick = {
                if (new.length < 8) { err = S.cloudError("WEAK_PASSWORD", 0); return@TextButton }
                if (new != confirm) { err = S.passwordsDontMatch; return@TextButton }
                busy = true; err = null
                scope.launch {
                    try { Cloud.acceptSession(Cloud.call("changePassword", JSONObject().put("old", old).put("password", new), authed = true)); onDone() }
                    catch (e: CloudException) { err = e.userMessage() } finally { busy = false }
                }
            }) { Text(S.save) }
        },
        dismissButton = { TextButton(enabled = !busy, onClick = onDismiss) { Text(S.cancel) } },
    )
}

@Composable
private fun DeleteAccountDialog(onDone: () -> Unit, onDismiss: () -> Unit) {
    val scope = rememberCoroutineScope()
    var pw by remember { mutableStateOf("") }
    var busy by remember { mutableStateOf(false) }
    var err by remember { mutableStateOf<String?>(null) }
    AlertDialog(
        onDismissRequest = { if (!busy) onDismiss() }, containerColor = P.card,
        title = { Text(S.deleteAccount) },
        text = {
            Column {
                Text(S.deleteAccountBody, color = P.muted); Spacer(Modifier.height(12.dp))
                PasswordField(pw, { pw = it; err = null }, S.password, imeAction = ImeAction.Done)
                if (err != null) { Spacer(Modifier.height(8.dp)); Text(err!!, color = P.danger) }
            }
        },
        confirmButton = {
            TextButton(enabled = !busy && pw.isNotBlank(), onClick = {
                busy = true; err = null
                scope.launch {
                    try { Cloud.call("deleteAccount", JSONObject().put("password", pw), authed = true); onDone() }
                    catch (e: CloudException) { err = e.userMessage() } finally { busy = false }
                }
            }) { Text(S.deleteAccount, color = P.danger) }
        },
        dismissButton = { TextButton(enabled = !busy, onClick = onDismiss) { Text(S.cancel) } },
    )
}

/** Round initial badge for the signed-in email. */
@Composable
fun Avatar(email: String, size: androidx.compose.ui.unit.Dp) {
    Box(Modifier.size(size).clip(CircleShape).background(P.accent), contentAlignment = Alignment.Center) {
        Text(
            (email.firstOrNull { it.isLetterOrDigit() } ?: '?').uppercaseChar().toString(),
            color = MaterialTheme.colorScheme.onPrimary, fontWeight = FontWeight.SemiBold,
            fontSize = (size.value * 0.42f).sp, textAlign = TextAlign.Center,
        )
    }
}
