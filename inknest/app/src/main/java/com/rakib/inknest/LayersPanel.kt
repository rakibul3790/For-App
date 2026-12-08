package com.rakib.inknest

import android.annotation.SuppressLint
import android.graphics.Bitmap
import android.graphics.Canvas
import android.view.HapticFeedbackConstants
import android.view.MotionEvent
import kotlin.math.abs
import android.graphics.Paint
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.graphics.RectF
import android.view.Gravity
import android.view.View
import android.widget.HorizontalScrollView
import android.widget.ImageView
import android.widget.LinearLayout
import kotlin.math.floor
import kotlin.math.roundToInt

class LayersPanel(private val a: DrawActivity, private val doc: Document) {
    val view: View
    private val list: LinearLayout = a.vbox()
    private val props: LinearLayout = a.vbox()
    private var opacityStart: LayerProps? = null
    private val rows = ArrayList<View>()
    /** Layer index shown by each draggable row. */
    private val rowLayer = ArrayList<Int>()
    private var dragFrom = -1
    private var dragTo = -1

    init {
        val content = a.vbox()
        content.addView(list, llp(MATCH, WRAP))
        content.addView(props, llp(MATCH, WRAP).apply { topMargin = a.dp(6) })
        val add = IconButton(a, Icon.PLUS).onClick { addLayer() }
        val adj = IconButton(a, Icon.ADJUST).onClick { addAdjustmentLayer() }
        adj.tooltipText = a.getString(R.string.add_adjustment_layer)
        val img = IconButton(a, Icon.IMAGE).onClick { a.requestLayerImage() }
        val dup = IconButton(a, Icon.DUPLICATE).onClick { duplicate() }
        val del = IconButton(a, Icon.TRASH).onClick { deleteLayer() }
        val grp = IconButton(a, Icon.FOLDER).onClick { newGroup() }
        grp.tooltipText = a.getString(R.string.new_group)
        view = a.panelCard(a.getString(R.string.layers), a.panelMaxHeight(), listOf(add, adj, grp, img, dup, del), { a.closePanel() }, content)
        refresh()
    }

    fun refresh() {
        buildList()
        buildProps()
        a.onViewChanged()
    }

    fun refreshThumbs() = buildList()

    private fun thumbFor(l: Layer): android.graphics.Bitmap? {
        if (l.thumbDirty || l.thumb == null) {
            l.thumb = try { Renderer.layerThumb(doc, l, a.dp(46)) } catch (e: Throwable) { null }
            l.thumbDirty = false
        }
        return l.thumb
    }

    /** v8 step 5 — greyscale mask preview, rebuilt together with the layer
     *  thumbnail (both are invalidated by thumbDirty). Call BEFORE thumbFor(),
     *  which clears the flag. */
    private fun maskThumbFor(l: Layer): android.graphics.Bitmap? {
        if (l.thumbDirty || l.maskThumb == null) {
            l.maskThumb = try { Renderer.maskThumb(doc, l, a.dp(28)) } catch (e: Throwable) { null }
        }
        return l.maskThumb
    }

