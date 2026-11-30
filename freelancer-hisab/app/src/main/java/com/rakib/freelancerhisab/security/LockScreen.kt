package com.rakib.freelancerhisab.security

import androidx.biometric.BiometricManager
import androidx.biometric.BiometricPrompt
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.systemBarsPadding
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Face
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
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
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.core.content.ContextCompat
import androidx.fragment.app.FragmentActivity
import com.rakib.freelancerhisab.R
import com.rakib.freelancerhisab.ui.components.AppLogo
import com.rakib.freelancerhisab.ui.components.PinPad
import com.rakib.freelancerhisab.ui.components.PrimaryButton
import com.rakib.freelancerhisab.ui.theme.hc
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlin.math.roundToInt

/** Full-screen lock shown on launch and when coming back from the background. */
@Composable
fun LockScreen(onUnlocked: () -> Unit) {
    val c = hc
    val context = LocalContext.current
    val sec = remember { SecurityManager.get(context) }
    val type = sec.lockType
    val isBio = type == LockType.BIOMETRIC || type == LockType.FACE
    var input by remember { mutableStateOf("") }
    var error by remember { mutableStateOf<String?>(null) }
    var fails by remember { mutableIntStateOf(0) }
    var lockedUntil by remember { mutableLongStateOf(0L) }
    var showBackup by remember { mutableStateOf(!isBio) }
    val shake = remember { Animatable(0f) }
    val enter = remember { Animatable(0f) }
    val scope = rememberCoroutineScope()
    val wrongMsg = stringResource(if (type == LockType.PASSWORD) R.string.wrong_password else R.string.wrong_pin)
    val waitMsg = stringResource(R.string.too_many_tries)
    LaunchedEffect(Unit) { enter.animateTo(1f, spring(dampingRatio = 0.8f, stiffness = Spring.StiffnessLow)) }

    fun attempt(value: String) {
        if (System.currentTimeMillis() < lockedUntil) { error = waitMsg; input = ""; return }
        if (sec.verify(value)) {
            onUnlocked()
        } else {
            fails++
            input = ""
            error = wrongMsg
            if (fails >= 5) { lockedUntil = System.currentTimeMillis() + 30_000; fails = 0; error = waitMsg }
            scope.launch { for (x in listOf(18f, -16f, 12f, -8f, 4f, 0f)) shake.animateTo(x, spring(stiffness = 4000f)) }
        }
    }

    val bioTitle = stringResource(if (type == LockType.FACE) R.string.unlock_face else R.string.unlock_fingerprint)
    val bioNeg = stringResource(R.string.use_backup_pin)
    fun launchBiometric() {
        val activity = context as? FragmentActivity ?: return
        val prompt = BiometricPrompt(
            activity, ContextCompat.getMainExecutor(context),
            object : BiometricPrompt.AuthenticationCallback() {
                override fun onAuthenticationSucceeded(result: BiometricPrompt.AuthenticationResult) = onUnlocked()
                override fun onAuthenticationError(errorCode: Int, errString: CharSequence) { showBackup = true }
            }
        )
        val auth = if (type == LockType.FACE) BiometricManager.Authenticators.BIOMETRIC_WEAK else BiometricManager.Authenticators.BIOMETRIC_STRONG
        try {
            prompt.authenticate(
                BiometricPrompt.PromptInfo.Builder().setTitle(bioTitle).setNegativeButtonText(bioNeg).setAllowedAuthenticators(auth).build()
            )
        } catch (_: Exception) {
            showBackup = true
        }
    }

    LaunchedEffect(Unit) { if (isBio) { delay(300); launchBiometric() } }

    Box(Modifier.fillMaxSize().background(c.bg).systemBarsPadding(), contentAlignment = Alignment.Center) {
        Column(
            Modifier.fillMaxWidth().padding(28.dp).graphicsLayer {
                alpha = enter.value.coerceIn(0f, 1f); translationY = (1f - enter.value) * 60f
            },
            horizontalAlignment = Alignment.CenterHorizontally
        ) {
            AppLogo(size = 68.dp)
            Spacer(Modifier.height(18.dp))
            Text(stringResource(R.string.app_name), style = MaterialTheme.typography.headlineSmall, color = c.ink)
            Spacer(Modifier.height(6.dp))
            Text(
                stringResource(
                    when {
                        type == LockType.PASSWORD -> R.string.enter_password
                        isBio && !showBackup -> R.string.verify_to_open
                        isBio -> R.string.enter_backup_pin
                        else -> R.string.enter_pin
                    }
                ),
                style = MaterialTheme.typography.bodyMedium, color = c.muted
            )
            Spacer(Modifier.height(30.dp))

            if (isBio && !showBackup) {
                Box(Modifier.size(96.dp).clip(RoundedCornerShape(32.dp)).background(c.accentSoft), contentAlignment = Alignment.Center) {
                    Icon(if (type == LockType.FACE) Icons.Filled.Face else Icons.Filled.Lock, null, tint = c.accent, modifier = Modifier.size(42.dp))
                }
                Spacer(Modifier.height(26.dp))
                PrimaryButton(bioTitle, Modifier.fillMaxWidth()) { launchBiometric() }
                TextButton(onClick = { showBackup = true }) { Text(bioNeg, color = c.accent) }
            } else if (type == LockType.PASSWORD) {
                OutlinedTextField(
                    value = input, onValueChange = { input = it; error = null },
                    singleLine = true, label = { Text(stringResource(R.string.password)) },
                    visualTransformation = PasswordVisualTransformation(), shape = RoundedCornerShape(16.dp),
                    colors = OutlinedTextFieldDefaults.colors(unfocusedBorderColor = c.line, focusedBorderColor = c.accent),
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Password),
                    modifier = Modifier.fillMaxWidth().offset { IntOffset(shake.value.roundToInt(), 0) }
                )
                Spacer(Modifier.height(16.dp))
                PrimaryButton(stringResource(R.string.unlock), Modifier.fillMaxWidth()) { if (input.isNotEmpty()) attempt(input) }
            } else {
                Row(Modifier.offset { IntOffset(shake.value.roundToInt(), 0) }, horizontalArrangement = Arrangement.spacedBy(16.dp)) {
                    repeat(6) { i ->
                        val filled = i < input.length
                        val s by animateDpAsState(if (filled) 14.dp else 11.dp, spring(dampingRatio = 0.5f), label = "dot")
                        Box(Modifier.size(14.dp), contentAlignment = Alignment.Center) {
                            Box(Modifier.size(s).clip(CircleShape).background(if (filled) c.accent else c.line))
                        }
                    }
                }
                Spacer(Modifier.height(34.dp))
                PinPad(
                    onDigit = { d ->
                        if (input.length < 6) {
                            input += d; error = null
                            if (input.length == 6) attempt(input)
                        }
                    },
                    onDelete = { input = input.dropLast(1) },
                    extra = if (isBio) ({ launchBiometric() }) else null
                )
            }
            error?.let {
                Spacer(Modifier.height(16.dp))
                Text(it, color = MaterialTheme.colorScheme.error, style = MaterialTheme.typography.bodyMedium)
            }
        }
    }
}
