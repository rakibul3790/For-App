package com.rakib.ledgerly
fun main() {
    val cases = listOf(
        "রহিমের কাছে ৫০০ টাকা পাই" to "রহিম+",
        "রহিমের থেকে ৫০০ টাকা পাবো" to "রহিম+",
        "রহিম আমার কাছে ৫০০ টাকা পায়" to "রহিম-",
        "রহিম আমার থেকে ৫০০ টাকা পায়" to "রহিম-",
        "রহিম ৫০০ টাকা পাবে" to "রহিম-",
        "রহিম আমাকে ৫০০ টাকা দেবে" to "রহিম+",
        "রহিম আমাকে পাঁচশো টাকা দিবে" to "রহিম+",
        "আমি রহিমকে ৫০০ টাকা দেব" to "রহিম-",
        "রহিমকে ৫০০ টাকা দিবো" to "রহিম-",
        "রহিমকে ৫০০ টাকা দিতে হবে" to "রহিম-",
        "রহিমকে ৫০০ টাকা ফেরত দিতে হবে" to "রহিম-",
        "রহিমের কাছে আমার ৫০০ টাকা পাওনা" to "রহিম+",
        "রহিম আমার কাছে ৫০০ টাকা পাওনা" to "রহিম-",
        "রহিম ৫০০ টাকা পাওনা" to "রহিম-",
        "আমি রহিমের কাছে ৫০০ টাকা পাওনা" to "রহিম+",
        "রহিমকে ৫০০ টাকা ধার দিলাম" to "রহিম+",
        "রহিমের থেকে ৫০০ টাকা ধার নিলাম" to "রহিম-",
        "রহিম আমাকে ৫০০ টাকা ধার দিয়েছে" to "রহিম-",
        "রহিম আমার থেকে ৫০০ টাকা ধার নিল" to "রহিম+",
        "রহিমের কাছে ৫০০ টাকা দেনা" to "রহিম-",
        "রহিম ৫০০ টাকা ফেরত দেবে" to "রহিম+",
        "ভাইয়ের কাছে ১০০০ টাকা পাই" to "ভাই+",
        "রাজুর কাছে ২০০ টাকা পাবো" to "রাজু+",
        "করিম ভাইকে ৩০০ টাকা দিতে হবে" to "করিম ভাই-",
        "Rahim owes me 500" to "Rahim+",
        "I owe Rahim 500" to "Rahim-",
        "Rahim will give me 500 taka" to "Rahim+",
        "I have to pay Rahim 500" to "Rahim-",
        "I need to give Rahim 500 dollars" to "Rahim-",
        "lent Rahim 500" to "Rahim+",
        "borrowed 500 from Rahim" to "Rahim-",
        "Rahim lent me 500" to "Rahim-",
        "I will get 500 from Rahim" to "Rahim+",
        "मैंने राहुल को 500 उधार दिए" to "राहुल+",
        "राहुल से 500 उधार लिए" to "राहुल-",
        // not debts
        "রহিমকে ৫০০ টাকা দিলাম" to "",
        "চা ২০ টাকা" to "",
        "বাসা ভাড়া ৫০০০ টাকা দেব" to "",
        "বেতন পাবো ২০০০০ টাকা" to "",
        "মাকে ১০০০ টাকা দিলাম" to "",
        "দোকানে ২০০ টাকা দিলাম" to "",
        "lunch 120" to "",
    )
    var bad = 0
    for ((t, want) in cases) {
        val h = DebtParser.parse(t)
        val got = if (h == null) "" else h.person + (if (h.theyOwe) "+" else "-")
        val ok = got == want
        if (!ok) bad++
        println((if (ok) "ok   " else "FAIL ") + t + "  →  " + got + (if (!ok) "   (want $want)  suspect=" + DebtParser.suspect(t) else ""))
    }
    println("suspect: " + listOf("রহিমের কাছে ৫০০ টাকা ধার", "রহিম ৫০০ টাকা ধার", "চা ২০ টাকা", "রহিমকে ৫০০ টাকা দিলাম").map { it + "=" + DebtParser.suspect(it) })
    println("bad=$bad / ${cases.size}")
}
