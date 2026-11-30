package com.rakib.freelancerhisab.parser

import java.text.SimpleDateFormat
import java.util.Locale
import kotlin.math.abs

/**
 * Reads the text of a bKash / Nagad app statement (PDF converted to text) into transactions.
 *
 * Built around the real bKash "Customer App Statement" layout:
 *   Date & Time | Transaction Type | Transaction Details | Out | In | Charge/Fee | Balance
 *   06-Nov-26  Send Money  017XXXXXXXX / TRX ID: DK644CJBDK   9,000.00   9,376.00
 *   09:26:05 AM
 * Each row starts with a date; the time and the end of the details wrap onto the next lines.
 * Plain text cannot tell the Out column from the In column, and "Send Money" appears in both
 * (sent and received), so the direction comes from the running balance:
 *   previous balance + amount = balance  → money in
 *   previous balance − amount − fee = balance → money out
 * The balance before the first row comes from the overview (closing − Total In + Total Out).
 */
object StatementParser {

    private const val TIME = """(\d{1,2}:\d{2}(?::\d{2})?\s*(?:[AaPp][Mm])?)"""
    private val dateStart = listOf(
        Regex("""\b(\d{1,2}-[A-Za-z]{3}-\d{2,4})\b"""),
        Regex("""\b(\d{1,2}[/-]\d{1,2}[/-]\d{4})\b"""),
        Regex("""\b(\d{1,2} [A-Za-z]{3},? \d{4})\b"""),
        Regex("""\b(\d{4}-\d{2}-\d{2})\b""")
    )
    private val timeRe = Regex("""\b$TIME""")
    private val moneyRe = Regex("""(?<![\w.:])(-?)\(?(?:Tk\.?\s*|৳\s*|BDT\s*)?(\d{1,3}(?:,\d{2,3})+\.\d{1,2}|\d+\.\d{1,2})\)?""")
    private val trxRe = Regex("""(?:TRX|TXN|Trx|Txn)\s*(?:ID|Id)?\s*[:#]?\s*([A-Z0-9]{8,12})\b""")
    private val idRe = Regex("""\b([A-Z0-9]{8,12})\b""")
    private val phoneRe = Regex("""(?:\+?88)?(01[3-9]\d{8})""")
    private val STOP = listOf(
        "opening balance", "closing balance", "total out", "total in", "total", "page ", "end of statement",
        "thank you", "computer-generated", "for any queries", "live chat"
    )

    data class Record(val date: String, val text: String)

    /** Cuts the text into rows; every row starts at a line holding a date. */
    fun records(text: String): List<Record> {
        val out = ArrayList<Record>()
        var cur: StringBuilder? = null
        var curDate = ""
        fun close() { cur?.let { out.add(Record(curDate, it.toString())) }; cur = null }
        for (raw in text.lines()) {
            val line = raw.trim().replace(Regex("""\s+"""), " ")
            if (line.isEmpty()) continue
            val lower = line.lowercase()
            val dm = dateStart.firstNotNullOfOrNull { it.find(line) }
            if (dm == null && STOP.any { it in lower }) { close(); continue }
            if (dm != null && dm.range.first <= 2) {
                close()
                cur = StringBuilder(line); curDate = dm.groupValues[1]
            } else {
                cur?.append(' ')?.append(line)
            }
        }
        close()
        return out
    }

    private fun parseTime(date: String, body: String): Long? {
        val time = timeRe.find(body.substringAfter(date))?.groupValues?.get(1)?.trim()?.uppercase().orEmpty()
        val d = date.replace(",", "")
        val days = listOf("dd-MMM-yy", "d-MMM-yy", "dd-MMM-yyyy", "dd/MM/yyyy", "d/M/yyyy", "dd-MM-yyyy", "dd MMM yyyy", "d MMM yyyy", "yyyy-MM-dd")
        val times = when {
            time.isEmpty() -> listOf("")
            time.endsWith("AM") || time.endsWith("PM") -> listOf(" hh:mm:ss a", " hh:mm a")
            else -> listOf(" HH:mm:ss", " HH:mm")
        }
        val t = time.replace(Regex("""\s*([AP]M)$"""), " $1")
        for (df in days) for (tf in times) {
            try {
                val sdf = SimpleDateFormat(df + tf, Locale.ENGLISH).apply { isLenient = false }
                sdf.parse(if (tf.isEmpty()) d else "$d $t")?.let { return it.time }
            } catch (_: Exception) { }
        }
        return null
    }

    private class Row(
        val time: Long?, val label: String, val amount: Double, val fee: Double,
        val balance: Double?, val trxId: String?, val party: String?, val raw: String
    )

    private fun money(s: String): Double? = s.replace(",", "").toDoubleOrNull()

    private fun total(text: String, which: String): Double? =
        Regex("""Total\s+$which\s*:?\s*([\d,]+\.\d{2})""", RegexOption.IGNORE_CASE).find(text)?.groupValues?.get(1)?.let { money(it) }

