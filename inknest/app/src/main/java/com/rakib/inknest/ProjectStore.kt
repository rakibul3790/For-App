package com.rakib.inknest

import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.graphics.Color
import android.util.Log
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream
import java.io.InputStream
import java.io.OutputStream
import java.util.concurrent.ExecutorService
import java.util.concurrent.Executors
import java.util.zip.ZipEntry
import java.util.zip.ZipInputStream
import java.util.zip.ZipOutputStream
import kotlin.math.max
import kotlin.math.min

/**
 * Projects live in app storage, one folder each:
 *   project.json, thumb.png, layers/<layer-id>/<tile-index>.png
 * Only changed tiles are rewritten on save. A ".inknest" file is this folder zipped.
 */
object ProjectStore {
    val io: ExecutorService = Executors.newSingleThreadExecutor()

    class Meta(
        val id: String, val dir: File, val name: String, val width: Int, val height: Int,
        val modified: Long, val folder: String, val trashed: Boolean, val layerCount: Int,
        /** True when project.json could not be read (showing the .bak, or nothing at all). */
        val damaged: Boolean = false
    )

    class Loaded(val doc: Document, val name: String, val folder: String, val created: Long)

    private class Write(val uid: String, val idx: Int, val bmp: Bitmap?, val mask: Boolean = false)

    fun root(ctx: Context): File = File(ctx.filesDir, "projects").also { it.mkdirs() }
    fun dir(ctx: Context, id: String) = File(root(ctx), id)
    fun newId(): String = "p" + java.util.UUID.randomUUID().toString().replace("-", "").take(20)

    /** Max canvas dimension accepted on load/import (matches the "size_invalid" limit). */
    const val MAX_DIM = 8192

    fun readMeta(dir: File): Meta? {
        val (j, fromBackup) = readProjectJson(dir)
            ?: return if (File(dir, "project.json").exists()) damagedMeta(dir) else null
        val w = j.optInt("width", -1); val h = j.optInt("height", -1)
        if (w !in 1..MAX_DIM || h !in 1..MAX_DIM) return damagedMeta(dir, j.optString("name", ""))
        return Meta(
            dir.name, dir, j.optString("name", "Untitled"), w, h,
            j.optLong("modified", dir.lastModified()), j.optString("folder", ""), j.optBoolean("trashed", false),
            j.optJSONArray("layers")?.length() ?: 0, fromBackup
        )
    }

    /** A placeholder Meta for a project whose project.json cannot be read: the
     *  gallery shows it as damaged instead of silently dropping it. */
    private fun damagedMeta(dir: File, name: String = ""): Meta = Meta(
        dir.name, dir, name.ifEmpty { "Damaged project" }, 0, 0,
        dir.lastModified(), "", false, 0, true
    )

    /** Reads project.json, falling back to project.json.bak when the main file is
     *  missing or corrupt. Returns the JSON + whether it came from the backup,
     *  or null when neither file can be read. */
    private fun readProjectJson(dir: File): Pair<JSONObject, Boolean>? {
        try { return JSONObject(File(dir, "project.json").readText()) to false } catch (e: Exception) {
            Log.w("InkNest", "project.json unreadable, trying .bak", e)
        }
        return try { JSONObject(File(dir, "project.json.bak").readText()) to true } catch (e: Exception) {
            Log.w("InkNest", "project.json.bak unreadable too", e); null
        }
    }

    /** True when a backup JSON exists that a damaged project can be restored from. */
    fun hasBackup(dir: File): Boolean = File(dir, "project.json.bak").exists()

    /** Restores project.json from project.json.bak (via a .tmp file, like a save). */
    fun restoreBackup(dir: File): Boolean = try {
        val bak = File(dir, "project.json.bak")
        if (!bak.exists()) false else {
            val tmp = File(dir, "project.json.tmp")
            tmp.writeText(bak.readText())
            moveFile(tmp, File(dir, "project.json"))
        }
    } catch (e: Exception) { Log.e("InkNest", "restore backup failed", e); false }

