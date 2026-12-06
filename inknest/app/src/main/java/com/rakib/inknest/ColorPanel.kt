package com.rakib.inknest

import android.content.Context
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.RectF
import android.graphics.Shader
import android.graphics.SweepGradient
import android.text.InputType
import android.view.Gravity
import android.view.MotionEvent
import android.view.View
import android.view.inputmethod.EditorInfo
import android.widget.EditText
import android.widget.LinearLayout
import kotlin.math.atan2
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.min
import kotlin.math.sin
import kotlin.math.sqrt

/** Hue ring with a saturation/value square inside. */
class ColorWheelView(ctx: Context) : View(ctx) {
    val hsv = floatArrayOf(0f, 0f, 0f)
    var onChange: (() -> Unit)? = null
    private val ringPaint = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE }
    private val sq = Paint(Paint.ANTI_ALIAS_FLAG)
    private val mark = Paint(Paint.ANTI_ALIAS_FLAG).apply { style = Paint.Style.STROKE }
    private val r = RectF()
    private var dragRing = false

    fun setColor(c: Int) { Color.colorToHSV(c, hsv); invalidate() }
    fun color(): Int = Color.HSVToColor(hsv)

    private fun geo(): FloatArray {
        val cx = width / 2f; val cy = height / 2f
        val outer = min(width, height) / 2f - context.dp(3)
        val ring = outer * 0.17f
        val inner = outer - ring - context.dp(6)
        val half = inner / sqrt(2f)
        return floatArrayOf(cx, cy, outer, ring, half)
    }

    override fun onDraw(c: Canvas) {
        val g = geo(); val cx = g[0]; val cy = g[1]; val outer = g[2]; val ring = g[3]; val half = g[4]
        ringPaint.strokeWidth = ring
        ringPaint.shader = SweepGradient(cx, cy, intArrayOf(
            0xFFFF0000.toInt(), 0xFFFFFF00.toInt(), 0xFF00FF00.toInt(), 0xFF00FFFF.toInt(),
            0xFF0000FF.toInt(), 0xFFFF00FF.toInt(), 0xFFFF0000.toInt()), null)
        c.drawCircle(cx, cy, outer - ring / 2f, ringPaint)
        r.set(cx - half, cy - half, cx + half, cy + half)
        val hue = Color.HSVToColor(floatArrayOf(hsv[0], 1f, 1f))
        sq.shader = LinearGradient(r.left, 0f, r.right, 0f, Color.WHITE, hue, Shader.TileMode.CLAMP)
        c.drawRect(r, sq)
        sq.shader = LinearGradient(0f, r.top, 0f, r.bottom, 0x00000000, 0xFF000000.toInt(), Shader.TileMode.CLAMP)
        c.drawRect(r, sq)
        // markers
        val a = Math.toRadians(hsv[0].toDouble())
        val mr = outer - ring / 2f
        val mx = cx + (mr * cos(a)).toFloat(); val my = cy + (mr * sin(a)).toFloat()
        mark.strokeWidth = context.dp(3).toFloat(); mark.color = Color.WHITE
        c.drawCircle(mx, my, ring / 2f - 1f, mark)
        val sx = r.left + hsv[1] * r.width(); val sy = r.top + (1f - hsv[2]) * r.height()
        mark.color = 0xFF000000.toInt(); mark.strokeWidth = context.dp(3).toFloat()
        c.drawCircle(sx, sy, context.dp(8).toFloat(), mark)
        mark.color = Color.WHITE; mark.strokeWidth = context.dp(2).toFloat()
        c.drawCircle(sx, sy, context.dp(8).toFloat(), mark)
    }

    override fun onTouchEvent(e: MotionEvent): Boolean {
        val g = geo(); val cx = g[0]; val cy = g[1]; val outer = g[2]; val ring = g[3]; val half = g[4]
        val dx = e.x - cx; val dy = e.y - cy
        if (e.actionMasked == MotionEvent.ACTION_DOWN) {
            parent?.requestDisallowInterceptTouchEvent(true)
            val d = hypot(dx, dy)
            dragRing = d > outer - ring - context.dp(8)
        }
        if (e.actionMasked == MotionEvent.ACTION_DOWN || e.actionMasked == MotionEvent.ACTION_MOVE) {
            if (dragRing) {
                var deg = Math.toDegrees(atan2(dy, dx).toDouble()).toFloat()
                if (deg < 0) deg += 360f
                hsv[0] = deg
            } else {
                hsv[1] = ((e.x - (cx - half)) / (2 * half)).coerceIn(0f, 1f)
                hsv[2] = 1f - ((e.y - (cy - half)) / (2 * half)).coerceIn(0f, 1f)
            }
            invalidate()
            onChange?.invoke()
        }
        return true
    }
}

