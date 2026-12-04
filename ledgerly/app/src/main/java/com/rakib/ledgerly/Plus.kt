package com.rakib.ledgerly

import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import android.os.Build
import android.service.quicksettings.TileService
import android.speech.tts.TextToSpeech
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.verticalScroll
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.asImageBitmap
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Dialog
import java.io.File
import java.time.LocalDate
import java.time.YearMonth
import java.util.Locale

/* ================================================================ small settings for the extra features */

object PlusPrefs {
    private var sp: SharedPreferences? = null
    var textScale by mutableFloatStateOf(1f); private set
    var voiceReply by mutableStateOf(false); private set
    var seenBadges by mutableStateOf(setOf<String>()); private set
    var dismissed by mutableStateOf(setOf<String>()); private set
    var nisab by mutableStateOf(0.0); private set
    /** The assistant companion's spot, in dp from the bottom-right corner (both ≤ 0). */
    var avatarX = 0f; private set
    var avatarY = 0f; private set

    fun init(ctx: Context) {
        if (sp != null) return
        val p = ctx.applicationContext.getSharedPreferences("plus", Context.MODE_PRIVATE); sp = p
        textScale = p.getFloat("textScale", 1f)
        voiceReply = p.getBoolean("voiceReply", false)
        seenBadges = p.getStringSet("seenBadges", null)?.toSet() ?: emptySet()
        dismissed = p.getStringSet("dismissed", null)?.toSet() ?: emptySet()
        nisab = p.getFloat("nisab", 0f).toDouble()
        avatarX = p.getFloat("avatarX", 0f); avatarY = p.getFloat("avatarY", 0f)
    }
    private fun edit(b: SharedPreferences.Editor.() -> Unit) { sp?.edit()?.apply(b)?.apply() }
    fun updateTextScale(v: Float) { textScale = v; edit { putFloat("textScale", v) } }
    fun updateVoiceReply(v: Boolean) { voiceReply = v; edit { putBoolean("voiceReply", v) } }
    fun markSeen(keys: Set<String>) { seenBadges = seenBadges + keys; edit { putStringSet("seenBadges", seenBadges) } }
    fun dismiss(key: String) { dismissed = dismissed + key; edit { putStringSet("dismissed", dismissed) } }
    fun updateAvatarPos(x: Float, y: Float) { avatarX = x; avatarY = y; edit { putFloat("avatarX", x).putFloat("avatarY", y) } }
    fun updateNisab(v: Double) { nisab = v; edit { putFloat("nisab", v.toFloat()) } }
}

/** Not saved: hidden wallets are shown only until the app is closed. */
object PlusState {
    var showHidden by mutableStateOf(false)
}

/** "≈ $120.50" under a wallet kept in another currency. */
fun foreignLine(w: Wallet, balance: Double): String? {
    if (w.currency.isBlank() || w.currency == Prefs.currencyCode) return null
    val v = Fx.convertLatest(balance, Prefs.currencyCode, w.currency) ?: return null
    return "≈ " + moneyIn(v, w.currency)
}

/* ================================================================ voice reply (text to speech) */

object Speaker {
    private var tts: TextToSpeech? = null
    private var ready = false
    private var queued: String? = null

    fun init(ctx: Context) {
        if (tts != null) return
        tts = TextToSpeech(ctx.applicationContext) { st ->
            ready = st == TextToSpeech.SUCCESS
            if (ready) {
                val bn = Locale("bn", "BD")
                val want = if (Prefs.lang == "bn" && tts?.isLanguageAvailable(bn) ?: -1 >= TextToSpeech.LANG_AVAILABLE) bn
                    else if (Prefs.lang == "bn") Locale("bn", "IN") else Locale.ENGLISH
                runCatching { tts?.language = want }
                queued?.let { speakNow(it) }; queued = null
            }
        }
    }

    private fun speakNow(text: String) { runCatching { tts?.speak(text, TextToSpeech.QUEUE_FLUSH, null, "ledgerly") } }

    /** Reads a saved result aloud when "voice reply" is on ("৳500" becomes "500 টাকা"). */
    fun say(text: String) {
        if (!PlusPrefs.voiceReply || text.isBlank()) return
        val word = if (Prefs.lang == "bn") " টাকা" else " taka"
        val spoken = Regex("[−-]?৳\\s?([\\d০-৯,.]+)").replace(text) { it.groupValues[1] + word }.replace("·", ",").replace("→", if (Prefs.lang == "bn") " থেকে " else " to ")
        if (ready) speakNow(spoken) else queued = spoken
    }
}

/* ================================================================ quick settings tile */

