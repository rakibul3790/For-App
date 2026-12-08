package com.rakib.inknest

import android.graphics.Bitmap
import android.graphics.Paint
import java.io.BufferedInputStream
import java.io.DataInputStream
import java.io.InputStream
import kotlin.math.floor
import kotlin.math.max
import kotlin.math.min

/**
 * v8 step 9 — reads a layered Photoshop file (8-bit RGB) as a new project.
 * The reverse of [PsdWriter]: same blend-mode keys, same group dividers
 * ("lsct"), same clipping / alpha-lock / visibility flags.
 *
 * Supported: 8-bit RGB, layers, groups (nested groups are flattened into
 * the outer group), blend modes, opacity, visibility, clipping, alpha lock.
 * NOT supported: 16-bit, CMYK / greyscale / Lab, layer masks, effects,
 * adjustment layers, ICC profiles, PSB (large-document) files. Those files
 * are rejected with a message instead of importing half-wrong.
 * A file with no layers falls back to its flattened (merged) image.
 */
object PsdImport {

    class PsdException(msg: String) : Exception(msg)

    data class ImportResult(val doc: Document, val skippedLayers: Int)

    private class Reader(input: InputStream) {
        private val d = DataInputStream(BufferedInputStream(input, 1 shl 16))

        fun bytes(n: Int): ByteArray {
            val b = ByteArray(n)
            var off = 0
            while (off < n) {
                val r = d.read(b, off, n - off)
                if (r < 0) throw PsdException("Unexpected end of file")
                off += r
            }
            return b
        }

        fun u8(): Int = d.readUnsignedByte()
        fun i16(): Int = d.readShort().toInt()
        fun u16(): Int = d.readUnsignedShort()
        fun i32(): Int = d.readInt()
        fun u32(): Long = d.readInt().toLong() and 0xFFFFFFFFL

        fun ascii(n: Int): String = String(bytes(n), Charsets.US_ASCII)

        fun skipFully(n: Long) {
            var left = n
            while (left > 0) {
                val s = d.skip(left)
                if (s <= 0) {
                    // skip() may return 0; fall back to reading a byte.
                    if (d.read() < 0) throw PsdException("Unexpected end of file")
                    left--
                } else left -= s
            }
        }

        /** Reads exactly [n] bytes, or throws. Used for channel payloads, whose
         *  declared length keeps the stream aligned even for channel ids we
         *  do not understand (e.g. user masks). */
        fun payload(n: Int): ByteArray = bytes(n)
    }

    private fun blendOf(key: String): LayerBlend = when (key) {
        "norm", "pass" -> LayerBlend.NORMAL
        "mul " -> LayerBlend.MULTIPLY
        "scrn" -> LayerBlend.SCREEN
        "over" -> LayerBlend.OVERLAY
        "sLit" -> LayerBlend.SOFT_LIGHT
        "hLit" -> LayerBlend.HARD_LIGHT
        "dark" -> LayerBlend.DARKEN
        "lite" -> LayerBlend.LIGHTEN
        "div " -> LayerBlend.COLOR_DODGE
        "idiv" -> LayerBlend.COLOR_BURN
        "lddg" -> LayerBlend.ADD
        "diff" -> LayerBlend.DIFFERENCE
        "smud" -> LayerBlend.EXCLUSION
        "hue " -> LayerBlend.HUE
        "sat " -> LayerBlend.SATURATION
        "colr" -> LayerBlend.COLOR
        "lum " -> LayerBlend.LUMINOSITY
        else -> LayerBlend.NORMAL
    }

    private class RawLayer(
        val top: Int, val left: Int, val bottom: Int, val right: Int,
        var name: String, val blend: LayerBlend, val opacity: Float,
        val clipping: Boolean, val alphaLock: Boolean, val visible: Boolean,
        /** -1 = plain layer, 1/2 = group open, 3 = group close. */
        val section: Int,
        /** RECHECK 3 — channel payloads as stored in the file (raw bytes or
         *  PackBits), NOT decoded: decoding a 16 MP layer used to hold 4
         *  decoded channel arrays + an IntArray + a Bitmap (~200 MB peak).
         *  Channels are now decoded one horizontal band at a time while
         *  composing (see composeIntoTiles), so the peak is the payloads
         *  plus one small band. */
        val channels: Map<Int, ChannelData>
    ) {
        val w: Int get() = right - left
        val h: Int get() = bottom - top
    }

