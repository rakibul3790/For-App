package com.rakib.ledgerly

import java.math.RoundingMode
import java.text.DecimalFormat
import java.text.DecimalFormatSymbols
import java.time.DayOfWeek
import java.time.LocalDate
import java.time.LocalTime
import java.time.YearMonth
import java.util.Locale

/* ---------------------------------------------------------------- formatting */

val isBn: Boolean get() = Prefs.lang == "bn"

private const val BN_DIGITS = "০১২৩৪৫৬৭৮৯"

/** Shows digits in Bangla script when the app language is Bangla. */
fun digits(s: String): String =
    if (!isBn) s else buildString(s.length) { for (c in s) append(if (c in '0'..'9') BN_DIGITS[c - '0'] else c) }

fun digits(n: Int): String = digits(n.toString())

private val moneyFormat: DecimalFormat
    get() = DecimalFormat("#,##0.##", DecimalFormatSymbols(Locale.US)).apply { roundingMode = RoundingMode.HALF_UP }

fun money(a: Double): String = digits(Prefs.currency + moneyFormat.format(a))

/** Number for an input field (no grouping, no currency, always Latin digits). */
fun plainAmount(a: Double): String = java.math.BigDecimal.valueOf(a).stripTrailingZeros().toPlainString()

private val bnMonths = listOf("জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর")
private val enMonths = listOf("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December")
private val bnDays = listOf("সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার", "রবিবার")
private val enDays = listOf("Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday")

fun monthName(m: Int): String = if (isBn) bnMonths[m - 1] else enMonths[m - 1]
fun monthShort(m: Int): String = if (isBn) bnMonths[m - 1] else enMonths[m - 1].take(3)
fun dayName(d: DayOfWeek): String = if (isBn) bnDays[d.value - 1] else enDays[d.value - 1]
fun dayShort(d: DayOfWeek): String = if (isBn) bnDays[d.value - 1].removeSuffix("বার") else enDays[d.value - 1].take(3)

fun monthTitle(ym: YearMonth): String = monthName(ym.monthValue) + " " + digits(ym.year)
fun dateLong(d: LocalDate): String = dayName(d.dayOfWeek) + ", " + digits(d.dayOfMonth) + " " + monthName(d.monthValue) + " " + digits(d.year)
fun dateMedium(d: LocalDate): String = digits(d.dayOfMonth) + " " + monthName(d.monthValue) + " " + digits(d.year)
fun dateShort(d: LocalDate): String = digits(d.dayOfMonth) + " " + monthShort(d.monthValue)

fun clock(t: LocalTime): String {
    val h12 = if (t.hour % 12 == 0) 12 else t.hour % 12
    val mm = String.format(Locale.US, "%02d", t.minute)
    return if (isBn) {
        val part = when (t.hour) { in 4..11 -> "সকাল"; in 12..15 -> "দুপুর"; in 16..17 -> "বিকাল"; in 18..19 -> "সন্ধ্যা"; else -> "রাত" }
        "$part ${digits("$h12:$mm")}"
    } else "$h12:$mm ${if (t.hour < 12) "AM" else "PM"}"
}

/* ---------------------------------------------------------------- strings */

val S: Strings get() = if (isBn) Strings.BN else Strings.EN

class Strings private constructor(private val bn: Boolean) {
    private fun t(b: String, e: String) = if (bn) b else e
    private fun n(x: Int) = if (bn) digits(x) else x.toString()

    companion object {
        val BN = Strings(true)
        val EN = Strings(false)
    }

    // navigation
    val tabToday = t("আজ", "Today")
    val tabHistory = t("হিসাব", "History")
    val tabReports = t("রিপোর্ট", "Reports")
    val tabAssistant = t("সহকারী", "Assistant")
    val tabSettings = t("সেটিংস", "Settings")

