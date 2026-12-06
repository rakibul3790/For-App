package com.rakib.inknest

import android.app.Activity
import android.content.Context
import android.content.res.Configuration
import android.os.Bundle
import android.view.InputDevice
import org.json.JSONArray
import java.util.Locale
import kotlin.math.exp

class Prefs(ctx: Context) {
    private val sp = ctx.getSharedPreferences("inknest", Context.MODE_PRIVATE)

    private fun str(k: String, d: String) = sp.getString(k, d) ?: d
    private fun put(k: String, v: String?) { sp.edit().putString(k, v).apply() }
    private fun putB(k: String, v: Boolean) { sp.edit().putBoolean(k, v).apply() }

    var language: String
        get() = str("lang", "en")
        set(v) { sp.edit().putString("lang", v).commit() }
    var spenSupported: Boolean
        get() = sp.getBoolean("spen_supported", false)
        set(v) = putB("spen_supported", v)
    var spenOnly: Boolean
        get() = sp.getBoolean("spen_only", true)
        set(v) = putB("spen_only", v)
    /** "eraser", "eyedropper" or "none" */
    var spenButton: String
        get() = str("spen_button", "eraser")
        set(v) = put("spen_button", v)
    /** 0 = soft (light touch is enough) … 1 = firm. 0.5 = linear. */
    var pressureCurve: Float
        get() = sp.getFloat("pressure_curve", 0.5f)
        set(v) { sp.edit().putFloat("pressure_curve", v).apply() }
    val gamma: Float get() = exp((pressureCurve - 0.5f) * 2.2f)
    var twoFingerUndo: Boolean
        get() = sp.getBoolean("two_finger_undo", true)
        set(v) = putB("two_finger_undo", v)
    var threeFingerRedo: Boolean
        get() = sp.getBoolean("three_finger_redo", true)
        set(v) = putB("three_finger_redo", v)
    var leftHanded: Boolean
        get() = sp.getBoolean("left_handed", false)
        set(v) = putB("left_handed", v)
    var exportTree: String?
        get() = sp.getString("export_tree", null)
        set(v) = put("export_tree", v)
    var color: Int
        get() = sp.getInt("color", 0xFF2B2B2E.toInt())
        set(v) { sp.edit().putInt("color", v).apply() }
    var fillTolerance: Float
        get() = sp.getFloat("fill_tol", 0.15f)
        set(v) { sp.edit().putFloat("fill_tol", v).apply() }
    var fillExpand: Int
        get() = sp.getInt("fill_expand", 2)
        set(v) { sp.edit().putInt("fill_expand", v).apply() }
    var quickShape: Boolean
        get() = sp.getBoolean("quick_shape", true)
        set(v) = putB("quick_shape", v)
    var liquifyMode: String
        get() = str("liq_mode", "PUSH")
        set(v) = put("liq_mode", v)
    var liquifySize: Float
        get() = sp.getFloat("liq_size", 120f)
        set(v) { sp.edit().putFloat("liq_size", v).apply() }
    var liquifyStrength: Float
        get() = sp.getFloat("liq_strength", 0.5f)
        set(v) { sp.edit().putFloat("liq_strength", v).apply() }
    var fillSampleAll: Boolean
        get() = sp.getBoolean("fill_all", true)
        set(v) = putB("fill_all", v)

    fun toolBrush(k: ToolKind): String = str("tool_${k.name}", BrushLibrary.defaultFor(k))
    fun setToolBrush(k: ToolKind, id: String) = put("tool_${k.name}", id)
    fun brushOverride(id: String): String? = sp.getString("brush_$id", null)
    fun setBrushOverride(id: String, json: String?) {
        if (json == null) sp.edit().remove("brush_$id").apply() else put("brush_$id", json)
    }

    private fun ints(k: String): List<Int> =
        str(k, "").split(",").mapNotNull { it.trim().toIntOrNull() }
    private fun setInts(k: String, v: List<Int>) = put(k, v.joinToString(","))

    var history: List<Int>
        get() = ints("history")
        set(v) = setInts("history", v)
    var mySwatches: List<Int>
        get() = ints("my_swatches")
        set(v) = setInts("my_swatches", v)

    fun pushHistory(c: Int) {
        val l = history.toMutableList()
        l.remove(c); l.add(0, c)
        history = l.take(12)
    }

    var folders: List<String>
        get() = try {
            val a = JSONArray(str("folders", "[]"))
            (0 until a.length()).map { a.getString(it) }
        } catch (e: Exception) { emptyList() }
        set(v) = put("folders", JSONArray(v).toString())
}

open class BaseActivity : Activity() {
    lateinit var prefs: Prefs

    override fun attachBaseContext(newBase: Context) {
        val lang = Prefs(newBase).language
        val locale = Locale.forLanguageTag(lang)
        Locale.setDefault(locale)
        val cfg = Configuration(newBase.resources.configuration)
        cfg.setLocale(locale)
        cfg.setLayoutDirection(locale)
        super.attachBaseContext(newBase.createConfigurationContext(cfg))
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        prefs = Prefs(this)
        AppInit.ensure(this, prefs)
    }
}

object AppInit {
    private var done = false
    fun ensure(ctx: Context, prefs: Prefs) {
        if (!done) { BrushLibrary.load(prefs); done = true }
        if (!prefs.spenSupported && SPen.detect(ctx)) prefs.spenSupported = true
    }
}

/** Finds out whether this phone has an S Pen (or any other stylus). */
object SPen {
    fun detect(ctx: Context): Boolean {
        try {
            if (ctx.packageManager.hasSystemFeature("com.sec.feature.spen_usp")) return true
        } catch (_: Exception) { }
        for (id in InputDevice.getDeviceIds()) {
            val d = InputDevice.getDevice(id) ?: continue
            if (d.supportsSource(InputDevice.SOURCE_STYLUS)) return true
        }
        return false
    }
}
