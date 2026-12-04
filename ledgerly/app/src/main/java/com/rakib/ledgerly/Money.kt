package com.rakib.ledgerly

import android.content.Context
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import org.json.JSONArray
import org.json.JSONObject
import java.io.File
import java.time.LocalDate
import java.time.YearMonth

/* ---------------------------------------------------------------- money planner model */

/** [link]: which messages update this wallet ("bkash", "nagad", "rocket", "upay", "bank" or "bank:<name>"; "" = guess from the name). */
data class Wallet(val id: String, val name: String, val kind: String = "other", val opening: Double = 0.0, val link: String = "",
                  val hidden: Boolean = false, val currency: String = "",
                  /** Extra SMS senders (numbers or names) whose messages belong to this wallet, comma separated. */
                  val senders: String = "")

/** Money moved from one wallet to another (cash out, cash in, add money) — neither spending nor income. */
data class Transfer(
    val id: Long, val from: String, val to: String, val amount: Double, val currency: String, val time: Long,
    val note: String = "", val rateDate: String = "",
)

/** A correction to one wallet's balance (e.g. matched to the balance written in a bank/MFS message). */
/** A balance correction. [pending] = a gap the messages couldn't explain (a missing transaction), waiting for the user to say what it was. */
data class Adjust(val id: Long, val wallet: String, val delta: Double, val currency: String, val time: Long, val note: String = "", val rateDate: String = "", val pending: Boolean = false)

/**
 * One transaction picked up from an SMS or a notification. Keeps the message ID (TrxID) so the same transaction is
 * never added twice, and what it created so it can be undone. kind of each part: "e" expense, "i" income, "t" transfer, "a" adjust.
 */
data class Detected(
    val id: Long, val provider: String, val ref: String, val via: String, val type: String, val amount: Double, val wallet: String,
    val time: Long, val parts: List<Pair<String, Long>>, val undone: Boolean = false, val summary: String = "",
)

data class Income(
    val id: Long, val title: String, val amount: Double, val currency: String,
    val wallet: String, val time: Long, val rateDate: String = "",
    /** "" = income the user added; "in" = money that came into a wallet (someone sent it, cash in…) — not counted as income. */
    val kind: String = "",
) {
    val isIncome: Boolean get() = kind.isBlank()
    val date: LocalDate get() = java.time.Instant.ofEpochMilli(time).atZone(java.time.ZoneId.systemDefault()).toLocalDate()
}

data class Goal(val id: Long, val name: String, val target: Double, val saved: Double = 0.0, val deadline: String = "", val wallet: String = "")

/** A loan paid back in equal monthly instalments (EMI). [ratePct] = yearly interest %, [day] = due day of the month. */
data class Loan(val id: Long, val name: String, val principal: Double, val ratePct: Double, val months: Int, val start: String,
                val paid: Int = 0, val wallet: String = "", val day: Int = 1, val emiFixed: Double = 0.0)

/** A monthly repeating bill/subscription (or a monthly income such as salary). */
data class Bill(
    val id: Long, val item: String, val amount: Double, val category: String, val wallet: String,
    val day: Int, val income: Boolean = false, val lastPosted: String = "", val active: Boolean = true,
)

/** Money lent or borrowed. [theyOwe] = the other person owes me. */
data class Debt(
    val id: Long, val person: String, val amount: Double, val theyOwe: Boolean,
    val note: String = "", val due: String = "", val settled: Boolean = false, val time: Long = System.currentTimeMillis(),
    /** WhatsApp/phone number (optional), a reminder time (0 = none) and whether it went out. */
    val phone: String = "", val remindAt: Long = 0L, val reminded: Boolean = false,
)

/** A savings challenge. type: "limit" (spend ≤ target), "nospend" (target no-spend days), "category" (spend ≤ target in a category), "streak" (log every day). */
data class Challenge(val id: Long, val type: String, val target: Double, val start: String, val days: Int, val category: String = "")

