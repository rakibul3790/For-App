package com.rakib.ledgerly

/** A currency the user can pick. Only the symbol changes on screen — amounts are never converted. */
data class Currency(val code: String, val symbol: String, val country: String, val name: String, val flag: String)

object Currencies {
    val all: List<Currency> = listOf(
        Currency("BDT", "৳", "Bangladesh", "Bangladeshi Taka", "🇧🇩"),
        Currency("USD", "$", "United States", "US Dollar", "🇺🇸"),
        Currency("INR", "₹", "India", "Indian Rupee", "🇮🇳"),
        Currency("EUR", "€", "European Union", "Euro", "🇪🇺"),
        Currency("GBP", "£", "United Kingdom", "British Pound", "🇬🇧"),
        Currency("AED", "AED ", "United Arab Emirates", "UAE Dirham", "🇦🇪"),
        Currency("SAR", "SAR ", "Saudi Arabia", "Saudi Riyal", "🇸🇦"),
        Currency("QAR", "QAR ", "Qatar", "Qatari Riyal", "🇶🇦"),
        Currency("KWD", "KD ", "Kuwait", "Kuwaiti Dinar", "🇰🇼"),
        Currency("OMR", "OMR ", "Oman", "Omani Rial", "🇴🇲"),
        Currency("BHD", "BD ", "Bahrain", "Bahraini Dinar", "🇧🇭"),
        Currency("MYR", "RM ", "Malaysia", "Malaysian Ringgit", "🇲🇾"),
        Currency("SGD", "S$", "Singapore", "Singapore Dollar", "🇸🇬"),
        Currency("PKR", "Rs ", "Pakistan", "Pakistani Rupee", "🇵🇰"),
        Currency("NPR", "Rs ", "Nepal", "Nepalese Rupee", "🇳🇵"),
        Currency("LKR", "Rs ", "Sri Lanka", "Sri Lankan Rupee", "🇱🇰"),
        Currency("MVR", "Rf ", "Maldives", "Maldivian Rufiyaa", "🇲🇻"),
        Currency("BTN", "Nu ", "Bhutan", "Bhutanese Ngultrum", "🇧🇹"),
        Currency("MMK", "K ", "Myanmar", "Myanmar Kyat", "🇲🇲"),
        Currency("CNY", "¥", "China", "Chinese Yuan", "🇨🇳"),
        Currency("JPY", "¥", "Japan", "Japanese Yen", "🇯🇵"),
        Currency("KRW", "₩", "South Korea", "South Korean Won", "🇰🇷"),
        Currency("HKD", "HK$", "Hong Kong", "Hong Kong Dollar", "🇭🇰"),
        Currency("TWD", "NT$", "Taiwan", "New Taiwan Dollar", "🇹🇼"),
        Currency("THB", "฿", "Thailand", "Thai Baht", "🇹🇭"),
        Currency("VND", "₫", "Vietnam", "Vietnamese Dong", "🇻🇳"),
        Currency("IDR", "Rp ", "Indonesia", "Indonesian Rupiah", "🇮🇩"),
        Currency("PHP", "₱", "Philippines", "Philippine Peso", "🇵🇭"),
        Currency("AUD", "A$", "Australia", "Australian Dollar", "🇦🇺"),
        Currency("NZD", "NZ$", "New Zealand", "New Zealand Dollar", "🇳🇿"),
        Currency("CAD", "C$", "Canada", "Canadian Dollar", "🇨🇦"),
        Currency("MXN", "MX$", "Mexico", "Mexican Peso", "🇲🇽"),
        Currency("BRL", "R$", "Brazil", "Brazilian Real", "🇧🇷"),
        Currency("ARS", "AR$", "Argentina", "Argentine Peso", "🇦🇷"),
        Currency("CLP", "CL$", "Chile", "Chilean Peso", "🇨🇱"),
        Currency("COP", "CO$", "Colombia", "Colombian Peso", "🇨🇴"),
        Currency("PEN", "S/ ", "Peru", "Peruvian Sol", "🇵🇪"),
        Currency("ZAR", "R ", "South Africa", "South African Rand", "🇿🇦"),
        Currency("NGN", "₦", "Nigeria", "Nigerian Naira", "🇳🇬"),
        Currency("EGP", "E£", "Egypt", "Egyptian Pound", "🇪🇬"),
        Currency("KES", "KSh ", "Kenya", "Kenyan Shilling", "🇰🇪"),
        Currency("GHS", "GH₵", "Ghana", "Ghanaian Cedi", "🇬🇭"),
        Currency("MAD", "MAD ", "Morocco", "Moroccan Dirham", "🇲🇦"),
        Currency("TRY", "₺", "Turkey", "Turkish Lira", "🇹🇷"),
        Currency("RUB", "₽", "Russia", "Russian Ruble", "🇷🇺"),
        Currency("UAH", "₴", "Ukraine", "Ukrainian Hryvnia", "🇺🇦"),
        Currency("PLN", "zł ", "Poland", "Polish Zloty", "🇵🇱"),
        Currency("CZK", "Kč ", "Czechia", "Czech Koruna", "🇨🇿"),
        Currency("HUF", "Ft ", "Hungary", "Hungarian Forint", "🇭🇺"),
        Currency("RON", "lei ", "Romania", "Romanian Leu", "🇷🇴"),
        Currency("SEK", "kr ", "Sweden", "Swedish Krona", "🇸🇪"),
        Currency("NOK", "kr ", "Norway", "Norwegian Krone", "🇳🇴"),
        Currency("DKK", "kr ", "Denmark", "Danish Krone", "🇩🇰"),
        Currency("CHF", "CHF ", "Switzerland", "Swiss Franc", "🇨🇭"),
        Currency("ILS", "₪", "Israel", "Israeli Shekel", "🇮🇱"),
        Currency("JOD", "JD ", "Jordan", "Jordanian Dinar", "🇯🇴"),
        Currency("IQD", "IQD ", "Iraq", "Iraqi Dinar", "🇮🇶"),
        Currency("IRR", "IRR ", "Iran", "Iranian Rial", "🇮🇷"),
        Currency("AFN", "؋", "Afghanistan", "Afghan Afghani", "🇦🇫"),
        Currency("KZT", "₸", "Kazakhstan", "Kazakhstani Tenge", "🇰🇿"),
        Currency("UZS", "UZS ", "Uzbekistan", "Uzbekistani Som", "🇺🇿"),
        Currency("LBP", "LBP ", "Lebanon", "Lebanese Pound", "🇱🇧"),
        Currency("TZS", "TSh ", "Tanzania", "Tanzanian Shilling", "🇹🇿"),
        Currency("UGX", "USh ", "Uganda", "Ugandan Shilling", "🇺🇬"),
        Currency("ETB", "Br ", "Ethiopia", "Ethiopian Birr", "🇪🇹"),
        Currency("KHR", "៛", "Cambodia", "Cambodian Riel", "🇰🇭"),
        Currency("LAK", "₭", "Laos", "Lao Kip", "🇱🇦"),
        Currency("BND", "B$", "Brunei", "Brunei Dollar", "🇧🇳"),
        Currency("MUR", "Rs ", "Mauritius", "Mauritian Rupee", "🇲🇺"),
    )

    /** Shown as quick chips in Settings. */
    val presets = listOf("BDT", "USD", "INR", "EUR", "GBP", "AED")

    fun byCode(code: String): Currency? = all.firstOrNull { it.code == code }

    /** For settings saved before currency codes existed. */
    fun codeForSymbol(symbol: String): String = all.firstOrNull { it.symbol.trim() == symbol.trim() }?.code ?: "BDT"

    fun search(q: String): List<Currency> {
        val s = q.trim().lowercase()
        if (s.isEmpty()) return all
        return all.filter { it.code.lowercase().contains(s) || it.country.lowercase().contains(s) || it.name.lowercase().contains(s) || it.symbol.trim().lowercase() == s }
    }
}
