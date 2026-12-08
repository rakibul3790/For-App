package com.rakib.inknest

import android.content.Context
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.Path
import android.graphics.RectF
import android.view.Gravity
import android.view.HapticFeedbackConstants
import android.view.MotionEvent
import android.view.View
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.sin

/**
 * v8 step 7 — the Quick pie menu and the gesture shortcuts.
 *
 * A QuickAction is one thing the pie (or a finger gesture) can do: pick a
 * tool, open a panel, or run a canvas command. The pie layout is the ordered
 * list of action ids stored in Prefs.quickPie; the "+ More" slice opens the
 * editor below, where actions are added to / removed from the pie.
 */
enum class QuickAction(val id: String, val labelRes: Int, val shortRes: Int, val icon: Icon) {
    BRUSH("BRUSH", R.string.tool_brush, R.string.tool_brush, Icon.BRUSH),
    ERASER("ERASER", R.string.tool_eraser, R.string.tool_eraser, Icon.ERASER),
    SMUDGE("SMUDGE", R.string.tool_smudge, R.string.quick_smudge, Icon.SMUDGE),
    FILL("FILL", R.string.tool_fill, R.string.tool_fill, Icon.FILL),
    SELECT("SELECT", R.string.tool_select, R.string.tool_select, Icon.SELECT),
    SHAPE("SHAPE", R.string.tool_shapes, R.string.tool_shapes, Icon.SHAPE),
    TEXT("TEXT", R.string.tool_text, R.string.tool_text, Icon.TEXT),
    COLOUR("COLOUR", R.string.quick_colour, R.string.quick_colour, Icon.PALETTE),
    DROPPER("DROPPER", R.string.eyedropper, R.string.eyedropper, Icon.PICKER),
    UNDO("UNDO", R.string.undo, R.string.undo, Icon.UNDO),
    REDO("REDO", R.string.redo, R.string.redo, Icon.REDO),
    LAYERS("LAYERS", R.string.layers, R.string.layers, Icon.LAYERS),
    ZOOM("ZOOM", R.string.fit_screen, R.string.quick_fit, Icon.FULLSCREEN),
    FLIP("FLIP", R.string.flip_canvas, R.string.quick_flip, Icon.FLIP),
    ROTATE("ROTATE", R.string.reset_rotation, R.string.quick_rotate, Icon.ROTATE),
    SAVE("SAVE", R.string.save, R.string.save, Icon.SAVE_SHAPE),
    SETTINGS("SETTINGS", R.string.settings, R.string.settings, Icon.SETTINGS);

    companion object {
        fun byId(id: String): QuickAction? = values().firstOrNull { it.id == id }
    }
}

/** Special gesture ids that are not QuickActions: do nothing / open the pie. */
object GestureIds {
    const val NONE = "NONE"
    const val QUICK = "QUICK"
    fun isValid(id: String): Boolean = id == NONE || id == QUICK || QuickAction.byId(id) != null
}

object QuickActions {
    /** The 8 default pie slots (mockup B8, item 6). */
    val DEFAULT_PIE = listOf(
        QuickAction.BRUSH, QuickAction.ERASER, QuickAction.COLOUR, QuickAction.UNDO,
        QuickAction.REDO, QuickAction.DROPPER, QuickAction.LAYERS, QuickAction.ZOOM
    )
    /** Most actions a pie can hold: beyond this the slices get too narrow to hit. */
    const val MAX_PIE = 12

    fun fromIds(ids: List<String>): List<QuickAction> {
        val list = ids.mapNotNull { QuickAction.byId(it) }.distinct()
        return if (list.isEmpty()) DEFAULT_PIE else list
    }

    /** The choices offered for a finger gesture (two / three-finger tap,
     *  long-press): nothing, the pie, or a single action. */
    val GESTURE_CHOICES = listOf(
        GestureIds.QUICK, "UNDO", "REDO", GestureIds.NONE, "ZOOM", "FLIP",
        "LAYERS", "COLOUR", "SAVE"
    )

    fun gestureLabel(ctx: Context, id: String): String = when (id) {
        GestureIds.NONE -> ctx.getString(R.string.gesture_none)
        GestureIds.QUICK -> ctx.getString(R.string.gesture_quick_menu)
        else -> ctx.getString(QuickAction.byId(id)?.labelRes ?: R.string.gesture_none)
    }
}

/**
 * The radial menu itself: a full-screen overlay that draws the pie at the
 * touch point. Drag toward an option and release to select it; tap the
 * centre "Quick" circle (or lift off far outside the pie) to close without
 * selecting. The last slice is "+ More", which opens the editor instead.
 */