    // today
    val todaySpending = t("আজকের খরচ", "Spent today")
    fun entries(c: Int) = if (bn) "${n(c)}টি খরচ" else if (c == 1) "1 entry" else "$c entries"
    val thisMonth = t("এই মাসে", "This month")
    val noEntriesToday = t("আজ এখনো কোনো খরচ নেই", "No expenses yet today")
    val noEntriesHint = t("মাইক চেপে বলুন, যেমন \"মুরগি ৩০০ টাকা\"\nঅথবা নিচে লিখে যোগ করুন", "Tap the mic and say something like \"lunch 120\"\nor type it below")
    val typeHint = t("লিখুন: চিপস ৫০", "Type: coffee 80")
    val add = t("যোগ করুন", "Add")
    val addExpense = t("খরচ যোগ করুন", "Add expense")
    val editExpense = t("খরচ এডিট", "Edit expense")
    val item = t("কী বাবদ", "What for")
    val itemHint = t("যেমন: মুরগি", "e.g. Groceries")
    val amount = t("টাকার পরিমাণ", "Amount")
    val category = t("ক্যাটাগরি", "Category")
    val date = t("তারিখ", "Date")
    val time = t("সময়", "Time")
    val note = t("নোট (ঐচ্ছিক)", "Note (optional)")
    val save = t("সেভ করুন", "Save")
    val cancel = t("বাতিল", "Cancel")
    val delete = t("মুছে ফেলুন", "Delete")
    val deleteConfirmTitle = t("খরচটি মুছবেন?", "Delete this expense?")
    val deleteConfirmBody = t("এটি আর ফেরত আনা যাবে না।", "This can't be undone.")
    val undo = t("ফেরত", "Undo")
    val deleted = t("মুছে ফেলা হয়েছে", "Deleted")
    val ok = t("ঠিক আছে", "OK")
    val untitled = t("খরচ", "Expense")
    val amountRequired = t("টাকার পরিমাণ লিখুন", "Enter an amount")
    fun addedItems(c: Int) = if (bn) "${n(c)}টি খরচ যোগ হয়েছে" else if (c == 1) "1 expense added" else "$c expenses added"
    val couldNotUnderstand = t("টাকার পরিমাণ বুঝতে পারিনি — নিজে ঠিক করে দিন", "Couldn't find an amount — please check it")

    // voice
    val listening = t("শুনছি…", "Listening…")
    val listeningHint = t("খরচগুলো বলুন, শেষ হলে থামান", "Say your expenses, then tap stop")
    val understanding = t("বুঝে নিচ্ছি…", "Understanding…")
    val stop = t("থামান", "Stop")
    val voiceUnavailable = t("এই ফোনে ভয়েস টাইপিং নেই। Google অ্যাপ ইনস্টল/আপডেট করুন।", "Voice typing isn't available. Install or update the Google app.")
    val micPermission = t("স্মার্ট ভয়েসের জন্য মাইক্রোফোনের অনুমতি লাগবে", "Smart voice needs microphone permission")
    val smartFailedFallback = t("স্মার্ট ভয়েস কাজ করেনি, সাধারণ ভয়েস চালু হচ্ছে", "Smart voice failed, switching to standard voice")
    val voicePrompt = t("খরচ বলুন — যেমন \"মুরগি ৩০০ টাকা\"", "Say an expense — e.g. \"lunch 120\"")
    val heard = t("শোনা গেছে", "Heard")

    // history
    val year = t("বছর", "Year")
    val yearTotal = t("বছরের মোট", "Year total")
    val monthTotal = t("মাসের মোট", "Month total")
    val dailyAverage = t("দৈনিক গড়", "Daily average")
    val noData = t("কোনো খরচ নেই", "No expenses")
    val weeks = t("সপ্তাহভিত্তিক", "By week")
    val byCategory = t("খাতভিত্তিক খরচ", "By category")
    val days = t("দিনভিত্তিক", "By day")
    val dayTotal = t("দিনের মোট", "Day total")
    val entriesLabel = t("খরচের সংখ্যা", "Entries")
    fun weekRange(a: Int, b: Int) = if (bn) "${n(a)}–${n(b)} তারিখ" else "Days $a–$b"
    val running = t("চলছে", "In progress")

    // reports
    val month = t("মাস", "Month")
    val highestDay = t("সবচেয়ে বেশি খরচের দিন", "Highest day")
    val topCategory = t("সবচেয়ে বেশি খাত", "Top category")
    val vsLast = t("আগের তুলনায়", "vs previous")
    val dailySpending = t("প্রতিদিনের খরচ", "Daily spending")
    val monthlySpending = t("প্রতি মাসের খরচ", "Monthly spending")
    val monthlyAverage = t("মাসিক গড়", "Monthly average")

    // assistant
    val assistantTitle = t("AI সহকারী", "AI Assistant")
    val assistantIntro = t("আপনার খরচ নিয়ে যেকোনো প্রশ্ন করুন। উত্তর দেবে Gemini, আপনার সেভ করা হিসাব দেখে।", "Ask anything about your spending. Gemini answers using your saved records.")
    val askHint = t("প্রশ্ন লিখুন…", "Ask a question…")
    val thinking = t("ভাবছে…", "Thinking…")
    val suggestions = if (bn) listOf("এই মাসে কী কী খরচ হয়েছে?", "কোন খাতে সবচেয়ে বেশি খরচ হচ্ছে?", "গত ৭ দিনের খরচের সারাংশ দাও", "গত মাসের তুলনায় এই মাসে খরচ কেমন?")
        else listOf("What did I spend this month?", "Where am I spending the most?", "Summarize the last 7 days", "How does this month compare to last month?")
    val clearChat = t("চ্যাট মুছুন", "Clear chat")

