package com.rakib.ledgerly

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import android.provider.OpenableColumns
import android.util.Base64
import androidx.activity.compose.BackHandler
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateContentSize
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.animation.scaleOut
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.detectDragGestures
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.gestures.rememberDraggableState
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.lazy.LazyRow
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.selection.SelectionContainer
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.Send
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.KeyboardArrowDown
import androidx.compose.material.icons.filled.MoreVert
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material.icons.filled.Stop
import androidx.compose.material.icons.outlined.CalendarMonth
import androidx.compose.material.icons.outlined.ContentCopy
import androidx.compose.material.icons.outlined.DeleteOutline
import androidx.compose.material.icons.outlined.Description
import androidx.compose.material.icons.outlined.History
import androidx.compose.material.icons.outlined.Image
import androidx.compose.material.icons.outlined.Insights
import androidx.compose.material.icons.outlined.PieChart
import androidx.compose.material.icons.outlined.Refresh
import androidx.compose.material.icons.outlined.Savings
import androidx.compose.material3.DropdownMenu
import androidx.compose.material3.DropdownMenuItem
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.nestedscroll.NestedScrollConnection
import androidx.compose.ui.input.nestedscroll.NestedScrollSource
import androidx.compose.ui.input.nestedscroll.nestedScroll
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalClipboardManager
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.AnnotatedString
import androidx.compose.ui.text.SpanStyle
import androidx.compose.ui.text.buildAnnotatedString
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.text.withStyle
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.Velocity
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.CancellationException
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.MainScope
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId
import kotlin.math.roundToInt

/* ---------------------------------------------------------------- model */

data class ChatFile(val name: String, val mime: String, val path: String, val size: Long) {
    val isImage get() = mime.startsWith("image/")
}

data class ChatMsg(
    val id: Long,
    val fromUser: Boolean,
    val text: String,
    val error: Boolean = false,
    val files: List<ChatFile> = emptyList(),
    val followUps: List<String> = emptyList(),
)

class ChatThread(val id: Long, title: String, updated: Long, msgs: List<ChatMsg>) {
    var title by mutableStateOf(title)
    var updated by mutableLongStateOf(updated)
    val messages = mutableStateListOf<ChatMsg>().apply { addAll(msgs) }
}

/**
 * All chats, saved on the phone. Answers are produced in an app-wide scope, so leaving or
 * minimising the assistant never interrupts one — reopening shows it straight away.
 */
object ChatState {
    val threads = mutableStateListOf<ChatThread>()
    var currentId by mutableLongStateOf(0L)
    var busyId by mutableLongStateOf(0L)
    var minimized by mutableStateOf(false)
    var unread by mutableStateOf(false)
    val current: ChatThread? get() = threads.firstOrNull { it.id == currentId }

    private val scope = MainScope()
    private var file: File? = null
    private var dir: File? = null
    private var idSeq = 0L
    private fun newId(): Long { val n = System.currentTimeMillis(); idSeq = if (n > idSeq) n else idSeq + 1; return idSeq }

    private const val FOLLOW_RULE = """

At the very end of every answer, on its own last line, write exactly:
FOLLOWUPS: <question 1> | <question 2> | <question 3>
— three short follow-up questions the user might ask next, written in the user's language. Never mention or explain this line."""

    fun init(ctx: Context) {
        file = File(ctx.filesDir, "chats.json")
        dir = File(ctx.filesDir, "chat_files").apply { mkdirs() }
        try {
            val arr = JSONArray(file!!.takeIf { it.exists() }?.readText() ?: "[]")
            for (i in 0 until arr.length()) {
                val o = arr.getJSONObject(i)
                val ms = o.optJSONArray("m") ?: JSONArray()
                val list = (0 until ms.length()).map { j ->
                    val m = ms.getJSONObject(j)
                    val fs = m.optJSONArray("f") ?: JSONArray()
                    val fu = m.optJSONArray("q") ?: JSONArray()
                    ChatMsg(
                        m.getLong("id"), m.getBoolean("u"), m.getString("t"), m.optBoolean("e"),
                        (0 until fs.length()).map { k -> fs.getJSONObject(k).let { ChatFile(it.getString("n"), it.getString("m"), it.getString("p"), it.optLong("s")) } },
                        (0 until fu.length()).map { k -> fu.getString(k) },
                    )
                }
                threads.add(ChatThread(o.getLong("id"), o.optString("title"), o.optLong("upd"), list))
            }
        } catch (_: Exception) { }
        threads.sortByDescending { it.updated }
        currentId = threads.firstOrNull()?.id ?: 0L
    }

    fun save() {
        val arr = JSONArray()
        threads.forEach { t ->
            val ms = JSONArray()
            t.messages.forEach { m ->
                val fs = JSONArray()
                m.files.forEach { f -> fs.put(JSONObject().put("n", f.name).put("m", f.mime).put("p", f.path).put("s", f.size)) }
                ms.put(JSONObject().put("id", m.id).put("u", m.fromUser).put("t", m.text).put("e", m.error).put("f", fs).put("q", JSONArray(m.followUps)))
            }
            arr.put(JSONObject().put("id", t.id).put("title", t.title).put("upd", t.updated).put("m", ms))
        }
        val text = arr.toString()
        val f = file ?: return
        scope.launch(Dispatchers.IO) { try { f.writeText(text) } catch (_: Exception) { } }
    }

    /** Makes sure there is a chat to type into (an empty one is reused). */
    fun ensureCurrent(): ChatThread = current ?: newChat()

    fun newChat(): ChatThread {
        current?.let { if (it.messages.isEmpty()) return it }
        threads.firstOrNull { it.messages.isEmpty() }?.let { currentId = it.id; return it }
        val t = ChatThread(newId(), "", System.currentTimeMillis(), emptyList())
        threads.add(0, t)
        currentId = t.id
        save()
        return t
    }

    fun open(id: Long) { currentId = id }

    fun delete(id: Long) {
        val t = threads.firstOrNull { it.id == id } ?: return
        t.messages.flatMap { it.files }.forEach { try { File(it.path).delete() } catch (_: Exception) { } }
        threads.remove(t)
        if (currentId == id) currentId = threads.firstOrNull()?.id ?: 0L
        save()
    }

    fun clearAll() {
        threads.toList().forEach { delete(it.id) }
        currentId = 0L
    }

    fun send(text: String, files: List<ChatFile>, today: LocalDate) {
        if (busyId != 0L) return
        val q = text.trim().ifBlank { if (files.isNotEmpty()) S.askAboutFile else return }
        val t = ensureCurrent()
        t.messages.add(ChatMsg(newId(), true, q, files = files))
        if (t.title.isBlank()) t.title = q.take(60)
        touch(t)
        answer(t, today)
    }

    /** Drops a failed answer and asks again. */
    fun retry(today: LocalDate) {
        val t = current ?: return
        if (busyId != 0L) return
        if (t.messages.lastOrNull()?.error == true) t.messages.removeAt(t.messages.lastIndex)
        if (t.messages.lastOrNull()?.fromUser == true) answer(t, today)
    }

    private fun touch(t: ChatThread) {
        t.updated = System.currentTimeMillis()
        val i = threads.indexOf(t)
        if (i > 0) { threads.removeAt(i); threads.add(0, t) }
        save()
    }

    private fun answer(t: ChatThread, today: LocalDate) {
        busyId = t.id
        scope.launch {
            val reply = try {
                val contents = withContext(Dispatchers.IO) { buildContents(t.messages.toList()) }
                val raw = Gemini.generate(contents, system = Gemini.assistantSystem(today) + FOLLOW_RULE)
                val (body, ups) = splitFollowUps(raw)
                if (body.isBlank()) ChatMsg(newId(), false, S.errGeneric, true) else ChatMsg(newId(), false, body, followUps = ups)
            } catch (e: CancellationException) {
                throw e
            } catch (e: GeminiException) {
                ChatMsg(newId(), false, e.userMessage(), true)
            } catch (e: Exception) {
                ChatMsg(newId(), false, S.errGeneric, true)
            }
            t.messages.add(reply)
            busyId = 0L
            if (minimized) unread = true
            touch(t)
        }
    }

