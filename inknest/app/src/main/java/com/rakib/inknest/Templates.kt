package com.rakib.inknest

import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.Path
import android.graphics.RectF
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.max
import kotlin.math.min
import kotlin.math.sin

/** v8 step 10 — starting-point templates for the New Canvas dialog. Each one
 *  paints its starting content straight into the new project's layer tiles
 *  (called on the worker thread, before ProjectStore.create saves it), so
 *  the template is ordinary paint the user can erase or draw over — not a
 *  special mode. Sizes are set by the dialog when a template is picked. */
object Templates {
    enum class Kind { BLANK, COMIC, COLOURING, PORTRAIT }

    fun apply(doc: Document, kind: Kind, layerName: String, colourName: String, lineArtName: String) {
        if (kind == Kind.BLANK) return
        if (doc.layers.isEmpty()) doc.layers.add(doc.createLayer(layerName))
        when (kind) {
            Kind.BLANK -> {}
            Kind.COMIC -> paintTiles(doc, doc.layers[0]) { c -> comic(c, doc) }
            Kind.PORTRAIT -> paintTiles(doc, doc.layers[0]) { c -> portrait(c, doc) }
            Kind.COLOURING -> {
                // The picture becomes a locked Line Art layer on top (like
                // importing a colouring page) with a blank Colour layer under
                // it, and Colouring Mode turns on.
                val colour = doc.layers[0]
                colour.name = colourName
                val art = doc.createLayer(lineArtName)
                paintTiles(doc, art) { c -> colouringScene(c, doc) }
                doc.layers.add(art)
                doc.lineArtUid = art.uid
                art.locked = true
                doc.colouringMode = true
                doc.activeIndex = 0
            }
        }
    }

    /** Draws [draw] (in document coordinates) into every tile of [layer].
     *  RECHECK 2 — a tile the template leaves blank is dropped again
     *  instead of kept: the old version allocated a 256×256 bitmap for
     *  every tile of the canvas (64 MB + hundreds of saved PNGs on a
     *  4096×4096 canvas) even where the template draws nothing, e.g. the
     *  corners of the Portrait guide. Tiles that already held paint are
     *  never dropped — only tiles this call created. */
    private fun paintTiles(doc: Document, layer: Layer, draw: (Canvas) -> Unit) {
        val probe = IntArray(TILE * TILE)
        for (ty in 0 until doc.rows) for (tx in 0 until doc.cols) {
            val idx = ty * doc.cols + tx
            val preExisting = layer.tiles[idx] != null
            val t = layer.tiles[idx] ?: Tile.blank().also { layer.tiles[idx] = it }
            val c = t.canvas
            c.save()
            c.translate(-tx * TILE.toFloat(), -ty * TILE.toFloat())
            draw(c)
            c.restore()
            if (preExisting) { layer.dirty.add(idx); continue }
            t.bitmap.getPixels(probe, 0, TILE, 0, 0, TILE, TILE)
            var touched = false
            for (p in probe) if (p ushr 24 != 0) { touched = true; break }
            if (touched) layer.dirty.add(idx)
            else { layer.tiles[idx] = null; t.bitmap.recycle() }
        }
        layer.thumbDirty = true
    }

