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

/** Big amounts (10,000 and up) drop the decimals — they only add noise in weak currencies. */
fun amountText(a: Double): String =
    if (kotlin.math.abs(a) >= 10_000) DecimalFormat("#,##0", DecimalFormatSymbols(Locale.US)).apply { roundingMode = RoundingMode.HALF_UP }.format(a)
    else moneyFormat.format(a)

fun money(a: Double): String = digits(Prefs.currency + amountText(a))

/** Number for an input field (no grouping, no currency, always Latin digits). */
fun plainAmount(a: Double): String = java.math.BigDecimal.valueOf(a).stripTrailingZeros().toPlainString()

private val bnMonths = listOf("জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন", "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর")
private val enMonths = listOf("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December")
private val bnDays = listOf("সোমবার", "মঙ্গলবার", "বুধবার", "বৃহস্পতিবার", "শুক্রবার", "শনিবার", "রবিবার")
private val enDays = listOf("Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday")

private val hiMonths = listOf("जनवरी", "फ़रवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर")
private val hiDays = listOf("सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार", "रविवार")
private val esMonths = listOf("Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre")
private val esDays = listOf("Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo")
private val idMonths = listOf("Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember")
private val idDays = listOf("Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu")

private fun monthsFor(l: String) = when (l) { "bn" -> bnMonths; "hi" -> hiMonths; "es" -> esMonths; "id" -> idMonths; else -> enMonths }
private fun daysFor(l: String) = when (l) { "bn" -> bnDays; "hi" -> hiDays; "es" -> esDays; "id" -> idDays; else -> enDays }
/** Scripts where cutting a word to 3 letters looks broken — they keep the whole name. */
val longNames: Boolean get() = Prefs.lang == "bn" || Prefs.lang == "hi"

fun monthName(m: Int): String = monthsFor(Prefs.lang)[m - 1]
fun monthShort(m: Int): String = if (longNames) monthsFor(Prefs.lang)[m - 1] else monthsFor(Prefs.lang)[m - 1].take(3)
fun dayName(d: DayOfWeek): String = daysFor(Prefs.lang)[d.value - 1]
fun dayShort(d: DayOfWeek): String = when (Prefs.lang) {
    "bn" -> bnDays[d.value - 1].removeSuffix("বার")
    "hi" -> hiDays[d.value - 1].removeSuffix("वार")
    else -> daysFor(Prefs.lang)[d.value - 1].take(3)
}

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

val S: Strings get() = Strings.of(Prefs.lang)

class Strings private constructor(private val lang: String) {
    private val bn = lang == "bn"
    private val en = lang != "bn" && Tr.of(lang).isEmpty()
    private val tr = Tr.of(lang)
    private fun t(b: String, e: String) = when { bn -> b; en -> e; else -> tr[e] ?: e }
    private fun n(x: Int) = if (bn) digits(x) else x.toString()
    /** Template with {0}, {1}: Bangla as written, others looked up by the English template. */
    private fun f(b: String, e: String, vararg a: Any): String {
        var out = t(b, e)
        a.forEachIndexed { i, v -> out = out.replace("{$i}", if (v is Int) n(v) else v.toString()) }
        return out
    }
    /** Counted phrase: English singular for 1, otherwise the plural template. */
    private fun count(c: Int, b: String, one: String, many: String) = if (en && c == 1) one else f(b, many, c)

    companion object {
        private val cache = HashMap<String, Strings>()
        fun of(lang: String): Strings = cache.getOrPut(lang) { Strings(lang) }
    }

    // navigation
    val tabToday = t("আজ", "Today")
    val tabHistory = t("হিসাব", "History")
    val tabReports = t("রিপোর্ট", "Reports")
    val tabAssistant = t("সহকারী", "Assistant")
    val tabSettings = t("সেটিংস", "Settings")

    // today
    val todaySpending = t("আজকের খরচ", "Spent today")
    fun entries(c: Int) = count(c, "{0}টি খরচ", "1 entry", "{0} entries")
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
    fun addedItems(c: Int) = count(c, "{0}টি খরচ যোগ হয়েছে", "1 expense added", "{0} expenses added")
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
    fun weekRange(a: Int, b: Int) = f("{0}–{1} তারিখ", "Days {0}–{1}", a, b)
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
    val suggestions = listOf(
        t("এই মাসে কী কী খরচ হয়েছে?", "What did I spend this month?"),
        t("কোন খাতে সবচেয়ে বেশি খরচ হচ্ছে?", "Where am I spending the most?"),
        t("গত ৭ দিনের খরচের সারাংশ দাও", "Summarize the last 7 days"),
        t("গত মাসের তুলনায় এই মাসে খরচ কেমন?", "How does this month compare to last month?"),
    )
    val clearChat = t("চ্যাট মুছুন", "Clear chat")

    // settings
    val language = t("ভাষা", "Language")
    val appearance = t("থিম", "Appearance")
    val themeSystem = t("ফোনের মতো", "System")
    val themeLight = t("লাইট", "Light")
    val themeDark = t("ডার্ক", "Dark")
    val voice = t("ভয়েস", "Voice")
    val voiceLanguage = t("ভয়েসের ভাষা", "Voice language")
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
    fun exported(c: Int) = f("{0}টি খরচ এক্সপোর্ট হয়েছে", "{0} expenses exported", c)
    fun imported(c: Int) = f("{0}টি নতুন খরচ যোগ হয়েছে", "{0} new expenses imported", c)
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

