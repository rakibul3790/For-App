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
import android.view.HapticFeedbackConstants
import android.view.MotionEvent
import android.view.View
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt
import kotlin.math.sin

/**
 * The drawing surface. Handles pen input, finger gestures (pan / pinch-zoom / rotate,
 * configurable two- / three-finger taps and a long-press that opens the Quick pie
 * menu), the eyedropper and fill taps, and draws the paper, layers and guides
 * through a view matrix.
 */
@SuppressLint("ViewConstructor")
class CanvasView(ctx: Context) : View(ctx) {
    interface Listener {
        fun brushFor(tool: ToolKind): Brush
        fun onStrokeCommitted()
        fun onTouchBegan()
        fun onColorPicked(color: Int)
        fun onFillAt(x: Int, y: Int)
        /** v8 step 4 — a tap with the Text tool: empty canvas = new text here,
         *  existing text = edit it (the activity hit-tests first). */
        fun onTextTap(x: Float, y: Float)
        fun onViewChanged()
        fun onUndoGesture()
        fun onRedoGesture()
        /** v8 step 7 — a finger gesture (or the long-press) asked for an action
         *  that is not Undo/Redo: an action id (a QuickAction id). */
        fun onGestureAction(action: String)
        /** v8 step 7 — a finger held still on the canvas: open the Quick pie
         *  menu at the touch point (view px). */
        fun onQuickMenuRequested(x: Float, y: Float)
        fun onStylusSeen()
        fun onLayerBlocked()
        fun onError(where: String, e: Throwable)
        /** v8 step 10 — a vanishing-point drag finished: the points moved, save them. */
        fun onVpChanged()
        fun onShapeSnapped(kind: QuickShape.Kind)
        fun onGuidesChanged()
        fun onSelectionChanged(active: Boolean)
        fun onSoundStart(brush: Brush, kind: ToolKind)
        fun onSoundSpeed(pxPerSec: Float)
        fun onSoundStop()
        fun onNothingSelected()
    }

    enum class Tool { BRUSH, SMUDGE, ERASER, FILL, LIQUIFY, SELECT, SHAPE, TEXT }

    companion object {
        private const val M_NONE = 0
        private const val M_DRAW = 1
        private const val M_GESTURE = 2
        private const val M_PAN = 3
        private const val M_TAP = 4
        private const val M_IGNORE = 5
        private const val M_GUIDE = 6
        private const val M_LASSO = 7
        private const val M_XFORM = 8
        private const val M_SHAPE = 9
        /** v8 step 4 — Text tool: waiting for the tap to land (new / edit text). */
        private const val M_TEXT_TAP = 10
        /** v8 step 4 — Text tool: dragging an existing text layer to move it. */
        private const val M_TEXT_DRAG = 11
        /** v8 step 7 — the Quick pie menu is open: the touch stream that opened
         *  it is forwarded to the pie (drag to pick, release to select). */
        private const val M_QUICK = 12
        /** v8 step 10 — dragging a perspective grid's vanishing-point handle. */
        private const val M_VP = 13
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
    /** v8 step 7 — configurable finger gestures: action ids ("NONE", "QUICK"
     *  or a QuickAction id). Two-finger tap defaults to Undo, three-finger
     *  tap to Redo, long-press on the canvas to the Quick pie menu. */
    var twoFingerAction = "UNDO"
    var threeFingerAction = "REDO"
    var longPressAction = "QUICK"
    /** v8 step 7 — while the pie is open, the touch stream that opened it is
     *  forwarded here (the pie view cannot receive it itself: the stream
     *  belongs to the view that got ACTION_DOWN). Set by the activity when
     *  the pie opens, cleared when it closes. */
    var quickPieForwarder: ((MotionEvent) -> Boolean)? = null
    var eyedropperArmed = false
    var quickShape = true
    var selectMode = SelectMode.LASSO
    var shapeType = ShapeType.RECT
    var shapeFill = false
    var shapeOutline = true
    /** Keep shapes regular: they grow evenly on every side. */
    var shapeUniform = true
    var customShape: android.graphics.Bitmap? = null
    /** outline, crosshair, dot, outline_cross, system, none */
    var pointerStyle = "outline"
    var pointerToolIcon = true
    var floating: FloatingSelection? = null
        private set
    /** v8 step 6 — selection feather in px for the next selection (from prefs). */
    var selFeather = 0
    /** v8 step 6 — warp mode: dragging a corner of the floating selection moves
     *  that corner alone (perspective warp) instead of move/scale/rotate. */
    var warpMode = false
        private set
    /** v8 step 6 — skew of the floating selection, -1..1 each way (Select panel). */
    var skewX = 0f
        private set
    var skewY = 0f
        private set
    /** v8 step 6 — the matrix a skew is applied on top of; reset whenever a new
     *  floating selection appears, it is committed/cancelled, or a warp drag
     *  starts, so a skew always starts from the current placement. */
    private var skewAnchor: Matrix? = null
    private fun resetSkewAnchor() { skewAnchor = null }
    private fun clearSkew() { skewAnchor = null; skewX = 0f; skewY = 0f }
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
    /** v8 step 5 — true while the current stroke paints the active layer's mask. */
    private var strokeMask = false
    private var strokeMaskWhite = false
    private var snapped = false
    private var qx = FloatArray(512)
    private var qy = FloatArray(512)
    private var qn = 0
    private var qp = 0f
    private var anchorX = 0f
    private var anchorY = 0f
    private val holdCheck = Runnable { tryQuickShape() }
    /** v8 step 7 — long-press on the canvas (finger, S Pen Only on): hold still
     *  ~450 ms and the Quick pie menu opens instead of panning. Fires once,
     *  only if the finger has not moved or lifted; any move cancels it. */
    private val longPressCheck = Runnable { fireLongPress() }
    private val lasso = android.graphics.Path()
    private var lassoN = 0
    private var selSX = 0f
    private var selSY = 0f
    private var selEX = 0f
    private var selEY = 0f
    private var xKind = 0
    private val xStart = Matrix()
    /** v8 step 6 — the warp corners when a warp drag started, so scale/rotate
     *  always work from the drag start instead of compounding each move. */
    private val xWarpStart = FloatArray(8)
    private var xCx = 0f
    private var xCy = 0f
    private var xDocX = 0f
    private var xDocY = 0f
    private var xAngle = 0f
    private var xDist = 1f
    private val floatPaint = Paint(Paint.FILTER_BITMAP_FLAG or Paint.ANTI_ALIAS_FLAG)
    private val selPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE; color = C.ACCENT
        pathEffect = DashPathEffect(floatArrayOf(16f, 10f), 0f)
    }
    private val handlePaint = Paint(Paint.ANTI_ALIAS_FLAG)
    private var assistOn = false
    private var assistDir: Float? = null
    private var assistSX = 0f
    private var assistSY = 0f
    private var guideSX = 0f
    private var guideSY = 0f
    private var guideEX = 0f
    private var guideEY = 0f
    /** v8 step 10 — which vanishing point is being dragged (0 = VP1, 1 = VP2,
     *  2 = VP3), or -1 when none. */
    private var vpDrag = -1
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

