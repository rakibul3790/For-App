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

// Parts of the drawing screen moved out of DrawActivity.kt to keep it readable:
// adjustments, filters, timelapse / PSD export, custom shapes, brush import / export.

// ------------------------------------------------------------ adjustments



internal fun DrawActivity.adjustMatrix(): android.graphics.ColorMatrix =
    AdjData.build(adj[0], adj[1], adj[2], adj[3], adj[4], adjInvert, adjGray)

internal fun DrawActivity.adjustIsIdentity() = adj.all { it == 0f } && !adjInvert && !adjGray


internal fun DrawActivity.updateAdjustPreview() {
    val l = adjLayer ?: return
    l.previewFilter = if (adjustIsIdentity()) null else android.graphics.ColorMatrixColorFilter(adjustMatrix())
    canvas.invalidate()
}


internal fun DrawActivity.clearAdjustPreview() {
    adjLayer?.let { it.previewFilter = null; it.thumbDirty = true }
    adjLayer = null
    for (i in adj.indices) adj[i] = 0f
    adjInvert = false; adjGray = false
    if (canvasReady()) canvas.invalidate()
}


internal fun DrawActivity.adjustPanel(d: Document): View {
    val layer = d.layers.getOrNull(d.activeIndex)
    val c = vbox()
    if (layer == null) return card(R.string.adjustments, c)
    if (layer.isAdjustment) {
        clearAdjustPreview()
        fun cur(): AdjData = layer.adjustment ?: AdjData().also { layer.adjustment = it }
        val start = cur().copy()
        var pushed = false
        fun touch() {
            if (!pushed) { d.undo.push(AdjEdit(layer, start)); pushed = true }
            afterDocChange(); redraw()
        }
        c.addView(label(getString(R.string.adj_layer_hint, layer.name), 12f, C.TEXT2))
        val names = intArrayOf(R.string.adj_hue, R.string.adj_saturation, R.string.adj_brightness, R.string.adj_contrast, R.string.adj_warmth)
        for (i in 0 until 5) {
            val a = cur()
            val startVal = when (i) { 0 -> a.hue; 1 -> a.saturation; 2 -> a.brightness; 3 -> a.contrast; else -> a.warmth }
            c.addView(sliderRow(getString(names[i]), 200, ((startVal + 1f) * 100f).roundToInt(), { v -> String.format(Locale.US, "%+d", v - 100) }) { v ->
                val nv = (v - 100) / 100f
                val ad = cur()
                when (i) { 0 -> ad.hue = nv; 1 -> ad.saturation = nv; 2 -> ad.brightness = nv; 3 -> ad.contrast = nv; else -> ad.warmth = nv }
                touch()
            })
        }
        c.addView(switchRow(getString(R.string.adj_invert), cur().invert) { cur().invert = it; touch() })
        c.addView(switchRow(getString(R.string.adj_gray), cur().gray) { cur().gray = it; touch() })
        c.addView(switchRow(getString(R.string.adj_enabled), cur().enabled) { cur().enabled = it; touch() })
        c.addView(buttonGrid(2, listOf(
            actionButton(getString(R.string.reset)) {
                if (!pushed) { d.undo.push(AdjEdit(layer, start)); pushed = true }
                layer.adjustment = AdjData()
                afterDocChange(); redraw(); showPanel("adjust")
            },
            actionButton(getString(R.string.done), primary = true) { closePanel() }
        )), llp(MATCH, WRAP).apply { topMargin = dp(8) })
        return card(R.string.adjustments, c)
    }
    if (adjLayer !== layer) { clearAdjustPreview(); adjLayer = layer }
    c.addView(label(getString(R.string.adjust_hint, layer.name), 12f, C.TEXT2))
    val names = intArrayOf(R.string.adj_hue, R.string.adj_saturation, R.string.adj_brightness, R.string.adj_contrast, R.string.adj_warmth)
    for (i in 0 until 5) {
        c.addView(sliderRow(getString(names[i]), 200, ((adj[i] + 1f) * 100f).roundToInt(), { v -> String.format(Locale.US, "%+d", v - 100) }) { v ->
            adj[i] = (v - 100) / 100f
            updateAdjustPreview()
        })
    }
    c.addView(switchRow(getString(R.string.adj_invert), adjInvert) { adjInvert = it; updateAdjustPreview() })
    c.addView(switchRow(getString(R.string.adj_gray), adjGray) { adjGray = it; updateAdjustPreview() })
    c.addView(buttonGrid(2, listOf(
        actionButton(getString(R.string.reset)) { clearAdjustPreview(); adjLayer = layer; showPanel("adjust") },
        actionButton(getString(R.string.apply), primary = true) { applyAdjustment(d, layer) }
    )), llp(MATCH, WRAP).apply { topMargin = dp(8) })
    return card(R.string.adjustments, c)
}