    private fun splitFollowUps(raw: String): Pair<String, List<String>> {
        val lines = raw.trimEnd().lines()
        val i = lines.indexOfLast { it.replace("*", "").trim().startsWith("FOLLOWUPS:", ignoreCase = true) }
        if (i < 0) return raw.trim() to emptyList()
        val ups = lines[i].replace("*", "").substringAfter(":").split("|").map { it.trim().trim('"', '-', '•', ' ') }.filter { it.length in 2..120 }.take(3)
        return (lines.take(i) + lines.drop(i + 1)).joinToString("\n").trim() to ups
    }

    /** Recent turns for Gemini; files go along with the last few user messages. */
    private fun buildContents(all: List<ChatMsg>): JSONArray {
        // Gemini wants the conversation to start with the user
        val msgs = all.filter { !it.error }.takeLast(16).dropWhile { !it.fromUser }
        val out = JSONArray()
        var lastRole = ""
        var parts = JSONArray()
        fun flush() { if (parts.length() > 0) out.put(JSONObject().put("role", lastRole).put("parts", parts)); parts = JSONArray() }
        msgs.forEachIndexed { idx, m ->
            val role = if (m.fromUser) "user" else "model"
            if (role != lastRole) { flush(); lastRole = role }
            val withFiles = m.fromUser && idx >= msgs.size - 6
            m.files.forEach { f ->
                val file = File(f.path)
                if (!withFiles || !file.exists()) { parts.put(JSONObject().put("text", "[file: ${f.name}]")); return@forEach }
                if (isTextMime(f.mime)) {
                    val txt = try { file.readText().take(120_000) } catch (_: Exception) { "" }
                    parts.put(JSONObject().put("text", "File \"${f.name}\":\n$txt"))
                } else {
                    val b64 = Base64.encodeToString(file.readBytes(), Base64.NO_WRAP)
                    parts.put(JSONObject().put("inline_data", JSONObject().put("mime_type", f.mime).put("data", b64)))
                }
            }
            parts.put(JSONObject().put("text", m.text))
        }
        flush()
        return out
    }

    private fun isTextMime(m: String) = m.startsWith("text/") || m == "application/json" || m == "application/xml" || m == "application/csv"

    /** Copies a picked file into the app (photos are downsized). Returns the file or an error message. */
    suspend fun import(ctx: Context, uri: Uri): Pair<ChatFile?, String?> = withContext(Dispatchers.IO) {
        try {
            val cr = ctx.contentResolver
            var name = "file"
            var size = -1L
            cr.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE), null, null, null)?.use { c ->
                if (c.moveToFirst()) { name = c.getString(0) ?: name; if (!c.isNull(1)) size = c.getLong(1) }
            }
            val ext = name.substringAfterLast('.', "").lowercase()
            val mime = (cr.getType(uri) ?: android.webkit.MimeTypeMap.getSingleton().getMimeTypeFromExtension(ext) ?: "application/octet-stream")
                .let { if (it == "text/comma-separated-values") "text/csv" else it }
            val d = dir ?: return@withContext null to S.failed
            val stamp = newId()
            if (mime.startsWith("image/")) {
                val opts = BitmapFactory.Options().apply { inJustDecodeBounds = true }
                cr.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, opts) }
                var sample = 1
                while (maxOf(opts.outWidth, opts.outHeight) / sample > 2000) sample *= 2
                val bmp = cr.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, BitmapFactory.Options().apply { inSampleSize = sample }) }
                    ?: return@withContext null to S.fileUnsupported
                val scale = 1600f / maxOf(bmp.width, bmp.height)
                val out = if (scale < 1f) Bitmap.createScaledBitmap(bmp, (bmp.width * scale).toInt(), (bmp.height * scale).toInt(), true) else bmp
                val f = File(d, "$stamp.jpg")
                f.outputStream().use { out.compress(Bitmap.CompressFormat.JPEG, 85, it) }
                return@withContext ChatFile(name, "image/jpeg", f.absolutePath, f.length()) to null
            }
            val ok = mime == "application/pdf" || isTextMime(mime) || mime.startsWith("audio/") ||
                ext in setOf("txt", "csv", "md", "json", "xml", "log")
            if (!ok) return@withContext null to S.fileUnsupported
            if (size > 15L * 1024 * 1024) return@withContext null to S.fileTooBig
            val f = File(d, "$stamp.$ext".trimEnd('.'))
            cr.openInputStream(uri)?.use { input -> f.outputStream().use { input.copyTo(it) } }
            if (f.length() > 15L * 1024 * 1024) { f.delete(); return@withContext null to S.fileTooBig }
            val finalMime = if (!isTextMime(mime) && ext in setOf("txt", "csv", "md", "json", "xml", "log")) "text/plain" else mime
            ChatFile(name, finalMime, f.absolutePath, f.length()) to null
        } catch (_: Exception) {
            null to S.failed
        }
    }
}

/** Light Markdown → styled text: **bold**, "* " / "- " bullets, "#" headings. */
fun formatReply(md: String): AnnotatedString = buildAnnotatedString {
    val lines = md.replace("\r", "").lines()
    lines.forEachIndexed { li, raw ->
        var line = raw
        var heading = false
        val trimmed = line.trimStart()
        if (trimmed.startsWith("#")) { line = trimmed.trimStart('#').trim(); heading = true }
        else if (trimmed.startsWith("* ") || trimmed.startsWith("- ")) line = "•  " + trimmed.drop(2)
        if (heading) withStyle(SpanStyle(fontWeight = FontWeight.Bold)) { append(line.replace("**", "")) }
        else {
            val parts = line.split("**")
            parts.forEachIndexed { i, p -> if (i % 2 == 1) withStyle(SpanStyle(fontWeight = FontWeight.SemiBold)) { append(p) } else append(p) }
        }
        if (li < lines.lastIndex) append("\n")
    }
}

/* ---------------------------------------------------------------- screen */

