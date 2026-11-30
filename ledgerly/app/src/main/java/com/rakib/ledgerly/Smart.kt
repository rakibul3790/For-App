package com.rakib.ledgerly

import org.json.JSONArray
import org.json.JSONObject
import java.time.LocalDate

/* ---------------------------------------------------------------- lent / borrowed by voice */

/**
 * Understands "I'll get / I owe" sentences so they go to Lent & borrowed instead of spending:
 *  • "রহিমের কাছে ৫০০ টাকা পাই", "রহিমের থেকে ৫০০ পাবো", "রহিমকে ৫০০ টাকা ধার দিলাম", "Rahim owes me 500", "lent Rahim 500"
 *    → Rahim owes me
 *  • "রহিম আমার কাছে ৫০০ টাকা পায়", "রহিমের থেকে ৫০০ ধার নিলাম", "I owe Rahim 500", "borrowed 500 from Rahim"
 *    → I owe Rahim
 */
object DebtParser {
    data class Hit(val person: String, val amount: Double, val currency: String?, val theyOwe: Boolean)

    private val iGet = setOf("পাই", "পাবো", "পাব", "পাবো", "পাইবো", "পাওনা")
    private val theyGet = setOf("পায়", "পায়", "পাবে", "পাইবে")
    private val lentBn = listOf("ধার দিলাম", "ধার দিয়েছি", "ধার দিয়েছি", "ধার দিছি", "লোন দিলাম", "ধার দিলাম")
    private val borrowedBn = listOf("ধার নিলাম", "ধার নিয়েছি", "ধার নিয়েছি", "ধার নিছি", "লোন নিলাম")
    private val mine = listOf("আমার কাছে", "আমার থেকে", "আমার কাছ থেকে", "আমার কাছথেকে")
    private val skip = setOf("আমি", "আমার", "টাকা", "টাকার", "i", "me", "my", "taka", "tk", "the", "a", "to", "from", "আজ", "কাল", "today", "yesterday")

    private fun words(s: String) = s.split(Regex("[\\s,.;!?।]+")).filter { it.isNotBlank() }

    /** "রহিমের" → "রহিম", "রাজুর" → "রাজু", "রহিমকে" → "রহিম". */
    private fun stem(w: String): String {
        var x = w.trim()
        for (suf in listOf("এর", "ের")) if (x.length > suf.length + 1 && x.endsWith(suf)) return x.dropLast(suf.length)
        if (x.endsWith("কে") && x.length > 3) return x.dropLast(2)
        if (x.endsWith("র") && x.length > 2 && x[x.length - 2] in "ািীুূোৌৈ") x = x.dropLast(1)
        return x
    }

    private fun isNumberish(w: String) = w.any { it.isDigit() || it in "০১২৩৪৫৬৭৮৯" } || ExpenseParser.parse(w).isNotEmpty()

    private fun name(ws: List<String>): String =
        ws.filterNot { it.lowercase() in skip || isNumberish(it) || it.lowercase() in setOf("এর", "কাছে", "থেকে") }
            .takeLast(2).joinToString(" ") { stem(it) }.trim()

    fun parse(text: String): Hit? {
        val t = text.trim()
        if (t.isEmpty()) return null
        val low = t.lowercase()
        val amountItem = ExpenseParser.parse(t).firstOrNull() ?: return null
        val ws = words(t)
        // ---- English ----
        Regex("(.+?)\\s+owes\\s+me").find(low)?.let { m -> return hit(name(words(m.groupValues[1])), amountItem, true) }
        Regex("\\bi\\s+owe\\s+(.+)").find(low)?.let { m -> return hit(name(words(m.groupValues[1]).take(3)), amountItem, false) }
        Regex("\\b(?:lent|loaned)\\b\\s+(?:.*?\\bto\\s+)?(.+)").find(low)?.let { m -> return hit(name(words(m.groupValues[1]).take(3)), amountItem, true) }
        Regex("\\bborrowed\\b.*?\\bfrom\\s+(.+)").find(low)?.let { m -> return hit(name(words(m.groupValues[1]).take(3)), amountItem, false) }
        // ---- Bangla ----
        val mineAt = mine.map { t.indexOf(it) }.filter { it >= 0 }.minOrNull()
        if (mineAt != null && ws.any { it in theyGet }) {
            // "রহিম আমার কাছে ৫০০ টাকা পায়" → I owe
            return hit(name(words(t.substring(0, mineAt))), amountItem, false)
        }
        lentBn.firstOrNull { t.contains(it) }?.let { verb ->
            val before = t.substring(0, t.indexOf(verb))
            val who = words(before).firstOrNull { it.endsWith("কে") }?.let { stem(it) } ?: name(words(before))
            return hit(who, amountItem, true)
        }
        borrowedBn.firstOrNull { t.contains(it) }?.let { verb ->
            val before = t.substring(0, t.indexOf(verb))
            val cut = listOf("কাছ থেকে", "থেকে", "কাছে").map { before.indexOf(it) }.filter { it >= 0 }.minOrNull() ?: before.length
            return hit(name(words(before.substring(0, cut))), amountItem, false)
        }
        if (ws.any { it in iGet }) {
            // "রহিমের কাছে / থেকে ৫০০ টাকা পাই"
            val cut = listOf("কাছ থেকে", "এর কাছে", "কাছে", "থেকে").map { t.indexOf(it) }.filter { it >= 0 }.minOrNull()
            if (cut != null) return hit(name(words(t.substring(0, cut))), amountItem, true)
        }
        return null
    }

    private fun hit(person: String, p: ParsedItem, theyOwe: Boolean): Hit? =
        if (person.isBlank() || person.length > 40) null else Hit(person, p.amount, p.currency, theyOwe)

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
            val spent = Store.expenses.filter { !it.date.isBefore(start) && !it.date.isAfter(last) && (c.type != "category" || it.category == c.category) }.sumOf { it.shown }
            val st = when { spent > c.target -> ChallengeState.FAILED; over -> ChallengeState.WON; else -> ChallengeState.ACTIVE }
            ChallengeProgress(spent, c.target, st, left)
        }
    }
}

/* ---------------------------------------------------------------- full backup */

/** One file with everything: expenses, notes and the whole money planner. */
object FullBackup {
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
