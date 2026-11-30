package com.rakib.ledgerly

import android.content.Context
import android.media.MediaRecorder
import android.os.Build
import android.util.Base64
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL
import java.net.UnknownHostException
import java.time.LocalDate
import java.time.YearMonth

class GeminiException(val kind: Kind, msg: String) : Exception(msg) {
    enum class Kind { NO_INTERNET, BAD_KEY, QUOTA, TIMEOUT, OTHER }

    fun userMessage(): String = when (kind) {
        Kind.NO_INTERNET -> S.errNoInternet
        Kind.BAD_KEY -> S.errBadKey
        Kind.QUOTA -> S.errQuota
        Kind.TIMEOUT -> S.errTimeout
        Kind.OTHER -> S.errGeneric
    }
}

/** Minimal Gemini REST client (free tier works). No SDK, so nothing extra in the APK. */
object Gemini {
    // Google renames models often; the "latest" aliases come first, fixed names are fallbacks.
    private val candidates = listOf("gemini-flash-latest", "gemini-3.5-flash", "gemini-3.8-flash", "gemini-flash-lite-latest", "gemini-2.5-flash")

    private class Http(val code: Int, val body: String) : Exception("HTTP $code")

    private fun post(model: String, key: String, body: JSONObject): String {
        val url = URL("https://generativelanguage.googleapis.com/v1beta/models/$model:generateContent")
        val c = url.openConnection() as HttpURLConnection
        try {
            c.requestMethod = "POST"
            c.connectTimeout = 20_000
            c.readTimeout = 90_000
            c.doOutput = true
            c.setRequestProperty("Content-Type", "application/json; charset=utf-8")
            c.setRequestProperty("x-goog-api-key", key)
            c.outputStream.use { it.write(body.toString().toByteArray(Charsets.UTF_8)) }
            val code = c.responseCode
            val text = (if (code in 200..299) c.inputStream else c.errorStream)?.bufferedReader()?.use { it.readText() } ?: ""
            if (code !in 200..299) throw Http(code, text)
            return text
        } finally {
            c.disconnect()
        }
    }

    private fun extractText(resp: String): String {
        val o = JSONObject(resp)
        val cands = o.optJSONArray("candidates") ?: throw GeminiException(GeminiException.Kind.OTHER, "no candidates")
        if (cands.length() == 0) throw GeminiException(GeminiException.Kind.OTHER, "empty")
        val parts = cands.getJSONObject(0).optJSONObject("content")?.optJSONArray("parts") ?: return ""
        val sb = StringBuilder()
        for (i in 0 until parts.length()) {
            val p = parts.getJSONObject(i)
            if (p.optBoolean("thought", false)) continue
            sb.append(p.optString("text"))
        }
        return sb.toString().trim()
    }

    /** Sends a request, trying model names until one exists. Remembers the one that worked. */
    suspend fun generate(
        contents: JSONArray,
        system: String? = null,
        json: Boolean = false,
        key: String = Prefs.apiKey,
    ): String = withContext(Dispatchers.IO) {
        if (key.isBlank()) throw GeminiException(GeminiException.Kind.BAD_KEY, "no key")
        val body = JSONObject().put("contents", contents)
        if (system != null) body.put("systemInstruction", JSONObject().put("parts", JSONArray().put(JSONObject().put("text", system))))
        val gen = JSONObject().put("temperature", 0.2)
        if (json) gen.put("responseMimeType", "application/json")
        body.put("generationConfig", gen)

        val order = (listOf(Prefs.workingModel).filter { it.isNotBlank() } + candidates).distinct()
        var last: Exception? = null
        for (m in order) {
            try {
                val text = extractText(post(m, key, body))
                if (m != Prefs.workingModel) withContext(Dispatchers.Main) { Prefs.updateModel(m) }
                return@withContext text
            } catch (h: Http) {
                last = h
                val b = h.body.lowercase()
                when {
                    h.code == 404 || (h.code == 400 && (b.contains("not found") || b.contains("not supported"))) -> continue
                    h.code == 400 && (b.contains("api key") || b.contains("api_key")) -> throw GeminiException(GeminiException.Kind.BAD_KEY, h.body)
                    h.code == 401 || h.code == 403 -> throw GeminiException(GeminiException.Kind.BAD_KEY, h.body)
                    h.code == 429 -> continue // try the next (lighter) model, it has its own free quota
                    else -> continue
                }
            } catch (e: UnknownHostException) {
                throw GeminiException(GeminiException.Kind.NO_INTERNET, e.message ?: "")
            } catch (e: IOException) {
                // a dropped or slow connection: try the next model once more before giving up
                last = e
                continue
            } catch (e: GeminiException) {
                throw e
            } catch (e: Exception) {
                last = e
            }
        }
        if (last is java.net.SocketTimeoutException) throw GeminiException(GeminiException.Kind.TIMEOUT, last.message ?: "")
        if (last is IOException) throw GeminiException(GeminiException.Kind.NO_INTERNET, last.message ?: "")
        val h = last as? Http
        if (h?.code == 429) throw GeminiException(GeminiException.Kind.QUOTA, h.body)
        throw GeminiException(GeminiException.Kind.OTHER, last?.message ?: "failed")
    }

