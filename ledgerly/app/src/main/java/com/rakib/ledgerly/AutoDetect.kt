package com.rakib.ledgerly

import android.Manifest
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.content.BroadcastReceiver
import android.content.Context
import android.content.Intent
import android.content.SharedPreferences
import android.content.pm.PackageManager
import android.net.Uri
import android.os.Build
import android.os.Handler
import android.os.Looper
import android.os.PowerManager
import android.provider.Settings
import android.provider.Telephony
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.Download
import androidx.compose.material.icons.outlined.AccountBalance
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.outlined.Block
import androidx.compose.material.icons.outlined.BatteryChargingFull
import androidx.compose.material.icons.outlined.Lock
import androidx.compose.material.icons.outlined.Notifications
import androidx.compose.material.icons.outlined.Sms
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.DisposableEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalLifecycleOwner
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import androidx.lifecycle.Lifecycle
import androidx.lifecycle.LifecycleEventObserver
import org.json.JSONArray
import org.json.JSONObject
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneId

/* ---------------------------------------------------------------- settings */

object DetectPrefs {
    private var sp: SharedPreferences? = null
    var on by mutableStateOf(false); private set
    var ask by mutableStateOf(false); private set               // ask before saving instead of saving with Undo
    var autoCreate by mutableStateOf(true); private set        // make a wallet when a message comes from a provider with none
    var syncBalance by mutableStateOf(true); private set       // match the wallet to the balance written in the message
    var sources by mutableStateOf(setOf("bkash", "nagad", "rocket", "upay", "bank")); private set
    var sim by mutableStateOf("all"); private set               // "all" | "0" (SIM 1) | "1" (SIM 2)

    fun init(ctx: Context) {
        if (sp != null) return
        val p = ctx.applicationContext.getSharedPreferences("detect", Context.MODE_PRIVATE); sp = p
        on = p.getBoolean("on", false); ask = p.getBoolean("ask", false)
        autoCreate = p.getBoolean("autoCreate", true); syncBalance = p.getBoolean("syncBalance", true)
        sources = p.getStringSet("sources", null)?.toSet() ?: setOf("bkash", "nagad", "rocket", "upay", "bank")
        if (sources.isEmpty() && !p.getBoolean("srcFix1", false)) {
            sources = setOf("bkash", "nagad", "rocket", "upay", "bank")
            p.edit().putStringSet("sources", sources).putBoolean("srcFix1", true).apply()
        }
        sim = p.getString("sim", "all") ?: "all"
    }

    private fun edit(b: SharedPreferences.Editor.() -> Unit) { sp?.edit()?.apply(b)?.apply() }
    fun updateOn(v: Boolean) { on = v; edit { putBoolean("on", v) } }
    fun updateAsk(v: Boolean) { ask = v; edit { putBoolean("ask", v) } }
    fun updateAutoCreate(v: Boolean) { autoCreate = v; edit { putBoolean("autoCreate", v) } }
    fun updateSyncBalance(v: Boolean) { syncBalance = v; edit { putBoolean("syncBalance", v) } }
    fun updateSim(v: String) { sim = v; edit { putString("sim", v) } }
    fun toggleSource(s: String) { sources = if (s in sources) sources - s else sources + s; edit { putStringSet("sources", sources) } }

    /** Time of the newest message whose balance we copied, per wallet (older messages never overwrite it). */
    /** The last money messages seen and what happened to each (shown on the screen, so nothing is a mystery). */
    fun log(): JSONArray = runCatching { JSONArray(sp?.getString("log", "[]") ?: "[]") }.getOrDefault(JSONArray())
    fun addLog(provider: String, text: String, status: String) {
        val a = log()
        val n = JSONArray().put(org.json.JSONObject().put("t", System.currentTimeMillis()).put("p", provider).put("x", text.replace("\n", " ").take(90)).put("s", status))
        for (i in 0 until minOf(a.length(), 24)) n.put(a.get(i))
        edit { putString("log", n.toString()) }
        logVersion++
    }
    var logVersion by mutableStateOf(0)

    fun lastSync(wallet: String): Long = sp?.getLong("sync_$wallet", 0L) ?: 0L
    fun setLastSync(wallet: String, t: Long) = edit { putLong("sync_$wallet", t) }

    /** Messages waiting for "Save / Skip" when [ask] is on. */
    fun pending(): JSONArray = runCatching { JSONArray(sp?.getString("pending", "[]") ?: "[]") }.getOrDefault(JSONArray())
    fun setPending(a: JSONArray) = edit { putString("pending", a.toString()) }
}

/* ---------------------------------------------------------------- engine */

object AutoDetect {
    private const val CHANNEL = "ledgerly_detect"
    const val ACTION_UNDO = "com.rakib.ledgerly.DETECT_UNDO"
    const val ACTION_SAVE = "com.rakib.ledgerly.DETECT_SAVE"
    const val ACTION_SKIP = "com.rakib.ledgerly.DETECT_SKIP"
    private val main = Handler(Looper.getMainLooper())

    fun providerName(p: String, bank: String = ""): String = when (p) {
        "bkash" -> "bKash"; "nagad" -> "Nagad"; "rocket" -> "Rocket"; "upay" -> "Upay"
        else -> bank.ifBlank { S.bankWord }
    }

    fun listenerOn(ctx: Context) = NotificationManagerCompat.getEnabledListenerPackages(ctx).contains(ctx.packageName)
    fun smsOn(ctx: Context) = ContextCompat.checkSelfPermission(ctx, Manifest.permission.RECEIVE_SMS) == PackageManager.PERMISSION_GRANTED
    fun readSmsOn(ctx: Context) = ContextCompat.checkSelfPermission(ctx, Manifest.permission.READ_SMS) == PackageManager.PERMISSION_GRANTED
    fun batteryFree(ctx: Context) = (ctx.getSystemService(Context.POWER_SERVICE) as PowerManager).isIgnoringBatteryOptimizations(ctx.packageName)

    /** Called for every incoming SMS or money-app notification. Work happens on the main thread. */
    fun handle(ctx: Context, sender: String, body: String, via: String, msgTime: Long = System.currentTimeMillis(), quiet: Boolean = false, done: ((Detected?) -> Unit)? = null) {
        val app = ctx.applicationContext
        main.post {
            val r = try { process(app, sender, body, via, msgTime, quiet) } catch (_: Exception) { null }
            done?.invoke(r)
        }
    }

    private fun refOf(t: MfsTxn) = if (t.trxId != null) "${t.provider}:${t.trxId}" else "${t.provider}:${t.type}:${t.amount}:${t.balance ?: ""}"

    /** Same transaction seen before (e.g. as both an SMS and a notification). Undone ones count too, so they don't come back. */
    private fun isDuplicate(t: MfsTxn, ref: String, time: Long): Boolean = findDuplicate(t, ref, time) != null

