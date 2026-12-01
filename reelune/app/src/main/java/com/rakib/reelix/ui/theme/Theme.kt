package com.rakib.reelix.ui.theme

import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat
import android.app.Activity
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

/** One full set of app colors. */
data class Palette(
    val bg: Color,
    val surface1: Color,
    val surface2: Color,
    val line: Color,
    val textMain: Color,
    val textDim: Color,
    val light: Boolean,
)

val DarkPalette = Palette(
    bg = Color(0xFF07080E),
    surface1 = Color(0xFF11131C),
    surface2 = Color(0xFF1A1D2A),
    line = Color(0xFF262A3B),
    textMain = Color(0xFFF4F4FA),
    textDim = Color(0xFF9DA0B5),
    light = false,
)

val LightPalette = Palette(
    bg = Color(0xFFF6F5FB),
    surface1 = Color(0xFFFFFFFF),
    surface2 = Color(0xFFECEAF5),
    line = Color(0xFFDCD9EA),
    textMain = Color(0xFF15131F),
    textDim = Color(0xFF615E75),
    light = true,
)

/** The look in use. Screens read the colors below, so a switch repaints the whole app. */
object AppLook {
    var palette by mutableStateOf(DarkPalette)
}

val Bg: Color get() = AppLook.palette.bg
val Surface1: Color get() = AppLook.palette.surface1
val Surface2: Color get() = AppLook.palette.surface2
val Line: Color get() = AppLook.palette.line
val TextMain: Color get() = AppLook.palette.textMain
val TextDim: Color get() = AppLook.palette.textDim
/** Text on the big banner, which fades into the page color. */
val OnHero: Color get() = if (AppLook.palette.light) AppLook.palette.textMain else Color.White
/** The one brand color: a warm cinema gold. Everything uses it flat, with no color blends. */
val Accent = Color(0xFFF2B33D)
/** Text and icons placed on top of the gold (dark, so they read well). */
val OnAccent = Color(0xFF1C1505)
/** Kept for older code: the same color, so nothing turns into a blend. */
val Accent2 = Accent

// Star ratings and success marks.
val Gold = Accent
val Good = Color(0xFF2FB874)
/** Accent for text and icons on a light tint (deeper in light mode so it reads well on white). */
val AccentInk: Color get() = if (AppLook.palette.light) Color(0xFF8A5A00) else Color(0xFFF5C25E)
/** A soft fill of the accent, for selected chips and the nav bar's selected tab. */
val AccentSoft: Color get() = if (AppLook.palette.light) Color(0xFFFBEFD6) else Color(0xFF33291A)

/** The brand fill. A flat color (no gradient), so buttons look clean. */
val BrandBrush: Brush = SolidColor(Accent)

private fun schemeFor(p: Palette) = if (p.light) {
    lightColorScheme(
        primary = Accent,
        onPrimary = OnAccent,
        secondary = Accent,
        onSecondary = OnAccent,
        background = p.bg,
        onBackground = p.textMain,
        surface = p.surface1,
        onSurface = p.textMain,
        surfaceVariant = p.surface2,
        onSurfaceVariant = p.textDim,
        surfaceContainer = p.surface1,
        surfaceContainerHigh = p.surface2,
        surfaceContainerHighest = p.surface2,
        surfaceContainerLow = p.surface1,
        outline = p.line,
        outlineVariant = p.line,
        error = Color(0xFFD93A3A),
    )
} else {
    darkColorScheme(
        primary = Accent,
        onPrimary = OnAccent,
        secondary = Gold,
        onSecondary = Color.Black,
        background = p.bg,
        onBackground = p.textMain,
        surface = p.surface1,
        onSurface = p.textMain,
        surfaceVariant = p.surface2,
        onSurfaceVariant = p.textDim,
        surfaceContainer = p.surface1,
        surfaceContainerHigh = p.surface2,
        surfaceContainerHighest = p.surface2,
        surfaceContainerLow = p.surface1,
        outline = p.line,
        outlineVariant = p.line,
        error = Color(0xFFFF6B6B),
    )
}

private val base = Typography()

private val type = Typography(
    headlineLarge = base.headlineLarge.copy(fontWeight = FontWeight.Black, letterSpacing = (-0.5).sp),
    headlineMedium = base.headlineMedium.copy(fontWeight = FontWeight.Bold),
    headlineSmall = base.headlineSmall.copy(fontWeight = FontWeight.Bold),
    titleLarge = base.titleLarge.copy(fontWeight = FontWeight.Bold),
    titleMedium = base.titleMedium.copy(fontWeight = FontWeight.SemiBold),
    titleSmall = base.titleSmall.copy(fontWeight = FontWeight.SemiBold),
    bodyLarge = base.bodyLarge,
    bodyMedium = base.bodyMedium,
    bodySmall = base.bodySmall,
    labelLarge = base.labelLarge.copy(fontWeight = FontWeight.SemiBold),
    labelMedium = base.labelMedium,
    labelSmall = base.labelSmall,
)

val RankNumber = TextStyle(fontSize = 88.sp, fontWeight = FontWeight.Black, letterSpacing = (-6).sp)

/** [mode] is "dark", "light" or "system". */
@Composable
fun ReeluneTheme(mode: String = "dark", content: @Composable () -> Unit) {
    val systemDark = isSystemInDarkTheme()
    val palette = when (mode) {
        "light" -> LightPalette
        "system" -> if (systemDark) DarkPalette else LightPalette
        else -> DarkPalette
    }
    // Set before the screens below read the colors, so the first frame is already right.
    if (AppLook.palette != palette) AppLook.palette = palette
    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as? Activity)?.window ?: return@SideEffect
            val bars = WindowCompat.getInsetsController(window, view)
            bars.isAppearanceLightStatusBars = palette.light
            bars.isAppearanceLightNavigationBars = palette.light
        }
    }
    MaterialTheme(colorScheme = schemeFor(palette), typography = type, content = content)
}