    // ---------- v2: voice ----------
    val listeningOnline = t("অনলাইন · Google ভয়েস", "Online · Google voice")
    val listeningOffline = t("অফলাইন ভয়েস", "Offline voice")
    val listeningSmart = t("স্মার্ট ভয়েস · Gemini", "Smart voice · Gemini")
    val keepTalking = t("থেমে থেমে বলুন — শেষ হলে \"হয়েছে\" চাপুন", "Take your time — tap Done when finished")
    val done = t("হয়েছে", "Done")
    val nothingHeard = t("কিছু শোনা যায়নি", "Didn't catch anything")
    val micNeeded = t("ভয়েসের জন্য মাইক্রোফোনের অনুমতি দিন", "Allow the microphone to use voice")
    val offlineVoiceMissing = t("অফলাইনে এই ভাষার ভয়েস প্যাক নেই। ইন্টারনেট থাকলে Settings → ভয়েস থেকে অফলাইন ভয়েস ডাউনলোড করুন, অথবা লিখে যোগ করুন।", "No offline voice pack for this language. Download it from Settings → Voice while online, or type instead.")
    val voiceNetworkProblem = t("নেটওয়ার্ক সমস্যা — আবার চেষ্টা করুন বা লিখে যোগ করুন", "Network problem — try again or type it")
    val voiceGeneric = t("ভয়েস চালু করা যায়নি", "Couldn't start voice input")
    val offlineVoice = t("অফলাইন ভয়েস ডাউনলোড", "Download offline voice")
    val offlineVoiceDesc = t("ইন্টারনেট না থাকলেও ভয়েসে খরচ লিখতে, ভয়েসের ভাষার অফলাইন প্যাক নামিয়ে রাখুন।", "Download the offline pack for your voice language to speak expenses without internet.")
    val offlineVoiceStarted = t("ডাউনলোড শুরু হয়েছে — নোটিফিকেশনে অগ্রগতি দেখাবে", "Download started — progress shows in notifications")
    val offlineVoiceManual = t("এই ফোনে সরাসরি ডাউনলোড করা যায় না। Google অ্যাপ → Settings → Voice → Offline speech recognition থেকে বাংলা নামান।", "This phone can't start it from here. Open the Google app → Settings → Voice → Offline speech recognition and download your language.")

    // ---------- v2: charts ----------
    val trend = t("খরচের ধারা", "Spending trend")
    val recentDays = t("সাম্প্রতিক দিনগুলো", "Recent days")
    val dragHint = t("আগের দিন দেখতে ডানে টানুন · দুইবার ট্যাপে দিনটি খুলবে", "Drag right for earlier days · double-tap to open a day")
    val bar = t("বার", "Bar")
    val lineGraph = t("গ্রাফ", "Graph")
    val daysTab = t("দিন", "Days")
    val monthsTab = t("মাস", "Months")
    val highestMonth = t("সবচেয়ে বেশি খরচের মাস", "Highest month")
    val seeAll = t("সব দেখুন", "See all")
    val today = t("আজ", "Today")

