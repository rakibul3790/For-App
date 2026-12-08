package com.rakib.inknest

import android.graphics.Bitmap
import android.graphics.Paint
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import java.io.ByteArrayOutputStream
import java.io.DataOutputStream
import java.io.OutputStream
import kotlin.math.ceil
import kotlin.math.floor

/** Writes a layered Photoshop file (8-bit RGB, RLE). Opens in Photoshop, Procreate, Krita, Photopea, ibisPaint. */
object PsdWriter {

    private fun blendKey(b: LayerBlend): String = when (b) {
        LayerBlend.NORMAL -> "norm"; LayerBlend.MULTIPLY -> "mul "; LayerBlend.SCREEN -> "scrn"
        LayerBlend.OVERLAY -> "over"; LayerBlend.SOFT_LIGHT -> "sLit"; LayerBlend.HARD_LIGHT -> "hLit"
        LayerBlend.DARKEN -> "dark"; LayerBlend.LIGHTEN -> "lite"; LayerBlend.COLOR_DODGE -> "div "
        LayerBlend.COLOR_BURN -> "idiv"; LayerBlend.ADD -> "lddg"; LayerBlend.DIFFERENCE -> "diff"
        LayerBlend.EXCLUSION -> "smud"; LayerBlend.HUE -> "hue "; LayerBlend.SATURATION -> "sat "
        LayerBlend.COLOR -> "colr"; LayerBlend.LUMINOSITY -> "lum "
    }

    /** PackBits one row. */
    private fun packBits(src: ByteArray, len: Int, out: ByteArrayOutputStream) {
        var i = 0
        while (i < len) {
            // run of equal bytes?
            var run = 1
            while (i + run < len && run < 128 && src[i + run] == src[i]) run++
            if (run >= 2) {
                out.write(1 - run); out.write(src[i].toInt())
                i += run
            } else {
                var lit = 1
                while (i + lit < len && lit < 128) {
                    if (i + lit + 1 < len && src[i + lit] == src[i + lit + 1]) break
                    lit++
                }
                out.write(lit - 1)
                out.write(src, i, lit)
                i += lit
            }
        }
    }

    /** RLE-encodes one channel of [px] (w×h ARGB). shift: 24 a, 16 r, 8 g, 0 b. Returns row counts and data. */
    private fun encodeChannel(px: IntArray, w: Int, h: Int, shift: Int): Pair<IntArray, ByteArray> {
        val counts = IntArray(h)
        val data = ByteArrayOutputStream(w * h / 3 + 16)
        val row = ByteArray(w)
        val tmp = ByteArrayOutputStream(w + w / 64 + 4)
        for (y in 0 until h) {
            val o = y * w
            for (x in 0 until w) row[x] = ((px[o + x] ushr shift) and 255).toByte()
            tmp.reset()
            packBits(row, w, tmp)
            counts[y] = tmp.size()
            tmp.writeTo(data)
        }
        return Pair(counts, data.toByteArray())
    }

    private class LayerData(
        val layer: Layer, val top: Int, val left: Int, val bottom: Int, val right: Int,
        val channels: List<Pair<IntArray, ByteArray>> // order: A, R, G, B
    )

    /** Applies [matrices] (4x5 colour matrices, Android 0..255 scale) to
     *  premultiplied pixels in place, in order. A fully transparent pixel
     *  stays transparent: the un-premultiply step after this zeroes it
     *  again, whatever the matrix offsets say. */
    private fun applyMatrices(px: IntArray, matrices: List<FloatArray>) {
        for (m in matrices) {
            for (i in px.indices) {
                val p = px[i]
                if (p == 0) continue
                val a = p ushr 24
                val r = (p shr 16) and 255; val g = (p shr 8) and 255; val b = p and 255
                val nr = (m[0] * r + m[1] * g + m[2] * b + m[3] * a + m[4]).toInt().coerceIn(0, 255)
                val ng = (m[5] * r + m[6] * g + m[7] * b + m[8] * a + m[9]).toInt().coerceIn(0, 255)
                val nb = (m[10] * r + m[11] * g + m[12] * b + m[13] * a + m[14]).toInt().coerceIn(0, 255)
                val na = (m[15] * r + m[16] * g + m[17] * b + m[18] * a + m[19]).toInt().coerceIn(0, 255)
                px[i] = (na shl 24) or (nr shl 16) or (ng shl 8) or nb
            }
        }
    }

