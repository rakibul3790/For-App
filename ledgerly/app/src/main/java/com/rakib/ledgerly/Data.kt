package com.rakib.ledgerly

import android.content.Context
import android.content.SharedPreferences
import android.security.keystore.KeyGenParameterSpec
import android.security.keystore.KeyProperties
import android.util.Base64
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.security.KeyStore
import java.security.SecureRandom
import java.time.Instant
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.LocalTime
import java.time.YearMonth
import java.time.ZoneId
import java.util.UUID
import java.util.concurrent.atomic.AtomicLong
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.SecretKeyFactory
import javax.crypto.spec.GCMParameterSpec
import javax.crypto.spec.PBEKeySpec

/* ---------------------------------------------------------------- model */

data class Expense(
    val id: Long,
    val item: String,
    val amount: Double,
    val category: String,
    /** Epoch millis of when the money was spent. The calendar day comes from this. */
    val time: Long,
    val note: String = "",
    /** Last time this entry was created or edited (for cloud sync: newest wins). */
    val updated: Long = time,
    /** Currency the amount was spent in (ISO code). The amount itself is never converted in storage. */
    val currency: String = "BDT",
    /** Date key (yyyy-MM-dd) of the exchange-rate table locked when this was saved; "" if none was available. */
    val rateDate: String = "",
    /** Wallet id the money came out of ("" = cash). */
    val wallet: String = "",
    /** More categories besides [category], comma separated (one expense can be e.g. food + health). */
    val cats: String = "",
) {
    /** Every category of this expense, the main one first. */
    val catKeys: List<String> get() = if (cats.isBlank()) listOf(category) else (listOf(category) + cats.split(',').map { it.trim() }.filter { it.isNotBlank() }).distinct()
    val date: LocalDate get() = Instant.ofEpochMilli(time).atZone(ZoneId.systemDefault()).toLocalDate()
    val clock: LocalTime get() = Instant.ofEpochMilli(time).atZone(ZoneId.systemDefault()).toLocalTime()
    val month: YearMonth get() = YearMonth.from(date)
}

enum class Category(val key: String) {
    GROCERY("grocery"),
    FOOD("food"),
    TRANSPORT("transport"),
    BILLS("bills"),
    MOBILE("mobile"),
    HEALTH("health"),
    SHOPPING("shopping"),
    EDUCATION("education"),
    HOME("home"),
    ENTERTAINMENT("entertainment"),
    GIFTS("gifts"),
    OTHER("other");

    companion object {
        fun of(key: String?): Category = entries.firstOrNull { it.key == key?.trim()?.lowercase() } ?: OTHER
    }
}

fun millisOf(date: LocalDate, time: LocalTime = LocalTime.now()): Long =
    LocalDateTime.of(date, time).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()

/** Sum in the display currency. Each entry is converted on its own (Rate Lock: at its own day's rate). */
fun List<Expense>.total(): Double = sumOf { Fx.convert(it) }

/** A budget/challenge key may name several categories joined with "+": "food+health". */
fun catSet(key: String): Set<String> = key.split('+', ',').map { it.trim() }.filter { it.isNotBlank() }.toSet()

/** The part of this expense that belongs to [keys] (an expense in 2 categories counts half in each, so totals still add up). */
fun Expense.shareOf(keys: Set<String>): Double {
    val ks = catKeys
    val n = ks.count { it in keys }
    return if (n == 0) 0.0 else Fx.convert(this) * n / ks.size
}

/** Spending per category, with multi-category expenses split evenly. */
fun List<Expense>.byCategory(): List<Pair<Category, Double>> {
    val m = HashMap<String, Double>()
    forEach { e -> val ks = e.catKeys; val v = Fx.convert(e) / ks.size; ks.forEach { k -> m[k] = (m[k] ?: 0.0) + v } }
    return m.map { Category.of(it.key) to it.value }.groupBy { it.first }.map { (c, l) -> c to l.sumOf { it.second } }.sortedByDescending { it.second }
}