    // ---------- v2: account ----------
    val profile = t("প্রোফাইল", "Profile")
    val account = t("অ্যাকাউন্ট", "Account")
    val signInPrompt = t("লগইন করুন", "Sign in")
    val signInPromptDesc = t("লগইন করলে হিসাব ক্লাউডে থাকবে — ফোন হারালেও হারাবে না", "Sign in to keep a cloud copy — safe even if you lose your phone")
    val login = t("লগইন", "Sign in")
    val createAccount = t("অ্যাকাউন্ট তৈরি", "Create account")
    val email = t("ইমেইল", "Email")
    val password = t("পাসওয়ার্ড", "Password")
    val confirmPassword = t("পাসওয়ার্ড আবার লিখুন", "Confirm password")
    val newPassword = t("নতুন পাসওয়ার্ড", "New password")
    val currentPassword = t("বর্তমান পাসওয়ার্ড", "Current password")
    val forgotPassword = t("পাসওয়ার্ড ভুলে গেছেন?", "Forgot password?")
    val passwordRule = t("কমপক্ষে ৮ অক্ষর", "At least 8 characters")
    val passwordsDontMatch = t("দুটো পাসওয়ার্ড মেলেনি", "Passwords don't match")
    val noAccountYet = t("অ্যাকাউন্ট নেই? তৈরি করুন", "No account? Create one")
    val haveAccount = t("অ্যাকাউন্ট আছে? লগইন করুন", "Have an account? Sign in")
    val verifyEmail = t("ইমেইল নিশ্চিত করুন", "Confirm your email")
    val twoStep = t("২-ধাপ যাচাই", "2-step verification")
    val resetPassword = t("পাসওয়ার্ড রিসেট", "Reset password")
    fun codeSentTo(to: String) = f("৬ সংখ্যার কোড পাঠানো হয়েছে: {0}", "We sent a 6-digit code to {0}", to)
    val enterCode = t("কোড লিখুন", "Enter code")
    val resend = t("আবার কোড পাঠান", "Resend code")
    fun resendIn(sec: Int) = f("আবার পাঠানো যাবে {0} সেকেন্ড পরে", "Resend in {0}s", sec)
    val sendCode = t("কোড পাঠান", "Send code")
    val continueBtn = t("চালিয়ে যান", "Continue")
    val back = t("ফিরে যান", "Back")
    val welcome = t("স্বাগতম! হিসাব ক্লাউডে সিঙ্ক হচ্ছে", "Welcome! Syncing your records")
    val verified = t("যাচাইকৃত", "Verified")
    val cloudSync = t("ক্লাউড সিঙ্ক", "Cloud sync")
    val syncNow = t("এখন সিঙ্ক করুন", "Sync now")
    val syncingNow = t("সিঙ্ক হচ্ছে…", "Syncing…")
    fun syncedAt(time: String) = f("শেষ সিঙ্ক: {0}", "Last synced: {0}", time)
    val neverSynced = t("এখনো সিঙ্ক হয়নি", "Not synced yet")
    val security = t("নিরাপত্তা", "Security")
    val twoStepDesc = t("নতুন ফোন থেকে লগইন করলে আপনার ইমেইলে (আর ব্যাকআপ ইমেইলে) কোড যাবে", "Signing in on a new phone needs a code sent to your email (and backup email)")
    val twoStepNeedsMail = t("ইমেইল সার্ভিস চালু হলে এটি ব্যবহার করা যাবে", "Available once the email service is set up")
    val backupEmail = t("ব্যাকআপ ইমেইল", "Backup email")
    val backupEmailDesc = t("২-ধাপ যাচাই ও রিসেট কোড এখানেও যাবে", "2-step and reset codes are also sent here")
    val addBackupEmail = t("ব্যাকআপ ইমেইল যোগ করুন", "Add backup email")
    val remove = t("সরান", "Remove")
    val changePassword = t("পাসওয়ার্ড বদলান", "Change password")
    val signOutOthers = t("অন্য সব ফোন থেকে লগআউট", "Sign out other devices")
    val signedOutOthers = t("অন্য সব ফোন থেকে লগআউট করা হয়েছে", "Other devices were signed out")
    val signOut = t("লগআউট", "Sign out")
    val signOutBody = t("এই ফোনের হিসাব ফোনেই থাকবে। আবার লগইন করলে সিঙ্ক হবে।", "Your records stay on this phone and sync again when you sign in.")
    val deleteAccount = t("অ্যাকাউন্ট মুছুন", "Delete account")
    val deleteAccountBody = t("ক্লাউডের সব ডেটা ও অ্যাকাউন্ট চিরতরে মুছে যাবে। এই ফোনের হিসাব থাকবে। নিশ্চিত করতে পাসওয়ার্ড দিন।", "Your account and cloud copy are deleted forever. Records on this phone stay. Enter your password to confirm.")
    val accountDeleted = t("অ্যাকাউন্ট মুছে ফেলা হয়েছে", "Account deleted")
    val passwordChanged = t("পাসওয়ার্ড বদলানো হয়েছে", "Password changed")
    val saved = t("সেভ হয়েছে", "Saved")
    fun memberSince(d: String) = f("সদস্য: {0} থেকে", "Member since {0}", d)

    fun cloudError(code: String, retryIn: Int): String = when (code) {
        "NO_INTERNET" -> t("ইন্টারনেট সংযোগ নেই", "No internet connection")
        "NO_ACCOUNT" -> t("এই ইমেইলে কোনো অ্যাকাউন্ট নেই — আগে অ্যাকাউন্ট তৈরি করুন", "No account with this email — create one first")
        "ACCOUNT_EXISTS" -> t("এই ইমেইলে আগেই অ্যাকাউন্ট আছে — লগইন করুন", "An account already exists — sign in instead")
        "WRONG_PASSWORD" -> t("পাসওয়ার্ড ভুল", "Wrong password")
        "BAD_EMAIL" -> t("সঠিক ইমেইল লিখুন", "Enter a valid email")
        "WEAK_PASSWORD" -> t("পাসওয়ার্ড কমপক্ষে ৮ অক্ষরের হতে হবে", "Password must be at least 8 characters")
        "WRONG_CODE" -> t("কোড ভুল", "Wrong code")
        "CODE_EXPIRED" -> t("কোডের মেয়াদ শেষ — নতুন কোড নিন", "Code expired — ask for a new one")
        "TOO_MANY_TRIES" -> t("অনেকবার ভুল হয়েছে — নতুন কোড নিন", "Too many wrong tries — ask for a new code")
        "NO_CODE" -> t("নতুন কোড নিন", "Ask for a new code")
        "TOO_SOON" -> f("{0} সেকেন্ড পর আবার চেষ্টা করুন", "Try again in {0}s", retryIn)
        "LOCKED" -> t("অনেকবার ভুল পাসওয়ার্ড — কিছুক্ষণ পর চেষ্টা করুন", "Too many wrong passwords — try again later")
        "SIGNED_OUT" -> t("আবার লগইন করুন", "Please sign in again")
        "SAME_EMAIL" -> t("মূল ইমেইল ছাড়া অন্য একটি ইমেইল দিন", "Use a different email than your main one")
        "MAIL_NOT_CONFIGURED" -> t("ইমেইল সার্ভিস এখনো চালু হয়নি", "The email service isn't set up yet")
        "MAIL_FAILED" -> t("ইমেইল পাঠানো যায়নি — আবার চেষ্টা করুন", "Couldn't send the email — try again")
        "STORAGE_NOT_READY" -> t("ক্লাউড এখনো চালু হয়নি — হিসাব ফোনে নিরাপদে আছে", "Cloud isn't ready yet — your records are safe on this phone")
        else -> t("সার্ভারে সমস্যা হয়েছে, পরে চেষ্টা করুন", "Server problem, please try later")
    }

