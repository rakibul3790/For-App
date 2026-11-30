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
import androidx.compose.ui.graphics.luminance
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.text.drawText
import androidx.compose.ui.text.rememberTextMeasurer
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.min

/**
 * Opening animation ("Market Line"): a small finance graph builds itself — axes, grid, a rising market line
 * whose bars come up as the line reaches them — then the chart turns 90° and its three bars become the
 * Ledgerly logo on its white card, with the name and "Speak · Track · Save" under it. Colours follow the
 * chosen app theme (light or dark). The logo then holds still and the screen fades into the app.
 * Everything is drawn on a 40 × 40 grid (the logo card), sized from the short side of the screen.
 */
@Composable
fun SplashChart(onDone: () -> Unit) {
    var t by remember { mutableFloatStateOf(0f) }
    var skip by remember { mutableStateOf(false) }
    var fade by remember { mutableFloatStateOf(1f) }
    val geo = remember { SplashGeo() }
    val measurer = rememberTextMeasurer()
    val p = P
    val dark = p.bg.luminance() < 0.3f
    val tc = remember(Prefs.palette, dark) { SplashColors.of(Prefs.palette, dark, p) }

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
        Modifier.fillMaxSize().graphicsLayer { alpha = fade }.background(p.bg)
            .clickable(interactionSource = remember { MutableInteractionSource() }, indication = null) { skip = true },
    ) {
        Canvas(Modifier.fillMaxSize()) {
            val u = min(size.width, size.height) / 100f          // 1 unit = 1% of the short side
            val time = t
            // the lockup (card + name + tagline) is centred, so the card sits a little above the middle
            val c = Offset(size.width / 2f, size.height / 2f - 12.5f * u)
            geo.drawCard(this, time, c, u, tc)
            geo.drawChart(this, time, c, u, tc) { text, x, y, a ->
                val style = TextStyle(fontSize = (1.9f * u * 1.4f).toSp(), color = tc.muted.copy(alpha = a))
                val layout = measurer.measure(text, style)
                drawText(layout, topLeft = Offset(x - layout.size.width, y - layout.size.height / 2f))
            }
            // name (first letter in the theme colour) and the tagline, rising in under the logo
            val nk = geo.nameK(time)
            if (nk > 0f) {
                val name = buildAnnotatedString {
                    withStyle(SpanStyle(color = tc.brand)) { append("L") }
                    append("edgerly")
                }
                val nl = measurer.measure(name, TextStyle(fontSize = (11.6f * u).toSp(), fontWeight = FontWeight.Bold,
                    letterSpacing = (-0.23f * u).toSp(), color = tc.text.copy(alpha = nk)), softWrap = false)
                val top = size.height / 2f + 14.5f * u + (1f - nk) * 2.4f * u
                drawText(nl, topLeft = Offset(size.width / 2f - nl.size.width / 2f, top))
                val tk = geo.tagK(time)
                if (tk > 0f) {
                    val tl = measurer.measure("Speak · Track · Save", TextStyle(fontSize = (4.2f * u).toSp(), fontWeight = FontWeight.Medium,
                        letterSpacing = (0.25f * u).toSp(), color = tc.muted.copy(alpha = tk)), softWrap = false)
                    drawText(tl, topLeft = Offset(size.width / 2f - tl.size.width / 2f, size.height / 2f + 14.5f * u + nl.size.height + 1.6f * u + (1f - tk) * 2f * u))
                }
            }
        }
    }
}

/** Colours for the opening animation, matched to the chosen app theme (light and dark sets). */
private class SplashColors(
    val bg: Color, val text: Color, val muted: Color, val grid: Color, val axis: Color,
    val logo1: Color, val logo2: Color, val logo3: Color,
    val brand: Color, val deep: Color, val lineA: Color, val lineB: Color, val rim: Color, val shadow: Color,
) {
    companion object {
        // brand (the "L"), arrow, line gradient and card rim for each theme — light / dark
        private val extra = mapOf(
            "gold" to (listOf(0xFFD9A441, 0xFF0F1F45, 0xFFE7B95A, 0xFFB07A22, 0xFFEFE6D2) to listOf(0xFFE0B354, 0xFFB98A2E, 0xFFF0D9A6, 0xFFE0B354, 0xFF2A2A1E)),
            "emerald" to (listOf(0xFF0B8457, 0xFF06603E, 0xFF4CC395, 0xFF06603E, 0xFFDCEFE5) to listOf(0xFF34C98F, 0xFF23966A, 0xFF8ADBB8, 0xFF34C98F, 0xFF143327)),
            "indigo" to (listOf(0xFF4F46E5, 0xFF3730A3, 0xFF8F88F3, 0xFF3730A3, 0xFFE4E2FB) to listOf(0xFF8B85F5, 0xFF6C64EE, 0xFFC3BFFA, 0xFF8B85F5, 0xFF24224A)),
            "coral" to (listOf(0xFFE85D3F, 0xFFB93E25, 0xFFF49A80, 0xFFB93E25, 0xFFF8E2DA) to listOf(0xFFFF7E5F, 0xFFE8603F, 0xFFF9C7B8, 0xFFFF7E5F, 0xFF3A221B)),
            "plum" to (listOf(0xFF7C3AED, 0xFF5B21B6, 0xFFB08CF5, 0xFF5B21B6, 0xFFEBE1FC) to listOf(0xFFA78BFA, 0xFF8B5CF6, 0xFFD9C6FA, 0xFFA78BFA, 0xFF2C1F4A)),
        )

        fun of(key: String, dark: Boolean, p: Palette): SplashColors {
            val e = (extra[key] ?: extra.getValue("gold")).let { if (dark) it.second else it.first }.map { Color(it) }
            return SplashColors(
                bg = p.bg, text = p.text, muted = p.muted, grid = p.line, axis = p.muted.copy(alpha = if (dark) 0.4f else 0.33f),
                logo1 = p.logo1, logo2 = p.logo2, logo3 = p.logo3,
                brand = e[0], deep = e[1], lineA = e[2], lineB = e[3], rim = e[4],
                shadow = if (dark) Color.Black.copy(alpha = 0.45f) else Color(0xFF141E3C).copy(alpha = 0.13f),
            )
        }
    }
}

