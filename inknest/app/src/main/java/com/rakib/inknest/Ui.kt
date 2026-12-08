package com.rakib.inknest

import android.app.AlertDialog
import android.content.Context
import android.content.res.ColorStateList
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.RectF
import android.graphics.Typeface
import android.graphics.drawable.GradientDrawable
import android.graphics.drawable.RippleDrawable
import android.text.InputType
import android.text.TextUtils
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.ViewGroup
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.SeekBar
import android.widget.Switch
import android.widget.TextView
import android.widget.Toast
import kotlin.math.min

object C {
    var BG = 0xFFF6F5F0.toInt()          // app background
    var CANVAS_BG = 0xFFE7E4DB.toInt()   // around the paper
    var PANEL = 0xFAFFFEFB.toInt()       // floating bars and panels
    var SURFACE = 0xFFF4F2EC.toInt()     // rows and cards inside panels
    var SURFACE2 = 0xFFEBE8DF.toInt()    // chips, inputs
    var STROKE = 0xFFE2DED3.toInt()
    var ACCENT = 0xFFC96442.toInt()      // clay orange
    var ACCENT_SOFT = 0xFFD97757.toInt()
    var ACCENT_DIM = 0x22C96442
    var ON_ACCENT = 0xFFFFFFFF.toInt()
    var TEXT = 0xFF1F1E1B.toInt()
    var TEXT2 = 0xFF77756E.toInt()
    var DANGER = 0xFFB3412C.toInt()
    var TRACK = 0xFFDCD8CC.toInt()
    var RIPPLE = 0x1F000000              // pressed-state ripple
    var dark = false

    fun applyTheme(isDark: Boolean) {
        dark = isDark
        if (isDark) {
            BG = 0xFF161513.toInt()
            CANVAS_BG = 0xFF1D1C19.toInt()
            PANEL = 0xFF232220.toInt()
            SURFACE = 0xFF2C2A26.toInt()
            SURFACE2 = 0xFF38352E.toInt()
            STROKE = 0xFF3E3B34.toInt()
            ACCENT = 0xFFC96442.toInt()
            ACCENT_SOFT = 0xFFD97757.toInt()
            ACCENT_DIM = 0x33C96442
            ON_ACCENT = 0xFFFFFFFF.toInt()
            TEXT = 0xFFF5F2EA.toInt()
            TEXT2 = 0xFFA8A29A.toInt()
            DANGER = 0xFFE5735F.toInt()
            TRACK = 0xFF3E3B34.toInt()
            RIPPLE = 0x33FFFFFF
        } else {
            BG = 0xFFF6F5F0.toInt()
            CANVAS_BG = 0xFFE7E4DB.toInt()
            PANEL = 0xFAFFFEFB.toInt()
            SURFACE = 0xFFF4F2EC.toInt()
            SURFACE2 = 0xFFEBE8DF.toInt()
            STROKE = 0xFFE2DED3.toInt()
            ACCENT = 0xFFC96442.toInt()
            ACCENT_SOFT = 0xFFD97757.toInt()
            ACCENT_DIM = 0x22C96442
            ON_ACCENT = 0xFFFFFFFF.toInt()
            TEXT = 0xFF1F1E1B.toInt()
            TEXT2 = 0xFF77756E.toInt()
            DANGER = 0xFFB3412C.toInt()
            TRACK = 0xFFDCD8CC.toInt()
            RIPPLE = 0x1F000000
        }
    }
}

const val MATCH = ViewGroup.LayoutParams.MATCH_PARENT
const val WRAP = ViewGroup.LayoutParams.WRAP_CONTENT

fun Context.dp(v: Float): Int = (v * resources.displayMetrics.density + 0.5f).toInt()
fun Context.dp(v: Int): Int = dp(v.toFloat())

fun rounded(color: Int, radius: Float, strokeColor: Int = 0, strokeWidth: Int = 0): GradientDrawable =
    GradientDrawable().apply {
        setColor(color)
        cornerRadius = radius
        if (strokeWidth > 0) setStroke(strokeWidth, strokeColor)
    }

fun llp(w: Int, h: Int, weight: Float = 0f) = LinearLayout.LayoutParams(w, h, weight)
fun flp(w: Int, h: Int, gravity: Int) = FrameLayout.LayoutParams(w, h, gravity)

