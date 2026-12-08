package com.rakib.inknest

import android.graphics.Bitmap
import android.graphics.BitmapShader
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.ComposeShader
import android.graphics.Matrix
import android.graphics.Paint
import android.graphics.PorterDuff
import android.graphics.PorterDuffXfermode
import android.graphics.RadialGradient
import android.graphics.Shader
import java.util.concurrent.Executors
import org.json.JSONObject
import kotlin.math.PI
import kotlin.math.ceil
import kotlin.math.cos
import kotlin.math.floor
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.roundToInt
import kotlin.math.sin

enum class ToolKind { PAINT, SMUDGE, ERASE }
enum class TipShape { ROUND, NIB }

class Brush(
    val id: String, var name: String, val category: String,
    var size: Float,
    var opacity: Float = 1f,
    var flow: Float = 1f,
    var hardness: Float = 0.8f,
    var grain: Float = 0f,
    var spacing: Float = 0.1f,
    var minSize: Float = 0.3f,
    var minOpacity: Float = 0.2f,
    var pressureSize: Boolean = true,
    var pressureOpacity: Boolean = true,
    var tilt: Boolean = false,
    var stabilizer: Float = 0.2f,
    var taper: Float = 0f,
    var scatter: Float = 0f,
    var strength: Float = 0.5f,
    /** v8 step 6 — 0 Off / 1 Smooth / 2 Rope. Default Smooth: the old behaviour
     *  was always the exponential lerp, so existing brushes keep their feel. */
    var stabMode: Int = 1,
    var shape: TipShape = TipShape.ROUND,
    var angle: Float = 45f,
    var roundness: Float = 1f,
    /** v8 step 6 — per-brush blend mode, applied only to normal paint strokes. */
    var blendMode: LayerBlend = LayerBlend.NORMAL,
    /** v8 step 6 — velocity dynamics: faster strokes get smaller / fainter. */
    var velSize: Boolean = false,
    var velSizeAmt: Float = 0.5f,
    var velOpacity: Boolean = false,
    var velOpacityAmt: Float = 0.5f,
    /** v8 step 6 — wet paint: 0 = pure colour, 1 = fully picks up the paint below. */
    var wetMix: Float = 0f,
    /** v8 step 6 — dual tip: a second tip stamped perpendicular to the stroke. */
    var dual: Boolean = false,
    /** Distance of the second tip from the main tip, in dab radii. */
    var dualScale: Float = 1f,
    val maxSize: Float = 500f,
    /** Own pressure curve for this brush (0 soft … 1 firm), or -1 to use the app setting. */
    var curve: Float = -1f,
    /** How long the thin ending of a stroke is (0 = no end taper). */
    var taperEnd: Float = 0f,
    /** Imported brush tip image (black with alpha) or null for the round tip. */
    var tip: String? = null,
    /** Imported grain / pattern texture (grey, white = paint) or null to use the paper. */
    var grainImg: String? = null,
    /** 0 = fixed, 1 = follows the stroke, 2 = random. */
    var tipRotation: Int = 0,
    val custom: Boolean = false
) {
    private var defaults: JSONObject? = null

    init { defaults = toJson() }

    fun toJson(): JSONObject = JSONObject().apply {
        put("size", size.toDouble()); put("opacity", opacity.toDouble()); put("flow", flow.toDouble())
        put("hardness", hardness.toDouble()); put("grain", grain.toDouble()); put("spacing", spacing.toDouble())
        put("minSize", minSize.toDouble()); put("minOpacity", minOpacity.toDouble())
        put("pressureSize", pressureSize); put("pressureOpacity", pressureOpacity); put("tilt", tilt)
        put("stabilizer", stabilizer.toDouble()); put("taper", taper.toDouble()); put("scatter", scatter.toDouble())
        put("strength", strength.toDouble()); put("angle", angle.toDouble()); put("roundness", roundness.toDouble())
        put("stabMode", stabMode); put("blendMode", blendMode.name); put("shape", shape.name)
        put("velSize", velSize); put("velSizeAmt", velSizeAmt.toDouble())
        put("velOpacity", velOpacity); put("velOpacityAmt", velOpacityAmt.toDouble())
        put("wetMix", wetMix.toDouble()); put("dual", dual); put("dualScale", dualScale.toDouble())
        put("curve", curve.toDouble()); put("taperEnd", taperEnd.toDouble())
        put("tip", tip ?: ""); put("grainImg", grainImg ?: ""); put("tipRotation", tipRotation)
    }

    fun load(j: JSONObject) {
        // Every field is clamped to its slider range: a corrupt/foreign .inkbrush JSON must not
        // smuggle in e.g. opacity 5, spacing 10 or curve 100 (which would silently kill pressure).
        fun f(k: String, d: Float, min: Float, max: Float): Float {
            val v = j.optDouble(k, d.toDouble()).toFloat()
            return if (!v.isFinite()) d else v.coerceIn(min, max)
        }
        size = f("size", size, 0.5f, maxSize); opacity = f("opacity", opacity, 0f, 1f); flow = f("flow", flow, 0f, 1f)
        hardness = f("hardness", hardness, 0f, 1f); grain = f("grain", grain, 0f, 1f); spacing = f("spacing", spacing, 0.02f, 1f)
        minSize = f("minSize", minSize, 0f, 1f); minOpacity = f("minOpacity", minOpacity, 0f, 1f)
        pressureSize = j.optBoolean("pressureSize", pressureSize)
        pressureOpacity = j.optBoolean("pressureOpacity", pressureOpacity)
        tilt = j.optBoolean("tilt", tilt)
        stabilizer = f("stabilizer", stabilizer, 0f, 1f); taper = f("taper", taper, 0f, 1f); scatter = f("scatter", scatter, 0f, 1f)
        strength = f("strength", strength, 0f, 1f); angle = f("angle", angle, 0f, 360f); roundness = f("roundness", roundness, 0f, 1f)
        stabMode = j.optInt("stabMode", stabMode).coerceIn(0, 2)
        blendMode = LayerBlend.of(j.optString("blendMode", blendMode.name))
        shape = try { TipShape.valueOf(j.optString("shape", shape.name)) } catch (_: Exception) { shape }
        velSize = j.optBoolean("velSize", velSize); velSizeAmt = f("velSizeAmt", velSizeAmt, 0f, 1f)
        velOpacity = j.optBoolean("velOpacity", velOpacity); velOpacityAmt = f("velOpacityAmt", velOpacityAmt, 0f, 1f)
        wetMix = f("wetMix", wetMix, 0f, 1f)
        dual = j.optBoolean("dual", dual); dualScale = f("dualScale", dualScale, 0f, 2f)
        curve = f("curve", curve, -1f, 1f); taperEnd = f("taperEnd", taperEnd, 0f, 1f)
        // Tip/grain paths are only trusted when they live in this brush's own folder
        // (files/brushes/<id>/): a crafted .inkbrush must not point them elsewhere.
        tip = j.optString("tip", tip ?: "").ifEmpty { null }?.takeIf { java.io.File(it).parentFile?.name == id }
        grainImg = j.optString("grainImg", grainImg ?: "").ifEmpty { null }?.takeIf { java.io.File(it).parentFile?.name == id }
        tipRotation = j.optInt("tipRotation", tipRotation).coerceIn(0, 2)
    }

    fun reset() { defaults?.let { load(it) } }
    fun markDefaults() { defaults = toJson() }

    /** v8 step 9 — the size this brush shipped with (for the S/M/L quick
     *  sizes in Brush Studio). Falls back to the current size when unknown. */
    fun defaultSize(): Float = defaults?.optDouble("size", size.toDouble())?.toFloat() ?: size

    fun copy(): Brush = Brush(id, name, category, size, shape = shape, maxSize = maxSize, custom = custom).also { it.load(toJson()) }
}