class VoiceTile : TileService() {
    override fun onClick() {
        super.onClick()
        val i = Intent(this, VoiceActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK)
        if (Build.VERSION.SDK_INT >= 34) {
            val pi = android.app.PendingIntent.getActivity(this, 77, i, android.app.PendingIntent.FLAG_IMMUTABLE or android.app.PendingIntent.FLAG_UPDATE_CURRENT)
            startActivityAndCollapse(pi)
        } else {
            @Suppress("DEPRECATION", "StartActivityAndCollapseDeprecated")
            startActivityAndCollapse(i)
        }
    }
}

/* ================================================================ receipt photos */

object Receipts {
    private fun dir(ctx: Context) = File(ctx.filesDir, "receipts").apply { mkdirs() }
    fun file(ctx: Context, id: Long): File = File(dir(ctx), "$id.jpg")
    fun has(ctx: Context, id: Long) = file(ctx, id).exists()
    fun delete(ctx: Context, id: Long) { file(ctx, id).delete() }

    /** Copies a picked photo in, scaled down to keep the app small. */
    fun save(ctx: Context, id: Long, uri: Uri): Boolean = try {
        val opts = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        ctx.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, opts) }
        var sample = 1
        while (maxOf(opts.outWidth, opts.outHeight) / sample > 1800) sample *= 2
        val bmp = ctx.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, BitmapFactory.Options().apply { inSampleSize = sample }) }
        if (bmp == null) false else { file(ctx, id).outputStream().use { bmp.compress(Bitmap.CompressFormat.JPEG, 82, it) }; true }
    } catch (_: Exception) { false }

    fun load(f: File, max: Int): Bitmap? = try {
        val o = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        BitmapFactory.decodeFile(f.path, o)
        var s = 1
        while (maxOf(o.outWidth, o.outHeight) / s > max) s *= 2
        BitmapFactory.decodeFile(f.path, BitmapFactory.Options().apply { inSampleSize = s })
    } catch (_: Exception) { null }
}

/** In the expense editor: add, see or remove the photo of a receipt. [picked]/[removed] are applied on save. */
@Composable
fun ReceiptRow(expenseId: Long, picked: MutableState<Uri?>, removed: MutableState<Boolean>) {
    val ctx = LocalContext.current
    val launcher = rememberLauncherForActivityResult(ActivityResultContracts.PickVisualMedia()) { uri -> if (uri != null) { picked.value = uri; removed.value = false } }
    val existing = remember(expenseId) { Receipts.file(ctx, expenseId) }
    val bmp = remember(picked.value, removed.value) {
        when {
            picked.value != null -> runCatching { ctx.contentResolver.openInputStream(picked.value!!)?.use { BitmapFactory.decodeStream(it, null, BitmapFactory.Options().apply { inSampleSize = 4 }) } }.getOrNull()
            !removed.value && existing.exists() -> Receipts.load(existing, 400)
            else -> null
        }
    }
    var big by remember { mutableStateOf(false) }
    Row(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(14.dp))
            .clickable { if (bmp != null) big = true else { AppLock.external = true; launcher.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly)) } }
            .padding(10.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        if (bmp != null) Image(bmp.asImageBitmap(), null, contentScale = ContentScale.Crop, modifier = Modifier.size(44.dp).clip(RoundedCornerShape(10.dp)))
        else Box(Modifier.size(44.dp).clip(RoundedCornerShape(10.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
            Icon(Icons.Outlined.AddPhotoAlternate, null, tint = P.accent, modifier = Modifier.size(22.dp))
        }
        Spacer(Modifier.width(12.dp))
        Text(if (bmp != null) S.receiptPhoto else S.addReceiptPhoto, style = MaterialTheme.typography.bodyLarge, color = P.text, modifier = Modifier.weight(1f))
        if (bmp != null) Box(Modifier.size(36.dp).clip(CircleShape).clickable { picked.value = null; removed.value = true }, contentAlignment = Alignment.Center) {
            Icon(Icons.Outlined.DeleteOutline, null, tint = P.faint, modifier = Modifier.size(20.dp))
        }
    }
    if (big && bmp != null) Dialog(onDismissRequest = { big = false }) {
        val full = remember { if (picked.value == null && existing.exists()) Receipts.load(existing, 1800) ?: bmp else bmp }
        Image(full.asImageBitmap(), null, contentScale = ContentScale.Fit, modifier = Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).clickable { big = false })
    }
}

/* ================================================================ debt reminder message */

