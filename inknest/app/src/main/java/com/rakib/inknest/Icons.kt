package com.rakib.inknest

import android.graphics.Canvas
import android.graphics.ColorFilter
import android.graphics.Paint
import android.graphics.Path
import android.graphics.PixelFormat
import android.graphics.RectF
import android.graphics.drawable.Drawable
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.sin

enum class Icon {
    BACK, PLUS, CLOSE, CHECK, UNDO, REDO, BRUSH, SMUDGE, ERASER, FILL, PICKER, LAYERS, SETTINGS,
    EXPORT, IMPORT, IMAGE, RULER, FLIP, EYE, EYE_OFF, LOCK, UNLOCK, FOLDER, TRASH, MORE, DUPLICATE,
    MERGE, RESTORE, PEN, CANVAS, CLIP, GRID, FULLSCREEN, UP, DOWN, LIQUIFY, SHAPE
}

/** Line icons drawn in code on a 24×24 grid, so they stay crisp at any size. */
class IconDrawable(private val icon: Icon, initial: Int) : Drawable() {
    private val s = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE; strokeWidth = 1.7f
        strokeCap = Paint.Cap.ROUND; strokeJoin = Paint.Join.ROUND; color = initial
    }
    private val f = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.FILL; color = initial }
    private val path = Path()
    private val rect = RectF()

    var color: Int = initial
        set(v) { field = v; s.color = v; f.color = v; invalidateSelf() }

    override fun draw(canvas: Canvas) {
        val b = bounds
        if (b.width() <= 0 || b.height() <= 0) return
        canvas.save()
        canvas.translate(b.left.toFloat(), b.top.toFloat())
        canvas.scale(b.width() / 24f, b.height() / 24f)
        render(canvas)
        canvas.restore()
    }

    private fun line(c: Canvas, vararg p: Float) {
        path.reset(); path.moveTo(p[0], p[1])
        var i = 2
        while (i + 1 < p.size) { path.lineTo(p[i], p[i + 1]); i += 2 }
        c.drawPath(path, s)
    }

    private fun poly(c: Canvas, fill: Boolean, vararg p: Float) {
        path.reset(); path.moveTo(p[0], p[1])
        var i = 2
        while (i + 1 < p.size) { path.lineTo(p[i], p[i + 1]); i += 2 }
        path.close()
        c.drawPath(path, if (fill) f else s)
    }

    private fun eye(c: Canvas) {
        path.reset(); path.moveTo(2.5f, 12f)
        path.quadTo(12f, 3.5f, 21.5f, 12f); path.quadTo(12f, 20.5f, 2.5f, 12f); path.close()
        c.drawPath(path, s)
        c.drawCircle(12f, 12f, 3f, s)
    }

    private fun tray(c: Canvas) = line(c, 5f, 13f, 5f, 19.5f, 19f, 19.5f, 19f, 13f)

    private fun render(c: Canvas) {
        when (icon) {
            Icon.BACK -> line(c, 15f, 5f, 8f, 12f, 15f, 19f)
            Icon.PLUS -> { line(c, 12f, 5f, 12f, 19f); line(c, 5f, 12f, 19f, 12f) }
            Icon.CLOSE -> { line(c, 6.5f, 6.5f, 17.5f, 17.5f); line(c, 17.5f, 6.5f, 6.5f, 17.5f) }
            Icon.CHECK -> line(c, 5f, 12.5f, 10f, 17f, 19f, 7f)
            Icon.UNDO -> {
                path.reset(); path.moveTo(5f, 9f); path.lineTo(14f, 9f)
                path.cubicTo(17.5f, 9f, 20f, 11.5f, 20f, 14.5f)
                path.cubicTo(20f, 17.5f, 17.5f, 20f, 14f, 20f); path.lineTo(9f, 20f)
                c.drawPath(path, s)
                line(c, 9f, 5f, 5f, 9f, 9f, 13f)
            }
            Icon.REDO -> {
                path.reset(); path.moveTo(19f, 9f); path.lineTo(10f, 9f)
                path.cubicTo(6.5f, 9f, 4f, 11.5f, 4f, 14.5f)
                path.cubicTo(4f, 17.5f, 6.5f, 20f, 10f, 20f); path.lineTo(15f, 20f)
                c.drawPath(path, s)
                line(c, 15f, 5f, 19f, 9f, 15f, 13f)
            }
            Icon.BRUSH -> {
                poly(c, false, 4f, 20f, 5f, 15f, 15.5f, 4.5f, 19.5f, 8.5f, 9f, 19f)
                line(c, 13.5f, 6.5f, 17.5f, 10.5f); line(c, 5f, 15f, 9f, 19f)
            }
            Icon.SMUDGE -> {
                path.reset(); path.moveTo(12f, 3.5f)
                path.cubicTo(14f, 6f, 18f, 10.5f, 18f, 14.5f)
                path.cubicTo(18f, 18f, 15.3f, 20.5f, 12f, 20.5f)
                path.cubicTo(8.7f, 20.5f, 6f, 18f, 6f, 14.5f)
                path.cubicTo(6f, 10.5f, 10f, 6f, 12f, 3.5f); path.close()
                c.drawPath(path, s)
                path.reset(); path.moveTo(9.3f, 14.5f); path.quadTo(9.3f, 17.6f, 12f, 17.8f)
                c.drawPath(path, s)
            }
            Icon.ERASER -> {
                poly(c, false, 8f, 20f, 3.5f, 15.5f, 13f, 6f, 19.5f, 12.5f, 12f, 20f)
                line(c, 8.5f, 10.5f, 15f, 17f); line(c, 12f, 20f, 20f, 20f)
            }
            Icon.FILL -> {
                poly(c, false, 11f, 3.5f, 18.5f, 11f, 11f, 18.5f, 3.5f, 11f)
                line(c, 3.5f, 11f, 18.5f, 11f)
                poly(c, true, 20f, 13.5f, 21.6f, 17f, 18.4f, 17f)
                c.drawCircle(20f, 17.5f, 1.65f, f)
            }
            Icon.PICKER -> {
                line(c, 4.5f, 19.5f, 13.5f, 10.5f)
                line(c, 11.2f, 8.2f, 15.8f, 12.8f)
                c.drawCircle(17f, 7f, 3f, f)
                line(c, 4.5f, 19.5f, 3.5f, 20.5f)
            }
            Icon.LAYERS -> {
                poly(c, false, 12f, 3.5f, 20.5f, 8f, 12f, 12.5f, 3.5f, 8f)
                line(c, 3.5f, 12f, 12f, 16.5f, 20.5f, 12f)
                line(c, 3.5f, 16f, 12f, 20.5f, 20.5f, 16f)
            }
            Icon.SETTINGS -> {
                c.drawCircle(12f, 12f, 3f, s); c.drawCircle(12f, 12f, 6.5f, s)
                for (k in 0 until 8) {
                    val a = k * PI / 4
                    val cs = cos(a).toFloat(); val sn = sin(a).toFloat()
                    line(c, 12f + 6.5f * cs, 12f + 6.5f * sn, 12f + 9f * cs, 12f + 9f * sn)
                }
            }
            Icon.EXPORT -> { tray(c); line(c, 12f, 15f, 12f, 4f); line(c, 8f, 8f, 12f, 4f, 16f, 8f) }
            Icon.IMPORT -> { tray(c); line(c, 12f, 4f, 12f, 15f); line(c, 8f, 11f, 12f, 15f, 16f, 11f) }
            Icon.IMAGE -> {
                rect.set(3.5f, 5f, 20.5f, 19f); c.drawRoundRect(rect, 2.5f, 2.5f, s)
                line(c, 3.5f, 16.5f, 8.5f, 11.5f, 12.5f, 15.5f, 15.5f, 12.5f, 20.5f, 17.5f)
                c.drawCircle(15.5f, 9f, 1.6f, f)
            }
            Icon.RULER -> {
                poly(c, false, 3f, 15f, 15f, 3f, 21f, 9f, 9f, 21f)
                for (k in 1..7) {
                    val t = k / 8f
                    val bx = 3f + 12f * t; val by = 15f - 12f * t
                    val len = if (k == 4) 3.2f else if (k % 2 == 0) 2.3f else 1.4f
                    line(c, bx, by, bx + len * 0.7071f, by + len * 0.7071f)
                }
            }
            Icon.FLIP -> {
                line(c, 12f, 3f, 12f, 21f)
                poly(c, true, 10f, 6f, 10f, 18f, 3f, 18f)
                poly(c, false, 14f, 6f, 14f, 18f, 21f, 18f)
            }
            Icon.EYE -> eye(c)
            Icon.EYE_OFF -> { eye(c); line(c, 4f, 4f, 20f, 20f) }
            Icon.LOCK -> {
                rect.set(5.5f, 11f, 18.5f, 20.5f); c.drawRoundRect(rect, 2f, 2f, s)
                path.reset(); path.moveTo(8.5f, 11f); path.lineTo(8.5f, 8.5f)
                path.cubicTo(8.5f, 4f, 15.5f, 4f, 15.5f, 8.5f); path.lineTo(15.5f, 11f)
                c.drawPath(path, s)
            }
            Icon.UNLOCK -> {
                rect.set(5.5f, 11f, 18.5f, 20.5f); c.drawRoundRect(rect, 2f, 2f, s)
                path.reset(); path.moveTo(8.5f, 11f); path.lineTo(8.5f, 8.5f)
                path.cubicTo(8.5f, 4f, 15.5f, 4f, 15.5f, 7f)
                c.drawPath(path, s)
            }
            Icon.FOLDER -> poly(c, false, 3f, 6f, 9.5f, 6f, 11.5f, 8.5f, 21f, 8.5f, 21f, 19f, 3f, 19f)
            Icon.TRASH -> {
                line(c, 4f, 7f, 20f, 7f); line(c, 9f, 7f, 9f, 4.5f, 15f, 4.5f, 15f, 7f)
                line(c, 6f, 7f, 7f, 20f, 17f, 20f, 18f, 7f)
                line(c, 10f, 10.5f, 10f, 16.5f); line(c, 14f, 10.5f, 14f, 16.5f)
            }
            Icon.MORE -> { c.drawCircle(6f, 12f, 1.7f, f); c.drawCircle(12f, 12f, 1.7f, f); c.drawCircle(18f, 12f, 1.7f, f) }
            Icon.DUPLICATE -> {
                rect.set(8f, 8f, 20.5f, 20.5f); c.drawRoundRect(rect, 2f, 2f, s)
                line(c, 16f, 8f, 16f, 3.5f, 3.5f, 3.5f, 3.5f, 16f, 8f, 16f)
            }
            Icon.MERGE -> {
                line(c, 7f, 4.5f, 12f, 9.5f, 17f, 4.5f); line(c, 12f, 9.5f, 12f, 16f)
                line(c, 8f, 12.5f, 12f, 16.5f, 16f, 12.5f); line(c, 5f, 20f, 19f, 20f)
            }
            Icon.RESTORE -> {
                rect.set(5f, 5f, 19f, 19f)
                path.reset(); path.addArc(rect, -60f, 300f); c.drawPath(path, s)
                line(c, 5.3f, 4.6f, 8.5f, 5.9f, 7.6f, 9.3f)
            }
            Icon.PEN -> {
                poly(c, false, 4.5f, 19.5f, 5.5f, 16f, 16f, 5.5f, 18.5f, 8f, 8f, 18.5f)
                line(c, 13.5f, 8f, 16f, 10.5f)
            }
            Icon.CANVAS -> {
                line(c, 4f, 7f, 20f, 7f); line(c, 4f, 12f, 20f, 12f); line(c, 4f, 17f, 20f, 17f)
                c.drawCircle(9f, 7f, 2.1f, f); c.drawCircle(15f, 12f, 2.1f, f); c.drawCircle(7.5f, 17f, 2.1f, f)
            }
            Icon.CLIP -> { line(c, 8f, 4f, 8f, 14f, 18f, 14f); line(c, 14f, 10f, 18f, 14f, 14f, 18f) }
            Icon.GRID -> {
                rect.set(4f, 4f, 20f, 20f); c.drawRect(rect, s)
                line(c, 9.33f, 4f, 9.33f, 20f); line(c, 14.67f, 4f, 14.67f, 20f)
                line(c, 4f, 9.33f, 20f, 9.33f); line(c, 4f, 14.67f, 20f, 14.67f)
            }
            Icon.FULLSCREEN -> {
                line(c, 4f, 9f, 4f, 4f, 9f, 4f); line(c, 15f, 4f, 20f, 4f, 20f, 9f)
                line(c, 20f, 15f, 20f, 20f, 15f, 20f); line(c, 9f, 20f, 4f, 20f, 4f, 15f)
            }
            Icon.LIQUIFY -> {
                rect.set(3.5f, 3.5f, 20.5f, 20.5f)
                path.reset(); path.addArc(rect, 180f, 260f); c.drawPath(path, s)
                rect.set(7.5f, 7.5f, 16.5f, 16.5f)
                path.reset(); path.addArc(rect, 0f, 260f); c.drawPath(path, s)
                c.drawCircle(12f, 12f, 1.6f, f)
            }
            Icon.SHAPE -> {
                c.drawCircle(9f, 9f, 5.5f, s)
                rect.set(11f, 11f, 20.5f, 20.5f); c.drawRect(rect, s)
            }
            Icon.UP -> line(c, 6f, 15f, 12f, 9f, 18f, 15f)
            Icon.DOWN -> line(c, 6f, 9f, 12f, 15f, 18f, 9f)
        }
    }

    override fun setAlpha(alpha: Int) { s.alpha = alpha; f.alpha = alpha }
    override fun setColorFilter(colorFilter: ColorFilter?) { s.colorFilter = colorFilter; f.colorFilter = colorFilter }
    @Deprecated("Deprecated in Java")
    override fun getOpacity(): Int = PixelFormat.TRANSLUCENT
}
