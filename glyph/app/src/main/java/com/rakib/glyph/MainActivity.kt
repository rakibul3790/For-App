package com.rakib.glyph

import android.annotation.SuppressLint
import android.app.Activity
import android.content.ActivityNotFoundException
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.graphics.Color
import android.graphics.drawable.ColorDrawable
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.DocumentsContract
import android.provider.OpenableColumns
import android.webkit.MimeTypeMap
import android.webkit.JavascriptInterface
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebResourceResponse
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import androidx.core.content.FileProvider
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import androidx.webkit.WebViewAssetLoader
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.io.File
import java.io.IOException
import java.nio.ByteBuffer
import java.nio.charset.CharacterCodingException
import java.nio.charset.Charset
import java.nio.charset.CodingErrorAction
import java.util.concurrent.CountDownLatch
import java.util.concurrent.TimeUnit

class MainActivity : Activity() {

    companion object {
        private const val MAX_BYTES = 12 * 1024 * 1024
        private const val REQ_PICK = 41
        private const val REQ_SAVE = 42
        private const val REQ_TREE = 43
        private const val HOST = "appassets.androidplatform.net"
    }

    private lateinit var root: FrameLayout
    private lateinit var web: WebView
    private lateinit var store: RecentStore
    private lateinit var folderStore: FolderStore

    @Volatile private var pageReady = false
    @Volatile private var pending: String? = null
    private var pendingSaveText: String? = null

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        store = RecentStore(this)
        folderStore = FolderStore(this)

        WindowCompat.setDecorFitsSystemWindows(window, false)
        if (Build.VERSION.SDK_INT >= 29) {
            window.isNavigationBarContrastEnforced = false
            window.isStatusBarContrastEnforced = false
        }

