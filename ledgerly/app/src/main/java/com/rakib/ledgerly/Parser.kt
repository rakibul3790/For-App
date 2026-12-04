package com.rakib.ledgerly

/**
 * Offline parser for spoken or typed expenses, in Bangla, English or both mixed.
 *   "মুরগি ৩০ টাকা"                    -> মুরগি 30
 *   "মুরগি তিরিশ টাকা আর চিপস পঞ্চাশ"   -> মুরগি 30, চিপস 50
 *   "দেড়শো টাকার মাছ"                  -> মাছ 150
 *   "lunch 120, rickshaw 40 taka"      -> lunch 120, rickshaw 40
 *   "এক কেজি চাল আশি টাকা"             -> এক কেজি চাল 80   (quantities stay in the name)
 */
/** [currency]: ISO code when a currency was named ("dollar" → USD), "TAKA" for টাকা/taka/tk, null when none was said. */
data class ParsedItem(val item: String, val amount: Double, val category: Category, val currency: String? = null)

object ExpenseParser {

    /* ---- normalisation ---- */

    private const val BN_DIGITS = "০১২৩৪৫৬৭৮৯"
    private const val HI_DIGITS = "०१२३४५६७८९"
    private const val AR_DIGITS = "٠١٢٣٤٥٦٧٨٩"
    private const val FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹"

    fun normalize(s: String): String {
        val sb = StringBuilder(s.length)
        for (c in s) {
            val d = BN_DIGITS.indexOf(c).takeIf { it >= 0 } ?: HI_DIGITS.indexOf(c).takeIf { it >= 0 }
                ?: AR_DIGITS.indexOf(c).takeIf { it >= 0 } ?: FA_DIGITS.indexOf(c).takeIf { it >= 0 }
            sb.append(if (d != null) ('0' + d) else c)
        }
        // Composed forms of য় ড় ঢ় so dictionary lookups match whatever the keyboard produced.
        return sb.toString()
            .replace("\u09AF\u09BC", "\u09DF")
            .replace("\u09A1\u09BC", "\u09DC")
            .replace("\u09A2\u09BC", "\u09DD")
            .replace('\u200C', ' ').replace('\u200D', ' ')
    }

    /* ---- dictionaries ---- */

