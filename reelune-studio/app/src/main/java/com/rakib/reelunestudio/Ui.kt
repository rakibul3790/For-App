@file:OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class)

package com.rakib.reelunestudio

import android.app.Activity
import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.content.res.Configuration
import android.net.Uri
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.aspectRatio
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Clear
import androidx.compose.material.icons.filled.KeyboardArrowRight
import androidx.compose.material.icons.filled.Search
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.FilterChip
import androidx.compose.material3.FilterChipDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.SideEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.graphics.vector.addPathNodes
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalView
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.core.view.WindowCompat
import coil.compose.AsyncImage

// ---------------- Colours: one set for dark, one for light ----------------

data class Palette(
    val bg: Color,
    val card: Color,
    val cardHi: Color,
    val line: Color,
    val accent: Color,
    val accent2: Color,
    val ink: Color,
    val text: Color,
    val dim: Color,
    val danger: Color,
    val good: Color,
    val light: Boolean,
)

private val DarkPalette = Palette(
    bg = Color(0xFF0A0B14),
    card = Color(0xFF141523),
    cardHi = Color(0xFF1E2034),
    line = Color(0xFF2A2C45),
    accent = Color(0xFFF5B83D),
    accent2 = Color(0xFFFF7A59),
    ink = Color(0xFF1A1300),
    text = Color(0xFFF3F3F8),
    dim = Color(0xFF9A9BB6),
    danger = Color(0xFFFF6B6B),
    good = Color(0xFF4FD394),
    light = false,
)

private val LightPalette = Palette(
    bg = Color(0xFFF4F5FA),
    card = Color(0xFFFFFFFF),
    cardHi = Color(0xFFECEEF6),
    line = Color(0xFFDFE2EE),
    accent = Color(0xFFE09A12),
    accent2 = Color(0xFFF2613F),
    ink = Color(0xFF1A1300),
    text = Color(0xFF14152A),
    dim = Color(0xFF666882),
    danger = Color(0xFFD93B3B),
    good = Color(0xFF1E9E62),
    light = true,
)

/** Studio's own light or dark mode. "system" follows the phone. Saved on the phone. */
object Look {
    private var prefs: SharedPreferences? = null
    var mode by mutableStateOf("system")
        private set
    var systemDark by mutableStateOf(true)

    fun init(context: Context) {
        prefs = context.getSharedPreferences("studio_ui", Context.MODE_PRIVATE)
        mode = prefs?.getString("theme", "system") ?: "system"
        systemDark = (context.resources.configuration.uiMode and Configuration.UI_MODE_NIGHT_MASK) == Configuration.UI_MODE_NIGHT_YES
    }

    fun set(m: String) {
        mode = m
        prefs?.edit()?.putString("theme", m)?.apply()
    }

    /** Dark, then light, then follow the phone. */
    fun cycle() = set(if (dark) "light" else "dark")

    val dark: Boolean get() = mode == "dark" || (mode == "system" && systemDark)
    val p: Palette get() = if (dark) DarkPalette else LightPalette
}

val themeModes = listOf("system" to "Same as phone", "light" to "Light", "dark" to "Dark")

val Bg: Color get() = Look.p.bg
val Card: Color get() = Look.p.card
val CardHi: Color get() = Look.p.cardHi
val Line: Color get() = Look.p.line
val Gold: Color get() = Look.p.accent
val Coral: Color get() = Look.p.accent2
val Ink: Color get() = Look.p.ink
val TextMain: Color get() = Look.p.text
val TextDim: Color get() = Look.p.dim
val Danger: Color get() = Look.p.danger
val Good: Color get() = Look.p.good

/** The brand gradient, gold to coral. */
val Brand: Brush get() = Brush.linearGradient(listOf(Gold, Coral))