fun shareDebtReminder(ctx: Context, person: String, amount: Double, theyOwe: Boolean, due: String) {
    val dueText = due.takeIf { it.isNotBlank() }?.let { runCatching { dateFull(LocalDate.parse(it)) }.getOrNull() } ?: ""
    val text = if (theyOwe) S.reminderMsg(person, money(amount), dueText) else S.updateMsg(person, money(amount), dueText)
    val send = Intent(Intent.ACTION_SEND).setType("text/plain").putExtra(Intent.EXTRA_TEXT, text)
    AppLock.external = true
    runCatching { ctx.startActivity(Intent.createChooser(send, S.sendReminder).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }
}

/* ================================================================ month-end forecast */

class Forecast(val balance: Double, val monthSpend: Double, val billsLeft: Double, val incomeLeft: Double, val daysLeft: Int)

fun forecast(today: LocalDate): Forecast? {
    val ym = YearMonth.from(today)
    val passed = today.dayOfMonth
    val spent = Money.spentIn(ym)
    if (passed < 3 || spent <= 0) return null
    val left = ym.lengthOfMonth() - passed
    val billsLeft = Money.bills.filter { it.active && !it.income && it.lastPosted != ym.toString() && it.day > passed }.sumOf { it.amount }
    val incomeLeft = Money.bills.filter { it.active && it.income && it.lastPosted != ym.toString() && it.day > passed }.sumOf { it.amount }
    // the everyday pace, without bills that were already posted this month
    val posted = Money.bills.filter { it.active && !it.income && it.lastPosted == ym.toString() }.sumOf { it.amount }
    val pace = maxOf(0.0, spent - posted) / passed
    val more = pace * left
    return Forecast(Money.totalBalance() - more - billsLeft + incomeLeft, spent + more + billsLeft, billsLeft, incomeLeft, left)
}

@Composable
fun ForecastCard(today: LocalDate) {
    val f = forecast(today) ?: return
    Spacer(Modifier.height(10.dp))
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(20.dp)).padding(14.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.size(32.dp).clip(RoundedCornerShape(10.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
                Icon(Icons.Outlined.TrendingUp, null, tint = P.accent, modifier = Modifier.size(18.dp))
            }
            Spacer(Modifier.width(10.dp))
            Column(Modifier.weight(1f)) {
                Text(S.forecastTitle, style = MaterialTheme.typography.titleSmall, color = P.text, fontWeight = FontWeight.SemiBold)
                Text(S.forecastSub(f.daysLeft), style = MaterialTheme.typography.labelMedium, color = P.muted)
            }
        }
        Spacer(Modifier.height(10.dp))
        Row {
            Column(Modifier.weight(1f)) {
                Text(S.forecastBalance, style = MaterialTheme.typography.labelMedium, color = P.muted)
                Text(money(f.balance), style = MaterialTheme.typography.titleMedium, color = if (f.balance < 0) P.danger else P.text, fontWeight = FontWeight.Bold)
            }
            Column(Modifier.weight(1f)) {
                Text(S.forecastSpend, style = MaterialTheme.typography.labelMedium, color = P.muted)
                Text(money(f.monthSpend), style = MaterialTheme.typography.titleMedium, color = P.text, fontWeight = FontWeight.Bold)
            }
        }
        val limit = Money.budgets["all"]
        if (limit != null && limit > 0 && f.monthSpend > limit) {
            Spacer(Modifier.height(6.dp))
            Text(S.forecastOver(money(f.monthSpend - limit)), style = MaterialTheme.typography.bodySmall, color = P.danger)
        }
        if (f.billsLeft > 0 || f.incomeLeft > 0) {
            Spacer(Modifier.height(6.dp))
            Text(listOfNotNull(
                if (f.billsLeft > 0) S.billsComing(money(f.billsLeft)) else null,
                if (f.incomeLeft > 0) S.incomeComing(money(f.incomeLeft)) else null,
            ).joinToString(" · "), style = MaterialTheme.typography.bodySmall, color = P.muted)
        }
    }
}

/* ================================================================ repeating payments → bill suggestions */

class Recurring(val key: String, val item: String, val category: String, val amount: Double, val wallet: String, val day: Int, val months: Int)

