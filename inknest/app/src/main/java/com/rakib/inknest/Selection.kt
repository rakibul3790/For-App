package com.rakib.inknest

import android.graphics.Bitmap
import android.graphics.BlurMaskFilter
import android.graphics.Canvas
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.Path
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.graphics.RectF
import kotlin.math.PI
import kotlin.math.ceil
import kotlin.math.cos
import kotlin.math.floor
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin

enum class SelectMode { LASSO, RECT, TAP, MOVER }

/** Pixels lifted off a layer, floating above it until they are placed (committed) or cancelled. */
class FloatingSelection(val layer: Layer, val bmp: Bitmap, val edit: TileEdit, left: Int, top: Int) {
    val m = Matrix().apply { setTranslate(left.toFloat(), top.toFloat()) }
    val w: Float get() = bmp.width.toFloat()
    val h: Float get() = bmp.height.toFloat()
    /** v8 step 6 — warp: the four corners in doc coordinates, dragged
     *  independently in warp mode. Null when no warp is active. */
    var warpPts: FloatArray? = null
    private val warpM = Matrix()
    /** The transform to draw/stamp with: a true perspective warp (setPolyToPoly)
     *  when warp corners are set, else the plain move/scale/rotate matrix [m]. */
    fun effM(): Matrix {
        val pts = warpPts ?: return m
        val src = floatArrayOf(0f, 0f, w, 0f, w, h, 0f, h)
        return if (warpM.setPolyToPoly(src, 0, pts, 0, 4)) warpM else m
    }
}

object SelectionOps {
    private val dstIn = PorterDuffXfermode(PorterDuff.Mode.DST_IN)
    private val dstOut = PorterDuffXfermode(PorterDuff.Mode.DST_OUT)