internal fun DrawActivity.applyAdjustment(d: Document, layer: Layer) {
    if (adjustIsIdentity()) { closePanel(); return }
    if (layer.locked) { onLayerBlocked(); return }
    val filter = android.graphics.ColorMatrixColorFilter(adjustMatrix())
    showBusy(true)
    // The worker rewrites tile bitmaps while the UI thread draws them — suspend canvas
    // drawing until it finishes, or the two threads race on the same Bitmaps.
    canvas.drawSuspended = true
    worker.execute {
        val edit = TileEdit(layer)
        var failed = false
        try {
            val p = android.graphics.Paint().apply { colorFilter = filter; xfermode = android.graphics.PorterDuffXfermode(android.graphics.PorterDuff.Mode.SRC) }
            for (i in layer.tiles.indices) {
                val t = layer.tiles[i] ?: continue
                edit.record(i)
                val src = t.bitmap.copy(android.graphics.Bitmap.Config.ARGB_8888, false)
                t.canvas.drawBitmap(src, 0f, 0f, p)
                src.recycle()
                t.bitmap.prepareToDraw()
                layer.dirty.add(i)
            }
            layer.thumbDirty = true
        } catch (e: Throwable) { failed = true; runOnUiThread { reportError("Applying the adjustment", e) } }
        runOnUiThread {
            if (isFinishing || isDestroyed) return@runOnUiThread
            canvas.drawSuspended = false
            showBusy(false)
            if (failed) {
                if (!edit.isEmpty) edit.swap(d)
                canvas.invalidate()
                toast(getString(R.string.adjust_failed))
                return@runOnUiThread
            }
            if (!edit.isEmpty) d.undo.push(edit)
            clearAdjustPreview()
            closePanel()
            afterDocChange(); redraw()
            flash(getString(R.string.adjust_applied))
        }
    }
}


// ------------------------------------------------------------ filters (v8 step 10)

internal fun DrawActivity.filterAmount(): Float = when (filterKind) {
    Filters.Kind.BLUR -> filterBlur.toFloat()
    Filters.Kind.SHARPEN -> filterSharp / 100f
    Filters.Kind.NOISE -> filterNoise / 100f
    Filters.Kind.CURVES -> (filterCurve - 100) / 100f
    Filters.Kind.LEVELS -> filterLevels / 100f
    Filters.Kind.GRADIENT_MAP -> filterMap / 100f
}


/** Renders only [layer]'s tiles covering the rect (x0, y0, w, h) into a
 *  new bitmap at [scale]. The layer's live text is deliberately left out:
 *  filters apply to pixels, and text stays crisp and editable. */
internal fun DrawActivity.renderLayerRegion(d: Document, layer: Layer, x0: Int, y0: Int, w: Int, h: Int, scale: Float): Bitmap {
    val bw = max(1, (w * scale).roundToInt())
    val bh = max(1, (h * scale).roundToInt())
    val bmp = Bitmap.createBitmap(bw, bh, Bitmap.Config.ARGB_8888)
    val cv = Canvas(bmp)
    cv.scale(scale, scale)
    cv.translate(-x0.toFloat(), -y0.toFloat())
    val p = Paint(Paint.FILTER_BITMAP_FLAG)
    val tx0 = (x0 / TILE).coerceAtLeast(0)
    val tx1 = ((x0 + w - 1) / TILE).coerceAtMost(d.cols - 1)
    val ty0 = (y0 / TILE).coerceAtLeast(0)
    val ty1 = ((y0 + h - 1) / TILE).coerceAtMost(d.rows - 1)
    for (ty in ty0..ty1) for (tx in tx0..tx1) {
        val t = layer.tiles[ty * d.cols + tx] ?: continue
        cv.drawBitmap(t.bitmap, tx * TILE.toFloat(), ty * TILE.toFloat(), p)
    }
    return bmp
}


