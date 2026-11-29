package com.rakib.ledgerly

import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.rounded.CardGiftcard
import androidx.compose.material.icons.rounded.Category
import androidx.compose.material.icons.rounded.DirectionsBus
import androidx.compose.material.icons.rounded.Home
import androidx.compose.material.icons.rounded.MedicalServices
import androidx.compose.material.icons.rounded.Movie
import androidx.compose.material.icons.rounded.PhoneAndroid
import androidx.compose.material.icons.automirrored.rounded.ReceiptLong
import androidx.compose.material.icons.rounded.Restaurant
import androidx.compose.material.icons.rounded.School
import androidx.compose.material.icons.rounded.ShoppingBag
import androidx.compose.material.icons.rounded.ShoppingBasket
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
import androidx.compose.foundation.layout.size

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
    val hero: Color,
    val heroText: Color,
    val heroMuted: Color,
)

private val LightPalette = Palette(
    bg = Color(0xFFF6F7F9), card = Color(0xFFFFFFFF), line = Color(0xFFE6E8EC),
    text = Color(0xFF14171C), muted = Color(0xFF5F6672), faint = Color(0xFF9AA1AC),
    accent = Color(0xFF0F6E56), accentSoft = Color(0xFFE3F1EC), danger = Color(0xFFC0392B),
    up = Color(0xFFC0392B), down = Color(0xFF0F6E56),
    hero = Color(0xFF0F6E56), heroText = Color(0xFFFFFFFF), heroMuted = Color(0xCCE3F4EE),
)

private val DarkPalette = Palette(
    bg = Color(0xFF0E1012), card = Color(0xFF171A1D), line = Color(0xFF262A2F),
    text = Color(0xFFECEEF1), muted = Color(0xFFA2A9B3), faint = Color(0xFF6B727C),
    accent = Color(0xFF3DBE98), accentSoft = Color(0xFF16302A), danger = Color(0xFFE5675A),
    up = Color(0xFFE5675A), down = Color(0xFF3DBE98),
    hero = Color(0xFF14463A), heroText = Color(0xFFF2FBF8), heroMuted = Color(0xB3CDEBE1),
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
    Category.GROCERY -> Icons.Rounded.ShoppingBasket
    Category.FOOD -> Icons.Rounded.Restaurant
    Category.TRANSPORT -> Icons.Rounded.DirectionsBus
    Category.BILLS -> Icons.AutoMirrored.Rounded.ReceiptLong
    Category.MOBILE -> Icons.Rounded.PhoneAndroid
    Category.HEALTH -> Icons.Rounded.MedicalServices
    Category.SHOPPING -> Icons.Rounded.ShoppingBag
    Category.EDUCATION -> Icons.Rounded.School
    Category.HOME -> Icons.Rounded.Home
    Category.ENTERTAINMENT -> Icons.Rounded.Movie
    Category.GIFTS -> Icons.Rounded.CardGiftcard
    Category.OTHER -> Icons.Rounded.Category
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

/* ---------------------------------------------------------------- logo */

/** The Ledgerly mark (same drawing as the launcher icon). */
@Composable
fun LogoMark(size: androidx.compose.ui.unit.Dp) {
    androidx.compose.foundation.Canvas(androidx.compose.ui.Modifier.size(size)) {
        val u = this.size.width / 108f
        drawRoundRect(Color(0xFF0F6E56), cornerRadius = androidx.compose.ui.geometry.CornerRadius(26f * u))
        val w = 7f * u
        val white = Color.White
        val mint = Color(0xFF9BE8CF)
        val path = androidx.compose.ui.graphics.Path().apply {
            moveTo(33f * u, 29f * u); lineTo(33f * u, 68f * u)
            quadraticTo(33f * u, 75f * u, 40f * u, 75f * u)
            lineTo(76f * u, 75f * u)
        }
        drawPath(path, white, style = androidx.compose.ui.graphics.drawscope.Stroke(width = w, cap = androidx.compose.ui.graphics.StrokeCap.Round, join = androidx.compose.ui.graphics.StrokeJoin.Round))
        fun bar(x: Float, y1: Float, y2: Float, c: Color) =
            drawLine(c, androidx.compose.ui.geometry.Offset(x * u, y1 * u), androidx.compose.ui.geometry.Offset(x * u, y2 * u), strokeWidth = w, cap = androidx.compose.ui.graphics.StrokeCap.Round)
        bar(49f, 46f, 56f, white)
        bar(60f, 36f, 62f, mint)
        bar(71f, 42f, 58f, white)
    }
}
