package com.rakib.inknest

import android.content.ContentValues
import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapShader
import android.graphics.BlendMode
import android.graphics.Canvas
import android.graphics.ImageDecoder
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.graphics.RectF
import android.graphics.Shader
import android.graphics.Typeface
import android.net.Uri
import android.os.Environment
import android.provider.DocumentsContract
import android.provider.MediaStore
import kotlin.math.abs
import kotlin.math.floor
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

object Renderer {
    private var checkerBmp: Bitmap? = null

    private fun checker(): Bitmap {
        checkerBmp?.let { return it }
        val px = IntArray(32 * 32) { i ->
            val x = i % 32; val y = i / 32
            if ((x / 16 + y / 16) % 2 == 0) 0xFFF2F2F2.toInt() else 0xFFD9D9D9.toInt()
        }
        return Bitmap.createBitmap(px, 32, 32, Bitmap.Config.ARGB_8888).also { checkerBmp = it }
    }

    fun drawPaper(c: Canvas, doc: Document, showChecker: Boolean = true) {
        val w = doc.width.toFloat(); val h = doc.height.toFloat()
        val p = Paint()
        if (doc.paperVisible) {
            p.color = doc.paperColor or 0xFF000000.toInt()
            c.drawRect(0f, 0f, w, h, p)
            Paper.displayBitmap(doc.paperType)?.let { bmp ->
                val tp = Paint()
                tp.shader = BitmapShader(bmp, Shader.TileMode.REPEAT, Shader.TileMode.REPEAT)
                c.drawRect(0f, 0f, w, h, tp)
            }
        } else if (showChecker) {
            p.shader = BitmapShader(checker(), Shader.TileMode.REPEAT, Shader.TileMode.REPEAT)
            c.drawRect(0f, 0f, w, h, p)
        }
    }

    /**
     * Draws all visible layers, bottom to top, with opacity, blend modes and clipping masks.
     * [referenceOnly]: if any layer is marked as reference, only those are drawn (used by fill).
     * [includeHidden]: RECHECK 4 — flatten promises "Hidden layers are merged
     * too" (both confirm strings say so), but the renderer skipped hidden
     * layers and groups, so flattening silently deleted their pixels. Only
     * flatten passes true; the canvas, export and merges keep the old behaviour.
     */
    fun drawLayers(c: Canvas, doc: Document, vis: RectF, filter: Boolean, referenceOnly: Boolean = false, includeHidden: Boolean = false) {
        val p = Paint()
        val layers = doc.layers
        if (referenceOnly && layers.any { it.reference }) {
            for (l in layers) if (l.reference) drawTiles(c, doc, l, vis, 1f, null, filter, p)
            return
        }
        drawRangeWithAdjustments(c, doc, 0, layers.size, vis, filter, p, includeHidden)
    }

    /**
     * v8 step 10 — adjustment layers: a visible, enabled adjustment layer
     * with non-identity settings applies its colour matrix to every layer
     * below it, without touching their pixels. The layers below are drawn
     * inside a saveLayer whose paint carries the matrix (the layer's opacity
     * fades the effect toward no change); layers above it draw normally on
     * top. A layer inside a clipping run is never treated as an adjustment
     * layer: splitting the run would break the clip, so it simply draws as
     * an empty layer there.
     */
    private fun drawRangeWithAdjustments(c: Canvas, doc: Document, from: Int, to: Int, vis: RectF, filter: Boolean, p: Paint, includeHidden: Boolean = false) {
        if (vis.isEmpty) { drawRange(c, doc, from, to, vis, filter, p, includeHidden); return }
        var adj = -1
        for (i in to - 1 downTo from) {
            val l = doc.layers[i]
            val a = l.adjustment
            if (a != null && (includeHidden || l.visible) && a.enabled && !a.isIdentity && (includeHidden || doc.shownInGroup(l))
                && !l.clipping && (i + 1 >= to || !doc.layers[i + 1].clipping)) { adj = i; break }
        }
        if (adj < 0) { drawRange(c, doc, from, to, vis, filter, p, includeHidden); return }
        val layer = doc.layers[adj]
        val a = layer.adjustment!!
        val paint = Paint().apply { colorFilter = android.graphics.ColorMatrixColorFilter(a.matrix(layer.opacity)) }
        val sc = c.saveLayer(vis, paint)
        drawRangeWithAdjustments(c, doc, from, adj, vis, filter, p, includeHidden)
        c.restoreToCount(sc)
        drawRange(c, doc, adj + 1, to, vis, filter, p, includeHidden)
    }

