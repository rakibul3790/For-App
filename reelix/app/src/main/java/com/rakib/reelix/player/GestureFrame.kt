package com.rakib.reelix.player

import android.annotation.SuppressLint
import android.content.Context
import android.graphics.Rect
import android.view.GestureDetector
import android.view.MotionEvent
import android.view.View
import android.view.ViewConfiguration
import android.widget.FrameLayout
import kotlin.math.abs

/**
 * Root of the player screen. Watches every touch before the player gets it:
 * double tap left/right to skip, vertical swipe on the left for brightness and on the right for volume,
 * and blocks all touches while the screen is locked (except the unlock button).
 */
@SuppressLint("ViewConstructor")
class GestureFrame(context: Context) : FrameLayout(context) {

    interface Listener {
        fun isLocked(): Boolean
        fun unlockView(): View
        fun onLockedTap()
        fun onDoubleTap(leftSide: Boolean)
        fun onVerticalDrag(leftSide: Boolean, fraction: Float)
        fun onDragEnd()
    }

    var listener: Listener? = null

    private val slop = ViewConfiguration.get(context).scaledTouchSlop
    private var downX = 0f
    private var downY = 0f
    private var lastY = 0f
    private var dragging = false

    private val detector = GestureDetector(context, object : GestureDetector.SimpleOnGestureListener() {
        override fun onDoubleTap(e: MotionEvent): Boolean {
            // Skip zone: outer 40% on each side. The middle is left for the play button.
            val w = width.toFloat()
            when {
                e.x < w * 0.4f -> listener?.onDoubleTap(true)
                e.x > w * 0.6f -> listener?.onDoubleTap(false)
            }
            return true
        }
    })

    private fun hit(view: View, ev: MotionEvent): Boolean {
        val r = Rect()
        view.getHitRect(r)
        return r.contains(ev.x.toInt(), ev.y.toInt())
    }

    override fun dispatchTouchEvent(ev: MotionEvent): Boolean {
        val l = listener ?: return super.dispatchTouchEvent(ev)

        if (l.isLocked()) {
            val unlock = l.unlockView()
            if (unlock.visibility == View.VISIBLE && hit(unlock, ev)) return super.dispatchTouchEvent(ev)
            if (ev.actionMasked == MotionEvent.ACTION_UP) l.onLockedTap()
            return true
        }

        detector.onTouchEvent(ev)

        when (ev.actionMasked) {
            MotionEvent.ACTION_DOWN -> {
                downX = ev.x
                downY = ev.y
                lastY = ev.y
                dragging = false
            }
            MotionEvent.ACTION_MOVE -> {
                if (!dragging) {
                    val dx = ev.x - downX
                    val dy = ev.y - downY
                    val inMiddle = downY > height * 0.14f && downY < height * 0.84f
                    if (inMiddle && abs(dy) > slop * 2 && abs(dy) > abs(dx) * 1.6f) {
                        dragging = true
                        lastY = ev.y
                        val cancel = MotionEvent.obtain(ev)
                        cancel.action = MotionEvent.ACTION_CANCEL
                        super.dispatchTouchEvent(cancel)
                        cancel.recycle()
                    }
                }
                if (dragging) {
                    if (height > 0) l.onVerticalDrag(downX < width / 2f, (lastY - ev.y) / height)
                    lastY = ev.y
                    return true
                }
            }
            MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> {
                if (dragging) {
                    dragging = false
                    l.onDragEnd()
                    return true
                }
            }
        }
        return super.dispatchTouchEvent(ev)
    }
}