    private fun findDuplicate(t: MfsTxn, ref: String, time: Long): Detected? = Money.detected.firstOrNull { d ->
        if (d.ref == ref) return@firstOrNull true
        val tHasId = t.trxId != null
        val dHasId = d.ref.split(":").size == 2
        (!tHasId || !dHasId) && d.provider == t.provider && d.type == t.type.name &&
            kotlin.math.abs(d.amount - t.amount) < 0.01 && kotlin.math.abs(d.time - time) < 15 * 60_000
    }

    private fun process(ctx: Context, sender: String, body: String, via: String, msgTime: Long, quiet: Boolean): Detected? {
        Boot.ensure(ctx); DetectPrefs.init(ctx)
        if (!DetectPrefs.on) return null
        val appProvider = if (via == "notif" && sender in setOf("bkash", "nagad", "rocket", "upay")) sender else null
        // a number/name the user tied to a wallet: its messages go to that wallet
        val tied = if (via == "sms") Money.walletForSender(sender) else null
        val t = (if (tied != null) MfsParser.parseAs(Money.providerOf(tied).ifBlank { "bank" }, sender, body) else null)
            ?: MfsParser.parse(sender, body) ?: appProvider?.let { MfsParser.parseApp(it, body) }
        if (t == null) { if (!quiet && (appProvider != null || MfsParser.provider(sender, body) != null)) DetectPrefs.addLog(appProvider ?: sender, body, "unknown"); return null }
        if (tied == null && t.provider !in DetectPrefs.sources) { if (!quiet) DetectPrefs.addLog(t.provider, body, "off"); return null }
        val time = t.time?.takeIf { kotlin.math.abs(it - System.currentTimeMillis()) < 40L * 24 * 3600_000 } ?: msgTime
        val ref = refOf(t)
        val dup = findDuplicate(t, ref, time)
        if (dup != null) { upgrade(ctx, dup, t, ref, time, via); if (!quiet) DetectPrefs.addLog(t.provider, body, "dup"); return null }
        if (DetectPrefs.ask && !quiet) { askFirst(ctx, sender, body, via, msgTime, t); DetectPrefs.addLog(t.provider, body, "asked"); return null }
        val d = apply(ctx, t, ref, via, time, quiet, tied)
        if (!quiet) DetectPrefs.addLog(t.provider, body, if (d != null) "added" else "nowallet")
        return d
    }

    /** The same money seen again: the SMS adds what the app's notification lacked (TrxID, real balance). */
    private fun upgrade(ctx: Context, d: Detected, t: MfsTxn, ref: String, time: Long, via: String) {
        if (d.undone) return
        val i = Money.detected.indexOfFirst { it.id == d.id }
        if (i < 0) return
        var nd = d
        if (t.trxId != null && d.ref.split(":").size != 2) nd = nd.copy(ref = ref)
        val w = Money.wallets.firstOrNull { it.id == d.wallet }
        if (w != null) {
            val parts = ArrayList(nd.parts)
            val name = providerName(t.provider, t.bank)
            val hadFee = d.parts.any { (k, id) -> k == "e" && Store.expenses.any { it.id == id && it.note.contains("#charge") || it.id == id && it.item == feeLabel(t.type, name) } }
            if (t.fee > 0.004 && !hadFee) {
                val e = Expense(Store.newId(), feeLabel(t.type, name), t.fee, "bills", time, note = "$name #charge", currency = "BDT", rateDate = Fx.lockKey(), wallet = w.id)
                Store.add(e); Money.sources["e:${e.id}"] = via; parts += "e" to e.id
            }
            settle(w, t, time, via, parts, name, name, guessFee = t.fee <= 0.004 && !hadFee)
            nd = nd.copy(parts = parts)
        }
        if (nd != d) { Money.detected[i] = nd; Money.save(); Widget.refresh(ctx) }
    }

    /** The wallet that follows this provider (or bank), making one if allowed. */
    private fun walletFor(t: MfsTxn): Wallet? {
        val w = Money.wallets
        if (t.provider == "bank") {
            val b = t.bank.lowercase()
            w.firstOrNull { it.link.equals("bank:${t.bank}", true) }?.let { return it }
            w.firstOrNull { it.kind == "bank" && b.isNotBlank() && (it.name.lowercase().contains(b) || b.contains(it.name.lowercase().take(4))) }?.let { return it }
            w.firstOrNull { Money.providerOf(it) == "bank" }?.let { return it }
        } else w.firstOrNull { Money.providerOf(it) == t.provider }?.let { return it }
        if (!DetectPrefs.autoCreate) return null
        val nw = Wallet("w" + Money.newId(), providerName(t.provider, t.bank), if (t.provider == "bank") "bank" else "mobile", 0.0,
            if (t.provider == "bank") "bank:${t.bank}" else t.provider)
        Money.upsertWallet(nw)
        return nw
    }