/** The entry's amount shown in the display currency. */
val Expense.shown: Double get() = Fx.convert(this)

/* ---------------------------------------------------------------- storage */

/**
 * All expenses live in one small JSON file inside the app. Deleted entries leave a small
 * "tombstone" (id → time of deletion) so a deletion also reaches the cloud copy.
 */
object Store {
    private lateinit var file: File
    private val idSeq = AtomicLong(System.currentTimeMillis() * 1000)
    val expenses = mutableStateListOf<Expense>()
    private val tombstones = HashMap<Long, Long>()

    /** Called after every local change (used to schedule a cloud sync). */
    var onChange: (() -> Unit)? = null

    fun init(ctx: Context) {
        if (::file.isInitialized) return
        file = File(ctx.filesDir, "expenses.json")
        load()
    }

    fun newId(): Long = idSeq.incrementAndGet()

    private fun parseExpense(o: JSONObject): Expense = Expense(
        id = o.getLong("id"),
        item = o.optString("item"),
        amount = o.optDouble("amount", 0.0),
        category = o.optString("category", "other"),
        time = o.getLong("time"),
        note = o.optString("note"),
        updated = o.optLong("updated", o.getLong("time")),
        currency = o.optString("currency").ifBlank { Prefs.currencyCode },
        rateDate = o.optString("rateDate"),
        wallet = o.optString("wallet"),
        cats = o.optString("cats"),
    )

    private fun load() {
        expenses.clear(); tombstones.clear()
        if (!file.exists()) return
        try {
            val text = file.readText().trim()
            val arr: JSONArray
            if (text.startsWith("[")) {
                arr = JSONArray(text)                       // v1 file format
            } else {
                val root = JSONObject(text)
                arr = root.optJSONArray("entries") ?: JSONArray()
                root.optJSONObject("tombstones")?.let { t ->
                    t.keys().forEach { k -> k.toLongOrNull()?.let { tombstones[it] = t.optLong(k) } }
                }
            }
            val list = ArrayList<Expense>(arr.length())
            for (i in 0 until arr.length()) list.add(parseExpense(arr.getJSONObject(i)))
            expenses.addAll(list.sortedBy { it.time })
            val maxId = (list.map { it.id } + tombstones.keys).maxOrNull() ?: 0L
            if (maxId >= idSeq.get()) idSeq.set(maxId + 1)
        } catch (_: Exception) {
            try { file.copyTo(File(file.parentFile, "expenses.broken.json"), overwrite = true) } catch (_: Exception) {}
        }
    }

    private fun toJson(e: Expense): JSONObject = JSONObject()
        .put("id", e.id).put("item", e.item).put("amount", e.amount).put("category", e.category)
        .put("time", e.time).put("note", e.note).put("updated", e.updated)
        .put("currency", e.currency).put("rateDate", e.rateDate).put("wallet", e.wallet).put("cats", e.cats)

    private fun save(notify: Boolean = true) {
        val arr = JSONArray()
        for (e in expenses) arr.put(toJson(e))
        val t = JSONObject()
        // keep tombstones for 400 days — long enough for every device to sync
        val cutoff = System.currentTimeMillis() - 400L * 24 * 3600 * 1000
        tombstones.entries.removeAll { it.value < cutoff }
        tombstones.forEach { (k, v) -> t.put(k.toString(), v) }
        val text = JSONObject().put("version", 2).put("entries", arr).put("tombstones", t).toString()
        val tmp = File(file.parentFile, "expenses.json.tmp")
        tmp.writeText(text)
        if (!tmp.renameTo(file)) { file.writeText(text); tmp.delete() }
        if (notify) onChange?.invoke()
    }

    private fun stamp(e: Expense) = e.copy(updated = System.currentTimeMillis())

