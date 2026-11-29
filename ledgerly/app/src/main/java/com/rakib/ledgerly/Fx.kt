package com.rakib.ledgerly

import android.content.Context
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId

/** One day's exchange rates: units of each currency per 1 USD. */
data class RateTable(val date: String, val fetchedAt: Long, val updatedAt: Long, val source: String, val rates: Map<String, Double>)

/**
 * Exchange rates and conversion.
 *
 * Every expense keeps its own amount and currency forever. Conversion only happens when showing:
 * - Rate Lock OFF: everything is converted with today's (latest) rates.
 * - Rate Lock ON: each expense uses the rate table locked on the day it was saved, and totals
 *   add up those individually converted amounts (never "total × today's rate").
 */
object Fx {
    private const val URL_LATEST = "https://open.er-api.com/v6/latest/USD"
    const val SOURCE = "ExchangeRate-API (open.er-api.com)"
    private const val CACHE_MS = 24L * 3600 * 1000

    private lateinit var file: File
    val tables = mutableStateMapOf<String, RateTable>()
    var fetching by mutableStateOf(false)
        private set
    /** True when the last refresh failed and we are showing saved (older) rates. */
    var offline by mutableStateOf(false)
        private set

    /** Most recent rates (used when Rate Lock is off). Day tables in [tables] are kept as first locked. */
    var live by mutableStateOf<RateTable?>(null)
        private set

    val latest: RateTable? get() = live ?: tables.values.maxByOrNull { it.fetchedAt }

    fun init(ctx: Context) {
        if (::file.isInitialized) return
        file = File(ctx.filesDir, "rates.json")
        try {
            if (file.exists()) {
                val root = JSONObject(file.readText())
                val arr = root.optJSONArray("tables") ?: JSONArray()
                for (i in 0 until arr.length()) parse(arr.getJSONObject(i))?.let { tables[it.date] = it }
                root.optJSONObject("live")?.let { live = parse(it) }
            }
        } catch (_: Exception) {}
    }

    private fun parse(o: JSONObject): RateTable? {
        val r = o.optJSONObject("rates") ?: return null
        val m = HashMap<String, Double>()
        r.keys().forEach { k -> m[k] = r.optDouble(k) }
        if (m.isEmpty()) return null
        return RateTable(o.optString("date"), o.optLong("fetchedAt"), o.optLong("updatedAt"), o.optString("source", SOURCE), m)
    }

    fun toJson(t: RateTable): JSONObject {
        val r = JSONObject(); t.rates.forEach { (k, v) -> r.put(k, v) }
        return JSONObject().put("date", t.date).put("fetchedAt", t.fetchedAt).put("updatedAt", t.updatedAt).put("source", t.source).put("rates", r)
    }

    private fun save() {
        val arr = JSONArray(); tables.values.sortedBy { it.date }.forEach { arr.put(toJson(it)) }
        val root = JSONObject().put("tables", arr)
        live?.let { root.put("live", toJson(it)) }
        try { file.writeText(root.toString()) } catch (_: Exception) {}
    }

    private fun todayKey() = LocalDate.now().toString()

    /** Fetches today's rates unless we already have a table younger than 24 hours. */
    suspend fun refresh(force: Boolean = false): Boolean {
        val l = latest
        if (!force && l != null && System.currentTimeMillis() - l.fetchedAt < CACHE_MS && tables.containsKey(todayKey())) return true
        if (fetching) return false
        fetching = true
        return try {
            val t = withContext(Dispatchers.IO) {
                val c = URL(URL_LATEST).openConnection() as HttpURLConnection
                try {
                    c.connectTimeout = 12_000; c.readTimeout = 15_000
                    val text = c.inputStream.bufferedReader().use { it.readText() }
                    val o = JSONObject(text)
                    if (o.optString("result") != "success") throw Exception("bad result")
                    val rates = o.getJSONObject("rates")
                    val m = HashMap<String, Double>()
                    rates.keys().forEach { k -> m[k] = rates.getDouble(k) }
                    RateTable(todayKey(), System.currentTimeMillis(), o.optLong("time_last_update_unix") * 1000, SOURCE, m)
                } finally { c.disconnect() }
            }
            live = t
            if (!tables.containsKey(t.date)) tables[t.date] = t   // the first table of a day is the one expenses lock onto
            save()
            offline = false
            true
        } catch (_: Exception) {
            offline = true
            false
        } finally {
            fetching = false
        }
    }

    /** Key to lock onto a newly saved expense: today's table if we have it, else the latest one. */
    fun lockKey(): String = if (tables.containsKey(todayKey())) todayKey() else latest?.date ?: ""

    /** Table for a past day when no table was locked: the first table on/after that day, else the latest. */
    private fun tableNear(date: LocalDate): RateTable? {
        val key = date.toString()
        return tables.values.filter { it.date >= key }.minByOrNull { it.date } ?: latest
    }

    /** Units of [to] per 1 unit of [from] in [t], or null if unknown. */
    fun rate(t: RateTable?, from: String, to: String): Double? {
        if (from == to) return 1.0
        if (t == null) return null
        val f = t.rates[from] ?: return null
        val tt = t.rates[to] ?: return null
        if (f <= 0.0) return null
        return tt / f
    }

    /** The table used to show [e] under the current setting. */
    fun tableFor(e: Expense): RateTable? =
        if (Prefs.rateLock) (tables[e.rateDate] ?: tableNear(e.date)) else latest

    /** True when Rate Lock is on but this entry had no locked table (an older or offline entry). */
    fun approximate(e: Expense): Boolean = Prefs.rateLock && e.currency != Prefs.currencyCode && !tables.containsKey(e.rateDate)

    /** The entry's amount in the display currency. Falls back to the plain amount if no rates are known yet. */
    fun convert(e: Expense): Double {
        val to = Prefs.currencyCode
        if (e.currency == to) return e.amount
        val r = rate(tableFor(e), e.currency, to) ?: return e.amount
        return e.amount * r
    }

    /** Converts a plain amount with the latest rates (for previews). */
    fun convertLatest(amount: Double, from: String, to: String): Double? = rate(latest, from, to)?.let { amount * it }

    fun updatedLabel(t: RateTable?): String {
        if (t == null) return S.ratesNone
        val ts = if (t.updatedAt > 0) t.updatedAt else t.fetchedAt
        val dt = Instant.ofEpochMilli(ts).atZone(ZoneId.systemDefault())
        return dateShort(dt.toLocalDate()) + ", " + clock(dt.toLocalTime())
    }

    /* ---- sync helpers ---- */

    fun allJson(): JSONArray { val a = JSONArray(); tables.values.forEach { a.put(toJson(it).put("id", it.date).put("updated", it.fetchedAt)) }; return a }

    fun applyRemote(arr: JSONArray) {
        var changed = false
        for (i in 0 until arr.length()) {
            val t = parse(arr.optJSONObject(i) ?: continue) ?: continue
            if (t.date.isBlank()) continue
            val cur = tables[t.date]
            if (cur == null) { tables[t.date] = t; changed = true }   // a locked table never needs replacing
        }
        if (changed) save()
    }
}

/** Formats an amount in a specific currency (its own symbol), e.g. an entry's original amount. */
fun moneyIn(a: Double, code: String): String {
    val sym = Currencies.byCode(code)?.symbol ?: "$code "
    val df = java.text.DecimalFormat("#,##0.##", java.text.DecimalFormatSymbols(java.util.Locale.US))
    return digits(sym + df.format(a))
}
