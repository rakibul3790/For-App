package com.rakib.inknest

import kotlin.math.PI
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
    // Pooled dab buffers, grown to the largest region seen: dab() used to allocate two fresh
    // full-region IntArrays (up to ~2.5 MB each at radius 400) on every move event.
    private var readBuf = IntArray(0)
    private var writeBuf = IntArray(0)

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
        val need = w * h
        if (readBuf.size < need) readBuf = IntArray(need)
        if (writeBuf.size < need) writeBuf = IntArray(need)
        val src = readBuf
        val out = writeBuf
        read(src, x0, y0, w, h)
        src.copyInto(out, 0, 0, need)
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

    private fun read(out: IntArray, x0: Int, y0: Int, w: Int, h: Int) {
        java.util.Arrays.fill(out, 0, w * h, 0)
        val tx0 = x0 / TILE; val tx1 = (x0 + w - 1) / TILE
        val ty0 = y0 / TILE; val ty1 = (y0 + h - 1) / TILE
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val t = layer.tiles[ty * doc.cols + tx] ?: continue
            val sx = max(x0, tx * TILE); val ex = min(x0 + w, (tx + 1) * TILE)
            val sy = max(y0, ty * TILE); val ey = min(y0 + h, (ty + 1) * TILE)
            if (sx >= ex || sy >= ey) continue
            t.bitmap.getPixels(out, (sy - y0) * w + (sx - x0), w, sx - tx * TILE, sy - ty * TILE, ex - sx, ey - sy)
        }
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

/** Hold the pen still at the end of a stroke to turn it into a clean line, triangle, rectangle, polygon, circle or ellipse. */
object QuickShape {
    enum class Kind { LINE, POLYLINE, TRIANGLE, RECT, POLYGON, CIRCLE, ELLIPSE }
    class Result(val points: FloatArray, val kind: Kind) {
        val isLine get() = kind == Kind.LINE
    }

    private fun segDist(px: Float, py: Float, ax: Float, ay: Float, bx: Float, by: Float): Float {
        val dx = bx - ax; val dy = by - ay
        val l2 = dx * dx + dy * dy
        if (l2 < 1e-6f) return hypot(px - ax, py - ay)
        val t = (((px - ax) * dx + (py - ay) * dy) / l2).coerceIn(0f, 1f)
        return hypot(px - (ax + t * dx), py - (ay + t * dy))
    }

    /** Ramer–Douglas–Peucker on points [a..b]; returns kept indexes (without b). */
    private fun rdp(xs: FloatArray, ys: FloatArray, a: Int, b: Int, eps: Float, out: MutableList<Int>) {
        var maxD = 0f; var idx = -1
        for (i in a + 1 until b) {
            val d = segDist(xs[i], ys[i], xs[a], ys[a], xs[b], ys[b])
            if (d > maxD) { maxD = d; idx = i }
        }
        if (idx >= 0 && maxD > eps) { rdp(xs, ys, a, idx, eps, out); rdp(xs, ys, idx, b, eps, out) }
        else out.add(a)
    }

    private fun polyError(xs: FloatArray, ys: FloatArray, n: Int, vx: FloatArray, vy: FloatArray, closed: Boolean): Float {
        val m = vx.size
        var sum = 0f
        for (i in 0 until n) {
            var best = Float.MAX_VALUE
            val segs = if (closed) m else m - 1
            for (k in 0 until segs) {
                val k2 = (k + 1) % m
                best = min(best, segDist(xs[i], ys[i], vx[k], vy[k], vx[k2], vy[k2]))
            }
            sum += best
        }
        return sum / n
    }

    private fun angleAt(ax: Float, ay: Float, bx: Float, by: Float, cx: Float, cy: Float): Double {
        val a1 = kotlin.math.atan2((ay - by).toDouble(), (ax - bx).toDouble())
        val a2 = kotlin.math.atan2((cy - by).toDouble(), (cx - bx).toDouble())
        var d = kotlin.math.abs(a1 - a2)
        if (d > PI) d = 2 * PI - d
        return Math.toDegrees(d)
    }

