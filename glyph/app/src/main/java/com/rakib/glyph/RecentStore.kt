package com.rakib.glyph

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject
import java.io.File

/**
 * Keeps a private copy of every file that was opened, so a recent file can be reopened later
 * even when the app that shared it (Chrome, Files, Gmail…) only granted one-time access.
 */
class RecentStore(context: Context) {
    private val dir = File(context.filesDir, "recents").apply { mkdirs() }
    private val index = File(dir, "index.json")
    private val maxItems = 40

    @Synchronized
    fun list(): JSONArray {
        if (!index.exists()) return JSONArray()
        return try { JSONArray(index.readText()) } catch (e: Exception) { JSONArray() }
    }

    @Synchronized
    private fun save(arr: JSONArray) {
        val tmp = File(dir, "index.tmp")
        tmp.writeText(arr.toString())
        tmp.renameTo(index)
    }

    /** Stores the text and returns the metadata entry (without the text). */
    @Synchronized
    fun add(meta: JSONObject, text: String): JSONObject {
        val sig = "${text.length}:${text.hashCode()}:${meta.optString("name")}"
        val uri = meta.optString("uri")
        val arr = list()
        val kept = JSONArray()
        var id: String? = null
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            val sameUri = uri.isNotEmpty() && o.optString("uri") == uri
            if ((sameUri || o.optString("sig") == sig) && id == null) {
                id = o.getString("id")
            } else {
                kept.put(o)
            }
        }
        if (id == null) id = System.currentTimeMillis().toString(36) + (1000..9999).random()
        File(dir, "$id.txt").writeText(text)

        val entry = JSONObject(meta.toString())
        entry.put("id", id)
        entry.put("sig", sig)
        entry.put("time", System.currentTimeMillis())

        val out = JSONArray()
        out.put(entry)
        for (i in 0 until kept.length()) {
            if (out.length() >= maxItems) {
                File(dir, kept.getJSONObject(i).optString("id") + ".txt").delete()
            } else {
                out.put(kept.getJSONObject(i))
            }
        }
        save(out)
        return entry
    }

    @Synchronized
    fun open(id: String): JSONObject? {
        val arr = list()
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            if (o.optString("id") == id) {
                val f = File(dir, "$id.txt")
                if (!f.exists()) return null
                // bump to top
                o.put("time", System.currentTimeMillis())
                val out = JSONArray().put(o)
                for (j in 0 until arr.length()) if (j != i) out.put(arr.getJSONObject(j))
                save(out)
                val res = JSONObject(o.toString())
                res.put("text", f.readText())
                return res
            }
        }
        return null
    }

    /** Replaces the stored copy after the user saved edits. */
    @Synchronized
    fun updateText(id: String, text: String) {
        if (id.isEmpty()) return
        val arr = list()
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            if (o.optString("id") == id) {
                File(dir, "$id.txt").writeText(text)
                o.put("size", text.toByteArray().size)
                o.put("sig", "${text.length}:${text.hashCode()}:${o.optString("name")}")
                o.put("time", System.currentTimeMillis())
                save(arr)
                return
            }
        }
    }

    @Synchronized
    fun get(id: String): JSONObject? {
        val arr = list()
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            if (o.optString("id") == id) return o
        }
        return null
    }

    @Synchronized
    fun remove(id: String) {
        val arr = list()
        val out = JSONArray()
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            if (o.optString("id") != id) out.put(o)
        }
        File(dir, "$id.txt").delete()
        save(out)
    }

    @Synchronized
    fun clear() {
        dir.listFiles()?.forEach { it.delete() }
    }
}
