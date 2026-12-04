package com.rakib.ledgerly

import android.content.Context
import org.json.JSONArray
import org.json.JSONObject
import java.time.LocalDate

/* ---------------------------------------------------------------- lent / borrowed by voice */

/**
 * Understands "I'll get / I owe" sentences so they go to Lent & borrowed instead of spending.
 *  Someone owes me: "রহিমের কাছে ৫০০ টাকা পাই", "রহিম আমাকে ৫০০ দেবে", "রহিমকে ৫০০ ধার দিলাম",
 *                   "রহিমের কাছে আমার ৫০০ পাওনা", "Rahim owes me 500", "Rahim will give me 500", "lent Rahim 500"
 *  I owe someone:   "রহিম আমার কাছে ৫০০ পায়", "রহিম ৫০০ টাকা পাবে", "রহিমকে ৫০০ দেব / দিতে হবে",
 *                   "রহিমের থেকে ৫০০ ধার নিলাম", "I owe Rahim 500", "I have to pay Rahim 500", "borrowed 500 from Rahim"
 *  Past giving without a loan word ("রহিমকে ৫০০ দিলাম") stays a normal expense.
 *  When it clearly sounds like a debt but the direction isn't clear, [suspect] returns a guess so the app can ask.
 */
object DebtParser {
    data class Hit(val person: String, val amount: Double, val currency: String?, val theyOwe: Boolean)
    /** Sounds like a debt, but who owes whom isn't clear. */
    data class Guess(val person: String, val amount: Double, val currency: String?)

    // ---- Bangla word groups (after [norm]) ----
    private val loan = nset("ধার", "লোন", "হাওলাত", "কর্জ", "কর্য", "ঋণ", "ধারে", "লোনে", "ধার্য")
    private val owedWord = nset("পাওনা", "পাওনাদার")
    private val debtWord = nset("দেনা", "ঋণী", "দেনাদার")
    private val get1 = nset("পাই", "পাব", "পাবো", "পামু", "পাইবো", "পাইব", "পাইমু")
    private val get3 = nset("পায়", "পাবে", "পাবেন", "পান", "পাইবে", "পাইবো না", "পাবা", "পাইবা", "পাইতো")
    private val give1Future = nset("দেব", "দেবো", "দিব", "দিবো", "দিমু", "দিবনে", "দিবোনে")
    private val give3Future = nset("দেবে", "দিবে", "দিবেন", "দেবেন", "দিবা", "দিবি", "দেবার", "দিবেনে")
    private val give1Past = nset("দিলাম", "দিয়েছি", "দিছি", "দিসি", "দিয়েছিলাম", "দিছিলাম", "দিলুম")
    private val take1Past = nset("নিলাম", "নিয়েছি", "নিছি", "নিসি", "নিয়েছিলাম", "নিছিলাম", "নিলুম")
    private val give3Past = nset("দিল", "দিলো", "দিয়েছে", "দিছে", "দিসে", "দিলেন", "দিয়েছেন", "দিছেন")
    private val take3Past = nset("নিল", "নিলো", "নিয়েছে", "নিছে", "নিসে", "নিলেন", "নিয়েছেন", "নিছেন")
    private val giveMustPhrases = nlist("দিতে হবে", "দিতে হইবো", "দিতে হইবে", "দেওয়া লাগবে", "দেয়া লাগবে", "দিতে লাগবে", "শোধ করতে হবে", "ফেরত দিতে হবে", "দিয়ে দিতে হবে")
    private val giveTheyPhrases = nlist("দেওয়ার কথা", "দেয়ার কথা", "দেবার কথা", "ফেরত দেবে", "ফেরত দিবে", "শোধ করবে", "শোধ দিবে", "শোধ দেবে")
    private val meTo = nset("আমাকে", "আমায়", "আমারে", "মোরে", "আমাক")
    private val meFrom = nlist("আমার কাছে", "আমার থেকে", "আমার কাছ থেকে", "আমার কাছথেকে", "আমার থিকা", "আমার কাছ থিকা", "আমার নিকট")
    private val atPerson = nlist("কাছ থেকে", "কাছে", "থেকে", "থিকা", "নিকট")

