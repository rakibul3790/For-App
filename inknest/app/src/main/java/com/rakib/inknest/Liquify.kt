package com.rakib.inknest

import kotlin.math.ceil
import kotlin.math.cos
import kotlin.math.floor
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin

enum class LiquifyMode { PUSH, PINCH, EXPAND, TWIRL_CW, TWIRL_CCW }

/**
 * Bends the pixels of the active layer under the brush, to fix proportions without redrawing:
 * push (drag pixels along), pinch / expand (shrink or grow around the centre), twirl.
 */
class LiquifyEngine(
    private val doc: Document,
    private val layer: Layer,
    private val mode: LiquifyMode,
    radius: Float,
    private val strength: Float
) {
    val edit = TileEdit(layer)
    var touched = false
        private set

    private val r = radius.coerceIn(4f, 400f)
    private var lx = 0f
    private var ly = 0f

    fun begin(x: Float, y: Float, p: Float) {
        lx = x; ly = y
        if (mode != LiquifyMode.PUSH) dab(x, y, 0f, 0f, p)
    }

    fun add(x: Float, y: Float, p: Float) {
        val d = hypot(x - lx, y - ly)
        val step = max(1.5f, r * 0.12f)
        if (d < step) return
        val n = (d / step).toInt()
        var px = lx; var py = ly
        for (i in 1..n) {
            val f = i * step / d
            val nx = lx + (x - lx) * f
            val ny = ly + (y - ly) * f
            dab(nx, ny, nx - px, ny - py, p)
            px = nx; py = ny
        }
        lx = px; ly = py
    }

    fun end() {}

    private fun dab(cx: Float, cy: Float, dx: Float, dy: Float, p: Float) {
        val press = 0.35f + 0.65f * p.coerceIn(0f, 1f)
        val k = strength.coerceIn(0f, 1f) * press
        val margin = ceil(r * 0.3f + hypot(dx, dy) * 2f + 3f).toInt()
        val x0 = max(0, floor(cx - r).toInt() - margin)
        val y0 = max(0, floor(cy - r).toInt() - margin)
        val x1 = min(doc.width - 1, ceil(cx + r).toInt() + margin)
        val y1 = min(doc.height - 1, ceil(cy + r).toInt() + margin)
        if (x0 > x1 || y0 > y1) return
        val w = x1 - x0 + 1
        val h = y1 - y0 + 1
        val src = read(x0, y0, w, h)
        val out = src.copyOf()
        val r2 = r * r
        val ix0 = max(x0, floor(cx - r).toInt()); val ix1 = min(x1, ceil(cx + r).toInt())
        val iy0 = max(y0, floor(cy - r).toInt()); val iy1 = min(y1, ceil(cy + r).toInt())
        var any = false
        for (y in iy0..iy1) {
            val fy = y + 0.5f - cy
            for (x in ix0..ix1) {
                val fx = x + 0.5f - cx
                val d2 = fx * fx + fy * fy
                if (d2 >= r2) continue
                val t = 1f - d2 / r2
                val wgt = t * t * k
                var sx: Float; var sy: Float
                when (mode) {
                    LiquifyMode.PUSH -> { sx = x + 0.5f - dx * wgt * 1.6f; sy = y + 0.5f - dy * wgt * 1.6f }
                    LiquifyMode.PINCH -> { val f = 1f + 0.12f * wgt; sx = cx + fx * f; sy = cy + fy * f }
                    LiquifyMode.EXPAND -> { val f = 1f - 0.12f * wgt; sx = cx + fx * f; sy = cy + fy * f }
                    LiquifyMode.TWIRL_CW, LiquifyMode.TWIRL_CCW -> {
                        val ang = (if (mode == LiquifyMode.TWIRL_CW) -0.18f else 0.18f) * wgt
                        val c = cos(ang); val s = sin(ang)
                        sx = cx + fx * c - fy * s; sy = cy + fx * s + fy * c
                    }
                }
                val v = sample(src, w, h, sx - x0 - 0.5f, sy - y0 - 0.5f)
                val li = (y - y0) * w + (x - x0)
                if (v != out[li]) { out[li] = v; any = true }
            }
        }
        if (!any) return
        write(out, x0, y0, w, h, ix0, iy0, ix1, iy1)
    }

    /** Bilinear sample in premultiplied space (avoids dark fringes around strokes). */
    private fun sample(src: IntArray, w: Int, h: Int, x: Float, y: Float): Int {
        val xf = x.coerceIn(0f, (w - 1).toFloat()); val yf = y.coerceIn(0f, (h - 1).toFloat())
        val xi = min(floor(xf).toInt(), w - 2).coerceAtLeast(0)
        val yi = min(floor(yf).toInt(), h - 2).coerceAtLeast(0)
        val ax = (xf - xi).coerceIn(0f, 1f); val ay = (yf - yi).coerceIn(0f, 1f)
        val x2 = min(xi + 1, w - 1); val y2 = min(yi + 1, h - 1)
        val c00 = src[yi * w + xi]; val c10 = src[yi * w + x2]; val c01 = src[y2 * w + xi]; val c11 = src[y2 * w + x2]
        val w00 = (1 - ax) * (1 - ay); val w10 = ax * (1 - ay); val w01 = (1 - ax) * ay; val w11 = ax * ay
        fun a(c: Int) = (c ushr 24) / 255f
        val a00 = a(c00); val a10 = a(c10); val a01 = a(c01); val a11 = a(c11)
        val aa = a00 * w00 + a10 * w10 + a01 * w01 + a11 * w11
        if (aa <= 0.002f) return 0
        fun ch(shift: Int): Int {
            val v = (((c00 shr shift) and 255) * a00 * w00 + ((c10 shr shift) and 255) * a10 * w10 +
                ((c01 shr shift) and 255) * a01 * w01 + ((c11 shr shift) and 255) * a11 * w11) / aa
            return v.toInt().coerceIn(0, 255)
        }
        return ((aa * 255f + 0.5f).toInt().coerceIn(0, 255) shl 24) or (ch(16) shl 16) or (ch(8) shl 8) or ch(0)
    }

    private fun read(x0: Int, y0: Int, w: Int, h: Int): IntArray {
        val out = IntArray(w * h)
        val tx0 = x0 / TILE; val tx1 = (x0 + w - 1) / TILE
        val ty0 = y0 / TILE; val ty1 = (y0 + h - 1) / TILE
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val t = layer.tiles[ty * doc.cols + tx] ?: continue
            val sx = max(x0, tx * TILE); val ex = min(x0 + w, (tx + 1) * TILE)
            val sy = max(y0, ty * TILE); val ey = min(y0 + h, (ty + 1) * TILE)
            if (sx >= ex || sy >= ey) continue
            t.bitmap.getPixels(out, (sy - y0) * w + (sx - x0), w, sx - tx * TILE, sy - ty * TILE, ex - sx, ey - sy)
        }
        return out
    }

    private fun write(buf: IntArray, x0: Int, y0: Int, w: Int, h: Int, ix0: Int, iy0: Int, ix1: Int, iy1: Int) {
        val tx0 = ix0 / TILE; val tx1 = ix1 / TILE
        val ty0 = iy0 / TILE; val ty1 = iy1 / TILE
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val sx = max(ix0, tx * TILE); val ex = min(ix1 + 1, (tx + 1) * TILE)
            val sy = max(iy0, ty * TILE); val ey = min(iy1 + 1, (ty + 1) * TILE)
            if (sx >= ex || sy >= ey) continue
            val idx = ty * doc.cols + tx
            val existing0 = layer.tiles[idx]
            val existing: Tile
            if (existing0 == null) {
                // only create a tile if something lands in it
                var has = false
                loop@ for (y in sy until ey) for (x in sx until ex) if ((buf[(y - y0) * w + (x - x0)] ushr 24) != 0) { has = true; break@loop }
                if (!has) continue
                edit.record(idx)
                existing = Tile.blank()
                layer.tiles[idx] = existing
            } else { edit.record(idx); existing = existing0 }
            existing.bitmap.setPixels(buf, (sy - y0) * w + (sx - x0), w, sx - tx * TILE, sy - ty * TILE, ex - sx, ey - sy)
            layer.dirty.add(idx)
            touched = true
        }
        layer.thumbDirty = true
    }
}