    /** Parses the statement into transactions, oldest first. Header/total lines are skipped. */
    fun parse(text: String, walletType: String): List<ParsedTransaction> {
        val rows = ArrayList<Row>()
        for (r in records(text)) {
            val body = r.text
            var rest = body.replaceFirst(r.date, " ")
            rest = timeRe.replace(rest, " ")
            val trx = trxRe.find(rest)?.groupValues?.get(1)
                ?: idRe.findAll(rest).map { it.groupValues[1] }.firstOrNull { t -> t.any { it.isDigit() } && t.any { it.isLetter() } }
            if (trx != null) rest = rest.replace(trx, " ")
            val phone = phoneRe.find(rest)?.groupValues?.get(1)
            rest = phoneRe.replace(rest, " ")
            val ms = moneyRe.findAll(rest).map { (it.groupValues[1] == "-") to (money(it.groupValues[2]) ?: 0.0) }.toList()
            val fee = ms.filter { it.first }.sumOf { it.second }
            val plain = ms.filter { !it.first }.map { it.second }
            if (plain.isEmpty()) continue
            val amount = plain.first()
            val balance = if (plain.size >= 2) plain.last() else null
            if (amount <= 0.0) continue
            // Text before the first number / slash is the transaction type label and details.
            val label = body.replaceFirst(r.date, "").let { timeRe.replace(it, " ") }.trim()
            val first = stripType(label.split(" / ").first()).substringBefore(" TRX").trim()
            val name = first.takeIf { it.length in 2..40 && !it.startsWith("TRX", true) && phoneRe.find(it) == null && moneyRe.find(it) == null }
            val party = name ?: phone
            rows.add(Row(parseTime(r.date, body), label, amount, fee, balance, trx, party, body.take(400)))
        }
        if (rows.isEmpty()) return emptyList()
        rows.sortBy { it.time ?: 0L }

        // Balance before the first row, from the overview totals when they are there.
        val totalIn = total(text, "In")
        val totalOut = total(text, "Out")
        val closing = rows.lastOrNull { it.balance != null }?.balance
        var prev: Double? = if (totalIn != null && totalOut != null && closing != null) closing - totalIn + totalOut else null

        val out = ArrayList<ParsedTransaction>()
        for (row in rows) {
            val inflow: Boolean = run {
                val b = row.balance
                val p = prev
                if (b != null && p != null) {
                    val inErr = abs(p + row.amount - row.fee - b)
                    val outErr = abs(p - row.amount - row.fee - b)
                    if (inErr < 0.05 || outErr < 0.05) return@run inErr <= outErr
                }
                guessInflow(row.label, row.fee)
            }
            out.add(
                ParsedTransaction(
                    type = typeFor(row.label, inflow, walletType),
                    amount = row.amount, fee = row.fee, balanceAfter = row.balance,
                    counterparty = row.party, trxId = row.trxId, timestamp = row.time, rawText = row.raw
                )
            )
            row.balance?.let { prev = it }
        }
        return out
    }

    private val typeWords = listOf(
        "send money", "cash out", "cash in", "cashback", "bank to bkash", "bkash to bank", "bangla qr payment",
        "payment", "mobile recharge", "pay bill", "add money", "received money", "transfer"
    )

    private fun stripType(s: String): String {
        var x = s.trim()
        for (w in typeWords) if (x.lowercase().startsWith(w)) x = x.substring(w.length).trim()
        return x
    }

    /** When the balance cannot decide: fees are only charged on money out. */
    private fun guessInflow(label: String, fee: Double): Boolean {
        if (fee > 0) return false
        val l = label.lowercase()
        return listOf("cashback", "bank to bkash", "cash in", "received", "add money", "refund", "remittance").any { it in l }
    }

    /** Picks a specific type that agrees with the direction found from the balance. */
    fun typeFor(label: String, inflow: Boolean, walletType: String): String {
        val l = label.lowercase()
        return if (inflow) when {
            "cash in" in l || "bank to" in l || "add money" in l -> TxnType.CASH_IN
            else -> TxnType.CASH_RECEIVE
        } else when {
            "cash out" in l -> TxnType.CASH_OUT
            "send money" in l || "transfer" in l || "to bank" in l -> TxnType.SEND_MONEY
            "recharge" in l || "payment" in l || "pay bill" in l -> TxnType.PAYMENT
            "fee" in l || "charge" in l -> TxnType.FEE
            else -> TxnType.PAYMENT
        }
    }

    /** "bkash" / "nagad" when the statement says so, else null. */
    fun detectWallet(text: String): String? {
        val l = text.lowercase()
        return when {
            "bkash" in l -> "bkash"
            "nagad" in l -> "nagad"
            "rocket" in l || "dbbl" in l -> "rocket"
            else -> null
        }
    }
}