        root = FrameLayout(this)
        root.setBackgroundColor(Color.parseColor("#141311"))
        web = WebView(this)
        web.setBackgroundColor(Color.TRANSPARENT)
        root.addView(web, FrameLayout.LayoutParams(-1, -1))
        ViewCompat.setOnApplyWindowInsetsListener(root) { v, insets ->
            val b = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.ime() or WindowInsetsCompat.Type.displayCutout())
            v.setPadding(b.left, b.top, b.right, b.bottom)
            WindowInsetsCompat.CONSUMED
        }
        setContentView(root)

        val loader = WebViewAssetLoader.Builder()
            .setDomain(HOST)
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(this))
            .build()

        with(web.settings) {
            javaScriptEnabled = true
            domStorageEnabled = true
            allowFileAccess = false
            allowContentAccess = false
            textZoom = 100
            builtInZoomControls = false
            displayZoomControls = false
            mediaPlaybackRequiresUserGesture = false
        }
        web.isVerticalScrollBarEnabled = false
        web.isHorizontalScrollBarEnabled = false
        web.overScrollMode = WebView.OVER_SCROLL_NEVER
        web.addJavascriptInterface(Bridge(), "Native")
        web.webChromeClient = WebChromeClient()
        web.webViewClient = object : WebViewClient() {
            override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest): WebResourceResponse? =
                loader.shouldInterceptRequest(request.url)

            override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                if (request.url.host == HOST) return false
                if (!request.isForMainFrame) return false
                openExternal(request.url.toString())
                return true
            }
        }

        if (savedInstanceState == null) handleIntent(intent)
        web.loadUrl("https://$HOST/assets/index.html")
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        handleIntent(intent)
    }

    @Deprecated("Back is routed through the web UI first")
    override fun onBackPressed() {
        if (!pageReady) {
            @Suppress("DEPRECATION")
            super.onBackPressed()
            return
        }
        web.evaluateJavascript("(window.App && App.back) ? App.back() : false") { r ->
            if (r != "true") finish()
        }
    }

    override fun onDestroy() {
        web.destroy()
        super.onDestroy()
    }

    // ---------------------------------------------------------------- intents

    @Suppress("DEPRECATION")
    private fun handleIntent(intent: Intent?) {
        intent ?: return
        when (intent.action) {
            Intent.ACTION_VIEW, Intent.ACTION_EDIT -> intent.data?.let { loadUri(it, true) }
            Intent.ACTION_SEND -> {
                val stream: Uri? = if (Build.VERSION.SDK_INT >= 33)
                    intent.getParcelableExtra(Intent.EXTRA_STREAM, Uri::class.java)
                else intent.getParcelableExtra(Intent.EXTRA_STREAM)
                if (stream != null) {
                    loadUri(stream, true)
                } else {
                    val text = intent.getStringExtra(Intent.EXTRA_TEXT) ?: intent.getCharSequenceExtra(Intent.EXTRA_TEXT)?.toString()
                    if (!text.isNullOrEmpty()) {
                        val title = intent.getStringExtra(Intent.EXTRA_SUBJECT)?.takeIf { it.isNotBlank() } ?: "shared-snippet.txt"
                        loadText(title, text, "shared")
                    }
                }
            }
        }
    }

    private fun loadUri(uri: Uri, external: Boolean) {
        Thread {
            val json = try {
                readUri(uri, external)
            } catch (e: SecurityException) {
                errorJson("Glyph wasn't given permission to read this file. Try opening it again from the app that has it.")
            } catch (e: Exception) {
                errorJson("Couldn't open this file: ${e.message ?: e.javaClass.simpleName}")
            }
            deliver(json)
        }.start()
    }

    private fun loadText(name: String, text: String, source: String) {
        Thread {
            val meta = JSONObject()
                .put("name", name)
                .put("size", text.toByteArray().size)
                .put("mime", "text/plain")
                .put("encoding", "UTF-8")
                .put("truncated", false)
                .put("binary", false)
                .put("source", source)
            val entry = store.add(meta, text)
            deliver(JSONObject().put("ok", true).put("external", true).put("entry", entry).put("text", text).toString())
        }.start()
    }

    private fun readUri(uri: Uri, external: Boolean): String {
        var name: String? = null
        var declaredSize = -1L
        try {
            contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE), null, null, null)?.use { c ->
                if (c.moveToFirst()) {
                    val ni = c.getColumnIndex(OpenableColumns.DISPLAY_NAME)
                    val si = c.getColumnIndex(OpenableColumns.SIZE)
                    if (ni >= 0 && !c.isNull(ni)) name = c.getString(ni)
                    if (si >= 0 && !c.isNull(si)) declaredSize = c.getLong(si)
                }
            }
        } catch (_: Exception) { }
        if (name.isNullOrBlank()) name = Uri.decode(uri.lastPathSegment ?: "untitled").substringAfterLast('/')

        val out = ByteArrayOutputStream()
        var total = 0
        var truncated = false
        val input = contentResolver.openInputStream(uri) ?: throw IllegalStateException("the file is empty or unavailable")
        input.use { s ->
            val chunk = ByteArray(64 * 1024)
            while (true) {
                val n = s.read(chunk)
                if (n < 0) break
                if (total + n > MAX_BYTES) {
                    out.write(chunk, 0, MAX_BYTES - total)
                    total = MAX_BYTES
                    truncated = true
                    break
                }
                out.write(chunk, 0, n)
                total += n
            }
        }
        val bytes = out.toByteArray()
        val (text, enc) = decode(bytes, truncated)
        val binary = looksBinary(bytes, enc)

        val meta = JSONObject()
            .put("name", name)
            .put("size", if (declaredSize > 0 && truncated) declaredSize else total.toLong())
            .put("mime", contentResolver.getType(uri) ?: "")
            .put("encoding", enc)
            .put("truncated", truncated)
            .put("binary", binary)
            .put("source", uri.authority ?: uri.scheme ?: "")
            .put("uri", uri.toString())
            .put("writable", canWrite(uri))
        val entry = if (binary) meta.put("id", "") else store.add(meta, text)
        return JSONObject().put("ok", true).put("external", external).put("entry", entry).put("text", text).toString()
    }

    private fun decode(b: ByteArray, truncated: Boolean): Pair<String, String> {
        val n = b.size
        if (n >= 3 && b[0] == 0xEF.toByte() && b[1] == 0xBB.toByte() && b[2] == 0xBF.toByte())
            return String(b, 3, n - 3, Charsets.UTF_8) to "UTF-8 (BOM)"
        if (n >= 2 && b[0] == 0xFF.toByte() && b[1] == 0xFE.toByte())
            return String(b, 2, n - 2, Charsets.UTF_16LE) to "UTF-16 LE"
        if (n >= 2 && b[0] == 0xFE.toByte() && b[1] == 0xFF.toByte())
            return String(b, 2, n - 2, Charsets.UTF_16BE) to "UTF-16 BE"
        val action = if (truncated) CodingErrorAction.REPLACE else CodingErrorAction.REPORT
        return try {
            val dec = Charsets.UTF_8.newDecoder().onMalformedInput(action).onUnmappableCharacter(action)
            dec.decode(ByteBuffer.wrap(b)).toString() to "UTF-8"
        } catch (e: CharacterCodingException) {
            String(b, Charset.forName("windows-1252")) to "Windows-1252"
        }
    }

    private fun looksBinary(b: ByteArray, enc: String): Boolean {
        if (enc.startsWith("UTF-16")) return false
        val lim = minOf(b.size, 8000)
        var zeros = 0
        var ctrl = 0
        for (i in 0 until lim) {
            val v = b[i].toInt() and 0xFF
            if (v == 0) zeros++
            else if (v < 8 || (v in 14..31 && v != 27)) ctrl++
        }
        return zeros > 0 || (lim > 0 && ctrl * 10 > lim)
    }

    private fun canWrite(uri: Uri): Boolean {
        if (uri.scheme == "file") return File(uri.path ?: return false).canWrite()
        return try {
            checkCallingOrSelfUriPermission(uri, Intent.FLAG_GRANT_WRITE_URI_PERMISSION) == PackageManager.PERMISSION_GRANTED
        } catch (_: Exception) { false }
    }

    private fun writeTo(uri: Uri, text: String) {
        val bytes = text.toByteArray(Charsets.UTF_8)
        val os = try { contentResolver.openOutputStream(uri, "wt") } catch (_: Exception) { null }
            ?: contentResolver.openOutputStream(uri, "rwt")
            ?: throw IOException("the file can't be written")
        os.use { it.write(bytes) }
    }

    private fun displayName(uri: Uri): String? = try {
        contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use { c ->
            if (c.moveToFirst() && !c.isNull(0)) c.getString(0) else null
        }
    } catch (_: Exception) { null }

    private fun callJs(fn: String, json: String) {
        runOnUiThread { web.evaluateJavascript("window.App && App.$fn(${JSONObject.quote(json)})", null) }
    }

    private fun errorJson(msg: String) = JSONObject().put("ok", false).put("error", msg).toString()

    private fun deliver(json: String) {
        pending = json
        runOnUiThread {
            if (pageReady) web.evaluateJavascript("window.App && App.onNativeFile()", null)
        }
    }

    private fun openExternal(url: String) {
        try {
            startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url)).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
        } catch (_: ActivityNotFoundException) {
            Toast.makeText(this, "No app can open this link", Toast.LENGTH_SHORT).show()
        }
    }

    @Deprecated("Plain Activity result API keeps the app dependency-free")
    override fun onActivityResult(requestCode: Int, resultCode: Int, data: Intent?) {
        @Suppress("DEPRECATION")
        super.onActivityResult(requestCode, resultCode, data)
        if (resultCode != RESULT_OK) { pendingSaveText = null; return }
        val uri = data?.data ?: return
        when (requestCode) {
            REQ_PICK -> {
                try {
                    contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION)
                } catch (_: Exception) {
                    try { contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION) } catch (_: Exception) { }
                }
                loadUri(uri, false)
            }
            REQ_TREE -> {
                try {
                    contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION)
                } catch (_: Exception) { }
                Thread {
                    val fromProvider: String? = try {
                        displayName(DocumentsContract.buildDocumentUriUsingTree(uri, DocumentsContract.getTreeDocumentId(uri)))
                    } catch (_: Exception) { null }
                    val name = fromProvider ?: (uri.lastPathSegment?.substringAfterLast(':')?.substringAfterLast('/') ?: "Folder")
                    val entry = folderStore.add(uri.toString(), name)
                    callJs("onFolderPicked", entry.toString())
                }.start()
            }
            REQ_SAVE -> {
                val text = pendingSaveText ?: return
                pendingSaveText = null
                Thread {
                    val res = try {
                        writeTo(uri, text)
                        try {
                            contentResolver.takePersistableUriPermission(uri, Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION)
                        } catch (_: Exception) { }
                        val name = displayName(uri) ?: "untitled.txt"
                        val meta = JSONObject()
                            .put("name", name)
                            .put("size", text.toByteArray().size)
                            .put("mime", contentResolver.getType(uri) ?: "")
                            .put("encoding", "UTF-8")
                            .put("truncated", false)
                            .put("binary", false)
                            .put("source", uri.authority ?: "")
                            .put("uri", uri.toString())
                            .put("writable", true)
                        JSONObject().put("ok", true).put("entry", store.add(meta, text))
                    } catch (e: Exception) {
                        JSONObject().put("ok", false).put("error", "Couldn't save: ${e.message ?: "unknown error"}")
                    }
                    callJs("onSavedAs", res.toString())
                }.start()
            }
        }
    }

    // ---------------------------------------------------------------- JS bridge

    inner class Bridge {
        @JavascriptInterface
        fun ready() {
            pageReady = true
        }

        @JavascriptInterface
        fun takePending(): String {
            val p = pending ?: ""
            pending = null
            return p
        }

        @JavascriptInterface
        fun recents(): String = store.list().toString()

        @JavascriptInterface
        fun openRecent(id: String): String {
            // Prefer the real file (it may have changed); fall back to our stored copy.
            val meta = store.get(id)
            val u = meta?.optString("uri").orEmpty()
            if (u.isNotEmpty()) {
                try { return readUri(Uri.parse(u), false) } catch (_: Exception) { }
            }
            return openStored(id)
        }

        private fun openStored(id: String): String =
            store.open(id)?.let { JSONObject().put("ok", true).put("entry", JSONObject(it.toString()).apply { remove("text") }).put("text", it.getString("text")).toString() }
                ?: errorJson("That file is no longer stored. Open it again from its original place.")

        @JavascriptInterface
        fun removeRecent(id: String) = store.remove(id)

        @JavascriptInterface
        fun clearRecents() = store.clear()

        @JavascriptInterface
        fun keepText(name: String, text: String): String {
            val meta = JSONObject()
                .put("name", name)
                .put("size", text.toByteArray().size)
                .put("mime", "text/plain")
                .put("encoding", "UTF-8")
                .put("truncated", false)
                .put("binary", false)
                .put("source", "clipboard")
            return store.add(meta, text).toString()
        }

        @JavascriptInterface
        fun pickFile() {
            runOnUiThread {
                val i = Intent(Intent.ACTION_OPEN_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("*/*")
                    .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION or Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION)
                try {
                    @Suppress("DEPRECATION")
                    startActivityForResult(i, REQ_PICK)
                } catch (_: ActivityNotFoundException) {
                    Toast.makeText(this@MainActivity, "No file picker found", Toast.LENGTH_SHORT).show()
                }
            }
        }

        @JavascriptInterface
        fun saveAs(name: String, text: String) {
            runOnUiThread {
                pendingSaveText = text
                val i = Intent(Intent.ACTION_CREATE_DOCUMENT)
                    .addCategory(Intent.CATEGORY_OPENABLE)
                    .setType("text/plain")
                    .putExtra(Intent.EXTRA_TITLE, name)
                try {
                    @Suppress("DEPRECATION")
                    startActivityForResult(i, REQ_SAVE)
                } catch (_: ActivityNotFoundException) {
                    pendingSaveText = null
                }
            }
        }

        @JavascriptInterface
        fun copy(text: String) {
            runOnUiThread {
                val cm = getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
                cm.setPrimaryClip(ClipData.newPlainText("code", text))
                if (Build.VERSION.SDK_INT < 33) Toast.makeText(this@MainActivity, "Copied", Toast.LENGTH_SHORT).show()
            }
        }

        @JavascriptInterface
        fun clipboard(): String {
            var result = ""
            val latch = CountDownLatch(1)
            runOnUiThread {
                try {
                    val cm = getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
                    val clip = cm.primaryClip
                    if (clip != null && clip.itemCount > 0) result = clip.getItemAt(0).coerceToText(this@MainActivity)?.toString() ?: ""
                } catch (_: Exception) { }
                latch.countDown()
            }
            latch.await(2, TimeUnit.SECONDS)
            return result
        }

        @JavascriptInterface
        fun share(name: String, text: String) {
            runOnUiThread {
                try {
                    val dir = File(cacheDir, "share").apply { mkdirs() }
                    dir.listFiles()?.forEach { it.delete() }
                    val safe = name.replace(Regex("[\\\\/:*?\"<>|]"), "_").ifBlank { "code.txt" }
                    val f = File(dir, safe)
                    f.writeText(text)
                    val uri = FileProvider.getUriForFile(this@MainActivity, "$packageName.files", f)
                    val send = Intent(Intent.ACTION_SEND)
                        .setType("text/plain")
                        .putExtra(Intent.EXTRA_STREAM, uri)
                        .putExtra(Intent.EXTRA_SUBJECT, name)
                        .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
                    send.clipData = ClipData.newRawUri(name, uri)
                    startActivity(Intent.createChooser(send, "Share $name"))
                } catch (e: Exception) {
                    Toast.makeText(this@MainActivity, "Couldn't share: ${e.message}", Toast.LENGTH_SHORT).show()
                }
            }
        }

        @JavascriptInterface
        fun toast(msg: String) {
            runOnUiThread { Toast.makeText(this@MainActivity, msg, Toast.LENGTH_SHORT).show() }
        }

        @JavascriptInterface
        fun openUrl(url: String) {
            runOnUiThread { openExternal(url) }
        }

        @JavascriptInterface
        fun setBars(bg: String, lightIcons: Boolean) {
            runOnUiThread {
                try {
                    val c = Color.parseColor(bg)
                    root.setBackgroundColor(c)
                    window.setBackgroundDrawable(ColorDrawable(c))
                    val ctl = WindowCompat.getInsetsController(window, window.decorView)
                    ctl.isAppearanceLightStatusBars = lightIcons
                    ctl.isAppearanceLightNavigationBars = lightIcons
                } catch (_: Exception) { }
            }
        }

        // ------------------------------------------------ editing / saving

        /** Writes back to the original file. Returns "" on success or an error message. */
        @JavascriptInterface
        fun writeUri(uriStr: String, text: String, recentId: String): String = try {
            writeTo(Uri.parse(uriStr), text)
            store.updateText(recentId, text)
            ""
        } catch (e: SecurityException) {
            "no-permission"
        } catch (e: Exception) {
            e.message ?: "write failed"
        }

        @JavascriptInterface
        fun updateCopy(recentId: String, text: String) = store.updateText(recentId, text)

        @JavascriptInterface
        fun openUri(uriStr: String): String = try {
            readUri(Uri.parse(uriStr), false)
        } catch (e: SecurityException) {
            errorJson("No permission to read this file any more.")
        } catch (e: Exception) {
            errorJson("Couldn't open: ${e.message ?: e.javaClass.simpleName}")
        }

        // ------------------------------------------------ project folders

        @JavascriptInterface
        fun pickFolder() {
            runOnUiThread {
                val i = Intent(Intent.ACTION_OPEN_DOCUMENT_TREE)
                    .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION or Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION)
                try {
                    @Suppress("DEPRECATION")
                    startActivityForResult(i, REQ_TREE)
                } catch (_: ActivityNotFoundException) {
                    Toast.makeText(this@MainActivity, "No folder picker found", Toast.LENGTH_SHORT).show()
                }
            }
        }

        @JavascriptInterface
        fun folders(): String = folderStore.list().toString()

        @JavascriptInterface
        fun touchFolder(uri: String) = folderStore.touch(uri)

        @JavascriptInterface
        fun removeFolder(uri: String) {
            folderStore.remove(uri)
            try {
                contentResolver.releasePersistableUriPermission(Uri.parse(uri), Intent.FLAG_GRANT_READ_URI_PERMISSION or Intent.FLAG_GRANT_WRITE_URI_PERMISSION)
            } catch (_: Exception) { }
        }

        /** Lists one folder. docId "" means the folder the user picked. */
        @JavascriptInterface
        fun listDir(treeStr: String, docIdIn: String): String = try {
            val tree = Uri.parse(treeStr)
            val docId = docIdIn.ifEmpty { DocumentsContract.getTreeDocumentId(tree) }
            val children = DocumentsContract.buildChildDocumentsUriUsingTree(tree, docId)
            val out = JSONArray()
            contentResolver.query(
                children,
                arrayOf(
                    DocumentsContract.Document.COLUMN_DOCUMENT_ID,
                    DocumentsContract.Document.COLUMN_DISPLAY_NAME,
                    DocumentsContract.Document.COLUMN_MIME_TYPE,
                    DocumentsContract.Document.COLUMN_SIZE,
                    DocumentsContract.Document.COLUMN_LAST_MODIFIED
                ),
                null, null, null
            )?.use { c ->
                while (c.moveToNext()) {
                    val id = c.getString(0) ?: continue
                    val mime = if (c.isNull(2)) "" else c.getString(2)
                    out.put(
                        JSONObject()
                            .put("id", id)
                            .put("uri", DocumentsContract.buildDocumentUriUsingTree(tree, id).toString())
                            .put("name", if (c.isNull(1)) id else c.getString(1))
                            .put("mime", mime)
                            .put("size", if (c.isNull(3)) 0L else c.getLong(3))
                            .put("mtime", if (c.isNull(4)) 0L else c.getLong(4))
                            .put("dir", mime == DocumentsContract.Document.MIME_TYPE_DIR)
                    )
                }
            }
            JSONObject().put("ok", true).put("docId", docId).put("items", out).toString()
        } catch (e: SecurityException) {
            errorJson("Glyph lost access to this folder. Remove it and open it again.")
        } catch (e: Exception) {
            errorJson("Couldn't read the folder: ${e.message ?: e.javaClass.simpleName}")
        }

        @JavascriptInterface
        fun createDoc(treeStr: String, parentDocId: String, name: String, isDir: Boolean): String = try {
            val tree = Uri.parse(treeStr)
            val parentId = parentDocId.ifEmpty { DocumentsContract.getTreeDocumentId(tree) }
            val parent = DocumentsContract.buildDocumentUriUsingTree(tree, parentId)
            val mime = if (isDir) DocumentsContract.Document.MIME_TYPE_DIR
            else MimeTypeMap.getSingleton().getMimeTypeFromExtension(name.substringAfterLast('.', "").lowercase()) ?: "application/octet-stream"
            val created = DocumentsContract.createDocument(contentResolver, parent, mime, name)
                ?: throw IOException("the folder refused the new item")
            JSONObject().put("ok", true).put("uri", created.toString()).put("name", displayName(created) ?: name).toString()
        } catch (e: Exception) {
            errorJson("Couldn't create it: ${e.message ?: e.javaClass.simpleName}")
        }

        @JavascriptInterface
        fun renameDoc(uriStr: String, name: String): String = try {
            val res = DocumentsContract.renameDocument(contentResolver, Uri.parse(uriStr), name)
            JSONObject().put("ok", true).put("uri", (res ?: Uri.parse(uriStr)).toString()).toString()
        } catch (e: Exception) {
            errorJson("Couldn't rename: ${e.message ?: e.javaClass.simpleName}")
        }

        @JavascriptInterface
        fun deleteDoc(uriStr: String): String = try {
            if (DocumentsContract.deleteDocument(contentResolver, Uri.parse(uriStr))) JSONObject().put("ok", true).toString()
            else errorJson("Couldn't delete it")
        } catch (e: Exception) {
            errorJson("Couldn't delete: ${e.message ?: e.javaClass.simpleName}")
        }

        @JavascriptInterface
        fun version(): String = try {
            packageManager.getPackageInfo(packageName, 0).versionName ?: ""
        } catch (_: Exception) { "" }
    }
}
