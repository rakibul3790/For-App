package com.rakib.ledgerly

import android.Manifest
import android.content.Context
import android.graphics.Bitmap
import android.graphics.BitmapFactory
import android.net.Uri
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.PickVisualMediaRequest
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.Checkbox
import androidx.compose.material3.CheckboxDefaults
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.io.ByteArrayOutputStream
import java.time.Instant
import java.time.LocalDate
import java.time.LocalTime
import java.time.ZoneId
import kotlin.math.abs

private val WGreen = Color(0xFF1E9E61)

private fun clockOf(t: Long): String { val d = Instant.ofEpochMilli(t).atZone(ZoneId.systemDefault()); return dateShort(d.toLocalDate()) + " · " + digits("%02d:%02d".format(d.hour, d.minute)) }

private fun inbound(t: MfsType) = t == MfsType.RECEIVED || t == MfsType.CASH_IN || t == MfsType.ADD_MONEY || t == MfsType.BANK_CREDIT

/* ================================================================ quick scan: money messages already in the phone */

@Composable
fun QuickScanSheet(w: Wallet, a: Actions, onDone: () -> Unit) {
    val ctx = LocalContext.current
    val scope = rememberCoroutineScope()
    var allowed by remember { mutableStateOf(AutoDetect.readSmsOn(ctx)) }
    var loading by remember { mutableStateOf(false) }
    var found by remember { mutableStateOf<List<AutoDetect.Found>?>(null) }
    val picked = remember { mutableStateMapOf<String, Boolean>() }
    val ask = rememberLauncherForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) { allowed = AutoDetect.readSmsOn(ctx) }

    fun load() {
        loading = true
        scope.launch {
            val list = withContext(Dispatchers.IO) { AutoDetect.scanFor(ctx, w) }
            found = list; picked.clear(); list.forEach { picked[it.ref] = !it.already }
            loading = false
        }
    }
    LaunchedEffect(allowed) { if (allowed && found == null) load() }

    AppSheet(onDismiss = onDone) { ctl ->
        Column(Modifier.fillMaxWidth().padding(horizontal = 20.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.size(40.dp).clip(RoundedCornerShape(12.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
                    Icon(Icons.Outlined.ManageSearch, null, tint = P.accent, modifier = Modifier.size(22.dp))
                }
                Spacer(Modifier.width(12.dp))
                Column(Modifier.weight(1f)) {
                    Text(S.quickScan, style = MaterialTheme.typography.titleLarge, color = P.text, fontWeight = FontWeight.Bold)
                    Text(S.quickScanSub(Money.walletName(w.id)), style = MaterialTheme.typography.bodySmall, color = P.muted)
                }
            }
            Spacer(Modifier.height(14.dp))
            when {
                !allowed -> {
                    Text(S.permSmsDesc, style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.padding(bottom = 12.dp))
                    PButton(S.allow) { AppLock.external = true; ask.launch(arrayOf(Manifest.permission.READ_SMS, Manifest.permission.RECEIVE_SMS)) }
                }
                loading || found == null -> Box(Modifier.fillMaxWidth().height(160.dp), contentAlignment = Alignment.Center) { CircularProgressIndicator(color = P.accent) }
                found!!.isEmpty() -> {
                    Text(if (Money.providerOf(w).isBlank() && w.senders.isBlank()) S.scanNeedsLink else S.scanNone, style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.padding(vertical = 20.dp))
                }
                else -> {
                    val list = found!!
                    // the newest message that states a balance: offer it as the wallet's real balance
                    list.firstOrNull { it.t.balance != null }?.let { f ->
                        Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(Brush.linearGradient(listOf(P.hero, P.heroEnd))).padding(16.dp)) {
                            Text(S.balanceFromMsg, style = MaterialTheme.typography.labelLarge, color = P.heroMuted)
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                Column(Modifier.weight(1f)) {
                                    Text(money(f.t.balance!!), style = MaterialTheme.typography.headlineSmall, color = P.heroText, fontWeight = FontWeight.Bold)
                                    Text(clockOf(f.time) + " · " + S.nowInApp(money(Money.balance(w.id))), style = MaterialTheme.typography.labelMedium, color = P.heroMuted)
                                }
                                Text(S.useIt, style = MaterialTheme.typography.labelLarge, color = P.hero, fontWeight = FontWeight.Bold,
                                    modifier = Modifier.clip(RoundedCornerShape(12.dp)).background(Color.White).clickable {
                                        Money.setBalance(w.id, f.t.balance!!, S.balanceFromSms, "sms"); a.toast(S.balanceSet(money(f.t.balance!!)))
                                    }.padding(horizontal = 14.dp, vertical = 9.dp))
                            }
                        }
                        Spacer(Modifier.height(12.dp))
                    }
                    val fresh = list.filter { !it.already }
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(S.scanFound(list.size, fresh.size), style = MaterialTheme.typography.labelLarge, color = P.text, modifier = Modifier.weight(1f))
                        if (fresh.isNotEmpty()) {
                            val all = fresh.all { picked[it.ref] == true }
                            Text(if (all) S.selectNone else S.selectAll, style = MaterialTheme.typography.labelLarge, color = P.accent,
                                modifier = Modifier.clip(RoundedCornerShape(10.dp)).clickable { fresh.forEach { picked[it.ref] = !all } }.padding(8.dp))
                        }
                    }
                    LazyColumn(Modifier.heightIn(max = 380.dp)) {
                        list.forEach { f ->
                            item(key = f.ref + f.time) {
                                val inb = inbound(f.t.type)
                                Row(
                                    Modifier.fillMaxWidth().padding(vertical = 3.dp).clip(RoundedCornerShape(14.dp)).background(P.card)
                                        .clickable(enabled = !f.already) { picked[f.ref] = !(picked[f.ref] ?: false) }.padding(end = 12.dp),
                                    verticalAlignment = Alignment.CenterVertically,
                                ) {
                                    if (f.already) Box(Modifier.size(48.dp), contentAlignment = Alignment.Center) { Icon(Icons.Filled.CheckCircle, null, tint = WGreen.copy(alpha = 0.6f), modifier = Modifier.size(20.dp)) }
                                    else Checkbox(picked[f.ref] ?: false, { picked[f.ref] = it }, colors = CheckboxDefaults.colors(checkedColor = P.accent))
                                    Column(Modifier.weight(1f).padding(vertical = 8.dp)) {
                                        Text(S.mfsType(f.t.type) + (f.t.party?.let { " · $it" } ?: ""), style = MaterialTheme.typography.bodyMedium, color = if (f.already) P.muted else P.text, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                        Text(clockOf(f.time) + (if (f.already) " · " + S.seenDup else "") + (f.t.balance?.let { " · " + S.balanceWord + " " + money(it) } ?: ""),
                                            style = MaterialTheme.typography.labelSmall, color = P.muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                    }
                                    Text((if (inb) "+" else "−") + money(f.t.amount), style = MaterialTheme.typography.titleSmall, color = if (inb) WGreen else P.text, fontWeight = FontWeight.SemiBold)
                                }
                            }
                        }
                    }
                    Spacer(Modifier.height(12.dp))
                    val n = fresh.count { picked[it.ref] == true }
                    PButton(S.addSelected(n), enabled = n > 0) {
                        val added = AutoDetect.addFound(ctx, w, fresh.filter { picked[it.ref] == true })
                        a.toast(S.importedCount(added)); ctl.close()
                    }
                }
            }
            Spacer(Modifier.height(24.dp))
        }
    }
}