    /** Draws layers [from, to) with group opacity/blend (the old drawLayers body). */
    private fun drawRange(c: Canvas, doc: Document, from: Int, to: Int, vis: RectF, filter: Boolean, p: Paint, includeHidden: Boolean = false) {
        val layers = doc.layers
        var i = from
        while (i < to) {
            val g = layers[i].group
            var j = i + 1
            if (g.isNotEmpty()) while (j < to && layers[j].group == g) j++
            val grp = if (g.isEmpty()) null else doc.groups[g]
            if (grp == null) {
                drawRun(c, doc, layers, i, j, vis, filter, p, includeHidden)
            } else if (includeHidden || grp.visible) {
                if (grp.opacity >= 0.999f && grp.blend == LayerBlend.NORMAL) {
                    drawRun(c, doc, layers, i, j, vis, filter, p, includeHidden)
                } else {
                    val lp = Paint()
                    lp.alpha = (grp.opacity * 255f).roundToInt().coerceIn(0, 255)
                    if (grp.blend != LayerBlend.NORMAL) lp.blendMode = grp.blend.mode
                    val sc = c.saveLayer(vis, lp)
                    drawRun(c, doc, layers, i, j, vis, filter, p, includeHidden)
                    c.restoreToCount(sc)
                }
            }
            i = j
        }
    }

    /** Draws layers [from, to) with clipping masks. */
    private fun drawRun(c: Canvas, doc: Document, layers: List<Layer>, from: Int, to: Int, vis: RectF, filter: Boolean, p: Paint, includeHidden: Boolean = false) {
        var i = from
        while (i < to) {
            val base = layers[i]
            var j = i + 1
            while (j < to && layers[j].clipping) j++
            if (includeHidden || base.visible) {
                if (j == i + 1) {
                    drawTiles(c, doc, base, vis, base.opacity, base.blend.mode, filter, p)
                } else {
                    val lp = Paint()
                    lp.alpha = (base.opacity * 255f).roundToInt().coerceIn(0, 255)
                    lp.blendMode = base.blend.mode
                    val sc = c.saveLayer(vis, lp)
                    drawTiles(c, doc, base, vis, 1f, null, filter, p)
                    for (k in i + 1 until j) {
                        val l = layers[k]
                        if (includeHidden || l.visible) drawTiles(c, doc, l, vis, l.opacity, BlendMode.SRC_ATOP, filter, p)
                    }
                    c.restoreToCount(sc)
                }
            }
            i = j
        }
    }

    fun drawSingle(c: Canvas, doc: Document, layer: Layer, vis: RectF) =
        drawTiles(c, doc, layer, vis, 1f, null, false, Paint())

