package com.rakib.freelancerhisab.parser

import com.rakib.freelancerhisab.ledger.LedgerEntry
import com.rakib.freelancerhisab.ledger.Reconcile
import org.junit.Assert.assertEquals
import org.junit.Test

class ReconcileTest {
    private fun e(id: Int, type: String, amount: Double, bal: Double?, t: Long, fee: Double = 0.0, ignored: Boolean = false) =
        LedgerEntry(id, type, amount, fee, bal, t, ignored)

    @Test
    fun noGapWhenBalancesChain() {
        val list = listOf(
            e(1, TxnType.CASH_IN, 5000.0, 12450.0, 1),
            e(2, TxnType.SEND_MONEY, 1000.0, 11445.0, 2, fee = 5.0)
        )
        assertEquals(0, Reconcile.findGaps(1, list).size)
    }

    @Test
    fun missingIncomeFound() {
        // 1000 -> (missing +500) -> payment 200 leaves 1300
        val list = listOf(
            e(1, TxnType.CASH_IN, 1000.0, 1000.0, 1),
            e(2, TxnType.PAYMENT, 200.0, 1300.0, 3)
        )
        val g = Reconcile.findGaps(7, list)
        assertEquals(1, g.size)
        assertEquals(500.0, g[0].diff, 0.001)
        assertEquals(TxnType.CASH_RECEIVE, g[0].missingType)
        assertEquals(1, g[0].prevId)
        assertEquals(2, g[0].afterId)
    }

    @Test
    fun missingExpenseFound() {
        val list = listOf(
            e(1, TxnType.CASH_IN, 1000.0, 1000.0, 1),
            e(2, TxnType.CASH_RECEIVE, 100.0, 600.0, 3)
        )
        val g = Reconcile.findGaps(1, list)
        assertEquals(-500.0, g[0].diff, 0.001)
        assertEquals(TxnType.PAYMENT, g[0].missingType)
    }

    @Test
    fun manualEntryInBetweenCloses() {
        val list = listOf(
            e(1, TxnType.CASH_IN, 1000.0, 1000.0, 1),
            e(3, TxnType.CASH_RECEIVE, 500.0, null, 2),
            e(2, TxnType.PAYMENT, 200.0, 1300.0, 3)
        )
        assertEquals(0, Reconcile.findGaps(1, list).size)
    }

    @Test
    fun ignoredGapHidden() {
        val list = listOf(
            e(1, TxnType.CASH_IN, 1000.0, 1000.0, 1),
            e(2, TxnType.PAYMENT, 200.0, 1300.0, 3, ignored = true)
        )
        assertEquals(0, Reconcile.findGaps(1, list).size)
    }

    @Test
    fun adjustmentCounts() {
        assertEquals(300.0, TxnType.balanceDelta(TxnType.ADJUST_IN, 300.0, 0.0), 0.001)
        assertEquals(-300.0, TxnType.balanceDelta(TxnType.ADJUST_OUT, 300.0, 0.0), 0.001)
    }

    @Test
    fun balanceFromNewestSms() {
        val list = listOf(
            e(1, TxnType.CASH_IN, 1000.0, 1000.0, 10),
            e(2, TxnType.PAYMENT, 200.0, 1300.0, 30),   // newest SMS says 1300
            e(3, TxnType.SEND_MONEY, 100.0, null, 40, fee = 5.0) // manual after it
        )
        assertEquals(1195.0, Reconcile.computeBalance(0.0, 0, list), 0.001)
    }

    @Test
    fun olderImportDoesNotDoubleCount() {
        val list = listOf(
            e(2, TxnType.PAYMENT, 200.0, 1300.0, 30),
            e(9, TxnType.CASH_RECEIVE, 500.0, null, 20) // imported later, but happened before
        )
        assertEquals(1300.0, Reconcile.computeBalance(0.0, 0, list), 0.001)
    }

    @Test
    fun manualBaseWinsOverOlderSms() {
        val list = listOf(
            e(1, TxnType.CASH_IN, 1000.0, 1000.0, 10),
            e(2, TxnType.PAYMENT, 50.0, null, 60)
        )
        // user set real balance 2000 at t=50, then paid 50
        assertEquals(1950.0, Reconcile.computeBalance(2000.0, 50, list), 0.001)
    }

    @Test
    fun cashWalletNoSms() {
        val list = listOf(e(1, TxnType.FREELANCE_INCOME, 3000.0, null, 10), e(2, TxnType.PAYMENT, 500.0, null, 20))
        assertEquals(2500.0, Reconcile.computeBalance(0.0, 0, list), 0.001)
    }
}