    fun apply(ctx: Context, t: MfsTxn, ref: String, via: String, time: Long, quiet: Boolean = false, forced: Wallet? = null): Detected? {
        val w = forced ?: walletFor(t) ?: return null
        // already said by voice a little while ago: don't count it twice
        val six = 6 * 3600_000L
        fun voiced(k: String, id: Long) = Money.sources["$k:$id"] == "voice"
        val near = { x: Long -> kotlin.math.abs(x - time) < six }
        if (Money.transfers.any { (it.from == w.id || it.to == w.id) && voiced("t", it.id) && kotlin.math.abs(it.amount - t.amount) < 0.01 && near(it.time) } ||
            Money.incomes.any { it.wallet == w.id && voiced("i", it.id) && kotlin.math.abs(it.amount - t.amount) < 0.01 && near(it.time) } ||
            Store.expenses.any { it.wallet == w.id && voiced("e", it.id) && kotlin.math.abs(it.amount - t.amount) < 0.01 && near(it.time) }) return null
        val parts = ArrayList<Pair<String, Long>>()
        val cur = "BDT"; val rate = Fx.lockKey()
        val name = providerName(t.provider, t.bank)
        val tag = name + (t.trxId?.let { " · TrxID $it" } ?: "")
        fun expense(item: String, amount: Double, category: String) {
            val isFee = item == feeLabel(t.type, name)
            val e = Expense(Store.newId(), item, amount, category, time, note = if (isFee) "$tag #charge" else tag, currency = cur, rateDate = rate, wallet = w.id)
            Store.add(e); Money.sources["e:${e.id}"] = via; parts += "e" to e.id
        }
        fun income(title: String, amount: Double) {
            val i = Income(Money.newId(), title, amount, cur, w.id, time, rate, kind = "in")
            Money.incomes += i; Money.sources["i:${i.id}"] = via; parts += "i" to i.id
        }
        fun transfer(from: String, to: String, note: String) {
            val tr = Transfer(Money.newId(), from, to, t.amount, cur, time, note, rate)
            Money.transfers += tr; Money.sources["t:${tr.id}"] = via; parts += "t" to tr.id
        }
        val party = t.party?.takeIf { it.isNotBlank() } ?: ""
        when (t.type) {
            MfsType.CASH_OUT, MfsType.ATM -> transfer(w.id, Money.CASH, S.cashOutNote(name))
            MfsType.CASH_IN -> income(S.cashInNote(name), t.amount)
            MfsType.ADD_MONEY -> {
                val bank = Money.wallets.firstOrNull { it.id != w.id && it.kind == "bank" }
                if (bank != null) transfer(bank.id, w.id, S.addMoneyNote) else income(S.addMoneyNote, t.amount)
            }
            MfsType.RECEIVED, MfsType.BANK_CREDIT -> income(if (party.isNotBlank()) S.receivedFrom(party) else S.receivedIn(name), t.amount)
            MfsType.SEND -> expense(if (party.isNotBlank()) S.sentTo(party) else S.sendMoney, t.amount, "other")
            MfsType.RECHARGE -> expense(S.mobileRecharge, t.amount, "mobile")
            MfsType.PAYMENT, MfsType.BANK_DEBIT -> expense(party.ifBlank { S.paymentWord }, t.amount, if (party.isNotBlank()) ExpenseParser.categorize(party).key else "bills")
        }
        if (t.fee > 0.004) expense(feeLabel(t.type, name), t.fee, "bills")
        settle(w, t, time, via, parts, name, tag, guessFee = t.fee <= 0.004)
        val summary = name + " · " + S.mfsType(t.type) + " " + money(t.amount) + (if (party.isNotBlank()) " · $party" else "")
        val d = Detected(Money.newId(), t.provider, ref, via, t.type.name, t.amount, w.id, time, parts, summary = summary)
        Money.detected.add(0, d)
        while (Money.detected.size > 400) Money.detected.removeAt(Money.detected.size - 1)
        Money.save()
        Widget.refresh(ctx)
        if (!quiet) notifyAdded(ctx, d, w)
        return d
    }

    private fun feeLabel(type: MfsType, name: String) = if (type == MfsType.CASH_OUT || type == MfsType.ATM) S.cashOutFee(name) else S.feeItem(name)
    private fun outgoing(type: MfsType) = type == MfsType.CASH_OUT || type == MfsType.ATM || type == MfsType.SEND || type == MfsType.PAYMENT || type == MfsType.RECHARGE || type == MfsType.BANK_DEBIT

    /**
     * Matches the wallet to the balance written in the message (newer messages only, in Taka):
     *  - a small shortfall after a cash out/send with no fee in the text is the charge → its own expense (#charge)
     *  - anything else unexplained is a missing transaction → a pending correction the user resolves later
     *  - the very first sync of a wallet is just its starting balance → a plain correction
     */
    private fun settle(w: Wallet, t: MfsTxn, time: Long, via: String, parts: MutableList<Pair<String, Long>>, name: String, tag: String, guessFee: Boolean) {
        if (!DetectPrefs.syncBalance || t.balance == null || Prefs.currencyCode != "BDT" || time < DetectPrefs.lastSync(w.id)) return
        val first = DetectPrefs.lastSync(w.id) == 0L
        var diff = t.balance - Money.balance(w.id)
        if (!first && guessFee && outgoing(t.type) && diff < -0.004 && -diff <= maxOf(30.0, t.amount * 0.025)) {
            val e = Expense(Store.newId(), feeLabel(t.type, name), -diff, "bills", time, note = "$tag #charge", currency = "BDT", rateDate = Fx.lockKey(), wallet = w.id)
            Store.add(e); Money.sources["e:${e.id}"] = via; parts += "e" to e.id
            diff = t.balance - Money.balance(w.id)
        }
        if (kotlin.math.abs(diff) >= 0.5) {
            val a = Adjust(Money.newId(), w.id, diff, "BDT", time + 1, if (first) S.balanceSynced(name) else S.missingTxn, Fx.lockKey(), pending = !first)
            Money.adjusts += a; Money.sources["a:${a.id}"] = via; parts += "a" to a.id
        }
        DetectPrefs.setLastSync(w.id, time)
    }

    /** Removes everything a detection added. */
    fun undo(ctx: Context, id: Long) {
        Boot.ensure(ctx)
        val i = Money.detected.indexOfFirst { it.id == id }
        if (i < 0 || Money.detected[i].undone) return
        val d = Money.detected[i]
        d.parts.forEach { (k, pid) ->
            when (k) {
                "e" -> Store.delete(pid)
                "i" -> Money.incomes.removeAll { it.id == pid }
                "t" -> Money.transfers.removeAll { it.id == pid }
                "a" -> Money.adjusts.removeAll { it.id == pid }
            }
            Money.sources.remove("$k:$pid")
        }
        Money.detected[i] = d.copy(undone = true)
        Money.save()
        Widget.refresh(ctx)
        NotificationManagerCompat.from(ctx).cancel(notifId(id))
    }

    private fun notifId(id: Long) = 4000 + (id % 100000).toInt()

    private fun channel(ctx: Context) {
        if (Build.VERSION.SDK_INT >= 26) {
            val nm = ctx.getSystemService(NotificationManager::class.java)
            if (nm.getNotificationChannel(CHANNEL) == null) nm.createNotificationChannel(NotificationChannel(CHANNEL, S.detectChannel, NotificationManager.IMPORTANCE_DEFAULT))
        }
    }

    private fun action(ctx: Context, act: String, id: Long, code: Int): PendingIntent =
        PendingIntent.getBroadcast(ctx, code, Intent(ctx, DetectActionReceiver::class.java).setAction(act).putExtra("id", id),
            PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)

    @android.annotation.SuppressLint("MissingPermission")
    private fun notifyAdded(ctx: Context, d: Detected, w: Wallet) {
        if (!Notify.allowed(ctx)) return
        channel(ctx)
        val n = NotificationCompat.Builder(ctx, CHANNEL)
            .setSmallIcon(R.drawable.ic_notify)
            .setContentTitle(S.detectedTitle(Money.walletName(w.id)))
            .setContentText(d.summary + " · " + S.balanceNow(money(Money.balance(w.id))))
            .setStyle(NotificationCompat.BigTextStyle().bigText(d.summary + "\n" + S.balanceNow(money(Money.balance(w.id)))))
            .setContentIntent(Launch.pi(ctx, "money", 300))
            .addAction(0, S.undo, action(ctx, ACTION_UNDO, d.id, notifId(d.id)))
            .setAutoCancel(true)
            .build()
        try { NotificationManagerCompat.from(ctx).notify(notifId(d.id), n) } catch (_: Exception) { }
    }

    /* ---- "ask first" mode ---- */

