package com.rakib.ledgerly

import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.withFrameNanos
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathMeasure
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.drawIntoCanvas
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.nativeCanvas
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.drawText
import androidx.compose.ui.text.rememberTextMeasurer
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.min

/**
 * Opening animation ("Market Line"): a small finance graph builds itself — axes, grid, a rising market line
 * whose bars come up as the line reaches them — then the chart turns 90° and its three bars become the
 * Ledgerly logo on its white card. The logo then holds still and the screen fades into the app.
 * Everything is drawn on a 40 × 40 grid (the logo card), sized from the short side of the screen.
 */
@Composable
fun SplashChart(onDone: () -> Unit) {
    var t by remember { mutableFloatStateOf(0f) }
    var skip by remember { mutableStateOf(false) }
    var fade by remember { mutableFloatStateOf(1f) }
    val geo = remember { SplashGeo() }
    val measurer = rememberTextMeasurer()
    val bg = P.bg
    val lineCol = P.line
    val mutedCol = P.muted

    LaunchedEffect(Unit) {
        val start = withFrameNanos { it }
        var skipAt = -1f
        while (true) {
            val now = withFrameNanos { it }
            t = (now - start) / 1_000_000_000f
            if (skip && skipAt < 0) skipAt = t
            val fadeStart = if (skipAt >= 0) skipAt else geo.end
            val fadeLen = if (skipAt >= 0) 0.22f else 0.35f
            fade = 1f - SplashGeo.soft.transform(((t - fadeStart) / fadeLen).coerceIn(0f, 1f))
            if (t >= fadeStart + fadeLen) break
        }
        onDone()
    }

    Box(
        Modifier.fillMaxSize().graphicsLayer { alpha = fade }.background(bg)
            .clickable(interactionSource = remember { MutableInteractionSource() }, indication = null) { skip = true },
    ) {
        Canvas(Modifier.fillMaxSize()) {
            val u = min(size.width, size.height) / 100f          // 1 unit = 1% of the short side
            val time = t
            val c = Offset(size.width / 2f, size.height / 2f)
            geo.drawCard(this, time, c, u)
            geo.drawChart(this, time, c, u, bg, lineCol, mutedCol) { text, x, y, a ->
                val style = TextStyle(fontSize = (1.9f * u * 1.4f).toSp(), color = mutedCol.copy(alpha = a))
                val layout = measurer.measure(text, style)
                drawText(layout, topLeft = Offset(x - layout.size.width, y - layout.size.height / 2f))
            }
        }
    }
}

/** All timings and shapes for [SplashChart]. Times are in seconds. */
private class SplashGeo {
    companion object {
        val out = CubicBezierEasing(0.22f, 1f, 0.36f, 1f)
        val inOut = CubicBezierEasing(0.65f, 0f, 0.35f, 1f)
        val soft = CubicBezierEasing(0.45f, 0f, 0.55f, 1f)
        val gold = Color(0xFFD9A441)
        val pale = Color(0xFFF0D9A6)
        val navy = Color(0xFF1F3A6E)
        val goldDark = Color(0xFFB07A22)
    }

    private fun p(t: Float, s: Float, d: Float, e: CubicBezierEasing = out) = e.transform(((t - s) / d).coerceIn(0f, 1f))

    // the three bars (logo bars standing upright): left edge, top, height — bottom is y = 30
    private val barLeft = floatArrayOf(10f, 17.27f, 24.55f)
    private val barTop = floatArrayOf(19.09f, 13.64f, 8.18f)
    private val barColor = listOf(pale, gold, navy)

    // market line (rises with small dips), in grid units
    private val pts = listOf(7f to 24f, 9.4f to 20.4f, 12.73f to 16.2f, 16.3f to 18.1f, 20f to 11.4f, 23.6f to 12.7f, 27.27f to 5.9f, 31.6f to 4.2f)
    private val line = Path().apply { moveTo(pts[0].first, pts[0].second); pts.drop(1).forEach { lineTo(it.first, it.second) } }
    private val axes = Path().apply { moveTo(6f, 6f); lineTo(6f, 31f); lineTo(34.5f, 31f) }
    private val head: Path
    private val measure = PathMeasure().apply { setPath(line, false) }
    private val lineLen = measure.length
    private val axesMeasure = PathMeasure().apply { setPath(axes, false) }
    private val headMeasure: PathMeasure

    val drawStart = 0.42f
    val drawEnd = 1.62f
    private val barHit = FloatArray(3)
    val turn: Float                       // when the chart starts turning into the logo
    val end: Float                        // when the logo has settled and held — the fade starts here

    init {
        // arrowhead pointing along the last segment
        val (ex, ey) = pts.last(); val (px, py) = pts[pts.size - 2]
        val a = kotlin.math.atan2(ey - py, ex - px); val s = (PI / 6).toFloat(); val len = 3f
        head = Path().apply {
            moveTo(ex - len * cos(a + s), ey - len * kotlin.math.sin(a + s)); lineTo(ex, ey)
            lineTo(ex - len * cos(a - s), ey - len * kotlin.math.sin(a - s))
        }
        headMeasure = PathMeasure().apply { setPath(head, false) }
        // a bar rises when the line's tip reaches it
        for (i in 0..2) {
            var hit = drawEnd
            for (k in 0..96) {
                val f = k / 96f
                if (measure.getPosition(drawEase(f) * lineLen).x >= barLeft[i] + 1.2f) { hit = drawStart + f * (drawEnd - drawStart); break }
            }
            barHit[i] = hit - 0.04f
        }
        turn = max(drawEnd + 0.38f, barHit[2] + 0.55f + 0.12f)
        end = turn + 0.98f + 0.35f
    }