    fun add(e: Expense) { expenses.add(stamp(e)); save() }

    fun addAll(list: List<Expense>) {
        if (list.isEmpty()) return
        val now = System.currentTimeMillis()
        expenses.addAll(list.map { it.copy(updated = now) }); save()
    }

    fun update(e: Expense) {
        val i = expenses.indexOfFirst { it.id == e.id }
        if (i >= 0) { expenses[i] = stamp(e); save() }
    }

    /** Puts back an entry that was just deleted (undo). */
    fun restore(e: Expense) { tombstones.remove(e.id); expenses.add(stamp(e)); save() }

    fun delete(id: Long) {
        if (expenses.removeAll { it.id == id }) { tombstones[id] = System.currentTimeMillis(); save() }
    }

    fun deleteAll(ids: Collection<Long>) {
        val set = ids.toSet()
        if (expenses.removeAll { it.id in set }) {
            val now = System.currentTimeMillis()
            set.forEach { tombstones[it] = now }
            save()
        }
    }

    fun clear() {
        val now = System.currentTimeMillis()
        expenses.forEach { tombstones[it.id] = now }
        expenses.clear(); save()
    }

    /* ---- cloud sync ---- */

    /** Entries + tombstones changed after [since] (0 = everything), in the API's format. */
    fun changesSince(since: Long): JSONArray {
        val arr = JSONArray()
        for (e in expenses) if (e.updated > since) arr.put(toJson(e).put("id", e.id.toString()))
        for ((id, at) in tombstones) if (at > since) arr.put(JSONObject().put("id", id.toString()).put("deleted", true).put("updated", at))
        return arr
    }

    /** Applies the merged list the server sent back. Newest edit wins on both sides. */
    fun applyRemote(arr: JSONArray) {
        val local = HashMap<Long, Expense>(expenses.size * 2)
        expenses.forEach { local[it.id] = it }
        var changed = false
        for (i in 0 until arr.length()) {
            val o = arr.optJSONObject(i) ?: continue
            val id = o.optString("id").toLongOrNull() ?: continue
            val upd = o.optLong("updated", 0)
            if (o.optBoolean("deleted", false)) {
                val cur = local[id]
                if (cur != null && cur.updated <= upd) { local.remove(id); changed = true }
                if ((tombstones[id] ?: 0L) < upd) tombstones[id] = upd
            } else {
                val dead = tombstones[id]
                if (dead != null && dead >= upd) continue
                val cur = local[id]
                if (cur == null || cur.updated < upd) {
                    local[id] = Expense(
                        id, o.optString("item"), o.optDouble("amount", 0.0), Category.of(o.optString("category")).key,
                        o.optLong("time"), o.optString("note"), upd,
                        o.optString("currency").ifBlank { Prefs.currencyCode }, o.optString("rateDate"), o.optString("wallet"),
                    )
                    tombstones.remove(id)
                    changed = true
                }
            }
        }
        if (changed) {
            val sorted = local.values.sortedBy { it.time }
            expenses.clear(); expenses.addAll(sorted)
            val maxId = sorted.maxOfOrNull { it.id } ?: 0L
            if (maxId >= idSeq.get()) idSeq.set(maxId + 1)
        }
        save(notify = false)
    }

    /** Day and month indexes, rebuilt only when the list changes (keeps big histories fast). */
    val byDate: Map<LocalDate, List<Expense>> by androidx.compose.runtime.derivedStateOf { expenses.groupBy { it.date } }
    val byMonth: Map<java.time.YearMonth, List<Expense>> by androidx.compose.runtime.derivedStateOf { expenses.groupBy { it.month } }
    fun day(d: LocalDate): List<Expense> = byDate[d] ?: emptyList()
    fun inMonth(ym: java.time.YearMonth): List<Expense> = byMonth[ym] ?: emptyList()
    fun onDay(d: LocalDate): List<Expense> = day(d).sortedByDescending { it.time }

