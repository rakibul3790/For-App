package com.rakib.inknest

import android.graphics.Bitmap
import android.graphics.BlendMode
import android.graphics.Canvas
import android.graphics.Color
import android.graphics.ColorMatrix
import java.util.UUID
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.floor
import kotlin.math.max
import kotlin.math.min
import kotlin.math.pow
import kotlin.math.roundToInt
import kotlin.math.sin

const val TILE = 256

// ---------------------------------------------------------------- paper

enum class PaperType { NONE, FINE, MEDIUM, ROUGH, COLD_PRESS, CANVAS }

/** Procedural, seamless paper textures: shown on the canvas and used as brush grain. */
object Paper {
    const val SIZE = 256
    private val heightCache = HashMap<PaperType, FloatArray>()
    private val displayCache = HashMap<PaperType, Bitmap>()
    private val grainCache = object : LinkedHashMap<String, Bitmap>(8, 0.75f, true) {
        override fun removeEldestEntry(eldest: MutableMap.MutableEntry<String, Bitmap>?): Boolean = size > 10
    }

    private fun hash(x: Int, y: Int, seed: Int): Float {
        var h = x * 374761393 + y * 668265263 + seed * 1442695041
        h = (h xor (h ushr 13)) * 1274126177
        h = h xor (h ushr 16)
        return (h and 0x7fffffff) / 2147483647f
    }

    private fun valueNoise(x: Float, y: Float, period: Int, seed: Int): Float {
        val xi = floor(x).toInt(); val yi = floor(y).toInt()
        val fx = x - xi; val fy = y - yi
        val sx = fx * fx * (3 - 2 * fx); val sy = fy * fy * (3 - 2 * fy)
        val a = hash(Math.floorMod(xi, period), Math.floorMod(yi, period), seed)
        val b = hash(Math.floorMod(xi + 1, period), Math.floorMod(yi, period), seed)
        val c = hash(Math.floorMod(xi, period), Math.floorMod(yi + 1, period), seed)
        val d = hash(Math.floorMod(xi + 1, period), Math.floorMod(yi + 1, period), seed)
        val top = a + (b - a) * sx
        val bottom = c + (d - c) * sx
        return top + (bottom - top) * sy
    }

    private fun fbm(px: Int, py: Int, basePeriod: Int, octaves: Int, seed: Int, billow: Boolean): Float {
        var sum = 0f; var amp = 1f; var norm = 0f; var period = basePeriod
        for (o in 0 until octaves) {
            val scale = period.toFloat() / SIZE
            var n = valueNoise(px * scale, py * scale, period, seed + o * 31)
            if (billow) n = abs(n * 2f - 1f)
            sum += n * amp; norm += amp; amp *= 0.55f
            period = min(period * 2, SIZE)
        }
        return sum / norm
    }

    private fun generate(type: PaperType): FloatArray {
        val out = FloatArray(SIZE * SIZE)
        for (y in 0 until SIZE) for (x in 0 until SIZE) {
            out[y * SIZE + x] = when (type) {
                PaperType.NONE, PaperType.FINE -> fbm(x, y, 64, 3, 11, false) * 0.65f + hash(x, y, 5) * 0.35f
                PaperType.MEDIUM -> fbm(x, y, 32, 4, 23, false) * 0.8f + hash(x, y, 7) * 0.2f
                PaperType.ROUGH -> fbm(x, y, 16, 5, 37, false) * 0.85f + hash(x, y, 9) * 0.15f
                PaperType.COLD_PRESS -> fbm(x, y, 8, 5, 41, true) * 0.7f + fbm(x, y, 64, 2, 43, false) * 0.3f
                PaperType.CANVAS -> {
                    val weave = if (((x / 8) + (y / 8)) % 2 == 0)
                        0.5f + 0.5f * sin(y * PI / 8).toFloat()
                    else 0.5f + 0.5f * sin(x * PI / 8).toFloat()
                    weave * 0.7f + fbm(x, y, 32, 3, 47, false) * 0.3f
                }
            }
        }
        var mn = 1f; var mx = 0f
        for (v in out) { if (v < mn) mn = v; if (v > mx) mx = v }
        val r = max(1e-4f, mx - mn)
        for (i in out.indices) out[i] = (out[i] - mn) / r
        return out
    }

