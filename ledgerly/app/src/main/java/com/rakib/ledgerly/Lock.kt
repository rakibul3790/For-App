@file:OptIn(ExperimentalMaterial3Api::class)

package com.rakib.ledgerly

import android.content.Context
import android.os.Build
import androidx.biometric.BiometricManager
import androidx.biometric.BiometricManager.Authenticators.BIOMETRIC_WEAK
import androidx.biometric.BiometricManager.Authenticators.DEVICE_CREDENTIAL
import androidx.biometric.BiometricPrompt
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.AnimationVector1D
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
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
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.outlined.Backspace
import androidx.compose.material.icons.outlined.Fingerprint
import androidx.compose.material.icons.outlined.Lock
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.RadioButton
import androidx.compose.material3.RadioButtonDefaults
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.content.ContextCompat
import androidx.fragment.app.FragmentActivity
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import org.json.JSONObject
import kotlin.math.roundToInt

/* ---------------------------------------------------------------- state */

object AppLock {
    var locked by mutableStateOf(false)
    private var stoppedAt = 0L
    /** True while one of our own system screens (file picker, browser…) is open. */
    var external = false

    fun onColdStart() { locked = Prefs.lockType != "none" }
    fun onStop() { stoppedAt = System.currentTimeMillis() }
    /** Translucent system screens (permission popups) only pause us; clear the flag when we're back. */
    fun onResume() { external = false }
    fun onStart() {
        if (external) { external = false; return }
        if (Prefs.lockType != "none" && stoppedAt != 0L && System.currentTimeMillis() - stoppedAt > 30_000) locked = true
    }
}

private val bioAuthenticators: Int
    get() = if (Build.VERSION.SDK_INT >= 30) BIOMETRIC_WEAK or DEVICE_CREDENTIAL else BIOMETRIC_WEAK

fun biometricAvailable(ctx: Context): Boolean =
    BiometricManager.from(ctx).canAuthenticate(BIOMETRIC_WEAK) == BiometricManager.BIOMETRIC_SUCCESS

fun askBiometric(ctx: Context, title: String, onOk: () -> Unit, onFail: (String?) -> Unit = {}) {
    val activity = ctx as? FragmentActivity ?: run { onFail(null); return }
    val prompt = BiometricPrompt(activity, ContextCompat.getMainExecutor(activity), object : BiometricPrompt.AuthenticationCallback() {
        override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) = onOk()
        override fun onAuthenticationError(errorCode: Int, errString: CharSequence) = onFail(errString.toString())
    })
    val info = BiometricPrompt.PromptInfo.Builder().setTitle(title).setAllowedAuthenticators(bioAuthenticators)
    if (Build.VERSION.SDK_INT < 30) info.setNegativeButtonText(S.cancel)
    try { prompt.authenticate(info.build()) } catch (e: Exception) { onFail(e.message) }
}

/* ---------------------------------------------------------------- PIN pad */

@Composable
fun PinDots(count: Int, filled: Int, error: Boolean) {
    Row(horizontalArrangement = Arrangement.spacedBy(14.dp)) {
        repeat(count) { i ->
            val on = i < filled
            val s by animateFloatAsState(if (on) 1f else 0.75f, spring(dampingRatio = Spring.DampingRatioMediumBouncy), label = "dot")
            Box(
                Modifier.size(14.dp).scale(s).clip(CircleShape)
                    .background(if (error) P.danger else if (on) P.accent else Color0)
                    .border(1.5.dp, if (error) P.danger else if (on) P.accent else P.faint, CircleShape),
            )
        }
    }
}

private val Color0 = androidx.compose.ui.graphics.Color.Transparent

@Composable
private fun PadKey(label: String?, icon: androidx.compose.ui.graphics.vector.ImageVector? = null, onClick: () -> Unit) {
    val src = remember { MutableInteractionSource() }
    val pressed by src.collectIsPressedAsState()
    val s by animateFloatAsState(if (pressed) 0.9f else 1f, label = "key")
    Box(
        Modifier.size(76.dp).scale(s).clip(CircleShape).background(if (pressed) P.line else P.card)
            .clickable(interactionSource = src, indication = null, onClick = onClick),
        contentAlignment = Alignment.Center,
    ) {
        if (icon != null) Icon(icon, null, tint = P.text, modifier = Modifier.size(26.dp))
        else if (label != null) Text(label, fontSize = 28.sp, color = P.text, fontWeight = FontWeight.Medium)
    }
}