    private fun drawTiles(c: Canvas, doc: Document, layer: Layer, vis: RectF, alpha: Float, mode: BlendMode?, filter: Boolean, p: Paint) {
        val tx0 = floor(vis.left / TILE).toInt().coerceAtLeast(0)
        val tx1 = floor((vis.right - 0.001f) / TILE).toInt().coerceAtMost(doc.cols - 1)
        val ty0 = floor(vis.top / TILE).toInt().coerceAtLeast(0)
        val ty1 = floor((vis.bottom - 0.001f) / TILE).toInt().coerceAtMost(doc.rows - 1)
        if (tx0 > tx1 || ty0 > ty1) return
        // v8 step 5 — a layer mask hides the layer where the mask is painted:
        // the layer is drawn into an offscreen buffer, the mask punches holes
        // in it (DST_OUT removes where the mask is opaque), and the buffer is
        // then composited with the layer's opacity/blend — the same saveLayer
        // shape the clipping groups in drawRun use. Text on the layer is
        // masked the same way. When the mask is hidden, the layer draws as-is.
        if (layer.hasMask && layer.maskVisible && layer.maskTiles.any { it != null }) {
            p.reset()
            p.isFilterBitmap = filter
            p.alpha = (alpha * 255f).roundToInt().coerceIn(0, 255)
            if (mode != null && mode != BlendMode.SRC_OVER) p.blendMode = mode
            p.colorFilter = layer.previewFilter
            val sc = c.saveLayer(vis, p)
            val np = Paint(Paint.FILTER_BITMAP_FLAG)
            np.isFilterBitmap = filter
            for (ty in ty0..ty1) for (tx in tx0..tx1) {
                val t = layer.tiles[ty * doc.cols + tx] ?: continue
                c.drawBitmap(t.bitmap, tx * TILE.toFloat(), ty * TILE.toFloat(), np)
            }
            layer.text?.let { TextRender.draw(c, it, 1f, null) }
            val mp = Paint(Paint.FILTER_BITMAP_FLAG)
            mp.xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_OUT)
            for (ty in ty0..ty1) for (tx in tx0..tx1) {
                val t = layer.maskTiles[ty * doc.cols + tx] ?: continue
                c.drawBitmap(t.bitmap, tx * TILE.toFloat(), ty * TILE.toFloat(), mp)
            }
            c.restoreToCount(sc)
            return
        }
        p.reset()
        p.isFilterBitmap = filter
        p.alpha = (alpha * 255f).roundToInt().coerceIn(0, 255)
        if (mode != null && mode != BlendMode.SRC_OVER) p.blendMode = mode
        p.colorFilter = layer.previewFilter
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val t = layer.tiles[ty * doc.cols + tx] ?: continue
            c.drawBitmap(t.bitmap, tx * TILE.toFloat(), ty * TILE.toFloat(), p)
        }
        // v8 step 4 — editable text is drawn from its stored data every frame,
        // never baked into tiles, so it stays re-editable.
        layer.text?.let { TextRender.draw(c, it, alpha, mode) }
    }

    fun renderComposite(doc: Document, withPaper: Boolean, scale: Float = 1f): Bitmap {
        // Never allocate an unbounded bitmap: cap the output at ~33 MP and, on OOM, retry at
        // half scale instead of crashing (A4 300 dpi is ~8.7 MP at scale 1, ~35 MP at scale 2).
        var s = scale.coerceIn(0.01f, 4f)
        var w = max(1, (doc.width * s).roundToInt())
        var h = max(1, (doc.height * s).roundToInt())
        while (w.toLong() * h > 33_000_000L) {
            s *= 0.5f
            w = max(1, (doc.width * s).roundToInt()); h = max(1, (doc.height * s).roundToInt())
        }
        var lastOom: OutOfMemoryError? = null
        repeat(3) {
            var bmp: Bitmap? = null
            try {
                bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
                val c = Canvas(bmp)
                c.scale(s, s)
                c.clipRect(0f, 0f, doc.width.toFloat(), doc.height.toFloat())
                if (withPaper) drawPaper(c, doc, false)
                drawLayers(c, doc, RectF(0f, 0f, doc.width.toFloat(), doc.height.toFloat()), s < 1f)
                return bmp
            } catch (e: OutOfMemoryError) {
                // Recycle the half-rendered bitmap before retrying smaller, or the retry
                // starts with the same memory pressure that just failed.
                bmp?.recycle()
                lastOom = e
                s *= 0.5f
                w = max(1, (doc.width * s).roundToInt()); h = max(1, (doc.height * s).roundToInt())
            }
        }
        throw lastOom ?: OutOfMemoryError("renderComposite failed")
    }

    fun layerThumb(doc: Document, layer: Layer, maxPx: Int): Bitmap {
        val s = maxPx.toFloat() / max(doc.width, doc.height)
        val w = max(1, (doc.width * s).roundToInt())
        val h = max(1, (doc.height * s).roundToInt())
        val b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val c = Canvas(b)
        c.scale(s, s)
        val p = Paint(Paint.FILTER_BITMAP_FLAG)
        for (ty in 0 until doc.rows) for (tx in 0 until doc.cols) {
            val t = layer.tiles[ty * doc.cols + tx] ?: continue
            c.drawBitmap(t.bitmap, tx * TILE.toFloat(), ty * TILE.toFloat(), p)
        }
        // v8 step 4 — text layers show their text in the thumbnail too.
        layer.text?.let { TextRender.draw(c, it) }
        // v8 step 5 — the thumbnail shows the layer as masked (text included:
        // it is drawn before the punch-out, like in drawTiles).
        if (layer.hasMask && layer.maskVisible) {
            val mp = Paint(Paint.FILTER_BITMAP_FLAG)
            mp.xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_OUT)
            for (ty in 0 until doc.rows) for (tx in 0 until doc.cols) {
                val t = layer.maskTiles[ty * doc.cols + tx] ?: continue
                c.drawBitmap(t.bitmap, tx * TILE.toFloat(), ty * TILE.toFloat(), mp)
            }
        }
        return b
    }

    /** Small greyscale preview of a layer's mask: white where the layer shows,
     *  black where the mask hides it. */
    fun maskThumb(doc: Document, layer: Layer, maxPx: Int): Bitmap {
        val s = maxPx.toFloat() / max(doc.width, doc.height)
        val w = max(1, (doc.width * s).roundToInt())
        val h = max(1, (doc.height * s).roundToInt())
        val b = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val c = Canvas(b)
        c.drawColor(0xFFFFFFFF.toInt())
        c.scale(s, s)
        val p = Paint(Paint.FILTER_BITMAP_FLAG)
        for (ty in 0 until doc.rows) for (tx in 0 until doc.cols) {
            val t = layer.maskTiles[ty * doc.cols + tx] ?: continue
            c.drawBitmap(t.bitmap, tx * TILE.toFloat(), ty * TILE.toFloat(), p)
        }
        return b
    }

    /** Colour of the finished picture at a canvas pixel (paper included when visible). */
    fun sampleColor(doc: Document, x: Float, y: Float): Int {
        val ix = floor(x); val iy = floor(y)
        val b = Bitmap.createBitmap(1, 1, Bitmap.Config.ARGB_8888)
        val c = Canvas(b)
        c.translate(-ix, -iy)
        if (doc.paperVisible) drawPaper(c, doc, false)
        drawLayers(c, doc, RectF(ix, iy, ix + 1f, iy + 1f), false)
        val p = b.getPixel(0, 0)
        b.recycle()
        return p
    }
}