    /** One channel's bytes exactly as stored in the file, plus its
     *  compression flag (0 = raw, 1 = PackBits RLE). */
    private class ChannelData(val payload: ByteArray, val compression: Int)

    /** Unpacks PackBits rows [y0]..[y1] only: [packed] holds the RLE data
     *  starting at [packedOff], [rowCounts] the byte count of each packed
     *  row, [w]/[h] the channel size. The row loop is the same as a full
     *  unpack, but the start offset is the sum of the rows before [y0], so
     *  a band never needs the rows above it decoded. */
    private fun unpackRleBand(packed: ByteArray, packedOff: Int, rowCounts: IntArray, w: Int, y0: Int, y1: Int): ByteArray {
        val out = ByteArray(w * (y1 - y0))
        var p = packedOff
        for (y in 0 until y0) p += rowCounts[y]
        for (y in y0 until y1) {
            val rowEnd = (p + rowCounts[y]).coerceAtMost(packed.size)
            var x = 0
            val dest = (y - y0) * w
            while (p < rowEnd && x < w) {
                val n = packed[p++].toInt() // signed byte
                when {
                    n in 0..127 -> {
                        val count = min(n + 1, w - x)
                        val avail = min(count, rowEnd - p)
                        System.arraycopy(packed, p, out, dest + x, avail)
                        p += avail; x += avail
                    }
                    n in -127..-1 -> {
                        if (p >= rowEnd) break
                        val v = packed[p++]
                        val count = min(1 - n, w - x)
                        for (k in 0 until count) out[dest + x + k] = v
                        x += count
                    }
                    else -> { /* -128: no-op */ }
                }
            }
            // A short row leaves the rest of the row zero (transparent/black);
            // a corrupt row count must not shift the rows after it.
            p = rowEnd
        }
        return out
    }

    /** Decodes rows [y0]..[y1] of one channel (null when the layer has no
     *  such channel). Same validation as a full decode: a truncated payload
     *  throws instead of silently composing garbage. */
    private fun decodeBand(data: ChannelData?, w: Int, h: Int, y0: Int, y1: Int): ByteArray? {
        if (data == null) return null
        if (data.compression == 0) {
            if (data.payload.size < w * h) throw PsdException("Truncated channel data")
            return data.payload.copyOfRange(y0 * w, y1 * w)
        }
        if (data.compression != 1) throw PsdException("Unsupported channel compression ${data.compression}")
        if (data.payload.size < h * 2) throw PsdException("Truncated RLE row table")
        val counts = IntArray(h) { i -> ((data.payload[i * 2].toInt() and 255) shl 8) or (data.payload[i * 2 + 1].toInt() and 255) }
        return unpackRleBand(data.payload, h * 2, counts, w, y0, y1)
    }

