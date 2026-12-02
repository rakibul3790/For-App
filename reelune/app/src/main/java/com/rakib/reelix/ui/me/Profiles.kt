package com.rakib.reelix.ui.me

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Edit
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.RadioButton
import androidx.compose.material3.RadioButtonDefaults
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.input.PasswordVisualTransformation
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.rakib.reelix.data.Profile
import com.rakib.reelix.ui.theme.AccentInk
import com.rakib.reelix.ui.theme.Accent
import com.rakib.reelix.ui.theme.Accent2
import com.rakib.reelix.ui.theme.Gold
import com.rakib.reelix.ui.theme.Line
import com.rakib.reelix.ui.theme.Surface1
import com.rakib.reelix.ui.theme.TextDim
import com.rakib.reelix.ui.theme.TextMain
import kotlin.random.Random

private val profileBrushes = listOf(
    listOf(Color(0xFFC9973A), Color(0xFFC9973A)),
    listOf(Color(0xFF4F7C6B), Color(0xFF4F7C6B)),
    listOf(Color(0xFF8A5A44), Color(0xFF8A5A44)),
    listOf(Color(0xFF5E6A8C), Color(0xFF5E6A8C)),
    listOf(Color(0xFF7A5C86), Color(0xFF7A5C86)),
    listOf(Color(0xFF3F7A86), Color(0xFF3F7A86)),
)

@Composable
fun ProfileAvatar(p: Profile, size: Dp, selected: Boolean = false) {
    Box(
        Modifier
            .size(size)
            .clip(CircleShape)
            .background(Brush.linearGradient(profileBrushes[p.color.mod(profileBrushes.size)]))
            .then(if (selected) Modifier.border(3.dp, Color.White, CircleShape) else Modifier),
        contentAlignment = Alignment.Center,
    ) {
        Text(
            p.name.trim().firstOrNull()?.uppercase() ?: "?",
            color = Color.White,
            fontSize = (size.value * 0.42f).sp,
            fontWeight = FontWeight.Bold,
        )
        if (p.kids) {
            Text(
                "KIDS",
                color = Color.White,
                fontSize = 8.sp,
                fontWeight = FontWeight.Black,
                modifier = Modifier
                    .align(Alignment.BottomCenter)
                    .padding(bottom = (size.value * 0.08f).dp)
                    .clip(RoundedCornerShape(4.dp))
                    .background(Color.Black.copy(alpha = 0.45f))
                    .padding(horizontal = 4.dp),
            )
        }
    }
}

/** "Who's watching?": every profile, the active one ringed, plus a button to add one. */
@Composable
fun ProfileStrip(
    profiles: List<Profile>,
    active: Profile,
    canEdit: Boolean,
    onPick: (Profile) -> Unit,
    onEdit: (Profile) -> Unit,
    onAdd: () -> Unit,
) {
    LazyRow(
        horizontalArrangement = Arrangement.spacedBy(14.dp),
    ) {
        items(profiles, key = { it.id }) { p ->
            Column(
                Modifier
                    .width(70.dp)
                    .clip(RoundedCornerShape(12.dp))
                    .clickable { if (p.id == active.id && canEdit) onEdit(p) else onPick(p) },
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Box {
                    ProfileAvatar(p, 60.dp, selected = p.id == active.id)
                    if (p.id == active.id && canEdit) {
                        Box(
                            Modifier
                                .align(Alignment.BottomEnd)
                                .size(20.dp)
                                .clip(CircleShape)
                                .background(Surface1),
                            contentAlignment = Alignment.Center,
                        ) { Icon(Icons.Filled.Edit, "Edit", tint = TextMain, modifier = Modifier.size(12.dp)) }
                    }
                }
                Spacer(Modifier.height(6.dp))
                Text(
                    p.name,
                    color = if (p.id == active.id) TextMain else TextDim,
                    style = MaterialTheme.typography.labelMedium,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis,
                )
            }
        }
        if (canEdit && profiles.size < 6) {
            item(key = "add") {
                Column(
                    Modifier
                        .width(70.dp)
                        .clip(RoundedCornerShape(12.dp))
                        .clickable(onClick = onAdd),
                    horizontalAlignment = Alignment.CenterHorizontally,
                ) {
                    Box(
                        Modifier
                            .size(60.dp)
                            .clip(CircleShape)
                            .border(1.5.dp, Line, CircleShape),
                        contentAlignment = Alignment.Center,
                    ) { Icon(Icons.Filled.Add, "Add profile", tint = TextDim) }
                    Spacer(Modifier.height(6.dp))
                    Text("Add", color = TextDim, style = MaterialTheme.typography.labelMedium)
                }
            }
        }
    }
}