    /** RECHECK 2 — the colour matrices an adjustment layer contributes to
     *  each layer below it, in canvas order (lowest adjustment first — the
     *  canvas wraps the lowest adjustment innermost). The test mirrors
     *  Renderer.drawRangeWithAdjustments: hidden, disabled, identity and
     *  clipping-run adjustments apply nothing. The adjustment layer itself
     *  still exports as an empty layer (Photoshop keeps it); only the
     *  effect is baked into the pixels below. */
    private fun bakedMatrices(doc: Document): Array<List<FloatArray>> {
        val n = doc.layers.size
        val out = Array(n) { emptyList<FloatArray>() }
        for (i in 0 until n) {
            val list = ArrayList<FloatArray>()
            for (j in i + 1 until n) {
                val l = doc.layers[j]
                val a = l.adjustment ?: continue
                if (!l.visible || !a.enabled || a.isIdentity || !doc.shownInGroup(l) || l.clipping) continue
                if (j + 1 < n && doc.layers[j + 1].clipping) continue
                list.add(a.matrix(l.opacity).array)
            }
            out[i] = list
        }
        return out
    }

    /** True when [i] may carry baked adjustments. A layer inside a clipping
     *  run is left alone: the canvas applies the matrix to the run's
     *  composited result, and baking it into each member would count the
     *  matrix offsets once per member instead of once. Those layers export
     *  un-adjusted (the merged composite is still correct). Group
     *  opacity/blend is likewise approximated: the matrix is baked
     *  per-layer, while the canvas applies it to the group's composited
     *  result — identical for normal groups, slightly off for a blended
     *  group combined with an offset adjustment (brightness / warmth /
     *  invert). */
    private fun bakeable(doc: Document, i: Int): Boolean {
        val l = doc.layers[i]
        if (l.clipping) return false
        return i + 1 >= doc.layers.size || !doc.layers[i + 1].clipping
    }

