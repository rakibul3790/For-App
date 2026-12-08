package com.rakib.inknest

import android.content.Context
import android.content.Intent
import android.graphics.Canvas
import android.graphics.Paint
import android.graphics.Path
import android.graphics.Typeface
import android.net.Uri
import android.os.Bundle
import android.provider.DocumentsContract
import android.view.Gravity
import android.view.View
import android.view.WindowInsets
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.Switch
import kotlin.math.exp
import kotlin.math.pow

class SettingsActivity : BaseActivity() {
    companion object { const val REQ_TREE = 21; const val REQ_SOUND = 22; const val REQ_BACKUP_FILE = 23; const val REQ_RESTORE_FILE = 24 }

    private lateinit var body: LinearLayout
    /** v8 step 8 — storage numbers, measured once on a worker thread (a disk walk). */
    private var storageInfo: BackupStore.StorageInfo? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.setDecorFitsSystemWindows(false)
        val root = LinearLayout(this)
        root.orientation = LinearLayout.VERTICAL
        root.setBackgroundColor(C.BG)
        root.setOnApplyWindowInsetsListener { v, ins ->
            val i = ins.getInsets(WindowInsets.Type.systemBars() or WindowInsets.Type.displayCutout())
            v.setPadding(i.left, i.top, i.right, i.bottom)
            ins
        }
        setContentView(root)
        val head = hbox()
        head.setPadding(dp(8), dp(10), dp(16), dp(2))
        head.addView(IconButton(this, Icon.BACK).onClick { finish() }, llp(dp(46), dp(46)))
        head.addView(label(getString(R.string.settings), 26f, C.TEXT, true).apply {
            typeface = Typeface.create(Typeface.SERIF, Typeface.BOLD)
        }, llp(0, WRAP, 1f).apply { leftMargin = dp(6) })
        root.addView(head, llp(MATCH, WRAP))
        val sv = ScrollView(this)
        body = vbox()
        body.setPadding(dp(16), 0, dp(16), dp(32))
        sv.addView(body, FrameLayout.LayoutParams(MATCH, WRAP))
        root.addView(sv, llp(MATCH, 0, 1f))
        build()
        ProjectStore.io.execute {
            val info = try { BackupStore.storageInfo(this) } catch (_: Throwable) { null }
            runOnUiThread { if (!isFinishing && !isDestroyed && info != null) { storageInfo = info; build() } }
        }
    }

    // ------------------------------------------------------------ building blocks

    private fun group(title: String): LinearLayout {
        body.addView(label(title.uppercase(), 11f, C.TEXT2, true).apply {
            letterSpacing = 0.08f
            setPadding(dp(6), dp(20), 0, dp(8))
        })
        val g = vbox()
        g.background = rounded(C.PANEL, dp(20).toFloat(), C.STROKE, 1)
        g.elevation = dp(1).toFloat()
        g.setPadding(dp(4), dp(4), dp(4), dp(4))
        body.addView(g, llp(MATCH, WRAP))
        return g
    }

    private fun divider(g: LinearLayout) {
        if (g.childCount == 0) return
        g.addView(View(this).apply { setBackgroundColor(C.STROKE) }, llp(MATCH, 1).apply { leftMargin = dp(60); rightMargin = dp(12) })
    }

    private fun iconTile(icon: Icon): View {
        val f = FrameLayout(this)
        f.background = rounded(C.ACCENT_DIM, dp(12).toFloat())
        f.addView(ImageView(this).apply { setImageDrawable(IconDrawable(icon, C.ACCENT)) }, FrameLayout.LayoutParams(dp(20), dp(20), Gravity.CENTER))
        return f
    }

    /** A settings row: icon, title, optional subtitle, and something on the right. */
    private fun row(g: LinearLayout, icon: Icon, title: String, sub: String?, right: View?, onClick: (() -> Unit)? = null): LinearLayout {
        divider(g)
        val r = hbox()
        r.setPadding(dp(10), dp(10), dp(12), dp(10))
        r.addView(iconTile(icon), llp(dp(38), dp(38)))
        val t = vbox()
        t.addView(label(title, 15f, C.TEXT, true))
        if (sub != null) t.addView(label(sub, 12f, C.TEXT2).apply { setPadding(0, dp(2), 0, 0) })
        r.addView(t, llp(0, WRAP, 1f).apply { leftMargin = dp(12); rightMargin = dp(8) })
        if (right != null) r.addView(right)
        if (onClick != null) {
            r.background = android.graphics.drawable.RippleDrawable(android.content.res.ColorStateList.valueOf(0x14000000), null, rounded(0xFFFFFFFF.toInt(), dp(16).toFloat()))
            r.setOnClickListener { onClick() }
        }
        g.addView(r, llp(MATCH, WRAP))
        return r
    }

    private fun switchRow(g: LinearLayout, icon: Icon, title: String, sub: String?, checked: Boolean, onChange: (Boolean) -> Unit) {
        val sw = Switch(this)
        sw.isChecked = checked
        tintSwitch(sw)
        sw.setOnCheckedChangeListener { _, b -> onChange(b) }
        row(g, icon, title, sub, sw) { sw.toggle() }
    }

    private fun chevron(): View = ImageView(this).apply {
        setImageDrawable(IconDrawable(Icon.CHEVRON_RIGHT, C.TEXT2))
        layoutParams = llp(dp(20), dp(20))
    }

    private fun valueText(t: String): View = label(t, 13f, C.ACCENT, true)

    // ------------------------------------------------------------ content

    private fun build() {
        body.removeAllViews()

        // App card
        val card = hbox()
        card.background = rounded(C.PANEL, dp(22).toFloat(), C.STROKE, 1)
        card.elevation = dp(1).toFloat()
        card.setPadding(dp(14), dp(14), dp(14), dp(14))
        val logo = FrameLayout(this)
        logo.background = rounded(C.SURFACE2, dp(16).toFloat(), C.STROKE, 1)
        logo.addView(ImageView(this).apply { setImageResource(R.drawable.ic_launcher_fg); scaleType = ImageView.ScaleType.CENTER_CROP },
            FrameLayout.LayoutParams(MATCH, MATCH))
        logo.clipToOutline = true
        card.addView(logo, llp(dp(56), dp(56)))
        val ct = vbox()
        ct.addView(label("InkNest", 20f, C.TEXT, true).apply { typeface = Typeface.create(Typeface.SERIF, Typeface.BOLD) })
        val ver = try { packageManager.getPackageInfo(packageName, 0).versionName } catch (e: Exception) { "" }
        ct.addView(label(getString(R.string.version_line, ver ?: ""), 12f, C.TEXT2))
        card.addView(ct, llp(0, WRAP, 1f).apply { leftMargin = dp(14) })
        body.addView(card, llp(MATCH, WRAP).apply { topMargin = dp(8) })

        // Current project — sent by the drawing screen (the top bar carries no
        // project name / zoom text any more). Only shown when opened from a canvas.
        val projName = intent.getStringExtra("proj_name")
        if (projName != null) {
            val proj = group(getString(R.string.project_name))
            row(proj, Icon.FILE, getString(R.string.project_name), null, valueText(projName))
            row(proj, Icon.FULLSCREEN, getString(R.string.zoom), null, valueText(intent.getStringExtra("proj_zoom") ?: ""))
            row(proj, Icon.LAYERS, getString(R.string.layer), null, valueText(intent.getStringExtra("proj_layer") ?: ""))
            val projSize = intent.getStringExtra("proj_size")
            if (!projSize.isNullOrEmpty()) row(proj, Icon.CANVAS, getString(R.string.canvas_size), null, valueText(projSize))
        }

        // S Pen and pressure
        val pen = group(getString(R.string.spen_section))
        if (prefs.spenSupported) {
            switchRow(pen, Icon.PEN, getString(R.string.spen_only), getString(R.string.spen_only_hint), prefs.spenOnly) { prefs.spenOnly = it }
            val opts = listOf("eraser" to R.string.btn_eraser, "eyedropper" to R.string.btn_eyedropper, "none" to R.string.btn_none)
            val cur = opts.firstOrNull { it.first == prefs.spenButton }?.second ?: R.string.btn_eraser
            row(pen, Icon.GESTURE, getString(R.string.spen_button), getString(R.string.spen_button_hint), valueText(getString(cur))) {
                dialogBuilder().setTitle(R.string.spen_button).setItems(opts.map { getString(it.second) }.toTypedArray()) { _, w ->
                    prefs.spenButton = opts[w].first; build()
                }.show()
            }
        } else {
            row(pen, Icon.PEN, getString(R.string.spen_section), getString(R.string.spen_none), null)
        }
        divider(pen)
        val curveBox = vbox()
        curveBox.setPadding(dp(10), dp(10), dp(12), dp(8))
        val ch = hbox()
        ch.addView(iconTile(Icon.TUNE), llp(dp(38), dp(38)))
        val tt = vbox()
        tt.addView(label(getString(R.string.pressure_curve), 15f, C.TEXT, true))
        tt.addView(label(getString(R.string.pressure_hint), 12f, C.TEXT2))
        ch.addView(tt, llp(0, WRAP, 1f).apply { leftMargin = dp(12) })
        curveBox.addView(ch)
        val curve = CurveView(this)
        curve.gamma = prefs.gamma
        curveBox.addView(curve, llp(MATCH, dp(96)).apply { topMargin = dp(8); leftMargin = dp(50) })
        curveBox.addView(sliderRow(getString(R.string.pressure_soft_firm), 100, (prefs.pressureCurve * 100).toInt(), { "$it" }) {
            prefs.pressureCurve = it / 100f
            curve.gamma = exp((prefs.pressureCurve - 0.5f) * 2.2f)
            curve.invalidate()
        }.apply { setPadding(dp(50), 0, 0, 0) })
        pen.addView(curveBox, llp(MATCH, WRAP))

        // S Pen pointer
        val ptr = group(getString(R.string.pointer_section))
        val styles = listOf(
            "outline" to R.string.pointer_outline, "crosshair" to R.string.pointer_crosshair, "dot" to R.string.pointer_dot,
            "outline_cross" to R.string.pointer_outline_cross, "system" to R.string.pointer_system, "none" to R.string.pointer_none
        )
        val curStyle = styles.firstOrNull { it.first == prefs.pointerStyle }?.second ?: R.string.pointer_outline
        row(ptr, Icon.POINTER, getString(R.string.pointer_style), getString(R.string.pointer_style_hint), valueText(getString(curStyle))) {
            dialogBuilder().setTitle(R.string.pointer_style).setItems(styles.map { getString(it.second) }.toTypedArray()) { _, w ->
                prefs.pointerStyle = styles[w].first; build()
            }.show()
        }
        switchRow(ptr, Icon.CROSSHAIR, getString(R.string.pointer_tool_icon), getString(R.string.pointer_tool_icon_hint), prefs.pointerToolIcon) { prefs.pointerToolIcon = it }

        // Drawing sounds
        val snd = group(getString(R.string.sound_section))
        switchRow(snd, Icon.VOLUME, getString(R.string.drawing_sounds), getString(R.string.drawing_sounds_hint), prefs.soundEnabled) { prefs.soundEnabled = it }
        divider(snd)
        val vol = sliderRow(getString(R.string.sound_volume), 100, (prefs.soundVolume * 100).toInt(), { "$it%" }) { prefs.soundVolume = it / 100f }
        vol.setPadding(dp(60), dp(4), dp(12), dp(8))
        snd.addView(vol, llp(MATCH, WRAP))
        val custom = prefs.customSound
        row(snd, Icon.MUSIC, getString(R.string.custom_sound),
            if (custom.isEmpty()) getString(R.string.custom_sound_none) else getString(R.string.custom_sound_set), chevron()) {
            val i = Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("audio/*")
            startActivityForResult(i, REQ_SOUND)
        }
        if (custom.isNotEmpty()) row(snd, Icon.CLOSE, getString(R.string.custom_sound_clear), null, null) { prefs.customSound = ""; build() }

        // Timelapse
        val tl = group(getString(R.string.timelapse))
        switchRow(tl, Icon.FILE, getString(R.string.record_timelapse), getString(R.string.record_timelapse_hint), prefs.timelapseEnabled) { prefs.timelapseEnabled = it }
        // v8 step 8 — timelapse frames travel inside .inknest exports when this is on.
        switchRow(tl, Icon.FILE, getString(R.string.tl_include_frames), getString(R.string.tl_include_frames_hint), prefs.includeTimelapseInExport) { prefs.includeTimelapseInExport = it }

        val ges = group(getString(R.string.gestures))
        fun gesturePicker(titleRes: Int, current: String, onPick: (String) -> Unit) {
            row(ges, Icon.GESTURE, getString(titleRes), null, valueText(QuickActions.gestureLabel(this, current))) {
                dialogBuilder().setTitle(titleRes)
                    .setItems(QuickActions.GESTURE_CHOICES.map { QuickActions.gestureLabel(this, it) }.toTypedArray()) { _, w ->
                        onPick(QuickActions.GESTURE_CHOICES[w]); build()
                    }.show()
            }
        }
        gesturePicker(R.string.two_finger_tap, prefs.twoFingerAction) { prefs.twoFingerAction = it }
        gesturePicker(R.string.three_finger_tap, prefs.threeFingerAction) { prefs.threeFingerAction = it }
        gesturePicker(R.string.long_press_canvas, prefs.longPressAction) { prefs.longPressAction = it }
        row(ges, Icon.MORE, getString(R.string.quick_menu), getString(R.string.quick_menu_hint), chevron()) {
            showQuickMenuEditor(this, prefs)
        }
        row(ges, Icon.PAN, getString(R.string.gestures), getString(R.string.gestures_hint), null)

        // Interface
        val ui = group(getString(R.string.interface_))
        row(ui, Icon.LANGUAGE, getString(R.string.language), getString(R.string.language_hint),
            valueText(if (prefs.language == "bn") "বাংলা" else "English")) {
            val opts = arrayOf("English", "বাংলা")
            dialogBuilder().setTitle(R.string.language).setItems(opts) { _, w ->
                val v = if (w == 1) "bn" else "en"
                if (v != prefs.language) { prefs.language = v; recreate() }
            }.show()
        }
        divider(ui)
        switchRow(ui, Icon.DARK, getString(R.string.dark_mode), getString(R.string.dark_mode_hint), prefs.darkMode) {
            prefs.darkMode = it
            C.applyTheme(it)
            recreate()
        }
        switchRow(ui, Icon.SWIPE, getString(R.string.left_handed), getString(R.string.left_handed_hint), prefs.leftHanded) { prefs.leftHanded = it }
        switchRow(ui, Icon.TUNE, getString(R.string.show_side_bar), getString(R.string.side_bar_hint), !prefs.sidebarHidden) { prefs.sidebarHidden = !it }
        switchRow(ui, Icon.CANVAS, getString(R.string.minimap), getString(R.string.minimap_hint), prefs.minimapShown) { prefs.minimapShown = it }

        // Files
        val files = group(getString(R.string.files))
        val tree = prefs.exportTree
        row(files, Icon.FOLDER, getString(R.string.export_folder),
            if (tree == null) getString(R.string.export_folder_none) else treeName(tree), chevron()) {
            startActivityForResult(Intent(Intent.ACTION_OPEN_DOCUMENT_TREE), REQ_TREE)
        }
        if (tree != null) row(files, Icon.CLOSE, getString(R.string.clear_export_folder), null, null) { prefs.exportTree = null; build() }
        row(files, Icon.INFO, getString(R.string.files), getString(R.string.export_folder_hint), null)

        val sig = group(getString(R.string.signature_section))
        switchRow(sig, Icon.DRAW, getString(R.string.signature_on), getString(R.string.signature_on_hint), prefs.signatureOn) { prefs.signatureOn = it }
        row(sig, Icon.PENCIL, getString(R.string.signature_text), prefs.signatureText.ifEmpty { getString(R.string.signature_text_none) }, chevron()) {
            askText(getString(R.string.signature_text), prefs.signatureText) { prefs.signatureText = it.trim(); build() }
        }
        val corners = listOf(R.string.corner_tl, R.string.corner_tr, R.string.corner_bl, R.string.corner_br)
        row(sig, Icon.MOVE, getString(R.string.signature_corner), null, valueText(getString(corners[prefs.signatureCorner.coerceIn(0, 3)]))) {
            dialogBuilder().setTitle(R.string.signature_corner).setItems(corners.map { getString(it) }.toTypedArray()) { _, w -> prefs.signatureCorner = w; build() }.show()
        }
        switchRow(sig, Icon.BRIGHTNESS, getString(R.string.signature_light), null, prefs.signatureLight) { prefs.signatureLight = it }
        val so = sliderRow(getString(R.string.opacity), 100, (prefs.signatureOpacity * 100).toInt(), { "$it%" }) { prefs.signatureOpacity = it / 100f }
        so.setPadding(dp(60), dp(4), dp(12), dp(8))
        sig.addView(so, llp(MATCH, WRAP))

        val ai = group(getString(R.string.ai_helper))
        row(ai, Icon.INFO, getString(R.string.ai_key_title), if (prefs.geminiKey.isBlank()) getString(R.string.ai_key_none) else getString(R.string.ai_key_set), chevron()) {
            askGeminiKeyDialog(prefs) { build() }
        }
        row(ai, Icon.AI, getString(R.string.ai_model), prefs.geminiModel.ifBlank { getString(R.string.ai_model_auto) }, chevron()) {
            askText(getString(R.string.ai_model), prefs.geminiModel) { prefs.geminiModel = it.trim(); GeminiClient.preferred = prefs.geminiModel; build() }
        }

        val bk = group(getString(R.string.backup_section))
        val si = storageInfo
        val last = si?.lastBackup ?: 0L
        val lastText = if (last == 0L) getString(R.string.backup_never) else BackupStore.formatDateTime(last)
        row(bk, Icon.EXPORT, getString(R.string.backup_all_now), getString(R.string.backup_last, lastText), null) {
            ProjectStore.io.execute {
                val n = try { BackupStore.backupAllNow(this) } catch (_: Throwable) { -1 }
                val info = try { BackupStore.storageInfo(this) } catch (_: Throwable) { null }
                runOnUiThread {
                    if (isFinishing || isDestroyed) return@runOnUiThread
                    if (info != null) storageInfo = info
                    if (n < 0) toast(getString(R.string.backup_failed))
                    else toast(getString(R.string.backup_all_done, n))
                    build()
                }
            }
        }
        row(bk, Icon.EXPORT, getString(R.string.backup_drive), getString(R.string.backup_drive_hint), chevron()) {
            val i = Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("application/zip")
                .putExtra(Intent.EXTRA_TITLE, "InkNest_backup_" + java.text.SimpleDateFormat("yyyyMMdd_HHmm", java.util.Locale.US).format(java.util.Date()) + ".zip")
            startActivityForResult(i, REQ_BACKUP_FILE)
        }
        row(bk, Icon.IMPORT, getString(R.string.restore_drive), getString(R.string.restore_drive_hint), chevron()) {
            val i = Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*")
            startActivityForResult(i, REQ_RESTORE_FILE)
        }
        row(bk, Icon.RESTORE, getString(R.string.backup_restore), getString(R.string.backup_restore_hint, si?.backupCount ?: 0), chevron()) { showRestoreDialog() }
        row(bk, Icon.FOLDER, getString(R.string.storage_used),
            if (si == null) getString(R.string.storage_loading)
            else getString(R.string.storage_used_detail, BackupStore.formatSize(si.projectsBytes), BackupStore.formatSize(si.backupsBytes), BackupStore.formatSize(si.freeBytes)), null)
        row(bk, Icon.TRASH, getString(R.string.storage_cleanup), getString(R.string.storage_cleanup_hint), null) {
            ProjectStore.io.execute {
                val r = try { BackupStore.cleanup(this) } catch (_: Throwable) { null }
                val info = try { BackupStore.storageInfo(this) } catch (_: Throwable) { null }
                runOnUiThread {
                    if (isFinishing || isDestroyed) return@runOnUiThread
                    if (info != null) storageInfo = info
                    toast(if (r == null) getString(R.string.backup_failed)
                        else if (r.total == 0) getString(R.string.storage_cleaned_none)
                        else getString(R.string.storage_cleaned, r.total, BackupStore.formatSize(r.bytesFreed)))
                    build()
                }
            }
        }
        if (si != null && si.freeBytes < BackupStore.LOW_STORAGE_BYTES) {
            bk.addView(label(getString(R.string.storage_low), 12f, 0xFFE53935.toInt()).apply { setPadding(dp(10), dp(8), dp(12), dp(8)) }, llp(MATCH, WRAP))
        }

        // About
        val about = group(getString(R.string.about))
        row(about, Icon.INFO, "InkNest", getString(R.string.about_text), null)
        row(about, Icon.PALETTE, getString(R.string.icons_credit), getString(R.string.icons_credit_sub), null)
    }

    private fun treeName(t: String): String = try {
        val id = DocumentsContract.getTreeDocumentId(Uri.parse(t))
        id.substringAfter(':').ifEmpty { id }
    } catch (e: Exception) { t }

    private fun showRestoreDialog() {
        ProjectStore.io.execute {
            val list = try { BackupStore.listAllBackups(this) } catch (_: Throwable) { emptyList() }
            runOnUiThread {
                if (isFinishing || isDestroyed) return@runOnUiThread
                if (list.isEmpty()) { toast(getString(R.string.backup_none)); return@runOnUiThread }
                val items = list.map { "${it.name} · ${BackupStore.formatDateTime(it.time)}" }.toTypedArray()
                dialogBuilder().setTitle(R.string.backup_restore).setItems(items) { _, w ->
                    val b = list[w]
                    ProjectStore.io.execute {
                        val restored = try { BackupStore.restore(this, b) } catch (_: Throwable) { null }
                        val info = try { BackupStore.storageInfo(this) } catch (_: Throwable) { null }
                        runOnUiThread {
                            if (isFinishing || isDestroyed) return@runOnUiThread
                            if (info != null) storageInfo = info
                            if (restored != null) toast(getString(R.string.backup_restored, restored))
                            else toast(getString(R.string.backup_restore_failed))
                            build()
                        }
                    }
                }.show()
            }
        }
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        val uri = data?.data
        if ((requestCode == REQ_BACKUP_FILE || requestCode == REQ_RESTORE_FILE) && resultCode == RESULT_OK && uri != null) {
            toast(getString(R.string.working))
            ProjectStore.io.execute {
                val n = try {
                    if (requestCode == REQ_BACKUP_FILE) contentResolver.openOutputStream(uri)?.use { BackupZip.writeAll(this, it) } ?: -1
                    else contentResolver.openInputStream(uri)?.use { BackupZip.restoreAll(this, it) } ?: -1
                } catch (e: Throwable) { -1 }
                runOnUiThread {
                    if (isFinishing || isDestroyed) return@runOnUiThread
                    toast(when {
                        n < 0 -> getString(R.string.backup_failed)
                        requestCode == REQ_BACKUP_FILE -> getString(R.string.backup_drive_done, n)
                        else -> getString(R.string.restore_drive_done, n)
                    })
                }
            }
            return
        }
        if (requestCode == REQ_SOUND && resultCode == RESULT_OK && uri != null) {
            try {
                contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION)
                prefs.customSound = uri.toString()
            } catch (e: Exception) { toast(getString(R.string.err_save)) }
            build()
            return
        }
        if (requestCode == REQ_TREE && resultCode == RESULT_OK && uri != null) {
            try {
                contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION)
                prefs.exportTree = uri.toString()
            } catch (e: Exception) { toast(getString(R.string.err_save)) }
            build()
        }
    }
}

/** Draws the pressure response curve (light → firm). */
class CurveView(ctx: Context) : View(ctx) {
    var gamma = 1f
    private val grid = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = C.STROKE; style = Paint.Style.STROKE; strokeWidth = 2f }
    private val bg = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = C.SURFACE }
    private val line = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = C.ACCENT; style = Paint.Style.STROKE; strokeWidth = 5f; strokeCap = Paint.Cap.ROUND }
    private val path = Path()
    private val r = android.graphics.RectF()

    override fun onDraw(c: Canvas) {
        val pad = 10f
        val w = width - pad * 2; val h = height - pad * 2
        r.set(pad, pad, pad + w, pad + h)
        c.drawRoundRect(r, 18f, 18f, bg)
        for (k in 1..3) {
            c.drawLine(pad + w * k / 4, pad, pad + w * k / 4, pad + h, grid)
            c.drawLine(pad, pad + h * k / 4, pad + w, pad + h * k / 4, grid)
        }
        path.reset()
        for (i in 0..40) {
            val x = i / 40f
            val y = x.pow(gamma)
            val px = pad + x * w; val py = pad + h - y * h
            if (i == 0) path.moveTo(px, py) else path.lineTo(px, py)
        }
        c.drawPath(path, line)
    }
}