    private fun drawEase(k: Float) = (-(cos(PI * k) - 1) / 2).toFloat()   // even pace, never rushes

    private fun partial(m: PathMeasure, len: Float, k: Float): Path = Path().also { if (k > 0f) m.getSegment(0f, len * k, it, true) }

    /** The white logo card settles in behind the bars once they turn. */
    fun drawCard(d: DrawScope, t: Float, c: Offset, u: Float) = with(d) {
        val k = p(t, turn + 0.33f, 0.65f)
        if (k <= 0f) return@with
        val s = 0.9f + 0.1f * k
        val w = 40f * u * s
        val tl = Offset(c.x - w / 2, c.y - w / 2)
        val r = CornerRadius(10.9f * u * s)
        drawIntoCanvas { cv ->
            val paint = android.graphics.Paint(android.graphics.Paint.ANTI_ALIAS_FLAG).apply {
                color = android.graphics.Color.WHITE
                alpha = (255 * k).toInt()
                setShadowLayer(6f * u, 0f, 2.6f * u, Color(0xFF1F3A6E).copy(alpha = 0.13f * k).toArgb())
            }
            cv.nativeCanvas.drawRoundRect(tl.x, tl.y, tl.x + w, tl.y + w, r.x, r.y, paint)
        }
        drawRoundRect(Color(0xFFEFE6D2).copy(alpha = k), tl, Size(w, w), r, style = Stroke(0.3f * u))
    }

    /** Axes, grid, labels, market line and bars — then the turn into the logo. Drawn in grid units. */
    fun drawChart(d: DrawScope, t: Float, c: Offset, u: Float, bg: Color, lineCol: Color, muted: Color, label: DrawScope.(String, Float, Float, Float) -> Unit) = with(d) {
        val turnK = p(t, turn, 0.78f, inOut)
        val scale = 1.4f - 0.4f * turnK
        val deco = 1f - p(t, turn - 0.22f, 0.2f, soft)           // graph details fade just before the turn

        // y-axis labels are drawn upright, outside the rotating group
        if (deco > 0f && turnK == 0f) {
            listOf("\$6k" to 12f, "\$4k" to 18f, "\$2k" to 24f).forEachIndexed { i, (txt, y) ->
                val a = p(t, 0.3f + i * 0.06f, 0.3f) * deco
                if (a > 0f) label(txt, c.x + (5.2f - 20f) * u * scale, c.y + (y - 20f) * u * scale, a)
            }
        }

        withTransform({
            translate(c.x, c.y)
            rotate(90f * turnK, pivot = Offset.Zero)
            scale(scale * u, scale * u, pivot = Offset.Zero)
            translate(-20f, -20f)
        }) {
            if (deco > 0f) {
                // grid
                for (i in 0..2) {
                    val k = p(t, 0.15f + i * 0.07f, 0.45f)
                    val y = 12f + i * 6f
                    if (k > 0f) drawLine(lineCol.copy(alpha = deco), Offset(6f, y), Offset(6f + 28f * k, y), strokeWidth = 0.3f)
                }
                // axes
                val ak = p(t, 0.05f, 0.45f, inOut)
                drawPath(partial(axesMeasure, axesMeasure.length, ak), Color(0xFFC7CEDA).copy(alpha = deco),
                    style = Stroke(0.45f, cap = StrokeCap.Round, join = StrokeJoin.Round))
            }
            // bars rise from the bottom (y = 30) when the line reaches them
            for (i in 0..2) {
                val k = p(t, barHit[i], 0.55f)
                if (k <= 0f) continue
                val h = (30f - barTop[i]) * k
                drawRoundRect(barColor[i], Offset(barLeft[i], 30f - h), Size(5.45f, h), CornerRadius(min(2.725f, h / 2f)))
            }
            if (deco > 0f) {
                // the market line, with a background-coloured edge so it always reads clearly
                val lk = drawEase(((t - drawStart) / (drawEnd - drawStart)).coerceIn(0f, 1f))
                if (lk > 0f) {
                    val seg = partial(measure, lineLen, lk)
                    drawPath(seg, bg.copy(alpha = deco), style = Stroke(2.65f, cap = StrokeCap.Round, join = StrokeJoin.Round))
                    drawPath(seg, Brush.linearGradient(listOf(Color(0xFFE7B95A), goldDark), Offset(4f, 26f), Offset(32f, 4f)),
                        alpha = deco, style = Stroke(1.35f, cap = StrokeCap.Round, join = StrokeJoin.Round))
                }
                val hk = p(t, drawEnd - 0.08f, 0.24f)
                if (hk > 0f) drawPath(partial(headMeasure, headMeasure.length, hk), goldDark.copy(alpha = deco),
                    style = Stroke(1.35f, cap = StrokeCap.Round, join = StrokeJoin.Round))
                // the dot riding the tip
                val dotA = p(t, drawStart - 0.1f, 0.1f) * (1f - p(t, drawEnd, 0.14f, soft)) * deco
                if (dotA > 0f) {
                    val pos = measure.getPosition(lk * lineLen)
                    drawCircle(gold.copy(alpha = dotA), 1.2f, pos)
                    drawCircle(Color.White.copy(alpha = dotA), 1.2f, pos, style = Stroke(0.55f))
                }
            }
        }
    }
}