@Suppress("ClickableViewAccessibility")
class QuickPieView(
    ctx: Context,
    private val actions: List<QuickAction>,
    cx: Float,
    cy: Float,
    private val onAction: (QuickAction) -> Unit,
    private val onMore: () -> Unit,
    private val onClose: () -> Unit
) : View(ctx) {
    /** Slices: one per action plus the More slice. Slice 0 is centred at the top. */
    private val sliceCount = actions.size + 1
    private val step = 360f / sliceCount
    private val startAngle = -90f - step / 2f
    private val moreIndex = actions.size
    private val outerR = ctx.dp(150).toFloat()
    private val centreR = ctx.dp(48).toFloat()
    private var ccx = cx
    private var ccy = cy
    /** The slice the finger is over right now (-1 = centre / outside). */
    private var highlight = -1

    private val dimPaint = Paint().apply { color = 0x66000000.toInt() }
    private val fillPaint = Paint(Paint.ANTI_ALIAS_FLAG)
    private val strokePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE; color = C.STROKE; strokeWidth = ctx.dp(1.5f).toFloat()
    }
    private val hiPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = C.ACCENT_DIM }
    private val centrePaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = C.PANEL; style = Paint.Style.FILL }
    private val centreStroke = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        style = Paint.Style.STROKE; color = C.STROKE; strokeWidth = ctx.dp(1.5f).toFloat()
    }
    private val labelPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = C.TEXT; textSize = ctx.dp(10).toFloat(); textAlign = Paint.Align.CENTER
    }
    private val centrePaint2 = Paint(Paint.ANTI_ALIAS_FLAG).apply {
        color = C.TEXT; textSize = ctx.dp(13).toFloat(); textAlign = Paint.Align.CENTER
        typeface = android.graphics.Typeface.DEFAULT_BOLD
    }
    private val wedge = Path()
    private val wedgeRect = RectF()

    init {
        // The pie must never be drawn half off-screen: clamp the centre once the
        // view knows its own size (onSizeChanged), and again here for the first draw.
        isClickable = true
    }

    override fun onSizeChanged(w: Int, h: Int, oldw: Int, oldh: Int) {
        super.onSizeChanged(w, h, oldw, oldh)
        ccx = ccx.coerceIn(outerR + context.dp(8), (w - outerR - context.dp(8)).coerceAtLeast(outerR + context.dp(8)))
        ccy = ccy.coerceIn(outerR + context.dp(8), (h - outerR - context.dp(8)).coerceAtLeast(outerR + context.dp(8)))
    }

    /** Slice index for a point, or -1 for the centre circle / far outside. */
    private fun sliceAt(x: Float, y: Float): Int {
        val d = hypot(x - ccx, y - ccy)
        if (d < centreR || d > outerR * 1.25f) return -1
        var a = Math.toDegrees(atan2((y - ccy).toDouble(), (x - ccx).toDouble())).toFloat()
        // Normalise into [startAngle, startAngle + 360).
        while (a < startAngle) a += 360f
        while (a >= startAngle + 360f) a -= 360f
        return ((a - startAngle) / step).toInt().coerceIn(0, sliceCount - 1)
    }

    private fun sliceCenterAngle(i: Int): Float = startAngle + i * step + step / 2f

    override fun onDraw(c: Canvas) {
        c.drawRect(0f, 0f, width.toFloat(), height.toFloat(), dimPaint)
        wedgeRect.set(ccx - outerR, ccy - outerR, ccx + outerR, ccy + outerR)
        for (i in 0 until sliceCount) {
            val a0 = startAngle + i * step
            wedge.reset()
            wedge.moveTo(ccx, ccy)
            wedge.arcTo(wedgeRect, a0, step)
            wedge.close()
            fillPaint.color = if (i % 2 == 0) C.PANEL else C.SURFACE2
            c.drawPath(wedge, fillPaint)
            if (i == highlight) c.drawPath(wedge, hiPaint)
            c.drawPath(wedge, strokePaint)
            // Icon + short label, halfway out the slice.
            val mid = Math.toRadians(sliceCenterAngle(i).toDouble())
            val r = (centreR + outerR) / 2f
            val ix = ccx + cos(mid).toFloat() * r
            val iy = ccy + sin(mid).toFloat() * r
            val icon = if (i == moreIndex) Icon.PLUS else actions[i].icon
            val label = if (i == moreIndex) context.getString(R.string.more)
                else context.getString(actions[i].shortRes)
            val s = context.dp(24)
            val d = IconDrawable(icon, C.TEXT)
            d.setBounds((ix - s / 2).toInt(), (iy - s / 2 - context.dp(6)).toInt(), (ix + s / 2).toInt(), (iy + s / 2 - context.dp(6)).toInt())
            d.draw(c)
            c.drawText(label, ix, iy + context.dp(26), labelPaint)
        }
        c.drawCircle(ccx, ccy, centreR, centrePaint)
        c.drawCircle(ccx, ccy, centreR, centreStroke)
        c.drawText(context.getString(R.string.quick_menu), ccx, ccy + centrePaint2.textSize / 3, centrePaint2)
    }

    private fun updateHighlight(x: Float, y: Float) {
        val s = sliceAt(x, y)
        if (s != highlight) {
            highlight = s
            if (s >= 0) performHapticFeedback(HapticFeedbackConstants.VIRTUAL_KEY)
            invalidate()
        }
    }

    override fun onTouchEvent(e: MotionEvent): Boolean {
        when (e.actionMasked) {
            MotionEvent.ACTION_DOWN, MotionEvent.ACTION_MOVE -> updateHighlight(e.x, e.y)
            MotionEvent.ACTION_UP -> {
                val s = sliceAt(e.x, e.y)
                if (s < 0) onClose()
                else if (s == moreIndex) onMore()
                else onAction(actions[s])
            }
            MotionEvent.ACTION_CANCEL -> onClose()
        }
        return true
    }
}

