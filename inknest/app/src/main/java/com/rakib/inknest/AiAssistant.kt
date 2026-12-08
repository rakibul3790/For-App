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
    private val history = ArrayList<Pair<String, String>>() // role ("user"/"model"), text — the open chat
    private lateinit var titleTv: TextView
    private lateinit var statusTv: TextView
    private var typing: View? = null
    private val chats = ArrayList<Chat>()
    private var openId = ""
    private var busy = false

    // ---------------------------------------------------------------- head (bubble)
    val bubble = FrameLayout(a)
    private val face = AiFaceView(a)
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
        bubble.elevation = a.dp(12).toFloat()
        bubble.outlineProvider = object : android.view.ViewOutlineProvider() {
            override fun getOutline(v: View, o: android.graphics.Outline) { o.setOval(0, 0, v.width, v.height) }
        }
        bubble.addView(face, FrameLayout.LayoutParams(FrameLayout.LayoutParams.MATCH_PARENT, FrameLayout.LayoutParams.MATCH_PARENT))
        bubble.contentDescription = a.getString(R.string.ai_assistant)
        bubble.visibility = View.GONE
        setupBubbleTouch()

        // chat
        chat.background = rounded(C.PANEL, a.dp(22).toFloat(), C.STROKE, 1)
        chat.elevation = a.dp(16).toFloat()
        chat.setPadding(a.dp(10), a.dp(8), a.dp(10), a.dp(8))
        chat.isClickable = true
        val head = a.hbox()
        head.gravity = Gravity.CENTER_VERTICAL
        val mini = AiFaceView(a)
        head.addView(mini, llp(a.dp(34), a.dp(34)))
        val titles = a.vbox()
        titleTv = a.label(a.getString(R.string.ai_tutor), 14.5f, C.TEXT, true).apply { maxLines = 1; ellipsize = android.text.TextUtils.TruncateAt.END }
        statusTv = a.label(a.getString(R.string.ai_status_ready), 11f, 0xFF2E9E5B.toInt())
        titles.addView(titleTv); titles.addView(statusTv)
        head.addView(titles, llp(0, WRAP, 1f).apply { leftMargin = a.dp(8) })
        head.addView(IconButton(a, Icon.PLUS, null, 18).onClick { newChat() }.apply { tooltipText = a.getString(R.string.ai_new_chat) }, llp(a.dp(34), a.dp(34)))
        head.addView(IconButton(a, Icon.MORE_V, null, 18).onClick { chatsMenu() }.apply { tooltipText = a.getString(R.string.ai_chats) }, llp(a.dp(34), a.dp(34)))
        head.addView(IconButton(a, Icon.DOWN, null, 18).onClick { closeChat() }.apply { tooltipText = a.getString(R.string.ai_minimize) }, llp(a.dp(34), a.dp(34)))
        chat.addView(head, llp(MATCH, WRAP))
        chat.addView(View(a).apply { setBackgroundColor(C.STROKE) }, llp(MATCH, 1).apply { topMargin = a.dp(6) })
        msgs.setPadding(0, a.dp(4), 0, a.dp(4))
        scroll.addView(msgs)
        chat.addView(scroll, llp(MATCH, 0, 1f))

        // quick prompts
        val quick = a.hbox()
        for (res in listOf(R.string.ai_q_help, R.string.ai_q_check, R.string.ai_q_next)) {
            quick.addView(a.chip(a.getString(res), false) { send(a.getString(res)) }, llp(WRAP, WRAP).apply { rightMargin = a.dp(5) })
        }
        val qs = android.widget.HorizontalScrollView(a); qs.isHorizontalScrollBarEnabled = false; qs.addView(quick)
        chat.addView(qs, llp(MATCH, WRAP).apply { topMargin = a.dp(4); bottomMargin = a.dp(6) })

        val row = a.hbox()
        row.gravity = Gravity.CENTER_VERTICAL
        row.background = rounded(C.SURFACE2, a.dp(24).toFloat())
        row.setPadding(a.dp(12), a.dp(2), a.dp(4), a.dp(2))
        input.hint = a.getString(R.string.ai_input_hint)
        input.textSize = 14f
        input.setTextColor(C.TEXT); input.setHintTextColor(C.TEXT2)
        input.background = null
        input.setPadding(0, a.dp(8), 0, a.dp(8))
        input.maxLines = 4
        input.inputType = InputType.TYPE_CLASS_TEXT or InputType.TYPE_TEXT_FLAG_MULTI_LINE or InputType.TYPE_TEXT_FLAG_CAP_SENTENCES
        row.addView(input, llp(0, WRAP, 1f))
        row.addView(IconButton(a, Icon.MIC, null, 20).onClick { voice() }.apply { tooltipText = a.getString(R.string.ai_voice) }, llp(a.dp(38), a.dp(38)))
        val sendBtn = FrameLayout(a)
        sendBtn.background = rounded(C.ACCENT, a.dp(19).toFloat())
        sendBtn.addView(ImageView(a).apply { setImageDrawable(IconDrawable(Icon.SEND, 0xFFFFFFFF.toInt())) }, FrameLayout.LayoutParams(a.dp(18), a.dp(18), Gravity.CENTER))
        sendBtn.setOnClickListener { send(input.text.toString()) }
        row.addView(sendBtn, llp(a.dp(36), a.dp(36)).apply { leftMargin = a.dp(2) })
        chat.addView(row, llp(MATCH, WRAP))

        // resize handle: a small, quiet bar under the input (drag it to resize the chat)
        val grip = View(a).apply { background = rounded(C.TRACK, a.dp(3).toFloat()) }
        val gripHolder = FrameLayout(a)
        gripHolder.addView(grip, FrameLayout.LayoutParams(a.dp(36), a.dp(4), Gravity.CENTER))
        chat.addView(gripHolder, llp(MATCH, a.dp(14)).apply { topMargin = a.dp(4) })
        setupChatTouch(head, gripHolder)

        loadChats()
        showChat(currentId())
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

    private fun bubbleBg(user: Boolean): android.graphics.drawable.GradientDrawable {
        val r = a.dp(16).toFloat(); val small = a.dp(4).toFloat()
        return android.graphics.drawable.GradientDrawable().apply {
            setColor(if (user) C.ACCENT else C.SURFACE)
            if (!user) setStroke(1, C.STROKE)
            cornerRadii = if (user) floatArrayOf(r, r, r, r, small, small, r, r) else floatArrayOf(small, small, r, r, r, r, r, r)
        }
    }

    private fun addMsg(role: String, text: String): View {
        val user = role == "user"
        val tv = a.label(text, 13.5f, if (user) 0xFFFFFFFF.toInt() else C.TEXT)
        tv.setTextIsSelectable(true)
        tv.setLineSpacing(0f, 1.15f)
        tv.setPadding(a.dp(12), a.dp(8), a.dp(12), a.dp(8))
        tv.background = bubbleBg(user)
        val lp = llp(WRAP, WRAP).apply {
            topMargin = a.dp(6)
            gravity = if (user) Gravity.END else Gravity.START
            if (user) leftMargin = a.dp(44) else rightMargin = a.dp(28)
        }
        msgs.addView(tv, lp)
        tv.alpha = 0f; tv.translationY = a.dp(8).toFloat()
        tv.animate().alpha(1f).translationY(0f).setDuration(220).start()
        scrollDown()
        return tv
    }

    /** Three bouncing dots while Gemini is thinking. */
    private fun showTyping(on: Boolean) {
        typing?.let { msgs.removeView(it) }; typing = null
        face.thinking = on
        statusTv.text = a.getString(if (on) R.string.ai_status_thinking else R.string.ai_status_ready)
        statusTv.setTextColor(if (on) C.ACCENT else 0xFF2E9E5B.toInt())
        if (!on) return
        val box = a.hbox()
        box.background = bubbleBg(false)
        box.setPadding(a.dp(14), a.dp(12), a.dp(14), a.dp(12))
        for (i in 0 until 3) {
            val d = View(a).apply { background = rounded(C.TEXT2, a.dp(4).toFloat()) }
            box.addView(d, llp(a.dp(7), a.dp(7)).apply { if (i > 0) leftMargin = a.dp(5) })
            val an = android.animation.ObjectAnimator.ofFloat(d, "translationY", 0f, -a.dp(4).toFloat(), 0f)
            an.duration = 700; an.startDelay = i * 140L; an.repeatCount = android.animation.ValueAnimator.INFINITE
            an.start()
        }
        msgs.addView(box, llp(WRAP, WRAP).apply { topMargin = a.dp(6) })
        typing = box
        scrollDown()
    }

    private fun scrollDown() { scroll.post { scroll.fullScroll(View.FOCUS_DOWN) } }

    // ---------------------------------------------------------------- saved chats (per project)

    private class Chat(val id: String, var title: String, var updated: Long, val messages: ArrayList<Pair<String, String>>)
    private fun file() = java.io.File(a.dir, "ai_chats.json")
    private fun currentId(): String = openId.ifEmpty { chats.maxByOrNull { it.updated }?.id ?: newChatObj().id }

    private fun newChatObj(): Chat {
        val c = Chat("c" + System.currentTimeMillis(), a.getString(R.string.ai_new_chat), System.currentTimeMillis(), ArrayList())
        chats.add(c); return c
    }

    private fun loadChats() {
        chats.clear()
        try {
            val f = file()
            if (f.exists()) {
                val j = JSONObject(f.readText())
                val arr = j.optJSONArray("chats")
                if (arr != null) for (i in 0 until arr.length()) {
                    val o = arr.getJSONObject(i)
                    val m = ArrayList<Pair<String, String>>()
                    val ma = o.optJSONArray("messages")
                    if (ma != null) for (k in 0 until ma.length()) { val mo = ma.getJSONObject(k); m.add(mo.optString("r") to mo.optString("t")) }
                    chats.add(Chat(o.optString("id"), o.optString("title"), o.optLong("updated"), m))
                }
                openId = j.optString("current")
                if (chats.none { it.id == openId }) openId = ""
            }
        } catch (_: Throwable) { }
    }

    private fun saveChats() {
        val j = JSONObject().put("current", openId)
        val arr = org.json.JSONArray()
        for (c in chats) {
            val ma = org.json.JSONArray()
            for ((r, t) in c.messages) ma.put(JSONObject().put("r", r).put("t", t))
            arr.put(JSONObject().put("id", c.id).put("title", c.title).put("updated", c.updated).put("messages", ma))
        }
        j.put("chats", arr)
        val txt = j.toString()
        ProjectStore.io.execute { try { file().writeText(txt) } catch (_: Throwable) { } }
    }

    private fun showChat(id: String) {
        val c = chats.firstOrNull { it.id == id } ?: newChatObj()
        openId = c.id
        history.clear(); history.addAll(c.messages)
        msgs.removeAllViews()
        titleTv.text = if (c.messages.isEmpty()) a.getString(R.string.ai_tutor) else c.title
        addMsg("model", a.getString(R.string.ai_welcome))
        for ((r, t) in c.messages) addMsg(r, t)
        saveChats()
    }

    private fun record(role: String, text: String) {
        val c = chats.firstOrNull { it.id == openId } ?: return
        c.messages.add(role to text)
        c.updated = System.currentTimeMillis()
        if (role == "user" && c.messages.count { it.first == "user" } == 1) { c.title = text.take(40); titleTv.text = c.title }
        saveChats()
    }

    private fun newChat() {
        val cur = chats.firstOrNull { it.id == openId }
        if (cur != null && cur.messages.isEmpty()) { showChat(cur.id); return }
        showChat(newChatObj().id)
    }

    private fun chatsMenu() {
        val sorted = chats.filter { it.messages.isNotEmpty() || it.id == openId }.sortedByDescending { it.updated }
        val fmt = java.text.SimpleDateFormat("d MMM, HH:mm", java.util.Locale.getDefault())
        val names = sorted.map { (if (it.id == openId) "● " else "") + (if (it.messages.isEmpty()) a.getString(R.string.ai_new_chat) else it.title) + "  ·  " + fmt.format(java.util.Date(it.updated)) }
        val items = (names + listOf(a.getString(R.string.ai_clear_guides), a.getString(R.string.ai_delete_chat))).toTypedArray()
        a.dialogBuilder().setTitle(R.string.ai_chats).setItems(items) { _, w ->
            when {
                w < sorted.size -> showChat(sorted[w].id)
                w == sorted.size -> clearGuides()
                else -> a.confirm(a.getString(R.string.ai_delete_chat), a.getString(R.string.ai_delete_chat_q), a.getString(R.string.delete)) {
                    chats.removeAll { it.id == openId }; openId = ""
                    showChat(currentId())
                }
            }
        }.show()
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
        record("user", text)
        showTyping(true)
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
                showTyping(false)
                if (res == null) { addMsg("model", a.getString(R.string.ai_failed, err ?: "")); return@runOnUiThread }
                handleAnswer(res)
            }
        }
    }

    private fun handleAnswer(raw: String) {
        val j = try { JSONObject(raw.trim().removePrefix("```json").removePrefix("```").removeSuffix("```")) } catch (_: Exception) { null }
        val reply = j?.optString("reply")?.takeIf { it.isNotBlank() } ?: raw
        val clean = reply.replace("**", "")
        addMsg("model", clean)
        history.add("model" to clean)
        record("model", clean)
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


/** The AI's face: a soft gradient orb with blinking eyes and a smile; it pulses while thinking. */
class AiFaceView(ctx: android.content.Context) : View(ctx) {
    private val orb = android.graphics.Paint(android.graphics.Paint.ANTI_ALIAS_FLAG)
    private val white = android.graphics.Paint(android.graphics.Paint.ANTI_ALIAS_FLAG).apply { color = 0xFFFFFFFF.toInt() }
    private val line = android.graphics.Paint(android.graphics.Paint.ANTI_ALIAS_FLAG).apply { color = 0xFFFFFFFF.toInt(); style = android.graphics.Paint.Style.STROKE; strokeCap = android.graphics.Paint.Cap.ROUND }
    private val glow = android.graphics.Paint(android.graphics.Paint.ANTI_ALIAS_FLAG).apply { style = android.graphics.Paint.Style.STROKE }
    private var blink = 0f
    private var pulse = 0f
    private val anim = android.animation.ValueAnimator.ofFloat(0f, 1f).apply {
        duration = 4200; repeatCount = android.animation.ValueAnimator.INFINITE
        interpolator = android.view.animation.LinearInterpolator()
        addUpdateListener {
            val t = it.animatedValue as Float
            // a quick blink near the end of every cycle
            blink = if (t > 0.94f) kotlin.math.sin((t - 0.94f) / 0.06f * Math.PI).toFloat() else 0f
            pulse = t
            invalidate()
        }
    }
    var thinking = false
        set(v) { field = v; invalidate() }

    override fun onAttachedToWindow() { super.onAttachedToWindow(); anim.start() }
    override fun onDetachedFromWindow() { anim.cancel(); super.onDetachedFromWindow() }

    override fun onDraw(c: android.graphics.Canvas) {
        val w = width.toFloat(); val h = height.toFloat()
        val r = min(w, h) / 2f; val cx = w / 2f; val cy = h / 2f
        if (thinking) {
            val p = (pulse * 3f) % 1f
            glow.color = C.ACCENT; glow.alpha = ((1f - p) * 140).toInt(); glow.strokeWidth = r * 0.12f
            c.drawCircle(cx, cy, r * (0.82f + 0.16f * p), glow)
        }
        val rr = if (thinking) r * 0.84f else r * 0.94f
        orb.shader = android.graphics.RadialGradient(cx - rr * 0.35f, cy - rr * 0.4f, rr * 1.5f,
            intArrayOf(0xFFF2A57E.toInt(), C.ACCENT_SOFT, C.ACCENT), floatArrayOf(0f, 0.45f, 1f), android.graphics.Shader.TileMode.CLAMP)
        c.drawCircle(cx, cy, rr, orb)
        // shine
        white.alpha = 70
        c.drawOval(cx - rr * 0.55f, cy - rr * 0.78f, cx + rr * 0.05f, cy - rr * 0.42f, white)
        white.alpha = 255
        // eyes
        val ex = rr * 0.32f; val ey = cy - rr * 0.08f
        val eh = rr * 0.24f * (1f - blink * 0.9f); val ew = rr * 0.15f
        c.drawRoundRect(cx - ex - ew / 2, ey - eh / 2, cx - ex + ew / 2, ey + eh / 2, ew / 2, ew / 2, white)
        c.drawRoundRect(cx + ex - ew / 2, ey - eh / 2, cx + ex + ew / 2, ey + eh / 2, ew / 2, ew / 2, white)
        // smile
        line.strokeWidth = rr * 0.09f
        c.drawArc(cx - rr * 0.26f, cy + rr * 0.02f, cx + rr * 0.26f, cy + rr * 0.42f, 20f, 140f, false, line)
        // little sparkle
        val sx = cx + rr * 0.62f; val sy = cy - rr * 0.62f; val s = rr * 0.16f * (0.8f + 0.2f * kotlin.math.sin(pulse * Math.PI * 4).toFloat())
        val path = android.graphics.Path()
        path.moveTo(sx, sy - s); path.quadTo(sx, sy, sx + s, sy); path.quadTo(sx, sy, sx, sy + s); path.quadTo(sx, sy, sx - s, sy); path.quadTo(sx, sy, sx, sy - s)
        c.drawPath(path, white)
    }
}
