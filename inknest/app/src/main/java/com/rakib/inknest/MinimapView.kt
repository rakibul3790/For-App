package com.rakib.inknest

import android.annotation.SuppressLint
import android.content.Context
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.RectF
import android.view.MotionEvent
import android.view.View
import kotlin.math.max
import kotlin.math.min

/**
 * v8 step 7 — the minimap / navigator (mockup A8 item 5, B8 right side):
 * a small live overview of the whole canvas with the viewport drawn as an
 * accent rectangle. Drag (or tap) inside it to move the viewport; the
 * thumbnail refreshes whenever the picture changes, the rectangle on every
 * view change. It is an overlay — touches on it never reach the canvas.
 */
@SuppressLint("ViewConstructor")
class MinimapView(ctx: Context, private val canvas: CanvasView) : View(ctx) {
    private var thumb: Bitmap? = null
    /** Where the thumbnail is drawn inside this view (below the caption). */
    private val thumbRect = RectF()
    private val viewRect = RectF()
    private val bgPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = C.PANEL; style = Paint.Style.FILL
    }
    private val borderPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE; color = C.STROKE; strokeWidth = context.dp(1).toFloat()
    }
    private val thumbPaint = Paint(Paint.FILTER_BITMAP_FLAG)
    private val rectFill = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = C.ACCENT_DIM }
    private val rectStroke = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE; color = C.ACCENT; strokeWidth = context.dp(2).toFloat()
    }
    private val captionPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = C.TEXT2; textSize = context.dp(11).toFloat()
        typeface = android.graphics.Typeface.DEFAULT_BOLD
    }
    /** While dragging, the offset (in doc px) between the grabbed point and
     *  the viewport centre, so the viewport follows the finger 1:1 instead
     *  of jumping its centre under the finger. */
    private var grabDX = 0f
    private var grabDY = 0f
    private var dragging = false

    init {
        elevation = context.dp(6).toFloat()
        isClickable = true
    }

    /** Re-render the thumbnail from the document (small: longest side 220px).
     *  Called when the picture changes — stroke committed, undo/redo, or any
     *  other document change — not on every view change (that only moves the
     *  rectangle, which is a plain invalidate). */
    fun refreshThumb() {
        val d = canvas.doc ?: return
        val s = 220f / max(d.width, d.height)
        try {
            val b = Renderer.renderComposite(d, withPaper = true, scale = s)
            thumb?.recycle()
            thumb = b
        } catch (_: Throwable) {
            // OOM on a huge document: keep the old thumbnail (or none) rather
            // than crashing the drawing screen.
        }
        invalidate()
    }

    /** The thumbnail's drawn rect, fit inside the content area below the
     *  caption, preserving the document's aspect ratio. */
    private fun layoutThumb() {
        val b = thumb
        val pad = context.dp(4).toFloat()
        val top = context.dp(20).toFloat()
        val cw = width - pad * 2
        val ch = height - top - pad
        if (b == null || cw <= 0 || ch <= 0) {
            thumbRect.set(pad, top, pad + cw.coerceAtLeast(0f), top + ch.coerceAtLeast(0f))
            return
        }
        val s = min(cw / b.width.toFloat(), ch / b.height.toFloat())
        val w = b.width * s
        val h = b.height * s
        thumbRect.set(pad + (cw - w) / 2, top + (ch - h) / 2, pad + (cw - w) / 2 + w, top + (ch - h) / 2 + h)
    }

    private fun docToView(docX: Float, docY: Float): FloatArray {
        val d = canvas.doc ?: return floatArrayOf(0f, 0f)
        return floatArrayOf(
            thumbRect.left + docX / d.width * thumbRect.width(),
            thumbRect.top + docY / d.height * thumbRect.height()
        )
    }

    private fun viewToDoc(x: Float, y: Float): FloatArray {
        val d = canvas.doc ?: return floatArrayOf(0f, 0f)
        return floatArrayOf(
            ((x - thumbRect.left) / thumbRect.width() * d.width).coerceIn(0f, d.width.toFloat()),
            ((y - thumbRect.top) / thumbRect.height() * d.height).coerceIn(0f, d.height.toFloat())
        )
    }

    override fun onDraw(c: Canvas) {
        val r = context.dp(12).toFloat()
        c.drawRoundRect(0f, 0f, width.toFloat(), height.toFloat(), r, r, bgPaint)
        c.drawRoundRect(0f, 0f, width.toFloat(), height.toFloat(), r, r, borderPaint)
        c.drawText(
            context.getString(R.string.minimap),
            context.dp(8).toFloat(), context.dp(14).toFloat(), captionPaint
        )
        layoutThumb()
        val b = thumb
        if (b != null) c.drawBitmap(b, null, thumbRect, thumbPaint)
        // The viewport rectangle: the part of the document the canvas shows.
        val d = canvas.doc
        if (d != null && !thumbRect.isEmpty) {
            val vis = canvas.viewportDocRect()
            val tl = docToView(vis.left, vis.top)
            val br = docToView(vis.right, vis.bottom)
            viewRect.set(tl[0], tl[1], br[0], br[1])
            c.drawRect(viewRect, rectFill)
            c.drawRect(viewRect, rectStroke)
        }
    }

    @SuppressLint("ClickableViewAccessibility")
    override fun onTouchEvent(e: MotionEvent): Boolean {
        val d = canvas.doc ?: return true
        when (e.actionMasked) {
            MotionEvent.ACTION_DOWN -> {
                val p = viewToDoc(e.x, e.y)
                val vis = canvas.viewportDocRect()
                grabDX = p[0] - vis.centerX()
                grabDY = p[1] - vis.centerY()
                dragging = true
                // A tap (no drag) centres the tapped point.
                canvas.centerOnDocPoint(p[0], p[1])
            }
            MotionEvent.ACTION_MOVE -> {
                if (!dragging) return true
                val p = viewToDoc(e.x, e.y)
                canvas.centerOnDocPoint(
                    (p[0] - grabDX).coerceIn(0f, d.width.toFloat()),
                    (p[1] - grabDY).coerceIn(0f, d.height.toFloat())
                )
            }
            MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> dragging = false
        }
        return true
    }
}
