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
import androidx.compose.foundation.layout.Spacer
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
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.rakib.freelancerhisab.data.Catalog
import com.rakib.freelancerhisab.ui.theme.hc

/** Springy press animation used by every tappable element. */
fun Modifier.springClick(enabled: Boolean = true, pressedScale: Float = 0.96f, onClick: () -> Unit): Modifier = composed {
    val src = remember { MutableInteractionSource() }
    val pressed by src.collectIsPressedAsState()
    val s by animateFloatAsState(
        if (pressed) pressedScale else 1f,
        spring(dampingRatio = Spring.DampingRatioMediumBouncy, stiffness = Spring.StiffnessMedium),
        label = "press"
    )
    this.scale(s).clickable(interactionSource = src, indication = null, enabled = enabled, onClick = onClick)
}

/** Money text uses tabular figures so digits line up. */
fun TextStyle.tnum(): TextStyle = copy(fontFeatureSettings = "tnum")

/** The app's card: solid surface, hairline border, soft ambient shadow. */
@Composable
fun GlassCard(
    modifier: Modifier = Modifier,
    shape: Shape = RoundedCornerShape(22.dp),
    padding: Dp = 18.dp,
    color: Color = hc.card,
    content: @Composable ColumnScope.() -> Unit
) {
    val c = hc
    Column(
        modifier
            .shadow(if (c.dark) 0.dp else 10.dp, shape, ambientColor = c.shadow, spotColor = c.shadow)
            .clip(shape)
            .background(color)
            .border(1.dp, c.line.copy(alpha = if (c.dark) 1f else 0.7f), shape)
            .padding(padding),
        content = content
    )
}

/** Brand mark for a wallet type (rounded square). */
@Composable
fun WalletBadge(type: String, size: Dp = 40.dp, colorOverride: Long? = null) {
    val k = Catalog.kind(type)
    Box(
        Modifier.size(size).clip(RoundedCornerShape(size * 0.3f)).background(Color(colorOverride ?: k.color)),
        contentAlignment = Alignment.Center
    ) {
        Text(
            k.glyph, color = Color.White, fontWeight = FontWeight.ExtraBold,
            fontSize = (size.value * (if (k.glyph.length > 1) 0.34f else 0.42f)).sp,
            style = MaterialTheme.typography.labelLarge
        )
    }
}

/** App mark: a ledger card with a rising line. [progress] draws the line in. */
@Composable
fun AppLogo(size: Dp = 56.dp, progress: Float = 1f, bg: Color = hc.accent, fg: Color = hc.onAccent) {
    Box(Modifier.size(size).clip(RoundedCornerShape(size * 0.3f)).background(bg), contentAlignment = Alignment.Center) {
        Canvas(Modifier.size(size * 0.6f)) {
            val w = this.size.width; val h = this.size.height
            drawRoundRect(
                fg.copy(alpha = 0.35f), Offset(0f, h * 0.12f), Size(w, h * 0.76f), CornerRadius(w * 0.14f),
                style = Stroke(width = w * 0.08f, cap = StrokeCap.Round)
            )
            val pts = listOf(Offset(w * 0.18f, h * 0.66f), Offset(w * 0.42f, h * 0.48f), Offset(w * 0.6f, h * 0.58f), Offset(w * 0.84f, h * 0.3f))
            val n = ((pts.size - 1) * progress).coerceIn(0f, (pts.size - 1).toFloat())
            for (i in 0 until pts.size - 1) {
                val segP = (n - i).coerceIn(0f, 1f)
                if (segP <= 0f) break
                val a = pts[i]; val b = pts[i + 1]
                drawLine(fg, a, Offset(a.x + (b.x - a.x) * segP, a.y + (b.y - a.y) * segP), strokeWidth = w * 0.1f, cap = StrokeCap.Round)
            }
            if (progress >= 1f) drawCircle(fg, radius = w * 0.08f, center = pts.last())
        }
    }
}