@Composable
fun PinPad(onDigit: (Char) -> Unit, onBack: () -> Unit, extra: (@Composable () -> Unit)? = null) {
    Column(verticalArrangement = Arrangement.spacedBy(14.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        listOf("123", "456", "789").forEach { row ->
            Row(horizontalArrangement = Arrangement.spacedBy(22.dp)) {
                row.forEach { c -> PadKey(digits(c.toString())) { onDigit(c) } }
            }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(22.dp), verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.size(76.dp), contentAlignment = Alignment.Center) { extra?.invoke() }
            PadKey(digits("0")) { onDigit('0') }
            PadKey(null, Icons.AutoMirrored.Outlined.Backspace, onBack)
        }
    }
}

/** Horizontal shake used on a wrong PIN. */
@Composable
fun rememberShake(): Animatable<Float, AnimationVector1D> = remember { Animatable(0f) }

suspend fun Animatable<Float, AnimationVector1D>.shake() {
    for (x in listOf(18f, -16f, 12f, -8f, 4f, 0f)) animateTo(x, tween(45))
}

/* ---------------------------------------------------------------- lock screen */

@Composable
fun LockScreen(onUnlocked: () -> Unit, toast: (String) -> Unit) {
    val ctx = LocalContext.current
    val scope = rememberCoroutineScope()
    val type = Prefs.lockType
    var entry by remember { mutableStateOf("") }
    var error by remember { mutableStateOf(false) }
    var waitUntil by remember { mutableLongStateOf(Prefs.lockUntil) }
    var now by remember { mutableLongStateOf(System.currentTimeMillis()) }
    var forgot by remember { mutableStateOf(false) }
    val shake = rememberShake()

    LaunchedEffect(waitUntil) { while (System.currentTimeMillis() < waitUntil) { now = System.currentTimeMillis(); delay(250) }; now = System.currentTimeMillis() }
    val waiting = now < waitUntil

    fun success() { Prefs.lockFails = 0; Prefs.lockUntil = 0L; onUnlocked() }
    fun fail() {
        error = true
        val f = Prefs.lockFails + 1
        Prefs.lockFails = f
        if (f >= 5) {
            val until = System.currentTimeMillis() + 30_000L * (1 shl (f - 5).coerceAtMost(4))
            Prefs.lockUntil = until; waitUntil = until
        }
        scope.launch { shake.shake(); delay(400); error = false; entry = "" }
    }
    fun check(secret: String) { if (Prefs.checkLockSecret(secret)) success() else fail() }

    LaunchedEffect(Unit) { if (type == "biometric") askBiometric(ctx, S.unlockTitle, ::success) }

    Column(
        Modifier.fillMaxSize().background(P.bg).statusBarsPadding().navigationBarsPadding().imePadding().verticalScroll(rememberScrollState()),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Spacer(Modifier.height(56.dp))
        LogoMark(56.dp)
        Spacer(Modifier.height(18.dp))
        Text("Ledgerly", style = MaterialTheme.typography.headlineSmall, color = P.text)
        Spacer(Modifier.height(6.dp))
        Text(
            when { waiting -> S.lockWait(((waitUntil - now) / 1000 + 1).toInt()); error -> S.wrongPin
                type == "pin" -> S.enterPin; type == "password" -> S.enterLockPassword; else -> S.unlockTitle },
            style = MaterialTheme.typography.bodyLarge, color = if (error) P.danger else P.muted,
        )
        Spacer(Modifier.height(30.dp))
        Box(Modifier.offset { IntOffset(shake.value.roundToInt(), 0) }) {
            when (type) {
                "pin" -> PinDots(6, entry.length, error)
                "password" -> OutlinedTextField(
                    value = entry, onValueChange = { if (!waiting) entry = it.take(64) },
                    singleLine = true, visualTransformation = PasswordVisualTransformation(),
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password, imeAction = ImeAction.Done),
                    keyboardActions = KeyboardActions(onDone = { if (entry.isNotEmpty() && !waiting) check(entry) }),
                    isError = error, colors = fieldColors(), modifier = Modifier.padding(horizontal = 40.dp).fillMaxWidth(),
                )
                else -> Icon(Icons.Outlined.Fingerprint, null, tint = P.accent, modifier = Modifier.size(64.dp))
            }
        }
        Spacer(Modifier.height(34.dp))
        when (type) {
            "pin" -> PinPad(
                onDigit = { c ->
                    if (!waiting && !error && entry.length < 6) {
                        entry += c
                        if (entry.length == 6) check(entry)
                    }
                },
                onBack = { if (entry.isNotEmpty()) entry = entry.dropLast(1) },
            )
            "password" -> Button(
                onClick = { if (entry.isNotEmpty() && !waiting) check(entry) }, enabled = !waiting,
                shape = RoundedCornerShape(14.dp), modifier = Modifier.padding(horizontal = 40.dp).fillMaxWidth().height(52.dp),
            ) { Text(S.unlock, style = MaterialTheme.typography.titleMedium) }
            else -> Button(
                onClick = { askBiometric(ctx, S.unlockTitle, ::success) },
                shape = RoundedCornerShape(14.dp), modifier = Modifier.padding(horizontal = 40.dp).fillMaxWidth().height(52.dp),
            ) { Text(S.unlock, style = MaterialTheme.typography.titleMedium) }
        }
        Spacer(Modifier.height(16.dp))
        TextButton(onClick = { forgot = true }) { Text(S.forgotPin, color = P.accent) }
        Spacer(Modifier.height(24.dp))
    }

    if (forgot) ForgotLockDialog(onDone = { forgot = false; Prefs.setLock("none", null); toast(S.lockRemoved); onUnlocked() }, onDismiss = { forgot = false })
}

