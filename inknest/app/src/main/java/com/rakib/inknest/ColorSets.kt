package com.rakib.inknest

/** v8 step 5 — the user's colour sets, shared by the full Color Studio panel
 *  and the floating colour-set panel on the quick strip. User sets are stored
 *  as one JSON object (set name → colours) in prefs; built-in sets are never
 *  written. The set names come from strings, so a store is built per use
 *  (ColorPanel and DrawActivity each make one) instead of kept globally. */
class ColorSetStore(
    private val prefs: Prefs,
    private val basicName: String,
    private val graphiteName: String,
    private val skinName: String,
    private val mineName: String
) {
    fun builtIn(): LinkedHashMap<String, IntArray> = linkedMapOf(
        basicName to BASIC,
        graphiteName to GRAPHITE,
        skinName to SKIN
    )

    fun userSets(): LinkedHashMap<String, MutableList<Int>> {
        val out = LinkedHashMap<String, MutableList<Int>>()
        val raw = prefs.palettes
        if (raw.isEmpty()) {
            // first run: keep colours saved by the old version
            val mine = prefs.mySwatches
            if (mine.isNotEmpty()) out[mineName] = mine.toMutableList()
            saveSets(out)
            return out
        }
        try {
            val o = org.json.JSONObject(raw)
            // Parse into a temporary map and only return it whole: the old code returned the
            // partially-filled map on a mid-parse failure, and the next save then permanently
            // deleted every set that had not been parsed yet.
            val parsed = LinkedHashMap<String, MutableList<Int>>()
            for (k in o.keys()) {
                val arr = o.getJSONArray(k)
                parsed[k] = (0 until arr.length()).map { arr.getInt(it) }.toMutableList()
            }
            return parsed
        } catch (_: Exception) { }
        return out
    }

    fun saveSets(sets: Map<String, List<Int>>) {
        val o = org.json.JSONObject()
        for ((k, v) in sets) o.put(k, org.json.JSONArray(v))
        prefs.palettes = o.toString()
    }

    fun activeName(): String {
        val n = prefs.activePalette
        return if (n.isNotEmpty() && (builtIn().containsKey(n) || userSets().containsKey(n))) n else basicName
    }

    fun colorsOf(name: String): IntArray = builtIn()[name] ?: userSets()[name]?.toIntArray() ?: BASIC

    fun isUserSet(name: String): Boolean = userSets().containsKey(name)

    /** A set name is usable when it is not blank and does not collide with a built-in set
     *  (which colorsOf() would prefer) or another user set (which it would overwrite). */
    fun isSetNameFree(n: String): Boolean {
        val t = n.trim()
        return t.isNotEmpty() && !builtIn().containsKey(t) && !userSets().containsKey(t)
    }

    /** Adds [color] to a user set (no duplicates). False when the set is built-in. */
    fun addColor(name: String, color: Int): Boolean {
        val sets = userSets()
        val l = sets[name] ?: return false
        if (!l.contains(color)) { l.add(color); saveSets(sets) }
        return true
    }

    /** Removes [color] from a user set (no-op for built-in sets). */
    fun removeColor(name: String, color: Int) {
        val sets = userSets()
        if (sets[name]?.remove(color) == true) saveSets(sets)
    }

    /** The user set colours land in when a built-in set is showing: the
     *  colour is added to "My colours" (created if needed) and that set
     *  becomes the active one. Returns the set name. */
    fun addToMine(color: Int): String {
        val sets = userSets()
        val l = sets.getOrPut(mineName) { mutableListOf() }
        if (!l.contains(color)) { l.add(color); saveSets(sets) }
        prefs.activePalette = mineName
        return mineName
    }

    companion object {
        val GRAPHITE = intArrayOf(0xFFFFFFFF.toInt(), 0xFFE6E6E6.toInt(), 0xFFCCCCCC.toInt(), 0xFFB0B0B0.toInt(), 0xFF949494.toInt(),
            0xFF777777.toInt(), 0xFF5C5C5C.toInt(), 0xFF424242.toInt(), 0xFF2B2B2E.toInt(), 0xFF121212.toInt())
        val SKIN = intArrayOf(0xFFFDE7D6.toInt(), 0xFFF5CFB3.toInt(), 0xFFE9B48F.toInt(), 0xFFD49A73.toInt(), 0xFFB97C57.toInt(),
            0xFF96603F.toInt(), 0xFF6E432A.toInt(), 0xFF4A2C1C.toInt(), 0xFFF2B8A2.toInt(), 0xFFC97B6B.toInt())
        val BASIC = intArrayOf(0xFF1F1E1B.toInt(), 0xFFEF4444.toInt(), 0xFF3B82F6.toInt(), 0xFF2563EB.toInt(), 0xFF14B8A6.toInt(),
            0xFF22C55E.toInt(), 0xFFF59E0B.toInt(), 0xFFF97316.toInt(), 0xFFFBBF24.toInt(), 0xFFA3E635.toInt(),
            0xFF84CC16.toInt(), 0xFF16A34A.toInt(), 0xFF4ADE80.toInt(), 0xFFEAB308.toInt(), 0xFFFDE047.toInt(),
            0xFFFB7185.toInt(), 0xFFE11D48.toInt(), 0xFFC026D3.toInt(), 0xFF9333EA.toInt(), 0xFF6366F1.toInt())
    }
}