    // ---------- v2: privacy / app lock ----------
    val privacy = t("প্রাইভেসি", "Privacy")
    val privacyDesc = t("অ্যাপ লক ও স্ক্রিন সুরক্ষা", "App lock and screen protection")
    val appLock = t("অ্যাপ খোলার লক", "App lock")
    val lockNone = t("কোনো লক নেই", "No lock")
    val lockPin = t("PIN (৬ সংখ্যা)", "PIN (6 digits)")
    val lockPassword = t("পাসওয়ার্ড (অক্ষর ও সংখ্যা)", "Password (letters & numbers)")
    val lockBiometric = t("আঙুলের ছাপ / ফেস আনলক", "Fingerprint / Face unlock")
    val lockBiometricDesc = t("ফোনে যেটা চালু আছে — আঙুলের ছাপ বা মুখ — সেটাই কাজ করবে", "Uses whatever your phone has set up — fingerprint or face")
    val biometricUnavailable = t("এই ফোনে আঙুলের ছাপ/ফেস চালু নেই। ফোনের Settings থেকে আগে চালু করুন।", "No fingerprint or face is set up on this phone. Set one up in the phone's Settings first.")
    val setPin = t("৬ সংখ্যার PIN দিন", "Choose a 6-digit PIN")
    val confirmPin = t("PIN আবার দিন", "Enter the PIN again")
    val setLockPassword = t("পাসওয়ার্ড দিন (কমপক্ষে ৬ অক্ষর)", "Choose a password (at least 6 characters)")
    val confirmLockPassword = t("পাসওয়ার্ড আবার দিন", "Enter the password again")
    val pinsDontMatch = t("মেলেনি — আবার চেষ্টা করুন", "Didn't match — try again")
    val lockSet = t("অ্যাপ লক চালু হয়েছে", "App lock is on")
    val lockRemoved = t("অ্যাপ লক বন্ধ করা হয়েছে", "App lock is off")
    val enterPin = t("PIN দিন", "Enter your PIN")
    val enterLockPassword = t("পাসওয়ার্ড দিন", "Enter your password")
    val unlock = t("আনলক", "Unlock")
    val unlockTitle = t("Ledgerly আনলক করুন", "Unlock Ledgerly")
    val wrongPin = t("ভুল হয়েছে", "That's not right")
    fun lockWait(sec: Int) = f("{0} সেকেন্ড পর চেষ্টা করুন", "Try again in {0}s", sec)
    val forgotPin = t("ভুলে গেছেন?", "Forgot it?")
    val forgotLockTitle = t("লক ফেরত আনুন", "Recover app lock")
    val forgotLockSignedIn = t("আপনার অ্যাকাউন্টের ইমেইলে একটি কোড পাঠানো হবে। কোড দিলে লক সরে যাবে, পরে নতুন লক সেট করতে পারবেন।", "We'll email a code to your account. Enter it to remove the lock, then set a new one.")
    val forgotLockNoAccount = t("অ্যাকাউন্ট ছাড়া লক ফেরত আনা যায় না। চাইলে এই ফোনের সব হিসাব মুছে লক সরাতে পারেন।", "Without an account the lock can't be recovered. You can erase this phone's records to remove the lock.")
    val eraseAndUnlock = t("সব মুছে লক সরান", "Erase and remove lock")
    val lockNeedsAccountHint = t("টিপস: অ্যাকাউন্টে লগইন থাকলে PIN ভুলে গেলে ইমেইল দিয়ে ফেরত আনা যায়।", "Tip: when you're signed in, a forgotten PIN can be recovered by email.")
    val verifyCurrentLock = t("আগে বর্তমান লক দিয়ে নিশ্চিত করুন", "Confirm with your current lock first")
    val blockScreenshots = t("স্ক্রিনশট ও রিসেন্ট প্রিভিউ বন্ধ", "Block screenshots & recent-apps preview")
    val blockScreenshotsDesc = t("অন্য কেউ রিসেন্ট অ্যাপে আপনার হিসাব দেখতে পারবে না", "Keeps your numbers hidden in the recent-apps screen")
    val lockAfter = t("৩০ সেকেন্ডের বেশি অ্যাপের বাইরে থাকলে আবার লক হবে", "Locks again after 30 seconds away from the app")