@Composable
fun StudioTheme(content: @Composable () -> Unit) {
    val sys = isSystemInDarkTheme()
    LaunchedEffect(sys) { Look.systemDark = sys }
    val p = Look.p
    val view = LocalView.current
    SideEffect {
        val w = (view.context as? Activity)?.window ?: return@SideEffect
        WindowCompat.getInsetsController(w, view).apply {
            isAppearanceLightStatusBars = p.light
            isAppearanceLightNavigationBars = p.light
        }
    }
    val scheme = if (p.light) {
        lightColorScheme(
            primary = p.accent, onPrimary = p.ink, secondary = p.accent2, background = p.bg, onBackground = p.text,
            surface = p.card, onSurface = p.text, surfaceVariant = p.cardHi, onSurfaceVariant = p.dim,
            surfaceContainer = p.card, surfaceContainerHigh = p.card, surfaceContainerHighest = p.cardHi,
            surfaceContainerLow = p.card, outline = p.line, outlineVariant = p.line, error = p.danger,
        )
    } else {
        darkColorScheme(
            primary = p.accent, onPrimary = p.ink, secondary = p.accent2, background = p.bg, onBackground = p.text,
            surface = p.card, onSurface = p.text, surfaceVariant = p.cardHi, onSurfaceVariant = p.dim,
            surfaceContainer = p.card, surfaceContainerHigh = p.cardHi, surfaceContainerHighest = p.cardHi,
            surfaceContainerLow = p.card, outline = p.line, outlineVariant = p.line, error = p.danger,
        )
    }
    MaterialTheme(colorScheme = scheme, content = content)
}

// ---------------- Icons that aren't in the small icon set ----------------

private fun icon(name: String, vararg paths: String): ImageVector {
    val b = ImageVector.Builder(name = name, defaultWidth = 24.dp, defaultHeight = 24.dp, viewportWidth = 24f, viewportHeight = 24f)
    paths.forEach { b.addPath(addPathNodes(it), fill = SolidColor(Color.Black)) }
    return b.build()
}

