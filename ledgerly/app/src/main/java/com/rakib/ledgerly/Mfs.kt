package com.rakib.ledgerly

import java.text.SimpleDateFormat
import java.util.Locale

/*
 * Pure Kotlin (no Android classes) so it can be tested on its own:
 *  - MfsParser: reads bKash / Nagad / Rocket / Upay / bank messages (SMS or app notifications)
 *  - WalletVoice: understands spoken wallet moves ("নগদ থেকে ৫০০ টাকা বের করলাম", "বিকাশে ৫০০ টাকা এসেছে")
 * Based on the parser of the Freelancer Hisab app, extended for Ledgerly.
 */

/** What kind of money movement a message describes. */
enum class MfsType { CASH_OUT, CASH_IN, RECEIVED, SEND, PAYMENT, RECHARGE, ADD_MONEY, BANK_DEBIT, BANK_CREDIT, ATM }

data class MfsTxn(
    val provider: String,          // "bkash" | "nagad" | "rocket" | "upay" | "bank"
    val type: MfsType,
    val amount: Double,
    val fee: Double,
    val balance: Double?,
    val party: String?,            // phone number, agent, merchant or account
    val trxId: String?,
    val time: Long?,               // time written in the message, if any
    val bank: String = "",         // bank name for bank messages (from the sender)
)

object MfsParser {
    private const val CUR = """(?:Tk\.?|BDT|৳|টাকা)"""
    private const val NUM = """([\d,]+(?:\.\d+)?)"""

    // Notification packages of the money apps we read.
    val packages = mapOf(
        "com.bKash.customerapp" to "bkash",
        "com.konasl.nagad" to "nagad",
        "com.dbbl.mbs.apps.main" to "rocket",
        "com.upay.android" to "upay",
        "com.upaybd.app" to "upay",
        "bd.com.upay.customer" to "upay",
    )
    // SMS apps whose notifications carry the bank / MFS SMS (useful when the SMS itself isn't delivered to us).
    val smsApps = setOf("com.samsung.android.messaging", "com.google.android.apps.messaging", "com.android.mms", "com.android.messaging")

    private val bankNames = listOf(
        "DBBL", "DUTCH-BANGLA", "BRAC", "CITY", "EBL", "EASTERN", "IBBL", "ISLAMI", "SONALI", "JANATA", "AGRANI", "RUPALI", "PRIME",
        "MTB", "MUTUAL", "UCB", "DHAKA BANK", "BANK ASIA", "SCB", "STANDARD", "HSBC", "AB BANK", "NRB", "PUBALI", "ONE BANK",
        "TRUST", "SOUTHEAST", "JAMUNA", "MERCANTILE", "PREMIER", "SIBL", "SOCIAL ISLAMI", "FSIBL", "AL-ARAFAH", "EXIM", "NCC",
        "IFIC", "BASIC", "UTTARA", "STANDARD BANK", "MEGHNA", "MIDLAND", "MODHUMOTI", "COMMUNITY", "BENGAL", "CBL", "BANK",
    )

    /** Which provider a message belongs to, from its sender (SMS address / notification title) and text. */
    fun provider(sender: String, body: String): String? {
        val s = sender.lowercase(); val b = body.lowercase()
        return when {
            "bkash" in s || s == "16247" -> "bkash"
            "nagad" in s || s == "16167" -> "nagad"
            "rocket" in s || s == "16216" || "dbbl mobile" in s -> "rocket"
            "upay" in s || s == "16268" -> "upay"
            "bkash" in b && looksLikeTxn(b) -> "bkash"
            "nagad" in b && looksLikeTxn(b) -> "nagad"
            "rocket" in b && looksLikeTxn(b) -> "rocket"
            "upay" in b && looksLikeTxn(b) -> "upay"
            bankNames.any { it.lowercase() in s } && looksLikeBank(b) -> "bank"
            looksLikeBank(b) && Regex("""a/?c|account|card""").containsMatchIn(b) -> "bank"
            else -> null
        }
    }

