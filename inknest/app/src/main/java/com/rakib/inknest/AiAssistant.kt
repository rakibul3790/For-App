package com.rakib.inknest

import android.content.Intent
import android.graphics.Bitmap
import android.speech.RecognizerIntent
import android.text.InputType
import android.view.Gravity
import android.view.MotionEvent
import android.view.ScaleGestureDetector
import android.view.View
import android.view.inputmethod.EditorInfo
import android.widget.EditText
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import org.json.JSONObject
import kotlin.math.abs
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt

/**
 * The AI drawing tutor: a floating head on the screen that opens a small chat.
 * It never draws. It looks at the canvas and the reference picture, explains how to
 * draw the part you ask about, places construction guide lines (as custom grid lines)
 * and checks your work when you ask.
 */
class AiAssistant(private val a: DrawActivity) {
    private val history = ArrayList<Pair<String, String>>() // role ("user"/"model"), text
    private var busy = false

    // ---------------------------------------------------------------- head (bubble)
    val bubble = FrameLayout(a)
    private val bubbleIcon = ImageView(a)
    private var bubbleSizeDp = a.prefs.aiBubbleSize.coerceIn(40, 96)

    // ---------------------------------------------------------------- chat window
    val chat: LinearLayout = a.vbox()
    private val msgs: LinearLayout = a.vbox()
    private val scroll = ScrollView(a)
    private val input = EditText(a)
    private val chatLp = FrameLayout.LayoutParams(a.dp(300), a.dp(380), Gravity.TOP or Gravity.START)
    var chatOpen = false
        private set
    /** Shown by the top-bar button (as opposed to "always show"). */
    var visibleWanted = false

    fun refreshSize() { bubbleSizeDp = a.prefs.aiBubbleSize.coerceIn(40, 96); placeBubble() }

    init {
        // head
        bubble.background = rounded(C.ACCENT, a.dp(48).toFloat())
        bubble.elevation = a.dp(10).toFloat()
        bubbleIcon.setImageDrawable(IconDrawable(Icon.AI, 0xFFFFFFFF.toInt()).apply { filled = true })
        bubble.addView(bubbleIcon, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT).apply {
            val m = a.dp(10); setMargins(m, m, m, m)
        })
        bubble.contentDescription = a.getString(R.string.ai_assistant)
        bubble.visibility = View.GONE
        setupBubbleTouch()

        // chat
        chat.background = rounded(C.PANEL, a.dp(18).toFloat(), C.STROKE, 1)
        chat.elevation = a.dp(12).toFloat()
        chat.setPadding(a.dp(8), a.dp(4), a.dp(8), a.dp(8))
        chat.isClickable = true
        val head = a.hbox()
        head.addView(ImageView(a).apply { setImageDrawable(IconDrawable(Icon.AI, C.ACCENT).apply { filled = true }) }, llp(a.dp(22), a.dp(22)))
        head.addView(a.label(a.getString(R.string.ai_tutor), 14f, C.TEXT, true), llp(0, WRAP, 1f).apply { leftMargin = a.dp(6) })
        head.addView(IconButton(a, Icon.TRASH, null, 18).onClick { clearChat() }.apply { tooltipText = a.getString(R.string.ai_clear_chat) }, llp(a.dp(32), a.dp(32)))
        head.addView(IconButton(a, Icon.GRID, null, 18).onClick { clearGuides() }.apply { tooltipText = a.getString(R.string.ai_clear_guides) }, llp(a.dp(32), a.dp(32)))
        head.addView(IconButton(a, Icon.DOWN, null, 18).onClick { closeChat() }.apply { tooltipText = a.getString(R.string.ai_minimize) }, llp(a.dp(32), a.dp(32)))
        chat.addView(head, llp(MATCH, WRAP))
        msgs.setPadding(0, a.dp(4), 0, a.dp(4))
        scroll.addView(msgs)
        chat.addView(scroll, llp(MATCH, 0, 1f))

        // quick prompts
        val quick = a.hbox()
        for (res in listOf(R.string.ai_q_help, R.string.ai_q_check, R.string.ai_q_next)) {
            quick.addView(a.chip(a.getString(res), false) { send(a.getString(res)) }, llp(WRAP, WRAP).apply { rightMargin = a.dp(5) })
        }
        val qs = android.widget.HorizontalScrollView(a); qs.isHorizontalScrollBarEnabled = false; qs.addView(quick)
        chat.addView(qs, llp(MATCH, WRAP).apply { topMargin = a.dp(2); bottomMargin = a.dp(4) })