object StudioIcons {
    val Moon = icon(
        "moon",
        "M12,3c-4.97,0 -9,4.03 -9,9s4.03,9 9,9s9,-4.03 9,-9c0,-0.46 -0.04,-0.92 -0.1,-1.36c-0.98,1.37 -2.58,2.26 -4.4,2.26c-2.98,0 -5.4,-2.42 -5.4,-5.4c0,-1.81 0.89,-3.42 2.26,-4.4C12.92,3.04 12.46,3 12,3z",
    )
    val Sun = icon(
        "sun",
        "M12,7c-2.76,0 -5,2.24 -5,5s2.24,5 5,5s5,-2.24 5,-5S14.76,7 12,7z",
        "M11,1h2v3h-2z", "M11,20h2v3h-2z", "M1,11h3v2H1z", "M20,11h3v2h-3z",
        "M4.22,5.64l1.42,-1.42l2.12,2.12l-1.42,1.42z", "M16.24,17.66l1.42,-1.42l2.12,2.12l-1.42,1.42z",
        "M4.22,18.36l2.12,-2.12l1.42,1.42l-2.12,2.12z", "M16.24,6.34l2.12,-2.12l1.42,1.42l-2.12,2.12z",
    )
    val Grid = icon("grid", "M3,3h8v8H3z", "M13,3h8v8h-8z", "M3,13h8v8H3z", "M13,13h8v8h-8z")
    val Image = icon(
        "image",
        "M21,19V5c0,-1.1 -0.9,-2 -2,-2H5c-1.1,0 -2,0.9 -2,2v14c0,1.1 0.9,2 2,2h14c1.1,0 2,-0.9 2,-2zM8.5,13.5l2.5,3.01L14.5,12l4.5,6H5l3.5,-4.5z",
    )
    val Movie = icon(
        "movie",
        "M18,4l2,4h-3l-2,-4h-2l2,4h-3l-2,-4H8l2,4H7L5,4H4c-1.1,0 -1.99,0.9 -1.99,2L2,18c0,1.1 0.9,2 2,2h16c1.1,0 2,-0.9 2,-2V4h-4z",
    )
    val Link = icon(
        "link",
        "M3.9,12c0,-1.71 1.39,-3.1 3.1,-3.1h4V7H7c-2.76,0 -5,2.24 -5,5s2.24,5 5,5h4v-1.9H7c-1.71,0 -3.1,-1.39 -3.1,-3.1zM8,13h8v-2H8v2zM17,7h-4v1.9h4c1.71,0 3.1,1.39 3.1,3.1s-1.39,3.1 -3.1,3.1h-4V17h4c2.76,0 5,-2.24 5,-5s-2.24,-5 -5,-5z",
    )
    val Cloud = icon(
        "cloud",
        "M19.35,10.04C18.67,6.59 15.64,4 12,4C9.11,4 6.6,5.64 5.35,8.04C2.34,8.36 0,10.91 0,14c0,3.31 2.69,6 6,6h13c2.76,0 5,-2.24 5,-5c0,-2.64 -2.05,-4.78 -4.65,-4.96zM14,13v4h-4v-4H7l5,-5l5,5h-3z",
    )
    val Phone = icon(
        "phone",
        "M17,1.01L7,1c-1.1,0 -2,0.9 -2,2v18c0,1.1 0.9,2 2,2h10c1.1,0 2,-0.9 2,-2V3c0,-1.1 -0.9,-1.99 -2,-1.99zM17,19H7V5h10v14z",
    )
    val History = icon(
        "history",
        "M13,3c-4.97,0 -9,4.03 -9,9H1l3.89,3.89l0.07,0.14L9,12H6c0,-3.87 3.13,-7 7,-7s7,3.13 7,7s-3.13,7 -7,7c-1.93,0 -3.68,-0.79 -4.94,-2.06l-1.42,1.42C8.27,19.99 10.51,21 13,21c4.97,0 9,-4.03 9,-9s-4.03,-9 -9,-9zM12,8v5l4.28,2.54l0.72,-1.21l-3.5,-2.08V8H12z",
    )
    val Copy = icon(
        "copy",
        "M16,1H4c-1.1,0 -2,0.9 -2,2v14h2V3h12V1zM19,5H8c-1.1,0 -2,0.9 -2,2v14c0,1.1 0.9,2 2,2h11c1.1,0 2,-0.9 2,-2V7c0,-1.1 -0.9,-2 -2,-2zM19,21H8V7h11v14z",
    )
    val Paint = icon(
        "palette",
        "M12,3c-4.97,0 -9,4.03 -9,9s4.03,9 9,9c0.83,0 1.5,-0.67 1.5,-1.5c0,-0.39 -0.15,-0.74 -0.39,-1.01c-0.23,-0.26 -0.38,-0.61 -0.38,-0.99c0,-0.83 0.67,-1.5 1.5,-1.5H16c2.76,0 5,-2.24 5,-5c0,-4.42 -4.03,-8 -9,-8zM6.5,12c-0.83,0 -1.5,-0.67 -1.5,-1.5S5.67,9 6.5,9S8,9.67 8,10.5S7.33,12 6.5,12zM9.5,8C8.67,8 8,7.33 8,6.5S8.67,5 9.5,5S11,5.67 11,6.5S10.33,8 9.5,8zM14.5,8c-0.83,0 -1.5,-0.67 -1.5,-1.5S13.67,5 14.5,5S16,5.67 16,6.5S15.33,8 14.5,8zM17.5,12c-0.83,0 -1.5,-0.67 -1.5,-1.5S16.67,9 17.5,9S19,9.67 19,10.5S18.33,12 17.5,12z",
    )
    val Tabs = icon("tabs", "M3,17h18v4H3z", "M5,19h2v0.01H5z", "M3,3h18v12H3z")
    val Bolt = icon("bolt", "M7,2v11h3v9l7,-12h-4l4,-8z")
    val Web = icon(
        "web",
        "M12,2C6.48,2 2,6.48 2,12s4.48,10 10,10s10,-4.48 10,-10S17.52,2 12,2zM11,19.93c-3.95,-0.49 -7,-3.85 -7,-7.93c0,-0.62 0.08,-1.21 0.21,-1.79L9,15v1c0,1.1 0.9,2 2,2v1.93zM17.9,17.39c-0.26,-0.81 -1,-1.39 -1.9,-1.39h-1v-3c0,-0.55 -0.45,-1 -1,-1H8v-2h2c0.55,0 1,-0.45 1,-1V7h2c1.1,0 2,-0.9 2,-2v-0.41c2.93,1.19 5,4.06 5,7.41c0,2.08 -0.8,3.97 -2.1,5.39z",
    )
    val Eye = icon(
        "eye",
        "M12,4.5C7,4.5 2.73,7.61 1,12c1.73,4.39 6,7.5 11,7.5s9.27,-3.11 11,-7.5c-1.73,-4.39 -6,-7.5 -11,-7.5zM12,17c-2.76,0 -5,-2.24 -5,-5s2.24,-5 5,-5s5,2.24 5,5s-2.24,5 -5,5zM12,9c-1.66,0 -3,1.34 -3,3s1.34,3 3,3s3,-1.34 3,-3s-1.34,-3 -3,-3z",
    )
    val EyeOff = icon(
        "eyeoff",
        "M12,7c2.76,0 5,2.24 5,5c0,0.65 -0.13,1.26 -0.36,1.83l2.92,2.92c1.51,-1.26 2.7,-2.89 3.43,-4.75c-1.73,-4.39 -6,-7.5 -11,-7.5c-1.4,0 -2.74,0.25 -3.98,0.7l2.16,2.16C10.74,7.13 11.35,7 12,7zM2,4.27l2.28,2.28l0.46,0.46C3.08,8.3 1.78,10.02 1,12c1.73,4.39 6,7.5 11,7.5c1.55,0 3.03,-0.3 4.38,-0.84l0.42,0.42L19.73,22L21,20.73L3.27,3L2,4.27zM7.53,9.8l1.55,1.55c-0.05,0.21 -0.08,0.43 -0.08,0.65c0,1.66 1.34,3 3,3c0.22,0 0.44,-0.03 0.65,-0.08l1.55,1.55c-0.67,0.33 -1.41,0.53 -2.2,0.53c-2.76,0 -5,-2.24 -5,-5c0,-0.79 0.2,-1.53 0.53,-2.2z",
    )
    val Sort = icon("sort", "M3,18h6v-2H3v2zM3,6v2h18V6H3zM3,13h12v-2H3v2z")
}