    private val bnNumbers: Map<String, Int> by lazy {
        val raw = listOf(
            "এক" to 1, "দুই" to 2, "দু" to 2, "দুটো" to 2, "তিন" to 3, "চার" to 4, "পাঁচ" to 5, "ছয়" to 6, "ছয়" to 6, "ছ" to 6,
            "সাত" to 7, "আট" to 8, "নয়" to 9, "নয়" to 9, "দশ" to 10, "এগারো" to 11, "এগার" to 11, "বারো" to 12,
            "তেরো" to 13, "তের" to 13, "চৌদ্দ" to 14, "চোদ্দ" to 14, "পনেরো" to 15, "পনের" to 15, "ষোলো" to 16, "ষোল" to 16,
            "সতেরো" to 17, "সতের" to 17, "আঠারো" to 18, "আঠার" to 18, "উনিশ" to 19, "ঊনিশ" to 19, "বিশ" to 20, "কুড়ি" to 20,
            "একুশ" to 21, "বাইশ" to 22, "তেইশ" to 23, "চব্বিশ" to 24, "পঁচিশ" to 25, "ছাব্বিশ" to 26, "সাতাশ" to 27,
            "আঠাশ" to 28, "ঊনত্রিশ" to 29, "উনত্রিশ" to 29, "ত্রিশ" to 30, "তিরিশ" to 30, "একত্রিশ" to 31, "বত্রিশ" to 32,
            "তেত্রিশ" to 33, "চৌত্রিশ" to 34, "পঁয়ত্রিশ" to 35, "ছত্রিশ" to 36, "সাঁইত্রিশ" to 37, "আটত্রিশ" to 38,
            "ঊনচল্লিশ" to 39, "উনচল্লিশ" to 39, "চল্লিশ" to 40, "একচল্লিশ" to 41, "বিয়াল্লিশ" to 42, "তেতাল্লিশ" to 43,
            "চুয়াল্লিশ" to 44, "পঁয়তাল্লিশ" to 45, "ছেচল্লিশ" to 46, "সাতচল্লিশ" to 47, "আটচল্লিশ" to 48,
            "ঊনপঞ্চাশ" to 49, "উনপঞ্চাশ" to 49, "পঞ্চাশ" to 50, "একান্ন" to 51, "বাহান্ন" to 52, "তিপ্পান্ন" to 53,
            "চুয়ান্ন" to 54, "পঞ্চান্ন" to 55, "ছাপ্পান্ন" to 56, "সাতান্ন" to 57, "আটান্ন" to 58, "ঊনষাট" to 59,
            "উনষাট" to 59, "ষাট" to 60, "একষট্টি" to 61, "বাষট্টি" to 62, "তেষট্টি" to 63, "চৌষট্টি" to 64,
            "পঁয়ষট্টি" to 65, "ছেষট্টি" to 66, "সাতষট্টি" to 67, "আটষট্টি" to 68, "ঊনসত্তর" to 69, "উনসত্তর" to 69,
            "সত্তর" to 70, "একাত্তর" to 71, "বাহাত্তর" to 72, "তিয়াত্তর" to 73, "চুয়াত্তর" to 74, "পঁচাত্তর" to 75,
            "ছিয়াত্তর" to 76, "সাতাত্তর" to 77, "আটাত্তর" to 78, "ঊনআশি" to 79, "উনআশি" to 79, "আশি" to 80,
            "একাশি" to 81, "বিরাশি" to 82, "তিরাশি" to 83, "চুরাশি" to 84, "পঁচাশি" to 85, "ছিয়াশি" to 86,
            "সাতাশি" to 87, "অষ্টাশি" to 88, "ঊননব্বই" to 89, "উননব্বই" to 89, "নব্বই" to 90, "একানব্বই" to 91,
            "বিরানব্বই" to 92, "তিরানব্বই" to 93, "চুরানব্বই" to 94, "পঁচানব্বই" to 95, "ছিয়ানব্বই" to 96,
            "সাতানব্বই" to 97, "আটানব্বই" to 98, "নিরানব্বই" to 99,
        )
        raw.associate { normalize(it.first) to it.second }
    }

    private val enNumbers = mapOf(
        "zero" to 0, "one" to 1, "two" to 2, "three" to 3, "four" to 4, "five" to 5, "six" to 6, "seven" to 7,
        "eight" to 8, "nine" to 9, "ten" to 10, "eleven" to 11, "twelve" to 12, "thirteen" to 13, "fourteen" to 14,
        "fifteen" to 15, "sixteen" to 16, "seventeen" to 17, "eighteen" to 18, "nineteen" to 19, "twenty" to 20,
        "thirty" to 30, "forty" to 40, "fourty" to 40, "fifty" to 50, "sixty" to 60, "seventy" to 70, "eighty" to 80,
        "ninety" to 90,
    )

    private val fractions: Map<String, Double> by lazy {
        mapOf("দেড়" to 1.5, "আড়াই" to 2.5, "আধা" to 0.5, "half" to 0.5).mapKeys { normalize(it.key) }
    }
    private val plusHalf by lazy { setOf(normalize("সাড়ে")) }
    private val minusQuarter by lazy { setOf(normalize("পৌনে")) }

    private val multipliers: Map<String, Double> by lazy {
        mapOf(
            "শ" to 100.0, "শো" to 100.0, "শত" to 100.0, "hundred" to 100.0,
            "হাজার" to 1000.0, "thousand" to 1000.0, "k" to 1000.0,
            "লাখ" to 1e5, "লক্ষ" to 1e5, "lakh" to 1e5, "lac" to 1e5, "lakhs" to 1e5,
            "million" to 1e6, "কোটি" to 1e7, "crore" to 1e7,
        ).mapKeys { normalize(it.key) }
    }
    private val joinedSuffixes by lazy { listOf("শত", "শো", "শ", "হাজার").map { normalize(it) } }

