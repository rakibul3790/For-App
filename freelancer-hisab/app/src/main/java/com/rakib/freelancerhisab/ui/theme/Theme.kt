package com.rakib.freelancerhisab.ui.theme

import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Typography
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

val Income = Color(0xFF14935F)
val Expense = Color(0xFFD1453B)

/** Extra colours not in Material's scheme. */
data class HisabColors(
    val glass: Color,
    val glassBorder: Color,
    val navGlass: Color,
    val heroStart: Color,
    val heroText: Color,
    val muted: Color,
    val dark: Boolean
)

val LocalHisabColors = staticCompositionLocalOf {
    HisabColors(Color.White, Color.White, Color.White, Color.Black, Color.White, Color.Gray, false)
}

private val Light = lightColorScheme(
    primary = Color(0xFF0B6E5F),
    onPrimary = Color.White,
    primaryContainer = Color(0xFFD3EDE7),
    onPrimaryContainer = Color(0xFF032C26),
    secondary = Color(0xFF3F5A73),
    background = Color(0xFFF2F3F1),
    onBackground = Color(0xFF15181A),
    surface = Color(0xFFFFFFFF),
    onSurface = Color(0xFF15181A),
    surfaceVariant = Color(0xFFE7E9E6),
    onSurfaceVariant = Color(0xFF5D6560),
    outline = Color(0xFFB9BFBA),
    outlineVariant = Color(0xFFDADFDB),
    error = Expense
)

private val Dark = darkColorScheme(
    primary = Color(0xFF5FD0B8),
    onPrimary = Color(0xFF00382F),
    primaryContainer = Color(0xFF0F4A41),
    onPrimaryContainer = Color(0xFFCFF3EA),
    secondary = Color(0xFFA9C3DB),
    background = Color(0xFF0C0F0E),
    onBackground = Color(0xFFE6E9E7),
    surface = Color(0xFF161A19),
    onSurface = Color(0xFFE6E9E7),
    surfaceVariant = Color(0xFF232826),
    onSurfaceVariant = Color(0xFFA5AEA9),
    outline = Color(0xFF4A524E),
    outlineVariant = Color(0xFF2E3431),
    error = Color(0xFFFF7A6E)
)

private val Type = Typography(
    headlineLarge = TextStyle(fontSize = 34.sp, fontWeight = FontWeight.SemiBold, letterSpacing = (-0.5).sp),
    titleLarge = TextStyle(fontSize = 22.sp, fontWeight = FontWeight.SemiBold, letterSpacing = (-0.2).sp),
    titleMedium = TextStyle(fontSize = 16.sp, fontWeight = FontWeight.SemiBold),
    bodyLarge = TextStyle(fontSize = 16.sp),
    bodyMedium = TextStyle(fontSize = 14.sp),
    labelLarge = TextStyle(fontSize = 14.sp, fontWeight = FontWeight.Medium),
    labelMedium = TextStyle(fontSize = 12.sp, fontWeight = FontWeight.Medium, letterSpacing = 0.3.sp)
)

@Composable
fun HisabTheme(mode: String, content: @Composable () -> Unit) {
    val dark = when (mode) {
        "dark" -> true
        "light" -> false
        else -> isSystemInDarkTheme()
    }
    val extra = if (dark) HisabColors(
        glass = Color(0xFF1B201E).copy(alpha = 0.86f),
        glassBorder = Color.White.copy(alpha = 0.08f),
        navGlass = Color(0xFF202624).copy(alpha = 0.92f),
        heroStart = Color(0xFF113A34),
        heroText = Color(0xFFEFF7F4),
        muted = Color(0xFF8D9692),
        dark = true
    ) else HisabColors(
        glass = Color.White.copy(alpha = 0.82f),
        glassBorder = Color.White,
        navGlass = Color.White.copy(alpha = 0.9f),
        heroStart = Color(0xFF0B5248),
        heroText = Color.White,
        muted = Color(0xFF7A827D),
        dark = false
    )
    androidx.compose.runtime.CompositionLocalProvider(LocalHisabColors provides extra) {
        MaterialTheme(colorScheme = if (dark) Dark else Light, typography = Type, content = content)
    }
}