    @Synchronized
    fun heights(type: PaperType): FloatArray = heightCache.getOrPut(type) { generate(type) }

    /** Brush grain: the brush colour with alpha shaped by the paper's peaks and valleys. */
    @Synchronized
    fun grainBitmap(type: PaperType, color: Int, amount: Float): Bitmap {
        val q = (amount * 20f).roundToInt().coerceIn(0, 20)
        val key = "${type.name}:$color:$q"
        grainCache[key]?.let { return it }
        val h = heights(if (type == PaperType.NONE) PaperType.FINE else type)
        val g = q / 20f
        val rgb = color and 0x00FFFFFF
        val px = IntArray(SIZE * SIZE)
        for (i in px.indices) {
            val f = ((h[i] - 0.3f) / 0.7f).coerceIn(0f, 1f).pow(0.85f)
            val a = (1f - g + g * f).coerceIn(0f, 1f)
            px[i] = ((a * 255f).toInt() shl 24) or rgb
        }
        val bmp = Bitmap.createBitmap(px, SIZE, SIZE, Bitmap.Config.ARGB_8888)
        grainCache[key] = bmp
        return bmp
    }

    /** Subtle shading drawn over the paper colour so the texture is visible on the canvas. */
    @Synchronized
    fun displayBitmap(type: PaperType): Bitmap? {
        if (type == PaperType.NONE) return null
        return displayCache.getOrPut(type) {
            val h = heights(type)
            val strength = when (type) {
                PaperType.FINE -> 0.10f; PaperType.MEDIUM -> 0.14f; PaperType.ROUGH -> 0.2f
                PaperType.COLD_PRESS -> 0.18f; PaperType.CANVAS -> 0.2f; PaperType.NONE -> 0f
            }
            val px = IntArray(SIZE * SIZE)
            for (i in px.indices) px[i] = (((1f - h[i]) * strength * 255f).toInt() shl 24) or 0x3A2F25
            Bitmap.createBitmap(px, SIZE, SIZE, Bitmap.Config.ARGB_8888)
        }
    }
}

// ---------------------------------------------------------------- document

class Tile(val bitmap: Bitmap) {
    private var cv: Canvas? = null
    val canvas: Canvas get() = cv ?: Canvas(bitmap).also { cv = it }

    init { bitmap.setHasMipMap(true) }

    fun copy(): Tile = Tile(bitmap.copy(Bitmap.Config.ARGB_8888, true))

    companion object {
        fun blank(): Tile = Tile(Bitmap.createBitmap(TILE, TILE, Bitmap.Config.ARGB_8888))
    }
}

enum class LayerBlend(val label: String, val mode: BlendMode) {
    NORMAL("Normal", BlendMode.SRC_OVER),
    MULTIPLY("Multiply", BlendMode.MULTIPLY),
    SCREEN("Screen", BlendMode.SCREEN),
    OVERLAY("Overlay", BlendMode.OVERLAY),
    SOFT_LIGHT("Soft Light", BlendMode.SOFT_LIGHT),
    HARD_LIGHT("Hard Light", BlendMode.HARD_LIGHT),
    DARKEN("Darken", BlendMode.DARKEN),
    LIGHTEN("Lighten", BlendMode.LIGHTEN),
    COLOR_DODGE("Color Dodge", BlendMode.COLOR_DODGE),
    COLOR_BURN("Color Burn", BlendMode.COLOR_BURN),
    ADD("Add", BlendMode.PLUS),
    DIFFERENCE("Difference", BlendMode.DIFFERENCE),
    EXCLUSION("Exclusion", BlendMode.EXCLUSION),
    HUE("Hue", BlendMode.HUE),
    SATURATION("Saturation", BlendMode.SATURATION),
    COLOR("Color", BlendMode.COLOR),
    LUMINOSITY("Luminosity", BlendMode.LUMINOSITY);