class ColorPanel(private val a: DrawActivity) {
    val view: View
    private var tab = 0
    private val body: LinearLayout = a.vbox()
    private val tabs: LinearLayout = a.hbox()
    private val previous = a.color
    private var wheel: ColorWheelView? = null
    private var hexField: EditText? = null
    private var rgbText: android.widget.TextView? = null
    private var currentSwatch: View? = null
    private var sliderBox: LinearLayout? = null

    companion object {
        val GRAPHITE = intArrayOf(0xFFFFFFFF.toInt(), 0xFFE6E6E6.toInt(), 0xFFCCCCCC.toInt(), 0xFFB0B0B0.toInt(), 0xFF949494.toInt(),
            0xFF777777.toInt(), 0xFF5C5C5C.toInt(), 0xFF424242.toInt(), 0xFF2B2B2E.toInt(), 0xFF121212.toInt())
        val SKIN = intArrayOf(0xFFFDE7D6.toInt(), 0xFFF5CFB3.toInt(), 0xFFE9B48F.toInt(), 0xFFD49A73.toInt(), 0xFFB97C57.toInt(),
            0xFF96603F.toInt(), 0xFF6E432A.toInt(), 0xFF4A2C1C.toInt(), 0xFFF2B8A2.toInt(), 0xFFC97B6B.toInt())
        val BASIC = intArrayOf(0xFF22D3EE.toInt(), 0xFFEF4444.toInt(), 0xFF3B82F6.toInt(), 0xFF2563EB.toInt(), 0xFF14B8A6.toInt(),
            0xFF22C55E.toInt(), 0xFFF59E0B.toInt(), 0xFFF97316.toInt(), 0xFFFBBF24.toInt(), 0xFFA3E635.toInt(),
            0xFF84CC16.toInt(), 0xFF16A34A.toInt(), 0xFF4ADE80.toInt(), 0xFFEAB308.toInt(), 0xFFFDE047.toInt(),
            0xFFFB7185.toInt(), 0xFFE11D48.toInt(), 0xFFC026D3.toInt(), 0xFF9333EA.toInt(), 0xFF6366F1.toInt())
    }

    init {
        val content = a.vbox()
        content.addView(tabs, llp(MATCH, WRAP))
        content.addView(body, llp(MATCH, WRAP).apply { topMargin = a.dp(8) })
        val picker = IconButton(a, Icon.PICKER).onClick { a.armEyedropper() }
        view = a.panelCard(a.getString(R.string.color_studio), a.panelMaxHeight(), listOf(picker), { a.closePanel() }, content)
        build()
    }

    private fun build() {
        tabs.removeAllViews()
        val names = listOf(R.string.tab_wheel, R.string.tab_sliders, R.string.tab_palettes)
        names.forEachIndexed { i, res ->
            tabs.addView(a.chip(a.getString(res), tab == i) { tab = i; build() }, llp(0, WRAP, 1f).apply { if (i > 0) leftMargin = a.dp(6) })
        }
        body.removeAllViews()
        wheel = null; hexField = null; rgbText = null; currentSwatch = null; sliderBox = null
        when (tab) {
            0 -> buildWheel()
            1 -> buildSliders()
            else -> buildPalettes()
        }
    }

