package com.rakib.freelancerhisab.parser

import org.junit.Assert.assertEquals
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertNull
import org.junit.Test
import java.util.Calendar

class BkashParserTest {

    @Test
    fun cashIn() {
        val p = BkashParser.parse(
            "Cash In Tk 5,000.00 from 01712345678 successful. Fee Tk 0.00. Balance Tk 12,450.00. TrxID 9HX7K2LM1P at 30/11/2026 14:32"
        )!!
        assertEquals(TxnType.CASH_IN, p.type)
        assertEquals(5000.0, p.amount, 0.001)
        assertEquals(0.0, p.fee, 0.001)
        assertEquals(12450.0, p.balanceAfter!!, 0.001)
        assertEquals("01712345678", p.counterparty)
        assertEquals("9HX7K2LM1P", p.trxId)
        val c = Calendar.getInstance().apply { timeInMillis = p.timestamp!! }
        assertEquals(2026, c.get(Calendar.YEAR))
        assertEquals(Calendar.NOVEMBER, c.get(Calendar.MONTH))
        assertEquals(30, c.get(Calendar.DAY_OF_MONTH))
        assertEquals(14, c.get(Calendar.HOUR_OF_DAY))
        assertEquals(32, c.get(Calendar.MINUTE))
    }

    @Test
    fun sendMoney() {
        val p = BkashParser.parse(
            "You have sent money Tk 1,000.00 to 01812345678. Fee Tk 5.00. Balance Tk 11,445.00. TrxID 9HX7K2LM2Q"
        )!!
        assertEquals(TxnType.SEND_MONEY, p.type)
        assertEquals(1000.0, p.amount, 0.001)
        assertEquals(5.0, p.fee, 0.001)
        assertEquals(11445.0, p.balanceAfter!!, 0.001)
        assertEquals("01812345678", p.counterparty)
        assertEquals("9HX7K2LM2Q", p.trxId)
    }

    @Test
    fun maskedNumberFromSample() {
        val p = BkashParser.parse(
            "Cash In Tk 5,000.00 from 017XXXXXXXX. Fee Tk 0.00. Balance Tk 12,450.00. TrxID 9HX7K2LM1P at 30/11/2026 14:32"
        )!!
        assertEquals("017XXXXXXXX", p.counterparty)
    }

    @Test
    fun received() {
        val p = BkashParser.parse(
            "You have received Tk 2,500.00 from 01912345678. Fee Tk 0.00. Balance Tk 14,950.00. TrxID BKL4M5N6P7 at 29/11/2026 09:05"
        )!!
        assertEquals(TxnType.CASH_RECEIVE, p.type)
        assertEquals(2500.0, p.amount, 0.001)
        assertEquals(14950.0, p.balanceAfter!!, 0.001)
    }

    @Test
    fun cashOutWithFee() {
        val p = BkashParser.parse(
            "Cash Out Tk 2,000.00 to 01612345678 successful. Fee Tk 37.00. Balance Tk 9,408.00. TrxID CBA1234XYZ at 28/11/2026 18:20"
        )!!
        assertEquals(TxnType.CASH_OUT, p.type)
        assertEquals(2000.0, p.amount, 0.001)
        assertEquals(37.0, p.fee, 0.001)
    }

    @Test
    fun paymentToMerchant() {
        val p = BkashParser.parse(
            "Payment Tk 750.00 to Daraz successful. Fee Tk 0.00. Balance Tk 8,658.00. TrxID PAY77AB12C at 27/11/2026 11:00"
        )!!
        assertEquals(TxnType.PAYMENT, p.type)
        assertEquals(750.0, p.amount, 0.001)
        assertEquals("Daraz", p.counterparty)
    }

    @Test
    fun promoIsRejected() {
        assertNull(BkashParser.parse("Get 10% cashback on payment of Tk 500 or more at selected shops! Dial *247#"))
    }

    @Test
    fun otpIsRejected() {
        assertNull(BkashParser.parse("Your bKash verification code is 123456. Do not share it with anyone."))
    }
}

class NagadParserTest {

