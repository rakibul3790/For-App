package com.rakib.inknest

import android.annotation.SuppressLint
import android.graphics.Bitmap
import android.graphics.Matrix
import android.view.Gravity
import android.view.MotionEvent
import android.view.ScaleGestureDetector
import android.view.View
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min

/** A floating, movable, resizable reference picture. Pinch to zoom; with the eyedropper armed, tap to pick a colour. */
@SuppressLint("ClickableViewAccessibility")
class ReferenceWindow(private val a: DrawActivity, private val parent: FrameLayout) {
    val card: LinearLayout = a.vbox()
    private val image = ImageView(a)
    private var bmp: Bitmap? = null
    private val m = Matrix()
    private val lp = FrameLayout.LayoutParams(a.dp(190), a.dp(240), Gravity.TOP or Gravity.START)

    init {
        card.background = rounded(C.PANEL, a.dp(14).toFloat(), C.STROKE, 1)
        card.setPadding(a.dp(6), a.dp(2), a.dp(6), a.dp(6))
        card.isClickable = true
        val head = a.hbox()
        head.addView(a.label(a.getString(R.string.reference), 12f, C.TEXT, true), llp(0, WRAP, 1f).apply { leftMargin = a.dp(4) })
        head.addView(IconButton(a, Icon.IMAGE, null, 18).onClick { a.pickReferenceImage() }, llp(a.dp(32), a.dp(32)))
        head.addView(IconButton(a, Icon.CLOSE, null, 18).onClick { a.closeReference() }, llp(a.dp(32), a.dp(32)))
        card.addView(head, llp(MATCH, WRAP))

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
            }
            true
        }

        val frame = FrameLayout(a)
        image.scaleType = ImageView.ScaleType.MATRIX
        image.background = rounded(0xFF0C0C0E.toInt(), a.dp(10).toFloat())
        image.clipToOutline = true
        frame.addView(image, FrameLayout.LayoutParams(MATCH, MATCH))
        val grip = View(a).apply { background = rounded(0x99FFFFFF.toInt(), a.dp(4).toFloat()) }
        frame.addView(grip, FrameLayout.LayoutParams(a.dp(18), a.dp(18), Gravity.BOTTOM or Gravity.END))
        card.addView(frame, llp(MATCH, 0, 1f))

        var rx = 0f; var ry = 0f
        grip.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { rx = e.rawX; ry = e.rawY }
                MotionEvent.ACTION_MOVE -> {
                    lp.width = (lp.width + (e.rawX - rx)).toInt().coerceIn(a.dp(120), max(a.dp(120), parent.width - lp.leftMargin))
                    lp.height = (lp.height + (e.rawY - ry)).toInt().coerceIn(a.dp(140), max(a.dp(140), parent.height - lp.topMargin))
                    rx = e.rawX; ry = e.rawY
                    card.layoutParams = lp
                }
                MotionEvent.ACTION_UP -> image.post { fit() }
            }
            true
        }

        val sg = ScaleGestureDetector(a, object : ScaleGestureDetector.SimpleOnScaleGestureListener() {
            override fun onScale(d: ScaleGestureDetector): Boolean {
                m.postScale(d.scaleFactor, d.scaleFactor, d.focusX, d.focusY)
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
                    image.imageMatrix = m
                    px = e.x; py = e.y
                    if (hypot(e.x - downX, e.y - downY) > a.dp(8)) moved = true
                }
                MotionEvent.ACTION_UP -> if (!moved) tap(e.x, e.y)
            }
            true
        }

        lp.leftMargin = a.dp(72); lp.topMargin = a.dp(80)
        parent.addView(card, lp)
    }

    fun setBitmap(b: Bitmap) {
        bmp = b
        image.setImageBitmap(b)
        image.post { fit() }
    }

    private fun fit() {
        val b = bmp ?: return
        val vw = image.width.toFloat(); val vh = image.height.toFloat()
        if (vw <= 0 || vh <= 0) return
        val s = min(vw / b.width, vh / b.height)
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

    fun remove() { parent.removeView(card) }
}