    fun bankName(sender: String): String {
        val up = sender.uppercase()
        return bankNames.firstOrNull { it != "BANK" && it in up }?.let { n -> n.lowercase().replaceFirstChar { it.uppercase() } } ?: sender.trim().take(20)
    }

    private fun looksLikeTxn(b: String) =
        Regex("""trx\s*id|txn\s*id|trxid|txnid|balance|cash\s*out|cash\s*in|send money|received|payment""").containsMatchIn(b)
    private fun looksLikeBank(b: String) =
        Regex("""debited|credited|withdraw|atm|pos |purchase|deposit|avl\.?\s*bal|available balance""").containsMatchIn(b)

    fun parse(sender: String, body: String): MfsTxn? {
        val text = body.replace(' ', ' ')
        val provider = provider(sender, text) ?: return null
        return parseWith(provider, sender, text)
    }

    /** Same, when the provider is already known (e.g. the sender is a number tied to a wallet). */
    fun parseAs(provider: String, sender: String, body: String): MfsTxn? = parseWith(provider, sender, body.replace(' ', ' '))

    private fun parseWith(provider: String, sender: String, text: String): MfsTxn? {
        val l = text.lowercase()
        // never treat promotions, OTPs or failed attempts as money moves
        if (Regex("""\b(otp|verification code|pin)\b""").containsMatchIn(l) && !Regex("""trx|txn""").containsMatchIn(l)) return null
        if (Regex("""\b(failed|unsuccessful|declined|insufficient)\b""").containsMatchIn(l)) return null
        val type = (if (provider == "bank") bankType(l) else mfsType(l)) ?: return null
        val amount = mainAmount(text) ?: return null
        val ids = trxId(text)
        val bal = balance(text)
        // a real transaction message has an ID or a balance; offers and reminders have neither
        if (ids == null && bal == null) return null
        return MfsTxn(provider, type, amount, fee(text), bal, phone(text) ?: party(text), ids, date(text),
            bank = if (provider == "bank") bankName(sender) else "")
    }

    private fun bnDigits(s: String) = s.map { c -> if (c in '০'..'৯') '0' + (c - '০') else c }.joinToString("")

    /**
     * A money app's own notification (often in Bangla, with no TrxID or balance), e.g. Nagad:
     * "রিসিভড মানি — টাকার পরিমাণ: 10 টাকা, অ্যাকাউন্ট: 01581-714430". [provider] comes from the app's package.
     */
    fun parseApp(provider: String, body: String): MfsTxn? {
        parse(provider, body)?.let { return it }
        val t = bnDigits(body.replace(' ', ' '))
        val l = t.lowercase()
        if (Regex("ব্যর্থ|বাতিল|ওটিপি|অফার|ক্যাশব্যাক পান|failed|otp|offer").containsMatchIn(l)) return null
        val type = when {
            "ক্যাশ ইন" in l -> MfsType.CASH_IN
            "ক্যাশ আউট" in l -> MfsType.CASH_OUT
            "অ্যাড মানি" in l || "এড মানি" in l -> MfsType.ADD_MONEY
            "রিচার্জ" in l -> MfsType.RECHARGE
            "সেন্ড মানি" in l || "পাঠিয়েছেন" in l || "পাঠানো হয়েছে" in l -> MfsType.SEND
            "রিসিভড মানি" in l || "রিসিভ মানি" in l || "মানি রিসিভ" in l || "গ্রহণ করেছেন" in l || "পেয়েছেন" in l || "টাকা এসেছে" in l -> MfsType.RECEIVED
            "পেমেন্ট" in l || "বিল পে" in l -> MfsType.PAYMENT
            else -> mfsType(l)
        } ?: return null
        val n = """([0-9][0-9,]*(?:\.[0-9]+)?)"""
        val amount = Regex("""(?:পরিমাণ|amount)\s*[:：]?\s*(?:৳|tk\.?|bdt|টাকা)?\s*$n""", RegexOption.IGNORE_CASE).find(t)?.groupValues?.get(1)?.let { num(it) }
            ?: Regex("""$n\s*টাকা""").find(t)?.groupValues?.get(1)?.let { num(it) }
            ?: Regex("""৳\s*$n""").find(t)?.groupValues?.get(1)?.let { num(it) }
            ?: mainAmount(t)
            ?: return null
        if (amount <= 0) return null
        val phone = Regex("""(01[3-9][0-9]{2})-?([0-9]{6})""").find(t)?.let { it.groupValues[1] + it.groupValues[2] }
        return MfsTxn(provider, type, amount, fee(t), balance(t), phone, null, null)
    }