    // settings
    val language = t("ভাষা", "Language")
    val appearance = t("থিম", "Appearance")
    val themeSystem = t("ফোনের মতো", "System")
    val themeLight = t("লাইট", "Light")
    val themeDark = t("ডার্ক", "Dark")
    val voice = t("ভয়েস", "Voice")
    val voiceLanguage = t("ভয়েসের ভাষা (সাধারণ ভয়েস)", "Voice language (standard voice)")
    val voiceAuto = t("বাংলা + English (অটো)", "Bangla + English (auto)")
    val smartVoice = t("স্মার্ট ভয়েস (Gemini)", "Smart voice (Gemini)")
    val smartVoiceDesc = t("যেকোনো ভাষা বা মিশিয়ে বলা কথা বোঝে। চালু না থাকলে ফোনের ফ্রি ভয়েস ব্যবহার হয়।", "Understands any language, even mixed. When off, the phone's free voice is used.")
    val smartVoiceNeedsKey = t("API key যোগ করলে স্মার্ট ভয়েস ও AI সহকারী চালু হবে। key ছাড়াও অ্যাপের সব কাজ চলে।", "Add an API key to unlock smart voice and the AI assistant. Everything else works without it.")
    val aiSection = t("Gemini API key", "Gemini API key")
    val keyNotSet = t("যোগ করা হয়নি", "Not added")
    val keySet = t("যোগ করা আছে", "Added")
    val addKey = t("key যোগ করুন", "Add key")
    val changeKey = t("key বদলান", "Change key")
    val removeKey = t("key সরান", "Remove key")
    val getFreeKey = t("ফ্রি key নিন (Google AI Studio)", "Get a free key (Google AI Studio)")
    val keyDialogBody = t("Google AI Studio থেকে ফ্রি API key তৈরি করে এখানে পেস্ট করুন। key শুধু এই ফোনে এনক্রিপ্ট করে রাখা হয়।", "Create a free API key in Google AI Studio and paste it here. It's stored encrypted on this phone only.")
    val checking = t("যাচাই হচ্ছে…", "Checking…")
    val keyWorks = t("key কাজ করছে ✓", "Key works ✓")
    val currency = t("মুদ্রার চিহ্ন", "Currency symbol")
    val data = t("ডেটা", "Data")
    val exportCsv = t("ব্যাকআপ নিন (CSV)", "Export backup (CSV)")
    val importCsv = t("ব্যাকআপ থেকে ফেরত আনুন", "Import backup")
    fun exported(c: Int) = if (bn) "${n(c)}টি খরচ এক্সপোর্ট হয়েছে" else "$c expenses exported"
    fun imported(c: Int) = if (bn) "${n(c)}টি নতুন খরচ যোগ হয়েছে" else "$c new expenses imported"
    val failed = t("কাজটি হয়নি", "Something went wrong")
    val deleteAll = t("সব ডেটা মুছুন", "Delete all data")
    val deleteAllBody = t("সব খরচ চিরতরে মুছে যাবে। আগে ব্যাকআপ নিয়ে রাখুন।", "All expenses will be permanently deleted. Export a backup first.")
    val about = t("অ্যাপ সম্পর্কে", "About")
    val aboutBody = t("সব হিসাব শুধু আপনার ফোনে থাকে। API key দিলে কেবল স্মার্ট ভয়েস ও সহকারীর সময় ডেটা Gemini-তে যায়।", "All records stay on your phone. With an API key, data is sent to Gemini only for smart voice and the assistant.")
    val version = t("সংস্করণ", "Version")
    val totalEntries = t("মোট খরচের এন্ট্রি", "Total entries")

    // errors
    val errNoInternet = t("ইন্টারনেট সংযোগ নেই", "No internet connection")
    val errBadKey = t("API key সঠিক নয়", "The API key isn't valid")
    val errQuota = t("ফ্রি সীমা আপাতত শেষ, কিছুক্ষণ পর আবার চেষ্টা করুন", "Free limit reached for now, try again shortly")
    val errGeneric = t("Gemini থেকে উত্তর পাওয়া যায়নি", "Couldn't get a response from Gemini")

    fun categoryName(c: Category): String = when (c) {
        Category.GROCERY -> t("বাজার-সদাই", "Groceries")
        Category.FOOD -> t("খাবার ও নাস্তা", "Food & snacks")
        Category.TRANSPORT -> t("যাতায়াত", "Transport")
        Category.BILLS -> t("বিল ও ভাড়া", "Bills & rent")
        Category.MOBILE -> t("মোবাইল ও ইন্টারনেট", "Mobile & data")
        Category.HEALTH -> t("স্বাস্থ্য ও ওষুধ", "Health")
        Category.SHOPPING -> t("কেনাকাটা", "Shopping")
        Category.EDUCATION -> t("পড়াশোনা", "Education")
        Category.HOME -> t("ঘরের জিনিস", "Home")
        Category.ENTERTAINMENT -> t("বিনোদন ও ভ্রমণ", "Entertainment")
        Category.GIFTS -> t("উপহার ও দান", "Gifts & giving")
        Category.OTHER -> t("অন্যান্য", "Other")
    }
}