    /* ---- CSV backup ---- */

    private fun csvCell(s: String): String =
        if (s.any { it == ',' || it == '"' || it == '\n' || it == '\r' }) "\"" + s.replace("\"", "\"\"") + "\"" else s

    fun toCsv(): String {
        val sb = StringBuilder("id,date,time,item,category,amount,note,currency\n")
        for (e in expenses.sortedBy { it.time }) {
            val t = e.clock
            sb.append(e.id).append(',')
                .append(e.date).append(',')
                .append(String.format(java.util.Locale.US, "%02d:%02d", t.hour, t.minute)).append(',')
                .append(csvCell(e.item)).append(',')
                .append(e.category).append(',')
                .append(java.math.BigDecimal.valueOf(e.amount).stripTrailingZeros().toPlainString()).append(',')
                .append(csvCell(e.note)).append(',')
                .append(e.currency).append('\n')
        }
        return sb.toString()
    }

    private fun parseCsvRows(text: String): List<List<String>> {
        val rows = ArrayList<List<String>>()
        var row = ArrayList<String>()
        val cell = StringBuilder()
        var quoted = false
        var i = 0
        while (i < text.length) {
            val c = text[i]
            if (quoted) {
                if (c == '"') {
                    if (i + 1 < text.length && text[i + 1] == '"') { cell.append('"'); i++ } else quoted = false
                } else cell.append(c)
            } else when (c) {
                '"' -> quoted = true
                ',' -> { row.add(cell.toString()); cell.clear() }
                '\r' -> {}
                '\n' -> { row.add(cell.toString()); cell.clear(); rows.add(row); row = ArrayList() }
                else -> cell.append(c)
            }
            i++
        }
        if (cell.isNotEmpty() || row.isNotEmpty()) { row.add(cell.toString()); rows.add(row) }
        return rows
    }

    /** Returns how many new entries were added. Entries already present (same id) are skipped. */
    fun importCsv(text: String): Int {
        val rows = parseCsvRows(text.removePrefix("\uFEFF"))
        if (rows.isEmpty()) return 0
        val existing = expenses.map { it.id }.toHashSet()
        val added = ArrayList<Expense>()
        val now = System.currentTimeMillis()
        for (r in rows.drop(1)) {
            if (r.size < 6) continue
            try {
                val date = LocalDate.parse(r[1].trim())
                val time = try { LocalTime.parse(r[2].trim()) } catch (_: Exception) { LocalTime.NOON }
                val id = r[0].trim().toLongOrNull() ?: newId()
                if (id in existing) continue
                val amount = r[5].trim().toDoubleOrNull() ?: continue
                val cur = r.getOrElse(7) { "" }.trim().uppercase().ifBlank { Prefs.currencyCode }
                added.add(Expense(id, r[3], amount, Category.of(r[4]).key, millisOf(date, time), r.getOrElse(6) { "" }, now, cur, ""))
                existing.add(id)
                tombstones.remove(id)
            } catch (_: Exception) {}
        }
        if (added.isNotEmpty()) {
            expenses.addAll(added)
            val sorted = expenses.sortedBy { it.time }
            expenses.clear(); expenses.addAll(sorted)
            save()
        }
        return added.size
    }
}