        val row = a.hbox()
        input.hint = a.getString(R.string.ai_input_hint)
        input.textSize = 14f
        input.setTextColor(C.TEXT); input.setHintTextColor(C.TEXT2)
        input.background = rounded(C.SURFACE2, a.dp(14).toFloat())
        input.setPadding(a.dp(10), a.dp(8), a.dp(10), a.dp(8))
        input.maxLines = 4
        input.inputType = InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_FLAG_MULTI_LINE or InputType.TYPE_TEXT_FLAG_CAP_SENTENCES
        input.imeOptions = EditorInfo.IME_ACTION_SEND
        row.addView(input, llp(0, WRAP, 1f))
        row.addView(IconButton(a, Icon.MIC, null, 20).onClick { voice() }.apply { tooltipText = a.getString(R.string.ai_voice) }, llp(a.dp(38), a.dp(38)))
        val sendBtn = IconButton(a, Icon.SEND, null, 20).onClick { send(input.text.toString()) }
        sendBtn.background = rounded(C.ACCENT_DIM, a.dp(19).toFloat())
        row.addView(sendBtn, llp(a.dp(38), a.dp(38)))
        chat.addView(row, llp(MATCH, WRAP))

        val grip = View(a).apply { background = rounded(C.ACCENT, a.dp(4).toFloat()) }
        val gripHolder = FrameLayout(a)
        gripHolder.addView(grip, FrameLayout.LayoutParams(a.dp(16), a.dp(16), Gravity.END))
        chat.addView(gripHolder, llp(MATCH, a.dp(16)))
        setupChatTouch(head, grip)