    /** Lifts the pixels covered by [mask] (ARGB, alpha = selection) placed at (left, top).
     *  [feather] (v8 step 6) blurs the mask first, so the lifted edge is soft; the
     *  same blurred mask cuts the layer, so the lifted pixels match the hole.
     *  Only layer.tiles are read/cut: text layers are vector (never lifted) and
     *  layer masks are untouched, so a mask stays aligned to the layer grid. */
    private fun extract(doc: Document, layer: Layer, mask: Bitmap, left: Int, top: Int, feather: Int = 0): FloatingSelection? {
        val w = mask.width; val h = mask.height
        if (w <= 0 || h <= 0) return null
        val useMask = if (feather > 0) {
            Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888).also { b ->
                Canvas(b).drawBitmap(mask, 0f, 0f, Paint().apply {
                    maskFilter = BlurMaskFilter(feather.toFloat(), BlurMaskFilter.Blur.NORMAL)
                })
            }
        } else mask
        val bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val c = Canvas(bmp)
        val tx0 = max(0, Math.floorDiv(left, TILE)); val tx1 = min(doc.cols - 1, Math.floorDiv(left + w - 1, TILE))
        val ty0 = max(0, Math.floorDiv(top, TILE)); val ty1 = min(doc.rows - 1, Math.floorDiv(top + h - 1, TILE))
        var any = false
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val t = layer.tiles[ty * doc.cols + tx] ?: continue
            c.drawBitmap(t.bitmap, (tx * TILE - left).toFloat(), (ty * TILE - top).toFloat(), null)
            any = true
        }
        if (!any) { bmp.recycle(); if (useMask !== mask) useMask.recycle(); return null }
        c.drawBitmap(useMask, 0f, 0f, Paint().apply { xfermode = dstIn })
        if (isEmpty(bmp)) { bmp.recycle(); if (useMask !== mask) useMask.recycle(); return null }
        val edit = TileEdit(layer)
        val cut = Paint().apply { xfermode = dstOut }
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val idx = ty * doc.cols + tx
            val t = layer.tiles[idx] ?: continue
            edit.record(idx)
            val tc = t.canvas
            tc.save(); tc.translate(-tx * TILE.toFloat(), -ty * TILE.toFloat())
            tc.drawBitmap(useMask, left.toFloat(), top.toFloat(), cut)
            tc.restore()
            layer.dirty.add(idx)
        }
        layer.thumbDirty = true
        if (useMask !== mask) useMask.recycle()
        return FloatingSelection(layer, bmp, edit, left, top)
    }

    private fun isEmpty(b: Bitmap): Boolean {
        // Row-by-row with one reused row buffer, early-exiting on the first painted pixel.
        // The old code ran a sparse pass and then unconditionally allocated a full-canvas
        // IntArray (about 35 MB at A4 300 dpi) for a second full scan.
        val row = IntArray(b.width)
        for (y in 0 until b.height) {
            b.getPixels(row, 0, b.width, 0, y, b.width, 1)
            for (v in row) if ((v ushr 24) > 4) return false
        }
        return true
    }

    fun fromPath(doc: Document, layer: Layer, path: Path, feather: Int = 0): FloatingSelection? {
        val r = RectF(); path.computeBounds(r, true)
        if (!r.intersect(0f, 0f, doc.width.toFloat(), doc.height.toFloat())) return null
        val left = floor(r.left).toInt() - 1; val top = floor(r.top).toInt() - 1
        val w = ceil(r.right).toInt() - left + 2; val h = ceil(r.bottom).toInt() - top + 2
        if (w < 2 || h < 2) return null
        val mask = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val c = Canvas(mask)
        c.translate(-left.toFloat(), -top.toFloat())
        c.drawPath(path, Paint(Paint.ANTI_ALIAS_FLAG).apply { color = 0xFF000000.toInt(); style = Paint.Style.FILL })
        val fs = extract(doc, layer, mask, left, top, feather)
        mask.recycle()
        return fs
    }

    /** Taps on a drawn thing and selects all of it: every touching non-transparent pixel of the layer. */
    fun fromTap(doc: Document, layer: Layer, x: Int, y: Int, feather: Int = 0): FloatingSelection? {
        val w = doc.width; val h = doc.height
        if (x !in 0 until w || y !in 0 until h) return null
        val alpha = ByteArray(w * h)
        val tp = IntArray(TILE * TILE)
        for (ty in 0 until doc.rows) for (tx in 0 until doc.cols) {
            val t = layer.tiles[ty * doc.cols + tx] ?: continue
            t.bitmap.getPixels(tp, 0, TILE, 0, 0, TILE, TILE)
            val x0 = tx * TILE; val y0 = ty * TILE
            for (yy in 0 until min(TILE, h - y0)) for (xx in 0 until min(TILE, w - x0)) {
                val a = tp[yy * TILE + xx] ushr 24
                if (a > 0) alpha[(y0 + yy) * w + x0 + xx] = a.toByte()
            }
        }
        // find the nearest painted pixel around the tap (thin lines are hard to hit exactly)
        var sx = -1; var sy = -1
        val rad = 24
        var best = Int.MAX_VALUE
        for (yy in max(0, y - rad)..min(h - 1, y + rad)) for (xx in max(0, x - rad)..min(w - 1, x + rad)) {
            if ((alpha[yy * w + xx].toInt() and 255) > 8) {
                val d = (xx - x) * (xx - x) + (yy - y) * (yy - y)
                if (d < best) { best = d; sx = xx; sy = yy }
            }
        }
        if (sx < 0) return null
        val bits = BooleanArray(w * h)
        var stack = IntArray(4096); var sp = 0
        fun push(i: Int) { if (sp >= stack.size) stack = stack.copyOf(stack.size * 2); stack[sp++] = i }
        push(sy * w + sx); bits[sy * w + sx] = true
        var minX = sx; var maxX = sx; var minY = sy; var maxY = sy
        while (sp > 0) {
            val i = stack[--sp]
            val cx = i % w; val cy = i / w
            if (cx < minX) minX = cx; if (cx > maxX) maxX = cx; if (cy < minY) minY = cy; if (cy > maxY) maxY = cy
            // 8-connected, and bridge 1px gaps so pencil grain stays one object.
            // (A -2..+2 kernel used to bridge 2 px, merging two distinct objects 2 px apart.)
            for (dy in -1..1) for (dx in -1..1) {
                if (dx == 0 && dy == 0) continue
                val nx = cx + dx; val ny = cy + dy
                if (nx < 0 || ny < 0 || nx >= w || ny >= h) continue
                val j = ny * w + nx
                if (!bits[j] && (alpha[j].toInt() and 255) > 4) { bits[j] = true; push(j) }
            }
        }
        val left = max(0, minX - 2); val top = max(0, minY - 2)
        val bw = min(w - 1, maxX + 2) - left + 1; val bh = min(h - 1, maxY + 2) - top + 1
        val px = IntArray(bw * bh)
        for (yy in 0 until bh) for (xx in 0 until bw) {
            val gx = left + xx; val gy = top + yy
            var on = bits[gy * w + gx]
            if (!on) { // include the soft edge next to selected pixels
                loop@ for (dy in -1..1) for (dx in -1..1) {
                    val nx = gx + dx; val ny = gy + dy
                    if (nx in 0 until w && ny in 0 until h && bits[ny * w + nx]) { on = true; break@loop }
                }
            }
            if (on) px[yy * bw + xx] = 0xFF000000.toInt()
        }
        val mask = Bitmap.createBitmap(px, bw, bh, Bitmap.Config.ARGB_8888)
        val fs = extract(doc, layer, mask, left, top, feather)
        mask.recycle()
        return fs
    }

    /** Mover: lifts everything on the layer. */
    fun wholeLayer(doc: Document, layer: Layer, feather: Int = 0): FloatingSelection? {
        var minTx = Int.MAX_VALUE; var minTy = Int.MAX_VALUE; var maxTx = -1; var maxTy = -1
        for (ty in 0 until doc.rows) for (tx in 0 until doc.cols) if (layer.tiles[ty * doc.cols + tx] != null) {
            minTx = min(minTx, tx); maxTx = max(maxTx, tx); minTy = min(minTy, ty); maxTy = max(maxTy, ty)
        }
        if (maxTx < 0) return null
        val left = minTx * TILE; val top = minTy * TILE
        val w = min(doc.width, (maxTx + 1) * TILE) - left
        val h = min(doc.height, (maxTy + 1) * TILE) - top
        val mask = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        mask.eraseColor(0xFF000000.toInt())
        val fs = extract(doc, layer, mask, left, top, feather)
        mask.recycle()
        return fs
    }

    /** Paints the floating pixels into [target] (its own layer, or a new one) at their current place.
     *  Returns false when the selection lies fully off-canvas and nothing was painted. */
    fun stamp(doc: Document, fs: FloatingSelection, target: Layer, edit: TileEdit?): Boolean {
        val r = RectF(0f, 0f, fs.w, fs.h)
        fs.effM().mapRect(r)
        if (!r.intersect(0f, 0f, doc.width.toFloat(), doc.height.toFloat())) return false
        val p = Paint(Paint.FILTER_BITMAP_FLAG or Paint.ANTI_ALIAS_FLAG)
        val tx0 = floor(r.left / TILE).toInt().coerceAtLeast(0); val tx1 = floor(r.right / TILE).toInt().coerceAtMost(doc.cols - 1)
        val ty0 = floor(r.top / TILE).toInt().coerceAtLeast(0); val ty1 = floor(r.bottom / TILE).toInt().coerceAtMost(doc.rows - 1)
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val idx = ty * doc.cols + tx
            edit?.record(idx)
            val t = target.tiles[idx] ?: Tile.blank().also { target.tiles[idx] = it }
            val c = t.canvas
            c.save()
            c.translate(-tx * TILE.toFloat(), -ty * TILE.toFloat())
            c.concat(fs.effM())
            c.drawBitmap(fs.bmp, 0f, 0f, p)
            c.restore()
            target.dirty.add(idx)
        }
        target.thumbDirty = true
        return true
    }
}