    private fun mfsType(l: String): MfsType? = when {
        "cash in" in l -> MfsType.CASH_IN
        "cash out" in l || "cashout" in l -> MfsType.CASH_OUT
        "add money" in l || "added money" in l || "bank to bkash" in l || "card to" in l -> MfsType.ADD_MONEY
        "recharge" in l || "top up" in l || "top-up" in l || "flexiload" in l -> MfsType.RECHARGE
        // send before receive: some send messages contain "Receiver:"
        "send money" in l || "sent money" in l || "you have sent" in l || "money sent" in l || "transfer" in l -> MfsType.SEND
        "received" in l || "receive money" in l || "money received" in l -> MfsType.RECEIVED
        "payment" in l || "paid" in l || "pay bill" in l || "bill pay" in l || "merchant" in l -> MfsType.PAYMENT
        else -> null
    }

    private fun bankType(l: String): MfsType? = when {
        "atm" in l || "withdraw" in l || "cash withdrawal" in l -> MfsType.ATM
        "credited" in l || "deposit" in l || "received" in l || "remittance" in l || " cr " in l -> MfsType.BANK_CREDIT
        "debited" in l || "purchase" in l || "pos " in l || "payment" in l || "transfer" in l || " dr " in l -> MfsType.BANK_DEBIT
        else -> null
    }

    private val moneyRegex = Regex("""$CUR\s*$NUM""", RegexOption.IGNORE_CASE)
    private val moneyAfter = Regex("""$NUM\s*$CUR""", RegexOption.IGNORE_CASE)
    private val feeRegex = Regex("""(?:Fee|Charge)\s*(?:is)?\s*[:.]?\s*(?:$CUR)?\s*$NUM""", RegexOption.IGNORE_CASE)
    private val balanceRegex = Regex("""(?:Current\s+)?(?:Balance|Avl\.?\s*Bal\.?|Available\s+Bal(?:ance)?|A/?C\s*Bal\.?|Bal\.?)\s*(?:is)?\s*[:.]?\s*(?:$CUR)?\s*$NUM""", RegexOption.IGNORE_CASE)
    private val phoneRegex = Regex("""(?:\+?88)?(01[3-9][0-9Xx*]{8})""")

    fun num(s: String?): Double? = s?.replace(",", "")?.trimEnd('.')?.toDoubleOrNull()

    /** The transaction amount: a labelled "Amount", else the first money figure that isn't the fee or the balance. */
    fun mainAmount(body: String): Double? {
        Regex("""Amount\s*[:.]?\s*(?:$CUR)?\s*$NUM""", RegexOption.IGNORE_CASE).find(body)?.let { return num(it.groupValues[1]) }
        val all = (moneyRegex.findAll(body).map { it.range.first to it.groupValues[1] } + moneyAfter.findAll(body).map { it.range.first to it.groupValues[1] })
            .sortedBy { it.first }
        for ((pos, v) in all) {
            val before = body.substring(maxOf(0, pos - 16), pos).lowercase()
            if ("fee" in before || "charge" in before || "bal" in before) continue
            val n = num(v) ?: continue
            if (n > 0) return n
        }
        return null
    }

