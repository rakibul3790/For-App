package com.rakib.inknest

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Paint
import android.net.Uri
import org.json.JSONObject
import java.io.ByteArrayInputStream
import java.io.File
import java.io.FileOutputStream
import java.io.OutputStream
import java.util.zip.ZipEntry
import java.util.zip.ZipInputStream
import java.util.zip.ZipOutputStream
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

/**
 * Imports brushes downloaded from the internet:
 *  • Procreate brushes (.brush, .brushset) – shape and grain images
 *  • Photoshop brushes (.abr, sampled tips)
 *  • InkNest brushes (.inkbrush)
 *  • Any PNG / JPG picture as a brush tip, or as a pattern texture
 * New brushes go to the matching category (a "pencil" brush lands in Sketch, and so on).
 */
object BrushImport {
    class Result(val brushes: List<Brush>, val category: String)

    fun guessCategory(name: String): String {
        // Whole-word matching on the file name: substring matching used to file "open" and
        // "sharpen" under Ink ("pen"), and "hair"/"chair"/"mistake" under Airbrush ("air"/"mist").
        val tokens = name.lowercase().split(Regex("[^a-z0-9]+")).filter { it.isNotEmpty() }.toSet()
        fun has(vararg words: String) = words.any { it in tokens }
        return when {
            has("erase", "eraser", "rubber") -> "erase"
            has("blend", "smudge", "smear") -> "blend"
            has("pencil", "graphite", "sketch", "hb", "2b", "4b", "6b", "8b", "2h") -> "sketch"
            has("shade", "shading", "hatch") -> "shading"
            has("charcoal", "chalk", "pastel", "crayon", "conte") -> "charcoal"
            has("ink", "pen", "liner", "nib", "calligraph", "calligraphy") -> "ink"
            has("air", "spray", "mist") -> "airbrush"
            has("pattern", "texture", "stamp", "halftone", "dots") -> "pattern"
            has("water", "paint", "oil", "gouache", "acrylic", "marker", "brush") -> "paint"
            else -> "custom"
        }
    }

    private fun dirFor(ctx: Context, id: String) = File(ctx.filesDir, "brushes/$id").also { it.mkdirs() }

    private fun newId() = "c" + java.util.UUID.randomUUID().toString().replace("-", "").take(12)

    private fun savePng(b: Bitmap, f: File) { FileOutputStream(f).use { b.compress(Bitmap.CompressFormat.PNG, 100, it) } }

    /** Turns any picture into a brush tip: black, with the shape in the alpha channel, small transparent border. */
    fun toTipMask(src: Bitmap, whiteIsPaint: Boolean? = null): Bitmap {
        val s = min(1f, 256f / max(src.width, src.height))
        val w = max(1, (src.width * s).roundToInt()); val h = max(1, (src.height * s).roundToInt())
        val scaled = if (s < 1f) Bitmap.createScaledBitmap(src, w, h, true) else src
        val px = IntArray(w * h)
        scaled.getPixels(px, 0, w, 0, 0, w, h)
        var transparent = 0; var lumSum = 0.0
        for (v in px) {
            if ((v ushr 24) < 250) transparent++
            lumSum += lum(v)
        }
        val useAlpha = whiteIsPaint == null && transparent > px.size / 20
        val white = whiteIsPaint ?: (lumSum / px.size < 0.5)
        val out = IntArray((w + 4) * (h + 4))
        for (y in 0 until h) for (x in 0 until w) {
            val v = px[y * w + x]
            val a = if (useAlpha) (v ushr 24) / 255f
                    else if (white) lum(v).toFloat() else (1 - lum(v)).toFloat()
            out[(y + 2) * (w + 4) + x + 2] = ((a.coerceIn(0f, 1f) * 255).toInt() shl 24)
        }
        return Bitmap.createBitmap(out, w + 4, h + 4, Bitmap.Config.ARGB_8888)
    }

    /** Grain / pattern tile: grey where white = paint. */
    fun toGrain(src: Bitmap, whiteIsPaint: Boolean? = null): Bitmap {
        val size = 256
        val sc = Bitmap.createScaledBitmap(src, size, size, true)
        val px = IntArray(size * size)
        sc.getPixels(px, 0, size, 0, 0, size, size)
        var sum = 0.0
        for (v in px) sum += lum(v) * ((v ushr 24) / 255.0) + (1 - (v ushr 24) / 255.0)
        val white = whiteIsPaint ?: (sum / px.size < 0.5)
        for (i in px.indices) {
            val v = px[i]
            val al = (v ushr 24) / 255.0
            val l = lum(v) * al + (1 - al) // transparent = white
            val g = ((if (white) l else 1 - l) * 255).toInt().coerceIn(0, 255)
            px[i] = (0xFF shl 24) or (g shl 16) or (g shl 8) or g
        }
        return Bitmap.createBitmap(px, size, size, Bitmap.Config.ARGB_8888)
    }