fun Context.label(text: CharSequence, sp: Float = 14f, color: Int = C.TEXT, bold: Boolean = false): TextView =
    TextView(this).apply {
        this.text = text
        textSize = sp
        setTextColor(color)
        if (bold) typeface = Typeface.DEFAULT_BOLD
    }

fun Context.hbox(): LinearLayout = LinearLayout(this).apply {
    orientation = LinearLayout.HORIZONTAL
    gravity = Gravity.CENTER_VERTICAL
}

fun Context.vbox(): LinearLayout = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }

fun Context.spacer(): View = View(this).apply { layoutParams = llp(0, 1, 1f) }

fun Context.sectionTitle(text: String): TextView = label(text, 12f, C.TEXT2, true).apply {
    setPadding(0, dp(12), 0, dp(4))
}

fun Context.toast(msg: String) = Toast.makeText(this, msg, Toast.LENGTH_SHORT).show()

fun Context.dialogBuilder(): AlertDialog.Builder =
    AlertDialog.Builder(this, if (C.dark) android.R.style.Theme_DeviceDefault_Dialog_Alert else android.R.style.Theme_DeviceDefault_Light_Dialog_Alert)

fun Context.askText(title: String, initial: String, onOk: (String) -> Unit) {
    val et = EditText(this).apply {
        setText(initial)
        setSelectAllOnFocus(true)
        inputType = InputType.TYPE_CLASS_TEXT
        setSingleLine()
    }
    val box = FrameLayout(this).apply { setPadding(dp(20), dp(8), dp(20), 0); addView(et) }
    dialogBuilder().setTitle(title).setView(box)
        .setPositiveButton(R.string.ok) { _, _ ->
            val t = et.text.toString().trim()
            if (t.isNotEmpty()) onOk(t)
        }
        .setNegativeButton(R.string.cancel, null)
        .show()
}

fun Context.confirm(title: String, msg: String, okText: String, onOk: () -> Unit) {
    dialogBuilder().setTitle(title).setMessage(msg)
        .setPositiveButton(okText) { _, _ -> onOk() }
        .setNegativeButton(R.string.cancel, null)
        .show()
}

fun tintSwitch(s: Switch) {
    val states = arrayOf(intArrayOf(android.R.attr.state_checked), intArrayOf())
    s.thumbTintList = ColorStateList(states, intArrayOf(C.ACCENT, 0xFFFFFFFF.toInt()))
    s.trackTintList = ColorStateList(states, intArrayOf(0x66C96442, C.TRACK))
}

fun Context.switchRow(title: String, checked: Boolean, onChange: (Boolean) -> Unit): LinearLayout {
    val row = hbox()
    row.setPadding(0, dp(3), 0, dp(3))
    row.addView(label(title, 14f), llp(0, WRAP, 1f))
    val sw = Switch(this)
    sw.isChecked = checked
    tintSwitch(sw)
    sw.setOnCheckedChangeListener { _, b -> onChange(b) }
    row.addView(sw, llp(WRAP, WRAP))
    row.setOnClickListener { sw.toggle() }
    return row
}

fun Context.sliderRow(
    title: String, max: Int, value: Int, format: (Int) -> String,
    onStart: () -> Unit = {}, onStop: () -> Unit = {}, onChange: (Int) -> Unit
): LinearLayout {
    val box = vbox()
    box.setPadding(0, dp(3), 0, 0)
    val head = hbox()
    head.addView(label(title, 13f), llp(0, WRAP, 1f))
    val v = label(format(value), 12f, C.TEXT2)
    head.addView(v)
    box.addView(head, llp(MATCH, WRAP))
    val sb = SeekBar(this)
    sb.max = max
    sb.progress = value
    sb.progressTintList = ColorStateList.valueOf(C.ACCENT)
    sb.thumbTintList = ColorStateList.valueOf(C.ACCENT)
    sb.progressBackgroundTintList = ColorStateList.valueOf(C.TRACK)
    sb.setOnSeekBarChangeListener(object : SeekBar.OnSeekBarChangeListener {
        override fun onProgressChanged(s: SeekBar, p: Int, fromUser: Boolean) {
            v.text = format(p)
            if (fromUser) onChange(p)
        }
        override fun onStartTrackingTouch(s: SeekBar) { onStart() }
        override fun onStopTrackingTouch(s: SeekBar) { onStop() }
    })
    box.addView(sb, llp(MATCH, WRAP))
    return box
}

