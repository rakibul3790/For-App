package com.rakib.inknest

import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.Path
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.graphics.RadialGradient
import android.graphics.RectF
import android.graphics.Shader
import android.graphics.Typeface
import android.util.Base64
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.OutputStream
import java.net.HttpURLConnection
import java.net.URL
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.floor
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt
import kotlin.math.sin
import kotlin.math.sqrt

// ===================================================================== ruler & stencils

/**
 * A straight ruler or an ellipse stencil lying on the canvas. Strokes that start
 * close to it follow it exactly. Position is stored as fractions of the canvas.
 */
class Ruler {
    companion object { const val OFF = 0; const val LINE = 1; const val ELLIPSE = 2 }
    var kind = OFF
    var cx = 0.5f; var cy = 0.5f        // centre, fraction of width / height
    var angle = 0f                       // degrees
    var len = 0.8f                       // line length, fraction of the longer side
    var rx = 0.3f; var ry = 0.2f         // ellipse radii, fraction of the shorter side

    fun load(p: Prefs) {
        kind = p.rulerKind; angle = p.rulerAngle; rx = p.rulerRx; ry = p.rulerRy; len = p.rulerLen
        cx = p.rulerCx; cy = p.rulerCy
    }
    fun save(p: Prefs) {
        p.rulerKind = kind; p.rulerAngle = angle; p.rulerRx = rx; p.rulerRy = ry; p.rulerLen = len
        p.rulerCx = cx; p.rulerCy = cy
    }

    /** Moves [pt] (doc px) onto the ruler line / ellipse. */
    fun project(pt: FloatArray, w: Float, h: Float) {
        val x0 = cx * w; val y0 = cy * h
        val a = Math.toRadians(angle.toDouble())
        val ux = cos(a).toFloat(); val uy = sin(a).toFloat()
        val dx = pt[0] - x0; val dy = pt[1] - y0
        if (kind == LINE) {
            val t = dx * ux + dy * uy
            pt[0] = x0 + ux * t; pt[1] = y0 + uy * t
        } else if (kind == ELLIPSE) {
            val s = min(w, h)
            val ax = max(1f, rx * s); val ay = max(1f, ry * s)
            val lx = dx * ux + dy * uy; val ly = -dx * uy + dy * ux
            val t = atan2(ly / ay, lx / ax)
            val ex = ax * cos(t); val ey = ay * sin(t)
            pt[0] = x0 + ex * ux - ey * uy; pt[1] = y0 + ex * uy + ey * ux
        }
    }

    /** Distance (doc px) from (x, y) to the ruler. */
    fun distance(x: Float, y: Float, w: Float, h: Float): Float {
        if (kind == OFF) return Float.MAX_VALUE
        val p = floatArrayOf(x, y); project(p, w, h)
        return hypot(p[0] - x, p[1] - y)
    }

    /** True when (x, y) is on the ruler body (used to drag it with a finger). */
    fun hit(x: Float, y: Float, w: Float, h: Float, tol: Float): Boolean {
        if (kind == OFF) return false
        if (kind == LINE) {
            val x0 = cx * w; val y0 = cy * h
            val a = Math.toRadians(angle.toDouble()); val ux = cos(a).toFloat(); val uy = sin(a).toFloat()
            val t = (x - x0) * ux + (y - y0) * uy
            return abs(t) <= len * max(w, h) / 2f && distance(x, y, w, h) <= tol
        }
        return distance(x, y, w, h) <= tol
    }

    fun draw(c: Canvas, w: Float, h: Float, scale: Float, density: Float) {
        if (kind == OFF) return
        val band = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = 0x332B6CB0; style = Paint.Style.STROKE; strokeWidth = 26f * density / scale; strokeCap = Paint.Cap.ROUND }
        val line = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = 0xCC2B6CB0.toInt(); style = Paint.Style.STROKE; strokeWidth = 1.5f * density / scale }
        val x0 = cx * w; val y0 = cy * h
        c.save()
        c.translate(x0, y0); c.rotate(angle)
        if (kind == LINE) {
            val half = len * max(w, h) / 2f
            c.drawLine(-half, 0f, half, 0f, band); c.drawLine(-half, 0f, half, 0f, line)
            val tick = 8f * density / scale
            var t = -half
            val step = max(w, h) / 40f
            while (t <= half) { c.drawLine(t, -tick, t, tick, line); t += step }
        } else {
            val s = min(w, h)
            val r = RectF(-rx * s, -ry * s, rx * s, ry * s)
            c.drawOval(r, band); c.drawOval(r, line)
            c.drawLine(-6f * density / scale, 0f, 6f * density / scale, 0f, line)
            c.drawLine(0f, -6f * density / scale, 0f, 6f * density / scale, line)
        }
        c.restore()
    }
}

