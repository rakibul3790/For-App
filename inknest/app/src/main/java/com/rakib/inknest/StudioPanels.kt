package com.rakib.inknest

import android.content.Intent
import android.graphics.Bitmap
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.Path
import android.graphics.RectF
import android.net.Uri
import android.view.Gravity
import android.view.View
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import org.json.JSONObject
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

// Drawing-screen features added in v10: clone, lasso fill, replace colour, history,
// canvas size, SVG export, tracing, practice mode and the optional AI helper.

// ------------------------------------------------------------ clone

fun DrawActivity.clonePanel(): View {
    val c = vbox()
    c.addView(label(getString(R.string.clone_hint), 12f, C.TEXT2))
    c.addView(sliderRow(getString(R.string.size), 300, canvas.cloneSize.roundToInt().coerceIn(2, 300), { "$it px" }) {
        canvas.cloneSize = max(2f, it.toFloat()); prefs.cloneSize = canvas.cloneSize; syncSliders()
    })
    c.addView(sliderRow(getString(R.string.hardness), 100, (canvas.cloneHardness * 100).roundToInt(), { "$it%" }) {
        canvas.cloneHardness = it / 100f; prefs.cloneHardness = canvas.cloneHardness; syncSliders()
    })
    c.addView(actionButton(getString(R.string.clone_new_source), primary = true) {
        canvas.resetCloneSource(); flash(getString(R.string.clone_hint_short)); closePanel()
    }, llp(MATCH, WRAP).apply { topMargin = dp(8) })
    return card(R.string.tool_clone, c)
}

// ------------------------------------------------------------ lasso fill / replace colour

/** Fills the drawn loop on the active layer (with the current fill style / gradient). */
fun DrawActivity.lassoFill(pts: FloatArray) {
    val d = doc ?: return
    val layer = d.active
    if (layer.isAdjustment || layer.isText || layer.locked || !layer.visible || !d.shownInGroup(layer)) { onLayerBlocked(); return }
    var minX = Float.MAX_VALUE; var minY = Float.MAX_VALUE; var maxX = -Float.MAX_VALUE; var maxY = -Float.MAX_VALUE
    var i = 0
    while (i + 1 < pts.size) { minX = min(minX, pts[i]); maxX = max(maxX, pts[i]); minY = min(minY, pts[i + 1]); maxY = max(maxY, pts[i + 1]); i += 2 }
    val x0 = max(0, minX.toInt()); val y0 = max(0, minY.toInt())
    val x1 = min(d.width - 1, maxX.toInt() + 1); val y1 = min(d.height - 1, maxY.toInt() + 1)
    if (x1 <= x0 || y1 <= y0) return
    val c0 = color
    val cx = ((minX + maxX) / 2).toInt(); val cy = ((minY + maxY) / 2).toInt()
    showBusy(true, getString(R.string.filling))
    worker.execute {
        val mask: FillMask? = try {
            val bw = x1 - x0 + 1; val bh = y1 - y0 + 1
            val bm = Bitmap.createBitmap(bw, bh, Bitmap.Config.ALPHA_8)
            val path = Path(); path.moveTo(pts[0] - x0, pts[1] - y0)
            var k = 2
            while (k + 1 < pts.size) { path.lineTo(pts[k] - x0, pts[k + 1] - y0); k += 2 }
            path.close()
            Canvas(bm).drawPath(path, Paint().apply { style = Paint.Style.FILL; color = Color.BLACK; isAntiAlias = false })
            val a = ByteArray(bw * bh); bm.copyPixelsToBuffer(java.nio.ByteBuffer.wrap(a)); bm.recycle()
            val bits = BooleanArray(d.width * d.height)
            for (y in 0 until bh) for (x in 0 until bw) if (a[y * bw + x].toInt() != 0) bits[(y + y0) * d.width + x + x0] = true
            FillMask(bits, x0, y0, x1, y1)
        } catch (e: Throwable) { null }
        runOnUiThread {
            showBusy(false)
            if (mask == null) { toast(getString(R.string.err_memory)); return@runOnUiThread }
            val e = FloodFill.apply(d, layer, mask, c0, fillGradient(cx, cy, c0))
            if (e != null) { d.undo.push(e); layersPanel?.refreshThumbs(); minimap?.refreshThumb(); recordFrame(); scheduleSave() }
            canvas.invalidate()
        }
    }
}