fun Context.chip(text: String, selected: Boolean, onClick: () -> Unit): TextView =
    label(text, 13f, if (selected) C.ON_ACCENT else C.TEXT, selected).apply {
        background = if (selected) rounded(C.ACCENT, dp(16).toFloat()) else rounded(C.SURFACE, dp(16).toFloat(), C.STROKE, 1)
        setPadding(dp(12), dp(6), dp(12), dp(6))
        gravity = Gravity.CENTER
        setOnClickListener { onClick() }
    }

fun Context.actionButton(text: String, primary: Boolean = false, onClick: () -> Unit): TextView =
    label(text, 13f, if (primary) C.ON_ACCENT else C.TEXT, true).apply {
        background = if (primary) rounded(C.ACCENT, dp(12).toFloat()) else rounded(C.SURFACE, dp(12).toFloat(), C.STROKE, 1)
        setPadding(dp(12), dp(10), dp(12), dp(10))
        gravity = Gravity.CENTER
        maxLines = 2
        setOnClickListener { onClick() }
    }

/** A grid of equal-sized buttons, [cols] per row. */
fun Context.buttonGrid(cols: Int, items: List<View>): LinearLayout {
    val box = vbox()
    var row: LinearLayout? = null
    items.forEachIndexed { i, v ->
        if (i % cols == 0) {
            row = hbox().also { box.addView(it, llp(MATCH, WRAP).apply { topMargin = dp(6) }) }
        }
        row!!.addView(v, llp(0, dp(46), 1f).apply { if (i % cols != 0) leftMargin = dp(6) })
    }
    val rest = items.size % cols
    if (rest != 0) for (k in rest until cols) row!!.addView(View(this), llp(0, dp(46), 1f).apply { leftMargin = dp(6) })
    return box
}

fun Context.panelCard(title: String, maxH: Int, extras: List<View>, onClose: () -> Unit, content: View): View {
    val card = MaxHeightLinearLayout(this)
    card.orientation = LinearLayout.VERTICAL
    card.maxHeight = maxH
    card.background = rounded(C.PANEL, dp(18).toFloat(), C.STROKE, 1)
    card.setPadding(dp(14), dp(6), dp(14), dp(10))
    card.isClickable = true
    card.elevation = dp(10).toFloat()
    val handle = View(this).apply { background = rounded(C.TRACK, dp(2).toFloat()) }
    card.addView(handle, llp(dp(36), dp(4)).apply { gravity = Gravity.CENTER_HORIZONTAL; bottomMargin = dp(4) })
    val head = hbox()
    head.addView(label(title, 17f, C.TEXT, true), llp(0, WRAP, 1f))
    for (e in extras) head.addView(e, llp(dp(38), dp(38)))
    head.addView(IconButton(this, Icon.CLOSE).onClick(onClose), llp(dp(38), dp(38)))
    card.addView(head, llp(MATCH, WRAP))
    // Hold the handle / title and move the panel up or down (like Samsung's pen popup).
    // Pull it down far enough and it closes. It can never be pushed under the top bar.
    var startRaw = 0f
    var startT = 0f
    var maxUp = 0f
    val drag = View.OnTouchListener { _, e ->
        when (e.actionMasked) {
            MotionEvent.ACTION_DOWN -> {
                startRaw = e.rawY; startT = card.translationY
                card.animate().cancel()
                // Grabbing the panel back must make it fully visible again:
                // cancelling a running dismiss freezes it at whatever partial
                // alpha it had reached, and the snap-back below never restored
                // alpha — so a panel grabbed back mid-dismiss stayed ghosted
                // (nearly invisible) forever. That is the ghosted-panel bug.
                card.alpha = 1f
                val loc = IntArray(2); card.getLocationOnScreen(loc)
                val naturalTop = loc[1] - card.translationY
                maxUp = -(naturalTop - dp(96)).coerceAtLeast(0f)
            }
            MotionEvent.ACTION_MOVE -> {
                card.translationY = (startT + e.rawY - startRaw).coerceIn(maxUp, card.height.toFloat())
            }
            MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> {
                if (card.translationY > card.height * 0.3f) {
                    card.animate().translationY(card.height.toFloat()).alpha(0f).setDuration(160).withEndAction { onClose() }.start()
                } else {
                    card.animate().translationY(0f).alpha(1f).setDuration(120).start()
                }
            }
        }
        true
    }
    head.setOnTouchListener(drag)
    handle.setOnTouchListener(drag)
    val sv = ScrollView(this)
    sv.isVerticalScrollBarEnabled = false
    sv.addView(content, FrameLayout.LayoutParams(MATCH, WRAP))
    card.addView(sv, llp(MATCH, WRAP, 1f).apply { topMargin = dp(4) })
    return card
}

