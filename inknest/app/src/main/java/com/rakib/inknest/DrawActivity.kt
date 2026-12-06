package com.rakib.inknest

import android.content.Intent
import android.content.res.Configuration
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.util.Log
import android.view.Gravity
import android.view.View
import android.view.WindowInsets
import android.view.WindowInsetsController
import android.view.WindowManager
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.HorizontalScrollView
import android.widget.LinearLayout
import android.widget.ProgressBar
import android.widget.Switch
import android.widget.TextView
import java.io.File
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale
import java.util.concurrent.Executors
import kotlin.math.ln
import kotlin.math.max
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.roundToInt

class DrawActivity : BaseActivity(), CanvasView.Listener {
    companion object {
        const val REQ_REF = 11
        const val REQ_LAYER_IMG = 12
        const val REQ_EXPORT_PROJECT = 13
    }

    private var doc: Document? = null
    private lateinit var dir: File
    private var name = ""
    private var folder = ""
    private var created = 0L

    private lateinit var root: FrameLayout
    private lateinit var canvas: CanvasView
    private lateinit var ui: FrameLayout
    private lateinit var topBar: View
    private lateinit var sideBar: View
    private lateinit var bottomBar: View
    private lateinit var panelHost: FrameLayout
    private lateinit var spenSlot: FrameLayout
    private lateinit var colorDot: ColorDot
    private lateinit var sizeSlider: VSlider
    private lateinit var opacitySlider: VSlider
    private lateinit var sizeText: TextView
    private lateinit var opacityLabel: TextView
    private lateinit var zoomText: TextView
    private lateinit var nameText: TextView
    private lateinit var undoBtn: IconButton
    private lateinit var redoBtn: IconButton
    private lateinit var flashText: TextView
    private lateinit var restoreBtn: IconButton
    private var busyView: View? = null
    private val tools = HashMap<CanvasView.Tool, IconButton>()

    private var openPanel = ""
    private var colorPanel: ColorPanel? = null
    private var layersPanel: LayersPanel? = null
    private var brushPanel: BrushPanel? = null
    private var reference: ReferenceWindow? = null
    private var uiHidden = false

    private val handler = Handler(Looper.getMainLooper())
    private val saveTask = Runnable { saveNow() }
    private val hideFlash = Runnable { flashText.animate().alpha(0f).setDuration(250).start() }
    private val worker = Executors.newSingleThreadExecutor()

    var color: Int = 0
        private set

