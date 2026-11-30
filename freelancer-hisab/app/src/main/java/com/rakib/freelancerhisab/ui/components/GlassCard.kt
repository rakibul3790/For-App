package com.rakib.freelancerhisab.ui.components

import androidx.compose.animation.animateColorAsState
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.filled.Lock
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.composed
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.scale
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.rakib.freelancerhisab.data.Catalog
import com.rakib.freelancerhisab.ui.theme.LocalHisabColors

/** Springy press animation used by every tappable element. */
fun Modifier.springClick(enabled: Boolean = true, onClick: () -> Unit): Modifier = composed {
    val src = remember { MutableInteractionSource() }
    val pressed by src.collectIsPressedAsState()
    val s by animateFloatAsState(
        if (pressed) 0.95f else 1f,
        spring(dampingRatio = Spring.DampingRatioMediumBouncy, stiffness = Spring.StiffnessMediumLow),
        label = "press"
    )
    this.scale(s).clickable(interactionSource = src, indication = null, enabled = enabled, onClick = onClick)
}

/** Frosted "liquid glass" card: translucent fill with a fine light border. */
@Composable
fun GlassCard(
    modifier: Modifier = Modifier,
    shape: Shape = RoundedCornerShape(24.dp),
    padding: Dp = 18.dp,
    content: @Composable ColumnScope.() -> Unit
) {
    val c = LocalHisabColors.current
    Column(
        modifier
            .clip(shape)
            .background(c.glass, shape)
            .border(1.dp, c.glassBorder, shape)
            .padding(padding),
        content = content
    )
}

/** Round brand-colour mark for a wallet type. */
@Composable
fun WalletBadge(type: String, size: Dp = 40.dp, colorOverride: Long? = null) {
    val k = Catalog.kind(type)
    Box(
        Modifier.size(size).background(Color(colorOverride ?: k.color), RoundedCornerShape(size * 0.32f)),
        contentAlignment = Alignment.Center
    ) {
        Text(
            k.glyph, color = Color.White, fontWeight = FontWeight.Bold,
            fontSize = (size.value * (if (k.glyph.length > 1) 0.36f else 0.44f)).sp
        )
    }
}

/** App mark: a ledger card with a rising line. */
@Composable
fun AppLogo(size: Dp = 56.dp, progress: Float = 1f) {
    val primary = MaterialTheme.colorScheme.primary
    val onPrimary = MaterialTheme.colorScheme.onPrimary
    Box(Modifier.size(size).background(primary, RoundedCornerShape(size * 0.3f)), contentAlignment = Alignment.Center) {
        Canvas(Modifier.size(size * 0.6f)) {
            val w = this.size.width; val h = this.size.height
            val stroke = Stroke(width = w * 0.09f, cap = StrokeCap.Round)
            drawRoundRect(onPrimary.copy(alpha = 0.35f), Offset(0f, h * 0.12f), Size(w, h * 0.76f), CornerRadius(w * 0.14f), style = stroke)
            val pts = listOf(Offset(w * 0.18f, h * 0.66f), Offset(w * 0.42f, h * 0.48f), Offset(w * 0.6f, h * 0.58f), Offset(w * 0.84f, h * 0.3f))
            val n = ((pts.size - 1) * progress).coerceIn(0f, (pts.size - 1).toFloat())
            for (i in 0 until pts.size - 1) {
                val segP = (n - i).coerceIn(0f, 1f)
                if (segP <= 0f) break
                val a = pts[i]; val b = pts[i + 1]
                drawLine(onPrimary, a, Offset(a.x + (b.x - a.x) * segP, a.y + (b.y - a.y) * segP), strokeWidth = w * 0.1f, cap = StrokeCap.Round)
            }
            if (progress >= 1f) drawCircle(onPrimary, radius = w * 0.08f, center = pts.last())
        }
    }
}

