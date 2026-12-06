package com.rakib.inknest

import android.annotation.SuppressLint
import android.graphics.Canvas
import android.view.HapticFeedbackConstants
import android.view.MotionEvent
import kotlin.math.abs
import android.graphics.Paint
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.view.Gravity
import android.view.View
import android.widget.HorizontalScrollView
import android.widget.ImageView
import android.widget.LinearLayout
import kotlin.math.roundToInt

class LayersPanel(private val a: DrawActivity, private val doc: Document) {
    val view: View
    private val list: LinearLayout = a.vbox()
    private val props: LinearLayout = a.vbox()
    private var opacityStart: LayerProps? = null
    private val rows = ArrayList<View>()
    private var dragFrom = -1
    private var dragTo = -1

    init {
        val content = a.vbox()
        content.addView(list, llp(MATCH, WRAP))
        content.addView(props, llp(MATCH, WRAP).apply { topMargin = a.dp(6) })
        val add = IconButton(a, Icon.PLUS).onClick { addLayer() }
        val img = IconButton(a, Icon.IMAGE).onClick { a.requestLayerImage() }
        val dup = IconButton(a, Icon.DUPLICATE).onClick { duplicate() }
        val del = IconButton(a, Icon.TRASH).onClick { deleteLayer() }
        view = a.panelCard(a.getString(R.string.layers), a.panelMaxHeight(), listOf(add, img, dup, del), { a.closePanel() }, content)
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

    private fun buildList() {
        list.removeAllViews()
        rows.clear()
        list.addView(a.label(a.getString(R.string.layers_drag_hint), 11f, C.TEXT2).apply { setPadding(a.dp(2), 0, 0, a.dp(6)) })
        for (i in doc.layers.indices.reversed()) {
            val l = doc.layers[i]
            val active = i == doc.activeIndex
            val row = a.hbox()
            row.setPadding(a.dp(if (l.clipping) 20 else 8), a.dp(6), a.dp(4), a.dp(6))
            row.background = if (active) rounded(C.SURFACE2, a.dp(12).toFloat(), C.ACCENT, a.dp(1.5f)) else rounded(C.SURFACE, a.dp(12).toFloat())
            if (l.clipping) row.addView(ImageView(a).apply { setImageDrawable(IconDrawable(Icon.CLIP, C.TEXT2)) }, llp(a.dp(14), a.dp(14)).apply { rightMargin = a.dp(4) })
            val th = ImageView(a)
            th.scaleType = ImageView.ScaleType.FIT_CENTER
            th.background = rounded(doc.paperColor or 0xFF000000.toInt(), a.dp(6).toFloat())
            th.setImageBitmap(thumbFor(l))
            row.addView(th, llp(a.dp(46), a.dp(46)))
            val texts = a.vbox()
            texts.addView(a.label(l.name, 14f, if (active) C.ACCENT else C.TEXT, active).apply { maxLines = 1 })
            val sub = StringBuilder("${l.blend.label} (${(l.opacity * 100).roundToInt()}%)")
            if (l.alphaLock) sub.append(" · ").append(a.getString(R.string.alpha_lock_short))
            if (l.reference) sub.append(" · ").append(a.getString(R.string.reference_short))
            texts.addView(a.label(sub.toString(), 11f, C.TEXT2).apply { maxLines = 1 })
            row.addView(texts, llp(0, WRAP, 1f).apply { leftMargin = a.dp(10) })
            val eye = IconButton(a, if (l.visible) Icon.EYE else Icon.EYE_OFF).onClick {
                val e = PropsEdit(l, l.props()); l.visible = !l.visible; doc.undo.push(e); changed()
            }
            row.addView(eye, llp(a.dp(38), a.dp(38)))
            val lock = IconButton(a, if (l.locked) Icon.LOCK else Icon.UNLOCK).onClick {
                val e = PropsEdit(l, l.props()); l.locked = !l.locked; doc.undo.push(e); changed()
            }
            lock.isOn = l.locked
            row.addView(lock, llp(a.dp(38), a.dp(38)))
            attachDrag(row, rows.size, i, active)
            rows.add(row)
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
        row.setOnClickListener { a.showPanel("canvas") }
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
                        if (active) rename(doc.layers[layerIdx]) else { doc.activeIndex = layerIdx; refresh() }
                    }
                }
                MotionEvent.ACTION_CANCEL -> {
                    v.removeCallbacks(start)
                    if (dragging) finishDrag()
                }
            }
            true
        }
    }

    private fun updateTarget(from: Int, dy: Float, pitch: Int) {
        if (pitch <= 0) return
        val target = (from + Math.round(dy / pitch)).coerceIn(0, rows.size - 1)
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
        val n = doc.layers.size
        val fromL = n - 1 - from
        val toL = n - 1 - to
        val e = LayerStack(ArrayList(doc.layers), doc.activeIndex)
        val l = doc.layers.removeAt(fromL)
        doc.layers.add(toL, l)
        doc.activeIndex = toL
        doc.undo.push(e)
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
        val btns = listOf(
            a.actionButton(a.getString(R.string.merge_down)) { mergeDown() },
            a.actionButton(a.getString(R.string.clear_layer)) { clear() }
        )
        props.addView(a.buttonGrid(2, btns), llp(MATCH, WRAP).apply { topMargin = a.dp(6) })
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
        doc.undo.push(e)
        changed()
    }

    private fun duplicate() {
        if (doc.layers.size >= doc.maxLayers()) { a.toast(a.getString(R.string.layer_limit, doc.maxLayers())); return }
        val src = doc.active
        val e = LayerStack(ArrayList(doc.layers), doc.activeIndex)
        val l = try { src.duplicate(src.name + " " + a.getString(R.string.copy_suffix)) } catch (t: Throwable) { a.toast(a.getString(R.string.err_memory)); return }
        doc.layers.add(doc.activeIndex + 1, l)
        doc.activeIndex += 1
        doc.undo.push(e)
        changed()
    }

    private fun deleteLayer() {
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
        val base = doc.layers[i - 1]
        val edit = TileEdit(base)
        val p = Paint(Paint.FILTER_BITMAP_FLAG)
        p.alpha = (top.opacity * 255).roundToInt().coerceIn(0, 255)
        if (top.clipping) p.xfermode = PorterDuffXfermode(PorterDuff.Mode.SRC_ATOP)
        else if (top.blend != LayerBlend.NORMAL) p.blendMode = top.blend.mode
        if (top.visible) {
            for (k in top.tiles.indices) {
                val t = top.tiles[k] ?: continue
                val existing = base.tiles[k]
                if (existing == null && top.clipping) continue
                edit.record(k)
                val bt = existing ?: Tile.blank().also { base.tiles[k] = it }
                val c: Canvas = bt.canvas
                c.drawBitmap(t.bitmap, 0f, 0f, p)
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

    private fun rename(l: Layer) {
        a.askText(a.getString(R.string.rename_layer), l.name) { n ->
            val e = PropsEdit(l, l.props()); l.name = n; doc.undo.push(e); changed()
        }
    }
}
