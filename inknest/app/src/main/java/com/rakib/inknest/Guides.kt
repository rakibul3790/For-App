package com.rakib.inknest

import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.RectF
import org.json.JSONArray
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin
import kotlin.math.sqrt

enum class GridType {
    NONE, SQUARE, THIRDS, GOLDEN, DIAGONAL, ISOMETRIC, PERSPECTIVE_1, PERSPECTIVE_2, RADIAL, FACE, DIVISIONS, CUSTOM
}

/**
 * Drawing guides / grids. Coordinates are canvas pixels; positions such as vanishing points and
 * custom lines are stored as fractions (0..1) of the canvas so they survive any canvas size.
 * With "drawing assist" on, strokes snap to straight lines along the grid directions.
 */
class Guides {
    var type = GridType.NONE
    var size = 120
    var opacity = 0.55f
    var assist = false
    var divisions = 4
    var vp1x = 0.5f
    var vp2x = 0.9f
    var horizon = 0.42f
    var lineColor = C.ACCENT
    /** Custom guide lines: x1, y1, x2, y2 as fractions of the canvas. */
    val custom = ArrayList<FloatArray>()

    private val main = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE; strokeWidth = 0f }
    private val faint = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE; strokeWidth = 0f }
    private val oval = RectF()

    fun load(p: Prefs) {
        type = try { GridType.valueOf(p.gridType) } catch (e: Exception) { GridType.NONE }
        size = p.gridSize.coerceAtLeast(4); opacity = p.gridOpacity; assist = p.gridAssist; divisions = p.gridDivisions
        vp1x = p.gridVp1; vp2x = p.gridVp2; horizon = p.gridHorizon; lineColor = p.gridColor
        custom.clear(); custom.addAll(linesFromJson(p.gridCustom))
    }

    fun save(p: Prefs) {
        p.gridType = type.name; p.gridSize = size; p.gridOpacity = opacity; p.gridAssist = assist
        p.gridDivisions = divisions; p.gridVp1 = vp1x; p.gridVp2 = vp2x; p.gridHorizon = horizon; p.gridColor = lineColor
        p.gridCustom = linesToJson(custom)
    }

    // ------------------------------------------------------------ drawing

    fun draw(c: Canvas, w: Float, h: Float) {
        if (type == GridType.NONE) return
        val a = (opacity * 255f).toInt().coerceIn(20, 255)
        main.color = lineColor; main.alpha = a
        faint.color = lineColor; faint.alpha = (a * 0.5f).toInt()
        when (type) {
            GridType.NONE -> {}
            GridType.SQUARE -> { family(c, w, h, 0.0, size.toFloat(), faint); family(c, w, h, PI / 2, size.toFloat(), faint) }
            GridType.THIRDS -> fractions(c, w, h, floatArrayOf(1 / 3f, 2 / 3f))
            GridType.GOLDEN -> fractions(c, w, h, floatArrayOf(0.382f, 0.618f))
            GridType.DIAGONAL -> {
                c.drawLine(0f, 0f, w, h, main); c.drawLine(w, 0f, 0f, h, main)
                c.drawLine(w / 2, 0f, w / 2, h, main); c.drawLine(0f, h / 2, w, h / 2, main)
                val s2 = min(w, h)
                c.drawLine(0f, 0f, s2, s2, faint); c.drawLine(w, 0f, w - s2, s2, faint)
                c.drawLine(0f, h, s2, h - s2, faint); c.drawLine(w, h, w - s2, h - s2, faint)
            }
            GridType.ISOMETRIC -> {
                family(c, w, h, PI / 6, size.toFloat(), faint)
                family(c, w, h, 5 * PI / 6, size.toFloat(), faint)
                family(c, w, h, PI / 2, size * cos(PI / 6).toFloat(), faint)
            }
            GridType.PERSPECTIVE_1 -> {
                val vx = vp1x * w; val vy = horizon * h
                c.drawLine(0f, vy, w, vy, main)
                rays(c, vx, vy, w, h, 36, main)
                family(c, w, h, 0.0, size.toFloat() * 1.5f, faint)
                family(c, w, h, PI / 2, size.toFloat() * 1.5f, faint)
                c.drawCircle(vx, vy, 6f, main)
            }
            GridType.PERSPECTIVE_2 -> {
                val vy = horizon * h
                c.drawLine(0f, vy, w, vy, main)
                rays(c, vp1x * w, vy, w, h, 28, main)
                rays(c, vp2x * w, vy, w, h, 28, faint)
                family(c, w, h, PI / 2, size.toFloat() * 1.5f, faint)
                c.drawCircle(vp1x * w, vy, 6f, main); c.drawCircle(vp2x * w, vy, 6f, faint)
            }
            GridType.RADIAL -> {
                rays(c, w / 2, h / 2, w, h, 36, faint)
                if (size < 4) return // a 0/negative spacing would loop forever (ANR)
                var r = size.toFloat()
                val maxR = sqrt(w * w + h * h) / 2
                while (r < maxR) { c.drawCircle(w / 2, h / 2, r, main); r += size }
            }
            GridType.FACE -> face(c, w, h)
            GridType.DIVISIONS -> {
                val n = divisions.coerceAtLeast(2)
                for (i in 1 until n) {
                    val x = w * i / n; val y = h * i / n
                    c.drawLine(x, 0f, x, h, main); c.drawLine(0f, y, w, y, main)
                }
            }
            GridType.CUSTOM -> for (l in custom) extended(c, l[0] * w, l[1] * h, l[2] * w, l[3] * h, w, h, main)
        }
    }

    private fun fractions(c: Canvas, w: Float, h: Float, fr: FloatArray) {
        for (f in fr) { c.drawLine(w * f, 0f, w * f, h, main); c.drawLine(0f, h * f, w, h * f, main) }
    }

    /** Parallel lines at angle [ang] (radians), [spacing] apart, covering the canvas. */
    private fun family(c: Canvas, w: Float, h: Float, ang: Double, spacing: Float, p: Paint) {
        if (spacing < 4f) return
        val dx = cos(ang).toFloat(); val dy = sin(ang).toFloat()
        val nx = -dy; val ny = dx
        val ks = floatArrayOf(0f, w * nx, h * ny, w * nx + h * ny)
        val kMin = ks.min(); val kMax = ks.max()
        val big = w + h
        var k = (kotlin.math.floor(kMin / spacing) * spacing)
        var guard = 0
        while (k <= kMax && guard < 4000) {
            val px = nx * k; val py = ny * k
            c.drawLine(px - dx * big, py - dy * big, px + dx * big, py + dy * big, p)
            k += spacing; guard++
        }
    }

    private fun rays(c: Canvas, x: Float, y: Float, w: Float, h: Float, n: Int, p: Paint) {
        val big = (w + h) * 2
        for (i in 0 until n) {
            val a = i * 2 * PI / n
            c.drawLine(x, y, x + (cos(a) * big).toFloat(), y + (sin(a) * big).toFloat(), p)
        }
    }

    private fun extended(c: Canvas, x1: Float, y1: Float, x2: Float, y2: Float, w: Float, h: Float, p: Paint) {
        val dx = x2 - x1; val dy = y2 - y1
        val len = sqrt(dx * dx + dy * dy)
        if (len < 1f) return
        val ux = dx / len; val uy = dy / len
        val big = w + h
        c.drawLine(x1 - ux * big, y1 - uy * big, x1 + ux * big, y1 + uy * big, p)
    }

    /** Face proportion guide: oval, centre line, brow / eye / nose / mouth lines, five-eye width rule. */
    private fun face(c: Canvas, w: Float, h: Float) {
        val fw = min(w, h / 1.4f) * 0.56f
        val fh = fw * 1.38f
        val cx = w / 2; val cy = h * 0.47f
        oval.set(cx - fw / 2, cy - fh / 2, cx + fw / 2, cy + fh / 2)
        c.drawOval(oval, main)
        c.drawLine(cx, oval.top - fh * 0.08f, cx, oval.bottom + fh * 0.06f, main)
        val lines = floatArrayOf(-0.32f, -0.13f, 0f, 0.2f, 0.31f) // hairline, brows, eyes, nose, mouth
        for ((i, f) in lines.withIndex()) {
            val y = cy + f * fh
            c.drawLine(oval.left - fw * 0.12f, y, oval.right + fw * 0.12f, y, if (i == 2) main else faint)
        }
        val eyeY = cy
        for (k in 1..4) {
            val x = oval.left + fw * k / 5f
            c.drawLine(x, eyeY - fh * 0.05f, x, eyeY + fh * 0.05f, faint)
        }
        // ears between brow and nose lines
        c.drawLine(oval.left, cy - 0.13f * fh, oval.left, cy + 0.2f * fh, faint)
        c.drawLine(oval.right, cy - 0.13f * fh, oval.right, cy + 0.2f * fh, faint)
    }

    // ------------------------------------------------------------ drawing assist

    /** Allowed stroke directions (radians) for a stroke starting at (x, y). */
    fun directions(x: Float, y: Float, w: Float, h: Float): FloatArray {
        val hz = horizon * h
        return when (type) {
            GridType.NONE -> FloatArray(0)
            GridType.SQUARE, GridType.THIRDS, GridType.GOLDEN, GridType.DIVISIONS, GridType.FACE -> floatArrayOf(0f, (PI / 2).toFloat())
            GridType.DIAGONAL -> floatArrayOf(0f, (PI / 4).toFloat(), (PI / 2).toFloat(), (3 * PI / 4).toFloat())
            GridType.ISOMETRIC -> floatArrayOf((PI / 6).toFloat(), (PI / 2).toFloat(), (5 * PI / 6).toFloat())
            GridType.PERSPECTIVE_1 -> floatArrayOf(atan2(hz - y, vp1x * w - x), 0f, (PI / 2).toFloat())
            GridType.PERSPECTIVE_2 -> floatArrayOf(atan2(hz - y, vp1x * w - x), atan2(hz - y, vp2x * w - x), (PI / 2).toFloat())
            GridType.RADIAL -> floatArrayOf(atan2(h / 2 - y, w / 2 - x))
            GridType.CUSTOM -> FloatArray(custom.size) { i -> val l = custom[i]; atan2((l[3] - l[1]) * h, (l[2] - l[0]) * w) }
        }
    }

    /** The allowed direction closest to the way the pen started moving (lines have no front/back). */
    fun pick(dirs: FloatArray, mx: Float, my: Float): Float? {
        if (dirs.isEmpty()) return null
        val a = atan2(my, mx)
        var best = dirs[0]; var bestD = Float.MAX_VALUE
        for (d in dirs) {
            var diff = abs(a - d) % PI.toFloat()
            if (diff > PI / 2) diff = PI.toFloat() - diff
            if (diff < bestD) { bestD = diff; best = d }
        }
        return best
    }

    companion object {
        // Bounded LRU: evicted previews are recycled. The key includes a content hash of the
        // custom lines — two different line sets with the same count used to share one preview.
        private val previews = object : LinkedHashMap<String, android.graphics.Bitmap>(8, 0.75f, true) {
            override fun removeEldestEntry(eldest: MutableMap.MutableEntry<String, android.graphics.Bitmap>?): Boolean {
                val evict = size > 8
                if (evict) try { eldest?.value?.recycle() } catch (_: Throwable) { }
                return evict
            }
        }

        /** Small picture of a grid type for the chooser. */
        fun preview(t: GridType, custom: List<FloatArray>, w: Int, h: Int): android.graphics.Bitmap {
            val customHash = if (t == GridType.CUSTOM) custom.joinToString(";") { it.joinToString(",") }.hashCode() else 0
            val key = "${t.name}:$w:$h:$customHash"
            previews[key]?.let { return it }
            val b = android.graphics.Bitmap.createBitmap(w, h, android.graphics.Bitmap.Config.ARGB_8888)
            val c = Canvas(b)
            c.drawColor(0xFFFFFFFF.toInt())
            val g = Guides()
            g.type = t; g.opacity = 1f; g.size = (w / 6).coerceAtLeast(6); g.divisions = 4
            g.custom.addAll(if (custom.isEmpty()) listOf(floatArrayOf(0.2f, 0.8f, 0.8f, 0.2f), floatArrayOf(0.15f, 0.3f, 0.85f, 0.35f)) else custom)
            g.main.strokeWidth = 1.6f; g.faint.strokeWidth = 1.2f
            c.save(); c.clipRect(0, 0, w, h)
            g.draw(c, w.toFloat(), h.toFloat())
            c.restore()
            previews[key] = b
            return b
        }

        fun linesFromJson(s: String): List<FloatArray> = try {
            val a = JSONArray(s)
            (0 until a.length()).map { i ->
                val o = a.getJSONArray(i)
                floatArrayOf(o.getDouble(0).toFloat(), o.getDouble(1).toFloat(), o.getDouble(2).toFloat(), o.getDouble(3).toFloat())
            }
        } catch (e: Exception) { emptyList() }

        fun linesToJson(l: List<FloatArray>): String {
            val a = JSONArray()
            for (f in l) a.put(JSONArray().apply { for (v in f) put(v.toDouble()) })
            return a.toString()
        }

        fun unused(x: Float) = max(x, 0f)
    }
}