/* ================================================================ screenshot reader */

class ShotLine(val date: LocalDate, val time: LocalTime?, val desc: String, val amount: Double, val inbound: Boolean, val trx: String)
class ShotResult(val balance: Double?, val lines: List<ShotLine>)

object Screenshots {
    /** Makes a picked photo small enough to send (≈1600 px, JPEG). */
    fun jpeg(ctx: Context, uri: Uri): ByteArray? = try {
        val o = BitmapFactory.Options().apply { inJustDecodeBounds = true }
        ctx.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, o) }
        var s = 1
        while (maxOf(o.outWidth, o.outHeight) / s > 2000) s *= 2
        val bmp = ctx.contentResolver.openInputStream(uri)?.use { BitmapFactory.decodeStream(it, null, BitmapFactory.Options().apply { inSampleSize = s }) }
        bmp?.let { b -> ByteArrayOutputStream().also { b.compress(Bitmap.CompressFormat.JPEG, 85, it) }.toByteArray() }
    } catch (_: Exception) { null }

    suspend fun read(ctx: Context, uris: List<Uri>, walletName: String): ShotResult {
        val parts = JSONArray()
        uris.take(6).forEach { u ->
            val b = withContext(Dispatchers.IO) { jpeg(ctx, u) } ?: return@forEach
            parts.put(JSONObject().put("inline_data", JSONObject().put("mime_type", "image/jpeg").put("data", android.util.Base64.encodeToString(b, android.util.Base64.NO_WRAP))))
        }
        parts.put(JSONObject().put("text", "Wallet: $walletName. Read these screenshots."))
        val year = LocalDate.now().year
        val rules = """
            You read screenshots of a mobile-banking or bank app (bKash, Nagad, Rocket, Upay or a bank), in Bangla or English.
            A screenshot can show the home screen with the current balance, a list of transactions, or both.
            Return ONLY JSON: {"balance": <current balance number or null>, "items": [{"date": "yyyy-MM-dd", "time": "HH:mm or empty", "desc": "<short: type and the other party>", "amount": <positive number>, "dir": "in|out", "trx": "<transaction id or empty>"}]}
            Rules: Bangla digits are numbers (০=0 … ৯=9). Money in = received, cash in, add money, deposit, refund. Money out = send, cash out, payment, recharge, bill, charge/fee.
            If a date has no year use $year. One item per transaction; a separate fee/charge line is its own "out" item. Skip ads, offers and totals.
            Only give "balance" when the screen clearly shows the account's current balance.
        """.trimIndent()
        val raw = Gemini.generate(JSONArray().put(JSONObject().put("role", "user").put("parts", parts)), system = rules, json = true)
        val o = JSONObject(raw.trim().removePrefix("```json").removePrefix("```").removeSuffix("```").trim())
        val bal = if (o.isNull("balance")) null else o.optDouble("balance").takeIf { !it.isNaN() && it >= 0 }
        val a = o.optJSONArray("items") ?: JSONArray()
        val lines = (0 until a.length()).mapNotNull { i ->
            val it = a.getJSONObject(i)
            val d = runCatching { LocalDate.parse(it.optString("date")) }.getOrNull() ?: return@mapNotNull null
            val amt = it.optDouble("amount", 0.0).takeIf { v -> v > 0 } ?: return@mapNotNull null
            val t = runCatching { LocalTime.parse(it.optString("time")) }.getOrNull()
            ShotLine(d, t, it.optString("desc").take(60), amt, it.optString("dir").lowercase().startsWith("in"), it.optString("trx"))
        }.sortedWith(compareByDescending<ShotLine> { it.date }.thenByDescending { it.time })
        return ShotResult(bal, lines)
    }

    /** Already in this wallet: same day and amount (or the same TrxID). */
    fun already(l: ShotLine, walletId: String): Boolean =
        (l.trx.isNotBlank() && (Money.detected.any { it.ref.endsWith(":" + l.trx) } || Store.expenses.any { it.note.contains(l.trx) })) ||
            if (l.inbound) Money.incomes.any { it.wallet.ifBlank { Money.CASH } == walletId && it.date == l.date && abs(it.amount - l.amount) < 0.01 } ||
                Money.transfers.any { it.to == walletId && Instant.ofEpochMilli(it.time).atZone(ZoneId.systemDefault()).toLocalDate() == l.date && abs(it.amount - l.amount) < 0.01 }
            else Store.expenses.any { it.wallet.ifBlank { Money.CASH } == walletId && it.date == l.date && abs(it.amount - l.amount) < 0.01 } ||
                Money.transfers.any { it.from == walletId && Instant.ofEpochMilli(it.time).atZone(ZoneId.systemDefault()).toLocalDate() == l.date && abs(it.amount - l.amount) < 0.01 }
}