class FillMask(val bits: BooleanArray, val minX: Int, val minY: Int, val maxX: Int, val maxY: Int)

/** v8 step 4 — editable text layers: paint, draw, bounds and hit-test helpers,
 *  shared by the canvas renderer, the layer thumbnails and the PSD export.
 *  Text is drawn from its stored data every time, never baked into tiles, and
 *  it is drawn after the layer's tiles inside the same opacity/blend handling. */
object TextRender {
    fun paint(t: TextData): Paint {
        val base = when (t.font) {
            TextData.FONT_SERIF -> Typeface.SERIF
            TextData.FONT_MONO -> Typeface.MONOSPACE
            else -> Typeface.SANS_SERIF
        }
        val style = when {
            t.bold && t.italic -> Typeface.BOLD_ITALIC
            t.bold -> Typeface.BOLD
            t.italic -> Typeface.ITALIC
            else -> Typeface.NORMAL
        }
        return Paint(Paint.ANTI_ALIAS_FLAG).apply {
            typeface = Typeface.create(base, style)
            textSize = t.size
            color = t.color
        }
    }

    /** Draws the (possibly multi-line) text with [t]'s top-left corner at (t.x, t.y). */
    fun draw(c: Canvas, t: TextData, alpha: Float = 1f, mode: BlendMode? = null) {
        if (t.text.isEmpty()) return
        val p = paint(t)
        if (alpha < 0.999f) p.alpha = (alpha * 255f).roundToInt().coerceIn(0, 255)
        if (mode != null && mode != BlendMode.SRC_OVER) p.blendMode = mode
        val fm = p.fontMetrics
        val lineH = fm.descent - fm.ascent
        c.save()
        if (t.rotation != 0f) c.rotate(t.rotation, t.x, t.y)
        var y = t.y - fm.ascent
        for (line in t.text.split('\n')) {
            c.drawText(line, t.x, y, p)
            y += lineH
        }
        c.restore()
    }

    /** Unrotated bounds of the text in doc px (rotation is stored but the UI never sets it). */
    fun bounds(t: TextData): RectF {
        if (t.text.isEmpty()) return RectF(t.x, t.y, t.x, t.y)
        val p = paint(t)
        val fm = p.fontMetrics
        val lineH = fm.descent - fm.ascent
        var w = 0f
        val lines = t.text.split('\n')
        for (line in lines) w = max(w, p.measureText(line))
        return RectF(t.x, t.y, t.x + w, t.y + lineH * lines.size)
    }