    private val currencyWords by lazy {
        setOf(
            "টাকা", "টাকার", "টাকায়", "টাকা।", "টা.", "৳", "tk", "tk.", "taka", "takar", "bdt", "rs", "rs.", "rupee", "rupees",
            "inr", "$", "dollar", "dollars", "usd", "€", "euro", "euros", "£", "pound", "pounds", "₹", "riyal", "dirham",
            "ডলার", "ডলারের", "রুপি", "রুপির", "রুপিয়া", "টাকাই", "ইউএসডি", "বিডিটি", "ইউরো", "পাউন্ড", "রিয়াল", "দিরহাম",
            "bucks", "buck", "rupiya", "rupaiya", "rupees.", "taka.", "tk.", "sar", "aed", "usd.", "bdt.",
        ).map { normalize(it) }.toSet()
    }
    /** Words that name one specific currency. Generic "টাকা/taka/tk" means the user's own currency (null). */
    private val currencyCodes: Map<String, String> by lazy {
        val m = mapOf(
            "USD" to listOf("$", "dollar", "dollars", "usd", "usd.", "ডলার", "ডলারের", "ইউএসডি", "bucks", "buck"),
            "BDT" to listOf("৳", "bdt", "bdt.", "বিডিটি"),
            "INR" to listOf("₹", "inr", "rupee", "rupees", "rupees.", "রুপি", "রুপির", "রুপিয়া", "rupiya", "rupaiya"),
            "EUR" to listOf("€", "euro", "euros", "ইউরো"),
            "GBP" to listOf("£", "pound", "pounds", "পাউন্ড"),
            "SAR" to listOf("riyal", "রিয়াল", "sar"),
            "AED" to listOf("dirham", "দিরহাম", "aed"),
            // generic "taka": BDT (or INR for an Indian user) — decided when saving, see takaCurrency()
            "TAKA" to listOf("টাকা", "টাকার", "টাকায়", "টাকাই", "taka", "takar", "tk", "tk.", "taka.", "টা."),
        )
        val out = HashMap<String, String>()
        m.forEach { (code, words) -> words.forEach { out[normalize(it).lowercase()] = code } }
        out
    }

    /** After an amount, these words mean the item name follows ("৫০ টাকার চিপস", "50 on chips"). */
    private val itemFollows by lazy { setOf("টাকার", "takar", "ডলারের", "রুপির", "on", "for", "of", "worth").map { normalize(it) }.toSet() }

    private val quantityUnits by lazy {
        setOf(
            "কেজি", "কিলো", "kg", "kgs", "kilo", "গ্রাম", "gram", "grams", "gm", "g", "লিটার", "liter", "litre", "liters",
            "litres", "l", "ml", "পিস", "piece", "pieces", "pcs", "pc", "টা", "টি", "খানা", "ডজন", "dozen", "হালি",
            "প্যাকেট", "packet", "packets", "pack", "বোতল", "bottle", "bottles", "কাপ", "cup", "cups", "প্লেট", "plate",
            "plates", "জোড়া", "pair", "pairs", "বস্তা", "bag", "bags", "box", "বক্স", "ফুট", "feet", "মিটার", "meter",
        ).map { normalize(it) }.toSet()
    }

    private val separatorWords by lazy {
        setOf("আর", "এবং", "ও", "and", "plus", "then", "তারপর", "also", "আরও", "আরো").map { normalize(it) }.toSet()
    }

    private val fillerWords by lazy {
        setOf(
            "আমি", "আমার", "আজ", "আজকে", "আজকের", "খরচ", "খরচা", "করলাম", "করেছি", "করছি", "হলো", "হল", "হইছে", "হয়েছে",
            "কিনলাম", "কিনেছি", "কিনছি", "দিলাম", "দিয়েছি", "দিছি", "নিলাম", "নিয়েছি", "গেল", "গেছে", "লাগলো", "লাগছে",
            "বাবদ", "জন্য", "দিয়ে", "মোট", "লিখে", "রাখো", "রাখ", "এর",
            "i", "spent", "spend", "paid", "pay", "bought", "buy", "the", "a", "an", "today", "my", "it", "was", "is",
            "add", "expense", "cost", "costs", "total",
        ).map { normalize(it) }.toSet()
    }

    /* ---- numbers ---- */

