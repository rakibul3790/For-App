package com.rakib.freelancerhisab.parser

import java.text.SimpleDateFormat
import java.util.Locale

/**
 * Entry point for parsing. Picks the right parser from the wallet type of a
 * registered sender. Pure Kotlin (no Android classes) so it is unit-testable.
 */
object SmsParser {

    fun parse(walletType: String, body: String): ParsedTransaction? = when (walletType.lowercase()) {
        "bkash" -> BkashParser.parse(body)
        "nagad" -> NagadParser.parse(body)
        else -> GenericParser.parse(body)
    }

    /**
     * Relaxed parse for the review form (pasted text or screenshot OCR): never rejects for a
     * missing TrxID/balance, because the user checks every field before saving.
     * Returns null only when not even an amount can be found.
     */
    fun parseLoose(walletType: String, body: String): ParsedTransaction? {
        parse(walletType, body)?.let { return it }
        val amount = mainAmount(body) ?: Regex("""([\d,]+\.\d{2})""").find(body)?.groupValues?.get(1)?.let { num(it) } ?: return null
        val type = when (walletType.lowercase()) {
            "bkash" -> BkashParser.detectType(body)
            "nagad" -> NagadParser.detectType(body)
            else -> GenericParser.detectType(body)
        } ?: TxnType.PAYMENT
        return ParsedTransaction(
            type = type, amount = amount, fee = fee(body), balanceAfter = balance(body),
            counterparty = phone(body) ?: namedParty(body),
            trxId = trxId(body, "TrxID", "TxnID", "Transaction ID", "Trx ID", "Txn ID", "Ref"),
            timestamp = date(body), rawText = body
        )
    }

    // ---- shared helpers -------------------------------------------------

    private const val CUR = """(?:Tk\.?|BDT|৳)"""
    private const val NUM = """([\d,]+(?:\.\d+)?)"""

    private val moneyRegex = Regex("""$CUR\s*$NUM""", RegexOption.IGNORE_CASE)
    private val feeRegex = Regex("""(?:Fee|Charge)\s*[:.]?\s*(?:$CUR)?\s*$NUM""", RegexOption.IGNORE_CASE)
    private val balanceRegex = Regex(
        """(?:Balance|Avl\.?\s*Bal|Bal)\s*(?:is)?\s*[:.]?\s*$CUR\s*$NUM""", RegexOption.IGNORE_CASE
    )
    private val phoneRegex = Regex("""(?:\+?88)?(01[3-9][0-9Xx*]{8})""")

    fun num(s: String?): Double? = s?.replace(",", "")?.trimEnd('.')?.toDoubleOrNull()

    /** First money amount in the text that is not the fee or the balance. */
    fun mainAmount(body: String): Double? {
        val labelled = Regex("""Amount\s*[:.]?\s*(?:$CUR)?\s*$NUM""", RegexOption.IGNORE_CASE).find(body)
        if (labelled != null) return num(labelled.groupValues[1])
        for (m in moneyRegex.findAll(body)) {
            val before = body.substring(maxOf(0, m.range.first - 14), m.range.first).lowercase()
            if ("fee" in before || "charge" in before || "bal" in before) continue
            val v = num(m.groupValues[1]) ?: continue
            if (v > 0) return v
        }
        return null
    }

    fun fee(body: String): Double = num(feeRegex.find(body)?.groupValues?.get(1)) ?: 0.0
    fun balance(body: String): Double? = num(balanceRegex.find(body)?.groupValues?.get(1))
    fun phone(body: String): String? = phoneRegex.find(body)?.groupValues?.get(1)

    /** Merchant / receiver name when there is no phone number ("Payment Tk 500 to Daraz successful"). */
    fun namedParty(body: String): String? =
        Regex("""\b(?:to|from)\s+([A-Za-z][A-Za-z0-9 .&'-]{1,30}?)(?:\s+(?:successful|is|was|on|at)\b|[.,\n]|$)""")
            .find(body)?.groupValues?.get(1)?.trim()?.takeIf { it.isNotEmpty() }

    fun trxId(body: String, vararg labels: String): String? {
        for (label in labels) {
            val r = Regex("""$label\s*(?:No\.?)?\s*[:#.]?\s*([A-Za-z0-9]{6,20})\b""", RegexOption.IGNORE_CASE)
            val v = r.find(body)?.groupValues?.get(1) ?: continue
            // A real ID has at least one digit; this rejects words like "Received".
            if (v.any { it.isDigit() }) return v.uppercase()
        }
        return null
    }

