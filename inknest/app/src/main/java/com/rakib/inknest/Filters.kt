package com.rakib.inknest

import android.graphics.Bitmap
import kotlin.math.roundToInt

/** v8 step 10 — pixel filters for the active layer (Filters panel): blur,
 *  sharpen and noise. They run on a plain Bitmap, so the panel previews them
 *  on a small render of the layer and Apply runs them on the layer's tiles
 *  (see DrawActivity.applyFilter). All of them keep the alpha channel as-is
 *  except blur, which blurs it like any other channel.
 *
 *  RECHECK 2 — memory: the old blur kept three w×h IntArrays alive at once
 *  (input, output, one scratch per pass) plus the source and result bitmaps,
 *  so a 16 MP layer peaked near 320 MB and could OOM. The blur now works
 *  in place with a single scratch array (two arrays total), sharpen reuses
 *  the input array for its output, and noise writes in place too. The
 *  Apply cap in DrawActivity is 8 MP on top of that. */
object Filters {
    enum class Kind { BLUR, SHARPEN, NOISE }

    /** [value]: blur radius in px (0..16) for BLUR, strength 0..1 for the rest. */
    fun apply(src: Bitmap, kind: Kind, value: Float): Bitmap = when (kind) {
        Kind.BLUR -> blur(src, value.roundToInt().coerceIn(0, 16))
        Kind.SHARPEN -> sharpen(src, value.coerceIn(0f, 1f))
        Kind.NOISE -> noise(src, value.coerceIn(0f, 1f))
    }

    /** 3-pass box blur, a close gaussian approximation. Returns a new bitmap. */
    fun blur(src: Bitmap, radius: Int): Bitmap {
        if (radius <= 0) return src.copy(Bitmap.Config.ARGB_8888, true)
        val w = src.width; val h = src.height
        val px = IntArray(w * h)
        src.getPixels(px, 0, w, 0, 0, w, h)
        blurPixels(px, w, h, radius)
        return Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888).also { it.setPixels(px, 0, w, 0, 0, w, h) }
    }

    /** 3-pass box blur in place on [px] (one scratch array, reused across the
     *  passes — the old version allocated a fresh scratch array per pass).
     *  Each pass is a horizontal sweep into the scratch array followed by a
     *  vertical sweep back, so the result ends up in [px] again. */
    fun blurPixels(px: IntArray, w: Int, h: Int, radius: Int) {
        if (radius <= 0 || px.isEmpty() || w <= 0 || h <= 0) return
        val work = IntArray(w * h)
        repeat(3) { hPass(px, work, w, h, radius); vPass(work, px, w, h, radius) }
    }

    /** One horizontal box-blur sweep (sliding window), src -> dst. */
    private fun hPass(src: IntArray, dst: IntArray, w: Int, h: Int, r: Int) {
        val div = 2 * r + 1
        for (y in 0 until h) {
            val row = y * w
            var sa = 0; var sr = 0; var sg = 0; var sb = 0
            for (i in -r..r) {
                val p = src[row + i.coerceIn(0, w - 1)]
                sa += p ushr 24; sr += (p shr 16) and 255; sg += (p shr 8) and 255; sb += p and 255
            }
            for (x in 0 until w) {
                dst[row + x] = ((sa / div) shl 24) or ((sr / div) shl 16) or ((sg / div) shl 8) or (sb / div)
                val add = src[row + (x + r + 1).coerceAtMost(w - 1)]
                val sub = src[row + (x - r).coerceAtLeast(0)]
                sa += (add ushr 24) - (sub ushr 24)
                sr += ((add shr 16) and 255) - ((sub shr 16) and 255)
                sg += ((add shr 8) and 255) - ((sub shr 8) and 255)
                sb += (add and 255) - (sub and 255)
            }
        }
    }

    /** One vertical box-blur sweep (sliding window), src -> dst. */
    private fun vPass(src: IntArray, dst: IntArray, w: Int, h: Int, r: Int) {
        val div = 2 * r + 1
        for (x in 0 until w) {
            var sa = 0; var sr = 0; var sg = 0; var sb = 0
            for (i in -r..r) {
                val p = src[i.coerceIn(0, h - 1) * w + x]
                sa += p ushr 24; sr += (p shr 16) and 255; sg += (p shr 8) and 255; sb += p and 255
            }
            for (y in 0 until h) {
                val idx = y * w + x
                dst[idx] = ((sa / div) shl 24) or ((sr / div) shl 16) or ((sg / div) shl 8) or (sb / div)
                val add = src[(y + r + 1).coerceAtMost(h - 1) * w + x]
                val sub = src[(y - r).coerceAtLeast(0) * w + x]
                sa += (add ushr 24) - (sub ushr 24)
                sr += ((add shr 16) and 255) - ((sub shr 16) and 255)
                sg += ((add shr 8) and 255) - ((sub shr 8) and 255)
                sb += (add and 255) - (sub and 255)
            }
        }
    }

    /** Unsharp mask: out = src + amount * (src - blur(src, 2)). Alpha is kept.
     *  RECHECK 2 — the old version blurred through a throwaway Bitmap (an
     *  extra bitmap + getPixels) and wrote into a third array; the blur now
     *  runs on a copy of the pixels and the result is written back into the
     *  input array, so no extra bitmap or output array is allocated. */
    fun sharpen(src: Bitmap, amount: Float): Bitmap {
        if (amount <= 0f) return src.copy(Bitmap.Config.ARGB_8888, true)
        val w = src.width; val h = src.height
        val px = IntArray(w * h)
        src.getPixels(px, 0, w, 0, 0, w, h)
        val soft = px.copyOf()
        blurPixels(soft, w, h, 2)
        for (i in px.indices) {
            val s = px[i]; val b = soft[i]
            val r = ((s shr 16) and 255) + (amount * (((s shr 16) and 255) - ((b shr 16) and 255))).roundToInt()
            val g = ((s shr 8) and 255) + (amount * (((s shr 8) and 255) - ((b shr 8) and 255))).roundToInt()
            val bl = (s and 255) + (amount * ((s and 255) - (b and 255))).roundToInt()
            px[i] = (s and 0xFF000000.toInt()) or
                (r.coerceIn(0, 255) shl 16) or (g.coerceIn(0, 255) shl 8) or bl.coerceIn(0, 255)
        }
        return Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888).also { it.setPixels(px, 0, w, 0, 0, w, h) }
    }

    /** Deterministic per-pixel noise (fixed seed, so the panel preview and
     *  the applied result match): up to ±amount * 96 per colour channel.
     *  RECHECK 2 — writes in place instead of into a second array. */
    fun noise(src: Bitmap, amount: Float, seed: Long = 12345L): Bitmap {
        if (amount <= 0f) return src.copy(Bitmap.Config.ARGB_8888, true)
        val w = src.width; val h = src.height
        val px = IntArray(w * h)
        src.getPixels(px, 0, w, 0, 0, w, h)
        val rnd = java.util.Random(seed)
        val amp = amount * 96f
        for (i in px.indices) {
            val s = px[i]
            val n = ((rnd.nextFloat() * 2f - 1f) * amp).roundToInt()
            val r = ((s shr 16) and 255) + n
            val g = ((s shr 8) and 255) + n
            val b = (s and 255) + n
            px[i] = (s and 0xFF000000.toInt()) or
                (r.coerceIn(0, 255) shl 16) or (g.coerceIn(0, 255) shl 8) or b.coerceIn(0, 255)
        }
        return Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888).also { it.setPixels(px, 0, w, 0, 0, w, h) }
    }
}
