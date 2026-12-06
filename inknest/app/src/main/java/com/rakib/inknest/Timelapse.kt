package com.rakib.inknest

import android.content.ContentValues
import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.Rect
import android.media.MediaCodec
import android.media.MediaCodecInfo
import android.media.MediaFormat
import android.media.MediaMuxer
import android.os.Environment
import android.os.SystemClock
import android.provider.MediaStore
import java.io.File
import java.util.concurrent.Executors
import kotlin.math.max
import kotlin.math.roundToInt

/**
 * Records a small picture of the canvas after each stroke and turns them into an MP4.
 * Frames live in <project>/timelapse/ as JPEGs, so recording keeps going across sessions.
 */
class Timelapse(private val projectDir: File) {
    private val dir = File(projectDir, "timelapse")
    private val exec = Executors.newSingleThreadExecutor()
    @Volatile var count: Int = 0
        private set
    private var lastCapture = 0L
    @Volatile private var pending = false

    init {
        exec.execute { count = frames().size }
    }

    fun frames(): List<File> = (dir.listFiles { f -> f.name.startsWith("f") && f.name.endsWith(".jpg") } ?: emptyArray())
        .sortedBy { it.name }

    /** Video frame size for this canvas: long side 1280, both sides multiples of 16. */
    fun frameSize(doc: Document): Pair<Int, Int> {
        val long = 1280f
        val s = long / max(doc.width, doc.height)
        fun r16(v: Float) = max(16, ((v / 16f).roundToInt()) * 16)
        return Pair(r16(doc.width * s), r16(doc.height * s))
    }

    /** Called after a stroke; quick strokes in a row share one frame. */
    fun capture(doc: Document) {
        val now = SystemClock.uptimeMillis()
        if (pending) return
        val wait = (lastCapture + 300 - now).coerceAtLeast(0)
        pending = true
        exec.execute {
            try {
                if (wait > 0) Thread.sleep(wait)
                lastCapture = SystemClock.uptimeMillis()
                val (w, h) = frameSize(doc)
                val bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
                val c = Canvas(bmp)
                c.scale(w / doc.width.toFloat(), h / doc.height.toFloat())
                val full = android.graphics.RectF(0f, 0f, doc.width.toFloat(), doc.height.toFloat())
                c.clipRect(full)
                Renderer.drawPaper(c, doc, false)
                Renderer.drawLayers(c, doc, full, true)
                dir.mkdirs()
                val f = File(dir, String.format(java.util.Locale.US, "f%06d.jpg", count + 1))
                f.outputStream().use { bmp.compress(Bitmap.CompressFormat.JPEG, 85, it) }
                bmp.recycle()
                count++
            } catch (_: Throwable) {
            } finally { pending = false }
        }
    }

    fun clear() {
        exec.execute { dir.deleteRecursively(); count = 0 }
    }

    fun shutdown() = exec.shutdown()

    /**
     * Encodes the frames into an H.264 MP4 of about [seconds] seconds (0 = one frame each at 30 fps),
     * ending on the finished picture for 2 seconds. Saves it to Movies/InkNest. Returns true on success.
     */
    fun export(ctx: Context, doc: Document, name: String, seconds: Int, onProgress: (Float) -> Unit): Boolean {
        val files = frames()
        if (files.isEmpty()) return false
        val (w, h) = frameSize(doc)
        val fps = 30
        val body = if (seconds <= 0) files.size else (seconds * fps)
        val hold = fps * 2
        val total = body + hold
        val tmp = File(ctx.cacheDir, "timelapse_${System.currentTimeMillis()}.mp4")

        val format = MediaFormat.createVideoFormat(MediaFormat.MIMETYPE_VIDEO_AVC, w, h).apply {
            setInteger(MediaFormat.KEY_COLOR_FORMAT, MediaCodecInfo.CodecCapabilities.COLOR_FormatYUV420Flexible)
            setInteger(MediaFormat.KEY_BIT_RATE, (w * h * 5).coerceIn(2_000_000, 12_000_000))
            setInteger(MediaFormat.KEY_FRAME_RATE, fps)
            setInteger(MediaFormat.KEY_I_FRAME_INTERVAL, 1)
        }
        val codec = MediaCodec.createEncoderByType(MediaFormat.MIMETYPE_VIDEO_AVC)
        var muxer: MediaMuxer? = null
        try {
            codec.configure(format, null, null, MediaCodec.CONFIGURE_FLAG_ENCODE)
            codec.start()
            muxer = MediaMuxer(tmp.path, MediaMuxer.OutputFormat.MUXER_OUTPUT_MPEG_4)
            var track = -1
            var muxing = false
            val info = MediaCodec.BufferInfo()
            val argb = IntArray(w * h)
            val frame = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
            val fc = Canvas(frame)
            val paint = Paint(Paint.FILTER_BITMAP_FLAG)
            var loaded = -1
            var input = 0
            var inputDone = false
            var outputDone = false
            while (!outputDone) {
                if (!inputDone) {
                    val ix = codec.dequeueInputBuffer(10_000)
                    if (ix >= 0) {
                        if (input >= total) {
                            codec.queueInputBuffer(ix, 0, 0, input * 1_000_000L / fps, MediaCodec.BUFFER_FLAG_END_OF_STREAM)
                            inputDone = true
                        } else {
                            val want = if (input >= body) files.size - 1 else ((input.toLong() * files.size) / body).toInt().coerceIn(0, files.size - 1)
                            if (want != loaded) {
                                val b = BitmapFactory.decodeFile(files[want].path)
                                fc.drawColor(0xFFFFFFFF.toInt())
                                if (b != null) { fc.drawBitmap(b, null, Rect(0, 0, w, h), paint); b.recycle() }
                                frame.getPixels(argb, 0, w, 0, 0, w, h)
                                loaded = want
                            }
                            val image = codec.getInputImage(ix)
                            if (image != null) {
                                writeYuv(image, argb, w, h)
                                codec.queueInputBuffer(ix, 0, w * h * 3 / 2, input * 1_000_000L / fps, 0)
                            } else {
                                val buf = codec.getInputBuffer(ix)!!
                                buf.clear()
                                val yuv = toI420(argb, w, h)
                                buf.put(yuv)
                                codec.queueInputBuffer(ix, 0, yuv.size, input * 1_000_000L / fps, 0)
                            }
                            input++
                            if (input % 15 == 0) onProgress(input / total.toFloat())
                        }
                    }
                }
                val ox = codec.dequeueOutputBuffer(info, 10_000)
                when {
                    ox == MediaCodec.INFO_OUTPUT_FORMAT_CHANGED -> {
                        track = muxer.addTrack(codec.outputFormat)
                        muxer.start(); muxing = true
                    }
                    ox >= 0 -> {
                        val ob = codec.getOutputBuffer(ox)
                        if (info.flags and MediaCodec.BUFFER_FLAG_CODEC_CONFIG != 0) info.size = 0
                        if (ob != null && info.size > 0 && muxing) {
                            ob.position(info.offset); ob.limit(info.offset + info.size)
                            muxer.writeSampleData(track, ob, info)
                        }
                        codec.releaseOutputBuffer(ox, false)
                        if (info.flags and MediaCodec.BUFFER_FLAG_END_OF_STREAM != 0) outputDone = true
                    }
                }
            }
            frame.recycle()
            if (muxing) muxer.stop()
        } finally {
            try { codec.stop() } catch (_: Throwable) { }
            codec.release()
            try { muxer?.release() } catch (_: Throwable) { }
        }
        val ok = saveVideo(ctx, tmp, ImageUtil.safeName(name) + "_timelapse_" + System.currentTimeMillis() / 1000)
        tmp.delete()
        return ok
    }