    private val datePatterns = listOf(
        Regex("""(\d{1,2}/\d{1,2}/\d{4})\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AaPp][Mm])?)""") to "dd/MM/yyyy",
        Regex("""(\d{1,2}-[A-Za-z]{3}-\d{4})\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AaPp][Mm])?)""") to "dd-MMM-yyyy",
        Regex("""(\d{1,2}-\d{1,2}-\d{4})\s+(\d{1,2}:\d{2}(?::\d{2})?(?:\s*[AaPp][Mm])?)""") to "dd-MM-yyyy",
        Regex("""(\d{1,2}/\d{1,2}/\d{4})()""") to "dd/MM/yyyy",
        Regex("""(\d{1,2}-[A-Za-z]{3}-\d{4})()""") to "dd-MMM-yyyy",
        Regex("""(\d{1,2}-\d{1,2}-\d{4})()""") to "dd-MM-yyyy"
    )

    /** Date/time written in the SMS, or null. */
    fun date(body: String): Long? {
        for ((regex, dayFmt) in datePatterns) {
            val m = regex.find(body) ?: continue
            val day = m.groupValues[1]
            val time = m.groupValues[2].trim().uppercase()
            val fmt = when {
                time.isEmpty() -> dayFmt
                time.endsWith("AM") || time.endsWith("PM") ->
                    dayFmt + (if (time.count { it == ':' } == 2) " hh:mm:ss" else " hh:mm") + " a"
                time.count { it == ':' } == 2 -> "$dayFmt HH:mm:ss"
                else -> "$dayFmt HH:mm"
            }
            val text = if (time.isEmpty()) day else "$day " + time.replace(Regex("""\s*([AP]M)$"""), " $1")
            try {
                val sdf = SimpleDateFormat(fmt, Locale.ENGLISH).apply { isLenient = false }
                return sdf.parse(text)?.time
            } catch (_: Exception) {
            }
        }
        return null
    }

    /** Builds the result; returns null for promos / OTPs that have no balance and no transaction ID. */
    fun build(type: String?, body: String, ids: String?): ParsedTransaction? {
        if (type == null) return null
        val amount = mainAmount(body) ?: return null
        val bal = balance(body)
        if (ids == null && bal == null) return null
        return ParsedTransaction(
            type = type,
            amount = amount,
            fee = fee(body),
            balanceAfter = bal,
            counterparty = phone(body) ?: namedParty(body),
            trxId = ids,
            timestamp = date(body),
            rawText = body
        )
    }
}

object BkashParser {
    fun detectType(body: String): String? {
        val l = body.lowercase()
        return when {
            "cash in" in l -> TxnType.CASH_IN
            "cash out" in l -> TxnType.CASH_OUT
            "received" in l || "receive money" in l -> TxnType.CASH_RECEIVE
            "send money" in l || "sent money" in l || "you have sent" in l || "transfer" in l -> TxnType.SEND_MONEY
            "payment" in l || "paid" in l || "bill" in l || "recharge" in l || "pay bill" in l -> TxnType.PAYMENT
            else -> null
        }
    }

    fun parse(body: String): ParsedTransaction? =
        SmsParser.build(detectType(body), body, SmsParser.trxId(body, "TrxID", "Trx ID", "TxnID"))
}

object NagadParser {
    fun detectType(body: String): String? {
        val l = body.lowercase()
        return when {
            "cash in" in l -> TxnType.CASH_IN
            "cash out" in l -> TxnType.CASH_OUT
            // send before receive: send SMS contain "Receiver:"
            "send money" in l || "sent" in l || "transfer" in l -> TxnType.SEND_MONEY
            "received" in l || "receive money" in l -> TxnType.CASH_RECEIVE
            "payment" in l || "paid" in l || "bill" in l || "recharge" in l -> TxnType.PAYMENT
            else -> null
        }
    }

    // TxnID first; "Ref" only as a fallback because Nagad often puts a free-text reference there.
    fun parse(body: String): ParsedTransaction? =
        SmsParser.build(detectType(body), body, SmsParser.trxId(body, "TxnID", "Txn ID", "TrxID", "Ref"))
}

/** Rocket, Upay and bank SMS. Keyword based. */
object GenericParser {
    fun detectType(body: String): String? {
        val l = body.lowercase()
        return when {
            "cash in" in l -> TxnType.CASH_IN
            "cash out" in l || "withdraw" in l || "atm" in l -> TxnType.CASH_OUT
            "credited" in l || "deposit" in l || "received" in l || "remittance" in l -> TxnType.CASH_RECEIVE
            "send money" in l || "sent" in l || "transfer" in l || "fund trf" in l -> TxnType.SEND_MONEY
            "debited" in l || "payment" in l || "purchase" in l || "paid" in l || "pos " in l || "bill" in l -> TxnType.PAYMENT
            else -> null
        }
    }

    fun parse(body: String): ParsedTransaction? =
        SmsParser.build(
            detectType(body), body,
            SmsParser.trxId(body, "TrxID", "TxnID", "Trx ID", "Txn ID", "TxID", "Reference", "Ref")
        )
}