object BrushLibrary {
    val categories = listOf("sketch", "shading", "charcoal", "ink", "paint", "airbrush", "pattern", "custom", "blend", "erase")

    val all: MutableList<Brush> = mutableListOf(
        // Sketch — graphite grades from hard/light to soft/dark
        Brush("pencil_2h", "2H Pencil", "sketch", 4f, opacity = 0.38f, hardness = 0.7f, grain = 0.85f, spacing = 0.08f, minSize = 0.45f, minOpacity = 0.12f, tilt = true, stabilizer = 0.15f),
        Brush("pencil_hb", "HB Pencil", "sketch", 5f, opacity = 0.55f, hardness = 0.68f, grain = 0.72f, spacing = 0.08f, minSize = 0.42f, minOpacity = 0.12f, tilt = true, stabilizer = 0.15f),
        Brush("pencil_2b", "2B Pencil", "sketch", 6f, opacity = 0.68f, hardness = 0.65f, grain = 0.62f, spacing = 0.08f, minSize = 0.4f, minOpacity = 0.14f, tilt = true, stabilizer = 0.15f),
        Brush("pencil_4b", "4B Pencil", "sketch", 7f, opacity = 0.8f, hardness = 0.6f, grain = 0.52f, spacing = 0.08f, minSize = 0.38f, minOpacity = 0.16f, tilt = true, stabilizer = 0.12f),
        Brush("pencil_6b", "6B Pencil", "sketch", 8f, opacity = 0.9f, hardness = 0.55f, grain = 0.42f, spacing = 0.08f, minSize = 0.36f, minOpacity = 0.18f, tilt = true, stabilizer = 0.12f),
        Brush("pencil_8b", "8B Pencil", "sketch", 10f, opacity = 1f, hardness = 0.5f, grain = 0.34f, spacing = 0.08f, minSize = 0.34f, minOpacity = 0.2f, tilt = true, stabilizer = 0.1f),
        Brush("mech_pencil", "Mechanical 0.5", "sketch", 2.5f, opacity = 0.72f, hardness = 0.9f, grain = 0.4f, spacing = 0.06f, minSize = 0.7f, minOpacity = 0.25f, stabilizer = 0.25f),
        Brush("sketch_liner", "Sketch Liner", "sketch", 3f, opacity = 0.9f, hardness = 0.85f, grain = 0.2f, spacing = 0.06f, minSize = 0.35f, minOpacity = 0.5f, stabilizer = 0.35f, taper = 0.3f, taperEnd = 0.3f),
        // Shading
        Brush("soft_shader", "Soft Graphite", "shading", 40f, opacity = 0.25f, flow = 0.5f, hardness = 0.1f, grain = 0.7f, spacing = 0.06f, minSize = 0.6f, minOpacity = 0.05f, tilt = true, stabilizer = 0.1f),
        Brush("hatching", "Hatching Pencil", "shading", 4f, opacity = 0.6f, hardness = 0.8f, grain = 0.55f, spacing = 0.07f, minSize = 0.3f, minOpacity = 0.2f, stabilizer = 0.4f, taper = 0.5f, taperEnd = 0.5f),
        Brush("graphite_powder", "Graphite Powder", "shading", 90f, opacity = 0.14f, flow = 0.4f, hardness = 0f, grain = 0.8f, spacing = 0.08f, pressureSize = false, minOpacity = 0.05f, stabilizer = 0.1f),
        Brush("side_shading", "Side Shading", "shading", 28f, opacity = 0.35f, flow = 0.7f, hardness = 0.3f, grain = 0.9f, spacing = 0.07f, minSize = 0.6f, minOpacity = 0.08f, shape = TipShape.NIB, angle = 35f, roundness = 0.4f, stabilizer = 0.1f),
        // Charcoal
        Brush("vine_charcoal", "Vine Charcoal", "charcoal", 14f, opacity = 0.55f, hardness = 0.45f, grain = 0.9f, spacing = 0.07f, minSize = 0.4f, minOpacity = 0.15f, scatter = 0.05f, tilt = true),
        Brush("compressed_charcoal", "Compressed Charcoal", "charcoal", 18f, opacity = 0.9f, hardness = 0.55f, grain = 0.7f, spacing = 0.07f, minSize = 0.4f, minOpacity = 0.25f, tilt = true),
        Brush("charcoal_pencil", "Charcoal Pencil", "charcoal", 7f, opacity = 0.85f, hardness = 0.6f, grain = 0.75f, spacing = 0.07f, minSize = 0.4f, minOpacity = 0.2f, tilt = true),
        // Ink
        Brush("tech_pen", "Technical Pen", "ink", 4f, hardness = 1f, spacing = 0.05f, pressureSize = false, pressureOpacity = false, stabilizer = 0.4f),
        Brush("fine_liner", "Fine Liner", "ink", 3f, hardness = 1f, spacing = 0.05f, minSize = 0.6f, pressureOpacity = false, stabilizer = 0.3f, taper = 0.15f, taperEnd = 0.2f),
        Brush("brush_pen", "Brush Pen", "ink", 10f, hardness = 0.95f, spacing = 0.04f, minSize = 0.1f, pressureOpacity = false, stabilizer = 0.35f, taper = 0.4f, taperEnd = 0.45f),
        Brush("calligraphy", "Calligraphy Nib", "ink", 16f, hardness = 1f, spacing = 0.03f, minSize = 0.5f, pressureOpacity = false, stabilizer = 0.3f, shape = TipShape.NIB, angle = 40f, roundness = 0.22f),
        // Paint / colouring
        Brush("marker", "Marker", "paint", 24f, opacity = 0.7f, flow = 0.35f, hardness = 0.9f, spacing = 0.05f, pressureSize = false, minOpacity = 0.5f),
        Brush("gouache", "Gouache Flat", "paint", 36f, opacity = 0.95f, hardness = 0.85f, grain = 0.25f, spacing = 0.06f, minSize = 0.5f, pressureOpacity = false),
        Brush("watercolor", "Watercolor Wash", "paint", 70f, opacity = 0.3f, flow = 0.25f, hardness = 0.15f, grain = 0.5f, spacing = 0.06f, minSize = 0.5f, minOpacity = 0.2f),
        Brush("oil_round", "Oil Round", "paint", 30f, hardness = 0.75f, grain = 0.35f, spacing = 0.06f, minSize = 0.4f, minOpacity = 0.6f),
        Brush("color_pencil", "Colored Pencil", "paint", 6f, opacity = 0.75f, hardness = 0.65f, grain = 0.7f, spacing = 0.08f, minSize = 0.4f, minOpacity = 0.15f, tilt = true),
        // Airbrush
        Brush("soft_air", "Soft Airbrush", "airbrush", 120f, opacity = 0.35f, flow = 0.15f, hardness = 0f, spacing = 0.05f, pressureSize = false, minOpacity = 0.02f, stabilizer = 0.1f),
        Brush("hard_air", "Hard Airbrush", "airbrush", 60f, opacity = 0.5f, flow = 0.3f, hardness = 0.6f, spacing = 0.05f, pressureSize = false, minOpacity = 0.05f, stabilizer = 0.1f),
        // Blending (smudge tool)
        Brush("blend_stump", "Blending Stump", "blend", 30f, hardness = 0.25f, spacing = 0.08f, pressureSize = false, minOpacity = 0.3f, strength = 0.55f, stabilizer = 0.1f),
        Brush("tortillon", "Tortillon", "blend", 12f, hardness = 0.35f, spacing = 0.08f, pressureSize = false, minOpacity = 0.3f, strength = 0.65f, stabilizer = 0.1f),
        Brush("tissue", "Tissue", "blend", 80f, hardness = 0.05f, spacing = 0.1f, pressureSize = false, minOpacity = 0.3f, strength = 0.4f, stabilizer = 0.1f),
        Brush("finger", "Finger Smudge", "blend", 40f, hardness = 0.2f, spacing = 0.08f, pressureSize = false, minOpacity = 0.4f, strength = 0.8f, stabilizer = 0.05f),
        Brush("soft_blender", "Soft Blender", "blend", 60f, hardness = 0f, spacing = 0.1f, pressureSize = false, minOpacity = 0.3f, strength = 0.3f, stabilizer = 0.1f),
        // Erasers
        Brush("eraser_main", "Eraser", "erase", 30f, hardness = 0.85f, spacing = 0.05f, minSize = 0.6f, pressureOpacity = false, stabilizer = 0.05f),
        Brush("eraser_kneaded", "Kneaded Eraser", "erase", 30f, opacity = 0.5f, hardness = 0.2f, grain = 0.5f, spacing = 0.07f, pressureSize = false, minOpacity = 0.1f),
        Brush("eraser_precision", "Precision Eraser", "erase", 4f, hardness = 0.95f, spacing = 0.05f, minSize = 0.5f, pressureOpacity = false),
        Brush("eraser_soft", "Soft Eraser", "erase", 60f, opacity = 0.9f, hardness = 0.1f, spacing = 0.06f, pressureSize = false, minOpacity = 0.1f),
        Brush("eraser_hard", "Hard Eraser", "erase", 20f, hardness = 0.9f, spacing = 0.05f, pressureSize = false, pressureOpacity = false),
        Brush("eraser_grain", "Grain Eraser", "erase", 25f, opacity = 0.7f, hardness = 0.5f, grain = 0.8f, spacing = 0.07f, minOpacity = 0.15f)
    )