    private val skip = nset(
        "আমি", "আমার", "আমাকে", "আমায়", "আমারে", "মোর", "মুই", "টাকা", "টাকার", "টাকাটা", "টাকাও", "ডলার", "রুপি", "আজ", "কাল", "গতকাল", "আগামীকাল",
        "এর", "কাছে", "থেকে", "কাছ", "থিকা", "নিকট", "আছে", "ছিল", "হবে", "দিতে", "নিতে", "ফেরত", "শোধ", "কথা", "লাগবে", "করতে", "করবে", "মোট", "আরো", "আরও", "আর", "ও", "এবং",
        "i", "me", "my", "taka", "tk", "the", "a", "an", "to", "from", "today", "yesterday", "tomorrow", "dollars", "dollar", "rupees", "rs", "bucks", "back", "him", "her", "them",
    ) + loan + owedWord + debtWord + get1 + get3 + give1Future + give3Future + give1Past + take1Past + give3Past + take3Past

    private fun nset(vararg w: String) = w.map { norm(it) }.toSet()
    private fun nlist(vararg w: String) = w.map { norm(it) }
    private val honor = nset("ভাই", "ভাইয়া", "ভাইজান", "আপা", "আপু", "ভাবি", "ভাবী", "মামা", "মামি", "চাচা", "চাচি", "কাকা", "কাকি", "খালা", "খালু", "ফুপু", "ফুফু", "দাদা", "দাদি", "দিদি", "বৌদি", "সাহেব", "স্যার", "ম্যাডাম", "বস", "মিয়া", "দা", "দি")

    /** One spelling for nukta letters and no stray marks, so "পায়" from any keyboard/recogniser matches. */
    private fun norm(s: String) = s.replace("\u09AF\u09BC", "\u09DF").replace("\u09A1\u09BC", "\u09DC").replace("\u09A2\u09BC", "\u09DD").replace("\u200C", "").replace("\u200D", "")

    private fun words(s: String) = norm(s).split(Regex("[\\s,.;:!?।\"'()]+")).filter { it.isNotBlank() }

    /** "রহিমের" → "রহিম", "রাজুর" → "রাজু", "রহিমকে" → "রহিম", "ভাইয়ের" → "ভাই". */
    private fun stem(w: String): String {
        var x = w.trim()
        if (x.endsWith("\u09DFের") && x.length > 4) return x.dropLast(3)
        for (suf in listOf("দের", "এর", "ের")) if (x.length > suf.length + 1 && x.endsWith(suf)) return x.dropLast(suf.length)
        for (suf in listOf("কে", "রে")) if (x.endsWith(suf) && x.length > 3) return x.dropLast(2)
        if (x.endsWith("র") && x.length > 2 && x[x.length - 2] in "ািীুূোৌৈে") x = x.dropLast(1)
        return x
    }
    private fun marked(w: String) = w !in skip && w !in meTo && (w.endsWith("কে") || w.endsWith("এর") || w.endsWith("ের") || (w.endsWith("র") && w.length > 2 && w[w.length - 2] in "ািীুূোৌৈ")) && w.length > 2
    private fun toMarked(w: String) = w !in meTo && w.length > 3 && (w.endsWith("কে") || w.endsWith("রে")) && w !in skip
    private fun isNumberish(w: String) = w.any { it.isDigit() || it in "০১২৩৪৫৬৭৮৯" } || ExpenseParser.parse(w).isNotEmpty()
    private fun candidate(w: String) = w.lowercase() !in skip && !isNumberish(w) && w.length > 1 && !w.startsWith("#")

    /** The word at [i] without its ending, keeping a name before ভাই/আপা/মামা… ("করিম ভাইকে" → "করিম ভাই"). */
    private fun nameAt(ws: List<String>, i: Int): String {
        val base = stem(ws[i])
        return if (base in honor && i > 0 && candidate(ws[i - 1]) && !marked(ws[i - 1]) && ws[i - 1] !in meTo) stem(ws[i - 1]) + " " + base else base
    }

