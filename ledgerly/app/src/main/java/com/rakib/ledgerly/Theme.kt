package com.rakib.ledgerly

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.layout.size
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.rounded.ReceiptLong
import androidx.compose.material.icons.rounded.CardGiftcard
import androidx.compose.material.icons.rounded.Category
import androidx.compose.material.icons.rounded.DirectionsBus
import androidx.compose.material.icons.rounded.Home
import androidx.compose.material.icons.rounded.MedicalServices
import androidx.compose.material.icons.rounded.Movie
import androidx.compose.material.icons.rounded.PhoneAndroid
import androidx.compose.material.icons.rounded.Restaurant
import androidx.compose.material.icons.rounded.School
import androidx.compose.material.icons.rounded.ShoppingBag
import androidx.compose.material.icons.rounded.ShoppingBasket
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.CompositionLocalProvider
import androidx.compose.runtime.Immutable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.sp

/** Every colour the UI uses. Each of the five app versions has a light and a dark set. */
@Immutable
data class Palette(
    val bg: Color,
    val card: Color,
    val cardAlt: Color,      // slightly raised / tinted surface
    val line: Color,
    val text: Color,
    val muted: Color,
    val faint: Color,
    val accent: Color,       // buttons, selected states
    val onAccent: Color,
    val accentSoft: Color,   // tinted backgrounds
    val accent2: Color,      // second brand colour (chart highlights, chips)
    val hero: Color,         // hero card gradient start
    val heroEnd: Color,      // hero card gradient end
    val heroText: Color,
    val heroMuted: Color,
    val logo1: Color,
    val logo2: Color,
    val logo3: Color,
    val danger: Color,
    val up: Color,           // spending went up (bad)
    val down: Color,         // spending went down (good)
)

private fun light(
    accent: Long, accentDeep: Long, accent2: Long, soft: Long, bg: Long, line: Long, text: Long, muted: Long,
    logo2: Long, logo3: Long,
) = Palette(
    bg = Color(bg), card = Color.White, cardAlt = Color(soft).copy(alpha = 0.55f), line = Color(line),
    text = Color(text), muted = Color(muted), faint = Color(muted).copy(alpha = 0.55f),
    accent = Color(accent), onAccent = Color.White, accentSoft = Color(soft), accent2 = Color(accent2),
    hero = Color(accent), heroEnd = Color(accentDeep), heroText = Color.White, heroMuted = Color.White.copy(alpha = 0.78f),
    logo1 = Color(accent), logo2 = Color(logo2), logo3 = Color(logo3),
    danger = Color(0xFFD64545), up = Color(0xFFD64545), down = Color(0xFF16A34A),
)

private fun dark(
    accent: Long, onAccent: Long, accent2: Long, soft: Long, bg: Long, card: Long, line: Long, text: Long, muted: Long,
    hero: Long, heroEnd: Long, logo1: Long, logo2: Long, logo3: Long,
) = Palette(
    bg = Color(bg), card = Color(card), cardAlt = Color(soft), line = Color(line),
    text = Color(text), muted = Color(muted), faint = Color(muted).copy(alpha = 0.55f),
    accent = Color(accent), onAccent = Color(onAccent), accentSoft = Color(soft), accent2 = Color(accent2),
    hero = Color(hero), heroEnd = Color(heroEnd), heroText = Color.White, heroMuted = Color.White.copy(alpha = 0.75f),
    logo1 = Color(logo1), logo2 = Color(logo2), logo3 = Color(logo3),
    danger = Color(0xFFF06A6A), up = Color(0xFFF06A6A), down = Color(0xFF4ADE80),
)

