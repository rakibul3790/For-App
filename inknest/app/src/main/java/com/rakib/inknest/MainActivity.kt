package com.rakib.inknest

import android.content.Intent
import android.graphics.BitmapFactory
import android.graphics.Color
import android.net.Uri
import android.os.Bundle
import android.text.Editable
import android.text.InputType
import android.text.TextUtils
import android.text.TextWatcher
import android.view.Gravity
import android.view.View
import android.view.WindowInsets
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.HorizontalScrollView
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import java.text.DateFormat
import java.util.Date
import java.util.concurrent.Executors
import kotlin.math.max

/** Gallery / dashboard: projects in folders, new canvas, import, trash. */
class MainActivity : BaseActivity() {
    companion object {
        const val REQ_IMPORT_IMAGE = 1
        const val REQ_IMPORT_PROJECT = 2
        const val REQ_EXPORT = 3
        const val REQ_IMPORT_COLOURING = 4
        const val REQ_IMPORT_PSD = 5
        const val ALL = "\u0000all"
        const val TRASH = "\u0000trash"
    }

    private lateinit var chips: LinearLayout
    private lateinit var grid: LinearLayout
    private var filter = ALL
    private var pendingExport: ProjectStore.Meta? = null
    private val worker = Executors.newSingleThreadExecutor()
    // v8 step 10 — gallery search + sorting: the last loaded list (so typing
    // or re-sorting rebuilds the grid without another disk scan).
    private var sortMode = 0 // 0 = recently modified, 1 = name, 2 = size
    private var query = ""
    private var lastAll: List<ProjectStore.Meta> = emptyList()
    private var lastSizes: Map<String, Long> = emptyMap()

    data class Preset(val label: String, val w: Int, val h: Int)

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
        head.setPadding(dp(18), dp(14), dp(10), dp(6))
        val titles = vbox()
        titles.addView(label("InkNest", 28f, C.TEXT, true).apply { typeface = android.graphics.Typeface.create(android.graphics.Typeface.SERIF, android.graphics.Typeface.BOLD) })
        titles.addView(label(getString(R.string.gallery_subtitle), 13f, C.TEXT2))
        head.addView(titles, llp(0, WRAP, 1f))
        head.addView(IconButton(this, Icon.IMPORT, getString(R.string.import_)).onClick { importMenu() }, llp(dp(56), WRAP))
        head.addView(IconButton(this, Icon.SETTINGS, getString(R.string.settings)).onClick {
            startActivity(Intent(this, SettingsActivity::class.java))
        }, llp(dp(56), WRAP))
        root.addView(head, llp(MATCH, WRAP))

        chips = hbox()
        chips.setPadding(dp(16), dp(6), dp(16), dp(6))
        val hs = HorizontalScrollView(this)
        hs.isHorizontalScrollBarEnabled = false
        hs.addView(chips)
        root.addView(hs, llp(MATCH, WRAP))