class MaxHeightLinearLayout(ctx: Context) : LinearLayout(ctx) {
    var maxHeight = Int.MAX_VALUE
    override fun onMeasure(widthMeasureSpec: Int, heightMeasureSpec: Int) {
        val size = MeasureSpec.getSize(heightMeasureSpec)
        val mode = MeasureSpec.getMode(heightMeasureSpec)
        val cap = if (mode == MeasureSpec.UNSPECIFIED) maxHeight else min(size, maxHeight)
        super.onMeasure(widthMeasureSpec, MeasureSpec.makeMeasureSpec(cap, MeasureSpec.AT_MOST))
    }
}

class IconButton(ctx: Context, icon: Icon, text: String? = null, iconDp: Int = 22) : LinearLayout(ctx) {
    private val icd = IconDrawable(icon, C.TEXT)
    var isOn = false
        set(v) { field = v; refresh() }

    init {
        orientation = VERTICAL
        gravity = Gravity.CENTER
        val pad = ctx.dp(7)
        setPadding(pad, pad - ctx.dp(1), pad, pad - ctx.dp(1))
        val iv = ImageView(ctx)
        iv.setImageDrawable(icd)
        addView(iv, llp(ctx.dp(iconDp), ctx.dp(iconDp)))
        if (text != null) {
            val t = ctx.label(text, 9f, C.TEXT2)
            t.gravity = Gravity.CENTER
            t.maxLines = 1
            t.ellipsize = TextUtils.TruncateAt.END
            addView(t, llp(WRAP, WRAP).apply { topMargin = ctx.dp(2) })
            contentDescription = text
        }
        isClickable = true
        isFocusable = true
        refresh()
    }

    /** False when a [SlidingRow] draws the moving highlight behind this button. */
    var ownPill = true
        set(v) { field = v; refresh() }
    private var colorAnim: android.animation.ValueAnimator? = null
    private var shownOn: Boolean? = null

    private fun refresh() {
        val target = if (isOn) C.ACCENT else C.TEXT
        val was = shownOn
        shownOn = isOn
        colorAnim?.cancel()
        if (was == null || was == isOn || !isAttachedToWindow) icd.color = target
        else {
            colorAnim = android.animation.ValueAnimator.ofArgb(icd.color, target).apply {
                duration = 220
                addUpdateListener { icd.color = it.animatedValue as Int }
                start()
            }
            if (isOn) { scaleX = 0.86f; scaleY = 0.86f; animate().scaleX(1f).scaleY(1f).setDuration(260).setInterpolator(android.view.animation.OvershootInterpolator(2.2f)).start() }
        }
        icd.filled = isOn
        val r = context.dp(100).toFloat()
        background = RippleDrawable(
            ColorStateList.valueOf(C.RIPPLE),
            if (isOn && ownPill) rounded(C.ACCENT_DIM, r) else null,
            rounded(0xFFFFFFFF.toInt(), r)
        )
    }

    override fun setEnabled(enabled: Boolean) {
        super.setEnabled(enabled)
        alpha = if (enabled) 1f else 0.35f
    }

    fun onClick(f: () -> Unit): IconButton { setOnClickListener { f() }; return this }
}

class ColorDot(ctx: Context) : View(ctx) {
    var color = 0xFF000000.toInt()
        set(v) { field = v; invalidate() }
    private val p = Paint(Paint.ANTI_ALIAS_FLAG)