    @android.annotation.SuppressLint("MissingPermission")
    private fun askFirst(ctx: Context, sender: String, body: String, via: String, msgTime: Long, t: MfsTxn) {
        val id = Money.newId()
        val list = DetectPrefs.pending()
        list.put(JSONObject().put("id", id).put("sender", sender).put("body", body).put("via", via).put("time", msgTime))
        while (list.length() > 30) list.remove(0)
        DetectPrefs.setPending(list)
        if (!Notify.allowed(ctx)) return
        channel(ctx)
        val text = providerName(t.provider, t.bank) + " · " + S.mfsType(t.type) + " " + money(t.amount)
        val n = NotificationCompat.Builder(ctx, CHANNEL)
            .setSmallIcon(R.drawable.ic_notify)
            .setContentTitle(S.detectAskTitle)
            .setContentText(text)
            .addAction(0, S.save, action(ctx, ACTION_SAVE, id, notifId(id)))
            .addAction(0, S.skip, action(ctx, ACTION_SKIP, id, notifId(id) + 50000))
            .setAutoCancel(true)
            .build()
        try { NotificationManagerCompat.from(ctx).notify(notifId(id), n) } catch (_: Exception) { }
    }

    fun resolvePending(ctx: Context, id: Long, save: Boolean) {
        Boot.ensure(ctx); DetectPrefs.init(ctx)
        val list = DetectPrefs.pending(); val keep = JSONArray()
        var hit: JSONObject? = null
        for (i in 0 until list.length()) { val o = list.getJSONObject(i); if (o.optLong("id") == id) hit = o else keep.put(o) }
        DetectPrefs.setPending(keep)
        NotificationManagerCompat.from(ctx).cancel(notifId(id))
        val o = hit ?: return
        if (!save) return
        val t = MfsParser.parse(o.optString("sender"), o.optString("body")) ?: return
        val time = t.time ?: o.optLong("time")
        val ref = refOf(t)
        if (!isDuplicate(t, ref, time)) apply(ctx, t, ref, o.optString("via"), time, quiet = true)
    }

    /* ---- catching up from the SMS inbox ---- */

    /** Reads the last [days] days of SMS and adds what isn't there yet (oldest first so balances end correct). */
    fun importInbox(ctx: Context, days: Int): Int {
        if (!readSmsOn(ctx)) return 0
        Boot.ensure(ctx); DetectPrefs.init(ctx)
        val since = System.currentTimeMillis() - days * 24L * 3600_000
        val rows = ArrayList<Triple<String, String, Long>>()
        try {
            ctx.contentResolver.query(Telephony.Sms.Inbox.CONTENT_URI, arrayOf(Telephony.Sms.ADDRESS, Telephony.Sms.BODY, Telephony.Sms.DATE),
                "${Telephony.Sms.DATE} > ?", arrayOf(since.toString()), "${Telephony.Sms.DATE} ASC")?.use { c ->
                while (c.moveToNext()) rows += Triple(c.getString(0) ?: "", c.getString(1) ?: "", c.getLong(2))
            }
        } catch (_: Exception) { return 0 }
        var added = 0
        for ((addr, body, date) in rows) {
            val t = MfsParser.parse(addr, body) ?: continue
            if (t.provider !in DetectPrefs.sources) continue
            val time = t.time?.takeIf { kotlin.math.abs(it - date) < 3L * 24 * 3600_000 } ?: date
            val ref = refOf(t)
            if (isDuplicate(t, ref, time)) continue
            if (apply(ctx, t, ref, "sms", time, quiet = true) != null) added++
        }
        return added
    }

    /** One money message found by a wallet's quick scan. */
    class Found(val sender: String, val body: String, val time: Long, val t: MfsTxn, val ref: String, val already: Boolean)

    /** Quick scan: every money message in the inbox that belongs to [w] (newest first), marking the ones already added. */
    fun scanFor(ctx: Context, w: Wallet, days: Int = 90): List<Found> {
        if (!readSmsOn(ctx)) return emptyList()
        val since = System.currentTimeMillis() - days * 24L * 3600_000
        val prov = Money.providerOf(w)
        val out = ArrayList<Found>()
        try {
            ctx.contentResolver.query(Telephony.Sms.Inbox.CONTENT_URI, arrayOf(Telephony.Sms.ADDRESS, Telephony.Sms.BODY, Telephony.Sms.DATE),
                "${Telephony.Sms.DATE} > ?", arrayOf(since.toString()), "${Telephony.Sms.DATE} DESC")?.use { c ->
                while (c.moveToNext()) {
                    val addr = c.getString(0) ?: ""; val body = c.getString(1) ?: ""; val date = c.getLong(2)
                    val tied = Money.walletForSender(addr)?.id == w.id
                    val t = (if (tied) MfsParser.parseAs(prov.ifBlank { "bank" }, addr, body) else null) ?: MfsParser.parse(addr, body) ?: continue
                    if (!tied) {
                        if (prov.isBlank() || t.provider != prov) continue
                        if (prov == "bank" && w.link.startsWith("bank:") && !w.link.removePrefix("bank:").equals(t.bank, true)) continue
                    }
                    val time = t.time?.takeIf { kotlin.math.abs(it - date) < 3L * 24 * 3600_000 } ?: date
                    val ref = refOf(t)
                    out += Found(addr, body, time, t, ref, isDuplicate(t, ref, time))
                }
            }
        } catch (_: Exception) { }
        return out
    }

    /** Adds the chosen quick-scan messages to [w], oldest first. */
    fun addFound(ctx: Context, w: Wallet, list: List<Found>): Int {
        var n = 0
        list.sortedBy { it.time }.forEach { f -> if (!isDuplicate(f.t, f.ref, f.time) && apply(ctx, f.t, f.ref, "sms", f.time, quiet = true, forced = w) != null) n++ }
        return n
    }

    /** For the "try a message" box: what would be added, without saving. */
    fun preview(text: String): String? {
        val t = MfsParser.parse("", text) ?: MfsParser.parse("bkash", text)?.copy(provider = "mfs") ?: return null
        val name = if (t.provider == "mfs") S.mobileBanking else providerName(t.provider, t.bank)
        return buildString {
            append(name).append(" · ").append(S.mfsType(t.type)).append(" ").append(money(t.amount))
            if (t.fee > 0) append(" · ").append(S.feeWord).append(" ").append(money(t.fee))
            t.balance?.let { append(" · ").append(S.balanceWord).append(" ").append(money(it)) }
            t.party?.let { append(" · ").append(it) }
            t.trxId?.let { append(" · TrxID ").append(it) }
        }
    }
}

/* ---------------------------------------------------------------- Android entry points */