internal fun DrawActivity.filterPanel(d: Document): View {
    val layer = d.layers.getOrNull(d.activeIndex)
    val c = vbox()
    if (layer == null) return card(R.string.filters, c)
    c.addView(label(getString(R.string.filter_hint, layer.name), 12f, C.TEXT2))
    val blocked = layer.isAdjustment || layer.locked || !layer.visible || !d.shownInGroup(layer)
    if (blocked) {
        c.addView(label(getString(R.string.layer_blocked), 12f, C.TEXT2).apply { setPadding(0, dp(8), 0, 0) })
        return card(R.string.filters, c)
    }
    val preview = ImageView(this).apply {
        scaleType = ImageView.ScaleType.FIT_CENTER
        background = rounded(C.SURFACE2, dp(10).toFloat(), C.STROKE, 1)
        setPadding(dp(4), dp(4), dp(4), dp(4))
    }
    c.addView(preview, llp(MATCH, dp(180)).apply { topMargin = dp(8) })
    var previewBmp: Bitmap? = null
    fun refreshPreview() {
        previewBmp?.recycle(); previewBmp = null
        if (layer.tiles.all { it == null }) { preview.setImageBitmap(null); return }
        val s = min(1f, 320f / max(d.width, d.height))
        val small = renderLayerRegion(d, layer, 0, 0, d.width, d.height, s)
        previewBmp = try { Filters.apply(small, filterKind, filterAmount()) } catch (e: Throwable) { small }
        if (previewBmp !== small) small.recycle()
        preview.setImageBitmap(previewBmp)
    }
    val kindNames = listOf(
        Filters.Kind.BLUR to R.string.filter_blur,
        Filters.Kind.SHARPEN to R.string.filter_sharpen,
        Filters.Kind.NOISE to R.string.filter_noise,
        Filters.Kind.CURVES to R.string.filter_curves,
        Filters.Kind.LEVELS to R.string.filter_levels,
        Filters.Kind.GRADIENT_MAP to R.string.filter_gradient_map
    )
    Filters.mapDark = color; Filters.mapLight = 0xFFFFFFFF.toInt()
    c.addView(buttonGrid(3, kindNames.map { (k, res) ->
        chip(getString(res), filterKind == k) { filterKind = k; showPanel("filter") }
    }), llp(MATCH, WRAP).apply { topMargin = dp(8) })
    when (filterKind) {
        Filters.Kind.BLUR -> c.addView(sliderRow(getString(R.string.filter_blur), 16, filterBlur, { "${it}px" }) {
            filterBlur = it; refreshPreview()
        })
        Filters.Kind.SHARPEN -> c.addView(sliderRow(getString(R.string.filter_sharpen), 100, filterSharp, { "$it%" }) {
            filterSharp = it; refreshPreview()
        })
        Filters.Kind.NOISE -> c.addView(sliderRow(getString(R.string.filter_noise), 100, filterNoise, { "$it%" }) {
            filterNoise = it; refreshPreview()
        })
        Filters.Kind.CURVES -> {
            c.addView(sliderRow(getString(R.string.filter_curves), 200, filterCurve, { String.format(java.util.Locale.US, "%+d", it - 100) }) {
                filterCurve = it; refreshPreview()
            })
            c.addView(label(getString(R.string.filter_curves_hint), 11f, C.TEXT2))
        }
        Filters.Kind.LEVELS -> {
            c.addView(sliderRow(getString(R.string.filter_levels), 100, filterLevels, { "$it%" }) { filterLevels = it; refreshPreview() })
            c.addView(label(getString(R.string.filter_levels_hint), 11f, C.TEXT2))
        }
        Filters.Kind.GRADIENT_MAP -> {
            c.addView(sliderRow(getString(R.string.filter_gradient_map), 100, filterMap, { "$it%" }) { filterMap = it; refreshPreview() })
            c.addView(label(getString(R.string.filter_gradient_map_hint), 11f, C.TEXT2))
        }
    }
    c.addView(buttonGrid(2, listOf(
        actionButton(getString(R.string.reset)) { filterBlur = 4; filterSharp = 50; filterNoise = 30; filterCurve = 100; filterLevels = 100; filterMap = 100; showPanel("filter") },
        actionButton(getString(R.string.apply), primary = true) { applyFilter(d, layer) }
    )), llp(MATCH, WRAP).apply { topMargin = dp(8) })
    refreshPreview()
    return card(R.string.filters, c)
}