    private fun buildList() {
        list.removeAllViews()
        rows.clear(); rowLayer.clear()
        list.addView(a.label(a.getString(R.string.layers_drag_hint), 11f, C.TEXT2).apply { setPadding(a.dp(2), 0, 0, a.dp(6)) })
        var prevGroup = ""
        for (i in doc.layers.indices.reversed()) {
            val l = doc.layers[i]
            val g = doc.groupOf(l)
            if (g != null && l.group != prevGroup) list.addView(groupHeader(g), llp(MATCH, WRAP).apply { bottomMargin = a.dp(5) })
            prevGroup = if (g != null) l.group else ""
            if (g != null && g.collapsed) continue
            val active = i == doc.activeIndex
            val row = a.hbox()
            val indent = (if (g != null) 18 else 0) + (if (l.clipping) 12 else 0)
            row.setPadding(a.dp(8 + indent), a.dp(6), a.dp(4), a.dp(6))
            if (g != null && !g.visible) row.alpha = 0.55f
            row.background = if (active) rounded(C.SURFACE2, a.dp(12).toFloat(), C.ACCENT, a.dp(1.5f)) else rounded(C.SURFACE, a.dp(12).toFloat())
            if (l.clipping) row.addView(ImageView(a).apply { setImageDrawable(IconDrawable(Icon.CLIP, C.TEXT2)) }, llp(a.dp(14), a.dp(14)).apply { rightMargin = a.dp(4) })
            // v8 step 5 — the mask thumbnail is read before the layer thumbnail
            // (thumbFor clears thumbDirty, which the mask preview shares).
            val mtBmp = if (l.hasMask) maskThumbFor(l) else null
            val th = ImageView(a)
            th.scaleType = ImageView.ScaleType.FIT_CENTER
            th.background = rounded(doc.paperColor or 0xFF000000.toInt(), a.dp(6).toFloat())
            th.setImageBitmap(thumbFor(l))
            row.addView(th, llp(a.dp(46), a.dp(46)))
            // v8 step 5 — the mask thumbnail. Tapping it toggles "paint on mask":
            // brush strokes then paint the mask instead of the layer.
            if (l.hasMask) {
                val mt = ImageView(a)
                mt.scaleType = ImageView.ScaleType.FIT_CENTER
                mt.background = rounded(0xFFFFFFFF.toInt(), a.dp(6).toFloat(), if (l.maskActive) C.ACCENT else C.STROKE, if (l.maskActive) a.dp(2) else 1)
                mt.setImageBitmap(mtBmp)
                mt.tooltipText = a.getString(R.string.mask_paint)
                mt.setOnClickListener {
                    l.maskActive = !l.maskActive
                    if (l.maskActive) a.flash(a.getString(R.string.mask_paint_hint))
                    changed()
                }
                row.addView(mt, llp(a.dp(28), a.dp(28)).apply { leftMargin = a.dp(6) })
            }
            val texts = a.vbox()
            texts.addView(a.label(l.name, 14f, if (active) C.ACCENT else C.TEXT, active).apply { maxLines = 1 })
            val sub = StringBuilder("${l.blend.label} (${(l.opacity * 100).roundToInt()}%)")
            // v8 step 10 — adjustment layers are marked, so they stand out from raster layers.
            if (l.isAdjustment) sub.append(" · ").append(a.getString(R.string.adj_layer_short))
            // v8 step 4 — text layers are marked, so they stand out from raster layers.
            if (l.text != null) sub.append(" · ").append(a.getString(R.string.text_layer))
            if (doc.isLineArt(l)) sub.append(" · ").append(a.getString(R.string.line_art))
            if (l.alphaLock) sub.append(" · ").append(a.getString(R.string.alpha_lock_short))
            if (l.reference) sub.append(" · ").append(a.getString(R.string.reference_short))
            // v8 step 5 — a mask on the layer, and whether it is being painted on.
            if (l.hasMask) sub.append(" · ").append(a.getString(R.string.mask))
            if (l.maskActive) sub.append(" · ").append(a.getString(R.string.mask_paint))
            texts.addView(a.label(sub.toString(), 11f, C.TEXT2).apply { maxLines = 1 })
            row.addView(texts, llp(0, WRAP, 1f).apply { leftMargin = a.dp(10) })
            val eye = IconButton(a, if (l.visible) Icon.EYE else Icon.EYE_OFF).onClick {
                val e = PropsEdit(l, l.props()); l.visible = !l.visible; doc.undo.push(e); changed()
            }
            row.addView(eye, llp(a.dp(38), a.dp(38)))
            val lock = IconButton(a, if (l.locked) Icon.LOCK else Icon.UNLOCK).onClick {
                // v8 step 3 — the Line Art layer stays locked while Colouring Mode is on.
                if (doc.colouringMode && doc.isLineArt(l) && l.locked) { a.flash(a.getString(R.string.line_art_locked_hint)); return@onClick }
                val e = PropsEdit(l, l.props()); l.locked = !l.locked; doc.undo.push(e); changed()
            }
            lock.isOn = l.locked
            row.addView(lock, llp(a.dp(38), a.dp(38)))
            attachDrag(row, rows.size, i, active)
            rows.add(row); rowLayer.add(i)
            list.addView(row, llp(MATCH, WRAP).apply { bottomMargin = a.dp(5) })
        }
        // Paper
        val row = a.hbox()
        row.setPadding(a.dp(8), a.dp(6), a.dp(4), a.dp(6))
        row.background = rounded(C.SURFACE, a.dp(12).toFloat())
        val sw = View(a).apply { background = rounded(doc.paperColor or 0xFF000000.toInt(), a.dp(6).toFloat(), 0x55FFFFFF, 1) }
        row.addView(sw, llp(a.dp(46), a.dp(46)))
        val texts = a.vbox()
        texts.addView(a.label(a.getString(R.string.paper), 14f))
        texts.addView(a.label(a.paperName(doc.paperType), 11f, C.TEXT2))
        row.addView(texts, llp(0, WRAP, 1f).apply { leftMargin = a.dp(10) })
        row.addView(IconButton(a, if (doc.paperVisible) Icon.EYE else Icon.EYE_OFF).onClick {
            val e = PaperEdit(doc.paperColor, doc.paperType, doc.paperVisible)
            doc.paperVisible = !doc.paperVisible; doc.undo.push(e); changed()
        }, llp(a.dp(38), a.dp(38)))
        row.setOnClickListener { a.showPanel("more") }
        list.addView(row, llp(MATCH, WRAP))
    }