/** Everything beyond plain expenses. Saved on the phone as one file and synced as one blob (newest wins). */
object Money {
    const val CASH = "cash"
    val wallets = mutableStateListOf<Wallet>()
    val incomes = mutableStateListOf<Income>()
    val goals = mutableStateListOf<Goal>()
    val bills = mutableStateListOf<Bill>()
    val debts = mutableStateListOf<Debt>()
    /** Monthly limits in the display currency: "all" or a category key. */
    val budgets = mutableStateMapOf<String, Double>()
    val challenges = mutableStateListOf<Challenge>()
    val transfers = mutableStateListOf<Transfer>()
    val adjusts = mutableStateListOf<Adjust>()
    /** Recently detected transactions (newest first, last 400 kept). */
    val detected = mutableStateListOf<Detected>()
    /** Where an entry came from: "voice", "sms", "notif" (key: "e:<id>", "i:<id>", "t:<id>", "a:<id>"). Manual entries aren't listed. */
    val sources = mutableStateMapOf<String, String>()
    /** Days the user marked as "spent nothing" (keeps the streak alive). */
    val noSpendDays = androidx.compose.runtime.mutableStateListOf<String>()
    private val alerted = HashSet<String>()
    /** Learned "word → category" rules (from edits, or added by hand). */
    val rules = mutableStateMapOf<String, String>()
    val loans = mutableStateListOf<Loan>()
    /** AI monthly reports, by "yyyy-MM". */
    val aiMonth = mutableStateMapOf<String, String>()
    var aiTips by mutableStateOf("")
    var aiTipsWeek by mutableStateOf("")
    var updated by mutableLongStateOf(0L)
    var onChange: (() -> Unit)? = null

    private var file: File? = null
    private var seq = 0L
    fun newId(): Long { val n = System.currentTimeMillis(); seq = if (n > seq) n else seq + 1; return seq }

    fun init(ctx: Context) {
        file = File(ctx.filesDir, "money.json")
        try { load(JSONObject(file!!.takeIf { it.exists() }?.readText() ?: "{}")) } catch (_: Exception) { load(JSONObject()) }
        ExpenseParser.userRule = { ruleFor(it) }
    }

