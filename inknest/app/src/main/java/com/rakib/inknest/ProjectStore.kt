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
        val modified: Long, val folder: String, val trashed: Boolean, val layerCount: Int
    )

    class Loaded(val doc: Document, val name: String, val folder: String, val created: Long)

    private class Write(val uid: String, val idx: Int, val bmp: Bitmap?)

    fun root(ctx: Context): File = File(ctx.filesDir, "projects").also { it.mkdirs() }
    fun dir(ctx: Context, id: String) = File(root(ctx), id)
    fun newId(): String = "p" + System.currentTimeMillis().toString(36) + (1000..9999).random()

    fun readMeta(dir: File): Meta? = try {
        val j = JSONObject(File(dir, "project.json").readText())
        Meta(
            dir.name, dir, j.optString("name", "Untitled"), j.getInt("width"), j.getInt("height"),
            j.optLong("modified", dir.lastModified()), j.optString("folder", ""), j.optBoolean("trashed", false),
            j.optJSONArray("layers")?.length() ?: 0
        )
    } catch (e: Exception) { null }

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
        val arr = JSONArray()
        for (l in doc.layers) arr.put(JSONObject().apply {
            put("uid", l.uid); put("name", l.name); put("opacity", l.opacity.toDouble()); put("blend", l.blend.name)
            put("visible", l.visible); put("locked", l.locked); put("alphaLock", l.alphaLock)
            put("clipping", l.clipping); put("reference", l.reference)
            if (l.group.isNotEmpty()) put("group", l.group)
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
        }
        return out
    }

    private fun thumbOf(doc: Document): Bitmap? = try {
        Renderer.renderComposite(doc, true, min(1f, 480f / max(doc.width, doc.height)))
    } catch (e: Throwable) { null }

    /** Call on the main thread: snapshots changes, then writes them in the background. */
    fun save(dir: File, doc: Document, name: String, folder: String, created: Long) {
        val json = docJson(doc, name, folder, created).toString()
        val writes = collect(doc)
        val uids = doc.layers.map { it.uid }.toHashSet()
        val thumb = thumbOf(doc)
        io.execute { writeFiles(dir, json, writes, uids, thumb) }
    }

    /** Creates a new project from an in-memory document (any thread). Returns its id. */
    fun create(ctx: Context, name: String, doc: Document, folder: String): String {
        val id = newId()
        val dir = dir(ctx, id)
        dir.mkdirs()
        for (l in doc.layers) l.markAllDirty()
        val now = System.currentTimeMillis()
        writeFiles(dir, docJson(doc, name, folder, now).toString(), collect(doc), doc.layers.map { it.uid }.toHashSet(), thumbOf(doc))
        return id
    }

    private fun writeFiles(dir: File, json: String, writes: List<Write>, uids: Set<String>, thumb: Bitmap?) {
        try {
            dir.mkdirs()
            for (w in writes) {
                val f = File(dir, "layers/${w.uid}/${w.idx}.png")
                val b = w.bmp
                if (b == null) f.delete() else {
                    f.parentFile?.mkdirs()
                    val tmp = File(f.path + ".tmp")
                    FileOutputStream(tmp).use { b.compress(Bitmap.CompressFormat.PNG, 100, it) }
                    tmp.renameTo(f)
                    b.recycle()
                }
            }
            File(dir, "layers").listFiles()?.forEach { if (it.isDirectory && it.name !in uids) it.deleteRecursively() }
            val jt = File(dir, "project.json.tmp")
            jt.writeText(json)
            jt.renameTo(File(dir, "project.json"))
            if (thumb != null) {
                val tt = File(dir, "thumb.png.tmp")
                FileOutputStream(tt).use { thumb.compress(Bitmap.CompressFormat.PNG, 90, it) }
                tt.renameTo(File(dir, "thumb.png"))
                thumb.recycle()
            }
        } catch (e: Throwable) {
            Log.e("InkNest", "save failed", e)
        }
    }

    fun load(dir: File): Loaded {
        val j = JSONObject(File(dir, "project.json").readText())
        val doc = Document(j.getInt("width"), j.getInt("height"))
        j.optJSONObject("paper")?.let { p ->
            doc.paperColor = p.optInt("color", Color.WHITE)
            doc.paperType = try { PaperType.valueOf(p.optString("type", "FINE")) } catch (e: Exception) { PaperType.FINE }
            doc.paperVisible = p.optBoolean("visible", true)
        }
        val arr = j.optJSONArray("layers") ?: JSONArray()
        val opts = BitmapFactory.Options().apply { inMutable = true; inPreferredConfig = Bitmap.Config.ARGB_8888 }
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            val l = Layer(o.getString("uid"), o.optString("name", "Layer"), doc.cols, doc.rows)
            l.opacity = o.optDouble("opacity", 1.0).toFloat()
            l.blend = LayerBlend.of(o.optString("blend"))
            l.visible = o.optBoolean("visible", true)
            l.locked = o.optBoolean("locked", false)
            l.alphaLock = o.optBoolean("alphaLock", false)
            l.clipping = o.optBoolean("clipping", false)
            l.reference = o.optBoolean("reference", false)
            l.group = o.optString("group", "")
            File(dir, "layers/${l.uid}").listFiles()?.forEach { f ->
                if (!f.name.endsWith(".png")) return@forEach
                val idx = f.name.removeSuffix(".png").toIntOrNull() ?: return@forEach
                if (idx !in l.tiles.indices) return@forEach
                val b = BitmapFactory.decodeFile(f.path, opts) ?: return@forEach
                if (b.width == TILE && b.height == TILE) l.tiles[idx] = Tile(b) else b.recycle()
            }
            doc.layers.add(l)
        }
        j.optJSONArray("groups")?.let { ga ->
            for (k in 0 until ga.length()) {
                val o = ga.getJSONObject(k)
                val g = LayerGroup(o.getString("uid"), o.optString("name", "Group"))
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
        return Loaded(doc, j.optString("name", "Untitled"), j.optString("folder", ""), j.optLong("created", System.currentTimeMillis()))
    }

    private fun updateJson(dir: File, f: (JSONObject) -> Unit) {
        try {
            val file = File(dir, "project.json")
            val j = JSONObject(file.readText())
            f(j)
            val tmp = File(dir, "project.json.tmp")
            tmp.writeText(j.toString())
            tmp.renameTo(file)
        } catch (e: Exception) { Log.e("InkNest", "meta update failed", e) }
    }

    fun rename(dir: File, name: String) = updateJson(dir) { it.put("name", name) }
    fun setFolder(dir: File, folder: String) = updateJson(dir) { it.put("folder", folder) }
    fun setTrashed(dir: File, trashed: Boolean) = updateJson(dir) { it.put("trashed", trashed); it.put("modified", System.currentTimeMillis()) }
    fun deleteForever(dir: File) { dir.deleteRecursively() }

    fun duplicate(ctx: Context, src: File, newName: String): String? = try {
        val id = newId()
        val d = dir(ctx, id)
        src.copyRecursively(d, overwrite = true)
        updateJson(d) { it.put("name", newName); it.put("modified", System.currentTimeMillis()); it.put("trashed", false) }
        id
    } catch (e: Exception) { null }

    fun exportZip(dir: File, out: OutputStream) {
        ZipOutputStream(out).use { zip ->
            val base = dir.canonicalFile
            base.walkTopDown().filter { it.isFile && !it.name.endsWith(".tmp") }.forEach { f ->
                val rel = f.canonicalFile.relativeTo(base).invariantSeparatorsPath
                if (rel.startsWith("timelapse/")) return@forEach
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
        try {
            ZipInputStream(input).use { zip ->
                while (true) {
                    val e = zip.nextEntry ?: break
                    val name = e.name
                    if (name.contains("..") || name.startsWith("/")) continue
                    val target = File(d, name)
                    if (!target.canonicalPath.startsWith(base)) continue
                    if (e.isDirectory) { target.mkdirs(); continue }
                    target.parentFile?.mkdirs()
                    FileOutputStream(target).use { zip.copyTo(it) }
                }
            }
            val meta = readMeta(d)
            if (meta == null || meta.width <= 0 || meta.height <= 0) { d.deleteRecursively(); return null }
            updateJson(d) { it.put("modified", System.currentTimeMillis()); it.put("trashed", false) }
            return id
        } catch (e: Exception) {
            d.deleteRecursively()
            return null
        }
    }
}