/** All timings and shapes for [SplashChart]. Times are in seconds. */
private class SplashGeo {
    companion object {
        val out = CubicBezierEasing(0.22f, 1f, 0.36f, 1f)
        val inOut = CubicBezierEasing(0.65f, 0f, 0.35f, 1f)
        val soft = CubicBezierEasing(0.45f, 0f, 0.55f, 1f)
    }

    private fun p(t: Float, s: Float, d: Float, e: CubicBezierEasing = out) = e.transform(((t - s) / d).coerceIn(0f, 1f))

    // the three bars (logo bars standing upright): left edge, top, height — bottom is y = 30
    private val barLeft = floatArrayOf(10f, 17.27f, 24.55f)
    private val barTop = floatArrayOf(19.09f, 13.64f, 8.18f)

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
        end = turn + 1.52f + 0.45f
    }

    fun nameK(t: Float) = p(t, turn + 0.72f, 0.6f)
    fun tagK(t: Float) = p(t, turn + 0.92f, 0.6f)

    private fun drawEase(k: Float) = (-(cos(PI * k) - 1) / 2).toFloat()   // even pace, never rushes

    private fun partial(m: PathMeasure, len: Float, k: Float): Path = Path().also { if (k > 0f) m.getSegment(0f, len * k, it, true) }

    /** The white logo card settles in behind the bars once they turn. */
    fun drawCard(d: DrawScope, t: Float, c: Offset, u: Float, tc: SplashColors) = with(d) {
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
                setShadowLayer(6f * u, 0f, 2.6f * u, tc.shadow.copy(alpha = tc.shadow.alpha * k).toArgb())
            }
            cv.nativeCanvas.drawRoundRect(tl.x, tl.y, tl.x + w, tl.y + w, r.x, r.y, paint)
        }
        drawRoundRect(tc.rim.copy(alpha = k), tl, Size(w, w), r, style = Stroke(0.3f * u))
    }

    /** Axes, grid, labels, market line and bars — then the turn into the logo. Drawn in grid units. */
    fun drawChart(d: DrawScope, t: Float, c: Offset, u: Float, tc: SplashColors, label: DrawScope.(String, Float, Float, Float) -> Unit) = with(d) {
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
                    if (k > 0f) drawLine(tc.grid.copy(alpha = deco), Offset(6f, y), Offset(6f + 28f * k, y), strokeWidth = 0.3f)
                }
                // axes
                val ak = p(t, 0.05f, 0.45f, inOut)
                drawPath(partial(axesMeasure, axesMeasure.length, ak), tc.axis.copy(alpha = tc.axis.alpha * deco),
                    style = Stroke(0.45f, cap = StrokeCap.Round, join = StrokeJoin.Round))
            }
            // bars rise from the bottom (y = 30) when the line reaches them
            for (i in 0..2) {
                val k = p(t, barHit[i], 0.55f)
                if (k <= 0f) continue
                val h = (30f - barTop[i]) * k
                drawRoundRect(listOf(tc.logo3, tc.logo2, tc.logo1)[i], Offset(barLeft[i], 30f - h), Size(5.45f, h), CornerRadius(min(2.725f, h / 2f)))
            }
            if (deco > 0f) {
                // the market line, with a background-coloured edge so it always reads clearly
                val lk = drawEase(((t - drawStart) / (drawEnd - drawStart)).coerceIn(0f, 1f))
                if (lk > 0f) {
                    val seg = partial(measure, lineLen, lk)
                    drawPath(seg, tc.bg.copy(alpha = deco), style = Stroke(2.65f, cap = StrokeCap.Round, join = StrokeJoin.Round))
                    drawPath(seg, Brush.linearGradient(listOf(tc.lineA, tc.lineB), Offset(4f, 26f), Offset(32f, 4f)),
                        alpha = deco, style = Stroke(1.35f, cap = StrokeCap.Round, join = StrokeJoin.Round))
                }
                val hk = p(t, drawEnd - 0.08f, 0.24f)
                if (hk > 0f) drawPath(partial(headMeasure, headMeasure.length, hk), tc.deep.copy(alpha = deco),
                    style = Stroke(1.35f, cap = StrokeCap.Round, join = StrokeJoin.Round))
                // the dot riding the tip
                val dotA = p(t, drawStart - 0.1f, 0.1f) * (1f - p(t, drawEnd, 0.14f, soft)) * deco
                if (dotA > 0f) {
                    val pos = measure.getPosition(lk * lineLen)
                    drawCircle(tc.logo2.copy(alpha = dotA), 1.2f, pos)
                    drawCircle(Color.White.copy(alpha = dotA), 1.2f, pos, style = Stroke(0.55f))
                }
            }
        }
    }
}
