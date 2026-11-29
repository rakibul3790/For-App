package com.rakib.ledgerly

import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.CardGiftcard
import androidx.compose.material.icons.outlined.Category
import androidx.compose.material.icons.outlined.DirectionsBus
import androidx.compose.material.icons.outlined.Home
import androidx.compose.material.icons.outlined.MedicalServices
import androidx.compose.material.icons.outlined.Movie
import androidx.compose.material.icons.outlined.PhoneAndroid
import androidx.compose.material.icons.outlined.Receipt
import androidx.compose.material.icons.outlined.Restaurant
import androidx.compose.material.icons.outlined.School
import androidx.compose.material.icons.outlined.ShoppingBag
import androidx.compose.material.icons.outlined.ShoppingBasket
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

/** Extra semantic colours that Material's scheme doesn't name. */
@Immutable
data class Palette(
    val bg: Color,
    val card: Color,
    val line: Color,
    val text: Color,
    val muted: Color,
    val faint: Color,
    val accent: Color,
    val accentSoft: Color,
    val danger: Color,
    val up: Color,
    val down: Color,
)

private val LightPalette = Palette(
    bg = Color(0xFFF6F7F9), card = Color(0xFFFFFFFF), line = Color(0xFFE6E8EC),
    text = Color(0xFF14171C), muted = Color(0xFF5F6672), faint = Color(0xFF9AA1AC),
    accent = Color(0xFF0F6E56), accentSoft = Color(0xFFE3F1EC), danger = Color(0xFFC0392B),
    up = Color(0xFFC0392B), down = Color(0xFF0F6E56),
)

private val DarkPalette = Palette(
    bg = Color(0xFF0E1012), card = Color(0xFF171A1D), line = Color(0xFF262A2F),
    text = Color(0xFFECEEF1), muted = Color(0xFFA2A9B3), faint = Color(0xFF6B727C),
    accent = Color(0xFF3DBE98), accentSoft = Color(0xFF16302A), danger = Color(0xFFE5675A),
    up = Color(0xFFE5675A), down = Color(0xFF3DBE98),
)

val LocalPalette = staticCompositionLocalOf { LightPalette }

val P: Palette @Composable get() = LocalPalette.current

@Composable
fun LedgerlyTheme(dark: Boolean, content: @Composable () -> Unit) {
    val p = if (dark) DarkPalette else LightPalette
    val scheme = if (dark) darkColorScheme(
        primary = p.accent, onPrimary = Color(0xFF04140F), primaryContainer = p.accentSoft, onPrimaryContainer = p.accent,
        background = p.bg, onBackground = p.text, surface = p.card, onSurface = p.text, surfaceVariant = p.line,
        onSurfaceVariant = p.muted, outline = p.line, outlineVariant = p.line, error = p.danger,
        surfaceContainer = p.card, surfaceContainerHigh = p.card, surfaceContainerLow = p.card, surfaceContainerHighest = p.line,
        secondaryContainer = p.accentSoft, onSecondaryContainer = p.accent,
    ) else lightColorScheme(
        primary = p.accent, onPrimary = Color.White, primaryContainer = p.accentSoft, onPrimaryContainer = p.accent,
        background = p.bg, onBackground = p.text, surface = p.card, onSurface = p.text, surfaceVariant = p.line,
        onSurfaceVariant = p.muted, outline = p.line, outlineVariant = p.line, error = p.danger,
        surfaceContainer = p.card, surfaceContainerHigh = p.card, surfaceContainerLow = p.card, surfaceContainerHighest = p.line,
        secondaryContainer = p.accentSoft, onSecondaryContainer = p.accent,
    )
    val type = Typography(
        headlineLarge = TextStyle(fontSize = 34.sp, fontWeight = FontWeight.SemiBold, letterSpacing = (-0.5).sp),
        headlineSmall = TextStyle(fontSize = 22.sp, fontWeight = FontWeight.SemiBold),
        titleLarge = TextStyle(fontSize = 20.sp, fontWeight = FontWeight.SemiBold),
        titleMedium = TextStyle(fontSize = 16.sp, fontWeight = FontWeight.Medium),
        bodyLarge = TextStyle(fontSize = 16.sp),
        bodyMedium = TextStyle(fontSize = 14.sp),
        labelLarge = TextStyle(fontSize = 14.sp, fontWeight = FontWeight.Medium),
        labelMedium = TextStyle(fontSize = 12.sp, fontWeight = FontWeight.Medium),
    )
    androidx.compose.runtime.CompositionLocalProvider(LocalPalette provides p) {
        MaterialTheme(colorScheme = scheme, typography = type, content = content)
    }
}

/* ---------------------------------------------------------------- categories */

fun Category.icon(): ImageVector = when (this) {
    Category.GROCERY -> Icons.Outlined.ShoppingBasket
    Category.FOOD -> Icons.Outlined.Restaurant
    Category.TRANSPORT -> Icons.Outlined.DirectionsBus
    Category.BILLS -> Icons.Outlined.Receipt
    Category.MOBILE -> Icons.Outlined.PhoneAndroid
    Category.HEALTH -> Icons.Outlined.MedicalServices
    Category.SHOPPING -> Icons.Outlined.ShoppingBag
    Category.EDUCATION -> Icons.Outlined.School
    Category.HOME -> Icons.Outlined.Home
    Category.ENTERTAINMENT -> Icons.Outlined.Movie
    Category.GIFTS -> Icons.Outlined.CardGiftcard
    Category.OTHER -> Icons.Outlined.Category
}

/** Muted, print-like hues — readable in both themes, never neon. */
fun Category.color(): Color = when (this) {
    Category.GROCERY -> Color(0xFF2E8B57)
    Category.FOOD -> Color(0xFFD2873A)
    Category.TRANSPORT -> Color(0xFF3B6FB6)
    Category.BILLS -> Color(0xFF7A5BB5)
    Category.MOBILE -> Color(0xFF2A9BB0)
    Category.HEALTH -> Color(0xFFC4534A)
    Category.SHOPPING -> Color(0xFFB0558A)
    Category.EDUCATION -> Color(0xFF5B7F3A)
    Category.HOME -> Color(0xFF8A6E4B)
    Category.ENTERTAINMENT -> Color(0xFFCB6E2E)
    Category.GIFTS -> Color(0xFFB8913A)
    Category.OTHER -> Color(0xFF7B828C)
}