    fun fee(body: String): Double = num(feeRegex.find(body)?.groupValues?.get(1)) ?: 0.0
    fun balance(body: String): Double? = num(balanceRegex.find(body)?.groupValues?.get(1))
    fun phone(body: String): String? = phoneRegex.find(body)?.groupValues?.get(1)

    /** Merchant / receiver when there is no phone number ("Payment Tk 500 to Daraz successful"). */
    fun party(body: String): String? =
        Regex("""\b(?:to|from|at)\s+([A-Za-z][A-Za-z0-9 .&'-]{1,30}?)(?:\s+(?:successful|is|was|on|at|for)\b|[.,\n]|$)""")
            .find(body)?.groupValues?.get(1)?.trim()?.takeIf { it.isNotEmpty() && it.lowercase() !in setOf("your", "you", "a/c", "ac") }

    fun trxId(body: String): String? {
        for (label in listOf("TrxID", "Trx ID", "TxnID", "Txn ID", "TxnId", "Transaction ID", "TxID", "Ref No", "Reference")) {
            val r = Regex("""$label\s*(?:No\.?)?\s*[:#.]?\s*([A-Za-z0-9]{6,20})\b""", RegexOption.IGNORE_CASE)
            val v = r.find(body)?.groupValues?.get(1) ?: continue
            if (v.any { it.isDigit() }) return v.uppercase()     // a real ID has a digit ("Received" is not an ID)
        }
        return null
    }

    private val datePatterns = listOf(
        Regex("""(\d{1,2}/\d{1,2}/\d{4})\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AaPp][Mm])?)""") to "dd/MM/yyyy",
        Regex("""(\d{1,2}-[A-Za-z]{3}-\d{4})\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AaPp][Mm])?)""") to "dd-MMM-yyyy",
        Regex("""(\d{1,2}-\d{1,2}-\d{4})\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AaPp][Mm])?)""") to "dd-MM-yyyy",
        Regex("""(\d{1,2}/\d{1,2}/\d{4})()""") to "dd/MM/yyyy",
        Regex("""(\d{1,2}-[A-Za-z]{3}-\d{4})()""") to "dd-MMM-yyyy",
    )

    fun date(body: String): Long? {
        for ((regex, dayFmt) in datePatterns) {
            val m = regex.find(body) ?: continue
            val day = m.groupValues[1]; val time = m.groupValues[2].trim().uppercase()
            val fmt = when {
                time.isEmpty() -> dayFmt
                time.endsWith("AM") || time.endsWith("PM") -> dayFmt + (if (time.count { it == ':' } == 2) " hh:mm:ss" else " hh:mm") + " a"
                time.count { it == ':' } == 2 -> "$dayFmt HH:mm:ss"
                else -> "$dayFmt HH:mm"
            }
            val text = if (time.isEmpty()) day else "$day " + time.replace(Regex("""\s*([AP]M)$"""), " $1")
            try { return SimpleDateFormat(fmt, Locale.ENGLISH).apply { isLenient = false }.parse(text)?.time } catch (_: Exception) { }
        }
        return null
    }
}

/* ---------------------------------------------------------------- spoken wallet moves */

enum class WalletMove { CASH_OUT, CASH_IN, RECEIVED, SEND, TRANSFER }

/** A wallet the user has, with every word that may name it (its own name + the provider's names). */
data class WalletRef(val id: String, val words: List<String>)

data class WalletCmd(val move: WalletMove, val from: String?, val to: String?, val amount: Double, val currency: String?, val party: String)