    companion object {
        fun of(name: String?): LayerBlend = values().firstOrNull { it.name == name } ?: NORMAL
    }
}

/** v8 step 10 — non-destructive adjustment data: hue / saturation /
 *  brightness / contrast / warmth (-1..1), invert, black & white, and whether
 *  the effect is on. It lives on an adjustment layer instead of pixels: the
 *  layer has no tiles, and the adjustments apply to everything below it at
 *  draw time (see Renderer.drawLayers), so they stay editable and undoable. */
data class AdjData(
    var hue: Float = 0f, var saturation: Float = 0f, var brightness: Float = 0f,
    var contrast: Float = 0f, var warmth: Float = 0f,
    var invert: Boolean = false, var gray: Boolean = false, var enabled: Boolean = true
) {
    val isIdentity: Boolean get() =
        hue == 0f && saturation == 0f && brightness == 0f && contrast == 0f && warmth == 0f && !invert && !gray

    /** The colour matrix for these settings. [strength] 0..1 fades the effect
     *  toward no change — the layer opacity scales the adjustment this way. */
    fun matrix(strength: Float = 1f): ColorMatrix =
        build(hue, saturation, brightness, contrast, warmth, invert, gray, strength)

    companion object {
        /** Builds the matrix from raw values. The destructive Adjust panel
         *  delegates here too, so both paths can never drift apart. */
        fun build(
            hue: Float, saturation: Float, brightness: Float, contrast: Float, warmth: Float,
            invert: Boolean, gray: Boolean, strength: Float = 1f
        ): ColorMatrix {
            val m = ColorMatrix()
            if (gray) m.setSaturation(0f) else m.setSaturation(1f + saturation)
            if (hue != 0f) {
                val deg = hue * 180f
                val h = ColorMatrix()
                // rotate about the grey axis (approximation via YIQ-like rotation)
                val c = kotlin.math.cos(Math.toRadians(deg.toDouble())).toFloat()
                val s = kotlin.math.sin(Math.toRadians(deg.toDouble())).toFloat()
                val lr = 0.213f; val lg = 0.715f; val lb = 0.072f
                h.set(floatArrayOf(
                    lr + c * (1 - lr) + s * -lr, lg + c * -lg + s * -lg, lb + c * -lb + s * (1 - lb), 0f, 0f,
                    lr + c * -lr + s * 0.143f, lg + c * (1 - lg) + s * 0.14f, lb + c * -lb + s * -0.283f, 0f, 0f,
                    lr + c * -lr + s * -(1 - lr), lg + c * -lg + s * lg, lb + c * (1 - lb) + s * lb, 0f, 0f,
                    0f, 0f, 0f, 1f, 0f))
                m.postConcat(h)
            }
            val ct = 1f + contrast
            val br = brightness * 100f
            val off = 128f * (1 - ct) + br
            m.postConcat(ColorMatrix(floatArrayOf(
                ct, 0f, 0f, 0f, off,
                0f, ct, 0f, 0f, off,
                0f, 0f, ct, 0f, off,
                0f, 0f, 0f, 1f, 0f)))
            if (warmth != 0f) {
                val w = warmth * 30f
                m.postConcat(ColorMatrix(floatArrayOf(
                    1f, 0f, 0f, 0f, w,
                    0f, 1f, 0f, 0f, w * 0.3f,
                    0f, 0f, 1f, 0f, -w,
                    0f, 0f, 0f, 1f, 0f)))
            }
            if (invert) m.postConcat(ColorMatrix(floatArrayOf(
                -1f, 0f, 0f, 0f, 255f,
                0f, -1f, 0f, 0f, 255f,
                0f, 0f, -1f, 0f, 255f,
                0f, 0f, 0f, 1f, 0f)))
            if (strength < 0.999f) {
                // Fade toward identity: result = identity + (m - identity) * strength.
                val a = m.array
                val out = FloatArray(20)
                for (i in 0 until 20) {
                    val id = if (i % 6 == 0) 1f else 0f // diagonal of the 4x5 matrix
                    out[i] = id + (a[i] - id) * strength
                }
                return ColorMatrix(out)
            }
            return m
        }
    }
}