/** Replace colour: every pixel of the active layer close to the tapped colour gets the current colour (alpha kept). */
fun DrawActivity.replaceColourAt(x: Int, y: Int) {
    val d = doc ?: return
    val layer = d.active
    if (layer.isAdjustment || layer.isText || layer.locked || !layer.visible || !d.shownInGroup(layer)) { onLayerBlocked(); return }
    if (x !in 0 until d.width || y !in 0 until d.height) return
    val t = layer.tiles[(y / TILE) * d.cols + x / TILE] ?: run { flash(getString(R.string.replace_nothing)); return }
    val target = t.bitmap.getPixel(x % TILE, y % TILE)
    if ((target ushr 24) == 0) { flash(getString(R.string.replace_nothing)); return }
    val tol = (prefs.fillTolerance * 255 * 1.2f).coerceIn(8f, 255f)
    val newC = color
    showBusy(true, getString(R.string.filling))
    worker.execute {
        val edit = TileEdit(layer)
        val px = IntArray(TILE * TILE)
        val tr = (target shr 16) and 255; val tg = (target shr 8) and 255; val tb = target and 255
        val nr = (newC shr 16) and 255; val ng = (newC shr 8) and 255; val nb = newC and 255
        var changed = 0
        try {
            for (idx in layer.tiles.indices) {
                val tile = layer.tiles[idx] ?: continue
                tile.bitmap.getPixels(px, 0, TILE, 0, 0, TILE, TILE)
                var any = false
                for (i in px.indices) {
                    val p = px[i]; val a = p ushr 24
                    if (a == 0) continue
                    val dr = ((p shr 16) and 255) - tr; val dg = ((p shr 8) and 255) - tg; val db = (p and 255) - tb
                    if (kotlin.math.sqrt((dr * dr + dg * dg + db * db).toFloat()) > tol) continue
                    if (!any) { edit.record(idx); any = true }
                    px[i] = (a shl 24) or (nr shl 16) or (ng shl 8) or nb
                    changed++
                }
                if (any) { tile.bitmap.setPixels(px, 0, TILE, 0, 0, TILE, TILE); layer.dirty.add(idx) }
            }
            layer.thumbDirty = true
        } catch (e: Throwable) { android.util.Log.e("InkNest", "replace", e) }
        runOnUiThread {
            showBusy(false)
            if (!edit.isEmpty) { d.undo.push(edit); layersPanel?.refreshThumbs(); minimap?.refreshThumb(); recordFrame(); scheduleSave(); flash(getString(R.string.replace_done, changed)) }
            canvas.invalidate()
        }
    }
}

// ------------------------------------------------------------ undo history

private fun DrawActivity.undoLabel(e: UndoEntry): String = getString(when (e) {
    is TileEdit -> R.string.h_paint
    is MaskTileEdit -> R.string.h_mask
    is LayerStack -> R.string.h_layers
    is PropsEdit -> R.string.h_layer_settings
    is AdjEdit -> R.string.adjustments
    is TextEdit -> R.string.tool_text
    is PaperEdit -> R.string.paper
    is GroupPropsEdit -> R.string.group
    is ColouringEdit -> R.string.colouring_mode
    else -> R.string.h_several
})

