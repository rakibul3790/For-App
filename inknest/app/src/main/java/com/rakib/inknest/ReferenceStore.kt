package com.rakib.inknest

import android.graphics.Bitmap
import android.graphics.BitmapFactory
import org.json.JSONArray
import org.json.JSONObject
import java.io.File

/**
 * v8 step 8 — reference images live in the project folder, not just in memory:
 *   refs/ref_<time>_<n>.png  +  refs.json (one entry per image: file, opacity,
 *   flip, rotation, card position and size in dp).
 * refs.json and refs/ ride along in .inknest exports automatically (exportZip
 * includes everything except .tmp files and, unless asked, timelapse frames),
 * so references survive export/import as well as reopening the project.
 */
object ReferenceStore {
    data class RefState(
        var file: String, var opacity: Float, var flipH: Boolean, var rotation: Int,
        var x: Int, var y: Int, var w: Int, var h: Int
    )

    private fun refsDir(dir: File) = File(dir, "refs")
    private fun metaFile(dir: File) = File(dir, "refs.json")

    /** Saved references, in order. Entries whose image file is gone are dropped. */
    fun load(dir: File): List<RefState> {
        val out = ArrayList<RefState>()
        try {
            val text = metaFile(dir).readText()
            val arr = JSONArray(text)
            for (i in 0 until arr.length()) {
                val o = arr.optJSONObject(i) ?: continue
                val file = o.optString("file", "")
                if (file.isEmpty() || !File(refsDir(dir), file).exists()) continue
                out.add(RefState(
                    file,
                    o.optDouble("opacity", 1.0).toFloat().coerceIn(0f, 1f),
                    o.optBoolean("flipH", false),
                    o.optInt("rotation", 0) % 360,
                    o.optInt("x", 72), o.optInt("y", 80),
                    o.optInt("w", 190).coerceIn(120, 2000), o.optInt("h", 240).coerceIn(140, 2000)
                ))
            }
        } catch (_: Exception) { }
        return out
    }

    fun save(dir: File, states: List<RefState>) {
        try {
            val arr = JSONArray()
            for (s in states) arr.put(JSONObject().apply {
                put("file", s.file); put("opacity", s.opacity.toDouble())
                put("flipH", s.flipH); put("rotation", s.rotation)
                put("x", s.x); put("y", s.y); put("w", s.w); put("h", s.h)
            })
            val tmp = File(dir, "refs.json.tmp")
            tmp.writeText(arr.toString())
            if (!tmp.renameTo(metaFile(dir))) { tmp.copyTo(metaFile(dir), overwrite = true); tmp.delete() }
        } catch (_: Exception) { }
    }

    /** Writes [bmp] into refs/ and returns its state (cascade position [x]/[y]).
     *  Returns null when the file could not be written. */
    fun addImage(dir: File, bmp: Bitmap, x: Int, y: Int): RefState? {
        return try {
            val d = refsDir(dir).also { it.mkdirs() }
            val name = "ref_" + System.currentTimeMillis() + "_" + (0..9999).random() + ".png"
            val f = File(d, name)
            f.outputStream().use { bmp.compress(Bitmap.CompressFormat.PNG, 100, it) }
            RefState(name, 1f, false, 0, x, y, 190, 240)
        } catch (e: Exception) { null }
    }

    fun remove(dir: File, state: RefState) {
        try { File(refsDir(dir), state.file).delete() } catch (_: Exception) { }
    }

    fun loadBitmap(dir: File, state: RefState): Bitmap? = try {
        val opts = BitmapFactory.Options().apply { inPreferredConfig = Bitmap.Config.ARGB_8888 }
        BitmapFactory.decodeFile(File(refsDir(dir), state.file).path, opts)
    } catch (_: Exception) { null }
}
