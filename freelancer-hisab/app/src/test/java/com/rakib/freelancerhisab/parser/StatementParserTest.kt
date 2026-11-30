package com.rakib.freelancerhisab.parser

import com.rakib.freelancerhisab.ledger.LedgerEntry
import com.rakib.freelancerhisab.ledger.Reconcile
import org.junit.Assert.assertEquals
import org.junit.Assert.assertNull
import org.junit.Test

/** Layout copied from a real bKash app statement (names and numbers replaced). */
class StatementParserTest {
    private val sample = """
        www.bkash.com
        16247
        bKash Statement
        User Type: Customer
        TEST USER
        Statement Period: 30 Oct 2026 to 29 Nov 2026
        bKash Account Number: 01700000000 Issue Date: 30 Nov 2026 12:54 PM
        Overview
        Total Out: 9,371.85
        Total In: 11,010.00
        Date & Time Transaction Type Transaction Details Out In Charge/Fee Balance
        06-Nov-26 Send Money 01700000001 / TRX ID: DK644CJBDK 9,000.00 9,376.00
        09:26:05 AM
        06-Nov-26 Send Money 01700000002 / TRX ID: DK614E5DZF 9,235.00 -5.00 136.00
        10:06:53 AM
        06-Nov-26 Cashback bKash App Acquisition Incentive-Cashback- 10.00 146.00
        10:06:59 AM DM1473 / TRX ID: DK684E57AI
        07-Nov-26 Cash Out Test Pharmacy / 01700000003 / 100.00 -1.85 44.15
        06:40:12 PM TRX ID: DK736JSCPD
        bKash Statement - TEST USER Page 1 of 2
        www.bkash.com
        16247
        Date & Time Transaction Type Transaction Details Out In Charge/Fee Balance
        10-Nov-26 Bank to bKash TRX ID: DKA7AS3XJT 2,000.00 2,044.15
        01:30:07 PM
        12-Nov-26 Mobile Recharge 01700000004 / TRX ID: DKC5EI3R6H 30.00 2,014.15
        08:01:03 PM
        End of Statement
        Thank you for using bKash.
        bKash Statement - TEST USER Page 2 of 2
    """.trimIndent()

    @Test
    fun readsEveryRow() {
        val rows = StatementParser.parse(sample, "bkash")
        assertEquals(6, rows.size)
        assertEquals(listOf("DK644CJBDK", "DK614E5DZF", "DK684E57AI", "DK736JSCPD", "DKA7AS3XJT", "DKC5EI3R6H"), rows.map { it.trxId })
    }

    @Test
    fun sendMoneyDirectionFromBalance() {
        val rows = StatementParser.parse(sample, "bkash")
        assertEquals(TxnType.CASH_RECEIVE, rows[0].type)   // money received by Send Money
        assertEquals(TxnType.SEND_MONEY, rows[1].type)     // money sent
        assertEquals(5.0, rows[1].fee, 0.001)
        assertEquals(136.0, rows[1].balanceAfter!!, 0.001)
    }

    @Test
    fun otherTypes() {
        val rows = StatementParser.parse(sample, "bkash")
        assertEquals(TxnType.CASH_RECEIVE, rows[2].type)
        assertEquals(TxnType.CASH_OUT, rows[3].type)
        assertEquals(1.85, rows[3].fee, 0.001)
        assertEquals("Test Pharmacy", rows[3].counterparty)
        assertEquals(TxnType.CASH_IN, rows[4].type)
        assertNull(rows[4].counterparty)
        assertEquals(TxnType.PAYMENT, rows[5].type)
    }

    @Test
    fun dateAndTime() {
        val p = StatementParser.parse(sample, "bkash")[0]
        val c = java.util.Calendar.getInstance().apply { timeInMillis = p.timestamp!! }
        assertEquals(2026, c.get(java.util.Calendar.YEAR))
        assertEquals(6, c.get(java.util.Calendar.DAY_OF_MONTH))
        assertEquals(9, c.get(java.util.Calendar.HOUR_OF_DAY))
        assertEquals(26, c.get(java.util.Calendar.MINUTE))
    }

    @Test
    fun chainHasNoGaps() {
        val rows = StatementParser.parse(sample, "bkash")
        val gaps = Reconcile.findGaps(1, rows.mapIndexed { i, p -> LedgerEntry(i + 1, p.type, p.amount, p.fee, p.balanceAfter, p.timestamp ?: 0) })
        assertEquals(0, gaps.size)
    }
}