    /** Best guess at the person: a case-marked word first (রহিমকে/রহিমের), else the first plain name-like word. */
    private fun person(ws: List<String>, prefer: (String) -> Boolean = ::marked): String {
        ws.indexOfFirst { prefer(it) && candidate(it) }.takeIf { it >= 0 }?.let { return nameAt(ws, it) }
        val plain = ws.filter { candidate(it) }
        return plain.take(2).joinToString(" ") { stem(it) }.trim()
    }

    private fun has(ws: List<String>, set: Set<String>) = ws.any { it in set }
    private fun hasPhrase(t: String, list: List<String>) = list.any { t.contains(it) }

    fun parse(text: String): Hit? {
        val t = norm(text.trim())
        if (t.isEmpty()) return null
        val amountItem = ExpenseParser.parse(t).firstOrNull() ?: return null
        english(t.lowercase())?.let { (who, theyOwe) -> return hit(who, amountItem, theyOwe) }
        hindi(t)?.let { (who, theyOwe) -> return hit(who, amountItem, theyOwe) }
        bangla(t)?.let { (who, theyOwe) -> return hit(who, amountItem, theyOwe) }
        return null
    }

    /** Debt-like words + an amount + someone, but [parse] couldn't tell the direction. */
    fun suspect(text: String): Guess? {
        val t = norm(text.trim())
        if (t.isEmpty() || parse(t) != null) return null
        val p = ExpenseParser.parse(t).firstOrNull() ?: return null
        val low = t.lowercase()
        val ws = words(t)
        val strong = has(ws, loan) || has(ws, owedWord) || has(ws, debtWord) ||
            Regex("\\b(owe|owes|owed|loan|lend|lent|borrow|borrowed|debt|udhaar|udhar|dhar)\\b").containsMatchIn(low) || t.contains("उधार") || t.contains("कर्ज")
        val soft = (has(ws, get1) || has(ws, get3) || has(ws, give1Future) || has(ws, give3Future) || hasPhrase(t, giveMustPhrases)) &&
            (ws.any { it in meTo } || hasPhrase(t, meFrom) || ws.any { marked(it) })
        if (!strong && !soft) return null
        val who = person(ws)
        return Guess(if (who.length in 1..40) who else "", p.amount, p.currency)
    }

    private fun bangla(t: String): Pair<String, Boolean>? {
        val ws = words(t)
        val hasLoan = has(ws, loan)
        val fromMe = hasPhrase(t, meFrom)
        val toMe = ws.any { it in meTo }
        val atSomeone = atPerson.any { a -> Regex("\\S+\\s+$a").findAll(t).any { m -> words(m.value).first().let { it != "আমার" && marked(it) } } }

        // "রহিমকে ৫০০ ধার দিলাম" → I lent; "রহিম আমাকে ধার দিল" → they lent me
        if (hasLoan && has(ws, give1Past)) return person(ws, ::toMarked) to true
        if (hasLoan && has(ws, take1Past)) return person(ws) to false
        if (hasLoan && has(ws, give3Past) && toMe) return person(ws.filter { it !in meTo }) to false
        if (hasLoan && has(ws, take3Past)) return person(ws) to true
        // "রহিমের কাছে ৫০০ টাকা দেনা" / "আমি রহিমের কাছে ঋণী"
        if (has(ws, debtWord)) return person(ws) to false
        // "রহিম আমার কাছে ৫০০ পাওনা" (I owe) vs "রহিমের কাছে আমার ৫০০ পাওনা" / "আমি রহিমের কাছে পাওনা" (owed to me)
        if (has(ws, owedWord)) {
            return when {
                fromMe -> person(ws.filter { it != "আমার" }) to false
                atSomeone || ws.firstOrNull() == "আমি" || ws.contains("আমার") -> person(ws) to true
                else -> person(ws) to false
            }
        }
        // "রহিমকে ৫০০ ফেরত দিতে হবে" → I owe
        if (hasPhrase(t, giveMustPhrases)) {
            val target = ws.indexOfFirst { toMarked(it) && candidate(it) }
            if (target >= 0) return nameAt(ws, target) to false
            if (!toMe) person(ws).takeIf { it.isNotBlank() }?.let { return it to false }
        }
        // "রহিম আমাকে ৫০০ দেবে", "রহিম ৫০০ ফেরত দেবে" → they owe me
        if (hasPhrase(t, giveTheyPhrases) || has(ws, give3Future)) {
            val who = person(ws.filter { it !in meTo }) { false }
            if (who.isNotBlank()) return who to true
        }
        // "রহিম আমার কাছে ৫০০ পায়", "রহিম ৫০০ টাকা পাবে" → I owe
        if (has(ws, get3)) {
            val who = person(ws.filter { it != "আমার" }) { false }
            if (who.isNotBlank()) return who to false
        }
        // "রহিমের কাছে / থেকে ৫০০ পাই / পাবো" → they owe me
        if (has(ws, get1) && (atSomeone || ws.any { marked(it) })) return person(ws) to true
        // "রহিমকে ৫০০ দেব" → I owe (needs someone marked with -কে)
        if (has(ws, give1Future)) {
            val target = ws.indexOfFirst { toMarked(it) && candidate(it) }
            if (target >= 0) return nameAt(ws, target) to false
        }
        return null
    }