data class LayerProps(
    val name: String, val opacity: Float, val blend: LayerBlend, val visible: Boolean,
    val locked: Boolean, val alphaLock: Boolean, val clipping: Boolean, val reference: Boolean,
    val group: String = "", val maskVisible: Boolean = true
)

/** A folder of layers. Its members are always next to each other in the layer list. */
class LayerGroup(val uid: String, var name: String) {
    var visible = true
    var opacity = 1f
    var blend = LayerBlend.NORMAL
    var collapsed = false
    fun snapshot() = GroupState(name, visible, opacity, blend, collapsed)
    fun restore(s: GroupState) { name = s.name; visible = s.visible; opacity = s.opacity; blend = s.blend; collapsed = s.collapsed }
}

data class GroupState(val name: String, val visible: Boolean, val opacity: Float, val blend: LayerBlend, val collapsed: Boolean)

/** v8 step 4 — editable text stored on a layer (never rasterized): the string,
 *  font, size, colour, position and rotation, so the text can be re-edited,
 *  moved and saved. [x]/[y] are the top-left corner of the text in doc px.
 *  [rotation] is stored (default 0) but no UI rotates text yet. */
data class TextData(
    var text: String, var font: String, var size: Float, var color: Int,
    var bold: Boolean, var italic: Boolean, var x: Float, var y: Float, var rotation: Float = 0f
) {
    companion object {
        const val FONT_SANS = "sans"
        const val FONT_SERIF = "serif"
        const val FONT_MONO = "mono"
        fun of(font: String): String = when (font) { FONT_SERIF, FONT_MONO -> font else -> FONT_SANS }
    }
}

class Layer(val uid: String, var name: String, val cols: Int, val rows: Int) {
    val tiles: Array<Tile?> = arrayOfNulls(cols * rows)
    var opacity = 1f
    var blend = LayerBlend.NORMAL
    var visible = true
    var locked = false
    var alphaLock = false
    var clipping = false
    var reference = false
    /** uid of the [LayerGroup] this layer is in, or "" */
    var group = ""
    /** Tile indexes changed since the last save (null tile = file to delete). */
    val dirty = HashSet<Int>()
    var thumb: Bitmap? = null
    var thumbDirty = true
    /** Live preview of an adjustment (not saved until applied). */
    var previewFilter: android.graphics.ColorFilter? = null
    /** v8 step 10 — adjustment data: non-null when this is an adjustment
     *  layer (no pixels of its own; its settings apply to the layers below). */
    var adjustment: AdjData? = null
    /** True when this layer holds adjustments instead of (only) pixels. */
    val isAdjustment: Boolean get() = adjustment != null
    /** v8 step 4 — editable text on this layer, or null for a plain raster layer. */
    var text: TextData? = null
    /** True when this layer holds editable text instead of (only) pixels. */
    val isText: Boolean get() = text != null
    /** v8 step 5 — layer mask, on the same tile grid as the layer. A mask tile
     *  pixel's ALPHA is how much of the layer it hides (black paint = hide,
     *  white paint = reveal, by erasing mask alpha). A missing tile hides
     *  nothing, so a fresh mask starts fully revealing and costs no memory
     *  until it is painted on. */
    val maskTiles: Array<Tile?> = arrayOfNulls(cols * rows)
    var hasMask = false
    var maskVisible = true
    /** Session-only: while true, brush strokes paint this mask instead of the layer. */
    var maskActive = false
    /** Session-only: false = paint black (hide), true = paint white (reveal). */
    var maskPaintWhite = false
    /** Tile indexes changed since the last save (null tile = file to delete). */
    val maskDirty = HashSet<Int>()
    var maskThumb: Bitmap? = null

