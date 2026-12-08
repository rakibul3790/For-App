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

    private fun str(k: String, d: String) = try { sp.getString(k, d) ?: d } catch (_: ClassCastException) { d }
    private fun put(k: String, v: String?) { sp.edit().putString(k, v).apply() }
    private fun putB(k: String, v: Boolean) { sp.edit().putBoolean(k, v).apply() }
    /** Float pref that survives corrupt/NaN/out-of-range stored values. */
    private fun fl(k: String, d: Float, min: Float, max: Float): Float = try {
        val v = sp.getFloat(k, d)
        if (!v.isFinite()) d else v.coerceIn(min, max)
    } catch (_: ClassCastException) { d }
    /** Int pref that survives corrupt/out-of-range stored values. */
    private fun ii(k: String, d: Int, min: Int, max: Int): Int = try {
        sp.getInt(k, d).coerceIn(min, max)
    } catch (_: ClassCastException) { d }

    /** "en" (default) or "bn". */
    var language: String
        get() = sp.getString("lang", "en").let { if (it == "bn") "bn" else "en" }
        set(v) { sp.edit().putString("lang", if (v == "bn") "bn" else "en").apply() }
    /** v8 step 2 — dark theme: default Light, persisted. */
    var darkMode: Boolean
        get() = sp.getBoolean("dark_mode", false)
        set(v) = putB("dark_mode", v)
    /** v8 step 2 — the double-tap hint toast, shown once on the first drawing-screen open. */
    var doubleTapHintShown: Boolean
        get() = sp.getBoolean("double_tap_hint_shown", false)
        set(v) = putB("double_tap_hint_shown", v)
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
        get() = fl("pressure_curve", 0.5f, 0f, 1f)
        set(v) { sp.edit().putFloat("pressure_curve", v).apply() }
    val gamma: Float get() = exp((pressureCurve - 0.5f) * 2.2f)
    var twoFingerAction: String
        get() = str("gesture_two", "UNDO").let { if (GestureIds.isValid(it)) it else "UNDO" }
        set(v) = put("gesture_two", v)
    var threeFingerAction: String
        get() = str("gesture_three", "REDO").let { if (GestureIds.isValid(it)) it else "REDO" }
        set(v) = put("gesture_three", v)
    var longPressAction: String
        get() = str("gesture_long", "QUICK").let { if (GestureIds.isValid(it)) it else "QUICK" }
        set(v) = put("gesture_long", v)
    /** v8 step 7 — Quick pie menu: the ordered action ids, comma-separated. */
    var quickPie: String
        get() = str("quick_pie", QuickActions.DEFAULT_PIE.joinToString(",") { it.id })
        set(v) = put("quick_pie", v)
    fun quickPieActions(): List<QuickAction> =
        QuickActions.fromIds(quickPie.split(",").map { it.trim() }.filter { it.isNotEmpty() })
    var minimapShown: Boolean
        get() = sp.getBoolean("minimap_shown", false)
        set(v) = putB("minimap_shown", v)
    var minimapX: Float
        get() = fl("minimap_x", -1f, -1f, 1f)
        set(v) { sp.edit().putFloat("minimap_x", v).apply() }
    var minimapY: Float
        get() = fl("minimap_y", -1f, -1f, 1f)
        set(v) { sp.edit().putFloat("minimap_y", v).apply() }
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
        get() = fl("fill_tol", 0.15f, 0f, 1f)
        set(v) { sp.edit().putFloat("fill_tol", v).apply() }
    var fillExpand: Int
        get() = ii("fill_expand", 2, 0, 50)
        set(v) { sp.edit().putInt("fill_expand", v).apply() }
    var gridType: String
        get() = str("grid_type", "NONE")
        set(v) = put("grid_type", v)
    var gridSize: Int
        get() = ii("grid_size", 120, 4, 2000)
        set(v) { sp.edit().putInt("grid_size", v).apply() }
    var gridOpacity: Float
        get() = fl("grid_opacity", 0.55f, 0f, 1f)
        set(v) { sp.edit().putFloat("grid_opacity", v).apply() }
    var gridAssist: Boolean
        get() = sp.getBoolean("grid_assist", false)
        set(v) = putB("grid_assist", v)
    var gridDivisions: Int
        get() = ii("grid_div", 4, 2, 64)
        set(v) { sp.edit().putInt("grid_div", v).apply() }
    var gridVp1: Float
        get() = fl("grid_vp1", 0.5f, 0f, 1f)
        set(v) { sp.edit().putFloat("grid_vp1", v).apply() }
    var gridVp2: Float
        get() = fl("grid_vp2", 0.9f, 0f, 1f)
        set(v) { sp.edit().putFloat("grid_vp2", v).apply() }
    var gridHorizon: Float
        get() = fl("grid_horizon", 0.42f, 0f, 1f)
        set(v) { sp.edit().putFloat("grid_horizon", v).apply() }
    var gridVp3x: Float
        get() = fl("grid_vp3x", 0.5f, 0f, 1f)
        set(v) { sp.edit().putFloat("grid_vp3x", v).apply() }
    var gridVp3y: Float
        get() = fl("grid_vp3y", -0.6f, -2f, 2f)
        set(v) { sp.edit().putFloat("grid_vp3y", v).apply() }
    /** v8 step 10 — gallery sort: 0 = recently modified, 1 = name, 2 = size. */
    var gallerySort: Int
        get() = ii("gallery_sort", 0, 0, 2)
        set(v) { sp.edit().putInt("gallery_sort", v).apply() }
    var gridCustom: String
        get() = str("grid_custom", "[]")
        set(v) = put("grid_custom", v)
    /** Saved custom grids: JSON object name → lines. */
    var gridSaved: String
        get() = str("grid_saved", "{}")
        set(v) = put("grid_saved", v)
    var gridColor: Int
        get() = sp.getInt("grid_color", C.ACCENT)
        set(v) { sp.edit().putInt("grid_color", v).apply() }
    var customBrushes: String
        get() = str("custom_brushes", "[]")
        set(v) = put("custom_brushes", v)
    var timelapseEnabled: Boolean
        get() = sp.getBoolean("timelapse_enabled", true)
        set(v) = putB("timelapse_enabled", v)
    var includeTimelapseInExport: Boolean
        get() = sp.getBoolean("tl_include_export", false)
        set(v) = putB("tl_include_export", v)
    var topBarHidden: Boolean
        get() = sp.getBoolean("top_bar_hidden", false)
        set(v) = putB("top_bar_hidden", v)
    var verticalMode: Boolean
        get() = sp.getBoolean("vertical_mode", true)
        set(v) = putB("vertical_mode", v)
    var shapeUniform: Boolean
        get() = sp.getBoolean("shape_uniform", true)
        set(v) = putB("shape_uniform", v)
    var customShapePath: String
        get() = str("custom_shape_path", "")
        set(v) = put("custom_shape_path", v)
    var pointerStyle: String
        get() = str("pointer_style", "outline")
        set(v) = put("pointer_style", v)
    var pointerToolIcon: Boolean
        get() = sp.getBoolean("pointer_tool_icon", true)
        set(v) = putB("pointer_tool_icon", v)
    var soundEnabled: Boolean
        get() = sp.getBoolean("sound_enabled", true)
        set(v) = putB("sound_enabled", v)
    var soundVolume: Float
        get() = fl("sound_volume", 0.5f, 0f, 1f)
        set(v) { sp.edit().putFloat("sound_volume", v).apply() }
    var customSound: String
        get() = str("custom_sound", "")
        set(v) = put("custom_sound", v)
    var sidebarHidden: Boolean
        get() = sp.getBoolean("sidebar_hidden", false)
        set(v) = putB("sidebar_hidden", v)
    var selectMode: String
        get() = str("select_mode", "LASSO")
        set(v) = put("select_mode", v)
    /** v8 step 6 — selection feather: soft-edge radius in px, applied to the next selection. */
    var selFeather: Int
        get() = ii("sel_feather", 0, 0, 64)
        set(v) { sp.edit().putInt("sel_feather", v).apply() }
    var shapeType: String
        get() = str("shape_type", "RECT")
        set(v) = put("shape_type", v)
    var shapeFill: Boolean
        get() = sp.getBoolean("shape_fill", false)
        set(v) = putB("shape_fill", v)
    var shapeOutline: Boolean
        get() = sp.getBoolean("shape_outline", true)
        set(v) = putB("shape_outline", v)
    var eraserMigrated: Boolean
        get() = sp.getBoolean("eraser_v2", false)
        set(v) = putB("eraser_v2", v)
    var palettes: String
        get() = str("palettes", "")
        set(v) = put("palettes", v)
    var activePalette: String
        get() = str("active_palette", "")
        set(v) = put("active_palette", v)
    var quickShape: Boolean
        get() = sp.getBoolean("quick_shape", true)
        set(v) = putB("quick_shape", v)
    var liquifyMode: String
        get() = str("liq_mode", "PUSH")
        set(v) = put("liq_mode", v)
    var liquifySize: Float
        get() = fl("liq_size", 120f, 4f, 400f)
        set(v) { sp.edit().putFloat("liq_size", v).apply() }
    var liquifyStrength: Float
        get() = fl("liq_strength", 0.5f, 0f, 1f)
        set(v) { sp.edit().putFloat("liq_strength", v).apply() }
    /** Fill style: 0 solid, 1 linear gradient, 2 radial gradient. */
    var fillGradient: Int
        get() = sp.getInt("fill_gradient", 0)
        set(v) { sp.edit().putInt("fill_gradient", v).apply() }
    /** Where a gradient ends: 0 transparent, 1 white, 2 the previous colour. */
    var fillGradEnd: Int
        get() = sp.getInt("fill_grad_end", 0)
        set(v) { sp.edit().putInt("fill_grad_end", v).apply() }
    /** Symmetry: 1 vertical mirror, 2 horizontal mirror, 3 four-way, 4 radial. */
    var symMode: Int
        get() = sp.getInt("sym_mode", 1)
        set(v) { sp.edit().putInt("sym_mode", v).apply() }
    var symCount: Int
        get() = sp.getInt("sym_count", 6)
        set(v) { sp.edit().putInt("sym_count", v).apply() }
    var rulerKind: Int
        get() = sp.getInt("ruler_kind", 0)
        set(v) { sp.edit().putInt("ruler_kind", v).apply() }
    var rulerAngle: Float
        get() = sp.getFloat("ruler_angle", 0f)
        set(v) { sp.edit().putFloat("ruler_angle", v).apply() }
    var rulerRx: Float
        get() = sp.getFloat("ruler_rx", 0.3f)
        set(v) { sp.edit().putFloat("ruler_rx", v).apply() }
    var rulerRy: Float
        get() = sp.getFloat("ruler_ry", 0.2f)
        set(v) { sp.edit().putFloat("ruler_ry", v).apply() }
    var rulerLen: Float
        get() = sp.getFloat("ruler_len", 0.8f)
        set(v) { sp.edit().putFloat("ruler_len", v).apply() }
    var rulerCx: Float
        get() = sp.getFloat("ruler_cx", 0.5f)
        set(v) { sp.edit().putFloat("ruler_cx", v).apply() }
    var rulerCy: Float
        get() = sp.getFloat("ruler_cy", 0.5f)
        set(v) { sp.edit().putFloat("ruler_cy", v).apply() }
    var fillMode: Int
        get() = sp.getInt("fill_mode", 0)
        set(v) { sp.edit().putInt("fill_mode", v).apply() }
    var cloneSize: Float
        get() = sp.getFloat("clone_size", 40f)
        set(v) { sp.edit().putFloat("clone_size", v).apply() }
    var cloneHardness: Float
        get() = sp.getFloat("clone_hardness", 0.5f)
        set(v) { sp.edit().putFloat("clone_hardness", v).apply() }
    var signatureOn: Boolean
        get() = sp.getBoolean("sig_on", false)
        set(v) { sp.edit().putBoolean("sig_on", v).apply() }
    var signatureText: String
        get() = sp.getString("sig_text", "") ?: ""
        set(v) { sp.edit().putString("sig_text", v).apply() }
    var signatureCorner: Int
        get() = sp.getInt("sig_corner", 3)
        set(v) { sp.edit().putInt("sig_corner", v).apply() }
    var signatureOpacity: Float
        get() = sp.getFloat("sig_opacity", 0.7f)
        set(v) { sp.edit().putFloat("sig_opacity", v).apply() }
    var signatureLight: Boolean
        get() = sp.getBoolean("sig_light", false)
        set(v) { sp.edit().putBoolean("sig_light", v).apply() }
    var geminiKey: String
        get() = sp.getString("gemini_key", "") ?: ""
        set(v) { sp.edit().putString("gemini_key", v).apply() }
    var practiceSeconds: Int
        get() = sp.getInt("practice_seconds", 60)
        set(v) { sp.edit().putInt("practice_seconds", v).apply() }
    var aiAlwaysOn: Boolean
        get() = sp.getBoolean("ai_always_on", false)
        set(v) { sp.edit().putBoolean("ai_always_on", v).apply() }
    var aiBubbleSize: Int
        get() = sp.getInt("ai_bubble_size", 56)
        set(v) { sp.edit().putInt("ai_bubble_size", v).apply() }
    var aiBubbleX: Float
        get() = sp.getFloat("ai_bubble_x", 1f)
        set(v) { sp.edit().putFloat("ai_bubble_x", v).apply() }
    var aiBubbleY: Float
        get() = sp.getFloat("ai_bubble_y", 0.72f)
        set(v) { sp.edit().putFloat("ai_bubble_y", v).apply() }
    var geminiModel: String
        get() = sp.getString("gemini_model", "") ?: ""
        set(v) { sp.edit().putString("gemini_model", v).apply() }
    var fillSampleAll: Boolean
        get() = sp.getBoolean("fill_all", true)
        set(v) = putB("fill_all", v)
    var gapClose: Int
        get() = ii("gap_close", 1, 0, 3)
        set(v) { sp.edit().putInt("gap_close", v).apply() }
    var textFont: String
        get() = TextData.of(str("text_font", TextData.FONT_SANS))
        set(v) = put("text_font", TextData.of(v))
    var textSize: Float
        get() = fl("text_size", 64f, 8f, 400f)
        set(v) { sp.edit().putFloat("text_size", v).apply() }
    var textBold: Boolean
        get() = sp.getBoolean("text_bold", false)
        set(v) = putB("text_bold", v)
    var textItalic: Boolean
        get() = sp.getBoolean("text_italic", false)
        set(v) = putB("text_italic", v)

    fun toolBrush(k: ToolKind): String = str("tool_${k.name}", BrushLibrary.defaultFor(k))
    fun setToolBrush(k: ToolKind, id: String) = put("tool_${k.name}", id)
    fun brushOverride(id: String): String? = sp.getString("brush_$id", null)
    fun setBrushOverride(id: String, json: String?) {
        if (json == null) sp.edit().remove("brush_$id").apply() else put("brush_$id", json)
    }

    var brushFavs: List<String>
        get() = str("brush_favs", "").split(",").map { it.trim() }.filter { it.isNotEmpty() }
        set(v) = put("brush_favs", v.joinToString(","))
    fun isBrushFav(id: String): Boolean = id in brushFavs
    /** Returns true when the brush is now a favourite. */
    fun toggleBrushFav(id: String): Boolean {
        val l = brushFavs.toMutableList()
        val nowFav = if (l.remove(id)) false else { l.add(id); true }
        brushFavs = l
        return nowFav
    }
    /** v8 step 9 — last-used brushes, most recent first, capped at 8. */
    var brushRecents: List<String>
        get() = str("brush_recents", "").split(",").map { it.trim() }.filter { it.isNotEmpty() }
        set(v) = put("brush_recents", v.joinToString(","))
    fun pushBrushRecent(id: String) {
        val l = brushRecents.toMutableList()
        l.remove(id); l.add(0, id)
        brushRecents = l.take(8)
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
        // Runs before every activity starts: English by default, Bangla when chosen in
        // Settings. A corrupt stored value falls back to English and never crashes.
        val tag = try {
            if (newBase.getSharedPreferences("inknest", Context.MODE_PRIVATE).getString("lang", "en") == "bn") "bn" else "en"
        } catch (_: Exception) { "en" }
        val locale = Locale.forLanguageTag(tag)
        Locale.setDefault(locale)
        val cfg = Configuration(newBase.resources.configuration)
        cfg.setLocale(locale)
        cfg.setLayoutDirection(locale)
        super.attachBaseContext(newBase.createConfigurationContext(cfg))
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        prefs = Prefs(this)
        C.applyTheme(prefs.darkMode)
        AppInit.ensure(this, prefs)
        GeminiClient.preferred = prefs.geminiModel
    }
}

object AppInit {
    private var done = false
    fun ensure(ctx: Context, prefs: Prefs) {
        if (!done) { BrushLibrary.load(prefs); done = true }
        if (!prefs.eraserMigrated) {
            // v6: the default eraser now wipes fully in one pass
            prefs.setToolBrush(ToolKind.ERASE, "eraser_main")
            prefs.eraserMigrated = true
        }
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