private val fieldColors
    @Composable get() = OutlinedTextFieldDefaults.colors(
        focusedBorderColor = Accent,
        unfocusedBorderColor = Line,
        focusedLabelColor = Accent,
        cursorColor = Accent,
        focusedTextColor = TextMain,
        unfocusedTextColor = TextMain,
    )

/** Add or edit a profile: name, color and Kids mode. */
@Composable
fun ProfileDialog(
    existing: Profile?,
    onSave: (Profile) -> Unit,
    onDelete: (Profile) -> Unit,
    onDismiss: () -> Unit,
) {
    var name by remember { mutableStateOf(existing?.name.orEmpty()) }
    var color by remember { mutableIntStateOf(existing?.color ?: Random.nextInt(profileBrushes.size)) }
    var kids by remember { mutableStateOf(existing?.kids ?: false) }
    var pin by remember { mutableStateOf(existing?.pin.orEmpty()) }
    val isMain = existing?.id == Profile.MAIN
    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = Surface1,
        title = { Text(if (existing == null) "New profile" else "Edit profile", color = TextMain) },
        text = {
            Column {
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    profileBrushes.indices.forEach { i ->
                        Box(
                            Modifier
                                .size(32.dp)
                                .clip(CircleShape)
                                .background(Brush.linearGradient(profileBrushes[i]))
                                .clickable { color = i },
                            contentAlignment = Alignment.Center,
                        ) { if (i == color) Icon(Icons.Filled.Check, null, tint = Color.White, modifier = Modifier.size(18.dp)) }
                    }
                }
                Spacer(Modifier.height(14.dp))
                OutlinedTextField(
                    value = name,
                    onValueChange = { name = it.take(20) },
                    label = { Text("Name") },
                    singleLine = true,
                    colors = fieldColors,
                    modifier = Modifier.fillMaxWidth(),
                )
                if (!kids) {
                    Spacer(Modifier.height(12.dp))
                    OutlinedTextField(
                        value = pin,
                        onValueChange = { pin = it.filter(Char::isDigit).take(4) },
                        label = { Text("Lock with a 4-digit PIN (optional)") },
                        singleLine = true,
                        visualTransformation = PasswordVisualTransformation(),
                        keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.NumberPassword),
                        supportingText = { Text("Asked before anyone switches to this profile.", color = TextDim) },
                        colors = fieldColors,
                        modifier = Modifier.fillMaxWidth(),
                    )
                }
                if (!isMain) {
                    Spacer(Modifier.height(12.dp))
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            Text("Kids profile", color = TextMain, style = MaterialTheme.typography.bodyLarge)
                            Text("Shows only kid-friendly cartoons and nature videos.", color = TextDim, style = MaterialTheme.typography.labelSmall)
                        }
                        Switch(
                            checked = kids,
                            onCheckedChange = { kids = it },
                            colors = SwitchDefaults.colors(checkedTrackColor = Accent),
                        )
                    }
                }
            }
        },
        confirmButton = {
            val pinOk = pin.isEmpty() || pin.length == 4
            TextButton(
                enabled = name.isNotBlank() && pinOk,
                onClick = {
                    val id = existing?.id ?: "p${System.currentTimeMillis()}"
                    val isKids = kids && !isMain
                    onSave(Profile(id, name.trim(), color, isKids, pin = if (isKids) "" else pin))
                },
            ) { Text("Save", color = if (name.isNotBlank() && pinOk) AccentInk else TextDim) }
        },
        dismissButton = {
            Row {
                if (existing != null && !isMain) {
                    TextButton(onClick = { onDelete(existing) }) { Text("Delete", color = Color(0xFFFF6B6B)) }
                }
                TextButton(onClick = onDismiss) { Text("Cancel", color = TextDim) }
            }
        },
    )
}

/**
 * Asked before leaving a Kids profile or opening settings from it:
 * the grown-up's PIN if one is set, otherwise a sum a small child can't do.
 */