    override fun onDraw(c: Canvas) {
        val r = min(width, height) / 2f
        p.style = Paint.Style.FILL
        p.color = color
        c.drawCircle(width / 2f, height / 2f, r - context.dp(3), p)
        p.style = Paint.Style.STROKE
        p.strokeWidth = context.dp(2).toFloat()
        p.color = 0xFFFFFFFF.toInt()
        c.drawCircle(width / 2f, height / 2f, r - context.dp(1.5f), p)
        p.strokeWidth = context.dp(1).toFloat()
        p.color = 0x33000000
        c.drawCircle(width / 2f, height / 2f, r - context.dp(0.5f), p)
    }
}

/** Vertical slider on the side bar. SIZE draws a growing wedge, OPACITY a colour fade over a checkerboard. */
/**
 * Minimal capsule slider (size / opacity): a soft rounded track that fills from the
 * bottom, with a small grip line at the top of the fill. It widens slightly while
 * touched. Size fills with the accent colour, opacity with the brush colour over a
 * faint checkerboard.
 */
class VSlider(ctx: Context) : View(ctx) {
    enum class Kind { SIZE, OPACITY }
    var kind = Kind.SIZE
        set(v) { field = v; invalidate() }
    /** Lay the slider on its side (value grows to the right). */
    var horizontal = false
        set(v) { field = v; invalidate() }
    var tint = C.ACCENT
        set(v) { field = v; invalidate() }
    var value = 0.5f
        set(v) { field = v.coerceIn(0f, 1f); invalidate() }
    var onChange: ((Float) -> Unit)? = null
    var onStart: (() -> Unit)? = null
    var onEnd: (() -> Unit)? = null
    private val bg = Paint(Paint.ANTI_ALIAS_FLAG)
    private val fill = Paint(Paint.ANTI_ALIAS_FLAG)
    private val border = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE; strokeWidth = 1.5f }
    private val grip = Paint(Paint.ANTI_ALIAS_FLAG).apply { strokeCap = Paint.Cap.ROUND }
    private val r = RectF()
    private val clip = android.graphics.Path()
    private var checker: android.graphics.BitmapShader? = null
    private var press = 0f
    private var pressAnim: android.animation.ValueAnimator? = null

    private fun pad() = context.dp(4).toFloat()

    private fun checkerShader(): android.graphics.BitmapShader {
        checker?.let { return it }
        val cell = context.dp(4)
        val b = android.graphics.Bitmap.createBitmap(cell * 2, cell * 2, android.graphics.Bitmap.Config.ARGB_8888)
        val cv = Canvas(b)
        cv.drawColor(0xFFFFFFFF.toInt())
        val pp = Paint().apply { color = 0xFFE6E3DA.toInt() }
        cv.drawRect(0f, 0f, cell.toFloat(), cell.toFloat(), pp)
        cv.drawRect(cell.toFloat(), cell.toFloat(), cell * 2f, cell * 2f, pp)
        return android.graphics.BitmapShader(b, android.graphics.Shader.TileMode.REPEAT, android.graphics.Shader.TileMode.REPEAT).also { checker = it }
    }

    private fun animatePress(to: Float) {
        pressAnim?.cancel()
        pressAnim = android.animation.ValueAnimator.ofFloat(press, to).apply {
            duration = 160
            interpolator = android.view.animation.DecelerateInterpolator()
            addUpdateListener { press = it.animatedValue as Float; invalidate() }
            start()
        }
    }

    override fun onDraw(c: Canvas) {
        if (horizontal) { c.save(); c.translate(width.toFloat(), 0f); c.rotate(90f) }
        val vw = if (horizontal) height else width
        val vh = if (horizontal) width else height
        val cx = vw / 2f
        val w = context.dp(24) + context.dp(6) * press
        val top = pad(); val bottom = vh - pad()
        r.set(cx - w / 2, top, cx + w / 2, bottom)
        val rad = w / 2
        clip.reset(); clip.addRoundRect(r, rad, rad, android.graphics.Path.Direction.CW)
        c.save()
        c.clipPath(clip)
        // track
        if (kind == Kind.OPACITY) { bg.shader = checkerShader(); c.drawRect(r, bg); bg.shader = null }
        else { bg.color = C.SURFACE2; c.drawRect(r, bg) }
        // fill
        val y = bottom - value * (bottom - top)
        if (kind == Kind.SIZE) {
            fill.shader = android.graphics.LinearGradient(0f, bottom, 0f, top, C.ACCENT_SOFT, C.ACCENT, android.graphics.Shader.TileMode.CLAMP)
            c.drawRect(r.left, y, r.right, bottom, fill)
        } else {
            val col = tint or 0xFF000000.toInt()
            fill.shader = android.graphics.LinearGradient(0f, bottom, 0f, top, col and 0x00FFFFFF, col, android.graphics.Shader.TileMode.CLAMP)
            c.drawRect(r.left, top, r.right, bottom, fill)
            // dim the part above the value so the level reads clearly
            fill.shader = null; fill.color = (C.SURFACE2 and 0x00FFFFFF) or 0xD0000000.toInt()
            c.drawRect(r.left, top, r.right, y, fill)
        }
        fill.shader = null
        // grip line at the top of the fill
        val gy = (y + context.dp(7)).coerceAtMost(bottom - context.dp(5)).coerceAtLeast(top + context.dp(5))
        grip.strokeWidth = context.dp(3).toFloat()
        grip.color = if (kind == Kind.SIZE || value > 0.35f) 0xF2FFFFFF.toInt() else C.TEXT2
        c.drawLine(cx - w * 0.22f, gy, cx + w * 0.22f, gy, grip)
        c.restore()
        border.color = C.STROKE
        c.drawRoundRect(r, rad, rad, border)
        if (horizontal) c.restore()
    }

    override fun onTouchEvent(e: MotionEvent): Boolean {
        val top = pad(); val bottom = (if (horizontal) width else height) - pad()
        fun set() {
            value = if (horizontal) ((e.x - top) / (bottom - top)).coerceIn(0f, 1f)
                    else 1f - ((e.y - top) / (bottom - top)).coerceIn(0f, 1f)
            onChange?.invoke(value)
        }
        when (e.actionMasked) {
            MotionEvent.ACTION_DOWN -> { parent?.requestDisallowInterceptTouchEvent(true); animatePress(1f); onStart?.invoke(); set() }
            MotionEvent.ACTION_MOVE -> set()
            MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> { animatePress(0f); onEnd?.invoke() }
        }
        return true
    }
}