    private val enSkip = setOf("i", "me", "my", "the", "a", "an", "to", "from", "will", "has", "have", "had", "to", "needs", "need", "must", "should", "is", "going",
        "give", "pay", "return", "back", "get", "receive", "collect", "taka", "tk", "dollars", "dollar", "rupees", "rs", "bucks", "today", "yesterday", "tomorrow", "loan", "as", "of", "for", "money", "still", "and", "also", "later")
    private fun enName(s: String): String =
        words(s).filter { it.lowercase() !in enSkip && !isNumberish(it) && it.length > 1 }.take(2)
            .joinToString(" ") { w -> w.replaceFirstChar { c -> c.uppercase() } }.trim()

    private fun english(low: String): Pair<String, Boolean>? {
        val n = "([a-z\\u0980-\\u09FF]+(?:\\s+[a-z\\u0980-\\u09FF]+)?)"
        fun r(p: String) = Regex(p).find(low)
        r("$n\\s+owes?\\s+me")?.let { return enName(it.groupValues[1]) to true }
        r("\\bi\\s+owe\\s+$n")?.let { return enName(it.groupValues[1]) to false }
        r("$n\\s+(?:lent|loaned|gave)\\s+me\\b.*\\b(?:loan|lent|borrow)")?.let { return enName(it.groupValues[1]) to false }
        r("$n\\s+(?:lent|loaned)\\s+me")?.let { return enName(it.groupValues[1]) to false }
        r("$n\\s+borrowed\\b.*\\bfrom\\s+me")?.let { return enName(it.groupValues[1]) to true }
        r("\\b(?:borrowed|took\\s+(?:a\\s+)?loan)\\b.*?\\bfrom\\s+$n")?.let { return enName(it.groupValues[1]) to false }
        r("\\b(?:lent|loaned)\\s+(?:\\S+\\s+)*?(?:to\\s+)?$n")?.let { m -> enName(m.groupValues[1]).takeIf { it.isNotBlank() }?.let { return it to true } }
        r("\\bgave\\s+$n\\b.*\\b(?:loan|as a loan|to borrow)")?.let { return enName(it.groupValues[1]) to true }
        r("$n\\s+(?:will|has\\s+to|have\\s+to|needs\\s+to|need\\s+to|must|should|is\\s+going\\s+to|'ll)\\s+(?:give|pay|return)(?:\\s+back)?\\s+(?:it\\s+)?(?:to\\s+)?me")?.let { return enName(it.groupValues[1]) to true }
        r("\\b(?:i\\s+)?(?:will|'ll|have\\s+to|need\\s+to|must|should|to)\\s+(?:get|receive|collect)\\b.*?\\bfrom\\s+$n")?.let { return enName(it.groupValues[1]) to true }
        r("\\bi\\s*(?:will|'ll|have\\s+to|need\\s+to|must|should|am\\s+going\\s+to)\\s+(?:give|pay|return)(?:\\s+back)?\\s+(?:to\\s+)?$n")?.let { m ->
            enName(m.groupValues[1]).takeIf { it.isNotBlank() }?.let { return it to false }
        }
        r("$n\\s+(?:will|is\\s+going\\s+to|should|has\\s+to)\\s+get\\b.*\\bfrom\\s+me")?.let { return enName(it.groupValues[1]) to false }
        return null
    }