/** Sample expenses on the 5 days before today, so the day-by-day history can be tried out. */
fun seedDemoData() {
    val today = LocalDate.now()
    val samples = listOf(
        listOf(Triple("চাল ৫ কেজি", 380.0, "grocery"), Triple("রিকশা", 40.0, "transport"), Triple("চা ও বিস্কুট", 35.0, "food")),
        listOf(Triple("মোবাইল রিচার্জ", 100.0, "mobile"), Triple("মুরগি", 320.0, "grocery")),
        listOf(Triple("ওষুধ", 150.0, "health"), Triple("দুপুরের খাবার", 120.0, "food"), Triple("বাস ভাড়া", 30.0, "transport"), Triple("ডিম ১ ডজন", 145.0, "grocery")),
        listOf(Triple("বিদ্যুৎ বিল", 850.0, "bills"), Triple("কফি", 80.0, "food")),
        listOf(Triple("শার্ট", 650.0, "shopping"), Triple("সবজি", 90.0, "grocery"), Triple("সিএনজি", 120.0, "transport")),
    )
    val list = ArrayList<Expense>()
    samples.forEachIndexed { i, day ->
        val d = today.minusDays((i + 1).toLong())
        day.forEachIndexed { j, (name, amt, cat) ->
            list.add(Expense(Store.newId(), name, amt, cat, millisOf(d, LocalTime.of(9 + j * 3, 15 + j * 7)), "Demo", currency = "BDT"))
        }
    }
    Store.addAll(list)
}

/* ---------------------------------------------------------------- quick notes */

data class Note(val id: Long, val text: String, val time: Long, val updated: Long = time, val pinned: Boolean = false)

/** Quick notes: things said by voice without a currency, or written by hand. Synced like expenses. */
object Notes {
    private lateinit var file: File
    val list = mutableStateListOf<Note>()
    private val tombstones = HashMap<Long, Long>()
    var onChange: (() -> Unit)? = null

    fun init(ctx: Context) {
        if (::file.isInitialized) return
        file = File(ctx.filesDir, "notes.json")
        try {
            if (file.exists()) {
                val root = JSONObject(file.readText())
                val arr = root.optJSONArray("notes") ?: JSONArray()
                for (i in 0 until arr.length()) {
                    val o = arr.getJSONObject(i)
                    list.add(Note(o.getLong("id"), o.optString("text"), o.getLong("time"), o.optLong("updated", o.getLong("time")), o.optBoolean("pinned")))
                }
                root.optJSONObject("tombstones")?.let { t -> t.keys().forEach { k -> k.toLongOrNull()?.let { tombstones[it] = t.optLong(k) } } }
            }
        } catch (_: Exception) {}
    }

    private fun toJson(n: Note) = JSONObject().put("id", n.id).put("text", n.text).put("time", n.time).put("updated", n.updated).put("pinned", n.pinned)

    private fun save(notify: Boolean = true) {
        val arr = JSONArray(); list.forEach { arr.put(toJson(it)) }
        val t = JSONObject(); tombstones.forEach { (k, v) -> t.put(k.toString(), v) }
        val tmp = File(file.parentFile, "notes.json.tmp")
        tmp.writeText(JSONObject().put("notes", arr).put("tombstones", t).toString())
        if (!tmp.renameTo(file)) { file.writeText(tmp.readText()); tmp.delete() }
        if (notify) onChange?.invoke()
    }

    /** Newest first; pinned on top. */
    val sorted: List<Note> get() = list.sortedWith(compareByDescending<Note> { it.pinned }.thenByDescending { it.time })

    fun add(text: String): Note {
        val now = System.currentTimeMillis()
        val n = Note(Store.newId(), text.trim(), now, now)
        list.add(n); save(); return n
    }

    fun update(n: Note) {
        val i = list.indexOfFirst { it.id == n.id }
        if (i >= 0) { list[i] = n.copy(updated = System.currentTimeMillis()); save() }
    }

    fun delete(id: Long) { if (list.removeAll { it.id == id }) { tombstones[id] = System.currentTimeMillis(); save() } }

    fun restore(n: Note) { tombstones.remove(n.id); list.add(n.copy(updated = System.currentTimeMillis())); save() }

    fun changesSince(since: Long): JSONArray {
        val arr = JSONArray()
        for (n in list) if (n.updated > since) arr.put(toJson(n).put("id", n.id.toString()))
        for ((id, at) in tombstones) if (at > since) arr.put(JSONObject().put("id", id.toString()).put("deleted", true).put("updated", at))
        return arr
    }

