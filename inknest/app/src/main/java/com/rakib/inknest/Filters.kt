package com.rakib.inknest

import kotlin.math.max

import android.graphics.Bitmap
import kotlin.math.roundToInt

object Filters {
    enum class Kind { BLUR, SHARPEN, NOISE, CURVES, LEVELS, GRADIENT_MAP }

    /** Gradient-map colours: shadows → [mapDark], highlights → [mapLight]. */
    @Volatile var mapDark = 0xFF2A1D18.toInt()
    @Volatile var mapLight = 0xFFFFFFFF.toInt()

    /** [value]: blur radius in px (0..16) for BLUR, strength 0..1 for the rest. */
    fun apply(src: Bitmap, kind: Kind, value: Float): Bitmap = when (kind) {
        Kind.BLUR -> blur(src, value.roundToInt().coerceIn(0, 16))
        Kind.SHARPEN -> sharpen(src, value.coerceIn(0f, 1f))
        Kind.NOISE -> noise(src, value.coerceIn(0f, 1f))
        Kind.CURVES -> perPixel(src) { c -> curves(c, value.coerceIn(-1f, 1f)) }
        Kind.LEVELS -> levels(src, value.coerceIn(0f, 1f))
        Kind.GRADIENT_MAP -> perPixel(src) { c -> gradientMap(c, value.coerceIn(0f, 1f)) }
    }

    private inline fun perPixel(src: Bitmap, f: (Int) -> Int): Bitmap {
        val w = src.width; val h = src.height
        val px = IntArray(w * h); src.getPixels(px, 0, w, 0, 0, w, h)
        for (i in px.indices) { val c = px[i]; if ((c ushr 24) != 0) px[i] = (c and 0xFF000000.toInt()) or (f(c) and 0x00FFFFFF) }
        return Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888).also { it.setPixels(px, 0, w, 0, 0, w, h) }
    }

    /** Midtone curve: v > 0 brightens the middle tones, v < 0 darkens them (ends stay put). */
    private fun curves(c: Int, v: Float): Int {
        val g = Math.pow(2.0, (-v * 1.3).toDouble())
        fun ch(x: Int) = (Math.pow(x / 255.0, g) * 255).roundToInt().coerceIn(0, 255)
        return (ch((c shr 16) and 255) shl 16) or (ch((c shr 8) and 255) shl 8) or ch(c and 255)
    }

    /** Levels: stretches the darkest and lightest tones of the layer apart ([v] = strength). */
    fun levels(src: Bitmap, v: Float): Bitmap {
        val w = src.width; val h = src.height
        val px = IntArray(w * h); src.getPixels(px, 0, w, 0, 0, w, h)
        val hist = IntArray(256); var n = 0
        for (c in px) if ((c ushr 24) > 0) { hist[(((c shr 16) and 255) * 299 + ((c shr 8) and 255) * 587 + (c and 255) * 114) / 1000]++; n++ }
        if (n == 0) return src.copy(Bitmap.Config.ARGB_8888, true)
        var lo = 0; var acc = 0
        while (lo < 255 && acc + hist[lo] < n * 0.01) { acc += hist[lo]; lo++ }
        var hi = 255; acc = 0
        while (hi > 0 && acc + hist[hi] < n * 0.01) { acc += hist[hi]; hi-- }
        if (hi <= lo) return src.copy(Bitmap.Config.ARGB_8888, true)
        val tlo = lo * v; val thi = 255 - (255 - hi) * v
        val scale = 255f / max(1f, thi - tlo)
        for (i in px.indices) {
            val c = px[i]; if ((c ushr 24) == 0) continue
            fun ch(x: Int) = ((x - tlo) * scale).roundToInt().coerceIn(0, 255)
            px[i] = (c and 0xFF000000.toInt()) or (ch((c shr 16) and 255) shl 16) or (ch((c shr 8) and 255) shl 8) or ch(c and 255)
        }
        return Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888).also { it.setPixels(px, 0, w, 0, 0, w, h) }
    }

    /** Recolours by brightness: dark parts take [mapDark], light parts [mapLight]; [v] blends with the original. */
    private fun gradientMap(c: Int, v: Float): Int {
        val l = (((c shr 16) and 255) * 299 + ((c shr 8) and 255) * 587 + (c and 255) * 114) / 255000f
        fun mix(a: Int, b: Int) = (a + (b - a) * l)
        val d = mapDark; val li = mapLight
        val r = mix((d shr 16) and 255, (li shr 16) and 255); val g = mix((d shr 8) and 255, (li shr 8) and 255); val b = mix(d and 255, li and 255)
        fun bl(o: Int, m: Float) = (o + (m - o) * v).roundToInt().coerceIn(0, 255)
        return (bl((c shr 16) and 255, r) shl 16) or (bl((c shr 8) and 255, g) shl 8) or bl(c and 255, b)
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