    /** Composes a layer into its tiles one horizontal band at a time
     *  (straight alpha in the file, premultiplied for Android bitmaps —
     *  the inverse of PsdWriter.layerPixels). Missing alpha = opaque,
     *  missing colour = 0. RECHECK 3 — the old composeBitmap built the
     *  whole layer as 4 decoded channel arrays + one IntArray + one
     *  Bitmap (~200 MB peak for a full-canvas 16 MP layer). A band is at
     *  most ~1M pixels, so the transient here is ~12 MB on top of the
     *  stored payloads, whatever the layer size. The strip is drawn
     *  through placeAt, so cropping to the canvas and tile mapping are
     *  unchanged. */
    private fun composeIntoTiles(doc: Document, layer: Layer, raw: RawLayer) {
        val w = raw.w; val h = raw.h
        if (w <= 0 || h <= 0) return
        val bandH = (1_048_576 / w).coerceIn(1, h)
        var y0 = 0
        while (y0 < h) {
            val y1 = min(h, y0 + bandH)
            val aBand = decodeBand(raw.channels[-1], w, h, y0, y1)
            val rBand = decodeBand(raw.channels[0], w, h, y0, y1)
            val gBand = decodeBand(raw.channels[1], w, h, y0, y1)
            val bBand = decodeBand(raw.channels[2], w, h, y0, y1)
            val bh = y1 - y0
            val px = IntArray(w * bh)
            for (i in px.indices) {
                val a = if (aBand != null) aBand[i].toInt() and 255 else 255
                if (a == 0) { px[i] = 0; continue }
                val r = if (rBand != null) rBand[i].toInt() and 255 else 0
                val g = if (gBand != null) gBand[i].toInt() and 255 else 0
                val b = if (bBand != null) bBand[i].toInt() and 255 else 0
                px[i] = if (a == 255) (a shl 24) or (r shl 16) or (g shl 8) or b
                else (a shl 24) or ((r * a / 255) shl 16) or ((g * a / 255) shl 8) or (b * a / 255)
            }
            val strip = Bitmap.createBitmap(w, bh, Bitmap.Config.ARGB_8888)
            strip.setPixels(px, 0, w, 0, 0, w, bh)
            placeAt(doc, layer, strip, raw.left, raw.top + y0)
            strip.recycle()
            y0 = y1
        }
    }