    fun list(ctx: Context): List<Meta> =
        root(ctx).listFiles()?.filter { it.isDirectory }?.mapNotNull { readMeta(it) }?.sortedByDescending { it.modified }
            ?: emptyList()

    private fun docJson(doc: Document, name: String, folder: String, created: Long): JSONObject {
        val j = JSONObject()
        j.put("format", "inknest"); j.put("version", 1)
        j.put("name", name); j.put("width", doc.width); j.put("height", doc.height)
        j.put("created", created); j.put("modified", System.currentTimeMillis())
        j.put("folder", folder); j.put("trashed", false)
        j.put("paper", JSONObject().apply {
            put("color", doc.paperColor); put("type", doc.paperType.name); put("visible", doc.paperVisible)
        })
        j.put("active", doc.activeIndex)
        // v8 step 3 — colouring-book mode: optional fields, defaulting to off for
        // old projects that were saved before this step existed.
        if (doc.colouringMode) {
            j.put("colouring", true)
            doc.lineArtUid?.let { j.put("lineArt", it) }
        }
        val arr = JSONArray()
        for (l in doc.layers) arr.put(JSONObject().apply {
            put("uid", l.uid); put("name", l.name); put("opacity", l.opacity.toDouble()); put("blend", l.blend.name)
            put("visible", l.visible); put("locked", l.locked); put("alphaLock", l.alphaLock)
            put("clipping", l.clipping); put("reference", l.reference)
            if (l.group.isNotEmpty()) put("group", l.group)
            // v8 step 4 — text layer data: optional, old files simply lack it.
            l.text?.let { t -> put("text", JSONObject().apply {
                put("text", t.text); put("font", t.font); put("size", t.size.toDouble()); put("color", t.color)
                put("bold", t.bold); put("italic", t.italic)
                put("x", t.x.toDouble()); put("y", t.y.toDouble()); put("rotation", t.rotation.toDouble())
            }) }
            // v8 step 10 — adjustment layer data: optional, old files simply lack it.
            l.adjustment?.let { a -> put("adj", JSONObject().apply {
                put("hue", a.hue.toDouble()); put("sat", a.saturation.toDouble())
                put("bri", a.brightness.toDouble()); put("con", a.contrast.toDouble())
                put("warm", a.warmth.toDouble()); put("invert", a.invert)
                put("gray", a.gray); put("enabled", a.enabled)
            }) }
            // v8 step 5 — layer mask: optional, old files simply lack it.
            // The mask tiles live in layers/<uid>/mask/<tile>.png.
            if (l.hasMask) {
                put("mask", true)
                put("maskVisible", l.maskVisible)
            }
        })
        j.put("layers", arr)
        val used = doc.layers.map { it.group }.toHashSet()
        val garr = JSONArray()
        for (g in doc.groups.values) if (g.uid in used) garr.put(JSONObject().apply {
            put("uid", g.uid); put("name", g.name); put("visible", g.visible); put("opacity", g.opacity.toDouble())
            put("blend", g.blend.name); put("collapsed", g.collapsed)
        })
        j.put("groups", garr)
        return j
    }

    private fun collect(doc: Document): List<Write> {
        val out = ArrayList<Write>()
        for (l in doc.layers) {
            for (i in l.dirty) {
                if (i !in l.tiles.indices) continue
                out.add(Write(l.uid, i, l.tiles[i]?.bitmap?.copy(Bitmap.Config.ARGB_8888, false)))
            }
            l.dirty.clear()
            // v8 step 5 — mask tiles are saved beside the layer's tiles.
            for (i in l.maskDirty) {
                if (i !in l.maskTiles.indices) continue
                out.add(Write(l.uid, i, l.maskTiles[i]?.bitmap?.copy(Bitmap.Config.ARGB_8888, false), mask = true))
            }
            l.maskDirty.clear()
        }
        return out
    }

    private fun thumbOf(doc: Document): Bitmap? = try {
        Renderer.renderComposite(doc, true, min(1f, 480f / max(doc.width, doc.height)))
    } catch (e: Throwable) { null }