    /** Topmost visible text layer whose bounds contain (x, y), with a small grab margin. */
    fun hit(doc: Document, x: Float, y: Float): Layer? {
        val pad = 12f
        for (i in doc.layers.indices.reversed()) {
            val l = doc.layers[i]
            val t = l.text ?: continue
            if (!l.visible || !doc.shownInGroup(l)) continue
            val b = bounds(t)
            if (x >= b.left - pad && x <= b.right + pad && y >= b.top - pad && y <= b.bottom + pad) return l
        }
        return null
    }

    /** Paints the text into [target]'s tiles (used when a text layer is merged
     *  down, so the merge does not silently lose the text). [maskLayer] is the
     *  text's own layer when it has a mask: the text is drawn into a scratch
     *  bitmap first and the mask punched out of it, so the mask hides the
     *  words without erasing the target's existing pixels. */
    fun paintIntoTiles(doc: Document, target: Layer, t: TextData, edit: TileEdit, alpha: Float = 1f, maskLayer: Layer? = null) {
        val b = bounds(t)
        if (b.isEmpty) return
        val tx0 = floor(b.left / TILE).toInt().coerceAtLeast(0)
        val tx1 = floor((b.right - 0.01f) / TILE).toInt().coerceAtMost(doc.cols - 1)
        val ty0 = floor(b.top / TILE).toInt().coerceAtLeast(0)
        val ty1 = floor((b.bottom - 0.01f) / TILE).toInt().coerceAtMost(doc.rows - 1)
        if (tx0 > tx1 || ty0 > ty1) return
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val idx = ty * doc.cols + tx
            edit.record(idx)
            val tile = target.tiles[idx] ?: Tile.blank().also { target.tiles[idx] = it }
            val mTile = if (maskLayer?.hasMask == true && maskLayer.maskVisible) maskLayer.maskTiles[idx] else null
            if (mTile != null) {
                // RECHECK 1 — masked text: scratch bitmap, punch the mask out,
                // then draw it in (never punch the target tile itself).
                val tmp = Bitmap.createBitmap(TILE, TILE, Bitmap.Config.ARGB_8888)
                val tc = Canvas(tmp)
                tc.save()
                tc.translate(-tx * TILE.toFloat(), -ty * TILE.toFloat())
                draw(tc, t, alpha)
                tc.restore()
                Canvas(tmp).drawBitmap(mTile.bitmap, 0f, 0f, Paint().apply { xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_OUT) })
                tile.canvas.drawBitmap(tmp, 0f, 0f, null)
                tmp.recycle()
            } else {
                val c = tile.canvas
                c.save()
                c.translate(-tx * TILE.toFloat(), -ty * TILE.toFloat())
                draw(c, t, alpha)
                c.restore()
            }
            target.dirty.add(idx)
        }
        target.thumbDirty = true
    }
}

object FloodFill {
    /** OOM-safe wrapper: a Fill tap on a huge canvas must fail gracefully, not crash. */
    fun compute(doc: Document, active: Layer, sx: Int, sy: Int, tolerance: Float, expand: Int, sampleAll: Boolean): FillMask? =
        try { computeInner(doc, active, sx, sy, tolerance, expand, sampleAll) } catch (e: OutOfMemoryError) { null }

    class ColouringResult(val mask: FillMask?, val tappedLine: Boolean)

    /** v8 step 3 — tap-to-fill inside line art. The line-art layer's opaque pixels
     *  (alpha > 40) are barriers: the fill spreads only through non-barrier pixels
     *  on [target], matching the seed colour within [tolerance] like the normal
     *  fill. [gapClose] (0..3) dilates the barrier so small gaps in the line art
     *  do not leak. Returns tappedLine when the tap landed on a line itself. */
    fun computeColouring(doc: Document, lineArt: Layer, target: Layer, sx: Int, sy: Int, tolerance: Float, expand: Int, gapClose: Int): ColouringResult? =
        try { computeColouringInner(doc, lineArt, target, sx, sy, tolerance, expand, gapClose) } catch (e: OutOfMemoryError) { null }