    fun applyRemote(arr: JSONArray) {
        val local = HashMap<Long, Note>(); list.forEach { local[it.id] = it }
        var changed = false
        for (i in 0 until arr.length()) {
            val o = arr.optJSONObject(i) ?: continue
            val id = o.optString("id").toLongOrNull() ?: continue
            val upd = o.optLong("updated", 0)
            if (o.optBoolean("deleted", false)) {
                val cur = local[id]
                if (cur != null && cur.updated <= upd) { local.remove(id); changed = true }
                if ((tombstones[id] ?: 0L) < upd) tombstones[id] = upd
            } else {
                val dead = tombstones[id]
                if (dead != null && dead >= upd) continue
                val cur = local[id]
                if (cur == null || cur.updated < upd) {
                    local[id] = Note(id, o.optString("text"), o.optLong("time"), upd, o.optBoolean("pinned"))
                    changed = true
                }
            }
        }
        if (changed) { list.clear(); list.addAll(local.values) }
        save(notify = false)
    }
}

/* ---------------------------------------------------------------- settings */

object Prefs {
    private lateinit var sp: SharedPreferences

    var lang by mutableStateOf("bn")   // "bn" | "en"
        private set
    var theme by mutableStateOf("system")   // "system" | "light" | "dark"
        private set
    var voiceLang by mutableStateOf("auto")   // speech language for the free voice
        private set
    var currency by mutableStateOf("৳")
        private set
    var smartVoice by mutableStateOf(false)
    var assistantAvatar by mutableStateOf(false)
    var reminderOn by mutableStateOf(false)
    var tourDone by mutableStateOf(true)
    var reminderTime by mutableStateOf("21:00")
    var budgetAlerts by mutableStateOf(true)
    var billAlerts by mutableStateOf(true)
        private set
    var apiKey by mutableStateOf("")
        private set
    var workingModel by mutableStateOf("")
        private set
    var rateLock by mutableStateOf(false)
        private set
    var micLeft by mutableStateOf(false)
        private set
    var palette by mutableStateOf("gold")
        private set
    var currencyCode by mutableStateOf("BDT")
        private set
    var chartType by mutableStateOf("bar")   // "bar" | "line"
        private set

    // account
    var token by mutableStateOf("")
        private set
    var accountEmail by mutableStateOf("")
        private set
    var lastSync by mutableStateOf(0L)
        private set
    lateinit var deviceId: String
        private set

    // app lock
    var autoConfirm by mutableStateOf(true)
        private set
    var secureScreen by mutableStateOf(false)
        private set
    var lockType by mutableStateOf("none")   // "none" | "pin" | "password" | "biometric"
        private set

    val hasKey: Boolean get() = apiKey.isNotBlank()
    val signedIn: Boolean get() = token.isNotBlank()