    // ------------------------------------------------------------ lifecycle

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val id = intent.getStringExtra("id")
        if (id == null) { finish(); return }
        dir = ProjectStore.dir(this, id)
        color = prefs.color
        window.setDecorFitsSystemWindows(false)
        window.addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON)
        root = FrameLayout(this)
        root.setBackgroundColor(C.BG)
        setContentView(root)
        // Only after setContentView: on new Android versions the window has no decor view before it.
        try {
            window.insetsController?.let {
                it.hide(WindowInsets.Type.systemBars())
                it.systemBarsBehavior = WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            }
        } catch (e: Throwable) { Log.w("InkNest", "insets", e) }
        val pb = ProgressBar(this)
        root.addView(pb, flp(WRAP, WRAP, Gravity.CENTER))
        ProjectStore.io.execute {
            var loadError: Throwable? = null
            val loaded = try { ProjectStore.load(dir) } catch (e: Throwable) { Log.e("InkNest", "load", e); loadError = e; null }
            loadError?.let { try { CrashLog.save(this, "Loading the project", it) } catch (_: Throwable) { } }
            runOnUiThread {
                if (isFinishing || isDestroyed) return@runOnUiThread
                root.removeView(pb)
                if (loaded == null) { toast(getString(R.string.err_open)); finish(); return@runOnUiThread }
                try { setup(loaded) } catch (e: Throwable) { reportError("Opening the canvas", e, fatal = true) }
            }
        }
    }

    override fun onPause() {
        super.onPause()
        saveNow()
    }

    override fun onResume() {
        super.onResume()
        applyCanvasSettings()
    }

    override fun onConfigurationChanged(newConfig: Configuration) {
        super.onConfigurationChanged(newConfig)
        if (doc != null) {
            closePanel()
            (panelHost.layoutParams as FrameLayout.LayoutParams).width = panelWidth()
            panelHost.requestLayout()
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        when {
            doc == null -> super.onBackPressed()
            openPanel.isNotEmpty() -> closePanel()
            uiHidden -> setUiHidden(false)
            else -> { saveNow(); finish() }
        }
    }

    private fun setup(l: ProjectStore.Loaded) {
        val d = l.doc
        doc = d; name = l.name; folder = l.folder; created = l.created
        d.undo.onChange = { updateUndoButtons() }

        canvas = CanvasView(this)
        canvas.listener = this
        canvas.setDocument(d)
        root.addView(canvas, FrameLayout.LayoutParams(MATCH, MATCH))

        ui = FrameLayout(this)
        root.addView(ui, FrameLayout.LayoutParams(MATCH, MATCH))
        ui.setOnApplyWindowInsetsListener { v, ins ->
            val i = ins.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout())
            v.setPadding(i.left, i.top, i.right, i.bottom)
            ins
        }

        topBar = buildTopBar()
        ui.addView(topBar, flp(MATCH, WRAP, Gravity.TOP).apply { topMargin = dp(8); leftMargin = dp(10); rightMargin = dp(10) })

        sideBar = buildSideBar()
        val sideGravity = Gravity.CENTER_VERTICAL or (if (prefs.leftHanded) Gravity.END else Gravity.START)
        ui.addView(sideBar, flp(dp(54), WRAP, sideGravity).apply { leftMargin = dp(8); rightMargin = dp(8) })

        bottomBar = buildBottomBar()
        ui.addView(bottomBar, flp(WRAP, WRAP, Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL).apply { bottomMargin = dp(10) })

        panelHost = FrameLayout(this)
        panelHost.visibility = View.GONE
        val pg = Gravity.BOTTOM or (if (prefs.leftHanded) Gravity.START else Gravity.END)
        ui.addView(panelHost, flp(panelWidth(), WRAP, pg).apply { bottomMargin = dp(76); rightMargin = dp(10); leftMargin = dp(10) })

        flashText = label("", 13f, 0xFFFFFFFF.toInt(), true).apply {
            background = rounded(0xEE2A2824.toInt(), dp(16).toFloat())
            setPadding(dp(14), dp(7), dp(14), dp(7)); alpha = 0f
        }
        ui.addView(flashText, flp(WRAP, WRAP, Gravity.TOP or Gravity.CENTER_HORIZONTAL).apply { topMargin = dp(84) })

        restoreBtn = IconButton(this, Icon.FULLSCREEN).onClick { setUiHidden(false) }
        restoreBtn.background = rounded(C.PANEL, dp(14).toFloat(), C.STROKE, 1)
        restoreBtn.elevation = dp(6).toFloat()
        restoreBtn.visibility = View.GONE
        ui.addView(restoreBtn, flp(dp(44), dp(44), Gravity.TOP or Gravity.END).apply { topMargin = dp(10); rightMargin = dp(10) })

        applyCanvasSettings()
        selectTool(CanvasView.Tool.BRUSH, openIfSame = false)
        updateUndoButtons()
        onViewChanged()
    }

    private fun panelWidth(): Int {
        val dm = resources.displayMetrics
        val wDp = dm.widthPixels / dm.density
        return dp(min(372f, wDp - 20f))
    }

    fun panelMaxHeight(): Int = (resources.displayMetrics.heightPixels * 0.66f).toInt()

    fun applyCanvasSettings() {
        if (!::canvas.isInitialized) return
        canvas.color = color
        canvas.gamma = prefs.gamma
        canvas.spenOnly = prefs.spenSupported && prefs.spenOnly
        canvas.stylusButtonAction = prefs.spenButton
        canvas.twoFingerUndo = prefs.twoFingerUndo
        canvas.threeFingerRedo = prefs.threeFingerRedo
        canvas.quickShape = prefs.quickShape
        canvas.liquifyMode = try { LiquifyMode.valueOf(prefs.liquifyMode) } catch (e: Exception) { LiquifyMode.PUSH }
        canvas.liquifySize = prefs.liquifySize
        canvas.liquifyStrength = prefs.liquifyStrength
    }

    // ------------------------------------------------------------ bars

    private fun topIcon(icon: Icon, tip: Int, onClick: () -> Unit): IconButton {
        val b = IconButton(this, icon, null, 21).onClick(onClick)
        b.tooltipText = getString(tip)
        b.contentDescription = getString(tip)
        return b
    }

    private fun buildTopBar(): View {
        val bar = hbox()
        bar.background = rounded(C.PANEL, dp(22).toFloat(), C.STROKE, 1)
        bar.elevation = dp(6).toFloat()
        bar.setPadding(dp(4), dp(4), dp(6), dp(4))
        bar.addView(topIcon(Icon.BACK, R.string.back) { onBackPressed() }, llp(dp(40), dp(40)))

        val info = vbox()
        info.setPadding(dp(4), 0, dp(6), 0)
        nameText = label(name, 14f, C.TEXT, true).apply { maxLines = 1; ellipsize = android.text.TextUtils.TruncateAt.END }
        zoomText = label("100%", 11f, C.TEXT2)
        info.addView(nameText)
        info.addView(zoomText)
        info.setOnClickListener { canvas.fitToScreen() }
        info.setOnLongClickListener { canvas.actualPixels(); true }
        bar.addView(info, llp(0, WRAP, 1f))

        val right = hbox()
        spenSlot = FrameLayout(this)
        right.addView(spenSlot)
        rebuildSpenToggle()
        right.addView(topIcon(Icon.RULER, R.string.guides) { togglePanel("guides") }, llp(dp(40), dp(40)))
        right.addView(topIcon(Icon.IMAGE, R.string.reference) { toggleReference() }, llp(dp(40), dp(40)))
        right.addView(topIcon(Icon.FLIP, R.string.view) { togglePanel("view") }, llp(dp(40), dp(40)))
        right.addView(topIcon(Icon.EXPORT, R.string.export) { togglePanel("export") }, llp(dp(40), dp(40)))
        right.addView(topIcon(Icon.CANVAS, R.string.canvas) { togglePanel("canvas") }, llp(dp(40), dp(40)))
        val sc = HorizontalScrollView(this)
        sc.isHorizontalScrollBarEnabled = false
        sc.addView(right)
        bar.addView(sc, llp(WRAP, WRAP))
        return bar
    }

    private fun rebuildSpenToggle() {
        spenSlot.removeAllViews()
        if (!prefs.spenSupported) return
        val box = hbox()
        box.setPadding(dp(8), dp(2), dp(6), dp(2))
        box.background = rounded(C.SURFACE, dp(16).toFloat(), C.STROKE, 1)
        box.addView(android.widget.ImageView(this).apply { setImageDrawable(IconDrawable(Icon.PEN, C.TEXT)) }, llp(dp(16), dp(16)))
        val sw = Switch(this)
        sw.isChecked = prefs.spenOnly
        tintSwitch(sw)
        sw.setOnCheckedChangeListener { _, b ->
            prefs.spenOnly = b
            applyCanvasSettings()
            flash(getString(if (b) R.string.spen_only_on else R.string.spen_only_off))
        }
        sw.tooltipText = getString(R.string.spen_only)
        box.addView(sw, llp(WRAP, WRAP).apply { leftMargin = dp(2) })
        spenSlot.addView(box, FrameLayout.LayoutParams(WRAP, WRAP).apply { rightMargin = dp(4); gravity = Gravity.CENTER_VERTICAL })
    }

    private fun buildSideBar(): View {
        val dm = resources.displayMetrics
        val hDp = dm.heightPixels / dm.density
        val sizeH = (hDp * 0.2f).coerceIn(80f, 170f)
        val opH = (hDp * 0.13f).coerceIn(60f, 120f)
        val v = vbox()
        v.gravity = Gravity.CENTER_HORIZONTAL
        v.background = rounded(C.PANEL, dp(26).toFloat(), C.STROKE, 1)
        v.elevation = dp(6).toFloat()
        v.setPadding(dp(3), dp(10), dp(3), dp(8))
        v.addView(label(getString(R.string.size), 10f, C.TEXT2).apply { gravity = Gravity.CENTER })
        sizeText = label("", 10f, C.TEXT, true).apply {
            gravity = Gravity.CENTER
            background = rounded(C.SURFACE2, dp(8).toFloat())
            setPadding(dp(4), dp(2), dp(4), dp(2))
        }
        v.addView(sizeText, llp(MATCH, WRAP).apply { topMargin = dp(3) })
        sizeSlider = VSlider(this)
        v.addView(sizeSlider, llp(dp(40), dp(sizeH)).apply { topMargin = dp(2) })
        v.addView(IconButton(this, Icon.PICKER).onClick { armEyedropper() }, llp(dp(40), dp(40)).apply { topMargin = dp(2) })
        opacityLabel = label(getString(R.string.opacity), 10f, C.TEXT2).apply { gravity = Gravity.CENTER; maxLines = 1 }
        v.addView(opacityLabel, llp(MATCH, WRAP).apply { topMargin = dp(4) })
        opacitySlider = VSlider(this)
        v.addView(opacitySlider, llp(dp(40), dp(opH)))
        v.addView(View(this).apply { setBackgroundColor(C.STROKE) }, llp(dp(28), 1).apply { topMargin = dp(6); bottomMargin = dp(4) })
        undoBtn = IconButton(this, Icon.UNDO).onClick { doUndo() }
        redoBtn = IconButton(this, Icon.REDO).onClick { doRedo() }
        v.addView(undoBtn, llp(dp(40), dp(40)))
        v.addView(redoBtn, llp(dp(40), dp(40)))

        sizeSlider.onChange = onChange@{ p ->
            if (canvas.tool == CanvasView.Tool.LIQUIFY) {
                canvas.liquifySize = sliderToSize(p, 400f).coerceAtLeast(4f)
                prefs.liquifySize = canvas.liquifySize
                updateSizeText()
                canvas.previewSize = canvas.liquifySize * 2f
                canvas.invalidate()
                return@onChange
            }
            val b = currentBrush()
            b.size = sliderToSize(p, b.maxSize)
            updateSizeText()
            canvas.previewSize = b.size
            canvas.invalidate()
        }
        sizeSlider.onEnd = {
            canvas.previewSize = 0f; canvas.invalidate()
            if (openPanel == "liquify") showPanel("liquify")
            BrushLibrary.save(prefs, currentBrush())
            brushPanel?.syncFromBrush()
        }
        opacitySlider.onChange = onChange@{ p ->
            if (canvas.tool == CanvasView.Tool.LIQUIFY) {
                canvas.liquifyStrength = max(0.02f, p); prefs.liquifyStrength = canvas.liquifyStrength
                return@onChange
            }
            val b = currentBrush()
            if (activeKind() == ToolKind.SMUDGE) b.strength = p else b.opacity = max(0.01f, p)
        }
        opacitySlider.onEnd = {
            BrushLibrary.save(prefs, currentBrush())
            brushPanel?.syncFromBrush()
        }
        return v
    }

    private fun buildBottomBar(): View {
        val bar = hbox()
        bar.background = rounded(C.PANEL, dp(26).toFloat(), C.STROKE, 1)
        bar.elevation = dp(6).toFloat()
        bar.setPadding(dp(8), dp(5), dp(8), dp(5))
        fun tool(t: CanvasView.Tool, icon: Icon, label: Int) {
            val b = IconButton(this, icon, null, 24)
            b.contentDescription = getString(label)
            b.onClick { selectTool(t, openIfSame = true) }
            tools[t] = b
            bar.addView(b, llp(dp(46), dp(46)))
        }
        tool(CanvasView.Tool.BRUSH, Icon.BRUSH, R.string.tool_brush)
        tool(CanvasView.Tool.SMUDGE, Icon.SMUDGE, R.string.tool_smudge)
        tool(CanvasView.Tool.ERASER, Icon.ERASER, R.string.tool_eraser)
        tool(CanvasView.Tool.FILL, Icon.FILL, R.string.tool_fill)
        tool(CanvasView.Tool.LIQUIFY, Icon.LIQUIFY, R.string.tool_liquify)
        bar.addView(View(this).apply { setBackgroundColor(C.STROKE) }, llp(1, dp(26)).apply { leftMargin = dp(6); rightMargin = dp(6) })
        val layersBtn = IconButton(this, Icon.LAYERS, null, 24).onClick { togglePanel("layers") }
        layersBtn.contentDescription = getString(R.string.layers)
        bar.addView(layersBtn, llp(dp(46), dp(46)))
        colorDot = ColorDot(this)
        colorDot.color = color
        colorDot.contentDescription = getString(R.string.color_studio)
        colorDot.setOnClickListener { togglePanel("color") }
        bar.addView(colorDot, llp(dp(42), dp(42)).apply { leftMargin = dp(4) })
        return bar
    }

    private fun setUiHidden(h: Boolean) {
        uiHidden = h
        val vis = if (h) View.GONE else View.VISIBLE
        topBar.visibility = vis; sideBar.visibility = vis; bottomBar.visibility = vis
        if (h) closePanel()
        reference?.card?.visibility = vis
        restoreBtn.visibility = if (h) View.VISIBLE else View.GONE
    }

    // ------------------------------------------------------------ tools & brushes

    private fun activeKind(): ToolKind = when (canvas.tool) {
        CanvasView.Tool.SMUDGE -> ToolKind.SMUDGE
        CanvasView.Tool.ERASER -> ToolKind.ERASE
        else -> ToolKind.PAINT
    }

    override fun brushFor(tool: ToolKind): Brush =
        BrushLibrary.byId(prefs.toolBrush(tool)) ?: BrushLibrary.byId(BrushLibrary.defaultFor(tool))!!

    private fun currentBrush(): Brush = brushFor(activeKind())

    private fun sliderToSize(v: Float, maxSize: Float): Float = maxSize.toDouble().pow(v.toDouble()).toFloat().coerceIn(1f, maxSize)
    private fun sizeToSlider(s: Float, maxSize: Float): Float = (ln(max(1f, s).toDouble()) / ln(maxSize.toDouble())).toFloat()

    private fun updateSizeText() {
        val s = if (canvas.tool == CanvasView.Tool.LIQUIFY) canvas.liquifySize else currentBrush().size
        sizeText.text = if (s < 10f) String.format(Locale.US, "%.1f", s) else s.roundToInt().toString()
    }

    private fun syncSliders() {
        if (canvas.tool == CanvasView.Tool.LIQUIFY) {
            sizeSlider.value = sizeToSlider(canvas.liquifySize, 400f)
            opacitySlider.value = canvas.liquifyStrength
            opacityLabel.text = getString(R.string.strength)
            updateSizeText()
            return
        }
        val b = currentBrush()
        sizeSlider.value = sizeToSlider(b.size, b.maxSize)
        val smudge = activeKind() == ToolKind.SMUDGE
        opacitySlider.value = if (smudge) b.strength else b.opacity
        opacityLabel.text = getString(if (smudge) R.string.strength else R.string.opacity)
        updateSizeText()
    }

    fun onBrushChanged() {
        syncSliders()
        canvas.invalidate()
    }

    private fun selectTool(t: CanvasView.Tool, openIfSame: Boolean) {
        val same = canvas.tool == t
        canvas.tool = t
        for ((k, b) in tools) b.isOn = k == t
        syncSliders()
        val own = when (t) { CanvasView.Tool.FILL -> "fill"; CanvasView.Tool.LIQUIFY -> "liquify"; else -> "brush" }
        if (same && openIfSame) togglePanel(own)
        else if (openPanel == "brush" || openPanel == "fill" || openPanel == "liquify") {
            if (own == "brush") showPanel("brush") else closePanel()
        }
        if (!same && t == CanvasView.Tool.LIQUIFY) flash(getString(R.string.liquify_hint_short))
    }

    fun setColor(c: Int) {
        color = c or 0xFF000000.toInt()
        if (::canvas.isInitialized) canvas.color = color
        if (::colorDot.isInitialized) colorDot.color = color
        prefs.color = color
    }

    fun armEyedropper() {
        canvas.eyedropperArmed = true
        flash(getString(R.string.eyedropper_hint))
    }

    fun isEyedropperArmed(): Boolean = ::canvas.isInitialized && canvas.eyedropperArmed

    fun pickFromReference(c: Int) {
        setColor(c)
        canvas.eyedropperArmed = false
        colorPanel?.refresh()
        flash(getString(R.string.color_picked))
    }

    // ------------------------------------------------------------ panels

    fun togglePanel(n: String) { if (openPanel == n) closePanel() else showPanel(n) }

    fun showPanel(n: String) {
        val d = doc ?: return
        panelHost.removeAllViews()
        colorPanel = null; layersPanel = null; brushPanel = null
        val v: View = when (n) {
            "brush" -> BrushPanel(this, activeKind()).also { brushPanel = it }.view
            "layers" -> LayersPanel(this, d).also { layersPanel = it }.view
            "color" -> ColorPanel(this).also { colorPanel = it }.view
            "fill" -> fillPanel()
            "liquify" -> liquifyPanel()
            "guides" -> guidesPanel()
            "view" -> viewPanel()
            "export" -> exportPanel()
            "canvas" -> canvasPanel(d)
            else -> return
        }
        panelHost.addView(v, FrameLayout.LayoutParams(MATCH, WRAP))
        panelHost.visibility = View.VISIBLE
        openPanel = n
    }

    fun closePanel() {
        if (!::panelHost.isInitialized) return
        panelHost.removeAllViews()
        panelHost.visibility = View.GONE
        openPanel = ""
        colorPanel = null; layersPanel = null; brushPanel = null
    }

    private fun card(title: Int, content: View, extras: List<View> = emptyList()): View =
        panelCard(getString(title), panelMaxHeight(), extras, { closePanel() }, content)

    private fun fillPanel(): View {
        val c = vbox()
        c.addView(label(getString(R.string.fill_hint), 12f, C.TEXT2))
        c.addView(sliderRow(getString(R.string.fill_tolerance), 100, (prefs.fillTolerance * 100).roundToInt(), { "$it%" }) { prefs.fillTolerance = it / 100f })
        c.addView(sliderRow(getString(R.string.fill_expand), 6, prefs.fillExpand, { "${it}px" }) { prefs.fillExpand = it })
        c.addView(switchRow(getString(R.string.fill_sample_all), prefs.fillSampleAll) { prefs.fillSampleAll = it })
        c.addView(label(getString(R.string.fill_reference_tip), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
        return card(R.string.tool_fill, c)
    }

    private fun liquifyPanel(): View {
        val c = vbox()
        c.addView(label(getString(R.string.liquify_hint), 12f, C.TEXT2))
        c.addView(sectionTitle(getString(R.string.liquify_mode)))
        val modes = listOf(
            LiquifyMode.PUSH to R.string.liq_push, LiquifyMode.PINCH to R.string.liq_pinch,
            LiquifyMode.EXPAND to R.string.liq_expand, LiquifyMode.TWIRL_CW to R.string.liq_twirl_r,
            LiquifyMode.TWIRL_CCW to R.string.liq_twirl_l
        )
        val chips = modes.map { (m, res) ->
            chip(getString(res), canvas.liquifyMode == m) {
                canvas.liquifyMode = m; prefs.liquifyMode = m.name; showPanel("liquify")
            }
        }
        c.addView(buttonGrid(3, chips))
        c.addView(sliderRow(getString(R.string.size), 396, (canvas.liquifySize - 4f).roundToInt(), { "${it + 4}px" }, onStop = { syncSliders() }) {
            canvas.liquifySize = (it + 4).toFloat(); prefs.liquifySize = canvas.liquifySize
        })
        c.addView(sliderRow(getString(R.string.strength), 100, (canvas.liquifyStrength * 100).roundToInt(), { "$it%" }, onStop = { syncSliders() }) {
            canvas.liquifyStrength = max(0.02f, it / 100f); prefs.liquifyStrength = canvas.liquifyStrength
        })
        c.addView(label(getString(R.string.liquify_tip), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
        return card(R.string.tool_liquify, c)
    }

    private fun guidesPanel(): View {
        val c = vbox()
        c.addView(switchRow(getString(R.string.quick_shape), canvas.quickShape) { canvas.quickShape = it; prefs.quickShape = it })
        c.addView(label(getString(R.string.quick_shape_hint), 11f, C.TEXT2))
        c.addView(sectionTitle(getString(R.string.mirror_section)))
        c.addView(switchRow(getString(R.string.symmetry), canvas.symmetry) { canvas.symmetry = it })
        c.addView(label(getString(R.string.symmetry_hint), 11f, C.TEXT2))
        c.addView(sectionTitle(getString(R.string.grid)))
        c.addView(switchRow(getString(R.string.show_grid), canvas.gridOn) { canvas.gridOn = it })
        c.addView(sliderRow(getString(R.string.grid_size), 380, canvas.gridSize - 20, { "${it + 20}px" }) { canvas.gridSize = it + 20 })
        c.addView(sectionTitle(getString(R.string.proportion_guide)))
        c.addView(label(getString(R.string.proportion_hint), 11f, C.TEXT2))
        c.addView(sliderRow(getString(R.string.divisions), 8, canvas.divisions, { if (it < 2) getString(R.string.off) else "$it" }) { canvas.divisions = it })
        return card(R.string.guides, c)
    }

    private fun viewPanel(): View {
        val c = vbox()
        c.addView(switchRow(getString(R.string.flip_canvas), canvas.flipped) { canvas.flip() })
        c.addView(label(getString(R.string.flip_hint), 11f, C.TEXT2))
        c.addView(switchRow(getString(R.string.grayscale_check), canvas.grayscale) { canvas.setGray(it) })
        c.addView(label(getString(R.string.grayscale_hint), 11f, C.TEXT2))
        val btns = listOf(
            actionButton(getString(R.string.fit_screen)) { canvas.fitToScreen() },
            actionButton(getString(R.string.actual_pixels)) { canvas.actualPixels() },
            actionButton(getString(R.string.reset_rotation)) { canvas.resetRotation() },
            actionButton(getString(R.string.hide_interface)) { setUiHidden(true) }
        )
        c.addView(buttonGrid(2, btns), llp(MATCH, WRAP).apply { topMargin = dp(8) })
        return card(R.string.view, c)
    }

    private fun exportPanel(): View {
        val c = vbox()
        c.addView(sectionTitle(getString(R.string.export_image)))
        c.addView(buttonGrid(2, listOf(
            actionButton(getString(R.string.png_transparent)) { exportImage(jpg = false, paper = false) },
            actionButton(getString(R.string.png_paper)) { exportImage(jpg = false, paper = true) },
            actionButton(getString(R.string.jpg)) { exportImage(jpg = true, paper = true) }
        )))
        c.addView(label(getString(R.string.export_image_hint), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
        c.addView(sectionTitle(getString(R.string.export_project)))
        c.addView(actionButton(getString(R.string.export_inknest), primary = true) { exportProject() }, llp(MATCH, dp(46)))
        c.addView(label(getString(R.string.export_project_hint), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
        return card(R.string.export, c)
    }

    fun paperName(t: PaperType): String = getString(
        when (t) {
            PaperType.NONE -> R.string.paper_smooth; PaperType.FINE -> R.string.paper_fine
            PaperType.MEDIUM -> R.string.paper_medium; PaperType.ROUGH -> R.string.paper_rough
            PaperType.COLD_PRESS -> R.string.paper_cold; PaperType.CANVAS -> R.string.paper_canvas
        }
    )

    private fun canvasPanel(d: Document): View {
        val c = vbox()
        c.addView(sectionTitle(getString(R.string.project_name)))
        val row = hbox()
        val et = EditText(this).apply {
            setText(name); textSize = 14f; setTextColor(C.TEXT); setSingleLine()
            background = rounded(C.SURFACE2, dp(10).toFloat()); setPadding(dp(10), dp(8), dp(10), dp(8))
        }
        row.addView(et, llp(0, WRAP, 1f))
        row.addView(actionButton(getString(R.string.save)) {
            val n = et.text.toString().trim()
            if (n.isNotEmpty()) { name = n; nameText.text = n; scheduleSave(); flash(getString(R.string.saved)) }
        }, llp(WRAP, WRAP).apply { leftMargin = dp(8) })
        c.addView(row, llp(MATCH, WRAP))
        c.addView(label(getString(R.string.canvas_info, d.width, d.height, d.layers.size, d.maxLayers()), 12f, C.TEXT2).apply { setPadding(0, dp(8), 0, 0) })

        c.addView(sectionTitle(getString(R.string.paper)))
        c.addView(switchRow(getString(R.string.show_paper), d.paperVisible) {
            val e = PaperEdit(d.paperColor, d.paperType, d.paperVisible); d.paperVisible = it; d.undo.push(e); afterDocChange(); redraw()
        })
        c.addView(label(getString(R.string.paper_color), 13f).apply { setPadding(0, dp(6), 0, dp(4)) })
        val colors = intArrayOf(Color.WHITE, 0xFFFBF7EF.toInt(), 0xFFF3EAD8.toInt(), 0xFFE9E9EA.toInt(), 0xFFBDBDBD.toInt(), 0xFF2A2A2E.toInt())
        val crow = hbox()
        for (pc in colors) {
            val sw = View(this).apply {
                background = rounded(pc, dp(10).toFloat(), if (pc == d.paperColor) C.ACCENT else C.STROKE, if (pc == d.paperColor) dp(2) else 1)
                setOnClickListener {
                    val e = PaperEdit(d.paperColor, d.paperType, d.paperVisible); d.paperColor = pc; d.undo.push(e)
                    afterDocChange(); redraw(); showPanel("canvas")
                }
            }
            crow.addView(sw, llp(0, dp(34), 1f).apply { rightMargin = dp(6) })
        }
        c.addView(crow, llp(MATCH, WRAP))
        c.addView(label(getString(R.string.paper_texture), 13f).apply { setPadding(0, dp(10), 0, dp(4)) })
        val trow = hbox()
        for (t in PaperType.values()) {
            trow.addView(chip(paperName(t), d.paperType == t) {
                val e = PaperEdit(d.paperColor, d.paperType, d.paperVisible); d.paperType = t; d.undo.push(e)
                afterDocChange(); redraw(); showPanel("canvas")
            }, llp(WRAP, WRAP).apply { rightMargin = dp(6) })
        }
        val hs = HorizontalScrollView(this); hs.isHorizontalScrollBarEnabled = false; hs.addView(trow)
        c.addView(hs, llp(MATCH, WRAP))
        c.addView(label(getString(R.string.paper_texture_hint), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })

        c.addView(sectionTitle(getString(R.string.more)))
        c.addView(buttonGrid(2, listOf(
            actionButton(getString(R.string.import_image_layer)) { requestLayerImage() },
            actionButton(getString(R.string.settings)) { startActivity(Intent(this, SettingsActivity::class.java)) }
        )))
        return card(R.string.canvas, c)
    }

    // ------------------------------------------------------------ document changes

    fun redraw() { if (::canvas.isInitialized) canvas.invalidate() }

    fun afterDocChange() {
        scheduleSave()
        updateUndoButtons()
        onViewChanged()
    }

    private fun scheduleSave() {
        handler.removeCallbacks(saveTask)
        handler.postDelayed(saveTask, 3000)
    }

    private fun saveNow() {
        val d = doc ?: return
        handler.removeCallbacks(saveTask)
        try { ProjectStore.save(dir, d, name, folder, created) } catch (e: Throwable) { Log.e("InkNest", "save", e) }
    }

    private fun updateUndoButtons() {
        val d = doc ?: return
        if (!::undoBtn.isInitialized) return
        undoBtn.isEnabled = d.undo.canUndo
        redoBtn.isEnabled = d.undo.canRedo
    }

    private fun doUndo() {
        val d = doc ?: return
        if (d.undo.undo()) { flash(getString(R.string.undo)); afterUndoRedo() }
    }

    private fun doRedo() {
        val d = doc ?: return
        if (d.undo.redo()) { flash(getString(R.string.redo)); afterUndoRedo() }
    }

    private fun afterUndoRedo() {
        canvas.invalidate()
        layersPanel?.refresh()
        if (openPanel == "canvas") showPanel("canvas")
        scheduleSave()
    }

    fun flash(text: String) {
        if (!::flashText.isInitialized) return
        flashText.text = text
        flashText.animate().cancel()
        flashText.alpha = 1f
        handler.removeCallbacks(hideFlash)
        handler.postDelayed(hideFlash, 1100)
    }

    private fun showBusy(on: Boolean) {
        if (on) {
            if (busyView != null) return
            val f = FrameLayout(this)
            f.setBackgroundColor(0x33000000)
            f.isClickable = true
            f.addView(ProgressBar(this), flp(WRAP, WRAP, Gravity.CENTER))
            root.addView(f, FrameLayout.LayoutParams(MATCH, MATCH))
            busyView = f
        } else {
            busyView?.let { root.removeView(it) }
            busyView = null
        }
    }

    private var errorShown = false

    /** Shows what went wrong (with Copy) instead of silently closing the app. */
    fun reportError(where: String, e: Throwable, fatal: Boolean = false) {
        Log.e("InkNest", where, e)
        try { CrashLog.save(this, where, e) } catch (_: Throwable) { }
        if (errorShown || isFinishing || isDestroyed) return
        errorShown = true
        val text = CrashLog.describe(where, e)
        try {
            CrashLog.show(this, text)
        } catch (_: Throwable) {
            toast(where + ": " + e)
        }
        if (fatal) doc = null
    }

    override fun onError(where: String, e: Throwable) = reportError(where, e)

    // ------------------------------------------------------------ CanvasView.Listener

    override fun onStrokeCommitted() {
        if (canvas.tool == CanvasView.Tool.BRUSH) prefs.pushHistory(color)
        layersPanel?.refreshThumbs()
        scheduleSave()
    }

    override fun onTouchBegan() {
        if (openPanel.isNotEmpty() && !canvas.eyedropperArmed) closePanel()
    }

    override fun onColorPicked(color: Int) {
        setColor(color)
        colorPanel?.refresh()
    }

    override fun onFillAt(x: Int, y: Int) {
        val d = doc ?: return
        val layer = d.active
        if (layer.locked || !layer.visible) { onLayerBlocked(); return }
        if (x !in 0 until d.width || y !in 0 until d.height) return
        canvas.inputEnabled = false
        showBusy(true)
        val tol = prefs.fillTolerance; val exp = prefs.fillExpand; val all = prefs.fillSampleAll; val c = color
        worker.execute {
            val mask = try { FloodFill.compute(d, layer, x, y, tol, exp, all) } catch (e: Throwable) { null }
            runOnUiThread {
                if (mask != null) {
                    val e = FloodFill.apply(d, layer, mask, c)
                    if (e != null) { d.undo.push(e); layersPanel?.refreshThumbs(); scheduleSave() }
                } else toast(getString(R.string.err_memory))
                canvas.inputEnabled = true
                showBusy(false)
                canvas.invalidate()
            }
        }
    }

    override fun onViewChanged() {
        if (::zoomText.isInitialized) {
            val d = doc
            zoomText.text = "${(canvas.currentScale() * 100).roundToInt()}%" + (if (d != null) " · ${d.active.name}" else "") + (if (canvas.flipped) " · ⇋" else "")
        }
    }

    override fun onUndoGesture() = doUndo()
    override fun onRedoGesture() = doRedo()

    override fun onStylusSeen() {
        if (prefs.spenSupported) return
        prefs.spenSupported = true
        prefs.spenOnly = true
        applyCanvasSettings()
        rebuildSpenToggle()
        flash(getString(R.string.spen_detected))
    }

    override fun onLayerBlocked() = flash(getString(R.string.layer_blocked))

    override fun onShapeSnapped(line: Boolean, circle: Boolean) =
        flash(getString(if (line) R.string.snap_line else if (circle) R.string.snap_circle else R.string.snap_ellipse))

    // ------------------------------------------------------------ images, reference, export

    fun requestLayerImage() {
        val d = doc ?: return
        if (d.layers.size >= d.maxLayers()) { toast(getString(R.string.layer_limit, d.maxLayers())); return }
        startActivityForResult(Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), REQ_LAYER_IMG)
    }

    fun pickReferenceImage() {
        startActivityForResult(Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), REQ_REF)
    }

    private fun toggleReference() {
        if (reference != null) closeReference() else pickReferenceImage()
    }

    fun closeReference() {
        reference?.remove()
        reference = null
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        val uri = data?.data
        if (resultCode != RESULT_OK || uri == null) return
        when (requestCode) {
            REQ_REF -> worker.execute {
                val b = ImageUtil.decode(this, uri, 2048)
                runOnUiThread {
                    if (b == null) { toast(getString(R.string.err_image)); return@runOnUiThread }
                    val r = reference ?: ReferenceWindow(this, ui).also { reference = it }
                    r.setBitmap(b)
                }
            }
            REQ_LAYER_IMG -> importImageLayer(uri)
            REQ_EXPORT_PROJECT -> ProjectStore.io.execute {
                val ok = try {
                    contentResolver.openOutputStream(uri)?.use { ProjectStore.exportZip(dir, it) } != null
                } catch (e: Exception) { false }
                runOnUiThread { toast(getString(if (ok) R.string.saved_project else R.string.err_save)) }
            }
        }
    }

    private fun importImageLayer(uri: Uri) {
        val d = doc ?: return
        showBusy(true)
        worker.execute {
            val b = ImageUtil.decode(this, uri, max(d.width, d.height))
            runOnUiThread {
                showBusy(false)
                if (b == null) { toast(getString(R.string.err_image)); return@runOnUiThread }
                val e = LayerStack(ArrayList(d.layers), d.activeIndex)
                val l = d.createLayer(getString(R.string.image_layer))
                try { ImageUtil.placeFit(d, l, b) } catch (t: Throwable) { toast(getString(R.string.err_memory)); return@runOnUiThread }
                d.layers.add(d.activeIndex + 1, l)
                d.activeIndex += 1
                d.undo.push(e)
                b.recycle()
                afterDocChange(); canvas.invalidate(); layersPanel?.refresh()
            }
        }
    }

    private fun stamp(): String = SimpleDateFormat("yyyyMMdd_HHmmss", Locale.US).format(Date())

    private fun exportImage(jpg: Boolean, paper: Boolean) {
        val d = doc ?: return
        showBusy(true)
        handler.post {
            val bmp = try { Renderer.renderComposite(d, paper, 1f) } catch (e: Throwable) { null }
            if (bmp == null) { showBusy(false); toast(getString(R.string.err_memory)); return@post }
            val base = ImageUtil.safeName(name) + "_" + stamp()
            worker.execute {
                val ok = ImageUtil.saveToGallery(this, bmp, base, jpg)
                bmp.recycle()
                runOnUiThread { showBusy(false); toast(getString(if (ok) R.string.saved_gallery else R.string.err_save)) }
            }
        }
    }

    private fun exportProject() {
        saveNow()
        val fname = ImageUtil.safeName(name) + ".inknest"
        val tree = prefs.exportTree
        if (tree != null) {
            ProjectStore.io.execute {
                val ok = try {
                    val out = ImageUtil.createInTree(this, Uri.parse(tree), fname)
                    out != null && (contentResolver.openOutputStream(out)?.use { ProjectStore.exportZip(dir, it) } != null)
                } catch (e: Exception) { false }
                runOnUiThread { if (ok) toast(getString(R.string.saved_project_folder)) else pickExportLocation(fname) }
            }
        } else pickExportLocation(fname)
    }

    private fun pickExportLocation(fname: String) {
        val i = Intent(Intent.ACTION_CREATE_DOCUMENT)
            .addCategory(Intent.CATEGORY_OPENABLE)
            .setType("application/octet-stream")
            .putExtra(Intent.EXTRA_TITLE, fname)
        startActivityForResult(i, REQ_EXPORT_PROJECT)
    }
}