internal fun DrawActivity.applyFilter(d: Document, layer: Layer) {
    if (layer.isAdjustment || layer.locked || !layer.visible || !d.shownInGroup(layer)) { onLayerBlocked(); return }
    val amount = filterAmount()
    if ((filterKind == Filters.Kind.BLUR && filterBlur == 0) || (filterKind == Filters.Kind.CURVES && amount == 0f) || (filterKind != Filters.Kind.BLUR && filterKind != Filters.Kind.CURVES && amount <= 0f)) { closePanel(); return }
    var tx0 = d.cols; var tx1 = -1; var ty0 = d.rows; var ty1 = -1
    for (i in layer.tiles.indices) {
        if (layer.tiles[i] == null) continue
        val tx = i % d.cols; val ty = i / d.cols
        if (tx < tx0) tx0 = tx
        if (tx > tx1) tx1 = tx
        if (ty < ty0) ty0 = ty
        if (ty > ty1) ty1 = ty
    }
    if (tx1 < 0) { toast(getString(R.string.filter_empty)); return }
    val bx = tx0 * TILE; val by = ty0 * TILE
    val bw = min(d.width - bx, (tx1 - tx0 + 1) * TILE)
    val bh = min(d.height - by, (ty1 - ty0 + 1) * TILE)
    if (bw.toLong() * bh > 8_000_000L) { toast(getString(R.string.filter_too_large)); return }
    val kind = filterKind
    showBusy(true)
    // The worker rewrites tile bitmaps while the UI thread draws them — suspend canvas
    // drawing until it finishes, or the two threads race on the same Bitmaps.
    canvas.drawSuspended = true
    worker.execute {
        val edit = TileEdit(layer)
        var failed = false
        try {
            val src = renderLayerRegion(d, layer, bx, by, bw, bh, 1f)
            val out = Filters.apply(src, kind, amount)
            src.recycle()
            val p = Paint().apply { xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC) }
            for (ty in ty0..ty1) for (tx in tx0..tx1) {
                val idx = ty * d.cols + tx
                edit.record(idx)
                val t = layer.tiles[idx] ?: Tile.blank().also { layer.tiles[idx] = it }
                t.canvas.drawBitmap(out, (bx - tx * TILE).toFloat(), (by - ty * TILE).toFloat(), p)
                layer.dirty.add(idx)
            }
            out.recycle()
            layer.thumbDirty = true
        } catch (e: Throwable) { failed = true; runOnUiThread { reportError("Applying the filter", e) } }
        runOnUiThread {
            if (isFinishing || isDestroyed) return@runOnUiThread
            canvas.drawSuspended = false
            showBusy(false)
            if (failed) {
                if (!edit.isEmpty) edit.swap(d)
                canvas.invalidate()
                toast(getString(R.string.filter_failed))
                return@runOnUiThread
            }
            if (!edit.isEmpty) d.undo.push(edit)
            closePanel()
            afterDocChange(); redraw()
            flash(getString(R.string.filter_applied))
        }
    }
}


// ------------------------------------------------------------ timelapse

/** v8 step 9 — the timeline panel reads the recorder. */
fun DrawActivity.tl(): Timelapse? = timelapse


internal fun DrawActivity.exportTimelapse(seconds: Int) {
    val d = doc ?: return
    val tl = timelapse ?: return
    closePanel()
    showBusy(true, getString(R.string.tl_making, 0))
    worker.execute {
        val ok = try {
            tl.export(this, d, name, seconds, onProgress = { p -> runOnUiThread { busyText?.text = getString(R.string.tl_making, (p * 100).roundToInt()) } })
        } catch (e: Throwable) { Log.e("InkNest", "timelapse", e); false }
        runOnUiThread { if (!isFinishing && !isDestroyed) { showBusy(false); if (!ok) tl.lastError?.let { Log.e("InkNest", "timelapse export failed", it) }; toast(getString(if (ok) R.string.tl_saved else R.string.tl_failed)) } }
    }
}