    /** Called (on the background thread) when a save fails, so the UI can warn the user. */
    var saveErrorListener: ((Throwable) -> Unit)? = null

    /** Called (on the background thread) when a save finishes cleanly, so the UI
     *  can show the project as saved. */
    var saveDoneListener: (() -> Unit)? = null

    /** Rename with a copy fallback: File.renameTo() can fail silently (e.g. across filesystems). */
    private fun moveFile(tmp: File, dest: File): Boolean {
        if (tmp.renameTo(dest)) return true
        return try {
            tmp.copyTo(dest, overwrite = true); tmp.delete(); true
        } catch (e: Exception) { false }
    }

    /** Call on the main thread: snapshots changes, then writes them in the background. */
    fun save(dir: File, doc: Document, name: String, folder: String, created: Long) {
        val json = docJson(doc, name, folder, created).toString()
        val writes = collect(doc)
        val uids = doc.layers.map { it.uid }.toHashSet()
        val maskUids = doc.layers.filter { it.hasMask }.map { it.uid }.toHashSet()
        val thumb = thumbOf(doc)
        io.execute { writeFiles(dir, json, writes, uids, thumb, maskUids) }
    }

    /** Creates a new project from an in-memory document (any thread). Returns its id. */
    fun create(ctx: Context, name: String, doc: Document, folder: String): String {
        val id = newId()
        val dir = dir(ctx, id)
        dir.mkdirs()
        for (l in doc.layers) l.markAllDirty()
        val now = System.currentTimeMillis()
        writeFiles(dir, docJson(doc, name, folder, now).toString(), collect(doc), doc.layers.map { it.uid }.toHashSet(), thumbOf(doc), doc.layers.filter { it.hasMask }.map { it.uid }.toHashSet())
        return id
    }

    private fun writeFiles(dir: File, json: String, writes: List<Write>, uids: Set<String>, thumb: Bitmap?, maskUids: Set<String> = emptySet()) {
        try {
            dir.mkdirs()
            for (w in writes) {
                val f = File(dir, if (w.mask) "layers/${w.uid}/mask/${w.idx}.png" else "layers/${w.uid}/${w.idx}.png")
                val b = w.bmp
                if (b == null) f.delete() else {
                    f.parentFile?.mkdirs()
                    val tmp = File(f.path + ".tmp")
                    FileOutputStream(tmp).use { b.compress(Bitmap.CompressFormat.PNG, 100, it) }
                    if (!moveFile(tmp, f)) throw java.io.IOException("Could not save tile ${w.uid}/${w.idx}")
                    b.recycle()
                }
            }
            // Write project.json BEFORE deleting stale layer folders, and keep a .bak of the
            // previous JSON: a crash mid-save must never leave a new JSON pointing at deleted layers.
            val jsonFile = File(dir, "project.json")
            if (jsonFile.exists()) {
                try { jsonFile.copyTo(File(dir, "project.json.bak"), overwrite = true) } catch (_: Exception) { }
            }
            val jt = File(dir, "project.json.tmp")
            jt.writeText(json)
            if (!moveFile(jt, jsonFile)) throw java.io.IOException("Could not save project.json")
            File(dir, "layers").listFiles()?.forEach { if (it.isDirectory && it.name !in uids) it.deleteRecursively() }
            // v8 step 5 — a layer whose mask was deleted must not keep stale mask
            // files: the loader only reads mask tiles when project.json says the
            // layer has a mask, but a later new mask on the same layer would
            // otherwise resurrect the old paint.
            File(dir, "layers").listFiles()?.forEach { layerDir ->
                if (layerDir.isDirectory && layerDir.name !in maskUids) File(layerDir, "mask").deleteRecursively()
            }
            if (thumb != null) {
                val tt = File(dir, "thumb.png.tmp")
                FileOutputStream(tt).use { thumb.compress(Bitmap.CompressFormat.PNG, 90, it) }
                if (!moveFile(tt, File(dir, "thumb.png"))) throw java.io.IOException("Could not save thumb.png")
                thumb.recycle()
            }
            try { saveDoneListener?.invoke() } catch (_: Throwable) { }
        } catch (e: Throwable) {
            Log.e("InkNest", "save failed", e)
            try { saveErrorListener?.invoke(e) } catch (_: Throwable) { }
        }
    }