fun DrawActivity.historyPanel(d: Document): View {
    val c = vbox()
    c.addView(label(getString(R.string.history_hint), 12f, C.TEXT2))
    val undo = d.undo.undoEntries(); val redo = d.undo.redoEntries()
    fun row(text: String, sub: String, current: Boolean, future: Boolean, onTap: () -> Unit) {
        val r = hbox()
        r.setPadding(dp(10), dp(8), dp(10), dp(8))
        r.background = rounded(if (current) C.ACCENT_DIM else C.SURFACE, dp(12).toFloat())
        r.alpha = if (future) 0.5f else 1f
        r.addView(label(text, 13.5f, C.TEXT, current), llp(0, WRAP, 1f))
        r.addView(label(sub, 11f, C.TEXT2))
        r.setOnClickListener { onTap() }
        c.addView(r, llp(MATCH, WRAP).apply { topMargin = dp(4) })
    }
    // future steps (redo), furthest first
    for (j in 0 until redo.size) {
        val steps = redo.size - j
        row(undoLabel(redo[j]), getString(R.string.h_redo_n, steps), false, true) {
            repeat(steps) { d.undo.redo() }; afterUndoRedo(); showPanel("history")
        }
    }
    for (i in undo.indices.reversed()) {
        val back = undo.size - 1 - i
        row(undoLabel(undo[i]), if (back == 0) getString(R.string.h_now) else getString(R.string.h_undo_n, back), back == 0, false) {
            if (back > 0) { if (canvas.floating != null) canvas.commitSelection(); repeat(back) { d.undo.undo() }; afterUndoRedo(); showPanel("history") }
        }
    }
    row(getString(R.string.h_start), if (undo.isEmpty()) getString(R.string.h_now) else getString(R.string.h_undo_n, undo.size), undo.isEmpty(), false) {
        if (undo.isNotEmpty()) { if (canvas.floating != null) canvas.commitSelection(); repeat(undo.size) { d.undo.undo() }; afterUndoRedo(); showPanel("history") }
    }
    c.addView(sectionTitle(getString(R.string.versions)))
    c.addView(actionButton(getString(R.string.save_version), primary = true) {
        saveNow()
        ProjectStore.io.execute {
            val f = try { BackupStore.backupNow(this, dir, name) } catch (_: Throwable) { null }
            runOnUiThread { toast(getString(if (f != null) R.string.version_saved else R.string.backup_failed)) }
        }
    }, llp(MATCH, WRAP))
    c.addView(label(getString(R.string.versions_hint), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
    return card(R.string.history, c)
}

// ------------------------------------------------------------ canvas size / resize

fun DrawActivity.canvasSizeDialog() {
    val d = doc ?: return
    val box = vbox(); box.setPadding(dp(20), dp(8), dp(20), 0)
    var mode = 0
    val wEt = EditText(this).apply { setText(d.width.toString()); inputType = android.text.InputType.TYPE_CLASS_NUMBER; setTextColor(C.TEXT) }
    val hEt = EditText(this).apply { setText(d.height.toString()); inputType = android.text.InputType.TYPE_CLASS_NUMBER; setTextColor(C.TEXT) }
    val chips = hbox()
    fun buildChips() {
        chips.removeAllViews()
        chips.addView(chip(getString(R.string.cs_resize), mode == 0) { mode = 0; buildChips() }, llp(WRAP, WRAP).apply { rightMargin = dp(6) })
        chips.addView(chip(getString(R.string.cs_canvas), mode == 1) { mode = 1; buildChips() })
    }
    buildChips()
    box.addView(chips)
    box.addView(label(getString(R.string.cs_hint), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, dp(6)) })
    val row = hbox()
    row.addView(wEt, llp(0, WRAP, 1f)); row.addView(label(" × ", 14f, C.TEXT)); row.addView(hEt, llp(0, WRAP, 1f))
    box.addView(row)
    // keep the aspect ratio while resizing
    var lock = false
    wEt.addTextChangedListener(object : android.text.TextWatcher {
        override fun afterTextChanged(s: android.text.Editable?) {
            if (lock || mode != 0) return
            val w = s?.toString()?.toIntOrNull() ?: return
            lock = true; hEt.setText(max(1, (w.toLong() * d.height / d.width).toInt()).toString()); lock = false
        }
        override fun beforeTextChanged(s: CharSequence?, a: Int, b: Int, c: Int) {}
        override fun onTextChanged(s: CharSequence?, a: Int, b: Int, c: Int) {}
    })
    dialogBuilder().setTitle(R.string.canvas_size).setView(box)
        .setPositiveButton(R.string.apply) { _, _ ->
            val nw = wEt.text.toString().toIntOrNull() ?: return@setPositiveButton
            val nh = hEt.text.toString().toIntOrNull() ?: return@setPositiveButton
            if (nw !in 64..8192 || nh !in 64..8192 || nw.toLong() * nh > Document.MAX_PIXELS) { toast(getString(R.string.size_invalid)); return@setPositiveButton }
            if (nw == d.width && nh == d.height) return@setPositiveButton
            confirm(getString(R.string.canvas_size), getString(R.string.cs_confirm), getString(R.string.apply)) { resizeCanvas(nw, nh, mode == 0) }
        }
        .setNegativeButton(R.string.cancel, null).show()
}

/** Builds a new document of nw × nh: scaled ([scale] = true) or with the old picture centred. */
fun DrawActivity.resizeCanvas(nw: Int, nh: Int, scale: Boolean) {
    val d = doc ?: return
    if (canvas.floating != null) canvas.commitSelection()
    saveNow()
    showBusy(true, getString(R.string.cs_working))
    worker.execute {
        try { BackupStore.backupNow(this, dir, name) } catch (_: Throwable) { }
        val nd: Document? = try {
            val n = Document(nw, nh)
            n.paperColor = d.paperColor; n.paperType = d.paperType; n.paperVisible = d.paperVisible
            n.colouringMode = d.colouringMode; n.lineArtUid = d.lineArtUid
            n.groups.putAll(d.groups)
            val m = Matrix()
            if (scale) m.setScale(nw / d.width.toFloat(), nh / d.height.toFloat())
            else m.setTranslate(((nw - d.width) / 2).toFloat(), ((nh - d.height) / 2).toFloat())
            val sx = nw / d.width.toFloat(); val sy = nh / d.height.toFloat()
            val p = Paint(Paint.FILTER_BITMAP_FLAG)
            fun copyTiles(src: Array<Tile?>, dst: Array<Tile?>) {
                for (ty in 0 until d.rows) for (tx in 0 until d.cols) {
                    val t = src[ty * d.cols + tx] ?: continue
                    val r = RectF(tx * TILE.toFloat(), ty * TILE.toFloat(), (tx + 1) * TILE.toFloat(), (ty + 1) * TILE.toFloat())
                    m.mapRect(r)
                    val nx0 = max(0, (r.left / TILE).toInt()); val nx1 = min(n.cols - 1, ((r.right - 0.01f) / TILE).toInt())
                    val ny0 = max(0, (r.top / TILE).toInt()); val ny1 = min(n.rows - 1, ((r.bottom - 0.01f) / TILE).toInt())
                    for (y in ny0..ny1) for (x in nx0..nx1) {
                        val di = y * n.cols + x
                        val dt = dst[di] ?: Tile.blank().also { dst[di] = it }
                        val c = dt.canvas
                        c.save(); c.translate(-x * TILE.toFloat(), -y * TILE.toFloat()); c.concat(m)
                        c.drawBitmap(t.bitmap, tx * TILE.toFloat(), ty * TILE.toFloat(), p)
                        c.restore()
                    }
                }
            }
            for (l in d.layers) {
                val nl = Layer(l.uid, l.name, n.cols, n.rows)
                nl.apply(l.props())
                nl.adjustment = l.adjustment
                nl.text = l.text?.copy()?.also { t ->
                    if (scale) { t.x *= sx; t.y *= sy; t.size *= min(sx, sy) } else { t.x += (nw - d.width) / 2f; t.y += (nh - d.height) / 2f }
                }
                nl.hasMask = l.hasMask; nl.maskVisible = l.maskVisible; nl.maskActive = l.maskActive; nl.maskPaintWhite = l.maskPaintWhite
                if (!l.isText && !l.isAdjustment) copyTiles(l.tiles, nl.tiles)
                if (l.hasMask) copyTiles(l.maskTiles, nl.maskTiles)
                nl.markAllDirty()
                for (i in nl.maskTiles.indices) nl.maskDirty.add(i)
                n.layers.add(nl)
            }
            n.activeIndex = d.activeIndex.coerceIn(0, max(0, n.layers.size - 1))
            n
        } catch (e: Throwable) { android.util.Log.e("InkNest", "resize", e); null }
        runOnUiThread {
            showBusy(false)
            if (nd == null) { toast(getString(R.string.err_memory)); return@runOnUiThread }
            nd.undo.onChange = { updateUndoButtons() }
            doc = nd
            closePanel()
            canvas.setDocument(nd)
            canvas.fitToScreen()
            updateUndoButtons()
            minimap?.refreshThumb()
            saveNow()
            flash(getString(R.string.cs_done, nw, nh))
        }
    }
}

// ------------------------------------------------------------ SVG export

fun DrawActivity.exportSvg(uri: Uri) {
    val d = doc ?: return
    if (canvas.floating != null) canvas.commitSelection()
    showBusy(true, getString(R.string.svg_working))
    worker.execute {
        val ok = try {
            val bmp = Renderer.renderComposite(d, false, 1f)
            val r = contentResolver.openOutputStream(uri)?.use { SvgTrace.write(bmp, d.width, d.height, it) } != null
            bmp.recycle(); r
        } catch (e: Throwable) { android.util.Log.e("InkNest", "svg", e); false }
        runOnUiThread { if (!isFinishing && !isDestroyed) { showBusy(false); toast(getString(if (ok) R.string.svg_saved else R.string.err_save)) } }
    }
}

// ------------------------------------------------------------ tracing

fun DrawActivity.setTrace(b: Bitmap?) {
    val old = canvas.traceBitmap
    canvas.traceBitmap = b
    if (old != null && old !== b) try { old.recycle() } catch (_: Throwable) { }
    flash(getString(if (b != null) R.string.trace_on else R.string.trace_off))
}

fun DrawActivity.loadTrace(uri: Uri) {
    worker.execute {
        val b = try { ImageUtil.decode(this, uri, 2048) } catch (_: Throwable) { null }
        runOnUiThread { if (b == null) toast(getString(R.string.err_image)) else setTrace(b) }
    }
}

// ------------------------------------------------------------ practice mode

/** A timed practice session: one reference after another, each pose on its own layer. */
class PracticeSession(val uris: List<Uri>, val seconds: Int) {
    var index = 0
    var window: ReferenceWindow? = null
    var timerView: TextView? = null
    var endsAt = 0L
}

fun DrawActivity.startPracticePicker() {
    closePanel()
    val secs = intArrayOf(30, 60, 120, 300, 600)
    val names = arrayOf("30 s", "1 min", "2 min", "5 min", "10 min")
    dialogBuilder().setTitle(R.string.practice_time).setItems(names) { _, w ->
        prefs.practiceSeconds = secs[w]
        val i = Intent(Intent.ACTION_OPEN_DOCUMENT).addCategory(Intent.CATEGORY_OPENABLE).setType("image/*")
            .putExtra(Intent.EXTRA_ALLOW_MULTIPLE, true)
        startActivityForResult(i, DrawActivity.REQ_PRACTICE)
    }.show()
}

fun DrawActivity.startPractice(uris: List<Uri>) {
    if (uris.isEmpty()) return
    stopPractice(false)
    val ps = PracticeSession(uris.shuffled(), prefs.practiceSeconds)
    practice = ps
    val tv = label("", 15f, 0xFFFFFFFF.toInt(), true).apply {
        background = rounded(0xEE2A2824.toInt(), dp(18).toFloat()); setPadding(dp(14), dp(7), dp(14), dp(7))
        setOnClickListener { practiceMenu() }
    }
    ui.addView(tv, flp(WRAP, WRAP, Gravity.BOTTOM or Gravity.CENTER_HORIZONTAL).apply { bottomMargin = dp(84) })
    ps.timerView = tv
    practiceNext(first = true)
}

private fun DrawActivity.practiceMenu() {
    val items = arrayOf(getString(R.string.practice_next), getString(R.string.practice_stop))
    dialogBuilder().setTitle(R.string.practice).setItems(items) { _, w -> if (w == 0) practiceNext(false) else stopPractice(true) }.show()
}

fun DrawActivity.practiceNext(first: Boolean) {
    val ps = practice ?: return
    val d = doc ?: return
    if (!first) ps.index++
    if (ps.index >= ps.uris.size) { stopPractice(true); flash(getString(R.string.practice_done)); return }
    // new layer for this pose; the previous pose is hidden
    if (d.layers.size < d.maxLayers()) {
        val e = LayerStack(ArrayList(d.layers), d.activeIndex)
        if (!first) d.active.visible = false
        val l = d.createLayer(getString(R.string.practice_pose, ps.index + 1))
        d.layers.add(d.activeIndex + 1, l); d.activeIndex += 1; d.adoptGroup(d.activeIndex)
        d.undo.push(e)
        layersPanel?.refresh(); canvas.invalidate()
    }
    val uri = ps.uris[ps.index]
    worker.execute {
        val b = try { ImageUtil.decode(this, uri, 2048) } catch (_: Throwable) { null }
        runOnUiThread {
            if (practice !== ps) { b?.recycle(); return@runOnUiThread }
            if (b == null) { practiceNext(false); return@runOnUiThread }
            val w = ps.window ?: ReferenceWindow(this, ui, ReferenceStore.RefState("", 1f, false, 0, 12, 90, 190, 240), {}, { stopPractice(true) }).also { ps.window = it }
            w.setBitmap(b)
            ps.endsAt = System.currentTimeMillis() + ps.seconds * 1000L
            tickPractice()
        }
    }
}

fun DrawActivity.tickPractice() {
    val ps = practice ?: return
    val left = ((ps.endsAt - System.currentTimeMillis()) / 1000L).toInt()
    if (left <= 0) {
        performHaptic()
        practiceNext(false); return
    }
    ps.timerView?.text = getString(R.string.practice_timer, ps.index + 1, ps.uris.size, left / 60, left % 60)
    handler.postDelayed({ if (practice === ps) tickPractice() }, 500)
}

private fun DrawActivity.performHaptic() {
    try { root.performHapticFeedback(android.view.HapticFeedbackConstants.LONG_PRESS) } catch (_: Throwable) { }
}

fun DrawActivity.stopPractice(announce: Boolean) {
    val ps = practice ?: return
    practice = null
    ps.timerView?.let { ui.removeView(it) }
    ps.window?.remove()
    if (announce) flash(getString(R.string.practice_stopped))
}

// ------------------------------------------------------------ AI helper (Gemini, optional)

fun DrawActivity.aiPanel(): View {
    val c = vbox()
    if (prefs.geminiKey.isBlank()) {
        c.addView(label(getString(R.string.ai_no_key), 12f, C.TEXT2))
        c.addView(actionButton(getString(R.string.ai_set_key), primary = true) { askGeminiKey { showPanel("ai") } }, llp(MATCH, WRAP).apply { topMargin = dp(8) })
        return card(R.string.ai_helper, c)
    }
    c.addView(label(getString(R.string.ai_hint), 12f, C.TEXT2))
    c.addView(actionButton(getString(R.string.ai_open_tutor), primary = true) { closePanel(); if (!assistantShown()) toggleAssistant() else assistant?.openChat() }, llp(MATCH, WRAP).apply { topMargin = dp(8) })
    c.addView(buttonGrid(2, listOf(
        actionButton(getString(R.string.ai_colours), primary = true) { aiColourIdeas() },
        actionButton(getString(R.string.ai_feedback), primary = true) { aiFeedback() }
    )), llp(MATCH, WRAP).apply { topMargin = dp(8) })
    c.addView(actionButton(getString(R.string.ai_change_key)) { askGeminiKey { showPanel("ai") } }, llp(MATCH, WRAP).apply { topMargin = dp(8) })
    c.addView(label(getString(R.string.ai_privacy), 11f, C.TEXT2).apply { setPadding(0, dp(6), 0, 0) })
    return card(R.string.ai_helper, c)
}

fun android.content.Context.askGeminiKeyDialog(prefs: Prefs, done: () -> Unit) {
    askText(getString(R.string.ai_key_title), prefs.geminiKey) { k -> prefs.geminiKey = k.trim(); done() }
}

fun DrawActivity.askGeminiKey(done: () -> Unit) = askGeminiKeyDialog(prefs, done)

private fun DrawActivity.runAi(prompt: String, json: Boolean, onResult: (String) -> Unit) {
    val d = doc ?: return
    val key = prefs.geminiKey
    if (key.isBlank()) { showPanel("ai"); return }
    closePanel()
    showBusy(true, getString(R.string.ai_thinking))
    worker.execute {
        var err: String? = null
        val res = try {
            val bmp = Renderer.renderComposite(d, true, min(1f, 1024f / max(d.width, d.height)))
            val r = GeminiClient.ask(key, bmp, prompt, json); bmp.recycle(); r
        } catch (e: Throwable) { err = e.message ?: e.javaClass.simpleName; null }
        runOnUiThread {
            if (isFinishing || isDestroyed) return@runOnUiThread
            showBusy(false)
            if (res == null) toast(getString(R.string.ai_failed, err ?: "")) else onResult(res)
        }
    }
}

private fun DrawActivity.langName(): String = if (prefs.language == "bn") "Bengali" else "English"

fun DrawActivity.aiColourIdeas() {
    val prompt = "You are a colouring assistant. Look at this drawing and suggest 3 different colour schemes for colouring it. " +
        "Reply as JSON: {\"schemes\":[{\"name\":\"short name in ${langName()}\",\"colors\":[\"#RRGGBB\", ... 6 colours]}]}"
    runAi(prompt, true) { txt ->
        val schemes = try {
            val arr = JSONObject(txt).getJSONArray("schemes")
            (0 until arr.length()).map { i ->
                val o = arr.getJSONObject(i)
                val ca = o.getJSONArray("colors")
                o.optString("name", "AI $i") to (0 until ca.length()).mapNotNull { j -> try { Color.parseColor(ca.getString(j)) } catch (_: Exception) { null } }
            }.filter { it.second.isNotEmpty() }
        } catch (e: Exception) { emptyList() }
        if (schemes.isEmpty()) { toast(getString(R.string.ai_failed, "")); return@runAi }
        val box = vbox(); box.setPadding(dp(16), dp(8), dp(16), 0)
        for ((n, cols) in schemes) {
            box.addView(label(n, 14f, C.TEXT, true).apply { setPadding(0, dp(8), 0, dp(4)) })
            val row = hbox()
            for (col in cols) row.addView(View(this).apply { background = rounded(col, dp(8).toFloat(), C.STROKE, 1); setOnClickListener { setColor(col); flash(getString(R.string.ai_colour_picked)) } },
                llp(0, dp(34), 1f).apply { rightMargin = dp(5) })
            box.addView(row, llp(MATCH, WRAP))
            box.addView(label(getString(R.string.ai_save_set), 12f, C.ACCENT, true).apply {
                setPadding(0, dp(4), 0, 0)
                setOnClickListener {
                    val store = colorSets()
                    val sets = store.userSets()
                    var nm = "AI: $n"; var k = 2
                    while (!store.isSetNameFree(nm)) nm = "AI: $n ${k++}"
                    sets[nm] = cols.toMutableList(); store.saveSets(sets)
                    flash(getString(R.string.ai_set_saved, nm))
                }
            })
        }
        val sc = ScrollView(this); sc.addView(box)
        dialogBuilder().setTitle(R.string.ai_colours).setView(sc).setPositiveButton(R.string.done, null).show()
    }
}

fun DrawActivity.aiFeedback() {
    val prompt = "You are a friendly drawing teacher. This is a sketch (often a face). In ${langName()}, give short, practical feedback: " +
        "1) what works well, 2) proportion problems (eyes, nose, mouth, ears, jaw), 3) shading / values, 4) the next 3 things to fix. " +
        "Use short bullet points, no more than 180 words."
    runAi(prompt, false) { txt ->
        val tv = label(txt.replace("**", ""), 14f, C.TEXT).apply { setPadding(dp(20), dp(10), dp(20), dp(4)); setTextIsSelectable(true) }
        val sc = ScrollView(this); sc.addView(tv)
        dialogBuilder().setTitle(R.string.ai_feedback).setView(sc).setPositiveButton(R.string.done, null).show()
    }
}