/**
 * The "+ More" picker: lists every action; tapping one adds it to the pie
 * (or removes it if it is already there), so a slot can be swapped by
 * removing one action and adding another. Reset restores the 8 defaults.
 * Used from the pie's More slice and from Settings → Gestures.
 */
fun showQuickMenuEditor(ctx: Context, prefs: Prefs, onChanged: (() -> Unit)? = null) {
    val box = ctx.vbox()
    box.setPadding(ctx.dp(8), ctx.dp(4), ctx.dp(8), ctx.dp(4))
    box.addView(ctx.label(ctx.getString(R.string.quick_more_hint), 12f, C.TEXT2).apply {
        setPadding(0, 0, 0, ctx.dp(6))
    })
    val list = ctx.vbox()
    box.addView(list, llp(MATCH, WRAP))

    fun refresh() {
        list.removeAllViews()
        val inPie = prefs.quickPieActions().map { it.id }.toSet()
        for (a in QuickAction.values()) {
            val has = a.id in inPie
            val row = ctx.hbox().apply {
                setPadding(ctx.dp(6), ctx.dp(8), ctx.dp(6), ctx.dp(8))
                background = android.graphics.drawable.RippleDrawable(
                    android.content.res.ColorStateList.valueOf(C.RIPPLE), null,
                    rounded(0xFFFFFFFF.toInt(), ctx.dp(10).toFloat())
                )
            }
            val iv = ImageView(ctx)
            iv.setImageDrawable(IconDrawable(a.icon, if (has) C.ACCENT else C.TEXT))
            row.addView(iv, llp(ctx.dp(22), ctx.dp(22)))
            row.addView(ctx.label(ctx.getString(a.labelRes), 14f, C.TEXT, has), llp(0, WRAP, 1f).apply {
                leftMargin = ctx.dp(12)
                gravity = Gravity.CENTER_VERTICAL
            })
            row.addView(ctx.label(
                ctx.getString(if (has) R.string.quick_in_menu else R.string.quick_tap_to_add),
                12f, if (has) C.ACCENT else C.TEXT2, has
            ))
            row.setOnClickListener {
                val cur = prefs.quickPieActions().toMutableList()
                if (has) {
                    if (cur.size <= 1) { ctx.toast(ctx.getString(R.string.quick_min_one)); return@setOnClickListener }
                    cur.remove(a)
                } else {
                    if (cur.size >= QuickActions.MAX_PIE) { ctx.toast(ctx.getString(R.string.quick_menu_full)); return@setOnClickListener }
                    cur.add(a)
                }
                prefs.quickPie = cur.joinToString(",") { it.id }
                onChanged?.invoke()
                refresh()
            }
            list.addView(row, llp(MATCH, WRAP))
        }
    }
    refresh()
    box.addView(ctx.actionButton(ctx.getString(R.string.reset)) {
        prefs.quickPie = QuickActions.DEFAULT_PIE.joinToString(",") { it.id }
        onChanged?.invoke()
        refresh()
    }, llp(MATCH, WRAP).apply { topMargin = ctx.dp(10) })
    val sv = ScrollView(ctx).apply { addView(box) }
    ctx.dialogBuilder().setTitle(R.string.quick_more_title).setView(sv)
        .setPositiveButton(R.string.done, null)
        .show()
}
