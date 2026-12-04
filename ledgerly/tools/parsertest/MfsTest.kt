package com.rakib.ledgerly

/** SMS / notification texts and spoken wallet moves. Returns how many failed. */
fun mfsTests(): Int {
    val sms = listOf(
        Triple("bKash", "Cash In Tk 5,000.00 from 01712345678 successful. Fee Tk 0.00. Balance Tk 12,450.00. TrxID 9HX7K2LM1P at 30/11/2026 14:32", "bkash CASH_IN 5000.0 bal=12450.0"),
        Triple("bKash", "You have sent money Tk 1,000.00 to 01812345678. Fee Tk 5.00. Balance Tk 11,445.00. TrxID 9HX7K2LM2Q", "bkash SEND 1000.0 bal=11445.0"),
        Triple("bKash", "You have received Tk 2,500.00 from 01912345678. Fee Tk 0.00. Balance Tk 14,950.00. TrxID BKL4M5N6P7 at 29/11/2026 09:05", "bkash RECEIVED 2500.0 bal=14950.0"),
        Triple("bKash", "Cash Out Tk 2,000.00 to 01612345678 successful. Fee Tk 37.00. Balance Tk 9,408.00. TrxID CBA1234XYZ at 28/11/2026 18:20", "bkash CASH_OUT 2000.0 bal=9408.0"),
        Triple("bKash", "Payment Tk 750.00 to Daraz successful. Fee Tk 0.00. Balance Tk 8,658.00. TrxID PAY77AB12C at 27/11/2026 11:00", "bkash PAYMENT 750.0 bal=8658.0"),
        Triple("bKash", "Get 10% cashback on payment of Tk 500 or more at selected shops! Dial *247#", ""),
        Triple("bKash", "Your bKash verification code is 123456. Do not share it.", ""),
        Triple("NAGAD", "Money Received.\nAmount: Tk 500.00\nSender: 01512345678\nRef: N/A\nTxnID: 7ABC1234\nBalance: Tk 1,234.56\n30/11/2026 14:32", "nagad RECEIVED 500.0 bal=1234.56"),
        Triple("NAGAD", "Cash In Received.\nAmount: Tk 3,000.00\nUddokta: 01312345678\nTxnID: 71XYZ987\nBalance: Tk 4,234.56\n30/11/2026 15:00", "nagad CASH_IN 3000.0 bal=4234.56"),
        Triple("NAGAD", "Send Money Successful.\nAmount: Tk 1,000.00\nReceiver: 01712345678\nFee: Tk 0.00\nTxnID: 73QWE456\nBalance: Tk 3,234.56\n30/11/2026 16:10", "nagad SEND 1000.0 bal=3234.56"),
        Triple("NAGAD", "Cash Out Successful.\nAmount: Tk 2,000.00\nUddokta: 01812345678\nFee: Tk 25.00\nTxnID: 75RTY789\nBalance: Tk 1,209.56\n30/11/2026 17:45", "nagad CASH_OUT 2000.0 bal=1209.56"),
        Triple("16216", "Cash Out Tk1,000.00 successful. Fee Tk18.00. Balance Tk2,500.00. TxnId: 4567891234 30/11/2026 12:00", "rocket CASH_OUT 1000.0 bal=2500.0"),
        Triple("DBBL", "Dear Customer, your A/C ****1234 has been debited by BDT 5,000.00 on 30-Nov-2026 at ATM. Available Balance BDT 20,000.00", "bank ATM 5000.0 bal=20000.0"),
        Triple("CityBank", "Your A/C XX5678 credited with BDT 25,000.00 on 01/12/2026. Avl Bal BDT 45,300.50", "bank BANK_CREDIT 25000.0 bal=45300.5"),
    )
    var bad = 0
    // money-app notifications in Bangla (no TrxID / balance)
    for ((body, want) in listOf(
        "রিসিভড মানি\nটাকার পরিমাণ: 10 টাকা, অ্যাকাউন্ট: 01581-714430" to "nagad RECEIVED 10.0",
        "ক্যাশ আউট\nটাকার পরিমাণ: ৫০০ টাকা" to "nagad CASH_OUT 500.0",
        "সেন্ড মানি সফল হয়েছে। পরিমাণ: ১,২০০ টাকা" to "nagad SEND 1200.0",
        "আজই ক্যাশব্যাক পান ৫০ টাকা! অফার" to "",
    )) {
        val t = MfsParser.parseApp("nagad", body)
        val got = if (t == null) "" else "${t.provider} ${t.type} ${t.amount}"
        val ok = got == want
        if (!ok) bad++
        println((if (ok) "ok   " else "FAIL ") + "app: " + body.replace("\n", " | ") + "  →  " + got + (if (!ok) "   (want $want)" else ""))
    }
    for ((sender, body, want) in sms) {
        val t = MfsParser.parse(sender, body)
        val got = if (t == null) "" else "${t.provider} ${t.type} ${t.amount} bal=${t.balance}"
        val ok = got == want
        if (!ok) bad++
        println((if (ok) "ok   " else "FAIL ") + body.replace("\n", " | ").take(70) + "  →  " + got + (if (!ok) "   (want $want)" else ""))
    }
    val refs = listOf(
        WalletRef("cash", listOf("ক্যাশ", "cash", "হাত", "in hand")),
        WalletRef("wn", listOf("Nagad", "nagad", "নগদ", "নাগাদ")),
        WalletRef("wb", listOf("bKash", "bkash", "বিকাশ")),
    )
    val voice = listOf(
        "আজকে নগদ থেকে 500 টাকা বের করলাম" to "CASH_OUT wn>cash 500.0",
        "নগদে 500 টাকা ঢুকালাম" to "RECEIVED null>wn 500.0",
        "নগদ 500 টাকা ঢুকালাম" to "RECEIVED null>wn 500.0",
        "নগর থেকে 100 টাকা বের করলাম" to "CASH_OUT wn>cash 100.0",
        "ক্যাশ থেকে নগদে 500 টাকা ঢুকালাম" to "TRANSFER cash>wn 500.0",
        "নগদে 500 টাকা ক্যাশ ইন করলাম" to "CASH_IN cash>wn 500.0",
        "নগদ থেকে 300 টাকা হাতে নিলাম" to "TRANSFER wn>cash 300.0",
        "বিকাশ থেকে নগদে ২০০ ঢুকালাম" to "TRANSFER wb>wn 200.0",
        "বিকাশ থেকে ১০০০ টাকা ক্যাশ আউট করলাম" to "CASH_OUT wb>cash 1000.0",
        "বিকাশে ২০০০ টাকা এসেছে" to "RECEIVED null>wb 2000.0",
        "বিকাশ থেকে নগদে ৩০০ টাকা পাঠালাম" to "TRANSFER wb>wn 300.0",
        "নগদে বিকাশ থেকে ৩০০ টাকা পাঠালাম" to "TRANSFER wb>wn 300.0",
        "বিকাশ থেকে রহিমকে ৫০০ টাকা পাঠালাম" to "SEND wb>null 500.0",
        "cash out 700 from bkash" to "CASH_OUT wb>cash 700.0",
        "বিকাশ থেকে ৫০০ টাকার বাজার করলাম" to "",
        "চা ২০ টাকা" to "",
    )
    // wallet move, wallet not caught → must ask, not save as spending
    for ((t, want) in listOf("কোথা থেকে 100 টাকা বের করলাম" to "CASH_OUT", "500 টাকা ঢুকালাম" to "RECEIVED", "চা ২০ টাকা" to "")) {
        val c = if (WalletVoice.parse(t, refs, "cash") == null) WalletVoice.unresolved(t, "cash") else null
        val got = c?.move?.name ?: ""
        val ok = got == want
        if (!ok) bad++
        println((if (ok) "ok   " else "FAIL ") + "ask: " + t + "  →  " + got + (if (!ok) "   (want $want)" else ""))
    }
    for ((t, want) in voice) {
        val c = WalletVoice.parse(t, refs, "cash")
        val got = if (c == null) "" else "${c.move} ${c.from}>${c.to} ${c.amount}"
        val ok = got == want
        if (!ok) bad++
        println((if (ok) "ok   " else "FAIL ") + t + "  →  " + got + (if (!ok) "   (want $want)" else ""))
    }
    println("mfs bad=$bad / ${sms.size + voice.size}")
    return bad
}