    private fun load(o: JSONObject) {
        wallets.clear(); incomes.clear(); goals.clear(); bills.clear(); debts.clear(); budgets.clear(); alerted.clear(); challenges.clear(); noSpendDays.clear()
        transfers.clear(); adjusts.clear(); detected.clear(); sources.clear(); rules.clear(); loans.clear(); aiMonth.clear()
        o.optJSONObject("rules")?.let { b -> b.keys().forEach { k -> rules[k] = b.optString(k) } }
        o.optJSONObject("aiMonth")?.let { b -> b.keys().forEach { k -> aiMonth[k] = b.optString(k) } }
        o.optJSONArray("loans")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { loans += Loan(it.getLong("id"), it.optString("name"), it.optDouble("principal", 0.0), it.optDouble("rate", 0.0), it.optInt("months", 12), it.optString("start"), it.optInt("paid"), it.optString("wallet"), it.optInt("day", 1), it.optDouble("emi", 0.0)) } }
        o.optJSONArray("transfers")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { transfers += Transfer(it.getLong("id"), it.optString("from", CASH), it.optString("to", CASH), it.optDouble("amount", 0.0), it.optString("currency", Prefs.currencyCode), it.getLong("time"), it.optString("note"), it.optString("rateDate")) } }
        o.optJSONArray("adjusts")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { adjusts += Adjust(it.getLong("id"), it.optString("wallet", CASH), it.optDouble("delta", 0.0), it.optString("currency", Prefs.currencyCode), it.getLong("time"), it.optString("note"), it.optString("rateDate"), it.optBoolean("pending")) } }
        o.optJSONArray("detected")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { d ->
            val parts = ArrayList<Pair<String, Long>>()
            d.optJSONArray("parts")?.let { pa -> for (k in 0 until pa.length()) pa.getString(k).split(":").let { if (it.size == 2) parts += it[0] to (it[1].toLongOrNull() ?: 0L) } }
            detected += Detected(d.getLong("id"), d.optString("provider"), d.optString("ref"), d.optString("via"), d.optString("type"), d.optDouble("amount", 0.0), d.optString("wallet"), d.optLong("time"), parts, d.optBoolean("undone"), d.optString("summary"))
        } }
        o.optJSONObject("sources")?.let { b -> b.keys().forEach { k -> sources[k] = b.optString(k) } }
        o.optJSONArray("challenges")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { challenges += Challenge(it.getLong("id"), it.optString("type"), it.optDouble("target", 0.0), it.optString("start"), it.optInt("days", 7), it.optString("category")) } }
        o.optJSONArray("noSpend")?.let { a -> for (i in 0 until a.length()) noSpendDays += a.getString(i) }
        o.optJSONArray("wallets")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { wallets += Wallet(it.getString("id"), it.optString("name"), it.optString("kind", "other"), it.optDouble("opening", 0.0), it.optString("link"), it.optBoolean("hidden"), it.optString("currency"), it.optString("senders")) } }
        if (wallets.none { it.id == CASH }) wallets.add(0, Wallet(CASH, "", "cash"))
        o.optJSONArray("incomes")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { incomes += Income(it.getLong("id"), it.optString("title"), it.optDouble("amount", 0.0), it.optString("currency", Prefs.currencyCode), it.optString("wallet", CASH), it.getLong("time"), it.optString("rateDate"),
            // older saves: money that came in from a message/screenshot is wallet money, not income
            if (it.has("kind")) it.optString("kind") else if (sources["i:" + it.getLong("id")] in setOf("sms", "notif", "photo")) "in" else "") } }
        o.optJSONArray("goals")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { goals += Goal(it.getLong("id"), it.optString("name"), it.optDouble("target", 0.0), it.optDouble("saved", 0.0), it.optString("deadline"), it.optString("wallet")) } }
        o.optJSONArray("bills")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { bills += Bill(it.getLong("id"), it.optString("item"), it.optDouble("amount", 0.0), it.optString("category", "bills"), it.optString("wallet", CASH), it.optInt("day", 1), it.optBoolean("income"), it.optString("lastPosted"), it.optBoolean("active", true)) } }
        o.optJSONArray("debts")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { debts += Debt(it.getLong("id"), it.optString("person"), it.optDouble("amount", 0.0), it.optBoolean("theyOwe"), it.optString("note"), it.optString("due"), it.optBoolean("settled"), it.optLong("time"), it.optString("phone"), it.optLong("remindAt"), it.optBoolean("reminded")) } }
        o.optJSONObject("budgets")?.let { b -> b.keys().forEach { k -> budgets[k] = b.optDouble(k, 0.0) } }
        o.optJSONArray("alerted")?.let { a -> for (i in 0 until a.length()) alerted += a.getString(i) }
        aiTips = o.optString("aiTips"); aiTipsWeek = o.optString("aiTipsWeek")
        updated = o.optLong("updated", 0L)
    }

    fun toJson(): JSONObject {
        val o = JSONObject()
        o.put("wallets", JSONArray().apply { wallets.forEach { put(JSONObject().put("id", it.id).put("name", it.name).put("kind", it.kind).put("opening", it.opening).put("link", it.link).put("hidden", it.hidden).put("currency", it.currency).put("senders", it.senders)) } })
        o.put("transfers", JSONArray().apply { transfers.forEach { put(JSONObject().put("id", it.id).put("from", it.from).put("to", it.to).put("amount", it.amount).put("currency", it.currency).put("time", it.time).put("note", it.note).put("rateDate", it.rateDate)) } })
        o.put("adjusts", JSONArray().apply { adjusts.forEach { put(JSONObject().put("id", it.id).put("wallet", it.wallet).put("delta", it.delta).put("currency", it.currency).put("time", it.time).put("note", it.note).put("rateDate", it.rateDate).put("pending", it.pending)) } })
        o.put("detected", JSONArray().apply { detected.take(400).forEach { d -> put(JSONObject().put("id", d.id).put("provider", d.provider).put("ref", d.ref).put("via", d.via).put("type", d.type).put("amount", d.amount).put("wallet", d.wallet).put("time", d.time).put("undone", d.undone).put("summary", d.summary).put("parts", JSONArray(d.parts.map { "${it.first}:${it.second}" }))) } })
        o.put("sources", JSONObject().apply { sources.entries.toList().takeLast(3000).forEach { (k, v) -> put(k, v) } })
        o.put("incomes", JSONArray().apply { incomes.forEach { put(JSONObject().put("id", it.id).put("title", it.title).put("amount", it.amount).put("currency", it.currency).put("wallet", it.wallet).put("time", it.time).put("rateDate", it.rateDate).put("kind", it.kind)) } })
        o.put("goals", JSONArray().apply { goals.forEach { put(JSONObject().put("id", it.id).put("name", it.name).put("target", it.target).put("saved", it.saved).put("deadline", it.deadline).put("wallet", it.wallet)) } })
        o.put("bills", JSONArray().apply { bills.forEach { put(JSONObject().put("id", it.id).put("item", it.item).put("amount", it.amount).put("category", it.category).put("wallet", it.wallet).put("day", it.day).put("income", it.income).put("lastPosted", it.lastPosted).put("active", it.active)) } })
        o.put("debts", JSONArray().apply { debts.forEach { put(JSONObject().put("id", it.id).put("person", it.person).put("amount", it.amount).put("theyOwe", it.theyOwe).put("note", it.note).put("due", it.due).put("settled", it.settled).put("time", it.time).put("phone", it.phone).put("remindAt", it.remindAt).put("reminded", it.reminded)) } })
        o.put("budgets", JSONObject().apply { budgets.forEach { (k, v) -> put(k, v) } })
        o.put("alerted", JSONArray(alerted.toList()))
        o.put("challenges", JSONArray().apply { challenges.forEach { put(JSONObject().put("id", it.id).put("type", it.type).put("target", it.target).put("start", it.start).put("days", it.days).put("category", it.category)) } })
        o.put("noSpend", JSONArray(noSpendDays.toList()))
        o.put("aiTips", aiTips).put("aiTipsWeek", aiTipsWeek)
        o.put("rules", JSONObject().apply { rules.forEach { (k, v) -> put(k, v) } })
        o.put("aiMonth", JSONObject().apply { aiMonth.entries.toList().takeLast(24).forEach { (k, v) -> put(k, v) } })
        o.put("loans", JSONArray().apply { loans.forEach { put(JSONObject().put("id", it.id).put("name", it.name).put("principal", it.principal).put("rate", it.ratePct).put("months", it.months).put("start", it.start).put("paid", it.paid).put("wallet", it.wallet).put("day", it.day).put("emi", it.emiFixed)) } })
        o.put("updated", updated)
        return o
    }

    /** Saves; [touch] marks it as a user change (so it wins the next sync). */
    fun save(touch: Boolean = true) {
        if (touch) updated = System.currentTimeMillis()
        val text = toJson().toString()
        val f = file ?: return
        try {
            val tmp = File(f.parentFile, "money.json.tmp")
            tmp.writeText(text)
            if (!tmp.renameTo(f)) { f.writeText(text); tmp.delete() }
        } catch (_: Exception) { }
        if (touch) onChange?.invoke()
    }

    /** Restore from a full backup file (replaces the planner data). */
    fun restoreFrom(data: JSONObject) { load(data); save() }

    /** Server copy is newer than ours: take it. */
    fun applyRemote(remoteUpdated: Long, data: String) {
        if (remoteUpdated <= updated) return
        try { load(JSONObject(data)); updated = remoteUpdated; save(touch = false) } catch (_: Exception) { }
    }

    /* ---- wallets ---- */

    fun walletName(id: String): String {
        val w = wallets.firstOrNull { it.id == id.ifBlank { CASH } } ?: return S.walletCash
        return if (w.id == CASH && w.name.isBlank()) S.walletCash else w.name
    }

    fun wallet(id: String): Wallet = wallets.firstOrNull { it.id == id.ifBlank { CASH } } ?: wallets.first()

    fun upsertWallet(w: Wallet) {
        val i = wallets.indexOfFirst { it.id == w.id }
        if (i >= 0) wallets[i] = w else wallets += w
        save()
    }

    fun deleteWallet(id: String) {
        if (id == CASH) return
        wallets.removeAll { it.id == id }
        transfers.removeAll { it.from == id || it.to == id }
        adjusts.removeAll { it.wallet == id }
        save()
    }

    /** Words that name each wallet in speech: its own name, plus the provider's names (বিকাশ/bKash …). */
    fun walletRefs(): List<WalletRef> = wallets.map { w ->
        val words = ArrayList<String>()
        // cash = the money in my hand
        if (w.id == CASH) words += listOf("ক্যাশ", "cash", "হাত", "in hand")
        if (w.name.isNotBlank()) words += w.name
        val prov = providerOf(w)
        providerWords[prov]?.let { words += it }
        if (prov == "bank" || w.kind == "bank") words += listOf("ব্যাংক", "ব্যাঙ্ক", "bank")
        WalletRef(w.id, words.distinct())
    }

    val providerWords = mapOf(
        "bkash" to listOf("bkash", "বিকাশ", "বিকাস"),
        "nagad" to listOf("nagad", "নগদ", "নাগাদ"),
        "rocket" to listOf("rocket", "রকেট"),
        "upay" to listOf("upay", "উপায়", "উপায়"),
    )

    /** The message source a wallet follows: its explicit link, else guessed from its name. */
    /** "01712-345678", "+8801712345678" and "1712345678" are the same sender. */
    fun senderKey(s: String): String {
        val d = s.filter { it.isDigit() }
        return if (d.length >= 10) d.takeLast(10) else s.trim().lowercase()
    }

    /** The wallet a sender was tied to by the user, if any. */
    fun walletForSender(sender: String): Wallet? {
        if (sender.isBlank()) return null
        val k = senderKey(sender)
        return wallets.firstOrNull { w -> w.senders.split(',').map { it.trim() }.filter { it.isNotBlank() }.any { senderKey(it) == k } }
    }

    fun providerOf(w: Wallet): String {
        if (w.link.isNotBlank()) return w.link.substringBefore(":")
        val n = w.name.lowercase()
        providerWords.forEach { (p, ws) -> if (ws.any { it in n }) return p }
        return if (w.kind == "bank") "bank" else ""
    }

    private fun conv(amount: Double, currency: String, time: Long, rateDate: String): Double =
        Expense(0, "", amount, "other", time, currency = currency, rateDate = rateDate).shown

    fun incomeShown(i: Income): Double = conv(i.amount, i.currency, i.time, i.rateDate)

    fun transferShown(t: Transfer): Double = conv(t.amount, t.currency, t.time, t.rateDate)
    fun adjustShown(a: Adjust): Double = conv(a.delta, a.currency, a.time, a.rateDate)

    /** Opening + income − spending ± transfers ± corrections, in the display currency. */
    fun balance(id: String): Double {
        val w = wallet(id)
        val key = w.id
        val inc = incomes.filter { it.wallet.ifBlank { CASH } == key }.sumOf { incomeShown(it) }
        val out = Store.expenses.filter { it.wallet.ifBlank { CASH } == key }.sumOf { it.shown }
        val tin = transfers.filter { it.to == key }.sumOf { transferShown(it) }
        val tout = transfers.filter { it.from == key }.sumOf { transferShown(it) }
        val adj = adjusts.filter { it.wallet == key }.sumOf { adjustShown(it) }
        return w.opening + inc - out + tin - tout + adj
    }

    /* ---- transfers & corrections ---- */

    fun addTransfer(t: Transfer, source: String = "") { transfers += t; if (source.isNotEmpty()) sources["t:${t.id}"] = source; save() }
    fun deleteTransfer(id: Long) { transfers.removeAll { it.id == id }; sources.remove("t:$id"); save() }
    fun addAdjust(a: Adjust, source: String = "") { adjusts += a; if (source.isNotEmpty()) sources["a:${a.id}"] = source; save() }
    fun deleteAdjust(id: Long) { adjusts.removeAll { it.id == id }; sources.remove("a:$id"); save() }
    fun markSource(kind: String, id: Long, source: String) { sources["$kind:$id"] = source; save(touch = false) }

    /** Sets a wallet to an exact balance by adding a correction (the difference). */
    fun setBalance(walletId: String, target: Double, note: String, source: String = "") {
        val diff = target - balance(walletId)
        if (kotlin.math.abs(diff) < 0.005) return
        addAdjust(Adjust(newId(), walletId, diff, Prefs.currencyCode, System.currentTimeMillis(), note, Fx.lockKey()), source)
    }

    fun totalBalance(): Double = wallets.sumOf { balance(it.id) }

    private val aliases = mapOf(
        "mobile" to listOf("bkash", "বিকাশ", "nagad", "নগদ", "rocket", "রকেট", "upay", "উপায়"),
        "bank" to listOf("bank", "ব্যাংক", "ব্যাঙ্ক"),
        "card" to listOf("card", "কার্ড"),
        "cash" to listOf("cash", "ক্যাশ"),
    )

    /** Which wallet a sentence names ("বিকাশ থেকে…", "paid by card"), or null. */
    fun detectWallet(text: String): String? {
        val t = text.lowercase()
        // a wallet's own name wins (e.g. "bKash", "DBBL")
        wallets.filter { it.name.isNotBlank() }.sortedByDescending { it.name.length }.firstOrNull { t.contains(it.name.lowercase()) }?.let { return it.id }
        for ((kind, words) in aliases) {
            val hit = words.firstOrNull { t.contains(it) } ?: continue
            if (kind == "cash") return CASH
            // a mobile-banking word picks the wallet whose name matches it best, else the first of that kind
            val byName = wallets.firstOrNull { w -> w.name.isNotBlank() && words.any { a -> w.name.lowercase().contains(a) } && (w.name.lowercase().contains(hit) || kind != "mobile") }
            return (byName ?: wallets.firstOrNull { it.kind == kind })?.id
        }
        return null
    }

    /* ---- income ---- */

    // whole words only — "আয়না" (mirror) or "salaryman" must not count as income
    private val incomeWords = setOf("আয়", "আয়", "ইনকাম", "পেলাম", "পেয়েছি", "পেয়েছি", "পাইছি", "পাইলাম", "বোনাস", "income", "salary", "earned", "received", "bonus", "paycheck")
    private val incomePrefixes = listOf("বেতন", "স্যালারি", "salary")
    fun isIncomeText(text: String): Boolean {
        val low = text.lowercase()
        if ("got paid" in low) return true
        val words = low.split(Regex("[^\\p{L}\\p{M}]+")).filter { it.isNotBlank() }
        return words.any { w -> w in incomeWords || incomePrefixes.any { w.startsWith(it) } }
    }

    fun addIncome(i: Income) { incomes += i; save() }
    fun deleteIncome(id: Long) { incomes.removeAll { it.id == id }; save() }
    fun incomeIn(ym: YearMonth): Double = incomes.filter { it.isIncome && YearMonth.from(it.date) == ym }.sumOf { incomeShown(it) }

    /* ---- budgets ---- */

    fun setBudget(key: String, limit: Double?) {
        if (limit == null || limit <= 0) budgets.remove(key) else budgets[key] = limit
        save()
    }

    fun spentIn(ym: YearMonth, category: String? = null): Double =
        if (category == null) Store.inMonth(ym).sumOf { it.shown } else catSet(category).let { ks -> Store.inMonth(ym).sumOf { it.shareOf(ks) } }

    /** New 80% / 100% crossings this month (each reported once). */
    fun budgetAlerts(today: LocalDate): List<String> {
        val ym = YearMonth.from(today)
        val out = ArrayList<String>()
        for ((key, limit) in budgets) {
            if (limit <= 0) continue
            val spent = spentIn(ym, if (key == "all") null else key)
            val name = if (key == "all") S.monthlyBudget else S.categoryName(Category.of(key))
            for (step in listOf(100, 80)) {
                if (spent >= limit * step / 100.0) {
                    val tag = "$ym:$key:$step"
                    if (tag !in alerted) {
                        alerted += tag
                        if (step == 100) alerted += "$ym:$key:80"
                        out += if (step == 100) S.budgetOver(name, money(spent - limit)) else S.budgetNear(name, money(limit - spent))
                    }
                    break
                }
            }
        }
        if (out.isNotEmpty()) save(touch = false)
        return out
    }

    /* ---- goals ---- */

    fun upsertGoal(g: Goal) { val i = goals.indexOfFirst { it.id == g.id }; if (i >= 0) goals[i] = g else goals += g; save() }
    fun deleteGoal(id: Long) { goals.removeAll { it.id == id }; save() }
    /** Saved so far: a goal tied to a wallet follows that wallet's balance. */
    fun goalSaved(g: Goal): Double = if (g.wallet.isNotBlank() && wallets.any { it.id == g.wallet }) maxOf(0.0, balance(g.wallet)) else g.saved
    fun upsertLoan(l: Loan) { val i = loans.indexOfFirst { it.id == l.id }; if (i >= 0) loans[i] = l else loans += l; save() }
    fun deleteLoan(id: Long) { loans.removeAll { it.id == id }; save() }
    fun learnRule(item: String, category: String) {
        val k = item.trim().lowercase()
        if (k.length < 2 || k.length > 40) return
        if (rules[k] == category) return
        rules[k] = category; save()
    }
    fun deleteRule(k: String) { rules.remove(k); save() }
    /** The learned category for an item: exact name first, then a learned word inside it. */
    fun ruleFor(item: String): String? {
        val t = item.trim().lowercase()
        if (t.isEmpty()) return null
        rules[t]?.let { return it }
        return rules.entries.filter { it.key.length >= 3 && t.contains(it.key) }.maxByOrNull { it.key.length }?.value
    }

    /* ---- bills ---- */

    fun upsertBill(b: Bill) { val i = bills.indexOfFirst { it.id == b.id }; if (i >= 0) bills[i] = b else bills += b; save() }
    fun deleteBill(id: Long) { bills.removeAll { it.id == id }; save() }

    fun nextDate(b: Bill, today: LocalDate): LocalDate {
        val ym = YearMonth.from(today)
        val thisMonth = ym.atDay(b.day.coerceIn(1, ym.lengthOfMonth()))
        return if (b.lastPosted == ym.toString() || thisMonth.isBefore(today)) {
            val n = ym.plusMonths(1); n.atDay(b.day.coerceIn(1, n.lengthOfMonth()))
        } else thisMonth
    }

    /** Adds this month's bills/salary once their day has come. Returns what was added. */
    fun postDueBills(today: LocalDate): List<String> {
        val ym = YearMonth.from(today)
        val posted = ArrayList<String>()
        bills.toList().forEach { b ->
            if (!b.active || b.lastPosted == ym.toString()) return@forEach
            val day = b.day.coerceIn(1, ym.lengthOfMonth())
            if (today.dayOfMonth < day) return@forEach
            val time = millisOf(ym.atDay(day), java.time.LocalTime.of(9, 0))
            if (b.income) incomes += Income(newId(), b.item, b.amount, Prefs.currencyCode, b.wallet, time, Fx.lockKey())
            else Store.add(Expense(Store.newId(), b.item, b.amount, b.category, time, note = S.autoAdded, currency = Prefs.currencyCode, rateDate = Fx.lockKey(), wallet = b.wallet))
            bills[bills.indexOf(b)] = b.copy(lastPosted = ym.toString())
            posted += b.item
        }
        if (posted.isNotEmpty()) save()
        return posted
    }

    /* ---- debts ---- */

    fun upsertDebt(d: Debt) { val i = debts.indexOfFirst { it.id == d.id }; if (i >= 0) debts[i] = d else debts += d; save() }
    fun deleteDebt(id: Long) { debts.removeAll { it.id == id }; save() }
    fun owedToMe(): Double = debts.filter { !it.settled && it.theyOwe }.sumOf { it.amount }
    fun iOwe(): Double = debts.filter { !it.settled && !it.theyOwe }.sumOf { it.amount }
}

/** Loads everything once, for places that run without the screen (alarms, widget). */
object Boot {
    @Volatile var ready = false
    fun ensure(ctx: Context) {
        if (ready) return
        synchronized(this) {
            if (ready) return
            val app = ctx.applicationContext
            Prefs.init(app); Store.init(app); Notes.init(app); Fx.init(app); Money.init(app); BackupPrefs.init(app); DetectPrefs.init(app); PlusPrefs.init(app)
            ready = true
        }
    }
}