    private fun hindi(t: String): Pair<String, Boolean>? {
        if (!t.any { it in 'ऀ'..'ॿ' }) return null
        val ws = words(t)
        fun before(marker: String): String {
            val i = ws.indexOf(marker)
            return if (i > 0) ws[i - 1] else ws.firstOrNull { it !in setOf("मैंने", "मुझे", "मैं", "मेरा", "रुपये", "रुपए", "को", "से", "उधार") && !isNumberish(it) } ?: ""
        }
        return when {
            t.contains("उधार दि") || t.contains("कर्ज दि") -> if (ws.contains("मुझे")) before("ने") to false else before("को") to true
            t.contains("उधार लि") || t.contains("कर्ज लि") -> before("से") to false
            t.contains("देने हैं") || t.contains("देने है") || t.contains("देना है") || t.contains("लौटाने") -> before("को") to false
            t.contains("लेने हैं") || t.contains("लेने है") || t.contains("लेना है") -> before("से") to true
            ws.contains("मुझे") && (t.contains("देगा") || t.contains("देगी") || t.contains("देंगे")) -> (ws.firstOrNull { it != "मुझे" && !isNumberish(it) } ?: "") to true
            else -> null
        }
    }

    private fun hit(person: String, p: ParsedItem, theyOwe: Boolean): Hit? {
        val who = person.trim()
        return if (who.isBlank() || who.length > 40) null else Hit(who, p.amount, p.currency, theyOwe)
    }

    /** Saves it (amount in the display currency) and returns the new debt. */
    fun save(h: Hit, today: LocalDate): Debt {
        val code = resolveCurrency(h.currency)
        val shown = Expense(0, "", h.amount, "other", millisOf(today), currency = code, rateDate = Fx.lockKey()).shown
        val d = Debt(Money.newId(), h.person, shown, h.theyOwe)
        Money.upsertDebt(d)
        return d
    }
}

/* ---------------------------------------------------------------- tags */

private val tagRx = Regex("#[\\p{L}\\p{M}\\p{N}_]+")

/** "#trip" style tags in an expense's name or note. */
val Expense.tags: List<String> get() = (tagRx.findAll(item).map { it.value } + tagRx.findAll(note).map { it.value }).map { it.lowercase() }.distinct().toList()

/** "ট্যাগ ট্রিপ" / "tag trip" in a sentence → "#ট্রিপ" (null when there is none). */
fun spokenTag(text: String): String? =
    Regex("(?:ট্যাগ|tag)\\s+([\\p{L}\\p{M}\\p{N}_]+)", RegexOption.IGNORE_CASE).find(text)?.groupValues?.get(1)?.let { "#" + it.lowercase() }

fun allTags(): List<Pair<String, Double>> =
    Store.expenses.flatMap { e -> e.tags.map { it to e.shown } }.groupBy({ it.first }, { it.second }).map { it.key to it.value.sum() }.sortedByDescending { it.second }

/* ---------------------------------------------------------------- streaks & challenges */

object Streaks {
    private fun active(d: LocalDate) = Store.day(d).isNotEmpty() || d.toString() in Money.noSpendDays

    /** Days in a row with something logged (or marked "spent nothing"), up to today. */
    fun current(today: LocalDate): Int {
        var d = if (active(today)) today else today.minusDays(1)
        var n = 0
        while (active(d) && n < 3650) { n++; d = d.minusDays(1) }
        return n
    }

    fun best(): Int {
        val days = (Store.expenses.map { it.date } + Money.noSpendDays.mapNotNull { runCatching { LocalDate.parse(it) }.getOrNull() }).toSortedSet()
        var best = 0; var run = 0; var prev: LocalDate? = null
        for (d in days) { run = if (prev != null && prev.plusDays(1) == d) run + 1 else 1; best = maxOf(best, run); prev = d }
        return best
    }
}

enum class ChallengeState { ACTIVE, WON, FAILED }

data class ChallengeProgress(val value: Double, val goal: Double, val state: ChallengeState, val daysLeft: Int)