    fun markAllDirty() { for (i in tiles.indices) dirty.add(i); thumbDirty = true }
    fun props() = LayerProps(name, opacity, blend, visible, locked, alphaLock, clipping, reference, group, maskVisible)
    fun apply(p: LayerProps) {
        name = p.name; opacity = p.opacity; blend = p.blend; visible = p.visible
        locked = p.locked; alphaLock = p.alphaLock; clipping = p.clipping; reference = p.reference
        group = p.group; maskVisible = p.maskVisible
        thumbDirty = true
    }

    fun duplicate(newName: String): Layer {
        val l = Layer(newUid(), newName, cols, rows)
        for (i in tiles.indices) l.tiles[i] = tiles[i]?.copy()
        l.apply(props().copy(name = newName))
        l.text = text?.copy()
        // v8 step 10 — a duplicate keeps the adjustment settings (enabled state included).
        l.adjustment = adjustment?.copy()
        // v8 step 5 — a duplicate keeps the mask (paint and visibility), but
        // not the session-only "paint on mask" state.
        for (i in maskTiles.indices) l.maskTiles[i] = maskTiles[i]?.copy()
        l.hasMask = hasMask
        l.maskVisible = maskVisible
        l.maskDirty.addAll(maskDirty)
        l.markAllDirty()
        return l
    }

    companion object {
        fun newUid(): String = UUID.randomUUID().toString().replace("-", "").take(12)
    }
}

class Document(val width: Int, val height: Int) {
    val cols = (width + TILE - 1) / TILE
    val rows = (height + TILE - 1) / TILE
    val layers = ArrayList<Layer>()
    var activeIndex = 0
    var paperColor = Color.WHITE
    var paperType = PaperType.NONE
    var paperVisible = true
    /** v8 step 3 — colouring-book mode, persisted per project (see ProjectStore). */
    var colouringMode = false
    /** uid of the layer that holds the line art while colouring mode is on, or null. */
    var lineArtUid: String? = null

    /** The line-art layer, or null when none is designated (old projects: null). */
    fun lineArtLayer(): Layer? = lineArtUid?.let { uid -> layers.find { it.uid == uid } }
    fun isLineArt(l: Layer): Boolean = colouringMode && lineArtUid != null && l.uid == lineArtUid
    /** The layer colour goes on: the topmost layer directly below the line art, or null. */
    fun colourLayer(): Layer? {
        val la = lineArtLayer() ?: return null
        val idx = layers.indexOf(la)
        for (i in idx - 1 downTo 0) return layers[i]
        return null
    }
    /** Colouring mode invariant: the line art always stays the topmost layer, so
     *  brush strokes and fills on the colour layer can never cover the lines.
     *  Called after any layer-stack change; a no-op when the mode is off. */
    fun ensureLineArtOnTop() {
        if (!colouringMode) return
        val la = lineArtLayer() ?: return
        if (layers.lastOrNull() === la) return
        val active = layers.getOrNull(activeIndex)
        layers.remove(la)
        layers.add(la)
        if (active != null) activeIndex = layers.indexOf(active)
    }
    val undo = UndoManager(this)

    /** A document always has at least one layer: undoing a delete back to an empty list used to
     *  crash here (coerceIn(0, -1) throws), so restore the invariant instead of throwing. */
    val active: Layer get() {
        if (layers.isEmpty()) layers.add(createLayer("Layer 1"))
        return layers[activeIndex.coerceIn(0, layers.size - 1)]
    }

    fun createLayer(name: String) = Layer(Layer.newUid(), name, cols, rows)

    val groups = LinkedHashMap<String, LayerGroup>()

    fun groupOf(l: Layer): LayerGroup? = if (l.group.isEmpty()) null else groups[l.group]

    /** False when the layer sits in a hidden folder. */
    fun shownInGroup(l: Layer): Boolean = groupOf(l)?.visible ?: true

    /** Index range of a group's members (bottom..top), or null. */
    fun groupRange(uid: String): IntRange? {
        val first = layers.indexOfFirst { it.group == uid }
        if (first < 0) return null
        var last = first
        while (last + 1 < layers.size && layers[last + 1].group == uid) last++
        return first..last
    }