    // ---------- v3 ----------
    val tabNotes = t("নোট", "Notes")
    val quickNotes = t("কুইক নোট", "Quick notes")
    val quickNotesDesc = t("টাকার কথা ছাড়া ভয়েসে যা বলবেন, এখানে জমা হবে", "Anything you say without an amount lands here")
    val noNotes = t("এখনো কোনো নোট নেই", "No notes yet")
    val noNotesHint = t("মাইক চেপে কিছু বলুন — টাকার কথা না বললে সেটা নোট হিসেবে সেভ হবে", "Tap the mic and say something — without a currency it's saved as a note")
    val newNote = t("নতুন নোট", "New note")
    val editNote = t("নোট এডিট", "Edit note")
    val noteHint = t("লিখুন…", "Write something…")
    val pin = t("উপরে রাখুন", "Pin")
    val unpin = t("পিন সরান", "Unpin")
    val toExpense = t("খরচে যোগ", "Add as expense")
    val noteSaved = t("কুইক নোটে সেভ হয়েছে", "Saved to quick notes")
    fun notesCount(c: Int) = count(c, "{0}টি নোট", "1 note", "{0} notes")
    val autoConfirm = t("অটো কনফার্ম", "Auto-confirm")
    val autoConfirmDesc = t("চালু থাকলে টাকার কথা বুঝলেই খরচ নিজে থেকে সেভ হবে। বন্ধ থাকলে আগে দেখিয়ে নিশ্চিত করতে বলবে।", "When on, an amount said with a currency is saved right away. When off, you confirm first.")
    val confirmTitle = t("এগুলো যোগ করবো?", "Add these?")
    val detected = t("যা বুঝেছি", "What I caught")
    val willBeNote = t("নোট হিসেবে সেভ হবে", "Will be saved as a note")
    val addAll = t("যোগ করুন", "Add")
    val currencyHint = t("খরচ হিসেবে নিতে টাকার কথা বলুন — যেমন \"চা ২০ টাকা\"", "Say the currency to log an expense — e.g. \"coffee 3 dollars\"")
    val goodMorning = t("শুভ সকাল", "Good morning")
    val goodAfternoon = t("শুভ দুপুর", "Good afternoon")
    val goodEvening = t("শুভ সন্ধ্যা", "Good evening")
    val goodNight = t("শুভ রাত্রি", "Good night")
    val thisWeek = t("এই সপ্তাহে", "This week")
    val yesterdayLess = t("গতকালের চেয়ে কম", "less than yesterday")
    val yesterdayMore = t("গতকালের চেয়ে বেশি", "more than yesterday")
    val sameAsYesterday = t("গতকালের সমান", "same as yesterday")
    val todayCategories = t("আজকের খাত", "Today by category")
    val noSpendYet = t("আজ এখনো কোনো খরচ নেই — শুরু করতে মাইক চাপুন", "Nothing spent yet today — tap the mic to start")
    val transactions = t("আজকের লেনদেন", "Today's transactions")
    val askAi = t("AI কে জিজ্ঞেস", "Ask AI")
    val tapToSpeak = t("বলতে চাপুন", "Tap to speak")

    // ---------- v3.1 ----------
    val colorTheme = t("অ্যাপের রং", "App colour")
    val colorThemeDesc = t("পুরো অ্যাপ, লোগো ও হোম-স্ক্রিন আইকনের রং বদলাবে", "Changes the whole app, the logo and the home-screen icon")
    fun paletteName(k: String) = when (k) {
        "gold" -> t("গোল্ড", "Gold"); "emerald" -> t("এমেরাল্ড", "Emerald"); "indigo" -> t("ইন্ডিগো", "Indigo")
        "coral" -> t("কোরাল", "Coral"); "plum" -> t("প্লাম", "Plum"); else -> k
    }
    val iconChangeNote = t("হোম-স্ক্রিনের আইকন বদলাতে কয়েক সেকেন্ড লাগতে পারে", "The home-screen icon may take a few seconds to update")
    val others = t("অন্যান্য", "Others")
    val chooseCurrency = t("মুদ্রা বেছে নিন", "Choose currency")
    val searchCurrency = t("দেশ, মুদ্রা বা কোড খুঁজুন", "Search country, currency or code")
    val currencyNote = t("শুধু চিহ্ন বদলায় — টাকার পরিমাণ রূপান্তর হয় না", "Only the symbol changes — amounts aren't converted")
    val noResults = t("কিছু পাওয়া যায়নি", "No results")
    val yesterday = t("গতকাল", "Yesterday")
    val history = t("লেনদেনের ইতিহাস", "Transaction history")
    fun selectedCount(c: Int) = f("{0}টি নির্বাচিত", "{0} selected", c)
    val selectAll = t("সব নির্বাচন", "Select all")
    fun deleteSelectedTitle(c: Int) = f("{0}টি খরচ মুছবেন?", "Delete {0} expenses?", c)
    fun deletedCount(c: Int) = f("{0}টি খরচ মুছে ফেলা হয়েছে", "{0} expenses deleted", c)
    val longPressHint = t("একসাথে কয়েকটি মুছতে চেপে ধরে রাখুন", "Press and hold to select several")

    // ---------- v3.2: Rate Lock ----------
    val rateLock = t("রেট লক", "Rate Lock")
    val rateLockDesc = t("চালু থাকলে প্রতিটি খরচ যেদিন সেভ হয়েছে সেদিনের এক্সচেঞ্জ রেটে রূপান্তর হবে, আর মোট হবে সেগুলোর যোগফল। বন্ধ থাকলে সবকিছু আজকের রেটে রূপান্তর হয়।", "When on, each expense is converted at the exchange rate of the day it was saved, and totals add those up. When off, everything uses today's rate.")
    val conversion = t("মুদ্রা রূপান্তর", "Currency conversion")
    val conversionHistory = t("রূপান্তরের ইতিহাস", "Conversion History")
    val conversionHistoryDesc = t("অন্য মুদ্রায় করা খরচ, লক করা রেট ও রূপান্তরিত অঙ্ক", "Foreign-currency expenses, their locked rates and converted amounts")
    val noConversions = t("অন্য কোনো মুদ্রায় খরচ নেই", "No expenses in other currencies")
    val noConversionsHint = t("ভয়েসে \"৫ ডলার\" বললে বা খরচ যোগ করার সময় মুদ্রা বদলালে এখানে দেখাবে", "Say \"5 dollars\" or change the currency when adding an expense, and it shows here")
    val original = t("আসল", "Original")
    val lockedRate = t("লক করা রেট", "Locked rate")
    val todayRate = t("আজকের রেট", "Today's rate")
    val converted = t("রূপান্তরিত", "Converted")
    val approxRate = t("সেদিনের রেট পাওয়া যায়নি — কাছাকাছি দিনের রেট", "No rate saved that day — nearest day's rate")
    val currencyNoteConvert = t("সব খরচ এই মুদ্রায় রূপান্তর করে দেখানো হবে। আসল অঙ্ক ও মুদ্রা সবসময় সেভ থাকে।", "Everything is shown converted to this currency. Original amounts and currencies are always kept.")
    val ratesNone = t("রেট এখনো পাওয়া যায়নি", "No rates yet")
    fun ratesSource(src: String) = f("রেটের উৎস: {0}", "Rates: {0}", src)
    fun ratesUpdated(at: String) = f("আপডেট: {0}", "Updated {0}", at)
    val ratesOffline = t("অফলাইন — শেষ সেভ করা রেট", "Offline — last saved rates")
    val refreshRates = t("রেট রিফ্রেশ", "Refresh rates")
    val tapToConvert = t("অন্য মুদ্রায় দেখতে চাপুন", "Tap to see in other currencies")