@Composable
fun KidsGateDialog(pin: String, onPassed: () -> Unit, onDismiss: () -> Unit) {
    val a = remember { Random.nextInt(12, 30) }
    val b = remember { Random.nextInt(6, 15) }
    var answer by remember { mutableStateOf("") }
    var wrong by remember { mutableStateOf(false) }
    val usePin = pin.length == 4
    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = Surface1,
        title = { Text("Grown-ups only", color = TextMain) },
        text = {
            Column {
                Text(
                    if (usePin) "Enter the 4-digit PIN to leave Kids mode." else "To leave Kids mode, answer: what is $a + $b?",
                    color = TextDim,
                    style = MaterialTheme.typography.bodyMedium,
                )
                Spacer(Modifier.height(12.dp))
                OutlinedTextField(
                    value = answer,
                    onValueChange = { answer = it.filter(Char::isDigit).take(4); wrong = false },
                    singleLine = true,
                    isError = wrong,
                    visualTransformation = if (usePin) PasswordVisualTransformation() else androidx.compose.ui.text.input.VisualTransformation.None,
                    keyboardOptions = KeyboardOptions(keyboardType = if (usePin) KeyboardType.NumberPassword else KeyboardType.Number),
                    colors = fieldColors,
                    modifier = Modifier.fillMaxWidth(),
                )
                if (wrong) Text("That's not right. Try again.", color = Color(0xFFFF6B6B), style = MaterialTheme.typography.labelSmall)
            }
        },
        confirmButton = {
            TextButton(onClick = {
                val ok = if (usePin) answer == pin else answer.toIntOrNull() == a + b
                if (ok) onPassed() else {
                    wrong = true
                    answer = ""
                }
            }) { Text("OK", color = AccentInk) }
        },
        dismissButton = { TextButton(onClick = onDismiss) { Text("Cancel", color = TextDim) } },
    )
}

/** Asked before switching to a profile that has its own PIN. */
@Composable
fun ProfilePinDialog(profile: Profile, onPassed: () -> Unit, onDismiss: () -> Unit) {
    var answer by remember { mutableStateOf("") }
    var wrong by remember { mutableStateOf(false) }
    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = Surface1,
        title = { Text("${profile.name} is locked", color = TextMain) },
        text = {
            Column {
                Text("Enter this profile's 4-digit PIN.", color = TextDim, style = MaterialTheme.typography.bodyMedium)
                Spacer(Modifier.height(12.dp))
                OutlinedTextField(
                    value = answer,
                    onValueChange = { v ->
                        answer = v.filter(Char::isDigit).take(4)
                        wrong = false
                        if (answer.length == 4 && answer == profile.pin) onPassed()
                    },
                    singleLine = true,
                    isError = wrong,
                    visualTransformation = PasswordVisualTransformation(),
                    keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.NumberPassword),
                    colors = fieldColors,
                    modifier = Modifier.fillMaxWidth(),
                )
                if (wrong) Text("Wrong PIN. Try again.", color = Color(0xFFFF6B6B), style = MaterialTheme.typography.labelSmall)
            }
        },
        confirmButton = {
            TextButton(onClick = {
                if (answer == profile.pin) onPassed() else {
                    wrong = true
                    answer = ""
                }
            }) { Text("OK", color = AccentInk) }
        },
        dismissButton = { TextButton(onClick = onDismiss) { Text("Cancel", color = TextDim) } },
    )
}

/** Dark, light, or follow the phone. */
@Composable
fun ThemeDialog(mode: String, onPick: (String) -> Unit, onDismiss: () -> Unit) {
    val options = listOf("dark" to "Dark", "light" to "Light", "system" to "Same as phone")
    AlertDialog(
        onDismissRequest = onDismiss,
        containerColor = Surface1,
        title = { Text("Theme", color = TextMain) },
        text = {
            Column {
                options.forEach { (value, label) ->
                    Row(
                        Modifier
                            .fillMaxWidth()
                            .clip(RoundedCornerShape(10.dp))
                            .clickable { onPick(value) }
                            .padding(vertical = 4.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        RadioButton(selected = mode == value, onClick = { onPick(value) }, colors = RadioButtonDefaults.colors(selectedColor = Accent))
                        Text(label, color = TextMain, style = MaterialTheme.typography.bodyLarge)
                    }
                }
            }
        },
        confirmButton = { TextButton(onClick = onDismiss) { Text("Done", color = AccentInk) } },
    )
}

fun themeLabel(mode: String) = when (mode) {
    "light" -> "Light"
    "system" -> "Same as phone"
    else -> "Dark"
}