// ===================================================================== clone tool

/** Copies pixels from a source spot (offset) to where the pen goes, with a soft round edge. */
class CloneEngine(private val doc: Document, private val layer: Layer, private val radius: Float,
                  private val hardness: Float, private val ox: Float, private val oy: Float) {
    val edit = TileEdit(layer)
    var touched = false
    private var lx = Float.NaN; private var ly = Float.NaN
    private val paint = Paint(Paint.FILTER_BITMAP_FLAG)
    private val maskPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_IN) }

    fun add(x: Float, y: Float) {
        if (lx.isNaN()) { dab(x, y); lx = x; ly = y; return }
        val d = hypot(x - lx, y - ly)
        val step = max(1f, radius * 0.25f)
        if (d < step) return
        val n = (d / step).toInt()
        for (i in 1..n) { val t = i / n.toFloat(); dab(lx + (x - lx) * t, ly + (y - ly) * t) }
        lx = x; ly = y
    }

    private fun dab(x: Float, y: Float) {
        val r = max(1f, radius)
        val size = (r * 2).roundToInt().coerceAtLeast(2)
        val sx0 = x + ox - r; val sy0 = y + oy - r
        val tmp = Bitmap.createBitmap(size, size, Bitmap.Config.ARGB_8888)
        val tc = Canvas(tmp)
        tc.translate(-sx0, -sy0)
        Renderer.drawSingle(tc, doc, layer, RectF(sx0, sy0, sx0 + size, sy0 + size))
        val tc2 = Canvas(tmp)
        val h = hardness.coerceIn(0f, 0.95f)
        maskPaint.shader = RadialGradient(r, r, r, intArrayOf(Color.BLACK, Color.BLACK, Color.TRANSPARENT), floatArrayOf(0f, h, 1f), Shader.TileMode.CLAMP)
        tc2.drawRect(0f, 0f, size.toFloat(), size.toFloat(), maskPaint)
        val dx0 = x - r; val dy0 = y - r
        val tx0 = floor(dx0 / TILE).toInt().coerceAtLeast(0); val tx1 = floor((dx0 + size) / TILE).toInt().coerceAtMost(doc.cols - 1)
        val ty0 = floor(dy0 / TILE).toInt().coerceAtLeast(0); val ty1 = floor((dy0 + size) / TILE).toInt().coerceAtMost(doc.rows - 1)
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val idx = ty * doc.cols + tx
            if (layer.alphaLock && layer.tiles[idx] == null) continue
            edit.record(idx)
            val tile = layer.tiles[idx] ?: Tile.blank().also { layer.tiles[idx] = it }
            val c = tile.canvas
            c.save()
            c.translate(-tx * TILE.toFloat(), -ty * TILE.toFloat())
            if (layer.alphaLock) paint.xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_ATOP) else paint.xfermode = null
            c.drawBitmap(tmp, dx0, dy0, paint)
            c.restore()
            layer.dirty.add(idx)
            touched = true
        }
        tmp.recycle()
        layer.thumbDirty = true
    }
}

// ===================================================================== image helpers