    private fun yuvOf(c: Int): IntArray {
        val r = (c shr 16) and 255; val g = (c shr 8) and 255; val b = c and 255
        val y = ((66 * r + 129 * g + 25 * b + 128) shr 8) + 16
        val u = ((-38 * r - 74 * g + 112 * b + 128) shr 8) + 128
        val v = ((112 * r - 94 * g - 18 * b + 128) shr 8) + 128
        return intArrayOf(y.coerceIn(0, 255), u.coerceIn(0, 255), v.coerceIn(0, 255))
    }

    private fun writeYuv(image: android.media.Image, argb: IntArray, w: Int, h: Int) {
        val planes = image.planes
        val yP = planes[0]; val uP = planes[1]; val vP = planes[2]
        val yb = yP.buffer; val ub = uP.buffer; val vb = vP.buffer
        val yRow = yP.rowStride; val yPix = yP.pixelStride
        for (y in 0 until h) {
            val o = y * w
            val ro = y * yRow
            for (x in 0 until w) {
                val c = argb[o + x]
                val r = (c shr 16) and 255; val g = (c shr 8) and 255; val b = c and 255
                yb.put(ro + x * yPix, ((((66 * r + 129 * g + 25 * b + 128) shr 8) + 16).coerceIn(0, 255)).toByte())
            }
        }
        val uRow = uP.rowStride; val uPix = uP.pixelStride
        val vRow = vP.rowStride; val vPix = vP.pixelStride
        for (y in 0 until h / 2) for (x in 0 until w / 2) {
            val c = argb[(y * 2) * w + x * 2]
            val t = yuvOf(c)
            ub.put(y * uRow + x * uPix, t[1].toByte())
            vb.put(y * vRow + x * vPix, t[2].toByte())
        }
    }

    private fun toI420(argb: IntArray, w: Int, h: Int): ByteArray {
        val out = ByteArray(w * h * 3 / 2)
        var k = 0
        for (i in 0 until w * h) out[k++] = yuvOf(argb[i])[0].toByte()
        val uo = w * h; val vo = uo + w * h / 4
        for (y in 0 until h / 2) for (x in 0 until w / 2) {
            val t = yuvOf(argb[(y * 2) * w + x * 2])
            out[uo + y * (w / 2) + x] = t[1].toByte()
            out[vo + y * (w / 2) + x] = t[2].toByte()
        }
        return out
    }

    private fun saveVideo(ctx: Context, f: File, base: String): Boolean = try {
        val values = ContentValues().apply {
            put(MediaStore.Video.Media.DISPLAY_NAME, "$base.mp4")
            put(MediaStore.Video.Media.MIME_TYPE, "video/mp4")
            put(MediaStore.Video.Media.RELATIVE_PATH, Environment.DIRECTORY_MOVIES + "/InkNest")
            put(MediaStore.Video.Media.IS_PENDING, 1)
        }
        val r = ctx.contentResolver
        val uri = r.insert(MediaStore.Video.Media.EXTERNAL_CONTENT_URI, values)
        if (uri == null) false else {
            r.openOutputStream(uri)?.use { out -> f.inputStream().use { it.copyTo(out) } }
            values.clear(); values.put(MediaStore.Video.Media.IS_PENDING, 0)
            r.update(uri, values, null, null)
            true
        }
    } catch (e: Exception) { false }
}