// ---------------- Building blocks ----------------

@Composable
fun TopBar(title: String, onBack: (() -> Unit)? = null, subtitle: String = "", actions: @Composable () -> Unit = {}) {
    Row(
        Modifier
            .fillMaxWidth()
            .background(Bg)
            .height(60.dp)
            .padding(horizontal = 6.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (onBack != null) {
            IconButton(onClick = onBack) { Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Back", tint = TextMain) }
        } else {
            Spacer(Modifier.width(10.dp))
        }
        Column(Modifier.weight(1f).padding(start = 4.dp)) {
            Text(title, color = TextMain, fontWeight = FontWeight.Bold, fontSize = 20.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
            if (subtitle.isNotEmpty()) Text(subtitle, color = TextDim, style = MaterialTheme.typography.labelSmall, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
        Row(verticalAlignment = Alignment.CenterVertically) { actions() }
    }
}

/** A light/dark switch for any top bar. */
@Composable
fun ThemeButton() {
    IconButton(onClick = { Look.cycle() }) {
        Icon(if (Look.dark) StudioIcons.Sun else StudioIcons.Moon, contentDescription = if (Look.dark) "Light mode" else "Dark mode", tint = TextMain)
    }
}

@Composable
fun Panel(modifier: Modifier = Modifier, content: @Composable ColumnScope.() -> Unit) {
    Column(
        modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(20.dp))
            .background(Card)
            .border(1.dp, Line.copy(alpha = if (Look.dark) 0.6f else 1f), RoundedCornerShape(20.dp))
            .padding(16.dp),
        verticalArrangement = Arrangement.spacedBy(10.dp),
        content = content,
    )
}

@Composable
fun SectionTitle(text: String) {
    Text(text.uppercase(), color = Gold, style = MaterialTheme.typography.labelMedium, fontWeight = FontWeight.Bold, letterSpacing = 1.2.sp)
}

/** A heading above a group of cards. */
@Composable
fun GroupLabel(text: String, modifier: Modifier = Modifier, action: String = "", onAction: () -> Unit = {}) {
    Row(modifier.fillMaxWidth().padding(top = 6.dp, start = 4.dp, end = 4.dp), verticalAlignment = Alignment.CenterVertically) {
        Text(text, color = TextMain, fontWeight = FontWeight.Bold, fontSize = 17.sp, modifier = Modifier.weight(1f))
        if (action.isNotEmpty()) Text(action, color = Gold, style = MaterialTheme.typography.labelLarge, modifier = Modifier.clickable(onClick = onAction).padding(6.dp))
    }
}

@Composable
fun Hint(text: String, color: Color = TextDim) {
    Text(text, color = color, style = MaterialTheme.typography.bodySmall)
}

/** A round tinted badge with an icon. */
@Composable
fun IconBadge(icon: ImageVector, tint: Color = Gold, size: Int = 40) {
    Box(
        Modifier
            .size(size.dp)
            .clip(RoundedCornerShape((size * 0.32f).dp))
            .background(tint.copy(alpha = 0.16f)),
        contentAlignment = Alignment.Center,
    ) { Icon(icon, contentDescription = null, tint = tint, modifier = Modifier.size((size * 0.55f).dp)) }
}

/** A menu row: icon, title, a line under it, and an arrow. */
@Composable
fun Tile(icon: ImageVector, title: String, subtitle: String = "", tint: Color = Gold, trailing: (@Composable () -> Unit)? = null, onClick: () -> Unit) {
    Row(
        Modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(16.dp))
            .clickable(onClick = onClick)
            .padding(vertical = 8.dp, horizontal = 4.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        IconBadge(icon, tint)
        Spacer(Modifier.width(14.dp))
        Column(Modifier.weight(1f)) {
            Text(title, color = TextMain, fontWeight = FontWeight.SemiBold)
            if (subtitle.isNotEmpty()) Text(subtitle, color = TextDim, style = MaterialTheme.typography.labelMedium, maxLines = 2, overflow = TextOverflow.Ellipsis)
        }
        if (trailing != null) trailing() else Icon(Icons.Filled.KeyboardArrowRight, contentDescription = null, tint = TextDim)
    }
}

/** A friendly empty box with an optional button. */
@Composable
fun EmptyState(icon: ImageVector, title: String, text: String, action: String = "", onAction: () -> Unit = {}) {
    Panel {
        Column(Modifier.fillMaxWidth().padding(vertical = 12.dp), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.spacedBy(8.dp)) {
            IconBadge(icon, size = 56)
            Text(title, color = TextMain, fontWeight = FontWeight.Bold)
            Text(text, color = TextDim, style = MaterialTheme.typography.bodySmall)
            if (action.isNotEmpty()) GoldButton(action, onAction)
        }
    }
}

@Composable
fun Field(
    label: String,
    value: String,
    onChange: (String) -> Unit,
    modifier: Modifier = Modifier,
    singleLine: Boolean = true,
    minLines: Int = 1,
    placeholder: String = "",
    keyboard: KeyboardType = KeyboardType.Text,
) {
    OutlinedTextField(
        value = value,
        onValueChange = onChange,
        label = { Text(label) },
        placeholder = { if (placeholder.isNotEmpty()) Text(placeholder, color = TextDim.copy(alpha = 0.6f)) },
        singleLine = singleLine,
        minLines = if (singleLine) 1 else minLines,
        keyboardOptions = KeyboardOptions(keyboardType = keyboard),
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(14.dp),
        colors = fieldColors(),
    )
}

@Composable
fun fieldColors() = OutlinedTextFieldDefaults.colors(
    focusedBorderColor = Gold,
    unfocusedBorderColor = Line,
    focusedLabelColor = Gold,
    unfocusedLabelColor = TextDim,
    cursorColor = Gold,
    focusedTextColor = TextMain,
    unfocusedTextColor = TextMain,
    focusedContainerColor = Color.Transparent,
    unfocusedContainerColor = Color.Transparent,
)

/** A rounded search box with a clear button. */
@Composable
fun SearchField(hint: String, value: String, onChange: (String) -> Unit, modifier: Modifier = Modifier) {
    OutlinedTextField(
        value = value,
        onValueChange = onChange,
        placeholder = { Text(hint, color = TextDim) },
        leadingIcon = { Icon(Icons.Filled.Search, contentDescription = null, tint = TextDim) },
        trailingIcon = {
            if (value.isNotEmpty()) IconButton(onClick = { onChange("") }) { Icon(Icons.Filled.Clear, contentDescription = "Clear", tint = TextDim) }
        },
        singleLine = true,
        modifier = modifier.fillMaxWidth(),
        shape = RoundedCornerShape(28.dp),
        colors = OutlinedTextFieldDefaults.colors(
            focusedBorderColor = Gold,
            unfocusedBorderColor = Color.Transparent,
            cursorColor = Gold,
            focusedTextColor = TextMain,
            unfocusedTextColor = TextMain,
            focusedContainerColor = Card,
            unfocusedContainerColor = Card,
        ),
    )
}

/** A number box that keeps what's typed as text, so typing never jumps. */
@Composable
fun NumberField(label: String, value: String, onChange: (String) -> Unit, modifier: Modifier = Modifier, decimal: Boolean = false) {
    Field(
        label,
        value,
        { s -> onChange(s.filter { it.isDigit() || (decimal && it == '.') }) },
        modifier,
        keyboard = if (decimal) KeyboardType.Decimal else KeyboardType.Number,
    )
}

@Composable
fun studioSwitchColors() = SwitchDefaults.colors(
    checkedTrackColor = Gold,
    checkedThumbColor = Ink,
    uncheckedTrackColor = CardHi,
    uncheckedThumbColor = TextDim,
    uncheckedBorderColor = Line,
)

@Composable
fun SwitchRow(title: String, checked: Boolean, onChange: (Boolean) -> Unit, subtitle: String = "", enabled: Boolean = true) {
    Row(
        Modifier
            .fillMaxWidth()
            .clickable(enabled = enabled) { onChange(!checked) }
            .padding(vertical = 4.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column(Modifier.weight(1f)) {
            Text(title, color = if (enabled) TextMain else TextDim, style = MaterialTheme.typography.bodyLarge)
            if (subtitle.isNotEmpty()) Hint(subtitle)
        }
        Spacer(Modifier.width(12.dp))
        Switch(checked = checked, onCheckedChange = onChange, enabled = enabled, colors = studioSwitchColors())
    }
}

/** Pick one from a few. */
@Composable
fun Choices(options: List<Pair<String, String>>, selected: String, onPick: (String) -> Unit) {
    FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(4.dp)) {
        options.forEach { (id, label) ->
            Pill(label, id == selected) { onPick(id) }
        }
    }
}

@Composable
fun Pill(label: String, selected: Boolean, onClick: () -> Unit) {
    FilterChip(
        selected = selected,
        onClick = onClick,
        label = { Text(label, maxLines = 1) },
        shape = RoundedCornerShape(20.dp),
        colors = FilterChipDefaults.filterChipColors(
            containerColor = Card,
            selectedContainerColor = Gold,
            selectedLabelColor = Ink,
            labelColor = TextMain,
        ),
        border = FilterChipDefaults.filterChipBorder(enabled = true, selected = selected, borderColor = Line, selectedBorderColor = Gold),
    )
}

/** A choice of light, dark or same as phone. */
@Composable
fun ThemePicker() {
    Row(horizontalArrangement = Arrangement.spacedBy(10.dp)) {
        themeModes.forEach { (id, label) ->
            val on = Look.mode == id
            val swatch = when (id) {
                "light" -> LightPalette
                "dark" -> DarkPalette
                else -> null
            }
            Column(
                Modifier
                    .weight(1f)
                    .clip(RoundedCornerShape(16.dp))
                    .border(if (on) 2.dp else 1.dp, if (on) Gold else Line, RoundedCornerShape(16.dp))
                    .clickable { Look.set(id) }
                    .padding(10.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(6.dp),
            ) {
                Row(
                    Modifier
                        .fillMaxWidth()
                        .height(44.dp)
                        .clip(RoundedCornerShape(10.dp)),
                ) {
                    if (swatch != null) {
                        Box(Modifier.weight(1f).height(44.dp).background(swatch.bg))
                        Box(Modifier.weight(1f).height(44.dp).background(swatch.card))
                    } else {
                        Box(Modifier.weight(1f).height(44.dp).background(LightPalette.bg))
                        Box(Modifier.weight(1f).height(44.dp).background(DarkPalette.bg))
                    }
                }
                Text(label, color = if (on) Gold else TextMain, style = MaterialTheme.typography.labelMedium, fontWeight = if (on) FontWeight.Bold else FontWeight.Normal, maxLines = 1)
            }
        }
    }
}

@Composable
fun GoldButton(text: String, onClick: () -> Unit, modifier: Modifier = Modifier, enabled: Boolean = true) {
    Box(
        modifier
            .height(50.dp)
            .clip(RoundedCornerShape(14.dp))
            .background(if (enabled) Brand else SolidColor(CardHi))
            .clickable(enabled = enabled, onClick = onClick)
            .padding(horizontal = 18.dp),
        contentAlignment = Alignment.Center,
    ) { Text(text, color = if (enabled) Ink else TextDim, fontWeight = FontWeight.Bold, maxLines = 1) }
}

@Composable
fun PlainButton(text: String, onClick: () -> Unit, modifier: Modifier = Modifier, color: Color = TextMain, enabled: Boolean = true) {
    androidx.compose.material3.OutlinedButton(
        onClick = onClick,
        enabled = enabled,
        modifier = modifier.height(50.dp),
        shape = RoundedCornerShape(14.dp),
        border = androidx.compose.foundation.BorderStroke(1.dp, Line),
        colors = ButtonDefaults.outlinedButtonColors(contentColor = color, containerColor = Card),
    ) { Text(text, maxLines = 1) }
}

@Composable
fun Confirm(title: String, text: String, yes: String, onYes: () -> Unit, onDismiss: () -> Unit) {
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(title, color = TextMain) },
        text = { Text(text, color = TextDim) },
        confirmButton = { TextButton(onClick = { onDismiss(); onYes() }) { Text(yes, color = Danger, fontWeight = FontWeight.Bold) } },
        dismissButton = { TextButton(onClick = onDismiss) { Text("Cancel", color = TextMain) } },
        containerColor = Card,
    )
}

/** A small picture from a link, or an empty box. */
@Composable
fun Thumb(url: String, modifier: Modifier = Modifier, ratio: Float = 16f / 9f, corner: Int = 12) {
    Box(
        modifier
            .aspectRatio(ratio)
            .clip(RoundedCornerShape(corner.dp))
            .background(CardHi),
        contentAlignment = Alignment.Center,
    ) {
        if (url.isNotBlank()) {
            AsyncImage(model = url, contentDescription = null, contentScale = ContentScale.Crop, modifier = Modifier.matchParentSize())
        } else {
            Icon(StudioIcons.Image, contentDescription = null, tint = TextDim.copy(alpha = 0.5f), modifier = Modifier.size(22.dp))
        }
    }
}

/** A little coloured tag. */
@Composable
fun Tag(text: String, color: Color = TextDim) {
    Text(
        text,
        color = color,
        style = MaterialTheme.typography.labelSmall,
        fontWeight = FontWeight.SemiBold,
        modifier = Modifier
            .clip(RoundedCornerShape(6.dp))
            .background(color.copy(alpha = 0.14f))
            .padding(horizontal = 7.dp, vertical = 2.dp),
    )
}

@Composable
fun Gap(h: Int = 12) = Spacer(Modifier.height(h.dp))

@Composable
fun Dot(color: Color) = Box(Modifier.size(8.dp).clip(CircleShape).background(color))

/** "5 min ago", "yesterday"... */
fun ago(at: Long): String {
    if (at <= 0) return ""
    val s = (System.currentTimeMillis() - at) / 1000
    return when {
        s < 60 -> "just now"
        s < 3600 -> "${s / 60} min ago"
        s < 86400 -> "${s / 3600} h ago"
        s < 2 * 86400 -> "yesterday"
        else -> "${s / 86400} days ago"
    }
}

/** Opens a link in the phone's browser or player, to check it works. */
fun openLink(context: Context, url: String) {
    runCatching {
        context.startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url.trim())).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
    }.onFailure { Store.error = "No app on this phone can open that link." }
}

/** YouTube and similar pages are web pages, not video files, so the app's player can't play them. */
fun pageNotVideo(url: String): Boolean {
    val u = url.lowercase()
    return listOf("youtube.com", "youtu.be", "facebook.com", "drive.google.com", "dailymotion.com", "vimeo.com/").any { it in u }
}

fun looksLikeLink(url: String) = url.trim().startsWith("http://") || url.trim().startsWith("https://")

/** A readable name from a video link: "big_buck-bunny.mp4" becomes "Big buck bunny". */
fun nameFromLink(url: String): String {
    val last = url.trim().substringBefore('?').substringBefore('#').trimEnd('/').substringAfterLast('/')
    val base = Uri.decode(last).substringBeforeLast('.')
    val words = base.replace(Regex("[._\\-+]+"), " ").replace(Regex("\\s+"), " ").trim()
    return words.lowercase().replaceFirstChar { it.uppercase() }
}