        if (history.isEmpty()) addMsg("model", a.getString(R.string.ai_welcome))
    }

    // ---------------------------------------------------------------- placement

    fun attach(ui: FrameLayout) {
        (bubble.parent as? android.view.ViewGroup)?.removeView(bubble)
        (chat.parent as? android.view.ViewGroup)?.removeView(chat)
        val s = a.dp(bubbleSizeDp)
        val lp = FrameLayout.LayoutParams(s, s, Gravity.TOP or Gravity.START)
        ui.addView(bubble, lp)
        ui.addView(chat, chatLp)
        chat.visibility = if (chatOpen) View.VISIBLE else View.GONE
        ui.post { placeBubble(); clampChat() }
    }

    private fun placeBubble() {
        val ui = bubble.parent as? View ?: return
        val s = a.dp(bubbleSizeDp)
        val lp = bubble.layoutParams as FrameLayout.LayoutParams
        lp.width = s; lp.height = s
        val w = ui.width - ui.paddingLeft - ui.paddingRight; val h = ui.height - ui.paddingTop - ui.paddingBottom
        lp.leftMargin = (a.prefs.aiBubbleX * max(1, w - s)).roundToInt().coerceIn(0, max(0, w - s))
        lp.topMargin = (a.prefs.aiBubbleY * max(1, h - s)).roundToInt().coerceIn(0, max(0, h - s))
        bubble.layoutParams = lp
    }

    private fun clampChat() {
        val ui = chat.parent as? View ?: return
        val w = ui.width - ui.paddingLeft - ui.paddingRight; val h = ui.height - ui.paddingTop - ui.paddingBottom
        if (w <= 0) return
        chatLp.width = chatLp.width.coerceIn(a.dp(240), max(a.dp(240), w))
        chatLp.height = chatLp.height.coerceIn(a.dp(240), max(a.dp(240), h - a.dp(20)))
        if (chatLp.leftMargin == 0 && chatLp.topMargin == 0) {
            val bl = bubble.layoutParams as FrameLayout.LayoutParams
            chatLp.leftMargin = if (bl.leftMargin > w / 2) bl.leftMargin - chatLp.width + bubble.width else bl.leftMargin
            chatLp.topMargin = bl.topMargin + bubble.height + a.dp(6)
        }
        chatLp.leftMargin = chatLp.leftMargin.coerceIn(0, max(0, w - chatLp.width))
        chatLp.topMargin = chatLp.topMargin.coerceIn(0, max(0, h - chatLp.height))
        chat.layoutParams = chatLp
    }

    fun setVisible(v: Boolean) {
        bubble.visibility = if (v) View.VISIBLE else View.GONE
        if (!v) closeChat()
    }

    val visible: Boolean get() = bubble.visibility == View.VISIBLE && bubble.parent != null

    fun openChat() {
        chatOpen = true
        chat.visibility = View.VISIBLE
        chatLp.leftMargin = 0; chatLp.topMargin = 0
        clampChat()
        scrollDown()
    }

    fun closeChat() {
        chatOpen = false
        chat.visibility = View.GONE
        hideKeyboard()
    }

    private fun hideKeyboard() {
        try {
            val imm = a.getSystemService(android.content.Context.INPUT_METHOD_SERVICE) as android.view.inputmethod.InputMethodManager
            imm.hideSoftInputFromWindow(input.windowToken, 0)
        } catch (_: Throwable) { }
    }

    // ---------------------------------------------------------------- touch

    private fun setupBubbleTouch() {
        var downX = 0f; var downY = 0f; var lastX = 0f; var lastY = 0f; var moved = false; var dragging = false
        val longPress = Runnable { dragging = true; bubble.performHapticFeedback(android.view.HapticFeedbackConstants.LONG_PRESS); bubble.animate().scaleX(1.12f).scaleY(1.12f).setDuration(120).start() }
        val scaler = ScaleGestureDetector(a, object : ScaleGestureDetector.SimpleOnScaleGestureListener() {
            override fun onScale(d: ScaleGestureDetector): Boolean {
                bubbleSizeDp = (bubbleSizeDp * d.scaleFactor).roundToInt().coerceIn(40, 96)
                a.prefs.aiBubbleSize = bubbleSizeDp
                placeBubble(); return true
            }
        })
        bubble.setOnTouchListener { _, e ->
            scaler.onTouchEvent(e)
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> {
                    downX = e.rawX; downY = e.rawY; lastX = e.rawX; lastY = e.rawY; moved = false; dragging = false
                    bubble.postDelayed(longPress, 380)
                }
                MotionEvent.ACTION_POINTER_DOWN -> { bubble.removeCallbacks(longPress); moved = true }
                MotionEvent.ACTION_MOVE -> {
                    if (e.pointerCount > 1) return@setOnTouchListener true
                    if (abs(e.rawX - downX) > a.dp(8) || abs(e.rawY - downY) > a.dp(8)) { moved = true; if (!dragging) bubble.removeCallbacks(longPress) }
                    if (dragging) {
                        val lp = bubble.layoutParams as FrameLayout.LayoutParams
                        val ui = bubble.parent as View
                        val w = ui.width - ui.paddingLeft - ui.paddingRight; val h = ui.height - ui.paddingTop - ui.paddingBottom
                        lp.leftMargin = (lp.leftMargin + (e.rawX - lastX)).roundToInt().coerceIn(0, max(0, w - bubble.width))
                        lp.topMargin = (lp.topMargin + (e.rawY - lastY)).roundToInt().coerceIn(0, max(0, h - bubble.height))
                        bubble.layoutParams = lp
                    }
                    lastX = e.rawX; lastY = e.rawY
                }
                MotionEvent.ACTION_UP, MotionEvent.ACTION_CANCEL -> {
                    bubble.removeCallbacks(longPress)
                    bubble.animate().scaleX(1f).scaleY(1f).setDuration(120).start()
                    if (dragging) {
                        val lp = bubble.layoutParams as FrameLayout.LayoutParams
                        val ui = bubble.parent as View
                        val w = ui.width - ui.paddingLeft - ui.paddingRight; val h = ui.height - ui.paddingTop - ui.paddingBottom
                        a.prefs.aiBubbleX = lp.leftMargin / max(1f, (w - bubble.width).toFloat())
                        a.prefs.aiBubbleY = lp.topMargin / max(1f, (h - bubble.height).toFloat())
                    } else if (!moved && e.actionMasked == MotionEvent.ACTION_UP) {
                        if (chatOpen) closeChat() else openChat()
                    }
                    dragging = false
                }
            }
            true
        }
    }

    private fun setupChatTouch(head: View, grip: View) {
        var lx = 0f; var ly = 0f
        head.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { lx = e.rawX; ly = e.rawY }
                MotionEvent.ACTION_MOVE -> {
                    chatLp.leftMargin += (e.rawX - lx).roundToInt(); chatLp.topMargin += (e.rawY - ly).roundToInt()
                    lx = e.rawX; ly = e.rawY
                    clampChat()
                }
            }
            true
        }
        var rx = 0f; var ry = 0f
        grip.setOnTouchListener { _, e ->
            when (e.actionMasked) {
                MotionEvent.ACTION_DOWN -> { rx = e.rawX; ry = e.rawY }
                MotionEvent.ACTION_MOVE -> {
                    chatLp.width += (e.rawX - rx).roundToInt(); chatLp.height += (e.rawY - ry).roundToInt()
                    rx = e.rawX; ry = e.rawY
                    clampChat()
                }
            }
            true
        }
    }

    // ---------------------------------------------------------------- messages

    private fun addMsg(role: String, text: String): TextView {
        val tv = a.label(text, 13.5f, if (role == "user") 0xFFFFFFFF.toInt() else C.TEXT)
        tv.setTextIsSelectable(true)
        tv.setPadding(a.dp(10), a.dp(7), a.dp(10), a.dp(7))
        tv.background = rounded(if (role == "user") C.ACCENT else C.SURFACE2, a.dp(14).toFloat())
        val lp = llp(WRAP, WRAP).apply {
            topMargin = a.dp(5)
            gravity = if (role == "user") Gravity.END else Gravity.START
            if (role == "user") leftMargin = a.dp(40) else rightMargin = a.dp(30)
        }
        msgs.addView(tv, lp)
        scrollDown()
        return tv
    }

    private fun scrollDown() { scroll.post { scroll.fullScroll(View.FOCUS_DOWN) } }

    private fun clearChat() {
        history.clear(); msgs.removeAllViews()
        addMsg("model", a.getString(R.string.ai_welcome))
    }

    private fun clearGuides() {
        val g = a.canvas.guides
        g.custom.clear()
        if (g.type == GridType.CUSTOM) g.type = GridType.NONE
        g.save(a.prefs); a.canvas.invalidate(); a.onGuidesChanged()
        a.flash(a.getString(R.string.ai_guides_cleared))
    }

    private fun voice() {
        val i = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
            .putExtra(RecognizerIntent.EXTRA_LANGUAGE, if (a.prefs.language == "bn") "bn-BD" else "en-US")
            .putExtra(RecognizerIntent.EXTRA_PROMPT, a.getString(R.string.ai_voice_prompt))
        try { a.startActivityForResult(i, DrawActivity.REQ_VOICE) } catch (_: Throwable) { a.toast(a.getString(R.string.ai_voice_missing)) }
    }

    /** Spoken text arrives here (from DrawActivity.onActivityResult). */
    fun onVoice(text: String) {
        if (text.isBlank()) return
        if (!chatOpen) openChat()
        send(text)
    }

    // ---------------------------------------------------------------- talking to Gemini

    fun send(textIn: String) {
        val text = textIn.trim()
        if (text.isEmpty() || busy) return
        val key = a.prefs.geminiKey
        if (key.isBlank()) {
            a.askGeminiKey { if (a.prefs.geminiKey.isNotBlank()) send(text) }
            return
        }
        val d = a.doc ?: return
        input.setText("")
        hideKeyboard()
        addMsg("user", text)
        history.add("user" to text)
        val thinking = addMsg("model", a.getString(R.string.ai_thinking))
        busy = true
        val ref: Bitmap? = a.references.firstOrNull()?.picture()?.let { try { it.copy(Bitmap.Config.ARGB_8888, false) } catch (_: Throwable) { null } }
            ?: a.practice?.window?.picture()?.let { try { it.copy(Bitmap.Config.ARGB_8888, false) } catch (_: Throwable) { null } }
        val guidesNow = a.canvas.guides.custom.size
        val turns = history.takeLast(12).toList()
        val lang = if (a.prefs.language == "bn") "Bengali (বাংলা)" else "English"
        a.worker.execute {
            var err: String? = null
            val res = try {
                val sc = min(1f, 1024f / max(d.width, d.height))
                val canvasBmp = Renderer.renderComposite(d, true, sc)
                val imgs = ArrayList<Bitmap>(); imgs.add(canvasBmp); if (ref != null) imgs.add(ref)
                val sys = SYSTEM.replace("{W}", d.width.toString()).replace("{H}", d.height.toString())
                    .replace("{LANG}", lang).replace("{REF}", if (ref != null) "Image 2 is the REFERENCE photo the artist is copying." else "There is no reference photo open; judge the drawing on its own.")
                    .replace("{GUIDES}", guidesNow.toString())
                val out = GeminiClient.chat(key, sys, turns, imgs)
                canvasBmp.recycle(); ref?.recycle()
                out
            } catch (e: Throwable) { err = e.message ?: e.javaClass.simpleName; ref?.recycle(); null }
            a.runOnUiThread {
                busy = false
                if (a.isFinishing || a.isDestroyed) return@runOnUiThread
                msgs.removeView(thinking)
                if (res == null) { addMsg("model", a.getString(R.string.ai_failed, err ?: "")); history.removeLastOrNull(); return@runOnUiThread }
                handleAnswer(res)
            }
        }
    }

    private fun handleAnswer(raw: String) {
        val j = try { JSONObject(raw.trim().removePrefix("```json").removePrefix("```").removeSuffix("```")) } catch (_: Exception) { null }
        val reply = j?.optString("reply")?.takeIf { it.isNotBlank() } ?: raw
        addMsg("model", reply.replace("**", ""))
        history.add("model" to reply)
        if (j == null) return
        val lines = j.optJSONArray("lines")
        val ells = j.optJSONArray("ellipses")
        val clear = j.optBoolean("clear_guides", false)
        if ((lines == null || lines.length() == 0) && (ells == null || ells.length() == 0) && !clear) return
        val g = a.canvas.guides
        if (clear) g.custom.clear()
        fun f(v: Double) = v.toFloat().coerceIn(-0.2f, 1.2f)
        var added = 0
        if (lines != null) for (i in 0 until min(lines.length(), 30)) {
            val l = lines.optJSONArray(i) ?: continue
            if (l.length() < 4) continue
            g.custom.add(floatArrayOf(f(l.optDouble(0)), f(l.optDouble(1)), f(l.optDouble(2)), f(l.optDouble(3)))); added++
        }
        val d = a.doc
        if (ells != null && d != null) for (i in 0 until min(ells.length(), 6)) {
            val e = ells.optJSONArray(i) ?: continue
            if (e.length() < 4) continue
            val cx = e.optDouble(0); val cy = e.optDouble(1); val rx = e.optDouble(2); val ry = e.optDouble(3)
            for (k in 0 until 28) {
                val t0 = Math.PI * 2 * k / 28; val t1 = Math.PI * 2 * (k + 1) / 28
                g.custom.add(floatArrayOf(f(cx + rx * Math.cos(t0)), f(cy + ry * Math.sin(t0)), f(cx + rx * Math.cos(t1)), f(cy + ry * Math.sin(t1))))
            }
            added++
        }
        g.type = GridType.CUSTOM
        g.save(a.prefs)
        a.canvas.invalidate()
        a.onGuidesChanged()
        if (added > 0) a.flash(a.getString(R.string.ai_guides_placed, added))
    }

    companion object {
        private val SYSTEM = """
You are the drawing tutor inside InkNest, a sketching app. The artist mostly draws faces with an S Pen.
Image 1 is the artist's CURRENT CANVAS ({W} × {H} px; there are {GUIDES} guide lines on it now, shown as thin lines).
{REF}
Your rules:
- NEVER draw for the artist and never offer to. You only teach and place construction GUIDE LINES.
- When the artist names a part they want to draw ("left eye", "nose", "jaw line", "hair"…), place guide lines on the canvas
  for that part: proportion lines, centre lines, a bounding box, angle lines, ellipses — positioned where that part belongs,
  matching the reference mapped onto their existing drawing (if the canvas is empty, use a sensible place and size).
  Then explain step by step how to draw it, referring to the guide lines by position ("the top horizontal line", "the left box").
- When the artist asks to check their work ("is this right?"), compare that part of the canvas with the reference and say clearly
  what is RIGHT and what is WRONG, with concrete fixes (e.g. "the eye is about 10% too high — move it down to the line").
  You may add guide lines that show the correct place.
- If they ask to remove guides, set clear_guides true and give no lines.
- Keep every reply short and practical (at most about 120 words), friendly, simple words. Reply in {LANG}.
Answer ONLY with JSON: {"reply": string, "clear_guides": boolean, "lines": [[x1,y1,x2,y2], ...], "ellipses": [[cx,cy,rx,ry], ...]}
All numbers are fractions of the canvas: x of the width, y of the height (0 = left/top, 1 = right/bottom).
Use at most 20 lines and 4 ellipses. Set clear_guides true when your new guides replace the old ones. Use empty arrays when you place no guides.
""".trimIndent()
    }
}