    fun byId(id: String?): Brush? = all.firstOrNull { it.id == id }
    fun inCategory(c: String): List<Brush> = all.filter { it.category == c }

    fun defaultFor(tool: ToolKind): String = when (tool) {
        ToolKind.PAINT -> "pencil_hb"
        ToolKind.SMUDGE -> "blend_stump"
        ToolKind.ERASE -> "eraser_main"
    }

    fun load(prefs: Prefs) {
        // imported brushes: one malformed entry must not abort loading all the rest
        try {
            val arr = org.json.JSONArray(prefs.customBrushes)
            for (i in 0 until arr.length()) {
                try {
                    val o = arr.getJSONObject(i)
                    val id = o.getString("id")
                    if (all.any { it.id == id }) continue
                    val b = Brush(id, o.optString("name", "Custom"), o.optString("category", "custom"), 30f, custom = true)
                    b.load(o.getJSONObject("params"))
                    b.markDefaults()
                    all.add(b)
                } catch (_: Exception) { continue }
            }
        } catch (_: Exception) { }
        for (b in all) prefs.brushOverride(b.id)?.let { s -> runCatching { b.load(JSONObject(s)) } }
    }

    fun categoryName(c: String): Int = when (c) {
        "sketch" -> R.string.cat_sketch; "shading" -> R.string.cat_shading; "charcoal" -> R.string.cat_charcoal
        "ink" -> R.string.cat_ink; "paint" -> R.string.cat_paint; "airbrush" -> R.string.cat_airbrush
        "blend" -> R.string.cat_blend; "pattern" -> R.string.cat_pattern; "custom" -> R.string.cat_custom
        else -> R.string.cat_erase
    }