    /** Paints [bmp] (whose top-left sits at [left]/[top] in doc px) into
     *  [layer]'s tiles, cropped to the canvas. */
    private fun placeAt(doc: Document, layer: Layer, bmp: Bitmap, left: Int, top: Int) {
        val x0 = max(0, left); val y0 = max(0, top)
        val x1 = min(doc.width, left + bmp.width); val y1 = min(doc.height, top + bmp.height)
        if (x1 <= x0 || y1 <= y0) return
        val src = if (x0 == left && y0 == top && x1 == left + bmp.width && y1 == top + bmp.height) bmp
        else Bitmap.createBitmap(bmp, x0 - left, y0 - top, x1 - x0, y1 - y0)
        val paint = Paint(Paint.FILTER_BITMAP_FLAG)
        val tx0 = floor(x0.toFloat() / TILE).toInt().coerceAtLeast(0)
        val tx1 = floor((x1 - 1).toFloat() / TILE).toInt().coerceAtMost(doc.cols - 1)
        val ty0 = floor(y0.toFloat() / TILE).toInt().coerceAtLeast(0)
        val ty1 = floor((y1 - 1).toFloat() / TILE).toInt().coerceAtMost(doc.rows - 1)
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val idx = ty * doc.cols + tx
            val t = layer.tiles[idx] ?: Tile.blank().also { layer.tiles[idx] = it }
            val c = t.canvas
            c.save()
            c.translate(-tx * TILE.toFloat(), -ty * TILE.toFloat())
            c.drawBitmap(src, x0.toFloat(), y0.toFloat(), paint)
            c.restore()
        }
        layer.markAllDirty()
        if (src !== bmp) src.recycle()
    }

    fun read(input: InputStream): ImportResult {
        val r = Reader(input)
        if (r.ascii(4) != "8BPS") throw PsdException("Not a PSD file")
        val version = r.u16()
        if (version == 2) throw PsdException("PSB (large document) files are not supported")
        if (version != 1) throw PsdException("Unsupported PSD version $version")
        r.skipFully(6)
        val channels = r.u16()
        val height = r.i32()
        val width = r.i32()
        val depth = r.u16()
        val mode = r.u16()
        if (depth != 8) throw PsdException("Only 8-bit PSD files are supported")
        if (mode != 3) throw PsdException("Only RGB PSD files are supported")
        if (channels !in 3..4) throw PsdException("Unsupported channel count $channels")
        if (width !in 1..ProjectStore.MAX_DIM || height !in 1..ProjectStore.MAX_DIM)
            throw PsdException("Canvas size ${width}x$height is not supported")
        if (width.toLong() * height > 4096L * 4096L)
            throw PsdException("Canvas is too large (over 4096 x 4096 px)")
        val doc = Document(width, height)

        r.skipFully(r.u32()) // colour mode data
        r.skipFully(r.u32()) // image resources
        r.skipFully(r.u32()) // reserved
        val layerMaskLen = r.u32()
        var rawLayers: List<RawLayer> = emptyList()
        var merged: RawLayer? = null
        if (layerMaskLen > 0) {
            val layerInfoLen = r.u32()
            if (layerInfoLen > 0) rawLayers = readLayers(r)
            // Global layer mask info: length + data.
            val globalLen = r.u32()
            r.skipFully(globalLen)
            if (rawLayers.none { it.section < 0 }) {
                // No real layers: fall back to the merged image at the end.
                merged = readMerged(r, channels, width, height)
            }
        } else {
            merged = readMerged(r, channels, width, height)
        }
        // A file with no layers whose merged image cannot be read either is
        // not a project: fail loudly instead of opening a blank canvas.
        if (merged == null && rawLayers.none { it.section < 0 })
            throw PsdException("Could not read the image data")

        var skipped = 0
        if (merged != null) {
            val l = doc.createLayer("Background")
            composeIntoTiles(doc, l, merged)
            doc.layers.add(l)
            doc.activeIndex = 0
            return ImportResult(doc, 0)
        }

        // Build the layer tree in file order (topmost first), then flatten
        // it bottom-first for the Document. Nested groups flatten into the
        // outer group: InkNest groups are a single level.
        val roots = ArrayList<Node>()
        val stack = ArrayList<GroupNode>()
        fun add(n: Node) { if (stack.isEmpty()) roots.add(n) else stack.last().kids.add(n) }
        for (raw in rawLayers) {
            when (raw.section) {
                1, 2 -> {
                    val g = GroupNode(raw.name, raw.blend, raw.opacity, raw.visible, raw.section == 2)
                    add(g)
                    stack.add(g)
                }
                3 -> if (stack.isNotEmpty()) stack.removeAt(stack.size - 1)
                else -> add(LeafNode(raw))
            }
        }
        // A file that never closes a group still keeps its members (the
        // unclosed group is simply left on the stack).
        val maxLayers = doc.maxLayers()
        var kept = 0
        fun emit(nodes: List<Node>, groupUid: String) {
            // Nodes are top-first; emit bottom-first.
            for (n in nodes.asReversed()) {
                when (n) {
                    is LeafNode -> {
                        if (kept >= maxLayers) { skipped++; continue }
                        kept++
                        val raw = n.raw
                        val l = doc.createLayer(raw.name.ifEmpty { doc.nextLayerName("Layer") })
                        l.opacity = raw.opacity
                        l.blend = raw.blend
                        l.visible = raw.visible
                        l.clipping = raw.clipping
                        l.alphaLock = raw.alphaLock
                        l.group = groupUid
                        composeIntoTiles(doc, l, raw)
                        doc.layers.add(l)
                    }
                    is GroupNode -> {
                        val g = LayerGroup(Layer.newUid(), n.name.ifEmpty { "Group" })
                        g.blend = n.blend
                        g.opacity = n.opacity
                        g.visible = n.visible
                        g.collapsed = n.collapsed
                        doc.groups[g.uid] = g
                        // Nested groups flatten into this one: pass this
                        // group's uid down instead of creating a group per level.
                        emit(n.kids, g.uid)
                    }
                }
            }
        }
        emit(roots, "")
        doc.fixGroups()
        if (doc.layers.isEmpty()) doc.layers.add(doc.createLayer("Layer 1"))
        doc.activeIndex = doc.layers.size - 1
        return ImportResult(doc, skipped)
    }

    /** Layer-tree nodes for the group flattening in [read]. Sealed types
     *  cannot be local, so they live on the object. */
    private sealed interface Node
    private class LeafNode(val raw: RawLayer) : Node
    private class GroupNode(val name: String, val blend: LayerBlend, val opacity: Float, val visible: Boolean, val collapsed: Boolean, val kids: ArrayList<Node> = ArrayList()) : Node

    /** Reads the layer-info block (records, then channel data for all
     *  layers) and returns the layers in file order (topmost first). */
    private fun readLayers(r: Reader): List<RawLayer> {
        var count = r.i16()
        if (count < 0) count = -count
        if (count < 0 || count > 500) throw PsdException("Too many layers ($count)")
        val metas = ArrayList<RawLayer>()
        // Channel payload lists, filled while reading the records and
        // consumed while reading the channel data (the two halves are
        // sequential in the file, so they cannot be read in one pass).
        val pendingChannels = ArrayList<List<Pair<Int, Int>>>()
        repeat(count) {
            val top = r.i32(); val left = r.i32(); val bottom = r.i32(); val right = r.i32()
            // A layer rect far bigger than the canvas budget would blow up
            // memory when its channels are decoded (one IntArray per channel).
            if ((right - left).toLong() * (bottom - top) > 4096L * 4096L)
                throw PsdException("A layer is too large")
            val chanCount = r.u16()
            if (chanCount > 8) throw PsdException("Too many channels in a layer")
            val chanInfo = ArrayList<Pair<Int, Int>>()
            repeat(chanCount) { chanInfo.add(r.i16() to r.i32()) }
            val sig = r.ascii(4)
            if (sig != "8BIM") throw PsdException("Bad layer blend signature")
            val blend = blendOf(r.ascii(4))
            val opacity = (r.u8() / 255f).coerceIn(0f, 1f)
            val clipping = r.u8() != 0
            val flags = r.u8()
            r.u8() // filler
            val visible = (flags and 2) == 0
            val alphaLock = (flags and 1) != 0
            val extraLen = r.i32()
            var section = -1
            var name = ""
            var consumed = 0
            fun track(n: Int) { consumed += n }
            // Layer mask data
            val maskLen = r.i32(); track(4)
            if (maskLen < 0) throw PsdException("Bad layer mask length")
            r.skipFully(maskLen.toLong()); track(maskLen)
            // Blending ranges
            val rangeLen = r.i32(); track(4)
            if (rangeLen < 0) throw PsdException("Bad blending ranges length")
            r.skipFully(rangeLen.toLong()); track(rangeLen)
            // Pascal name, padded to a multiple of 4 bytes total
            val nameLen = r.u8(); track(1)
            val nameBytes = r.bytes(nameLen); track(nameLen)
            name = String(nameBytes, Charsets.ISO_8859_1)
            val pad = (4 - (1 + nameLen) % 4) % 4
            r.skipFully(pad.toLong()); track(pad)
            // Additional layer info blocks
            while (consumed < extraLen) {
                // Less than a block header left: trailing padding, skip it.
                if (extraLen - consumed < 12) { r.skipFully((extraLen - consumed).toLong()); track(extraLen - consumed); break }
                val bSig = r.ascii(4); track(4)
                if (bSig != "8BIM" && bSig != "8B64") throw PsdException("Bad additional layer info signature")
                val key = r.ascii(4); track(4)
                val bLen = r.i32(); track(4)
                if (bLen < 0) throw PsdException("Bad additional layer info length")
                when (key) {
                    "lsct" -> {
                        if (bLen < 4) throw PsdException("Bad group divider length")
                        val type = r.i32(); track(4)
                        section = type
                        r.skipFully((bLen - 4).toLong()); track(bLen - 4)
                    }
                    "luni" -> {
                        val data = r.bytes(bLen); track(bLen)
                        // 4-byte char count, then UTF-16BE chars.
                        if (data.size >= 4) {
                            val n = ((data[0].toInt() and 255) shl 24) or ((data[1].toInt() and 255) shl 16) or
                                ((data[2].toInt() and 255) shl 8) or (data[3].toInt() and 255)
                            val chars = CharArray(min(n, (data.size - 4) / 2)) { i ->
                                (((data[4 + i * 2].toInt() and 255) shl 8) or (data[5 + i * 2].toInt() and 255)).toChar()
                            }
                            name = String(chars)
                        }
                    }
                    else -> { r.skipFully(bLen.toLong()); track(bLen) }
                }
                // Block data is padded to an even size.
                if (bLen % 2 != 0) { r.skipFully(1); track(1) }
            }
            if (consumed > extraLen) throw PsdException("Layer extra data length mismatch")
            metas.add(RawLayer(top, left, bottom, right, name, blend, opacity, clipping, alphaLock, visible, section, emptyMap()))
            // Store the channel payloads on the side: they are read after ALL
            // records, in the same order. Keep them in a parallel list.
            pendingChannels.add(chanInfo)
        }
        // Channel image data, layer by layer, channel by channel.
        // RECHECK 4 — the payloads of ALL layers are held until read()
        // composes them one by one: a many-layer PSD used to grow without
        // bound and OOM. Cap the stored total at a quarter of the heap and
        // reject the file instead of crashing. (Interleaving the emit with
        // the channel read would need the group tree first, which is only
        // known after all records are read — a bigger refactor; the cap
        // keeps the same behaviour for every file the app can hold.)
        val maxStoredBytes = Runtime.getRuntime().maxMemory() / 4
        var storedBytes = 0L
        val out = ArrayList<RawLayer>()
        for ((idx, meta) in metas.withIndex()) {
            val chanInfo = pendingChannels[idx]
            val decoded = HashMap<Int, ChannelData>()
            for ((id, clen) in chanInfo) {
                if (clen < 2) throw PsdException("Bad channel length")
                // RECHECK 2 — a corrupt length used to allocate a ByteArray
                // of that size before anything validated it (a 2 GB claim is
                // an instant OOM, caught only by the caller's Throwable
                // net). PackBits expands by at most ~1% and raw is exact,
                // so anything past twice the pixels plus the row table
                // cannot be real data for this layer.
                val pw = meta.w.coerceAtLeast(0); val ph = meta.h.coerceAtLeast(0)
                if (clen - 2 > 2L * ph + 2L * pw * ph + 1024) throw PsdException("Bad channel length")
                val compression = r.u16()
                val payload = r.payload(clen - 2)
                // Only the colour/alpha channels are needed; the rest (masks)
                // are consumed above and dropped. RECHECK 3 — the payload is
                // stored as-is and decoded band by band while composing
                // (composeIntoTiles), instead of decoded whole here.
                if (id in -1..2) {
                    storedBytes += payload.size
                    if (storedBytes > maxStoredBytes) throw PsdException("PSD is too large to import")
                    decoded[id] = ChannelData(payload, compression)
                }
            }
            out.add(RawLayer(meta.top, meta.left, meta.bottom, meta.right, meta.name, meta.blend,
                meta.opacity, meta.clipping, meta.alphaLock, meta.visible, meta.section, decoded))
        }
        pendingChannels.clear()
        return out
    }

    /** Reads the merged (flattened) image at the end of the file. Returns
     *  the layer's channel payloads for banded composing (composeIntoTiles),
     *  or null when the merged image cannot be read. */
    private fun readMerged(r: Reader, channels: Int, w: Int, h: Int): RawLayer? {
        val compression = try { r.u16() } catch (e: Exception) { return null }
        val decoded = HashMap<Int, ChannelData>()
        for (ch in 0 until channels) {
            val payload = try {
                if (compression == 0) r.payload(w * h)
                else {
                    val counts = IntArray(h) { r.u16() }
                    val total = counts.sum()
                    // RECHECK 2 — same corrupt-length guard as the layer
                    // channels: a hostile row table could otherwise force a
                    // ~256 MB packed allocation before anything validates it.
                    if (total > 2L * w * h + 2L * h + 1024) return null
                    val packed = r.payload(total)
                    // Rebuild the payload shape decodeBand expects (row table
                    // followed by the packed rows).
                    val buf = ByteArray(h * 2 + total)
                    for (i in counts.indices) {
                        buf[i * 2] = (counts[i] ushr 8).toByte()
                        buf[i * 2 + 1] = counts[i].toByte()
                    }
                    System.arraycopy(packed, 0, buf, h * 2, total)
                    buf
                }
            } catch (e: Exception) { return null }
            // In the merged image the 4th channel is the alpha channel.
            decoded[if (ch == 3) -1 else ch] = ChannelData(payload, compression)
        }
        return RawLayer(0, 0, h, w, "Background", LayerBlend.NORMAL, 1f, false, false, true, -1, decoded)
    }
}
