package com.rakib.inknest

import android.app.AlertDialog
import android.content.Intent
import android.content.res.Configuration
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Paint
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.graphics.RectF
import android.net.Uri
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.text.InputType
import android.util.Log
import android.view.Gravity
import android.view.View
import android.view.WindowInsets
import android.view.WindowInsetsController
import android.view.WindowManager
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.HorizontalScrollView
import android.widget.ImageView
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
        const val REQ_BRUSH_FILE = 14
        const val REQ_BRUSH_IMAGE = 15
        const val REQ_PATTERN = 16
        const val REQ_BRUSH_EXPORT = 17
        const val REQ_PSD = 18
        const val REQ_PALETTE = 19
        const val REQ_COLOURING_PAGE = 20
        const val REQ_SVG = 21
        const val REQ_PRACTICE = 22
        const val REQ_TRACE = 23
        const val REQ_PALETTE_IMG = 24
        const val REQ_VOICE = 25
    }

    internal var doc: Document? = null
    internal lateinit var dir: File
    internal var name = ""
    internal var folder = ""
    internal var created = 0L

    internal lateinit var root: FrameLayout
    internal lateinit var canvas: CanvasView
    internal lateinit var ui: FrameLayout
    internal lateinit var topBar: View
    internal lateinit var sideBar: View
    /** Landscape only: the zone the mini strip is anchored in. Anchored below
     *  the top bar (top = 76dp) down to the window bottom, so the strip is
     *  positioned at LAYOUT time from the zone's measured height — never from
     *  a displayMetrics read at build time, which can still be the portrait
     *  height when buildChrome() runs before the window has rotated. The
     *  two-column strip is TOP-anchored in it (its top starts just under
     *  the undo button); fitStripToZone() keeps it inside the zone. */
    internal lateinit var sideStripZone: FrameLayout
    internal lateinit var bottomBar: View
    internal lateinit var panelHost: FrameLayout
    internal lateinit var sideTab: IconButton
    internal lateinit var spenBtn: IconButton
    internal lateinit var spenDivider: View
    internal lateinit var layersBtn: IconButton
    internal lateinit var gridBtn: IconButton
    internal lateinit var refBtn: IconButton
    internal lateinit var customBar: LinearLayout
    internal lateinit var selBar: View
    /** v8 step 6 — the Warp toggle in the selection bar (IconButton.isOn state). */
    internal var warpBtn: IconButton? = null
    internal var topTab: IconButton? = null
    internal var timelapse: Timelapse? = null
    internal var busyText: TextView? = null
    internal lateinit var sound: StrokeSound
    internal var lastTapTool: CanvasView.Tool? = null
    internal var lastTapTime = 0L
    internal lateinit var colorDot: ColorDot
    internal lateinit var sizeSlider: VSlider
    internal lateinit var opacitySlider: VSlider
    /** Live value chips of the redesigned slider groups ("12 px", "85%"). */
    internal lateinit var sizeText: TextView
    internal lateinit var opacityText: TextView
    /** Caption of the opacity group — "Opacity", or "Strength" for Smudge/Liquify.
     *  Null in the compact landscape strip, which has no captions. */
    internal var opacityCaption: TextView? = null
    // True while a side column/strip with size/opacity sliders is showing; guards
    // syncSliders()/updateSizeText().
    internal var sideSlidersActive = false
    internal var colorSetPanel: View? = null
    internal var colorSetScrim: View? = null
    internal var angleLabel: TextView? = null
    internal lateinit var zoomToast: TextView
    internal val hideZoomToast = Runnable { if (::zoomToast.isInitialized) zoomToast.animate().alpha(0f).setDuration(250).start() }
    internal var lastZoomPct = -1
    internal var lastSavedFlashAt = 0L
    /** v8 step 3 — the "Colouring Mode: On" chip under the top bar, or null before buildChrome(). */
    internal var colourChip: TextView? = null
    /** Live zoom % / current layer shown in the View panel (also in Settings). */
    internal var viewZoomValue: TextView? = null
    internal var viewLayerValue: TextView? = null
    internal var viewMinimapSwitch: Switch? = null
    internal var syncingMinimapSwitch = false
    internal var appliedLeftHanded: Boolean? = null
    internal lateinit var undoBtn: IconButton
    internal lateinit var redoBtn: IconButton
    internal lateinit var flashText: TextView
    internal lateinit var restoreBtn: IconButton
    internal var busyView: View? = null
    internal val tools = HashMap<CanvasView.Tool, IconButton>()

    internal var openPanel = ""
    internal var minimap: MinimapView? = null
    internal var quickPie: QuickPieView? = null
    internal var colorPanel: ColorPanel? = null
    internal var layersPanel: LayersPanel? = null
    internal var brushPanel: BrushPanel? = null
    /** v8 step 9 — the animation timeline panel (null while closed). */
    internal var timelinePanel: TimelinePanel? = null
    /** v8 step 8 — one floating window per reference image (was a single window). */
    internal val references = ArrayList<ReferenceWindow>()
    internal var practice: PracticeSession? = null
    internal var aiBtn: IconButton? = null
    internal var saveBtn: IconButton? = null
    internal val toolRows = ArrayList<SlidingRow>()
    internal var assistant: AiAssistant? = null
    /** A failed timelapse capture is toasted once per drawing session, not per frame. */
    internal var tlErrorShown = false
    private var uiHidden = false

    internal val handler = Handler(Looper.getMainLooper())
    internal val saveTask = Runnable { saveNow() }
    internal val hideFlash = Runnable { flashText.animate().alpha(0f).setDuration(250).start() }
    internal val worker = Executors.newSingleThreadExecutor()

    internal enum class SaveState { SAVED, SAVING, ERROR }
    internal var saveState = SaveState.SAVED

    var color: Int = 0
        private set

    // ------------------------------------------------------------ lifecycle

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        requestedOrientation = if (prefs.verticalMode) android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT
            else android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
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
        hideSystemBars()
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
        if (::canvas.isInitialized && canvas.floating != null) canvas.commitSelection()
        if (::sound.isInitialized) sound.stop()
        saveReferences()
        saveNow()
    }

    override fun onDestroy() {
        handler.removeCallbacks(saveTask)
        handler.removeCallbacks(hideFlash)
        handler.removeCallbacks(hideZoomToast)
        // shutdown(), not shutdownNow(): a PSD / video export still running finishes
        // instead of being killed mid-write and leaving a broken file behind.
        worker.shutdown()
        ProjectStore.saveErrorListener = null
        ProjectStore.saveDoneListener = null
        if (::sound.isInitialized) try { sound.release() } catch (_: Throwable) { }
        timelapse?.shutdown()
        practice = null
        saveReferences()
        super.onDestroy()
    }

    override fun onResume() {
        super.onResume()
        // Language changed in Settings: rebuild this screen in the new language.
        if (resources.configuration.locales[0].language != prefs.language) { recreate(); return }
        // Immersive mode was only set once in onCreate: every time the user swiped the bars
        // back, or the app returned from another screen, they stayed visible forever.
        hideSystemBars()
        if (::root.isInitialized && C.dark != prefs.darkMode) {
            C.applyTheme(prefs.darkMode)
            root.setBackgroundColor(C.BG)
            buildChrome()
            if (::canvas.isInitialized) canvas.invalidate()
        }
        applyCanvasSettings()
        if (::ui.isInitialized && doc != null && (minimap != null) != prefs.minimapShown) updateMinimap()
        if (::ui.isInitialized && doc != null) {
            if (appliedLeftHanded != null && appliedLeftHanded != prefs.leftHanded) buildChrome()
            updateSidebar()
        }
    }

    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (hasFocus) hideSystemBars()
    }

    /** Immersive full-screen, with the gesture area usable. */
    internal fun hideSystemBars() {
        try {
            window.insetsController?.let {
                it.hide(WindowInsets.Type.systemBars())
                it.systemBarsBehavior = WindowInsetsController.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE
            }
        } catch (e: Throwable) { Log.w("InkNest", "insets", e) }
    }

    override fun onConfigurationChanged(newConfig: Configuration) {
        super.onConfigurationChanged(newConfig)
        if (doc != null && ::ui.isInitialized) {
            awaitingRotation = false
            try { ui.post { buildChrome(); pendingFlash?.let { if (System.currentTimeMillis() - pendingFlashAt < 5000) flash(it); pendingFlash = null } } } catch (e: Throwable) { reportError("Rotating the screen", e) }
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onBackPressed() {
        when {
            doc == null -> super.onBackPressed()
            // v8 step 7 — the pie is open: Back closes it, nothing else.
            quickPie != null -> closeQuickPie()
            openPanel.isNotEmpty() -> closePanel()
            uiHidden -> setUiHidden(false)
            else -> { saveNow(); finish() }
        }
    }

    // Flash message that must survive the buildChrome() rebuild after a rotation:
    // toggleVertical() flashes, then onConfigurationChanged rebuilds the bars and the
    // flash view is recreated, so the message vanished.
    internal var pendingFlash: String? = null
    internal var pendingFlashAt = 0L

    internal fun setup(l: ProjectStore.Loaded) {
        val d = l.doc
        doc = d; name = l.name; folder = l.folder; created = l.created
        d.undo.onChange = { updateUndoButtons() }

        canvas = CanvasView(this)
        canvas.listener = this
        canvas.guides.load(prefs)
        canvas.setDocument(d)
        root.addView(canvas, FrameLayout.LayoutParams(MATCH, MATCH))

        ui = FrameLayout(this)
        root.addView(ui, FrameLayout.LayoutParams(MATCH, MATCH))
        ui.setOnApplyWindowInsetsListener { v, ins ->
            val i = ins.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout())
            v.setPadding(i.left, i.top, i.right, i.bottom)
            ins
        }
        sound = StrokeSound(this)
        timelapse = Timelapse(dir)
        // v8 step 8 — a failed frame capture used to fail silently; tell the user once.
        timelapse?.captureErrorListener = { runOnUiThread { if (!tlErrorShown && !isFinishing && !isDestroyed) { tlErrorShown = true; toast(getString(R.string.tl_capture_failed)) } } }
        ProjectStore.saveErrorListener = { runOnUiThread { if (!isFinishing && !isDestroyed) { setSaveStatus(SaveState.ERROR); toast(getString(R.string.err_save)) } } }
        ProjectStore.saveDoneListener = { runOnUiThread { if (!isFinishing && !isDestroyed) setSaveStatus(SaveState.SAVED) } }
        buildChrome()
        selectTool(CanvasView.Tool.BRUSH, openIfSame = false)
        if (!prefs.doubleTapHintShown) {
            prefs.doubleTapHintShown = true
            toast(getString(R.string.double_tap_hint))
        }
        // v8 step 8 — references saved with the project come back as windows.
        restoreReferences()
    }

    /** Builds (or rebuilds) all the bars. Called again when the layout mode or screen size changes. */
    internal fun buildChrome() {
        val vertical = prefs.verticalMode
        // Like a video player's full-screen button: the whole app turns, artboard included
        requestedOrientation = if (vertical) android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT
            else android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
        closePanel()
        ui.removeAllViews()
        colorSetPanel = null
        colorSetScrim = null
        quickPie?.let { root.removeView(it) }
        minimap = null
        quickPie = null
        canvas.quickPieForwarder = null
        tools.clear()
        toolRows.clear()
        val keepTool = if (::canvas.isInitialized) canvas.tool else CanvasView.Tool.BRUSH
        val sideEdge = if (prefs.leftHanded) Gravity.END else Gravity.START
        appliedLeftHanded = prefs.leftHanded

        if (vertical) {
            // PORTRAIT (first open): plain top bar + bottom tool pill + full side column.
            // The pen tools stay at the bottom here.
            topTab = null
            topBar = buildTopBar(compact = false)
            ui.addView(topBar, flp(MATCH, dp(56), Gravity.TOP).apply { topMargin = dp(8); leftMargin = dp(10); rightMargin = dp(10) })
            bottomBar = buildBottomBar(embedded = false)
            ui.addView(bottomBar, flp(WRAP, WRAP, Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL).apply { bottomMargin = dp(10) })
        } else {
            topBar = buildLandscapeBar()
            ui.addView(topBar, flp(MATCH, WRAP, Gravity.TOP).apply { topMargin = dp(8); leftMargin = dp(8); rightMargin = dp(8) })
            topTab = IconButton(this, Icon.ARROW_DOWN, null, 20).onClick { setTopHidden(false) }
            topTab!!.background = rounded(C.PANEL, dp(14).toFloat(), C.STROKE, 1)
            topTab!!.elevation = dp(5).toFloat()
            topTab!!.setPadding(0, 0, 0, 0)
            topTab!!.tooltipText = getString(R.string.show_top_bar)
            ui.addView(topTab, flp(dp(64), dp(26), Gravity.TOP or Gravity.CENTER_HORIZONTAL).apply { topMargin = dp(4) })
            bottomBar = View(this).apply { visibility = View.GONE }
        }

        // Portrait: full side column (colour, size, opacity). Landscape: compact
        // vertical strip (S Pen, Size, eyedropper, Opacity, colour dot) that fits
        // the short window.
        sideBar = if (vertical) buildSideBar() else buildMiniSideBar()
        if (vertical) {
            ui.addView(sideBar, flp(dp(58), WRAP, Gravity.CENTER_VERTICAL or sideEdge).apply { leftMargin = dp(8); rightMargin = dp(8) })
        } else {
            sideStripZone = FrameLayout(this)
            // No clipping: the strip slides ±140dp in updateSidebar(), and the
            // zone is only 124dp wide — clipping would cut the animation off
            // at the zone edge instead of letting it slide off-screen.
            sideStripZone.clipChildren = false
            ui.addView(sideStripZone, flp(dp(124), MATCH, Gravity.TOP or sideEdge).apply { leftMargin = dp(8); rightMargin = dp(8); topMargin = dp(76); bottomMargin = dp(8) })
            sideStripZone.addView(sideBar, flp(dp(124), WRAP, Gravity.TOP or Gravity.CENTER_HORIZONTAL))
            // Size the sliders from the zone's measured height once laid out;
            // if the strip is taller than the zone, shrink them so the colour
            // dot and chevron can never be pushed off the bottom.
            sideStripZone.post { fitStripToZone() }
        }
        sideTab = IconButton(this, if (prefs.leftHanded) Icon.CHEVRON_LEFT else Icon.CHEVRON_RIGHT, null, 18).onClick { setSidebarHidden(false) }
        sideTab.background = rounded(C.PANEL, dp(if (vertical) 14 else 20).toFloat(), C.STROKE, 1)
        sideTab.elevation = dp(5).toFloat()
        sideTab.setPadding(0, 0, 0, 0)
        sideTab.tooltipText = getString(R.string.show_side_bar)
        ui.addView(sideTab, flp(dp(if (vertical) 26 else 40), dp(if (vertical) 64 else 40), Gravity.CENTER_VERTICAL or sideEdge).apply { leftMargin = dp(2); rightMargin = dp(2) })

        panelHost = FrameLayout(this)
        panelHost.visibility = View.GONE
        val pg = Gravity.BOTTOM or (if (prefs.leftHanded) Gravity.START else Gravity.END)
        ui.addView(panelHost, flp(panelWidth(), WRAP, pg).apply { bottomMargin = dp(if (vertical) 80 else 12); rightMargin = dp(10); leftMargin = dp(10) })

        val below = belowTop()
        flashText = label("", 13f, 0xFFFFFFFF.toInt(), true).apply {
            background = rounded(0xEE2A2824.toInt(), dp(16).toFloat())
            setPadding(dp(14), dp(7), dp(14), dp(7)); alpha = 0f
        }
        ui.addView(flashText, flp(WRAP, WRAP, Gravity.TOP or Gravity.CENTER_HORIZONTAL).apply { topMargin = below + dp(4) })

        zoomToast = label("", 12f, 0xFFFFFFFF.toInt(), true).apply {
            background = rounded(0xEE2A2824.toInt(), dp(16).toFloat())
            setPadding(dp(12), dp(6), dp(12), dp(6)); alpha = 0f
        }
        ui.addView(zoomToast, flp(WRAP, WRAP, Gravity.TOP or Gravity.END).apply { topMargin = below + dp(4); rightMargin = dp(10) })

        customBar = hbox().apply {
            background = rounded(C.ACCENT, dp(20).toFloat())
            elevation = dp(6).toFloat()
            setPadding(dp(14), dp(6), dp(6), dp(6))
            addView(label(getString(R.string.custom_grid_drawing), 13f, 0xFFFFFFFF.toInt(), true))
            addView(label(getString(R.string.done), 13f, C.ACCENT, true).apply {
                background = rounded(0xFFFFFFFF.toInt(), dp(14).toFloat())
                setPadding(dp(12), dp(5), dp(12), dp(5))
                setOnClickListener { setCustomGridEdit(false) }
            }, llp(WRAP, WRAP).apply { leftMargin = dp(10) })
            visibility = if (canvas.customGridEdit) View.VISIBLE else View.GONE
        }
        ui.addView(customBar, flp(WRAP, WRAP, Gravity.TOP or Gravity.CENTER_HORIZONTAL).apply { topMargin = below })

        selBar = buildSelectionBar()
        selBar.visibility = if (canvas.floating != null) View.VISIBLE else View.GONE
        ui.addView(selBar, flp(WRAP, WRAP, Gravity.TOP or Gravity.CENTER_HORIZONTAL).apply { topMargin = below; leftMargin = dp(10); rightMargin = dp(10) })

        colourChip = label(getString(R.string.colouring_mode_on), 12f, 0xFF1E8E3E.toInt(), true).apply {
            background = rounded(0xFFE9F7EE.toInt(), dp(9).toFloat(), 0xFF9ED6AE.toInt(), 1)
            setPadding(dp(10), dp(5), dp(10), dp(5))
            setOnClickListener { setColouringMode(false) }
            visibility = View.GONE
        }
        val chipSide = if (!vertical && !prefs.leftHanded) Gravity.END else Gravity.START
        ui.addView(colourChip, flp(WRAP, WRAP, Gravity.TOP or chipSide).apply { topMargin = below + dp(4); leftMargin = dp(10); rightMargin = dp(10) })

        restoreBtn = IconButton(this, Icon.FULLSCREEN).onClick { setUiHidden(false) }
        restoreBtn.background = rounded(C.PANEL, dp(22).toFloat(), C.STROKE, 1)
        restoreBtn.elevation = dp(6).toFloat()
        restoreBtn.visibility = View.GONE
        ui.addView(restoreBtn, flp(dp(44), dp(44), Gravity.TOP or Gravity.END).apply { topMargin = dp(10); rightMargin = dp(10) })

        updateMinimap()

        for (w in references) { ui.addView(w.card); w.reclamp() }
        if (prefs.aiAlwaysOn && assistant == null) assistant = AiAssistant(this)
        assistant?.let { it.attach(ui); it.setVisible(prefs.aiAlwaysOn || it.visibleWanted) }
        practice?.let { ps ->
            ps.window?.let { ui.addView(it.card); it.reclamp() }
            ps.timerView?.let { ui.addView(it, flp(WRAP, WRAP, Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL).apply { bottomMargin = dp(84) }) }
        }

        applyCanvasSettings()
        canvas.tool = keepTool
        for ((k, b) in tools) b.isOn = k == keepTool
        for (r in toolRows) r.moveTo(tools[keepTool], animate = false)
        syncSliders()
        updateUndoButtons()
        updateSidebar()
        updateTopBar()
        lastZoomPct = (canvas.currentScale() * 100).roundToInt()
        onViewChanged()


        if (uiHidden) {
            restoreBtn.visibility = View.VISIBLE
            bottomBar.visibility = View.GONE
            if (::zoomToast.isInitialized) zoomToast.visibility = View.GONE
            customBar.visibility = View.GONE
            selBar.visibility = View.GONE
            for (w in references) w.card.visibility = View.GONE
        }
    }

    /** Space taken by the bar(s) at the top, so notices sit just under them. */
    internal fun belowTop(): Int = when {
        prefs.verticalMode -> dp(76)
        prefs.topBarHidden -> dp(36)
        else -> dp(76) // landscape is a single row now, same height as portrait
    }

    internal fun setTopHidden(h: Boolean) {
        prefs.topBarHidden = h
        updateTopBar()
        val below = belowTop()
        val underBar = listOf<View>(flashText, customBar, selBar)
        for (v in underBar) {
            val lp = v.layoutParams as FrameLayout.LayoutParams
            lp.topMargin = if (v === flashText) below + dp(4) else below
            v.layoutParams = lp
        }
        positionZoomToast()
        // v8 step 3 — the Colouring Mode chip sits just under the top bar too.
        colourChip?.let {
            val lp = it.layoutParams as FrameLayout.LayoutParams
            lp.topMargin = below + dp(4)
            it.layoutParams = lp
        }
    }

    internal fun updateTopBar() {
        if (!::topBar.isInitialized) return
        updateColourChip()
        if (prefs.verticalMode) {
            topBar.animate().cancel()
            topBar.translationY = 0f
            topBar.alpha = 1f
            topBar.visibility = if (uiHidden) View.GONE else View.VISIBLE
            return
        }
        val tab = topTab ?: return
        val show = !uiHidden && !prefs.topBarHidden
        if (show && topBar.visibility != View.VISIBLE) {
            topBar.visibility = View.VISIBLE
            topBar.translationY = -dp(60).toFloat(); topBar.alpha = 0f
            topBar.animate().translationY(0f).alpha(1f).setDuration(180).start()
        } else if (show) {
            // Already visible but mid-hide-animation: cancel it, otherwise the bar stays
            // invisible forever (alpha 0 with visibility VISIBLE).
            topBar.animate().cancel(); topBar.translationY = 0f; topBar.alpha = 1f
        } else if (!show && topBar.visibility == View.VISIBLE) {
            topBar.animate().translationY(-dp(60).toFloat()).alpha(0f).setDuration(160).withEndAction {
                if (uiHidden || prefs.topBarHidden) topBar.visibility = View.GONE
            }.start()
        }
        tab.visibility = if (!uiHidden && prefs.topBarHidden) View.VISIBLE else View.GONE
    }

    // ------------------------------------------------------------ AI assistant

    internal fun assistantShown(): Boolean = assistant?.visible == true

    /** Top-bar AI button: shows the assistant head and opens its chat; tapping again hides it
     *  (when "always show" is on in ⋮, only the chat opens / closes). */
    internal fun toggleAssistant() {
        val asst = assistant ?: AiAssistant(this).also { assistant = it; it.attach(ui) }
        if (prefs.aiAlwaysOn) {
            asst.setVisible(true)
            if (asst.chatOpen) asst.closeChat() else asst.openChat()
        } else if (asst.visible) {
            asst.visibleWanted = false; asst.setVisible(false)
        } else {
            asst.visibleWanted = true; asst.setVisible(true); asst.openChat()
        }
        aiBtn?.isOn = assistantShown()
    }

    /** Set while waiting for the window to actually turn after the rotate button. */
    internal var awaitingRotation = false

    internal fun toggleVertical() {
        prefs.verticalMode = !prefs.verticalMode
        prefs.topBarHidden = false
        closePanel()
        val msg = getString(if (prefs.verticalMode) R.string.vertical_on else R.string.vertical_off)
        pendingFlash = msg; pendingFlashAt = System.currentTimeMillis()
        val wantPortrait = prefs.verticalMode
        val isPortrait = resources.configuration.orientation == Configuration.ORIENTATION_PORTRAIT
        requestedOrientation = if (wantPortrait) android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT
            else android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
        if (wantPortrait == isPortrait) {
            // Already the right way round: no rotation will come, build now.
            buildChrome(); flash(msg); pendingFlash = null
        } else {
            // The bars are built once, after the window has turned (onConfigurationChanged).
            // Building now as well made every rotation build everything twice.
            awaitingRotation = true
            handler.postDelayed({ if (awaitingRotation) { awaitingRotation = false; buildChrome(); pendingFlash?.let { flash(it) }; pendingFlash = null } }, 1500)
        }
    }

    internal fun panelWidth(): Int {
        val dm = resources.displayMetrics
        val wDp = dm.widthPixels / dm.density
        return dp(min(380f, wDp - 20f))
    }

    fun panelMaxHeight(): Int = (resources.displayMetrics.heightPixels * 0.62f).toInt()

    fun applyCanvasSettings() {
        if (!::canvas.isInitialized) return
        canvas.color = color
        canvas.gamma = prefs.gamma
        canvas.spenOnly = prefs.spenSupported && prefs.spenOnly
        canvas.stylusButtonAction = prefs.spenButton
        // v8 step 7 — the finger gestures are configurable (Settings → Gestures).
        canvas.twoFingerAction = prefs.twoFingerAction
        canvas.threeFingerAction = prefs.threeFingerAction
        canvas.longPressAction = prefs.longPressAction
        canvas.quickShape = prefs.quickShape
        canvas.cloneSize = prefs.cloneSize; canvas.cloneHardness = prefs.cloneHardness
        canvas.fillLasso = prefs.fillMode == 1
        canvas.ruler.load(prefs)
        Symmetry.mode = prefs.symMode.coerceIn(1, 4); Symmetry.count = prefs.symCount.coerceIn(2, 12)
        canvas.liquifyMode = try { LiquifyMode.valueOf(prefs.liquifyMode) } catch (e: Exception) { LiquifyMode.PUSH }
        canvas.liquifySize = prefs.liquifySize
        canvas.liquifyStrength = prefs.liquifyStrength
        canvas.selectMode = try { SelectMode.valueOf(prefs.selectMode) } catch (e: Exception) { SelectMode.LASSO }
        canvas.selFeather = prefs.selFeather
        canvas.shapeType = try { ShapeType.valueOf(prefs.shapeType) } catch (e: Exception) { ShapeType.RECT }
        canvas.shapeFill = prefs.shapeFill
        canvas.shapeOutline = prefs.shapeOutline
        canvas.shapeUniform = prefs.shapeUniform
        if (canvas.shapeType == ShapeType.CUSTOM && canvas.customShape == null) {
            val bm = prefs.customShapePath.takeIf { it.isNotEmpty() }?.let { try { android.graphics.BitmapFactory.decodeFile(it) } catch (_: Throwable) { null } }
            if (bm != null) canvas.customShape = bm else { canvas.shapeType = ShapeType.RECT; prefs.shapeType = ShapeType.RECT.name }
        }
        canvas.pointerStyle = prefs.pointerStyle
        canvas.pointerToolIcon = prefs.pointerToolIcon
        if (::sound.isInitialized) {
            sound.enabled = prefs.soundEnabled
            sound.volume = prefs.soundVolume
            sound.setCustom(prefs.customSound.takeIf { it.isNotEmpty() })
        }
        if (::spenBtn.isInitialized) spenBtn.isOn = prefs.spenOnly
    }

    // ------------------------------------------------------------ bars

    internal fun topIcon(icon: Icon, tip: Int, onClick: () -> Unit): IconButton {
        val b = IconButton(this, icon, null, 21).onClick(onClick)
        b.tooltipText = getString(tip)
        b.contentDescription = getString(tip)
        return b
    }

    /** The extra (non-tool) buttons of the top bar's scrolling middle, in order. */
    internal fun extraTopButtons(): List<View> {
        val bw = dp(42)
        val list = ArrayList<View>()
        saveBtn = topIcon(Icon.SAVE, R.string.save) { manualSave() }.also { it.alpha = if (unsaved) 1f else 0.55f }
        list += saveBtn!!
        aiBtn = topIcon(Icon.AI, R.string.ai_assistant) { toggleAssistant() }.also { it.isOn = assistantShown() }
        list += aiBtn!!
        list += topIcon(Icon.SCREEN_ROTATE, if (prefs.verticalMode) R.string.vertical_off_btn else R.string.vertical_on_btn) { toggleVertical() }
        list += topIcon(Icon.FLIP, R.string.view) { togglePanel("view") }
        list += topIcon(Icon.FILE, R.string.export) { togglePanel("export") }
        list += topIcon(Icon.EXPORT, R.string.share) { shareImage() }
        list += topIcon(Icon.TUNE, R.string.adjustments) { showPanel("adjust") }
        list += topIcon(Icon.CONTRAST, R.string.filters) { showPanel("filter") }
        list += topIcon(Icon.RESTORE, R.string.history) { showPanel("history") }
        list += topIcon(Icon.PORTRAIT, R.string.practice) { startPracticePicker() }
        list += topIcon(Icon.DARK, R.string.dark_mode) { toggleDarkMode() }.also { it.isOn = prefs.darkMode }
        list += topIcon(Icon.SETTINGS, R.string.settings) { openSettings() }
        for (v in list) v.layoutParams = llp(bw, dp(42))
        return list
    }

    private fun scroller(row: View): HorizontalScrollView = HorizontalScrollView(this).apply {
        isHorizontalScrollBarEnabled = false
        isHorizontalFadingEdgeEnabled = true
        setFadingEdgeLength(dp(18))
        overScrollMode = View.OVER_SCROLL_NEVER
        addView(row)
    }

    /** Portrait top bar: Undo/Redo fixed on the left, Layers and ⋮ fixed on the right,
     *  everything else (AI, rotate, view, export, share, …) scrolls in the middle. */
    internal fun buildTopBar(compact: Boolean): View {
        val bar = hbox()
        val bw = dp(40)
        bar.background = rounded(C.PANEL, dp(24).toFloat(), C.STROKE, 1)
        bar.elevation = dp(6).toFloat()
        bar.setPadding(dp(4), dp(4), dp(4), dp(4))
        undoBtn = topIcon(Icon.UNDO, R.string.undo) { doUndo() }
        redoBtn = topIcon(Icon.REDO, R.string.redo) { doRedo() }
        bar.addView(undoBtn, llp(bw, dp(42)))
        bar.addView(redoBtn, llp(bw, dp(42)))
        bar.addView(View(this).apply { setBackgroundColor(C.STROKE) }, llp(1, dp(24)).apply { leftMargin = dp(3); rightMargin = dp(3) })
        val row = hbox()
        for (v in extraTopButtons()) row.addView(v)
        bar.addView(scroller(row), llp(0, dp(44), 1f))
        bar.addView(View(this).apply { setBackgroundColor(C.STROKE) }, llp(1, dp(24)).apply { leftMargin = dp(3); rightMargin = dp(3) })
        layersBtn = topIcon(Icon.LAYERS, R.string.layers) { togglePanel("layers") }
        bar.addView(layersBtn, llp(bw, dp(42)))
        bar.addView(topIcon(Icon.MORE_V, R.string.more) { togglePanel("more") }, llp(bw, dp(42)))
        updateGridButton()
        return bar
    }

    /** The pen-tool buttons (9 tools + Reference) added to [row]. */
    private fun addToolButtons(row: LinearLayout) {
        fun tool(t: CanvasView.Tool, icon: Icon, label: Int) {
            val b = IconButton(this, icon, null, 23)
            b.contentDescription = getString(label)
            b.tooltipText = getString(label)
            b.onClick { toolTapped(t) }
            b.setOnLongClickListener { openToolSettings(t); true }
            b.ownPill = false
            tools[t] = b
            row.addView(b, llp(dp(44), dp(44)))
        }
        tool(CanvasView.Tool.BRUSH, Icon.BRUSH, R.string.tool_brush)
        tool(CanvasView.Tool.SMUDGE, Icon.SMUDGE, R.string.tool_smudge)
        tool(CanvasView.Tool.ERASER, Icon.ERASER, R.string.tool_eraser)
        tool(CanvasView.Tool.FILL, Icon.FILL, R.string.tool_fill)
        tool(CanvasView.Tool.SELECT, Icon.SELECT, R.string.tool_select)
        tool(CanvasView.Tool.SHAPE, Icon.SHAPE, R.string.tool_shapes)
        tool(CanvasView.Tool.LIQUIFY, Icon.LIQUIFY, R.string.tool_liquify)
        tool(CanvasView.Tool.TEXT, Icon.TEXT, R.string.tool_text)
        tool(CanvasView.Tool.CLONE, Icon.DUPLICATE, R.string.tool_clone)
        refBtn = IconButton(this, Icon.IMAGE, null, 23).onClick { toggleReference() }
        refBtn.contentDescription = getString(R.string.reference); refBtn.tooltipText = getString(R.string.reference)
        row.addView(refBtn, llp(dp(44), dp(44)))
    }

    /** Portrait bottom pill: the pen tools scroll. */
    internal fun buildToolsScroll(): HorizontalScrollView {
        val sr = SlidingRow(this)
        addToolButtons(sr.row)
        toolRows.add(sr)
        return scroller(sr)
    }

    /** Landscape top bar: Undo/Redo fixed left, Layers and ⋮ fixed right. The middle
     *  scrolls: first the pen tools and Grid (most used), then the extra buttons. */
    internal fun buildLandscapeBar(): View {
        val bar = hbox()
        bar.background = rounded(C.PANEL, dp(24).toFloat(), C.STROKE, 1)
        bar.elevation = dp(6).toFloat()
        bar.setPadding(dp(4), dp(4), dp(4), dp(4))
        val bw = dp(40)
        undoBtn = topIcon(Icon.UNDO, R.string.undo) { doUndo() }
        redoBtn = topIcon(Icon.REDO, R.string.redo) { doRedo() }
        bar.addView(undoBtn, llp(bw, dp(42)))
        bar.addView(redoBtn, llp(bw, dp(42)))
        bar.addView(View(this).apply { setBackgroundColor(C.STROKE) }, llp(1, dp(24)).apply { leftMargin = dp(3); rightMargin = dp(3) })
        val row = hbox()
        val sr = SlidingRow(this)
        addToolButtons(sr.row)
        toolRows.add(sr)
        row.addView(sr, llp(WRAP, dp(44)))
        gridBtn = IconButton(this, Icon.GRID, null, 23).onClick { togglePanel("grid") }
        gridBtn.contentDescription = getString(R.string.grid); gridBtn.tooltipText = getString(R.string.grid)
        row.addView(gridBtn, llp(dp(44), dp(44)))
        row.addView(View(this).apply { setBackgroundColor(C.STROKE) }, llp(1, dp(24)).apply { leftMargin = dp(4); rightMargin = dp(4) })
        for (v in extraTopButtons()) row.addView(v)
        row.addView(buildAngleControl(), llp(WRAP, WRAP).apply { leftMargin = dp(4) })
        row.addView(IconButton(this, Icon.ARROW_UP, null, 20).onClick { setTopHidden(true) }
            .apply { tooltipText = getString(R.string.hide_top_bar) }, llp(dp(40), dp(44)))
        bar.addView(scroller(row), llp(0, dp(44), 1f))
        bar.addView(View(this).apply { setBackgroundColor(C.STROKE) }, llp(1, dp(24)).apply { leftMargin = dp(3); rightMargin = dp(3) })
        layersBtn = topIcon(Icon.LAYERS, R.string.layers) { togglePanel("layers") }
        bar.addView(layersBtn, llp(bw, dp(42)))
        bar.addView(topIcon(Icon.MORE_V, R.string.more) { togglePanel("more") }, llp(bw, dp(42)))
        updateGridButton()
        return bar
    }

    internal fun sliderGroup(kind: VSlider.Kind, sliderH: Float, compact: Boolean): LinearLayout {
        val g = vbox()
        g.gravity = Gravity.CENTER_HORIZONTAL
        val caption: TextView? = if (compact) null else label(
            getString(if (kind == VSlider.Kind.SIZE) R.string.size else R.string.opacity),
            9f, C.TEXT2, true
        ).apply { letterSpacing = 0.12f; gravity = Gravity.CENTER }
        if (caption != null) g.addView(caption, llp(MATCH, WRAP))
        // Compact (landscape strip) chips are smaller to save height; the
        // portrait side column keeps the regular size.
        val chip = label("", if (compact) 10f else 11f, C.TEXT, true).apply {
            gravity = Gravity.CENTER
            background = rounded(C.SURFACE2, dp(9).toFloat())
            setPadding(dp(6), dp(if (compact) 1 else 2), dp(6), dp(if (compact) 1 else 2))
        }
        g.addView(chip, llp(WRAP, WRAP).apply { topMargin = if (compact) 0 else dp(3) })
        val s = VSlider(this)
        s.kind = kind
        if (kind == VSlider.Kind.OPACITY) s.tint = color
        g.addView(s, llp(dp(44), dp(sliderH)).apply { topMargin = dp(2) })
        when (kind) {
            VSlider.Kind.SIZE -> { sizeText = chip; sizeSlider = s }
            VSlider.Kind.OPACITY -> { opacityText = chip; opacitySlider = s; opacityCaption = caption }
        }
        return g
    }

    internal fun buildSideBar(): View {
        val dm = resources.displayMetrics
        val hDp = dm.heightPixels / dm.density
        val sizeH = (hDp * 0.19f).coerceIn(80f, 170f)
        val opH = (hDp * 0.14f).coerceIn(64f, 130f)
        val v = vbox()
        v.gravity = Gravity.CENTER_HORIZONTAL
        v.background = rounded(C.PANEL, dp(29).toFloat(), C.STROKE, 1)
        v.elevation = dp(6).toFloat()
        v.setPadding(dp(4), dp(8), dp(4), dp(6))

        // S Pen Only (only on phones with a pen)
        spenBtn = IconButton(this, Icon.PEN, getString(R.string.spen_short), 20).onClick {
            prefs.spenOnly = !prefs.spenOnly
            applyCanvasSettings()
            flash(getString(if (prefs.spenOnly) R.string.spen_only_on else R.string.spen_only_off))
        }
        spenBtn.tooltipText = getString(R.string.spen_only)
        spenBtn.isOn = prefs.spenOnly
        spenBtn.visibility = if (prefs.spenSupported) View.VISIBLE else View.GONE
        v.addView(spenBtn, llp(dp(48), WRAP))
        spenDivider = View(this).apply { setBackgroundColor(C.STROKE); visibility = spenBtn.visibility }
        v.addView(spenDivider, llp(dp(28), 1).apply { topMargin = dp(4); bottomMargin = dp(6) })

        v.addView(sliderGroup(VSlider.Kind.SIZE, sizeH, compact = false))
        v.addView(IconButton(this, Icon.PICKER, null, 20).onClick { armEyedropper() }.apply { tooltipText = getString(R.string.eyedropper) }, llp(dp(42), dp(42)).apply { topMargin = dp(6) })
        v.addView(sliderGroup(VSlider.Kind.OPACITY, opH, compact = false))
        colorDot = ColorDot(this)
        colorDot.color = color
        colorDot.contentDescription = getString(R.string.color_studio)
        colorDot.setOnClickListener { togglePanel("color") }
        v.addView(colorDot, llp(dp(40), dp(40)).apply { topMargin = dp(8) })
        v.addView(IconButton(this, if (prefs.leftHanded) Icon.CHEVRON_RIGHT else Icon.CHEVRON_LEFT, null, 18).onClick { setSidebarHidden(true) }
            .apply { tooltipText = getString(R.string.hide_side_bar) }, llp(dp(36), dp(30)).apply { topMargin = dp(4) })

        wireSliders()
        sideSlidersActive = true
        return v
    }

    internal fun buildMiniSideBar(): View {
        // Container: pill + minimize button on the strip's inner edge. The
        // pill is 112dp; the 28dp button straddles its edge (16dp overlap,
        // 12dp sticking out), so the container is 124dp wide.
        val container = FrameLayout(this)
        val pill = vbox()
        pill.gravity = Gravity.CENTER_HORIZONTAL
        pill.background = rounded(C.PANEL, dp(29).toFloat(), C.STROKE, 1)
        pill.elevation = dp(6).toFloat()
        pill.setPadding(dp(4), dp(6), dp(4), dp(6))

        // Two columns, top-aligned so the chips and sliders line up. The S Pen
        // button stays INVISIBLE (not GONE) when no pen is supported, so the
        // left column keeps its height and the two columns stay aligned; it
        // flips to VISIBLE when a pen is detected (onStylusSeen).
        val cols = LinearLayout(this).apply { orientation = LinearLayout.HORIZONTAL }
        val leftCol = vbox().apply { gravity = Gravity.CENTER_HORIZONTAL }
        spenBtn = IconButton(this, Icon.PEN, null, 20).onClick {
            prefs.spenOnly = !prefs.spenOnly
            applyCanvasSettings()
            flash(getString(if (prefs.spenOnly) R.string.spen_only_on else R.string.spen_only_off))
        }
        spenBtn.tooltipText = getString(R.string.spen_only)
        spenBtn.isOn = prefs.spenOnly
        // No S Pen: hide the button completely (GONE) and move the eyedropper down to the
        // colour row, so no empty gap is left at the top of the strip.
        spenBtn.visibility = if (prefs.spenSupported) View.VISIBLE else View.GONE
        leftCol.addView(spenBtn, llp(dp(36), dp(36)))
        leftCol.addView(sliderGroup(VSlider.Kind.SIZE, 130f, compact = true))
        val rightCol = vbox().apply { gravity = Gravity.CENTER_HORIZONTAL }
        val pickerBtn = IconButton(this, Icon.PICKER, null, 20).onClick { armEyedropper() }.apply { tooltipText = getString(R.string.eyedropper) }
        if (prefs.spenSupported) rightCol.addView(pickerBtn, llp(dp(36), dp(36)))
        rightCol.addView(sliderGroup(VSlider.Kind.OPACITY, 130f, compact = true))
        cols.addView(leftCol, llp(0, WRAP, 1f))
        cols.addView(rightCol, llp(0, WRAP, 1f))
        pill.addView(cols, llp(MATCH, WRAP))

        spenDivider = View(this).apply { setBackgroundColor(C.STROKE); visibility = spenBtn.visibility }
        pill.addView(spenDivider, llp(dp(28), 1).apply { gravity = Gravity.CENTER_HORIZONTAL; topMargin = dp(4); bottomMargin = dp(5) })

        val colorRow = hbox().apply { gravity = Gravity.CENTER }
        colorDot = ColorDot(this)
        colorDot.color = color
        colorDot.contentDescription = getString(R.string.color_studio)
        colorDot.setOnClickListener { togglePanel("color") }
        colorRow.addView(colorDot, llp(dp(28), dp(28)))
        val paletteBtn = IconButton(this, Icon.PALETTE, null, 18).onClick { toggleColorSetPanel() }
        paletteBtn.background = rounded(C.SURFACE2, dp(6).toFloat())
        paletteBtn.tooltipText = getString(R.string.color_studio)
        colorRow.addView(paletteBtn, llp(dp(24), dp(24)).apply { leftMargin = dp(8) })
        if (!prefs.spenSupported) colorRow.addView(pickerBtn, llp(dp(28), dp(28)).apply { leftMargin = dp(4) })
        pill.addView(colorRow, llp(MATCH, WRAP).apply { topMargin = dp(2) })

        // Pill toward the screen edge, minimize button on the strip's inner
        // edge (right edge for the left-side strip, mirrored left-handed).
        val pillGravity = (if (prefs.leftHanded) Gravity.END else Gravity.START) or Gravity.CENTER_VERTICAL
        val minGravity = (if (prefs.leftHanded) Gravity.START else Gravity.END) or Gravity.CENTER_VERTICAL
        container.addView(pill, flp(dp(112), WRAP, pillGravity))
        val minBtn = IconButton(this, if (prefs.leftHanded) Icon.CHEVRON_LEFT else Icon.CHEVRON_RIGHT, null, 20).onClick { setSidebarHidden(true) }
        minBtn.background = rounded(C.PANEL, dp(18).toFloat(), C.ACCENT, dp(2))
        minBtn.elevation = dp(6).toFloat()
        minBtn.setPadding(0, 0, 0, 0)
        minBtn.tooltipText = getString(R.string.hide_side_bar)
        container.addView(minBtn, flp(dp(36), dp(36), minGravity))

        wireSliders()
        sideSlidersActive = true
        return container
    }

    /** Layout-time fit for the landscape strip: shrink both sliders equally
     *  if the strip is taller than its zone, so the strip bottom (colour row)
     *  can never pass the window bottom. Sizes come from MEASURED heights,
     *  MEASURED heights, never from displayMetrics. Only shrinks, never
     *  grows; idempotent, so it is safe to call again whenever the sidebar
     *  is shown. No-op in portrait. */
    internal fun fitStripToZone() {
        if (prefs.verticalMode) return
        if (!::sideStripZone.isInitialized || !::sideBar.isInitialized) return
        if (!::sizeSlider.isInitialized || !::opacitySlider.isInitialized) return
        val zoneHpx = sideStripZone.height
        if (zoneHpx <= 0) {
            // Zone not laid out yet — retry after the next layout. A detached
            // zone never runs its queue, so this cannot spin forever.
            sideStripZone.post { fitStripToZone() }
            return
        }
        val stripHpx = sideBar.height
        if (stripHpx <= 0) return // strip hidden or being rebuilt; the show path calls fit again
        val density = resources.displayMetrics.density
        val overflowDp = (stripHpx - zoneHpx) / density
        if (overflowDp <= 0f) return
        val curShPx = sizeSlider.layoutParams.height.toFloat()
        val minShPx = dp(34).toFloat() // below this the slider has no drag travel (14dp pad each end)
        val newShPx = (curShPx - overflowDp * density / 2f).coerceAtLeast(minShPx)
        if (newShPx >= curShPx) return
        sizeSlider.layoutParams.height = newShPx.toInt()
        opacitySlider.layoutParams.height = newShPx.toInt()
        sideBar.requestLayout()
        Log.i("InkNest", "fitStripToZone: zone=${(zoneHpx / density).toInt()}dp strip was ${(stripHpx / density).toInt()}dp, sliders ${curShPx.toInt()}px -> ${newShPx.toInt()}px")
    }

    internal fun wireSliders() {
        sizeSlider.onChange = onChange@{ p ->
            if (canvas.tool == CanvasView.Tool.CLONE) {
                canvas.cloneSize = sliderToSize(p, 300f).coerceAtLeast(2f); prefs.cloneSize = canvas.cloneSize
                updateSizeText(); canvas.previewSize = canvas.cloneSize * 2f; canvas.invalidate()
                return@onChange
            }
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
            BrushLibrary.save(prefs, currentBrush())
            brushPanel?.syncFromBrush()
        }
        opacitySlider.onChange = onChange@{ p ->
            if (canvas.tool == CanvasView.Tool.CLONE) {
                canvas.cloneHardness = p; prefs.cloneHardness = p
                if (::opacityText.isInitialized) opacityText.text = "${(p * 100).roundToInt()}%"
                return@onChange
            }
            if (canvas.tool == CanvasView.Tool.LIQUIFY) {
                canvas.liquifyStrength = max(0.02f, p); prefs.liquifyStrength = canvas.liquifyStrength
            } else {
                val b = currentBrush()
                if (activeKind() == ToolKind.SMUDGE) b.strength = p else b.opacity = max(0.01f, p)
            }
            if (::opacityText.isInitialized) opacityText.text = "${(p * 100).roundToInt()}%"
        }
        opacitySlider.onEnd = {
            BrushLibrary.save(prefs, currentBrush())
            brushPanel?.syncFromBrush()
        }
    }

    /** Bottom tool bar: always one rounded pill. Tools (and Reference) scroll inside it; Grid stays fixed at the end. */
    internal fun buildBottomBar(embedded: Boolean): View {
        val pill = hbox()
        if (!embedded) {
            pill.background = rounded(C.PANEL, dp(30).toFloat(), C.STROKE, 1)
            pill.elevation = dp(6).toFloat()
            pill.clipToOutline = true
            pill.setPadding(dp(7), dp(6), dp(7), dp(6))
        } else pill.setPadding(dp(2), dp(2), dp(2), dp(2))
        val sc = buildToolsScroll()
        val contentW = dp(44) * 9
        val avail = if (embedded) resources.displayMetrics.widthPixels - dp(16) - dp(12) - dp(44 + 11) - dp(40)
            else resources.displayMetrics.widthPixels - dp(16) - dp(14) - dp(44 + 11)
        if (embedded) pill.addView(sc, llp(0, dp(44), 1f)) else pill.addView(sc, llp(min(contentW, max(dp(132), avail)), dp(44)))

        pill.addView(View(this).apply { setBackgroundColor(C.STROKE) }, llp(1, dp(26)).apply { leftMargin = dp(5); rightMargin = dp(5) })
        gridBtn = IconButton(this, Icon.GRID, null, 23).onClick { togglePanel("grid") }
        gridBtn.contentDescription = getString(R.string.grid); gridBtn.tooltipText = getString(R.string.grid)
        pill.addView(gridBtn, llp(dp(44), dp(44)))
        if (embedded) {
            pill.addView(IconButton(this, Icon.ARROW_UP, null, 20).onClick { setTopHidden(true) }
                .apply { tooltipText = getString(R.string.hide_top_bar) }, llp(dp(40), dp(44)))
        }
        updateGridButton()
        return pill
    }

    internal fun buildSelectionBar(): View {
        val bar = hbox()
        bar.background = rounded(C.PANEL, dp(24).toFloat(), C.STROKE, 1)
        bar.elevation = dp(8).toFloat()
        bar.setPadding(dp(6), dp(4), dp(6), dp(4))
        fun b(icon: Icon, tip: Int, f: () -> Unit) { bar.addView(topIcon(icon, tip, f), llp(dp(42), dp(42))) }
        b(Icon.CLOSE, R.string.sel_cancel) { canvas.cancelSelection() }
        b(Icon.DUPLICATE, R.string.sel_duplicate) { canvas.duplicateSelection(); flash(getString(R.string.sel_duplicated)) }
        b(Icon.FLIP, R.string.sel_flip_h) { canvas.flipSelection(true) }
        b(Icon.FLIP_V, R.string.sel_flip_v) { canvas.flipSelection(false) }
        b(Icon.ROTATE, R.string.sel_rotate) { canvas.rotateSelection90() }
        // v8 step 6 — Warp: drag any corner of the selection independently.
        warpBtn = topIcon(Icon.SHAPE, R.string.sel_warp) { toggleWarp() }
        bar.addView(warpBtn, llp(dp(42), dp(42)))
        b(Icon.NEW_LAYER, R.string.sel_new_layer) {
            val d = doc
            if (d != null && d.layers.size >= d.maxLayers()) toast(getString(R.string.layer_limit, d.maxLayers()))
            else canvas.selectionToNewLayer(d?.nextLayerName(getString(R.string.layer)) ?: getString(R.string.layer))
        }
        b(Icon.SAVE_SHAPE, R.string.save_as_shape) { saveSelectionAsShape() }
        b(Icon.TRASH, R.string.delete) { canvas.deleteSelection() }
        val done = topIcon(Icon.CHECK, R.string.done) { canvas.commitSelection() }
        done.background = rounded(C.ACCENT, dp(100).toFloat())
        (done.getChildAt(0) as android.widget.ImageView).setImageDrawable(IconDrawable(Icon.CHECK, 0xFFFFFFFF.toInt()))
        bar.addView(done, llp(dp(42), dp(42)).apply { leftMargin = dp(4) })
        val sc = android.widget.HorizontalScrollView(this)
        sc.isHorizontalScrollBarEnabled = false
        sc.addView(bar)
        return sc
    }

    /** v8 step 6 — Warp toggle in the selection bar, kept in sync with the canvas. */
    internal fun toggleWarp() {
        canvas.setWarpMode(!canvas.warpMode)
        syncWarpButton()
    }

    internal fun syncWarpButton() {
        warpBtn?.isOn = canvas.warpMode
    }

    internal fun toolTapped(t: CanvasView.Tool) {
        val now = android.os.SystemClock.uptimeMillis()
        if (t == lastTapTool && now - lastTapTime < 380) {
            // double tap: straight to the settings
            lastTapTime = 0
            openToolSettings(t)
            return
        }
        lastTapTool = t; lastTapTime = now
        selectTool(t, openIfSame = true)
    }

    internal fun openToolSettings(t: CanvasView.Tool) {
        if (canvas.tool != t) selectTool(t, openIfSame = false)
        when (t) {
            CanvasView.Tool.BRUSH, CanvasView.Tool.SMUDGE, CanvasView.Tool.ERASER -> showPanel("brush", brushSettings = true)
            else -> showPanel(ownPanel(t))
        }
    }

    internal fun ownPanel(t: CanvasView.Tool): String = when (t) {
        CanvasView.Tool.FILL -> "fill"; CanvasView.Tool.LIQUIFY -> "liquify"
        CanvasView.Tool.SELECT -> "select"; CanvasView.Tool.SHAPE -> "shapes"
        CanvasView.Tool.TEXT -> "text"
        CanvasView.Tool.CLONE -> "clone"
        else -> "brush"
    }

    internal fun updateGridButton() {
        if (::gridBtn.isInitialized) gridBtn.isOn = canvas.guides.type != GridType.NONE || openPanel == "grid"
        if (::refBtn.isInitialized) refBtn.isOn = references.isNotEmpty()
        if (::layersBtn.isInitialized) layersBtn.isOn = openPanel == "layers"
    }

    /** Side bar: hidden by the user stays hidden; otherwise it steps aside while a panel is open. */
    internal fun updateSidebar() {
        if (!::sideBar.isInitialized) return
        val panel = openPanel.isNotEmpty()
        val show = !uiHidden && !panel && !prefs.sidebarHidden
        val tab = !uiHidden && !panel && prefs.sidebarHidden
        // The landscape strip is wider (two columns, ~124dp) than the portrait
        // column (58dp): slide it fully off-screen or it peeks out at the edge.
        val offW = dp(if (prefs.verticalMode) 80 else 140)
        val offX = (if (prefs.leftHanded) 1 else -1) * offW.toFloat()
        val offY = 0f
        if (show && sideBar.visibility != View.VISIBLE) {
            sideBar.visibility = View.VISIBLE
            sideBar.translationX = offX; sideBar.translationY = offY; sideBar.alpha = 0f
            sideBar.animate().translationX(0f).translationY(0f).alpha(1f).setDuration(180).start()
        } else if (show) {
            // Same mid-hide-animation trap as the top bar: cancel and reset, don't leave it invisible.
            sideBar.animate().cancel(); sideBar.translationX = 0f; sideBar.translationY = 0f; sideBar.alpha = 1f
        } else if (!show && sideBar.visibility == View.VISIBLE) {
            sideBar.animate().translationX(offX).translationY(offY).alpha(0f).setDuration(160).withEndAction {
                if (!(!uiHidden && openPanel.isEmpty() && !prefs.sidebarHidden)) sideBar.visibility = View.GONE
            }.start()
        }
        // Landscape: the strip may have been hidden while the zone was laid
        // out (or built before the rotation), so re-fit on every show.
        // fitStripToZone() only shrinks when the strip overflows, so this
        // is a no-op once it fits.
        if (show && !prefs.verticalMode) sideBar.post { fitStripToZone() }
        sideTab.visibility = if (tab) View.VISIBLE else View.GONE
    }

    internal fun setSidebarHidden(h: Boolean) {
        prefs.sidebarHidden = h
        updateSidebar()
    }

    internal fun setUiHidden(h: Boolean) {
        uiHidden = h
        val vis = if (h) View.GONE else View.VISIBLE
        if (!prefs.verticalMode) { topBar.visibility = if (h || prefs.topBarHidden) View.GONE else View.VISIBLE; updateTopBar() }
        else { bottomBar.visibility = vis; updateTopBar() } // updateTopBar() now reconciles the portrait bar too (visibility + translation + alpha)
        if (h) closePanel()
        if (h) {
            if (::flashText.isInitialized) {
                flashText.animate().cancel(); flashText.alpha = 0f
                handler.removeCallbacks(hideFlash)
            }
            hideColorSetPanel()
        }
        // Restore each bar only if its own state still wants it shown.
        if (::customBar.isInitialized) customBar.visibility =
            if (h) View.GONE else if (::canvas.isInitialized && canvas.customGridEdit) View.VISIBLE else View.GONE
        if (::selBar.isInitialized) selBar.visibility =
            if (h) View.GONE else if (::canvas.isInitialized && canvas.floating != null) View.VISIBLE else View.GONE
        for (w in references) w.card.visibility = vis
        // v8 step 7 — the minimap hides with the rest of the interface.
        minimap?.visibility = vis
        if (::zoomToast.isInitialized) zoomToast.visibility = vis
        restoreBtn.visibility = if (h) View.VISIBLE else View.GONE
        updateSidebar()
    }

    internal fun setCustomGridEdit(on: Boolean) {
        canvas.customGridEdit = on
        customBar.visibility = if (on) View.VISIBLE else View.GONE
        if (on) { closePanel(); flash(getString(R.string.custom_grid_hint)) }
        else { canvas.guides.save(prefs); showPanel("grid") }
    }

    // ------------------------------------------------------------ tools & brushes

    internal fun activeKind(): ToolKind = when (canvas.tool) {
        CanvasView.Tool.SMUDGE -> ToolKind.SMUDGE
        CanvasView.Tool.ERASER -> ToolKind.ERASE
        else -> ToolKind.PAINT
    }

    override fun brushFor(tool: ToolKind): Brush {
        BrushLibrary.byId(prefs.toolBrush(tool))?.let { return it }
        val def = BrushLibrary.byId(BrushLibrary.defaultFor(tool))
        if (def != null) { prefs.setToolBrush(tool, def.id); return def }
        return Brush(BrushLibrary.defaultFor(tool), "Brush", "sketch", 5f)
    }

    internal fun currentBrush(): Brush = brushFor(activeKind())

    internal fun sliderToSize(v: Float, maxSize: Float): Float = maxSize.toDouble().pow(v.toDouble()).toFloat().coerceIn(1f, maxSize)
    internal fun sizeToSlider(s: Float, maxSize: Float): Float = (ln(max(1f, s).toDouble()) / ln(maxSize.toDouble())).toFloat()

    internal fun updateSizeText() {
        if (!sideSlidersActive || !::sizeText.isInitialized) return
        val s = when (canvas.tool) { CanvasView.Tool.LIQUIFY -> canvas.liquifySize; CanvasView.Tool.CLONE -> canvas.cloneSize; else -> currentBrush().size }
        val num = if (s < 10f) String.format(Locale.US, "%.1f", s) else s.roundToInt().toString()
        sizeText.text = "$num px"
    }

    internal fun syncSliders() {
        if (!sideSlidersActive || !::sizeSlider.isInitialized || !::opacitySlider.isInitialized) return
        if (canvas.tool == CanvasView.Tool.LIQUIFY) {
            sizeSlider.value = sizeToSlider(canvas.liquifySize, 400f)
            opacitySlider.value = canvas.liquifyStrength
            opacityCaption?.text = getString(R.string.strength)
            if (::opacityText.isInitialized) opacityText.text = "${(canvas.liquifyStrength * 100).roundToInt()}%"
            updateSizeText()
            return
        }
        if (canvas.tool == CanvasView.Tool.CLONE) {
            sizeSlider.value = sizeToSlider(canvas.cloneSize, 300f)
            opacitySlider.value = canvas.cloneHardness
            opacityCaption?.text = getString(R.string.hardness)
            if (::opacityText.isInitialized) opacityText.text = "${(canvas.cloneHardness * 100).roundToInt()}%"
            updateSizeText()
            return
        }
        val b = currentBrush()
        sizeSlider.value = sizeToSlider(b.size, b.maxSize)
        val smudge = activeKind() == ToolKind.SMUDGE
        val op = if (smudge) b.strength else b.opacity
        opacitySlider.value = op
        opacityCaption?.text = getString(if (smudge) R.string.strength else R.string.opacity)
        if (::opacityText.isInitialized) opacityText.text = "${(op * 100).roundToInt()}%"
        updateSizeText()
    }

    fun onBrushChanged() {
        syncSliders()
        canvas.invalidate()
    }

    internal fun selectTool(t: CanvasView.Tool, openIfSame: Boolean) {
        val same = canvas.tool == t
        canvas.tool = t
        for ((k, b) in tools) b.isOn = k == t
        for (r in toolRows) r.moveTo(tools[t])
        syncSliders()
        if (!same && canvas.floating != null) canvas.commitSelection()
        val own = ownPanel(t)
        if (same && openIfSame) togglePanel(own)
        else if (openPanel in listOf("brush", "fill", "liquify", "select", "shapes", "text", "clone")) {
            if (own == "brush" && openPanel == "brush") showPanel("brush") else closePanel()
        }
        if (!same && t == CanvasView.Tool.SELECT) flash(getString(R.string.select_hint_short))
        if (!same && t == CanvasView.Tool.SHAPE) flash(getString(R.string.shapes_hint_short))
        if (!same && t == CanvasView.Tool.LIQUIFY) flash(getString(R.string.liquify_hint_short))
        if (!same && t == CanvasView.Tool.TEXT) flash(getString(R.string.text_hint_short))
        if (!same && t == CanvasView.Tool.CLONE) flash(getString(if (canvas.cloneSetArmed) R.string.clone_hint_short else R.string.clone_ready))
    }

    fun setColor(c: Int) {
        color = c or 0xFF000000.toInt()
        if (::canvas.isInitialized) canvas.color = color
        if (::colorDot.isInitialized) colorDot.color = color
        if (::opacitySlider.isInitialized) opacitySlider.tint = color
        prefs.color = color
    }

    // ------------------------------------------------------------ v6: floating colour-set panel
    internal fun toggleColorSetPanel() {
        if (colorSetPanel != null) hideColorSetPanel() else showColorSetPanel()
    }

    /** The user's colour sets, shared with the full Color Studio panel. */
    internal fun colorSets() = ColorSetStore(
        prefs,
        getString(R.string.palette_basic), getString(R.string.palette_graphite),
        getString(R.string.palette_skin), getString(R.string.palette_mine)
    )

    internal fun showColorSetPanel() {
        if (!::ui.isInitialized || colorSetPanel != null) return
        // Scrim: full-screen transparent layer that hides the panel on tap.
        val scrim = View(this).apply {
            isClickable = true
            setOnClickListener { hideColorSetPanel() }
        }
        ui.addView(scrim, flp(MATCH, MATCH, Gravity.NO_GRAVITY))
        colorSetScrim = scrim
        // Panel: rounded card, fixed width so the set chips and the colour
        // grid line up. Content is built by refreshColorSetPanel(), which
        // re-runs after every change (set picked, colour added/removed).
        val panel = vbox().apply {
            background = rounded(C.PANEL, dp(16).toFloat(), C.STROKE, 1)
            elevation = dp(8).toFloat()
            setPadding(dp(10), dp(8), dp(10), dp(10))
        }
        // Sit just right of the strip (strip ends ~132dp from the left edge),
        // vertically centred, so it never covers the strip itself.
        val side = if (prefs.leftHanded) Gravity.END else Gravity.START
        ui.addView(panel, flp(dp(196), WRAP, Gravity.CENTER_VERTICAL or side).apply {
            if (prefs.leftHanded) rightMargin = dp(140) else leftMargin = dp(140)
        })
        colorSetPanel = panel
        refreshColorSetPanel()
    }

    /** Rebuilds the floating colour-set panel from the user's sets: the active
     *  set's name, a scrollable row of sets to pick from, the set's colours
     *  (tap to use, long-press to remove from your own sets), "+ Add current"
     *  and a link to the full Colour Studio for rename / delete / new set. */
    internal fun refreshColorSetPanel() {
        val panel = colorSetPanel as? LinearLayout ?: return
        panel.removeAllViews()
        val store = colorSets()
        val active = store.activeName()
        val user = store.isUserSet(active)
        val head = hbox().apply { gravity = Gravity.CENTER_VERTICAL }
        head.addView(label(active, 13f, C.TEXT, true), llp(0, WRAP, 1f))
        head.addView(IconButton(this, Icon.CLOSE, null, 16).onClick { hideColorSetPanel() }, llp(dp(28), dp(28)))
        panel.addView(head, llp(MATCH, WRAP))
        val chips = hbox()
        for (n in store.builtIn().keys + store.userSets().keys) {
            chips.addView(chip(n, n == active) {
                prefs.activePalette = n
                refreshColorSetPanel()
            }, llp(WRAP, WRAP).apply { rightMargin = dp(6) })
        }
        val hs = HorizontalScrollView(this).apply { isHorizontalScrollBarEnabled = false }
        hs.addView(chips)
        panel.addView(hs, llp(MATCH, WRAP).apply { topMargin = dp(6) })
        val colors = store.colorsOf(active)
        val grid = vbox()
        if (colors.isEmpty()) {
            grid.addView(label(getString(R.string.palette_empty), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
        } else {
            var row = 0
            while (row * 4 < colors.size) {
                val rowBox = hbox().apply { gravity = Gravity.CENTER }
                for (col in 0 until 4) {
                    val idx = row * 4 + col
                    if (idx >= colors.size) break
                    val c = colors[idx]
                    val cell = View(this).apply {
                        background = rounded(c, dp(5).toFloat(), 0x22000000, 1)
                        contentDescription = getString(R.string.color_studio)
                        setOnClickListener { pickColorFromSet(c) }
                        if (user) setOnLongClickListener {
                            store.removeColor(active, c)
                            refreshColorSetPanel()
                            true
                        }
                    }
                    rowBox.addView(cell, llp(dp(30), dp(30)).apply {
                        if (col > 0) leftMargin = dp(6)
                        topMargin = dp(6)
                    })
                }
                grid.addView(rowBox, llp(WRAP, WRAP).apply { gravity = Gravity.CENTER_HORIZONTAL })
                row++
            }
        }
        if (colors.size > 16) {
            val scroll = android.widget.ScrollView(this).apply { isVerticalScrollBarEnabled = false }
            scroll.addView(grid)
            panel.addView(scroll, llp(MATCH, dp(150)).apply { topMargin = dp(2) })
        } else {
            panel.addView(grid, llp(MATCH, WRAP).apply { topMargin = dp(2) })
        }
        panel.addView(actionButton("+ " + getString(R.string.add_current)) {
            if (user) {
                store.addColor(active, color)
            } else {
                // Built-in sets cannot be edited: the colour goes to My colours.
                store.addToMine(color)
                toast(getString(R.string.added_to_my_colours))
            }
            refreshColorSetPanel()
        }, llp(MATCH, WRAP).apply { topMargin = dp(8) })
        panel.addView(actionButton(getString(R.string.all_color_sets)) {
            hideColorSetPanel()
            togglePanel("color")
        }, llp(MATCH, WRAP).apply { topMargin = dp(6) })
        panel.addView(label(
            getString(if (user) R.string.palette_mine_empty else R.string.builtin_set_hint),
            11f, C.TEXT2
        ).apply { setPadding(0, dp(6), 0, 0) }, llp(MATCH, WRAP))
    }

    internal fun hideColorSetPanel() {
        colorSetPanel?.let { ui.removeView(it) }
        colorSetScrim?.let { ui.removeView(it) }
        colorSetPanel = null
        colorSetScrim = null
    }

    internal fun pickColorFromSet(c: Int) {
        setColor(c)
        hideColorSetPanel()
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

    fun showPanel(n: String, brushSettings: Boolean = false) {
        val d = doc ?: return
        if (n in listOf("layers", "more", "export") && canvas.floating != null) canvas.commitSelection()
        if (n != "adjust") clearAdjustPreview()
        panelHost.removeAllViews()
        timelinePanel?.onClose()
        colorPanel = null; layersPanel = null; brushPanel = null; timelinePanel = null
        if (n == "brush") {
            val keep = openPanel == "brush" && BrushPanel.settingsOpenKind == activeKind()
            BrushPanel.settingsOpenKind = if (brushSettings || keep) activeKind() else null
        }
        val v: View = when (n) {
            "brush" -> BrushPanel(this, activeKind()).also { brushPanel = it }.view
            "layers" -> LayersPanel(this, d).also { layersPanel = it }.view
            "color" -> ColorPanel(this).also { colorPanel = it }.view
            "fill" -> fillPanel()
            "liquify" -> liquifyPanel()
            "select" -> selectPanel()
            "shapes" -> shapesPanel()
            "text" -> textPanel()
            "grid" -> gridPanel()
            "view" -> viewPanel()
            "export" -> exportPanel()
            "timeline" -> TimelinePanel(this).also { timelinePanel = it }.view
            "more" -> morePanel(d)
            "adjust" -> adjustPanel(d)
            "filter" -> filterPanel(d)
            "clone" -> clonePanel()
            "history" -> historyPanel(d)
            "ai" -> aiPanel()
            else -> return
        }
        panelHost.addView(v, FrameLayout.LayoutParams(MATCH, WRAP))
        // A freshly opened panel is always fully opaque and in place, whatever
        // animation state a previous panel was left in.
        v.alpha = 1f; v.translationY = 0f
        panelHost.visibility = View.VISIBLE
        openPanel = n
        updateSidebar(); updateGridButton()
    }

    fun closePanel() {
        if (!::panelHost.isInitialized) return
        clearAdjustPreview()
        timelinePanel?.onClose()
        panelHost.removeAllViews()
        panelHost.visibility = View.GONE
        openPanel = ""
        viewZoomValue = null; viewLayerValue = null; viewMinimapSwitch = null
        colorPanel = null; layersPanel = null; brushPanel = null; timelinePanel = null
        updateSidebar(); updateGridButton()
    }

    internal fun card(title: Int, content: View, extras: List<View> = emptyList()): View =
        panelCard(getString(title), panelMaxHeight(), extras, { closePanel() }, content)

    /** The gradient for a fill at (x, y), or null for a solid fill. */
    internal fun fillGradient(x: Int, y: Int, c: Int): FloodFill.Gradient? {
        val kind = prefs.fillGradient
        if (kind == 0) return null
        val end = when (prefs.fillGradEnd) {
            1 -> 0xFFFFFFFF.toInt()
            2 -> prefs.history.firstOrNull { (it or 0xFF000000.toInt()) != (c or 0xFF000000.toInt()) } ?: 0xFFFFFFFF.toInt()
            else -> c and 0x00FFFFFF
        }
        return FloodFill.Gradient(kind, end, x, y)
    }

    internal fun fillPanel(): View {
        val c = vbox()
        c.addView(label(getString(R.string.fill_hint), 12f, C.TEXT2))
        c.addView(label(getString(R.string.fill_mode), 13f).apply { setPadding(0, dp(6), 0, dp(4)) })
        val fmodes = listOf(0 to R.string.fill_mode_tap, 1 to R.string.fill_mode_lasso, 2 to R.string.fill_mode_replace)
        c.addView(buttonGrid(3, fmodes.map { (v, res) -> chip(getString(res), prefs.fillMode == v) {
            prefs.fillMode = v; canvas.fillLasso = v == 1; showPanel("fill") } }))
        c.addView(label(getString(when (prefs.fillMode) { 1 -> R.string.fill_mode_lasso_hint; 2 -> R.string.fill_mode_replace_hint; else -> R.string.fill_mode_tap_hint }), 11f, C.TEXT2))
        c.addView(label(getString(R.string.fill_style), 13f).apply { setPadding(0, dp(6), 0, dp(4)) })
        val styles = listOf(0 to R.string.fill_solid, 1 to R.string.fill_linear, 2 to R.string.fill_radial)
        c.addView(buttonGrid(3, styles.map { (v, res) -> chip(getString(res), prefs.fillGradient == v) { prefs.fillGradient = v; showPanel("fill") } }))
        if (prefs.fillGradient != 0) {
            c.addView(label(getString(R.string.fill_grad_end), 13f).apply { setPadding(0, dp(6), 0, dp(4)) })
            val ends = listOf(0 to R.string.fill_end_clear, 1 to R.string.fill_end_white, 2 to R.string.fill_end_prev)
            c.addView(buttonGrid(3, ends.map { (v, res) -> chip(getString(res), prefs.fillGradEnd == v) { prefs.fillGradEnd = v; showPanel("fill") } }))
            c.addView(label(getString(R.string.fill_grad_hint), 11f, C.TEXT2))
        }
        c.addView(sliderRow(getString(R.string.fill_tolerance), 100, (prefs.fillTolerance * 100).roundToInt(), { "$it%" }) { prefs.fillTolerance = it / 100f })
        c.addView(sliderRow(getString(R.string.fill_expand), 6, prefs.fillExpand, { "${it}px" }) { prefs.fillExpand = it })
        c.addView(switchRow(getString(R.string.fill_sample_all), prefs.fillSampleAll) { prefs.fillSampleAll = it })
        if (doc?.colouringMode == true) {
            c.addView(label(getString(R.string.gap_detection), 13f).apply { setPadding(0, dp(8), 0, dp(4)) })
            val gaps = listOf(0 to R.string.gap_off, 1 to R.string.gap_small, 2 to R.string.gap_medium, 3 to R.string.gap_large)
            c.addView(buttonGrid(4, gaps.map { (v, res) ->
                chip(getString(res), prefs.gapClose == v) { prefs.gapClose = v; showPanel("fill") }
            }))
            c.addView(label(getString(R.string.gap_hint), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
        }
        c.addView(label(getString(R.string.fill_reference_tip), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
        return card(R.string.tool_fill, c)
    }

    internal fun textPanel(): View {
        val c = vbox()
        c.addView(label(getString(R.string.text_hint), 12f, C.TEXT2))
        c.addView(sectionTitle(getString(R.string.text_font)))
        val fonts = listOf(
            TextData.FONT_SANS to R.string.text_font_sans,
            TextData.FONT_SERIF to R.string.text_font_serif,
            TextData.FONT_MONO to R.string.text_font_mono
        )
        c.addView(buttonGrid(3, fonts.map { (f, res) ->
            chip(getString(res), prefs.textFont == f) { prefs.textFont = f; showPanel("text") }
        }))
        c.addView(buttonGrid(2, listOf(
            chip(getString(R.string.text_bold), prefs.textBold) { prefs.textBold = !prefs.textBold; showPanel("text") },
            chip(getString(R.string.text_italic), prefs.textItalic) { prefs.textItalic = !prefs.textItalic; showPanel("text") }
        )), llp(MATCH, WRAP).apply { topMargin = dp(6) })
        c.addView(sliderRow(getString(R.string.text_size), 392, (prefs.textSize - 8f).roundToInt().coerceIn(0, 392), { "${it + 8}px" }) {
            prefs.textSize = (it + 8).toFloat()
        })
        c.addView(sectionTitle(getString(R.string.text_colour)))
        val crow = hbox()
        crow.addView(View(this).apply { background = rounded(color, dp(10).toFloat(), C.STROKE, 1) }, llp(dp(34), dp(34)))
        crow.addView(actionButton(getString(R.string.text_change_colour)) { showPanel("color") }, llp(0, WRAP, 1f).apply { leftMargin = dp(8) })
        c.addView(crow, llp(MATCH, WRAP))
        c.addView(label(getString(R.string.text_colour_hint), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
        return card(R.string.tool_text, c)
    }

    internal fun liquifyPanel(): View {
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

    internal fun selectPanel(): View {
        val c = vbox()
        c.addView(label(getString(R.string.select_hint), 12f, C.TEXT2))
        val modes = listOf(
            Triple(SelectMode.LASSO, Icon.SELECT, R.string.sel_lasso),
            Triple(SelectMode.RECT, Icon.RECT_SELECT, R.string.sel_rect),
            Triple(SelectMode.TAP, Icon.TAP_SELECT, R.string.sel_tap),
            Triple(SelectMode.MOVER, Icon.MOVE, R.string.sel_mover)
        )
        c.addView(buttonGridTall(2, modes.map { (m, ic, res) ->
            tile(ic, getString(res), canvas.selectMode == m) { canvas.selectMode = m; prefs.selectMode = m.name; showPanel("select") }
        }))
        val hint = when (canvas.selectMode) {
            SelectMode.LASSO -> R.string.sel_lasso_hint; SelectMode.RECT -> R.string.sel_rect_hint
            SelectMode.TAP -> R.string.sel_tap_hint; SelectMode.MOVER -> R.string.sel_mover_hint
        }
        c.addView(label(getString(hint), 12f, C.TEXT2).apply { setPadding(0, dp(8), 0, 0) })
        // v8 step 6 — feather: soft edge for the next selection (0 = hard edge).
        c.addView(sliderRow(getString(R.string.sel_feather), 64, prefs.selFeather, { "${it}px" }) { prefs.selFeather = it; canvas.selFeather = it })
        if (canvas.floating != null) {
            // Warp + skew act on the floating selection.
            c.addView(switchRow(getString(R.string.sel_warp), canvas.warpMode) { canvas.setWarpMode(it); syncWarpButton() })
            var sx = canvas.skewX; var sy = canvas.skewY
            c.addView(sliderRow(getString(R.string.sel_skew_h), 200, ((sx + 1f) * 100).roundToInt(), { String.format("%.2f", (it - 100) / 100f) }) { p ->
                sx = (p - 100) / 100f; canvas.setSelectionSkew(sx, sy)
            })
            c.addView(sliderRow(getString(R.string.sel_skew_v), 200, ((sy + 1f) * 100).roundToInt(), { String.format("%.2f", (it - 100) / 100f) }) { p ->
                sy = (p - 100) / 100f; canvas.setSelectionSkew(sx, sy)
            })
        }
        c.addView(label(getString(R.string.sel_actions_hint), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
        return card(R.string.tool_select, c)
    }

    internal fun shapesPanel(): View {
        val c = vbox()
        // At the very top: grow evenly from every side (regular) or follow the drag freely
        c.addView(switchRow(getString(R.string.shape_uniform), canvas.shapeUniform) {
            canvas.shapeUniform = it; prefs.shapeUniform = it
        })
        c.addView(label(getString(R.string.shape_uniform_hint), 11f, C.TEXT2).apply { setPadding(0, 0, 0, dp(6)) })
        c.addView(label(getString(R.string.shapes_hint), 12f, C.TEXT2))
        val shapes = listOf(
            Triple(ShapeType.LINE, Icon.LINE, R.string.shape_line), Triple(ShapeType.RECT, Icon.RECT, R.string.shape_rect),
            Triple(ShapeType.ROUND_RECT, Icon.ROUNDED, R.string.shape_round_rect), Triple(ShapeType.ELLIPSE, Icon.CIRCLE, R.string.shape_ellipse),
            Triple(ShapeType.TRIANGLE, Icon.TRIANGLE, R.string.shape_triangle), Triple(ShapeType.RIGHT_TRIANGLE, Icon.TRIANGLE, R.string.shape_right_triangle),
            Triple(ShapeType.DIAMOND, Icon.SQUARE, R.string.shape_diamond), Triple(ShapeType.PENTAGON, Icon.POLYGON, R.string.shape_pentagon),
            Triple(ShapeType.HEXAGON, Icon.HEXAGON, R.string.shape_hexagon), Triple(ShapeType.STAR, Icon.STAR, R.string.shape_star),
            Triple(ShapeType.ARROW, Icon.ARROW, R.string.shape_arrow), Triple(ShapeType.HEART, Icon.HEART, R.string.shape_heart)
        )
        c.addView(buttonGridTall(4, shapes.map { (t, ic, res) ->
            tile(ic, getString(res), canvas.shapeType == t) { canvas.shapeType = t; prefs.shapeType = t.name; showPanel("shapes") }
        }))
        // My shapes: saved from a selection
        c.addView(sectionTitle(getString(R.string.my_shapes)))
        val files = (shapesDir().listFiles { f -> f.name.endsWith(".png") } ?: emptyArray()).sortedByDescending { it.lastModified() }
        if (files.isEmpty()) {
            c.addView(label(getString(R.string.my_shapes_empty), 11f, C.TEXT2))
        } else {
            val tiles = files.take(24).map { f ->
                val sel = canvas.shapeType == ShapeType.CUSTOM && prefs.customShapePath == f.path
                val v = FrameLayout(this)
                v.background = if (sel) rounded(C.ACCENT_DIM, dp(16).toFloat(), C.ACCENT, dp(1.5f)) else rounded(C.SURFACE, dp(16).toFloat(), C.STROKE, 1)
                v.setPadding(dp(8), dp(8), dp(8), dp(8))
                val iv = android.widget.ImageView(this)
                iv.scaleType = android.widget.ImageView.ScaleType.FIT_CENTER
                worker.execute {
                    val o = android.graphics.BitmapFactory.Options().apply { inSampleSize = 4 }
                    val bm = try { android.graphics.BitmapFactory.decodeFile(f.path, o) } catch (_: Throwable) { null }
                    runOnUiThread { if (!isFinishing && !isDestroyed && bm != null) iv.setImageBitmap(bm) }
                }
                v.addView(iv, FrameLayout.LayoutParams(MATCH, MATCH))
                v.setOnClickListener {
                    showBusy(true)
                    worker.execute {
                        val bm = try { android.graphics.BitmapFactory.decodeFile(f.path) } catch (_: Throwable) { null }
                        runOnUiThread {
                            showBusy(false)
                            if (isFinishing || isDestroyed) { bm?.recycle(); return@runOnUiThread }
                            if (bm == null) { toast(getString(R.string.err_image)); return@runOnUiThread }
                            canvas.customShape?.let { old -> if (old !== bm) old.recycle() }
                            canvas.customShape = bm
                            canvas.shapeType = ShapeType.CUSTOM
                            prefs.shapeType = ShapeType.CUSTOM.name
                            prefs.customShapePath = f.path
                            showPanel("shapes")
                        }
                    }
                }
                v.setOnLongClickListener {
                    confirm(getString(R.string.delete_shape), getString(R.string.delete_shape_q), getString(R.string.delete)) {
                        f.delete()
                        if (prefs.customShapePath == f.path) { prefs.customShapePath = ""; canvas.shapeType = ShapeType.RECT; prefs.shapeType = ShapeType.RECT.name }
                        showPanel("shapes")
                    }
                    true
                }
                v as View
            }
            c.addView(buttonGridTall(4, tiles))
        }
        c.addView(label(getString(R.string.my_shapes_hint), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
        c.addView(sectionTitle(getString(R.string.shape_style)))
        c.addView(switchRow(getString(R.string.shape_outline), canvas.shapeOutline) { canvas.shapeOutline = it; prefs.shapeOutline = it })
        c.addView(switchRow(getString(R.string.shape_fill), canvas.shapeFill) { canvas.shapeFill = it; prefs.shapeFill = it })
        c.addView(label(getString(R.string.shape_style_hint), 11f, C.TEXT2))
        return card(R.string.tool_shapes, c)
    }

    /** Icon above a label, highlighted when selected (same size for every tile). */
    internal fun tile(icon: Icon, text: String, selected: Boolean, onClick: () -> Unit): View {
        val v = vbox()
        v.gravity = Gravity.CENTER
        v.setPadding(dp(4), dp(8), dp(4), dp(6))
        v.background = if (selected) rounded(C.ACCENT_DIM, dp(16).toFloat(), C.ACCENT, dp(1.5f)) else rounded(C.SURFACE, dp(16).toFloat(), C.STROKE, 1)
        val ic = IconDrawable(icon, if (selected) C.ACCENT else C.TEXT).apply { filled = selected }
        v.addView(android.widget.ImageView(this).apply { setImageDrawable(ic) }, llp(dp(26), dp(26)))
        v.addView(label(text, 11f, if (selected) C.ACCENT else C.TEXT, selected).apply { gravity = Gravity.CENTER; maxLines = 2 }, llp(MATCH, WRAP).apply { topMargin = dp(4) })
        v.setOnClickListener { onClick() }
        return v
    }

    internal fun buttonGridTall(cols: Int, items: List<View>): LinearLayout {
        val box = vbox()
        var row: LinearLayout? = null
        items.forEachIndexed { i, v ->
            if (i % cols == 0) row = hbox().also { box.addView(it, llp(MATCH, WRAP).apply { topMargin = dp(6) }) }
            row!!.addView(v, llp(0, dp(76), 1f).apply { if (i % cols != 0) leftMargin = dp(6) })
        }
        val rest = items.size % cols
        if (rest != 0) for (k in rest until cols) row!!.addView(View(this), llp(0, dp(76), 1f).apply { leftMargin = dp(6) })
        return box
    }

    internal fun gridName(t: GridType): String = getString(when (t) {
        GridType.NONE -> R.string.grid_none; GridType.SQUARE -> R.string.grid_square; GridType.THIRDS -> R.string.grid_thirds
        GridType.GOLDEN -> R.string.grid_golden; GridType.DIAGONAL -> R.string.grid_diagonal; GridType.ISOMETRIC -> R.string.grid_isometric
        GridType.PERSPECTIVE_1 -> R.string.grid_persp1; GridType.PERSPECTIVE_2 -> R.string.grid_persp2; GridType.PERSPECTIVE_3 -> R.string.grid_persp3
        GridType.RADIAL -> R.string.grid_radial
        GridType.FACE -> R.string.grid_face; GridType.DIVISIONS -> R.string.grid_divisions; GridType.CUSTOM -> R.string.grid_custom
    })

    internal fun gridPanel(): View {
        val g = canvas.guides
        fun changed(rebuild: Boolean = false) { g.save(prefs); canvas.invalidate(); updateGridButton(); if (rebuild) showPanel("grid") }
        val c = vbox()
        c.addView(sectionTitle(getString(R.string.grid_type)))
        val pw = dp(84); val ph = dp(56)
        c.addView(buttonGridTall(3, GridType.values().map { t ->
            val v = vbox()
            v.gravity = Gravity.CENTER
            v.setPadding(dp(4), dp(5), dp(4), dp(4))
            val sel = g.type == t
            v.background = if (sel) rounded(C.ACCENT_DIM, dp(14).toFloat(), C.ACCENT, dp(1.5f)) else rounded(C.SURFACE, dp(14).toFloat(), C.STROKE, 1)
            val iv = android.widget.ImageView(this)
            iv.scaleType = android.widget.ImageView.ScaleType.FIT_CENTER
            iv.setImageBitmap(Guides.preview(t, g.custom, pw, ph))
            iv.background = rounded(0xFFFFFFFF.toInt(), dp(6).toFloat(), C.STROKE, 1)
            iv.clipToOutline = true
            v.addView(iv, llp(MATCH, 0, 1f))
            v.addView(label(gridName(t), 11f, if (sel) C.ACCENT else C.TEXT, sel).apply { gravity = Gravity.CENTER; maxLines = 1 }, llp(MATCH, WRAP).apply { topMargin = dp(3) })
            v.setOnClickListener { g.type = t; changed(true) }
            v
        }))

        if (g.type != GridType.NONE) {
            c.addView(sectionTitle(getString(R.string.grid_settings)))
            c.addView(switchRow(getString(R.string.drawing_assist), g.assist) { g.assist = it; changed() })
            c.addView(label(getString(R.string.drawing_assist_hint), 11f, C.TEXT2))
            c.addView(sliderRow(getString(R.string.grid_opacity), 100, (g.opacity * 100).roundToInt(), { "$it%" }) { g.opacity = max(0.08f, it / 100f); changed() })
            c.addView(label(getString(R.string.grid_color), 13f).apply { setPadding(0, dp(6), 0, dp(4)) })
            val crow = hbox()
            for (gc in intArrayOf(C.ACCENT, 0xFF3B6FD8.toInt(), 0xFF2E9E6A.toInt(), 0xFF8A57D6.toInt(), 0xFF6F6E69.toInt(), 0xFF1F1E1B.toInt())) {
                crow.addView(View(this).apply {
                    background = rounded(gc, dp(14).toFloat(), if (gc == g.lineColor) C.TEXT else 0x22000000, if (gc == g.lineColor) dp(2) else 1)
                    setOnClickListener { g.lineColor = gc; changed(true) }
                }, llp(0, dp(28), 1f).apply { rightMargin = dp(8) })
            }
            c.addView(crow, llp(MATCH, WRAP))
            when (g.type) {
                GridType.SQUARE, GridType.ISOMETRIC, GridType.RADIAL, GridType.PERSPECTIVE_1, GridType.PERSPECTIVE_2, GridType.PERSPECTIVE_3 ->
                    c.addView(sliderRow(getString(R.string.grid_size), 480, g.size - 20, { "${it + 20}px" }) { g.size = it + 20; changed() })
                GridType.DIVISIONS ->
                    c.addView(sliderRow(getString(R.string.divisions), 10, g.divisions - 2, { "${it + 2}" }) { g.divisions = it + 2; changed() })
                else -> {}
            }
            if (g.type == GridType.PERSPECTIVE_1 || g.type == GridType.PERSPECTIVE_2 || g.type == GridType.PERSPECTIVE_3) {
                c.addView(sliderRow(getString(R.string.horizon), 100, (g.horizon * 100).roundToInt(), { "$it%" }) { g.horizon = it / 100f; changed() })
                c.addView(sliderRow(getString(R.string.vanishing_1), 140, ((g.vp1x + 0.2f) * 100).roundToInt(), { "${it - 20}%" }) { g.vp1x = it / 100f - 0.2f; changed() })
                if (g.type == GridType.PERSPECTIVE_2 || g.type == GridType.PERSPECTIVE_3)
                    c.addView(sliderRow(getString(R.string.vanishing_2), 140, ((g.vp2x + 0.2f) * 100).roundToInt(), { "${it - 20}%" }) { g.vp2x = it / 100f - 0.2f; changed() })
                if (g.type == GridType.PERSPECTIVE_3) {
                    c.addView(sliderRow(getString(R.string.vanishing_3), 100, (g.vp3x * 100).roundToInt(), { "$it%" }) { g.vp3x = it / 100f; changed() })
                    c.addView(sliderRow(getString(R.string.vanishing_3_height), 400, ((g.vp3y + 2f) * 100).roundToInt(), { "${it - 200}%" }) { g.vp3y = it / 100f - 2f; changed() })
                }
                c.addView(label(getString(R.string.vp_drag_hint), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
            }
            if (g.type == GridType.CUSTOM) {
                c.addView(label(getString(R.string.custom_grid_info, g.custom.size), 12f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
                c.addView(buttonGrid(2, listOf(
                    actionButton(getString(R.string.draw_custom_grid), primary = true) { setCustomGridEdit(true) },
                    actionButton(getString(R.string.clear_lines)) { g.custom.clear(); changed(true) },
                    actionButton(getString(R.string.undo_last_line)) { if (g.custom.isNotEmpty()) g.custom.removeAt(g.custom.size - 1); changed(true) },
                    actionButton(getString(R.string.save_custom_grid)) {
                        if (g.custom.isEmpty()) { toast(getString(R.string.custom_grid_empty)); return@actionButton }
                        askText(getString(R.string.save_custom_grid), getString(R.string.custom_grid_default_name)) { n ->
                            val o = try { org.json.JSONObject(prefs.gridSaved) } catch (e: Exception) { org.json.JSONObject() }
                            o.put(n, org.json.JSONArray(Guides.linesToJson(g.custom)))
                            prefs.gridSaved = o.toString(); showPanel("grid")
                        }
                    }
                )))
                val saved = try { org.json.JSONObject(prefs.gridSaved) } catch (e: Exception) { org.json.JSONObject() }
                if (saved.length() > 0) {
                    c.addView(sectionTitle(getString(R.string.saved_grids)))
                    val names = saved.keys().asSequence().toList()
                    c.addView(buttonGrid(2, names.map { n ->
                        chip(n, false) {
                            g.custom.clear(); g.custom.addAll(Guides.linesFromJson(saved.getJSONArray(n).toString())); changed(true)
                        }.apply {
                            setOnLongClickListener {
                                confirm(n, getString(R.string.delete_saved_grid), getString(R.string.delete)) {
                                    saved.remove(n); prefs.gridSaved = saved.toString(); showPanel("grid")
                                }
                                true
                            }
                        }
                    }))
                    c.addView(label(getString(R.string.saved_grids_hint), 11f, C.TEXT2).apply { setPadding(0, dp(4), 0, 0) })
                }
            }
        }

        c.addView(sectionTitle(getString(R.string.drawing_helpers)))
        c.addView(switchRow(getString(R.string.quick_shape), canvas.quickShape) { canvas.quickShape = it; prefs.quickShape = it })
        c.addView(label(getString(R.string.quick_shape_hint), 11f, C.TEXT2))
        c.addView(sectionTitle(getString(R.string.ruler_section)))
        val rk = listOf(Ruler.OFF to R.string.ruler_off, Ruler.LINE to R.string.ruler_line, Ruler.ELLIPSE to R.string.ruler_ellipse)
        c.addView(buttonGrid(3, rk.map { (v, res) -> chip(getString(res), canvas.ruler.kind == v) {
            canvas.ruler.kind = v; canvas.ruler.save(prefs); canvas.invalidate(); showPanel("grid") } }))
        if (canvas.ruler.kind != Ruler.OFF) {
            c.addView(sliderRow(getString(R.string.ruler_angle), 180, ((canvas.ruler.angle % 180 + 180) % 180).roundToInt(), { "$it°" }) {
                canvas.ruler.angle = it.toFloat(); canvas.ruler.save(prefs); canvas.invalidate() })
            if (canvas.ruler.kind == Ruler.LINE) {
                c.addView(sliderRow(getString(R.string.ruler_length), 100, (canvas.ruler.len * 100).roundToInt(), { "$it%" }) {
                    canvas.ruler.len = max(0.05f, it / 100f); canvas.ruler.save(prefs); canvas.invalidate() })
            } else {
                c.addView(sliderRow(getString(R.string.ruler_width), 100, (canvas.ruler.rx * 100).roundToInt(), { "$it%" }) {
                    canvas.ruler.rx = max(0.02f, it / 100f); canvas.ruler.save(prefs); canvas.invalidate() })
                c.addView(sliderRow(getString(R.string.ruler_height), 100, (canvas.ruler.ry * 100).roundToInt(), { "$it%" }) {
                    canvas.ruler.ry = max(0.02f, it / 100f); canvas.ruler.save(prefs); canvas.invalidate() })
            }
            c.addView(actionButton(getString(R.string.ruler_center)) { canvas.ruler.cx = 0.5f; canvas.ruler.cy = 0.5f; canvas.ruler.save(prefs); canvas.invalidate() }, llp(MATCH, WRAP))
            c.addView(label(getString(R.string.ruler_hint), 11f, C.TEXT2))
        }
        c.addView(switchRow(getString(R.string.symmetry), canvas.symmetry) { canvas.symmetry = it; canvas.invalidate(); showPanel("grid") })
        if (canvas.symmetry) {
            val modes = listOf(Symmetry.VERTICAL to R.string.sym_vertical, Symmetry.HORIZONTAL to R.string.sym_horizontal,
                Symmetry.QUAD to R.string.sym_quad, Symmetry.RADIAL to R.string.sym_radial)
            c.addView(buttonGrid(4, modes.map { (v, res) -> chip(getString(res), Symmetry.mode == v) {
                Symmetry.mode = v; prefs.symMode = v; canvas.invalidate(); showPanel("grid") } }))
            if (Symmetry.mode == Symmetry.RADIAL) c.addView(sliderRow(getString(R.string.sym_count), 10, Symmetry.count - 2, { "${it + 2}" }) {
                Symmetry.count = it + 2; prefs.symCount = Symmetry.count; canvas.invalidate() })
        }
        c.addView(label(getString(R.string.symmetry_hint), 11f, C.TEXT2))
        return card(R.string.grid, c)
    }

    internal fun viewPanel(): View {
        val c = vbox()
        // Live project info (zoom % and current layer) — the top bar carries no text.
        fun liveRow(title: String, value: String): TextView {
            val r = hbox()
            r.addView(label(title, 12f, C.TEXT2), llp(0, WRAP, 1f))
            val v = label(value, 12f, C.TEXT, true)
            r.addView(v)
            c.addView(r)
            return v
        }
        viewZoomValue = liveRow(getString(R.string.zoom), "${(canvas.currentScale() * 100).roundToInt()}%")
        viewLayerValue = liveRow(getString(R.string.layer), doc?.active?.name ?: "")
        c.addView(switchRow(getString(R.string.vertical_mode), prefs.verticalMode) { on ->
            if (on != prefs.verticalMode) toggleVertical()
        })
        c.addView(label(getString(R.string.vertical_mode_hint), 11f, C.TEXT2))
        c.addView(switchRow(getString(R.string.flip_canvas), canvas.flipped) { canvas.flip() })
        c.addView(label(getString(R.string.flip_hint), 11f, C.TEXT2))
        val minimapRow = switchRow(getString(R.string.minimap), prefs.minimapShown) {
            if (syncingMinimapSwitch) return@switchRow
            prefs.minimapShown = it; updateMinimap()
        }
        viewMinimapSwitch = minimapRow.getChildAt(1) as? Switch
        c.addView(minimapRow)
        c.addView(label(getString(R.string.minimap_hint), 11f, C.TEXT2))
        c.addView(switchRow(getString(R.string.grayscale_check), canvas.grayscale) { canvas.setGray(it) })
        c.addView(label(getString(R.string.grayscale_hint), 11f, C.TEXT2))
        c.addView(sectionTitle(getString(R.string.rotation_angle)))
        c.addView(sliderRow(getString(R.string.rotation_angle), 360, (canvas.currentRotation().roundToInt() + 180).coerceIn(0, 360), { "${it - 180}°" }) {
            canvas.setCanvasRotation((it - 180).toFloat())
        })
        c.addView(actionButton(getString(R.string.reset_rotation)) { canvas.resetRotation(); showPanel("view") }, llp(MATCH, WRAP).apply { topMargin = dp(6) })
        val btns = listOf(
            actionButton(getString(R.string.fit_screen)) { canvas.fitToScreen() },
            actionButton(getString(R.string.actual_pixels)) { canvas.actualPixels() },
            actionButton(getString(R.string.hide_interface)) { setUiHidden(true) }
        )
        c.addView(buttonGrid(2, btns), llp(MATCH, WRAP).apply { topMargin = dp(8) })
        return card(R.string.view, c)
    }

    internal fun exportPanel(): View {
        val c = vbox()
        c.addView(sectionTitle(getString(R.string.export_image)))
        c.addView(buttonGrid(2, listOf(
            actionButton(getString(R.string.png_transparent)) { exportImage(jpg = false, paper = false) },
            actionButton(getString(R.string.png_paper)) { exportImage(jpg = false, paper = true) },
            actionButton(getString(R.string.jpg)) { exportImage(jpg = true, paper = true) }
        )))
        c.addView(label(getString(R.string.export_image_hint), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
        c.addView(sectionTitle(getString(R.string.timelapse)))
        val n = timelapse?.count ?: 0
        c.addView(label(if (n == 0) getString(R.string.timelapse_empty) else getString(R.string.timelapse_frames, n), 12f, C.TEXT2))
        if (n > 0) {
            c.addView(buttonGrid(2, listOf(
                actionButton(getString(R.string.tl_15s)) { exportTimelapse(15) },
                actionButton(getString(R.string.tl_30s)) { exportTimelapse(30) },
                actionButton(getString(R.string.tl_60s)) { exportTimelapse(60) },
                actionButton(getString(R.string.tl_full)) { exportTimelapse(0) }
            )), llp(MATCH, WRAP).apply { topMargin = dp(6) })
            c.addView(actionButton(getString(R.string.tl_gif)) { exportTimelapseGif() }, llp(MATCH, WRAP).apply { topMargin = dp(6) })
            c.addView(actionButton(getString(R.string.timeline_open)) { showPanel("timeline") }, llp(MATCH, WRAP).apply { topMargin = dp(6) })
        }
        c.addView(switchRow(getString(R.string.record_timelapse), prefs.timelapseEnabled) { prefs.timelapseEnabled = it })
        c.addView(switchRow(getString(R.string.tl_include_frames), prefs.includeTimelapseInExport) { prefs.includeTimelapseInExport = it })
        c.addView(label(getString(R.string.tl_include_frames_hint), 11f, C.TEXT2).apply { setPadding(0, dp(2), 0, 0) })
        if (n > 0) c.addView(actionButton(getString(R.string.tl_clear)) {
            confirm(getString(R.string.tl_clear), getString(R.string.tl_clear_q), getString(R.string.delete)) {
                timelapse?.clear(); flash(getString(R.string.tl_cleared)); handler.postDelayed({ if (openPanel == "export") showPanel("export") }, 300)
            }
        }, llp(MATCH, WRAP))
        c.addView(sectionTitle(getString(R.string.export_svg)))
        c.addView(actionButton(getString(R.string.export_svg_btn)) {
            val i = Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                .setType("image/svg+xml").putExtra(Intent.EXTRA_TITLE, ImageUtil.safeName(name) + ".svg")
            startActivityForResult(i, REQ_SVG)
        }, llp(MATCH, WRAP))
        c.addView(label(getString(R.string.export_svg_hint), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
        c.addView(sectionTitle(getString(R.string.export_psd)))
        c.addView(actionButton(getString(R.string.export_psd_btn)) {
            val i = Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                .setType("image/vnd.adobe.photoshop").putExtra(Intent.EXTRA_TITLE, ImageUtil.safeName(name) + ".psd")
            startActivityForResult(i, REQ_PSD)
        }, llp(MATCH, dp(46)))
        c.addView(label(getString(R.string.export_psd_hint), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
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

    internal fun morePanel(d: Document): View {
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
            if (n.isNotEmpty()) { name = n; scheduleSave(); flash(getString(R.string.saved)) }
        }, llp(WRAP, WRAP).apply { leftMargin = dp(8) })
        c.addView(row, llp(MATCH, WRAP))
        c.addView(label(getString(R.string.canvas_info, d.width, d.height, d.layers.size, d.maxLayers()), 12f, C.TEXT2).apply { setPadding(0, dp(8), 0, 0) })

        // v8 step 3 — Colouring Book: mode switch + page import.
        c.addView(sectionTitle(getString(R.string.ai_assistant)))
        c.addView(switchRow(getString(R.string.ai_always_on), prefs.aiAlwaysOn) { on ->
            prefs.aiAlwaysOn = on
            val asst = assistant ?: if (on) AiAssistant(this).also { assistant = it; it.attach(ui) } else null
            asst?.setVisible(on || asst.visibleWanted)
            aiBtn?.isOn = assistantShown()
        })
        c.addView(sliderRow(getString(R.string.ai_bubble_size), 56, prefs.aiBubbleSize - 40, { "${it + 40} dp" }) {
            prefs.aiBubbleSize = it + 40; assistant?.refreshSize()
        })
        c.addView(label(getString(R.string.ai_always_on_hint), 11f, C.TEXT2))
        c.addView(switchRow(getString(R.string.dark_mode), prefs.darkMode) { if (it != prefs.darkMode) toggleDarkMode() })
        c.addView(sectionTitle(getString(R.string.colouring_book)))
        c.addView(switchRow(getString(R.string.colouring_mode), d.colouringMode) { setColouringMode(it) })
        c.addView(label(getString(R.string.colouring_hint), 12f, C.TEXT2))
        c.addView(actionButton(getString(R.string.import_colouring_page)) { requestColouringPage() }, llp(MATCH, WRAP).apply { topMargin = dp(6) })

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
                    afterDocChange(); redraw(); showPanel("more")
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
                afterDocChange(); redraw(); showPanel("more")
            }, llp(WRAP, WRAP).apply { rightMargin = dp(6) })
        }
        val hs = HorizontalScrollView(this); hs.isHorizontalScrollBarEnabled = false; hs.addView(trow)
        c.addView(hs, llp(MATCH, WRAP))
        c.addView(label(getString(R.string.paper_texture_hint), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })

        c.addView(sectionTitle(getString(R.string.more)))
        c.addView(buttonGrid(2, listOf(
            actionButton(getString(R.string.layers)) { showPanel("layers") },
            actionButton(getString(R.string.view)) { showPanel("view") },
            actionButton(getString(R.string.export)) { showPanel("export") },
            actionButton(getString(R.string.adjustments)) { showPanel("adjust") },
            actionButton(getString(R.string.filters)) { showPanel("filter") },
            actionButton(getString(R.string.history)) { showPanel("history") },
            actionButton(getString(R.string.canvas_size)) { canvasSizeDialog() },
            actionButton(getString(R.string.ai_helper)) { showPanel("ai") },
            actionButton(getString(R.string.practice)) { startPracticePicker() },
            actionButton(getString(R.string.import_image_layer)) { requestLayerImage() },
            actionButton(getString(R.string.settings)) { openSettings() }
        )))
        c.addView(label(getString(R.string.double_tap_hint), 12f, C.TEXT2).apply { setPadding(0, dp(12), 0, 0) })
        return card(R.string.more, c)
    }

    internal fun openSettings() {
        val d = doc ?: return
        startActivity(Intent(this, SettingsActivity::class.java).apply {
            putExtra("proj_name", name)
            putExtra("proj_zoom", "${(canvas.currentScale() * 100).roundToInt()}%")
            putExtra("proj_layer", d.active.name)
            putExtra("proj_size", "${d.width} × ${d.height}")
        })
    }

    // ------------------------------------------------------------ document changes

    fun redraw() { if (::canvas.isInitialized) canvas.invalidate() }

    fun afterDocChange() {
        doc?.ensureLineArtOnTop()
        scheduleSave()
        updateUndoButtons()
        // v8 step 7 — the picture changed: re-render the minimap thumbnail.
        minimap?.refreshThumb()
        onViewChanged()
    }

    /** Something changed. No automatic saving any more (it got in the way while working):
     *  the project is saved when you tap Save, when you leave the drawing screen, or when the
     *  app goes to the background (so nothing is lost if Android closes it). */
    internal var unsaved = false
    internal fun scheduleSave() {
        handler.removeCallbacks(saveTask)
        if (!unsaved) { unsaved = true; saveBtn?.alpha = 1f }
    }

    /** The Save button. */
    internal fun manualSave() {
        saveNow()
        flash(getString(R.string.saved))
    }

    internal fun saveNow() {
        val d = doc ?: return
        handler.removeCallbacks(saveTask)
        if (::canvas.isInitialized && canvas.floating != null) canvas.commitSelection()
        unsaved = false
        saveBtn?.alpha = 0.55f
        setSaveStatus(SaveState.SAVING)
        try { ProjectStore.save(dir, d, name, folder, created) } catch (e: Throwable) {
            Log.e("InkNest", "save", e)
            setSaveStatus(SaveState.ERROR)
        }
    }

    internal fun setSaveStatus(state: SaveState) {
        saveState = state
        when (state) {
            SaveState.SAVED -> {
                val now = android.os.SystemClock.uptimeMillis()
                if (now - lastSavedFlashAt >= 4000) {
                    lastSavedFlashAt = now
                    flash(getString(R.string.saved), 2500)
                }
            }
            SaveState.ERROR -> flash(getString(R.string.save_error))
            SaveState.SAVING -> Unit
        }
    }

    // ------------------------------------------------------------ v8 step 2: zoom, rotation, share, dark mode

    internal fun updateZoomLabel() {
        if (!::canvas.isInitialized || !::zoomToast.isInitialized) return
        val pct = (canvas.currentScale() * 100).roundToInt()
        if (pct == lastZoomPct) return
        lastZoomPct = pct
        positionZoomToast()
        zoomToast.text = "$pct%"
        zoomToast.animate().cancel()
        zoomToast.alpha = 1f
        handler.removeCallbacks(hideZoomToast)
        handler.postDelayed(hideZoomToast, 1500)
    }

    internal fun positionZoomToast() {
        if (!::zoomToast.isInitialized) return
        val lp = zoomToast.layoutParams as? FrameLayout.LayoutParams ?: return
        val below = belowTop()
        val chip = colourChip
        val chipOnRight = chip != null && chip.visibility == View.VISIBLE &&
            !prefs.verticalMode && !prefs.leftHanded
        // The chip is WRAP height and may not be laid out yet on the first
        // call: fall back to its usual ~28dp height.
        val chipH = if (chip != null && chip.height > 0) chip.height else dp(28)
        lp.topMargin = if (chipOnRight) below + chipH + dp(8) else below + dp(4)
        zoomToast.layoutParams = lp
    }

    internal fun buildAngleControl(): View {
        angleLabel = label("", 12f, C.TEXT, true).apply {
            gravity = Gravity.CENTER
            background = rounded(C.SURFACE2, dp(14).toFloat())
            setPadding(dp(8), dp(6), dp(8), dp(6))
            contentDescription = getString(R.string.rotation_angle)
            setOnClickListener { showRotationDialog() }
        }
        updateAngleLabel()
        return angleLabel!!
    }

    internal fun updateAngleLabel() {
        if (!::canvas.isInitialized) return
        angleLabel?.text = "${canvas.currentRotation().roundToInt()}°"
    }

    /** Rotation slider dialog: angle readout in degrees, with a reset button. */
    internal fun showRotationDialog() {
        val c = vbox()
        c.setPadding(dp(8), dp(4), dp(8), dp(4))
        val start = canvas.currentRotation().roundToInt()
        c.addView(sliderRow(getString(R.string.rotation_angle), 360, (start + 180).coerceIn(0, 360), { "${it - 180}°" }) {
            canvas.setCanvasRotation((it - 180).toFloat())
        })
        var dlg: AlertDialog? = null
        c.addView(actionButton(getString(R.string.reset)) {
            canvas.setCanvasRotation(0f)
            dlg?.dismiss()
        }, llp(MATCH, WRAP).apply { topMargin = dp(10) })
        dlg = dialogBuilder().setTitle(R.string.rotation_angle).setView(c)
            .setPositiveButton(R.string.done, null)
            .show()
    }

    /** Flip the theme and rebuild the chrome with the new palette. */
    internal fun toggleDarkMode() {
        prefs.darkMode = !prefs.darkMode
        C.applyTheme(prefs.darkMode)
        root.setBackgroundColor(C.BG)
        buildChrome()
        canvas.invalidate()
    }

    /** Share the current canvas image through Android's share sheet. Renders
     *  the composite (with paper, like the PNG export) to a cache file and
     *  shares it via FileProvider. A blank canvas still renders its paper,
     *  so there is always an image — but a failed render toasts instead of
     *  crashing, and a floating selection is committed first. */
    internal fun shareImage() {
        val d = doc ?: return
        if (::canvas.isInitialized && canvas.floating != null) canvas.commitSelection()
        showBusy(true)
        worker.execute {
            val bmp = try { Renderer.renderComposite(d, true, 1f) } catch (e: Throwable) { null }
            if (bmp == null) {
                runOnUiThread { if (!isFinishing && !isDestroyed) { showBusy(false); toast(getString(R.string.share_empty)) } }
                return@execute
            }
            val file = try {
                val dir = java.io.File(cacheDir, "share").apply { mkdirs() }
                val f = java.io.File(dir, "inknest_${System.currentTimeMillis()}.png")
                f.outputStream().use { bmp.compress(android.graphics.Bitmap.CompressFormat.PNG, 100, it) }
                f
            } catch (e: Throwable) { null }
            bmp.recycle()
            runOnUiThread {
                if (isFinishing || isDestroyed) return@runOnUiThread
                showBusy(false)
                if (file == null) { toast(getString(R.string.err_save)); return@runOnUiThread }
                val uri = try {
                    androidx.core.content.FileProvider.getUriForFile(this, "$packageName.fileprovider", file)
                } catch (e: Throwable) { null }
                if (uri == null) { toast(getString(R.string.err_save)); return@runOnUiThread }
                val intent = Intent(Intent.ACTION_SEND).apply {
                    type = "image/png"
                    putExtra(Intent.EXTRA_STREAM, uri)
                    addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                }
                try { startActivity(Intent.createChooser(intent, getString(R.string.share))) }
                catch (e: Throwable) { toast(getString(R.string.share_failed)) }
            }
        }
    }

    internal fun updateUndoButtons() {
        val d = doc ?: return
        if (!::undoBtn.isInitialized) return
        undoBtn.isEnabled = d.undo.canUndo
        redoBtn.isEnabled = d.undo.canRedo
    }

    internal fun doUndo() {
        val d = doc ?: return
        if (canvas.floating != null) canvas.commitSelection()
        if (d.undo.undo()) { flash(getString(R.string.undo)); afterUndoRedo() }
    }

    internal fun doRedo() {
        val d = doc ?: return
        if (canvas.floating != null) canvas.commitSelection()
        if (d.undo.redo()) { flash(getString(R.string.redo)); afterUndoRedo() }
    }

    internal fun afterUndoRedo() {
        canvas.invalidate()
        layersPanel?.refresh()
        if (openPanel == "more") showPanel("more")
        // v8 step 7 — the picture changed: re-render the minimap thumbnail.
        minimap?.refreshThumb()
        scheduleSave()
    }

    fun flash(text: String) = flash(text, 1100)

    fun flash(text: String, durationMs: Long) {
        if (!::flashText.isInitialized) return
        if (uiHidden) return
        flashText.text = text
        flashText.animate().cancel()
        flashText.alpha = 1f
        handler.removeCallbacks(hideFlash)
        handler.postDelayed(hideFlash, durationMs)
    }

    internal fun recordFrame() {
        val d = doc ?: return
        if (prefs.timelapseEnabled) timelapse?.capture(d)
    }

    internal fun showBusy(on: Boolean, text: String? = null) {
        if (on) {
            if (busyView != null) { if (text != null) busyText?.text = text; return }
            val f = FrameLayout(this)
            f.setBackgroundColor(0x33000000)
            f.isClickable = true
            val box = vbox().apply { gravity = Gravity.CENTER_HORIZONTAL }
            box.addView(ProgressBar(this))
            busyText = label(text ?: "", 13f, 0xFFFFFFFF.toInt(), true).apply {
                background = rounded(0xCC2A2824.toInt(), dp(12).toFloat()); setPadding(dp(12), dp(6), dp(12), dp(6))
                visibility = if (text == null) View.GONE else View.VISIBLE
            }
            box.addView(busyText, llp(WRAP, WRAP).apply { topMargin = dp(10) })
            f.addView(box, flp(WRAP, WRAP, Gravity.CENTER))
            root.addView(f, FrameLayout.LayoutParams(MATCH, MATCH))
            busyView = f
        } else {
            busyView?.let { root.removeView(it) }
            busyView = null; busyText = null
        }
    }

    internal var errorShown = false

    /** Shows what went wrong (with Copy) instead of silently closing the app. */
    fun reportError(where: String, e: Throwable, fatal: Boolean = false) {
        Log.e("InkNest", where, e)
        try { CrashLog.save(this, where, e) } catch (_: Throwable) { }
        if (errorShown || isFinishing || isDestroyed) return
        errorShown = true
        val text = CrashLog.describe(this, where, e)
        try {
            CrashLog.show(this, text) { errorShown = false }
        } catch (_: Throwable) {
            errorShown = false
            toast(where + ": " + e)
        }
        if (fatal) doc = null
    }

    override fun onError(where: String, e: Throwable) = reportError(where, e)

    // ------------------------------------------------------------ CanvasView.Listener

    override fun onStrokeCommitted() {
        if (canvas.tool == CanvasView.Tool.BRUSH) prefs.pushHistory(color)
        layersPanel?.refreshThumbs()
        recordFrame()
        // v8 step 7 — the picture changed: re-render the minimap thumbnail.
        minimap?.refreshThumb()
        scheduleSave()
    }

    override fun onTouchBegan() {
        if (openPanel.isNotEmpty() && !canvas.eyedropperArmed) closePanel()
    }

    override fun onColorPicked(color: Int) {
        setColor(color)
        colorPanel?.refresh()
    }

    internal fun updateColourChip() {
        val chip = colourChip ?: return
        chip.visibility = if (doc?.colouringMode == true && !uiHidden) View.VISIBLE else View.GONE
        positionZoomToast()
    }

    fun setColouringMode(on: Boolean) {
        val d = doc ?: return
        if (on == d.colouringMode) { updateColourChip(); return }
        if (on) {
            val needsColour = d.colourLayer()?.isAdjustment ?: true
            if (needsColour && d.layers.size >= d.maxLayers()) { toast(getString(R.string.layer_limit, d.maxLayers())); return }
            val top = d.layers.lastOrNull { !it.isAdjustment }
                ?: run { toast(getString(R.string.line_art_no_pixels)); return }
            val stack = LayerStack(ArrayList(d.layers), d.activeIndex)
            val colouring = ColouringEdit(d.colouringMode, d.lineArtUid)
            val topProps = PropsEdit(top, top.props())
            val oldUid = d.lineArtUid
            d.lineArtUid = top.uid
            d.colouringMode = true
            val colour = ensureColourLayer(pushUndo = false) ?: run {
                // Nothing was created and the mode is half-on: put it all back.
                d.colouringMode = false; d.lineArtUid = oldUid
                top.locked = false
                return
            }
            d.activeIndex = d.layers.indexOf(colour)
            d.undo.push(GroupEdit(listOf(stack, colouring, topProps)))
            selectTool(CanvasView.Tool.FILL, openIfSame = false)
            flash(getString(R.string.colouring_on))
        } else {
            val art = d.lineArtLayer()
            val colouring = ColouringEdit(d.colouringMode, d.lineArtUid)
            val artProps = art?.let { PropsEdit(it, it.props()) }
            d.colouringMode = false
            art?.let { it.locked = false }
            if (artProps != null) d.undo.push(GroupEdit(listOf(colouring, artProps)))
            else d.undo.push(colouring)
            flash(getString(R.string.colouring_off))
        }
        d.ensureLineArtOnTop()
        afterDocChange(); redraw(); layersPanel?.refresh()
        updateColourChip()
        if (openPanel == "more") showPanel("more")
    }

    internal fun ensureColourLayer(pushUndo: Boolean = true): Layer? {
        val d = doc ?: return null
        d.colourLayer()?.let { if (!it.isAdjustment) return it }
        if (d.lineArtLayer() == null || d.layers.size >= d.maxLayers()) return null
        val e = LayerStack(ArrayList(d.layers), d.activeIndex)
        val colour = d.createLayer(getString(R.string.colour_layer))
        d.layers.add(d.layers.size - 1, colour)
        if (pushUndo) d.undo.push(e)
        return colour
    }

    override fun onFillAt(x: Int, y: Int) {
        if (prefs.fillMode == 2) { replaceColourAt(x, y); return }
        val d = doc ?: return
        if (d.colouringMode) {
            val lineArt = d.lineArtLayer()
            if (lineArt != null) {
                val target = ensureColourLayer()
                if (target != null) {
                    if (target.isAdjustment || target.locked || !target.visible || !d.shownInGroup(target)) { onLayerBlocked(); return }
                    if (x !in 0 until d.width || y !in 0 until d.height) return
                    d.activeIndex = d.layers.indexOf(target)
                    layersPanel?.refresh()
                    canvas.inputEnabled = false
                    showBusy(true, getString(R.string.filling))
                    val tol = prefs.fillTolerance; val exp = prefs.fillExpand; val gap = prefs.gapClose; val c = color
                    worker.execute {
                        val res = try { FloodFill.computeColouring(d, lineArt, target, x, y, tol, exp, gap) } catch (e: Throwable) { null }
                        runOnUiThread {
                            if (res?.mask != null) {
                                val e = FloodFill.apply(d, target, res.mask, c, fillGradient(x, y, c))
                                if (e != null) { d.undo.push(e); layersPanel?.refreshThumbs(); minimap?.refreshThumb(); recordFrame(); scheduleSave() }
                            } else if (res?.tappedLine == true) flash(getString(R.string.colouring_tap_inside))
                            else toast(getString(R.string.err_memory))
                            canvas.inputEnabled = true
                            showBusy(false)
                            canvas.invalidate()
                        }
                    }
                    return
                }
            }
        }
        val layer = d.active
        // v8 step 10 — an adjustment layer holds no pixels to fill.
        if (layer.isAdjustment || layer.locked || !layer.visible || !d.shownInGroup(layer)) { onLayerBlocked(); return }
        if (x !in 0 until d.width || y !in 0 until d.height) return
        canvas.inputEnabled = false
        showBusy(true, getString(R.string.filling))
        val tol = prefs.fillTolerance; val exp = prefs.fillExpand; val all = prefs.fillSampleAll; val c = color
        worker.execute {
            val mask = try { FloodFill.compute(d, layer, x, y, tol, exp, all) } catch (e: Throwable) { null }
            runOnUiThread {
                if (mask != null) {
                    val e = FloodFill.apply(d, layer, mask, c, fillGradient(x, y, c))
                    if (e != null) { d.undo.push(e); layersPanel?.refreshThumbs(); minimap?.refreshThumb(); recordFrame(); scheduleSave() }
                } else toast(getString(R.string.err_memory))
                canvas.inputEnabled = true
                showBusy(false)
                canvas.invalidate()
            }
        }
    }

    // ------------------------------------------------------------ v8 step 4: text tool

    /** A tap with the Text tool: on existing text, select its layer and edit it;
     *  on empty canvas, place new text here with the panel defaults and the
     *  current colour. Taps outside the paper do nothing. */
    override fun onTextTap(x: Float, y: Float) {
        val d = doc ?: return
        if (x < 0f || y < 0f || x > d.width || y > d.height) return
        val hit = TextRender.hit(d, x, y)
        val existing = hit?.text
        if (hit != null && existing != null) {
            if (hit.locked) { onLayerBlocked(); return }
            d.activeIndex = d.layers.indexOf(hit)
            layersPanel?.refresh()
            showTextDialog(hit, existing.copy())
        } else {
            // v8 step 10 — new text cannot live on an adjustment layer (it holds no pixels).
            if (d.active.isAdjustment) { onLayerBlocked(); return }
            showTextDialog(null, TextData("", prefs.textFont, prefs.textSize, color, prefs.textBold, prefs.textItalic, x, y))
        }
    }

    /** Layer name for a text layer, from its first line. */
    internal fun textLayerName(text: String): String {
        val first = text.lineSequence().firstOrNull()?.trim().orEmpty()
        val short = if (first.length > 24) first.take(24) + "…" else first
        return getString(R.string.text_layer_name, short)
    }

    /** Remember the last used font / size / style as the defaults for the next text. */
    internal fun rememberTextDefaults(t: TextData) {
        prefs.textFont = t.font; prefs.textSize = t.size; prefs.textBold = t.bold; prefs.textItalic = t.italic
    }

    /** Adds a new text layer above the active layer, with one undo step. */
    internal fun addTextLayer(data: TextData) {
        val d = doc ?: return
        if (d.layers.size >= d.maxLayers()) { toast(getString(R.string.layer_limit, d.maxLayers())); return }
        rememberTextDefaults(data)
        val e = LayerStack(ArrayList(d.layers), d.activeIndex)
        val l = d.createLayer(textLayerName(data.text))
        l.text = data
        d.layers.add(d.activeIndex + 1, l)
        d.activeIndex += 1
        d.adoptGroup(d.activeIndex)
        d.undo.push(e)
        afterDocChange(); redraw(); layersPanel?.refresh()
        onStrokeCommitted()
        flash(getString(R.string.text_added))
    }

    /** The text editor: the words, font family, Bold / Italic, size and colour.
     *  [layer] is null for a new text (placed at [initial]'s position); otherwise
     *  it edits that layer's text in place. An edit that empties the text
     *  removes the text from the layer instead of leaving a blank one. */
    internal fun showTextDialog(layer: Layer?, initial: TextData) {
        val d = doc ?: return
        val box = vbox()
        box.setPadding(dp(20), dp(8), dp(20), 0)
        val et = EditText(this).apply {
            setText(initial.text)
            setSelectAllOnFocus(true)
            setTextColor(C.TEXT)
            textSize = 16f
            hint = getString(R.string.text_hint_input)
            setHintTextColor(C.TEXT2)
            minLines = 2
            maxLines = 5
            gravity = Gravity.TOP or Gravity.START
            background = rounded(C.SURFACE2, dp(10).toFloat())
            setPadding(dp(10), dp(10), dp(10), dp(10))
            inputType = InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_FLAG_MULTI_LINE or InputType.TYPE_TEXT_FLAG_CAP_SENTENCES
        }
        box.addView(et, llp(MATCH, WRAP))
        var font = initial.font
        var bold = initial.bold
        var italic = initial.italic
        var size = initial.size
        var colour = initial.color
        val fonts = listOf(
            TextData.FONT_SANS to R.string.text_font_sans,
            TextData.FONT_SERIF to R.string.text_font_serif,
            TextData.FONT_MONO to R.string.text_font_mono
        )
        val fontRow = hbox()
        fun rebuildFontRow() {
            fontRow.removeAllViews()
            for ((f, res) in fonts) fontRow.addView(chip(getString(res), font == f) { font = f; rebuildFontRow() },
                llp(WRAP, WRAP).apply { rightMargin = dp(6) })
        }
        rebuildFontRow()
        box.addView(fontRow, llp(MATCH, WRAP).apply { topMargin = dp(12) })
        val styleRow = hbox()
        fun rebuildStyleRow() {
            styleRow.removeAllViews()
            styleRow.addView(chip(getString(R.string.text_bold), bold) { bold = !bold; rebuildStyleRow() },
                llp(WRAP, WRAP).apply { rightMargin = dp(6) })
            styleRow.addView(chip(getString(R.string.text_italic), italic) { italic = !italic; rebuildStyleRow() },
                llp(WRAP, WRAP))
        }
        rebuildStyleRow()
        box.addView(styleRow, llp(MATCH, WRAP).apply { topMargin = dp(6) })
        box.addView(sliderRow(getString(R.string.text_size), 392, (size - 8f).roundToInt().coerceIn(0, 392), { "${it + 8}px" }) {
            size = (it + 8).toFloat()
        })
        val presets = intArrayOf(
            0xFF1F1E1B.toInt(), 0xFFFFFFFF.toInt(), 0xFFD32F2F.toInt(), 0xFFFF9800.toInt(),
            0xFFFFEB3B.toInt(), 0xFF4CAF50.toInt(), 0xFF3B6FD8.toInt(), 0xFF9C27B0.toInt()
        )
        val colourRow = hbox()
        fun rebuildColourRow() {
            colourRow.removeAllViews()
            for (pc in presets) colourRow.addView(View(this).apply {
                background = rounded(pc, dp(12).toFloat(), if (pc == colour) C.ACCENT else C.STROKE, if (pc == colour) dp(2) else 1)
                setOnClickListener { colour = pc; rebuildColourRow() }
            }, llp(dp(30), dp(30)).apply { rightMargin = dp(6) })
        }
        rebuildColourRow()
        box.addView(colourRow, llp(MATCH, WRAP).apply { topMargin = dp(10) })
        dialogBuilder().setTitle(if (layer == null) R.string.text_new else R.string.text_edit).setView(box)
            .setPositiveButton(R.string.ok) { _, _ ->
                val txt = et.text.toString()
                if (layer == null) {
                    if (txt.isBlank()) return@setPositiveButton
                    addTextLayer(TextData(txt, font, size, colour, bold, italic, initial.x, initial.y))
                    return@setPositiveButton
                }
                val oldText = layer.text?.copy() ?: return@setPositiveButton
                if (txt.isBlank()) {
                    // Emptying the text removes it from the layer (undoable).
                    val oldProps = layer.props()
                    layer.text = null
                    layer.name = d.nextLayerName(getString(R.string.layer))
                    layer.thumbDirty = true
                    d.undo.push(GroupEdit(listOf(TextEdit(layer, oldText), PropsEdit(layer, oldProps))))
                    afterDocChange(); redraw(); layersPanel?.refresh()
                    return@setPositiveButton
                }
                val newData = oldText.copy(text = txt, font = font, size = size, color = colour, bold = bold, italic = italic)
                if (newData == oldText) return@setPositiveButton
                rememberTextDefaults(newData)
                val oldProps = layer.props()
                layer.text = newData
                layer.name = textLayerName(txt)
                layer.thumbDirty = true
                d.undo.push(GroupEdit(listOf(TextEdit(layer, oldText), PropsEdit(layer, oldProps))))
                afterDocChange(); redraw(); layersPanel?.refresh()
                onStrokeCommitted()
            }
            .setNegativeButton(R.string.cancel, null)
            .show()
        et.requestFocus()
    }

    override fun onViewChanged() {
        updateZoomLabel()
        updateAngleLabel()
        // v8 step 7 — the minimap's viewport rectangle follows every pan/zoom.
        minimap?.invalidate()
        // Live zoom % / current layer are shown in the View panel (and in Settings).
        if (openPanel == "view") {
            val d = doc
            viewZoomValue?.text = "${(canvas.currentScale() * 100).roundToInt()}%"
            viewLayerValue?.text = d?.active?.name ?: ""
        }
    }

    override fun onUndoGesture() = doUndo()
    override fun onRedoGesture() = doRedo()

    override fun onGestureAction(action: String) {
        val a = QuickAction.byId(action) ?: return
        runQuickAction(a)
    }

    /** v8 step 7 — run one QuickAction (pie selection or gesture shortcut). */
    internal fun runQuickAction(a: QuickAction) {
        when (a) {
            QuickAction.BRUSH -> selectTool(CanvasView.Tool.BRUSH, openIfSame = false)
            QuickAction.ERASER -> selectTool(CanvasView.Tool.ERASER, openIfSame = false)
            QuickAction.SMUDGE -> selectTool(CanvasView.Tool.SMUDGE, openIfSame = false)
            QuickAction.FILL -> selectTool(CanvasView.Tool.FILL, openIfSame = false)
            QuickAction.SELECT -> selectTool(CanvasView.Tool.SELECT, openIfSame = false)
            QuickAction.SHAPE -> selectTool(CanvasView.Tool.SHAPE, openIfSame = false)
            QuickAction.TEXT -> selectTool(CanvasView.Tool.TEXT, openIfSame = false)
            QuickAction.COLOUR -> showPanel("color")
            QuickAction.DROPPER -> armEyedropper()
            QuickAction.UNDO -> doUndo()
            QuickAction.REDO -> doRedo()
            QuickAction.LAYERS -> togglePanel("layers")
            QuickAction.ZOOM -> canvas.fitToScreen()
            QuickAction.FLIP -> canvas.flip()
            QuickAction.ROTATE -> canvas.resetRotation()
            QuickAction.SAVE -> { saveNow(); flash(getString(R.string.saved)) }
            QuickAction.SETTINGS -> openSettings()
        }
    }

    override fun onQuickMenuRequested(x: Float, y: Float) {
        if (quickPie != null || !::root.isInitialized) return
        val pie = QuickPieView(this, prefs.quickPieActions(), x, y,
            onAction = { a -> closeQuickPie(); runQuickAction(a) },
            onMore = { closeQuickPie(); showQuickMenuEditor(this, prefs) },
            onClose = { closeQuickPie() })
        root.addView(pie, FrameLayout.LayoutParams(MATCH, MATCH))
        quickPie = pie
        canvas.quickPieForwarder = { ev -> pie.onTouchEvent(ev) }
        pie.performHapticFeedback(android.view.HapticFeedbackConstants.LONG_PRESS)
    }

    internal fun closeQuickPie() {
        quickPie?.let { root.removeView(it) }
        quickPie = null
        if (::canvas.isInitialized) canvas.quickPieForwarder = null
    }

    internal fun updateMinimap() {
        viewMinimapSwitch?.let { sw ->
            if (sw.isChecked != prefs.minimapShown) {
                syncingMinimapSwitch = true
                sw.isChecked = prefs.minimapShown
                syncingMinimapSwitch = false
            }
        }
        minimap?.let { ui.removeView(it) }
        minimap = null
        if (!prefs.minimapShown || !::canvas.isInitialized || doc == null) return
        val d = doc!!
        val w = dp(112)
        val h = min(dp(200), dp(20) + (w * d.height.toFloat() / max(1, d.width)).toInt()).coerceAtLeast(dp(48))
        val mm = MinimapView(this, canvas)
        mm.onClose = { prefs.minimapShown = false; updateMinimap() }
        mm.onMoved = { fx, fy -> prefs.minimapX = fx; prefs.minimapY = fy }
        val vertical = prefs.verticalMode
        val hasPos = prefs.minimapX >= 0f && prefs.minimapY >= 0f
        val gravity = if (hasPos) Gravity.TOP or Gravity.START
            else if (vertical) Gravity.BOTTOM or Gravity.START
            else Gravity.CENTER_VERTICAL or (if (prefs.leftHanded) Gravity.START else Gravity.END)
        val lp = flp(w, h, gravity).apply {
            if (!hasPos && vertical) { bottomMargin = dp(78); leftMargin = dp(10); rightMargin = dp(10) }
            else if (!hasPos) { leftMargin = dp(10); rightMargin = dp(10) }
        }
        val panelIdx = if (::panelHost.isInitialized) ui.indexOfChild(panelHost) else -1
        if (panelIdx >= 0) ui.addView(mm, panelIdx, lp) else ui.addView(mm, lp)
        mm.visibility = if (uiHidden) View.GONE else if (hasPos) View.INVISIBLE else View.VISIBLE
        minimap = mm
        mm.refreshThumb()
        if (hasPos) {
            // The saved spot is a fraction of the available travel, so apply
            // it once laid out, when ui's size is known.
            mm.post {
                val m = minimap ?: return@post
                if (m !== mm) return@post
                val lp2 = m.layoutParams as? FrameLayout.LayoutParams ?: return@post
                lp2.gravity = Gravity.TOP or Gravity.START
                lp2.leftMargin = (prefs.minimapX * max(0, ui.width - ui.paddingLeft - ui.paddingRight - m.width)).toInt().coerceAtLeast(0)
                lp2.topMargin = (prefs.minimapY * max(0, ui.height - ui.paddingTop - ui.paddingBottom - m.height)).toInt().coerceAtLeast(0)
                lp2.bottomMargin = 0
                lp2.rightMargin = 0
                m.layoutParams = lp2
                m.visibility = if (uiHidden) View.GONE else View.VISIBLE
            }
            return
        }
        // The portrait side column is centred on the same (left) edge: if the
        // minimap reaches up into it, shrink the minimap so it sits below the
        // column instead of overlapping it. The thumbnail letterboxes inside
        // the smaller box, so it stays correct.
        if (vertical) mm.post {
            val m = minimap ?: return@post
            if (m !== mm || !::sideBar.isInitialized || sideBar.visibility != View.VISIBLE) return@post
            val loc = IntArray(2); m.getLocationOnScreen(loc)
            val sloc = IntArray(2); sideBar.getLocationOnScreen(sloc)
            val overlap = (sloc[1] + sideBar.height) - loc[1]
            if (overlap > 0) {
                val lp2 = m.layoutParams
                val newH = (m.height - overlap - dp(8)).coerceAtLeast(dp(64))
                if (newH < m.height) { lp2.height = newH; m.layoutParams = lp2 }
            }
        }
    }

    override fun onStylusSeen() {
        if (prefs.spenSupported) return
        prefs.spenSupported = true
        prefs.spenOnly = true
        applyCanvasSettings()
        spenBtn.visibility = View.VISIBLE; spenDivider.visibility = View.VISIBLE
        flash(getString(R.string.spen_detected))
    }

    override fun onLayerBlocked() = flash(getString(R.string.layer_blocked))

    override fun onSelectionChanged(active: Boolean) {
        selBar.visibility = if (active && !uiHidden) View.VISIBLE else View.GONE
        syncWarpButton()
        if (active) { closePanel(); flash(getString(R.string.sel_move_hint)) }
        layersPanel?.refreshThumbs()
    }

    override fun onNothingSelected() = flash(getString(R.string.sel_nothing))
    override fun onLassoFill(pts: FloatArray) = lassoFill(pts)
    override fun onCloneSourceSet() = flash(getString(R.string.clone_source_set))
    override fun onCloneNeedsSource() = flash(getString(R.string.clone_hint_short))
    override fun onRulerMoved() { canvas.ruler.save(prefs) }

    override fun onGuidesChanged() {
        canvas.guides.save(prefs)
        canvas.invalidate()
        flash(getString(R.string.custom_grid_info, canvas.guides.custom.size))
    }

    override fun onVpChanged() {
        canvas.guides.save(prefs)
        canvas.invalidate()
    }

    /** Guards against a rare framework crash while hover events reach views that are being rebuilt. */
    override fun dispatchGenericMotionEvent(ev: android.view.MotionEvent): Boolean =
        try { super.dispatchGenericMotionEvent(ev) } catch (e: NullPointerException) { Log.w("InkNest", "hover", e); false }

    override fun onShapeSnapped(kind: QuickShape.Kind) = flash(getString(when (kind) {
        QuickShape.Kind.LINE -> R.string.snap_line; QuickShape.Kind.POLYLINE -> R.string.snap_polyline
        QuickShape.Kind.TRIANGLE -> R.string.snap_triangle; QuickShape.Kind.RECT -> R.string.snap_rect
        QuickShape.Kind.POLYGON -> R.string.snap_polygon; QuickShape.Kind.CIRCLE -> R.string.snap_circle
        QuickShape.Kind.ELLIPSE -> R.string.snap_ellipse
    }))

    // ------------------------------------------------------------ images, reference, export

    fun requestLayerImage() {
        val d = doc ?: return
        if (d.layers.size >= d.maxLayers()) { toast(getString(R.string.layer_limit, d.maxLayers())); return }
        startActivityForResult(Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), REQ_LAYER_IMG)
    }

    fun pickReferenceImage() {
        startActivityForResult(Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), REQ_REF)
    }

    // adjustments / filters / timelapse / PSD: state here, code in DrawExtras.kt
    internal fun canvasReady() = ::canvas.isInitialized
    internal val adj = FloatArray(5) // hue, saturation, brightness, contrast, warmth (-1..1)
    internal var adjInvert = false
    internal var adjGray = false
    internal var adjLayer: Layer? = null
    internal var filterKind = Filters.Kind.BLUR
    internal var filterBlur = 4
    internal var filterSharp = 50
    internal var filterNoise = 30
    internal var filterCurve = 100
    internal var filterLevels = 100
    internal var filterMap = 100
    // ------------------------------------------------------------ drawing sounds

    override fun onSoundStart(brush: Brush, kind: ToolKind) {
        if (!::sound.isInitialized || !sound.enabled) return
        try { sound.start(sound.voiceFor(brush, kind)) } catch (_: Throwable) { }
    }

    override fun onSoundSpeed(pxPerSec: Float) {
        if (::sound.isInitialized) sound.speed(pxPerSec)
    }

    override fun onSoundStop() {
        if (::sound.isInitialized) sound.stop()
    }

    // custom shapes / brush import: state here, code in DrawExtras.kt
    internal var exportingBrush: Brush? = null
    internal fun toggleReference() {
        if (references.isEmpty()) { pickReferenceImage(); return }
        // v8 step 8 — the button adds another reference now; closing is per-window (×) or all at once here.
        val items = arrayOf(getString(R.string.ref_add), getString(R.string.ref_close_all))
        dialogBuilder().setTitle(R.string.reference).setItems(items) { _, w ->
            if (w == 0) pickReferenceImage() else closeReference()
        }.show()
    }

    /** Closes every reference window and deletes its saved image. */
    fun closeReference() {
        for (w in references.toList()) closeReferenceWindow(w)
        updateGridButton()
    }

    /** Closes one window (its × button) and deletes its saved image. */
    fun closeReferenceWindow(w: ReferenceWindow) {
        references.remove(w)
        w.remove()
        try { ReferenceStore.remove(dir, w.state) } catch (_: Throwable) { }
        saveReferences()
        updateGridButton()
    }

    /** Persists the open references (file, opacity, flip, rotation, position, size). */
    fun saveReferences() {
        if (!::dir.isInitialized) return
        try { ReferenceStore.save(dir, references.map { it.currentState() }) } catch (_: Throwable) { }
    }

    /** Re-opens the references saved with this project, each as its own window. */
    internal fun restoreReferences() {
        worker.execute {
            val states = try { ReferenceStore.load(dir) } catch (_: Throwable) { emptyList() }
            if (states.isEmpty()) return@execute
            val loaded = states.mapNotNull { st ->
                val b = try { ReferenceStore.loadBitmap(dir, st) } catch (_: Throwable) { null }
                if (b == null) null else st to b
            }
            runOnUiThread {
                if (isFinishing || isDestroyed || !::ui.isInitialized) { loaded.forEach { it.second.recycle() }; return@runOnUiThread }
                for ((st, b) in loaded) {
                    val w = ReferenceWindow(this, ui, st, { saveReferences() }, { closeReferenceWindow(it) })
                    w.setBitmap(b)
                    references.add(w)
                }
                updateGridButton()
            }
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        if (resultCode != RESULT_OK || data == null) return
        if (requestCode == REQ_VOICE) {
            val txt = data.getStringArrayListExtra(android.speech.RecognizerIntent.EXTRA_RESULTS)?.firstOrNull()
            if (txt != null) assistant?.onVoice(txt)
            return
        }
        if (requestCode == REQ_PRACTICE) {
            val list = ArrayList<Uri>()
            data.clipData?.let { cd -> for (i in 0 until cd.itemCount) list.add(cd.getItemAt(i).uri) }
            if (list.isEmpty()) data.data?.let { list.add(it) }
            startPractice(list)
            return
        }
        if (requestCode == REQ_BRUSH_FILE) {
            val list = ArrayList<Uri>()
            data.clipData?.let { cd -> for (i in 0 until cd.itemCount) list.add(cd.getItemAt(i).uri) }
            if (list.isEmpty()) data.data?.let { list.add(it) }
            if (list.isNotEmpty()) runBrushImport(list, REQ_BRUSH_FILE)
            return
        }
        val uri = data.data ?: return
        when (requestCode) {
            REQ_BRUSH_IMAGE, REQ_PATTERN -> runBrushImport(listOf(uri), requestCode)
            REQ_BRUSH_EXPORT -> exportingBrush?.let { b ->
                worker.execute {
                    val ok = try { contentResolver.openOutputStream(uri)?.use { BrushImport.export(b, it) } != null } catch (e: Throwable) { false }
                    runOnUiThread { if (!isFinishing && !isDestroyed) toast(getString(if (ok) R.string.brush_exported else R.string.err_save)) }
                }
            }
            REQ_PSD -> exportPsd(uri)
            REQ_SVG -> exportSvg(uri)
            REQ_TRACE -> loadTrace(uri)
            REQ_PALETTE_IMG -> colorPanel?.paletteFromImage(uri)
            REQ_PALETTE -> colorPanel?.importPalette(uri)
            REQ_REF -> worker.execute {
                val b = ImageUtil.decode(this, uri, 2048)
                // Save the image into the project folder first (worker thread):
                // the window owns the bitmap from here on.
                val idx = references.size
                val st = if (b == null) null else ReferenceStore.addImage(dir, b, 72 + idx * 24, 80 + idx * 24)
                runOnUiThread {
                    if (isFinishing || isDestroyed) { b?.recycle(); return@runOnUiThread }
                    if (b == null || st == null) { b?.recycle(); toast(getString(R.string.err_image)); return@runOnUiThread }
                    val w = ReferenceWindow(this, ui, st, { saveReferences() }, { closeReferenceWindow(it) })
                    w.setBitmap(b)
                    references.add(w)
                    saveReferences()
                    updateGridButton()
                }
            }
            REQ_LAYER_IMG -> importImageLayer(uri)
            REQ_COLOURING_PAGE -> importColouringPage(uri)
            REQ_EXPORT_PROJECT -> ProjectStore.io.execute {
                val ok = try {
                    contentResolver.openOutputStream(uri)?.use { ProjectStore.exportZip(dir, it, prefs.includeTimelapseInExport) } != null
                } catch (e: Exception) { false }
                runOnUiThread { if (!isFinishing && !isDestroyed) toast(getString(if (ok) R.string.saved_project else R.string.err_save)) }
            }
        }
    }

    fun requestColouringPage() {
        val d = doc ?: return
        // The import adds two layers (Line Art + Colour).
        if (d.layers.size + 2 > d.maxLayers()) { toast(getString(R.string.layer_limit, d.maxLayers())); return }
        startActivityForResult(Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), REQ_COLOURING_PAGE)
    }

    internal fun importColouringPage(uri: Uri) {
        val d = doc ?: return
        showBusy(true)
        worker.execute {
            val raw = ImageUtil.decode(this, uri, max(d.width, d.height))
            val art = raw?.let { try { ImageUtil.toLineArt(it) } catch (t: Throwable) { null } }
            raw?.recycle()
            runOnUiThread {
                showBusy(false)
                if (isFinishing || isDestroyed) { art?.recycle(); return@runOnUiThread }
                if (art == null) { toast(getString(R.string.err_image)); return@runOnUiThread }
                val e = LayerStack(ArrayList(d.layers), d.activeIndex)
                val colouringEdit = ColouringEdit(d.colouringMode, d.lineArtUid)
                val oldArt = d.lineArtLayer()
                val oldArtProps = oldArt?.props()
                val lineArt = d.createLayer(getString(R.string.line_art))
                try { ImageUtil.placeFit(d, lineArt, art) } catch (t: Throwable) { art.recycle(); toast(getString(R.string.err_memory)); return@runOnUiThread }
                art.recycle()
                oldArt?.let { it.locked = false }
                d.layers.add(lineArt)
                val colour = d.createLayer(getString(R.string.colour_layer))
                d.layers.add(d.layers.size - 1, colour)
                d.lineArtUid = lineArt.uid
                d.colouringMode = true
                d.activeIndex = d.layers.indexOf(colour)
                val undoItems = ArrayList<UndoEntry>()
                undoItems.add(e)
                undoItems.add(colouringEdit)
                if (oldArt != null && oldArtProps != null) undoItems.add(PropsEdit(oldArt, oldArtProps))
                d.undo.push(GroupEdit(undoItems))
                selectTool(CanvasView.Tool.FILL, openIfSame = false)
                afterDocChange(); canvas.invalidate(); layersPanel?.refresh()
                updateColourChip()
                flash(getString(R.string.colouring_page_imported))
            }
        }
    }

    internal fun importImageLayer(uri: Uri) {
        val d = doc ?: return
        showBusy(true)
        worker.execute {
            val b = ImageUtil.decode(this, uri, max(d.width, d.height))
            runOnUiThread {
                showBusy(false)
                if (isFinishing || isDestroyed) { b?.recycle(); return@runOnUiThread }
                if (b == null) { toast(getString(R.string.err_image)); return@runOnUiThread }
                val e = LayerStack(ArrayList(d.layers), d.activeIndex)
                val l = d.createLayer(getString(R.string.image_layer))
                try { ImageUtil.placeFit(d, l, b) } catch (t: Throwable) { b.recycle(); toast(getString(R.string.err_memory)); return@runOnUiThread }
                d.layers.add(d.activeIndex + 1, l)
                d.activeIndex += 1
                d.adoptGroup(d.activeIndex)
                d.undo.push(e)
                b.recycle()
                afterDocChange(); canvas.invalidate(); layersPanel?.refresh()
            }
        }
    }

    internal fun stamp(): String = SimpleDateFormat("yyyyMMdd_HHmmss", Locale.US).format(Date())

    internal fun exportImage(jpg: Boolean, paper: Boolean) {
        val d = doc ?: return
        showBusy(true)
        val base = ImageUtil.safeName(name) + "_" + stamp()
        // renderComposite on the main thread froze the UI for seconds on a big canvas
        // (and could trip an ANR). Rendering on the worker matches how timelapse capture
        // already works; the busy overlay blocks input while it runs.
        worker.execute {
            val bmp = try { Renderer.renderComposite(d, paper, 1f) } catch (e: Throwable) { null }
            if (bmp == null) { runOnUiThread { if (!isFinishing && !isDestroyed) { showBusy(false); toast(getString(R.string.err_memory)) } }; return@execute }
            try { Signature.apply(prefs, bmp) } catch (_: Throwable) { }
            val ok = ImageUtil.saveToGallery(this, bmp, base, jpg)
            bmp.recycle()
            runOnUiThread { if (!isFinishing && !isDestroyed) { showBusy(false); toast(getString(if (ok) R.string.saved_gallery else R.string.err_save)) } }
        }
    }

    internal fun exportProject() {
        // exportPsd() commits a floating selection first; exportProject() didn't, so the
        // exported .inknest was missing the selection's pixels (and saveNow() deferred).
        if (::canvas.isInitialized && canvas.floating != null) canvas.commitSelection()
        saveNow()
        val fname = ImageUtil.safeName(name) + ".inknest"
        val tree = prefs.exportTree
        if (tree != null) {
            ProjectStore.io.execute {
                val ok = try {
                    val out = ImageUtil.createInTree(this, Uri.parse(tree), fname)
                    out != null && (contentResolver.openOutputStream(out)?.use { ProjectStore.exportZip(dir, it, prefs.includeTimelapseInExport) } != null)
                } catch (e: Exception) { false }
                runOnUiThread { if (ok) toast(getString(R.string.saved_project_folder)) else pickExportLocation(fname) }
            }
        } else pickExportLocation(fname)
    }

    internal fun pickExportLocation(fname: String) {
        val i = Intent(Intent.ACTION_CREATE_DOCUMENT)
            .addCategory(Intent.CATEGORY_OPENABLE)
            .setType("application/octet-stream")
            .putExtra(Intent.EXTRA_TITLE, fname)
        startActivityForResult(i, REQ_EXPORT_PROJECT)
    }
}