    fun addCustom(prefs: Prefs, b: Brush) {
        all.add(b)
        saveCustomList(prefs)
    }

    fun removeCustom(prefs: Prefs, b: Brush) {
        all.remove(b)
        prefs.setBrushOverride(b.id, null)
        saveCustomList(prefs)
        // Only delete the brush's own folder (files/brushes/<id>/): the tip path comes from
        // JSON and must never let a delete escape to an unrelated directory.
        b.tip?.let {
            val pf = java.io.File(it).parentFile
            if (pf != null && pf.name == b.id) pf.deleteRecursively()
        }
    }

    fun saveCustomList(prefs: Prefs) {
        val arr = org.json.JSONArray()
        for (b in all) if (b.custom) arr.put(JSONObject().apply {
            put("id", b.id); put("name", b.name); put("category", b.category); put("params", b.toJson())
        })
        prefs.customBrushes = arr.toString()
    }

    fun save(prefs: Prefs, b: Brush) = prefs.setBrushOverride(b.id, b.toJson().toString())

    fun reset(prefs: Prefs, b: Brush) { b.reset(); prefs.setBrushOverride(b.id, null) }
}

// ---------------------------------------------------------------- stroke engine

/**
 * Turns pen input into brush dabs on a layer's tiles. Coordinates are canvas pixels.
 * Paint and erase stamp a soft round (or nib) tip, optionally textured by the paper grain;
 * smudge drags the pixels under the previous dab to the new position.
 */