    // ---------- v3.3: drag-the-mic modes, language page, theme toggle ----------
    val tagline = t("বলুন · হিসাব রাখুন · সঞ্চয় করুন", "Speak · Track · Save")
    val dropHint = t("+ এ ছাড়লে শুধু লেনদেন · নোটে ছাড়লে শুধু নোট", "Drop on + for a transaction · on Notes for a note")
    val onlyTransaction = t("শুধু লেনদেন", "Transaction only")
    val onlyNote = t("শুধু নোট", "Note only")
    val noAmountFailed = t("টাকার পরিমাণ বোঝা যায়নি — কিছু সেভ হয়নি", "Couldn't catch an amount — nothing saved")
    val noteModeHint = t("যা বলবেন সবটাই নোটে যাবে", "Everything you say goes into a note")
    val txModeHint = t("শুধু টাকার পরিমাণসহ খরচ সেভ হবে", "Only expenses with an amount are saved")
    val appLanguage = t("অ্যাপের ভাষা", "App language")
    val languagePageDesc = t("মেনু ও মেসেজের ভাষা বেছে নিন। ভয়েসের ভাষা আলাদাভাবে ভয়েস অংশে ঠিক করা যায়।", "Choose the language for menus and messages. Voice language is set separately under Voice.")
    val darkMode = t("ডার্ক মোড", "Dark mode")
    val lightMode = t("লাইট মোড", "Light mode")
    val micDragTip = t("মাইক চেপে ধরে + (শুধু লেনদেন) বা নোটে (শুধু নোট) টেনে নিন", "Hold the mic, then drag it onto + (transaction only) or Notes (note only)")

    // ---------- v3.4: assistant ----------
    val errTimeout = t("জেমিনি উত্তর দিতে বেশি সময় নিচ্ছে — আবার চেষ্টা করুন", "Gemini took too long to answer — please try again")
    val newChat = t("নতুন চ্যাট", "New chat")
    val recentChats = t("সাম্প্রতিক চ্যাট", "Recent chats")
    val noChats = t("এখনো কোনো চ্যাট নেই", "No chats yet")
    val minimize = t("ছোট করুন", "Minimize")
    val attachPhoto = t("ছবি", "Photo")
    val attachFile = t("ফাইল", "File")
    val fileTooBig = t("ফাইলটি অনেক বড় (সর্বোচ্চ ১৫ MB)", "That file is too big (max 15 MB)")
    val fileUnsupported = t("এই ধরনের ফাইল পড়া যায় না — ছবি, PDF বা টেক্সট ফাইল দিন", "This file type can't be read — use an image, PDF or text file")
    val assistantHello = t("টাকার হিসাব নিয়ে কী জানতে চান?", "What would you like to know about your money?")
    val copy = t("কপি", "Copy")
    val copied = t("কপি হয়েছে", "Copied")
    val askAboutFile = t("এই ফাইলটা দেখে বলো", "Take a look at this file")
    val retry = t("আবার চেষ্টা করুন", "Try again")
    val deleteChat = t("এই চ্যাট মুছুন", "Delete this chat")
    val avatarTitle = t("সহকারীর অ্যানিমেটেড অ্যাভাটার", "Animated assistant avatar")
    val avatarDesc = t("AI সহকারীর ভেতরে ছোট্ট একটি সঙ্গী দেখাবে — চোখ পিটপিট করে, ভাবে, উত্তর পেলে খুশি হয়", "Shows a little companion inside the assistant — it blinks, thinks and cheers when an answer arrives")
    val speakToType = t("বলে লিখুন", "Speak to type")