object ImageTools {
    /** Grey picture with only [levels] tones (3–5): shows where light and shadow go. */
    fun posterize(src: Bitmap, levels: Int): Bitmap {
        val w = src.width; val h = src.height
        val px = IntArray(w * h); src.getPixels(px, 0, w, 0, 0, w, h)
        val n = levels.coerceIn(2, 8)
        for (i in px.indices) {
            val c = px[i]
            val l = (0.299 * ((c shr 16) and 255) + 0.587 * ((c shr 8) and 255) + 0.114 * (c and 255)) / 255.0
            val q = (floor(l * n).coerceAtMost(n - 1.0) / (n - 1)).toFloat()
            val g = (q * 255).roundToInt()
            px[i] = (c and 0xFF000000.toInt()) or (g shl 16) or (g shl 8) or g
        }
        return Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888).also { it.setPixels(px, 0, w, 0, 0, w, h) }
    }

    /** The [k] main colours of a picture (k-means on a small copy), darkest first. */
    fun palette(src: Bitmap, k: Int = 8): List<Int> {
        val small = Bitmap.createScaledBitmap(src, 64, max(1, 64 * src.height / max(1, src.width)), true)
        val px = IntArray(small.width * small.height); small.getPixels(px, 0, small.width, 0, 0, small.width, small.height)
        if (small !== src) small.recycle()
        val pts = px.filter { (it ushr 24) > 128 }.map { floatArrayOf(((it shr 16) and 255).toFloat(), ((it shr 8) and 255).toFloat(), (it and 255).toFloat()) }
        if (pts.isEmpty()) return emptyList()
        val kk = min(k, pts.size)
        val cent = Array(kk) { pts[(it * pts.size) / kk].copyOf() }
        val asg = IntArray(pts.size)
        repeat(12) {
            for ((i, p) in pts.withIndex()) {
                var best = 0; var bd = Float.MAX_VALUE
                for (j in 0 until kk) { val c = cent[j]; val d = (p[0] - c[0]) * (p[0] - c[0]) + (p[1] - c[1]) * (p[1] - c[1]) + (p[2] - c[2]) * (p[2] - c[2]); if (d < bd) { bd = d; best = j } }
                asg[i] = best
            }
            val sum = Array(kk) { FloatArray(4) }
            for ((i, p) in pts.withIndex()) { val s = sum[asg[i]]; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3]++ }
            for (j in 0 until kk) if (sum[j][3] > 0) { cent[j][0] = sum[j][0] / sum[j][3]; cent[j][1] = sum[j][1] / sum[j][3]; cent[j][2] = sum[j][2] / sum[j][3] }
        }
        return cent.map { Color.rgb(it[0].roundToInt(), it[1].roundToInt(), it[2].roundToInt()) }
            .distinct().sortedBy { (Color.red(it) * 299 + Color.green(it) * 587 + Color.blue(it) * 114) }
    }

    /** Colour-harmony partners of [c]: kind 0 complementary, 1 analogous, 2 triadic, 3 split. */
    fun harmony(c: Int, kind: Int): List<Int> {
        val hsv = FloatArray(3); Color.colorToHSV(c, hsv)
        val offs = when (kind) { 0 -> listOf(0f, 180f); 1 -> listOf(-30f, 0f, 30f); 2 -> listOf(0f, 120f, 240f); else -> listOf(0f, 150f, 210f) }
        return offs.map { o -> Color.HSVToColor(floatArrayOf(((hsv[0] + o) % 360f + 360f) % 360f, hsv[1], hsv[2])) }
    }

    /** Copies [src] into a new canvas-sized bitmap, fitted and centred (for tracing). */
    fun fitInto(src: Bitmap, w: Int, h: Int): Matrix {
        val s = min(w / src.width.toFloat(), h / src.height.toFloat())
        return Matrix().apply { setScale(s, s); postTranslate((w - src.width * s) / 2f, (h - src.height * s) / 2f) }
    }
}

// ===================================================================== SVG export