private val palettes: Map<String, Pair<Palette, Palette>> = mapOf(
    // Fresh fintech green
    "emerald" to (light(0xFF0B8457, 0xFF06603E, 0xFF2FAE7E, 0xFFE3F4EC, 0xFFF4F7F5, 0xFFE2E9E5, 0xFF0F1A15, 0xFF5B6B63, 0xFF2FAE7E, 0xFF8ADBB8)
        to dark(0xFF34C98F, 0xFF04170F, 0xFF7FE0B8, 0xFF143327, 0xFF0B1210, 0xFF121B17, 0xFF21302A, 0xFFE8F1EC, 0xFF9AACA3, 0xFF0E7A51, 0xFF064A31, 0xFF34C98F, 0xFF23966A, 0xFF8ADBB8)),
    // Calm banking indigo
    "indigo" to (light(0xFF4F46E5, 0xFF3730A3, 0xFF06B6D4, 0xFFEEEDFD, 0xFFF6F6FB, 0xFFE6E6F0, 0xFF15142A, 0xFF62617A, 0xFF7C74F0, 0xFFC3BFFA)
        to dark(0xFF8B85F5, 0xFF0E0C2B, 0xFF22D3EE, 0xFF24224A, 0xFF0D0D18, 0xFF161626, 0xFF26263B, 0xFFECECF6, 0xFFA1A0BC, 0xFF4338CA, 0xFF2A2380, 0xFF8B85F5, 0xFF6C64EE, 0xFFC3BFFA)),
    // Premium navy with gold
    "gold" to (light(0xFF1F3A6E, 0xFF0F1F45, 0xFFD9A441, 0xFFE9EEF7, 0xFFF7F5F0, 0xFFE8E4DA, 0xFF141A2A, 0xFF5E6575, 0xFFD9A441, 0xFFF0D9A6)
        to dark(0xFFE0B354, 0xFF1A1405, 0xFFE0B354, 0xFF2A2A1E, 0xFF0C0F17, 0xFF151A26, 0xFF262C3B, 0xFFEDEFF4, 0xFFA3A9B8, 0xFF1F3A6E, 0xFF0F1F45, 0xFFE0B354, 0xFFB98A2E, 0xFFF0D9A6)),
    // Warm coral
    "coral" to (light(0xFFE85D3F, 0xFFB93E25, 0xFFF2A541, 0xFFFDEDE8, 0xFFFBF8F6, 0xFFEFE6E1, 0xFF22160F, 0xFF6E5F57, 0xFFF28B6F, 0xFFF9C7B8)
        to dark(0xFFFF7E5F, 0xFF2A0D05, 0xFFFFB55C, 0xFF3A221B, 0xFF14100E, 0xFF1E1714, 0xFF33282A, 0xFFF4ECE8, 0xFFB8A79F, 0xFFC74A2E, 0xFF8A2E1A, 0xFFFF7E5F, 0xFFE8603F, 0xFFF9C7B8)),
    // Elegant plum
    "plum" to (light(0xFF7C3AED, 0xFF5B21B6, 0xFFEC4899, 0xFFF3EDFE, 0xFFF8F6FC, 0xFFEAE5F3, 0xFF1B1429, 0xFF675E79, 0xFFA274F2, 0xFFD9C6FA)
        to dark(0xFFA78BFA, 0xFF150A2E, 0xFFF472B6, 0xFF2C1F4A, 0xFF100C18, 0xFF191422, 0xFF2B2438, 0xFFEFEAF7, 0xFFAFA5C2, 0xFF6D28D9, 0xFF4C1D95, 0xFFA78BFA, 0xFF8B5CF6, 0xFFD9C6FA)),
)

/** Theme keys in the order shown in Settings. Gold is the default. */
val paletteKeys = listOf("gold", "emerald", "indigo", "coral", "plum")

fun paletteFor(key: String, dark: Boolean): Palette = (palettes[key] ?: palettes.getValue("gold")).let { if (dark) it.second else it.first }

val LocalPalette = staticCompositionLocalOf { palettes.getValue("gold").first }

val P: Palette @Composable get() = LocalPalette.current