class StrokeEngine(
    private val doc: Document,
    private val layer: Layer,
    private val brush: Brush,
    private val mode: ToolKind,
    color: Int,
    private val gamma: Float,
    private val symmetry: Boolean,
    /** v8 step 5 — when true, dabs paint the layer's mask instead of its
     *  pixels: black hides, white ([maskWhite]) reveals. Only the Brush tool
     *  ever constructs a mask stroke (see CanvasView.beginStroke). */
    private val maskMode: Boolean = false,
    private val maskWhite: Boolean = false
) {
    private val tileEdit = TileEdit(layer)
    private val maskEdit = MaskTileEdit(layer)
    /** The undo record for this stroke: mask tiles when painting a mask. */
    val edit: UndoEntry get() = if (maskMode) maskEdit else tileEdit
    private fun record(idx: Int) { if (maskMode) maskEdit.record(idx) else tileEdit.record(idx) }
    private fun tileAt(idx: Int): Tile? = if (maskMode) layer.maskTiles[idx] else layer.tiles[idx]
    private fun setTile(idx: Int, t: Tile) { if (maskMode) layer.maskTiles[idx] = t else layer.tiles[idx] = t }
    private fun markTileDirty(idx: Int) { if (maskMode) layer.maskDirty.add(idx) else layer.dirty.add(idx) }
    var touched = false
        private set

    /** Mask paint is always black: white (reveal) works by erasing mask alpha
     *  (DST_OUT), so the paint colour itself is irrelevant there. */
    private val solid = if (maskMode) 0xFF000000.toInt() else color or 0xFF000000.toInt()
    private val paint = Paint(Paint.ANTI_ALIAS_FLAG)
    private val grainShader: BitmapShader? =
        if (brush.grain > 0.01f && mode != ToolKind.SMUDGE) {
            val c = if (mode == ToolKind.ERASE) Color.BLACK else solid
            val g = brush.grainImg?.let { PatternGrain.colored(it, c, brush.grain) } ?: Paper.grainBitmap(doc.paperType, c, brush.grain)
            BitmapShader(g, Shader.TileMode.REPEAT, Shader.TileMode.REPEAT)
        } else null
    private val tipBmp: Bitmap? = if (mode != ToolKind.SMUDGE) brush.tip?.let { TipCache.get(it) } else null
    private var dirDeg = 0f
    private val eraseMode = PorterDuffXfermode(PorterDuff.Mode.DST_OUT)
    private val atopMode = PorterDuffXfermode(PorterDuff.Mode.SRC_ATOP)
    private val addMode = PorterDuffXfermode(PorterDuff.Mode.ADD)
    private val baseSize = brush.size
    private val stab = brush.stabilizer.coerceIn(0f, 0.95f) * 0.93f
    /** v8 step 6 — Rope mode: the smoothed point only moves once the pointer is
     *  a rope-length away, snapping to rope-length behind the pointer. */
    private val ropeLen = max(2f, brush.size * (0.5f + brush.stabilizer))
    /** v8 step 6 — velocity dynamics: how far the pointer moved since the last
     *  event, normalised against the brush size (0 = still, 1 = fast). */
    private var velF = 0f
    /** v8 step 6 — wet paint, paint strokes only: dabs mix toward the paint below. */
    private val wetPaint = brush.wetMix > 0.01f && mode == ToolKind.PAINT && !maskMode
    private val rnd = java.util.Random(7)

    private var sx = 0f; private var sy = 0f; private var sp = 0f; private var st = 0f; private var so = 0f
    private var rx = 0f; private var ry = 0f; private var rp = 0f; private var rt = 0f; private var ro = 0f
    private var residual = 0f
    private var travelled = 0f

    private val endLen = if (brush.taperEnd > 0.01f && mode != ToolKind.SMUDGE) brush.taperEnd * (brush.size * 8f + 60f) else 0f
    private val pending = ArrayDeque<FloatArray>()

    private var smBuf: Bitmap? = null
    private var smCanvas: Canvas? = null
    private var smD = 0
    private var smValid = false

    fun begin(x: Float, y: Float, p: Float, tilt: Float, orient: Float) {
        sx = x; sy = y; sp = p; st = tilt; so = orient
        rx = x; ry = y; rp = p; rt = tilt; ro = orient
        if (mode == ToolKind.SMUDGE) {
            smD = (ceil(baseSize).toInt() + 4).coerceIn(6, 1100)
            val b = Bitmap.createBitmap(smD, smD, Bitmap.Config.ARGB_8888)
            smBuf = b; smCanvas = Canvas(b)
        }
        dab(x, y, p, tilt, orient)
    }

    fun add(x: Float, y: Float, p: Float, tilt: Float, orient: Float) {
        rx = x; ry = y; rp = p; rt = tilt; ro = orient
        // v8 step 6 — velocity dynamics: the raw move distance since the last event.
        velF = (hypot(x - sx, y - sy) / (baseSize * 2f + 20f)).coerceIn(0f, 1f)
        when (brush.stabMode) {
            0 -> { // Off: no smoothing, the raw point is stamped as-is.
                segment(sx, sy, sp, st, x, y, p, tilt, orient)
                sx = x; sy = y; sp = p; st = tilt; so = orient
            }
            2 -> { // Rope: the smoothed point only moves once the pointer is a
                // rope-length away, snapping to rope-length behind the pointer.
                val dx = x - sx; val dy = y - sy; val d = hypot(dx, dy)
                if (d > ropeLen) {
                    val nx = x - dx / d * ropeLen
                    val ny = y - dy / d * ropeLen
                    val np = sp + (p - sp) * (1f - stab * 0.6f)
                    val nt = st + (tilt - st) * (1f - stab * 0.6f)
                    segment(sx, sy, sp, st, nx, ny, np, nt, orient)
                    sx = nx; sy = ny; sp = np; st = nt; so = orient
                }
            }
            else -> { // Smooth: the existing exponential lerp.
                val k = stab
                val nx = sx + (x - sx) * (1f - k)
                val ny = sy + (y - sy) * (1f - k)
                val np = sp + (p - sp) * (1f - k * 0.6f)
                val nt = st + (tilt - st) * (1f - k * 0.6f)
                segment(sx, sy, sp, st, nx, ny, np, nt, orient)
                sx = nx; sy = ny; sp = np; st = nt; so = orient
            }
        }
    }

    fun end() {
        // Rope mode always draws the final segment to the raw point, even with
        // the stabilizer slider at 0 (which would otherwise make stab 0).
        if (brush.stabMode == 2 || stab > 0.01f) segment(sx, sy, sp, st, rx, ry, rp, rt, ro)
        // End taper: the last dabs were held back; draw them getting thinner towards the end.
        if (pending.isNotEmpty()) {
            val endT = travelled
            for (d in pending) {
                val f = (0.1f + 0.9f * ((endT - d[6]) / endLen)).coerceIn(0.1f, 1f)
                stampBoth(d[0], d[1], d[2] * f, (d[3] * (0.5f + 0.5f * f)).toInt(), d[4], d[5])
            }
            pending.clear()
        }
        smBuf?.recycle(); smBuf = null; smCanvas = null
    }

    private val g = (if (brush.curve >= 0f) kotlin.math.exp((brush.curve - 0.5f) * 2.2f) else gamma)
        .let { if (it.isFinite() && it > 0f) it else 1f }
    private fun mapP(p: Float) = p.coerceIn(0f, 1f).pow(g)

    private fun taperF(): Float {
        if (brush.taper <= 0.01f) return 1f
        val len = brush.taper * (baseSize * 8f + 60f)
        return min(1f, 0.12f + 0.88f * (travelled / len))
    }

    private fun dabSize(p: Float): Float {
        var s = baseSize
        if (brush.pressureSize) s *= brush.minSize + (1f - brush.minSize) * mapP(p)
        return max(0.6f, s * taperF())
    }

    private fun segment(ax: Float, ay: Float, ap: Float, at: Float, bx: Float, by: Float, bp: Float, bt: Float, o: Float) {
        val d = hypot(bx - ax, by - ay)
        if (d < 1e-4f) return
        dirDeg = Math.toDegrees(kotlin.math.atan2((by - ay).toDouble(), (bx - ax).toDouble())).toFloat()
        var pos = 0f
        while (true) {
            val p0 = ap + (bp - ap) * (pos / d)
            val step = max(0.35f, dabSize(p0) * brush.spacing)
            // Residual is distance already travelled since the last dab. If the brush shrank
            // sharply, step can drop below residual and (step - residual) would go negative,
            // stamping dabs backwards behind the segment start. Clamp it: a dab is at most
            // exactly due at the current position, never behind it.
            residual = min(residual, step)
            val next = pos + (step - residual)
            if (next > d) { residual += d - pos; break }
            pos = next; residual = 0f
            travelled += step
            val f = pos / d
            dab(ax + (bx - ax) * f, ay + (by - ay) * f, ap + (bp - ap) * f, at + (bt - at) * f, o)
        }
    }

    private fun dab(x: Float, y: Float, p: Float, tilt: Float, orient: Float) {
        val pp = mapP(p)
        var size = dabSize(p)
        var alpha = brush.opacity * brush.flow
        if (brush.pressureOpacity) alpha *= brush.minOpacity + (1f - brush.minOpacity) * pp
        var round = brush.roundness
        var angle = brush.angle
        if (brush.tilt && tilt > 0.25f) {
            val k = ((tilt - 0.25f) / 0.9f).coerceIn(0f, 1f)
            size *= 1f + 2.2f * k
            alpha *= 1f - 0.55f * k
            round *= 1f - 0.6f * k
            angle = Math.toDegrees(orient.toDouble()).toFloat() + 90f
        }
        var cx = x; var cy = y
        if (brush.scatter > 0f) {
            cx += (rnd.nextFloat() * 2f - 1f) * size * brush.scatter
            cy += (rnd.nextFloat() * 2f - 1f) * size * brush.scatter
        }
        // v8 step 6 — velocity dynamics: faster strokes get smaller / fainter.
        if (brush.velSize) size *= 1f - brush.velSizeAmt * velF
        if (brush.velOpacity) alpha *= 1f - brush.velOpacityAmt * velF
        val r = size / 2f
        if (mode == ToolKind.SMUDGE) {
            var a = brush.strength
            if (brush.pressureOpacity) a *= brush.minOpacity + (1f - brush.minOpacity) * pp
            smudge(cx, cy, r, a.coerceIn(0f, 1f))
            return
        }
        val ai = (alpha * 255f).roundToInt().coerceIn(0, 255)
        if (ai == 0) return
        if (endLen > 0f) {
            pending.addLast(floatArrayOf(cx, cy, r, ai.toFloat(), round, angle, travelled))
            while (pending.isNotEmpty() && travelled - pending.first()[6] > endLen) {
                val d = pending.removeFirst()
                stampBoth(d[0], d[1], d[2], d[3].toInt(), d[4], d[5])
            }
            return
        }
        stampBoth(cx, cy, r, ai, round, angle)
    }

    private fun stampBoth(cx: Float, cy: Float, r: Float, a: Int, round: Float, angle: Float) {
        if (a <= 0) return
        stamp(cx, cy, r, a, round, angle)
        // v8 step 6 — dual tip: a second tip stamped perpendicular to the stroke
        // direction, a dab-radius multiple away (mirrored with symmetry).
        if (brush.dual && mode != ToolKind.SMUDGE) {
            val rad = Math.toRadians(dirDeg.toDouble())
            val ox = (-sin(rad) * r * brush.dualScale).toFloat()
            val oy = (cos(rad) * r * brush.dualScale).toFloat()
            stamp(cx + ox, cy + oy, r, a, round, angle)
            if (symmetry) stamp(doc.width - cx - ox, cy + oy, r, a, round, 180f - angle)
        }
        if (symmetry) stamp(doc.width - cx, cy, r, a, round, 180f - angle)
    }

    /** v8 step 6 — wet paint: the paint colour mixed toward the pixel already
     *  under the dab centre, so strokes pick up the paint below them. */
    private fun wetColor(cx: Float, cy: Float): Int {
        val tx = floor(cx / TILE).toInt(); val ty = floor(cy / TILE).toInt()
        if (tx !in 0 until doc.cols || ty !in 0 until doc.rows) return solid
        val t = layer.tiles[ty * doc.cols + tx] ?: return solid
        val lx = (cx - tx * TILE).toInt().coerceIn(0, TILE - 1)
        val ly = (cy - ty * TILE).toInt().coerceIn(0, TILE - 1)
        val under = t.bitmap.getPixel(lx, ly)
        val ua = (under ushr 24) / 255f
        if (ua <= 0.02f) return solid
        val m = (brush.wetMix * ua).coerceIn(0f, 1f)
        fun mix(a: Int, b: Int): Int = (a + ((b - a) * m)).roundToInt()
        val r = mix((solid shr 16) and 255, (under shr 16) and 255)
        val g = mix((solid shr 8) and 255, (under shr 8) and 255)
        val b = mix(solid and 255, under and 255)
        return 0xFF000000.toInt() or (r shl 16) or (g shl 8) or b
    }

    private fun mask(cx: Float, cy: Float, r: Float, c: Int): Shader {
        val h = brush.hardness.coerceIn(0f, 0.97f)
        return RadialGradient(cx, cy, max(r, 0.5f), intArrayOf(c, c, c and 0x00FFFFFF), floatArrayOf(0f, h, 1f), Shader.TileMode.CLAMP)
    }

    private fun stampTip(tip: Bitmap, cx: Float, cy: Float, r: Float, a: Int) {
        val tw = tip.width.toFloat(); val th = tip.height.toFloat()
        val s = 2f * r / max(tw, th)
        val rot = when (brush.tipRotation) { 1 -> dirDeg; 2 -> rnd.nextFloat() * 360f; else -> 0f }
        val m = Matrix()
        m.setTranslate(-tw / 2f, -th / 2f); m.postScale(s, s); m.postRotate(rot); m.postTranslate(cx, cy)
        val ts = BitmapShader(tip, Shader.TileMode.CLAMP, Shader.TileMode.CLAMP)
        ts.setLocalMatrix(m)
        val gs = grainShader
        paint.reset()
        paint.isAntiAlias = true
        paint.isFilterBitmap = true
        // v8 step 6 — wet paint bypasses the grain shader: the mixed colour is
        // the paint, the grain would wash it back toward the solid colour.
        if (wetPaint) { paint.shader = ts; paint.colorFilter = android.graphics.PorterDuffColorFilter(wetColor(cx, cy), PorterDuff.Mode.SRC_IN) }
        else if (gs != null) paint.shader = ComposeShader(gs, ts, PorterDuff.Mode.DST_IN)
        else { paint.shader = ts; paint.colorFilter = android.graphics.PorterDuffColorFilter(solid, PorterDuff.Mode.SRC_IN) }
        paint.alpha = a
        paint.xfermode = when {
            mode == ToolKind.ERASE -> eraseMode
            maskMode && maskWhite -> eraseMode // white reveals: erase mask alpha
            !maskMode && layer.alphaLock -> atopMode
            else -> null
        }
        // v8 step 6 — per-brush blend mode, paint strokes only (never erase,
        // mask or alpha-lock: those paths already set an xfermode above).
        paint.blendMode = if (mode == ToolKind.PAINT && !maskMode && !layer.alphaLock && brush.blendMode != LayerBlend.NORMAL) brush.blendMode.mode else null
        val ext = r * 1.45f + 2f
        val tx0 = floor((cx - ext) / TILE).toInt().coerceAtLeast(0)
        val tx1 = floor((cx + ext) / TILE).toInt().coerceAtMost(doc.cols - 1)
        val ty0 = floor((cy - ext) / TILE).toInt().coerceAtLeast(0)
        val ty1 = floor((cy + ext) / TILE).toInt().coerceAtMost(doc.rows - 1)
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val idx = ty * doc.cols + tx
            val existing = tileAt(idx)
            val tile: Tile
            if (existing == null) {
                // Revealing (white) on a blank mask tile has nothing to reveal.
                if (mode == ToolKind.ERASE || (!maskMode && layer.alphaLock) || (maskMode && maskWhite)) continue
                record(idx); tile = Tile.blank(); setTile(idx, tile)
            } else { record(idx); tile = existing }
            markTileDirty(idx)
            touched = true
            val c = tile.canvas
            c.save()
            c.translate(-tx * TILE.toFloat(), -ty * TILE.toFloat())
            c.drawRect(cx - ext, cy - ext, cx + ext, cy + ext, paint)
            c.restore()
        }
        layer.thumbDirty = true
    }

    private fun stamp(cx: Float, cy: Float, r: Float, a: Int, round: Float, angle: Float) {
        tipBmp?.let { stampTip(it, cx, cy, r, a); return }
        val ext = r + 2f
        val tx0 = floor((cx - ext) / TILE).toInt().coerceAtLeast(0)
        val tx1 = floor((cx + ext) / TILE).toInt().coerceAtMost(doc.cols - 1)
        val ty0 = floor((cy - ext) / TILE).toInt().coerceAtLeast(0)
        val ty1 = floor((cy + ext) / TILE).toInt().coerceAtMost(doc.rows - 1)
        if (tx0 > tx1 || ty0 > ty1) return
        // v8 step 6 — wet paint bypasses the grain shader and uses the mixed colour.
        val solidHere = if (wetPaint) wetColor(cx, cy) else solid
        val gs = if (wetPaint) null else grainShader
        paint.reset()
        paint.isAntiAlias = true
        paint.shader = if (gs != null) ComposeShader(gs, mask(cx, cy, r, 0xFF000000.toInt()), PorterDuff.Mode.DST_IN)
        else mask(cx, cy, r, solidHere)
        paint.alpha = a
        paint.xfermode = when {
            mode == ToolKind.ERASE -> eraseMode
            maskMode && maskWhite -> eraseMode // white reveals: erase mask alpha
            !maskMode && layer.alphaLock -> atopMode
            else -> null
        }
        // v8 step 6 — per-brush blend mode, paint strokes only (never erase,
        // mask or alpha-lock: those paths already set an xfermode above).
        paint.blendMode = if (mode == ToolKind.PAINT && !maskMode && !layer.alphaLock && brush.blendMode != LayerBlend.NORMAL) brush.blendMode.mode else null
        // v8 step 6 — the ellipse transform applies only to the Nib tip: a Round
        // tip stays round even when tilt flattens its roundness value.
        val ellipse = brush.shape == TipShape.NIB && round < 0.98f
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val idx = ty * doc.cols + tx
            val existing = tileAt(idx)
            val tile: Tile
            if (existing == null) {
                // Revealing (white) on a blank mask tile has nothing to reveal.
                if (mode == ToolKind.ERASE || (!maskMode && layer.alphaLock) || (maskMode && maskWhite)) continue
                record(idx)
                tile = Tile.blank()
                setTile(idx, tile)
            } else {
                record(idx)
                tile = existing
            }
            markTileDirty(idx)
            touched = true
            val c = tile.canvas
            c.save()
            c.translate(-tx * TILE.toFloat(), -ty * TILE.toFloat())
            if (ellipse) {
                c.rotate(angle, cx, cy)
                c.scale(1f, max(0.08f, round), cx, cy)
            }
            c.drawCircle(cx, cy, r, paint)
            c.restore()
        }
        layer.thumbDirty = true
    }

    private fun sample(cx: Float, cy: Float) {
        val buf = smBuf ?: return
        val cv = smCanvas ?: return
        val left = floor(cx - smD / 2f).toInt()
        val top = floor(cy - smD / 2f).toInt()
        buf.eraseColor(0)
        val tx0 = Math.floorDiv(left, TILE).coerceAtLeast(0)
        val tx1 = Math.floorDiv(left + smD, TILE).coerceAtMost(doc.cols - 1)
        val ty0 = Math.floorDiv(top, TILE).coerceAtLeast(0)
        val ty1 = Math.floorDiv(top + smD, TILE).coerceAtMost(doc.rows - 1)
        for (ty in ty0..ty1) for (tx in tx0..tx1) {
            val t = layer.tiles[ty * doc.cols + tx] ?: continue
            cv.drawBitmap(t.bitmap, (tx * TILE - left).toFloat(), (ty * TILE - top).toFloat(), null)
        }
        smValid = true
    }

    private fun smudge(cx: Float, cy: Float, r: Float, a: Float) {
        val buf = smBuf ?: return
        if (!smValid) { sample(cx, cy); return }
        val ai = (a * 255f).roundToInt().coerceIn(0, 255)
        if (ai > 0) {
            val rr = min(r, smD / 2f - 1f).coerceAtLeast(0.5f)
            val m = Matrix()
            m.setTranslate(cx - smD / 2f, cy - smD / 2f)
            val bs = BitmapShader(buf, Shader.TileMode.CLAMP, Shader.TileMode.CLAMP)
            bs.setLocalMatrix(m)
            val p1 = Paint(Paint.ANTI_ALIAS_FLAG)
            p1.shader = mask(cx, cy, rr, 0xFF000000.toInt()); p1.alpha = ai; p1.xfermode = eraseMode
            val p2 = Paint(Paint.ANTI_ALIAS_FLAG or Paint.FILTER_BITMAP_FLAG)
            p2.shader = ComposeShader(bs, mask(cx, cy, rr, 0xFF000000.toInt()), PorterDuff.Mode.DST_IN)
            p2.alpha = ai; p2.xfermode = addMode
            val ext = rr + 2f
            val tx0 = floor((cx - ext) / TILE).toInt().coerceAtLeast(0)
            val tx1 = floor((cx + ext) / TILE).toInt().coerceAtMost(doc.cols - 1)
            val ty0 = floor((cy - ext) / TILE).toInt().coerceAtLeast(0)
            val ty1 = floor((cy + ext) / TILE).toInt().coerceAtMost(doc.rows - 1)
            for (ty in ty0..ty1) for (tx in tx0..tx1) {
                val idx = ty * doc.cols + tx
                val existing = layer.tiles[idx]
                val tile: Tile
                if (existing == null) {
                    if (layer.alphaLock) continue
                    record(idx)
                    tile = Tile.blank()
                    layer.tiles[idx] = tile
                } else {
                    record(idx)
                    tile = existing
                }
                layer.dirty.add(idx)
                touched = true
                val c = tile.canvas
                c.save()
                c.translate(-tx * TILE.toFloat(), -ty * TILE.toFloat())
                c.drawCircle(cx, cy, rr, p1)
                c.drawCircle(cx, cy, rr, p2)
                c.restore()
            }
            layer.thumbDirty = true
        }
        sample(cx, cy)
    }
}