    suspend fun testKey(key: String): String =
        generate(JSONArray().put(userText("Reply with the single word OK.")), key = key)

    fun userText(text: String): JSONObject =
        JSONObject().put("role", "user").put("parts", JSONArray().put(JSONObject().put("text", text)))

    fun modelText(text: String): JSONObject =
        JSONObject().put("role", "model").put("parts", JSONArray().put(JSONObject().put("text", text)))

    private val categoryKeys = Category.entries.joinToString(", ") { it.key }

    private val extractionRules = """
        You read a short voice note (or text). The speaker may use Bangla, English, Hindi, Urdu, Arabic or any language, often mixed.
        Return ONLY JSON: {"transcript": "<what was said, in its original script>", "items": [{"item": "<short name>", "amount": <number>, "currency": "<ISO code or HOME>", "category": "<one of: $categoryKeys>"}], "note": "<everything else>"}
        Rules:
        - An expense counts ONLY when a currency word is said with the amount: taka/টাকা/tk/৳/BDT, dollar/ডলার/USD/$, rupee/রুপি/₹/INR, euro, pound, riyal, dirham… A number said without a currency is NOT an expense.
        - "item": short and natural, in the language the speaker used (keep Bangla in Bangla script). Keep quantities ("২ কেজি চাল").
        - "amount": a plain number. Convert number words: "তিরিশ"=30, "দেড়শো"=150, "আড়াই হাজার"=2500, "সাড়ে তিনশো"=350, "two fifty"=250.
        - "currency": the ISO 4217 code when a specific currency is named (dollar/USD/$ -> USD, rupee/₹ -> INR, euro -> EUR, pound -> GBP, riyal -> SAR, dirham -> AED, ৳/BDT -> BDT). Use "HOME" for a generic word like টাকা/taka/tk.
        - Several expenses in one sentence -> several items.
        - "note": every part that is not an expense (reminders, lists, numbers without currency), in the original words and script. Empty string if nothing is left.
        - Category: grocery (raw food & household supplies), food (ready food, snacks, drinks, restaurants), transport, bills (utilities, rent, subscriptions), mobile (recharge, data), health, shopping (clothes, gadgets), education, home (furniture, repairs), entertainment (fun, travel), gifts (gifts, charity, lending), other.
    """.trimIndent()

    data class VoiceResult(val transcript: String, val items: List<ParsedItem>, val note: String = "")

    private fun parseItems(text: String): VoiceResult {
        val clean = text.trim().removePrefix("```json").removePrefix("```").removeSuffix("```").trim()
        val o = JSONObject(clean.substring(clean.indexOf('{').coerceAtLeast(0), clean.lastIndexOf('}') + 1))
        val arr = o.optJSONArray("items") ?: JSONArray()
        val list = ArrayList<ParsedItem>()
        for (i in 0 until arr.length()) {
            val it = arr.getJSONObject(i)
            val amount = it.optDouble("amount", Double.NaN)
            if (amount.isNaN() || amount <= 0) continue
            val name = it.optString("item").trim()
            val cat = Category.of(it.optString("category")).let { c -> if (c == Category.OTHER) ExpenseParser.categorize(name) else c }
            val raw = it.optString("currency").trim().uppercase()
            val cur = if (raw == "HOME") "TAKA" else raw.takeIf { c -> c.length == 3 && Currencies.byCode(c) != null }
            list.add(ParsedItem(name, amount, cat, cur))
        }
        return VoiceResult(o.optString("transcript"), list, o.optString("note").trim())
    }

