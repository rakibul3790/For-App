package com.rakib.reelix.ui.settings

import com.rakib.reelix.ui.me.themeLabel
import com.rakib.reelix.ui.me.ThemeDialog
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.foundation.background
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
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.KeyboardArrowRight
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.HorizontalDivider
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.input.VisualTransformation
import androidx.compose.ui.unit.dp
import androidx.lifecycle.compose.collectAsStateWithLifecycle
import com.rakib.reelix.SL
import com.rakib.reelix.data.friendly
import com.rakib.reelix.ui.Nav
import com.rakib.reelix.ui.common.BackTopBar
import com.rakib.reelix.ui.common.openLink
import com.rakib.reelix.ui.common.toast
import com.rakib.reelix.ui.me.AboutDialog
import com.rakib.reelix.ui.theme.AccentInk
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Bg
import com.rakib.reelix.ui.theme.Good
import com.rakib.reelix.ui.theme.Line
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import kotlinx.coroutines.launch

private sealed interface KeyStatus {
    data object Idle : KeyStatus
    data object Testing : KeyStatus
    data object Ok : KeyStatus
    data class Failed(val message: String) : KeyStatus
}

@Composable
fun SettingsScreen(nav: Nav) {
    val context = LocalContext.current
    val focus = LocalFocusManager.current
    val scope = rememberCoroutineScope()
    val savedKey by SL.prefs.apiKey.collectAsStateWithLifecycle("")
    val savedName by SL.prefs.displayName.collectAsStateWithLifecycle("")
    val dataSaver by SL.prefs.dataSaver.collectAsStateWithLifecycle(false)
    val wifiOnly by SL.prefs.wifiOnly.collectAsStateWithLifecycle(false)

    var keyInput by remember { mutableStateOf("") }
    var keyLoaded by remember { mutableStateOf(false) }
    var showKey by remember { mutableStateOf(false) }
    var status by remember { mutableStateOf<KeyStatus>(KeyStatus.Idle) }
    var nameInput by remember { mutableStateOf("") }
    var nameLoaded by remember { mutableStateOf(false) }
    var confirm by remember { mutableStateOf<Confirm?>(null) }
    var showAbout by remember { mutableStateOf(false) }
    val themeMode by SL.prefs.themeMode.collectAsStateWithLifecycle("dark")
    val kidsPin by SL.prefs.kidsPin.collectAsStateWithLifecycle("")
    var showTheme by remember { mutableStateOf(false) }
    var showPin by remember { mutableStateOf(false) }

    // Fill the fields once with what's saved.
    LaunchedEffect(savedKey) {
        if (!keyLoaded && savedKey.isNotBlank()) {
            keyInput = savedKey
            keyLoaded = true
        }
    }
    LaunchedEffect(savedName) {
        if (!nameLoaded && savedName.isNotBlank()) {
            nameInput = savedName
            nameLoaded = true
        }
    }

    val fieldColors = OutlinedTextFieldDefaults.colors(
        focusedBorderColor = Accent,
        unfocusedBorderColor = Line,
        focusedLabelColor = Accent,
        unfocusedLabelColor = TextDim,
        cursorColor = Accent,
        focusedTextColor = TextMain,
        unfocusedTextColor = TextMain,
    )

    fun saveKey() {
        val key = keyInput.trim()
        if (key.isEmpty()) {
            status = KeyStatus.Failed("Paste your key first.")
            return
        }
        focus.clearFocus()
        status = KeyStatus.Testing
        scope.launch {
            status = try {
                SL.api.testKey(key)
                SL.prefs.setApiKey(key)
                keyLoaded = true
                KeyStatus.Ok
            } catch (e: Exception) {
                KeyStatus.Failed(e.friendly())
            }
        }
    }

    Column(
        Modifier
            .fillMaxSize()
            .background(Bg),
    ) {
        BackTopBar("Settings", onBack = nav::back)
        Column(
            Modifier
                .fillMaxSize()
                .verticalScroll(rememberScrollState())
                .imePadding()
                .navigationBarsPadding()
                .padding(horizontal = 16.dp),
        ) {
            // ---------- TMDB key ----------
            if (com.rakib.reelix.data.Remote.features.tmdb) {
            GroupTitle("TMDB API key")
            Card {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    val ok = savedKey.isNotBlank()
                    Box(
                        Modifier
                            .size(10.dp)
                            .clip(CircleShape)
                            .background(if (ok) Good else Accent),
                    )
                    Spacer(Modifier.width(8.dp))
                    Text(
                        if (ok) "Key saved. Movies and shows will load." else "No key yet. Movies and shows need one.",
                        color = TextMain,
                        style = MaterialTheme.typography.bodyMedium,
                    )
                }
                Spacer(Modifier.height(12.dp))
                Text("How to get a free key", color = TextMain, style = MaterialTheme.typography.titleSmall)
                Spacer(Modifier.height(6.dp))
                listOf(
                    "Create a free account on themoviedb.org and sign in.",
                    "Open Settings, then API, and request a Developer key.",
                    "Copy the \"API Key\" (or the \"API Read Access Token\") and paste it below.",
                ).forEachIndexed { i, step ->
                    Row(Modifier.padding(vertical = 3.dp)) {
                        Text("${i + 1}.", color = Accent, style = MaterialTheme.typography.bodySmall, fontWeight = FontWeight.Bold, modifier = Modifier.width(18.dp))
                        Text(step, color = TextDim, style = MaterialTheme.typography.bodySmall)
                    }
                }
                Spacer(Modifier.height(8.dp))
                OutlinedButton(
                    onClick = { context.openLink("https://www.themoviedb.org/settings/api") },
                    shape = RoundedCornerShape(10.dp),
                    modifier = Modifier.fillMaxWidth(),
                ) { Text("Open TMDB API page", color = TextMain) }
                Spacer(Modifier.height(14.dp))
                OutlinedTextField(
                    value = keyInput,
                    onValueChange = {
                        keyInput = it
                        status = KeyStatus.Idle
                    },
                    label = { Text("API key or Read Access Token") },
                    singleLine = true,
                    visualTransformation = if (showKey) VisualTransformation.None else PasswordVisualTransformation(),
                    keyboardOptions = KeyboardOptions(autoCorrectEnabled = false, imeAction = ImeAction.Done),
                    keyboardActions = KeyboardActions(onDone = { saveKey() }),
                    trailingIcon = {
                        TextButton(onClick = { showKey = !showKey }) {
                            Text(if (showKey) "Hide" else "Show", color = TextDim)
                        }
                    },
                    colors = fieldColors,
                    modifier = Modifier.fillMaxWidth(),
                )
                Spacer(Modifier.height(8.dp))
                when (val s = status) {
                    KeyStatus.Idle -> Unit
                    KeyStatus.Testing -> Row(verticalAlignment = Alignment.CenterVertically) {
                        CircularProgressIndicator(color = Accent, strokeWidth = 2.dp, modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(8.dp))
                        Text("Checking your key...", color = TextDim, style = MaterialTheme.typography.bodySmall)
                    }
                    KeyStatus.Ok -> Row(verticalAlignment = Alignment.CenterVertically) {
                        Icon(Icons.Filled.CheckCircle, null, tint = Good, modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(6.dp))
                        Text("It works! Your key is saved.", color = Good, style = MaterialTheme.typography.bodySmall)
                    }
                    is KeyStatus.Failed -> Text(s.message, color = Accent, style = MaterialTheme.typography.bodySmall)
                }
                Spacer(Modifier.height(8.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    Button(
                        onClick = { saveKey() },
                        enabled = status != KeyStatus.Testing,
                        colors = ButtonDefaults.buttonColors(containerColor = Accent),
                        shape = RoundedCornerShape(10.dp),
                        modifier = Modifier.weight(1f),
                    ) { Text("Save & test") }
                    if (savedKey.isNotBlank()) {
                        OutlinedButton(
                            onClick = { confirm = Confirm.RemoveKey },
                            shape = RoundedCornerShape(10.dp),
                            modifier = Modifier.weight(1f),
                        ) { Text("Remove key", color = TextMain) }
                    }
                }
                Spacer(Modifier.height(10.dp))
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(Icons.Filled.Lock, null, tint = TextDim, modifier = Modifier.size(14.dp))
                    Spacer(Modifier.width(6.dp))
                    Text("Your key is stored only on this phone.", color = TextDim, style = MaterialTheme.typography.labelSmall)
                }
            }

            }

            // ---------- profile ----------
            GroupTitle("Profile")
            Card {
                OutlinedTextField(
                    value = nameInput,
                    onValueChange = { nameInput = it.take(30) },
                    label = { Text("Display name") },
                    placeholder = { Text("Guest", color = TextDim) },
                    singleLine = true,
                    keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.Words, imeAction = ImeAction.Done),
                    keyboardActions = KeyboardActions(onDone = {
                        focus.clearFocus()
                        scope.launch { SL.prefs.setDisplayName(nameInput) }
                        context.toast("Name saved")
                    }),
                    colors = fieldColors,
                    modifier = Modifier.fillMaxWidth(),
                )
                Spacer(Modifier.height(8.dp))
                Button(
                    onClick = {
                        focus.clearFocus()
                        scope.launch { SL.prefs.setDisplayName(nameInput) }
                        context.toast("Name saved")
                    },
                    enabled = nameInput.trim() != savedName,
                    colors = ButtonDefaults.buttonColors(containerColor = Accent),
                    shape = RoundedCornerShape(10.dp),
                    modifier = Modifier.fillMaxWidth(),
                ) { Text("Save name") }
            }

            // ---------- playback & data ----------
            GroupTitle("Data")
            Card(padding = 0) {
                Row(
                    Modifier
                        .fillMaxWidth()
                        .clickable { scope.launch { SL.prefs.setDataSaver(!dataSaver) } }
                        .padding(horizontal = 14.dp, vertical = 10.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Column(Modifier.weight(1f)) {
                        Text("Data saver", color = TextMain, style = MaterialTheme.typography.bodyLarge)
                        Text("Loads smaller posters and pictures on mobile data.", color = TextDim, style = MaterialTheme.typography.labelSmall)
                    }
                    Switch(
                        checked = dataSaver,
                        onCheckedChange = { v -> scope.launch { SL.prefs.setDataSaver(v) } },
                        colors = SwitchDefaults.colors(checkedTrackColor = Accent, checkedThumbColor = TextMain),
                    )
                }
                HorizontalDivider(color = Line, thickness = 0.5.dp)
                Row(
                    Modifier
                        .fillMaxWidth()
                        .clickable { scope.launch { SL.prefs.setWifiOnly(!wifiOnly) } }
                        .padding(horizontal = 14.dp, vertical = 10.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Column(Modifier.weight(1f)) {
                        Text("Download on Wi-Fi only", color = TextMain, style = MaterialTheme.typography.bodyLarge)
                        Text("Downloads wait for Wi-Fi instead of using mobile data.", color = TextDim, style = MaterialTheme.typography.labelSmall)
                    }
                    Switch(
                        checked = wifiOnly,
                        onCheckedChange = { v -> scope.launch { SL.prefs.setWifiOnly(v) } },
                        colors = SwitchDefaults.colors(checkedTrackColor = Accent, checkedThumbColor = TextMain),
                    )
                }
                HorizontalDivider(color = Line, thickness = 0.5.dp)
                ActionRow("Clear watch history", "Removes Continue Watching and watched items") { confirm = Confirm.History }
                HorizontalDivider(color = Line, thickness = 0.5.dp)
                ActionRow("Clear recently viewed", "Removes titles you opened") { confirm = Confirm.Viewed }
                HorizontalDivider(color = Line, thickness = 0.5.dp)
                ActionRow("Clear search history", "Removes your recent searches") { confirm = Confirm.Searches }
            }

            // ---------- look & family ----------
            GroupTitle("Look & family")
            Card(padding = 0) {
                ActionRow("Theme", themeLabel(themeMode)) { showTheme = true }
                HorizontalDivider(color = Line, thickness = 0.5.dp)
                ActionRow(
                    "Kids mode PIN",
                    if (kidsPin.length == 4) "PIN is set. Asked when leaving a Kids profile." else "Not set. A simple sum is asked instead.",
                ) { showPin = true }
            }

            // ---------- about ----------
            GroupTitle("About")
            Card(padding = 0) {
                ActionRow("About Reelune", "Version 2.0") { showAbout = true }
                HorizontalDivider(color = Line, thickness = 0.5.dp)
                ActionRow("TMDB", "Visit themoviedb.org") { context.openLink("https://www.themoviedb.org") }
            }
            Spacer(Modifier.height(12.dp))
            Text(
                "This product uses the TMDB API but is not endorsed or certified by TMDB.",
                color = TextDim,
                style = MaterialTheme.typography.labelSmall,
                modifier = Modifier.padding(horizontal = 4.dp),
            )
            Spacer(Modifier.height(28.dp))
        }
    }

    confirm?.let { c ->
        AlertDialog(
            onDismissRequest = { confirm = null },
            containerColor = Surface1,
            title = { Text(c.title, color = TextMain) },
            text = { Text(c.message, color = TextDim) },
            confirmButton = {
                TextButton(onClick = {
                    scope.launch {
                        when (c) {
                            Confirm.RemoveKey -> {
                                SL.prefs.setApiKey("")
                                keyInput = ""
                                keyLoaded = false
                                status = KeyStatus.Idle
                            }
                            Confirm.History -> SL.prefs.clearHistory()
                            Confirm.Viewed -> SL.prefs.clearViewed()
                            Confirm.Searches -> SL.prefs.clearSearches()
                        }
                        context.toast(c.done)
                    }
                    confirm = null
                }) { Text(c.action, color = AccentInk) }
            },
            dismissButton = { TextButton(onClick = { confirm = null }) { Text("Cancel", color = TextDim) } },
        )
    }

    if (showAbout) AboutDialog { showAbout = false }

    if (showTheme) {
        ThemeDialog(themeMode, onPick = { m -> scope.launch { SL.prefs.setThemeMode(m) } }, onDismiss = { showTheme = false })
    }

    if (showPin) {
        var pin by remember { mutableStateOf("") }
        AlertDialog(
            onDismissRequest = { showPin = false },
            containerColor = Surface1,
            title = { Text("Kids mode PIN", color = TextMain) },
            text = {
                Column {
                    Text("Pick 4 digits. They're asked before leaving a Kids profile or opening Settings from it.", color = TextDim, style = MaterialTheme.typography.bodySmall)
                    Spacer(Modifier.height(10.dp))
                    OutlinedTextField(
                        value = pin,
                        onValueChange = { pin = it.filter(Char::isDigit).take(4) },
                        singleLine = true,
                        label = { Text("New PIN") },
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.NumberPassword),
                        visualTransformation = PasswordVisualTransformation(),
                        colors = fieldColors,
                        modifier = Modifier.fillMaxWidth(),
                    )
                }
            },
            confirmButton = {
                TextButton(enabled = pin.length == 4, onClick = {
                    scope.launch { SL.prefs.setKidsPin(pin) }
                    context.toast("PIN saved")
                    showPin = false
                }) { Text("Save", color = if (pin.length == 4) Accent else TextDim) }
            },
            dismissButton = {
                Row {
                    if (kidsPin.isNotEmpty()) {
                        TextButton(onClick = {
                            scope.launch { SL.prefs.setKidsPin("") }
                            showPin = false
                        }) { Text("Remove PIN", color = TextDim) }
                    }
                    TextButton(onClick = { showPin = false }) { Text("Cancel", color = TextDim) }
                }
            },
        )
    }
}