/**
 * A row of buttons with ONE highlight pill behind them that glides smoothly to the
 * selected button (instead of each button switching its own background on and off).
 */
class SlidingRow(ctx: Context) : FrameLayout(ctx) {
    val row: LinearLayout = LinearLayout(ctx).apply { orientation = LinearLayout.HORIZONTAL; gravity = Gravity.CENTER_VERTICAL }
    private val pill = View(ctx).apply { background = rounded(C.ACCENT_DIM, ctx.dp(100).toFloat()); alpha = 0f }
    private var target: View? = null
    private var anim: android.animation.ValueAnimator? = null

    init {
        clipChildren = false
        addView(pill, LayoutParams(0, LayoutParams.MATCH_PARENT))
        addView(row, LayoutParams(LayoutParams.WRAP_CONTENT, LayoutParams.MATCH_PARENT))
        row.addOnLayoutChangeListener { _, _, _, _, _, _, _, _, _ -> target?.let { snap(it) } }
    }

    private fun snap(v: View) {
        if (v.width == 0) return
        if (anim?.isRunning == true) return
        pill.translationX = v.left.toFloat()
        val lp = pill.layoutParams; if (lp.width != v.width) { lp.width = v.width; pill.layoutParams = lp }
        pill.alpha = 1f
    }

    /** Moves the highlight to [v] (a child of [row]); null hides it. */
    fun moveTo(v: View?, animate: Boolean = true) {
        target = v
        anim?.cancel()
        if (v == null) { pill.animate().alpha(0f).setDuration(150).start(); return }
        if (v.width == 0 || !animate || pill.alpha == 0f) { post { anim = null; snap(v) }; return }
        val fromX = pill.translationX; val fromW = pill.layoutParams.width.toFloat()
        val toX = v.left.toFloat(); val toW = v.width.toFloat()
        anim = android.animation.ValueAnimator.ofFloat(0f, 1f).apply {
            duration = 280
            interpolator = android.view.animation.PathInterpolator(0.2f, 0f, 0f, 1f)
            addUpdateListener {
                val t = it.animatedValue as Float
                pill.translationX = fromX + (toX - fromX) * t
                val lp = pill.layoutParams; lp.width = (fromW + (toW - fromW) * t).toInt(); pill.layoutParams = lp
            }
            start()
        }
    }
}
