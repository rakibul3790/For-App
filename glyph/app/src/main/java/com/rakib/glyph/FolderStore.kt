package com.rakib.glyph

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject

/** Project folders the user opened (Android keeps the access grant; we keep the list). */
class FolderStore(context: Context) {
    private val prefs = context.getSharedPreferences("folders", Context.MODE_PRIVATE)

    @Synchronized
    fun list(): JSONArray = try { JSONArray(prefs.getString("list", "[]")) } catch (e: Exception) { JSONArray() }

    @Synchronized
    fun add(uri: String, name: String): JSONObject {
        val arr = list()
        val out = JSONArray()
        val entry = JSONObject().put("uri", uri).put("name", name).put("time", System.currentTimeMillis())
        out.put(entry)
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            if (o.optString("uri") != uri && out.length() < 20) out.put(o)
        }
        prefs.edit().putString("list", out.toString()).apply()
        return entry
    }

    @Synchronized
    fun touch(uri: String) {
        val arr = list()
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            if (o.optString("uri") == uri) { add(uri, o.optString("name")); return }
        }
    }

    @Synchronized
    fun remove(uri: String) {
        val arr = list()
        val out = JSONArray()
        for (i in 0 until arr.length()) {
            val o = arr.getJSONObject(i)
            if (o.optString("uri") != uri) out.put(o)
        }
        prefs.edit().putString("list", out.toString()).apply()
    }
}
