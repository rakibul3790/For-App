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
    MERGE, RESTORE, PEN, CANVAS, CLIP, GRID, FULLSCREEN, UP, DOWN, LIQUIFY, SHAPE,
    CHEVRON_LEFT, CHEVRON_RIGHT, MORE_V, TUNE, MAGNET
}

/** Rounded line icons drawn in code on a 24×24 grid, so they stay crisp at any size. */
class IconDrawable(private val icon: Icon, initial: Int) : Drawable() {
    private val s = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE; strokeWidth = 1.65f
        strokeCap = Paint.Cap.ROUND; strokeJoin = Paint.Join.ROUND; color = initial
    }
    private val f = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.FILL; color = initial }
    private val soft = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.FILL; color = initial; alpha = 46 }
    private val path = Path()
    private val rect = RectF()

    var color: Int = initial
        set(v) { field = v; s.color = v; f.color = v; soft.color = v; soft.alpha = 46; invalidateSelf() }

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

    private fun poly(c: Canvas, paint: Paint, vararg p: Float) {
        path.reset(); path.moveTo(p[0], p[1])
        var i = 2
        while (i + 1 < p.size) { path.lineTo(p[i], p[i + 1]); i += 2 }
        path.close()
        c.drawPath(path, paint)
    }

    private fun rr(c: Canvas, l: Float, t: Float, r: Float, b: Float, rad: Float, paint: Paint = s) {
        rect.set(l, t, r, b); c.drawRoundRect(rect, rad, rad, paint)
    }

    private fun eye(c: Canvas) {
        path.reset(); path.moveTo(2.8f, 12f)
        path.cubicTo(5.5f, 7f, 8.5f, 5.5f, 12f, 5.5f); path.cubicTo(15.5f, 5.5f, 18.5f, 7f, 21.2f, 12f)
        path.cubicTo(18.5f, 17f, 15.5f, 18.5f, 12f, 18.5f); path.cubicTo(8.5f, 18.5f, 5.5f, 17f, 2.8f, 12f); path.close()
        c.drawPath(path, s)
        c.drawCircle(12f, 12f, 2.8f, s)
    }

    private fun tray(c: Canvas) {
        path.reset(); path.moveTo(4.5f, 14f); path.lineTo(4.5f, 17.5f)
        path.quadTo(4.5f, 19.5f, 6.5f, 19.5f); path.lineTo(17.5f, 19.5f); path.quadTo(19.5f, 19.5f, 19.5f, 17.5f); path.lineTo(19.5f, 14f)
        c.drawPath(path, s)
    }

    private fun arrowArc(c: Canvas, mirror: Boolean) {
        c.save()
        if (mirror) c.scale(-1f, 1f, 12f, 12f)
        path.reset(); path.moveTo(9f, 8.5f); path.lineTo(14.5f, 8.5f)
        path.cubicTo(17.8f, 8.5f, 20f, 10.9f, 20f, 14f); path.cubicTo(20f, 17.1f, 17.8f, 19.5f, 14.5f, 19.5f); path.lineTo(8f, 19.5f)
        c.drawPath(path, s)
        line(c, 12f, 5f, 8.5f, 8.5f, 12f, 12f)
        c.restore()
    }

    private fun render(c: Canvas) {
        when (icon) {
            Icon.BACK, Icon.CHEVRON_LEFT -> line(c, 14.5f, 6f, 8.5f, 12f, 14.5f, 18f)
            Icon.CHEVRON_RIGHT -> line(c, 9.5f, 6f, 15.5f, 12f, 9.5f, 18f)
            Icon.PLUS -> { line(c, 12f, 5.5f, 12f, 18.5f); line(c, 5.5f, 12f, 18.5f, 12f) }
            Icon.CLOSE -> { line(c, 7f, 7f, 17f, 17f); line(c, 17f, 7f, 7f, 17f) }
            Icon.CHECK -> line(c, 5.5f, 12.5f, 10f, 17f, 18.5f, 7.5f)
            Icon.UNDO -> arrowArc(c, false)
            Icon.REDO -> arrowArc(c, true)
            Icon.BRUSH -> {
                poly(c, soft, 15.2f, 4.6f, 19.4f, 8.8f, 9.2f, 19f, 5f, 14.8f)
                poly(c, s, 15.2f, 4.6f, 19.4f, 8.8f, 9.2f, 19f, 4f, 20f, 5f, 14.8f)
                line(c, 13.2f, 6.6f, 17.4f, 10.8f)
                poly(c, f, 4f, 20f, 4.6f, 17.1f, 6.9f, 19.4f)
            }
            Icon.SMUDGE -> {
                path.reset(); path.moveTo(9.5f, 3.8f)
                path.cubicTo(11.5f, 3.8f, 13f, 5.3f, 13f, 7.3f); path.lineTo(13f, 13.5f)
                path.cubicTo(13f, 15.4f, 11.4f, 17f, 9.5f, 17f); path.cubicTo(7.6f, 17f, 6f, 15.4f, 6f, 13.5f)
                path.lineTo(6f, 7.3f); path.cubicTo(6f, 5.3f, 7.5f, 3.8f, 9.5f, 3.8f); path.close()
                c.drawPath(path, soft); c.drawPath(path, s)
                path.reset(); path.moveTo(4.5f, 20f); path.cubicTo(8f, 18.6f, 12.5f, 21.2f, 19.5f, 18.2f); c.drawPath(path, s)
                path.reset(); path.moveTo(15.5f, 9.5f); path.cubicTo(17.3f, 10.3f, 18.3f, 11.6f, 18.8f, 13.6f); c.drawPath(path, s)
            }
            Icon.ERASER -> {
                poly(c, soft, 13.7f, 5.2f, 19.8f, 11.3f, 15.6f, 15.5f, 9.5f, 9.4f)
                poly(c, s, 13.7f, 5.2f, 19.8f, 11.3f, 11.5f, 19.6f, 7.4f, 19.6f, 4.2f, 16.4f, 4.2f, 14.7f)
                line(c, 9.5f, 9.4f, 15.6f, 15.5f)
                line(c, 11.5f, 19.6f, 19.8f, 19.6f)
            }
            Icon.FILL -> {
                poly(c, soft, 4f, 11.6f, 18.4f, 11.6f, 11.2f, 18.8f)
                poly(c, s, 11.2f, 4.4f, 18.4f, 11.6f, 11.2f, 18.8f, 4f, 11.6f)
                line(c, 8.2f, 2.8f, 11.2f, 5.8f)
                path.reset(); path.moveTo(20.2f, 13.6f); path.cubicTo(21.6f, 15.6f, 22f, 16.6f, 22f, 17.3f)
                path.cubicTo(22f, 18.4f, 21.2f, 19.2f, 20.2f, 19.2f); path.cubicTo(19.2f, 19.2f, 18.4f, 18.4f, 18.4f, 17.3f)
                path.cubicTo(18.4f, 16.6f, 18.8f, 15.6f, 20.2f, 13.6f); path.close()
                c.drawPath(path, f)
            }
            Icon.PICKER -> {
                line(c, 4.6f, 19.4f, 13.2f, 10.8f)
                line(c, 4.6f, 19.4f, 3.8f, 20.2f)
                line(c, 10.6f, 8.2f, 15.8f, 13.4f)
                rr(c, 13.6f, 3.6f, 20.4f, 10.4f, 3.4f, f)
            }
            Icon.LAYERS -> {
                poly(c, soft, 12f, 3.8f, 20.5f, 8.3f, 12f, 12.8f, 3.5f, 8.3f)
                poly(c, s, 12f, 3.8f, 20.5f, 8.3f, 12f, 12.8f, 3.5f, 8.3f)
                line(c, 3.5f, 12.2f, 12f, 16.7f, 20.5f, 12.2f)
                line(c, 3.5f, 16f, 12f, 20.5f, 20.5f, 16f)
            }
            Icon.SETTINGS -> {
                c.drawCircle(12f, 12f, 3f, s)
                path.reset()
                for (k in 0 until 16) {
                    val a = k * PI / 8 - PI / 16
                    val rad = if (k % 2 == 0) 8.6f else 6.6f
                    val x = 12f + rad * cos(a).toFloat(); val y = 12f + rad * sin(a).toFloat()
                    if (k == 0) path.moveTo(x, y) else path.lineTo(x, y)
                }
                path.close(); c.drawPath(path, s)
            }
            Icon.EXPORT -> { tray(c); line(c, 12f, 15f, 12f, 4.5f); line(c, 8f, 8.5f, 12f, 4.5f, 16f, 8.5f) }
            Icon.IMPORT -> { tray(c); line(c, 12f, 4.5f, 12f, 15f); line(c, 8f, 11f, 12f, 15f, 16f, 11f) }
            Icon.IMAGE -> {
                rr(c, 3.5f, 4.5f, 20.5f, 19.5f, 3f)
                path.reset(); path.moveTo(3.5f, 16.5f); path.lineTo(8.5f, 11.5f); path.lineTo(12.5f, 15.5f)
                path.lineTo(15f, 13f); path.lineTo(20.5f, 18.2f); path.lineTo(20.5f, 19.5f); path.lineTo(3.5f, 19.5f); path.close()
                c.drawPath(path, soft)
                line(c, 3.5f, 16.5f, 8.5f, 11.5f, 12.5f, 15.5f, 15f, 13f, 20.5f, 18.2f)
                c.drawCircle(15.5f, 8.8f, 1.6f, f)
            }
            Icon.RULER -> {
                poly(c, s, 3f, 15.5f, 15.5f, 3f, 21f, 8.5f, 8.5f, 21f)
                for (k in 1..7) {
                    val t = k / 8f
                    val bx = 3f + 12.5f * t; val by = 15.5f - 12.5f * t
                    val len = if (k == 4) 3.2f else if (k % 2 == 0) 2.3f else 1.4f
                    line(c, bx, by, bx + len * 0.7071f, by + len * 0.7071f)
                }
            }
            Icon.GRID -> {
                rr(c, 3.5f, 3.5f, 20.5f, 20.5f, 3.5f)
                line(c, 9.2f, 3.5f, 9.2f, 20.5f); line(c, 14.8f, 3.5f, 14.8f, 20.5f)
                line(c, 3.5f, 9.2f, 20.5f, 9.2f); line(c, 3.5f, 14.8f, 20.5f, 14.8f)
                rr(c, 9.2f, 9.2f, 14.8f, 14.8f, 0.6f, soft)
            }
            Icon.MAGNET -> {
                path.reset(); path.moveTo(6f, 4.5f); path.lineTo(6f, 12f)
                path.cubicTo(6f, 15.6f, 8.7f, 18.5f, 12f, 18.5f); path.cubicTo(15.3f, 18.5f, 18f, 15.6f, 18f, 12f); path.lineTo(18f, 4.5f)
                c.drawPath(path, s)
                line(c, 6f, 8f, 9.5f, 8f); line(c, 14.5f, 8f, 18f, 8f)
                line(c, 9.5f, 4.5f, 9.5f, 12f); line(c, 14.5f, 4.5f, 14.5f, 12f)
            }
            Icon.FLIP -> {
                line(c, 12f, 3f, 12f, 5f); line(c, 12f, 8f, 12f, 10f); line(c, 12f, 13f, 12f, 15f); line(c, 12f, 18f, 12f, 21f)
                poly(c, f, 9.5f, 6.5f, 9.5f, 18f, 3f, 18f)
                poly(c, s, 14.5f, 6.5f, 14.5f, 18f, 21f, 18f)
            }
            Icon.EYE -> eye(c)
            Icon.EYE_OFF -> { eye(c); line(c, 4.5f, 4.5f, 19.5f, 19.5f) }
            Icon.LOCK -> {
                rr(c, 5.5f, 10.5f, 18.5f, 20.5f, 2.5f, soft); rr(c, 5.5f, 10.5f, 18.5f, 20.5f, 2.5f)
                path.reset(); path.moveTo(8.5f, 10.5f); path.lineTo(8.5f, 8f)
                path.cubicTo(8.5f, 3.6f, 15.5f, 3.6f, 15.5f, 8f); path.lineTo(15.5f, 10.5f)
                c.drawPath(path, s)
            }
            Icon.UNLOCK -> {
                rr(c, 5.5f, 10.5f, 18.5f, 20.5f, 2.5f)
                path.reset(); path.moveTo(8.5f, 10.5f); path.lineTo(8.5f, 8f)
                path.cubicTo(8.5f, 3.6f, 15.5f, 3.6f, 15.5f, 6.5f)
                c.drawPath(path, s)
            }
            Icon.FOLDER -> {
                poly(c, soft, 3f, 8.5f, 21f, 8.5f, 21f, 19f, 3f, 19f)
                path.reset(); path.moveTo(3f, 7f); path.quadTo(3f, 5f, 5f, 5f); path.lineTo(9f, 5f); path.lineTo(11f, 7.5f)
                path.lineTo(19f, 7.5f); path.quadTo(21f, 7.5f, 21f, 9.5f); path.lineTo(21f, 17f); path.quadTo(21f, 19f, 19f, 19f)
                path.lineTo(5f, 19f); path.quadTo(3f, 19f, 3f, 17f); path.close()
                c.drawPath(path, s)
            }
            Icon.TRASH -> {
                line(c, 4f, 7f, 20f, 7f); line(c, 9f, 7f, 9.5f, 4.5f, 14.5f, 4.5f, 15f, 7f)
                path.reset(); path.moveTo(6f, 7f); path.lineTo(7f, 18.5f); path.quadTo(7.2f, 20f, 8.7f, 20f)
                path.lineTo(15.3f, 20f); path.quadTo(16.8f, 20f, 17f, 18.5f); path.lineTo(18f, 7f)
                c.drawPath(path, s)
                line(c, 10f, 10.5f, 10f, 16.5f); line(c, 14f, 10.5f, 14f, 16.5f)
            }
            Icon.MORE -> { c.drawCircle(6f, 12f, 1.7f, f); c.drawCircle(12f, 12f, 1.7f, f); c.drawCircle(18f, 12f, 1.7f, f) }
            Icon.MORE_V -> { c.drawCircle(12f, 5.5f, 1.8f, f); c.drawCircle(12f, 12f, 1.8f, f); c.drawCircle(12f, 18.5f, 1.8f, f) }
            Icon.DUPLICATE -> {
                rr(c, 8.5f, 8.5f, 20.5f, 20.5f, 3f, soft); rr(c, 8.5f, 8.5f, 20.5f, 20.5f, 3f)
                path.reset(); path.moveTo(15.5f, 8.5f); path.lineTo(15.5f, 6.5f); path.quadTo(15.5f, 3.5f, 12.5f, 3.5f)
                path.lineTo(6.5f, 3.5f); path.quadTo(3.5f, 3.5f, 3.5f, 6.5f); path.lineTo(3.5f, 12.5f); path.quadTo(3.5f, 15.5f, 6.5f, 15.5f); path.lineTo(8.5f, 15.5f)
                c.drawPath(path, s)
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
                poly(c, soft, 16f, 4.5f, 19.5f, 8f, 9f, 18.5f, 5.5f, 15f)
                poly(c, s, 16f, 4.5f, 19.5f, 8f, 9f, 18.5f, 4.5f, 19.5f, 5.5f, 15f)
                c.drawCircle(13.5f, 9.8f, 1f, f)
            }
            Icon.CANVAS, Icon.TUNE -> {
                line(c, 4f, 7f, 20f, 7f); line(c, 4f, 12f, 20f, 12f); line(c, 4f, 17f, 20f, 17f)
                c.drawCircle(9f, 7f, 2.2f, f); c.drawCircle(15f, 12f, 2.2f, f); c.drawCircle(7.5f, 17f, 2.2f, f)
            }
            Icon.CLIP -> { line(c, 8f, 4f, 8f, 14f, 18f, 14f); line(c, 14f, 10f, 18f, 14f, 14f, 18f) }
            Icon.FULLSCREEN -> {
                line(c, 4f, 9f, 4f, 4f, 9f, 4f); line(c, 15f, 4f, 20f, 4f, 20f, 9f)
                line(c, 20f, 15f, 20f, 20f, 15f, 20f); line(c, 9f, 20f, 4f, 20f, 4f, 15f)
            }
            Icon.UP -> line(c, 6f, 15f, 12f, 9f, 18f, 15f)
            Icon.DOWN -> line(c, 6f, 9f, 12f, 15f, 18f, 9f)
            Icon.LIQUIFY -> {
                path.reset(); path.moveTo(12f, 12f)
                var a = 0.0
                var rad = 0.4
                while (a < PI * 5.2) {
                    a += 0.18; rad += 0.27
                    path.lineTo(12f + (rad * cos(a)).toFloat(), 12f + (rad * sin(a)).toFloat())
                }
                c.drawPath(path, s)
            }
            Icon.SHAPE -> {
                c.drawCircle(9f, 9f, 5.5f, soft); c.drawCircle(9f, 9f, 5.5f, s)
                rr(c, 11f, 11f, 20.5f, 20.5f, 1.5f)
            }
        }
    }

    override fun setAlpha(alpha: Int) { s.alpha = alpha; f.alpha = alpha }
    override fun setColorFilter(colorFilter: ColorFilter?) { s.colorFilter = colorFilter; f.colorFilter = colorFilter; soft.colorFilter = colorFilter }
    @Deprecated("Deprecated in Java")
    override fun getOpacity(): Int = PixelFormat.TRANSLUCENT
}