    fun load(dir: File): Loaded {
        // v8 step 1 — fall back to project.json.bak when project.json is corrupt:
        // a crash mid-save used to make the project unopenable even though the
        // backup was fine.
        val j = readProjectJson(dir)?.first
            ?: throw IllegalStateException("Project file is unreadable (project.json and project.json.bak both failed)")
        // Reject files from a newer, unknown format instead of silently misreading them.
        if (j.has("version") && j.optInt("version", 1) != 1) throw IllegalStateException("Unsupported project version ${j.optInt("version")}")
        val w = j.optInt("width", -1); val h = j.optInt("height", -1)
        if (w !in 1..MAX_DIM || h !in 1..MAX_DIM) throw IllegalStateException("Invalid canvas size ${w}x$h")
        val doc = Document(w, h)
        j.optJSONObject("paper")?.let { p ->
            doc.paperColor = p.optInt("color", Color.WHITE)
            doc.paperType = try { PaperType.valueOf(p.optString("type", "FINE")) } catch (e: Exception) { PaperType.FINE }
            doc.paperVisible = p.optBoolean("visible", true)
        }
        val arr = j.optJSONArray("layers") ?: JSONArray()
        val opts = BitmapFactory.Options().apply { inMutable = true; inPreferredConfig = Bitmap.Config.ARGB_8888 }
        var skippedTiles = 0
        for (i in 0 until arr.length()) {
            // One bad layer entry must not lose the whole project: skip it and keep the rest.
            val o = try { arr.getJSONObject(i) } catch (e: Exception) { Log.w("InkNest", "bad layer entry $i", e); continue }
            val uid = o.optString("uid", "")
            if (uid.isEmpty()) { Log.w("InkNest", "layer $i has no uid, skipped"); continue }
            val l = Layer(uid, o.optString("name", "Layer"), doc.cols, doc.rows)
            l.opacity = o.optDouble("opacity", 1.0).toFloat()
            l.blend = LayerBlend.of(o.optString("blend"))
            l.visible = o.optBoolean("visible", true)
            l.locked = o.optBoolean("locked", false)
            l.alphaLock = o.optBoolean("alphaLock", false)
            l.clipping = o.optBoolean("clipping", false)
            l.reference = o.optBoolean("reference", false)
            l.group = o.optString("group", "")
            // v8 step 4 — text layer data: absent in old files (plain raster layer).
            o.optJSONObject("text")?.let { tj ->
                l.text = TextData(
                    tj.optString("text", ""), TextData.of(tj.optString("font", TextData.FONT_SANS)),
                    tj.optDouble("size", 64.0).toFloat().coerceIn(4f, 2000f), tj.optInt("color", Color.BLACK),
                    tj.optBoolean("bold", false), tj.optBoolean("italic", false),
                    tj.optDouble("x", 0.0).toFloat(), tj.optDouble("y", 0.0).toFloat(),
                    tj.optDouble("rotation", 0.0).toFloat()
                )
            }
            // v8 step 10 — adjustment layer data: absent in old files (plain raster layer).
            o.optJSONObject("adj")?.let { aj ->
                l.adjustment = AdjData(
                    aj.optDouble("hue", 0.0).toFloat().coerceIn(-1f, 1f),
                    aj.optDouble("sat", 0.0).toFloat().coerceIn(-1f, 1f),
                    aj.optDouble("bri", 0.0).toFloat().coerceIn(-1f, 1f),
                    aj.optDouble("con", 0.0).toFloat().coerceIn(-1f, 1f),
                    aj.optDouble("warm", 0.0).toFloat().coerceIn(-1f, 1f),
                    aj.optBoolean("invert", false), aj.optBoolean("gray", false),
                    aj.optBoolean("enabled", true)
                )
            }
            File(dir, "layers/${l.uid}").listFiles()?.forEach { f ->
                if (!f.name.endsWith(".png")) return@forEach
                val idx = f.name.removeSuffix(".png").toIntOrNull() ?: return@forEach
                if (idx !in l.tiles.indices) return@forEach
                val b = BitmapFactory.decodeFile(f.path, opts) ?: run { skippedTiles++; return@forEach }
                if (b.width == TILE && b.height == TILE) l.tiles[idx] = Tile(b) else { b.recycle(); skippedTiles++ }
            }
            // v8 step 5 — layer mask: absent in old files (no mask). A missing
            // mask tile hides nothing.
            if (o.optBoolean("mask", false)) {
                l.hasMask = true
                l.maskVisible = o.optBoolean("maskVisible", true)
                File(dir, "layers/${l.uid}/mask").listFiles()?.forEach { f ->
                    if (!f.name.endsWith(".png")) return@forEach
                    val idx = f.name.removeSuffix(".png").toIntOrNull() ?: return@forEach
                    if (idx !in l.maskTiles.indices) return@forEach
                    val b = BitmapFactory.decodeFile(f.path, opts) ?: run { skippedTiles++; return@forEach }
                    if (b.width == TILE && b.height == TILE) l.maskTiles[idx] = Tile(b) else { b.recycle(); skippedTiles++ }
                }
            }
            doc.layers.add(l)
        }
        if (skippedTiles > 0) Log.w("InkNest", "load: $skippedTiles tile(s) skipped (corrupt or wrong size)")
        j.optJSONArray("groups")?.let { ga ->
            for (k in 0 until ga.length()) {
                val o = try { ga.getJSONObject(k) } catch (e: Exception) { Log.w("InkNest", "bad group entry $k", e); continue }
                val uid = o.optString("uid", "")
                if (uid.isEmpty()) continue
                val g = LayerGroup(uid, o.optString("name", "Group"))
                g.visible = o.optBoolean("visible", true)
                g.opacity = o.optDouble("opacity", 1.0).toFloat()
                g.blend = LayerBlend.of(o.optString("blend"))
                g.collapsed = o.optBoolean("collapsed", false)
                doc.groups[g.uid] = g
            }
        }
        doc.fixGroups()
        if (doc.layers.isEmpty()) doc.layers.add(doc.createLayer("Layer 1"))
        doc.activeIndex = j.optInt("active", doc.layers.size - 1).coerceIn(0, doc.layers.size - 1)
        // v8 step 3 — colouring-book mode: absent fields mean off (old projects).
        // A stale line-art uid (layer gone) is dropped, the line art is re-locked
        // and kept on top, and the active layer can never be the line art itself.
        doc.colouringMode = j.optBoolean("colouring", false)
        doc.lineArtUid = j.optString("lineArt", "").takeIf { it.isNotEmpty() }
        val lineArt = doc.lineArtLayer()
        if (lineArt == null) doc.lineArtUid = null
        if (doc.colouringMode && lineArt != null) {
            lineArt.locked = true
            doc.ensureLineArtOnTop()
            if (doc.active === lineArt) {
                val colour = doc.colourLayer()
                if (colour != null) doc.activeIndex = doc.layers.indexOf(colour)
            }
        }
        return Loaded(doc, j.optString("name", "Untitled"), j.optString("folder", ""), j.optLong("created", System.currentTimeMillis()))
    }