/** New SMS (bKash, Nagad, Rocket, Upay, banks). */
class SmsReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        if (intent.action != Telephony.Sms.Intents.SMS_RECEIVED_ACTION) return
        val msgs = try { Telephony.Sms.Intents.getMessagesFromIntent(intent) } catch (_: Exception) { null } ?: return
        // long messages arrive in parts: join them per sender
        DetectPrefs.init(ctx)
        // two SIMs: only the chosen one (phones name the slot extra differently)
        if (DetectPrefs.sim != "all") {
            val slot = listOf("android.telephony.extra.SLOT_INDEX", "slot", "simSlot", "slot_id", "simId", "phone").firstNotNullOfOrNull { k ->
                intent.extras?.get(k)?.toString()?.toIntOrNull()
            }
            if (slot != null && slot.toString() != DetectPrefs.sim) return
        }
        msgs.groupBy { it.originatingAddress ?: "" }.forEach { (addr, parts) ->
            AutoDetect.handle(ctx, addr, parts.joinToString("") { it.messageBody ?: "" }, "sms", parts.first().timestampMillis)
        }
    }
}

/** Money-app notifications (and SMS-app notifications, for when the SMS itself doesn't reach us). */
class MoneyNotificationListener : NotificationListenerService() {
    override fun onNotificationPosted(sbn: StatusBarNotification) {
        val pkg = sbn.packageName ?: return
        val provider = MfsParser.packages[pkg]
        if (provider == null && pkg !in MfsParser.smsApps) return
        val ex = sbn.notification?.extras ?: return
        val title = ex.getCharSequence("android.title")?.toString() ?: ""
        val text = (ex.getCharSequence("android.bigText") ?: ex.getCharSequence("android.text"))?.toString() ?: return
        if (text.isBlank()) return
        // a money app's own notification: its provider is the sender; an SMS app's: the title is the sender
        // a money app's notification: the title says what happened ("রিসিভড মানি"), so keep it with the text
        AutoDetect.handle(this, provider ?: title, if (provider != null) "$title\n$text" else text, "notif", sbn.postTime)
    }
}

class DetectActionReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        val id = intent.getLongExtra("id", -1L)
        if (id < 0) return
        when (intent.action) {
            AutoDetect.ACTION_UNDO -> AutoDetect.undo(ctx, id)
            AutoDetect.ACTION_SAVE -> AutoDetect.resolvePending(ctx, id, true)
            AutoDetect.ACTION_SKIP -> AutoDetect.resolvePending(ctx, id, false)
        }
    }
}

/* ---------------------------------------------------------------- settings screen */