/** Hold the pen still at the end of a stroke to turn it into a clean line, circle or ellipse. */
object QuickShape {
    class Result(val points: FloatArray, val isLine: Boolean, val isCircle: Boolean)

    fun detect(xs: FloatArray, ys: FloatArray, n: Int): Result? {
        if (n < 6) return null
        var len = 0f
        for (i in 1 until n) len += hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1])
        if (len < 20f) return null
        val ax = xs[0]; val ay = ys[0]; val bx = xs[n - 1]; val by = ys[n - 1]
        val d = hypot(bx - ax, by - ay)

        // Straight line?
        if (d > 0.75f * len) {
            var maxDev = 0f
            for (i in 0 until n) {
                val dev = kotlin.math.abs((bx - ax) * (ay - ys[i]) - (ax - xs[i]) * (by - ay)) / max(d, 1e-3f)
                if (dev > maxDev) maxDev = dev
            }
            if (maxDev <= max(3f, d * 0.07f)) return Result(floatArrayOf(ax, ay, bx, by), true, false)
        }

        // Closed loop → ellipse
        if (d < 0.22f * len) {
            var mx = 0f; var my = 0f
            for (i in 0 until n) { mx += xs[i]; my += ys[i] }
            mx /= n; my /= n
            var sxx = 0f; var syy = 0f; var sxy = 0f
            for (i in 0 until n) { val dx = xs[i] - mx; val dy = ys[i] - my; sxx += dx * dx; syy += dy * dy; sxy += dx * dy }
            val theta = 0.5f * kotlin.math.atan2(2f * sxy, sxx - syy)
            val c = cos(theta); val s = sin(theta)
            var minU = Float.MAX_VALUE; var maxU = -Float.MAX_VALUE; var minV = Float.MAX_VALUE; var maxV = -Float.MAX_VALUE
            for (i in 0 until n) {
                val dx = xs[i] - mx; val dy = ys[i] - my
                val u = dx * c + dy * s; val v = -dx * s + dy * c
                minU = min(minU, u); maxU = max(maxU, u); minV = min(minV, v); maxV = max(maxV, v)
            }
            var ra = (maxU - minU) / 2f; var rb = (maxV - minV) / 2f
            if (ra < 4f || rb < 4f) return null
            val ccx = mx + c * (maxU + minU) / 2f - s * (maxV + minV) / 2f
            val ccy = my + s * (maxU + minU) / 2f + c * (maxV + minV) / 2f
            // check fit quality
            var err = 0f
            for (i in 0 until n) {
                val dx = xs[i] - ccx; val dy = ys[i] - ccy
                val u = (dx * c + dy * s) / ra; val v = (-dx * s + dy * c) / rb
                err += kotlin.math.abs(kotlin.math.sqrt(u * u + v * v) - 1f)
            }
            if (err / n > 0.2f) return null
            val circle = min(ra, rb) / max(ra, rb) > 0.86f
            if (circle) { val rr = (ra + rb) / 2f; ra = rr; rb = rr }
            val steps = max(48, ((ra + rb) * 3.2f / 3f).toInt()).coerceAtMost(720)
            val pts = FloatArray((steps + 3) * 2)
            // start at the angle nearest the stroke's start so it looks continuous
            val sdx = ax - ccx; val sdy = ay - ccy
            val start = kotlin.math.atan2((-sdx * s + sdy * c) / rb, (sdx * c + sdy * s) / ra)
            for (k in 0 until steps + 3) {
                val t = start + (k.toFloat() / steps) * (2 * Math.PI.toFloat())
                val u = ra * cos(t); val v = rb * sin(t)
                pts[k * 2] = ccx + u * c - v * s
                pts[k * 2 + 1] = ccy + u * s + v * c
            }
            return Result(pts, false, circle)
        }
        return null
    }
}