    /** Long-press a layer, then drag it up or down to change the order. A short tap selects it. */
    @SuppressLint("ClickableViewAccessibility")
    private fun attachDrag(row: View, pos: Int, layerIdx: Int, active: Boolean) {
        var downY = 0f
        var dragging = false
        var moved = false
        val start = Runnable {
            dragging = true
            dragFrom = pos; dragTo = pos
            row.parent?.requestDisallowInterceptTouchEvent(true)
            row.performHapticFeedback(HapticFeedbackConstants.LONG_PRESS)
            row.elevation = a.dp(10).toFloat()
            row.background = rounded(C.PANEL, a.dp(12).toFloat(), C.ACCENT, a.dp(2))
            row.animate().scaleX(1.03f).scaleY(1.03f).setDuration(120).start()
        }
        row.setOnTouchListener { v, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> {
                    downY = e.rawY; dragging = false; moved = false
                    v.postDelayed(start, 380)
                }
                MotionEvent.ACTION_MOVE -> {
                    val dy = e.rawY - downY
                    if (!dragging) {
                        if (abs(dy) > a.dp(8)) { moved = true; v.removeCallbacks(start) }
                    } else {
                        v.translationY = dy
                        updateTarget(pos, dy, v.height + a.dp(5))
                    }
                }
                MotionEvent.ACTION_UP -> {
                    v.removeCallbacks(start)
                    if (dragging) finishDrag()
                    else if (!moved) {
                        // v8 step 3 — the Line Art layer cannot be selected (or renamed)
                        // while Colouring Mode is on: paint goes on the Colour layer.
                        if (doc.colouringMode && doc.isLineArt(doc.layers[layerIdx])) a.flash(a.getString(R.string.line_art_locked_hint))
                        else if (active) rename(doc.layers[layerIdx]) else { doc.activeIndex = layerIdx; refresh() }
                    }
                }
                MotionEvent.ACTION_CANCEL -> {
                    v.removeCallbacks(start)
                    // Cancel means the gesture was interrupted: revert, never commit the drag.
                    if (dragging) { dragging = false; dragFrom = -1; dragTo = -1; buildList() }
                }
            }
            true
        }
    }

    private fun updateTarget(from: Int, dy: Float, pitch: Int) {
        // Target from the dragged row's actual on-screen centre against the other rows'
        // layout positions: the old dy/pitch maths ignored group headers and the Paper row,
        // so dragging across a header landed a row away from where the user dropped.
        val fromRow = rows.getOrNull(from) ?: return
        val center = fromRow.top + fromRow.height / 2 + dy.toInt()
        var target = from
        var best = Int.MAX_VALUE
        for (k in rows.indices) {
            val r = rows[k]
            val d = abs(center - (r.top + r.height / 2))
            if (d < best) { best = d; target = k }
        }
        if (target == dragTo) return
        dragTo = target
        for (k in rows.indices) {
            if (k == from) continue
            val shift = when {
                from < target && k in (from + 1)..target -> -pitch.toFloat()
                from > target && k in target until from -> pitch.toFloat()
                else -> 0f
            }
            rows[k].animate().translationY(shift).setDuration(140).start()
        }
    }

    private fun finishDrag() {
        val from = dragFrom; val to = dragTo
        dragFrom = -1; dragTo = -1
        if (from < 0 || to < 0 || from == to) { buildList(); return }
        val fromL = rowLayer[from]
        val toL = rowLayer[to]
        val e = LayerStack(ArrayList(doc.layers), doc.activeIndex)
        val l = doc.layers[fromL]
        val pe = PropsEdit(l, l.props())
        doc.layers.removeAt(fromL)
        doc.layers.add(toL, l)
        // Folder membership: inside when dropped between two members, stays when at its own folder's edge
        val below = doc.layers.getOrNull(toL - 1)?.group ?: ""
        val above = doc.layers.getOrNull(toL + 1)?.group ?: ""
        l.group = when {
            below.isNotEmpty() && below == above -> below
            l.group.isNotEmpty() && (below == l.group || above == l.group) -> l.group
            // Single-member group: dropping on either side of its only member joins it.
            // (Joining used to need two members to land between, so these groups could
            // never gain a member by dragging.)
            below.isNotEmpty() && doc.groupRange(below)?.let { it.first == it.last } == true -> below
            above.isNotEmpty() && doc.groupRange(above)?.let { it.first == it.last } == true -> above
            else -> ""
        }
        doc.fixGroups()
        doc.activeIndex = toL
        doc.undo.push(GroupEdit(listOf(e, pe)))
        a.flash(a.getString(R.string.layer_moved))
        changed()
    }

    private fun buildProps() {
        props.removeAllViews()
        val l = doc.active
        props.addView(a.sectionTitle(a.getString(R.string.layer_properties) + " · " + l.name))
        props.addView(a.sliderRow(a.getString(R.string.opacity), 100, (l.opacity * 100).roundToInt(), { "$it%" },
            onStart = { opacityStart = l.props() },
            onStop = { opacityStart?.let { doc.undo.push(PropsEdit(l, it)) }; opacityStart = null; changed() }) {
            l.opacity = it / 100f; a.redraw()
        })
        // v8 step 10 — an adjustment layer has no pixels of its own: no blend
        // mode, alpha lock, clipping, reference or mask — only its settings,
        // edited in the Adjustments panel. Its opacity fades the effect.
        if (l.isAdjustment) {
            props.addView(a.sectionTitle(a.getString(R.string.adjustment_layer)))
            val ad = l.adjustment ?: AdjData().also { l.adjustment = it }
            props.addView(a.switchRow(a.getString(R.string.adj_enabled), ad.enabled) {
                val e = AdjEdit(l, ad.copy()); ad.enabled = it; doc.undo.push(e); changed()
            })
            props.addView(a.actionButton(a.getString(R.string.adjustments), primary = true) { a.showPanel("adjust") }, llp(MATCH, WRAP).apply { topMargin = a.dp(6) })
            props.addView(a.label(a.getString(R.string.adj_layer_hint, l.name), 11f, C.TEXT2).apply { setPadding(0, a.dp(6), 0, 0) })
        } else {
            props.addView(a.label(a.getString(R.string.blend_mode), 13f).apply { setPadding(0, a.dp(8), 0, a.dp(4)) })
            val chips = a.hbox()
            for (b in LayerBlend.values()) {
                chips.addView(a.chip(b.label, l.blend == b) {
                    val e = PropsEdit(l, l.props()); l.blend = b; doc.undo.push(e); changed()
                }, llp(WRAP, WRAP).apply { rightMargin = a.dp(6) })
            }
            val hs = HorizontalScrollView(a)
            hs.isHorizontalScrollBarEnabled = false
            hs.addView(chips)
            props.addView(hs, llp(MATCH, WRAP))
            hs.post {
                val idx = LayerBlend.values().indexOf(l.blend)
                if (idx > 2 && idx < chips.childCount) hs.scrollTo(chips.getChildAt(idx).left - a.dp(40), 0)
            }
            props.addView(a.switchRow(a.getString(R.string.alpha_lock), l.alphaLock) {
                val e = PropsEdit(l, l.props()); l.alphaLock = it; doc.undo.push(e); changed(false)
            })
            props.addView(a.switchRow(a.getString(R.string.clipping_mask), l.clipping) {
                val e = PropsEdit(l, l.props()); l.clipping = it; doc.undo.push(e); changed()
            })
            props.addView(a.switchRow(a.getString(R.string.reference_layer), l.reference) {
                val e = PropsEdit(l, l.props()); l.reference = it; doc.undo.push(e); changed(false)
            })
        }
        if (!l.isAdjustment) {
            // v8 step 5 — layer mask (mockup D8): add one, then paint on it with
            // the brush (black hides, white shows), hide/show it, apply it into
            // the layer's alpha, or delete it.
            props.addView(a.sectionTitle(a.getString(R.string.mask)))
            if (!l.hasMask) {
                props.addView(a.actionButton(a.getString(R.string.mask_add)) { addMask(l) }, llp(MATCH, WRAP).apply { topMargin = a.dp(4) })
            } else {
                props.addView(a.switchRow(a.getString(R.string.mask_paint), l.maskActive) {
                    l.maskActive = it
                    if (it) a.flash(a.getString(R.string.mask_paint_hint))
                    changed()
                })
                props.addView(a.switchRow(a.getString(R.string.mask_visible), l.maskVisible) {
                    val e = PropsEdit(l, l.props()); l.maskVisible = it; doc.undo.push(e); changed()
                })
                val bw = a.hbox()
                bw.addView(a.chip(a.getString(R.string.mask_black), !l.maskPaintWhite) { l.maskPaintWhite = false; changed() }, llp(WRAP, WRAP).apply { rightMargin = a.dp(6) })
                bw.addView(a.chip(a.getString(R.string.mask_white), l.maskPaintWhite) { l.maskPaintWhite = true; changed() }, llp(WRAP, WRAP))
                props.addView(bw, llp(MATCH, WRAP).apply { topMargin = a.dp(6) })
                val mbtns = listOf(
                    a.actionButton(a.getString(R.string.apply_mask)) { applyMask(l) },
                    a.actionButton(a.getString(R.string.delete_mask)) { deleteMask(l) }
                )
                props.addView(a.buttonGrid(2, mbtns), llp(MATCH, WRAP).apply { topMargin = a.dp(6) })
            }
        }
        // v8 step 3 — pick a different layer as the Line Art. The line art itself
        // shows a hint instead: it is locked and always on top while the mode is on.
        // v8 step 10 — an adjustment layer can never be the line art (no pixels).
        if (doc.colouringMode && !doc.isLineArt(l) && !l.isAdjustment) {
            props.addView(a.actionButton(a.getString(R.string.set_as_line_art)) { setAsLineArt(l) }, llp(MATCH, WRAP).apply { topMargin = a.dp(6) })
        } else if (doc.colouringMode && doc.isLineArt(l)) {
            props.addView(a.label(a.getString(R.string.line_art_locked_hint), 11f, C.TEXT2).apply { setPadding(0, a.dp(8), 0, 0) })
        }
        val btns = listOf(
            a.actionButton(a.getString(R.string.merge_down)) { mergeDown() },
            a.actionButton(a.getString(R.string.clear_layer)) { clear() },
            if (l.group.isEmpty()) a.actionButton(a.getString(R.string.new_group)) { newGroup() }
            else a.actionButton(a.getString(R.string.leave_group)) { leaveGroup(l) },
            a.actionButton(a.getString(R.string.group_with_below)) { groupWithBelow() },
            // v8 step 5 — merge all visible layers, and flatten the whole picture.
            a.actionButton(a.getString(R.string.merge_visible)) { mergeVisible() },
            a.actionButton(a.getString(R.string.flatten)) { flatten() }
        )
        props.addView(a.buttonGrid(2, btns), llp(MATCH, WRAP).apply { topMargin = a.dp(6) })
    }

    /** v8 step 3 — make [l] the Line Art layer: the old line art unlocks, this
     *  layer locks and moves to the top, and the Colour layer under it becomes active.
     *  RECHECK 2 — one undo step now (mode + uid + both layers' locked flags
     *  + the colour layer if one was created): undoing it used to leave the
     *  new line art locked on top with the old one unlocked. */
    private fun setAsLineArt(l: Layer) {
        val oldArt = doc.lineArtLayer()
        val stack = LayerStack(ArrayList(doc.layers), doc.activeIndex)
        val colouring = ColouringEdit(doc.colouringMode, doc.lineArtUid)
        val oldProps = oldArt?.let { PropsEdit(it, it.props()) }
        val newProps = PropsEdit(l, l.props())
        oldArt?.let { it.locked = false }
        doc.lineArtUid = l.uid
        l.locked = true
        doc.ensureLineArtOnTop()
        var colour = doc.colourLayer()
        if (colour == null) {
            colour = doc.createLayer(a.getString(R.string.colour_layer))
            doc.layers.add(doc.layers.size - 1, colour)
        }
        doc.activeIndex = doc.layers.indexOf(colour)
        val items = ArrayList<UndoEntry>().apply {
            add(stack); add(colouring)
            if (oldProps != null) add(oldProps)
            add(newProps)
        }
        doc.undo.push(GroupEdit(items))
        a.flash(a.getString(R.string.line_art_set, l.name))
        changed()
    }

    private fun changed(rebuild: Boolean = true) {
        a.afterDocChange()
        a.redraw()
        if (rebuild) refresh()
    }

    private fun addLayer() {
        if (doc.layers.size >= doc.maxLayers()) { a.toast(a.getString(R.string.layer_limit, doc.maxLayers())); return }
        val e = LayerStack(ArrayList(doc.layers), doc.activeIndex)
        val l = doc.createLayer(doc.nextLayerName(a.getString(R.string.layer)))
        doc.layers.add(doc.activeIndex + 1, l)
        doc.activeIndex += 1
        doc.adoptGroup(doc.activeIndex)
        doc.undo.push(e)
        changed()
    }

    /** v8 step 10 — an adjustment layer above the active layer: no pixels, its
     *  settings apply to everything below it. Opens the editor straight away. */
    private fun addAdjustmentLayer() {
        if (doc.layers.size >= doc.maxLayers()) { a.toast(a.getString(R.string.layer_limit, doc.maxLayers())); return }
        val e = LayerStack(ArrayList(doc.layers), doc.activeIndex)
        val l = doc.createLayer(doc.nextLayerName(a.getString(R.string.adjustment_layer)))
        l.adjustment = AdjData()
        doc.layers.add(doc.activeIndex + 1, l)
        doc.activeIndex += 1
        doc.adoptGroup(doc.activeIndex)
        doc.undo.push(e)
        changed()
        a.showPanel("adjust")
    }

    private fun duplicate() {
        if (doc.layers.size >= doc.maxLayers()) { a.toast(a.getString(R.string.layer_limit, doc.maxLayers())); return }
        val src = doc.active
        val e = LayerStack(ArrayList(doc.layers), doc.activeIndex)
        val l = try { src.duplicate(src.name + " " + a.getString(R.string.copy_suffix)) } catch (t: Throwable) { a.toast(a.getString(R.string.err_memory)); return }
        doc.layers.add(doc.activeIndex + 1, l)
        doc.activeIndex += 1
        doc.adoptGroup(doc.activeIndex)
        doc.undo.push(e)
        changed()
    }

    private fun deleteLayer() {
        // v8 step 3 — the Line Art layer cannot be deleted while Colouring Mode is on.
        if (doc.colouringMode && doc.isLineArt(doc.active)) { a.flash(a.getString(R.string.line_art_locked_hint)); return }
        if (doc.layers.size <= 1) { clear(); return }
        val e = LayerStack(ArrayList(doc.layers), doc.activeIndex)
        doc.layers.removeAt(doc.activeIndex)
        doc.activeIndex = (doc.activeIndex - 1).coerceAtLeast(0)
        doc.undo.push(e)
        a.flash(a.getString(R.string.layer_deleted))
        changed()
    }

    private fun clear() {
        val l = doc.active
        // v8 step 3 — the Line Art layer cannot be cleared while Colouring Mode is on.
        if (doc.colouringMode && doc.isLineArt(l)) { a.flash(a.getString(R.string.line_art_locked_hint)); return }
        // v8 step 10 — clearing an adjustment layer resets its settings to
        // defaults (undoable), it has no pixels to erase.
        if (l.isAdjustment) {
            val old = l.adjustment?.copy() ?: return
            l.adjustment = AdjData()
            l.thumbDirty = true
            doc.undo.push(AdjEdit(l, old))
            changed()
            return
        }
        // v8 step 4 — clearing a text layer removes its text (undoable), not its pixels.
        if (l.text != null) {
            val old = l.text?.copy() ?: return
            l.text = null
            l.thumbDirty = true
            doc.undo.push(TextEdit(l, old))
            changed()
            return
        }
        val e = TileEdit(l)
        for (i in l.tiles.indices) {
            val t = l.tiles[i] ?: continue
            e.saved[i] = t
            l.tiles[i] = null
            l.dirty.add(i)
        }
        l.thumbDirty = true
        if (!e.isEmpty) doc.undo.push(e)
        changed()
    }

    private fun mergeDown() {
        val i = doc.activeIndex
        if (i <= 0) { a.toast(a.getString(R.string.nothing_below)); return }
        val top = doc.layers[i]
        // v8 step 3 — the Line Art layer cannot be merged away while Colouring Mode is on.
        if (doc.colouringMode && doc.isLineArt(top)) { a.flash(a.getString(R.string.line_art_locked_hint)); return }
        // Merging a hidden layer used to delete it without merging anything: the pixel
        // merge is skipped for invisible layers but the layer was removed regardless.
        if (!top.visible) { a.toast(a.getString(R.string.merge_hidden)); return }
        val base = doc.layers[i - 1]
        // v8 step 10 — merging onto an adjustment layer would bake pixels into
        // a layer that holds none: refuse instead of silently losing the merge.
        if (base.isAdjustment) { a.toast(a.getString(R.string.merge_onto_adjustment)); return }
        // v8 step 10 — merging an adjustment layer down bakes its effect into
        // the layer below (its matrix, faded by its opacity), then removes it.
        if (top.isAdjustment) {
            val adj = top.adjustment
            if (adj != null && adj.enabled && !adj.isIdentity) {
                val filter = android.graphics.ColorMatrixColorFilter(adj.matrix(top.opacity))
                val edit = TileEdit(base)
                val p = Paint(Paint.FILTER_BITMAP_FLAG)
                p.colorFilter = filter
                p.xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC)
                for (k in base.tiles.indices) {
                    val t = base.tiles[k] ?: continue
                    edit.record(k)
                    val src = t.bitmap.copy(android.graphics.Bitmap.Config.ARGB_8888, false)
                    t.canvas.drawBitmap(src, 0f, 0f, p)
                    src.recycle()
                    t.bitmap.prepareToDraw()
                    base.dirty.add(k)
                }
                base.thumbDirty = true
                val stack = LayerStack(ArrayList(doc.layers), i)
                doc.layers.removeAt(i)
                doc.activeIndex = i - 1
                doc.undo.push(GroupEdit(listOf(edit, stack)))
                changed()
                return
            }
            // An identity / disabled adjustment merges away with nothing to bake.
            val stack = LayerStack(ArrayList(doc.layers), i)
            doc.layers.removeAt(i)
            doc.activeIndex = i - 1
            doc.undo.push(stack)
            changed()
            return
        }
        val edit = TileEdit(base)
        val p = Paint(Paint.FILTER_BITMAP_FLAG)
        p.alpha = (top.opacity * 255).roundToInt().coerceIn(0, 255)
        if (top.clipping) p.xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_ATOP)
        else if (top.blend != LayerBlend.NORMAL) p.blendMode = top.blend.mode
        // v8 step 4 — a text layer merged down paints its text into the layer
        // below first, so the merge does not silently lose the words.
        // RECHECK 1 — the text is masked like the pixels below: a masked
        // text layer must not bake unmasked words into the layer below.
        top.text?.let { TextRender.paintIntoTiles(doc, base, it, edit, top.opacity, top) }
        if (top.visible) {
            // RECHECK 1 — a mask on the top layer hides its pixels where
            // painted: punch the mask out of a copy of each tile before
            // drawing it in, or the merge resurrects hidden pixels.
            val maskOn = top.hasMask && top.maskVisible
            for (k in top.tiles.indices) {
                val t = top.tiles[k] ?: continue
                val existing = base.tiles[k]
                if (existing == null && top.clipping) continue
                edit.record(k)
                val bt = existing ?: Tile.blank().also { base.tiles[k] = it }
                val c: Canvas = bt.canvas
                val mt = if (maskOn) top.maskTiles[k] else null
                if (mt != null) {
                    val copy = t.bitmap.copy(Bitmap.Config.ARGB_8888, true)
                    Canvas(copy).drawBitmap(mt.bitmap, 0f, 0f, Paint().apply { xfermode = PorterDuffXfermode(PorterDuff.Mode.DST_OUT) })
                    c.drawBitmap(copy, 0f, 0f, p)
                    copy.recycle()
                } else {
                    c.drawBitmap(t.bitmap, 0f, 0f, p)
                }
                base.dirty.add(k)
            }
        }
        base.thumbDirty = true
        val stack = LayerStack(ArrayList(doc.layers), i)
        doc.layers.removeAt(i)
        doc.activeIndex = i - 1
        doc.undo.push(GroupEdit(listOf(edit, stack)))
        changed()
    }

    // ------------------------------------------------------------ v8 step 5: masks

    private fun addMask(l: Layer) {
        // v8 step 10 — an adjustment layer has no pixels for a mask to hide.
        if (l.isAdjustment) { a.flash(a.getString(R.string.layer_blocked)); return }
        if (l.hasMask) return
        val e = MaskTileEdit(l)
        l.hasMask = true
        l.maskVisible = true
        l.thumbDirty = true
        doc.undo.push(e)
        a.flash(a.getString(R.string.mask_added))
        changed()
    }

    private fun deleteMask(l: Layer) {
        if (!l.hasMask) return
        val e = MaskTileEdit(l)
        for (i in l.maskTiles.indices) if (l.maskTiles[i] != null) e.record(i)
        for (i in l.maskTiles.indices) l.maskTiles[i] = null
        l.hasMask = false
        l.maskActive = false
        l.thumbDirty = true
        doc.undo.push(e)
        a.flash(a.getString(R.string.mask_deleted))
        changed()
    }

    /** Bakes the mask into the layer's alpha (layer alpha × (1 − mask alpha))
     *  and removes the mask. Undoable; a mask with no paint still drops the
     *  (empty) mask, with nothing to restore. */
    private fun applyMask(l: Layer) {
        if (!l.hasMask) return
        val tileEdit = TileEdit(l)
        val maskEdit = MaskTileEdit(l)
        val px = IntArray(TILE * TILE)
        val mpx = IntArray(TILE * TILE)
        for (i in l.maskTiles.indices) {
            val m = l.maskTiles[i] ?: continue
            val t = l.tiles[i] ?: continue // transparent pixels stay transparent
            tileEdit.record(i)
            maskEdit.record(i)
            t.bitmap.getPixels(px, 0, TILE, 0, 0, TILE, TILE)
            m.bitmap.getPixels(mpx, 0, TILE, 0, 0, TILE, TILE)
            for (k in px.indices) {
                val ma = mpx[k] ushr 24
                if (ma == 0) continue
                val al = px[k] ushr 24
                if (al == 0) continue
                px[k] = ((al * (255 - ma) / 255) shl 24) or (px[k] and 0x00FFFFFF)
            }
            t.bitmap.setPixels(px, 0, TILE, 0, 0, TILE, TILE)
            l.dirty.add(i)
        }
        for (i in l.maskTiles.indices) l.maskTiles[i] = null
        l.hasMask = false
        l.maskActive = false
        l.thumbDirty = true
        if (!tileEdit.isEmpty || !maskEdit.isEmpty) doc.undo.push(GroupEdit(listOf(tileEdit, maskEdit)))
        a.flash(a.getString(R.string.mask_applied))
        changed()
    }

    // ------------------------------------------------------------ v8 step 5: merge + flatten

    /** True when the text on [t] covers tile (tx, ty). */
    private fun textCovers(t: TextData, tx: Int, ty: Int): Boolean {
        val b = TextRender.bounds(t)
        if (b.isEmpty) return false
        val x0 = floor(b.left / TILE).toInt()
        val x1 = floor((b.right - 0.01f) / TILE).toInt()
        val y0 = floor(b.top / TILE).toInt()
        val y1 = floor((b.bottom - 0.01f) / TILE).toInt()
        return tx in x0..x1 && ty in y0..y1
    }

    /** Renders [layers] (bottom to top) into one new layer: pixels, text and
     *  masks are all baked in through Renderer.drawLayers, so a text layer
     *  merged this way keeps its words and a masked layer keeps its holes.
     *  Null when the render runs out of memory. [includeHidden] is only for
     *  flatten, which promises hidden layers are merged too. */
    private fun renderMerged(layers: List<Layer>, name: String, includeHidden: Boolean = false): Layer? {
        val merged = doc.createLayer(name)
        return try {
            val tmpDoc = Document(doc.width, doc.height)
            tmpDoc.layers.addAll(layers)
            // RECHECK 1 — the temp document needs the real folders: without
            // them a hidden folder's layers were baked into the merge anyway
            // (flatten resurrected hidden pixels) and group opacity/blend
            // were ignored, so the merged layer did not match the screen.
            tmpDoc.groups.putAll(doc.groups)
            val full = RectF(0f, 0f, TILE.toFloat(), TILE.toFloat())
            for (ty in 0 until doc.rows) for (tx in 0 until doc.cols) {
                val idx = ty * doc.cols + tx
                var any = false
                for (l in layers) {
                    if (l.tiles[idx] != null) { any = true; break }
                    if (l.text != null && textCovers(l.text!!, tx, ty)) { any = true; break }
                }
                if (!any) continue
                val t = Tile.blank()
                val c = t.canvas
                c.save()
                c.translate(-tx * TILE.toFloat(), -ty * TILE.toFloat())
                full.offsetTo(tx * TILE.toFloat(), ty * TILE.toFloat())
                Renderer.drawLayers(c, tmpDoc, full, false, includeHidden = includeHidden)
                c.restore()
                merged.tiles[idx] = t
            }
            merged.markAllDirty()
            merged
        } catch (t: Throwable) { null }
    }

    /** Merges every visible layer into one layer at the topmost merged
     *  layer's place. In Colouring Mode the Line Art layer is never merged
     *  away: it stays on top and everything visible below it merges under it.
     *  Undoable (the old layers come back). */
    private fun mergeVisible() {
        val lineArt = if (doc.colouringMode) doc.lineArtLayer() else null
        val toMerge = doc.layers.filter { it.visible && doc.shownInGroup(it) && it !== lineArt }
        if (toMerge.size < 2) { a.toast(a.getString(R.string.nothing_to_merge)); return }
        val merged = renderMerged(toMerge, a.getString(R.string.merged_layer))
            ?: run { a.toast(a.getString(R.string.err_memory)); return }
        // One folder throughout: the merged layer keeps that folder.
        merged.group = toMerge.map { it.group }.toSet().singleOrNull() ?: ""
        val stack = LayerStack(ArrayList(doc.layers), doc.activeIndex)
        val wasActive = doc.active
        val topIdx = doc.layers.indexOf(toMerge.last())
        doc.layers.removeAll(toMerge.toSet())
        val at = topIdx.coerceIn(0, doc.layers.size)
        doc.layers.add(at, merged)
        doc.activeIndex = doc.layers.indexOf(wasActive).let { if (it < 0) at else it }
        doc.fixGroups()
        doc.ensureLineArtOnTop()
        doc.undo.push(stack)
        a.flash(a.getString(R.string.merged_visible))
        changed()
    }

    /** Flattens the whole picture into a single layer. Merges EVERY layer —
     *  visible and hidden — so the Line Art layer is merged in too and
     *  Colouring Mode turns off; undo restores the layers and the mode
     *  together (LayerStack + ColouringEdit). */
    private fun flatten() {
        if (doc.layers.size <= 1) { a.toast(a.getString(R.string.nothing_to_flatten)); return }
        val msg = a.getString(if (doc.colouringMode) R.string.flatten_confirm_colouring else R.string.flatten_confirm)
        a.confirm(a.getString(R.string.flatten), msg, a.getString(R.string.flatten)) {
            // RECHECK 4 — includeHidden: the confirm promises hidden layers
            // are merged too, but drawLayers used to skip them, so flatten
            // silently deleted their pixels.
            val merged = renderMerged(doc.layers.toList(), a.getString(R.string.flattened_layer), includeHidden = true)
                ?: run { a.toast(a.getString(R.string.err_memory)); return@confirm }
            val stack = LayerStack(ArrayList(doc.layers), doc.activeIndex)
            val colouring = ColouringEdit(doc.colouringMode, doc.lineArtUid)
            doc.layers.clear()
            doc.layers.add(merged)
            doc.activeIndex = 0
            doc.colouringMode = false
            doc.lineArtUid = null
            doc.undo.push(GroupEdit(listOf(stack, colouring)))
            a.flash(a.getString(R.string.flattened))
            changed()
        }
    }

    private fun rename(l: Layer) {
        a.askText(a.getString(R.string.rename_layer), l.name) { n ->
            val e = PropsEdit(l, l.props()); l.name = n; doc.undo.push(e); changed()
        }
    }

    // ------------------------------------------------------------ folders

    private fun groupHeader(g: LayerGroup): View {
        val members = doc.layers.count { it.group == g.uid }
        val row = a.hbox()
        row.setPadding(a.dp(8), a.dp(6), a.dp(4), a.dp(6))
        row.background = rounded(C.ACCENT_DIM, a.dp(12).toFloat())
        row.addView(IconButton(a, if (g.collapsed) Icon.CHEVRON_RIGHT else Icon.DOWN, null, 18).onClick {
            g.collapsed = !g.collapsed; a.afterDocChange(); buildList()
        }, llp(a.dp(34), a.dp(38)))
        row.addView(ImageView(a).apply { setImageDrawable(IconDrawable(Icon.FOLDER, C.ACCENT).apply { filled = true }) }, llp(a.dp(24), a.dp(24)))
        val texts = a.vbox()
        texts.addView(a.label(g.name, 14f, C.TEXT, true).apply { maxLines = 1 })
        val sub = StringBuilder(a.getString(R.string.group_count, members))
        if (g.opacity < 0.999f) sub.append(" · ${(g.opacity * 100).roundToInt()}%")
        if (g.blend != LayerBlend.NORMAL) sub.append(" · ").append(g.blend.label)
        texts.addView(a.label(sub.toString(), 11f, C.TEXT2).apply { maxLines = 1 })
        row.addView(texts, llp(0, WRAP, 1f).apply { leftMargin = a.dp(10) })
        row.addView(IconButton(a, if (g.visible) Icon.EYE else Icon.EYE_OFF).onClick {
            val e = GroupPropsEdit(g, g.snapshot()); g.visible = !g.visible; doc.undo.push(e); changed()
        }, llp(a.dp(38), a.dp(38)))
        row.addView(IconButton(a, Icon.MORE_V).onClick { groupMenu(g) }, llp(a.dp(38), a.dp(38)))
        row.setOnClickListener { g.collapsed = !g.collapsed; a.afterDocChange(); buildList() }
        row.setOnLongClickListener { groupMenu(g); true }
        return row
    }

    private fun groupMenu(g: LayerGroup) {
        val items = arrayOf(
            a.getString(R.string.rename), a.getString(R.string.group_opacity_blend), a.getString(R.string.move_up),
            a.getString(R.string.move_down), a.getString(R.string.merge_group), a.getString(R.string.ungroup), a.getString(R.string.delete_group)
        )
        a.dialogBuilder().setTitle(g.name).setItems(items) { _, w ->
            when (w) {
                0 -> a.askText(a.getString(R.string.rename), g.name) { n ->
                    if (n.isNotBlank()) { val e = GroupPropsEdit(g, g.snapshot()); g.name = n.trim(); doc.undo.push(e); changed() }
                }
                1 -> groupPropsDialog(g)
                2 -> moveGroup(g, true)
                3 -> moveGroup(g, false)
                4 -> mergeGroup(g)
                5 -> ungroup(g)
                6 -> deleteGroup(g)
            }
        }.show()
    }

    private fun groupPropsDialog(g: LayerGroup) {
        val start = g.snapshot()
        val box = a.vbox()
        box.setPadding(a.dp(20), a.dp(8), a.dp(20), 0)
        box.addView(a.sliderRow(a.getString(R.string.opacity), 100, (g.opacity * 100).roundToInt(), { "$it%" }) {
            g.opacity = it / 100f; a.redraw()
        })
        box.addView(a.label(a.getString(R.string.blend_mode), 13f).apply { setPadding(0, a.dp(8), 0, a.dp(4)) })
        val chips = a.hbox()
        fun rebuildChips() {
            chips.removeAllViews()
            for (b in LayerBlend.values()) chips.addView(a.chip(b.label, g.blend == b) { g.blend = b; a.redraw(); rebuildChips() },
                llp(WRAP, WRAP).apply { rightMargin = a.dp(6) })
        }
        rebuildChips()
        val hs = HorizontalScrollView(a); hs.isHorizontalScrollBarEnabled = false; hs.addView(chips)
        box.addView(hs, llp(MATCH, WRAP))
        a.dialogBuilder().setTitle(g.name).setView(box)
            .setPositiveButton(R.string.done) { _, _ ->
                if (g.snapshot() != start) doc.undo.push(GroupPropsEdit(g, start))
                changed()
            }
            .setOnCancelListener { g.restore(start); a.redraw() }
            .show()
    }

    private fun nextGroupName(): String {
        var k = doc.groups.size + 1
        var n = a.getString(R.string.group) + " " + k
        while (doc.groups.values.any { it.name == n }) { k++; n = a.getString(R.string.group) + " " + k }
        return n
    }

    private fun newGroup() {
        val l = doc.active
        val g = LayerGroup(Layer.newUid(), nextGroupName())
        doc.groups[g.uid] = g
        val edits = ArrayList<UndoEntry>()
        if (l.group.isNotEmpty()) {
            // take the layer out of its old folder first (to its top edge)
            edits += leaveGroupEdits(l)
        }
        edits += PropsEdit(l, l.props())
        l.group = g.uid
        doc.undo.push(GroupEdit(edits))
        a.flash(a.getString(R.string.group_created))
        changed()
    }

    /** Active layer and the one under it go into one folder (the folder of the lower one if it has one). */
    private fun groupWithBelow() {
        val i = doc.activeIndex
        if (i <= 0) { a.toast(a.getString(R.string.nothing_below)); return }
        val top = doc.layers[i]; val below = doc.layers[i - 1]
        val edits = ArrayList<UndoEntry>()
        val target = if (below.group.isNotEmpty()) below.group else {
            val g = LayerGroup(Layer.newUid(), nextGroupName())
            doc.groups[g.uid] = g
            edits += PropsEdit(below, below.props()); below.group = g.uid
            g.uid
        }
        if (top.group != target) {
            edits += PropsEdit(top, top.props())
            val old = top.group
            top.group = target
            if (old.isNotEmpty()) {
                // anything of the old folder above this layer stays together
                doc.fixGroups()
            }
        }
        if (edits.isEmpty()) return
        doc.undo.push(GroupEdit(edits))
        changed()
    }

    /** Moves the layer to just above its folder and takes it out. */
    private fun leaveGroupEdits(l: Layer): List<UndoEntry> {
        val r = doc.groupRange(l.group) ?: return emptyList()
        val stack = LayerStack(ArrayList(doc.layers), doc.activeIndex)
        val pe = PropsEdit(l, l.props())
        val idx = doc.layers.indexOf(l)
        doc.layers.removeAt(idx)
        val at = r.last // after removal the folder top moved down by one
        doc.layers.add(at, l)
        l.group = ""
        doc.activeIndex = at
        return listOf(stack, pe)
    }

    private fun leaveGroup(l: Layer) {
        val e = leaveGroupEdits(l)
        if (e.isEmpty()) return
        doc.undo.push(GroupEdit(e))
        changed()
    }

    private fun moveGroup(g: LayerGroup, up: Boolean) {
        // groupRange() only returns the first contiguous run: re-join split folders first,
        // and refuse the move if the two blocks do not exactly fill the range (which would
        // silently drop or duplicate a layer).
        doc.fixGroups()
        val r = doc.groupRange(g.uid) ?: return
        val block = doc.layers.subList(r.first, r.last + 1).toList()
        // the neighbour item: a single layer or a whole other folder
        val nIdx = if (up) r.last + 1 else r.first - 1
        val n = doc.layers.getOrNull(nIdx) ?: return
        val nRange = if (n.group.isNotEmpty()) doc.groupRange(n.group) ?: nIdx..nIdx else nIdx..nIdx
        val activeLayer = doc.active
        val stack = LayerStack(ArrayList(doc.layers), doc.activeIndex)
        val other = doc.layers.subList(nRange.first, nRange.last + 1).toList()
        val start = minOf(r.first, nRange.first)
        val end = maxOf(r.last, nRange.last)
        val newOrder = if (up) other + block else block + other
        if (newOrder.size != end - start + 1) return
        for (k in start..end) doc.layers[k] = newOrder[k - start]
        doc.activeIndex = doc.layers.indexOf(activeLayer)
        doc.undo.push(stack)
        changed()
    }

    private fun ungroup(g: LayerGroup) {
        val edits = ArrayList<UndoEntry>()
        for (l in doc.layers) if (l.group == g.uid) { edits += PropsEdit(l, l.props()); l.group = "" }
        if (edits.isNotEmpty()) doc.undo.push(GroupEdit(edits))
        changed()
    }

    private fun deleteGroup(g: LayerGroup) {
        a.confirm(g.name, a.getString(R.string.delete_group_q), a.getString(R.string.delete)) {
            val stack = LayerStack(ArrayList(doc.layers), doc.activeIndex)
            val active = doc.active
            doc.layers.removeAll { it.group == g.uid }
            if (doc.layers.isEmpty()) doc.layers.add(doc.createLayer(doc.nextLayerName(a.getString(R.string.layer))))
            doc.activeIndex = doc.layers.indexOf(active).let { if (it < 0) (doc.layers.size - 1) else it }
            doc.undo.push(stack)
            a.flash(a.getString(R.string.group_deleted))
            changed()
        }
    }

    /** Flattens the folder into one layer. */
    private fun mergeGroup(g: LayerGroup) {
        val r = doc.groupRange(g.uid) ?: return
        val members = doc.layers.subList(r.first, r.last + 1).toList()
        val merged = doc.createLayer(g.name)
        try {
            val tmpDoc = Document(doc.width, doc.height)
            tmpDoc.layers.addAll(members.map { m -> m })
            val full = android.graphics.RectF(0f, 0f, TILE.toFloat(), TILE.toFloat())
            for (ty in 0 until doc.rows) for (tx in 0 until doc.cols) {
                val idx = ty * doc.cols + tx
                // RECHECK 4 — a text-only layer has no tiles: the old check
                // skipped those tiles and the merge silently lost the words
                // (renderMerged already checks textCovers; this one did not).
                if (members.none { it.tiles[idx] != null || (it.text != null && textCovers(it.text!!, tx, ty)) }) continue
                val t = Tile.blank()
                val c = t.canvas
                c.save()
                c.translate(-tx * TILE.toFloat(), -ty * TILE.toFloat())
                full.offsetTo(tx * TILE.toFloat(), ty * TILE.toFloat())
                Renderer.drawLayers(c, tmpDoc, full, false)
                c.restore()
                merged.tiles[idx] = t
            }
        } catch (t: Throwable) { a.toast(a.getString(R.string.err_memory)); return }
        merged.opacity = g.opacity
        merged.blend = g.blend
        merged.visible = g.visible
        merged.markAllDirty()
        val stack = LayerStack(ArrayList(doc.layers), doc.activeIndex)
        for (k in r.last downTo r.first) doc.layers.removeAt(k)
        doc.layers.add(r.first, merged)
        doc.activeIndex = r.first
        doc.undo.push(stack)
        changed()
    }
}