    fun init(ctx: Context) {
        if (::sp.isInitialized) return
        sp = ctx.getSharedPreferences("ledgerly", Context.MODE_PRIVATE)
        lang = sp.getString("lang", "bn") ?: "bn"
        theme = sp.getString("theme", "system") ?: "system"
        voiceLang = sp.getString("voiceLang", "auto") ?: "auto"
        currency = sp.getString("currency", "৳") ?: "৳"
        // Gemini voice was slower than Google's — it is now off unless turned on again (one-time reset)
        if (!sp.getBoolean("smartVoiceReset1", false)) sp.edit().putBoolean("smartVoice", false).putBoolean("smartVoiceReset1", true).apply()
        smartVoice = sp.getBoolean("smartVoice", false)
        assistantAvatar = sp.getBoolean("assistantAvatar", false)
        reminderOn = sp.getBoolean("reminderOn", false)
        tourDone = sp.getBoolean("tourDone2", false)
        reminderTime = sp.getString("reminderTime", "21:00") ?: "21:00"
        budgetAlerts = sp.getBoolean("budgetAlerts", true)
        billAlerts = sp.getBoolean("billAlerts", true)
        workingModel = sp.getString("model", "") ?: ""
        chartType = sp.getString("chartType", "bar") ?: "bar"
        palette = sp.getString("palette", "gold") ?: "gold"
        rateLock = sp.getBoolean("rateLock", false)
        micLeft = sp.getBoolean("micLeft", false)
        currencyCode = sp.getString("currencyCode", null) ?: Currencies.codeForSymbol(currency)
        apiKey = sp.getString("key", null)?.let { KeyCipher.decrypt(it) } ?: ""
        token = sp.getString("token", null)?.let { KeyCipher.decrypt(it) } ?: ""
        accountEmail = sp.getString("accountEmail", "") ?: ""
        lastSync = sp.getLong("lastSync", 0L)
        lockType = sp.getString("lockType", "none") ?: "none"
        secureScreen = sp.getBoolean("secureScreen", false)
        autoConfirm = sp.getBoolean("autoConfirm", true)
        deviceId = sp.getString("deviceId", null) ?: UUID.randomUUID().toString().also { sp.edit().putString("deviceId", it).apply() }
    }

    fun updateLang(v: String) { lang = v; sp.edit().putString("lang", v).apply() }
    fun updateTheme(v: String) { theme = v; sp.edit().putString("theme", v).apply() }
    fun updateVoiceLang(v: String) { voiceLang = v; sp.edit().putString("voiceLang", v).apply() }
    fun updateCurrency(symbol: String, code: String) {
        currency = symbol; currencyCode = code
        sp.edit().putString("currency", symbol).putString("currencyCode", code).apply()
    }
    fun updateMicLeft(v: Boolean) { micLeft = v; sp.edit().putBoolean("micLeft", v).apply() }
    fun updateRateLock(v: Boolean) { rateLock = v; sp.edit().putBoolean("rateLock", v).apply() }
    fun updatePalette(v: String) { palette = v; sp.edit().putString("palette", v).apply() }
    var demoSeeded: Boolean
        get() = sp.getBoolean("demoSeeded3", false)
        set(v) { sp.edit().putBoolean("demoSeeded3", v).apply() }
    fun updateReminder(on: Boolean, time: String = reminderTime) { reminderOn = on; reminderTime = time; sp.edit().putBoolean("reminderOn", on).putString("reminderTime", time).apply() }
    fun updateBudgetAlerts(v: Boolean) { budgetAlerts = v; sp.edit().putBoolean("budgetAlerts", v).apply() }
    fun updateBillAlerts(v: Boolean) { billAlerts = v; sp.edit().putBoolean("billAlerts", v).apply() }
    fun updateTourDone() { tourDone = true; sp.edit().putBoolean("tourDone2", true).apply() }
    fun updateAssistantAvatar(v: Boolean) { assistantAvatar = v; sp.edit().putBoolean("assistantAvatar", v).apply() }
    fun updateSmartVoice(v: Boolean) { smartVoice = v; sp.edit().putBoolean("smartVoice", v).apply() }
    fun updateModel(v: String) { workingModel = v; sp.edit().putString("model", v).apply() }
    fun updateAutoConfirm(v: Boolean) { autoConfirm = v; sp.edit().putBoolean("autoConfirm", v).apply() }
    fun updateSecureScreen(v: Boolean) { secureScreen = v; sp.edit().putBoolean("secureScreen", v).apply() }
    fun updateChartType(v: String) { chartType = v; sp.edit().putString("chartType", v).apply() }

    fun updateKey(v: String) {
        val k = v.trim()
        apiKey = k
        if (k.isEmpty()) { sp.edit().remove("key").remove("model").apply(); workingModel = "" }
        else sp.edit().putString("key", KeyCipher.encrypt(k)).apply()
    }

