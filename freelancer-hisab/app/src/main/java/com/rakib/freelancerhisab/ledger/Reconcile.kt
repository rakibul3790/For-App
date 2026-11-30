package com.rakib.freelancerhisab.ledger

import com.rakib.freelancerhisab.parser.TxnType
import kotlin.math.abs

/** Minimal view of a transaction for reconciling (pure Kotlin, unit-testable). */
data class LedgerEntry(
    val id: Int,
    val type: String,
    val amount: Double,
    val fee: Double,
    val balanceAfter: Double?,
    val timestamp: Long,
    val gapIgnored: Boolean = false
)

/**
 * A place where money is missing from the history: the SMS balance of [afterId]
 * does not match the previous SMS balance plus everything recorded in between.
 * [diff] > 0 means money came in that was never recorded; < 0 means money went out.
 */
data class Gap(
    val walletId: Int,
    val prevId: Int,
    val afterId: Int,
    val diff: Double,
    val fromTime: Long,
    val toTime: Long
) {
    val missingType: String get() = if (diff > 0) TxnType.CASH_RECEIVE else TxnType.PAYMENT
    val amount: Double get() = abs(diff)
    /** A time between the two known points, used for the "add missing" entry. */
    val suggestedTime: Long get() = if (toTime > fromTime) toTime - 1000 else toTime
}

object Reconcile {
    /** Differences below this (rounding) are ignored. */
    const val TOLERANCE = 0.5

    fun findGaps(walletId: Int, entries: List<LedgerEntry>): List<Gap> {
        val sorted = entries.sortedWith(compareBy<LedgerEntry>({ it.timestamp }, { it.id }))
        val gaps = ArrayList<Gap>()
        var expected: Double? = null
        var lastAnchor: LedgerEntry? = null
        for (e in sorted) {
            val delta = TxnType.balanceDelta(e.type, e.amount, e.fee)
            val exp = expected
            if (exp == null) {
                if (e.balanceAfter != null) { expected = e.balanceAfter; lastAnchor = e }
                continue
            }
            val projected = exp + delta
            val stated = e.balanceAfter
            if (stated != null) {
                val diff = stated - projected
                val prev = lastAnchor
                if (abs(diff) >= TOLERANCE && !e.gapIgnored && prev != null) {
                    gaps.add(Gap(walletId, prev.id, e.id, round2(diff), prev.timestamp, e.timestamp))
                }
                expected = stated
                lastAnchor = e
            } else {
                expected = projected
            }
        }
        return gaps
    }

    /**
     * The wallet balance, always derived from data so it can never drift:
     * take the newest known balance (an SMS/statement "Balance Tk ..." or the balance the user
     * set by hand at [baseTime]) and add every transaction recorded after it.
     */
    fun computeBalance(baseBalance: Double, baseTime: Long, entries: List<LedgerEntry>): Double {
        val sorted = entries.sortedWith(compareBy<LedgerEntry>({ it.timestamp }, { it.id }))
        var anchorIdx = -1
        for (i in sorted.indices.reversed()) {
            if (sorted[i].balanceAfter != null) { anchorIdx = i; break }
        }
        val anchor = if (anchorIdx >= 0) sorted[anchorIdx] else null
        return if (anchor != null && anchor.timestamp >= baseTime) {
            var b = anchor.balanceAfter!!
            for (i in anchorIdx + 1 until sorted.size) b += TxnType.balanceDelta(sorted[i].type, sorted[i].amount, sorted[i].fee)
            round2(b)
        } else {
            var b = baseBalance
            for (e in sorted) if (e.timestamp > baseTime) b += TxnType.balanceDelta(e.type, e.amount, e.fee)
            round2(b)
        }
    }

    private fun round2(v: Double) = Math.round(v * 100.0) / 100.0
}