@Composable
fun LedgerlyTheme(dark: Boolean, content: @Composable () -> Unit) {
    val p = paletteFor(Prefs.palette, dark)
    val scheme = if (dark) darkColorScheme(
        primary = p.accent, onPrimary = p.onAccent, primaryContainer = p.accentSoft, onPrimaryContainer = p.accent,
        secondary = p.accent2, background = p.bg, onBackground = p.text, surface = p.card, onSurface = p.text,
        surfaceVariant = p.line, onSurfaceVariant = p.muted, outline = p.line, outlineVariant = p.line, error = p.danger,
        surfaceContainer = p.card, surfaceContainerHigh = p.card, surfaceContainerLow = p.card, surfaceContainerHighest = p.line,
        secondaryContainer = p.accentSoft, onSecondaryContainer = p.accent, inverseSurface = p.text, inverseOnSurface = p.bg,
        inversePrimary = p.accentSoft,
    ) else lightColorScheme(
        primary = p.accent, onPrimary = p.onAccent, primaryContainer = p.accentSoft, onPrimaryContainer = p.accent,
        secondary = p.accent2, background = p.bg, onBackground = p.text, surface = p.card, onSurface = p.text,
        surfaceVariant = p.line, onSurfaceVariant = p.muted, outline = p.line, outlineVariant = p.line, error = p.danger,
        surfaceContainer = p.card, surfaceContainerHigh = p.card, surfaceContainerLow = p.card, surfaceContainerHighest = p.line,
        secondaryContainer = p.accentSoft, onSecondaryContainer = p.accent, inverseSurface = Color(0xFF1C1F24), inverseOnSurface = Color.White,
        inversePrimary = p.accentSoft,
    )
    val type = Typography(
        displaySmall = TextStyle(fontSize = 40.sp, fontWeight = FontWeight.Bold, letterSpacing = (-1).sp),
        headlineLarge = TextStyle(fontSize = 32.sp, fontWeight = FontWeight.Bold, letterSpacing = (-0.6).sp),
        headlineSmall = TextStyle(fontSize = 24.sp, fontWeight = FontWeight.Bold, letterSpacing = (-0.3).sp),
        titleLarge = TextStyle(fontSize = 20.sp, fontWeight = FontWeight.SemiBold),
        titleMedium = TextStyle(fontSize = 16.sp, fontWeight = FontWeight.SemiBold),
        bodyLarge = TextStyle(fontSize = 16.sp),
        bodyMedium = TextStyle(fontSize = 14.sp),
        labelLarge = TextStyle(fontSize = 14.sp, fontWeight = FontWeight.Medium),
        labelMedium = TextStyle(fontSize = 12.sp, fontWeight = FontWeight.Medium),
    )
    val d = androidx.compose.ui.platform.LocalDensity.current
    CompositionLocalProvider(LocalPalette provides p, androidx.compose.ui.platform.LocalDensity provides androidx.compose.ui.unit.Density(d.density, d.fontScale * PlusPrefs.textScale)) {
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

/** Clear, balanced hues — readable in both themes. */
fun Category.color(): Color = when (this) {
    Category.GROCERY -> Color(0xFF16A34A)
    Category.FOOD -> Color(0xFFF59E0B)
    Category.TRANSPORT -> Color(0xFF3B82F6)
    Category.BILLS -> Color(0xFF8B5CF6)
    Category.MOBILE -> Color(0xFF06B6D4)
    Category.HEALTH -> Color(0xFFEF4444)
    Category.SHOPPING -> Color(0xFFEC4899)
    Category.EDUCATION -> Color(0xFF65A30D)
    Category.HOME -> Color(0xFFA16207)
    Category.ENTERTAINMENT -> Color(0xFFF97316)
    Category.GIFTS -> Color(0xFFD946EF)
    Category.OTHER -> Color(0xFF64748B)
}

/* ---------------------------------------------------------------- logo */

/**
 * The Ledgerly mark: three stacked coins / ledger lines growing toward the base, on a white tile.
 * Same drawing as the launcher icon. [progress] 0→1 animates the bars growing in (used by the intro).
 */
@Composable
fun LogoMark(size: Dp, progress: Float = 1f, tile: Boolean = true, palette: Palette? = null) {
    val p = palette ?: P
    Canvas(Modifier.size(size)) {
        val u = this.size.width / 108f
        if (tile) drawRoundRect(Color.White, cornerRadius = CornerRadius(26f * u))
        val bars = listOf(Triple(32f, 24f, p.logo3), Triple(48f, 36f, p.logo2), Triple(64f, 48f, p.logo1))
        bars.forEachIndexed { i, (y, w, c) ->
            // each bar grows from the left, slightly after the one above
            val t = ((progress * 1.6f) - i * 0.3f).coerceIn(0f, 1f)
            val width = (12f + (w - 12f) * t) * u
            drawRoundRect(
                c.copy(alpha = c.alpha * (0.25f + 0.75f * t)),
                topLeft = Offset(32f * u, y * u),
                size = Size(width, 12f * u),
                cornerRadius = CornerRadius(6f * u),
            )
        }
    }
}

/** Switches the home-screen icon to the chosen theme's colours (one launcher alias per theme). */
object AppIcon {
    fun apply(ctx: android.content.Context, key: String) {
        val pm = ctx.packageManager
        fun cn(k: String) = android.content.ComponentName(ctx.packageName, "com.rakib.ledgerly.Launcher" + k.replaceFirstChar { it.uppercase() })
        try {
            // enable the new one first, so there is never a moment without a launcher icon
            pm.setComponentEnabledSetting(cn(key), android.content.pm.PackageManager.COMPONENT_ENABLED_STATE_ENABLED, android.content.pm.PackageManager.DONT_KILL_APP)
            for (k in paletteKeys) if (k != key) {
                pm.setComponentEnabledSetting(cn(k), android.content.pm.PackageManager.COMPONENT_ENABLED_STATE_DISABLED, android.content.pm.PackageManager.DONT_KILL_APP)
            }
        } catch (_: Exception) {}
    }
}
