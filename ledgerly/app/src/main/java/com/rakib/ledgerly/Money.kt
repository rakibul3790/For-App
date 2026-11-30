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

data class Wallet(val id: String, val name: String, val kind: String = "other", val opening: Double = 0.0)

data class Income(
    val id: Long, val title: String, val amount: Double, val currency: String,
    val wallet: String, val time: Long, val rateDate: String = "",
) {
    val date: LocalDate get() = java.time.Instant.ofEpochMilli(time).atZone(java.time.ZoneId.systemDefault()).toLocalDate()
}

data class Goal(val id: Long, val name: String, val target: Double, val saved: Double = 0.0, val deadline: String = "")

/** A monthly repeating bill/subscription (or a monthly income such as salary). */
data class Bill(
    val id: Long, val item: String, val amount: Double, val category: String, val wallet: String,
    val day: Int, val income: Boolean = false, val lastPosted: String = "", val active: Boolean = true,
)

/** Money lent or borrowed. [theyOwe] = the other person owes me. */
data class Debt(
    val id: Long, val person: String, val amount: Double, val theyOwe: Boolean,
    val note: String = "", val due: String = "", val settled: Boolean = false, val time: Long = System.currentTimeMillis(),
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
    /** Days the user marked as "spent nothing" (keeps the streak alive). */
    val noSpendDays = androidx.compose.runtime.mutableStateListOf<String>()
    private val alerted = HashSet<String>()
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
    }

    private fun load(o: JSONObject) {
        wallets.clear(); incomes.clear(); goals.clear(); bills.clear(); debts.clear(); budgets.clear(); alerted.clear(); challenges.clear(); noSpendDays.clear()
        o.optJSONArray("challenges")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { challenges += Challenge(it.getLong("id"), it.optString("type"), it.optDouble("target", 0.0), it.optString("start"), it.optInt("days", 7), it.optString("category")) } }
        o.optJSONArray("noSpend")?.let { a -> for (i in 0 until a.length()) noSpendDays += a.getString(i) }
        o.optJSONArray("wallets")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { wallets += Wallet(it.getString("id"), it.optString("name"), it.optString("kind", "other"), it.optDouble("opening", 0.0)) } }
        if (wallets.none { it.id == CASH }) wallets.add(0, Wallet(CASH, "", "cash"))
        o.optJSONArray("incomes")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { incomes += Income(it.getLong("id"), it.optString("title"), it.optDouble("amount", 0.0), it.optString("currency", Prefs.currencyCode), it.optString("wallet", CASH), it.getLong("time"), it.optString("rateDate")) } }
        o.optJSONArray("goals")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { goals += Goal(it.getLong("id"), it.optString("name"), it.optDouble("target", 0.0), it.optDouble("saved", 0.0), it.optString("deadline")) } }
        o.optJSONArray("bills")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { bills += Bill(it.getLong("id"), it.optString("item"), it.optDouble("amount", 0.0), it.optString("category", "bills"), it.optString("wallet", CASH), it.optInt("day", 1), it.optBoolean("income"), it.optString("lastPosted"), it.optBoolean("active", true)) } }
        o.optJSONArray("debts")?.let { a -> for (i in 0 until a.length()) a.getJSONObject(i).let { debts += Debt(it.getLong("id"), it.optString("person"), it.optDouble("amount", 0.0), it.optBoolean("theyOwe"), it.optString("note"), it.optString("due"), it.optBoolean("settled"), it.optLong("time")) } }
        o.optJSONObject("budgets")?.let { b -> b.keys().forEach { k -> budgets[k] = b.optDouble(k, 0.0) } }
        o.optJSONArray("alerted")?.let { a -> for (i in 0 until a.length()) alerted += a.getString(i) }
        aiTips = o.optString("aiTips"); aiTipsWeek = o.optString("aiTipsWeek")
        updated = o.optLong("updated", 0L)
    }

    fun toJson(): JSONObject {
        val o = JSONObject()
        o.put("wallets", JSONArray().apply { wallets.forEach { put(JSONObject().put("id", it.id).put("name", it.name).put("kind", it.kind).put("opening", it.opening)) } })
        o.put("incomes", JSONArray().apply { incomes.forEach { put(JSONObject().put("id", it.id).put("title", it.title).put("amount", it.amount).put("currency", it.currency).put("wallet", it.wallet).put("time", it.time).put("rateDate", it.rateDate)) } })
        o.put("goals", JSONArray().apply { goals.forEach { put(JSONObject().put("id", it.id).put("name", it.name).put("target", it.target).put("saved", it.saved).put("deadline", it.deadline)) } })
        o.put("bills", JSONArray().apply { bills.forEach { put(JSONObject().put("id", it.id).put("item", it.item).put("amount", it.amount).put("category", it.category).put("wallet", it.wallet).put("day", it.day).put("income", it.income).put("lastPosted", it.lastPosted).put("active", it.active)) } })
        o.put("debts", JSONArray().apply { debts.forEach { put(JSONObject().put("id", it.id).put("person", it.person).put("amount", it.amount).put("theyOwe", it.theyOwe).put("note", it.note).put("due", it.due).put("settled", it.settled).put("time", it.time)) } })
        o.put("budgets", JSONObject().apply { budgets.forEach { (k, v) -> put(k, v) } })
        o.put("alerted", JSONArray(alerted.toList()))
        o.put("challenges", JSONArray().apply { challenges.forEach { put(JSONObject().put("id", it.id).put("type", it.type).put("target", it.target).put("start", it.start).put("days", it.days).put("category", it.category)) } })
        o.put("noSpend", JSONArray(noSpendDays.toList()))
        o.put("aiTips", aiTips).put("aiTipsWeek", aiTipsWeek)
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
        save()
    }

    private fun conv(amount: Double, currency: String, time: Long, rateDate: String): Double =
        Expense(0, "", amount, "other", time, currency = currency, rateDate = rateDate).shown

    fun incomeShown(i: Income): Double = conv(i.amount, i.currency, i.time, i.rateDate)

    /** Opening + income − spending, in the display currency. */
    fun balance(id: String): Double {
        val w = wallet(id)
        val key = w.id
        val inc = incomes.filter { it.wallet.ifBlank { CASH } == key }.sumOf { incomeShown(it) }
        val out = Store.expenses.filter { it.wallet.ifBlank { CASH } == key }.sumOf { it.shown }
        return w.opening + inc - out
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
    fun incomeIn(ym: YearMonth): Double = incomes.filter { YearMonth.from(it.date) == ym }.sumOf { incomeShown(it) }

    /* ---- budgets ---- */

    fun setBudget(key: String, limit: Double?) {
        if (limit == null || limit <= 0) budgets.remove(key) else budgets[key] = limit
        save()
    }

    fun spentIn(ym: YearMonth, category: String? = null): Double =
        Store.inMonth(ym).filter { category == null || it.category == category }.sumOf { it.shown }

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
            Prefs.init(app); Store.init(app); Notes.init(app); Fx.init(app); Money.init(app); BackupPrefs.init(app)
            ready = true
        }
    }
}