    /** A new layer put at [idx] joins the folder of the layer under it, so folders stay in one piece. */
    fun adoptGroup(idx: Int) {
        val l = layers.getOrNull(idx) ?: return
        val below = layers.getOrNull(idx - 1)
        val above = layers.getOrNull(idx + 1)
        l.group = when {
            below != null && below.group.isNotEmpty() -> below.group
            // Inserting at the bottom edge of a group (no layer below) must still join it.
            above != null && above.group.isNotEmpty() && (below == null || below.group == above.group) -> above.group
            else -> ""
        }
    }

    /** Group keys of layers that are not in [groups] are dropped; folders split in two are joined back. */
    fun fixGroups() {
        for (l in layers) if (l.group.isNotEmpty() && !groups.containsKey(l.group)) l.group = ""
        val seen = HashSet<String>()
        var prev = ""
        for (l in layers) {
            if (l.group.isNotEmpty() && l.group != prev) {
                if (!seen.add(l.group)) l.group = "" // a second, separate piece leaves the folder
            }
            prev = l.group
        }
    }
    fun bytesPerFullLayer(): Long = cols.toLong() * rows * TILE * TILE * 4

    fun nextLayerName(prefix: String): String {
        var n = layers.size + 1
        while (layers.any { it.name == "$prefix $n" }) n++
        return "$prefix $n"
    }

    /** Rough number of layers that fit in memory at this canvas size. */
    fun maxLayers(): Int = maxLayersFor(width, height)

    companion object {
        fun maxLayersFor(w: Int, h: Int): Int {
            val bytes = ((w + TILE - 1) / TILE).toLong() * ((h + TILE - 1) / TILE) * TILE * TILE * 4
            val budget = Runtime.getRuntime().maxMemory() * 0.62
            return (budget / (bytes * 0.7)).toInt().coerceIn(2, 200)
        }
    }
}

// ---------------------------------------------------------------- undo

abstract class UndoEntry {
    /** Swaps the stored state with the document's state (undo and redo are both a swap). */
    abstract fun swap(doc: Document)
    open val bytes: Long get() = 0L
}

class TileEdit(val layer: Layer) : UndoEntry() {
    val saved = HashMap<Int, Tile?>()
    val isEmpty: Boolean get() = saved.isEmpty()

    fun record(i: Int) {
        if (!saved.containsKey(i)) saved[i] = layer.tiles[i]?.copy()
    }

    override fun swap(doc: Document) {
        for (e in saved.entries) {
            val cur = layer.tiles[e.key]
            layer.tiles[e.key] = e.value
            e.setValue(cur)
            layer.dirty.add(e.key)
        }
        layer.thumbDirty = true
    }

    override val bytes: Long get() = saved.size.toLong() * TILE * TILE * 4
}

class LayerStack(private var list: List<Layer>, private var active: Int) : UndoEntry() {
    override fun swap(doc: Document) {
        val curList = ArrayList(doc.layers)
        val curActive = doc.activeIndex
        doc.layers.clear()
        doc.layers.addAll(list)
        doc.activeIndex = active.coerceIn(0, max(0, doc.layers.size - 1))
        for (l in doc.layers) if (curList.none { it === l }) l.markAllDirty()
        list = curList
        active = curActive
    }
}

class PropsEdit(private val layer: Layer, private var props: LayerProps) : UndoEntry() {
    override fun swap(doc: Document) {
        val cur = layer.props()
        layer.apply(props)
        props = cur
    }
}

/** v8 step 10 — swaps a layer's adjustment data (edit / reset / clear).
 *  Holds copies on both sides: the live data is mutated in place by the
 *  sliders, so keeping a reference would alias and undo would restore the
 *  new values instead of the old ones. */
class AdjEdit(private val layer: Layer, old: AdjData?) : UndoEntry() {
    private var data: AdjData? = old?.copy()
    override fun swap(doc: Document) {
        val cur = layer.adjustment?.copy()
        layer.adjustment = data?.copy()
        data = cur
        layer.thumbDirty = true
    }
}

/** v8 step 4 — swaps a layer's text data (create / edit / move / clear text).
 *  Push after the new data is already on the layer, holding the old data:
 *  undo puts the old text back, redo the new one. */
