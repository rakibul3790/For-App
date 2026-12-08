package com.rakib.inknest

import android.graphics.BitmapFactory
import android.os.Handler
import android.os.Looper
import android.view.Gravity
import android.view.View
import android.widget.HorizontalScrollView
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import java.io.File
import java.util.concurrent.Executors
import kotlin.math.max

/**
 * v8 step 9 — animation timeline: the recorded timelapse frames as a
 * frame-by-frame animation. Thumbnails to pick a frame, play/pause preview,
 * per-frame duration, delete (trim) frames, and export with the per-frame
 * durations as an MP4 through the existing H.264 export path.
 */
class TimelinePanel(private val a: DrawActivity) {
    val view: View
    private val body: LinearLayout = a.vbox()
    private val tl: Timelapse? = a.tl()
    private var frames: List<File> = emptyList()
    private var selected = 0
    private var playing = false
    private val handler = Handler(Looper.getMainLooper())
    private val worker = Executors.newSingleThreadExecutor()
    private var preview: ImageView? = null
    private var frameLabel: TextView? = null
    private var playBtn: TextView? = null
    private var thumbHolders = ArrayList<View>()
    private var closed = false
    /** RECHECK 2 — the duration slider's host and the value it shows. The
     *  slider is rebuilt whenever the selected frame changes (during
     *  playback the selection moves on its own), so the number shown is
     *  always the selected frame's duration, not the one the panel was
     *  built with. [durDragging] stops a rebuild from yanking the slider
     *  out from under a finger mid-drag. */
    private var durRowHost: LinearLayout? = null
    private var durMs = Timelapse.DEFAULT_FRAME_MS
    private var durDragging = false

    init {
        view = a.panelCard(a.getString(R.string.timeline), a.panelMaxHeight(), emptyList(), { a.closePanel() }, body)
        rebuild()
    }

    /** Stops playback and the thumbnail worker when the panel closes. */
    fun onClose() {
        closed = true
        playing = false
        handler.removeCallbacksAndMessages(null)
        worker.shutdownNow()
    }

    private val playStep = object : Runnable {
        override fun run() {
            if (!playing || closed || frames.isEmpty()) return
            val f = frames[selected]
            showFrame(selected)
            val delay = tl?.frameDuration(f) ?: Timelapse.DEFAULT_FRAME_MS
            selected = (selected + 1) % frames.size
            handler.postDelayed(this, delay.toLong())
        }
    }

    private fun setPlaying(on: Boolean) {
        if (frames.isEmpty()) return
        playing = on
        handler.removeCallbacks(playStep)
        playBtn?.text = a.getString(if (on) R.string.timeline_pause else R.string.timeline_play)
        if (on) handler.post(playStep)
    }

    fun rebuild() {
        if (closed) return
        playing = false
        handler.removeCallbacks(playStep)
        frames = tl?.frames() ?: emptyList()
        if (selected >= frames.size) selected = (frames.size - 1).coerceAtLeast(0)
        body.removeAllViews()
        thumbHolders.clear()
        preview = null; frameLabel = null; playBtn = null; durRowHost = null
        if (frames.isEmpty()) {
            body.addView(a.label(a.getString(R.string.timelapse_empty), 13f, C.TEXT2).apply { setPadding(0, a.dp(8), 0, 0) })
            return
        }
        val totalMs = frames.sumOf { tl?.frameDuration(it) ?: Timelapse.DEFAULT_FRAME_MS }
        body.addView(a.label(a.getString(R.string.timeline_total, frames.size, totalMs / 1000f), 12f, C.TEXT2))

        // Big preview of the selected frame.
        val pv = ImageView(a)
        pv.scaleType = ImageView.ScaleType.FIT_CENTER
        pv.background = rounded(C.SURFACE2, a.dp(12).toFloat())
        pv.clipToOutline = true
        body.addView(pv, llp(MATCH, a.dp(190)).apply { topMargin = a.dp(8) })
        preview = pv
        val fl = a.label("", 12f, C.TEXT2).apply { gravity = Gravity.CENTER; setPadding(0, a.dp(6), 0, 0) }
        body.addView(fl, llp(MATCH, WRAP))
        frameLabel = fl
        showFrame(selected)

        // Play / pause.
        val pb = a.actionButton(a.getString(R.string.timeline_play), primary = true) { setPlaying(!playing) }
        body.addView(pb, llp(MATCH, WRAP).apply { topMargin = a.dp(6) })
        playBtn = pb

        // Per-frame duration for the selected frame. The row lives in its
        // own host so it can be rebuilt when the selection moves (see
        // refreshDurationRow): the value shown is always the selected
        // frame's, even mid-playback.
        val durHost = a.vbox()
        durRowHost = durHost
        body.addView(durHost, llp(MATCH, WRAP))
        refreshDurationRow()
        body.addView(a.label(a.getString(R.string.timeline_duration_hint), 11f, C.TEXT2))

        // Thumbnail strip.
        body.addView(a.sectionTitle(a.getString(R.string.timeline_frames_title)))
        val strip = a.hbox()
        strip.gravity = Gravity.TOP
        for ((i, f) in frames.withIndex()) {
            val holder = a.vbox()
            holder.setPadding(a.dp(3), a.dp(3), a.dp(3), a.dp(3))
            holder.background = rounded(C.SURFACE, a.dp(10).toFloat())
            val iv = ImageView(a)
            iv.scaleType = ImageView.ScaleType.CENTER_CROP
            iv.background = rounded(C.SURFACE2, a.dp(8).toFloat())
            iv.clipToOutline = true
            holder.addView(iv, llp(a.dp(72), a.dp(54)))
            holder.addView(a.label("${i + 1}", 10f, C.TEXT2).apply { gravity = Gravity.CENTER }, llp(MATCH, WRAP))
            holder.setOnClickListener { if (!playing) { selected = i; rebuild() } else { selected = i; showFrame(i) } }
            strip.addView(holder, llp(WRAP, WRAP).apply { rightMargin = a.dp(6) })
            thumbHolders.add(holder)
            loadThumb(f, iv)
        }
        val hs = HorizontalScrollView(a)
        hs.isHorizontalScrollBarEnabled = false
        hs.addView(strip)
        body.addView(hs, llp(MATCH, WRAP).apply { topMargin = a.dp(4) })
        highlightStrip()

        // Trim + export.
        val row = a.hbox()
        row.addView(a.actionButton(a.getString(R.string.timeline_delete_frame)) {
            val f = frames.getOrNull(selected) ?: return@actionButton
            a.confirm(a.getString(R.string.timeline_delete_frame), a.getString(R.string.timeline_delete_frame_q), a.getString(R.string.delete)) {
                tl?.deleteFrame(f)
                if (selected >= frames.size - 1) selected = (frames.size - 2).coerceAtLeast(0)
                a.flash(a.getString(R.string.timeline_frame_deleted))
                handler.postDelayed({ rebuild() }, 300)
            }
        }, llp(0, WRAP, 1f).apply { rightMargin = a.dp(6) })
        row.addView(a.actionButton(a.getString(R.string.timeline_export), primary = true) {
            a.exportTimeline(tl?.durationsSnapshot() ?: emptyMap())
        }, llp(0, WRAP, 1f))
        body.addView(row, llp(MATCH, WRAP).apply { topMargin = a.dp(10) })
        body.addView(a.label(a.getString(R.string.timeline_export_hint), 11f, C.TEXT2).apply { setPadding(0, a.dp(6), 0, 0) })
    }