    private fun basicNumber(tok: String): Double? {
        tok.toDoubleOrNull()?.let { return it }
        bnNumbers[tok]?.let { return it.toDouble() }
        enNumbers[tok]?.let { return it.toDouble() }
        fractions[tok]?.let { return it }
        // Joined forms: "পাঁচশো", "দেড়শো", "দুহাজার", "আড়াইশ"
        for (suf in joinedSuffixes) {
            if (tok.length > suf.length && tok.endsWith(suf)) {
                val stem = tok.dropLast(suf.length)
                val base = bnNumbers[stem]?.toDouble() ?: fractions[stem]
                if (base != null) return base * (multipliers[suf] ?: 1.0)
            }
        }
        return null
    }

    /** For joined words like "তিনশো" returns the unit (100), so "সাড়ে তিনশো" = 350 not 300.5. */
    private fun joinedUnit(tok: String): Double {
        for (suf in joinedSuffixes) {
            if (tok.length > suf.length && tok.endsWith(suf)) {
                val stem = tok.dropLast(suf.length)
                if (bnNumbers[stem] != null || fractions[stem] != null) return multipliers[suf] ?: 1.0
            }
        }
        return 1.0
    }

    private fun isNumberish(tok: String) =
        basicNumber(tok) != null || tok in multipliers || tok in plusHalf || tok in minusQuarter

    private fun isDigitToken(tok: String) = tok.toDoubleOrNull() != null

    /** Reads a run of number words starting at [start]. Returns value and the index after the run. */
    private fun readNumber(tokens: List<String>, start: Int): Pair<Double, Int>? {
        var total = 0.0
        var current = 0.0
        var half = false
        var quarterLess = false
        var any = false
        var lastBasic: Double? = null
        var lastWasDigit = false
        var i = start
        while (i < tokens.size) {
            val t = tokens[i]
            when {
                t in plusHalf -> { if (any && lastBasic != null) break; half = true }
                t in minusQuarter -> { if (any && lastBasic != null) break; quarterLess = true }
                t in multipliers && (any || i == start) -> {
                    // "k" alone (not after a number) is not a number.
                    if (!any && t == "k") break
                    val m = multipliers.getValue(t)
                    if (current == 0.0) current = 1.0
                    current *= m
                    if (m >= 1000) { total += current; current = 0.0 }
                    any = true; lastBasic = null; lastWasDigit = false
                }
                basicNumber(t) != null -> {
                    var v = basicNumber(t)!!
                    val digit = isDigitToken(t)
                    if (any) {
                        // Only join two plain numbers for English tens + units ("twenty five").
                        val lb = lastBasic
                        val joinable = lb != null && !lastWasDigit && !digit && lb >= 20 && lb < 100 && lb % 10 == 0.0 && v < 10
                        if (lb != null && !joinable) break
                    }
                    val unit = joinedUnit(t)
                    if (half) { v += 0.5 * unit; half = false }
                    if (quarterLess) { v -= 0.25 * unit; quarterLess = false }
                    current += v
                    any = true; lastBasic = v; lastWasDigit = digit
                }
                else -> break
            }
            i++
        }
        if (!any) return null
        val value = total + current
        return if (value > 0) value to i else null
    }

    /* ---- categories ---- */

