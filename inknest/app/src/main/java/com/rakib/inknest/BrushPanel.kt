package com.rakib.inknest

import android.view.View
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

    companion object { var settingsOpen = false }

    init {
        category = a.brushFor(kind).category
        if (category !in categories()) category = categories().first()
        val reset = IconButton(a, Icon.RESTORE).onClick {
            BrushLibrary.reset(a.prefs, a.brushFor(kind))
            a.onBrushChanged(); rebuild()
            a.flash(a.getString(R.string.brush_reset_done))
        }
        reset.tooltipText = a.getString(R.string.reset_brush)
        val title = when (kind) {
            ToolKind.SMUDGE -> R.string.blend_studio
            ToolKind.ERASE -> R.string.eraser_studio
            else -> R.string.brush_studio
        }
        view = a.panelCard(a.getString(title), a.panelMaxHeight(), listOf(reset), { a.closePanel() }, body)
        rebuild()
    }

    private fun categories(): List<String> {
        val paint = listOf("sketch", "shading", "charcoal", "ink", "paint", "airbrush")
        return when (kind) {
            ToolKind.SMUDGE -> listOf("blend") + paint
            ToolKind.ERASE -> listOf("erase") + paint
            ToolKind.PAINT -> paint
        }
    }

    private fun catName(c: String): String = a.getString(
        when (c) {
            "sketch" -> R.string.cat_sketch; "shading" -> R.string.cat_shading; "charcoal" -> R.string.cat_charcoal
            "ink" -> R.string.cat_ink; "paint" -> R.string.cat_paint; "airbrush" -> R.string.cat_airbrush
            "blend" -> R.string.cat_blend; else -> R.string.cat_erase
        }
    )

    fun rebuild() {
        body.removeAllViews()
        if (settingsOpen) buildSettings() else buildList()
    }

    fun syncFromBrush() { if (settingsOpen) rebuild() }

    // ------------------------------------------------------------ list page

    private fun buildList() {
        val cur = a.brushFor(kind)
        val tabs = a.hbox()
        for (c in categories()) {
            tabs.addView(a.chip(catName(c), c == category) { category = c; rebuild() }, llp(WRAP, WRAP).apply { rightMargin = a.dp(6) })
        }
        val hs = android.widget.HorizontalScrollView(a)
        hs.isHorizontalScrollBarEnabled = false
        hs.addView(tabs)
        body.addView(hs, llp(MATCH, WRAP))
        body.addView(a.label(a.getString(R.string.brush_list_hint), 11f, C.TEXT2).apply { setPadding(a.dp(2), a.dp(8), 0, a.dp(4)) })

        val pw = a.dp(300); val ph = a.dp(36)
        for (b in BrushLibrary.inCategory(category)) {
            val sel = b.id == cur.id
            val item = a.hbox()
            item.setPadding(a.dp(12), a.dp(8), a.dp(8), a.dp(8))
            item.background = if (sel) rounded(C.ACCENT_DIM, a.dp(16).toFloat(), C.ACCENT, a.dp(1.5f)) else rounded(C.SURFACE, a.dp(16).toFloat())
            val texts = a.vbox()
            texts.addView(a.label(b.name, 13f, if (sel) C.ACCENT else C.TEXT, true))
            val iv = ImageView(a)
            iv.scaleType = ImageView.ScaleType.FIT_START
            iv.setImageBitmap(BrushPreview.get(b, pw, ph))
            texts.addView(iv, llp(MATCH, ph))
            item.addView(texts, llp(0, WRAP, 1f))
            if (sel) {
                val gear = IconButton(a, Icon.TUNE, null, 20).onClick { settingsOpen = true; rebuild() }
                gear.background = rounded(C.ACCENT, a.dp(100).toFloat())
                (gear.getChildAt(0) as ImageView).setImageDrawable(IconDrawable(Icon.TUNE, 0xFFFFFFFF.toInt()))
                item.addView(gear, llp(a.dp(38), a.dp(38)))
            }
            item.setOnClickListener {
                if (sel) { settingsOpen = true; rebuild() }
                else { a.prefs.setToolBrush(kind, b.id); a.onBrushChanged(); rebuild() }
            }
            body.addView(item, llp(MATCH, WRAP).apply { topMargin = a.dp(6) })
        }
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
        if (kind == ToolKind.SMUDGE) {
            body.addView(a.sliderRow(a.getString(R.string.strength), 100, (b.strength * 100).roundToInt(), ::pct, onStop = { save() }) { b.strength = it / 100f })
        } else {
            body.addView(a.sliderRow(a.getString(R.string.opacity), 100, (b.opacity * 100).roundToInt(), ::pct, onStop = { save() }) { b.opacity = (it / 100f).coerceAtLeast(0.01f) })
        }

        body.addView(a.sectionTitle(a.getString(R.string.stroke_shape)))
        body.addView(a.sliderRow(a.getString(R.string.taper_start), 100, (b.taper * 100).roundToInt(), ::pct, onStop = { save() }) { b.taper = it / 100f })
        body.addView(a.sliderRow(a.getString(R.string.taper_end), 100, (b.taperEnd * 100).roundToInt(), ::pct, onStop = { save() }) { b.taperEnd = it / 100f })
        body.addView(a.label(a.getString(R.string.taper_hint), 11f, C.TEXT2))
        body.addView(a.sliderRow(a.getString(R.string.stabilizer), 100, (b.stabilizer * 100).roundToInt(), ::pct, onStop = { save() }) { b.stabilizer = it / 100f })
        body.addView(a.sliderRow(a.getString(R.string.hardness), 100, (b.hardness * 100).roundToInt(), ::pct, onStop = { save() }) { b.hardness = it / 100f })
        if (kind != ToolKind.SMUDGE) {
            body.addView(a.sliderRow(a.getString(R.string.grain), 100, (b.grain * 100).roundToInt(), ::pct, onStop = { save() }) { b.grain = it / 100f })
            body.addView(a.sliderRow(a.getString(R.string.flow), 100, (b.flow * 100).roundToInt(), ::pct, onStop = { save() }) { b.flow = (it / 100f).coerceAtLeast(0.01f) })
        }
        body.addView(a.sliderRow(a.getString(R.string.spacing), 100, (b.spacing * 100).roundToInt(), ::pct, onStop = { save() }) { b.spacing = (it / 100f).coerceAtLeast(0.02f) })
        body.addView(a.sliderRow(a.getString(R.string.scatter), 100, (b.scatter * 100).roundToInt(), ::pct, onStop = { save() }) { b.scatter = it / 100f })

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