    private fun outlinePaint(w: Float, widthFactor: Float = 0.004f): Paint =
        Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = 0xFF1F1E1B.toInt()
            style = Paint.Style.STROKE
            strokeWidth = max(4f, w * widthFactor)
            strokeJoin = Paint.Join.ROUND
            strokeCap = Paint.Cap.ROUND
        }

    /** Comic page: a title strip on top, then 6 panels (2 columns x 3 rows). */
    private fun comic(c: Canvas, doc: Document) {
        val w = doc.width.toFloat(); val h = doc.height.toFloat()
        val p = outlinePaint(w)
        val m = w * 0.045f
        val gutter = w * 0.02f
        val titleH = h * 0.075f
        c.drawRect(m, m, w - m, m + titleH, p)
        val top = m + titleH + gutter
        val panelW = (w - 2 * m - gutter) / 2
        val panelH = (h - top - m - 2 * gutter) / 3
        for (r in 0 until 3) for (col in 0 until 2) {
            val x = m + col * (panelW + gutter)
            val y = top + r * (panelH + gutter)
            c.drawRect(x, y, x + panelW, y + panelH, p)
        }
    }

    /** Portrait sketch: a light face-proportion guide (oval, centre line,
     *  hairline / brow / eye / nose / mouth, eye-width ticks) to sketch over. */
    private fun portrait(c: Canvas, doc: Document) {
        val w = doc.width.toFloat(); val h = doc.height.toFloat()
        val p = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            color = 0xFF7A9BB0.toInt(); alpha = 150
            style = Paint.Style.STROKE; strokeWidth = max(3f, w * 0.002f)
        }
        val fw = min(w, h / 1.4f) * 0.56f
        val fh = fw * 1.38f
        val cx = w / 2; val cy = h * 0.47f
        val oval = RectF(cx - fw / 2, cy - fh / 2, cx + fw / 2, cy + fh / 2)
        c.drawOval(oval, p)
        c.drawLine(cx, oval.top - fh * 0.08f, cx, oval.bottom + fh * 0.06f, p)
        for (f in floatArrayOf(-0.32f, -0.13f, 0f, 0.2f, 0.31f)) {
            val y = cy + f * fh
            c.drawLine(oval.left - fw * 0.12f, y, oval.right + fw * 0.12f, y, p)
        }
        for (k in 1..4) {
            val x = oval.left + fw * k / 5f
            c.drawLine(x, cy - fh * 0.05f, x, cy + fh * 0.05f, p)
        }
    }

    private fun cloud(c: Canvas, p: Paint, cx: Float, cy: Float, r: Float) {
        c.drawCircle(cx - r * 0.9f, cy, r * 0.62f, p)
        c.drawCircle(cx, cy - r * 0.25f, r * 0.8f, p)
        c.drawCircle(cx + r * 0.9f, cy, r * 0.62f, p)
        c.drawLine(cx - r * 1.5f, cy + r * 0.45f, cx + r * 1.5f, cy + r * 0.45f, p)
    }

    /** Colouring page: a bold-outlined scene (sun, clouds, birds, hills, a
     *  flower and a butterfly) with no fill, so it can be coloured in. */
    private fun colouringScene(c: Canvas, doc: Document) {
        val w = doc.width.toFloat(); val h = doc.height.toFloat()
        val p = outlinePaint(w, 0.003f)
        val u = w / 100f
        // Sun, top-left, with rays.
        val sx = w * 0.16f; val sy = h * 0.10f; val sr = w * 0.055f
        c.drawCircle(sx, sy, sr, p)
        for (i in 0 until 8) {
            val a = i * PI / 4
            c.drawLine(
                sx + cos(a).toFloat() * (sr + u), sy + sin(a).toFloat() * (sr + u),
                sx + cos(a).toFloat() * (sr + 2.6f * u), sy + sin(a).toFloat() * (sr + 2.6f * u), p)
        }
        cloud(c, p, w * 0.62f, h * 0.09f, u * 7f)
        cloud(c, p, w * 0.82f, h * 0.16f, u * 5f)
        // Birds: two small "v" strokes.
        for ((bx, by) in listOf(w * 0.45f to h * 0.14f, w * 0.55f to h * 0.19f)) {
            val b = Path()
            b.moveTo(bx - u * 3f, by)
            b.quadTo(bx - u * 1.2f, by - u * 2.4f, bx, by)
            b.quadTo(bx + u * 1.2f, by - u * 2.4f, bx + u * 3f, by)
            c.drawPath(b, p)
        }
        // Hills and a ground line.
        val hills = Path()
        hills.moveTo(0f, h * 0.78f)
        hills.quadTo(w * 0.25f, h * 0.66f, w * 0.55f, h * 0.78f)
        hills.quadTo(w * 0.8f, h * 0.88f, w, h * 0.76f)
        c.drawPath(hills, p)
        c.drawLine(0f, h * 0.92f, w, h * 0.92f, p)
        // Flower, centre-left: stem, leaves, six petals, centre.
        val fx = w * 0.30f; val fy = h * 0.62f
        c.drawLine(fx, fy, fx, h * 0.90f, p)
        val leaf = Path()
        leaf.moveTo(fx, h * 0.80f)
        leaf.quadTo(fx - u * 7f, h * 0.76f, fx - u * 9f, h * 0.70f)
        leaf.quadTo(fx - u * 3f, h * 0.74f, fx, h * 0.80f)
        c.drawPath(leaf, p)
        val leaf2 = Path()
        leaf2.moveTo(fx, h * 0.86f)
        leaf2.quadTo(fx + u * 7f, h * 0.82f, fx + u * 9f, h * 0.76f)
        leaf2.quadTo(fx + u * 3f, h * 0.80f, fx, h * 0.86f)
        c.drawPath(leaf2, p)
        for (i in 0 until 6) {
            val a = i * PI / 3
            c.drawCircle(fx + cos(a).toFloat() * u * 6f, fy + sin(a).toFloat() * u * 6f, u * 3.4f, p)
        }
        c.drawCircle(fx, fy, u * 3f, p)
        // Butterfly, right: four wings, body, antennae.
        val bx = w * 0.68f; val by = h * 0.52f
        val wing = Path()
        wing.addOval(RectF(bx - u * 11f, by - u * 9f, bx - u, by - u), Path.Direction.CW)
        wing.addOval(RectF(bx + u, by - u * 9f, bx + u * 11f, by - u), Path.Direction.CW)
        wing.addOval(RectF(bx - u * 8f, by + u, bx - u, by + u * 7f), Path.Direction.CW)
        wing.addOval(RectF(bx + u, by + u, bx + u * 8f, by + u * 7f), Path.Direction.CW)
        c.drawPath(wing, p)
        c.drawCircle(bx - u * 6f, by - u * 5f, u * 1.6f, p)
        c.drawCircle(bx + u * 6f, by - u * 5f, u * 1.6f, p)
        val body = Paint(p)
        body.strokeWidth = p.strokeWidth * 1.6f
        c.drawLine(bx, by - u * 9f, bx, by + u * 8f, body)
        c.drawLine(bx, by - u * 9f, bx - u * 4f, by - u * 13f, p)
        c.drawLine(bx, by - u * 9f, bx + u * 4f, by - u * 13f, p)
    }
}