    private fun updateJson(dir: File, f: (JSONObject) -> Unit): Boolean {
        return try {
            val file = File(dir, "project.json")
            val j = JSONObject(file.readText())
            f(j)
            val tmp = File(dir, "project.json.tmp")
            tmp.writeText(j.toString())
            moveFile(tmp, file)
        } catch (e: Exception) { Log.e("InkNest", "meta update failed", e); false }
    }

    fun rename(dir: File, name: String): Boolean = updateJson(dir) { it.put("name", name) }
    fun setFolder(dir: File, folder: String): Boolean = updateJson(dir) { it.put("folder", folder) }
    fun setTrashed(dir: File, trashed: Boolean): Boolean = updateJson(dir) { it.put("trashed", trashed); it.put("modified", System.currentTimeMillis()) }
    fun deleteForever(dir: File) { dir.deleteRecursively() }

    fun duplicate(ctx: Context, src: File, newName: String): String? = try {
        val id = newId()
        val d = dir(ctx, id)
        // Copy by hand, not copyRecursively: the duplicate must not inherit the original's
        // timelapse frames or leftover .tmp files.
        src.walkTopDown().forEach { f ->
            if (f == src) return@forEach
            val rel = f.relativeTo(src).invariantSeparatorsPath
            if (rel.startsWith("timelapse/") || rel == "timelapse" || f.name.endsWith(".tmp")) return@forEach
            val dest = File(d, rel)
            if (f.isDirectory) dest.mkdirs() else { dest.parentFile?.mkdirs(); f.copyTo(dest, overwrite = true) }
        }
        val ok = updateJson(d) { it.put("name", newName); it.put("modified", System.currentTimeMillis()); it.put("trashed", false) }
        if (!ok) { d.deleteRecursively(); null } else id
    } catch (e: Exception) { null }