    private val categoryWords: List<Pair<Category, List<String>>> by lazy {
        listOf(
            Category.MOBILE to listOf("রিচার্জ", "ফ্লেক্সি", "ফ্লেক্সিলোড", "মোবাইল", "সিম", "ইন্টারনেট প্যাক", "এমবি", "জিবি", "recharge", "flexi", "mobile", "sim card", "data pack", "top up", "topup", "airtime"),
            Category.BILLS to listOf("বিল", "বিদ্যুৎ", "বিদ্যুত", "কারেন্ট", "গ্যাস", "পানির", "ওয়াইফাই", "ইন্টারনেট", "ভাড়া বাসা", "বাসা ভাড়া", "বাড়ি ভাড়া", "ঘর ভাড়া", "সার্ভিস চার্জ", "bill", "electricity", "electric", "gas bill", "water bill", "wifi", "wi-fi", "internet", "rent", "utility", "subscription", "netflix", "spotify"),
            Category.TRANSPORT to listOf("রিকশা", "রিক্সা", "বাস", "সিএনজি", "অটো", "ভ্যান", "ট্রেন", "লঞ্চ", "উবার", "পাঠাও", "ট্যাক্সি", "পেট্রোল", "অকটেন", "ডিজেল", "তেল গাড়ি", "গাড়ি ভাড়া", "যাতায়াত", "টিকিট", "rickshaw", "bus", "cng", "auto", "train", "uber", "pathao", "taxi", "cab", "fuel", "petrol", "diesel", "metro", "ticket", "fare", "parking", "transport", "ride", "flight"),
            Category.HEALTH to listOf("ওষুধ", "ঔষধ", "ডাক্তার", "হাসপাতাল", "ক্লিনিক", "টেস্ট", "ফার্মেসি", "চিকিৎসা", "medicine", "doctor", "hospital", "clinic", "pharmacy", "medical", "tablet", "test report", "dentist"),
            Category.EDUCATION to listOf("বই", "খাতা", "কলম", "পেন্সিল", "টিউশন", "কোচিং", "স্কুল", "কলেজ", "ভার্সিটি", "পরীক্ষা", "ফি", "কোর্স", "book", "books", "notebook", "pen", "pencil", "tuition", "coaching", "school", "college", "university", "exam", "course", "fee", "fees", "stationery"),
            Category.GROCERY to listOf("বাজার", "চাল", "ডাল", "তেল", "আটা", "ময়দা", "চিনি", "লবণ", "নুন", "মুরগি", "মুরগী", "মাছ", "মাংস", "গরু", "খাসি", "ডিম", "সবজি", "শাক", "আলু", "পেঁয়াজ", "পিঁয়াজ", "রসুন", "আদা", "মরিচ", "টমেটো", "বেগুন", "দুধ", "মসলা", "হলুদ", "সাবান", "শ্যাম্পু", "ডিটারজেন্ট", "ফল", "কলা", "আপেল", "আম", "grocery", "groceries", "rice", "lentil", "dal", "oil", "flour", "sugar", "salt", "chicken", "fish", "meat", "beef", "mutton", "egg", "eggs", "vegetable", "vegetables", "potato", "onion", "garlic", "ginger", "tomato", "milk", "spice", "soap", "shampoo", "detergent", "fruit", "fruits", "banana", "apple", "mango", "bread", "butter", "market", "supermarket"),
            Category.FOOD to listOf("চিপস", "নাস্তা", "নাশতা", "চা", "কফি", "বিস্কুট", "খাবার", "খাওয়া", "লাঞ্চ", "ডিনার", "ব্রেকফাস্ট", "সকালের খাবার", "দুপুরের খাবার", "রাতের খাবার", "হোটেল", "রেস্টুরেন্ট", "রেস্তোরাঁ", "বার্গার", "পিজ্জা", "পিৎজা", "বিরিয়ানি", "কাচ্চি", "শিঙাড়া", "সিঙ্গারা", "সমুচা", "পুরি", "আইসক্রিম", "কোক", "পেপসি", "জুস", "পানি", "মিষ্টি", "চকলেট", "ফুচকা", "চটপটি", "কেক", "chips", "snack", "snacks", "tea", "coffee", "biscuit", "food", "lunch", "dinner", "breakfast", "restaurant", "cafe", "burger", "pizza", "biryani", "ice cream", "juice", "water", "soda", "coke", "chocolate", "cake", "sweets", "meal", "kfc", "foodpanda"),
            Category.SHOPPING to listOf("জামা", "কাপড়", "শার্ট", "প্যান্ট", "গেঞ্জি", "শাড়ি", "লুঙ্গি", "জুতা", "স্যান্ডেল", "ব্যাগ", "ঘড়ি", "চশমা", "কসমেটিকস", "চার্জার", "হেডফোন", "ফোন কেস", "shirt", "pant", "pants", "jeans", "t-shirt", "tshirt", "dress", "clothes", "shoe", "shoes", "sandal", "bag", "watch", "glasses", "cosmetics", "charger", "headphone", "earphone", "gadget", "shopping", "daraz"),
            Category.HOME to listOf("ফার্নিচার", "বালতি", "বাসন", "হাঁড়ি", "পাতিল", "বাল্ব", "লাইট", "ফ্যান", "মিস্ত্রি", "মেরামত", "রং", "furniture", "bucket", "utensil", "bulb", "light", "fan", "repair", "plumber", "electrician", "paint", "cleaning", "laundry", "household"),
            Category.ENTERTAINMENT to listOf("সিনেমা", "মুভি", "গেম", "খেলা", "ঘোরা", "বেড়ানো", "পিকনিক", "পার্ক", "cinema", "movie", "movies", "game", "games", "concert", "picnic", "park", "trip", "tour", "travel", "entertainment", "fun"),
            Category.GIFTS to listOf("উপহার", "গিফট", "দান", "সদকা", "জাকাত", "মসজিদ", "ধার", "সালামি", "gift", "gifts", "donation", "charity", "zakat", "present", "loan"),
        ).map { (c, words) -> c to words.map { normalize(it).lowercase() } }
    }