enum class ShapeType { LINE, RECT, ROUND_RECT, ELLIPSE, TRIANGLE, RIGHT_TRIANGLE, DIAMOND, PENTAGON, HEXAGON, STAR, ARROW, HEART, CUSTOM }

/** Ready-made shapes as point lists (canvas pixels), drawn with the current brush. */
object ShapeGen {
    fun points(t: ShapeType, x0: Float, y0: Float, x1: Float, y1: Float): FloatArray {
        val l = min(x0, x1); val r = max(x0, x1); val tp = min(y0, y1); val b = max(y0, y1)
        val cx = (l + r) / 2; val cy = (tp + b) / 2; val rx = (r - l) / 2; val ry = (b - tp) / 2
        fun poly(vararg p: Float) = floatArrayOf(*p, p[0], p[1])
        fun regular(n: Int, start: Double): FloatArray {
            val out = FloatArray((n + 1) * 2)
            for (k in 0..n) {
                val a = start + k * 2 * PI / n
                out[k * 2] = cx + (rx * cos(a)).toFloat(); out[k * 2 + 1] = cy + (ry * sin(a)).toFloat()
            }
            return out
        }
        return when (t) {
            ShapeType.LINE -> floatArrayOf(x0, y0, x1, y1)
            ShapeType.CUSTOM -> poly(l, tp, r, tp, r, b, l, b)
            ShapeType.RECT -> poly(l, tp, r, tp, r, b, l, b)
            ShapeType.ROUND_RECT -> {
                val rad = min(rx, ry) * 0.35f
                val pts = ArrayList<Float>()
                fun arc(ccx: Float, ccy: Float, a0: Double) {
                    for (k in 0..8) { val a = a0 + k * (PI / 2) / 8; pts.add(ccx + (rad * cos(a)).toFloat()); pts.add(ccy + (rad * sin(a)).toFloat()) }
                }
                arc(r - rad, tp + rad, -PI / 2); arc(r - rad, b - rad, 0.0); arc(l + rad, b - rad, PI / 2); arc(l + rad, tp + rad, PI)
                pts.add(pts[0]); pts.add(pts[1])
                pts.toFloatArray()
            }
            ShapeType.ELLIPSE -> regular(96, 0.0)
            ShapeType.TRIANGLE -> poly(cx, tp, r, b, l, b)
            ShapeType.RIGHT_TRIANGLE -> poly(l, tp, r, b, l, b)
            ShapeType.DIAMOND -> poly(cx, tp, r, cy, cx, b, l, cy)
            ShapeType.PENTAGON -> regular(5, -PI / 2)
            ShapeType.HEXAGON -> regular(6, 0.0)
            ShapeType.STAR -> {
                val out = FloatArray(11 * 2)
                for (k in 0..10) {
                    val a = -PI / 2 + k * PI / 5
                    val f = if (k % 2 == 0) 1f else 0.42f
                    out[k * 2] = cx + (rx * f * cos(a)).toFloat(); out[k * 2 + 1] = cy + (ry * f * sin(a)).toFloat()
                }
                out
            }
            ShapeType.ARROW -> {
                val sh = ry * 0.42f; val head = (r - l) * 0.38f
                poly(l, cy - sh, r - head, cy - sh, r - head, tp, r, cy, r - head, b, r - head, cy + sh, l, cy + sh)
            }
            ShapeType.HEART -> {
                val out = FloatArray(97 * 2)
                for (k in 0..96) {
                    val a = k * 2 * PI / 96
                    val hx = 16 * sin(a) * sin(a) * sin(a)
                    val hy = 13 * cos(a) - 5 * cos(2 * a) - 2 * cos(3 * a) - cos(4 * a)
                    out[k * 2] = cx + (hx / 17.0 * rx).toFloat()
                    out[k * 2 + 1] = cy - ((hy + 2) / 17.0 * ry).toFloat()
                }
                out
            }
        }
    }