        // v8 step 10 — search box + sort order, under the folder chips.
        sortMode = prefs.gallerySort
        val searchRow = hbox()
        searchRow.setPadding(dp(16), dp(4), dp(16), dp(2))
        val searchEt = EditText(this).apply {
            hint = getString(R.string.search_projects)
            setSingleLine()
            background = rounded(C.SURFACE2, dp(12).toFloat())
            setPadding(dp(12), dp(8), dp(12), dp(8))
            setTextColor(C.TEXT)
            setHintTextColor(C.TEXT2)
        }
        searchEt.addTextChangedListener(object : TextWatcher {
            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) {}
            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) {}
            override fun afterTextChanged(s: Editable?) {
                query = s?.toString()?.trim() ?: ""
                buildGrid(lastAll, lastSizes)
            }
        })
        searchRow.addView(searchEt, llp(0, WRAP, 1f))
        root.addView(searchRow, llp(MATCH, WRAP))
        val sortRow = hbox()
        sortRow.setPadding(dp(16), dp(2), dp(16), dp(4))
        fun buildSort() {
            sortRow.removeAllViews()
            sortRow.addView(label(getString(R.string.sort_by), 13f, C.TEXT2).apply { setPadding(0, 0, dp(8), 0) })
            val opts = listOf(R.string.sort_recent, R.string.sort_name, R.string.sort_size)
            opts.forEachIndexed { idx, res ->
                sortRow.addView(chip(getString(res), sortMode == idx) {
                    sortMode = idx; prefs.gallerySort = idx; buildSort(); buildGrid(lastAll, lastSizes)
                }, llp(WRAP, WRAP).apply { rightMargin = dp(6) })
            }
        }
        buildSort()
        root.addView(sortRow, llp(MATCH, WRAP))

        val sv = ScrollView(this)
        grid = vbox()
        grid.setPadding(dp(16), dp(8), dp(16), dp(24))
        sv.addView(grid, FrameLayout.LayoutParams(MATCH, WRAP))
        root.addView(sv, llp(MATCH, 0, 1f))

        handleIntent(intent)
    }

    override fun onResume() {
        super.onResume()
        // v8 step 2 — the theme may have changed in Settings: rebuild the gallery
        // with the new palette instead of showing the old one.
        if (C.dark != prefs.darkMode) {
            C.applyTheme(prefs.darkMode)
            recreate()
            return
        }
        refresh()
        // v8 step 8 — automatic backup: any project changed since its last backup
        // gets a versioned copy in the backups folder (at most once an hour).
        worker.execute { try { BackupStore.autoBackup(this) } catch (_: Throwable) { } }
        CrashLog.pending(this)?.let { CrashLog.show(this, it) }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        handleIntent(intent)
    }

    private fun handleIntent(i: Intent?) {
        if (i?.action == Intent.ACTION_VIEW) {
            val u = i.data ?: return
            i.action = null
            importProject(u)
        }
    }

    private fun open(id: String) {
        // A project always opens portrait first: a previous landscape session must not
        // leak into the next project. The top block is unhidden too, so a fresh project
        // never starts with its tools hidden.
        prefs.verticalMode = true
        prefs.topBarHidden = false
        startActivity(Intent(this, DrawActivity::class.java).putExtra("id", id))
    }

    // ------------------------------------------------------------ list

    private fun refresh() {
        // ProjectStore.list() reads every project.json from disk: on the main thread it
        // froze the home screen every time the list was rebuilt.
        worker.execute {
            val all = ProjectStore.list(this)
            // v8 step 8 — per-project size for the gallery cards (disk walk, worker thread).
            val sizes = all.associate { it.id to BackupStore.dirSize(it.dir) }
            runOnUiThread { if (!isFinishing && !isDestroyed) { lastAll = all; lastSizes = sizes; buildChips(all); grid.post { buildGrid(all, sizes) } } }
        }
    }

    private fun buildChips(all: List<ProjectStore.Meta>) {
        chips.removeAllViews()
        fun add(text: String, key: String, long: (() -> Unit)? = null) {
            val c = chip(text, filter == key) { filter = key; refresh() }
            if (long != null) c.setOnLongClickListener { long(); true }
            chips.addView(c, llp(WRAP, WRAP).apply { rightMargin = dp(8) })
        }
        add(getString(R.string.all_projects), ALL)
        for (f in prefs.folders) add(f, f) { folderMenu(f) }
        val trashed = all.count { it.trashed }
        add(getString(R.string.trash) + if (trashed > 0) " ($trashed)" else "", TRASH)
        add("+ " + getString(R.string.new_folder), "\u0000new")
        (chips.getChildAt(chips.childCount - 1) as TextView).setOnClickListener {
            askText(getString(R.string.new_folder), "") { n ->
                val l = prefs.folders.toMutableList()
                if (!l.contains(n)) { l.add(n); prefs.folders = l }
                filter = n; refresh()
            }
        }
    }

    private fun buildGrid(all: List<ProjectStore.Meta>, sizes: Map<String, Long> = emptyMap()) {
        grid.removeAllViews()
        // v8 step 8 — low-storage warning at the top of the gallery.
        if (BackupStore.isLowStorage(this)) {
            grid.addView(label(getString(R.string.storage_low), 12f, 0xFFE53935.toInt()).apply { setPadding(0, 0, 0, dp(10)) }, llp(MATCH, WRAP))
        }
        var items = when (filter) {
            ALL -> all.filter { !it.trashed }
            TRASH -> all.filter { it.trashed }
            else -> all.filter { !it.trashed && it.folder == filter }
        }
        // v8 step 10 — search by name, then the picked sort order.
        if (query.isNotBlank()) items = items.filter { it.name.contains(query, ignoreCase = true) }
        items = when (sortMode) {
            1 -> items.sortedBy { it.name.lowercase() }
            2 -> items.sortedByDescending { sizes[it.id] ?: 0L }
            else -> items
        }
        // "Continue drawing" only makes sense in the default (recent) order
        // with no search: it is always the most recently modified project.
        if (filter == ALL && sortMode == 0 && query.isBlank()) items.firstOrNull { !it.damaged }?.let { grid.addView(continueCard(it), llp(MATCH, WRAP).apply { bottomMargin = dp(14) }) }
        if (filter == TRASH) {
            val row = hbox()
            row.addView(label(getString(R.string.trash_hint), 12f, C.TEXT2), llp(0, WRAP, 1f))
            if (items.isNotEmpty()) row.addView(actionButton(getString(R.string.empty_trash)) {
                confirm(getString(R.string.empty_trash), getString(R.string.empty_trash_msg), getString(R.string.delete)) {
                    items.forEach { ProjectStore.deleteForever(it.dir) }; refresh()
                }
            })
            grid.addView(row, llp(MATCH, WRAP).apply { bottomMargin = dp(10) })
        }

        val dm = resources.displayMetrics
        val avail = (if (grid.width > 0) grid.width else dm.widthPixels) - grid.paddingLeft - grid.paddingRight
        val wDp = avail / dm.density
        val cols = when { wDp >= 900 -> 5; wDp >= 680 -> 4; wDp >= 500 -> 3; else -> 2 }
        val gap = dp(12)
        val cardW = (avail - gap * (cols - 1)) / cols
        val thumbH = (cardW * 1.22f).toInt()
        val cardH = thumbH + dp(56)

        val views = ArrayList<View>()
        if (filter != TRASH) views.add(newCard(cardW, cardH))
        for (m in items) views.add(projectCard(m, cardW, thumbH, cardH, sizes[m.id] ?: 0L))
        if (views.isEmpty()) {
            grid.addView(label(getString(R.string.trash_empty), 14f, C.TEXT2).apply { gravity = Gravity.CENTER; setPadding(0, dp(40), 0, 0) }, llp(MATCH, WRAP))
            return
        }
        var row: LinearLayout? = null
        views.forEachIndexed { i, v ->
            if (i % cols == 0) row = hbox().also { it.gravity = Gravity.TOP; grid.addView(it, llp(MATCH, WRAP).apply { bottomMargin = gap }) }
            row!!.addView(v, llp(cardW, cardH).apply { if (i % cols != 0) leftMargin = gap })
        }
    }

    private fun continueCard(m: ProjectStore.Meta): View {
        val card = hbox()
        card.background = rounded(C.PANEL, dp(20).toFloat(), C.STROKE, 1)
        card.elevation = dp(3).toFloat()
        card.setPadding(dp(10), dp(10), dp(14), dp(10))
        val iv = ImageView(this)
        iv.scaleType = ImageView.ScaleType.CENTER_CROP
        iv.background = rounded(C.SURFACE2, dp(12).toFloat())
        iv.clipToOutline = true
        loadThumb(m, iv)
        card.addView(iv, llp(dp(72), dp(88)))
        val t = vbox()
        t.addView(label(getString(R.string.continue_drawing), 12f, C.ACCENT, true))
        t.addView(label(m.name, 18f, C.TEXT, true).apply { maxLines = 1; ellipsize = TextUtils.TruncateAt.END })
        t.addView(label(info(m), 12f, C.TEXT2))
        card.addView(t, llp(0, WRAP, 1f).apply { leftMargin = dp(14) })
        card.addView(IconButton(this, Icon.BRUSH, null, 20).apply {
            isClickable = false
            background = rounded(C.ACCENT, dp(22).toFloat())
            (getChildAt(0) as android.widget.ImageView).setImageDrawable(IconDrawable(Icon.BRUSH, 0xFFFFFFFF.toInt()))
        }, llp(dp(44), dp(44)))
        card.setOnClickListener { open(m.id) }
        return card
    }

    private fun newCard(w: Int, h: Int): View {
        val card = vbox()
        card.gravity = Gravity.CENTER
        card.background = android.graphics.drawable.GradientDrawable().apply {
            setColor(C.ACCENT_DIM); cornerRadius = dp(20).toFloat()
            setStroke(dp(1.5f), C.ACCENT, dp(7).toFloat(), dp(5).toFloat())
        }
        val plus = ImageView(this).apply { setImageDrawable(IconDrawable(Icon.PLUS, C.ACCENT)) }
        card.addView(plus, llp(dp(42), dp(42)))
        card.addView(label(getString(R.string.new_canvas), 15f, C.TEXT, true).apply { gravity = Gravity.CENTER; setPadding(0, dp(8), 0, 0) })
        card.addView(label(getString(R.string.new_canvas_hint), 11f, C.TEXT2).apply { gravity = Gravity.CENTER })
        card.setOnClickListener { newCanvasDialog() }
        return card
    }

    private fun info(m: ProjectStore.Meta): String =
        "${m.width}×${m.height} · " + DateFormat.getDateInstance(DateFormat.MEDIUM).format(Date(m.modified))

    private fun projectCard(m: ProjectStore.Meta, w: Int, thumbH: Int, h: Int, sizeBytes: Long = 0L): View {
        val card = vbox()
        card.background = rounded(C.PANEL, dp(20).toFloat(), C.STROKE, 1)
        card.elevation = dp(3).toFloat()
        card.setPadding(dp(8), dp(8), dp(8), dp(8))
        val iv = ImageView(this)
        iv.scaleType = ImageView.ScaleType.FIT_CENTER
        iv.background = rounded(C.SURFACE2, dp(12).toFloat())
        iv.clipToOutline = true
        loadThumb(m, iv)
        card.addView(iv, llp(MATCH, thumbH - dp(8)))
        card.addView(label(m.name, 14f, C.TEXT, true).apply { maxLines = 1; ellipsize = TextUtils.TruncateAt.END; setPadding(dp(2), dp(8), dp(2), 0) }, llp(MATCH, WRAP))
        // v8 step 8 — per-project size under the name (0 while the worker measures it).
        val sub = if (m.damaged) getString(R.string.damaged)
            else info(m) + if (sizeBytes > 0) " · " + BackupStore.formatSize(sizeBytes) else ""
        card.addView(label(sub, 11f, if (m.damaged) 0xFFE53935.toInt() else C.TEXT2).apply { maxLines = 1; ellipsize = TextUtils.TruncateAt.END; setPadding(dp(2), dp(2), dp(2), 0) }, llp(MATCH, WRAP))
        card.setOnClickListener { if (m.damaged) damagedMenu(m) else if (m.trashed) projectMenu(m) else open(m.id) }
        card.setOnLongClickListener { if (m.damaged) damagedMenu(m) else projectMenu(m); true }
        return card
    }

    private fun loadThumb(m: ProjectStore.Meta, iv: ImageView) {
        worker.execute {
            val f = java.io.File(m.dir, "thumb.png")
            val b = if (f.exists()) BitmapFactory.decodeFile(f.path) else null
            if (b != null) runOnUiThread { iv.setImageBitmap(b) }
        }
    }

    // ------------------------------------------------------------ menus

    /** v8 step 1 — a corrupt project.json used to make the project vanish from the
     *  gallery entirely. It now stays visible as damaged, with a chance to restore
     *  it from project.json.bak or delete it. */
    private fun damagedMenu(m: ProjectStore.Meta) {
        val hasBak = ProjectStore.hasBackup(m.dir)
        val items = if (hasBak) arrayOf(getString(R.string.restore_from_backup), getString(R.string.delete_forever))
        else arrayOf(getString(R.string.delete_forever))
        dialogBuilder().setTitle(m.name).setItems(items) { _, w ->
            if (hasBak && w == 0) {
                worker.execute {
                    val ok = ProjectStore.restoreBackup(m.dir)
                    runOnUiThread {
                        if (ok) { toast(getString(R.string.restored_from_backup)); refresh() }
                        else toast(getString(R.string.err_restore_backup))
                    }
                }
            } else confirm(getString(R.string.delete_forever), getString(R.string.delete_forever_msg), getString(R.string.delete)) {
                ProjectStore.deleteForever(m.dir); refresh()
            }
        }.show()
    }

    private fun projectMenu(m: ProjectStore.Meta) {
        if (m.trashed) {
            val items = arrayOf(getString(R.string.restore), getString(R.string.delete_forever))
            dialogBuilder().setTitle(m.name).setItems(items) { _, w ->
                if (w == 0) { ProjectStore.setTrashed(m.dir, false); refresh() }
                else confirm(getString(R.string.delete_forever), getString(R.string.delete_forever_msg), getString(R.string.delete)) {
                    ProjectStore.deleteForever(m.dir); refresh()
                }
            }.show()
            return
        }
        val items = arrayOf(getString(R.string.open), getString(R.string.rename), getString(R.string.duplicate),
            getString(R.string.move_to_folder), getString(R.string.export_inknest), getString(R.string.backup_now),
            getString(R.string.move_to_trash))
        dialogBuilder().setTitle(m.name).setItems(items) { _, w ->
            when (w) {
                0 -> open(m.id)
                1 -> askText(getString(R.string.rename), m.name) { n -> ProjectStore.rename(m.dir, n); refresh() }
                2 -> worker.execute {
                    ProjectStore.duplicate(this, m.dir, m.name + " " + getString(R.string.copy_suffix))
                    runOnUiThread { refresh() }
                }
                3 -> folderPicker { f -> ProjectStore.setFolder(m.dir, f); refresh() }
                4 -> exportProject(m)
                5 -> worker.execute {
                    val f = BackupStore.backupNow(this, m.dir, m.name)
                    runOnUiThread { toast(getString(if (f != null) R.string.backup_done else R.string.backup_failed)) }
                }
                6 -> { ProjectStore.setTrashed(m.dir, true); toast(getString(R.string.moved_to_trash)); refresh() }
            }
        }.show()
    }

    private fun folderPicker(onPick: (String) -> Unit) {
        val folders = prefs.folders
        val items = (listOf(getString(R.string.no_folder)) + folders + listOf("+ " + getString(R.string.new_folder))).toTypedArray()
        dialogBuilder().setTitle(R.string.move_to_folder).setItems(items) { _, w ->
            when {
                w == 0 -> onPick("")
                w <= folders.size -> onPick(folders[w - 1])
                else -> askText(getString(R.string.new_folder), "") { n ->
                    val l = prefs.folders.toMutableList()
                    if (!l.contains(n)) { l.add(n); prefs.folders = l }
                    onPick(n)
                }
            }
        }.show()
    }

    private fun folderMenu(f: String) {
        val items = arrayOf(getString(R.string.rename), getString(R.string.delete_folder))
        dialogBuilder().setTitle(f).setItems(items) { _, w ->
            if (w == 0) askText(getString(R.string.rename), f) { n ->
                worker.execute {
                    val projects = ProjectStore.list(this).filter { it.folder == f }
                    prefs.folders = prefs.folders.map { if (it == f) n else it }.distinct()
                    projects.forEach { ProjectStore.setFolder(it.dir, n) }
                    runOnUiThread { if (!isFinishing && !isDestroyed) { if (filter == f) filter = n; refresh() } }
                }
            } else {
                worker.execute {
                    val projects = ProjectStore.list(this).filter { it.folder == f }
                    prefs.folders = prefs.folders.filter { it != f }
                    projects.forEach { ProjectStore.setFolder(it.dir, "") }
                    runOnUiThread { if (!isFinishing && !isDestroyed) { if (filter == f) filter = ALL; toast(getString(R.string.folder_deleted)); refresh() } }
                }
            }
        }.show()
    }

    private fun importMenu() {
        // v8 step 3 — "Import Colouring Page" starts a new project from a picture
        // with the picture as a locked Line Art layer and a blank Colour layer under it.
        // v8 step 9 — "Import PSD" reads a layered Photoshop file as a new project.
        val items = arrayOf(getString(R.string.import_image_canvas), getString(R.string.import_colouring_page), getString(R.string.import_project), getString(R.string.import_psd))
        dialogBuilder().setTitle(R.string.import_).setItems(items) { _, w ->
            when (w) {
                0 -> startActivityForResult(Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), REQ_IMPORT_IMAGE)
                1 -> startActivityForResult(Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*"), REQ_IMPORT_COLOURING)
                2 -> startActivityForResult(Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), REQ_IMPORT_PROJECT)
                else -> startActivityForResult(Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("*/*"), REQ_IMPORT_PSD)
            }
        }.show()
    }

    // ------------------------------------------------------------ new canvas

    private fun currentFolderForNew(): String = if (filter == ALL || filter == TRASH) "" else filter

    private fun newCanvasDialog() {
        val dm = resources.displayMetrics
        val sw = minOf(dm.widthPixels, dm.heightPixels); val sh = maxOf(dm.widthPixels, dm.heightPixels)
        val presets = listOf(
            Preset(getString(R.string.preset_a4_300), 2480, 3508),
            Preset(getString(R.string.preset_a4_150), 1240, 1754),
            Preset(getString(R.string.preset_a3_150), 1754, 2480),
            Preset(getString(R.string.preset_square), 2048, 2048),
            Preset(getString(R.string.preset_square_l), 3000, 3000),
            Preset(getString(R.string.preset_screen), sw, sh),
            Preset("HD 1920 × 1080", 1920, 1080),
            Preset("4K 3840 × 2160", 3840, 2160)
        )
        var paperType = PaperType.NONE
        var paperColor = Color.WHITE
        var folderSel = currentFolderForNew()

        val box = vbox()
        box.setPadding(dp(20), dp(6), dp(20), dp(4))
        val nameEt = EditText(this).apply { hint = getString(R.string.untitled); setSingleLine() }
        // The default name needs the project count, which is a disk scan — fill it in when
        // the worker returns instead of blocking the dialog on it. Untouched = empty, and
        // the Create handler already falls back to "Untitled" for an empty name.
        worker.execute {
            val n = ProjectStore.list(this@MainActivity).size + 1
            runOnUiThread { if (!isFinishing && !isDestroyed && nameEt.text.isEmpty()) nameEt.setText(getString(R.string.default_name, n)) }
        }
        box.addView(nameEt, llp(MATCH, WRAP))

        val wEt = EditText(this).apply { inputType = InputType.TYPE_CLASS_NUMBER; setText("1240"); gravity = Gravity.CENTER }
        val hEt = EditText(this).apply { inputType = InputType.TYPE_CLASS_NUMBER; setText("1754"); gravity = Gravity.CENTER }
        val infoTv = label("", 12f, C.TEXT2)
        fun updateInfo() {
            val w = wEt.text.toString().toIntOrNull() ?: 0
            val h = hEt.text.toString().toIntOrNull() ?: 0
            infoTv.text = if (w in 64..8192 && h in 64..8192 && w.toLong() * h <= 4096L * 4096L)
                getString(R.string.layers_estimate, Document.maxLayersFor(w, h)) else getString(R.string.size_invalid)
        }

        box.addView(sectionTitle(getString(R.string.canvas_size)))
        val presetBox = vbox()
        var selected = 1
        fun buildPresets() {
            presetBox.removeAllViews()
            presets.forEachIndexed { i, p ->
                val r = hbox()
                r.setPadding(dp(12), dp(9), dp(12), dp(9))
                r.background = if (i == selected) rounded(C.ACCENT_DIM, dp(10).toFloat(), C.ACCENT, 1) else rounded(C.SURFACE2, dp(10).toFloat())
                r.addView(label(p.label, 14f, C.TEXT, i == selected), llp(0, WRAP, 1f))
                r.addView(label("${p.w} × ${p.h}", 12f, C.TEXT2))
                r.setOnClickListener {
                    selected = i; wEt.setText(p.w.toString()); hEt.setText(p.h.toString()); buildPresets(); updateInfo()
                }
                presetBox.addView(r, llp(MATCH, WRAP).apply { bottomMargin = dp(5) })
            }
        }
        buildPresets()
        box.addView(presetBox, llp(MATCH, WRAP))
        val sizeRow = hbox()
        sizeRow.addView(wEt, llp(0, WRAP, 1f))
        sizeRow.addView(label("×", 16f, C.TEXT2).apply { setPadding(dp(8), 0, dp(8), 0) })
        sizeRow.addView(hEt, llp(0, WRAP, 1f))
        sizeRow.addView(IconButton(this, Icon.RESTORE).onClick {
            val a = wEt.text.toString(); wEt.setText(hEt.text.toString()); hEt.setText(a); updateInfo()
        }, llp(dp(40), dp(40)))
        box.addView(sizeRow, llp(MATCH, WRAP))
        box.addView(infoTv)

        // v8 step 10 — templates: ready starting points beyond the size presets.
        // Picking one sets its canvas size; the content is painted when the
        // project is created (see Templates.apply).
        box.addView(sectionTitle(getString(R.string.template_title)))
        var template = Templates.Kind.BLANK
        val templateOpts = listOf(
            Templates.Kind.BLANK to Triple(R.string.template_blank, 0, 0),
            Templates.Kind.COMIC to Triple(R.string.template_comic, 2048, 3072),
            Templates.Kind.COLOURING to Triple(R.string.template_colouring, 2480, 3508),
            Templates.Kind.PORTRAIT to Triple(R.string.template_portrait, 2048, 2560)
        )
        val templateBox = vbox()
        fun buildTemplates() {
            templateBox.removeAllViews()
            templateOpts.forEach { (kind, opt) ->
                val (res, tw, th) = opt
                val r = hbox()
                r.setPadding(dp(12), dp(9), dp(12), dp(9))
                r.background = if (kind == template) rounded(C.ACCENT_DIM, dp(10).toFloat(), C.ACCENT, 1) else rounded(C.SURFACE2, dp(10).toFloat())
                r.addView(label(getString(res), 14f, C.TEXT, kind == template), llp(0, WRAP, 1f))
                if (tw > 0) r.addView(label("$tw × $th", 12f, C.TEXT2))
                r.setOnClickListener {
                    template = kind
                    if (tw > 0) { wEt.setText(tw.toString()); hEt.setText(th.toString()); updateInfo() }
                    buildTemplates()
                }
                templateBox.addView(r, llp(MATCH, WRAP).apply { bottomMargin = dp(5) })
            }
        }
        buildTemplates()
        box.addView(templateBox, llp(MATCH, WRAP))

        box.addView(sectionTitle(getString(R.string.paper_texture)))
        val texRow = hbox()
        fun buildTex() {
            texRow.removeAllViews()
            for (t in PaperType.values()) texRow.addView(chip(paperLabel(t), t == paperType) { paperType = t; buildTex() }, llp(WRAP, WRAP).apply { rightMargin = dp(6) })
        }
        buildTex()
        box.addView(HorizontalScrollView(this).apply { isHorizontalScrollBarEnabled = false; addView(texRow) }, llp(MATCH, WRAP))

        box.addView(sectionTitle(getString(R.string.paper_color)))
        val colRow = hbox()
        val colors = intArrayOf(Color.WHITE, 0xFFFBF7EF.toInt(), 0xFFF3EAD8.toInt(), 0xFFE9E9EA.toInt(), 0xFFBDBDBD.toInt(), 0xFF2A2A2E.toInt())
        fun buildCol() {
            colRow.removeAllViews()
            for (c in colors) colRow.addView(View(this).apply {
                background = rounded(c, dp(10).toFloat(), if (c == paperColor) C.ACCENT else C.STROKE, if (c == paperColor) dp(2) else 1)
                setOnClickListener { paperColor = c; buildCol() }
            }, llp(0, dp(32), 1f).apply { rightMargin = dp(6) })
        }
        buildCol()
        box.addView(colRow, llp(MATCH, WRAP))

        val folders = prefs.folders
        if (folders.isNotEmpty()) {
            box.addView(sectionTitle(getString(R.string.folder)))
            val fRow = hbox()
            fun buildF() {
                fRow.removeAllViews()
                for (f in listOf("") + folders) fRow.addView(chip(if (f.isEmpty()) getString(R.string.no_folder) else f, f == folderSel) { folderSel = f; buildF() }, llp(WRAP, WRAP).apply { rightMargin = dp(6) })
            }
            buildF()
            box.addView(HorizontalScrollView(this).apply { isHorizontalScrollBarEnabled = false; addView(fRow) }, llp(MATCH, WRAP))
        }
        updateInfo()

        val sv = ScrollView(this)
        sv.addView(box)
        val dlg = dialogBuilder().setTitle(R.string.new_canvas).setView(sv)
            .setPositiveButton(R.string.create, null)
            .setNegativeButton(R.string.cancel, null)
            .create()
        dlg.setOnShowListener {
            dlg.getButton(android.app.AlertDialog.BUTTON_POSITIVE).setOnClickListener {
                val w = wEt.text.toString().toIntOrNull() ?: 0
                val h = hEt.text.toString().toIntOrNull() ?: 0
                if (w !in 64..8192 || h !in 64..8192 || w.toLong() * h > 4096L * 4096L) { toast(getString(R.string.size_invalid)); return@setOnClickListener }
                val n = nameEt.text.toString().trim().ifEmpty { getString(R.string.untitled) }
                dlg.dismiss()
                createCanvas(n, w, h, paperType, paperColor, folderSel, null, template = template)
            }
        }
        dlg.show()
    }

    private fun paperLabel(t: PaperType): String = getString(
        when (t) {
            PaperType.NONE -> R.string.paper_smooth; PaperType.FINE -> R.string.paper_fine
            PaperType.MEDIUM -> R.string.paper_medium; PaperType.ROUGH -> R.string.paper_rough
            PaperType.COLD_PRESS -> R.string.paper_cold; PaperType.CANVAS -> R.string.paper_canvas
        }
    )

    private fun createCanvas(name: String, w: Int, h: Int, paper: PaperType, paperColor: Int, folder: String, image: Uri?, asColouringPage: Boolean = false, template: Templates.Kind = Templates.Kind.BLANK) {
        val busy = FrameLayout(this).apply { setBackgroundColor(0x33000000); isClickable = true; addView(android.widget.ProgressBar(this@MainActivity), flp(WRAP, WRAP, Gravity.CENTER)) }
        (window.decorView as FrameLayout).addView(busy, FrameLayout.LayoutParams(MATCH, MATCH))
        worker.execute {
            val id = try {
                if (image != null) {
                    val b = ImageUtil.decode(this, image, 4096)
                    if (b == null) null else {
                        var bw = b.width; var bh = b.height
                        val bmp = if (bw.toLong() * bh > 4096L * 4096L) {
                            val s = Math.sqrt(4096.0 * 4096.0 / (bw.toDouble() * bh))
                            bw = max(64, (bw * s).toInt()); bh = max(64, (bh * s).toInt())
                            android.graphics.Bitmap.createScaledBitmap(b, bw, bh, true)
                        } else b
                        val d = Document(max(64, bw), max(64, bh))
                        d.paperType = paper; d.paperColor = paperColor
                        if (asColouringPage) {
                            // v8 step 3 — the picture becomes a locked Line Art layer
                            // on top (white background made transparent) with a blank
                            // Colour layer under it, and Colouring Mode turns on.
                            val art = ImageUtil.toLineArt(bmp)
                            val lineArt = d.createLayer(getString(R.string.line_art))
                            ImageUtil.placeFit(d, lineArt, art)
                            art.recycle()
                            bmp.recycle()
                            val colour = d.createLayer(getString(R.string.colour_layer))
                            d.layers.add(colour)
                            d.layers.add(lineArt)
                            d.lineArtUid = lineArt.uid
                            lineArt.locked = true
                            d.colouringMode = true
                            d.activeIndex = 0
                        } else {
                            val img = d.createLayer(getString(R.string.image_layer))
                            ImageUtil.placeFit(d, img, bmp)
                            d.layers.add(img)
                            d.layers.add(d.createLayer(getString(R.string.layer) + " 1"))
                            d.activeIndex = 1
                        }
                        ProjectStore.create(this, name, d, folder)
                    }
                } else {
                    val d = Document(w, h)
                    d.paperType = paper; d.paperColor = paperColor
                    d.layers.add(d.createLayer(getString(R.string.layer) + " 1"))
                    // v8 step 10 — a picked template paints its starting content
                    // into the new project (blank templates change nothing).
                    Templates.apply(d, template, getString(R.string.layer) + " 1", getString(R.string.colour_layer), getString(R.string.line_art))
                    ProjectStore.create(this, name, d, folder)
                }
            } catch (e: Throwable) { null }
            runOnUiThread {
                if (isFinishing || isDestroyed) { (window.decorView as FrameLayout).removeView(busy); return@runOnUiThread }
                (window.decorView as FrameLayout).removeView(busy)
                if (id == null) toast(getString(R.string.err_create)) else open(id)
            }
        }
    }

    // ------------------------------------------------------------ import / export

    private fun importProject(uri: Uri) {
        worker.execute {
            // RECHECK 2 — pre-existing: only Exception was caught, so an
            // OutOfMemoryError (or any other Error) while unzipping failed
            // silently with no toast. Catch Throwable, like importPsd.
            val id = try { contentResolver.openInputStream(uri)?.use { ProjectStore.importZip(this, it) } } catch (_: Throwable) { null }
            runOnUiThread {
                if (id == null) toast(getString(R.string.err_import)) else { toast(getString(R.string.imported)); filter = ALL; refresh() }
            }
        }
    }

    private fun displayName(uri: Uri): String {
        try {
            contentResolver.query(uri, arrayOf(android.provider.OpenableColumns.DISPLAY_NAME), null, null, null)?.use { c ->
                if (c.moveToFirst()) return c.getString(0) ?: ""
            }
        } catch (_: Throwable) { }
        return uri.lastPathSegment ?: ""
    }

    /** v8 step 9 — reads a layered PSD file as a new project (8-bit RGB).
     *  The file name becomes the project name; failures are reported with
     *  the reason instead of a silent nothing. */
    private fun importPsd(uri: Uri) {
        val busy = FrameLayout(this).apply { setBackgroundColor(0x33000000); isClickable = true; addView(android.widget.ProgressBar(this@MainActivity), flp(WRAP, WRAP, Gravity.CENTER)) }
        (window.decorView as FrameLayout).addView(busy, FrameLayout.LayoutParams(MATCH, MATCH))
        worker.execute {
            var err: String? = null
            var skipped = 0
            var layers = 0
            val id = try {
                val rawName = displayName(uri).removeSuffix(".psd").removeSuffix(".PSD").trim()
                val name = rawName.ifEmpty { getString(R.string.psd_import_name) }
                val res = contentResolver.openInputStream(uri)?.use { PsdImport.read(it) }
                    ?: throw PsdImport.PsdException("Could not open the file")
                skipped = res.skippedLayers
                layers = res.doc.layers.size
                ProjectStore.create(this, name, res.doc, currentFolderForNew())
            } catch (e: PsdImport.PsdException) { err = e.message; null }
            // RECHECK 1 — an OutOfMemoryError (or any other Error) while parsing
            // used to escape here, killing the worker thread: the busy overlay
            // stayed on screen forever with no message. Catch it like
            // createCanvas does, so the overlay is removed and the user hears why.
            catch (e: Throwable) { err = e.message; null }
            runOnUiThread {
                if (isFinishing || isDestroyed) { (window.decorView as FrameLayout).removeView(busy); return@runOnUiThread }
                (window.decorView as FrameLayout).removeView(busy)
                if (id == null) toast(getString(R.string.err_psd_import) + (err?.let { "\n$it" } ?: ""))
                else {
                    toast(getString(R.string.psd_imported, layers) + if (skipped > 0) "\n" + getString(R.string.psd_layers_skipped, skipped) else "")
                    filter = ALL; refresh(); open(id)
                }
            }
        }
    }

    private fun exportProject(m: ProjectStore.Meta) {
        val fname = ImageUtil.safeName(m.name) + ".inknest"
        val tree = prefs.exportTree
        if (tree != null) {
            worker.execute {
                val ok = try {
                    val out = ImageUtil.createInTree(this, Uri.parse(tree), fname)
                    out != null && (contentResolver.openOutputStream(out)?.use { ProjectStore.exportZip(m.dir, it, prefs.includeTimelapseInExport) } != null)
                } catch (e: Exception) { false }
                runOnUiThread { if (ok) toast(getString(R.string.saved_project_folder)) else pickExport(m, fname) }
            }
        } else pickExport(m, fname)
    }

    private fun pickExport(m: ProjectStore.Meta, fname: String) {
        pendingExport = m
        startActivityForResult(Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
            .setType("application/octet-stream").putExtra(Intent.EXTRA_TITLE, fname), REQ_EXPORT)
    }

    @Deprecated("Deprecated in Java")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        super.onActivityResult(requestCode, resultCode, data)
        val uri = data?.data
        if (resultCode != RESULT_OK || uri == null) return
        when (requestCode) {
            REQ_IMPORT_IMAGE -> createCanvas(getString(R.string.untitled), 0, 0, PaperType.NONE, Color.WHITE, currentFolderForNew(), uri)
            REQ_IMPORT_COLOURING -> createCanvas(getString(R.string.untitled), 0, 0, PaperType.NONE, Color.WHITE, currentFolderForNew(), uri, asColouringPage = true)
            REQ_IMPORT_PROJECT -> importProject(uri)
            REQ_IMPORT_PSD -> importPsd(uri)
            REQ_EXPORT -> {
                val m = pendingExport ?: return
                pendingExport = null
                worker.execute {
                    val ok = try { contentResolver.openOutputStream(uri)?.use { ProjectStore.exportZip(m.dir, it, prefs.includeTimelapseInExport) } != null } catch (e: Exception) { false }
                    runOnUiThread { toast(getString(if (ok) R.string.saved_project else R.string.err_save)) }
                }
            }
        }
    }
}