fun DrawActivity.exportTimeline(durations: Map<String, Int>) {
    val d = doc ?: return
    val tl = timelapse ?: return
    closePanel()
    showBusy(true, getString(R.string.tl_making, 0))
    worker.execute {
        val ok = try {
            tl.export(this, d, name, 0, { p -> runOnUiThread { busyText?.text = getString(R.string.tl_making, (p * 100).roundToInt()) } }, durations)
        } catch (e: Throwable) { Log.e("InkNest", "timeline", e); false }
        runOnUiThread { if (!isFinishing && !isDestroyed) { showBusy(false); if (!ok) tl.lastError?.let { Log.e("InkNest", "timeline export failed", it) }; toast(getString(if (ok) R.string.tl_saved else R.string.tl_failed)) } }
    }
}


// ------------------------------------------------------------ PSD export

internal fun DrawActivity.exportPsd(uri: Uri) {
    val d = doc ?: return
    if (canvas.floating != null) canvas.commitSelection()
    showBusy(true)
    worker.execute {
        val ok = try {
            contentResolver.openOutputStream(uri)?.use { out -> PsdWriter.write(d, java.io.BufferedOutputStream(out, 1 shl 16)) } != null
        } catch (e: Throwable) { Log.e("InkNest", "psd", e); false }
        runOnUiThread { if (!isFinishing && !isDestroyed) { showBusy(false); toast(getString(if (ok) R.string.psd_saved else R.string.err_save)) } }
    }
}


// ------------------------------------------------------------ custom shapes

internal fun DrawActivity.shapesDir(): File = File(filesDir, "shapes").apply { mkdirs() }


internal fun DrawActivity.saveSelectionAsShape() {
    val f = canvas.floating ?: return
    val src = f.bmp
    worker.execute {
        try {
            val maxSide = 512f
            val sc = min(1f, maxSide / max(src.width, src.height))
            val bm = if (sc < 1f) android.graphics.Bitmap.createScaledBitmap(src, (src.width * sc).roundToInt().coerceAtLeast(1), (src.height * sc).roundToInt().coerceAtLeast(1), true) else src
            File(shapesDir(), "shape_${System.currentTimeMillis()}.png").outputStream().use { bm.compress(android.graphics.Bitmap.CompressFormat.PNG, 100, it) }
            if (bm !== src) bm.recycle()
            runOnUiThread { flash(getString(R.string.shape_saved)) }
        } catch (e: Throwable) { runOnUiThread { reportError("Saving the shape", e) } }
    }
}


// ------------------------------------------------------------ brush import / export

fun DrawActivity.importBrushMenu() {
    val items = arrayOf(getString(R.string.import_brush_file), getString(R.string.import_brush_image), getString(R.string.import_pattern_image))
    dialogBuilder().setTitle(R.string.import_brushes).setItems(items) { _, w ->
        val i = Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
        when (w) {
            0 -> { i.type = "*/*"; i.putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true); startActivityForResult(i, DrawActivity.REQ_BRUSH_FILE) }
            1 -> { i.type = "image/*"; startActivityForResult(i, DrawActivity.REQ_BRUSH_IMAGE) }
            else -> { i.type = "image/*"; startActivityForResult(i, DrawActivity.REQ_PATTERN) }
        }
    }.show()
}