    /** Called when the colour changed elsewhere (eyedropper, swatch). */
    fun refresh() {
        wheel?.setColor(a.color)
        updateInfo()
        if (tab == 1) { body.removeAllViews(); buildSliders() }
    }

    private fun updateInfo() {
        val c = a.color
        hexField?.setText(String.format("#%06X", c and 0xFFFFFF))
        rgbText?.text = "${Color.red(c)}, ${Color.green(c)}, ${Color.blue(c)}"
        currentSwatch?.background = rounded(c or 0xFF000000.toInt(), a.dp(10).toFloat())
    }

    private fun buildWheel() {
        val row = a.hbox(); row.gravity = Gravity.TOP
        val w = ColorWheelView(a)
        w.setColor(a.color)
        w.onChange = { a.setColor(w.color()); updateInfo() }
        wheel = w
        row.addView(w, llp(0, a.dp(196), 1.25f))
        val side = a.vbox()
        side.addView(a.label(a.getString(R.string.color_preview), 11f, C.TEXT2))
        val pv = a.hbox()
        val cur = View(a); currentSwatch = cur
        val prev = View(a).apply {
            background = rounded(previous or 0xFF000000.toInt(), a.dp(10).toFloat())
            setOnClickListener { a.setColor(previous); refresh() }
        }
        pv.addView(cur, llp(0, a.dp(40), 1f))
        pv.addView(prev, llp(0, a.dp(40), 1f).apply { leftMargin = a.dp(4) })
        side.addView(pv, llp(MATCH, WRAP).apply { topMargin = a.dp(4) })
        val cap = a.hbox()
        cap.addView(a.label(a.getString(R.string.current), 10f, C.TEXT2).apply { gravity = Gravity.CENTER }, llp(0, WRAP, 1f))
        cap.addView(a.label(a.getString(R.string.previous), 10f, C.TEXT2).apply { gravity = Gravity.CENTER }, llp(0, WRAP, 1f))
        side.addView(cap)
        side.addView(a.label("HEX", 11f, C.TEXT2).apply { setPadding(0, a.dp(8), 0, a.dp(2)) })
        val et = EditText(a).apply {
            textSize = 13f; setTextColor(C.TEXT); setSingleLine()
            inputType = InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_FLAG_CAP_CHARACTERS
            imeOptions = EditorInfo.IME_ACTION_DONE
            background = rounded(C.SURFACE2, a.dp(10).toFloat())
            setPadding(a.dp(10), a.dp(6), a.dp(10), a.dp(6))
            setOnEditorActionListener { v, _, _ ->
                val t = v.text.toString().trim().removePrefix("#")
                val c = t.toLongOrNull(16)
                if (c != null && t.length == 6) { a.setColor((c.toInt()) or 0xFF000000.toInt()); refresh() }
                false
            }
        }
        hexField = et
        side.addView(et, llp(MATCH, WRAP))
        side.addView(a.label("RGB", 11f, C.TEXT2).apply { setPadding(0, a.dp(8), 0, a.dp(2)) })
        val rgb = a.label("", 13f).apply { background = rounded(C.SURFACE2, a.dp(10).toFloat()); setPadding(a.dp(10), a.dp(7), a.dp(10), a.dp(7)) }
        rgbText = rgb
        side.addView(rgb, llp(MATCH, WRAP))
        row.addView(side, llp(0, WRAP, 1f).apply { leftMargin = a.dp(10) })
        body.addView(row, llp(MATCH, WRAP))
        updateInfo()

        val hist = a.prefs.history
        if (hist.isNotEmpty()) {
            body.addView(a.sectionTitle(a.getString(R.string.recent_colors)))
            body.addView(swatchGrid(hist.toIntArray(), 10, null))
        }
        body.addView(a.sectionTitle(a.getString(R.string.quick_swatches)))
        body.addView(swatchGrid(BASIC, 10, null))
    }

