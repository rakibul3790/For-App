package com.rakib.inknest

import android.annotation.SuppressLint
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.RectF
import android.view.Gravity
import android.view.MotionEvent
import android.view.ScaleGestureDetector
import android.view.View
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.SeekBar
import android.widget.TextView
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

@SuppressLint("ClickableViewAccessibility")
class ReferenceWindow(
    private val a: DrawActivity,
    private val parent: FrameLayout,
    val state: ReferenceStore.RefState,
    private val onChanged: () -> Unit,
    private val onClose: (ReferenceWindow) -> Unit
) {
    val card: LinearLayout = a.vbox()
    private val image = ImageView(a)
    private lateinit var titleTv: TextView
    private lateinit var opTv: TextView
    /** The image as picked/loaded. [bmp] is the same image after flip/rotate. */
    private var base: Bitmap? = null
    private var bmp: Bitmap? = null
    private val minWdp = 168
    private val m = Matrix()
    private val lp = FrameLayout.LayoutParams(a.dp(max(state.w, minWdp)), a.dp(state.h), Gravity.TOP or Gravity.START).apply {
        leftMargin = a.dp(state.x); topMargin = a.dp(state.y)
    }

    init {
        card.background = rounded(C.PANEL, a.dp(14).toFloat(), C.STROKE, 1)
        card.setPadding(a.dp(6), a.dp(2), a.dp(6), a.dp(6))
        card.isClickable = true
        // Always on top of the bars, side strip and panels: views with elevation are drawn
        // above views without it, so a plain card slid underneath the (elevated) top bar.
        card.elevation = a.dp(24).toFloat()
        val head = a.hbox()
        titleTv = a.label(a.getString(R.string.reference), 12f, C.TEXT, true).apply { maxLines = 1 }
        head.addView(titleTv, llp(0, WRAP, 1f).apply { leftMargin = a.dp(4) })
        head.addView(IconButton(a, Icon.TUNE, null, 18).onClick { toolsMenu() }.apply { tooltipText = a.getString(R.string.ref_tools) }, llp(a.dp(30), a.dp(30)))
        head.addView(IconButton(a, Icon.FLIP, null, 18).onClick { flip() }, llp(a.dp(30), a.dp(30)))
        head.addView(IconButton(a, Icon.ROTATE, null, 18).onClick { rotate() }, llp(a.dp(30), a.dp(30)))
        head.addView(IconButton(a, Icon.IMAGE, null, 18).onClick { a.pickReferenceImage() }, llp(a.dp(30), a.dp(30)))
        head.addView(IconButton(a, Icon.CLOSE, null, 18).onClick { onClose(this) }, llp(a.dp(30), a.dp(30)))
        card.addView(head, llp(MATCH, WRAP))

        // Opacity: the picture fades so the drawing underneath shows through.
        val opRow = a.hbox()
        opTv = a.label(a.getString(R.string.ref_opacity), 11f, C.TEXT2).apply { setPadding(a.dp(4), 0, a.dp(6), 0); maxLines = 1 }
        opRow.addView(opTv, llp(WRAP, WRAP))
        val sb = SeekBar(a).apply {
            max = 100
            progress = (state.opacity * 100).roundToInt()
            progressTintList = android.content.res.ColorStateList.valueOf(C.ACCENT)
            thumbTintList = android.content.res.ColorStateList.valueOf(C.ACCENT)
            setOnSeekBarChangeListener(object : SeekBar.OnSeekBarChangeListener {
                override fun onProgressChanged(s: SeekBar, p: Int, fromUser: Boolean) {
                    if (!fromUser) return
                    state.opacity = p / 100f
                    image.alpha = state.opacity
                }
                override fun onStartTrackingTouch(s: SeekBar) { }
                override fun onStopTrackingTouch(s: SeekBar) { onChanged() }
            })
        }
        opRow.addView(sb, llp(0, WRAP, 1f))
        card.addView(opRow, llp(MATCH, WRAP))

        var lastX = 0f; var lastY = 0f
        head.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { lastX = e.rawX; lastY = e.rawY; card.bringToFront() }
                MotionEvent.ACTION_MOVE -> {
                    lp.leftMargin = (lp.leftMargin + (e.rawX - lastX)).toInt().coerceIn(0, max(0, parent.width - lp.width))
                    lp.topMargin = (lp.topMargin + (e.rawY - lastY)).toInt().coerceIn(0, max(0, parent.height - a.dp(40)))
                    lastX = e.rawX; lastY = e.rawY
                    card.layoutParams = lp
                }
                MotionEvent.ACTION_UP -> onChanged()
            }
            true
        }

        val frame = FrameLayout(a)
        image.scaleType = ImageView.ScaleType.MATRIX
        image.background = rounded(C.SURFACE2, a.dp(10).toFloat())
        image.clipToOutline = true
        image.alpha = state.opacity
        frame.addView(image, FrameLayout.LayoutParams(MATCH, MATCH))
        val grip = View(a).apply { background = rounded(C.ACCENT, a.dp(4).toFloat()) }
        frame.addView(grip, FrameLayout.LayoutParams(a.dp(18), a.dp(18), Gravity.BOTTOM or Gravity.END))
        card.addView(frame, llp(MATCH, 0, 1f))

        var rx = 0f; var ry = 0f
        grip.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { rx = e.rawX; ry = e.rawY }
                MotionEvent.ACTION_MOVE -> {
                    lp.width = (lp.width + (e.rawX - rx)).toInt().coerceIn(a.dp(minWdp), max(a.dp(minWdp), parent.width - lp.leftMargin))
                    lp.height = (lp.height + (e.rawY - ry)).toInt().coerceIn(a.dp(140), max(a.dp(140), parent.height - lp.topMargin))
                    rx = e.rawX; ry = e.rawY
                    card.layoutParams = lp
                }
                MotionEvent.ACTION_UP -> { image.post { fit() }; onChanged() }
            }
            true
        }

        val sg = ScaleGestureDetector(a, object : ScaleGestureDetector.SimpleOnScaleGestureListener() {
            override fun onScale(d: ScaleGestureDetector): Boolean {
                m.postScale(d.scaleFactor, d.scaleFactor, d.focusX, d.focusY)
                clampMatrix()
                image.imageMatrix = m
                return true
            }
        })
        var px = 0f; var py = 0f; var downX = 0f; var downY = 0f; var moved = false
        image.setOnTouchListener { _, e ->
            sg.onTouchEvent(e)
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { px = e.x; py = e.y; downX = e.x; downY = e.y; moved = false }
                MotionEvent.ACTION_POINTER_DOWN -> moved = true
                MotionEvent.ACTION_MOVE -> if (!sg.isInProgress && e.pointerCount == 1) {
                    m.postTranslate(e.x - px, e.y - py)
                    clampMatrix()
                    image.imageMatrix = m
                    px = e.x; py = e.y
                    if (hypot(e.x - downX, e.y - downY) > a.dp(8)) moved = true
                }
                MotionEvent.ACTION_UP -> if (!moved) tap(e.x, e.y)
            }
            true
        }

        parent.addView(card, lp)
        reclamp()
        card.addOnLayoutChangeListener { _, _, _, _, _, _, _, _, _ -> fitHeaderText() }
        card.post { fitHeaderText() }
    }

    fun reclamp() {
        card.post {
            lp.leftMargin = lp.leftMargin.coerceIn(0, max(0, parent.width - lp.width))
            lp.topMargin = lp.topMargin.coerceIn(0, max(0, parent.height - lp.height))
            lp.width = lp.width.coerceIn(a.dp(minWdp), max(a.dp(minWdp), parent.width - lp.leftMargin))
            lp.leftMargin = lp.leftMargin.coerceIn(0, max(0, parent.width - lp.width))
            card.layoutParams = lp
        }
    }

    private fun fitHeaderText() {
        if (!::titleTv.isInitialized || !::opTv.isInitialized) return
        val w = card.width
        if (w <= 0) return
        val sd = a.resources.displayMetrics.scaledDensity
        fun fit(tv: TextView, normalSp: Float, availPx: Int): Float {
            if (availPx <= 0) return normalSp
            var size = normalSp
            val paint = Paint(tv.paint)
            while (size > 6f) {
                paint.textSize = size * sd
                if (paint.measureText(tv.text.toString()) <= availPx) break
                size -= 0.5f
            }
            return size.coerceAtLeast(6f)
        }
        // Title: card padding (6dp each side) + its left margin (4dp) + the
        // four 30dp header buttons (flip, rotate, image, close).
        val titleAvail = w - a.dp(6 + 6 + 4) - 4 * a.dp(30)
        titleTv.textSize = fit(titleTv, 12f, titleAvail)
        // Opacity: card padding + the label's own padding + room for the slider.
        val opAvail = w - a.dp(6 + 6 + 4 + 6) - a.dp(48)
        opTv.textSize = fit(opTv, 11f, opAvail)
    }

    /** Scale of the last fit(), used as the reference for clamping pinch zoom. */
    private var fitS = 1f

    private fun clampMatrix() {
        val b = bmp ?: return
        if (image.width <= 0 || image.height <= 0 || b.width <= 0 || b.height <= 0) return
        val v = FloatArray(9)
        m.getValues(v)
        var sx = v[Matrix.MSCALE_X]
        if (!sx.isFinite() || sx <= 0f) { fit(); return }
        val target = sx.coerceIn(fitS * 0.1f, fitS * 20f)
        if (target != sx) {
            m.postScale(target / sx, target / sx, image.width / 2f, image.height / 2f)
            m.getValues(v)
        }
        val r = android.graphics.RectF(0f, 0f, b.width.toFloat(), b.height.toFloat())
        m.mapRect(r)
        val vw = image.width.toFloat(); val vh = image.height.toFloat()
        var dx = 0f; var dy = 0f
        if (r.width() >= vw) { if (r.left > 0) dx = -r.left else if (r.right < vw) dx = vw - r.right }
        else { if (r.left < 0) dx = -r.left else if (r.right > vw) dx = vw - r.right }
        if (r.height() >= vh) { if (r.top > 0) dy = -r.top else if (r.bottom < vh) dy = vh - r.bottom }
        else { if (r.top < 0) dy = -r.top else if (r.bottom > vh) dy = vh - r.bottom }
        if (dx != 0f || dy != 0f) m.postTranslate(dx, dy)
    }

    /** Rebuilds the shown bitmap from the original with the saved flip/rotation.
     *  The transform is drawn on a fresh canvas (not a bare Matrix on
     *  createBitmap): a 90° turn swaps width/height, and a plain matrix would
     *  clip the picture. */
    private fun applyTransform() {
        val b = base ?: return
        val swapped = state.rotation % 180 != 0
        val outW = if (swapped) b.height else b.width
        val outH = if (swapped) b.width else b.height
        val t = try { Bitmap.createBitmap(outW, outH, Bitmap.Config.ARGB_8888) } catch (_: Throwable) { return }
        val mtx = Matrix()
        if (state.flipH) mtx.postScale(-1f, 1f)
        if (state.rotation != 0) mtx.postRotate(state.rotation.toFloat())
        val r = RectF(0f, 0f, b.width.toFloat(), b.height.toFloat())
        mtx.mapRect(r)
        mtx.postTranslate(-r.left, -r.top)
        Canvas(t).drawBitmap(b, mtx, null)
        val old = bmp
        bmp = t
        faceLines = null
        refreshDisplay()
        if (old != null && old !== t) { try { old.recycle() } catch (_: Throwable) { } }
        image.alpha = state.opacity
        image.post { fit() }
    }

    // ------------------------------------------------------------ tools: tones, face guide, trace, palette

    /** 0 = normal picture, 3..5 = simplified grey tones. */
    private var tones = 0
    /** Face guide lines in picture pixels: x0,y0,x1,y1 per line. */
    private var faceLines: FloatArray? = null
    private var faceOval: RectF? = null
    private var shown: Bitmap? = null

    private fun refreshDisplay() {
        val b = bmp ?: return
        var out = if (tones > 0) ImageTools.posterize(b, tones) else null
        val fl = faceLines
        if (fl != null) {
            // posterize() can return an immutable bitmap: Canvas needs a mutable one
            val o = (out ?: b).let { src -> if (src !== b && src.isMutable) src else src.copy(Bitmap.Config.ARGB_8888, true).also { if (src !== b) src.recycle() } }
            val c = Canvas(o)
            val w = max(2f, min(o.width, o.height) / 220f)
            val p = android.graphics.Paint(android.graphics.Paint.ANTI_ALIAS_FLAG).apply { style = android.graphics.Paint.Style.STROKE; strokeWidth = w; color = 0xFFE53935.toInt() }
            var i = 0
            while (i + 3 < fl.size) { c.drawLine(fl[i], fl[i + 1], fl[i + 2], fl[i + 3], p); i += 4 }
            faceOval?.let { p.color = 0xFF1E88E5.toInt(); c.drawOval(it, p) }
            out = o
        }
        val prev = shown
        shown = out
        image.setImageBitmap(out ?: b)
        if (prev != null && prev !== out) try { prev.recycle() } catch (_: Throwable) { }
    }

    private fun toolsMenu() {
        val items = arrayOf(
            a.getString(R.string.ref_face_guide), a.getString(R.string.ref_face_to_canvas),
            a.getString(R.string.ref_tones), a.getString(R.string.ref_trace),
            a.getString(R.string.ref_trace_stop), a.getString(R.string.ref_palette)
        )
        a.dialogBuilder().setTitle(R.string.ref_tools).setItems(items) { _, w ->
            when (w) {
                0 -> if (faceLines != null) { faceLines = null; faceOval = null; refreshDisplay() } else detectFace(false)
                1 -> detectFace(true)
                2 -> {
                    val opts = arrayOf(a.getString(R.string.ref_tones_off), "3", "4", "5")
                    a.dialogBuilder().setTitle(R.string.ref_tones).setItems(opts) { _, k -> tones = if (k == 0) 0 else k + 2; refreshDisplay() }.show()
                }
                3 -> bmp?.let { a.setTrace(it.copy(Bitmap.Config.ARGB_8888, false)) }
                4 -> a.setTrace(null)
                5 -> bmp?.let { b ->
                    val cols = ImageTools.palette(b, 8)
                    if (cols.isEmpty()) return@let
                    val store = a.colorSets(); val sets = store.userSets()
                    var nm = a.getString(R.string.ref_palette_name); var k = 2
                    while (!store.isSetNameFree(nm)) nm = a.getString(R.string.ref_palette_name) + " " + k++
                    sets[nm] = cols.toMutableList(); store.saveSets(sets)
                    a.flash(a.getString(R.string.ai_set_saved, nm))
                }
            }
        }.show()
    }

    /** Finds the face with ML Kit and draws proportion guides (eye line, nose, mouth, centre, thirds). */
    private fun detectFace(toCanvas: Boolean) {
        val b = bmp ?: return
        a.flash(a.getString(R.string.ref_face_looking))
        val opts = com.google.mlkit.vision.face.FaceDetectorOptions.Builder()
            .setPerformanceMode(com.google.mlkit.vision.face.FaceDetectorOptions.PERFORMANCE_MODE_ACCURATE)
            .setLandmarkMode(com.google.mlkit.vision.face.FaceDetectorOptions.LANDMARK_MODE_ALL)
            .setContourMode(com.google.mlkit.vision.face.FaceDetectorOptions.CONTOUR_MODE_ALL)
            .build()
        val det = com.google.mlkit.vision.face.FaceDetection.getClient(opts)
        det.process(com.google.mlkit.vision.common.InputImage.fromBitmap(b, 0))
            .addOnSuccessListener { faces ->
                val f = faces.maxByOrNull { it.boundingBox.width() * it.boundingBox.height() }
                if (f == null) { a.flash(a.getString(R.string.ref_face_none)); return@addOnSuccessListener }
                fun lm(t: Int) = f.getLandmark(t)?.position
                val le = lm(com.google.mlkit.vision.face.FaceLandmark.LEFT_EYE); val re = lm(com.google.mlkit.vision.face.FaceLandmark.RIGHT_EYE); val nose = lm(com.google.mlkit.vision.face.FaceLandmark.NOSE_BASE)
                val ml = lm(com.google.mlkit.vision.face.FaceLandmark.MOUTH_LEFT); val mr = lm(com.google.mlkit.vision.face.FaceLandmark.MOUTH_RIGHT); val mb = lm(com.google.mlkit.vision.face.FaceLandmark.MOUTH_BOTTOM)
                val box = f.boundingBox
                val oval = f.getContour(com.google.mlkit.vision.face.FaceContour.FACE)?.points
                val r = if (oval != null && oval.isNotEmpty()) RectF(oval.minOf { it.x }, oval.minOf { it.y }, oval.maxOf { it.x }, oval.maxOf { it.y })
                    else RectF(box)
                val lines = ArrayList<Float>()
                val ext = r.width() * 0.15f
                fun hline(y: Float) { lines.add(r.left - ext); lines.add(y); lines.add(r.right + ext); lines.add(y) }
                if (le != null && re != null) { lines.add(le.x - ext); lines.add(le.y); lines.add(re.x + ext); lines.add(re.y) }
                nose?.let { hline(it.y) }
                if (ml != null && mr != null) { lines.add(ml.x - ext / 2); lines.add(ml.y); lines.add(mr.x + ext / 2); lines.add(mr.y) }
                mb?.let { hline(it.y) }
                // centre line through the middle of the eyes and the nose
                val cx = if (le != null && re != null) (le.x + re.x) / 2f else r.centerX()
                lines.add(cx); lines.add(r.top - ext); lines.add(cx); lines.add(r.bottom + ext)
                // brow line: one third from the top of the face oval
                hline(r.top + r.height() / 3f)
                // eye width markers
                if (le != null && re != null) {
                    val eyeW = kotlin.math.abs(re.x - le.x) / 2f
                    for (x in listOf(le.x - eyeW / 2, le.x + eyeW / 2, re.x - eyeW / 2, re.x + eyeW / 2)) { lines.add(x); lines.add(le.y - eyeW / 3); lines.add(x); lines.add(le.y + eyeW / 3) }
                }
                faceLines = lines.toFloatArray(); faceOval = r
                refreshDisplay()
                if (toCanvas) sendFaceToCanvas(b.width, b.height)
                else a.flash(a.getString(R.string.ref_face_found))
            }
            .addOnFailureListener { a.flash(a.getString(R.string.ref_face_none)) }
            .addOnCompleteListener { try { det.close() } catch (_: Throwable) { } }
    }

    /** Copies the face guide onto the canvas as custom grid lines (picture fitted to the canvas). */
    private fun sendFaceToCanvas(iw: Int, ih: Int) {
        val d = a.doc ?: return
        val fl = faceLines ?: return
        val s = min(d.width / iw.toFloat(), d.height / ih.toFloat())
        val ox = (d.width - iw * s) / 2f; val oy = (d.height - ih * s) / 2f
        val g = a.canvas.guides
        g.custom.clear()
        var i = 0
        while (i + 3 < fl.size) {
            g.custom.add(floatArrayOf((ox + fl[i] * s) / d.width, (oy + fl[i + 1] * s) / d.height, (ox + fl[i + 2] * s) / d.width, (oy + fl[i + 3] * s) / d.height))
            i += 4
        }
        faceOval?.let { r ->
            // the oval as 24 short segments
            val cx = ox + r.centerX() * s; val cy = oy + r.centerY() * s; val rx = r.width() * s / 2f; val ry = r.height() * s / 2f
            for (k in 0 until 24) {
                val t0 = Math.PI * 2 * k / 24; val t1 = Math.PI * 2 * (k + 1) / 24
                g.custom.add(floatArrayOf(((cx + rx * Math.cos(t0)) / d.width).toFloat(), ((cy + ry * Math.sin(t0)) / d.height).toFloat(),
                    ((cx + rx * Math.cos(t1)) / d.width).toFloat(), ((cy + ry * Math.sin(t1)) / d.height).toFloat()))
            }
        }
        g.type = GridType.CUSTOM
        g.save(a.prefs)
        a.canvas.invalidate()
        a.onGuidesChanged()
        a.flash(a.getString(R.string.ref_face_sent))
    }

    /** The picture as shown (flip / rotation applied), for the AI tutor. */
    fun picture(): Bitmap? = bmp?.takeIf { !it.isRecycled }

    fun flip() {
        state.flipH = !state.flipH
        applyTransform()
        onChanged()
    }

    fun rotate() {
        state.rotation = (state.rotation + 90) % 360
        applyTransform()
        onChanged()
    }

    fun setBitmap(b: Bitmap) {
        val oldBase = base
        base = b
        if (oldBase != null && oldBase !== b) { try { oldBase.recycle() } catch (_: Throwable) { } }
        applyTransform()
    }

    /** The state to save: the stored file/opacity/flip/rotation plus the card's
     *  current position and size (in dp). */
    fun currentState(): ReferenceStore.RefState {
        val d = a.resources.displayMetrics.density
        return state.copy(
            x = (lp.leftMargin / d).roundToInt(),
            y = (lp.topMargin / d).roundToInt(),
            w = (lp.width / d).roundToInt(),
            h = (lp.height / d).roundToInt()
        )
    }

    private fun fit() {
        val b = bmp ?: return
        val vw = image.width.toFloat(); val vh = image.height.toFloat()
        if (vw <= 0 || vh <= 0 || b.width <= 0 || b.height <= 0) return
        val s = min(vw / b.width, vh / b.height)
        fitS = s
        m.setScale(s, s)
        m.postTranslate((vw - b.width * s) / 2f, (vh - b.height * s) / 2f)
        image.imageMatrix = m
    }

    private fun tap(x: Float, y: Float) {
        val b = bmp ?: return
        if (!a.isEyedropperArmed()) return
        val inv = Matrix()
        if (!m.invert(inv)) return
        val p = floatArrayOf(x, y)
        inv.mapPoints(p)
        val ix = p[0].toInt(); val iy = p[1].toInt()
        if (ix < 0 || iy < 0 || ix >= b.width || iy >= b.height) return
        a.pickFromReference(b.getPixel(ix, iy) or 0xFF000000.toInt())
    }

    fun remove() {
        parent.removeView(card)
        image.setImageBitmap(null)
        bmp?.let { try { it.recycle() } catch (_: Throwable) { } }
        bmp = null
        shown?.let { try { it.recycle() } catch (_: Throwable) { } }
        shown = null
        base?.let { try { it.recycle() } catch (_: Throwable) { } }
        base = null
    }
}
