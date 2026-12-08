package com.rakib.inknest

import android.content.ContentValues
import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.Rect
import android.os.Environment
import android.provider.MediaStore
import java.io.BufferedOutputStream
import java.io.ByteArrayOutputStream
import java.io.File
import java.io.OutputStream
import kotlin.math.max
import kotlin.math.roundToInt

/**
 * Animated GIF of the timelapse: at most [MAX_FRAMES] frames, long side 480 px, a fixed
 * 252-colour palette (6×7×6 colour cube + greys), ending on the finished picture for 2 s.
 * Saved to Pictures/InkNest.
 */
object GifExport {
    private const val MAX_FRAMES = 120
    private const val LONG_SIDE = 480

    fun export(ctx: Context, frames: List<File>, name: String, onProgress: (Float) -> Unit): Boolean {
        if (frames.isEmpty()) return false
        val first = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        BitmapFactory.decodeFile(frames.last().path, first)
        if (first.outWidth <= 0) return false
        val s = LONG_SIDE.toFloat() / max(first.outWidth, first.outHeight)
        val w = max(16, (first.outWidth * s).roundToInt()); val h = max(16, (first.outHeight * s).roundToInt())
        val pick = if (frames.size <= MAX_FRAMES) frames.indices.toList()
            else (0 until MAX_FRAMES).map { (it.toLong() * (frames.size - 1) / (MAX_FRAMES - 1)).toInt() }
        val tmp = File(ctx.cacheDir, "timelapse_${System.currentTimeMillis()}.gif")
        try {
            BufferedOutputStream(tmp.outputStream(), 1 shl 16).use { out ->
                val g = GifWriter(out, w, h)
                val bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
                val c = Canvas(bmp); val p = Paint(Paint.FILTER_BITMAP_FLAG)
                val px = IntArray(w * h)
                for ((n, i) in pick.withIndex()) {
                    val b = BitmapFactory.decodeFile(frames[i].path) ?: continue
                    c.drawColor(0xFFFFFFFF.toInt())
                    c.drawBitmap(b, null, Rect(0, 0, w, h), p); b.recycle()
                    bmp.getPixels(px, 0, w, 0, 0, w, h)
                    val last = n == pick.size - 1
                    g.frame(px, if (last) 200 else 8)
                    if (n % 5 == 0) onProgress(n / pick.size.toFloat())
                }
                bmp.recycle()
                g.finish()
            }
            return save(ctx, tmp, ImageUtil.safeName(name) + "_timelapse_" + System.currentTimeMillis() / 1000)
        } finally { tmp.delete() }
    }

    private fun save(ctx: Context, f: File, base: String): Boolean {
        val r = ctx.contentResolver
        var uri: android.net.Uri? = null
        return try {
            val v = ContentValues().apply {
                put(MediaStore.Images.Media.DISPLAY_NAME, "$base.gif")
                put(MediaStore.Images.Media.MIME_TYPE, "image/gif")
                put(MediaStore.Images.Media.RELATIVE_PATH, Environment.DIRECTORY_PICTURES + "/InkNest")
                put(MediaStore.Images.Media.IS_PENDING, 1)
            }
            uri = r.insert(MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v) ?: return false
            r.openOutputStream(uri)?.use { o -> f.inputStream().use { it.copyTo(o) } } ?: run { r.delete(uri, null, null); return false }
            v.clear(); v.put(MediaStore.Images.Media.IS_PENDING, 0)
            r.update(uri, v, null, null)
            true
        } catch (e: Exception) {
            uri?.let { try { r.delete(it, null, null) } catch (_: Exception) { } }
            false
        }
    }
}

/** Minimal GIF89a writer with a fixed global palette and LZW compression. */
class GifWriter(private val out: OutputStream, private val w: Int, private val h: Int) {
    private val palette = IntArray(256)

    init {
        var k = 0
        for (r in 0 until 6) for (g in 0 until 7) for (b in 0 until 6)
            palette[k++] = ((r * 255 / 5) shl 16) or ((g * 255 / 6) shl 8) or (b * 255 / 5)
        for (i in 0 until 4) { val v = 40 + i * 58; palette[k++] = (v shl 16) or (v shl 8) or v }
        out.write("GIF89a".toByteArray())
        short(w); short(h)
        out.write(0xF7); out.write(0); out.write(0) // global table, 256 colours
        for (c in palette) { out.write((c shr 16) and 255); out.write((c shr 8) and 255); out.write(c and 255) }
        // loop forever
        out.write(byteArrayOf(0x21, 0xFF.toByte(), 0x0B)); out.write("NETSCAPE2.0".toByteArray())
        out.write(byteArrayOf(3, 1, 0, 0, 0))
    }

    private fun short(v: Int) { out.write(v and 255); out.write((v shr 8) and 255) }

    private fun index(c: Int): Int {
        val r = (c shr 16) and 255; val g = (c shr 8) and 255; val b = c and 255
        return ((r * 5 + 127) / 255) * 42 + ((g * 6 + 127) / 255) * 6 + ((b * 5 + 127) / 255)
    }

    /** One frame; [delayCs] in hundredths of a second. */
    fun frame(px: IntArray, delayCs: Int) {
        out.write(byteArrayOf(0x21, 0xF9.toByte(), 4, 0)); short(delayCs); out.write(0); out.write(0)
        out.write(0x2C); short(0); short(0); short(w); short(h); out.write(0)
        val idx = ByteArray(px.size) { index(px[it]).toByte() }
        lzw(idx)
    }

    fun finish() { out.write(0x3B); out.flush() }

    private fun lzw(data: ByteArray) {
        val minCode = 8
        out.write(minCode)
        val clear = 1 shl minCode; val eoi = clear + 1
        val buf = ByteArrayOutputStream()
        var bitBuf = 0; var bitCnt = 0
        var codeSize = minCode + 1
        fun emit(code: Int) {
            bitBuf = bitBuf or (code shl bitCnt); bitCnt += codeSize
            while (bitCnt >= 8) { buf.write(bitBuf and 255); bitBuf = bitBuf ushr 8; bitCnt -= 8 }
        }
        val table = HashMap<Int, Int>(8192)
        var next = eoi + 1
        emit(clear)
        var prefix = data[0].toInt() and 255
        for (i in 1 until data.size) {
            val k = data[i].toInt() and 255
            val key = (prefix shl 8) or k
            val found = table[key]
            if (found != null) { prefix = found; continue }
            emit(prefix)
            if (next < 4096) {
                table[key] = next++
                if (next > (1 shl codeSize) && codeSize < 12) codeSize++
            } else {
                emit(clear); table.clear(); next = eoi + 1; codeSize = minCode + 1
            }
            prefix = k
        }
        emit(prefix); emit(eoi)
        if (bitCnt > 0) buf.write(bitBuf and 255)
        val bytes = buf.toByteArray()
        var o = 0
        while (o < bytes.size) { val n = minOf(255, bytes.size - o); out.write(n); out.write(bytes, o, n); o += n }
        out.write(0)
    }
}