@Composable
fun PrimaryButton(
    text: String, modifier: Modifier = Modifier, enabled: Boolean = true,
    icon: ImageVector? = null, color: Color = hc.accent, onClick: () -> Unit
) {
    val c = hc
    val bg by animateColorAsState(if (enabled) color else c.line, label = "btn")
    Row(
        modifier
            .springClick(enabled, onClick = onClick)
            .clip(RoundedCornerShape(16.dp))
            .background(bg)
            .padding(horizontal = 20.dp, vertical = 15.dp),
        horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically
    ) {
        if (icon != null) { Icon(icon, null, tint = c.onAccent, modifier = Modifier.size(18.dp)); Spacer(Modifier.width(8.dp)) }
        Text(text, color = if (enabled) c.onAccent else c.muted, style = MaterialTheme.typography.labelLarge, maxLines = 1)
    }
}

@Composable
fun SecondaryButton(text: String, modifier: Modifier = Modifier, icon: ImageVector? = null, onClick: () -> Unit) {
    val c = hc
    Row(
        modifier
            .springClick(onClick = onClick)
            .clip(RoundedCornerShape(16.dp))
            .background(c.cardAlt)
            .padding(horizontal = 18.dp, vertical = 15.dp),
        horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically
    ) {
        if (icon != null) { Icon(icon, null, tint = c.ink, modifier = Modifier.size(18.dp)); Spacer(Modifier.width(8.dp)) }
        Text(text, color = c.ink, style = MaterialTheme.typography.labelLarge, maxLines = 1)
    }
}

/** Square icon action with a label underneath (wallet detail actions). */
@Composable
fun ActionTile(icon: ImageVector, label: String, modifier: Modifier = Modifier, tint: Color = hc.ink, bg: Color = hc.card, onClick: () -> Unit) {
    Column(modifier.springClick(onClick = onClick), horizontalAlignment = Alignment.CenterHorizontally) {
        Box(Modifier.size(52.dp).clip(RoundedCornerShape(18.dp)).background(bg), contentAlignment = Alignment.Center) {
            Icon(icon, null, tint = tint, modifier = Modifier.size(22.dp))
        }
        Spacer(Modifier.height(6.dp))
        Text(label, style = MaterialTheme.typography.labelSmall, color = tint, maxLines = 1, overflow = TextOverflow.Ellipsis)
    }
}

@Composable
fun SectionLabel(text: String, modifier: Modifier = Modifier, trailing: (@Composable () -> Unit)? = null) {
    Row(modifier.fillMaxWidth().padding(start = 4.dp, end = 4.dp, top = 6.dp, bottom = 2.dp), verticalAlignment = Alignment.CenterVertically) {
        Text(text, style = MaterialTheme.typography.titleSmall, color = hc.muted, modifier = Modifier.weight(1f))
        trailing?.invoke()
    }
}

/** Segmented selector. */
@Composable
fun <T> Segmented(options: List<Pair<T, String>>, selected: T, onSelect: (T) -> Unit, modifier: Modifier = Modifier) {
    val c = hc
    Row(
        modifier.clip(RoundedCornerShape(14.dp)).background(c.cardAlt).padding(4.dp),
        horizontalArrangement = Arrangement.spacedBy(4.dp)
    ) {
        options.forEach { (value, label) ->
            val on = value == selected
            val bg by animateColorAsState(if (on) c.card else Color.Transparent, spring(stiffness = Spring.StiffnessMediumLow), label = "seg")
            Box(
                Modifier.weight(1f)
                    .shadow(if (on && !c.dark) 2.dp else 0.dp, RoundedCornerShape(11.dp))
                    .clip(RoundedCornerShape(11.dp)).background(bg)
                    .clickable { onSelect(value) }.padding(vertical = 9.dp),
                contentAlignment = Alignment.Center
            ) {
                Text(label, style = MaterialTheme.typography.labelLarge, maxLines = 1, color = if (on) c.ink else c.muted)
            }
        }
    }
}