    fun signIn(token: String, email: String) {
        this.token = token; accountEmail = email
        sp.edit().putString("token", KeyCipher.encrypt(token)).putString("accountEmail", email).apply()
    }

    fun signOut() {
        token = ""; lastSync = 0L
        sp.edit().remove("token").putLong("lastSync", 0L).apply()
    }

    fun updateLastSync(v: Long) { lastSync = v; sp.edit().putLong("lastSync", v).apply() }

    /* ---- app lock ---- */

    fun setLock(type: String, secret: String?) {
        val e = sp.edit().putString("lockType", type)
        if (secret != null) {
            val salt = ByteArray(16).also { SecureRandom().nextBytes(it) }
            e.putString("lockSalt", Base64.encodeToString(salt, Base64.NO_WRAP))
                .putString("lockHash", Base64.encodeToString(pbkdf2(secret, salt), Base64.NO_WRAP))
        } else e.remove("lockSalt").remove("lockHash")
        e.putInt("lockFails", 0).putLong("lockUntil", 0L).apply()
        lockType = type
    }

    fun checkLockSecret(secret: String): Boolean {
        val salt = sp.getString("lockSalt", null)?.let { Base64.decode(it, Base64.NO_WRAP) } ?: return false
        val hash = sp.getString("lockHash", null)?.let { Base64.decode(it, Base64.NO_WRAP) } ?: return false
        return java.security.MessageDigest.isEqual(pbkdf2(secret, salt), hash)
    }

    var lockFails: Int
        get() = sp.getInt("lockFails", 0)
        set(v) { sp.edit().putInt("lockFails", v).apply() }
    var lockUntil: Long
        get() = sp.getLong("lockUntil", 0L)
        set(v) { sp.edit().putLong("lockUntil", v).apply() }

    private fun pbkdf2(secret: String, salt: ByteArray): ByteArray =
        SecretKeyFactory.getInstance("PBKDF2WithHmacSHA256")
            .generateSecret(PBEKeySpec(secret.toCharArray(), salt, 60_000, 256)).encoded
}

/** Encrypts secrets with a key that never leaves the phone's secure hardware (Android Keystore). */
object KeyCipher {
    private const val ALIAS = "ledgerly_api_key"

    private fun key(): SecretKey {
        val ks = KeyStore.getInstance("AndroidKeyStore").apply { load(null) }
        (ks.getKey(ALIAS, null) as? SecretKey)?.let { return it }
        val gen = KeyGenerator.getInstance(KeyProperties.KEY_ALGORITHM_AES, "AndroidKeyStore")
        gen.init(
            KeyGenParameterSpec.Builder(ALIAS, KeyProperties.PURPOSE_ENCRYPT or KeyProperties.PURPOSE_DECRYPT)
                .setBlockModes(KeyProperties.BLOCK_MODE_GCM)
                .setEncryptionPaddings(KeyProperties.ENCRYPTION_PADDING_NONE)
                .build()
        )
        return gen.generateKey()
    }

    fun encrypt(plain: String): String = try {
        val c = Cipher.getInstance("AES/GCM/NoPadding")
        c.init(Cipher.ENCRYPT_MODE, key())
        val ct = c.doFinal(plain.toByteArray(Charsets.UTF_8))
        Base64.encodeToString(c.iv, Base64.NO_WRAP) + ":" + Base64.encodeToString(ct, Base64.NO_WRAP)
    } catch (_: Exception) { "" }

    fun decrypt(s: String): String = try {
        val (iv, ct) = s.split(":").let { it[0] to it[1] }
        val c = Cipher.getInstance("AES/GCM/NoPadding")
        c.init(Cipher.DECRYPT_MODE, key(), GCMParameterSpec(128, Base64.decode(iv, Base64.NO_WRAP)))
        String(c.doFinal(Base64.decode(ct, Base64.NO_WRAP)), Charsets.UTF_8)
    } catch (_: Exception) { "" }
}
