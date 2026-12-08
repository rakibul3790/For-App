package com.rakib.inknest

import android.text.Editable
import android.text.InputType
import android.text.TextWatcher
import android.view.Gravity
import android.view.View
import android.widget.EditText
import android.widget.ImageView
import android.widget.LinearLayout
import kotlin.math.ln
import kotlin.math.pow
import kotlin.math.roundToInt

/**
 * Brush Studio, Samsung-pen style: the list shows brushes only. Tap a brush to use it;
 * tap the selected brush again to open its settings page. Hold the handle to move the panel.
 */
class BrushPanel(private val a: DrawActivity, private val kind: ToolKind) {
    val view: View
    private var category: String
    private val body: LinearLayout = a.vbox()
    /** v8 step 9 — search text (kept across rebuilds) and the list container
     *  that the search refills without rebuilding the search box itself
     *  (rebuilding it on every keystroke would drop the keyboard focus). */
    private var query = ""
    private var listHost: LinearLayout? = null

    companion object {
        /** Which tool's settings page is open (null = brush list). Per-tool: the old single
         *  shared flag made the Eraser Studio open straight into its settings page after
         *  the Paint panel's settings had been opened. */
        var settingsOpenKind: ToolKind? = null
        /** v8 step 9 — pseudo-categories at the top of the side list. */
        const val FAV = "\u0000fav"
        const val RECENT = "\u0000recent"
    }

    /** This panel's settings page is open (reads/writes the per-tool companion state). */
    private var settingsOpen: Boolean
        get() = settingsOpenKind == kind
        set(v) { settingsOpenKind = if (v) kind else if (settingsOpenKind == kind) null else settingsOpenKind }

    init {
        category = a.brushFor(kind).category
        if (category !in categories()) category = categories().first()
        val reset = IconButton(a, Icon.RESTORE).onClick {
            BrushLibrary.reset(a.prefs, a.brushFor(kind))
            a.onBrushChanged(); rebuild()
            a.flash(a.getString(R.string.brush_reset_done))
        }
        reset.tooltipText = a.getString(R.string.reset_brush)
        val imp = IconButton(a, Icon.IMPORT).onClick { a.importBrushMenu() }
        imp.tooltipText = a.getString(R.string.import_brushes)
        val title = when (kind) {
            ToolKind.SMUDGE -> R.string.blend_studio
            ToolKind.ERASE -> R.string.eraser_studio
            else -> R.string.brush_studio
        }
        view = a.panelCard(a.getString(title), a.panelMaxHeight(), listOf(imp, reset), { a.closePanel() }, body)
        rebuild()
    }

    private fun categories(): List<String> {
        val paint = listOf("sketch", "shading", "charcoal", "ink", "paint", "airbrush", "pattern", "custom")
        val base = when (kind) {
            ToolKind.SMUDGE -> listOf("blend") + paint
            ToolKind.ERASE -> listOf("erase") + paint
            ToolKind.PAINT -> paint
        }
        // v8 step 9 — Favourites and Recent sit above the real categories.
        return listOf(FAV, RECENT) + base
    }

    /** The real categories this tool can pick brushes from (no pseudo-categories). */
    private fun realCategories(): List<String> = categories().filter { it != FAV && it != RECENT }

    private fun catName(c: String): String = when (c) {
        FAV -> a.getString(R.string.brush_favourites)
        RECENT -> a.getString(R.string.brush_recent)
        else -> a.getString(BrushLibrary.categoryName(c))
    }

    private fun catIcon(c: String): Icon = when (c) {
        FAV -> Icon.STAR
        RECENT -> Icon.RESTORE
        "sketch" -> Icon.SKETCH; "shading" -> Icon.SHADING; "charcoal" -> Icon.CHARCOAL; "ink" -> Icon.INK
        "paint" -> Icon.PAINT; "airbrush" -> Icon.AIRBRUSH; "pattern" -> Icon.PATTERN; "custom" -> Icon.CUSTOM
        "blend" -> Icon.BLEND; else -> Icon.ERASER
    }

    fun rebuild() {
        body.removeAllViews()
        if (settingsOpen) buildSettings() else buildList()
    }

    fun syncFromBrush() { if (settingsOpen) rebuild() }

    // ------------------------------------------------------------ list page