    private fun lum(v: Int): Double = (0.299 * ((v shr 16) and 255) + 0.587 * ((v shr 8) and 255) + 0.114 * (v and 255)) / 255.0

    private fun makeBrush(ctx: Context, name: String, category: String, tip: Bitmap?, grain: Bitmap?, pattern: Boolean = false): Brush {
        val id = newId()
        val dir = dirFor(ctx, id)
        var tipPath: String? = null
        var grainPath: String? = null
        if (tip != null) { val f = File(dir, "tip.png"); savePng(tip, f); tipPath = f.path }
        if (grain != null) { val f = File(dir, "grain.png"); savePng(grain, f); grainPath = f.path }
        val b = Brush(id, name.take(40), category, if (pattern) 60f else 30f, custom = true)
        b.tip = tipPath; b.grainImg = grainPath
        b.grain = if (grain != null) (if (pattern) 1f else 0.6f) else 0f
        b.spacing = if (tip != null) 0.12f else 0.06f
        b.hardness = if (pattern) 0.7f else 0.8f
        b.minSize = 0.35f; b.minOpacity = 0.3f
        b.stabilizer = 0.15f
        if (pattern) { b.pressureSize = false; b.minOpacity = 0.5f }
        b.markDefaults()
        return b
    }

    private fun readAll(ctx: Context, uri: Uri): ByteArray? = try {
        ctx.contentResolver.openInputStream(uri)?.use { it.readBytes() }
    } catch (e: Throwable) { null }

    private fun baseName(n: String) = n.substringAfterLast('/').substringBeforeLast('.').replace('_', ' ').replace('-', ' ').trim().ifEmpty { "Custom" }

    /** Brush file of any supported kind. */
    fun importFile(ctx: Context, uri: Uri, displayName: String): Result {
        val bytes = readAll(ctx, uri) ?: return Result(emptyList(), "custom")
        val name = baseName(displayName)
        val cat = guessCategory(displayName)
        val out = ArrayList<Brush>()
        if (bytes.size > 4 && bytes[0] == 'P'.code.toByte() && bytes[1] == 'K'.code.toByte()) {
            out.addAll(fromZip(ctx, bytes, name, cat))
        } else if (bytes.size > 4 && (bytes[0].toInt() == 0 && bytes[1].toInt() in 1..10)) {
            // Cap the tips: every one becomes a brush + a tip.png on disk.
            val tips = Abr.read(bytes).take(50)
            tips.forEachIndexed { i, t ->
                out.add(makeBrush(ctx, if (tips.size > 1) "$name ${i + 1}" else name, cat, toTipMask(t, true), null))
            }
        } else {
            val bmp = BitmapFactory.decodeByteArray(bytes, 0, bytes.size)
            if (bmp != null) out.add(makeBrush(ctx, name, cat, toTipMask(bmp), null))
        }
        return Result(out, out.firstOrNull()?.category ?: cat)
    }

    /** A picture used as a brush tip. */
    fun importImageBrush(ctx: Context, uri: Uri, displayName: String): Result {
        val bytes = readAll(ctx, uri) ?: return Result(emptyList(), "custom")
        val bmp = BitmapFactory.decodeByteArray(bytes, 0, bytes.size) ?: return Result(emptyList(), "custom")
        val cat = guessCategory(displayName)
        val b = makeBrush(ctx, baseName(displayName), cat, toTipMask(bmp), null)
        return Result(listOf(b), cat)
    }

    fun importPattern(ctx: Context, uri: Uri, displayName: String): Result {
        val bytes = readAll(ctx, uri) ?: return Result(emptyList(), "pattern")
        val bmp = BitmapFactory.decodeByteArray(bytes, 0, bytes.size) ?: return Result(emptyList(), "pattern")
        val b = makeBrush(ctx, baseName(displayName), "pattern", null, toGrain(bmp), pattern = true)
        return Result(listOf(b), "pattern")
    }

    /** Corrupt/truncated zips and JSON must fail as "no brushes", not crash the import. */
    private fun fromZip(ctx: Context, bytes: ByteArray, name: String, cat: String): List<Brush> =
        try { fromZipInner(ctx, bytes, name, cat) } catch (_: Throwable) { emptyList() }

