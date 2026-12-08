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

/** A floating, movable, resizable reference picture. Pinch to zoom; with the eyedropper armed, tap to pick a colour.
 *
 * v8 step 8 — one window per image (the drawing screen keeps a list), with an
 * opacity slider, flip and 90° rotate in the header, and the image + its card
 * position saved in the project folder (ReferenceStore) so references survive
 * reopening the project. [onChanged] fires whenever anything worth saving
 * changes (move/resize end, opacity, flip, rotate); [onClose] removes this
 * window (and its saved image) for good. */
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
    /** Post-v8 — the header labels, kept so their text size can shrink to fit
     *  the panel width (see fitHeaderText()). */
    private lateinit var titleTv: TextView
    private lateinit var opTv: TextView
    /** The image as picked/loaded. [bmp] is the same image after flip/rotate. */
    private var base: Bitmap? = null
    private var bmp: Bitmap? = null
    /** CHECK 2 — the narrowest usable panel (dp). The header needs 136dp
     *  before the title gets a single pixel (card padding 12dp + title
     *  margin 4dp + four 30dp buttons), and "Reference" needs ~30dp even at
     *  its 6sp floor: at the old 120dp floor the title was squeezed to zero
     *  width and the × close button was clipped off the right edge. */
    private val minWdp = 168
    private val m = Matrix()
    private val lp = FrameLayout.LayoutParams(a.dp(max(state.w, minWdp)), a.dp(state.h), Gravity.TOP or Gravity.START).apply {
        leftMargin = a.dp(state.x); topMargin = a.dp(state.y)
    }

    init {
        card.background = rounded(C.PANEL, a.dp(14).toFloat(), C.STROKE, 1)
        card.setPadding(a.dp(6), a.dp(2), a.dp(6), a.dp(6))
        card.isClickable = true
        val head = a.hbox()
        titleTv = a.label(a.getString(R.string.reference), 12f, C.TEXT, true).apply { maxLines = 1 }
        head.addView(titleTv, llp(0, WRAP, 1f).apply { leftMargin = a.dp(4) })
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
                MotionEvent.ACTION_DOWN -> { lastX = e.rawX; lastY = e.rawY }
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
        // Post-v8 — re-fit the header text whenever the card's size changes
        // (resize drag, rotation, reopening) and once laid out.
        card.addOnLayoutChangeListener { _, _, _, _, _, _, _, _, _ -> fitHeaderText() }
        card.post { fitHeaderText() }
    }

    /** CHECK 3 — re-clamp the card inside the parent once laid out. The
     *  saved offset can start the card partly off-screen in split-screen /
     *  narrow windows, and a rotation to a narrower window can push a card
     *  that was reachable fully off-screen: its header is the only drag
     *  handle, so an off-screen card was unreachable in-session except via
     *  "Close all" (which deletes the saved image). buildChrome() calls
     *  this after re-adding the cards, so every rebuild re-lands them. */
    fun reclamp() {
        card.post {
            lp.leftMargin = lp.leftMargin.coerceIn(0, max(0, parent.width - lp.width))
            lp.topMargin = lp.topMargin.coerceIn(0, max(0, parent.height - lp.height))
            // CHECK 2 — a saved 120dp width (from before the 168dp floor)
            // would clip the header's × button: widen it, and never let a
            // restored card run off the right edge.
            lp.width = lp.width.coerceIn(a.dp(minWdp), max(a.dp(minWdp), parent.width - lp.leftMargin))
            lp.leftMargin = lp.leftMargin.coerceIn(0, max(0, parent.width - lp.width))
            card.layoutParams = lp
        }
    }

    /** Post-v8 — the "Reference" title and "Opacity" label shrink to fit the
     *  panel width as it narrows (single line, never wrap — the old layout
     *  stacked "Reference" letter-by-letter when the panel got narrow) and
     *  never grow past their normal size when the panel is dragged bigger:
     *  text size = min(normal size, largest size that fits the current
     *  panel width), floored at 6sp so the labels stay readable. */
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

    /** Keeps the picture usable: zoom clamped to 0.1x–20x of the fit scale, and the picture
     *  can never be panned fully off-screen (which used to leave no way back except resize,
     *  and broke eyedropper picking when the matrix went singular). */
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
        image.setImageBitmap(t)
        if (old != null && old !== t) { try { old.recycle() } catch (_: Throwable) { } }
        image.alpha = state.opacity
        image.post { fit() }
    }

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
        base?.let { try { it.recycle() } catch (_: Throwable) { } }
        base = null
    }
}
