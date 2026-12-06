package com.rakib.inknest

import android.view.Gravity
import android.view.View
import android.widget.ImageView
import android.widget.LinearLayout
import kotlin.math.ln
import kotlin.math.pow
import kotlin.math.roundToInt

/** Brush Studio: categories on the left, brushes with live stroke previews, settings below. */
class BrushPanel(private val a: DrawActivity, private val kind: ToolKind) {
    val view: View
    private var category: String
    private val catBox: LinearLayout = a.vbox()
    private val listBox: LinearLayout = a.vbox()
    private val settings: LinearLayout = a.vbox()

    init {
        category = a.brushFor(kind).category
        if (category !in categories()) category = categories().first()
        val content = a.vbox()
        val top = a.hbox()
        top.gravity = Gravity.TOP
        top.addView(catBox, llp(a.dp(98), WRAP))
        top.addView(listBox, llp(0, WRAP, 1f).apply { leftMargin = a.dp(8) })
        content.addView(top, llp(MATCH, WRAP))
        content.addView(settings, llp(MATCH, WRAP).apply { topMargin = a.dp(6) })
        val reset = IconButton(a, Icon.RESTORE).onClick {
            BrushLibrary.reset(a.prefs, a.brushFor(kind))
            a.onBrushChanged(); rebuild()
            a.flash(a.getString(R.string.brush_reset_done))
        }
        val title = when (kind) {
            ToolKind.SMUDGE -> R.string.blend_studio
            ToolKind.ERASE -> R.string.eraser_studio
            else -> R.string.brush_studio
        }
        view = a.panelCard(a.getString(title), a.panelMaxHeight(), listOf(reset), { a.closePanel() }, content)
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

    private fun catIcon(c: String): Icon = when (c) {
        "blend" -> Icon.SMUDGE; "erase" -> Icon.ERASER; "ink" -> Icon.PEN; "paint", "airbrush" -> Icon.FILL
        else -> Icon.BRUSH
    }

    fun rebuild() {
        val cur = a.brushFor(kind)
        catBox.removeAllViews()
        for (c in categories()) {
            val row = a.hbox()
            row.setPadding(a.dp(8), a.dp(8), a.dp(6), a.dp(8))
            val sel = c == category
            val ic = ImageView(a).apply { setImageDrawable(IconDrawable(catIcon(c), if (sel) C.ACCENT else C.TEXT2)) }
            row.addView(ic, llp(a.dp(16), a.dp(16)))
            row.addView(a.label(catName(c), 13f, if (sel) C.ACCENT else C.TEXT, sel).apply { maxLines = 1 }, llp(0, WRAP, 1f).apply { leftMargin = a.dp(7) })
            if (sel) row.background = rounded(C.SURFACE2, a.dp(10).toFloat())
            row.setOnClickListener { category = c; rebuild() }
            catBox.addView(row, llp(MATCH, WRAP).apply { bottomMargin = a.dp(2) })
        }
        listBox.removeAllViews()
        val pw = a.dp(200); val ph = a.dp(34)
        for (b in BrushLibrary.inCategory(category)) {
            val sel = b.id == cur.id
            val item = a.vbox()
            item.setPadding(a.dp(10), a.dp(6), a.dp(10), a.dp(4))
            item.background = if (sel) rounded(C.SURFACE2, a.dp(12).toFloat(), C.ACCENT, a.dp(1.5f)) else rounded(C.SURFACE, a.dp(12).toFloat())
            val head = a.hbox()
            head.addView(a.label(b.name, 12f, C.TEXT, sel), llp(0, WRAP, 1f))
            if (sel) head.addView(ImageView(a).apply { setImageDrawable(IconDrawable(Icon.CHECK, C.ACCENT)) }, llp(a.dp(14), a.dp(14)))
            item.addView(head, llp(MATCH, WRAP))
            val iv = ImageView(a)
            iv.scaleType = ImageView.ScaleType.FIT_CENTER
            iv.setImageBitmap(BrushPreview.get(b, pw, ph))
            item.addView(iv, llp(MATCH, ph))
            item.setOnClickListener {
                a.prefs.setToolBrush(kind, b.id)
                a.onBrushChanged(); rebuild()
            }
            listBox.addView(item, llp(MATCH, WRAP).apply { bottomMargin = a.dp(6) })
        }
        buildSettings()
    }

    fun syncFromBrush() = buildSettings()

    private fun buildSettings() {
        settings.removeAllViews()
        val b = a.brushFor(kind)
        settings.addView(a.sectionTitle(a.getString(R.string.brush_settings) + " · " + b.name))
        fun save() { BrushLibrary.save(a.prefs, b); a.onBrushChanged() }
        fun pct(v: Int) = "$v%"

        val logMax = ln(b.maxSize.toDouble())
        val sizePos = ((ln(b.size.coerceAtLeast(1f).toDouble()) / logMax) * 1000).roundToInt().coerceIn(0, 1000)
        settings.addView(a.sliderRow(a.getString(R.string.size), 1000, sizePos,
            { p -> fmtSize(b.maxSize.toDouble().pow(p / 1000.0).toFloat().coerceAtLeast(1f)) },
            onStop = { save() }) { p -> b.size = b.maxSize.toDouble().pow(p / 1000.0).toFloat().coerceAtLeast(1f) })
        if (kind == ToolKind.SMUDGE) {
            settings.addView(a.sliderRow(a.getString(R.string.strength), 100, (b.strength * 100).roundToInt(), ::pct, onStop = { save() }) { b.strength = it / 100f })
        } else {
            settings.addView(a.sliderRow(a.getString(R.string.opacity), 100, (b.opacity * 100).roundToInt(), ::pct, onStop = { save() }) { b.opacity = (it / 100f).coerceAtLeast(0.01f) })
            settings.addView(a.sliderRow(a.getString(R.string.flow), 100, (b.flow * 100).roundToInt(), ::pct, onStop = { save() }) { b.flow = (it / 100f).coerceAtLeast(0.01f) })
        }
        settings.addView(a.sliderRow(a.getString(R.string.hardness), 100, (b.hardness * 100).roundToInt(), ::pct, onStop = { save(); rebuildPreviews() }) { b.hardness = it / 100f })
        if (kind != ToolKind.SMUDGE) settings.addView(a.sliderRow(a.getString(R.string.grain), 100, (b.grain * 100).roundToInt(), ::pct, onStop = { save(); rebuildPreviews() }) { b.grain = it / 100f })
        settings.addView(a.sliderRow(a.getString(R.string.stabilizer), 100, (b.stabilizer * 100).roundToInt(), ::pct, onStop = { save() }) { b.stabilizer = it / 100f })
        settings.addView(a.sliderRow(a.getString(R.string.taper), 100, (b.taper * 100).roundToInt(), ::pct, onStop = { save() }) { b.taper = it / 100f })
        settings.addView(a.sliderRow(a.getString(R.string.spacing), 100, (b.spacing * 100).roundToInt(), ::pct, onStop = { save(); rebuildPreviews() }) { b.spacing = (it / 100f).coerceAtLeast(0.02f) })
        settings.addView(a.sliderRow(a.getString(R.string.min_size), 100, (b.minSize * 100).roundToInt(), ::pct, onStop = { save(); rebuildPreviews() }) { b.minSize = it / 100f })

        settings.addView(a.sectionTitle(a.getString(R.string.pen_settings)))
        settings.addView(a.switchRow(a.getString(R.string.pressure_size), b.pressureSize) { b.pressureSize = it; save(); rebuildPreviews() })
        settings.addView(a.switchRow(a.getString(R.string.pressure_opacity), b.pressureOpacity) { b.pressureOpacity = it; save(); rebuildPreviews() })
        settings.addView(a.switchRow(a.getString(R.string.tilt_shading), b.tilt) { b.tilt = it; save() })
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
        settings.addView(a.switchRow(a.getString(R.string.own_curve), b.curve >= 0f) {
            b.curve = if (it) a.prefs.pressureCurve else -1f
            save(); buildCurve()
        })
        settings.addView(curveBox, llp(MATCH, WRAP))
        buildCurve()
        if (a.prefs.spenSupported) {
            settings.addView(a.switchRow(a.getString(R.string.spen_button_eraser), a.prefs.spenButton == "eraser") {
                a.prefs.spenButton = if (it) "eraser" else "none"; a.applyCanvasSettings()
            })
        }
    }

    private fun rebuildPreviews() {
        // Only the list needs new previews; keep the settings (and scroll position) as they are.
        val cur = a.brushFor(kind)
        val pw = a.dp(200); val ph = a.dp(34)
        for (i in 0 until listBox.childCount) {
            val item = listBox.getChildAt(i) as? LinearLayout ?: continue
            val b = BrushLibrary.inCategory(category).getOrNull(i) ?: continue
            if (b.id != cur.id) continue
            (item.getChildAt(1) as? ImageView)?.setImageBitmap(BrushPreview.get(b, pw, ph))
        }
    }

    private fun fmtSize(s: Float): String = if (s < 10f) String.format("%.1fpx", s) else "${s.roundToInt()}px"
}