    private fun highlightStrip() {
        for ((i, h) in thumbHolders.withIndex()) {
            h.background = if (i == selected) rounded(C.ACCENT_DIM, a.dp(10).toFloat(), C.ACCENT, a.dp(1.5f))
            else rounded(C.SURFACE, a.dp(10).toFloat())
        }
    }

    private fun showFrame(i: Int) {
        if (frames.isEmpty()) return
        selected = i.coerceIn(0, frames.size - 1)
        frameLabel?.text = a.getString(R.string.timeline_frame_label, selected + 1, frames.size)
        highlightStrip()
        loadPreview(frames[selected], selected)
        // RECHECK 2 — the selection moved (thumb tap or playback step):
        // the duration slider must show this frame's value now.
        refreshDurationRow()
    }

    /** Rebuilds the duration slider for the selected frame. Skipped while
     *  the user is dragging it, so a playback step cannot yank the thumb
     *  mid-drag; the value refreshes when the drag ends (onStop). */
    private fun refreshDurationRow() {
        val host = durRowHost ?: return
        if (durDragging || frames.isEmpty()) return
        val frame = frames.getOrNull(selected) ?: return
        durMs = tl?.frameDuration(frame) ?: Timelapse.DEFAULT_FRAME_MS
        host.removeAllViews()
        host.addView(a.sliderRow(a.getString(R.string.timeline_duration), 2000, durMs.coerceIn(Timelapse.MIN_FRAME_MS, 2000),
            { "${it.coerceAtLeast(Timelapse.MIN_FRAME_MS)} ms" },
            onStart = { durDragging = true },
            // RECHECK 1 — during playback a thumb tap changes the selection
            // without rebuilding the slider: the duration must land on the
            // frame selected now, not the one selected when the panel was built.
            onStop = {
                durDragging = false
                tl?.setFrameDuration(frames.getOrNull(selected) ?: frame, durMs)
                refreshDurationRow()
            }) { durMs = it.coerceAtLeast(Timelapse.MIN_FRAME_MS) })
    }

    /** Decodes the frame small enough for the strip, off the main thread. */
    private fun loadThumb(f: File, iv: ImageView) {
        worker.execute {
            val b = decodeScaled(f, 144) ?: return@execute
            iv.post { if (!closed && iv.isAttachedToWindow) iv.setImageBitmap(b) }
        }
    }

    /** Decodes the frame for the big preview, off the main thread. */
    private fun loadPreview(f: File, wantIdx: Int) {
        val pv = preview ?: return
        worker.execute {
            val b = decodeScaled(f, 900) ?: return@execute
            pv.post { if (!closed && selected == wantIdx && pv.isAttachedToWindow) pv.setImageBitmap(b) }
        }
    }

    private fun decodeScaled(f: File, maxSide: Int): android.graphics.Bitmap? {
        return try {
            val bounds = BitmapFactory.Options().apply { inJustDecodeBounds = true }
            BitmapFactory.decodeFile(f.path, bounds)
            if (bounds.outWidth <= 0 || bounds.outHeight <= 0) return null
            var sample = 1
            while (max(bounds.outWidth, bounds.outHeight) / sample > maxSide) sample *= 2
            BitmapFactory.decodeFile(f.path, BitmapFactory.Options().apply { inSampleSize = sample })
        } catch (_: Throwable) { null }
    }
}