/** Turns the dark / opaque pixels of a picture into filled SVG outlines (marching squares). */
object SvgTrace {
    fun write(src: Bitmap, docW: Int, docH: Int, out: OutputStream, threshold: Int = 128) {
        val maxSide = 2000
        val s = min(1f, maxSide.toFloat() / max(src.width, src.height))
        val bm = if (s < 1f) Bitmap.createScaledBitmap(src, max(1, (src.width * s).roundToInt()), max(1, (src.height * s).roundToInt()), true) else src
        val w = bm.width; val h = bm.height
        val px = IntArray(w * h); bm.getPixels(px, 0, w, 0, 0, w, h)
        if (bm !== src) bm.recycle()
        // "ink" = opaque and dark enough (on a white page the paper itself is not ink)
        val ink = BooleanArray((w + 2) * (h + 2))
        for (y in 0 until h) for (x in 0 until w) {
            val c = px[y * w + x]
            val a = c ushr 24
            val l = (((c shr 16) and 255) * 299 + ((c shr 8) and 255) * 587 + (c and 255) * 114) / 1000
            val dark = 255 - (255 - l) * a / 255
            ink[(y + 1) * (w + 2) + (x + 1)] = a > 40 && dark < threshold
        }
        val W = w + 2; val H = h + 2
        fun at(x: Int, y: Int) = x in 0 until W && y in 0 until H && ink[y * W + x]
        // Edge following on the pixel grid: collect boundary loops
        val visited = HashSet<Long>()
        val sb = StringBuilder()
        val sc = 1f / s
        for (y in 0 until H) for (x in 0 until W) {
            // a left edge of an ink pixel with no ink to its left starts a loop
            if (!at(x, y) || at(x - 1, y)) continue
            val key = (y.toLong() shl 32) or x.toLong()
            if (key in visited) continue
            // trace with the "ink on the right" rule, starting going up along the left edge
            var cx = x; var cy = y + 1; var dir = 0 // 0 up,1 right,2 down,3 left (vertex coords)
            val sx = cx; val sy = cy
            val pts = ArrayList<Int>()
            var guard = 0
            do {
                pts.add(cx); pts.add(cy)
                // pixels around the vertex in the walking direction
                val (lx, ly, rx, ry) = when (dir) {
                    0 -> intArrayOf(cx - 1, cy - 1, cx, cy - 1)
                    1 -> intArrayOf(cx, cy - 1, cx, cy)
                    2 -> intArrayOf(cx, cy, cx - 1, cy)
                    else -> intArrayOf(cx - 1, cy, cx - 1, cy - 1)
                }.let { listOf(it[0], it[1], it[2], it[3]) }
                val l = at(lx, ly); val r = at(rx, ry)
                dir = when {
                    l -> (dir + 3) % 4      // turn left
                    r -> dir                // straight
                    else -> (dir + 1) % 4   // turn right
                }
                if (dir == 0) visited.add(((cy - 1).toLong() shl 32) or cx.toLong())
                when (dir) { 0 -> cy--; 1 -> cx++; 2 -> cy++; else -> cx-- }
            } while ((cx != sx || cy != sy) && ++guard < 4_000_000)
            if (pts.size < 8) continue
            val simp = simplify(pts, 0.8f)
            sb.append("M")
            for (i in simp.indices step 2) {
                if (i > 0) sb.append(" L")
                sb.append(fmt((simp[i] - 1) * sc)).append(' ').append(fmt((simp[i + 1] - 1) * sc))
            }
            sb.append(" Z ")
        }
        val head = "<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"$docW\" height=\"$docH\" viewBox=\"0 0 $docW $docH\">\n" +
            "<path fill=\"#000000\" fill-rule=\"evenodd\" d=\"$sb\"/>\n</svg>\n"
        out.write(head.toByteArray())
    }

    private fun fmt(v: Float): String { val r = (v * 10).roundToInt() / 10f; return if (r == floor(r)) r.toInt().toString() else r.toString() }

    /** Ramer–Douglas–Peucker on a closed list of x,y ints. */
    private fun simplify(p: List<Int>, eps: Float): FloatArray {
        val n = p.size / 2
        val keep = BooleanArray(n); keep[0] = true; keep[n - 1] = true
        val stack = ArrayDeque<IntArray>(); stack.add(intArrayOf(0, n - 1))
        while (stack.isNotEmpty()) {
            val (a, b) = stack.removeLast().let { it[0] to it[1] }
            if (b <= a + 1) continue
            val ax = p[a * 2].toFloat(); val ay = p[a * 2 + 1].toFloat(); val bx = p[b * 2].toFloat(); val by = p[b * 2 + 1].toFloat()
            val len = max(1e-3f, hypot(bx - ax, by - ay))
            var md = -1f; var mi = -1
            for (i in a + 1 until b) {
                val d = abs((bx - ax) * (ay - p[i * 2 + 1]) - (ax - p[i * 2]) * (by - ay)) / len
                if (d > md) { md = d; mi = i }
            }
            if (md > eps) { keep[mi] = true; stack.add(intArrayOf(a, mi)); stack.add(intArrayOf(mi, b)) }
        }
        val out = ArrayList<Float>()
        for (i in 0 until n) if (keep[i]) { out.add(p[i * 2].toFloat()); out.add(p[i * 2 + 1].toFloat()) }
        return out.toFloatArray()
    }
}