/** Removes the app lock with an emailed code (signed in), or by erasing local data (no account). */
@Composable
fun ForgotLockDialog(onDone: () -> Unit, onDismiss: () -> Unit) {
    val scope = rememberCoroutineScope()
    var sentTo by remember { mutableStateOf<String?>(null) }
    var code by remember { mutableStateOf("") }
    var busy by remember { mutableStateOf(false) }
    var err by remember { mutableStateOf<String?>(null) }
    var confirmErase by remember { mutableStateOf(false) }

    fun send() {
        busy = true; err = null
        scope.launch {
            try {
                val r = Cloud.call("lockCode", authed = true)
                val arr = r.optJSONArray("sentTo")
                sentTo = (0 until (arr?.length() ?: 0)).joinToString(", ") { arr!!.optString(it) }
            } catch (e: CloudException) { err = e.userMessage() } finally { busy = false }
        }
    }

    AlertDialog(
        onDismissRequest = { if (!busy) onDismiss() },
        containerColor = P.card,
        title = { Text(S.forgotLockTitle) },
        text = {
            Column {
                if (!Prefs.signedIn) {
                    Text(S.forgotLockNoAccount, color = P.muted)
                } else if (sentTo == null) {
                    Text(S.forgotLockSignedIn, color = P.muted)
                } else {
                    Text(S.codeSentTo(sentTo!!), color = P.muted)
                    Spacer(Modifier.height(14.dp))
                    CodeField(code, { code = it; err = null })
                }
                if (err != null) { Spacer(Modifier.height(8.dp)); Text(err!!, color = P.danger, style = MaterialTheme.typography.bodyMedium) }
                if (busy) { Spacer(Modifier.height(10.dp)); CircularProgressIndicator(color = P.accent, strokeWidth = 2.dp, modifier = Modifier.size(20.dp)) }
            }
        },
        confirmButton = {
            when {
                !Prefs.signedIn -> TextButton(onClick = { confirmErase = true }) { Text(S.eraseAndUnlock, color = P.danger) }
                sentTo == null -> TextButton(enabled = !busy, onClick = { send() }) { Text(S.sendCode) }
                else -> TextButton(enabled = !busy && code.length == 6, onClick = {
                    busy = true; err = null
                    scope.launch {
                        try { Cloud.call("lockVerify", JSONObject().put("code", code), authed = true); onDone() }
                        catch (e: CloudException) { err = e.userMessage() } finally { busy = false }
                    }
                }) { Text(S.continueBtn) }
            }
        },
        dismissButton = { TextButton(enabled = !busy, onClick = onDismiss) { Text(S.cancel) } },
    )

    if (confirmErase) {
        ConfirmDialog(S.eraseAndUnlock, S.deleteAllBody, S.eraseAndUnlock, onConfirm = { Store.clear(); onDone() }, onDismiss = { confirmErase = false })
    }
}

/* ---------------------------------------------------------------- privacy screen */