@Composable
fun AutoDetectScreen(a: Actions) {
    val ctx = LocalContext.current
    DetectPrefs.init(ctx)
    var refresh by remember { mutableIntStateOf(0) }
    // re-check the permissions whenever the user comes back from a system settings page
    val owner = LocalLifecycleOwner.current
    DisposableEffect(owner) {
        val obs = LifecycleEventObserver { _, e -> if (e == Lifecycle.Event.ON_RESUME) refresh++ }
        owner.lifecycle.addObserver(obs)
        onDispose { owner.lifecycle.removeObserver(obs) }
    }
    val listener = remember(refresh) { AutoDetect.listenerOn(ctx) }
    val sms = remember(refresh) { AutoDetect.smsOn(ctx) }
    val battery = remember(refresh) { AutoDetect.batteryFree(ctx) }
    var importing by remember { mutableStateOf(false) }
    var test by remember { mutableStateOf("") }

    val askSms = rememberLauncherForActivityResult(ActivityResultContracts.RequestMultiplePermissions()) { refresh++ }
    fun openListener() { AppLock.external = true; runCatching { ctx.startActivity(Intent(Settings.ACTION_NOTIFICATION_LISTENER_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) } }
    // Play-safe: open the phone's battery list (the user picks Ledgerly → Unrestricted) instead of asking directly
    fun openBattery() {
        AppLock.external = true
        a.toast(S.batteryHowTo)
        runCatching { ctx.startActivity(Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }
            .onFailure { runCatching { ctx.startActivity(Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + ctx.packageName))) } }
    }
    fun askSmsPerms() { AppLock.external = true; askSms.launch(arrayOf(Manifest.permission.RECEIVE_SMS, Manifest.permission.READ_SMS)) }

    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.autoDetect, a.back)
        Column(Modifier.weight(1f).verticalScroll(rememberScrollState()).padding(horizontal = 16.dp).navigationBarsPadding()) {
            Spacer(Modifier.height(8.dp))
            // status hero: on/off, what it watches, how much it caught
            val nowMs = System.currentTimeMillis()
            val dayStart = java.time.LocalDate.now().atStartOfDay(ZoneId.systemDefault()).toInstant().toEpochMilli()
            val live = Money.detected.filter { !it.undone }
            val watched = Money.wallets.count { val p = Money.providerOf(it); (p.isNotBlank() && p != "none" && p in DetectPrefs.sources) || it.senders.isNotBlank() }
            Column(
                Modifier.fillMaxWidth().clip(RoundedCornerShape(26.dp))
                    .background(androidx.compose.ui.graphics.Brush.linearGradient(if (DetectPrefs.on) listOf(P.hero, P.heroEnd) else listOf(Color(0xFF6B7280), Color(0xFF9CA3AF))))
                    .padding(18.dp),
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(46.dp).clip(RoundedCornerShape(15.dp)).background(Color.White.copy(alpha = 0.18f)), contentAlignment = Alignment.Center) {
                        Icon(Icons.Outlined.Sms, null, tint = Color.White, modifier = Modifier.size(24.dp))
                    }
                    Spacer(Modifier.width(12.dp))
                    Column(Modifier.weight(1f)) {
                        Text(if (DetectPrefs.on) S.detectIsOn else S.detectIsOff, style = MaterialTheme.typography.titleMedium, color = Color.White, fontWeight = FontWeight.Bold)
                        Text(if (DetectPrefs.on) S.detectWatching(watched) else S.autoDetectDesc, style = MaterialTheme.typography.labelMedium, color = Color.White.copy(alpha = 0.82f), maxLines = 2)
                    }
                    Switch(DetectPrefs.on, { v -> DetectPrefs.updateOn(v); if (v) { if (!sms) askSmsPerms() else if (!listener) openListener() } },
                        colors = SwitchDefaults.colors(checkedThumbColor = P.hero, checkedTrackColor = Color.White, uncheckedThumbColor = Color.White, uncheckedTrackColor = Color.White.copy(alpha = 0.3f), uncheckedBorderColor = Color.Transparent))
                }
                Spacer(Modifier.height(14.dp))
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    listOf(
                        S.statToday to live.count { it.time >= dayStart },
                        S.statWeek to live.count { it.time >= nowMs - 7L * 24 * 3600_000 },
                        S.statAll to live.size,
                    ).forEach { (label, n) ->
                        Column(Modifier.weight(1f).height(58.dp).clip(RoundedCornerShape(16.dp)).background(Color.White.copy(alpha = 0.14f)), horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center) {
                            Text(digits(n), style = MaterialTheme.typography.titleMedium, color = Color.White, fontWeight = FontWeight.Bold)
                            Text(label, style = MaterialTheme.typography.labelSmall, color = Color.White.copy(alpha = 0.8f), maxLines = 1)
                        }
                    }
                }
            }

            // setup steps
            val done = listOf(sms, listener, battery).count { it }
            Row(Modifier.fillMaxWidth().padding(top = 20.dp, bottom = 8.dp, start = 4.dp, end = 4.dp), verticalAlignment = Alignment.CenterVertically) {
                Text(S.detectPermissions, style = MaterialTheme.typography.titleSmall, color = P.text, fontWeight = FontWeight.Bold, modifier = Modifier.weight(1f))
                Text(S.setupDone(done, 3), style = MaterialTheme.typography.labelMedium, color = if (done == 3) Color(0xFF1E9E61) else P.muted, fontWeight = FontWeight.SemiBold)
            }
            Box(Modifier.fillMaxWidth().height(6.dp).clip(RoundedCornerShape(3.dp)).background(P.line)) {
                Box(Modifier.fillMaxWidth(done / 3f).height(6.dp).clip(RoundedCornerShape(3.dp)).background(if (done == 3) Color(0xFF1E9E61) else P.accent))
            }
            Spacer(Modifier.height(10.dp))
            DCard {
                StepRow(1, Icons.Outlined.Sms, S.permSms, S.permSmsDesc, sms) { askSmsPerms() }
                Divider(16.dp)
                StepRow(2, Icons.Outlined.Notifications, S.permNotif, S.permNotifDesc, listener) { openListener() }
                Divider(16.dp)
                StepRow(3, Icons.Outlined.BatteryChargingFull, S.permBattery, S.permBatteryDesc, battery) { openBattery() }
            }

            // which money services: brand-coloured tiles, all the same size
            DLabel(S.detectSources)
            val provs = listOf(
                Triple("bkash", "bKash", Color(0xFFE2136E)), Triple("nagad", "Nagad", Color(0xFFEC6A1F)), Triple("rocket", "Rocket", Color(0xFF8C3494)),
                Triple("upay", "Upay", Color(0xFF1B75BB)), Triple("bank", S.bankWord, Color(0xFF0E9AA7)),
            )
            Column(verticalArrangement = Arrangement.spacedBy(8.dp)) {
                provs.chunked(3).forEach { row ->
                    Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        row.forEach { (k, label, col) ->
                            val on = k in DetectPrefs.sources
                            Column(
                                Modifier.weight(1f).height(96.dp).clip(RoundedCornerShape(20.dp))
                                    .background(if (on) col.copy(alpha = 0.10f) else P.card)
                                    .border(if (on) 1.5.dp else 1.dp, if (on) col else P.line, RoundedCornerShape(20.dp))
                                    .clickable { DetectPrefs.toggleSource(k) },
                                horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center,
                            ) {
                                Box(Modifier.size(36.dp).clip(CircleShape).background(if (on) col else P.line), contentAlignment = Alignment.Center) {
                                    if (k == "bank") Icon(Icons.Outlined.AccountBalance, null, tint = Color.White, modifier = Modifier.size(18.dp))
                                    else Text(label.take(1), style = MaterialTheme.typography.titleSmall, color = Color.White, fontWeight = FontWeight.Bold)
                                }
                                Spacer(Modifier.height(6.dp))
                                Text(label, style = MaterialTheme.typography.labelLarge, color = if (on) P.text else P.muted, fontWeight = FontWeight.SemiBold, maxLines = 1)
                                Text(if (on) S.onWord else S.offWord, style = MaterialTheme.typography.labelSmall, color = if (on) col else P.faint)
                            }
                        }
                        repeat(3 - row.size) { Spacer(Modifier.weight(1f)) }
                    }
                }
            }
            Text(if (DetectPrefs.sources.isEmpty()) S.sourcesNoneWarn else S.sourcesHint, style = MaterialTheme.typography.bodySmall,
                color = if (DetectPrefs.sources.isEmpty()) P.danger else P.muted, modifier = Modifier.padding(start = 4.dp, top = 8.dp))
            DLabel(S.simLabel)
            DCard {
                Row(Modifier.fillMaxWidth().padding(14.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                    listOf("all" to S.simBoth, "0" to "SIM 1", "1" to "SIM 2").forEach { (k, label) ->
                        val sel = DetectPrefs.sim == k
                        Text(label, style = MaterialTheme.typography.labelLarge, fontWeight = FontWeight.SemiBold, color = if (sel) P.onAccent else P.muted, maxLines = 1,
                            modifier = Modifier.weight(1f).clip(RoundedCornerShape(12.dp)).background(if (sel) P.accent else P.line.copy(alpha = 0.6f))
                                .clickable { DetectPrefs.updateSim(k) }.padding(vertical = 9.dp), textAlign = androidx.compose.ui.text.style.TextAlign.Center)
                    }
                }
            }

            DLabel(S.detectHow)
            DCard {
                DSwitch(S.detectAsk, S.detectAskDesc, DetectPrefs.ask) { DetectPrefs.updateAsk(it) }
                Divider(16.dp)
                DSwitch(S.detectSync, S.detectSyncDesc, DetectPrefs.syncBalance) { DetectPrefs.updateSyncBalance(it) }
                Divider(16.dp)
                DSwitch(S.detectAutoWallet, S.detectAutoWalletDesc, DetectPrefs.autoCreate) { DetectPrefs.updateAutoCreate(it) }
            }

            Spacer(Modifier.height(12.dp))
            Row(
                Modifier.fillMaxWidth().height(50.dp).clip(RoundedCornerShape(16.dp)).background(P.accentSoft).clickable(enabled = !importing) {
                    if (!AutoDetect.readSmsOn(ctx)) { askSmsPerms(); return@clickable }
                    if (!DetectPrefs.on) DetectPrefs.updateOn(true)
                    importing = true
                    Thread {
                        val n = AutoDetect.importInboxBlocking(ctx, 30)
                        Handler(Looper.getMainLooper()).post { importing = false; a.toast(S.importedCount(n)) }
                    }.start()
                },
                verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.Center,
            ) {
                Icon(Icons.Outlined.Download, null, tint = P.accent, modifier = Modifier.size(18.dp))
                Spacer(Modifier.width(8.dp))
                Text(if (importing) S.importingSms else S.importSms, style = MaterialTheme.typography.labelLarge, color = P.accent, fontWeight = FontWeight.SemiBold)
            }

            DLabel(S.detectTry)
            DCard {
                Column(Modifier.padding(14.dp)) {
                    OutlinedTextField(test, { test = it }, Modifier.fillMaxWidth(), placeholder = { Text(S.detectTryHint) }, minLines = 2, maxLines = 5, shape = RoundedCornerShape(14.dp), colors = fieldColors())
                    if (test.isNotBlank()) {
                        Spacer(Modifier.height(8.dp))
                        val r = remember(test) { AutoDetect.preview(test) }
                        Text(r ?: S.detectNotRecognised, style = MaterialTheme.typography.bodySmall, color = if (r != null) P.text else P.danger)
                    }
                }
            }

            DLabel(S.detectRecent)
            DCard {
                val recent = Money.detected.take(15)
                if (recent.isEmpty()) Text(S.detectNone, style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.padding(16.dp))
                recent.forEachIndexed { i, d ->
                    if (i > 0) Divider(16.dp)
                    Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 11.dp), verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            Text(d.summary, style = MaterialTheme.typography.bodyMedium, color = if (d.undone) P.faint else P.text, maxLines = 2, overflow = TextOverflow.Ellipsis)
                            val dt = Instant.ofEpochMilli(d.time).atZone(ZoneId.systemDefault())
                            Text(dateShort(dt.toLocalDate()) + " " + digits("%02d:%02d".format(dt.hour, dt.minute)) + " · " + (if (d.via == "sms") "SMS" else S.notifWord) + (if (d.undone) " · " + S.undone else ""),
                                style = MaterialTheme.typography.labelSmall, color = P.muted)
                        }
                        if (!d.undone) Text(S.undo, style = MaterialTheme.typography.labelLarge, color = P.accent, fontWeight = FontWeight.SemiBold,
                            modifier = Modifier.clip(RoundedCornerShape(10.dp)).clickable { AutoDetect.undo(ctx, d.id) }.padding(horizontal = 10.dp, vertical = 6.dp))
                    }
                }
            }

            val seen = remember(DetectPrefs.logVersion, Money.detected.size) { DetectPrefs.log() }
            if (seen.length() > 0) {
                DLabel(S.detectSeen)
                DCard {
                    for (i in 0 until minOf(seen.length(), 12)) {
                        val o = seen.getJSONObject(i)
                        if (i > 0) Divider(16.dp)
                        val st = o.optString("s")
                        val (label, color) = when (st) {
                            "added" -> S.seenAdded to Color(0xFF1E9E61)
                            "dup" -> S.seenDup to P.muted
                            "off" -> S.seenOff to P.danger
                            "asked" -> S.seenAsked to P.accent
                            "nowallet" -> S.seenNoWallet to P.danger
                            else -> S.seenUnknown to P.danger
                        }
                        Column(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 10.dp)) {
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                val dt = Instant.ofEpochMilli(o.optLong("t")).atZone(ZoneId.systemDefault())
                                Text(AutoDetect.providerName(o.optString("p")) + " · " + digits("%02d:%02d".format(dt.hour, dt.minute)), style = MaterialTheme.typography.labelMedium, color = P.muted, modifier = Modifier.weight(1f))
                                Text(label, style = MaterialTheme.typography.labelMedium, color = color, fontWeight = FontWeight.SemiBold)
                            }
                            Text(o.optString("x"), style = MaterialTheme.typography.bodySmall, color = P.text, maxLines = 2, overflow = TextOverflow.Ellipsis)
                        }
                    }
                }
            }

            Spacer(Modifier.height(14.dp))
            Row(Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(P.accentSoft).padding(12.dp), verticalAlignment = Alignment.Top) {
                Icon(Icons.Outlined.Lock, null, tint = P.accent, modifier = Modifier.size(18.dp))
                Spacer(Modifier.width(10.dp))
                Text(S.detectPrivacy, style = MaterialTheme.typography.bodySmall, color = P.text)
            }
            Spacer(Modifier.height(28.dp))
        }
    }
}

