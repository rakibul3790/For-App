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
import java.time.Instant
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.LocalTime
import java.time.YearMonth
import java.time.ZoneId
import java.util.concurrent.atomic.AtomicLong
import javax.crypto.Cipher
import javax.crypto.KeyGenerator
import javax.crypto.SecretKey
import javax.crypto.spec.GCMParameterSpec

/* ---------------------------------------------------------------- model */

data class Expense(
    val id: Long,
    val item: String,
    val amount: Double,
    val category: String,
    /** Epoch millis of when the money was spent. The calendar day comes from this. */
    val time: Long,
    val note: String = "",
) {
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

fun List<Expense>.total(): Double = sumOf { it.amount }

/* ---------------------------------------------------------------- storage */

/** All expenses live in one small JSON file inside the app. Nothing leaves the phone. */
object Store {
    private lateinit var file: File
    private val idSeq = AtomicLong(System.currentTimeMillis() * 1000)
    val expenses = mutableStateListOf<Expense>()

    fun init(ctx: Context) {
        if (::file.isInitialized) return
        file = File(ctx.filesDir, "expenses.json")
        load()
    }

    fun newId(): Long = idSeq.incrementAndGet()

    private fun load() {
        expenses.clear()
        if (!file.exists()) return
        try {
            val arr = JSONArray(file.readText())
            val list = ArrayList<Expense>(arr.length())
            for (i in 0 until arr.length()) {
                val o = arr.getJSONObject(i)
                list.add(
                    Expense(
                        id = o.getLong("id"),
                        item = o.optString("item"),
                        amount = o.optDouble("amount", 0.0),
                        category = o.optString("category", "other"),
                        time = o.getLong("time"),
                        note = o.optString("note"),
                    )
                )
            }
            expenses.addAll(list.sortedBy { it.time })
            val maxId = list.maxOfOrNull { it.id } ?: 0L
            if (maxId >= idSeq.get()) idSeq.set(maxId + 1)
        } catch (_: Exception) {
            // Keep a copy of an unreadable file instead of overwriting it.
            try { file.copyTo(File(file.parentFile, "expenses.broken.json"), overwrite = true) } catch (_: Exception) {}
        }
    }

    private fun save() {
        val arr = JSONArray()
        for (e in expenses) {
            arr.put(
                JSONObject()
                    .put("id", e.id)
                    .put("item", e.item)
                    .put("amount", e.amount)
                    .put("category", e.category)
                    .put("time", e.time)
                    .put("note", e.note)
            )
        }
        val tmp = File(file.parentFile, "expenses.json.tmp")
        tmp.writeText(arr.toString())
        if (!tmp.renameTo(file)) {
            file.writeText(arr.toString())
            tmp.delete()
        }
    }

    fun add(e: Expense) { expenses.add(e); save() }

    fun addAll(list: List<Expense>) { if (list.isEmpty()) return; expenses.addAll(list); save() }

    fun update(e: Expense) {
        val i = expenses.indexOfFirst { it.id == e.id }
        if (i >= 0) { expenses[i] = e; save() }
    }

    fun delete(id: Long) {
        if (expenses.removeAll { it.id == id }) save()
    }

    fun deleteAll(ids: Collection<Long>) {
        val set = ids.toSet()
        if (expenses.removeAll { it.id in set }) save()
    }

    fun clear() { expenses.clear(); save() }

    fun onDay(d: LocalDate): List<Expense> = expenses.filter { it.date == d }.sortedByDescending { it.time }
    fun inMonth(m: YearMonth): List<Expense> = expenses.filter { it.month == m }
    fun inYear(y: Int): List<Expense> = expenses.filter { it.date.year == y }
    fun between(from: LocalDate, to: LocalDate): List<Expense> = expenses.filter { !it.date.isBefore(from) && !it.date.isAfter(to) }

    /* ---- CSV backup ---- */

    private fun csvCell(s: String): String =
        if (s.any { it == ',' || it == '"' || it == '\n' || it == '\r' }) "\"" + s.replace("\"", "\"\"") + "\"" else s

    fun toCsv(): String {
        val sb = StringBuilder("id,date,time,item,category,amount,note\n")
        for (e in expenses.sortedBy { it.time }) {
            val t = e.clock
            sb.append(e.id).append(',')
                .append(e.date).append(',')
                .append(String.format(java.util.Locale.US, "%02d:%02d", t.hour, t.minute)).append(',')
                .append(csvCell(e.item)).append(',')
                .append(e.category).append(',')
                .append(java.math.BigDecimal.valueOf(e.amount).stripTrailingZeros().toPlainString()).append(',')
                .append(csvCell(e.note)).append('\n')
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
        val rows = parseCsvRows(text.removePrefix("﻿"))
        if (rows.isEmpty()) return 0
        val existing = expenses.map { it.id }.toHashSet()
        val added = ArrayList<Expense>()
        for (r in rows.drop(1)) {
            if (r.size < 6) continue
            try {
                val date = LocalDate.parse(r[1].trim())
                val time = try { LocalTime.parse(r[2].trim()) } catch (_: Exception) { LocalTime.NOON }
                val id = r[0].trim().toLongOrNull() ?: newId()
                if (id in existing) continue
                val amount = r[5].trim().toDoubleOrNull() ?: continue
                added.add(Expense(id, r[3], amount, Category.of(r[4]).key, millisOf(date, time), r.getOrElse(6) { "" }))
                existing.add(id)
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

/* ---------------------------------------------------------------- settings */

object Prefs {
    private lateinit var sp: SharedPreferences

    var lang by mutableStateOf("bn")          // "bn" | "en"
        private set
    var theme by mutableStateOf("system")     // "system" | "light" | "dark"
        private set
    var voiceLang by mutableStateOf("auto")   // speech language for the free voice
        private set
    var currency by mutableStateOf("৳")
        private set
    var smartVoice by mutableStateOf(true)
        private set
    var apiKey by mutableStateOf("")
        private set
    var workingModel by mutableStateOf("")
        private set

    val hasKey: Boolean get() = apiKey.isNotBlank()

    fun init(ctx: Context) {
        if (::sp.isInitialized) return
        sp = ctx.getSharedPreferences("ledgerly", Context.MODE_PRIVATE)
        lang = sp.getString("lang", "bn") ?: "bn"
        theme = sp.getString("theme", "system") ?: "system"
        voiceLang = sp.getString("voiceLang", "auto") ?: "auto"
        currency = sp.getString("currency", "৳") ?: "৳"
        smartVoice = sp.getBoolean("smartVoice", true)
        workingModel = sp.getString("model", "") ?: ""
        apiKey = sp.getString("key", null)?.let { KeyCipher.decrypt(it) } ?: ""
    }

    fun updateLang(v: String) { lang = v; sp.edit().putString("lang", v).apply() }
    fun updateTheme(v: String) { theme = v; sp.edit().putString("theme", v).apply() }
    fun updateVoiceLang(v: String) { voiceLang = v; sp.edit().putString("voiceLang", v).apply() }
    fun updateCurrency(v: String) { currency = v; sp.edit().putString("currency", v).apply() }
    fun updateSmartVoice(v: Boolean) { smartVoice = v; sp.edit().putBoolean("smartVoice", v).apply() }
    fun updateModel(v: String) { workingModel = v; sp.edit().putString("model", v).apply() }

    fun updateKey(v: String) {
        val k = v.trim()
        apiKey = k
        if (k.isEmpty()) sp.edit().remove("key").remove("model").apply()
        else sp.edit().putString("key", KeyCipher.encrypt(k)).apply()
        if (k.isEmpty()) workingModel = ""
    }
}

/** Encrypts the API key with a key that never leaves the phone's secure hardware (Android Keystore). */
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