object WalletVoice {
    private val outWords = listOf("বের করলাম", "বের করছি", "বের করেছি", "বের করি", "তুললাম", "তুলেছি", "তুলছি", "উঠালাম", "উঠাইলাম", "উঠিয়েছি",
        "ক্যাশ আউট", "ক্যাশআউট", "cash out", "cashout", "withdrew", "withdraw", "took out", "নিকালাম", "তুলে নিলাম")
    private val inWords = listOf("ঢুকালাম", "ঢুকাইলাম", "ঢুকিয়েছি", "ঢুকাইছি", "ঢোকালাম", "জমা দিলাম", "জমা করলাম", "জমা করেছি", "জমা রাখলাম",
        "ক্যাশ ইন", "ক্যাশইন", "cash in", "cashin", "deposited", "deposit", "put in", "added", "ভরলাম", "রিচার্জ করলাম")
    private val receivedWords = listOf("এসেছে", "আসছে", "আসলো", "এলো", "আসল", "ঢুকেছে", "ঢুকছে", "ঢুকলো", "পেলাম", "পেয়েছি", "পাইলাম", "পাইছি",
        "received", "got", "came", "credited")
    private val sendWords = listOf("পাঠালাম", "পাঠাইলাম", "পাঠিয়েছি", "পাঠাইছি", "সেন্ড করলাম", "সেন্ড মানি", "send", "sent", "transferred", "transfer")
    private val fromWords = listOf("থেকে", "থিকা", "হতে", "from", "out of")
    private val toWords = listOf("এ", "তে", "য়", "এর", "কে", "to", "into", "in")

    /** Words the phone's speech engine often writes instead of a wallet's name ("নগদ" heard as "নগর"). */
    private val mishear = listOf(
        Regex("(?<![\\p{L}\\p{M}])(নগর|নাগর|নগত|নোগদ|নগট|নগোদ)") to "নগদ",
        Regex("(?<![a-z])(nagar|nogod|nogot|nagod)(?![a-z])") to "nagad",
        Regex("(?<![\\p{L}\\p{M}])(বিকেশ|বিকেস|বিক্যাশ)") to "বিকাশ",
        Regex("(?<![a-z])(bikash|bkas|bekash|bikas)(?![a-z])") to "bkash",
        Regex("(?<![\\p{L}\\p{M}])(রকেত|রোকেট|রকেট্)") to "রকেট",
    )
    private fun fixHeard(t: String): String = mishear.fold(t) { acc, (r, w) -> r.replace(acc, w) }
    private val cashInPhrase = listOf("ক্যাশ ইন", "ক্যাশইন", "cash in", "cashin")

    private fun norm(s: String) = s.replace("\u09AF\u09BC", "\u09DF").replace("\u09A1\u09BC", "\u09DC").replace("\u09A2\u09BC", "\u09DD").replace("\u200C", "").replace("\u200D", "").lowercase()

    /** Wallets named in the text, in order of appearance (each once). */
    private fun mentions(t: String, wallets: List<WalletRef>): List<Pair<Int, WalletRef>> {
        val hits = ArrayList<Pair<Int, WalletRef>>()
        for (w in wallets) {
            val pos = w.words.filter { it.isNotBlank() }.map { norm(it) }.mapNotNull { word ->
                Regex("(?<![\\p{L}\\p{M}])" + Regex.escape(word)).find(t)?.range?.first
            }.minOrNull() ?: continue
            hits += pos to w
        }
        return hits.sortedBy { it.first }
    }

    private fun has(t: String, list: List<String>) = list.any { norm(it) in t }

    /** The word right after a wallet name, e.g. "নগদ থেকে" → true when it's followed by "from". */
    private fun followedByFrom(t: String, w: WalletRef): Boolean = w.words.filter { it.isNotBlank() }.any { word ->
        Regex(Regex.escape(norm(word)) + "\\S*\\s*(" + fromWords.joinToString("|") { Regex.escape(norm(it)) } + ")").containsMatchIn(t) ||
            Regex("(from|out of)\\s+(my\\s+)?" + Regex.escape(norm(word))).containsMatchIn(t)
    }