    /** The user's own learned rules ("word → category key"), checked before the built-in words. */
    var userRule: ((String) -> String?)? = null

    fun categorize(item: String): Category {
        userRule?.invoke(item)?.let { k -> Category.entries.firstOrNull { it.key == k }?.let { return it } }
        val s = " " + normalize(item).lowercase() + " "
        // Whole-word hit first, then substring hit (Bangla words often carry suffixes: "মুরগির").
        for ((c, words) in categoryWords) if (words.any { w -> s.contains(" $w ") }) return c
        for ((c, words) in categoryWords) if (words.any { w -> w.length >= 3 && s.contains(w) }) return c
        return Category.OTHER
    }

    /* ---- main entry ---- */

    private sealed interface El
    private data class Word(val w: String, val filler: Boolean = false) : El
    private data class Amount(val v: Double, val itemAfter: Boolean, val currency: Boolean, val raw: String, val code: String? = null) : El
    private data object Sep : El

    private class Draft(var words: MutableList<String>, val amount: Double, var itemAfter: Boolean, val code: String? = null)

    /** Result of reading spoken text: expenses (said with a currency) and everything else as a note. */
    data class VoiceParse(val items: List<ParsedItem>, val note: String)

    /** Typed text: any number counts as the amount. */
    fun parse(input: String): List<ParsedItem> = run(input, requireCurrency = false).items

    /**
     * Spoken text: only amounts said together with a currency word (টাকা, taka, tk, ৳, BDT, dollar,
     * USD, rupee, …) become expenses. The rest is returned as a quick-note text.
     */
    fun parseVoice(input: String): VoiceParse = run(input, requireCurrency = true)