fun recurringSuggestions(today: LocalDate): List<Recurring> {
    val from = YearMonth.from(today).minusMonths(3)
    val recent = Store.expenses.filter { YearMonth.from(it.date) >= from && it.item.isNotBlank() }
    val out = ArrayList<Recurring>()
    recent.groupBy { it.item.trim().lowercase() }.forEach { (key, list) ->
        if (key.length < 2 || "rec:$key" in PlusPrefs.dismissed) return@forEach
        val months = list.map { YearMonth.from(it.date) }.distinct()
        if (months.size < 2) return@forEach
        // one per month, similar amounts
        val perMonth = months.map { m -> list.filter { YearMonth.from(it.date) == m } }
        if (perMonth.any { it.size > 2 }) return@forEach
        val amounts = list.map { it.shown }.sorted()
        val mid = amounts[amounts.size / 2]
        if (mid <= 0 || amounts.any { kotlin.math.abs(it - mid) > mid * 0.15 }) return@forEach
        if (Money.bills.any { it.item.trim().lowercase() == key }) return@forEach
        val days = list.map { it.date.dayOfMonth }.sorted()
        out += Recurring(key, list.last().item.trim(), list.last().category, mid, list.last().wallet, days[days.size / 2], months.size)
    }
    return out.sortedByDescending { it.amount }.take(5)
}

@Composable
fun RecurringCard(today: LocalDate, onAdded: (String) -> Unit) {
    val list = recurringSuggestions(today)
    if (list.isEmpty()) return
    Spacer(Modifier.height(10.dp))
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(20.dp)).padding(vertical = 6.dp)) {
        Row(Modifier.padding(horizontal = 14.dp, vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
            Icon(Icons.Outlined.EventRepeat, null, tint = P.accent, modifier = Modifier.size(18.dp))
            Spacer(Modifier.width(8.dp))
            Text(S.recurringTitle, style = MaterialTheme.typography.titleSmall, color = P.text, fontWeight = FontWeight.SemiBold)
        }
        list.forEach { r ->
            Row(Modifier.fillMaxWidth().padding(horizontal = 14.dp, vertical = 8.dp), verticalAlignment = Alignment.CenterVertically) {
                Column(Modifier.weight(1f)) {
                    Text(r.item, style = MaterialTheme.typography.bodyLarge, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    Text(S.recurringSub(money(r.amount), r.months, r.day), style = MaterialTheme.typography.labelMedium, color = P.muted)
                }
                Text(S.add, style = MaterialTheme.typography.labelLarge, color = P.onAccent, modifier = Modifier.clip(RoundedCornerShape(12.dp)).background(P.accent)
                    .clickable {
                        Money.upsertBill(Bill(Money.newId(), r.item, r.amount, r.category, r.wallet.ifBlank { Money.CASH }, r.day, lastPosted = YearMonth.from(today).toString()))
                        PlusPrefs.dismiss("rec:" + r.key); onAdded(r.item)
                    }.padding(horizontal = 12.dp, vertical = 7.dp))
                Spacer(Modifier.width(4.dp))
                Box(Modifier.size(32.dp).clip(CircleShape).clickable { PlusPrefs.dismiss("rec:" + r.key) }, contentAlignment = Alignment.Center) {
                    Icon(Icons.Outlined.Close, null, tint = P.faint, modifier = Modifier.size(16.dp))
                }
            }
        }
    }
}

/* ================================================================ tools grid (Money page + Settings) */

private class Tool(val icon: ImageVector, val label: String, val desc: String, val color: Color, val route: Route)

/** The extra tools as a grid of identical cards: two per row, every card the same height and width. */
@Composable
fun ToolsGrid(a: Actions) {
    val newBadges = Badges.all().count { it.earned && it.key !in PlusPrefs.seenBadges }
    val tools = listOf(
        Tool(Icons.Outlined.AutoAwesome, S.recapTitle, S.toolRecapD, Color(0xFF7C3AED), Route.YearReview),
        Tool(Icons.Outlined.Insights, S.aiMonthTitle, S.toolAiD, Color(0xFFD6336C), Route.AiMonth),
        Tool(Icons.Outlined.AccountBalance, S.loansTitle, S.toolLoansD, Color(0xFF2F6FDE), Route.Loans),
        Tool(Icons.Outlined.PieChart, S.zeroTitle, S.toolZeroD, Color(0xFFE0782A), Route.ZeroBudget),
        Tool(Icons.Outlined.VolunteerActivism, S.zakatTitle, S.toolZakatD, Color(0xFF1E9E61), Route.Zakat),
        Tool(Icons.Outlined.Rule, S.rulesTitle, S.toolRulesD, Color(0xFF0E9AA7), Route.Rules),
        Tool(Icons.Outlined.UploadFile, S.importTitle, S.toolImportD, Color(0xFF5B6BBF), Route.ImportStatement),
        Tool(Icons.Outlined.EmojiEvents, S.badgesTitle, S.toolBadgesD, Color(0xFFB7791F), Route.Badges),
    )
    Column(verticalArrangement = Arrangement.spacedBy(12.dp)) {
        tools.chunked(2).forEach { row ->
            Row(horizontalArrangement = Arrangement.spacedBy(12.dp)) {
                row.forEach { t ->
                    Column(
                        Modifier.weight(1f).height(132.dp).clip(RoundedCornerShape(22.dp))
                            .background(Brush.linearGradient(listOf(t.color.copy(alpha = 0.10f), P.card)))
                            .border(1.dp, t.color.copy(alpha = 0.22f), RoundedCornerShape(22.dp))
                            .clickable { a.go(t.route) }.padding(14.dp),
                    ) {
                        Row(verticalAlignment = Alignment.Top) {
                            Box(Modifier.size(42.dp).clip(RoundedCornerShape(14.dp)).background(t.color), contentAlignment = Alignment.Center) {
                                Icon(t.icon, null, tint = Color.White, modifier = Modifier.size(22.dp))
                            }
                            Spacer(Modifier.weight(1f))
                            if (t.route == Route.Badges && newBadges > 0) Text(digits(newBadges), style = MaterialTheme.typography.labelSmall, color = Color.White, fontWeight = FontWeight.Bold,
                                modifier = Modifier.clip(CircleShape).background(P.danger).padding(horizontal = 7.dp, vertical = 2.dp))
                            else Icon(Icons.Outlined.ArrowOutward, null, tint = t.color.copy(alpha = 0.7f), modifier = Modifier.size(18.dp))
                        }
                        Spacer(Modifier.weight(1f))
                        Text(t.label, style = MaterialTheme.typography.titleSmall, color = P.text, fontWeight = FontWeight.Bold, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Spacer(Modifier.height(2.dp))
                        Text(t.desc, style = MaterialTheme.typography.labelMedium, color = P.muted, maxLines = 2, minLines = 2, overflow = TextOverflow.Ellipsis)
                    }
                }
                if (row.size == 1) Spacer(Modifier.weight(1f))
            }
        }
    }
}

@Composable
fun ToolsScreen(a: Actions) {
    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.toolsTitle, a.back)
        Column(Modifier.verticalScroll(androidx.compose.foundation.rememberScrollState()).padding(16.dp)) { ToolsGrid(a) }
    }
}