private enum class Confirm(val title: String, val message: String, val action: String, val done: String) {
    RemoveKey("Remove TMDB key?", "Movies and shows won't load until you add a key again.", "Remove", "Key removed"),
    History("Clear watch history?", "Continue Watching and your watched list will be emptied.", "Clear", "Watch history cleared"),
    Viewed("Clear recently viewed?", "Titles you opened will be removed from the list.", "Clear", "Recently viewed cleared"),
    Searches("Clear search history?", "Your recent searches will be removed.", "Clear", "Search history cleared"),
}

@Composable
private fun GroupTitle(text: String) {
    Text(
        text.uppercase(),
        color = TextDim,
        style = MaterialTheme.typography.labelMedium,
        fontWeight = FontWeight.Bold,
        modifier = Modifier.padding(start = 4.dp, top = 22.dp, bottom = 8.dp),
    )
}

@Composable
private fun Card(padding: Int = 14, content: @Composable () -> Unit) {
    Column(
        Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .background(Surface1)
            .padding(padding.dp),
    ) { content() }
}

@Composable
private fun ActionRow(title: String, subtitle: String, onClick: () -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .clickable(onClick = onClick)
            .padding(horizontal = 14.dp, vertical = 13.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column(Modifier.weight(1f)) {
            Text(title, color = TextMain, style = MaterialTheme.typography.bodyLarge)
            Text(subtitle, color = TextDim, style = MaterialTheme.typography.labelSmall)
        }
        Icon(Icons.AutoMirrored.Filled.KeyboardArrowRight, null, tint = TextDim)
    }
}