    /**
     * [cashId]: the cash wallet (cash out goes into it, cash in comes out of it).
     * Returns null when the sentence isn't a wallet move (then it's handled as spending/income as before).
     */
    fun parse(text: String, wallets: List<WalletRef>, cashId: String): WalletCmd? {
        val t = fixHeard(norm(text.trim()))
        if (t.isEmpty()) return null
        val amountItem = ExpenseParser.parse(text).firstOrNull() ?: return null
        // "ক্যাশ আউট" / "cash in" are actions, not the cash wallet
        val forNames = Regex("(ক্যাশ\\s?আউট|ক্যাশ\\s?ইন|cash\\s?out|cash\\s?in)").replace(t, " ~ ")
        val named = mentions(forNames, wallets).map { it.second }
        if (named.isEmpty()) return null
        val nonCash = named.filter { it.id != cashId }

        // two different wallets: "বিকাশ থেকে নগদে ৫০০ পাঠালাম" → move between them
        if (named.size >= 2 && named[0].id != named[1].id) {
            val first = named[0]; val second = named[1]
            val src = if (followedByFrom(t, second)) second else first
            val dst = if (src === first) second else first
            if (has(t, sendWords) || has(t, inWords) || has(t, outWords) || has(t, listOf("ট্রান্সফার", "transfer", "নিলাম", "moved")))
                return WalletCmd(WalletMove.TRANSFER, src.id, dst.id, amountItem.amount, amountItem.currency, "")
        }
        val w = nonCash.firstOrNull() ?: return null
        val fromIt = followedByFrom(t, w)
        return when {
            has(t, outWords) -> WalletCmd(WalletMove.CASH_OUT, w.id, cashId, amountItem.amount, amountItem.currency, "")
            // "ক্যাশ ইন করলাম" = hand cash given at an agent; a plain "নগদে ঢুকালাম" = money came in from outside (someone sent it)
            has(t, cashInPhrase) && !fromIt -> WalletCmd(WalletMove.CASH_IN, cashId, w.id, amountItem.amount, amountItem.currency, "")
            has(t, inWords) && !fromIt -> WalletCmd(WalletMove.RECEIVED, null, w.id, amountItem.amount, amountItem.currency, party(text))
            has(t, receivedWords) && !fromIt -> WalletCmd(WalletMove.RECEIVED, null, w.id, amountItem.amount, amountItem.currency, party(text))
            has(t, sendWords) && fromIt -> WalletCmd(WalletMove.SEND, w.id, null, amountItem.amount, amountItem.currency, party(text))
            else -> null
        }
    }

    /**
     * Sounds like a wallet move but no wallet name was understood ("… থেকে ৫০০ টাকা বের করলাম"):
     * returns the move with "?" where the wallet goes, so the app can ask which wallet instead of saving it as spending.
     */
    fun unresolved(text: String, cashId: String): WalletCmd? {
        val t = fixHeard(norm(text.trim()))
        val amountItem = ExpenseParser.parse(text).firstOrNull() ?: return null
        return when {
            has(t, outWords) -> WalletCmd(WalletMove.CASH_OUT, "?", cashId, amountItem.amount, amountItem.currency, "")
            has(t, cashInPhrase) -> WalletCmd(WalletMove.CASH_IN, cashId, "?", amountItem.amount, amountItem.currency, "")
            has(t, listOf("ঢুকালাম", "ঢুকাইলাম", "ঢুকিয়েছি", "ঢুকাইছি", "ঢোকালাম")) -> WalletCmd(WalletMove.RECEIVED, null, "?", amountItem.amount, amountItem.currency, "")
            else -> null
        }
    }

    /** "রহিমকে" / "to Rahim" → "Rahim" (best effort, for the history line). */
    private fun party(text: String): String {
        Regex("""(?:to|from)\s+([A-Z][a-z]+)""").find(text)?.let { return it.groupValues[1] }
        val w = text.split(Regex("\\s+")).firstOrNull { it.length > 3 && (it.endsWith("কে") || it.endsWith("এর") || it.endsWith("ের")) && it !in setOf("আমাকে", "আমার") }
        return w?.removeSuffix("কে")?.removeSuffix("ের")?.removeSuffix("এর") ?: ""
    }
}