    @Test
    fun receiveSample() {
        val p = NagadParser.parse(
            "You have received Tk 2,500.00 from 01912345678. Balance: Tk 8,200.00. TxnID: 74K9P2QX Ref: rent Date: 30-Nov-2026"
        )!!
        assertEquals(TxnType.CASH_RECEIVE, p.type)
        assertEquals(2500.0, p.amount, 0.001)
        assertEquals(8200.0, p.balanceAfter!!, 0.001)
        assertEquals("74K9P2QX", p.trxId)
        assertEquals("01912345678", p.counterparty)
        assertNotNull(p.timestamp)
    }

    @Test
    fun multiLineMoneyReceived() {
        val p = NagadParser.parse(
            "Money Received.\nAmount: Tk 500.00\nSender: 01512345678\nRef: N/A\nTxnID: 7ABC1234\nBalance: Tk 1,234.56\n30/11/2026 14:32"
        )!!
        assertEquals(TxnType.CASH_RECEIVE, p.type)
        assertEquals(500.0, p.amount, 0.001)
        assertEquals(1234.56, p.balanceAfter!!, 0.001)
        assertEquals("7ABC1234", p.trxId)
        assertEquals("01512345678", p.counterparty)
    }

    @Test
    fun cashInIsCashIn() {
        val p = NagadParser.parse(
            "Cash In Received.\nAmount: Tk 3,000.00\nUddokta: 01312345678\nTxnID: 71XYZ987\nBalance: Tk 4,234.56\n30/11/2026 15:00"
        )!!
        assertEquals(TxnType.CASH_IN, p.type)
        assertEquals(3000.0, p.amount, 0.001)
    }

    @Test
    fun sendMoneyWithFee() {
        val p = NagadParser.parse(
            "Send Money Successful.\nAmount: Tk 1,000.00\nReceiver: 01712345678\nFee: Tk 0.00\nTxnID: 73QWE456\nBalance: Tk 3,234.56\n30/11/2026 16:10"
        )!!
        assertEquals(TxnType.SEND_MONEY, p.type)
        assertEquals(1000.0, p.amount, 0.001)
        assertEquals(0.0, p.fee, 0.001)
        assertEquals("73QWE456", p.trxId)
    }

    @Test
    fun cashOut() {
        val p = NagadParser.parse(
            "Cash Out Successful.\nAmount: Tk 2,000.00\nUddokta: 01812345678\nFee: Tk 25.00\nTxnID: 75RTY789\nBalance: Tk 1,209.56\n30/11/2026 17:45"
        )!!
        assertEquals(TxnType.CASH_OUT, p.type)
        assertEquals(25.0, p.fee, 0.001)
        assertEquals(1209.56, p.balanceAfter!!, 0.001)
    }

    @Test
    fun freeTextRefIsNotTxnId() {
        val p = NagadParser.parse(
            "Money Received.\nAmount: Tk 100.00\nSender: 01512345678\nRef: lunch\nTxnID: 7MNO5678\nBalance: Tk 1,309.56"
        )!!
        assertEquals("7MNO5678", p.trxId)
    }
}

class GenericParserTest {

    @Test
    fun bankCredit() {
        val p = SmsParser.parse(
            "bank",
            "Your A/C XXXX1234 has been credited with BDT 25,000.00 on 30-11-2026 10:15. Avl Bal BDT 80,500.00. Ref 88123456"
        )!!
        assertEquals(TxnType.CASH_RECEIVE, p.type)
        assertEquals(25000.0, p.amount, 0.001)
        assertEquals(80500.0, p.balanceAfter!!, 0.001)
    }

    @Test
    fun rocketCashOut() {
        val p = SmsParser.parse(
            "rocket",
            "Cash Out Tk1,000.00 successful. Fee Tk18.00. Balance Tk2,500.00. TxnId: 4567891234 30/11/2026 12:00"
        )!!
        assertEquals(TxnType.CASH_OUT, p.type)
        assertEquals(1000.0, p.amount, 0.001)
        assertEquals(18.0, p.fee, 0.001)
        assertEquals("4567891234", p.trxId)
    }
}

class BalanceDeltaTest {
    @Test
    fun deltas() {
        assertEquals(5000.0, TxnType.balanceDelta(TxnType.CASH_IN, 5000.0, 0.0), 0.001)
        assertEquals(-1005.0, TxnType.balanceDelta(TxnType.SEND_MONEY, 1000.0, 5.0), 0.001)
        assertEquals(-20.0, TxnType.balanceDelta(TxnType.FEE, 20.0, 0.0), 0.001)
    }
}
