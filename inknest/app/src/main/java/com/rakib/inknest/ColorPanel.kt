package com.rakib.inknest

import kotlin.math.roundToInt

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
    private val body: LinearLayout = a.vbox()
    private val previous = a.color
    private var wheel: ColorWheelView? = null
    private var hexField: EditText? = null
    private var rgbText: android.widget.TextView? = null
    private var currentSwatch: View? = null
    private val headerDot = ColorDot(a)
    private var showSliders = false
    private var palettePage = false
    private val swatchViews = ArrayList<Pair<View, Int>>()

    companion object {
        val GRAPHITE = intArrayOf(0xFFFFFFFF.toInt(), 0xFFE6E6E6.toInt(), 0xFFCCCCCC.toInt(), 0xFFB0B0B0.toInt(), 0xFF949494.toInt(),
            0xFF777777.toInt(), 0xFF5C5C5C.toInt(), 0xFF424242.toInt(), 0xFF2B2B2E.toInt(), 0xFF121212.toInt())
        val SKIN = intArrayOf(0xFFFDE7D6.toInt(), 0xFFF5CFB3.toInt(), 0xFFE9B48F.toInt(), 0xFFD49A73.toInt(), 0xFFB97C57.toInt(),
            0xFF96603F.toInt(), 0xFF6E432A.toInt(), 0xFF4A2C1C.toInt(), 0xFFF2B8A2.toInt(), 0xFFC97B6B.toInt())
        val BASIC = intArrayOf(0xFF1F1E1B.toInt(), 0xFFEF4444.toInt(), 0xFF3B82F6.toInt(), 0xFF2563EB.toInt(), 0xFF14B8A6.toInt(),
            0xFF22C55E.toInt(), 0xFFF59E0B.toInt(), 0xFFF97316.toInt(), 0xFFFBBF24.toInt(), 0xFFA3E635.toInt(),
            0xFF84CC16.toInt(), 0xFF16A34A.toInt(), 0xFF4ADE80.toInt(), 0xFFEAB308.toInt(), 0xFFFDE047.toInt(),
            0xFFFB7185.toInt(), 0xFFE11D48.toInt(), 0xFFC026D3.toInt(), 0xFF9333EA.toInt(), 0xFF6366F1.toInt())
    }

    // ------------------------------------------------------------ colour sets

    private fun builtIn(): LinkedHashMap<String, IntArray> = linkedMapOf(
        a.getString(R.string.palette_basic) to BASIC,
        a.getString(R.string.palette_graphite) to GRAPHITE,
        a.getString(R.string.palette_skin) to SKIN
    )

    private fun userSets(): LinkedHashMap<String, MutableList<Int>> {
        val out = LinkedHashMap<String, MutableList<Int>>()
        val raw = a.prefs.palettes
        if (raw.isEmpty()) {
            // first run: keep colours saved by the old version
            val mine = a.prefs.mySwatches
            if (mine.isNotEmpty()) out[a.getString(R.string.palette_mine)] = mine.toMutableList()
            saveSets(out)
            return out
        }
        try {
            val o = org.json.JSONObject(raw)
            // Parse into a temporary map and only return it whole: the old code returned the
            // partially-filled map on a mid-parse failure, and the next save then permanently
            // deleted every set that had not been parsed yet.
            val parsed = LinkedHashMap<String, MutableList<Int>>()
            for (k in o.keys()) {
                val arr = o.getJSONArray(k)
                parsed[k] = (0 until arr.length()).map { arr.getInt(it) }.toMutableList()
            }
            return parsed
        } catch (_: Exception) { }
        return out
    }

    /** A set name is usable when it is not blank and does not collide with a built-in set
     *  (which colorsOf() would prefer) or another user set (which it would overwrite). */
    private fun isSetNameFree(n: String): Boolean {
        val t = n.trim()
        return t.isNotEmpty() && !builtIn().containsKey(t) && !userSets().containsKey(t)
    }

    private fun saveSets(sets: Map<String, List<Int>>) {
        val o = org.json.JSONObject()
        for ((k, v) in sets) o.put(k, org.json.JSONArray(v))
        a.prefs.palettes = o.toString()
    }

    private fun activeName(): String {
        val n = a.prefs.activePalette
        return if (n.isNotEmpty() && (builtIn().containsKey(n) || userSets().containsKey(n))) n else a.getString(R.string.palette_basic)
    }

    private fun colorsOf(name: String): IntArray = builtIn()[name] ?: userSets()[name]?.toIntArray() ?: BASIC

    // ------------------------------------------------------------ build

    init {
        headerDot.color = a.color
        val picker = IconButton(a, Icon.PICKER).onClick { a.armEyedropper() }
        picker.tooltipText = a.getString(R.string.eyedropper)
        view = a.panelCard(a.getString(R.string.color_studio), a.panelMaxHeight(), listOf(headerDot, picker), { a.closePanel() }, body)
        build()
    }

    private fun build() {
        body.removeAllViews()
        swatchViews.clear()
        wheel = null; hexField = null; rgbText = null; currentSwatch = null
        if (palettePage) buildPalettes() else buildMain()
    }

    /** Called when the colour changed elsewhere (eyedropper, swatch). */
    fun refresh() {
        headerDot.color = a.color
        wheel?.setColor(a.color)
        updateInfo()
        markSwatches()
    }

    private fun pick(c: Int) {
        a.setColor(c)
        a.prefs.pushHistory(c or 0xFF000000.toInt())
        refresh()
    }

    private fun updateInfo() {
        val c = a.color
        hexField?.let { if (!it.hasFocus()) it.setText(String.format("%06X", c and 0xFFFFFF)) }
        rgbText?.text = "R ${Color.red(c)}   G ${Color.green(c)}   B ${Color.blue(c)}"
        currentSwatch?.background = rounded(c or 0xFF000000.toInt(), a.dp(12).toFloat(), C.STROKE, 1)
    }

    private fun markSwatches() {
        for ((v, c) in swatchViews) {
            val sel = (c or 0xFF000000.toInt()) == (a.color or 0xFF000000.toInt())
            v.background = rounded(c or 0xFF000000.toInt(), a.dp(8).toFloat(), if (sel) C.ACCENT else 0x22000000, if (sel) a.dp(3) else 1)
            v.scaleX = if (sel) 1.08f else 1f; v.scaleY = v.scaleX
        }
    }

    private fun buildMain() {
        val row = a.hbox(); row.gravity = Gravity.TOP
        val w = ColorWheelView(a)
        w.setColor(a.color)
        w.onChange = { a.setColor(w.color()); headerDot.color = a.color; updateInfo(); markSwatches() }
        wheel = w
        row.addView(w, llp(0, a.dp(196), 1.25f))
        val side = a.vbox()
        val pv = a.hbox()
        val cur = View(a); currentSwatch = cur
        val prev = View(a).apply {
            background = rounded(previous or 0xFF000000.toInt(), a.dp(12).toFloat(), C.STROKE, 1)
            setOnClickListener { pick(previous) }
        }
        pv.addView(cur, llp(0, a.dp(42), 1f))
        pv.addView(prev, llp(0, a.dp(42), 1f).apply { leftMargin = a.dp(4) })
        side.addView(pv, llp(MATCH, WRAP))
        val cap = a.hbox()
        cap.addView(a.label(a.getString(R.string.current), 10f, C.TEXT2).apply { gravity = Gravity.CENTER }, llp(0, WRAP, 1f))
        cap.addView(a.label(a.getString(R.string.previous), 10f, C.TEXT2).apply { gravity = Gravity.CENTER }, llp(0, WRAP, 1f))
        side.addView(cap)
        side.addView(a.label(a.getString(R.string.hex_code), 11f, C.TEXT2).apply { setPadding(0, a.dp(8), 0, a.dp(2)) })
        val hexRow = a.hbox()
        hexRow.background = rounded(C.SURFACE, a.dp(12).toFloat(), C.STROKE, 1)
        hexRow.setPadding(a.dp(10), 0, a.dp(4), 0)
        hexRow.addView(a.label("#", 15f, C.TEXT2, true))
        val et = EditText(a).apply {
            textSize = 15f; setTextColor(C.TEXT); setSingleLine(); background = null
            typeface = android.graphics.Typeface.MONOSPACE
            inputType = InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_FLAG_CAP_CHARACTERS or InputType.TYPE_TEXT_FLAG_NO_SUGGESTIONS
            imeOptions = EditorInfo.IME_ACTION_DONE
            filters = arrayOf(android.text.InputFilter.LengthFilter(6))
            setPadding(a.dp(2), a.dp(8), a.dp(2), a.dp(8))
            addTextChangedListener(object : android.text.TextWatcher {
                override fun beforeTextChanged(s: CharSequence?, st: Int, c: Int, af: Int) {}
                override fun onTextChanged(s: CharSequence?, st: Int, b: Int, c: Int) {}
                override fun afterTextChanged(s: android.text.Editable?) {
                    val t = s?.toString()?.trim() ?: return
                    if (t.length == 6 && hasFocus()) {
                        val v = t.toLongOrNull(16)
                        if (v == null) { a.toast(a.getString(R.string.hex_invalid)); return }
                        a.setColor(v.toInt() or 0xFF000000.toInt())
                        headerDot.color = a.color; wheel?.setColor(a.color); markSwatches()
                        currentSwatch?.background = rounded(a.color, a.dp(12).toFloat(), C.STROKE, 1)
                        rgbText?.text = "R ${Color.red(a.color)}   G ${Color.green(a.color)}   B ${Color.blue(a.color)}"
                    }
                }
            })
            setOnEditorActionListener { v, _, _ -> v.clearFocus(); a.prefs.pushHistory(a.color); false }
        }
        hexField = et
        hexRow.addView(et, llp(0, WRAP, 1f))
        side.addView(hexRow, llp(MATCH, WRAP))
        val rgb = a.label("", 11f, C.TEXT2).apply { setPadding(a.dp(2), a.dp(6), 0, 0) }
        rgbText = rgb
        side.addView(rgb)
        row.addView(side, llp(0, WRAP, 1f).apply { leftMargin = a.dp(12) })
        body.addView(row, llp(MATCH, WRAP))
        updateInfo()

        body.addView(a.chip(a.getString(if (showSliders) R.string.hide_sliders else R.string.show_sliders), showSliders) {
            showSliders = !showSliders; build()
        }, llp(WRAP, WRAP).apply { topMargin = a.dp(10) })
        if (showSliders) body.addView(sliders())

        val hist = a.prefs.history
        if (hist.isNotEmpty()) {
            body.addView(a.sectionTitle(a.getString(R.string.recent_colors)))
            body.addView(swatchGrid(hist.toIntArray(), 10, null))
        }

        // The colour set in use, shown small; tap its name to see all sets.
        val name = activeName()
        val user = userSets().containsKey(name)
        val head = a.hbox()
        head.setPadding(0, a.dp(14), 0, a.dp(4))
        val title = a.hbox()
        title.addView(android.widget.ImageView(a).apply { setImageDrawable(IconDrawable(Icon.PALETTE, C.TEXT2)) }, llp(a.dp(18), a.dp(18)))
        title.addView(a.label(name, 13f, C.TEXT, true), llp(WRAP, WRAP).apply { leftMargin = a.dp(6) })
        title.addView(android.widget.ImageView(a).apply { setImageDrawable(IconDrawable(Icon.CHEVRON_RIGHT, C.TEXT2)) }, llp(a.dp(18), a.dp(18)))
        title.setOnClickListener { palettePage = true; build() }
        head.addView(title, llp(0, WRAP, 1f))
        if (user) head.addView(a.actionButton("+ " + a.getString(R.string.add_current)) {
            val sets = userSets()
            val l = sets[name] ?: mutableListOf()
            if (!l.contains(a.color)) { l.add(a.color); sets[name] = l; saveSets(sets) }
            build()
        })
        body.addView(head, llp(MATCH, WRAP))
        val remove: ((Int) -> Unit)? = if (user) ({ c: Int ->
            val sets = userSets(); sets[name]?.remove(c); saveSets(sets); build()
        }) else null
        body.addView(swatchGrid(colorsOf(name), 10, remove))
        if (user) body.addView(a.label(a.getString(R.string.palette_mine_empty), 11f, C.TEXT2).apply { setPadding(0, a.dp(4), 0, 0) })
        markSwatches()
    }

    private fun sliders(): View {
        val c = a.color
        val hsv = FloatArray(3); Color.colorToHSV(c, hsv)
        val rgb = intArrayOf(Color.red(c), Color.green(c), Color.blue(c))
        val box = a.vbox()
        // SeekBars in order: hue, saturation, brightness, red, green, blue. sliderRow only
        // calls onChange for user drags, so updating the other group's progress here moves
        // its thumbs/labels without recursion — the old code left them showing stale values
        // and the next drag jumped from the stale value.
        val bars = ArrayList<android.widget.SeekBar>()
        fun barOf(row: View): android.widget.SeekBar = (row as android.widget.LinearLayout).getChildAt(1) as android.widget.SeekBar
        fun setHsv() {
            val c2 = Color.HSVToColor(hsv)
            rgb[0] = Color.red(c2); rgb[1] = Color.green(c2); rgb[2] = Color.blue(c2)
            bars[3].progress = rgb[0]; bars[4].progress = rgb[1]; bars[5].progress = rgb[2]
            pickQuiet(c2)
        }
        fun setRgb() {
            val c2 = Color.rgb(rgb[0], rgb[1], rgb[2])
            Color.colorToHSV(c2, hsv)
            bars[0].progress = hsv[0].toInt(); bars[1].progress = (hsv[1] * 100).toInt(); bars[2].progress = (hsv[2] * 100).toInt()
            pickQuiet(c2)
        }
        val rows = listOf(
            a.sliderRow(a.getString(R.string.hue), 360, hsv[0].toInt(), { "$it°" }) { hsv[0] = it.toFloat(); setHsv() },
            a.sliderRow(a.getString(R.string.saturation), 100, (hsv[1] * 100).toInt(), { "$it%" }) { hsv[1] = it / 100f; setHsv() },
            a.sliderRow(a.getString(R.string.brightness), 100, (hsv[2] * 100).toInt(), { "$it%" }) { hsv[2] = it / 100f; setHsv() },
            a.sliderRow(a.getString(R.string.red), 255, rgb[0], { "$it" }) { rgb[0] = it; setRgb() },
            a.sliderRow(a.getString(R.string.green), 255, rgb[1], { "$it" }) { rgb[1] = it; setRgb() },
            a.sliderRow(a.getString(R.string.blue), 255, rgb[2], { "$it" }) { rgb[2] = it; setRgb() }
        )
        for (r in rows) { bars.add(barOf(r)); box.addView(r) }
        return box
    }

    private fun pickQuiet(c: Int) {
        a.setColor(c)
        headerDot.color = a.color
        wheel?.setColor(a.color)
        updateInfo(); markSwatches()
    }

    private fun buildPalettes() {
        val head = a.hbox()
        head.addView(IconButton(a, Icon.CHEVRON_LEFT, null, 20).onClick { palettePage = false; build() }, llp(a.dp(36), a.dp(36)))
        head.addView(a.label(a.getString(R.string.color_sets), 16f, C.TEXT, true), llp(0, WRAP, 1f).apply { leftMargin = a.dp(4) })
        body.addView(head, llp(MATCH, WRAP))
        val active = activeName()
        fun setRow(n: String, colors: IntArray, user: Boolean) {
            val r = a.vbox()
            r.setPadding(a.dp(12), a.dp(10), a.dp(12), a.dp(10))
            r.background = if (n == active) rounded(C.ACCENT_DIM, a.dp(14).toFloat(), C.ACCENT, a.dp(1.5f)) else rounded(C.SURFACE, a.dp(14).toFloat(), C.STROKE, 1)
            r.addView(a.label(n, 13f, if (n == active) C.ACCENT else C.TEXT, true))
            val strip = a.hbox()
            for (c in colors.take(12)) strip.addView(View(a).apply { background = rounded(c or 0xFF000000.toInt(), a.dp(5).toFloat(), 0x22000000, 1) }, llp(0, a.dp(18), 1f).apply { rightMargin = a.dp(3) })
            if (colors.isEmpty()) strip.addView(a.label(a.getString(R.string.palette_empty), 11f, C.TEXT2))
            r.addView(strip, llp(MATCH, WRAP).apply { topMargin = a.dp(6) })
            r.setOnClickListener { a.prefs.activePalette = n; palettePage = false; build() }
            if (user) r.setOnLongClickListener {
                a.dialogBuilder().setTitle(n).setItems(arrayOf(a.getString(R.string.rename), a.getString(R.string.delete))) { _, which ->
                    val sets = userSets()
                    if (which == 0) a.askText(a.getString(R.string.rename), n) { nn ->
                        val t = nn.trim()
                        if (t.isEmpty() || t == n) { build(); return@askText }
                        if (!isSetNameFree(t)) { a.toast(a.getString(R.string.palette_name_taken)); return@askText }
                        val l = sets.remove(n) ?: mutableListOf(); sets[t] = l; saveSets(sets)
                        if (a.prefs.activePalette == n) a.prefs.activePalette = t
                        build()
                    } else { sets.remove(n); saveSets(sets); build() }
                }.show()
                true
            }
            body.addView(r, llp(MATCH, WRAP).apply { topMargin = a.dp(6) })
        }
        for ((n, c) in builtIn()) setRow(n, c, false)
        for ((n, c) in userSets()) setRow(n, c.toIntArray(), true)
        body.addView(a.actionButton("+ " + a.getString(R.string.new_color_set), primary = true) {
            a.askText(a.getString(R.string.new_color_set), a.getString(R.string.palette_mine)) { n ->
                val t = n.trim()
                if (!isSetNameFree(t)) { a.toast(a.getString(R.string.palette_name_taken)); return@askText }
                val sets = userSets()
                sets[t] = mutableListOf(a.color)
                saveSets(sets); a.prefs.activePalette = t; palettePage = false; build()
            }
        }, llp(MATCH, WRAP).apply { topMargin = a.dp(10) })
        body.addView(a.actionButton(a.getString(R.string.import_palette)) {
            val i = android.content.Intent(android.content.Intent.ACTION_OPEN_DOCUMENT).addCategory(android.content.Intent.CATEGORY_OPENABLE).setType("*/*")
            a.startActivityForResult(i, DrawActivity.REQ_PALETTE)
        }, llp(MATCH, WRAP).apply { topMargin = a.dp(6) })
        body.addView(a.label(a.getString(R.string.color_sets_hint), 11f, C.TEXT2).apply { setPadding(0, a.dp(6), 0, 0) })
    }

    /** Adds a colour set from an .ase / .aco / .gpl / .txt (hex) file. */
    fun importPalette(uri: android.net.Uri) {
        val name = try {
            a.contentResolver.query(uri, arrayOf(android.provider.OpenableColumns.DISPLAY_NAME), null, null, null)?.use { c ->
                if (c.moveToFirst()) c.getString(0) else null
            }
        } catch (_: Throwable) { null } ?: "Palette"
        val bytes = try { a.contentResolver.openInputStream(uri)?.use { it.readBytes() } } catch (_: Throwable) { null }
        val colors = if (bytes == null) emptyList() else PaletteFile.parse(bytes)
        if (colors.isEmpty()) { a.toast(a.getString(R.string.palette_import_failed)); return }
        val sets = userSets()
        var n = name.substringBeforeLast('.').take(30).ifEmpty { "Palette" }
        var k = 2
        val base = n
        while (sets.containsKey(n) || builtIn().containsKey(n)) n = "$base ${k++}"
        sets[n] = colors.take(256).toMutableList()
        saveSets(sets)
        a.prefs.activePalette = n
        a.toast(a.getString(R.string.palette_imported, min(colors.size, 256)))
        build()
    }

    private fun swatchGrid(colors: IntArray, cols: Int, onLong: ((Int) -> Unit)?): LinearLayout {
        val box = a.vbox()
        var row: LinearLayout? = null
        colors.forEachIndexed { i, c ->
            if (i % cols == 0) row = a.hbox().also { box.addView(it, llp(MATCH, WRAP).apply { topMargin = a.dp(6) }) }
            val v = View(a).apply {
                setOnClickListener { pick(c) }
                if (onLong != null) setOnLongClickListener { onLong(c); true }
            }
            swatchViews.add(v to c)
            row!!.addView(v, llp(0, a.dp(28), 1f).apply { if (i % cols != 0) leftMargin = a.dp(5) })
        }
        val rest = colors.size % cols
        if (rest != 0) for (k in rest until cols) row!!.addView(View(a), llp(0, a.dp(28), 1f).apply { leftMargin = a.dp(5) })
        return box
    }
}