    // ---------- v4: money planner ----------
    val active = t("চালু", "Active")
    val addCategoryBudget = t("+ ক্যাটাগরির বাজেট যোগ করুন", "+ Add a category budget")
    val addIncome = t("আয় যোগ", "Add income")
    val addToGoal = t("এখন জমা করুন", "Add savings now")
    val addWallet = t("ওয়ালেট যোগ", "Add wallet")
    val aiReview = t("AI সাপ্তাহিক পর্যালোচনা", "AI weekly review")
    val aiReviewDesc = t("কোথায় বেশি খরচ হলো, কোথায় কমানো যায়", "Where the money went and how to spend less")
    val aiReviewGet = t("এই সপ্তাহের পর্যালোচনা দেখুন", "Get this week's review")
    val aiReviewNeedsKey = t("এর জন্য সেটিংসে Gemini API কি যোগ করুন।", "Add a Gemini API key in Settings to use this.")
    val allExpenses = t("সব খরচ", "All expenses")
    val allSpending = t("সব খরচ মিলিয়ে", "All spending")
    val allTime = t("সব সময়", "All time")
    val autoAdded = t("নিজে থেকে যোগ হয়েছে (মাসিক)", "Added automatically (monthly)")
    val billAlerts = t("বিল ও দেনা-পাওনার রিমাইন্ডার", "Bill & debt reminders")
    val billAlertsDesc = t("বিলের আগের দিন আর পাওনা/দেনার তারিখে জানাবে", "A note the day before a bill, and on a debt's due date")
    val billAutoNote = t("দিন এলে খরচটা নিজে থেকে যোগ হয়ে যাবে।", "On its day it is added by itself.")
    val billExpense = t("খরচ", "Expense")
    val billIncome = t("আয়", "Income")
    val billName = t("নাম", "Name")
    val billNameHint = t("যেমন বাসা ভাড়া", "e.g. Rent")
    val bills = t("মাসিক বিল ও আয়", "Monthly bills & income")
    val billsEmpty = t("ভাড়া, ইন্টারনেট, বেতন — প্রতি মাসে নিজে যোগ হবে", "Rent, internet, salary — added by itself every month")
    val billsTomorrow = t("কাল বিল দেওয়ার দিন", "Bills due tomorrow")
    val budgetAlertNote = t("৮০% আর ১০০% হলে জানাবে।", "You'll get a note at 80% and 100%.")
    val budgetAlertsDesc = t("বাজেটের ৮০% বা পুরোটা খরচ হলে জানাবে", "Tells you when 80% or all of a budget is spent")
    val budgetAlertsTitle = t("বাজেট সতর্কতা", "Budget alerts")
    val budgetEmpty = t("মাসে কত খরচ করবেন ঠিক করুন — বাকিটা অ্যাপ দেখাবে", "Set how much to spend each month — the app shows what's left")
    val budgetFor = t("কিসের বাজেট", "Budget for")
    val dailyReminder = t("রোজকার রিমাইন্ডার", "Daily reminder")
    val dailyReminderDesc = t("আজ কিছু লেখা না হলে নির্দিষ্ট সময়ে মনে করিয়ে দেবে", "If nothing is logged today, a reminder at your chosen time")
    val dayOfMonth = t("মাসের কত তারিখ (১–৩১)", "Day of the month (1–31)")
    val debts = t("দেনা-পাওনা", "Lent & borrowed")
    val debtsDueToday = t("আজ দেনা-পাওনার দিন", "Debts due today")
    val debtsEmpty = t("কাকে ধার দিলেন বা কার কাছে ধার নিলেন লিখে রাখুন", "Note who you lent to or borrowed from")
    val dueDate = t("তারিখ (ঐচ্ছিক, YYYY-MM-DD)", "Due date (optional, YYYY-MM-DD)")
    val dueOn = t("তারিখ", "due")
    val edit = t("বদলান", "Edit")
    val editWallet = t("ওয়ালেট বদলান", "Edit wallet")
    val exportPdf = t("PDF রিপোর্ট সেভ করুন", "Save PDF report")
    val fromGallery = t("গ্যালারি থেকে", "From gallery")
    val goalBy = t("কবের মধ্যে (ঐচ্ছিক, YYYY-MM)", "By when (optional, YYYY-MM)")
    val goalName = t("লক্ষ্যের নাম", "Goal name")
    val goalNameHint = t("যেমন নতুন ফোন", "e.g. New phone")
    val goals = t("সঞ্চয়ের লক্ষ্য", "Savings goals")
    val goalsEmpty = t("যেমন “নতুন ফোন ৳৩০,০০০” — কত জমল দেখাবে", "e.g. “New phone 30,000” — see how close you are")
    val iOwe = t("আমি দেব", "I owe")
    val income = t("আয়", "Income")
    val incomeAdded = t("আয় যোগ হয়েছে", "Income added")
    val incomeFrom = t("কোথা থেকে", "Source")
    val incomeFromHint = t("যেমন বেতন", "e.g. Salary")
    val incomeThisMonth = t("এ মাসের আয়", "Income this month")
    val last30Days = t("গত ৩০ দিন", "Last 30 days")
    val limitPerMonth = t("মাসিক সীমা", "Monthly limit")
    val markSettled = t("পরিশোধ হয়েছে", "Mark as settled")
    val moneyTile = t("টাকা", "Money")
    val moneyTitle = t("টাকার হিসাব", "Money planner")
    val monthReport = t("মাসিক রিপোর্ট", "Monthly report")
    val monthlyBudget = t("মাসিক বাজেট", "Monthly budget")
    val newBill = t("নতুন মাসিক বিল", "New monthly bill")
    val newDebt = t("নতুন দেনা-পাওনা", "New loan")
    val newGoal = t("নতুন লক্ষ্য", "New goal")
    val next = t("পরের", "next")
    val notifChannel = t("রিমাইন্ডার ও সতর্কতা", "Reminders & alerts")
    val openingBalance = t("শুরুর ব্যালেন্স", "Opening balance")
    val pdfSaved = t("PDF সেভ হয়েছে", "PDF saved")
    val person = t("কার সাথে", "Person")
    val readingReceipt = t("রসিদ পড়ছে…", "Reading the receipt…")
    val reminderAt = t("রিমাইন্ডারের সময়", "Reminder time")
    val reminderText = t("আজকের খরচগুলো এখনই বলে দিন — এক মিনিটও লাগবে না", "Say today's spending now — it takes less than a minute")
    val reminderTitle = t("আজকের হিসাব লিখেছেন?", "Logged today's spending?")
    val reminders = t("রিমাইন্ডার ও উইজেট", "Reminders & widget")
    val salary = t("বেতন", "Salary")
    val savedSoFar = t("এ পর্যন্ত জমেছে", "Saved so far")
    val savedThisMonth = t("জমল", "Saved")
    val scanNeedsKey = t("রসিদ পড়তে সেটিংসে Gemini API কি লাগবে", "Reading receipts needs a Gemini API key in Settings")
    val scanNothing = t("রসিদে কোনো খরচ পড়া যায়নি", "Couldn't read any expense on the receipt")
    val scanReceipt = t("রসিদ স্ক্যান করুন", "Scan a receipt")
    val scanReceiptDesc = t("ছবি থেকে সব আইটেম আর দাম নিজে বসে যাবে", "Items and prices are filled in from the photo")
    val search = t("খুঁজুন", "Search")
    val searchHint = t("নাম, নোট বা টাকার পরিমাণ", "Name, note or amount")
    val spentThisMonth = t("খরচ", "Spent")
    val takePhoto = t("ছবি তুলুন", "Take a photo")
    val targetAmount = t("লক্ষ্য (টাকা)", "Target amount")
    val theyOweMe = t("আমি পাব", "They owe me")
    val toWallet = t("কোন ওয়ালেটে", "To wallet")
    val totalBalance = t("মোট ব্যালেন্স", "Total balance")
    val walletBank = t("ব্যাংক", "Bank")
    val walletCard = t("কার্ড", "Card")
    val walletCash = t("ক্যাশ", "Cash")
    val walletLabel = t("ওয়ালেট", "Wallet")
    val walletMobile = t("মোবাইল ব্যাংকিং", "Mobile banking")
    val walletName = t("ওয়ালেটের নাম", "Wallet name")
    val wallets = t("ওয়ালেট", "Wallets")
    val widgetTip = t("হোম স্ক্রিনে চেপে ধরে Widgets থেকে Ledgerly উইজেট যোগ করুন — অ্যাপ না খুলেই ভয়েসে খরচ যোগ করা যাবে", "Long-press your home screen → Widgets → Ledgerly to add expenses by voice without opening the app")
    val budgetTitle = t("বাজেট সতর্কতা", "Budget alert")
    fun billsPosted(names: String) = f("মাসিক যোগ হয়েছে: {0}", "Added this month: {0}", names)
    fun budgetLeftOf(left: String, limit: String) = f("{0} বাকি, বাজেট {1}", "{0} left of {1}", left, limit)
    fun budgetNear(name: String, left: String) = f("{0}: বাজেটের ৮০% খরচ হয়ে গেছে, বাকি {1}", "{0}: 80% of the budget is spent, {1} left", name, left)
    fun budgetOver(name: String, over: String) = f("{0}: বাজেট ছাড়িয়ে গেছে, {1} বেশি", "{0}: over budget by {1}", name, over)
    fun everyMonthOn(day: Int) = f("প্রতি মাসের {0} তারিখ", "Every month on the {0}", day)
    fun leftAmount(x: String) = f("{0} বাকি", "{0} left", x)
    fun overBy(x: String) = f("{0} বেশি খরচ", "{0} over", x)
    fun perMonth(x: String) = f("মাসে {0} রাখতে হবে", "save {0} a month", x)
    fun resultsCount(n: Int) = f("{0}টি পাওয়া গেছে", "{0} found", n)