/** Selectable chip used for types and filters. */
@Composable
fun Chip(text: String, selected: Boolean, color: Color? = null, onClick: () -> Unit) {
    val c = hc
    val accent = color ?: c.accent
    val bg by animateColorAsState(if (selected) accent else c.cardAlt, label = "chip")
    Box(
        Modifier.springClick(onClick = onClick).clip(RoundedCornerShape(50)).background(bg)
            .padding(horizontal = 14.dp, vertical = 8.dp)
    ) {
        Text(text, style = MaterialTheme.typography.labelMedium, color = if (selected) Color.White else c.muted, maxLines = 1)
    }
}

/** Small status pill. */
@Composable
fun Pill(text: String, color: Color, modifier: Modifier = Modifier) {
    Box(modifier.clip(RoundedCornerShape(50)).background(color.copy(alpha = 0.14f)).padding(horizontal = 9.dp, vertical = 3.dp)) {
        Text(text, style = MaterialTheme.typography.labelSmall, color = color, maxLines = 1)
    }
}

/** 3x4 number pad for PIN entry. */
@Composable
fun PinPad(onDigit: (Char) -> Unit, onDelete: () -> Unit, extra: (() -> Unit)? = null) {
    val rows = listOf("123", "456", "789")
    Column(verticalArrangement = Arrangement.spacedBy(14.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        rows.forEach { r ->
            Row(horizontalArrangement = Arrangement.spacedBy(22.dp)) {
                r.forEach { d -> PadKey({ onDigit(d) }) { Text(d.toString(), style = MaterialTheme.typography.headlineSmall) } }
            }
        }
        Row(horizontalArrangement = Arrangement.spacedBy(22.dp)) {
            if (extra != null) PadKey(extra) { Icon(Icons.Default.Lock, null, tint = hc.accent) } else Box(Modifier.size(72.dp))
            PadKey({ onDigit('0') }) { Text("0", style = MaterialTheme.typography.headlineSmall) }
            PadKey(onDelete) { Icon(Icons.AutoMirrored.Filled.ArrowBack, null) }
        }
    }
}

@Composable
private fun PadKey(onClick: () -> Unit, content: @Composable RowScope.() -> Unit) {
    Row(
        Modifier.size(72.dp).springClick(pressedScale = 0.9f, onClick = onClick).clip(CircleShape).background(hc.cardAlt),
        horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically, content = content
    )
}

@Composable
fun Divider(modifier: Modifier = Modifier) {
    Box(modifier.fillMaxWidth().height(1.dp).background(hc.line))
}

/** Settings-style row: tinted icon square, title, optional subtitle, trailing slot. */
@Composable
fun ListRow(
    icon: ImageVector?, title: String, subtitle: String? = null, iconTint: Color = hc.accent,
    onClick: (() -> Unit)? = null, trailing: (@Composable () -> Unit)? = null
) {
    val c = hc
    Row(
        Modifier.fillMaxWidth().then(if (onClick != null) Modifier.clickable(onClick = onClick) else Modifier).padding(vertical = 10.dp),
        verticalAlignment = Alignment.CenterVertically
    ) {
        if (icon != null) {
            Box(Modifier.size(36.dp).clip(RoundedCornerShape(11.dp)).background(iconTint.copy(alpha = 0.13f)), contentAlignment = Alignment.Center) {
                Icon(icon, null, tint = iconTint, modifier = Modifier.size(19.dp))
            }
            Spacer(Modifier.width(14.dp))
        }
        Column(Modifier.weight(1f)) {
            Text(title, style = MaterialTheme.typography.titleSmall, color = c.ink)
            if (subtitle != null) Text(subtitle, style = MaterialTheme.typography.bodySmall, color = c.muted)
        }
        trailing?.invoke()
    }
}