    /** Reads at most [maxBytes] from the current zip entry; null when the entry is larger. */
    private fun readEntryCapped(z: ZipInputStream, maxBytes: Int): ByteArray? {
        val out = java.io.ByteArrayOutputStream()
        val buf = ByteArray(8192)
        var total = 0
        while (true) {
            val n = z.read(buf)
            if (n < 0) break
            total += n
            if (total > maxBytes) return null
            out.write(buf, 0, n)
        }
        return out.toByteArray()
    }

    private fun fromZipInner(ctx: Context, bytes: ByteArray, name: String, cat: String): List<Brush> {
        val entries = LinkedHashMap<String, ByteArray>()
        var totalBytes = 0L
        ZipInputStream(ByteArrayInputStream(bytes)).use { z ->
            while (true) {
                val e = z.nextEntry ?: break
                if (e.isDirectory || entries.size >= 400) continue
                // Zip-bomb guard: 16 MB per entry, 64 MB total.
                val data = readEntryCapped(z, 16 * 1024 * 1024) ?: continue
                totalBytes += data.size
                if (totalBytes > 64L * 1024 * 1024) break
                entries[e.name] = data
            }
        }
        // InkNest brush
        entries["brush.json"]?.let { js ->
            val o = JSONObject(String(js))
            val params = o.optJSONObject("params") ?: return@let
            val id = newId()
            val dir = dirFor(ctx, id)
            // An unchecked category would make the brush invisible: BrushPanel only lists
            // the 10 known categories.
            val cat2 = o.optString("category", cat).takeIf { it in BrushLibrary.categories } ?: cat
            val b = Brush(id, o.optString("name", name), cat2, 30f, custom = true)
            b.load(params)
            b.tip = entries["tip.png"]?.let { val f = File(dir, "tip.png"); f.writeBytes(it); f.path }
            b.grainImg = entries["grain.png"]?.let { val f = File(dir, "grain.png"); f.writeBytes(it); f.path }
            b.markDefaults()
            return listOf(b)
        }
        // Procreate: one or more folders with Shape.png / Grain.png
        val groups = LinkedHashMap<String, Pair<ByteArray?, ByteArray?>>()
        for ((n, data) in entries) {
            val file = n.substringAfterLast('/')
            val folder = n.substringBeforeLast('/', "")
            when (file.lowercase()) {
                "shape.png" -> groups[folder] = Pair(data, groups[folder]?.second)
                "grain.png" -> groups[folder] = Pair(groups[folder]?.first, data)
            }
        }
        val out = ArrayList<Brush>()
        var i = 1
        for ((_, pair) in groups) {
            val shape = pair.first?.let { BitmapFactory.decodeByteArray(it, 0, it.size) }
            val grain = pair.second?.let { BitmapFactory.decodeByteArray(it, 0, it.size) }
            if (shape == null && grain == null) continue
            val n = if (groups.size > 1) "$name ${i++}" else name
            out.add(makeBrush(ctx, n, cat, shape?.let { toTipMask(it, true) }, grain?.let { toGrain(it, true) }))
        }
        if (out.isEmpty()) {
            // a zip of pictures: each picture becomes a tip
            for ((n, data) in entries) {
                if (!n.lowercase().endsWith(".png") && !n.lowercase().endsWith(".jpg")) continue
                val b = BitmapFactory.decodeByteArray(data, 0, data.size) ?: continue
                out.add(makeBrush(ctx, baseName(n), guessCategory(n).let { if (it == "custom") cat else it }, toTipMask(b), null))
                if (out.size >= 50) break
            }
        }
        return out
    }

    /** Shares a brush as a .inkbrush file (settings + tip + grain). */
    fun export(b: Brush, out: OutputStream) {
        ZipOutputStream(out).use { z ->
            z.putNextEntry(ZipEntry("brush.json"))
            val params = b.toJson().apply { put("tip", ""); put("grainImg", "") }
            z.write(JSONObject().apply { put("name", b.name); put("category", b.category); put("params", params) }.toString().toByteArray())
            z.closeEntry()
            b.tip?.let { p -> val f = File(p); if (f.exists()) { z.putNextEntry(ZipEntry("tip.png")); z.write(f.readBytes()); z.closeEntry() } }
            b.grainImg?.let { p -> val f = File(p); if (f.exists()) { z.putNextEntry(ZipEntry("grain.png")); z.write(f.readBytes()); z.closeEntry() } }
        }
    }
}

