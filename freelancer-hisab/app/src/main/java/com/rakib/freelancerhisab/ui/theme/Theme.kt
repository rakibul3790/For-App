package com.rakib.freelancerhisab.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.Font
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontVariation
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp
import com.rakib.freelancerhisab.R

val Income = Color(0xFF14895A)
val Expense = Color(0xFFC9472F)
val Warning = Color(0xFFB7791F)

/** Manrope (variable font, SIL OFL). Bengali/Hindi/Urdu/Arabic glyphs fall back to the system font. */
@OptIn(androidx.compose.ui.text.ExperimentalTextApi::class)
val Manrope = FontFamily(
    listOf(400, 500, 600, 700, 800).map { w ->
        Font(R.font.manrope, FontWeight(w), variationSettings = FontVariation.Settings(FontVariation.weight(w)))
    }
)

/** App colours beyond Material's scheme. */
@Immutable
data class HisabColors(
    val bg: Color,
    val card: Color,
    val cardAlt: Color,
    val line: Color,
    val ink: Color,
    val muted: Color,
    val faint: Color,
    val accent: Color,
    val accentSoft: Color,
    val onAccent: Color,
    val hero: Color,
    val heroInk: Color,
    val nav: Color,
    val shadow: Color,
    val dark: Boolean
)

val LocalHisabColors = staticCompositionLocalOf {
    HisabColors(
        Color.White, Color.White, Color.White, Color.LightGray, Color.Black, Color.Gray, Color.Gray,
        Color.Green, Color.Green, Color.White, Color.Black, Color.White, Color.White, Color.Black, false
    )
}

private val LightC = HisabColors(
    bg = Color(0xFFF4F3EF),
    card = Color(0xFFFFFFFF),
    cardAlt = Color(0xFFEFEEE9),
    line = Color(0xFFE5E3DD),
    ink = Color(0xFF15181A),
    muted = Color(0xFF686D70),
    faint = Color(0xFF9EA2A4),
    accent = Color(0xFF0E6B57),
    accentSoft = Color(0xFFDCEDE6),
    onAccent = Color.White,
    hero = Color(0xFF0F2F28),
    heroInk = Color(0xFFF3F8F6),
    nav = Color(0xF7FFFFFF),
    shadow = Color(0x1A0F2F28),
    dark = false
)

private val DarkC = HisabColors(
    bg = Color(0xFF0B0D0C),
    card = Color(0xFF151817),
    cardAlt = Color(0xFF1D2120),
    line = Color(0xFF262B29),
    ink = Color(0xFFECEEEC),
    muted = Color(0xFF959C98),
    faint = Color(0xFF666D69),
    accent = Color(0xFF4FC9A5),
    accentSoft = Color(0xFF133A30),
    onAccent = Color(0xFF04261D),
    hero = Color(0xFF123B32),
    heroInk = Color(0xFFF0F7F4),
    nav = Color(0xF21A1E1C),
    shadow = Color(0x66000000),
    dark = true
)

private fun base(size: Int, weight: Int, spacing: Double = 0.0, line: Int? = null) = TextStyle(
    fontFamily = Manrope, fontSize = size.sp, fontWeight = FontWeight(weight),
    letterSpacing = spacing.sp, lineHeight = (line ?: (size * 1.35).toInt()).sp
)

private val Type = Typography(
    displaySmall = base(34, 700, -0.8),
    headlineLarge = base(30, 700, -0.6),
    headlineSmall = base(22, 700, -0.3),
    titleLarge = base(20, 700, -0.2),
    titleMedium = base(16, 600, -0.1),
    titleSmall = base(14, 600),
    bodyLarge = base(16, 500),
    bodyMedium = base(14, 500),
    bodySmall = base(12, 500),
    labelLarge = base(14, 600),
    labelMedium = base(12, 600, 0.2),
    labelSmall = base(11, 600, 0.4)
)

@Composable
fun HisabTheme(mode: String, content: @Composable () -> Unit) {
    val dark = when (mode) {
        "dark" -> true
        "light" -> false
        else -> isSystemInDarkTheme()
    }
    val c = if (dark) DarkC else LightC
    val scheme = if (dark) darkColorScheme(
        primary = c.accent, onPrimary = c.onAccent, primaryContainer = c.accentSoft, onPrimaryContainer = c.ink,
        background = c.bg, onBackground = c.ink, surface = c.card, onSurface = c.ink,
        surfaceVariant = c.cardAlt, onSurfaceVariant = c.muted, outline = c.faint, outlineVariant = c.line,
        surfaceContainerLow = c.card, surfaceContainer = c.card, surfaceContainerHigh = c.cardAlt,
        error = Color(0xFFFF7A66)
    ) else lightColorScheme(
        primary = c.accent, onPrimary = c.onAccent, primaryContainer = c.accentSoft, onPrimaryContainer = c.ink,
        background = c.bg, onBackground = c.ink, surface = c.card, onSurface = c.ink,
        surfaceVariant = c.cardAlt, onSurfaceVariant = c.muted, outline = c.faint, outlineVariant = c.line,
        surfaceContainerLow = c.card, surfaceContainer = c.card, surfaceContainerHigh = c.cardAlt,
        error = Expense
    )
    CompositionLocalProvider(LocalHisabColors provides c) {
        MaterialTheme(colorScheme = scheme, typography = Type, content = content)
    }
}

/** Shorthand inside composables. */
val hc: HisabColors @Composable get() = LocalHisabColors.current