@Composable
fun PrivacyScreen(a: Actions) {
    val ctx = LocalContext.current
    var setup by remember { mutableStateOf<String?>(null) }        // "pin" | "password" while choosing a new secret
    var verifyThen by remember { mutableStateOf<(() -> Unit)?>(null) }

    /** Changing or removing an existing lock first asks for the current one. */
    fun guarded(action: () -> Unit) {
        when (Prefs.lockType) {
            "none" -> action()
            "biometric" -> askBiometric(ctx, S.verifyCurrentLock, action)
            else -> verifyThen = action
        }
    }

    fun choose(type: String) {
        if (type == Prefs.lockType && type != "pin" && type != "password") return
        when (type) {
            "none" -> guarded { Prefs.setLock("none", null); a.toast(S.lockRemoved) }
            "biometric" -> {
                if (!biometricAvailable(ctx)) { a.toast(S.biometricUnavailable); return }
                guarded { askBiometric(ctx, S.lockBiometric, { Prefs.setLock("biometric", null); a.toast(S.lockSet) }) }
            }
            else -> guarded { setup = type }
        }
    }

    androidx.compose.foundation.layout.Column(Modifier.fillMaxSize()) {
        SubTopBar(S.privacy, a.back)
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).navigationBarsPadding().padding(16.dp)) {
            SectionLabel(S.appLock)
            Panel(padding = 0.dp) {
                listOf(
                    Triple("none", S.lockNone, null),
                    Triple("pin", S.lockPin, null),
                    Triple("password", S.lockPassword, null),
                    Triple("biometric", S.lockBiometric, S.lockBiometricDesc),
                ).forEachIndexed { i, (key, title, desc) ->
                    if (i > 0) Divider(56.dp)
                    Row(
                        Modifier.fillMaxWidth().clickable { choose(key) }.padding(horizontal = 12.dp, vertical = 10.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        RadioButton(selected = Prefs.lockType == key, onClick = { choose(key) }, colors = RadioButtonDefaults.colors(selectedColor = P.accent))
                        Spacer(Modifier.width(4.dp))
                        Column(Modifier.weight(1f)) {
                            Text(title, style = MaterialTheme.typography.bodyLarge, color = P.text)
                            if (desc != null) Text(desc, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                        }
                    }
                }
            }
            Spacer(Modifier.height(8.dp))
            Text(S.lockAfter, style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.padding(horizontal = 4.dp))
            if (!Prefs.signedIn) {
                Spacer(Modifier.height(6.dp))
                Text(S.lockNeedsAccountHint, style = MaterialTheme.typography.bodyMedium, color = P.accent, modifier = Modifier.padding(horizontal = 4.dp))
            }
            Spacer(Modifier.height(22.dp))
            SectionLabel(S.privacy)
            Panel(padding = 0.dp) {
                Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                    Column(Modifier.weight(1f)) {
                        Text(S.blockScreenshots, style = MaterialTheme.typography.bodyLarge, color = P.text)
                        Text(S.blockScreenshotsDesc, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                    }
                    Spacer(Modifier.width(12.dp))
                    Switch(
                        checked = Prefs.secureScreen, onCheckedChange = { Prefs.updateSecureScreen(it) },
                        colors = SwitchDefaults.colors(checkedTrackColor = P.accent, checkedThumbColor = MaterialTheme.colorScheme.onPrimary),
                    )
                }
            }
        }
    }

    setup?.let { type -> LockSetupDialog(type, onDone = { secret -> Prefs.setLock(type, secret); setup = null; a.toast(S.lockSet) }, onDismiss = { setup = null }) }
    verifyThen?.let { action -> VerifyLockDialog(onOk = { verifyThen = null; action() }, onDismiss = { verifyThen = null }) }
}