    fun detect(xs: FloatArray, ys: FloatArray, n: Int): Result? {
        if (n < 6) return null
        var len = 0f
        var minX = Float.MAX_VALUE; var maxX = -Float.MAX_VALUE; var minY = Float.MAX_VALUE; var maxY = -Float.MAX_VALUE
        for (i in 0 until n) {
            if (i > 0) len += hypot(xs[i] - xs[i - 1], ys[i] - ys[i - 1])
            minX = min(minX, xs[i]); maxX = max(maxX, xs[i]); minY = min(minY, ys[i]); maxY = max(maxY, ys[i])
        }
        if (len < 20f) return null
        val diag = hypot(maxX - minX, maxY - minY)
        val ax = xs[0]; val ay = ys[0]; val bx = xs[n - 1]; val by = ys[n - 1]
        val d = hypot(bx - ax, by - ay)

        // Straight line
        if (d > 0.8f * len) {
            var maxDev = 0f
            for (i in 0 until n) maxDev = max(maxDev, segDist(xs[i], ys[i], ax, ay, bx, by))
            if (maxDev <= max(3f, d * 0.07f)) return Result(floatArrayOf(ax, ay, bx, by), Kind.LINE)
        }
        val eps = max(4f, diag * 0.07f)
        val closed = d < 0.22f * len || d < diag * 0.18f

        if (!closed) {
            // a zig-zag / angle made of 2–3 straight segments
            val keep = ArrayList<Int>()
            rdp(xs, ys, 0, n - 1, eps, keep); keep.add(n - 1)
            if (keep.size in 3..4) {
                val vx = FloatArray(keep.size) { xs[keep[it]] }; val vy = FloatArray(keep.size) { ys[keep[it]] }
                if (polyError(xs, ys, n, vx, vy, false) < eps * 0.35f) {
                    val out = FloatArray(keep.size * 2); for (k in keep.indices) { out[k * 2] = vx[k]; out[k * 2 + 1] = vy[k] }
                    return Result(out, Kind.POLYLINE)
                }
            }
            return null
        }

        // Ellipse fit (used both as a candidate and to judge polygons)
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
        var eErr = 0f
        for (i in 0 until n) {
            val dx = xs[i] - ccx; val dy = ys[i] - ccy
            val u = (dx * c + dy * s) / ra; val v = (-dx * s + dy * c) / rb
            eErr += kotlin.math.abs(kotlin.math.sqrt(u * u + v * v) - 1f)
        }
        eErr /= n
        val ellipsePx = eErr * (ra + rb) / 2f

        // Polygon candidate: split the loop at the point farthest from the start, simplify both halves
        var far = 0; var farD = 0f
        for (i in 0 until n) { val dd = hypot(xs[i] - ax, ys[i] - ay); if (dd > farD) { farD = dd; far = i } }
        val keep = ArrayList<Int>()
        rdp(xs, ys, 0, far, eps, keep)
        rdp(xs, ys, far, n - 1, eps, keep)
        // merge the start/end vertex if the loop closes on itself
        val verts = keep.distinct().toMutableList()
        if (verts.size >= 2 && hypot(xs[verts.last()] - xs[verts[0]], ys[verts.last()] - ys[verts[0]]) < eps * 1.5f) verts.removeAt(verts.size - 1)
        // drop nearly straight vertices
        var changed = true
        while (changed && verts.size > 3) {
            changed = false
            for (k in verts.indices) {
                val p0 = verts[(k - 1 + verts.size) % verts.size]; val p1 = verts[k]; val p2 = verts[(k + 1) % verts.size]
                if (angleAt(xs[p0], ys[p0], xs[p1], ys[p1], xs[p2], ys[p2]) > 155.0) { verts.removeAt(k); changed = true; break }
            }
        }
        if (verts.size in 3..6) {
            val vx = FloatArray(verts.size) { xs[verts[it]] }; val vy = FloatArray(verts.size) { ys[verts[it]] }
            val pErr = polyError(xs, ys, n, vx, vy, true)
            val limit = if (verts.size <= 4) 0.75f else 0.45f
            if (pErr < ellipsePx * limit || (eErr > 0.16f && pErr < eps * 0.45f)) {
                var px = vx; var py = vy
                var kind = when (verts.size) { 3 -> Kind.TRIANGLE; else -> Kind.POLYGON }
                if (verts.size == 4) {
                    var square = true
                    for (k in 0 until 4) {
                        val ang = angleAt(vx[(k + 3) % 4], vy[(k + 3) % 4], vx[k], vy[k], vx[(k + 1) % 4], vy[(k + 1) % 4])
                        if (kotlin.math.abs(ang - 90.0) > 20.0) square = false
                    }
                    if (square) {
                        // rectangle: average edge direction, snapped to horizontal when close
                        var sumA = 0.0
                        for (k in 0 until 4) {
                            var a = kotlin.math.atan2((vy[(k + 1) % 4] - vy[k]).toDouble(), (vx[(k + 1) % 4] - vx[k]).toDouble())
                            while (a < 0) a += PI / 2
                            while (a >= PI / 2) a -= PI / 2
                            if (a > PI / 4) a -= PI / 2
                            sumA += a
                        }
                        var rot = sumA / 4
                        if (kotlin.math.abs(Math.toDegrees(rot)) < 7) rot = 0.0
                        val rc = cos(rot).toFloat(); val rs = sin(rot).toFloat()
                        val qx = vx.average().toFloat(); val qy = vy.average().toFloat()
                        var u0 = Float.MAX_VALUE; var u1 = -Float.MAX_VALUE; var w0 = Float.MAX_VALUE; var w1 = -Float.MAX_VALUE
                        for (k in 0 until 4) {
                            val dx = vx[k] - qx; val dy = vy[k] - qy
                            val u = dx * rc + dy * rs; val w = -dx * rs + dy * rc
                            u0 = min(u0, u); u1 = max(u1, u); w0 = min(w0, w); w1 = max(w1, w)
                        }
                        val cu = floatArrayOf(u0, u1, u1, u0); val cw = floatArrayOf(w0, w0, w1, w1)
                        px = FloatArray(4) { qx + cu[it] * rc - cw[it] * rs }
                        py = FloatArray(4) { qy + cu[it] * rs + cw[it] * rc }
                        kind = Kind.RECT
                    }
                }
                // RECHECK 4 — close with the first vertex only: the old list
                // repeated the first TWO vertices, so the snapped shape
                // re-traced its first edge and painted it twice.
                val out = FloatArray((px.size + 1) * 2)
                for (k in 0 until px.size + 1) { out[k * 2] = px[k % px.size]; out[k * 2 + 1] = py[k % px.size] }
                return Result(out, kind)
            }
        }

        if (eErr > 0.2f) return null
        val circle = min(ra, rb) / max(ra, rb) > 0.86f
        if (circle) { val rr = (ra + rb) / 2f; ra = rr; rb = rr }
        val steps = max(48, ((ra + rb) * 3.2f / 3f).toInt()).coerceAtMost(720)
        // RECHECK 4 — steps + 1 points close the loop exactly: the old
        // steps + 3 overshot a full turn by two steps and re-traced arc.
        val pts = FloatArray((steps + 1) * 2)
        val sdx = ax - ccx; val sdy = ay - ccy
        val start = kotlin.math.atan2((-sdx * s + sdy * c) / rb, (sdx * c + sdy * s) / ra)
        for (k in 0 until steps + 1) {
            val t = start + (k.toFloat() / steps) * (2 * Math.PI.toFloat())
            val u = ra * cos(t); val v = rb * sin(t)
            pts[k * 2] = ccx + u * c - v * s
            pts[k * 2 + 1] = ccy + u * s + v * c
        }
        return Result(pts, if (circle) Kind.CIRCLE else Kind.ELLIPSE)
    }
}