    private fun computeColouringInner(doc: Document, lineArt: Layer, target: Layer, sx: Int, sy: Int, tolerance: Float, expand: Int, gapClose: Int): ColouringResult? {
        val w = doc.width; val h = doc.height
        if (sx !in 0 until w || sy !in 0 until h) return ColouringResult(null, false)
        val full = RectF(0f, 0f, w.toFloat(), h.toFloat())
        // 1. Barrier from the line art's alpha. The bitmap is recycled before the
        // colour layer is rendered, so peak memory stays at one full bitmap.
        val lbmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        Renderer.drawSingle(Canvas(lbmp), doc, lineArt, full)
        val lpx = IntArray(w * h)
        lbmp.getPixels(lpx, 0, w, 0, 0, w, h)
        lbmp.recycle()
        val barrier = BooleanArray(w * h) { (lpx[it] ushr 24) > 40 }
        // 2. Gap closing: dilate the barrier by gapClose pixels (4-neighbour).
        repeat(gapClose.coerceIn(0, 3)) {
            val copy = barrier.copyOf()
            for (y in 0 until h) {
                val row = y * w
                for (x in 0 until w) {
                    val i = row + x
                    if (copy[i]) continue
                    if ((x > 0 && copy[i - 1]) || (x < w - 1 && copy[i + 1]) || (y > 0 && copy[i - w]) || (y < h - 1 && copy[i + w])) barrier[i] = true
                }
            }
        }
        if (barrier[sy * w + sx]) return ColouringResult(null, true)
        return ColouringResult(computeInner(doc, target, sx, sy, tolerance, expand, false, barrier), false)
    }

    private fun computeInner(doc: Document, active: Layer, sx: Int, sy: Int, tolerance: Float, expand: Int, sampleAll: Boolean, barrier: BooleanArray? = null): FillMask? {
        val w = doc.width; val h = doc.height
        if (sx !in 0 until w || sy !in 0 until h) return null
        val bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val c = Canvas(bmp)
        val full = RectF(0f, 0f, w.toFloat(), h.toFloat())
        if (sampleAll) Renderer.drawLayers(c, doc, full, false, true) else Renderer.drawSingle(c, doc, active, full)
        val px = IntArray(w * h)
        bmp.getPixels(px, 0, w, 0, 0, w, h)
        bmp.recycle()

        val seed = px[sy * w + sx]
        val tol = (tolerance * 255f).roundToInt()
        val sa = seed ushr 24; val sr = (seed shr 16) and 255; val sg = (seed shr 8) and 255; val sb = seed and 255
        fun match(v: Int): Boolean {
            val a = v ushr 24
            if (abs(a - sa) > tol) return false
            if (a == 0 && sa == 0) return true
            return abs(((v shr 16) and 255) - sr) <= tol && abs(((v shr 8) and 255) - sg) <= tol && abs((v and 255) - sb) <= tol
        }

        val bits = BooleanArray(w * h)
        var stack = IntArray(4096)
        var sp = 0
        fun push(x: Int, y: Int) {
            if (sp + 2 > stack.size) stack = stack.copyOf(stack.size * 2)
            stack[sp++] = x; stack[sp++] = y
        }
        // A barrier pixel is never fillable, so the flood can never cross a line.
        fun fillable(i: Int) = (barrier == null || !barrier[i]) && match(px[i])
        var minX = sx; var maxX = sx; var minY = sy; var maxY = sy
        push(sx, sy)
        while (sp > 0) {
            val y = stack[--sp]; val x = stack[--sp]
            val row = y * w
            if (bits[row + x] || !fillable(row + x)) continue
            var lx = x
            while (lx > 0 && !bits[row + lx - 1] && fillable(row + lx - 1)) lx--
            var rx = x
            while (rx < w - 1 && !bits[row + rx + 1] && fillable(row + rx + 1)) rx++
            for (i in lx..rx) bits[row + i] = true
            if (lx < minX) minX = lx
            if (rx > maxX) maxX = rx
            if (y < minY) minY = y
            if (y > maxY) maxY = y
            for (ny in intArrayOf(y - 1, y + 1)) {
                if (ny < 0 || ny >= h) continue
                val nrow = ny * w
                var i = lx
                while (i <= rx) {
                    if (!bits[nrow + i] && fillable(nrow + i)) {
                        push(i, ny)
                        while (i <= rx && !bits[nrow + i] && fillable(nrow + i)) i++
                    } else i++
                }
            }
        }

        val n = expand.coerceIn(0, 6)
        if (n > 0) {
            minX = max(0, minX - n); minY = max(0, minY - n); maxX = min(w - 1, maxX + n); maxY = min(h - 1, maxY + n)
            repeat(n) {
                val copy = bits.copyOf()
                for (y in minY..maxY) {
                    val row = y * w
                    for (x in minX..maxX) {
                        val i = row + x
                        if (copy[i]) continue
                        // With a barrier, expansion may spread under a line (invisible,
                        // the opaque line art covers it) but never through it into the
                        // next region: open pixels only grow from open neighbours.
                        val grow = if (barrier == null) {
                            (x > 0 && copy[i - 1]) || (x < w - 1 && copy[i + 1]) || (y > 0 && copy[i - w]) || (y < h - 1 && copy[i + w])
                        } else if (barrier[i]) {
                            (x > 0 && copy[i - 1]) || (x < w - 1 && copy[i + 1]) || (y > 0 && copy[i - w]) || (y < h - 1 && copy[i + w])
                        } else {
                            (x > 0 && copy[i - 1] && !barrier[i - 1]) || (x < w - 1 && copy[i + 1] && !barrier[i + 1]) ||
                                (y > 0 && copy[i - w] && !barrier[i - w]) || (y < h - 1 && copy[i + w] && !barrier[i + w])
                        }
                        if (grow) bits[i] = true
                    }
                }
            }
        }
        return FillMask(bits, minX, minY, maxX, maxY)
    }