/** importInbox has to run with Money on the main thread; this waits for it from a worker thread. */
fun AutoDetect.importInboxBlocking(ctx: Context, days: Int): Int {
    val latch = java.util.concurrent.CountDownLatch(1)
    var n = 0
    Handler(Looper.getMainLooper()).post { n = try { importInbox(ctx, days) } catch (_: Exception) { 0 }; latch.countDown() }
    latch.await()
    return n
}

@Composable
private fun DCard(content: @Composable () -> Unit) {
    Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(22.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(22.dp))) { content() }
}

@Composable
private fun DLabel(text: String) {
    Text(text, style = MaterialTheme.typography.labelLarge, color = P.muted, fontWeight = FontWeight.SemiBold, modifier = Modifier.padding(start = 6.dp, top = 18.dp, bottom = 8.dp))
}

@Composable
private fun DSwitch(title: String, desc: String, checked: Boolean, onChange: (Boolean) -> Unit) {
    Row(Modifier.fillMaxWidth().clickable { onChange(!checked) }.padding(horizontal = 16.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text(title, style = MaterialTheme.typography.bodyLarge, color = P.text)
            Text(desc, style = MaterialTheme.typography.bodySmall, color = P.muted)
        }
        Spacer(Modifier.width(12.dp))
        Switch(checked, onChange, colors = SwitchDefaults.colors(checkedTrackColor = P.accent, checkedThumbColor = P.onAccent, uncheckedTrackColor = P.line, uncheckedBorderColor = P.line))
    }
}

@Composable
private fun StepRow(n: Int, icon: androidx.compose.ui.graphics.vector.ImageVector, title: String, desc: String, ok: Boolean, onClick: () -> Unit) {
    Row(Modifier.fillMaxWidth().clickable(enabled = !ok, onClick = onClick).padding(horizontal = 14.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.size(40.dp).clip(RoundedCornerShape(13.dp)).background(if (ok) Color(0xFF1E9E61).copy(alpha = 0.13f) else P.accentSoft), contentAlignment = Alignment.Center) {
            if (ok) Icon(Icons.Filled.Check, null, tint = Color(0xFF1E9E61), modifier = Modifier.size(20.dp))
            else Icon(icon, null, tint = P.accent, modifier = Modifier.size(20.dp))
        }
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text(digits(n) + ". " + title, style = MaterialTheme.typography.bodyLarge, color = P.text, fontWeight = FontWeight.SemiBold)
            Text(desc, style = MaterialTheme.typography.labelMedium, color = P.muted)
        }
        if (ok) Text(S.doneWord, style = MaterialTheme.typography.labelMedium, color = Color(0xFF1E9E61), fontWeight = FontWeight.SemiBold)
        else Text(S.allow, style = MaterialTheme.typography.labelLarge, color = P.onAccent, fontWeight = FontWeight.SemiBold,
            modifier = Modifier.clip(RoundedCornerShape(12.dp)).background(P.accent).padding(horizontal = 12.dp, vertical = 7.dp))
    }
}