/* ================================================================ shared bits for the tool pages */

@Composable
fun PCard(modifier: Modifier = Modifier, content: @Composable ColumnScope.() -> Unit) =
    Column(modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(20.dp)), content = content)

@Composable
fun PField(value: String, onChange: (String) -> Unit, label: String, number: Boolean = false, modifier: Modifier = Modifier.fillMaxWidth().padding(bottom = 10.dp)) {
    androidx.compose.material3.OutlinedTextField(
        value = value,
        onValueChange = { v -> onChange(if (number) ExpenseParser.normalize(v).filter { it.isDigit() || it == '.' } else v) },
        label = { Text(label) }, singleLine = true, colors = fieldColors(),
        keyboardOptions = androidx.compose.foundation.text.KeyboardOptions(keyboardType = if (number) androidx.compose.ui.text.input.KeyboardType.Decimal else androidx.compose.ui.text.input.KeyboardType.Text),
        modifier = modifier,
    )
}

@Composable
fun PChip(label: String, selected: Boolean, onClick: () -> Unit) {
    Text(label, style = MaterialTheme.typography.labelLarge, color = if (selected) P.onAccent else P.text,
        modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(if (selected) P.accent else P.accentSoft).clickable(onClick = onClick).padding(horizontal = 12.dp, vertical = 8.dp))
}

@Composable
fun PButton(label: String, enabled: Boolean = true, onClick: () -> Unit) {
    Box(
        Modifier.fillMaxWidth().height(50.dp).clip(RoundedCornerShape(16.dp)).background(if (enabled) P.accent else P.line)
            .clickable(enabled = enabled, onClick = onClick),
        contentAlignment = Alignment.Center,
    ) { Text(label, style = MaterialTheme.typography.titleSmall, color = if (enabled) P.onAccent else P.muted, fontWeight = FontWeight.SemiBold) }
}

@Composable
fun PLine(title: String, value: String, valueColor: Color = P.text, sub: String? = null) {
    Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 11.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text(title, style = MaterialTheme.typography.bodyLarge, color = P.text)
            if (sub != null) Text(sub, style = MaterialTheme.typography.labelMedium, color = P.muted)
        }
        Text(value, style = MaterialTheme.typography.titleSmall, color = valueColor, fontWeight = FontWeight.SemiBold)
    }
}

/** "Food + Health" for a key like "food+health". */
fun catLabel(key: String): String = if (key == "all") S.allSpending else catSet(key).joinToString(" + ") { S.categoryName(Category.of(it)) }