fun progressOf(c: Challenge, today: LocalDate): ChallengeProgress {
    val start = runCatching { LocalDate.parse(c.start) }.getOrDefault(today)
    val end = start.plusDays((c.days - 1).toLong())
    val last = if (today.isBefore(end)) today else end
    val range = generateSequence(start) { it.plusDays(1) }.takeWhile { !it.isAfter(last) }.toList()
    val over = today.isAfter(end)
    val left = if (over) 0 else (end.toEpochDay() - today.toEpochDay() + 1).toInt()
    return when (c.type) {
        "nospend" -> {
            val n = range.count { d -> Store.day(d).isEmpty() }.toDouble()
            val st = when { n >= c.target -> ChallengeState.WON; over || n + left < c.target -> ChallengeState.FAILED; else -> ChallengeState.ACTIVE }
            ChallengeProgress(n, c.target, st, left)
        }
        "streak" -> {
            val n = range.takeWhile { d -> Store.day(d).isNotEmpty() || d.toString() in Money.noSpendDays }.size.toDouble()
            val broken = range.any { d -> d.isBefore(today) && Store.day(d).isEmpty() && d.toString() !in Money.noSpendDays }
            val st = when { n >= c.days -> ChallengeState.WON; broken || over -> ChallengeState.FAILED; else -> ChallengeState.ACTIVE }
            ChallengeProgress(n, c.days.toDouble(), st, left)
        }
        else -> {
            val ks = catSet(c.category)
            val spent = Store.expenses.filter { !it.date.isBefore(start) && !it.date.isAfter(last) }.sumOf { if (c.type != "category") it.shown else it.shareOf(ks) }
            val st = when { spent > c.target -> ChallengeState.FAILED; over -> ChallengeState.WON; else -> ChallengeState.ACTIVE }
            ChallengeProgress(spent, c.target, st, left)
        }
    }
}

/* ---------------------------------------------------------------- full backup */

/** One file with everything: expenses, notes, the money planner — and (in the ZIP) every setting, chats and receipt photos. */
object FullBackup {
    /** Settings stores copied into a full backup, minus what must stay on this phone (lock PIN, sign-in, picked folders). */
    private val stores = mapOf(
        "ledgerly" to setOf("key", "token", "accountEmail", "deviceId", "lastSync", "lockType", "lockSalt", "lockHash", "lockFails", "lockUntil"),
        "detect" to emptySet(),
        "plus" to emptySet(),
        "backup" to setOf("folderUri", "folderOn", "driveOn", "driveEmail", "last", "lastDrive", "lastPhone", "count"),
    )

    private fun prefsJson(ctx: Context): JSONObject {
        val out = JSONObject()
        stores.forEach { (name, skip) ->
            val o = JSONObject()
            ctx.getSharedPreferences(name, Context.MODE_PRIVATE).all.forEach { (k, v) ->
                if (k in skip || v == null) return@forEach
                val t = when (v) { is Boolean -> "b"; is Int -> "i"; is Long -> "l"; is Float -> "f"; is String -> "s"; is Set<*> -> "S"; else -> return@forEach }
                o.put(k, JSONObject().put("t", t).put("v", if (v is Set<*>) JSONArray(v.map { it.toString() }) else v))
            }
            out.put(name, o)
        }
        return out
    }

    private fun restorePrefs(ctx: Context, all: JSONObject) {
        stores.forEach { (name, skip) ->
            val o = all.optJSONObject(name) ?: return@forEach
            val e = ctx.getSharedPreferences(name, Context.MODE_PRIVATE).edit()
            o.keys().forEach { k ->
                if (k in skip) return@forEach
                val x = o.getJSONObject(k)
                when (x.optString("t")) {
                    "b" -> e.putBoolean(k, x.getBoolean("v")); "i" -> e.putInt(k, x.getInt("v")); "l" -> e.putLong(k, x.getLong("v"))
                    "f" -> e.putFloat(k, x.getDouble("v").toFloat()); "s" -> e.putString(k, x.getString("v"))
                    "S" -> e.putStringSet(k, x.getJSONArray("v").let { a -> (0 until a.length()).map { a.getString(it) }.toSet() })
                }
            }
            e.commit()
        }
    }