// ===================================================================== signature on exports

object Signature {
    /** Draws the user's signature text into the corner of an exported picture. */
    fun apply(prefs: Prefs, bmp: Bitmap) {
        if (!prefs.signatureOn) return
        val text = prefs.signatureText.trim()
        if (text.isEmpty() || !bmp.isMutable) return
        val c = Canvas(bmp)
        val size = max(14f, min(bmp.width, bmp.height) * 0.035f)
        val p = Paint(Paint.ANTI_ALIAS_FLAG).apply {
            textSize = size; typeface = Typeface.create(Typeface.SERIF, Typeface.BOLD_ITALIC)
            color = if (prefs.signatureLight) Color.WHITE else 0xFF222222.toInt()
            alpha = (prefs.signatureOpacity * 255).roundToInt().coerceIn(20, 255)
        }
        val m = size * 0.8f
        val tw = p.measureText(text)
        val (x, y) = when (prefs.signatureCorner) {
            0 -> m to (m + size)                                   // top-left
            1 -> (bmp.width - m - tw) to (m + size)                // top-right
            2 -> m to (bmp.height - m)                             // bottom-left
            else -> (bmp.width - m - tw) to (bmp.height - m)       // bottom-right
        }
        c.drawText(text, x, y, p)
    }
}

// ===================================================================== Gemini (optional AI)

object GeminiClient {
    /** Models tried in order. Google retires old models (gemini-2.5-flash stopped working for
     *  new keys), so if one is gone the next is tried and the one that works is remembered. */
    private val MODELS = listOf("gemini-3.6-flash", "gemini-3.5-flash", "gemini-3.5-flash-lite", "gemini-3.1-flash-lite", "gemini-flash-latest")
    /** A model the user typed in Settings (tried first), or "". */
    @Volatile var preferred = ""
    @Volatile private var working: String? = null

    /** Sends a picture + prompt, returns the text answer (throws on failure). */
    fun ask(apiKey: String, bmp: Bitmap, prompt: String, json: Boolean): String {
        val maxSide = 1024f
        val s = min(1f, maxSide / max(bmp.width, bmp.height))
        val small = if (s < 1f) Bitmap.createScaledBitmap(bmp, max(1, (bmp.width * s).toInt()), max(1, (bmp.height * s).toInt()), true) else bmp
        val bo = ByteArrayOutputStream(); small.compress(Bitmap.CompressFormat.JPEG, 85, bo)
        if (small !== bmp) small.recycle()
        val b64 = Base64.encodeToString(bo.toByteArray(), Base64.NO_WRAP)
        val body = JSONObject().apply {
            put("contents", JSONArray().put(JSONObject().put("parts", JSONArray()
                .put(JSONObject().put("text", prompt))
                .put(JSONObject().put("inline_data", JSONObject().put("mime_type", "image/jpeg").put("data", b64))))))
            if (json) put("generationConfig", JSONObject().put("responseMimeType", "application/json"))
        }
        return post(apiKey, body)
    }

    /** POSTs a generateContent request and returns the joined text parts. */
    fun post(apiKey: String, body: JSONObject): String {
        val order = LinkedHashSet<String>()
        if (preferred.isNotBlank()) order.add(preferred.trim())
        working?.let { order.add(it) }
        order.addAll(MODELS)
        var last: java.io.IOException? = null
        for (m in order) {
            try {
                val r = postTo(m, apiKey, body)
                working = m
                return r
            } catch (e: ModelGone) { last = java.io.IOException(e.message) }
        }
        throw last ?: java.io.IOException("No Gemini model available")
    }

    private class ModelGone(msg: String) : Exception(msg)

