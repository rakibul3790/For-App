package com.rakib.inknest

import android.annotation.SuppressLint
import android.content.Context
import android.graphics.Canvas
import android.graphics.ColorMatrix
import android.graphics.ColorMatrixColorFilter
import android.graphics.DashPathEffect
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.RectF
import android.view.MotionEvent
import android.view.View
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

/**
 * The drawing surface. Handles pen input, finger gestures (pan / pinch-zoom / rotate,
 * two-finger tap = undo, three-finger tap = redo), the eyedropper and fill taps, and draws
 * the paper, layers and guides through a view matrix.
 */
@SuppressLint("ViewConstructor")
class CanvasView(ctx: Context) : View(ctx) {
    interface Listener {
        fun brushFor(tool: ToolKind): Brush
        fun onStrokeCommitted()
        fun onTouchBegan()
        fun onColorPicked(color: Int)
        fun onFillAt(x: Int, y: Int)
        fun onViewChanged()
        fun onUndoGesture()
        fun onRedoGesture()
        fun onStylusSeen()
        fun onLayerBlocked()
        fun onError(where: String, e: Throwable)
        fun onShapeSnapped(line: Boolean, circle: Boolean)
        fun onGuidesChanged()
    }

    enum class Tool { BRUSH, SMUDGE, ERASER, FILL, LIQUIFY }

    companion object {
        private const val M_NONE = 0
        private const val M_DRAW = 1
        private const val M_GESTURE = 2
        private const val M_PAN = 3
        private const val M_TAP = 4
        private const val M_IGNORE = 5
        private const val M_GUIDE = 6
    }

    var listener: Listener? = null
    var doc: Document? = null
        private set
    var tool = Tool.BRUSH
    var color = 0xFF2B2B2E.toInt()
    var gamma = 1f
    /** True when the phone has a pen and "S Pen Only" is on: fingers never draw. */
    var spenOnly = false
    var symmetry = false
        set(v) { field = v; invalidate() }
    val guides = Guides()
    /** When on, each stroke adds a straight custom guide line instead of drawing. */
    var customGridEdit = false
        set(v) { field = v; invalidate() }
    var stylusButtonAction = "eraser"
    var twoFingerUndo = true
    var threeFingerRedo = true
    var eyedropperArmed = false
    var quickShape = true
    var liquifyMode = LiquifyMode.PUSH
    var liquifySize = 120f
    var liquifyStrength = 0.5f
    var inputEnabled = true
    var previewSize = 0f
    var flipped = false
        private set
    var grayscale = false
        private set

    private val viewM = Matrix()
    private val inv = Matrix()
    private val pt = FloatArray(2)
    private val vis = RectF()
    private var fitted = false

    private var mode = M_NONE
    private var stroke: StrokeEngine? = null
    private var liq: LiquifyEngine? = null
    private var strokeKind = ToolKind.PAINT
    private var snapped = false
    private var qx = FloatArray(512)
    private var qy = FloatArray(512)
    private var qn = 0
    private var qp = 0f
    private var anchorX = 0f
    private var anchorY = 0f
    private val holdCheck = Runnable { tryQuickShape() }
    private var assistOn = false
    private var assistDir: Float? = null
    private var assistSX = 0f
    private var assistSY = 0f
    private var guideSX = 0f
    private var guideSY = 0f
    private var guideEX = 0f
    private var guideEY = 0f
    private var strokeIsFinger = false
    private var strokeStart = 0L
    private var strokeDist = 0f
    private var drawId = -1
    private var lastSX = 0f
    private var lastSY = 0f

    private var maxPointers = 0
    private var gestureStart = 0L
    private var gestureMoved = false
    private val startM = Matrix()
    private var gTwo = false
    private var gIdA = -1
    private var gIdB = -1
    private var gStartDist = 1f
    private var gStartAngle = 0f
    private var gStartCx = 0f
    private var gStartCy = 0f
    private var panId = -1
    private var panLastX = 0f
    private var panLastY = 0f
    private var downX = 0f
    private var downY = 0f

    private var tapIsPick = false
    private var picking = false
    private var pickX = 0f
    private var pickY = 0f
    private var pickColor = 0