    fun apply(doc: Document, layer: Layer, m: FillMask, color: Int): TileEdit? {
        val w = doc.width; val h = doc.height
        val edit = TileEdit(layer)
        val col = color or 0xFF000000.toInt()
        val tp = IntArray(TILE * TILE)
        for (ty in m.minY / TILE..m.maxY / TILE) for (tx in m.minX / TILE..m.maxX / TILE) {
            val x0 = tx * TILE; val y0 = ty * TILE
            val xe = min(x0 + TILE, w); val ye = min(y0 + TILE, h)
            var any = false
            loop@ for (y in y0 until ye) {
                val row = y * w
                for (x in x0 until xe) if (m.bits[row + x]) { any = true; break@loop }
            }
            if (!any) continue
            val idx = ty * doc.cols + tx
            val existing = layer.tiles[idx]
            if (existing == null && layer.alphaLock) continue
            edit.record(idx)
            val tile = existing ?: Tile.blank().also { layer.tiles[idx] = it }
            tile.bitmap.getPixels(tp, 0, TILE, 0, 0, TILE, TILE)
            for (y in y0 until ye) {
                val row = y * w
                for (x in x0 until xe) {
                    if (!m.bits[row + x]) continue
                    val li = (y - y0) * TILE + (x - x0)
                    if (layer.alphaLock) {
                        if ((tp[li] ushr 24) == 0) continue
                        tp[li] = (tp[li] and 0xFF000000.toInt()) or (col and 0x00FFFFFF)
                    } else tp[li] = col
                }
            }
            tile.bitmap.setPixels(tp, 0, TILE, 0, 0, TILE, TILE)
            layer.dirty.add(idx)
        }
        layer.thumbDirty = true
        return if (edit.isEmpty) null else edit
    }
}

object ImageUtil {
    fun decode(ctx: Context, uri: Uri, maxSide: Int): Bitmap? = try {
        val src = ImageDecoder.createSource(ctx.contentResolver, uri)
        val b = ImageDecoder.decodeBitmap(src) { dec, info, _ ->
            dec.allocator = ImageDecoder.ALLOCATOR_SOFTWARE
            dec.isMutableRequired = true
            val w = info.size.width; val h = info.size.height
            val s = min(1f, maxSide.toFloat() / max(w, h))
            if (s < 1f) dec.setTargetSize(max(1, (w * s).toInt()), max(1, (h * s).toInt()))
        }
        if (b.config != Bitmap.Config.ARGB_8888) { val c = b.copy(Bitmap.Config.ARGB_8888, true); b.recycle(); c } else b
    } catch (e: Throwable) { null }