@Composable
private fun PermRow(icon: ImageVector, title: String, desc: String, ok: Boolean, onClick: () -> Unit) {
    Row(Modifier.fillMaxWidth().clickable(enabled = !ok, onClick = onClick).padding(horizontal = 16.dp, vertical = 12.dp), verticalAlignment = Alignment.CenterVertically) {
        Box(Modifier.size(38.dp).clip(RoundedCornerShape(12.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
            Icon(icon, null, tint = P.accent, modifier = Modifier.size(20.dp))
        }
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text(title, style = MaterialTheme.typography.bodyLarge, color = P.text)
            Text(desc, style = MaterialTheme.typography.bodySmall, color = P.muted)
        }
        Spacer(Modifier.width(8.dp))
        if (ok) Box(Modifier.size(26.dp).clip(CircleShape).background(Color(0xFF1E9E61).copy(alpha = 0.14f)), contentAlignment = Alignment.Center) {
            Icon(Icons.Filled.Check, null, tint = Color(0xFF1E9E61), modifier = Modifier.size(16.dp))
        } else Text(S.allow, style = MaterialTheme.typography.labelLarge, color = P.onAccent, fontWeight = FontWeight.SemiBold,
            modifier = Modifier.clip(RoundedCornerShape(10.dp)).background(P.accent).padding(horizontal = 12.dp, vertical = 6.dp))
    }
}

/* ---------------------------------------------------------------- spoken / typed wallet moves */

/** "নগদ থেকে ৫০০ টাকা বের করলাম", "বিকাশে ১০০০ ঢুকালাম", "bKash to Nagad 300" → wallet entries. */
object VoiceWallet {
    class Done(val title: String, val sub: String, val duplicate: Boolean, val undo: () -> Unit)

    /** The user's wallets, plus bKash/Rocket/Upay/Nagad when no wallet follows them yet (made on first use). */
    private fun refs(): List<WalletRef> {
        val own = Money.walletRefs()
        val have = Money.wallets.map { Money.providerOf(it) }.toSet()
        val extra = buildList {
            if ("bkash" !in have) add(WalletRef("new:bkash", listOf("bkash", "বিকাশ", "বিকাস")))
            if ("rocket" !in have) add(WalletRef("new:rocket", listOf("rocket", "রকেট")))
            if ("upay" !in have) add(WalletRef("new:upay", listOf("upay")))
            // "নগদ" alone also means plain cash, so only clear forms make a new Nagad wallet
            if ("nagad" !in have) add(WalletRef("new:nagad", listOf("nagad", "নগদে", "নগদ থেকে", "নগদ অ্যাকাউন্ট", "নগদ একাউন্ট", "নাগাদ")))
        }
        return own + extra
    }

    fun parse(text: String): WalletCmd? = try { WalletVoice.parse(text, refs(), Money.CASH) } catch (_: Exception) { null }
    /** A wallet move whose wallet wasn't understood ("?" in its place). */
    fun unresolved(text: String): WalletCmd? = try { WalletVoice.unresolved(text, Money.CASH) } catch (_: Exception) { null }
    /** Fills the "?" with the wallet the user picked. */
    fun pick(c: WalletCmd, walletId: String): WalletCmd = c.copy(from = if (c.from == "?") walletId else c.from, to = if (c.to == "?") walletId else c.to)

    private fun real(id: String?): String? {
        if (id == null || !id.startsWith("new:")) return id
        val p = id.removePrefix("new:")
        Money.wallets.firstOrNull { Money.providerOf(it) == p }?.let { return it.id }
        val w = Wallet("w" + Money.newId(), AutoDetect.providerName(p), "mobile", 0.0, p)
        Money.upsertWallet(w)
        return w.id
    }

    fun apply(c: WalletCmd, date: LocalDate): Done {
        val time = if (date == LocalDate.now()) System.currentTimeMillis() else millisOf(date)
        val from = real(c.from); val to = real(c.to)
        val cur = resolveCurrency(c.currency); val rate = Fx.lockKey()
        val main = (if (c.move == WalletMove.RECEIVED || c.move == WalletMove.CASH_IN) to else from) ?: to ?: Money.CASH
        // the same money already came in from an SMS / notification a little while ago
        val dup = Money.detected.firstOrNull { d ->
            !d.undone && (d.wallet == from || d.wallet == to) && kotlin.math.abs(d.amount - c.amount) < 0.01 && kotlin.math.abs(d.time - time) < 6 * 3600_000L
        }
        if (dup != null) {
            // "ক্যাশ থেকে নগদে ঢুকালাম" after the SMS already added it as money-in: turn that into a move from hand cash
            val fromCash = from == Money.CASH && (c.move == WalletMove.TRANSFER || c.move == WalletMove.CASH_IN)
            if (!fromCash) return Done(S.alreadyDetected, dup.summary, true) {}
            dup.parts.filter { it.first == "i" }.forEach { (_, id) -> Money.incomes.removeAll { it.id == id }; Money.sources.remove("i:$id") }
        }
        val amount = moneyIn(c.amount, cur)
        when (c.move) {
            WalletMove.CASH_OUT, WalletMove.CASH_IN, WalletMove.TRANSFER -> {
                val f = from ?: Money.CASH; val tt = to ?: Money.CASH
                val note = when (c.move) {
                    WalletMove.CASH_OUT -> S.cashOutNote(Money.walletName(f))
                    WalletMove.CASH_IN -> S.cashInNote(Money.walletName(tt))
                    else -> ""
                }
                val t = Transfer(Money.newId(), f, tt, c.amount, cur, time, note, rate)
                Money.addTransfer(t, "voice")
                return Done(Money.walletName(f) + " → " + Money.walletName(tt) + " " + amount,
                    walletLine(f) + "  ·  " + walletLine(tt), false) { Money.deleteTransfer(t.id) }
            }
            WalletMove.RECEIVED -> {
                val w = to ?: Money.CASH
                val i = Income(Money.newId(), if (c.party.isNotBlank()) S.receivedFrom(c.party) else S.receivedIn(Money.walletName(w)), c.amount, cur, w, time, rate, kind = "in")
                Money.addIncome(i); Money.markSource("i", i.id, "voice")
                return Done(S.moneyInAdded(Money.walletName(w)) + " +" + amount, walletLine(w), false) { Money.deleteIncome(i.id) }
            }
            WalletMove.SEND -> {
                val w = from ?: main
                val e = Expense(Store.newId(), if (c.party.isNotBlank()) S.sentTo(c.party) else S.sendMoney, c.amount, "other", time, currency = cur, rateDate = rate, wallet = w)
                Store.add(e); Money.markSource("e", e.id, "voice")
                return Done(S.addedItems(1) + " " + amount, walletLine(w), false) { Store.delete(e.id) }
            }
        }
    }

    private fun walletLine(id: String) = Money.walletName(id) + ": " + money(Money.balance(id))
}
