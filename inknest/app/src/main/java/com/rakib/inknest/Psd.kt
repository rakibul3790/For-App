package com.rakib.inknest

import android.graphics.Bitmap
import java.io.ByteArrayOutputStream
import java.io.DataOutputStream
import java.io.OutputStream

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

    private fun layerPixels(doc: Document, l: Layer): LayerData {
        var minC = Int.MAX_VALUE; var minR = Int.MAX_VALUE; var maxC = -1; var maxR = -1
        for (r in 0 until doc.rows) for (c in 0 until doc.cols) if (l.tiles[r * doc.cols + c] != null) {
            minC = minOf(minC, c); maxC = maxOf(maxC, c); minR = minOf(minR, r); maxR = maxOf(maxR, r)
        }
        if (maxC < 0) return LayerData(l, 0, 0, 0, 0, emptyList())
        val left = minC * TILE; val top = minR * TILE
        val right = minOf(doc.width, (maxC + 1) * TILE); val bottom = minOf(doc.height, (maxR + 1) * TILE)
        val w = right - left; val h = bottom - top
        val px = IntArray(w * h)
        val tilePx = IntArray(TILE * TILE)
        for (r in minR..maxR) for (c in minC..maxC) {
            val t = l.tiles[r * doc.cols + c] ?: continue
            t.bitmap.getPixels(tilePx, 0, TILE, 0, 0, TILE, TILE)
            val ox = c * TILE - left; val oy = r * TILE - top
            val cw = minOf(TILE, w - ox); val ch = minOf(TILE, h - oy)
            for (y in 0 until ch) {
                val so = y * TILE; val dO = (oy + y) * w + ox
                for (x in 0 until cw) {
                    // Android bitmaps are premultiplied; PSD wants straight colour
                    val v = tilePx[so + x]
                    val a = v ushr 24
                    px[dO + x] = if (a == 0) 0 else if (a == 255) v else {
                        val rr = minOf(255, ((v shr 16) and 255) * 255 / a)
                        val gg = minOf(255, ((v shr 8) and 255) * 255 / a)
                        val bb = minOf(255, (v and 255) * 255 / a)
                        (a shl 24) or (rr shl 16) or (gg shl 8) or bb
                    }
                }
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
        // header
        out.writeBytes("8BPS"); out.writeShort(1); out.write(ByteArray(6))
        out.writeShort(3); out.writeInt(h); out.writeInt(w); out.writeShort(8); out.writeShort(3)
        out.writeInt(0) // colour mode data
        out.writeInt(0) // image resources

        // layers (bottom first)
        val layers = doc.layers.map { layerPixels(doc, it) }
        val info = ByteArrayOutputStream()
        val d = DataOutputStream(info)
        d.writeShort(layers.size)
        val chanIds = intArrayOf(-1, 0, 1, 2)
        for (ld in layers) {
            val l = ld.layer
            d.writeInt(ld.top); d.writeInt(ld.left); d.writeInt(ld.bottom); d.writeInt(ld.right)
            d.writeShort(4)
            for (k in 0 until 4) {
                d.writeShort(chanIds[k])
                val len = if (ld.channels.isEmpty()) 2 else 2 + ld.channels[k].first.size * 2 + ld.channels[k].second.size
                d.writeInt(len)
            }
            d.writeBytes("8BIM"); d.writeBytes(blendKey(l.blend))
            d.writeByte((l.opacity * 255f).toInt().coerceIn(0, 255))
            d.writeByte(if (l.clipping) 1 else 0)
            var flags = 0
            if (l.alphaLock) flags = flags or 1
            if (!l.visible) flags = flags or 2
            d.writeByte(flags)
            d.writeByte(0)
            val name = pascalName(l.name)
            val uni = unicodeName(l.name)
            d.writeInt(4 + 4 + name.size + uni.size)
            d.writeInt(0) // mask
            d.writeInt(0) // blending ranges
            d.write(name)
            d.write(uni)
        }
        for (ld in layers) {
            if (ld.channels.isEmpty()) { repeat(4) { d.writeShort(0) }; continue }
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