    private fun layerPixels(doc: Document, l: Layer, matrices: List<FloatArray> = emptyList()): LayerData {
        // v8 step 4 — a text layer has no tiles: render its text to a bitmap
        // instead of exporting an empty layer.
        val t = l.text
        if (t != null && t.text.isNotEmpty()) {
            val b = TextRender.bounds(t)
            val left = floor(b.left).toInt(); val top = floor(b.top).toInt()
            val right = ceil(b.right).toInt(); val bottom = ceil(b.bottom).toInt()
            val w = (right - left).coerceAtLeast(1); val h = (bottom - top).coerceAtLeast(1)
            val bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
            val c = android.graphics.Canvas(bmp)
            c.translate(-left.toFloat(), -top.toFloat())
            TextRender.draw(c, t)
            // v8 step 5 — a mask on the text layer hides the text where painted.
            if (l.hasMask && l.maskVisible) {
                val mp = Paint().apply { xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_OUT) }
                val tx0 = floor(left.toFloat() / TILE).toInt().coerceAtLeast(0)
                val tx1 = floor((right - 1).toFloat() / TILE).toInt().coerceAtMost(doc.cols - 1)
                val ty0 = floor(top.toFloat() / TILE).toInt().coerceAtLeast(0)
                val ty1 = floor((bottom - 1).toFloat() / TILE).toInt().coerceAtMost(doc.rows - 1)
                for (ty in ty0..ty1) for (tx in tx0..tx1) {
                    val mt = l.maskTiles[ty * doc.cols + tx] ?: continue
                    c.drawBitmap(mt.bitmap, tx * TILE - left.toFloat(), ty * TILE - top.toFloat(), mp)
                }
            }
            val px = IntArray(w * h)
            bmp.getPixels(px, 0, w, 0, 0, w, h)
            bmp.recycle()
            // RECHECK 2 — bake the adjustments above this layer while the
            // pixels are still premultiplied, exactly as the canvas does.
            applyMatrices(px, matrices)
            for (i in px.indices) {
                // Android bitmaps are premultiplied; PSD wants straight colour
                val v = px[i]
                val a = v ushr 24
                px[i] = if (a == 0) 0 else if (a == 255) v else {
                    val rr = minOf(255, ((v shr 16) and 255) * 255 / a)
                    val gg = minOf(255, ((v shr 8) and 255) * 255 / a)
                    val bb = minOf(255, (v and 255) * 255 / a)
                    (a shl 24) or (rr shl 16) or (gg shl 8) or bb
                }
            }
            val ch = listOf(24, 16, 8, 0).map { encodeChannel(px, w, h, it) }
            return LayerData(l, top, left, bottom, right, ch)
        }
        var minC = Int.MAX_VALUE; var minR = Int.MAX_VALUE; var maxC = -1; var maxR = -1
        for (r in 0 until doc.rows) for (c in 0 until doc.cols) if (l.tiles[r * doc.cols + c] != null) {
            minC = minOf(minC, c); maxC = maxOf(maxC, c); minR = minOf(minR, r); maxR = maxOf(maxR, r)
        }
        if (maxC < 0) {
            // Empty layer: emit a 1x1 transparent layer instead of a 0x0 one, which strict
            // readers reject. The layer stays present (and undoable) in Photoshop/Procreate.
            val ch = listOf(24, 16, 8, 0).map { encodeChannel(IntArray(1), 1, 1, it) }
            return LayerData(l, 0, 0, 1, 1, ch)
        }
        val left = minC * TILE; val top = minR * TILE
        val right = minOf(doc.width, (maxC + 1) * TILE); val bottom = minOf(doc.height, (maxR + 1) * TILE)
        val w = right - left; val h = bottom - top
        val px = IntArray(w * h)
        val tilePx = IntArray(TILE * TILE)
        for (r in minR..maxR) for (c in minC..maxC) {
            val t = l.tiles[r * doc.cols + c] ?: continue
            t.bitmap.getPixels(tilePx, 0, TILE, 0, 0, TILE, TILE)
            // v8 step 5 — a mask on the layer hides it where painted: multiply
            // the alpha by (1 − mask alpha), the same as the canvas does.
            val mt = if (l.hasMask && l.maskVisible) l.maskTiles[r * doc.cols + c] else null
            if (mt != null) {
                val mpx = IntArray(TILE * TILE)
                mt.bitmap.getPixels(mpx, 0, TILE, 0, 0, TILE, TILE)
                for (k in tilePx.indices) {
                    val ma = mpx[k] ushr 24
                    if (ma == 0) continue
                    val al = tilePx[k] ushr 24
                    tilePx[k] = ((al * (255 - ma) / 255) shl 24) or (tilePx[k] and 0x00FFFFFF)
                }
            }
            val ox = c * TILE - left; val oy = r * TILE - top
            val cw = minOf(TILE, w - ox); val ch = minOf(TILE, h - oy)
            for (y in 0 until ch) {
                val so = y * TILE; val dO = (oy + y) * w + ox
                // Keep the pixels premultiplied for now: the adjustment bake
                // below runs on premultiplied values, like the canvas.
                for (x in 0 until cw) px[dO + x] = tilePx[so + x]
            }
        }
        // RECHECK 2 — bake the adjustments above this layer while the
        // pixels are still premultiplied, exactly as the canvas does.
        applyMatrices(px, matrices)
        for (i in px.indices) {
            // Android bitmaps are premultiplied; PSD wants straight colour
            val v = px[i]
            val a = v ushr 24
            px[i] = if (a == 0) 0 else if (a == 255) v else {
                val rr = minOf(255, ((v shr 16) and 255) * 255 / a)
                val gg = minOf(255, ((v shr 8) and 255) * 255 / a)
                val bb = minOf(255, (v and 255) * 255 / a)
                (a shl 24) or (rr shl 16) or (gg shl 8) or bb
            }
        }
        val ch = listOf(24, 16, 8, 0).map { encodeChannel(px, w, h, it) }
        return LayerData(l, top, left, bottom, right, ch)
    }

    private fun pascalName(name: String): ByteArray {
        val raw = name.toByteArray(Charsets.ISO_8859_1).let { if (it.size > 255) it.copyOf(255) else it }
        var total = raw.size + 1
        while (total % 4 != 0) total++
        val out = ByteArray(total)
        out[0] = raw.size.toByte()
        System.arraycopy(raw, 0, out, 1, raw.size)
        return out
    }

    private fun unicodeName(name: String): ByteArray {
        val b = ByteArrayOutputStream()
        val d = DataOutputStream(b)
        d.writeBytes("8BIM"); d.writeBytes("luni")
        val body = ByteArrayOutputStream(); val bd = DataOutputStream(body)
        bd.writeInt(name.length); for (ch in name) bd.writeChar(ch.code)
        if (body.size() % 2 != 0) bd.writeByte(0)
        while (body.size() % 4 != 0) bd.writeByte(0)
        d.writeInt(body.size()); body.writeTo(d)
        return b.toByteArray()
    }

    fun write(doc: Document, os: OutputStream) {
        val out = DataOutputStream(os)
        val w = doc.width; val h = doc.height
        require(w in 1..8192 && h in 1..8192) { "Invalid canvas size ${w}x$h" }
        // header
        out.writeBytes("8BPS"); out.writeShort(1); out.write(ByteArray(6))
        out.writeShort(3); out.writeInt(h); out.writeInt(w); out.writeShort(8); out.writeShort(3)
        out.writeInt(0) // colour mode data
        out.writeInt(0) // image resources

        // Layers (bottom first); folders become Photoshop groups.
        // PSD stores layers topmost-first, so walk the stack from the top down and emit the
        // group-open divider before its members and the close divider after them.
        class Rec(val ld: LayerData?, val name: String, val blend: String, val opacity: Float, val clip: Boolean,
                  val alphaLock: Boolean, val hidden: Boolean, val section: Int)
        val recs = ArrayList<Rec>()
        val all = doc.layers.asReversed()
        // RECHECK 2 — adjustment layers bake into the layers below them.
        val baked = bakedMatrices(doc)
        fun matricesFor(revIdx: Int): List<FloatArray> {
            val di = all.size - 1 - revIdx
            return if (bakeable(doc, di)) baked[di] else emptyList()
        }
        var i = 0
        while (i < all.size) {
            val g = doc.groupOf(all[i])
            if (g == null) {
                val l = all[i]
                recs += Rec(layerPixels(doc, l, matricesFor(i)), l.name, blendKey(l.blend), l.opacity, l.clipping, l.alphaLock, !l.visible, -1)
                i++; continue
            }
            recs += Rec(null, g.name, if (g.blend == LayerBlend.NORMAL) "pass" else blendKey(g.blend), g.opacity, false, false,
                !g.visible, if (g.collapsed) 2 else 1)
            while (i < all.size && all[i].group == g.uid) {
                val l = all[i]
                recs += Rec(layerPixels(doc, l, matricesFor(i)), l.name, blendKey(l.blend), l.opacity, l.clipping, l.alphaLock, !l.visible, -1)
                i++
            }
            recs += Rec(null, "</Layer group>", "norm", 1f, false, false, false, 3)
        }
        val info = ByteArrayOutputStream()
        val d = DataOutputStream(info)
        d.writeShort(recs.size)
        val chanIds = intArrayOf(-1, 0, 1, 2)
        for (r in recs) {
            val ld = r.ld
            if (ld != null) { d.writeInt(ld.top); d.writeInt(ld.left); d.writeInt(ld.bottom); d.writeInt(ld.right) }
            else repeat(4) { d.writeInt(0) }
            d.writeShort(4)
            for (k in 0 until 4) {
                d.writeShort(chanIds[k])
                val len = if (ld == null || ld.channels.isEmpty()) 2 else 2 + ld.channels[k].first.size * 2 + ld.channels[k].second.size
                d.writeInt(len)
            }
            d.writeBytes("8BIM"); d.writeBytes(r.blend)
            d.writeByte((r.opacity * 255f).toInt().coerceIn(0, 255))
            d.writeByte(if (r.clip) 1 else 0)
            var flags = 0
            if (r.alphaLock) flags = flags or 1
            if (r.hidden) flags = flags or 2
            if (r.section == 3) flags = flags or 0x18 // pixel data irrelevant
            d.writeByte(flags)
            d.writeByte(0)
            val name = pascalName(r.name)
            val uni = unicodeName(r.name)
            val sect = if (r.section < 0) ByteArray(0) else ByteArrayOutputStream().also { bo ->
                val sd = DataOutputStream(bo)
                sd.writeBytes("8BIM"); sd.writeBytes("lsct")
                if (r.section == 3) { sd.writeInt(4); sd.writeInt(3) }
                else { sd.writeInt(12); sd.writeInt(r.section); sd.writeBytes("8BIM"); sd.writeBytes(r.blend) }
            }.toByteArray()
            d.writeInt(4 + 4 + name.size + uni.size + sect.size)
            d.writeInt(0) // mask
            d.writeInt(0) // blending ranges
            d.write(name)
            d.write(uni)
            d.write(sect)
        }
        val layers = recs.map { it.ld }
        for (ld in layers) {
            if (ld == null || ld.channels.isEmpty()) { repeat(4) { d.writeShort(0) }; continue }
            for (k in 0 until 4) {
                val (counts, data) = ld.channels[k]
                d.writeShort(1)
                for (c in counts) d.writeShort(c)
                d.write(data)
            }
        }
        if (info.size() % 2 != 0) d.writeByte(0)
        out.writeInt(4 + info.size() + 4)
        out.writeInt(info.size())
        info.writeTo(out)
        out.writeInt(0) // global mask info

        // flattened image (with paper)
        val comp: Bitmap = Renderer.renderComposite(doc, true)
        val px = IntArray(w * h)
        comp.getPixels(px, 0, w, 0, 0, w, h)
        comp.recycle()
        val ch = listOf(16, 8, 0).map { encodeChannel(px, w, h, it) }
        out.writeShort(1)
        for ((counts, _) in ch) for (c in counts) out.writeShort(c)
        for ((_, data) in ch) out.write(data)
        out.flush()
    }
}