fun DrawActivity.brushMenu(b: Brush, refresh: () -> Unit) {
    val opts = mutableListOf(getString(R.string.export_brush), getString(R.string.duplicate_brush))
    if (b.custom) { opts += getString(R.string.rename); opts += getString(R.string.delete) }
    dialogBuilder().setTitle(b.name).setItems(opts.toTypedArray()) { _, which ->
        // index 1 = "make a copy"; the rest keep their old numbers
        if (which == 1) { duplicateBrush(b, refresh); return@setItems }
        val w = if (which > 1) which - 1 else which
        when (w) {
            0 -> {
                exportingBrush = b
                val i = Intent(Intent.ACTION_CREATE_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("application/octet-stream").putExtra(Intent.EXTRA_TITLE, ImageUtil.safeName(b.name) + ".inkbrush")
                startActivityForResult(i, DrawActivity.REQ_BRUSH_EXPORT)
            }
            1 -> askText(getString(R.string.rename), b.name) { n ->
                if (n.isNotBlank()) { b.name = n.trim(); BrushLibrary.saveCustomList(prefs); refresh() }
            }
            2 -> confirm(b.name, getString(R.string.delete_brush_q, b.name), getString(R.string.delete)) {
                BrushLibrary.removeCustom(prefs, b)
                for (k in ToolKind.values()) if (prefs.toolBrush(k) == b.id) prefs.setToolBrush(k, BrushLibrary.defaultFor(k))
                refresh(); onBrushChanged()
            }
        }
    }.show()
}


internal fun DrawActivity.displayName(uri: Uri): String {
    try {
        contentResolver.query(uri, arrayOf(android.provider.OpenableColumns.DISPLAY_NAME), null, null, null)?.use { c ->
            if (c.moveToFirst()) return c.getString(0) ?: ""
        }
    } catch (_: Throwable) { }
    return uri.lastPathSegment ?: "brush"
}


internal fun DrawActivity.runBrushImport(uris: List<Uri>, kind: Int) {
    showBusy(true)
    worker.execute {
        val added = mutableListOf<Brush>()
        var err: Throwable? = null
        for (u in uris) {
            try {
                val n = displayName(u)
                added += when (kind) {
                    DrawActivity.REQ_BRUSH_FILE -> BrushImport.importFile(this, u, n)
                    DrawActivity.REQ_PATTERN -> BrushImport.importPattern(this, u, n)
                    else -> BrushImport.importImageBrush(this, u, n)
                }.brushes
            } catch (e: Throwable) { err = e }
        }
        runOnUiThread {
            showBusy(false)
            if (added.isEmpty()) {
                toast(getString(R.string.import_brush_failed) + (err?.message?.let { "\n$it" } ?: ""))
                return@runOnUiThread
            }
            for (b in added) BrushLibrary.addCustom(prefs, b)
            val cat = added.first().category
            flash(getString(R.string.brushes_added, added.size, getString(BrushLibrary.categoryName(cat))))
            if (openPanel != "brush") showPanel("brush")
            brushPanel?.showCategory(cat)
        }
    }
}



/** Makes an editable copy of any brush (built-in or imported) in the same category,
 *  selects it and opens its settings — the way to build a new brush of your own. */
fun DrawActivity.duplicateBrush(b: Brush, refresh: () -> Unit) {
    askText(getString(R.string.new_brush_name), b.name + " " + getString(R.string.copy_suffix)) { n ->
        val name = n.trim().ifEmpty { b.name }
        val nb = Brush("custom_" + System.currentTimeMillis(), name, b.category, b.size, shape = b.shape, maxSize = b.maxSize, custom = true)
        nb.load(b.toJson())
        nb.markDefaults()
        BrushLibrary.addCustom(prefs, nb)
        val kind = when (b.category) { "erase" -> ToolKind.ERASE; "blend" -> ToolKind.SMUDGE; else -> ToolKind.PAINT }
        prefs.setToolBrush(kind, nb.id)
        refresh(); onBrushChanged()
        flash(getString(R.string.brush_copied, name))
    }
}

/** Timelapse as an animated GIF (Pictures/InkNest). */
fun DrawActivity.exportTimelapseGif() {
    val tl = timelapse ?: return
    val d = doc ?: return
    closePanel()
    showBusy(true, getString(R.string.tl_gif_making, 0))
    worker.execute {
        val ok = try {
            GifExport.export(this, tl.frames(), name) { p -> runOnUiThread { busyText?.text = getString(R.string.tl_gif_making, (p * 100).roundToInt()) } }
        } catch (e: Throwable) { android.util.Log.e("InkNest", "gif", e); false }
        runOnUiThread { if (!isFinishing && !isDestroyed) { showBusy(false); toast(getString(if (ok) R.string.tl_gif_saved else R.string.tl_failed)) } }
    }
}