/** Choose a PIN or password, entered twice. */
@Composable
fun LockSetupDialog(type: String, onDone: (String) -> Unit, onDismiss: () -> Unit) {
    var first by remember { mutableStateOf<String?>(null) }
    var entry by remember { mutableStateOf("") }
    var error by remember { mutableStateOf<String?>(null) }
    val shake = rememberShake()
    val scope = rememberCoroutineScope()

    fun submit(v: String) {
        if (first == null) { first = v; entry = ""; error = null }
        else if (first == v) onDone(v)
        else { error = S.pinsDontMatch; first = null; entry = ""; scope.launch { shake.shake() } }
    }

    androidx.compose.ui.window.Dialog(onDismissRequest = onDismiss, properties = androidx.compose.ui.window.DialogProperties(usePlatformDefaultWidth = false)) {
        Column(
            Modifier.padding(20.dp).fillMaxWidth().clip(RoundedCornerShape(24.dp)).background(P.bg).padding(vertical = 24.dp, horizontal = 16.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            Icon(Icons.Outlined.Lock, null, tint = P.accent, modifier = Modifier.size(32.dp))
            Spacer(Modifier.height(10.dp))
            Text(
                if (type == "pin") (if (first == null) S.setPin else S.confirmPin) else (if (first == null) S.setLockPassword else S.confirmLockPassword),
                style = MaterialTheme.typography.titleMedium, color = P.text, textAlign = TextAlign.Center,
            )
            if (error != null) { Spacer(Modifier.height(4.dp)); Text(error!!, color = P.danger, style = MaterialTheme.typography.bodyMedium) }
            Spacer(Modifier.height(20.dp))
            Box(Modifier.offset { IntOffset(shake.value.roundToInt(), 0) }) {
                if (type == "pin") PinDots(6, entry.length, false)
                else OutlinedTextField(
                    value = entry, onValueChange = { entry = it.take(64) }, singleLine = true,
                    visualTransformation = PasswordVisualTransformation(),
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password, imeAction = ImeAction.Done),
                    keyboardActions = KeyboardActions(onDone = { if (entry.length >= 6 && entry.any { it.isLetter() }) submit(entry) }),
                    supportingText = { Text(S.setLockPassword, color = P.muted) },
                    colors = fieldColors(), modifier = Modifier.fillMaxWidth(),
                )
            }
            Spacer(Modifier.height(20.dp))
            if (type == "pin") {
                PinPad(
                    onDigit = { c -> if (entry.length < 6) { entry += c; if (entry.length == 6) { val v = entry; scope.launch { delay(120); submit(v) } } } },
                    onBack = { if (entry.isNotEmpty()) entry = entry.dropLast(1) },
                )
            } else {
                Button(
                    onClick = { submit(entry) }, enabled = entry.length >= 6 && entry.any { it.isLetter() },
                    shape = RoundedCornerShape(12.dp), modifier = Modifier.fillMaxWidth().height(50.dp),
                ) { Text(S.continueBtn) }
            }
            Spacer(Modifier.height(8.dp))
            TextButton(onClick = onDismiss) { Text(S.cancel, color = P.muted) }
        }
    }
}

/** Asks for the current PIN/password before changing the lock. */
@Composable
fun VerifyLockDialog(onOk: () -> Unit, onDismiss: () -> Unit) {
    var entry by remember { mutableStateOf("") }
    var error by remember { mutableStateOf(false) }
    var forgot by remember { mutableStateOf(false) }
    val shake = rememberShake()
    val scope = rememberCoroutineScope()
    val pin = Prefs.lockType == "pin"
    fun check(v: String) {
        if (Prefs.checkLockSecret(v)) onOk() else { error = true; scope.launch { shake.shake(); delay(300); error = false; entry = "" } }
    }
    androidx.compose.ui.window.Dialog(onDismissRequest = onDismiss, properties = androidx.compose.ui.window.DialogProperties(usePlatformDefaultWidth = false)) {
        Column(
            Modifier.padding(20.dp).fillMaxWidth().clip(RoundedCornerShape(24.dp)).background(P.bg).padding(vertical = 24.dp, horizontal = 16.dp),
            horizontalAlignment = Alignment.CenterHorizontally,
        ) {
            Text(S.verifyCurrentLock, style = MaterialTheme.typography.titleMedium, color = if (error) P.danger else P.text, textAlign = TextAlign.Center)
            Spacer(Modifier.height(20.dp))
            Box(Modifier.offset { IntOffset(shake.value.roundToInt(), 0) }) {
                if (pin) PinDots(6, entry.length, error)
                else OutlinedTextField(
                    value = entry, onValueChange = { entry = it.take(64) }, singleLine = true,
                    visualTransformation = PasswordVisualTransformation(),
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password, imeAction = ImeAction.Done),
                    keyboardActions = KeyboardActions(onDone = { check(entry) }),
                    isError = error, colors = fieldColors(), modifier = Modifier.fillMaxWidth(),
                )
            }
            Spacer(Modifier.height(20.dp))
            if (pin) PinPad(onDigit = { c -> if (entry.length < 6 && !error) { entry += c; if (entry.length == 6) check(entry) } }, onBack = { if (entry.isNotEmpty()) entry = entry.dropLast(1) })
            else Button(onClick = { check(entry) }, shape = RoundedCornerShape(12.dp), modifier = Modifier.fillMaxWidth().height(50.dp)) { Text(S.continueBtn) }
            Spacer(Modifier.height(8.dp))
            Row {
                TextButton(onClick = { forgot = true }) { Text(S.forgotPin, color = P.accent) }
                TextButton(onClick = onDismiss) { Text(S.cancel, color = P.muted) }
            }
        }
    }
    if (forgot) ForgotLockDialog(onDone = { forgot = false; Prefs.setLock("none", null); onOk() }, onDismiss = { forgot = false })
}