    private fun run(input: String, requireCurrency: Boolean): VoiceParse {
        var s = normalize(input)
        // 1,20,000 -> 120000
        var prev: String
        do { prev = s; s = s.replace(Regex("(\\d),(\\d{2,3})"), "$1$2") } while (s != prev)
        s = s.replace(Regex("(\\d)([\\p{L}\\p{M}৳$€£₹])"), "$1 $2")
            .replace(Regex("([\\p{L}\\p{M}৳$€£₹])(\\d)"), "$1 $2")
            .replace(Regex("(?<!\\d)\\.|\\.(?!\\d)"), " . ")
            .replace(Regex("[,;।!?\\n:/|=+]"), " , ")
            .replace("৳", " ৳ ").replace("$", " $ ").replace("€", " € ").replace("£", " £ ").replace("₹", " ₹ ")
            .replace("-", " ")
        val rawTokens = s.split(Regex("\\s+")).filter { it.isNotBlank() }
        val tokens = rawTokens.map { it.lowercase() }

        val els = ArrayList<El>()
        var i = 0
        var currencyBefore = false
        var codeBefore: String? = null
        while (i < tokens.size) {
            val t = tokens[i]
            when {
                t == "," || t == "." -> { els.add(Sep); currencyBefore = false; i++ }
                t in separatorWords -> { els.add(Sep); currencyBefore = false; i++ }
                isNumberish(t) -> {
                    val r = readNumber(tokens, i)
                    if (r == null) { els.add(Word(rawTokens[i])); i++; continue }
                    val (v, end) = r
                    val next = tokens.getOrNull(end)
                    if (next != null && next in quantityUnits) {
                        // "২ কেজি", "এক প্যাকেট" -> part of the item's name, not the price
                        for (k in i..end) els.add(Word(rawTokens[k]))
                        i = end + 1
                    } else {
                        var j = end
                        var after = false
                        var currency = currencyBefore
                        var code = codeBefore
                        if (next != null && next in currencyWords) {
                            after = next in itemFollows
                            currency = true
                            code = currencyCodes[next]
                            j++
                        }
                        val n2 = tokens.getOrNull(j)
                        if (!after && n2 != null && n2 in itemFollows) { after = true; j++ }
                        els.add(Amount(v, after, currency, rawTokens.subList(i, j).joinToString(" "), code))
                        currencyBefore = false; codeBefore = null
                        i = j
                    }
                }
                t in currencyWords -> {
                    // A currency sign before the number: "৳ 50", "tk 50", "USD 20"
                    currencyBefore = true
                    codeBefore = currencyCodes[t]
                    i++
                }
                t in fillerWords || t in itemFollows -> { els.add(Word(rawTokens[i], filler = true)); i++ }
                else -> { els.add(Word(rawTokens[i])); currencyBefore = false; i++ }
            }
        }

        val drafts = ArrayList<Draft>()
        val buf = ArrayList<Word>()
        val leftover = ArrayList<String>()
        fun names(ws: List<Word>) = ws.filter { !it.filler }.map { it.w }.toMutableList()
        fun spill() { if (buf.isNotEmpty()) { leftover.add(buf.joinToString(" ") { it.w }); buf.clear() } }
        fun flushTo(d: Draft) { d.words = names(buf); buf.clear() }

        for (el in els) {
            when (el) {
                is Word -> buf.add(el)
                is Amount -> {
                    if (requireCurrency && !el.currency) {
                        // A number said without a currency is not an expense — it stays in the note.
                        buf.add(Word(el.raw)); spill(); continue
                    }
                    val last = drafts.lastOrNull()
                    if (last != null && last.words.isEmpty() && names(buf).isNotEmpty()) {
                        flushTo(last)
                    }
                    var ws = names(buf)
                    if (requireCurrency && ws.size > 3) {
                        // A long sentence before the price. The item is what comes after the last verb/filler
                        // ("…কিনলাম মুরগি ৩০০ টাকা" -> মুরগি), else the last two words; the rest is kept as a note.
                        val lastFiller = buf.indexOfLast { it.filler }
                        val cut = if (lastFiller >= 0 && names(buf.subList(lastFiller + 1, buf.size)).isNotEmpty()) lastFiller + 1
                            else (buf.size - 2).coerceAtLeast(0)
                        leftover.add(buf.subList(0, cut).joinToString(" ") { it.w })
                        ws = names(buf.subList(cut, buf.size))
                    }
                    drafts.add(Draft(ws, el.v, el.itemAfter, el.code))
                    buf.clear()
                }
                Sep -> {
                    val last = drafts.lastOrNull()
                    if (last != null && last.words.isEmpty() && names(buf).isNotEmpty()) flushTo(last)
                    else if (requireCurrency && names(buf).size > 3) spill()   // a whole sentence: keep as note
                }
            }
        }
        if (buf.isNotEmpty()) {
            val last = drafts.lastOrNull()
            if (last != null && (last.words.isEmpty() || last.itemAfter) && (!requireCurrency || names(buf).size <= 4)) {
                if (last.words.isEmpty()) flushTo(last) else { last.words.addAll(names(buf)); buf.clear() }
            } else if (requireCurrency) spill()
        }
        val items = drafts.map { d ->
            val name = d.words.joinToString(" ").trim().trim('.', ',', '-')
            ParsedItem(name, d.amount, categorize(name), d.code)
        }
        val note = leftover.map { it.trim().trim(',', '.').trim() }.filter { it.isNotBlank() && it.any { c -> c.isLetterOrDigit() } }.joinToString("\n")
        return VoiceParse(items, note)
    }
}

/** What a spoken/typed currency means when saving: TAKA → BDT (INR if the app is set to INR); none → the app's currency. */
fun resolveCurrency(code: String?): String = when (code) {
    null -> Prefs.currencyCode
    "TAKA" -> if (Prefs.currencyCode == "INR") "INR" else "BDT"
    else -> code
}