    /** v8 step 8 — [includeTimelapse]: when true the recorded timelapse frames
     *  travel inside the .inknest file too (off by default: they can be large).
     *  Importing such a file restores the frames. */
    fun exportZip(dir: File, out: OutputStream, includeTimelapse: Boolean = false) {
        ZipOutputStream(out).use { zip ->
            val base = dir.canonicalFile
            base.walkTopDown().filter { it.isFile && !it.name.endsWith(".tmp") }.forEach { f ->
                val rel = f.canonicalFile.relativeTo(base).invariantSeparatorsPath
                if (rel.startsWith("timelapse/") && !includeTimelapse) return@forEach
                zip.putNextEntry(ZipEntry(rel))
                f.inputStream().use { it.copyTo(zip) }
                zip.closeEntry()
            }
        }
    }

    /** Unpacks a ".inknest" file as a new project. Returns the new id, or null if it isn't valid. */
    fun importZip(ctx: Context, input: InputStream): String? {
        val id = newId()
        val d = dir(ctx, id)
        d.mkdirs()
        val base = d.canonicalPath + File.separator
        // Zip-bomb guard: a small .inknest must not expand without limit.
        var totalBytes = 0L
        var entries = 0
        try {
            ZipInputStream(input).use { zip ->
                while (true) {
                    val e = zip.nextEntry ?: break
                    if (++entries > 5000) throw java.io.IOException("Too many zip entries")
                    val name = e.name
                    if (name.contains("..") || name.startsWith("/")) continue
                    val target = File(d, name)
                    if (!target.canonicalPath.startsWith(base)) continue
                    if (e.isDirectory) { target.mkdirs(); continue }
                    target.parentFile?.mkdirs()
                    FileOutputStream(target).use { out ->
                        val buf = ByteArray(8192)
                        var entryBytes = 0L
                        while (true) {
                            val n = zip.read(buf)
                            if (n < 0) break
                            entryBytes += n
                            if (entryBytes > 16L * 1024 * 1024) throw java.io.IOException("Zip entry too large")
                            totalBytes += n
                            if (totalBytes > 500L * 1024 * 1024) throw java.io.IOException("Zip too large")
                            out.write(buf, 0, n)
                        }
                    }
                }
            }
            val meta = readMeta(d)
            if (meta == null || meta.width <= 0 || meta.height <= 0) { d.deleteRecursively(); return null }
            updateJson(d) { it.put("modified", System.currentTimeMillis()); it.put("trashed", false) }
            return id
        } catch (_: Throwable) {
            // RECHECK 2 — an OutOfMemoryError (or any other Error) used to
            // escape here and leave a half-extracted project folder behind.
            try { d.deleteRecursively() } catch (_: Throwable) { }
            return null
        }
    }
}