    /** ZIP: data.json (everything) + chats + receipt photos. */
    fun exportZip(ctx: Context): ByteArray {
        val data = JSONObject(export()).put("version", 2).put("prefs", prefsJson(ctx)).put("apiKey", Prefs.apiKey)
        val bos = java.io.ByteArrayOutputStream()
        java.util.zip.ZipOutputStream(bos).use { z ->
            z.putNextEntry(java.util.zip.ZipEntry("data.json")); z.write(data.toString().toByteArray(Charsets.UTF_8)); z.closeEntry()
            val files = ctx.filesDir
            listOf("chats.json").forEach { n -> java.io.File(files, n).takeIf { it.exists() }?.let { f -> z.putNextEntry(java.util.zip.ZipEntry("files/$n")); z.write(f.readBytes()); z.closeEntry() } }
            listOf("receipts", "chat_files").forEach { d ->
                java.io.File(files, d).listFiles()?.filter { it.isFile }?.forEach { f -> z.putNextEntry(java.util.zip.ZipEntry("files/$d/${f.name}")); z.write(f.readBytes()); z.closeEntry() }
            }
        }
        return bos.toByteArray()
    }

    /** A ZIP from [exportZip] or an older .json backup. Returns (expenses in the file, whether the app must restart to load settings). */
    fun importAny(ctx: Context, bytes: ByteArray): Pair<Int, Boolean> {
        val isZip = bytes.size > 4 && bytes[0] == 'P'.code.toByte() && bytes[1] == 'K'.code.toByte()
        if (!isZip) return import(bytes.toString(Charsets.UTF_8)) to false
        var count = 0; var restart = false
        val files = ctx.filesDir.canonicalFile
        java.util.zip.ZipInputStream(java.io.ByteArrayInputStream(bytes)).use { z ->
            var e = z.nextEntry
            while (e != null) {
                val body = z.readBytes()
                when {
                    e.name == "data.json" -> {
                        val text = body.toString(Charsets.UTF_8)
                        count = import(text)
                        val o = JSONObject(text)
                        o.optJSONObject("prefs")?.let { restorePrefs(ctx, it); restart = true }
                        o.optString("apiKey").takeIf { it.isNotBlank() }?.let { Prefs.updateKey(it) }
                    }
                    e.name.startsWith("files/") && !e.isDirectory -> {
                        val out = java.io.File(files, e.name.removePrefix("files/")).canonicalFile
                        // never write outside the app's own folder
                        if (out.path.startsWith(files.path + java.io.File.separator)) { out.parentFile?.mkdirs(); out.writeBytes(body); restart = true }
                    }
                }
                e = z.nextEntry
            }
        }
        return count to restart
    }

    /** Settings are read at start-up, so the app reopens itself after a full restore. */
    fun restartSoon(ctx: Context) {
        android.os.Handler(android.os.Looper.getMainLooper()).postDelayed({
            val i = ctx.packageManager.getLaunchIntentForPackage(ctx.packageName) ?: return@postDelayed
            ctx.startActivity(android.content.Intent.makeRestartActivityTask(i.component))
            Runtime.getRuntime().exit(0)
        }, 1200)
    }

    fun export(): String = JSONObject()
        .put("app", "ledgerly").put("version", 1).put("created", System.currentTimeMillis())
        .put("currency", Prefs.currencyCode)
        .put("expenses", Store.changesSince(0))
        .put("notes", Notes.changesSince(0))
        .put("money", Money.toJson())
        .put("rates", Fx.allJson())
        .toString()

    /** Merges a backup in (newest copy of every entry wins, nothing is lost). Returns the number of expenses in the file. */
    fun import(text: String): Int {
        val o = JSONObject(text)
        require(o.optString("app") == "ledgerly")
        val ex = o.optJSONArray("expenses") ?: JSONArray()
        Store.applyRemote(ex)
        o.optJSONArray("notes")?.let { Notes.applyRemote(it) }
        o.optJSONArray("rates")?.let { Fx.applyRemote(it) }
        o.optJSONObject("money")?.let { Money.restoreFrom(it) }
        return ex.length()
    }
}
