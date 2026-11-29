package com.rakib.ledgerly

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.exponentialDecay
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.ui.draw.clip
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.gestures.rememberDraggableState
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.width
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathEffect
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.clipRect
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.drawText
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.rememberTextMeasurer
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.launch
import java.time.LocalDate
import java.time.YearMonth
import java.time.temporal.ChronoUnit
import kotlin.math.floor
import kotlin.math.roundToInt

enum class Granularity { DAY, MONTH }

/**
 * Spending over time that can be dragged sideways. The newest day (or month) sits at the right
 * edge; drag right to go back in time, drag left to come forward again — never past today.
 * Tap a bar or point to see its exact amount.
 */
@Composable
fun TrendChart(
    today: LocalDate,
    granularity: Granularity,
    type: String,                         // "bar" | "line"
    visible: Int = if (granularity == Granularity.DAY) 10 else 6,
    height: Dp = 180.dp,
    onOpen: ((LocalDate) -> Unit)? = null,
) {
    // Totals per slot. Slot 0 = today (or this month), slot 1 = the one before, …
    val dayTotals = remember(Store.expenses.size, Store.expenses.sumOf { it.updated }) {
        Store.expenses.groupBy { it.date }.mapValues { it.value.total() }
    }
    val monthTotals = remember(dayTotals) {
        dayTotals.entries.groupBy { YearMonth.from(it.key) }.mapValues { e -> e.value.sumOf { it.value } }
    }
    val thisMonth = YearMonth.from(today)
    val earliest = dayTotals.keys.minOrNull() ?: today
    val totalSlots = if (granularity == Granularity.DAY)
        (ChronoUnit.DAYS.between(earliest, today).toInt() + 1).coerceAtLeast(30)
    else (ChronoUnit.MONTHS.between(YearMonth.from(earliest), thisMonth).toInt() + 1).coerceAtLeast(12)

    fun slotDate(slot: Int): LocalDate =
        if (granularity == Granularity.DAY) today.minusDays(slot.toLong()) else thisMonth.minusMonths(slot.toLong()).atDay(1)

    fun slotValue(slot: Int): Double =
        if (slot < 0) 0.0
        else if (granularity == Granularity.DAY) dayTotals[today.minusDays(slot.toLong())] ?: 0.0
        else monthTotals[thisMonth.minusMonths(slot.toLong())] ?: 0.0

    val maxOffset = (totalSlots - visible).coerceAtLeast(0).toFloat()
    val offset = remember(granularity) { Animatable(0f) }
    LaunchedEffect(maxOffset) { offset.updateBounds(0f, maxOffset) }
    val scope = rememberCoroutineScope()
    var selected by remember(granularity) { mutableIntStateOf(-1) }
    var widthPx by remember { mutableStateOf(1f) }
    val slotPx = widthPx / visible

    // Scale follows the visible window and eases when it changes.
    val firstSlot = floor(offset.value).toInt()
    val windowMax = (firstSlot..(firstSlot + visible + 1)).maxOf { slotValue(it) }.coerceAtLeast(1.0).toFloat()
    val scale = remember(granularity) { Animatable(windowMax) }
    LaunchedEffect(windowMax) { scale.animateTo(windowMax, tween(260)) }
    val grow = remember(granularity, type) { Animatable(0f) }
    LaunchedEffect(granularity, type) { grow.animateTo(1f, tween(650)) }

    val accent = P.accent
    val muted = P.muted
    val faint = P.faint
    val line = P.line
    val card = P.card
    val text = P.text
    val measurer = rememberTextMeasurer()
    val labelStyle = TextStyle(fontSize = 11.sp, color = faint)
    val labelStrong = TextStyle(fontSize = 11.sp, color = accent, fontWeight = FontWeight.SemiBold)
    val tipStyle = TextStyle(fontSize = 12.sp, color = text, fontWeight = FontWeight.SemiBold)
    val density = LocalDensity.current
    val labelArea = with(density) { 22.dp.toPx() }
    val topPad = with(density) { 30.dp.toPx() }

    // Range caption + sum of what's on screen
    val rightSlot = offset.value.roundToInt()
    val leftSlot = rightSlot + visible - 1
    val rangeSum = (rightSlot..leftSlot).sumOf { slotValue(it) }
    val caption = if (granularity == Granularity.DAY) dateShort(slotDate(leftSlot)) + " – " + dateShort(slotDate(rightSlot))
        else monthShort(slotDate(leftSlot).monthValue) + " " + digits(slotDate(leftSlot).year) + " – " + monthShort(slotDate(rightSlot).monthValue) + " " + digits(slotDate(rightSlot).year)

    Column {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(caption, style = MaterialTheme.typography.bodyMedium, color = muted, modifier = Modifier.weight(1f))
            Text(money(rangeSum), style = MaterialTheme.typography.titleMedium, color = text, fontWeight = FontWeight.SemiBold)
        }
        Spacer(Modifier.height(10.dp))
        Canvas(
            Modifier
                .fillMaxWidth()
                .height(height)
                .draggable(
                    orientation = Orientation.Horizontal,
                    state = rememberDraggableState { delta ->
                        selected = -1
                        scope.launch { offset.snapTo((offset.value + delta / slotPx).coerceIn(0f, maxOffset)) }
                    },
                    onDragStopped = { velocity ->
                        scope.launch {
                            offset.animateDecay(velocity / slotPx, exponentialDecay(frictionMultiplier = 1.6f))
                            offset.animateTo(offset.value.roundToInt().toFloat().coerceIn(0f, maxOffset), tween(220))
                        }
                    },
                )
                .pointerInput(granularity, slotPx, onOpen) {
                    detectTapGestures(
                        onTap = { pos ->
                            // slot under the finger: the right edge is slot `offset`
                            val slot = floor(offset.value + (widthPx - pos.x) / slotPx).toInt()
                            selected = if (selected == slot || slot < 0) -1 else slot
                        },
                        onDoubleTap = { pos ->
                            val slot = floor(offset.value + (widthPx - pos.x) / slotPx).toInt()
                            if (slot >= 0 && granularity == Granularity.DAY) onOpen?.invoke(slotDate(slot))
                        },
                    )
                },
        ) {
            widthPx = size.width
            val plotH = size.height - labelArea - topPad
            val baseY = topPad + plotH
            // grid
            for (g in 0..3) {
                val y = topPad + plotH * g / 3f
                drawLine(line, Offset(0f, y), Offset(size.width, y), strokeWidth = 1f,
                    pathEffect = if (g == 3) null else PathEffect.dashPathEffect(floatArrayOf(6f, 6f)))
            }
            val o = offset.value
            val first = floor(o).toInt()
            val maxV = scale.value
            fun xOf(slot: Int) = size.width - (slot - o + 0.5f) * slotPx
            fun yOf(v: Double) = baseY - (v / maxV).toFloat() * plotH * grow.value

            clipRect(0f, 0f, size.width, size.height) {
                if (type == "line") {
                    val pts = (first - 1..first + visible + 1).filter { it >= 0 && it < totalSlots + 1 }.map { Offset(xOf(it), yOf(slotValue(it))) }
                    if (pts.size >= 2) {
                        val path = Path().apply {
                            moveTo(pts[0].x, pts[0].y)
                            for (i in 1 until pts.size) {
                                val p0 = pts[i - 1]; val p1 = pts[i]
                                val cx = (p0.x + p1.x) / 2f
                                cubicTo(cx, p0.y, cx, p1.y, p1.x, p1.y)
                            }
                        }
                        val area = Path().apply {
                            addPath(path)
                            lineTo(pts.last().x, baseY); lineTo(pts.first().x, baseY); close()
                        }
                        drawPath(area, Brush.verticalGradient(listOf(accent.copy(alpha = 0.22f), accent.copy(alpha = 0.0f)), startY = topPad, endY = baseY))
                        drawPath(path, accent, style = Stroke(width = 2.5.dp.toPx(), cap = StrokeCap.Round))
                        pts.forEachIndexed { idx, p ->
                            val slot = first - 1 + idx
                            if (slot >= 0 && slotValue(slot) > 0) {
                                drawCircle(card, 4.5.dp.toPx(), p)
                                drawCircle(accent, if (slot == selected) 4.5.dp.toPx() else 3.dp.toPx(), p)
                            }
                        }
                    }
                } else {
                    val barW = (slotPx * 0.56f).coerceAtMost(26.dp.toPx())
                    for (slot in first..first + visible + 1) {
                        if (slot < 0) continue
                        val v = slotValue(slot)
                        if (v <= 0) continue
                        val top = yOf(v)
                        val color = when {
                            selected == -1 && slot == 0 -> accent
                            selected == -1 -> accent.copy(alpha = 0.55f)
                            slot == selected -> accent
                            else -> accent.copy(alpha = 0.3f)
                        }
                        drawRoundRect(
                            color = color,
                            topLeft = Offset(xOf(slot) - barW / 2f, top),
                            size = Size(barW, (baseY - top).coerceAtLeast(2f)),
                            cornerRadius = CornerRadius(5.dp.toPx(), 5.dp.toPx()),
                        )
                    }
                }
                // x labels
                for (slot in first..first + visible + 1) {
                    if (slot < 0) continue
                    val d = slotDate(slot)
                    val label = if (granularity == Granularity.DAY) {
                        if (d.dayOfMonth == 1) monthShort(d.monthValue).take(if (longNames) 4 else 3) else digits(d.dayOfMonth)
                    } else monthShort(d.monthValue).take(if (longNames) 4 else 3)
                    val st = if (slot == 0) labelStrong else labelStyle
                    val m = measurer.measure(label, st)
                    drawText(m, topLeft = Offset(xOf(slot) - m.size.width / 2f, baseY + 6.dp.toPx()))
                }
            }
            // tooltip
            if (selected >= 0) {
                val v = slotValue(selected)
                val d = slotDate(selected)
                val label = (if (granularity == Granularity.DAY) dateShort(d) else monthName(d.monthValue) + " " + digits(d.year)) + "  ·  " + money(v)
                val m = measurer.measure(label, tipStyle)
                val cx = xOf(selected).coerceIn(m.size.width / 2f + 6f, size.width - m.size.width / 2f - 6f)
                val padH = 10.dp.toPx(); val padV = 6.dp.toPx()
                val boxW = m.size.width + padH * 2; val boxH = m.size.height + padV * 2
                val left = (cx - boxW / 2f).coerceIn(0f, size.width - boxW)
                drawLine(accent.copy(alpha = 0.5f), Offset(xOf(selected), boxH + 2f), Offset(xOf(selected), baseY), strokeWidth = 1.5f,
                    pathEffect = PathEffect.dashPathEffect(floatArrayOf(5f, 5f)))
                drawRoundRect(card, topLeft = Offset(left, 0f), size = Size(boxW, boxH), cornerRadius = CornerRadius(8.dp.toPx()))
                drawRoundRect(line, topLeft = Offset(left, 0f), size = Size(boxW, boxH), cornerRadius = CornerRadius(8.dp.toPx()), style = Stroke(1.dp.toPx()))
                drawText(m, topLeft = Offset(left + padH, padV))
            }
        }
    }
}

/** Small two-option switch used above charts. */
@Composable
fun MiniToggle(options: List<String>, selected: Int, onSelect: (Int) -> Unit) {
    Row(
        Modifier
            .clip(RoundedCornerShape(8.dp))
            .background(P.line.copy(alpha = 0.6f))
            .padding(2.dp),
    ) {
        options.forEachIndexed { i, o ->
            val sel = i == selected
            Text(
                o,
                style = MaterialTheme.typography.labelMedium,
                color = if (sel) P.text else P.muted,
                modifier = Modifier
                    .clip(RoundedCornerShape(6.dp))
                    .background(if (sel) P.card else Color.Transparent)
                    .clickable { onSelect(i) }
                    .padding(horizontal = 10.dp, vertical = 5.dp),
            )
            if (i < options.lastIndex) Spacer(Modifier.width(2.dp))
        }
    }
}