    // ---------- v4.1: offline voice ----------
    val offlineChecking = t("দেখছি অফলাইন ভয়েস আগে থেকে আছে কিনা…", "Checking whether offline voice is already installed…")
    val offlineInstalled = t("অফলাইন ভয়েস আগে থেকেই আছে", "Offline voice is already installed")
    val offlineDownloading = t("ডাউনলোড হচ্ছে", "Downloading")
    val offlineScheduled = t("ডাউনলোডের লাইনে আছে", "Download queued")
    val offlineScheduledDesc = t("ফোন Wi-Fi-তে থাকলে বা ফাঁকা থাকলে নামবে — অগ্রগতি নোটিফিকেশনে দেখা যাবে", "It downloads when the phone is on Wi-Fi or idle — progress shows in notifications")
    val offlineDone = t("ডাউনলোড শেষ", "Download complete")
    val offlineReadyDesc = t("এখন ইন্টারনেট ছাড়াও ভয়েসে খরচ বলা যাবে", "You can now speak expenses without internet")
    val offlineUnsupported = t("এই ফোনের ভয়েস সার্ভিস এখান থেকে অফলাইন ভাষা নামাতে দেয় না", "This phone's voice service can't download offline languages from here")
    val offlineFailed = t("ডাউনলোড হয়নি", "Download failed")
    val openVoiceSettings = t("ভয়েস সেটিংস খুলুন", "Open voice settings")
    fun offlineFor(name: String) = f("ভাষা: {0}", "Language: {0}", name)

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