    /** v8 step 4 — the text layer being dragged, its pre-drag data (for undo /
     *  cancel), and the last drag point in doc px. */
    private var textDragLayer: Layer? = null
    private var textDragStart: TextData? = null
    private var textDragDX = 0f
    private var textDragDY = 0f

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
        drawFailures = 0
        if (width > 0) { fitToScreen(); fitted = true }
        invalidate()
    }

    override fun onSizeChanged(w: Int, h: Int, oldw: Int, oldh: Int) {
        super.onSizeChanged(w, h, oldw, oldh)
        if (doc == null) return
        // A rotation flips the window's shape (portrait <-> landscape): the paper was
        // fitted to the old shape, so fit it again — this was the main cause of the
        // canvas sitting unaligned/clipped after rotating. Ordinary size changes that
        // do not flip the orientation keep the user's zoom and pan.
        if (oldw > 0 && oldh > 0 && (w > h) != (oldw > oldh)) fitted = false
        if (!fitted) { fitToScreen(); fitted = true }
    }

    // ------------------------------------------------------------ view matrix

    /** While a worker thread rewrites layer tiles (adjustments), the UI must not draw them:
     *  concurrent read + write of the same Bitmap is not thread-safe. */
    @Volatile var drawSuspended = false

    /** Shared scratch for matrix reads: currentScale()/scaleOf()/rotationOf() used to allocate
     *  a fresh FloatArray(9) on every call, several times per frame. UI thread only. */
    private val mVals = FloatArray(9)

    fun currentScale(): Float {
        viewM.getValues(mVals)
        return hypot(mVals[Matrix.MSCALE_X], mVals[Matrix.MSKEW_Y])
    }

    private fun scaleOf(m: Matrix): Float {
        m.getValues(mVals)
        return hypot(mVals[Matrix.MSCALE_X], mVals[Matrix.MSKEW_Y])
    }

    private fun rotationOf(m: Matrix): Float {
        m.getValues(mVals)
        return Math.toDegrees(atan2(mVals[Matrix.MSKEW_Y].toDouble(), mVals[Matrix.MSCALE_X].toDouble())).toFloat()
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

    /** v8 step 2 — current canvas rotation in degrees (-180..180], from atan2. */
    fun currentRotation(): Float = rotationOf(viewM)

    /** v8 step 2 — set the zoom to an absolute scale, clamped to the same
     *  range the pinch gesture allows (0.02x–64x). */
    fun setZoom(scale: Float) {
        val target = scale.coerceIn(0.02f, 64f)
        val f = target / currentScale()
        viewM.postScale(f, f, width / 2f, height / 2f)
        changed()
    }

    /** v8 step 2 — set the canvas rotation to an absolute angle in degrees.
     *  The 90° snap still applies to the two-finger rotate gesture only.
     *  Named setCanvasRotation (not setRotation): View already has a
     *  setRotation() for the view itself, and hiding it would need an
     *  override with different semantics. */
    fun setCanvasRotation(degrees: Float) {
        val r = rotationOf(viewM)
        viewM.postRotate(degrees - r, width / 2f, height / 2f)
        changed()
    }

    /** v8 step 7 — the part of the document currently visible, in doc px
     *  (for the minimap's viewport rectangle). */
    fun viewportDocRect(): RectF {
        val d = doc ?: return RectF()
        val r = RectF(0f, 0f, width.toFloat(), height.toFloat())
        inv.mapRect(r)
        r.intersect(0f, 0f, d.width.toFloat(), d.height.toFloat())
        return r
    }

    /** v8 step 7 — pan so the given doc point sits in the middle of the view
     *  (minimap drag / tap). No clamping: like an ordinary pan, the paper
     *  may be pushed partly off-screen. */
    fun centerOnDocPoint(docX: Float, docY: Float) {
        val p = floatArrayOf(docX, docY)
        viewM.mapPoints(p)
        viewM.postTranslate(width / 2f - p[0], height / 2f - p[1])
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

    /** Consecutive draw failures. One transient failure used to blank the canvas forever
     *  (drawFailed was never reset); now it retries once a second after 3 in a row. */
    private var drawFailures = 0
    private val retryDraw = Runnable { drawFailures = 0; invalidate() }

    override fun onDraw(c: Canvas) {
        if (drawFailures >= 3) {
            c.drawColor(C.CANVAS_BG)
            removeCallbacks(retryDraw); postDelayed(retryDraw, 1000)
            return
        }
        try {
            drawContent(c)
            drawFailures = 0
        } catch (e: Throwable) {
            drawFailures++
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
        if (!vis.isEmpty && !drawSuspended) Renderer.drawLayers(c, d, vis, currentScale() < 1.5f)
        floating?.let { fs -> c.save(); c.concat(fs.effM()); c.drawBitmap(fs.bmp, 0f, 0f, floatPaint); c.restore() }
        drawGuides(c, d)
        drawSelectionTools(c, s0)
        // v8 step 4 — with the Text tool active, every text layer gets a dashed
        // outline so the user can see what is tappable / draggable.
        if (tool == Tool.TEXT) drawTextOutlines(c, s0)
        c.restore()
        c.restore()

        drawFloatingFrame(c)
        if (symmetry) {
            val a = floatArrayOf(dw / 2f, 0f, dw / 2f, dh)
            viewM.mapPoints(a)
            axisPaint.strokeWidth = context.dp(1.5f).toFloat()
            c.drawLine(a[0], a[1], a[2], a[3], axisPaint)
        }
        val sc = currentScale()
        if (hovering && mode != M_DRAW && pointerStyle != "none" && pointerStyle != "system") drawPointer(c, sc)
        else if (hovering && mode != M_DRAW && pointerToolIcon && pointerStyle == "system") drawPointer(c, sc)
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

    /** End point of the shape being drawn; square when shapes are kept regular. */
    private fun shapeEnd(): FloatArray {
        if (!shapeUniform || shapeType == ShapeType.LINE) return floatArrayOf(selEX, selEY)
        val dx = selEX - selSX; val dy = selEY - selSY
        var w = abs(dx); var h = abs(dy)
        if (shapeType == ShapeType.CUSTOM) {
            val cs = customShape
            if (cs != null) { val ar = cs.width.toFloat() / cs.height; if (w / max(1f, h) > ar) h = w / ar else w = h * ar }
        } else { val m = max(w, h); w = m; h = m }
        return floatArrayOf(selSX + if (dx < 0) -w else w, selSY + if (dy < 0) -h else h)
    }

    private fun drawCustomShape(c: Canvas, ex: Float, ey: Float, p: Paint?) {
        val cs = customShape ?: return
        val r = RectF(min(selSX, ex), min(selSY, ey), max(selSX, ex), max(selSY, ey))
        c.drawBitmap(cs, null, r, p)
    }

    /** Lasso / rectangle / shape previews, drawn in canvas coordinates. */
    private fun drawSelectionTools(c: Canvas, sc: Float) {
        selPaint.strokeWidth = context.dp(1.6f) / sc
        selPaint.pathEffect = DashPathEffect(floatArrayOf(context.dp(6) / sc, context.dp(4) / sc), 0f)
        when (mode) {
            M_LASSO -> if (selectMode == SelectMode.RECT) c.drawRect(min(selSX, selEX), min(selSY, selEY), max(selSX, selEX), max(selSY, selEY), selPaint)
                else c.drawPath(lasso, selPaint)
            M_SHAPE -> {
                val se = shapeEnd()
                if (shapeType == ShapeType.CUSTOM) {
                    drawCustomShape(c, se[0], se[1], Paint(Paint.FILTER_BITMAP_FLAG).apply { alpha = 170 })
                    return
                }
                val pts = ShapeGen.points(shapeType, selSX, selSY, se[0], se[1])
                val path = ShapeGen.path(pts)
                if (shapeFill && ShapeGen.isClosed(shapeType)) {
                    handlePaint.style = Paint.Style.FILL; handlePaint.color = color; handlePaint.alpha = 140
                    c.drawPath(path, handlePaint)
                }
                if (shapeOutline || !ShapeGen.isClosed(shapeType)) {
                    handlePaint.style = Paint.Style.STROKE; handlePaint.color = color; handlePaint.alpha = 220
                    handlePaint.strokeWidth = max(1f / sc, (listener?.brushFor(ToolKind.PAINT)?.size ?: 4f) * 0.8f)
                    handlePaint.strokeJoin = Paint.Join.ROUND; handlePaint.strokeCap = Paint.Cap.ROUND
                    c.drawPath(path, handlePaint)
                }
            }
        }
    }

    /** v8 step 4 — dashed outlines around every visible text layer, drawn in
     *  canvas coordinates while the Text tool is active. */
    private fun drawTextOutlines(c: Canvas, sc: Float) {
        val d = doc ?: return
        selPaint.strokeWidth = context.dp(1.6f) / sc
        selPaint.pathEffect = DashPathEffect(floatArrayOf(context.dp(6) / sc, context.dp(4) / sc), 0f)
        for (l in d.layers) {
            val t = l.text ?: continue
            if (!l.visible || !d.shownInGroup(l)) continue
            c.drawRect(TextRender.bounds(t), selPaint)
        }
    }

    private fun floatScreenCorners(): FloatArray? {
        val fs = floating ?: return null
        val pts = floatArrayOf(0f, 0f, fs.w, 0f, fs.w, fs.h, 0f, fs.h)
        fs.effM().mapPoints(pts)
        viewM.mapPoints(pts)
        return pts
    }

    private fun rotateHandle(p: FloatArray): FloatArray {
        val mx = (p[0] + p[2]) / 2; val my = (p[1] + p[3]) / 2
        val cx = (p[0] + p[4]) / 2; val cy = (p[1] + p[5]) / 2
        val dx = mx - cx; val dy = my - cy
        val l = max(1f, hypot(dx, dy))
        val off = context.dp(34).toFloat()
        return floatArrayOf(mx + dx / l * off, my + dy / l * off, mx, my)
    }

    private fun drawFloatingFrame(c: Canvas) {
        val p = floatScreenCorners() ?: return
        selPaint.strokeWidth = context.dp(1.6f).toFloat()
        selPaint.pathEffect = DashPathEffect(floatArrayOf(context.dp(6).toFloat(), context.dp(4).toFloat()), 0f)
        val path = android.graphics.Path()
        path.moveTo(p[0], p[1]); path.lineTo(p[2], p[3]); path.lineTo(p[4], p[5]); path.lineTo(p[6], p[7]); path.close()
        c.drawPath(path, selPaint)
        if (warpMode) {
            // Warp: the four corners are the handles, filled accent so they read
            // as draggable; no rotate handle while warping.
            val hr = context.dp(9).toFloat()
            for (i in 0 until 4) {
                handlePaint.style = Paint.Style.FILL; handlePaint.color = C.ACCENT; handlePaint.alpha = 255
                handlePaint.setShadowLayer(4f, 0f, 1f, 0x40000000)
                c.drawCircle(p[i * 2], p[i * 2 + 1], hr, handlePaint)
                handlePaint.clearShadowLayer()
                handlePaint.style = Paint.Style.STROKE; handlePaint.color = 0xFFFFFFFF.toInt()
                c.drawCircle(p[i * 2], p[i * 2 + 1], hr, handlePaint)
            }
            return
        }
        val rh = rotateHandle(p)
        handlePaint.style = Paint.Style.STROKE; handlePaint.color = C.ACCENT; handlePaint.alpha = 255; handlePaint.strokeWidth = context.dp(1.5f).toFloat()
        c.drawLine(rh[2], rh[3], rh[0], rh[1], handlePaint)
        val hr = context.dp(9).toFloat()
        // Big handles are the rotate handle (index 0) and the scale corner (index 1). The old
        // test compared only the x-coordinate against the rotate handle's x, so any handle
        // sharing that x was drawn big.
        for ((idx, xy) in listOf(rh[0] to rh[1], p[4] to p[5], p[0] to p[1], p[2] to p[3], p[6] to p[7]).withIndex()) {
            val (x, y) = xy
            handlePaint.style = Paint.Style.FILL; handlePaint.color = 0xFFFFFFFF.toInt()
            handlePaint.setShadowLayer(4f, 0f, 1f, 0x40000000)
            c.drawCircle(x, y, if (idx < 2) hr else hr * 0.6f, handlePaint)
            handlePaint.clearShadowLayer()
            handlePaint.style = Paint.Style.STROKE; handlePaint.color = C.ACCENT
            c.drawCircle(x, y, if (idx < 2) hr else hr * 0.6f, handlePaint)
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

    override fun onResolvePointerIcon(event: MotionEvent, pointerIndex: Int): android.view.PointerIcon? =
        if (pointerStyle == "system") super.onResolvePointerIcon(event, pointerIndex)
        else android.view.PointerIcon.getSystemIcon(context, android.view.PointerIcon.TYPE_NULL)

    private fun toolIcon(): Icon = when {
        eyedropperArmed -> Icon.PICKER
        hoverEraser -> Icon.ERASER
        else -> when (tool) {
            Tool.BRUSH -> Icon.BRUSH; Tool.SMUDGE -> Icon.SMUDGE; Tool.ERASER -> Icon.ERASER; Tool.FILL -> Icon.FILL
            Tool.LIQUIFY -> Icon.LIQUIFY; Tool.SELECT -> Icon.SELECT; Tool.SHAPE -> Icon.SHAPE; Tool.TEXT -> Icon.TEXT
        }
    }
    private val pointerIconCache = HashMap<Icon, IconDrawable>()

    private fun drawPointer(c: Canvas, sc: Float) {
        val b = listener?.brushFor(if (hoverEraser || tool == Tool.ERASER) ToolKind.ERASE else if (tool == Tool.SMUDGE) ToolKind.SMUDGE else ToolKind.PAINT)
        val r = when (tool) {
            Tool.LIQUIFY -> liquifySize * sc
            Tool.BRUSH, Tool.SMUDGE, Tool.ERASER -> (b?.size ?: 4f) / 2f * sc
            else -> 0f
        }.coerceAtLeast(2f)
        val showOutline = r > 2f && (pointerStyle == "outline" || pointerStyle == "outline_cross")
        if (showOutline) {
            ringPaint.strokeWidth = 3f; ringPaint.color = 0x88000000.toInt()
            c.drawCircle(hoverX, hoverY, r, ringPaint)
            ringPaint.strokeWidth = 1.3f; ringPaint.color = 0xEEFFFFFF.toInt()
            c.drawCircle(hoverX, hoverY, r, ringPaint)
        }
        val arm = context.dp(7).toFloat()
        if (pointerStyle == "crosshair" || pointerStyle == "outline_cross") {
            ringPaint.strokeWidth = 3f; ringPaint.color = 0x88000000.toInt()
            c.drawLine(hoverX - arm, hoverY, hoverX + arm, hoverY, ringPaint); c.drawLine(hoverX, hoverY - arm, hoverX, hoverY + arm, ringPaint)
            ringPaint.strokeWidth = 1.3f; ringPaint.color = 0xFFFFFFFF.toInt()
            c.drawLine(hoverX - arm, hoverY, hoverX + arm, hoverY, ringPaint); c.drawLine(hoverX, hoverY - arm, hoverX, hoverY + arm, ringPaint)
        }
        if (pointerStyle == "dot" || (r <= 2f && pointerStyle == "outline")) {
            handlePaint.style = Paint.Style.FILL; handlePaint.color = 0xFFFFFFFF.toInt(); handlePaint.alpha = 255
            c.drawCircle(hoverX, hoverY, context.dp(3.5f).toFloat(), handlePaint)
            handlePaint.color = color
            c.drawCircle(hoverX, hoverY, context.dp(2.2f).toFloat(), handlePaint)
        }
        if (pointerToolIcon) {
            val ic = pointerIconCache.getOrPut(toolIcon()) { IconDrawable(toolIcon(), C.TEXT) }
            val s2 = context.dp(18); val off = max(r, context.dp(6).toFloat()) * 0.72f
            val x = (hoverX + off).toInt(); val y = (hoverY + off).toInt()
            handlePaint.style = Paint.Style.FILL; handlePaint.color = 0xF2FFFFFF.toInt()
            handlePaint.setShadowLayer(4f, 0f, 1f, 0x40000000)
            c.drawCircle(x + s2 / 2f + 2, y + s2 / 2f + 2, s2 * 0.75f, handlePaint)
            handlePaint.clearShadowLayer()
            ic.setBounds(x + 2, y + 2, x + 2 + s2, y + 2 + s2)
            ic.draw(c)
        }
    }

    /** v8 step 1 — dirty-rect invalidation for strokes: redraw only the strip the
     *  stroke just touched instead of the whole view on every motion event.
     *  onDraw's canvas is clipped to the dirty rect, so everything outside it
     *  is skipped. The radius is the brush size in doc px mapped to view px,
     *  with room for scatter/taper; endStroke() still does a full invalidate,
     *  so a missed pixel can never linger. Pan/zoom/lasso/shape keep the full
     *  invalidate — the whole view genuinely changes there. */
    private var strokeRadiusDoc = 0f
    private val dirtyRect = RectF()

    private fun invalidateStrokeRegion(x0: Float, y0: Float, x1: Float, y1: Float) {
        val r = strokeRadiusDoc * currentScale() + context.dp(16).toFloat()
        dirtyRect.set(min(x0, x1) - r, min(y0, y1) - r, max(x0, x1) + r, max(y0, y1) + r)
        invalidate(dirtyRect.left.toInt(), dirtyRect.top.toInt(), dirtyRect.right.toInt() + 1, dirtyRect.bottom.toInt() + 1)
    }

    /** v8 step 1 — same idea for the stylus hover cursor: only the old and new
     *  cursor circles need redrawing, not the whole view. */
    private fun invalidateHoverRegion(oldX: Float, oldY: Float) {
        val sc = currentScale()
        val b = listener?.brushFor(if (hoverEraser || tool == Tool.ERASER) ToolKind.ERASE else if (tool == Tool.SMUDGE) ToolKind.SMUDGE else ToolKind.PAINT)
        val r = when (tool) {
            Tool.LIQUIFY -> liquifySize * sc
            Tool.BRUSH, Tool.SMUDGE, Tool.ERASER -> (b?.size ?: 4f) / 2f * sc
            else -> 0f
        }.coerceAtLeast(2f) + context.dp(32).toFloat()
        dirtyRect.set(min(oldX, hoverX) - r, min(oldY, hoverY) - r, max(oldX, hoverX) + r, max(oldY, hoverY) + r)
        invalidate(dirtyRect.left.toInt(), dirtyRect.top.toInt(), dirtyRect.right.toInt() + 1, dirtyRect.bottom.toInt() + 1)
    }

    override fun onHoverEvent(e: MotionEvent): Boolean {
        val tt = e.getToolType(0)
        if (tt == MotionEvent.TOOL_TYPE_STYLUS || tt == MotionEvent.TOOL_TYPE_ERASER) {
            listener?.onStylusSeen()
            when (e.actionMasked) {
                MotionEvent.ACTION_HOVER_ENTER, MotionEvent.ACTION_HOVER_MOVE -> {
                    val ox = if (hovering) hoverX else e.x
                    val oy = if (hovering) hoverY else e.y
                    hovering = true; hoverX = e.x; hoverY = e.y
                    hoverEraser = tt == MotionEvent.TOOL_TYPE_ERASER
                    invalidateHoverRegion(ox, oy)
                }
                MotionEvent.ACTION_HOVER_EXIT -> { hovering = false; invalidateHoverRegion(hoverX, hoverY) }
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
            // Roll the partial stroke back, exactly like cancelStroke(): the old code dropped
            // the engine but left its already-mutated tiles in place with no undo entry.
            val s = stroke; val lq = liq
            stroke = null; liq = null; mode = M_NONE; snapped = false
            removeCallbacks(holdCheck)
            listener?.onSoundStop()
            val d0 = doc
            if (d0 != null) {
                if (lq != null && lq.touched) lq.edit.swap(d0)
                else if (s != null && s.touched) s.edit.swap(d0)
            }
            listener?.onError("Touch / drawing", t)
            invalidate()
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
                removeCallbacks(longPressCheck)
                // v8 step 7 — a system cancel while the pie is open closes it:
                // the pie never gets the rest of the stream, so it would
                // otherwise stay open with no finger down.
                if (mode == M_QUICK) quickPieForwarder?.invoke(e)
                if (mode == M_DRAW) cancelStroke()
                // A system cancel mid-transform must revert it: moveXform() mutates the
                // floating matrix in place, and Done would otherwise commit a transform
                // the user never finished.
                if (mode == M_XFORM) revertXform()
                if (mode == M_LASSO) { lasso.reset(); lassoN = 0 }
                // v8 step 4 — a system cancel mid-drag puts the text back where it was.
                if (mode == M_TEXT_DRAG) {
                    textDragLayer?.let { l -> textDragStart?.let { s -> l.text = s; l.thumbDirty = true } }
                    textDragLayer = null; textDragStart = null
                }
                // v8 step 10 — a system cancel mid-drag drops the vanishing point:
                // it is only saved on release, so nothing persists.
                if (mode == M_VP) vpDrag = -1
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
        if (tool == Tool.SELECT && floating != null && !customGridEdit) {
            if (startTransform(e)) return
            commitSelection()
            mode = M_IGNORE
            return
        }
        // v8 step 10 — dragging a perspective grid's vanishing-point handle:
        // a touch landing on a handle (pen or finger) moves that point instead
        // of drawing or panning. The handles are drawn by Guides.draw.
        if (!customGridEdit && guides.type != GridType.NONE) {
            val d = doc
            val count = when (guides.type) {
                GridType.PERSPECTIVE_1 -> 1
                GridType.PERSPECTIVE_2 -> 2
                GridType.PERSPECTIVE_3 -> 3
                else -> 0
            }
            if (d != null && count > 0) {
                val p = toDoc(e.x, e.y)
                val grab = context.dp(28) / max(0.0001f, currentScale())
                var hit = -1
                var best = Float.MAX_VALUE
                for (i in 0 until count) {
                    val v = guides.vpPos(i, d.width.toFloat(), d.height.toFloat())
                    val dist = hypot(p[0] - v[0], p[1] - v[1])
                    if (dist < grab && dist < best) { best = dist; hit = i }
                }
                if (hit >= 0) { vpDrag = hit; mode = M_VP; invalidate(); return }
            }
        }
        if (pen || !spenOnly) {
            requestUnbufferedDispatch(e)
            if (!customGridEdit && (tool == Tool.SELECT || tool == Tool.SHAPE)) {
                val d = doc
                // v8 step 10 — an adjustment layer holds no pixels: nothing can
                // be selected, shaped or painted on it.
                if (d != null && (d.active.locked || !d.active.visible || !d.shownInGroup(d.active) || d.active.isAdjustment)) { mode = M_IGNORE; listener?.onLayerBlocked(); return }
                val p = toDoc(e.x, e.y)
                selSX = p[0]; selSY = p[1]; selEX = p[0]; selEY = p[1]
                if (tool == Tool.SHAPE) { mode = M_SHAPE; invalidate(); return }
                if (selectMode == SelectMode.MOVER) {
                    if (d != null) {
                        val fs = try { SelectionOps.wholeLayer(d, d.active, selFeather) } catch (t: Throwable) { null }
                        if (fs == null) { listener?.onNothingSelected(); mode = M_IGNORE; return }
                        floating = fs; clearSkew(); listener?.onSelectionChanged(true)
                        if (!startTransform(e)) { xKind = 0; beginXform(e) }
                    }
                    return
                }
                mode = M_LASSO
                lasso.reset(); lasso.moveTo(p[0], p[1]); lassoN = 1
                invalidate()
                return
            }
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
                    val dd = doc
                    // v8 step 3 — colouring mode: tapping the locked Line Art layer
                    // still fills — onFillAt redirects the fill to the colour layer.
                    if (dd != null && dd.colouringMode && dd.isLineArt(dd.active)) { mode = M_TAP; tapIsPick = false }
                    else if (dd != null && (dd.active.locked || !dd.active.visible || !dd.shownInGroup(dd.active) || dd.active.isAdjustment)) { mode = M_IGNORE; listener?.onLayerBlocked() }
                    else { mode = M_TAP; tapIsPick = false }
                }
                tool == Tool.TEXT && !eraserEnd && !(button && stylusButtonAction == "eraser") -> {
                    // v8 step 4 — Text tool: a tap on existing text drags it to move
                    // it; a tap on empty canvas opens the text dialog on release.
                    val dd = doc
                    val p = toDoc(e.x, e.y)
                    val hit = dd?.let { TextRender.hit(it, p[0], p[1]) }
                    if (dd != null && hit != null && hit.text != null && !hit.locked && hit.visible && dd.shownInGroup(hit)) {
                        textDragLayer = hit
                        textDragStart = hit.text!!.copy()
                        textDragDX = p[0]; textDragDY = p[1]
                        mode = M_TEXT_DRAG
                        invalidate()
                    } else {
                        mode = M_TEXT_TAP
                    }
                }
                else -> beginStroke(e, pen, eraserEnd || (button && stylusButtonAction == "eraser"))
            }
        } else {
            mode = M_PAN
            panId = e.getPointerId(0); panLastX = e.x; panLastY = e.y
            // v8 step 7 — arm the long-press: hold still ~450 ms and the Quick
            // pie menu (or the configured long-press action) fires instead of
            // panning. Any move past a small slop cancels it (onMove).
            if (longPressAction != GestureIds.NONE) {
                removeCallbacks(longPressCheck)
                postDelayed(longPressCheck, 450)
            }
        }
    }

    /** v8 step 7 — the long-press fired: the finger is still down and has not
     *  moved. Haptic, then open the pie (or run the configured action). With
     *  the pie the rest of this touch stream goes to it (mode M_QUICK); with
     *  any other action the finger stays a pan (mode M_PAN), so it can keep
     *  moving the canvas after the action ran. */
    private fun fireLongPress() {
        if (mode != M_PAN) return
        performHapticFeedback(HapticFeedbackConstants.LONG_PRESS)
        if (longPressAction == GestureIds.QUICK) {
            mode = M_QUICK
            listener?.onQuickMenuRequested(downX, downY)
        } else {
            // RECHECK 3 — a non-pie action used to switch to M_QUICK with no
            // pie open, so the finger could not pan for the rest of the
            // touch. Stay in M_PAN: the action has run once and the finger
            // keeps panning (the runnable already fired, so it cannot re-fire).
            dispatchGesture(longPressAction)
        }
    }

    /** v8 step 7 — run a configured gesture action: Undo / Redo go through
     *  the existing callbacks, anything else through onGestureAction. */
    private fun dispatchGesture(action: String) {
        when (action) {
            GestureIds.NONE -> {}
            "UNDO" -> listener?.onUndoGesture()
            "REDO" -> listener?.onRedoGesture()
            else -> listener?.onGestureAction(action)
        }
    }

    private fun onPointerDown(e: MotionEvent) {
        // v8 step 7 — a second finger cancels a pending long-press, and while
        // the pie is open extra fingers are ignored (the pie owns the choice).
        removeCallbacks(longPressCheck)
        if (mode == M_QUICK) return
        maxPointers = max(maxPointers, e.pointerCount)
        if (isPen(e, e.actionIndex)) return
        when (mode) {
            M_DRAW -> {
                if (!strokeIsFinger) return // pen is drawing: ignore the palm
                if (e.eventTime - strokeStart < 350 && strokeDist < context.dp(48)) cancelStroke() else endStroke()
                mode = M_GESTURE; startGesture(e, -1)
            }
            M_TAP -> { picking = false; mode = M_GESTURE; startGesture(e, -1) }
            M_GUIDE, M_LASSO, M_SHAPE, M_XFORM, M_TEXT_DRAG, M_TEXT_TAP, M_VP -> {
                // A second finger must not silently discard the in-progress work: cancel the
                // lasso/shape cleanly and revert a half-applied transform to where it started.
                // A half-dragged vanishing point is simply left where it is (it is saved
                // on release, so an interrupted drag never persists).
                when (mode) {
                    M_LASSO -> { lasso.reset(); lassoN = 0 }
                    M_XFORM -> revertXform()
                    // v8 step 4 — a second finger cancels a text drag: put the text back.
                    M_TEXT_DRAG -> {
                        textDragLayer?.let { l -> textDragStart?.let { s -> l.text = s; l.thumbDirty = true } }
                        textDragLayer = null; textDragStart = null
                    }
                    // v8 step 10 — a second finger cancels a vanishing-point drag.
                    M_VP -> vpDrag = -1
                    else -> {}
                }
                mode = M_GESTURE; startGesture(e, -1); invalidate()
            }
            M_IGNORE -> {}
            else -> { mode = M_GESTURE; startGesture(e, -1) }
        }
    }

    private fun onMove(e: MotionEvent) {
        when (mode) {
            M_DRAW -> moveStroke(e)
            M_GESTURE -> moveGesture(e)
            // v8 step 7 — the pie is open: forward the stream to it (drag to
            // pick, release to select). The canvas itself does not pan.
            M_QUICK -> quickPieForwarder?.invoke(e)
            M_PAN -> {
                val i = e.findPointerIndex(panId)
                if (i < 0) return
                val x = e.getX(i); val y = e.getY(i)
                if (hypot(x - downX, y - downY) > context.dp(6)) gestureMoved = true
                // v8 step 7 — the finger moved: this is a pan, not a hold.
                if (hypot(x - downX, y - downY) > context.dp(10)) removeCallbacks(longPressCheck)
                viewM.postTranslate(x - panLastX, y - panLastY)
                panLastX = x; panLastY = y
                changed()
            }
            M_TAP -> if (tapIsPick) pickAt(e.x, e.y)
            M_TEXT_DRAG -> {
                val l = textDragLayer
                val t = l?.text
                if (l != null && t != null) {
                    val p = toDoc(e.x, e.y)
                    t.x += p[0] - textDragDX
                    t.y += p[1] - textDragDY
                    textDragDX = p[0]; textDragDY = p[1]
                    l.thumbDirty = true
                    invalidate()
                }
            }
            M_GUIDE -> { val p = toDoc(e.x, e.y); guideEX = p[0]; guideEY = p[1]; invalidate() }
            // v8 step 10 — dragging a vanishing point: VP1 / VP2 move along the
            // horizon (dragging one up or down moves the horizon too); VP3 moves
            // freely, including off the page (its handle stays clamped on it).
            M_VP -> {
                val d = doc
                if (d != null) {
                    val p = toDoc(e.x, e.y)
                    when (vpDrag) {
                        0 -> {
                            guides.vp1x = (p[0] / d.width).coerceIn(-0.2f, 1.2f)
                            guides.horizon = (p[1] / d.height).coerceIn(0f, 1f)
                        }
                        1 -> {
                            guides.vp2x = (p[0] / d.width).coerceIn(-0.2f, 1.2f)
                            guides.horizon = (p[1] / d.height).coerceIn(0f, 1f)
                        }
                        2 -> {
                            guides.vp3x = (p[0] / d.width).coerceIn(0f, 1f)
                            guides.vp3y = (p[1] / d.height).coerceIn(-2f, 2f)
                        }
                    }
                    invalidate()
                }
            }
            M_LASSO, M_SHAPE -> {
                for (h in 0 until e.historySize) {
                    val p = toDoc(e.getHistoricalX(0, h), e.getHistoricalY(0, h))
                    if (mode == M_LASSO) { lasso.lineTo(p[0], p[1]); lassoN++ }
                }
                val p = toDoc(e.x, e.y)
                selEX = p[0]; selEY = p[1]
                if (mode == M_LASSO) { lasso.lineTo(p[0], p[1]); lassoN++ }
                invalidate()
            }
            M_XFORM -> moveXform(e)
        }
    }

    private fun onUp(e: MotionEvent) {
        removeCallbacks(longPressCheck)
        when (mode) {
            M_LASSO -> finishSelection(e)
            M_SHAPE -> finishShape()
            M_XFORM -> { /* transform stays floating until Done */ }
            // v8 step 7 — the pie is open: the release is the pie's selection.
            M_QUICK -> quickPieForwarder?.invoke(e)
            M_GUIDE -> {
                val d = doc
                if (d != null && hypot(guideEX - guideSX, guideEY - guideSY) * currentScale() > context.dp(12)) {
                    guides.custom.add(floatArrayOf(guideSX / d.width, guideSY / d.height, guideEX / d.width, guideEY / d.height))
                    listener?.onGuidesChanged()
                }
            }
            // v8 step 10 — a vanishing-point drag finished: save the new points.
            M_VP -> { vpDrag = -1; listener?.onVpChanged() }
            M_DRAW -> { moveStroke(e); endStroke() }
            M_GESTURE -> {
                val dt = e.eventTime - gestureStart
                // Never undo/redo while pixels are lifted into a floating selection: the
                // undo would restore tiles underneath the cut and duplicate content on commit.
                if (floating == null && !gestureMoved && dt < 400) {
                    // v8 step 7 — two / three-finger taps run the configured
                    // action instead of being hard-wired to Undo / Redo.
                    val action = if (maxPointers == 2) twoFingerAction
                        else if (maxPointers >= 3) threeFingerAction else GestureIds.NONE
                    dispatchGesture(action)
                }
            }
            M_TAP -> {
                if (tapIsPick) { picking = false; eyedropperArmed = false }
                else if (hypot(e.x - downX, e.y - downY) < context.dp(14)) {
                    val p = toDoc(e.x, e.y)
                    listener?.onFillAt(p[0].toInt(), p[1].toInt())
                }
            }
            // v8 step 4 — Text tool: a still tap opens the text dialog (new text
            // on empty canvas, edit on existing text — the activity decides);
            // a finished drag commits the move as one undo step.
            M_TEXT_TAP -> {
                if (hypot(e.x - downX, e.y - downY) < context.dp(14)) {
                    val p = toDoc(e.x, e.y)
                    listener?.onTextTap(p[0], p[1])
                }
            }
            M_TEXT_DRAG -> {
                val l = textDragLayer
                val start = textDragStart
                textDragLayer = null; textDragStart = null
                if (l != null && start != null && l.text != null && (l.text!!.x != start.x || l.text!!.y != start.y)) {
                    doc?.undo?.push(TextEdit(l, start))
                    listener?.onStrokeCommitted()
                }
                invalidate()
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

    // ------------------------------------------------------------ selection & shapes

    /** v8 step 6 — warp on/off. Turning it on snapshots the selection's current
     *  corners as independently draggable points; turning it off bakes the warp
     *  back into the plain matrix so move/scale/rotate work on it as usual. */
    fun setWarpMode(on: Boolean) {
        val fs = floating
        if (on == warpMode) return
        if (on) {
            if (fs == null) return
            val pts = floatArrayOf(0f, 0f, fs.w, 0f, fs.w, fs.h, 0f, fs.h)
            fs.effM().mapPoints(pts)
            fs.warpPts = pts
            warpMode = true
        } else {
            if (fs?.warpPts != null) { fs.m.set(fs.effM()); fs.warpPts = null }
            warpMode = false
        }
        resetSkewAnchor()
        invalidate()
    }

    /** v8 step 6 — skew the floating selection about its centre, from the Select
     *  panel sliders. A warp is baked first: skew works on the matrix. */
    fun setSelectionSkew(sx: Float, sy: Float) {
        val fs = floating ?: return
        if (fs.warpPts != null) setWarpMode(false)
        if (skewAnchor == null) skewAnchor = Matrix(fs.m)
        skewX = sx; skewY = sy
        fs.m.set(skewAnchor!!)
        val c = floatArrayOf(fs.w / 2, fs.h / 2); skewAnchor!!.mapPoints(c)
        fs.m.postSkew(sx, sy, c[0], c[1])
        invalidate()
    }

    /** Puts a half-applied transform back where it started (second finger, or a
     *  system cancel mid-drag): the matrix, or the warp corners when warping. */
    private fun revertXform() {
        val fs = floating ?: return
        if (fs.warpPts != null) xWarpStart.copyInto(fs.warpPts!!) else fs.m.set(xStart)
    }

    private fun finishSelection(e: MotionEvent) {
        val d = doc ?: return
        val layer = d.active
        val moved = hypot(e.x - downX, e.y - downY) > context.dp(10)
        val fs = try {
            when {
                selectMode == SelectMode.TAP || !moved -> { val p = toDoc(e.x, e.y); SelectionOps.fromTap(d, layer, p[0].toInt(), p[1].toInt(), selFeather) }
                selectMode == SelectMode.RECT -> {
                    val path = android.graphics.Path()
                    path.addRect(min(selSX, selEX), min(selSY, selEY), max(selSX, selEX), max(selSY, selEY), android.graphics.Path.Direction.CW)
                    SelectionOps.fromPath(d, layer, path, selFeather)
                }
                else -> { if (lassoN < 3) null else { lasso.close(); SelectionOps.fromPath(d, layer, lasso, selFeather) } }
            }
        } catch (t: Throwable) { listener?.onError("Selecting", t); null }
        lasso.reset()
        if (fs == null) { listener?.onNothingSelected(); return }
        floating = fs
        clearSkew()
        listener?.onSelectionChanged(true)
    }

    private fun finishShape() {
        val d = doc ?: return
        if (hypot(selEX - selSX, selEY - selSY) * currentScale() < context.dp(8)) return
        val layer = d.active
        val se = shapeEnd()
        if (shapeType == ShapeType.CUSTOM) {
            val cs = customShape ?: return
            val r = RectF(min(selSX, se[0]), min(selSY, se[1]), max(selSX, se[0]), max(selSY, se[1]))
            val tmp = FloatingSelection(layer, cs, TileEdit(layer), 0, 0)
            tmp.m.setRectToRect(RectF(0f, 0f, cs.width.toFloat(), cs.height.toFloat()), r, Matrix.ScaleToFit.FILL)
            SelectionOps.stamp(d, tmp, layer, tmp.edit)
            if (!tmp.edit.isEmpty) { d.undo.push(tmp.edit); listener?.onStrokeCommitted() }
            return
        }
        val pts = ShapeGen.points(shapeType, selSX, selSY, se[0], se[1])
        val edits = ArrayList<UndoEntry>()
        val closed = ShapeGen.isClosed(shapeType)
        if (shapeFill && closed) {
            val fe = TileEdit(layer)
            ShapeGen.fill(d, layer, pts, color, fe)
            if (!fe.isEmpty) edits.add(fe)
        }
        if (shapeOutline || !closed) {
            val b = listener?.brushFor(ToolKind.PAINT)?.copy()
            if (b != null) {
                b.stabilizer = 0f; b.taper = 0f; b.taperEnd = 0f; b.scatter = 0f
                val s = StrokeEngine(d, layer, b, ToolKind.PAINT, color, gamma, symmetry)
                s.begin(pts[0], pts[1], 0.8f, 0f, 0f)
                var k = 2
                while (k + 1 < pts.size) { s.add(pts[k], pts[k + 1], 0.8f, 0f, 0f); k += 2 }
                // RECHECK 4 — no extra closing segment: the point list already
                // closes itself (ShapeGen.poly / regular / star / heart /
                // round-rect all end on the start point). The old extra
                // s.add(pts[2], pts[3]) re-traced the first edge and painted
                // it twice — visibly darker with a semi-transparent or
                // textured brush.
                s.end()
                if (s.touched) edits.add(s.edit)
            }
        }
        if (edits.isEmpty()) return
        d.undo.push(if (edits.size == 1) edits[0] else GroupEdit(edits))
        listener?.onStrokeCommitted()
    }

    /** Starts moving / scaling / rotating the floating selection if the touch hits it. */
    private fun startTransform(e: MotionEvent): Boolean {
        val p = floatScreenCorners() ?: return false
        val tol = context.dp(26)
        if (warpMode) {
            // Warp: a corner drag moves that corner alone (xKind 10..13); a drag
            // inside still moves the whole selection; no rotate/scale handles.
            for (i in 0 until 4) {
                if (hypot(e.x - p[i * 2], e.y - p[i * 2 + 1]) < tol) { xKind = 10 + i; beginXform(e); return true }
            }
            if (!insideFloating(e.x, e.y)) return false
            xKind = 0; beginXform(e)
            return true
        }
        val rh = rotateHandle(p)
        xKind = when {
            hypot(e.x - rh[0], e.y - rh[1]) < tol -> 2
            hypot(e.x - p[4], e.y - p[5]) < tol -> 1
            insideFloating(e.x, e.y) -> 0
            else -> return false
        }
        beginXform(e)
        return true
    }

    private fun beginXform(e: MotionEvent) {
        val fs = floating ?: return
        mode = M_XFORM
        xStart.set(fs.m)
        fs.warpPts?.copyInto(xWarpStart)
        // v8 step 6 — a warp drag starts from the current placement: any skew
        // anchor from before is stale.
        if (warpMode && xKind >= 10) resetSkewAnchor()
        val c = floatArrayOf(fs.w / 2, fs.h / 2); fs.effM().mapPoints(c)
        xCx = c[0]; xCy = c[1]
        val p = toDoc(e.x, e.y)
        xDocX = p[0]; xDocY = p[1]
        xAngle = atan2(xDocY - xCy, xDocX - xCx)
        xDist = max(1f, hypot(xDocX - xCx, xDocY - xCy))
    }

    private fun insideFloating(x: Float, y: Float): Boolean {
        val fs = floating ?: return false
        val m = Matrix(fs.effM()); m.postConcat(viewM)
        val inv2 = Matrix()
        if (!m.invert(inv2)) return false
        val q = floatArrayOf(x, y); inv2.mapPoints(q)
        val pad = context.dp(12) / max(0.01f, currentScale())
        return q[0] >= -pad && q[1] >= -pad && q[0] <= fs.w + pad && q[1] <= fs.h + pad
    }

    private fun moveXform(e: MotionEvent) {
        val fs = floating ?: return
        val p = toDoc(e.x, e.y)
        val px = p[0]; val py = p[1]
        val w = fs.warpPts
        if (w != null) {
            // Warp: the matrix is derived from the corners, so move the corners.
            when (xKind) {
                in 10..13 -> { val i = xKind - 10; w[i * 2] = px; w[i * 2 + 1] = py }
                0 -> { // move: shift every corner by the pointer's move since last event
                    val dx = px - xDocX; val dy = py - xDocY
                    for (i in 0 until 4) { w[i * 2] += dx; w[i * 2 + 1] += dy }
                    xDocX = px; xDocY = py
                }
                1 -> { // scale about the centre, from the drag-start corners
                    val s = (hypot(px - xCx, py - xCy) / xDist).coerceIn(0.05f, 20f)
                    for (i in 0 until 4) {
                        w[i * 2] = xCx + (xWarpStart[i * 2] - xCx) * s
                        w[i * 2 + 1] = xCy + (xWarpStart[i * 2 + 1] - xCy) * s
                    }
                }
                2 -> { // rotate about the centre, from the drag-start corners
                    var deg = Math.toDegrees((atan2(py - xCy, px - xCx) - xAngle).toDouble()).toFloat()
                    val total = rotationOfMatrix(xStart) + deg
                    val snap = (total / 45f).roundToInt() * 45f
                    if (abs(total - snap) < 4f) deg += snap - total
                    val rad = Math.toRadians(deg.toDouble())
                    val cr = cos(rad).toFloat(); val sr = sin(rad).toFloat()
                    for (i in 0 until 4) {
                        val dx = xWarpStart[i * 2] - xCx; val dy = xWarpStart[i * 2 + 1] - xCy
                        w[i * 2] = xCx + dx * cr - dy * sr
                        w[i * 2 + 1] = xCy + dx * sr + dy * cr
                    }
                }
            }
            invalidate()
            return
        }
        fs.m.set(xStart)
        when (xKind) {
            0 -> fs.m.postTranslate(px - xDocX, py - xDocY)
            1 -> { val s = (hypot(px - xCx, py - xCy) / xDist).coerceIn(0.05f, 20f); fs.m.postScale(s, s, xCx, xCy) }
            2 -> {
                var deg = Math.toDegrees((atan2(py - xCy, px - xCx) - xAngle).toDouble()).toFloat()
                val total = rotationOfMatrix(xStart) + deg
                val snap = (total / 45f).roundToInt() * 45f
                if (abs(total - snap) < 4f) deg += snap - total
                fs.m.postRotate(deg, xCx, xCy)
            }
        }
        invalidate()
    }

    private fun rotationOfMatrix(m: Matrix): Float {
        m.getValues(mVals)
        return Math.toDegrees(atan2(mVals[Matrix.MSKEW_Y].toDouble(), mVals[Matrix.MSCALE_X].toDouble())).toFloat()
    }

    fun commitSelection() {
        val fs = floating ?: return
        val d = doc ?: return
        floating = null
        warpMode = false
        clearSkew()
        // Dragging a selection fully off-canvas and pressing Done used to delete those
        // pixels: the cut had already happened, but stamp() painted nothing. Treat it as
        // a cancel instead and put the pixels back.
        val stamped = try { SelectionOps.stamp(d, fs, fs.layer, fs.edit) } catch (t: Throwable) { listener?.onError("Placing selection", t); false }
        if (!stamped) fs.edit.swap(d)
        else if (!fs.edit.isEmpty) d.undo.push(fs.edit)
        fs.bmp.recycle()
        listener?.onSelectionChanged(false)
        listener?.onStrokeCommitted()
        invalidate()
    }

    fun cancelSelection() {
        val fs = floating ?: return
        val d = doc ?: return
        floating = null
        warpMode = false
        clearSkew()
        fs.edit.swap(d)
        fs.bmp.recycle()
        listener?.onSelectionChanged(false)
        invalidate()
    }

    fun deleteSelection() {
        val fs = floating ?: return
        val d = doc ?: return
        floating = null
        warpMode = false
        clearSkew()
        if (!fs.edit.isEmpty) d.undo.push(fs.edit)
        fs.bmp.recycle()
        listener?.onSelectionChanged(false)
        listener?.onStrokeCommitted()
        invalidate()
    }

    /** Leaves a copy where the selection is now and keeps moving the selection. */
    fun duplicateSelection() {
        val fs = floating ?: return
        val d = doc ?: return
        SelectionOps.stamp(d, fs, fs.layer, fs.edit)
        val off = context.dp(24) / max(0.01f, currentScale())
        // Warp: the corners hold the placement, so shift them instead of the matrix.
        fs.warpPts?.let { w -> for (i in 0 until 4) { w[i * 2] += off; w[i * 2 + 1] += off } }
            ?: fs.m.postTranslate(off, off)
        invalidate()
    }

    fun flipSelection(horizontal: Boolean) {
        val fs = floating ?: return
        // A warp is baked into the matrix first: flip/rotate work on the matrix.
        if (fs.warpPts != null) setWarpMode(false)
        if (horizontal) fs.m.preScale(-1f, 1f, fs.w / 2, fs.h / 2) else fs.m.preScale(1f, -1f, fs.w / 2, fs.h / 2)
        invalidate()
    }

    fun rotateSelection90() {
        val fs = floating ?: return
        if (fs.warpPts != null) setWarpMode(false)
        fs.m.preRotate(90f, fs.w / 2, fs.h / 2)
        invalidate()
    }

    fun selectionToNewLayer(name: String) {
        val fs = floating ?: return
        val d = doc ?: return
        val stack = LayerStack(ArrayList(d.layers), d.activeIndex)
        val nl = d.createLayer(name)
        SelectionOps.stamp(d, fs, nl, null)
        nl.markAllDirty()
        val at = (d.layers.indexOf(fs.layer) + 1).coerceIn(0, d.layers.size)
        d.layers.add(at, nl)
        d.adoptGroup(at)
        d.activeIndex = at
        floating = null
        warpMode = false
        clearSkew()
        d.undo.push(GroupEdit(listOf(fs.edit, stack)))
        fs.bmp.recycle()
        listener?.onSelectionChanged(false)
        listener?.onStrokeCommitted()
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
        // v8 step 10 — an adjustment layer holds no pixels: no brush, smudge,
        // eraser or liquify stroke can start on it.
        if (layer.locked || !layer.visible || !d.shownInGroup(layer) || layer.isAdjustment) { mode = M_IGNORE; listener?.onLayerBlocked(); return }
        if (tool == Tool.LIQUIFY && !eraser) {
            strokeIsFinger = !pen
            strokeStart = e.eventTime; strokeDist = 0f
            drawId = e.getPointerId(0)
            lastSX = e.x; lastSY = e.y
            strokeRadiusDoc = liquifySize
            val l = LiquifyEngine(d, layer, liquifyMode, liquifySize, liquifyStrength)
            liq = l
            mode = M_DRAW
            val p0 = toDoc(e.x, e.y)
            l.begin(p0[0], p0[1], pressure(e, 0))
            invalidate()
            return
        }
        // v8 step 5 — painting on the active layer's mask: the brush paints the
        // mask (black hides, white reveals) instead of the layer's pixels, with
        // the brush size/opacity as-is. Only the Brush tool does this; eraser,
        // smudge, fill and the rest keep working on the layer itself.
        val maskPainting = layer.hasMask && layer.maskActive && tool == Tool.BRUSH && !eraser
        val kind = when {
            maskPainting -> ToolKind.PAINT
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
        // Full brush size as the radius (not size/2): generous on purpose, so
        // scatter/taper can never paint outside the dirty rect.
        strokeRadiusDoc = brush.size
        val s = StrokeEngine(d, layer, brush, kind, color, gamma, symmetry, maskMode = maskPainting, maskWhite = layer.maskPaintWhite)
        stroke = s
        strokeKind = kind
        strokeMask = maskPainting
        strokeMaskWhite = layer.maskPaintWhite
        snapped = false
        mode = M_DRAW
        val p = toDoc(e.x, e.y)
        qn = 0; qp = 0f
        assistOn = guides.assist && guides.type != GridType.NONE
        assistDir = null
        assistSX = p[0]; assistSY = p[1]
        record(p[0], p[1], pressure(e, 0))
        s.begin(p[0], p[1], pressure(e, 0), tilt(e, 0), orient(e, 0))
        lastSoundT = e.eventTime; lastSoundDist = 0f
        listener?.onSoundStart(brush, kind)
        anchorX = e.x; anchorY = e.y
        armHold()
        invalidate()
    }

    private fun moveStroke(e: MotionEvent) {
        val lq = liq
        if (lq != null) {
            val i = e.findPointerIndex(drawId)
            if (i < 0) return
            val px0 = lastSX; val py0 = lastSY
            for (h in 0 until e.historySize) {
                val p = toDoc(e.getHistoricalX(i, h), e.getHistoricalY(i, h))
                lq.add(p[0], p[1], pressure(e, i, h))
            }
            val p = toDoc(e.getX(i), e.getY(i))
            lq.add(p[0], p[1], pressure(e, i))
            lastSX = e.getX(i); lastSY = e.getY(i)
            invalidateStrokeRegion(px0, py0, lastSX, lastSY)
            return
        }
        val s = stroke ?: return
        if (snapped) return
        val i = e.findPointerIndex(drawId)
        if (i < 0) return
        val px0 = lastSX; val py0 = lastSY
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
        val dt = e.eventTime - lastSoundT
        if (dt >= 30) {
            listener?.onSoundSpeed((strokeDist - lastSoundDist) * 1000f / dt / resources.displayMetrics.density)
            lastSoundT = e.eventTime; lastSoundDist = strokeDist
        }
        invalidateStrokeRegion(px0, py0, x, y)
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

    private var lastSoundT = 0L
    private var lastSoundDist = 0f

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
        val ns = StrokeEngine(d, d.active, b, strokeKind, color, gamma, symmetry, maskMode = strokeMask, maskWhite = strokeMaskWhite)
        val pts = res.points
        ns.begin(pts[0], pts[1], pr, 0f, 0f)
        var k = 2
        while (k + 1 < pts.size) { ns.add(pts[k], pts[k + 1], pr, 0f, 0f); k += 2 }
        stroke = ns
        snapped = true
        performHapticFeedback(android.view.HapticFeedbackConstants.LONG_PRESS)
        listener?.onShapeSnapped(res.kind)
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
        listener?.onSoundStop()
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
        listener?.onSoundStop()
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
            val dx = e.getX(i) - panLastX; val dy = e.getY(i) - panLastY
            // The old code never set gestureMoved here, so panning with the remaining finger
            // after a two-finger gesture falsely fired two/three-finger undo/redo on lift.
            if (hypot(dx, dy) > context.dp(6)) gestureMoved = true
            viewM.postTranslate(dx, dy)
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