    private fun buildSliders() {
        val c = a.color
        val hsv = FloatArray(3); Color.colorToHSV(c, hsv)
        val box = a.vbox(); sliderBox = box
        val cur = View(a).apply { background = rounded(c or 0xFF000000.toInt(), a.dp(10).toFloat()) }
        box.addView(cur, llp(MATCH, a.dp(36)))
        fun setHsv() { a.setColor(Color.HSVToColor(hsv)); cur.background = rounded(a.color, a.dp(10).toFloat()) }
        box.addView(a.sliderRow(a.getString(R.string.hue), 360, hsv[0].toInt(), { "$it°" }) { hsv[0] = it.toFloat(); setHsv() })
        box.addView(a.sliderRow(a.getString(R.string.saturation), 100, (hsv[1] * 100).toInt(), { "$it%" }) { hsv[1] = it / 100f; setHsv() })
        box.addView(a.sliderRow(a.getString(R.string.brightness), 100, (hsv[2] * 100).toInt(), { "$it%" }) { hsv[2] = it / 100f; setHsv() })
        val rgb = intArrayOf(Color.red(c), Color.green(c), Color.blue(c))
        fun setRgb() { a.setColor(Color.rgb(rgb[0], rgb[1], rgb[2])); cur.background = rounded(a.color, a.dp(10).toFloat()) }
        box.addView(a.sliderRow(a.getString(R.string.red), 255, rgb[0], { "$it" }) { rgb[0] = it; setRgb() })
        box.addView(a.sliderRow(a.getString(R.string.green), 255, rgb[1], { "$it" }) { rgb[1] = it; setRgb() })
        box.addView(a.sliderRow(a.getString(R.string.blue), 255, rgb[2], { "$it" }) { rgb[2] = it; setRgb() })
        body.addView(box, llp(MATCH, WRAP))
    }

    private fun buildPalettes() {
        body.addView(a.sectionTitle(a.getString(R.string.palette_graphite)))
        body.addView(swatchGrid(GRAPHITE, 10, null))
        body.addView(a.sectionTitle(a.getString(R.string.palette_skin)))
        body.addView(swatchGrid(SKIN, 10, null))
        body.addView(a.sectionTitle(a.getString(R.string.palette_basic)))
        body.addView(swatchGrid(BASIC, 10, null))
        val head = a.hbox()
        head.addView(a.sectionTitle(a.getString(R.string.palette_mine)), llp(0, WRAP, 1f))
        head.addView(a.actionButton("+ " + a.getString(R.string.add_current)) {
            val l = a.prefs.mySwatches.toMutableList()
            if (!l.contains(a.color)) { l.add(a.color); a.prefs.mySwatches = l.takeLast(40) }
            build()
        })
        body.addView(head, llp(MATCH, WRAP))
        val mine = a.prefs.mySwatches
        if (mine.isEmpty()) body.addView(a.label(a.getString(R.string.palette_mine_empty), 12f, C.TEXT2))
        else body.addView(swatchGrid(mine.toIntArray(), 10) { c ->
            a.prefs.mySwatches = a.prefs.mySwatches.filter { it != c }
            build()
        })
    }

    private fun swatchGrid(colors: IntArray, cols: Int, onLong: ((Int) -> Unit)?): LinearLayout {
        val box = a.vbox()
        var row: LinearLayout? = null
        colors.forEachIndexed { i, c ->
            if (i % cols == 0) row = a.hbox().also { box.addView(it, llp(MATCH, WRAP).apply { topMargin = a.dp(5) }) }
            val v = View(a).apply {
                background = rounded(c or 0xFF000000.toInt(), a.dp(7).toFloat(), 0x33FFFFFF, 1)
                setOnClickListener { a.setColor(c); a.prefs.pushHistory(c or 0xFF000000.toInt()); refresh() }
                if (onLong != null) setOnLongClickListener { onLong(c); true }
            }
            row!!.addView(v, llp(0, a.dp(26), 1f).apply { if (i % cols != 0) leftMargin = a.dp(5) })
        }
        val rest = colors.size % cols
        if (rest != 0) for (k in rest until cols) row!!.addView(View(a), llp(0, a.dp(26), 1f).apply { leftMargin = a.dp(5) })
        return box
    }
}