    /** v8 step 3 — turns a colouring-page picture into line art: near-white pixels
     *  become transparent and dark pixels become opaque, keeping their colour.
     *  A JPEG colouring page has an opaque white background, which would otherwise
     *  be one solid barrier and block every tap-to-fill. Always returns a new
     *  bitmap; the caller recycles [src]. */
    fun toLineArt(src: Bitmap): Bitmap {
        val w = src.width; val h = src.height
        val px = IntArray(w * h)
        src.getPixels(px, 0, w, 0, 0, w, h)
        for (i in px.indices) {
            val p = px[i]
            val r = (p shr 16) and 255; val g = (p shr 8) and 255; val b = p and 255
            // Darkness = the darkest channel: a black line is opaque, a saturated
            // coloured line is opaque too, white paper turns transparent.
            val a = (255 - min(r, min(g, b))).coerceIn(0, 255)
            px[i] = if (a < 24) 0 else (a shl 24) or (p and 0x00FFFFFF)
        }
        val out = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        out.setPixels(px, 0, w, 0, 0, w, h)
        return out
    }

    /** Paints [bmp] into [layer], scaled to fit the canvas and centred.
     *  Returns the undo record for the touched tiles (null when nothing was painted). */
    fun placeFit(doc: Document, layer: Layer, bmp: Bitmap): TileEdit? {
        val s = min(doc.width.toFloat() / bmp.width, doc.height.toFloat() / bmp.height)
        val dw = bmp.width * s; val dh = bmp.height * s
        val dx = (doc.width - dw) / 2f; val dy = (doc.height - dh) / 2f
        val m = Matrix()
        m.setScale(s, s); m.postTranslate(dx, dy)
        val p = Paint(Paint.FILTER_BITMAP_FLAG or Paint.ANTI_ALIAS_FLAG)
        val tx0 = floor(dx / TILE).toInt().coerceAtLeast(0)
        val tx1 = floor((dx + dw - 0.01f) / TILE).toInt().coerceAtMost(doc.cols - 1)
        val ty0 = floor(dy / TILE).toInt().coerceAtLeast(0)
        val ty1 = floor((dy + dh - 0.01f) / TILE).toInt().coerceAtMost(doc.rows - 1)
        val edit = TileEdit(layer)
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val idx = ty * doc.cols + tx
            edit.record(idx)
            val t = layer.tiles[idx] ?: Tile.blank().also { layer.tiles[idx] = it }
            val c = t.canvas
            c.save()
            c.translate(-tx * TILE.toFloat(), -ty * TILE.toFloat())
            c.drawBitmap(bmp, m, p)
            c.restore()
        }
        layer.markAllDirty()
        return if (edit.isEmpty) null else edit
    }

    fun saveToGallery(ctx: Context, bmp: Bitmap, baseName: String, jpg: Boolean): Boolean = try {
        val values = ContentValues().apply {
            put(MediaStore.Images.Media.DISPLAY_NAME, "$baseName.${if (jpg) "jpg" else "png"}")
            put(MediaStore.Images.Media.MIME_TYPE, if (jpg) "image/jpeg" else "image/png")
            put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/InkNest")
            put(MediaStore.Images.Media.IS_PENDING, 1)
        }
        val r = ctx.contentResolver
        val uri = r.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, values)
        if (uri == null) false else {
            val out = r.openOutputStream(uri)
            if (out == null) false else {
                out.use { bmp.compress(if (jpg) Bitmap.CompressFormat.JPEG else Bitmap.CompressFormat.PNG, if (jpg) 95 else 100, it) }
                values.clear()
                values.put(MediaStore.Images.Media.IS_PENDING, 0)
                r.update(uri, values, null, null)
                true
            }
        }
    } catch (e: Exception) { false }

    fun createInTree(ctx: Context, tree: Uri, name: String): Uri? = try {
        val parent = DocumentsContract.buildDocumentUriUsingTree(tree, DocumentsContract.getTreeDocumentId(tree))
        DocumentsContract.createDocument(ctx.contentResolver, parent, "application/octet-stream", name)
    } catch (e: Exception) { null }

    fun safeName(s: String): String {
        val t = s.replace(Regex("[^\\p{L}\\p{N} _.-]"), "_").trim()
        return if (t.isEmpty()) "InkNest" else t.take(60)
    }
}