/**
 * The assistant page. Swipe down (on the header, or past the top of the chat) to minimise it into
 * a floating bubble; the answer keeps coming in the background.
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun AssistantScreen(today: LocalDate, a: Actions) {
    val ctx = LocalContext.current
    val scope = rememberCoroutineScope()
    val density = LocalDensity.current
    LaunchedEffect(Unit) { ChatState.ensureCurrent(); ChatState.unread = false }
    val thread = ChatState.current
    val msgs = thread?.messages ?: emptyList()
    val busy = thread != null && ChatState.busyId == thread.id
    var input by remember { mutableStateOf("") }
    val pending = remember { mutableStateListOf<ChatFile>() }
    var showRecent by remember { mutableStateOf(false) }
    var menu by remember { mutableStateOf(false) }
    var attachMenu by remember { mutableStateOf(false) }
    var importing by remember { mutableStateOf(false) }
    val listState = rememberLazyListState(initialFirstVisibleItemIndex = msgs.lastIndex.coerceAtLeast(0))

    // ---- speak to type (Google voice, Bangla or English) ----
    var listening by remember { mutableStateOf(false) }
    var dictLevel by remember { mutableFloatStateOf(0f) }
    var dictBase by remember { mutableStateOf("") }
    var session by remember { mutableStateOf<SpeechSession?>(null) }
    fun startDictation() {
        if (!SpeechSession.available(ctx)) { a.toast(S.voiceUnavailable); return }
        dictBase = input.trimEnd().let { if (it.isEmpty()) "" else "$it " }
        val s = SpeechSession(ctx, object : SpeechSession.Listener {
            override fun onText(full: String, partial: String) { input = dictBase + listOf(full, partial).filter { it.isNotBlank() }.joinToString(" ") }
            override fun onLevel(level: Float) { dictLevel = level }
            override fun onModeChanged(offline: Boolean) {}
            override fun onProblem(code: Int) {}
            override fun onFinished(text: String) {
                listening = false; session = null; dictLevel = 0f
                if (text.isNotBlank()) input = dictBase + text
            }
        })
        session = s
        listening = true
        s.start()
    }
    val micPermission = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { ok ->
        AppLock.external = false
        if (ok) startDictation() else a.toast(S.micNeeded)
    }
    fun toggleDictation() {
        if (listening) { session?.stop(); return }
        if (androidx.core.content.ContextCompat.checkSelfPermission(ctx, android.Manifest.permission.RECORD_AUDIO) == android.content.pm.PackageManager.PERMISSION_GRANTED) startDictation()
        else { AppLock.external = true; micPermission.launch(android.Manifest.permission.RECORD_AUDIO) }
    }
    androidx.compose.runtime.DisposableEffect(Unit) { onDispose { session?.cancel() } }

    // avatar mood: thinking while busy, a short cheer when the answer lands
    var cheer by remember { mutableStateOf(false) }
    var wasBusy by remember { mutableStateOf(busy) }
    LaunchedEffect(busy) {
        if (wasBusy && !busy) { cheer = true; kotlinx.coroutines.delay(2600); cheer = false }
        wasBusy = busy
    }
    val mood = when { listening -> AvatarMood.LISTENING; busy -> AvatarMood.THINKING; cheer -> AvatarMood.HAPPY; else -> AvatarMood.IDLE }

    // closing with back clears the bubble; minimising keeps it
    BackHandler { ChatState.minimized = false; a.back() }

    fun send(text: String) {
        if (busy || (text.isBlank() && pending.isEmpty())) return
        if (listening) { session?.cancel(); session = null; listening = false }
        ChatState.send(text, pending.toList(), today)
        input = ""
        pending.clear()
    }

    fun picked(uri: Uri?) {
        AppLock.external = false
        if (uri == null) return
        importing = true
        scope.launch {
            val (f, err) = ChatState.import(ctx, uri)
            importing = false
            if (f != null) pending.add(f) else if (err != null) a.toast(err)
        }
    }
    val photoPicker = rememberLauncherForActivityResult(ActivityResultContracts.PickVisualMedia()) { picked(it) }
    val filePicker = rememberLauncherForActivityResult(ActivityResultContracts.OpenDocument()) { picked(it) }

    LaunchedEffect(msgs.size, busy) {
        val last = msgs.lastIndex + (if (busy) 1 else 0)
        if (last > 0) listState.animateScrollToItem(last)
    }

    // ---- swipe down to minimise ----
    val drag = remember { Animatable(0f) }
    BoxWithConstraints(Modifier.fillMaxSize()) {
        val h = with(density) { maxHeight.toPx() }
        fun settle(velocity: Float) {
            scope.launch {
                if (drag.value > h * 0.18f || velocity > 1800f) {
                    drag.animateTo(h, tween(320, easing = FastOutSlowInEasing))
                    ChatState.minimized = true
                    a.back()
                } else drag.animateTo(0f, spring(dampingRatio = 0.75f))
            }
        }
        val nested = remember(h) {
            object : NestedScrollConnection {
                override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset {
                    if (drag.value > 0f && available.y < 0f) {
                        val used = maxOf(available.y, -drag.value)
                        scope.launch { drag.snapTo(drag.value + used) }
                        return Offset(0f, used)
                    }
                    return Offset.Zero
                }
                override fun onPostScroll(consumed: Offset, available: Offset, source: NestedScrollSource): Offset {
                    if (available.y > 0f && source == NestedScrollSource.UserInput) {
                        scope.launch { drag.snapTo(drag.value + available.y * 0.6f) }
                        return Offset(0f, available.y)
                    }
                    return Offset.Zero
                }
                override suspend fun onPreFling(available: Velocity): Velocity {
                    if (drag.value > 0f) { settle(available.y); return available }
                    return Velocity.Zero
                }
            }
        }

        Column(
            Modifier.fillMaxSize()
                .graphicsLayer {
                    val k = (drag.value / h).coerceIn(0f, 1f)
                    translationY = drag.value
                    val sc = 1f - 0.12f * k
                    scaleX = sc; scaleY = sc
                    transformOrigin = androidx.compose.ui.graphics.TransformOrigin(0.85f, 1f)
                    shape = RoundedCornerShape((28 * k * 3).coerceAtMost(28f).dp)
                    clip = k > 0f
                    alpha = 1f - 0.4f * k
                }
                .background(P.bg),
        ) {
            // header (also the drag handle)
            Column(
                Modifier.fillMaxWidth().background(P.bg)
                    .draggable(
                        orientation = Orientation.Vertical,
                        state = rememberDraggableState { d -> scope.launch { drag.snapTo((drag.value + d).coerceAtLeast(0f)) } },
                        onDragStopped = { v -> settle(v) },
                    )
                    .statusBarsPadding(),
            ) {
                Box(Modifier.fillMaxWidth().padding(top = 6.dp), contentAlignment = Alignment.Center) {
                    Box(Modifier.size(width = 36.dp, height = 4.dp).clip(CircleShape).background(P.line))
                }
                Row(Modifier.fillMaxWidth().padding(start = 4.dp, end = 4.dp, top = 2.dp, bottom = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                    IconButton(onClick = { ChatState.minimized = false; a.back() }) { Icon(Icons.AutoMirrored.Filled.ArrowBack, null, tint = P.text) }
                    AssistantOrb(40.dp, busy)
                    Spacer(Modifier.width(10.dp))
                    Column(Modifier.weight(1f)) {
                        Text(S.assistantTitle, style = MaterialTheme.typography.titleMedium, color = P.text, fontWeight = FontWeight.SemiBold, maxLines = 1)
                        androidx.compose.animation.AnimatedContent(busy, label = "status") { b ->
                            Text(if (b) S.thinking else "Gemini", style = MaterialTheme.typography.labelMedium, color = if (b) P.accent else P.muted, maxLines = 1)
                        }
                    }
                    IconButton(onClick = { settleTo(scope, drag, h) { ChatState.minimized = true; a.back() } }) {
                        Icon(Icons.Filled.KeyboardArrowDown, contentDescription = S.minimize, tint = P.text)
                    }
                    Box {
                        IconButton(onClick = { menu = true }) { Icon(Icons.Filled.MoreVert, null, tint = P.text) }
                        DropdownMenu(expanded = menu, onDismissRequest = { menu = false }, shape = RoundedCornerShape(16.dp), containerColor = P.card) {
                            DropdownMenuItem(text = { Text(S.newChat) }, leadingIcon = { Icon(Icons.Filled.Add, null, tint = P.accent) }, onClick = { menu = false; ChatState.newChat(); pending.clear() })
                            DropdownMenuItem(text = { Text(S.recentChats) }, leadingIcon = { Icon(Icons.Outlined.History, null, tint = P.accent) }, onClick = { menu = false; showRecent = true })
                            if (msgs.isNotEmpty()) DropdownMenuItem(
                                text = { Text(S.deleteChat, color = P.danger) },
                                leadingIcon = { Icon(Icons.Outlined.DeleteOutline, null, tint = P.danger) },
                                onClick = { menu = false; thread?.let { ChatState.delete(it.id) }; ChatState.newChat() },
                            )
                        }
                    }
                }
                Box(Modifier.fillMaxWidth().height(1.dp).background(P.line))
            }

            // conversation
            Box(Modifier.weight(1f).fillMaxWidth()) {
                if (msgs.isEmpty()) {
                    EmptyAssistant(onAsk = { send(it) })
                } else {
                    val clip = LocalClipboardManager.current
                    LazyColumn(
                        Modifier.fillMaxSize().nestedScroll(nested), state = listState,
                        contentPadding = PaddingValues(start = 14.dp, end = 14.dp, top = 16.dp, bottom = if (Prefs.assistantAvatar) 86.dp else 16.dp),
                        verticalArrangement = Arrangement.spacedBy(14.dp),
                    ) {
                        items(msgs, key = { it.id }) { m ->
                            Box(Modifier.animateItem()) {
                                if (m.fromUser) UserBubble(m)
                                else AssistantBubbleMsg(
                                    m, isLast = m == msgs.last() && !busy,
                                    onCopy = { clip.setText(AnnotatedString(m.text)); a.toast(S.copied) },
                                    onRetry = { ChatState.retry(today) },
                                    onAsk = { send(it) },
                                )
                            }
                        }
                        if (busy) item(key = "typing") { Box(Modifier.animateItem()) { TypingBubble() } }
                    }
                }
                androidx.compose.animation.AnimatedVisibility(
                    Prefs.assistantAvatar, modifier = Modifier.align(Alignment.BottomEnd).padding(end = 10.dp, bottom = 4.dp),
                    enter = scaleIn(spring(dampingRatio = 0.5f)) + fadeIn(), exit = scaleOut() + fadeOut(),
                ) { DraggableAvatar(mood, dictLevel) }
            }

            // input
            Column(Modifier.fillMaxWidth().background(P.bg).imePadding().navigationBarsPadding().padding(horizontal = 12.dp, vertical = 10.dp)) {
                AnimatedVisibility(pending.isNotEmpty() || importing) {
                    LazyRow(Modifier.fillMaxWidth().padding(bottom = 8.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        items(pending.toList(), key = { it.path }) { f -> PendingChip(f) { pending.remove(f); try { File(f.path).delete() } catch (_: Exception) { } } }
                        if (importing) item {
                            Box(Modifier.size(56.dp).clip(RoundedCornerShape(14.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(14.dp)), contentAlignment = Alignment.Center) {
                                androidx.compose.material3.CircularProgressIndicator(color = P.accent, strokeWidth = 2.dp, modifier = Modifier.size(20.dp))
                            }
                        }
                    }
                }
                Row(
                    Modifier.fillMaxWidth().shadow(10.dp, RoundedCornerShape(28.dp), ambientColor = P.accent.copy(alpha = 0.3f), spotColor = P.accent.copy(alpha = 0.3f))
                        .clip(RoundedCornerShape(28.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(28.dp))
                        .padding(start = 6.dp, end = 6.dp, top = 6.dp, bottom = 6.dp),
                    verticalAlignment = Alignment.Bottom,
                ) {
                    Box {
                        val rot by animateFloatAsState(if (attachMenu) 45f else 0f, spring(dampingRatio = 0.6f), label = "plus")
                        Box(
                            Modifier.size(44.dp).clip(CircleShape).background(P.accentSoft).clickable { attachMenu = true },
                            contentAlignment = Alignment.Center,
                        ) { Icon(Icons.Filled.Add, null, tint = P.accent, modifier = Modifier.size(22.dp).graphicsLayer { rotationZ = rot }) }
                        DropdownMenu(expanded = attachMenu, onDismissRequest = { attachMenu = false }, shape = RoundedCornerShape(16.dp), containerColor = P.card) {
                            DropdownMenuItem(
                                text = { Text(S.attachPhoto) }, leadingIcon = { Icon(Icons.Outlined.Image, null, tint = P.accent) },
                                onClick = { attachMenu = false; AppLock.external = true; photoPicker.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly)) },
                            )
                            DropdownMenuItem(
                                text = { Text(S.attachFile) }, leadingIcon = { Icon(Icons.Outlined.Description, null, tint = P.accent) },
                                onClick = { attachMenu = false; AppLock.external = true; filePicker.launch(arrayOf("application/pdf", "text/*", "image/*", "audio/*", "application/json")) },
                            )
                        }
                    }
                    Box(Modifier.weight(1f).heightIn(min = 44.dp).padding(horizontal = 12.dp, vertical = 11.dp)) {
                        if (input.isEmpty()) Text(S.askHint, style = MaterialTheme.typography.bodyLarge, color = P.faint, maxLines = 1)
                        BasicTextField(
                            value = input, onValueChange = { input = it },
                            textStyle = MaterialTheme.typography.bodyLarge.copy(color = P.text),
                            cursorBrush = SolidColor(P.accent), maxLines = 6,
                            modifier = Modifier.fillMaxWidth(),
                        )
                    }
                    val accentC = P.accent
                    val ringK by animateFloatAsState(if (listening) 0.35f + dictLevel else 0f, tween(90), label = "ring")
                    Box(
                        Modifier.size(44.dp).drawBehind {
                            if (ringK > 0f) drawCircle(accentC.copy(alpha = 0.22f), radius = size.minDimension / 2f * (1f + ringK * 0.45f))
                        }.clip(CircleShape).background(if (listening) P.accent else Color.Transparent).clickable { toggleDictation() },
                        contentAlignment = Alignment.Center,
                    ) {
                        Icon(
                            if (listening) Icons.Filled.Stop else Icons.Filled.Mic, contentDescription = S.speakToType,
                            tint = if (listening) Color.White else P.muted, modifier = Modifier.size(21.dp),
                        )
                    }
                    Spacer(Modifier.width(4.dp))
                    val can = (input.isNotBlank() || pending.isNotEmpty()) && !busy
                    val sc by animateFloatAsState(if (can) 1f else 0.86f, spring(dampingRatio = 0.55f), label = "send")
                    Box(
                        Modifier.size(44.dp).graphicsLayer { scaleX = sc; scaleY = sc }.clip(CircleShape)
                            .background(if (can) Brush.linearGradient(listOf(P.hero, P.heroEnd)) else SolidColor(P.line))
                            .clickable(enabled = can) { send(input) },
                        contentAlignment = Alignment.Center,
                    ) { Icon(Icons.AutoMirrored.Filled.Send, null, tint = Color.White, modifier = Modifier.size(19.dp)) }
                }
            }
        }
    }

    if (showRecent) RecentChatsSheet(onDismiss = { showRecent = false }, onOpen = { ChatState.open(it); pending.clear(); showRecent = false })
}

private fun settleTo(scope: kotlinx.coroutines.CoroutineScope, drag: Animatable<Float, *>, h: Float, done: () -> Unit) {
    scope.launch { drag.animateTo(h, tween(320, easing = FastOutSlowInEasing)); done() }
}

/** Gradient orb with a sparkle; a ring spins around it while thinking. */
@Composable
fun AssistantOrb(size: androidx.compose.ui.unit.Dp, busy: Boolean) {
    val inf = rememberInfiniteTransition(label = "orb")
    val spin = inf.animateFloat(0f, 360f, infiniteRepeatable(tween(1100, easing = LinearEasing)), label = "spin")
    val glow = inf.animateFloat(0f, 1f, infiniteRepeatable(tween(1600), RepeatMode.Reverse), label = "glow")
    val accent = P.accent
    Box(Modifier.size(size), contentAlignment = Alignment.Center) {
        Canvas(Modifier.fillMaxSize()) {
            if (busy) drawArc(accent, spin.value, 110f, false, style = Stroke(2.5.dp.toPx(), cap = StrokeCap.Round))
        }
        Box(
            Modifier.size(size - 8.dp).clip(CircleShape).background(Brush.linearGradient(listOf(P.hero, P.heroEnd)))
                .graphicsLayer { },
            contentAlignment = Alignment.Center,
        ) {
            Icon(Icons.Filled.AutoAwesome, null, tint = Color.White, modifier = Modifier.size(size * 0.42f).graphicsLayer {
                val s = 1f + 0.08f * glow.value; scaleX = s; scaleY = s
            })
        }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun EmptyAssistant(onAsk: (String) -> Unit) {
    val inf = rememberInfiniteTransition(label = "float")
    val bob = inf.animateFloat(-6f, 6f, infiniteRepeatable(tween(2200, easing = FastOutSlowInEasing), RepeatMode.Reverse), label = "bob")
    val icons = listOf(Icons.Outlined.CalendarMonth, Icons.Outlined.PieChart, Icons.Outlined.Insights, Icons.Outlined.Savings)
    Column(
        Modifier.fillMaxSize().verticalScroll(rememberScrollState()).padding(horizontal = 18.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Spacer(Modifier.height(36.dp))
        Box(Modifier.graphicsLayer { translationY = bob.value.dp.toPx() }) { AssistantOrb(84.dp, false) }
        Spacer(Modifier.height(18.dp))
        Text(S.assistantHello, style = MaterialTheme.typography.headlineSmall, color = P.text, fontWeight = FontWeight.SemiBold, textAlign = TextAlign.Center)
        Spacer(Modifier.height(6.dp))
        Text(S.assistantIntro, style = MaterialTheme.typography.bodyMedium, color = P.muted, textAlign = TextAlign.Center)
        Spacer(Modifier.height(24.dp))
        S.suggestions.chunked(2).forEachIndexed { row, pair ->
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                pair.forEachIndexed { col, s ->
                    val i = row * 2 + col
                    val appear = remember { Animatable(0f) }
                    LaunchedEffect(Unit) { kotlinx.coroutines.delay(90L * i); appear.animateTo(1f, spring(dampingRatio = 0.7f, stiffness = 300f)) }
                    Column(
                        Modifier.weight(1f).height(128.dp)
                            .graphicsLayer { alpha = appear.value.coerceIn(0f, 1f); translationY = (1f - appear.value) * 30.dp.toPx() }
                            .clip(RoundedCornerShape(20.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(20.dp))
                            .clickable { onAsk(s) }.padding(14.dp),
                    ) {
                        Box(Modifier.size(34.dp).clip(RoundedCornerShape(11.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
                            Icon(icons[i % icons.size], null, tint = P.accent, modifier = Modifier.size(18.dp))
                        }
                        Spacer(Modifier.height(10.dp))
                        Text(s, style = MaterialTheme.typography.bodyMedium, color = P.text, fontWeight = FontWeight.Medium, maxLines = 3, overflow = androidx.compose.ui.text.style.TextOverflow.Ellipsis)
                    }
                }
            }
            Spacer(Modifier.height(10.dp))
        }
        Spacer(Modifier.height(16.dp))
    }
}

@Composable
private fun UserBubble(m: ChatMsg) {
    Column(Modifier.fillMaxWidth(), horizontalAlignment = Alignment.End) {
        if (m.files.isNotEmpty()) {
            Row(horizontalArrangement = Arrangement.spacedBy(6.dp), modifier = Modifier.padding(bottom = 6.dp)) {
                m.files.take(4).forEach { f -> FileThumb(f, 84.dp) }
            }
        }
        Box(
            Modifier.widthIn(max = 300.dp)
                .clip(RoundedCornerShape(topStart = 20.dp, topEnd = 20.dp, bottomStart = 20.dp, bottomEnd = 6.dp))
                .background(Brush.linearGradient(listOf(P.hero, P.heroEnd)))
                .padding(horizontal = 15.dp, vertical = 11.dp),
        ) { Text(m.text, style = MaterialTheme.typography.bodyLarge, color = Color.White) }
    }
}

@OptIn(ExperimentalLayoutApi::class)
@Composable
private fun AssistantBubbleMsg(m: ChatMsg, isLast: Boolean, onCopy: () -> Unit, onRetry: () -> Unit, onAsk: (String) -> Unit) {
    Row(Modifier.fillMaxWidth(), verticalAlignment = Alignment.Top) {
        AssistantOrb(30.dp, false)
        Spacer(Modifier.width(8.dp))
        Column(Modifier.weight(1f)) {
            Box(
                Modifier.clip(RoundedCornerShape(topStart = 6.dp, topEnd = 20.dp, bottomStart = 20.dp, bottomEnd = 20.dp))
                    .background(if (m.error) P.danger.copy(alpha = 0.08f) else P.card)
                    .border(1.dp, if (m.error) P.danger.copy(alpha = 0.3f) else P.line, RoundedCornerShape(topStart = 6.dp, topEnd = 20.dp, bottomStart = 20.dp, bottomEnd = 20.dp))
                    .padding(horizontal = 15.dp, vertical = 12.dp),
            ) {
                SelectionContainer {
                    Text(formatReply(m.text), style = MaterialTheme.typography.bodyLarge.copy(lineHeight = 24.sp), color = if (m.error) P.danger else P.text)
                }
            }
            Row(Modifier.padding(top = 4.dp), verticalAlignment = Alignment.CenterVertically) {
                if (m.error) {
                    Row(
                        Modifier.clip(RoundedCornerShape(12.dp)).clickable { onRetry() }.padding(horizontal = 8.dp, vertical = 6.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Icon(Icons.Outlined.Refresh, null, tint = P.accent, modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(4.dp))
                        Text(S.retry, style = MaterialTheme.typography.labelLarge, color = P.accent)
                    }
                } else {
                    Box(Modifier.size(32.dp).clip(CircleShape).clickable { onCopy() }, contentAlignment = Alignment.Center) {
                        Icon(Icons.Outlined.ContentCopy, contentDescription = S.copy, tint = P.faint, modifier = Modifier.size(16.dp))
                    }
                }
            }
            if (isLast && !m.error && m.followUps.isNotEmpty()) {
                FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(top = 2.dp)) {
                    m.followUps.forEachIndexed { i, q ->
                        val appear = remember(m.id, i) { Animatable(0f) }
                        LaunchedEffect(m.id, i) { kotlinx.coroutines.delay(120L * i); appear.animateTo(1f, spring(dampingRatio = 0.65f)) }
                        Row(
                            Modifier.graphicsLayer { alpha = appear.value.coerceIn(0f, 1f); scaleX = 0.85f + 0.15f * appear.value; scaleY = 0.85f + 0.15f * appear.value }
                                .clip(RoundedCornerShape(18.dp)).background(P.accentSoft).clickable { onAsk(q) }
                                .padding(horizontal = 12.dp, vertical = 8.dp),
                            verticalAlignment = Alignment.CenterVertically,
                        ) {
                            Icon(Icons.Filled.AutoAwesome, null, tint = P.accent, modifier = Modifier.size(13.dp))
                            Spacer(Modifier.width(6.dp))
                            Text(q, style = MaterialTheme.typography.labelLarge, color = P.text)
                        }
                    }
                }
            }
        }
    }
}

@Composable
private fun TypingBubble() {
    val inf = rememberInfiniteTransition(label = "typing")
    val t = inf.animateFloat(0f, 1f, infiniteRepeatable(tween(1000, easing = LinearEasing)), label = "t")
    val accent = P.accent
    Row(verticalAlignment = Alignment.Top) {
        AssistantOrb(30.dp, true)
        Spacer(Modifier.width(8.dp))
        Box(
            Modifier.clip(RoundedCornerShape(topStart = 6.dp, topEnd = 20.dp, bottomStart = 20.dp, bottomEnd = 20.dp)).background(P.card)
                .border(1.dp, P.line, RoundedCornerShape(topStart = 6.dp, topEnd = 20.dp, bottomStart = 20.dp, bottomEnd = 20.dp))
                .padding(horizontal = 18.dp, vertical = 16.dp),
        ) {
            Canvas(Modifier.size(width = 40.dp, height = 10.dp)) {
                for (i in 0..2) {
                    val ph = ((t.value - i * 0.18f) % 1f + 1f) % 1f
                    val up = if (ph < 0.5f) kotlin.math.sin(ph * 2f * Math.PI.toFloat()) else 0f
                    drawCircle(accent.copy(alpha = 0.45f + 0.55f * up), radius = 3.6.dp.toPx(), center = Offset(size.width * (0.15f + 0.35f * i), size.height / 2f - up * 4.dp.toPx()))
                }
            }
        }
    }
}

@Composable
private fun FileThumb(f: ChatFile, size: androidx.compose.ui.unit.Dp) {
    val bmp = remember(f.path) {
        if (!f.isImage) null else try {
            val o = BitmapFactory.Options().apply { inSampleSize = 4 }
            BitmapFactory.decodeFile(f.path, o)?.asImageBitmap()
        } catch (_: Exception) { null }
    }
    if (bmp != null) {
        Image(bmp, null, contentScale = ContentScale.Crop, modifier = Modifier.size(size).clip(RoundedCornerShape(16.dp)).border(1.dp, P.line, RoundedCornerShape(16.dp)))
    } else {
        Row(
            Modifier.widthIn(max = 220.dp).clip(RoundedCornerShape(14.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(14.dp)).padding(horizontal = 12.dp, vertical = 10.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Icon(Icons.Outlined.Description, null, tint = P.accent, modifier = Modifier.size(20.dp))
            Spacer(Modifier.width(8.dp))
            Text(f.name, style = MaterialTheme.typography.labelLarge, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis)
        }
    }
}

@Composable
private fun PendingChip(f: ChatFile, onRemove: () -> Unit) {
    Box {
        FileThumb(f, 56.dp)
        Box(
            Modifier.align(Alignment.TopEnd).offset(x = 6.dp, y = (-6).dp).size(22.dp).clip(CircleShape).background(P.text).clickable { onRemove() },
            contentAlignment = Alignment.Center,
        ) { Icon(Icons.Filled.Close, null, tint = P.bg, modifier = Modifier.size(13.dp)) }
    }
}

@Composable
private fun RecentChatsSheet(onDismiss: () -> Unit, onOpen: (Long) -> Unit) {
    AppSheet(onDismiss = onDismiss) { ctl ->
        Column(Modifier.fillMaxWidth().padding(horizontal = 18.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(S.recentChats, style = MaterialTheme.typography.titleLarge, color = P.text, modifier = Modifier.weight(1f))
                Row(
                    Modifier.clip(RoundedCornerShape(16.dp)).background(P.accentSoft).clickable { ChatState.newChat(); onOpen(ChatState.currentId) }
                        .padding(horizontal = 12.dp, vertical = 8.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Icon(Icons.Filled.Add, null, tint = P.accent, modifier = Modifier.size(16.dp))
                    Spacer(Modifier.width(4.dp))
                    Text(S.newChat, style = MaterialTheme.typography.labelLarge, color = P.accent)
                }
            }
            Spacer(Modifier.height(12.dp))
            val list = ChatState.threads.filter { it.messages.isNotEmpty() }
            if (list.isEmpty()) {
                Text(S.noChats, style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.padding(vertical = 24.dp))
            }
        }
        val list = ChatState.threads.filter { it.messages.isNotEmpty() }
        LazyColumn(Modifier.fillMaxWidth().weight(1f), contentPadding = PaddingValues(horizontal = 14.dp, vertical = 4.dp)) {
            items(list, key = { it.id }) { t ->
                val sel = t.id == ChatState.currentId
                Row(
                    Modifier.animateItem().fillMaxWidth().padding(vertical = 3.dp).clip(RoundedCornerShape(16.dp))
                        .background(if (sel) P.accentSoft else Color.Transparent).clickable { onOpen(t.id) }
                        .padding(horizontal = 12.dp, vertical = 12.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Box(Modifier.size(38.dp).clip(RoundedCornerShape(12.dp)).background(if (sel) P.accent else P.card), contentAlignment = Alignment.Center) {
                        Icon(Icons.Filled.AutoAwesome, null, tint = if (sel) P.onAccent else P.accent, modifier = Modifier.size(18.dp))
                    }
                    Spacer(Modifier.width(12.dp))
                    Column(Modifier.weight(1f)) {
                        Text(t.title.ifBlank { S.newChat }, style = MaterialTheme.typography.bodyLarge, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis, fontWeight = if (sel) FontWeight.SemiBold else FontWeight.Normal)
                        val d = Instant.ofEpochMilli(t.updated).atZone(ZoneId.systemDefault())
                        Text(dateShort(d.toLocalDate()) + " · " + clock(d.toLocalTime()), style = MaterialTheme.typography.labelMedium, color = P.muted)
                    }
                    Box(Modifier.size(36.dp).clip(CircleShape).clickable { ChatState.delete(t.id) }, contentAlignment = Alignment.Center) {
                        Icon(Icons.Outlined.DeleteOutline, null, tint = P.faint, modifier = Modifier.size(19.dp))
                    }
                }
            }
        }
    }
}

/**
 * Floating bubble for a minimised assistant. Spins while an answer is being written, shows a dot
 * when one has arrived. Drag it anywhere; it snaps to the nearest side. Tap to reopen.
 */
@Composable
fun AssistantFloating(visible: Boolean, onOpen: () -> Unit) {
    val show by animateFloatAsState(if (visible) 1f else 0f, spring(dampingRatio = 0.55f, stiffness = 380f), label = "bubble")
    if (show <= 0.01f && !visible) return
    val density = LocalDensity.current
    val busy = ChatState.busyId != 0L
    val unread = ChatState.unread
    val inf = rememberInfiniteTransition(label = "bob")
    val ping = inf.animateFloat(0f, 1f, infiniteRepeatable(tween(1400, easing = LinearEasing)), label = "ping")
    BoxWithConstraints(Modifier.fillMaxSize()) {
        val wPx = with(density) { maxWidth.toPx() }
        val hPx = with(density) { maxHeight.toPx() }
        val sizePx = with(density) { 60.dp.toPx() }
        val margin = with(density) { 14.dp.toPx() }
        val x = remember { Animatable(wPx - sizePx - margin) }
        val y = remember { Animatable(hPx - sizePx - with(density) { 190.dp.toPx() }) }
        val scope = rememberCoroutineScope()
        Box(
            Modifier
                .offset { IntOffset(x.value.roundToInt(), y.value.roundToInt()) }
                .size(60.dp)
                .graphicsLayer { scaleX = show; scaleY = show; alpha = show.coerceIn(0f, 1f) }
                .pointerInput(Unit) {
                    detectDragGestures(
                        onDrag = { ch, d -> ch.consume(); scope.launch { x.snapTo(x.value + d.x); y.snapTo((y.value + d.y).coerceIn(margin * 4, hPx - sizePx - margin)) } },
                        onDragEnd = {
                            scope.launch {
                                val toX = if (x.value + sizePx / 2 < wPx / 2) margin else wPx - sizePx - margin
                                x.animateTo(toX, spring(dampingRatio = 0.6f, stiffness = 300f))
                            }
                        },
                    )
                }
                .clickable(interactionSource = remember { MutableInteractionSource() }, indication = null) { ChatState.unread = false; onOpen() },
            contentAlignment = Alignment.Center,
        ) {
            val accent = P.accent
            Canvas(Modifier.fillMaxSize()) {
                if (unread) drawCircle(accent.copy(alpha = (1f - ping.value) * 0.5f), radius = size.minDimension / 2f * (1f + ping.value * 0.5f))
            }
            Box(Modifier.shadow(14.dp, CircleShape, ambientColor = accent, spotColor = accent)) { AssistantOrb(60.dp, busy) }
            if (unread) Box(Modifier.align(Alignment.TopEnd).padding(4.dp).size(14.dp).clip(CircleShape).background(P.card).padding(2.dp).clip(CircleShape).background(P.danger))
        }
    }
}

/* ---------------------------------------------------------------- avatar */

enum class AvatarMood { IDLE, THINKING, HAPPY, LISTENING }

/** Extra faces the companion makes on its own (and when you touch or carry it). */
private enum class AvatarFace { NONE, WINK, LOVE, SURPRISED, EXCITED, SLEEPY }

/**
 * The companion, draggable: press and move it anywhere on the screen, it stays where you leave it
 * (remembered next time). While carried it looks surprised, and cheers when put down.
 */
@Composable
fun DraggableAvatar(mood: AvatarMood, level: Float, modifier: Modifier = Modifier) {
    val density = LocalDensity.current
    val conf = androidx.compose.ui.platform.LocalConfiguration.current
    var x by remember { mutableStateOf(with(density) { PlusPrefs.avatarX.dp.toPx() }) }
    var y by remember { mutableStateOf(with(density) { PlusPrefs.avatarY.dp.toPx() }) }
    var dragging by remember { mutableStateOf(false) }
    var dropped by remember { mutableIntStateOf(0) }
    val maxX = with(density) { (conf.screenWidthDp.dp - 96.dp).toPx() }
    val maxY = with(density) { (conf.screenHeightDp.dp - 260.dp).toPx() }
    Box(
        modifier.offset { IntOffset(x.toInt(), y.toInt()) }.pointerInput(Unit) {
            detectDragGestures(
                onDragStart = { dragging = true },
                onDragEnd = {
                    dragging = false; dropped++
                    PlusPrefs.updateAvatarPos(with(density) { x.toDp().value }, with(density) { y.toDp().value })
                },
                onDragCancel = { dragging = false },
            ) { change, d ->
                change.consume()
                // offsets are measured from the bottom-right corner, so they only go left (−x) and up (−y)
                x = (x + d.x).coerceIn(-maxX, 0f)
                y = (y + d.y).coerceIn(-maxY, 0f)
            }
        },
    ) { AssistantAvatar(mood, level, Modifier.size(78.dp), dragging = dragging, dropped = dropped) }
}

/**
 * Little companion (optional, Settings → AI). A soft robot-ish blob: it bobs, blinks, looks around,
 * stares up and shows "…" while thinking, cheers when an answer lands, opens its mouth with your voice,
 * and on its own makes faces: a wink, heart eyes, star-eyed excitement, surprise — and dozes off (zzz)
 * when left alone for a while. Tap it and it hops with a happy face.
 */
@Composable
fun AssistantAvatar(mood: AvatarMood, level: Float, modifier: Modifier = Modifier, dragging: Boolean = false, dropped: Int = 0) {
    val inf = rememberInfiniteTransition(label = "avatar")
    val t = inf.animateFloat(0f, 1f, infiniteRepeatable(tween(4200, easing = LinearEasing)), label = "t")
    val fast = inf.animateFloat(0f, 1f, infiniteRepeatable(tween(900, easing = LinearEasing)), label = "fast")
    val hop = remember { Animatable(0f) }
    val scope = rememberCoroutineScope()
    var face by remember { mutableStateOf(AvatarFace.NONE) }
    var touched by remember { mutableLongStateOf(System.currentTimeMillis()) }
    suspend fun bounce() { hop.animateTo(1f, tween(150)); hop.animateTo(0f, spring(dampingRatio = 0.35f, stiffness = 260f)) }
    LaunchedEffect(mood) {
        if (mood == AvatarMood.HAPPY) bounce()
        if (mood != AvatarMood.IDLE) { face = AvatarFace.NONE; return@LaunchedEffect }
        // on its own: a face every few seconds, or a nap after 40 s without a touch
        while (true) {
            kotlinx.coroutines.delay((5000L..9000L).random())
            if (System.currentTimeMillis() - touched > 40_000) { face = AvatarFace.SLEEPY; continue }
            if (face == AvatarFace.SLEEPY) continue
            face = listOf(AvatarFace.WINK, AvatarFace.LOVE, AvatarFace.SURPRISED, AvatarFace.EXCITED).random()
            if (face == AvatarFace.EXCITED) { bounce(); bounce() }
            kotlinx.coroutines.delay(1900)
            face = AvatarFace.NONE
        }
    }
    LaunchedEffect(dragging) { if (dragging) { touched = System.currentTimeMillis(); face = AvatarFace.SURPRISED } }
    LaunchedEffect(dropped) { if (dropped > 0) { face = AvatarFace.EXCITED; bounce(); kotlinx.coroutines.delay(1400); face = AvatarFace.NONE } }
    val lvl by animateFloatAsState(level, tween(90), label = "lvl")
    val hero = P.hero
    val heroEnd = P.heroEnd
    val faceCol = Color.White.copy(alpha = 0.94f)
    val ink = Color(0xFF1C2140)
    val cheek = Color(0xFFFF8FA3)
    val heartCol = Color(0xFFE5395E)
    val starCol = Color(0xFFF2B01E)
    val glow = P.accent2
    Canvas(
        modifier.pointerInput(Unit) {
            detectTapGestures {
                touched = System.currentTimeMillis()
                face = listOf(AvatarFace.EXCITED, AvatarFace.LOVE, AvatarFace.WINK).random()
                scope.launch { bounce(); kotlinx.coroutines.delay(1500); if (!dragging) face = AvatarFace.NONE }
            }
        },
    ) {
        val w = size.width
        val h = size.height
        val pi2 = (2 * Math.PI).toFloat()
        val ph = t.value * pi2
        val f = if (mood == AvatarMood.IDLE) face else AvatarFace.NONE
        val sleepy = f == AvatarFace.SLEEPY
        val bob = (if (sleepy) kotlin.math.sin(ph) * h * 0.012f else kotlin.math.sin(ph * 2) * h * 0.025f) - hop.value * h * 0.16f
        val squash = 1f + hop.value * 0.06f
        val tilt = if (dragging) kotlin.math.sin(fast.value * pi2) * 6f else 0f
        rotate(tilt, Offset(w / 2f, h / 2f)) {
            drawOval(Color.Black.copy(alpha = 0.10f - hop.value * 0.05f), topLeft = Offset(w * 0.24f, h * 0.88f), size = Size(w * 0.52f, h * 0.07f))
            val bw = w * 0.66f * squash
            val bh = h * 0.56f / squash
            val left = (w - bw) / 2f
            val top = h * 0.24f + bob
            val sway = (if (sleepy) 0.3f else 1f) * kotlin.math.sin(ph * 3) * w * 0.05f
            val tip = Offset(w / 2f + sway, top - h * 0.15f)
            drawLine(heroEnd, Offset(w / 2f, top + 2f), tip, strokeWidth = w * 0.035f, cap = StrokeCap.Round)
            val pulse = when {
                mood == AvatarMood.THINKING -> 0.5f + 0.5f * kotlin.math.sin(fast.value * pi2)
                mood == AvatarMood.LISTENING -> 0.3f + lvl
                f == AvatarFace.EXCITED || f == AvatarFace.SURPRISED -> 0.6f + 0.4f * kotlin.math.sin(fast.value * pi2)
                sleepy -> 0.05f
                else -> 0.25f
            }.coerceIn(0f, 1f)
            drawCircle((if (f == AvatarFace.LOVE) heartCol else glow).copy(alpha = 0.25f + 0.35f * pulse), radius = w * (0.06f + 0.05f * pulse), center = tip)
            drawCircle(if (f == AvatarFace.LOVE) heartCol else glow, radius = w * 0.045f, center = tip)
            drawRoundRect(
                Brush.linearGradient(listOf(hero, heroEnd), start = Offset(left, top), end = Offset(left + bw, top + bh)),
                topLeft = Offset(left, top), size = Size(bw, bh), cornerRadius = androidx.compose.ui.geometry.CornerRadius(bw * 0.38f),
            )
            drawCircle(Color.White.copy(alpha = 0.16f), radius = bw * 0.22f, center = Offset(left + bw * 0.28f, top + bh * 0.26f))
            val fw = bw * 0.74f
            val fh = bh * 0.58f
            val fl = left + (bw - fw) / 2f
            val ft = top + bh * 0.2f
            drawRoundRect(faceCol, topLeft = Offset(fl, ft), size = Size(fw, fh), cornerRadius = androidx.compose.ui.geometry.CornerRadius(fh * 0.45f))
            // eyes
            val look = when {
                mood == AvatarMood.THINKING -> Offset(fw * 0.06f + kotlin.math.sin(fast.value * pi2) * fw * 0.02f, -fh * 0.12f)
                mood == AvatarMood.LISTENING || f != AvatarFace.NONE -> Offset(0f, 0f)
                else -> Offset(kotlin.math.sin(ph) * fw * 0.07f, kotlin.math.cos(ph * 0.5f) * fh * 0.05f)
            }
            val blinkPhase = (t.value * 3f) % 1f
            val blink = if (mood != AvatarMood.HAPPY && f == AvatarFace.NONE && blinkPhase > 0.94f) 0.12f else 1f
            val eyeR = fw * when { mood == AvatarMood.LISTENING -> 0.11f; f == AvatarFace.SURPRISED -> 0.12f; else -> 0.09f }
            val ey = ft + fh * 0.44f
            listOf(fl + fw * 0.32f, fl + fw * 0.68f).forEachIndexed { idx, ex ->
                val c = Offset(ex, ey) + look
                val arcEye = { drawArc(ink, 200f, 140f, false, topLeft = Offset(c.x - eyeR, c.y - eyeR * 0.4f), size = Size(eyeR * 2, eyeR * 1.6f), style = Stroke(fw * 0.045f, cap = StrokeCap.Round)) }
                when {
                    mood == AvatarMood.HAPPY -> arcEye()
                    f == AvatarFace.WINK && idx == 1 -> arcEye()
                    f == AvatarFace.LOVE -> { val s2 = eyeR * (1.15f + 0.12f * kotlin.math.sin(fast.value * pi2)); drawPath(heartPath(c, s2), heartCol) }
                    f == AvatarFace.EXCITED -> drawPath(starPath(c, eyeR * 1.35f, ph * 0.4f), starCol)
                    sleepy -> drawArc(ink, 20f, 140f, false, topLeft = Offset(c.x - eyeR, c.y - eyeR * 0.9f), size = Size(eyeR * 2, eyeR * 1.4f), style = Stroke(fw * 0.04f, cap = StrokeCap.Round))
                    else -> {
                        drawOval(ink, topLeft = Offset(c.x - eyeR, c.y - eyeR * blink), size = Size(eyeR * 2, eyeR * 2 * blink))
                        if (blink > 0.5f) drawCircle(Color.White, radius = eyeR * 0.32f, center = Offset(c.x + eyeR * 0.35f, c.y - eyeR * 0.35f))
                    }
                }
            }
            val warm = mood == AvatarMood.HAPPY || f == AvatarFace.LOVE || f == AvatarFace.EXCITED || f == AvatarFace.WINK
            drawCircle(cheek.copy(alpha = if (warm) 0.7f else 0.35f), radius = fw * 0.07f, center = Offset(fl + fw * 0.17f, ey + fh * 0.2f))
            drawCircle(cheek.copy(alpha = if (warm) 0.7f else 0.35f), radius = fw * 0.07f, center = Offset(fl + fw * 0.83f, ey + fh * 0.2f))
            // mouth
            val mx = fl + fw / 2f
            val my = ft + fh * 0.74f
            when {
                mood == AvatarMood.HAPPY || f == AvatarFace.LOVE || f == AvatarFace.WINK -> drawArc(ink, 10f, 160f, true, topLeft = Offset(mx - fw * 0.13f, my - fh * 0.12f), size = Size(fw * 0.26f, fh * 0.22f))
                f == AvatarFace.EXCITED -> {
                    drawArc(ink, 0f, 180f, true, topLeft = Offset(mx - fw * 0.16f, my - fh * 0.16f), size = Size(fw * 0.32f, fh * 0.3f))
                    drawArc(cheek, 20f, 140f, true, topLeft = Offset(mx - fw * 0.08f, my - fh * 0.0f), size = Size(fw * 0.16f, fh * 0.12f))
                }
                f == AvatarFace.SURPRISED -> drawOval(ink, topLeft = Offset(mx - fw * 0.05f, my - fh * 0.08f), size = Size(fw * 0.1f, fh * 0.16f))
                sleepy -> drawLine(ink, Offset(mx - fw * 0.05f, my), Offset(mx + fw * 0.05f, my), strokeWidth = fw * 0.035f, cap = StrokeCap.Round)
                mood == AvatarMood.THINKING -> drawCircle(ink, radius = fw * 0.035f, center = Offset(mx + fw * 0.08f, my))
                mood == AvatarMood.LISTENING -> {
                    val o = fh * (0.04f + 0.16f * lvl)
                    drawOval(ink, topLeft = Offset(mx - fw * 0.06f, my - o / 2f), size = Size(fw * 0.12f, o))
                }
                else -> drawArc(ink, 20f, 140f, false, topLeft = Offset(mx - fw * 0.09f, my - fh * 0.1f), size = Size(fw * 0.18f, fh * 0.14f), style = Stroke(fw * 0.04f, cap = StrokeCap.Round))
            }
            // around the head
            when {
                mood == AvatarMood.THINKING -> for (i in 0..2) {
                    val k = ((fast.value - i * 0.2f) % 1f + 1f) % 1f
                    val r = w * (0.025f + 0.01f * i) * (0.7f + 0.3f * kotlin.math.sin(k * pi2))
                    drawCircle(heroEnd.copy(alpha = 0.5f + 0.5f * k), radius = r, center = Offset(left + bw + w * (0.02f + i * 0.07f), top - h * (0.02f + i * 0.06f)))
                }
                f == AvatarFace.LOVE -> for (i in 0..1) {
                    val k = ((fast.value + i * 0.5f) % 1f)
                    drawPath(heartPath(Offset(left + bw * (0.85f + i * 0.2f), top - h * (0.02f + k * 0.18f)), w * 0.04f * (1f - k * 0.3f)), heartCol.copy(alpha = 1f - k))
                }
                f == AvatarFace.EXCITED -> for (i in 0..2) {
                    val k = ((fast.value + i * 0.33f) % 1f)
                    val ang = i * 2.1f + ph
                    val c = Offset(w / 2f + kotlin.math.cos(ang) * bw * 0.72f, top + bh * 0.4f + kotlin.math.sin(ang) * bh * 0.65f)
                    drawPath(starPath(c, w * 0.035f * (0.6f + 0.4f * kotlin.math.sin(k * pi2)), 0f), starCol.copy(alpha = 0.9f))
                }
                sleepy -> for (i in 0..2) {
                    val k = ((t.value * 2f + i * 0.33f) % 1f)
                    val zs = w * (0.035f + 0.015f * i)
                    val zx = left + bw + w * 0.02f + i * w * 0.06f
                    val zy = top - h * (0.0f + i * 0.08f) - k * h * 0.05f
                    val zp = androidx.compose.ui.graphics.Path().apply { moveTo(zx, zy); lineTo(zx + zs, zy); lineTo(zx, zy + zs); lineTo(zx + zs, zy + zs) }
                    drawPath(zp, heroEnd.copy(alpha = 1f - k * 0.6f), style = Stroke(w * 0.018f, cap = StrokeCap.Round))
                }
                f == AvatarFace.SURPRISED -> {
                    drawLine(heroEnd, Offset(left + bw + w * 0.04f, top - h * 0.06f), Offset(left + bw + w * 0.04f, top + h * 0.03f), strokeWidth = w * 0.03f, cap = StrokeCap.Round)
                    drawCircle(heroEnd, radius = w * 0.017f, center = Offset(left + bw + w * 0.04f, top + h * 0.075f))
                }
            }
        }
    }
}

private fun heartPath(c: Offset, s: Float) = androidx.compose.ui.graphics.Path().apply {
    moveTo(c.x, c.y + s * 0.75f)
    cubicTo(c.x - s * 1.25f, c.y - s * 0.05f, c.x - s * 0.7f, c.y - s * 1.05f, c.x, c.y - s * 0.4f)
    cubicTo(c.x + s * 0.7f, c.y - s * 1.05f, c.x + s * 1.25f, c.y - s * 0.05f, c.x, c.y + s * 0.75f)
    close()
}

private fun starPath(c: Offset, r: Float, rot: Float) = androidx.compose.ui.graphics.Path().apply {
    for (i in 0 until 10) {
        val rr = if (i % 2 == 0) r else r * 0.45f
        val a = rot + (Math.PI / 5 * i - Math.PI / 2).toFloat()
        val p = Offset(c.x + kotlin.math.cos(a) * rr, c.y + kotlin.math.sin(a) * rr)
        if (i == 0) moveTo(p.x, p.y) else lineTo(p.x, p.y)
    }
    close()
}