    private fun buildList() {
        // v8 step 9 — search box on top. It is built once per panel open;
        // typing only refills the list below (see fillList), so the keyboard
        // and focus survive every keystroke.
        val searchEt = EditText(a).apply {
            hint = a.getString(R.string.brush_search_hint)
            setSingleLine()
            setTextColor(C.TEXT)
            setHintTextColor(C.TEXT2)
            inputType = InputType.TYPE_CLASS_TEXT
            background = rounded(C.SURFACE2, a.dp(12).toFloat())
            setPadding(a.dp(12), a.dp(9), a.dp(12), a.dp(9))
            if (query.isNotEmpty()) setText(query)
        }
        searchEt.addTextChangedListener(object : TextWatcher {
            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) {}
            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) {}
            override fun afterTextChanged(s: Editable?) { query = s?.toString() ?: ""; fillList() }
        })
        body.addView(searchEt, llp(MATCH, WRAP).apply { bottomMargin = a.dp(8) })

        val row = a.hbox()
        row.gravity = Gravity.TOP
        // Categories down the side: picture + name (like the Samsung pen app)
        val side = a.vbox()
        for (c in categories()) {
            val sel = c == category
            val t = a.vbox()
            t.gravity = Gravity.CENTER
            t.setPadding(a.dp(4), a.dp(8), a.dp(4), a.dp(7))
            t.background = if (sel) rounded(C.ACCENT_DIM, a.dp(14).toFloat(), C.ACCENT, a.dp(1.5f)) else rounded(C.SURFACE, a.dp(14).toFloat())
            val ic = IconDrawable(catIcon(c), if (sel) C.ACCENT else C.TEXT).apply { filled = sel }
            t.addView(ImageView(a).apply { setImageDrawable(ic) }, llp(a.dp(26), a.dp(26)))
            t.addView(a.label(catName(c), 11f, if (sel) C.ACCENT else C.TEXT, sel).apply { gravity = Gravity.CENTER; maxLines = 1 }, llp(MATCH, WRAP).apply { topMargin = a.dp(3) })
            t.setOnClickListener { category = c; rebuild() }
            side.addView(t, llp(MATCH, a.dp(64)).apply { bottomMargin = a.dp(6) })
        }
        row.addView(side, llp(a.dp(78), WRAP))

        val host = a.vbox()
        listHost = host
        row.addView(host, llp(0, WRAP, 1f).apply { leftMargin = a.dp(8) })
        body.addView(row, llp(MATCH, WRAP))
        fillList()
    }

    /** Refills the brush list for the current category / search text. */
    private fun fillList() {
        val list = listHost ?: return
        list.removeAllViews()
        val cur = a.brushFor(kind)
        val pw = a.dp(240); val ph = a.dp(34)
        val q = query.trim()
        // v8 step 9 — search wins over the category: it looks through every
        // category this tool can use. Favourites / Recent are pseudo-categories.
        val brushes: List<Brush> = when {
            q.isNotEmpty() -> BrushLibrary.all.filter { it.category in realCategories() && it.name.contains(q, ignoreCase = true) }
            category == FAV -> a.prefs.brushFavs.mapNotNull { BrushLibrary.byId(it) }.filter { it.category in realCategories() }
            category == RECENT -> a.prefs.brushRecents.mapNotNull { BrushLibrary.byId(it) }.filter { it.category in realCategories() }
            else -> BrushLibrary.inCategory(category)
        }
        if (q.isNotEmpty()) {
            list.addView(a.label(
                if (brushes.isEmpty()) a.getString(R.string.brush_search_empty)
                else a.getString(R.string.brush_search_results, brushes.size),
                12f, C.TEXT2).apply { setPadding(a.dp(4), a.dp(4), 0, a.dp(8)) })
        } else if (category == FAV && brushes.isEmpty()) {
            list.addView(a.label(a.getString(R.string.brush_no_favourites), 12f, C.TEXT2).apply { setPadding(a.dp(4), a.dp(8), 0, a.dp(8)) })
        } else if (category == RECENT && brushes.isEmpty()) {
            list.addView(a.label(a.getString(R.string.brush_no_recent), 12f, C.TEXT2).apply { setPadding(a.dp(4), a.dp(8), 0, a.dp(8)) })
        } else if (brushes.isEmpty()) {
            list.addView(a.label(a.getString(if (category == "pattern") R.string.no_patterns_yet else R.string.no_custom_yet), 12f, C.TEXT2).apply { setPadding(a.dp(4), a.dp(8), 0, a.dp(8)) })
            list.addView(a.actionButton(a.getString(R.string.import_brushes), primary = true) { a.importBrushMenu() }, llp(MATCH, WRAP))
        }
        for (b in brushes) list.addView(brushRow(b, cur, pw, ph, q.isNotEmpty()), llp(MATCH, WRAP).apply { bottomMargin = a.dp(6) })
        list.addView(a.label(a.getString(R.string.brush_list_hint), 11f, C.TEXT2).apply { setPadding(a.dp(2), a.dp(2), 0, 0) })
    }

    /** One brush row: name, stroke preview, star, and the settings gear on the selected brush. */
    private fun brushRow(b: Brush, cur: Brush, pw: Int, ph: Int, showCategory: Boolean): View {
        val sel = b.id == cur.id
        val item = a.hbox()
        item.setPadding(a.dp(10), a.dp(7), a.dp(6), a.dp(7))
        item.background = if (sel) rounded(C.ACCENT_DIM, a.dp(16).toFloat(), C.ACCENT, a.dp(1.5f)) else rounded(C.SURFACE, a.dp(16).toFloat())
        val texts = a.vbox()
        val nameRow = a.hbox()
        nameRow.addView(a.label(b.name, 13f, if (sel) C.ACCENT else C.TEXT, true).apply { maxLines = 1 }, llp(0, WRAP, 1f))
        if (showCategory) nameRow.addView(a.label(catName(b.category), 10f, C.TEXT2).apply { setPadding(a.dp(6), 0, 0, 0) })
        if (b.custom) nameRow.addView(a.label(a.getString(R.string.imported_tag), 9f, C.ACCENT, true).apply {
            background = rounded(C.ACCENT_DIM, a.dp(8).toFloat()); setPadding(a.dp(5), a.dp(1), a.dp(5), a.dp(1))
        })
        texts.addView(nameRow, llp(MATCH, WRAP))
        val iv = ImageView(a)
        iv.scaleType = ImageView.ScaleType.FIT_START
        // v8 step 1 — previews are lazy: a cache hit shows at once, a first miss
        // renders on a worker thread and fills in when done, so the panel opens
        // without jank. The row may be rebuilt meanwhile, so only set the bitmap
        // if this ImageView is still on screen.
        val cached = BrushPreview.peek(b, pw, ph)
        if (cached != null) iv.setImageBitmap(cached)
        else BrushPreview.getAsync(b, pw, ph) { bmp ->
            iv.post { if (iv.isAttachedToWindow) iv.setImageBitmap(bmp) }
        }
        texts.addView(iv, llp(MATCH, ph))
        item.addView(texts, llp(0, WRAP, 1f))
        // v8 step 9 — star to favourite (filled = favourite). Its own click
        // listener consumes the tap, so starring never also selects the brush.
        val star = IconButton(a, Icon.STAR, null, 18).onClick { a.prefs.toggleBrushFav(b.id); fillList() }
        star.isOn = a.prefs.isBrushFav(b.id)
        item.addView(star, llp(a.dp(34), a.dp(34)))
        if (sel) {
            val gear = IconButton(a, Icon.TUNE, null, 18).onClick { settingsOpen = true; rebuild() }
            gear.background = rounded(C.ACCENT, a.dp(100).toFloat())
            (gear.getChildAt(0) as ImageView).setImageDrawable(IconDrawable(Icon.TUNE, 0xFFFFFFFF.toInt()))
            item.addView(gear, llp(a.dp(34), a.dp(34)))
        }
        item.setOnClickListener {
            if (sel) { settingsOpen = true; rebuild() }
            else { a.prefs.setToolBrush(kind, b.id); a.prefs.pushBrushRecent(b.id); a.onBrushChanged(); rebuild() }
        }
        item.setOnLongClickListener { a.brushMenu(b) { rebuild() }; true }
        return item
    }

    fun showCategory(c: String) {
        // Ignore categories this tool does not have (e.g. "erase" on the Paint panel):
        // without the guard the list would show another tool's brushes and tapping one
        // would assign an eraser brush to the paint tool.
        if (c !in categories()) return
        category = c; settingsOpen = false; rebuild()
    }

    // ------------------------------------------------------------ settings page

    private fun buildSettings() {
        val b = a.brushFor(kind)
        val head = a.hbox()
        head.addView(IconButton(a, Icon.CHEVRON_LEFT, null, 20).onClick { settingsOpen = false; rebuild() }, llp(a.dp(36), a.dp(36)))
        head.addView(a.label(b.name, 16f, C.TEXT, true), llp(0, WRAP, 1f).apply { leftMargin = a.dp(4) })
        body.addView(head, llp(MATCH, WRAP))

        // Live preview of the stroke with the current settings
        val pv = ImageView(a)
        pv.scaleType = ImageView.ScaleType.FIT_CENTER
        pv.background = rounded(0xFFFFFFFF.toInt(), a.dp(14).toFloat(), C.STROKE, 1)
        val pw = a.dp(320); val ph = a.dp(64)
        fun refreshPreview() { pv.setImageBitmap(BrushPreview.get(b, pw, ph)) }
        refreshPreview()
        body.addView(pv, llp(MATCH, ph + a.dp(8)).apply { topMargin = a.dp(6); bottomMargin = a.dp(4) })

        fun save() { BrushLibrary.save(a.prefs, b); a.onBrushChanged(); refreshPreview() }
        fun pct(v: Int) = "$v%"

        body.addView(a.sectionTitle(a.getString(R.string.basic_settings)))
        val logMax = ln(b.maxSize.toDouble())
        val sizePos = ((ln(b.size.coerceAtLeast(1f).toDouble()) / logMax) * 1000).roundToInt().coerceIn(0, 1000)
        body.addView(a.sliderRow(a.getString(R.string.size), 1000, sizePos,
            { p -> fmtSize(b.maxSize.toDouble().pow(p / 1000.0).toFloat().coerceAtLeast(1f)) },
            onStop = { save() }) { p -> b.size = b.maxSize.toDouble().pow(p / 1000.0).toFloat().coerceAtLeast(1f) })
        // v8 step 9 — quick sizes: small / medium / large around the brush's
        // shipped size (the S/M/L presets whose dead code step 1 removed,
        // brought back as a working version).
        body.addView(a.label(a.getString(R.string.quick_size), 13f).apply { setPadding(0, a.dp(6), 0, a.dp(4)) })
        val defSize = b.defaultSize()
        val quickSizes = listOf(
            "S" to (defSize * 0.5f).coerceIn(1f, b.maxSize),
            "M" to defSize.coerceIn(1f, b.maxSize),
            "L" to (defSize * 2.5f).coerceIn(1f, b.maxSize)
        )
        val quickRow = a.hbox()
        for ((label, s) in quickSizes) {
            val isCur = kotlin.math.abs(b.size - s) <= s * 0.05f + 0.5f
            quickRow.addView(a.chip("$label · ${fmtSize(s)}", isCur) { b.size = s; save(); rebuild() }, llp(WRAP, WRAP).apply { rightMargin = a.dp(6) })
        }
        body.addView(quickRow)
        if (kind == ToolKind.SMUDGE) {
            body.addView(a.sliderRow(a.getString(R.string.strength), 100, (b.strength * 100).roundToInt(), ::pct, onStop = { save() }) { b.strength = it / 100f })
        } else {
            body.addView(a.sliderRow(a.getString(R.string.opacity), 100, (b.opacity * 100).roundToInt(), ::pct, onStop = { save() }) { b.opacity = (it / 100f).coerceAtLeast(0.01f) })
        }

        body.addView(a.sectionTitle(a.getString(R.string.stroke_shape)))
        // v8 step 6 — tip shape: Round stays round; Nib is a flat ellipse with
        // an angle and a roundness (only the Nib tip shows those two sliders).
        body.addView(a.label(a.getString(R.string.tip_shape), 13f).apply { setPadding(0, a.dp(6), 0, a.dp(4)) })
        val shapeRow = a.hbox()
        shapeRow.addView(a.chip(a.getString(R.string.tip_round), b.shape == TipShape.ROUND) { b.shape = TipShape.ROUND; save(); rebuild() }, llp(WRAP, WRAP).apply { rightMargin = a.dp(6) })
        shapeRow.addView(a.chip(a.getString(R.string.tip_nib), b.shape == TipShape.NIB) { b.shape = TipShape.NIB; save(); rebuild() }, llp(WRAP, WRAP).apply { rightMargin = a.dp(6) })
        body.addView(shapeRow)
        if (b.shape == TipShape.NIB) {
            body.addView(a.sliderRow(a.getString(R.string.tip_angle), 360, b.angle.roundToInt(), { "$it°" }, onStop = { save() }) { b.angle = it.toFloat() })
            body.addView(a.sliderRow(a.getString(R.string.tip_roundness), 100, (b.roundness * 100).roundToInt(), ::pct, onStop = { save() }) { b.roundness = it / 100f })
        }
        body.addView(a.sliderRow(a.getString(R.string.taper_start), 100, (b.taper * 100).roundToInt(), ::pct, onStop = { save() }) { b.taper = it / 100f })
        body.addView(a.sliderRow(a.getString(R.string.taper_end), 100, (b.taperEnd * 100).roundToInt(), ::pct, onStop = { save() }) { b.taperEnd = it / 100f })
        body.addView(a.label(a.getString(R.string.taper_hint), 11f, C.TEXT2))
        // v8 step 6 — stabilizer mode: Off stamps the raw point, Smooth is the
        // old exponential lerp, Rope only moves once the pointer is a rope-length away.
        body.addView(a.label(a.getString(R.string.stab_mode), 13f).apply { setPadding(0, a.dp(6), 0, a.dp(4)) })
        val stabRow = a.hbox()
        listOf(R.string.stab_off to 0, R.string.stab_smooth to 1, R.string.stab_rope to 2).forEach { (res, mode) ->
            stabRow.addView(a.chip(a.getString(res), b.stabMode == mode) { b.stabMode = mode; save(); rebuild() }, llp(WRAP, WRAP).apply { rightMargin = a.dp(6) })
        }
        body.addView(stabRow)
        body.addView(a.sliderRow(a.getString(R.string.stabilizer), 100, (b.stabilizer * 100).roundToInt(), ::pct, onStop = { save() }) { b.stabilizer = it / 100f })
        body.addView(a.sliderRow(a.getString(R.string.hardness), 100, (b.hardness * 100).roundToInt(), ::pct, onStop = { save() }) { b.hardness = it / 100f })
        if (kind != ToolKind.SMUDGE) {
            body.addView(a.sliderRow(a.getString(R.string.grain), 100, (b.grain * 100).roundToInt(), ::pct, onStop = { save() }) { b.grain = it / 100f })
            body.addView(a.sliderRow(a.getString(R.string.flow), 100, (b.flow * 100).roundToInt(), ::pct, onStop = { save() }) { b.flow = (it / 100f).coerceAtLeast(0.01f) })
        }
        body.addView(a.sliderRow(a.getString(R.string.spacing), 100, (b.spacing * 100).roundToInt(), ::pct, onStop = { save() }) { b.spacing = (it / 100f).coerceAtLeast(0.02f) })
        if (b.tip != null) {
            body.addView(a.label(a.getString(R.string.tip_rotation), 13f).apply { setPadding(0, a.dp(6), 0, a.dp(4)) })
            val rr = a.hbox()
            listOf(R.string.rot_fixed, R.string.rot_follow, R.string.rot_random).forEachIndexed { k, res ->
                rr.addView(a.chip(a.getString(res), b.tipRotation == k) { b.tipRotation = k; save(); rebuild() }, llp(WRAP, WRAP).apply { rightMargin = a.dp(6) })
            }
            body.addView(rr)
        }
        body.addView(a.sliderRow(a.getString(R.string.scatter), 100, (b.scatter * 100).roundToInt(), ::pct, onStop = { save() }) { b.scatter = it / 100f })

        // v8 step 6 — dynamics (paint tool only: blend, velocity, wet paint and
        // dual tip only affect normal paint strokes, never erase/smudge/mask).
        if (kind == ToolKind.PAINT) {
            body.addView(a.sectionTitle(a.getString(R.string.dynamics)))
            body.addView(a.label(a.getString(R.string.blend_mode), 13f).apply { setPadding(0, a.dp(6), 0, a.dp(4)) })
            val blendRow = a.hbox()
            for (m in LayerBlend.values()) {
                blendRow.addView(a.chip(m.label, b.blendMode == m) { b.blendMode = m; save(); rebuild() }, llp(WRAP, WRAP).apply { rightMargin = a.dp(6) })
            }
            val blendScroll = android.widget.HorizontalScrollView(a)
            blendScroll.isHorizontalScrollBarEnabled = false
            blendScroll.addView(blendRow)
            body.addView(blendScroll, llp(MATCH, WRAP))
            body.addView(a.switchRow(a.getString(R.string.vel_size), b.velSize) { b.velSize = it; save(); rebuild() })
            if (b.velSize) body.addView(a.sliderRow(a.getString(R.string.vel_size_amt), 100, (b.velSizeAmt * 100).roundToInt(), ::pct, onStop = { save() }) { b.velSizeAmt = it / 100f })
            body.addView(a.switchRow(a.getString(R.string.vel_opacity), b.velOpacity) { b.velOpacity = it; save(); rebuild() })
            if (b.velOpacity) body.addView(a.sliderRow(a.getString(R.string.vel_opacity_amt), 100, (b.velOpacityAmt * 100).roundToInt(), ::pct, onStop = { save() }) { b.velOpacityAmt = it / 100f })
            body.addView(a.sliderRow(a.getString(R.string.wet_paint), 100, (b.wetMix * 100).roundToInt(), ::pct, onStop = { save() }) { b.wetMix = it / 100f })
            body.addView(a.switchRow(a.getString(R.string.dual_brush), b.dual) { b.dual = it; save(); rebuild() })
            if (b.dual) body.addView(a.sliderRow(a.getString(R.string.dual_scale), 200, (b.dualScale * 100).roundToInt(), ::pct, onStop = { save() }) { b.dualScale = it / 100f })
        }

        body.addView(a.sectionTitle(a.getString(R.string.pen_settings)))
        body.addView(a.switchRow(a.getString(R.string.pressure_size), b.pressureSize) { b.pressureSize = it; save() })
        body.addView(a.sliderRow(a.getString(R.string.min_size), 100, (b.minSize * 100).roundToInt(), ::pct, onStop = { save() }) { b.minSize = it / 100f })
        body.addView(a.switchRow(a.getString(R.string.pressure_opacity), b.pressureOpacity) { b.pressureOpacity = it; save() })
        body.addView(a.sliderRow(a.getString(R.string.min_opacity), 100, (b.minOpacity * 100).roundToInt(), ::pct, onStop = { save() }) { b.minOpacity = it / 100f })
        body.addView(a.switchRow(a.getString(R.string.tilt_shading), b.tilt) { b.tilt = it; save() })
        val curveBox = a.vbox()
        fun buildCurve() {
            curveBox.removeAllViews()
            if (b.curve < 0f) return
            val cv = CurveView(a)
            cv.gamma = kotlin.math.exp((b.curve - 0.5f) * 2.2f)
            curveBox.addView(a.sliderRow(a.getString(R.string.pressure_soft_firm), 100, (b.curve * 100).roundToInt(), { "$it" }, onStop = { save() }) {
                b.curve = it / 100f
                cv.gamma = kotlin.math.exp((b.curve - 0.5f) * 2.2f); cv.invalidate()
            })
            curveBox.addView(cv, llp(MATCH, a.dp(70)).apply { topMargin = a.dp(4) })
        }
        body.addView(a.switchRow(a.getString(R.string.own_curve), b.curve >= 0f) {
            b.curve = if (it) a.prefs.pressureCurve else -1f
            save(); buildCurve()
        })
        body.addView(curveBox, llp(MATCH, WRAP))
        buildCurve()
        if (a.prefs.spenSupported) {
            body.addView(a.switchRow(a.getString(R.string.spen_button_eraser), a.prefs.spenButton == "eraser") {
                a.prefs.spenButton = if (it) "eraser" else "none"; a.applyCanvasSettings()
            })
        }
        body.addView(a.actionButton(a.getString(R.string.reset_brush)) {
            BrushLibrary.reset(a.prefs, b); a.onBrushChanged(); rebuild()
            a.flash(a.getString(R.string.brush_reset_done))
        }, llp(MATCH, WRAP).apply { topMargin = a.dp(12) })
    }

    private fun fmtSize(s: Float): String = if (s < 10f) String.format("%.1fpx", s) else "${s.roundToInt()}px"
}