/** Small stroke previews for the brush list. */
object BrushPreview {
    // Bounded LRU: evicted previews are dropped, never recycled. (Every
    // distinct brush used to keep a bitmap for the app's whole lifetime.)
    // RECHECK 2 — recycling an evicted preview while an ImageView still
    // displayed it crashed the draw ("trying to use a recycled bitmap"):
    // the cache hands the same Bitmap object to every row showing it, so a
    // bitmap is only safe to recycle once nothing displays it — which the
    // cache cannot know. Dropping the reference lets the GC reclaim the
    // pixels; the cache stays bounded at 24 small previews.
    private val cache = object : LinkedHashMap<String, Bitmap>(24, 0.75f, true) {
        override fun removeEldestEntry(eldest: MutableMap.MutableEntry<String, Bitmap>?): Boolean = size > 24
    }

    fun get(b: Brush, w: Int, h: Int): Bitmap {
        val key = keyOf(b)
        synchronized(cache) { cache[key]?.let { return it } }
        val bmp = render(b, w, h)
        synchronized(cache) {
            // Another thread may have rendered the same preview meanwhile.
            // That bitmap was never displayed, so recycling it is safe.
            cache[key]?.let { try { bmp.recycle() } catch (_: Throwable) { }; return it }
            val it = cache.entries.iterator()
            while (it.hasNext()) {
                val e = it.next()
                // RECHECK 2 — the old preview for this brush's previous
                // settings may still be on screen: drop it, do not recycle it.
                if (e.key.startsWith(b.id + "{")) it.remove()
            }
            cache[key] = bmp
            return bmp
        }
    }