/** Reads sampled brush tips from Photoshop .abr files (versions 1, 2 and 6). */
object Abr {
    private class R(val b: ByteArray) {
        var p = 0
        fun u8(): Int = b[p++].toInt() and 255
        fun s16(): Int { val v = (u8() shl 8) or u8(); return if (v >= 0x8000) v - 0x10000 else v }
        fun u16(): Int = (u8() shl 8) or u8()
        fun s32(): Int = (u8() shl 24) or (u8() shl 16) or (u8() shl 8) or u8()
        /** Never move backwards or past the end: a negative length in the file used to make
         *  the parser loop forever. */
        fun skip(n: Int) { if (n > 0) p = min(b.size, p + n) }
        fun left() = b.size - p
    }

    fun read(bytes: ByteArray): List<Bitmap> = try {
        val r = R(bytes)
        val version = r.u16()
        when (version) {
            1, 2 -> v12(r, version)
            6, 7, 10 -> v6(r)
            else -> emptyList()
        }
    } catch (e: Throwable) { emptyList() }

    private fun v12(r: R, version: Int): List<Bitmap> {
        val out = ArrayList<Bitmap>()
        val count = r.u16()
        for (i in 0 until count) {
            if (r.left() < 6) break
            val type = r.u16()
            val size = r.s32()
            if (size < 0) break
            val next = r.p + size
            if (type == 2) {
                r.skip(4) // misc
                r.skip(2) // spacing
                if (version == 2) { val len = r.s32(); r.skip(len * 2) }
                r.skip(1) // antialias
                r.skip(8) // short bounds
                val top = r.s32(); val left = r.s32(); val bottom = r.s32(); val right = r.s32()
                val depth = r.u16()
                val comp = r.u8()
                sample(r, right - left, bottom - top, depth, comp)?.let { out.add(it) }
            }
            r.p = next
        }
        return out
    }

    private fun v6(r: R): List<Bitmap> {
        val sub = r.u16()
        // find the "samp" section
        while (r.left() > 12) {
            val sig = String(r.b, r.p, 4); r.skip(4)
            val key = String(r.b, r.p, 4); r.skip(4)
            val len = r.s32()
            if (sig != "8BIM") return emptyList()
            if (len < 0) return emptyList()
            if (key == "samp") {
                val end = r.p + len
                val out = ArrayList<Bitmap>()
                while (r.p < end - 4 && out.size < 200) {
                    val bs = r.s32()
                    if (bs <= 0) break
                    var b2 = bs
                    while (b2 % 4 != 0) b2++
                    val next = r.p + b2
                    if (next <= r.p) break
                    r.skip(if (sub == 1) 47 else 301)
                    val top = r.s32(); val left = r.s32(); val bottom = r.s32(); val right = r.s32()
                    val depth = r.u16()
                    val comp = r.u8()
                    sample(r, right - left, bottom - top, depth, comp)?.let { out.add(it) }
                    r.p = next
                }
                return out
            }
            r.skip(len + (len % 2))
        }
        return emptyList()
    }

    private fun sample(r: R, w: Int, h: Int, depth: Int, comp: Int): Bitmap? {
        if (w <= 0 || h <= 0 || w > 5000 || h > 5000) return null
        // Depth comes from the file: reject values outside the real ABR set before allocating.
        if (depth !in setOf(1, 8, 16, 24, 32)) return null
        val bpp = max(1, depth / 8)
        val rowBytes = w * bpp
        if (rowBytes.toLong() * h > 100_000_000L) return null
        if (comp == 0 && r.left() < rowBytes * h) return null
        val data = ByteArray(rowBytes * h)
        if (comp == 0) {
            System.arraycopy(r.b, r.p, data, 0, data.size); r.skip(data.size)
        } else {
            val counts = IntArray(h) { r.u16() }
            var o = 0
            for (y in 0 until h) {
                val end = r.p + counts[y]
                var rowO = 0
                while (r.p < end && rowO < rowBytes) {
                    val n = r.b[r.p++].toInt()
                    if (n >= 0) {
                        val c = min(n + 1, rowBytes - rowO)
                        System.arraycopy(r.b, r.p, data, o + rowO, c); r.p += n + 1; rowO += c
                    } else if (n != -128) {
                        val v = r.b[r.p++]
                        val c = min(1 - n, rowBytes - rowO)
                        for (k in 0 until c) data[o + rowO + k] = v
                        rowO += c
                    }
                }
                r.p = end
                o += rowBytes
            }
        }
        val px = IntArray(w * h)
        for (i in 0 until w * h) {
            val v = data[i * bpp].toInt() and 255
            px[i] = (0xFF shl 24) or (v shl 16) or (v shl 8) or v
        }
        return Bitmap.createBitmap(px, w, h, Bitmap.Config.ARGB_8888)
    }
}