    private var hovering = false
    private var hoverX = 0f
    private var hoverY = 0f
    private var hoverEraser = false

    private val shadowPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = 0xFFFFFFFF.toInt(); style = Paint.Style.FILL }
    private val guidePaint = Paint().apply { style = Paint.Style.STROKE; strokeWidth = 0f }
    private val ringPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE }
    private val axisPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE; color = 0xCCC96442.toInt()
        pathEffect = DashPathEffect(floatArrayOf(14f, 10f), 0f)
    }

    init {
        isFocusable = true
    }

    fun setDocument(d: Document) {
        doc = d
        fitted = false
        if (width > 0) { fitToScreen(); fitted = true }
        invalidate()
    }

    override fun onSizeChanged(w: Int, h: Int, oldw: Int, oldh: Int) {
        super.onSizeChanged(w, h, oldw, oldh)
        if (!fitted && doc != null) { fitToScreen(); fitted = true }
    }

    // ------------------------------------------------------------ view matrix

    fun currentScale(): Float {
        val v = FloatArray(9); viewM.getValues(v)
        return hypot(v[Matrix.MSCALE_X], v[Matrix.MSKEW_Y])
    }

    private fun scaleOf(m: Matrix): Float {
        val v = FloatArray(9); m.getValues(v)
        return hypot(v[Matrix.MSCALE_X], v[Matrix.MSKEW_Y])
    }

    private fun rotationOf(m: Matrix): Float {
        val v = FloatArray(9); m.getValues(v)
        return Math.toDegrees(atan2(v[Matrix.MSKEW_Y].toDouble(), v[Matrix.MSCALE_X].toDouble())).toFloat()
    }

    private fun changed() {
        viewM.invert(inv)
        listener?.onViewChanged()
        invalidate()
    }

    fun fitToScreen() {
        val d = doc ?: return
        if (width == 0 || height == 0) return
        val s = min(width * 0.92f / d.width, height * 0.80f / d.height)
        viewM.setScale(s, s)
        viewM.postTranslate((width - d.width * s) / 2f, (height - d.height * s) / 2f)
        flipped = false
        changed()
    }

    fun actualPixels() {
        val s = 1f / currentScale()
        viewM.postScale(s, s, width / 2f, height / 2f)
        changed()
    }

    fun resetRotation() {
        val r = rotationOf(viewM)
        viewM.postRotate(if (flipped) r else -r, width / 2f, height / 2f)
        changed()
    }

    fun flip() {
        viewM.postScale(-1f, 1f, width / 2f, height / 2f)
        flipped = !flipped
        changed()
    }

    fun setGray(on: Boolean) {
        grayscale = on
        if (on) {
            val p = Paint()
            p.colorFilter = ColorMatrixColorFilter(ColorMatrix().apply { setSaturation(0f) })
            setLayerType(LAYER_TYPE_HARDWARE, p)
        } else setLayerType(LAYER_TYPE_NONE, null)
        invalidate()
    }

    private fun toDoc(x: Float, y: Float): FloatArray {
        pt[0] = x; pt[1] = y
        inv.mapPoints(pt)
        return pt
    }

    // ------------------------------------------------------------ drawing

    private var drawFailed = false

    override fun onDraw(c: Canvas) {
        if (drawFailed) { c.drawColor(C.CANVAS_BG); return }
        try {
            drawContent(c)
        } catch (e: Throwable) {
            drawFailed = true
            listener?.onError("Drawing the canvas", e)
        }
    }

    private fun drawContent(c: Canvas) {
        c.drawColor(C.CANVAS_BG)
        val d = doc ?: return
        val dw = d.width.toFloat(); val dh = d.height.toFloat()
        val s0 = max(0.0001f, currentScale())
        c.save()
        c.concat(viewM)
        shadowPaint.setShadowLayer(context.dp(14) / s0, 0f, context.dp(3) / s0, 0x30000000)
        c.drawRect(0f, 0f, dw, dh, shadowPaint)
        c.save()
        c.clipRect(0f, 0f, dw, dh)
        Renderer.drawPaper(c, d)
        vis.set(0f, 0f, width.toFloat(), height.toFloat())
        inv.mapRect(vis)
        if (!vis.intersect(0f, 0f, dw, dh)) vis.setEmpty()
        if (!vis.isEmpty) Renderer.drawLayers(c, d, vis, currentScale() < 1.5f)
        drawGuides(c, d)
        c.restore()
        c.restore()

        if (symmetry) {
            val a = floatArrayOf(dw / 2f, 0f, dw / 2f, dh)
            viewM.mapPoints(a)
            axisPaint.strokeWidth = context.dp(1.5f).toFloat()
            c.drawLine(a[0], a[1], a[2], a[3], axisPaint)
        }
        val sc = currentScale()
        if (hovering && mode != M_DRAW) {
            val kind = if (hoverEraser || tool == Tool.ERASER) ToolKind.ERASE else if (tool == Tool.SMUDGE) ToolKind.SMUDGE else ToolKind.PAINT
            val b = listener?.brushFor(kind)
            if (tool == Tool.LIQUIFY) {
                val r = max(2f, liquifySize * sc)
                ringPaint.strokeWidth = 3f; ringPaint.color = 0x88000000.toInt()
                c.drawCircle(hoverX, hoverY, r, ringPaint)
                ringPaint.strokeWidth = 1.3f; ringPaint.color = 0xEEFFFFFF.toInt()
                c.drawCircle(hoverX, hoverY, r, ringPaint)
            } else if (b != null && tool != Tool.FILL) {
                val r = max(2f, b.size / 2f * sc)
                ringPaint.strokeWidth = 3f; ringPaint.color = 0x88000000.toInt()
                c.drawCircle(hoverX, hoverY, r, ringPaint)
                ringPaint.strokeWidth = 1.3f; ringPaint.color = 0xEEFFFFFF.toInt()
                c.drawCircle(hoverX, hoverY, r, ringPaint)
            }
        }
        if (previewSize > 0f) {
            val r = max(2f, previewSize / 2f * sc)
            ringPaint.strokeWidth = 3f; ringPaint.color = 0x88000000.toInt()
            c.drawCircle(width / 2f, height / 2f, r, ringPaint)
            ringPaint.strokeWidth = 1.5f; ringPaint.color = C.ACCENT
            c.drawCircle(width / 2f, height / 2f, r, ringPaint)
        }
        if (picking) {
            val r = context.dp(34).toFloat()
            ringPaint.strokeWidth = context.dp(12).toFloat(); ringPaint.color = pickColor
            c.drawCircle(pickX, pickY - r * 1.4f, r, ringPaint)
            ringPaint.strokeWidth = 2f; ringPaint.color = 0xFFFFFFFF.toInt()
            c.drawCircle(pickX, pickY - r * 1.4f, r + context.dp(6), ringPaint)
            c.drawCircle(pickX, pickY - r * 1.4f, r - context.dp(6), ringPaint)
        }
    }

    private fun drawGuides(c: Canvas, d: Document) {
        guides.draw(c, d.width.toFloat(), d.height.toFloat())
        if (mode == M_GUIDE) {
            ringPaint.color = C.ACCENT; ringPaint.strokeWidth = context.dp(2) / max(0.0001f, currentScale())
            c.drawLine(guideSX, guideSY, guideEX, guideEY, ringPaint)
        }
    }

    // ------------------------------------------------------------ input

    override fun onHoverEvent(e: MotionEvent): Boolean {
        val tt = e.getToolType(0)
        if (tt == MotionEvent.TOOL_TYPE_STYLUS || tt == MotionEvent.TOOL_TYPE_ERASER) {
            listener?.onStylusSeen()
            when (e.actionMasked) {
                MotionEvent.ACTION_HOVER_ENTER, MotionEvent.ACTION_HOVER_MOVE -> {
                    hovering = true; hoverX = e.x; hoverY = e.y
                    hoverEraser = tt == MotionEvent.TOOL_TYPE_ERASER
                    invalidate()
                }
                MotionEvent.ACTION_HOVER_EXIT -> { hovering = false; invalidate() }
            }
            return true
        }
        return super.onHoverEvent(e)
    }

    private fun isPen(e: MotionEvent, i: Int): Boolean {
        val t = e.getToolType(i)
        return t == MotionEvent.TOOL_TYPE_STYLUS || t == MotionEvent.TOOL_TYPE_ERASER
    }

    @SuppressLint("ClickableViewAccessibility")
    override fun onTouchEvent(e: MotionEvent): Boolean {
        if (doc == null || !inputEnabled) return true
        try {
            handleTouch(e)
        } catch (t: Throwable) {
            stroke = null; liq = null; mode = M_NONE
            listener?.onError("Touch / drawing", t)
        }
        return true
    }

    private fun handleTouch(e: MotionEvent) {
        when (e.actionMasked) {
            MotionEvent.ACTION_DOWN -> onDown(e)
            MotionEvent.ACTION_POINTER_DOWN -> onPointerDown(e)
            MotionEvent.ACTION_MOVE -> onMove(e)
            MotionEvent.ACTION_POINTER_UP -> if (mode == M_GESTURE) startGesture(e, e.actionIndex)
            MotionEvent.ACTION_UP -> onUp(e)
            MotionEvent.ACTION_CANCEL -> {
                if (mode == M_DRAW) cancelStroke()
                mode = M_NONE; picking = false; invalidate()
            }
        }
    }

    private fun onDown(e: MotionEvent) {
        listener?.onTouchBegan()
        val pen = isPen(e, 0)
        if (pen) listener?.onStylusSeen()
        hovering = false
        downX = e.x; downY = e.y
        maxPointers = 1
        gestureStart = e.eventTime
        gestureMoved = false
        if (pen || !spenOnly) {
            requestUnbufferedDispatch(e)
            val button = pen && (e.buttonState and MotionEvent.BUTTON_STYLUS_PRIMARY) != 0
            val eraserEnd = e.getToolType(0) == MotionEvent.TOOL_TYPE_ERASER
            when {
                customGridEdit -> {
                    mode = M_GUIDE
                    val p = toDoc(e.x, e.y)
                    guideSX = p[0]; guideSY = p[1]; guideEX = p[0]; guideEY = p[1]
                }
                eyedropperArmed || (button && stylusButtonAction == "eyedropper") -> {
                    mode = M_TAP; tapIsPick = true; pickAt(e.x, e.y)
                }
                tool == Tool.FILL && !eraserEnd && !(button && stylusButtonAction == "eraser") -> {
                    mode = M_TAP; tapIsPick = false
                }
                else -> beginStroke(e, pen, eraserEnd || (button && stylusButtonAction == "eraser"))
            }
        } else {
            mode = M_PAN
            panId = e.getPointerId(0); panLastX = e.x; panLastY = e.y
        }
    }

    private fun onPointerDown(e: MotionEvent) {
        maxPointers = max(maxPointers, e.pointerCount)
        if (isPen(e, e.actionIndex)) return
        when (mode) {
            M_DRAW -> {
                if (!strokeIsFinger) return // pen is drawing: ignore the palm
                if (e.eventTime - strokeStart < 350 && strokeDist < context.dp(48)) cancelStroke() else endStroke()
                mode = M_GESTURE; startGesture(e, -1)
            }
            M_TAP -> { picking = false; mode = M_GESTURE; startGesture(e, -1) }
            M_GUIDE -> { mode = M_GESTURE; startGesture(e, -1) }
            M_IGNORE -> {}
            else -> { mode = M_GESTURE; startGesture(e, -1) }
        }
    }

    private fun onMove(e: MotionEvent) {
        when (mode) {
            M_DRAW -> moveStroke(e)
            M_GESTURE -> moveGesture(e)
            M_PAN -> {
                val i = e.findPointerIndex(panId)
                if (i < 0) return
                val x = e.getX(i); val y = e.getY(i)
                if (hypot(x - downX, y - downY) > context.dp(6)) gestureMoved = true
                viewM.postTranslate(x - panLastX, y - panLastY)
                panLastX = x; panLastY = y
                changed()
            }
            M_TAP -> if (tapIsPick) pickAt(e.x, e.y)
            M_GUIDE -> { val p = toDoc(e.x, e.y); guideEX = p[0]; guideEY = p[1]; invalidate() }
        }
    }

    private fun onUp(e: MotionEvent) {
        when (mode) {
            M_GUIDE -> {
                val d = doc
                if (d != null && hypot(guideEX - guideSX, guideEY - guideSY) * currentScale() > context.dp(12)) {
                    guides.custom.add(floatArrayOf(guideSX / d.width, guideSY / d.height, guideEX / d.width, guideEY / d.height))
                    listener?.onGuidesChanged()
                }
            }
            M_DRAW -> { moveStroke(e); endStroke() }
            M_GESTURE -> {
                val dt = e.eventTime - gestureStart
                if (!gestureMoved && dt < 400) {
                    if (maxPointers == 2 && twoFingerUndo) listener?.onUndoGesture()
                    else if (maxPointers >= 3 && threeFingerRedo) listener?.onRedoGesture()
                }
            }
            M_TAP -> {
                if (tapIsPick) { picking = false; eyedropperArmed = false }
                else if (hypot(e.x - downX, e.y - downY) < context.dp(14)) {
                    val p = toDoc(e.x, e.y)
                    listener?.onFillAt(p[0].toInt(), p[1].toInt())
                }
            }
        }
        mode = M_NONE
        maxPointers = 0
        invalidate()
    }

    private fun pickAt(x: Float, y: Float) {
        val d = doc ?: return
        val p = toDoc(x, y)
        if (p[0] < 0 || p[1] < 0 || p[0] >= d.width || p[1] >= d.height) return
        val c = Renderer.sampleColor(d, p[0], p[1])
        if ((c ushr 24) == 0) return
        pickColor = c or 0xFF000000.toInt()
        pickX = x; pickY = y; picking = true
        listener?.onColorPicked(pickColor)
        invalidate()
    }

    // ------------------------------------------------------------ strokes

    private fun pressure(e: MotionEvent, i: Int, h: Int = -1): Float {
        if (strokeIsFinger) return 0.75f
        val p = if (h < 0) e.getPressure(i) else e.getHistoricalPressure(i, h)
        return p.coerceIn(0.02f, 1f)
    }

    private fun tilt(e: MotionEvent, i: Int, h: Int = -1): Float =
        if (strokeIsFinger) 0f else if (h < 0) e.getAxisValue(MotionEvent.AXIS_TILT, i) else e.getHistoricalAxisValue(MotionEvent.AXIS_TILT, i, h)

    private fun orient(e: MotionEvent, i: Int, h: Int = -1): Float =
        if (strokeIsFinger) 0f else if (h < 0) e.getAxisValue(MotionEvent.AXIS_ORIENTATION, i) else e.getHistoricalAxisValue(MotionEvent.AXIS_ORIENTATION, i, h)

    private fun beginStroke(e: MotionEvent, pen: Boolean, eraser: Boolean) {
        val d = doc ?: return
        val layer = d.active
        if (layer.locked || !layer.visible) { mode = M_IGNORE; listener?.onLayerBlocked(); return }
        if (tool == Tool.LIQUIFY && !eraser) {
            strokeIsFinger = !pen
            strokeStart = e.eventTime; strokeDist = 0f
            drawId = e.getPointerId(0)
            lastSX = e.x; lastSY = e.y
            val l = LiquifyEngine(d, layer, liquifyMode, liquifySize, liquifyStrength)
            liq = l
            mode = M_DRAW
            val p0 = toDoc(e.x, e.y)
            l.begin(p0[0], p0[1], pressure(e, 0))
            invalidate()
            return
        }
        val kind = when {
            eraser || tool == Tool.ERASER -> ToolKind.ERASE
            tool == Tool.SMUDGE -> ToolKind.SMUDGE
            else -> ToolKind.PAINT
        }
        val brush = listener?.brushFor(kind) ?: return
        strokeIsFinger = !pen
        strokeStart = e.eventTime
        strokeDist = 0f
        drawId = e.getPointerId(0)
        lastSX = e.x; lastSY = e.y
        val s = StrokeEngine(d, layer, brush, kind, color, gamma, symmetry)
        stroke = s
        strokeKind = kind
        snapped = false
        mode = M_DRAW
        val p = toDoc(e.x, e.y)
        qn = 0; qp = 0f
        assistOn = guides.assist && guides.type != GridType.NONE
        assistDir = null
        assistSX = p[0]; assistSY = p[1]
        record(p[0], p[1], pressure(e, 0))
        s.begin(p[0], p[1], pressure(e, 0), tilt(e, 0), orient(e, 0))
        anchorX = e.x; anchorY = e.y
        armHold()
        invalidate()
    }

    private fun moveStroke(e: MotionEvent) {
        val lq = liq
        if (lq != null) {
            val i = e.findPointerIndex(drawId)
            if (i < 0) return
            for (h in 0 until e.historySize) {
                val p = toDoc(e.getHistoricalX(i, h), e.getHistoricalY(i, h))
                lq.add(p[0], p[1], pressure(e, i, h))
            }
            val p = toDoc(e.getX(i), e.getY(i))
            lq.add(p[0], p[1], pressure(e, i))
            invalidate()
            return
        }
        val s = stroke ?: return
        if (snapped) return
        val i = e.findPointerIndex(drawId)
        if (i < 0) return
        for (h in 0 until e.historySize) {
            val x = e.getHistoricalX(i, h); val y = e.getHistoricalY(i, h)
            strokeDist += hypot(x - lastSX, y - lastSY); lastSX = x; lastSY = y
            val p = toDoc(x, y)
            if (!assisted(p)) continue
            record(p[0], p[1], pressure(e, i, h))
            s.add(p[0], p[1], pressure(e, i, h), tilt(e, i, h), orient(e, i, h))
        }
        val x = e.getX(i); val y = e.getY(i)
        strokeDist += hypot(x - lastSX, y - lastSY); lastSX = x; lastSY = y
        val p = toDoc(x, y)
        if (assisted(p)) {
            record(p[0], p[1], pressure(e, i))
            s.add(p[0], p[1], pressure(e, i), tilt(e, i), orient(e, i))
        }
        if (hypot(x - anchorX, y - anchorY) > context.dp(6)) { anchorX = x; anchorY = y; armHold() }
        invalidate()
    }

    /** Drawing assist: once the direction is clear, keeps the point on a straight grid line. Returns false while undecided. */
    private fun assisted(p: FloatArray): Boolean {
        if (!assistOn) return true
        val d = doc ?: return true
        var dir = assistDir
        if (dir == null) {
            val mx = p[0] - assistSX; val my = p[1] - assistSY
            if (hypot(mx, my) * currentScale() < context.dp(10)) return false
            dir = guides.pick(guides.directions(assistSX, assistSY, d.width.toFloat(), d.height.toFloat()), mx, my) ?: run { assistOn = false; return true }
            assistDir = dir
        }
        val ux = kotlin.math.cos(dir); val uy = kotlin.math.sin(dir)
        val t = (p[0] - assistSX) * ux + (p[1] - assistSY) * uy
        p[0] = assistSX + ux * t; p[1] = assistSY + uy * t
        return true
    }

    private fun record(x: Float, y: Float, p: Float) {
        if (qn >= qx.size) { qx = qx.copyOf(qx.size * 2); qy = qy.copyOf(qy.size * 2) }
        qx[qn] = x; qy[qn] = y; qn++; qp += p
    }

    private fun armHold() {
        removeCallbacks(holdCheck)
        if (quickShape && !assistOn && strokeKind != ToolKind.SMUDGE) postDelayed(holdCheck, 550)
    }

    private fun tryQuickShape() {
        if (mode != M_DRAW || snapped || !quickShape) return
        val d = doc ?: return
        val s = stroke ?: return
        val res = try { QuickShape.detect(qx, qy, qn) } catch (e: Throwable) { null } ?: return
        val b = listener?.brushFor(strokeKind)?.copy() ?: return
        b.stabilizer = 0f; b.taper = 0f; b.scatter = 0f
        s.end()
        if (s.touched) s.edit.swap(d)
        val pr = (qp / max(1, qn)).coerceIn(0.05f, 1f)
        val ns = StrokeEngine(d, d.active, b, strokeKind, color, gamma, symmetry)
        val pts = res.points
        ns.begin(pts[0], pts[1], pr, 0f, 0f)
        var k = 2
        while (k + 1 < pts.size) { ns.add(pts[k], pts[k + 1], pr, 0f, 0f); k += 2 }
        stroke = ns
        snapped = true
        performHapticFeedback(android.view.HapticFeedbackConstants.LONG_PRESS)
        listener?.onShapeSnapped(res.isLine, res.isCircle)
        invalidate()
    }

    private fun endStroke() {
        removeCallbacks(holdCheck)
        val lq = liq
        if (lq != null) {
            liq = null
            lq.end()
            if (lq.touched) { doc?.undo?.push(lq.edit); listener?.onStrokeCommitted() }
            invalidate()
            return
        }
        snapped = false
        val s = stroke ?: return
        stroke = null
        s.end()
        if (s.touched) {
            doc?.undo?.push(s.edit)
            listener?.onStrokeCommitted()
        }
        invalidate()
    }

    private fun cancelStroke() {
        removeCallbacks(holdCheck)
        snapped = false
        val lq = liq
        if (lq != null) {
            liq = null
            val d0 = doc
            if (lq.touched && d0 != null) lq.edit.swap(d0)
            invalidate()
            return
        }
        val s = stroke ?: return
        stroke = null
        s.end()
        val d = doc
        if (s.touched && d != null) s.edit.swap(d)
        invalidate()
    }

    // ------------------------------------------------------------ gestures

    private fun startGesture(e: MotionEvent, exclude: Int) {
        val ids = (0 until e.pointerCount).filter { it != exclude && !isPen(e, it) }
        startM.set(viewM)
        if (ids.size >= 2) {
            gTwo = true
            val a = ids[0]; val b = ids[1]
            gIdA = e.getPointerId(a); gIdB = e.getPointerId(b)
            gStartCx = (e.getX(a) + e.getX(b)) / 2f; gStartCy = (e.getY(a) + e.getY(b)) / 2f
            gStartDist = max(1f, hypot(e.getX(a) - e.getX(b), e.getY(a) - e.getY(b)))
            gStartAngle = atan2(e.getY(b) - e.getY(a), e.getX(b) - e.getX(a))
        } else {
            gTwo = false
            if (ids.isNotEmpty()) { panId = e.getPointerId(ids[0]); panLastX = e.getX(ids[0]); panLastY = e.getY(ids[0]) }
        }
    }

    private fun moveGesture(e: MotionEvent) {
        if (!gTwo) {
            val i = e.findPointerIndex(panId)
            if (i < 0) return
            viewM.postTranslate(e.getX(i) - panLastX, e.getY(i) - panLastY)
            panLastX = e.getX(i); panLastY = e.getY(i)
            changed()
            return
        }
        val a = e.findPointerIndex(gIdA); val b = e.findPointerIndex(gIdB)
        if (a < 0 || b < 0) return
        val cx = (e.getX(a) + e.getX(b)) / 2f; val cy = (e.getY(a) + e.getY(b)) / 2f
        val dist = max(1f, hypot(e.getX(a) - e.getX(b), e.getY(a) - e.getY(b)))
        val angle = atan2(e.getY(b) - e.getY(a), e.getX(b) - e.getX(a))
        var scale = dist / gStartDist
        var rot = Math.toDegrees((angle - gStartAngle).toDouble()).toFloat()
        if (abs(scale - 1f) > 0.05f || abs(rot) > 4f || hypot(cx - gStartCx, cy - gStartCy) > context.dp(10)) gestureMoved = true
        val base = scaleOf(startM)
        val target = (base * scale).coerceIn(0.02f, 64f)
        scale = target / base
        val cur = rotationOf(startM) + (if (flipped) -rot else rot)
        val snap = (cur / 90f).roundToInt() * 90f
        if (abs(cur - snap) < 5f) rot += if (flipped) -(snap - cur) else (snap - cur)
        viewM.set(startM)
        viewM.postTranslate(-gStartCx, -gStartCy)
        viewM.postScale(scale, scale)
        viewM.postRotate(rot)
        viewM.postTranslate(cx, cy)
        changed()
    }
}