/** Reads colour swatches from Adobe .ase / .aco, GIMP .gpl or plain hex lists. */
object PaletteFile {
    fun parse(b: ByteArray): List<Int> = try {
        when {
            b.size > 12 && b[0] == 'A'.code.toByte() && b[1] == 'S'.code.toByte() && b[2] == 'E'.code.toByte() && b[3] == 'F'.code.toByte() -> ase(b)
            b.size > 4 && b[0].toInt() == 0 && (b[1].toInt() == 1 || b[1].toInt() == 2) -> aco(b)
            else -> text(String(b))
        }
    } catch (_: Throwable) { emptyList() }

    private fun clamp(v: Double) = (v * 255.0).roundToInt().coerceIn(0, 255)
    private fun rgb(r: Double, g: Double, bl: Double) = (0xFF shl 24) or (clamp(r) shl 16) or (clamp(g) shl 8) or clamp(bl)

    private fun ase(b: ByteArray): List<Int> {
        val bb = java.nio.ByteBuffer.wrap(b).order(java.nio.ByteOrder.BIG_ENDIAN)
        bb.position(12)
        val out = ArrayList<Int>()
        while (bb.remaining() >= 6) {
            val type = bb.short.toInt() and 0xFFFF
            val len = bb.int
            val start = bb.position()
            if (type == 0x0001 && len > 0) {
                val nameLen = bb.short.toInt() and 0xFFFF
                bb.position(bb.position() + nameLen * 2)
                val model = String(byteArrayOf(bb.get(), bb.get(), bb.get(), bb.get())).trim()
                when (model) {
                    "RGB" -> out.add(rgb(bb.float.toDouble(), bb.float.toDouble(), bb.float.toDouble()))
                    "CMYK" -> { val c = bb.float; val m = bb.float; val y = bb.float; val k = bb.float
                        out.add(rgb(((1 - c) * (1 - k)).toDouble(), ((1 - m) * (1 - k)).toDouble(), ((1 - y) * (1 - k)).toDouble())) }
                    "Gray" -> { val g = bb.float.toDouble(); out.add(rgb(g, g, g)) }
                    "LAB" -> { val l = bb.float * 100.0; val aa = bb.float.toDouble(); val bv = bb.float.toDouble(); out.add(lab(l, aa, bv)) }
                }
            }
            bb.position(start + len)
        }
        return out
    }