class TextEdit(private val layer: Layer, private var data: TextData?) : UndoEntry() {
    override fun swap(doc: Document) {
        val cur = layer.text
        layer.text = data
        data = cur
        layer.thumbDirty = true
    }
}

/** v8 step 5 — swaps a layer's mask tiles (paint / delete / apply mask).
 *  [savedHasMask] is swapped too, so undoing a mask delete brings the mask
 *  back and redoing an apply does not resurrect it. Create the edit BEFORE
 *  changing the mask, like TileEdit. */
class MaskTileEdit(private val layer: Layer) : UndoEntry() {
    val saved = HashMap<Int, Tile?>()
    private var savedHasMask = layer.hasMask
    val isEmpty: Boolean get() = saved.isEmpty() && savedHasMask == layer.hasMask

    fun record(i: Int) {
        if (!saved.containsKey(i)) saved[i] = layer.maskTiles[i]?.copy()
    }

    override fun swap(doc: Document) {
        for (e in saved.entries) {
            val cur = layer.maskTiles[e.key]
            layer.maskTiles[e.key] = e.value
            e.setValue(cur)
            layer.maskDirty.add(e.key)
        }
        val curHas = layer.hasMask
        layer.hasMask = savedHasMask
        savedHasMask = curHas
        layer.thumbDirty = true
    }

    override val bytes: Long get() = saved.size.toLong() * TILE * TILE * 4
}

/** v8 step 5 — swaps the colouring-mode state. Flatten turns the mode off
 *  (the Line Art layer is merged in); undo must turn it back on together
 *  with the restored layers. Create BEFORE changing the mode, like PaperEdit. */
class ColouringEdit(private var mode: Boolean, private var uid: String?) : UndoEntry() {
    override fun swap(doc: Document) {
        val m = doc.colouringMode
        val u = doc.lineArtUid
        doc.colouringMode = mode
        doc.lineArtUid = uid
        mode = m
        uid = u
    }
}

class PaperEdit(private var color: Int, private var type: PaperType, private var visible: Boolean) : UndoEntry() {
    override fun swap(doc: Document) {
        val c = doc.paperColor; val t = doc.paperType; val v = doc.paperVisible
        doc.paperColor = color; doc.paperType = type; doc.paperVisible = visible
        color = c; type = t; visible = v
    }
}

class GroupPropsEdit(private val group: LayerGroup, private var state: GroupState) : UndoEntry() {
    override fun swap(doc: Document) {
        val cur = group.snapshot()
        group.restore(state)
        state = cur
    }
}

class GroupEdit(private val items: List<UndoEntry>) : UndoEntry() {
    private var undoNext = true
    override fun swap(doc: Document) {
        val seq = if (undoNext) items.asReversed() else items
        for (e in seq) e.swap(doc)
        undoNext = !undoNext
    }
    override val bytes: Long get() = items.sumOf { it.bytes }
}

class UndoManager(private val doc: Document) {
    private val undoStack = ArrayDeque<UndoEntry>()
    private val redoStack = ArrayDeque<UndoEntry>()
    private val budget: Long = Runtime.getRuntime().maxMemory() / 4
    var onChange: (() -> Unit)? = null

    val canUndo: Boolean get() = undoStack.isNotEmpty()
    val canRedo: Boolean get() = redoStack.isNotEmpty()

    fun push(e: UndoEntry) {
        undoStack.addLast(e)
        redoStack.clear()
        var total = undoStack.sumOf { it.bytes }
        while (undoStack.size > 1 && (undoStack.size > 100 || total > budget)) {
            total -= undoStack.removeFirst().bytes
        }
        onChange?.invoke()
    }

    fun undo(): Boolean {
        val e = undoStack.removeLastOrNull() ?: return false
        e.swap(doc); redoStack.addLast(e); onChange?.invoke(); return true
    }

    fun redo(): Boolean {
        val e = redoStack.removeLastOrNull() ?: return false
        e.swap(doc); undoStack.addLast(e); onChange?.invoke(); return true
    }
}