    private fun keyOf(b: Brush) = b.id + b.toJson().toString()

    /** The cached preview, or null on first miss (renders are async now). */
    fun peek(b: Brush, w: Int, h: Int): Bitmap? = synchronized(cache) { cache[keyOf(b)] }

    /** v8 step 1 — render a first-miss preview off the main thread: rendering a
     *  row synchronously on first open made the Brush Studio panel stutter.
     *  The callback runs on the worker thread; callers must post to the UI. */
    private val worker = Executors.newSingleThreadExecutor()
    fun getAsync(b: Brush, w: Int, h: Int, cb: (Bitmap) -> Unit) {
        worker.execute { cb(get(b, w, h)) }
    }

    private fun render(brush: Brush, w: Int, h: Int): Bitmap {
        val doc = Document(w, h)
        doc.paperType = PaperType.FINE
        val layer = doc.createLayer("p")
        doc.layers.add(layer)
        val b = brush.copy()
        b.size = brush.size.coerceIn(3f, h * 0.36f)
        b.stabilizer = 0f
        b.scatter = min(b.scatter, 0.1f)
        if (b.opacity < 0.35f) b.opacity = 0.35f
        val e = StrokeEngine(doc, layer, b, ToolKind.PAINT, 0xFF2E2C28.toInt(), 1f, false)
        val n = 80
        for (i in 0..n) {
            val t = i / n.toFloat()
            val x = w * 0.06f + t * w * 0.88f
            val y = h / 2f + sin(t * PI * 2).toFloat() * h * 0.2f
            val p = sin(t * PI).toFloat() * 0.85f + 0.15f
            if (i == 0) e.begin(x, y, p, 0f, 0f) else e.add(x, y, p, 0f, 0f)
        }
        e.end()
        val out = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val c = Canvas(out)
        for (ty in 0 until doc.rows) for (tx in 0 until doc.cols) {
            val t = layer.tiles[ty * doc.cols + tx] ?: continue
            c.drawBitmap(t.bitmap, tx * TILE.toFloat(), ty * TILE.toFloat(), null)
        }
        return out
    }
}