    private fun postTo(model: String, apiKey: String, body: JSONObject): String {
        val conn = URL("https://generativelanguage.googleapis.com/v1beta/models/$model:generateContent").openConnection() as HttpURLConnection
        conn.requestMethod = "POST"
        conn.connectTimeout = 20000; conn.readTimeout = 90000
        conn.doOutput = true
        conn.setRequestProperty("Content-Type", "application/json")
        conn.setRequestProperty("x-goog-api-key", apiKey.trim())
        conn.outputStream.use { it.write(body.toString().toByteArray()) }
        val code = conn.responseCode
        val txt = (if (code in 200..299) conn.inputStream else conn.errorStream)?.bufferedReader()?.use { it.readText() } ?: ""
        conn.disconnect()
        if (code !in 200..299) {
            val msg = try { JSONObject(txt).getJSONObject("error").getString("message") } catch (_: Exception) { "HTTP $code" }
            // model retired / unknown: let the caller try the next one
            if (code == 404 || msg.contains("no longer available", true) || msg.contains("not found", true) || msg.contains("is not supported", true)) throw ModelGone(msg)
            throw java.io.IOException(msg)
        }
        val root = JSONObject(txt)
        val parts = root.getJSONArray("candidates").getJSONObject(0).getJSONObject("content").getJSONArray("parts")
        val sb = StringBuilder()
        for (i in 0 until parts.length()) sb.append(parts.getJSONObject(i).optString("text"))
        return sb.toString().trim()
    }
}

/** Multi-turn chat with images on the last user turn; returns the model's text (JSON). */
fun GeminiClient.chat(apiKey: String, system: String, turns: List<Pair<String, String>>, images: List<Bitmap>): String {
    val contents = JSONArray()
    for ((i, t) in turns.withIndex()) {
        val parts = JSONArray().put(JSONObject().put("text", t.second))
        if (i == turns.size - 1 && t.first == "user") {
            for ((n, b) in images.withIndex()) {
                val bo = ByteArrayOutputStream(); b.compress(Bitmap.CompressFormat.JPEG, 85, bo)
                parts.put(JSONObject().put("text", "Image ${n + 1}:"))
                parts.put(JSONObject().put("inline_data", JSONObject().put("mime_type", "image/jpeg").put("data", Base64.encodeToString(bo.toByteArray(), Base64.NO_WRAP))))
            }
        }
        contents.put(JSONObject().put("role", if (t.first == "user") "user" else "model").put("parts", parts))
    }
    val body = JSONObject()
        .put("system_instruction", JSONObject().put("parts", JSONArray().put(JSONObject().put("text", system))))
        .put("contents", contents)
        .put("generationConfig", JSONObject().put("responseMimeType", "application/json"))
    return GeminiClient.post(apiKey, body)
}

// ===================================================================== all-projects backup file

object BackupZip {
    /** One .zip holding every project as its own .inknest file. */
    fun writeAll(ctx: Context, out: OutputStream): Int {
        var n = 0
        java.util.zip.ZipOutputStream(java.io.BufferedOutputStream(out)).use { zip ->
            for (m in ProjectStore.list(ctx)) {
                val dir = ProjectStore.dir(ctx, m.id)
                if (!dir.exists()) continue
                val safe = ImageUtil.safeName(m.name).ifEmpty { m.id }
                zip.putNextEntry(java.util.zip.ZipEntry("${safe}_${m.id}.inknest"))
                val bo = ByteArrayOutputStream()
                ProjectStore.exportZip(dir, bo)
                bo.writeTo(zip)
                zip.closeEntry()
                n++
            }
        }
        return n
    }

    /** Restores every .inknest inside a backup .zip as a new project. */
    fun restoreAll(ctx: Context, input: java.io.InputStream): Int {
        var n = 0
        java.util.zip.ZipInputStream(java.io.BufferedInputStream(input)).use { zip ->
            while (true) {
                val e = zip.nextEntry ?: break
                if (!e.isDirectory && e.name.endsWith(".inknest")) {
                    val tmp = java.io.File(ctx.cacheDir, "restore_${System.nanoTime()}.inknest")
                    tmp.outputStream().use { zip.copyTo(it) }
                    try { if (ProjectStore.importZip(ctx, tmp.inputStream()) != null) n++ } catch (_: Exception) { }
                    tmp.delete()
                }
                zip.closeEntry()
            }
        }
        return n
    }
}