    fun path(pts: FloatArray): Path {
        val p = Path()
        if (pts.size < 4) return p
        p.moveTo(pts[0], pts[1])
        var k = 2
        while (k + 1 < pts.size) { p.lineTo(pts[k], pts[k + 1]); k += 2 }
        return p
    }

    fun isClosed(t: ShapeType) = t != ShapeType.LINE

    /** Fills the shape on the layer with a colour (recorded in [edit]). */
    fun fill(doc: Document, layer: Layer, pts: FloatArray, color: Int, edit: TileEdit) {
        val path = path(pts); path.close()
        val r = RectF(); path.computeBounds(r, true)
        if (!r.intersect(0f, 0f, doc.width.toFloat(), doc.height.toFloat())) return
        val p = Paint(Paint.ANTI_ALIAS_FLAG).apply { this.color = color or 0xFF000000.toInt(); style = Paint.Style.FILL }
        if (layer.alphaLock) p.xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_ATOP)
        val tx0 = floor(r.left / TILE).toInt().coerceAtLeast(0); val tx1 = floor(r.right / TILE).toInt().coerceAtMost(doc.cols - 1)
        val ty0 = floor(r.top / TILE).toInt().coerceAtLeast(0); val ty1 = floor(r.bottom / TILE).toInt().coerceAtMost(doc.rows - 1)
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val idx = ty * doc.cols + tx
            edit.record(idx)
            val t = layer.tiles[idx] ?: Tile.blank().also { layer.tiles[idx] = it }
            val c = t.canvas
            c.save(); c.translate(-tx * TILE.toFloat(), -ty * TILE.toFloat())
            c.drawPath(path, p)
            c.restore()
            layer.dirty.add(idx)
        }
        layer.thumbDirty = true
    }
}