@Composable
fun PrimaryButton(text: String, modifier: Modifier = Modifier, enabled: Boolean = true, onClick: () -> Unit) {
    val bg by animateColorAsState(
        if (enabled) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.outlineVariant, label = "btn"
    )
    Box(
        modifier
            .springClick(enabled, onClick)
            .clip(RoundedCornerShape(16.dp))
            .background(bg)
            .padding(horizontal = 22.dp, vertical = 14.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(text, color = MaterialTheme.colorScheme.onPrimary, fontWeight = FontWeight.SemiBold)
    }
}

@Composable
fun SecondaryButton(text: String, modifier: Modifier = Modifier, onClick: () -> Unit) {
    Box(
        modifier
            .springClick(onClick = onClick)
            .clip(RoundedCornerShape(16.dp))
            .border(1.dp, MaterialTheme.colorScheme.outline, RoundedCornerShape(16.dp))
            .padding(horizontal = 18.dp, vertical = 13.dp),
        contentAlignment = Alignment.Center
    ) {
        Text(text, color = MaterialTheme.colorScheme.onSurface, fontWeight = FontWeight.Medium)
    }
}

@Composable
fun SectionLabel(text: String, modifier: Modifier = Modifier) {
    Text(
        text.uppercase(), modifier = modifier.padding(start = 4.dp, bottom = 8.dp),
        style = MaterialTheme.typography.labelMedium, color = LocalHisabColors.current.muted
    )
}

/** Segmented selector (e.g. Light / Dark / System). */
@Composable
fun <T> Segmented(options: List<Pair<T, String>>, selected: T, onSelect: (T) -> Unit, modifier: Modifier = Modifier) {
    Row(
        modifier
            .clip(RoundedCornerShape(14.dp))
            .background(MaterialTheme.colorScheme.surfaceVariant)
            .padding(4.dp),
        horizontalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        options.forEach { (value, label) ->
            val on = value == selected
            val bg by animateColorAsState(if (on) MaterialTheme.colorScheme.surface else Color.Transparent, label = "seg")
            Box(
                Modifier.weight(1f).clip(RoundedCornerShape(11.dp)).background(bg)
                    .clickable { onSelect(value) }.padding(vertical = 10.dp),
                contentAlignment = Alignment.Center
            ) {
                Text(
                    label, fontSize = 14.sp,
                    fontWeight = if (on) FontWeight.SemiBold else FontWeight.Normal,
                    color = if (on) MaterialTheme.colorScheme.onSurface else MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}

/** Selectable chip used for types and filters. */
@Composable
fun Chip(text: String, selected: Boolean, color: Color? = null, onClick: () -> Unit) {
    val accent = color ?: MaterialTheme.colorScheme.primary
    val bg by animateColorAsState(if (selected) accent else MaterialTheme.colorScheme.surfaceVariant, label = "chip")
    Box(
        Modifier.springClick(onClick = onClick).clip(RoundedCornerShape(50)).background(bg)
            .padding(horizontal = 14.dp, vertical = 8.dp)
    ) {
        Text(
            text, fontSize = 13.sp, fontWeight = FontWeight.Medium,
            color = if (selected) Color.White else MaterialTheme.colorScheme.onSurfaceVariant
        )
    }
}

/** 3x4 number pad for PIN entry. */
@Composable
fun PinPad(onDigit: (Char) -> Unit, onDelete: () -> Unit, extra: (() -> Unit)? = null) {
    val rows = listOf("123", "456", "789")
    Column(verticalArrangement = Arrangement.spacedBy(12.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        rows.forEach { r -> Row(horizontalArrangement = Arrangement.spacedBy(20.dp)) { r.forEach { d -> PadKey({ onDigit(d) }) { Text(d.toString(), fontSize = 26.sp) } } } }
        Row(horizontalArrangement = Arrangement.spacedBy(20.dp)) {
            if (extra != null) PadKey(extra) { Icon(Icons.Default.Lock, null, tint = MaterialTheme.colorScheme.primary) }
            else Box(Modifier.size(72.dp))
            PadKey({ onDigit('0') }) { Text("0", fontSize = 26.sp) }
            PadKey(onDelete) { Icon(Icons.AutoMirrored.Filled.ArrowBack, null) }
        }
    }
}

@Composable
private fun PadKey(onClick: () -> Unit, content: @Composable RowScope.() -> Unit) {
    Row(
        Modifier.size(72.dp).springClick(onClick = onClick).clip(CircleShape)
            .background(MaterialTheme.colorScheme.surfaceVariant.copy(alpha = 0.7f)),
        horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically, content = content
    )
}

@Composable
fun Divider(modifier: Modifier = Modifier) {
    Box(modifier.fillMaxWidth().height(1.dp).background(MaterialTheme.colorScheme.outlineVariant.copy(alpha = 0.6f)))
}

@Composable
fun HSpace(w: Dp) = Box(Modifier.width(w))