@Composable
fun PhotoReadSheet(w: Wallet, a: Actions, onDone: () -> Unit) {
    val ctx = LocalContext.current
    val scope = rememberCoroutineScope()
    var busy by remember { mutableStateOf(false) }
    var error by remember { mutableStateOf<String?>(null) }
    var result by remember { mutableStateOf<ShotResult?>(null) }
    val picked = remember { mutableStateMapOf<Int, Boolean>() }
    val pick = rememberLauncherForActivityResult(ActivityResultContracts.PickMultipleVisualMedia(6)) { uris ->
        if (uris.isEmpty()) return@rememberLauncherForActivityResult
        if (!isOnline(ctx)) { error = S.noInternet; return@rememberLauncherForActivityResult }
        busy = true; error = null
        scope.launch {
            try {
                val r = Screenshots.read(ctx, uris, Money.walletName(w.id))
                result = r; picked.clear(); r.lines.forEachIndexed { i, l -> picked[i] = !Screenshots.already(l, w.id) }
                if (r.balance == null && r.lines.isEmpty()) error = S.shotNothing
            } catch (e: Exception) { error = S.shotFailed }
            busy = false
        }
    }
    AppSheet(onDismiss = onDone) { ctl ->
        Column(Modifier.fillMaxWidth().padding(horizontal = 20.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Box(Modifier.size(40.dp).clip(RoundedCornerShape(12.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
                    Icon(Icons.Outlined.AddPhotoAlternate, null, tint = P.accent, modifier = Modifier.size(22.dp))
                }
                Spacer(Modifier.width(12.dp))
                Column(Modifier.weight(1f)) {
                    Text(S.fromPhoto, style = MaterialTheme.typography.titleLarge, color = P.text, fontWeight = FontWeight.Bold)
                    Text(S.fromPhotoSub, style = MaterialTheme.typography.bodySmall, color = P.muted)
                }
            }
            Spacer(Modifier.height(14.dp))
            if (!Prefs.hasKey) {
                Text(S.photoNeedsKey, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                Spacer(Modifier.height(24.dp)); return@Column
            }
            if (result == null) {
                // two kinds of screenshot, explained with two equal cards
                Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.height(IntrinsicSize.Max)) {
                    listOf(Icons.Outlined.AccountBalanceWallet to (S.shotBalanceTitle to S.shotBalanceDesc), Icons.Outlined.ReceiptLong to (S.shotListTitle to S.shotListDesc)).forEach { (ic, t) ->
                        Column(Modifier.weight(1f).fillMaxHeight().clip(RoundedCornerShape(18.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(18.dp)).padding(14.dp)) {
                            Icon(ic, null, tint = P.accent, modifier = Modifier.size(24.dp))
                            Spacer(Modifier.height(8.dp))
                            Text(t.first, style = MaterialTheme.typography.titleSmall, color = P.text, fontWeight = FontWeight.SemiBold)
                            Text(t.second, style = MaterialTheme.typography.labelMedium, color = P.muted)
                        }
                    }
                }
                Spacer(Modifier.height(14.dp))
            }
            error?.let { Text(it, style = MaterialTheme.typography.bodySmall, color = P.danger, modifier = Modifier.padding(bottom = 10.dp)) }
            result?.let { r ->
                r.balance?.let { b ->
                    Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(Brush.linearGradient(listOf(P.hero, P.heroEnd))).padding(16.dp), verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            Text(S.balanceOnScreen, style = MaterialTheme.typography.labelLarge, color = P.heroMuted)
                            Text(money(b), style = MaterialTheme.typography.headlineSmall, color = P.heroText, fontWeight = FontWeight.Bold)
                            Text(S.nowInApp(money(Money.balance(w.id))), style = MaterialTheme.typography.labelMedium, color = P.heroMuted)
                        }
                        Text(S.useIt, style = MaterialTheme.typography.labelLarge, color = P.hero, fontWeight = FontWeight.Bold,
                            modifier = Modifier.clip(RoundedCornerShape(12.dp)).background(Color.White).clickable { Money.setBalance(w.id, b, S.balanceFromPhoto, "photo"); a.toast(S.balanceSet(money(b))) }.padding(horizontal = 14.dp, vertical = 9.dp))
                    }
                    Spacer(Modifier.height(12.dp))
                }
                if (r.lines.isNotEmpty()) {
                    Text(S.scanFound(r.lines.size, r.lines.indices.count { !Screenshots.already(r.lines[it], w.id) }), style = MaterialTheme.typography.labelLarge, color = P.text, modifier = Modifier.padding(bottom = 6.dp))
                    LazyColumn(Modifier.heightIn(max = 340.dp)) {
                        r.lines.forEachIndexed { i, l ->
                            item {
                                val dup = Screenshots.already(l, w.id)
                                Row(Modifier.fillMaxWidth().padding(vertical = 3.dp).clip(RoundedCornerShape(14.dp)).background(P.card).clickable { picked[i] = !(picked[i] ?: false) }.padding(end = 12.dp), verticalAlignment = Alignment.CenterVertically) {
                                    Checkbox(picked[i] ?: false, { picked[i] = it }, colors = CheckboxDefaults.colors(checkedColor = P.accent))
                                    Column(Modifier.weight(1f).padding(vertical = 8.dp)) {
                                        Text(l.desc.ifBlank { if (l.inbound) S.income else S.paymentWord }, style = MaterialTheme.typography.bodyMedium, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis)
                                        Text(dateShort(l.date) + (l.time?.let { " · " + digits("%02d:%02d".format(it.hour, it.minute)) } ?: "") + (if (dup) " · " + S.seenDup else ""), style = MaterialTheme.typography.labelSmall, color = P.muted)
                                    }
                                    Text((if (l.inbound) "+" else "−") + money(l.amount), style = MaterialTheme.typography.titleSmall, color = if (l.inbound) WGreen else P.text, fontWeight = FontWeight.SemiBold)
                                }
                            }
                        }
                    }
                    Spacer(Modifier.height(12.dp))
                    val n = picked.values.count { it }
                    PButton(S.addSelected(n), enabled = n > 0) {
                        val e = ArrayList<Long>(); val inc = ArrayList<Long>()
                        r.lines.forEachIndexed { i, l ->
                            if (picked[i] != true) return@forEachIndexed
                            val time = millisOf(l.date, l.time ?: LocalTime.NOON)
                            val note = if (l.trx.isNotBlank()) "TrxID " + l.trx else ""
                            if (l.inbound) { val x = Income(Money.newId(), l.desc, l.amount, Prefs.currencyCode, w.id, time, Fx.lockKey(), kind = "in"); Money.addIncome(x); Money.markSource("i", x.id, "photo"); inc += x.id }
                            else { val x = Expense(Store.newId(), l.desc, l.amount, ExpenseParser.categorize(l.desc).key, time, note = note, currency = Prefs.currencyCode, rateDate = Fx.lockKey(), wallet = w.id); Store.add(x); Money.markSource("e", x.id, "photo"); e += x.id }
                        }
                        a.toastUndo(S.importedCount(e.size + inc.size)) { Store.deleteAll(e); inc.forEach { Money.deleteIncome(it) } }
                        ctl.close()
                    }
                    Spacer(Modifier.height(8.dp))
                }
            }
            PButton(if (busy) S.importReading else if (result == null) S.pickScreens else S.pickMore, enabled = !busy) {
                AppLock.external = true; pick.launch(PickVisualMediaRequest(ActivityResultContracts.PickVisualMedia.ImageOnly))
            }
            Spacer(Modifier.height(24.dp))
        }
    }
}