    /** Smart voice: the recorded audio goes straight to Gemini, which hears it like the Gemini app does. */
    suspend fun expensesFromAudio(file: File): VoiceResult {
        val b64 = withContext(Dispatchers.IO) { Base64.encodeToString(file.readBytes(), Base64.NO_WRAP) }
        val parts = JSONArray()
            .put(JSONObject().put("inline_data", JSONObject().put("mime_type", "audio/aac").put("data", b64)))
            .put(JSONObject().put("text", "Listen to this voice note and extract the expenses."))
        val contents = JSONArray().put(JSONObject().put("role", "user").put("parts", parts))
        return parseItems(generate(contents, system = extractionRules, json = true))
    }

    private val receiptRules = """
        You read a photo of a shop receipt, bill or memo (any language, often Bangla or English, printed or handwritten).
        Return ONLY JSON: {"transcript": "<shop name and date if visible>", "items": [{"item": "<short name>", "amount": <number>, "currency": "<ISO code or HOME>", "category": "<one of: $categoryKeys>"}], "note": ""}
        Rules:
        - One item per purchased line, with that line's total price (quantity × unit price). Skip subtotals, VAT/tax lines, discounts, change and payment lines.
        - If the lines can't be read but the grand total can, return one item named after the shop (or "Shopping") with the total.
        - Keep item names short and in the receipt's language. Use "HOME" for the local currency when no other is printed.
        - Category as for expenses: grocery, food, transport, bills, mobile, health, shopping, education, home, entertainment, gifts, other.
    """.trimIndent()

    /** Receipt photo → expense lines. */
    suspend fun expensesFromImage(file: File, mime: String = "image/jpeg"): VoiceResult {
        val b64 = withContext(Dispatchers.IO) { Base64.encodeToString(file.readBytes(), Base64.NO_WRAP) }
        val parts = JSONArray()
            .put(JSONObject().put("inline_data", JSONObject().put("mime_type", mime).put("data", b64)))
            .put(JSONObject().put("text", "Read this receipt and list the expenses."))
        val contents = JSONArray().put(JSONObject().put("role", "user").put("parts", parts))
        return parseItems(generate(contents, system = receiptRules, json = true))
    }

    /** A short, friendly weekly review of spending with practical tips. */
    suspend fun weeklyTips(today: LocalDate): String {
        val q = "Look at my last 7 days compared with the 7 days before and this month's budget. Give a short weekly review: " +
            "2-3 observations with numbers, then 3 practical, specific tips to spend less. Use short bullet points. No greeting."
        val budget = if (Money.budgets.isEmpty()) "" else "\nBudgets per month: " + Money.budgets.entries.joinToString { it.key + "=" + plainAmount(it.value) }
        return generate(JSONArray().put(userText(q + budget)), system = assistantSystem(today))
    }

    /** "lent" (they owe me), "borrowed" (I owe them), "expense", "income" or "unclear" — plus the person's name. */
    data class DebtCheck(val kind: String, val person: String)

    /** Second opinion for a sentence that sounds like a debt but the offline parser couldn't settle. */
    suspend fun debtCheck(text: String): DebtCheck {
        val rules = "You classify one personal-finance sentence (Bangla, English, Hindi or mixed). Reply only JSON " +
            "{\"kind\":\"lent|borrowed|expense|income|unclear\",\"person\":\"name\"}. " +
            "lent = the other person owes ME money (I lent it, or they will pay/give me, or I will get it from them). " +
            "borrowed = I owe THEM money (I borrowed, or I will/must pay or give them, or they will get it from me). " +
            "expense = money I already spent or paid for something. income = money I received as earnings. " +
            "person = the other person's name exactly as written, without grammatical endings like -কে, -এর, -ের, -র; empty if none."
        val raw = generate(JSONArray().put(userText("Sentence: $text")), system = rules, json = true)
        val o = JSONObject(raw.trim().removePrefix("```json").removePrefix("```").removeSuffix("```").trim())
        return DebtCheck(o.optString("kind", "unclear").lowercase(), o.optString("person", "").trim())
    }

    /** Used when the offline parser can't find an amount in typed or heard text. */
    suspend fun expensesFromText(text: String): VoiceResult {
        val contents = JSONArray().put(userText("Text: $text"))
        return parseItems(generate(contents, system = extractionRules, json = true))
    }