    private fun lab(l: Double, a: Double, b: Double): Int {
        var y = (l + 16) / 116; var x = a / 500 + y; var z = y - b / 200
        fun f(t: Double) = if (t * t * t > 0.008856) t * t * t else (t - 16.0 / 116) / 7.787
        x = 0.95047 * f(x); y = f(y); z = 1.08883 * f(z)
        fun g(c: Double) = if (c > 0.0031308) 1.055 * Math.pow(c, 1 / 2.4) - 0.055 else 12.92 * c
        return rgb(g(x * 3.2406 + y * -1.5372 + z * -0.4986), g(x * -0.9689 + y * 1.8758 + z * 0.0415), g(x * 0.0557 + y * -0.2040 + z * 1.0570))
    }

    private fun aco(b: ByteArray): List<Int> {
        val bb = java.nio.ByteBuffer.wrap(b).order(java.nio.ByteOrder.BIG_ENDIAN)
        bb.short
        val n = bb.short.toInt() and 0xFFFF
        val out = ArrayList<Int>()
        for (i in 0 until n) {
            if (bb.remaining() < 10) break
            val space = bb.short.toInt()
            val w = IntArray(4) { bb.short.toInt() and 0xFFFF }
            when (space) {
                0 -> out.add(rgb(w[0] / 65535.0, w[1] / 65535.0, w[2] / 65535.0))
                1 -> out.add(android.graphics.Color.HSVToColor(floatArrayOf(w[0] / 65535f * 360f, w[1] / 65535f, w[2] / 65535f)))
                2 -> { val c = w[0] / 65535.0; val m = w[1] / 65535.0; val y = w[2] / 65535.0; val k = w[3] / 65535.0
                    out.add(rgb(c * k, m * k, y * k)) } // Photoshop stores CMYK inverted
                8 -> { val g = 1 - w[0] / 10000.0; out.add(rgb(g, g, g)) }
            }
        }
        return out
    }

    private fun text(t: String): List<Int> {
        val out = ArrayList<Int>()
        val gpl = Regex("^\\s*(\\d{1,3})\\s+(\\d{1,3})\\s+(\\d{1,3})")
        val hex = Regex("#?([0-9a-fA-F]{6})\\b")
        for (line in t.lines()) {
            gpl.find(line)?.let { m ->
                out.add((0xFF shl 24) or (m.groupValues[1].toInt().coerceIn(0, 255) shl 16) or (m.groupValues[2].toInt().coerceIn(0, 255) shl 8) or m.groupValues[3].toInt().coerceIn(0, 255))
                return@let
            } ?: hex.findAll(line).forEach { out.add(0xFF000000.toInt() or it.groupValues[1].toInt(16)) }
        }
        return out
    }
}