/** Imported brush tips (black with alpha), kept in memory once loaded. */
object TipCache {
    private val map = object : LinkedHashMap<String, Bitmap>(16, 0.75f, true) {
        override fun removeEldestEntry(eldest: MutableMap.MutableEntry<String, Bitmap>?) = size > 24
    }
    @Synchronized fun get(path: String): Bitmap? = map[path] ?: try {
        android.graphics.BitmapFactory.decodeFile(path)?.also { map[path] = it }
    } catch (e: Throwable) { null }
}

/** Imported grain / pattern textures turned into a coloured, alpha-shaped tile. */
object PatternGrain {
    // LRU like `cache`: the old unbounded map kept one full-size IntArray per path forever.
    private val heights = object : LinkedHashMap<String, Pair<IntArray, IntArray>>(16, 0.75f, true) {
        override fun removeEldestEntry(eldest: MutableMap.MutableEntry<String, Pair<IntArray, IntArray>>?) = size > 16
    }
    private val cache = object : LinkedHashMap<String, Bitmap>(8, 0.75f, true) {
        override fun removeEldestEntry(eldest: MutableMap.MutableEntry<String, Bitmap>?) = size > 10
    }

    @Synchronized fun colored(path: String, color: Int, amount: Float): Bitmap? {
        val q = (amount * 20f).roundToInt().coerceIn(0, 20)
        val key = "$path:$color:$q"
        cache[key]?.let { return it }
        val hv = heights.getOrPut(path) {
            val b = android.graphics.BitmapFactory.decodeFile(path) ?: return null
            // Downscale before reading pixels: a multi-MP grain file used to allocate w*h ints.
            val s = min(1f, 256f / max(b.width, b.height))
            val src = if (s < 1f) android.graphics.Bitmap.createScaledBitmap(b, max(1, (b.width * s).toInt()), max(1, (b.height * s).toInt()), true).also { b.recycle() } else b
            val px = IntArray(src.width * src.height)
            src.getPixels(px, 0, src.width, 0, 0, src.width, src.height)
            val res = Pair(intArrayOf(src.width, src.height), IntArray(px.size) { (px[it] shr 16) and 255 })
            src.recycle()
            res
        }
        val w = hv.first[0]; val h = hv.first[1]
        val g = q / 20f
        val rgb = color and 0x00FFFFFF
        val out = IntArray(w * h) { i ->
            val a = (1f - g + g * (hv.second[i] / 255f)).coerceIn(0f, 1f)
            ((a * 255f).toInt() shl 24) or rgb
        }
        val bmp = Bitmap.createBitmap(out, w, h, Bitmap.Config.ARGB_8888)
        cache[key] = bmp
        return bmp
    }
}