    /** Builds the context the assistant reasons over: exact totals plus the raw records. */
    fun ledgerContext(today: LocalDate): String {
        val all = Store.expenses.sortedBy { it.time }
        val sb = StringBuilder()
        sb.append("Today: ").append(today).append(" (").append(today.dayOfWeek).append(")\n")
        sb.append("Display currency: ").append(Prefs.currencyCode).append(" (").append(Prefs.currency.trim()).append("). All totals below are already converted to it")
            .append(if (Prefs.rateLock) " using each expense's own locked daily rate" else " using today's rate").append(".\n")
        sb.append("Total records: ").append(all.size).append("\n\n")

        sb.append("MONTH TOTALS (exact):\n")
        all.groupBy { it.month }.toSortedMap().forEach { (m, list) ->
            sb.append(m).append(": ").append(plainAmount(list.total())).append(" | by category: ")
            sb.append(list.groupBy { it.category }.entries.sortedByDescending { e -> e.value.total() }
                .joinToString(", ") { e -> e.key + " " + plainAmount(e.value.total()) })
            sb.append("\n")
        }
        sb.append("\nDAY TOTALS (exact):\n")
        all.groupBy { it.date }.toSortedMap().forEach { (d, list) -> sb.append(d).append(": ").append(plainAmount(list.total())).append("\n") }

        val recent = if (all.size > 2500) all.takeLast(2500) else all
        sb.append("\nRECORDS (date,time,item,category,amount)").append(if (recent.size < all.size) " — most recent ${recent.size} only" else "").append(":\n")
        for (e in recent) {
            sb.append(e.date).append(',').append(String.format(java.util.Locale.US, "%02d:%02d", e.clock.hour, e.clock.minute)).append(',')
                .append(e.item.replace(',', ' ')).append(',').append(e.category).append(',').append(plainAmount(e.shown)).append(" ").append(Prefs.currencyCode)
                .append(if (e.currency != Prefs.currencyCode) " (spent ${plainAmount(e.amount)} ${e.currency})" else "").append('\n')
        }
        return sb.toString()
    }

    fun assistantSystem(today: LocalDate): String {
        val lang = when (Prefs.lang) { "bn" -> "Bangla (বাংলা)"; "hi" -> "Hindi (हिन्दी)"; "es" -> "Spanish (Español)"; "id" -> "Indonesian (Bahasa Indonesia)"; else -> "English" }
        return """
            You are the personal finance assistant inside Ledgerly, an expense tracker. Answer questions about the user's spending
            using ONLY the ledger below. Periods follow the calendar: a month is the 1st to its last day, a year is Jan 1 to Dec 31.
            Reply in $lang unless the user writes in another language — then reply in theirs. Be concise and friendly; use short
            lists. Prefer the exact totals given; if you must add numbers, add carefully. Show money with the symbol ${Prefs.currency}.
            If the ledger has no data for a period, say so. You may give brief, practical saving tips when asked.

            ===== LEDGER =====
            ${ledgerContext(today)}
        """.trimIndent()
    }

    @Suppress("unused")
    fun ym(s: String): YearMonth = YearMonth.parse(s)
}

/** Records a short AAC clip for smart voice. */
class VoiceRecorder(private val ctx: Context) {
    private var rec: MediaRecorder? = null
    val file: File = File(ctx.cacheDir, "voice.aac")

    fun start() {
        file.delete()
        val r = if (Build.VERSION.SDK_INT >= 31) MediaRecorder(ctx) else @Suppress("DEPRECATION") MediaRecorder()
        r.setAudioSource(MediaRecorder.AudioSource.VOICE_RECOGNITION)
        r.setOutputFormat(MediaRecorder.OutputFormat.AAC_ADTS)
        r.setAudioEncoder(MediaRecorder.AudioEncoder.AAC)
        r.setAudioChannels(1)
        r.setAudioSamplingRate(16_000)
        r.setAudioEncodingBitRate(48_000)
        r.setOutputFile(file.absolutePath)
        r.prepare()
        r.start()
        rec = r
    }

    /** 0f..1f, for the level meter. */
    fun level(): Float = try { ((rec?.maxAmplitude ?: 0) / 20000f).coerceIn(0f, 1f) } catch (_: Exception) { 0f }

    /** Returns true if a usable clip was recorded. */
    fun stop(): Boolean {
        val r = rec ?: return false
        rec = null
        return try { r.stop(); r.release(); file.length() > 1500 } catch (_: Exception) { try { r.release() } catch (_: Exception) {}; false }
    }

    fun cancel() { stop(); file.delete() }
}
