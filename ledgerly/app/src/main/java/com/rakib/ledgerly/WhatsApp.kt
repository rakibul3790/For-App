package com.rakib.ledgerly

import android.Manifest
import android.app.AlarmManager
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
import android.provider.ContactsContract
import androidx.activity.compose.rememberLauncherForActivityResult
import androidx.activity.result.contract.ActivityResultContracts
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Switch
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.focus.onFocusChanged
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext
import java.time.Instant
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.LocalTime
import java.time.ZoneId

private val WaGreen = Color(0xFF25D366)

/* ================================================================ contacts (WhatsApp ones first) */

class PhoneContact(val name: String, val phone: String, val whatsapp: Boolean)

object Contacts {
    fun allowed(ctx: Context) = ContextCompat.checkSelfPermission(ctx, Manifest.permission.READ_CONTACTS) == PackageManager.PERMISSION_GRANTED

    /** Every contact with a number; the ones on WhatsApp / WhatsApp Business are marked. */
    fun load(ctx: Context): List<PhoneContact> {
        if (!allowed(ctx)) return emptyList()
        val wa = HashMap<String, String>()   // number key → name
        try {
            ctx.contentResolver.query(ContactsContract.Data.CONTENT_URI, arrayOf(ContactsContract.Data.DISPLAY_NAME, ContactsContract.Data.DATA1, ContactsContract.Data.MIMETYPE),
                "${ContactsContract.Data.MIMETYPE} IN (?, ?)", arrayOf("vnd.android.cursor.item/vnd.com.whatsapp.profile", "vnd.android.cursor.item/vnd.com.whatsapp.w4b.profile"), null)?.use { c ->
                while (c.moveToNext()) {
                    val num = (c.getString(1) ?: "").substringBefore("@")
                    if (num.isNotBlank()) wa[Money.senderKey(num)] = c.getString(0) ?: ""
                }
            }
        } catch (_: Exception) { }
        val out = LinkedHashMap<String, PhoneContact>()
        try {
            ctx.contentResolver.query(ContactsContract.CommonDataKinds.Phone.CONTENT_URI, arrayOf(ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME, ContactsContract.CommonDataKinds.Phone.NUMBER), null, null,
                "${ContactsContract.CommonDataKinds.Phone.DISPLAY_NAME} ASC")?.use { c ->
                while (c.moveToNext()) {
                    val name = c.getString(0) ?: continue; val num = c.getString(1) ?: continue
                    val k = Money.senderKey(num)
                    if (k in out) continue
                    out[k] = PhoneContact(name, num.filter { it.isDigit() || it == '+' }, k in wa)
                }
            }
        } catch (_: Exception) { }
        // WhatsApp numbers that aren't saved as phone contacts
        wa.forEach { (k, n) -> if (k !in out) out[k] = PhoneContact(n.ifBlank { k }, k, true) }
        return out.values.sortedWith(compareByDescending<PhoneContact> { it.whatsapp }.thenBy { it.name.lowercase() })
    }
}

/** "01712-345678" → "8801712345678" (what WhatsApp wants). */
fun waNumber(raw: String): String {
    val d = raw.filter { it.isDigit() }
    return when {
        d.startsWith("880") -> d
        d.startsWith("01") && d.length == 11 -> "88$d"
        d.length == 10 && d.startsWith("1") -> "880$d"
        else -> d
    }
}

/* ================================================================ sending */

object WaClient {
    /** Opens WhatsApp with the message written (the user only taps Send). */
    fun chatIntent(phone: String, text: String): Intent =
        Intent(Intent.ACTION_VIEW, Uri.parse("https://wa.me/" + waNumber(phone) + "?text=" + Uri.encode(text))).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)

    fun manualText(d: Debt): String {
        val due = runCatching { dateFull(LocalDate.parse(d.due)) }.getOrNull() ?: ""
        return if (d.theyOwe) S.reminderMsg(d.person, money(d.amount), due) else S.updateMsg(d.person, money(d.amount), due)
    }
}

/* ================================================================ scheduling */

object DebtReminders {
    private const val CHANNEL = "debt_reminders"

    private fun pi(ctx: Context, id: Long): PendingIntent =
        PendingIntent.getBroadcast(ctx, (4_000_000 + id % 1_000_000).toInt(), Intent(ctx, DebtReminderReceiver::class.java).putExtra("id", id), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)

    fun sync(ctx: Context, d: Debt) {
        val am = ctx.getSystemService(AlarmManager::class.java) ?: return
        am.cancel(pi(ctx, d.id))
        if (d.settled || d.reminded || d.remindAt <= 0L) return
        val at = maxOf(d.remindAt, System.currentTimeMillis() + 5_000)
        am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, pi(ctx, d.id))
    }

    fun syncAll(ctx: Context) { Money.debts.forEach { sync(ctx, it) } }

    fun cancel(ctx: Context, id: Long) { ctx.getSystemService(AlarmManager::class.java)?.cancel(pi(ctx, id)) }

    /** At the reminder time: a notification; tapping it opens the person's WhatsApp chat with the message written. */
    fun fire(ctx: Context, id: Long) {
        Boot.ensure(ctx)
        val d = Money.debts.firstOrNull { it.id == id } ?: return
        if (d.settled || d.reminded) return
        android.os.Handler(android.os.Looper.getMainLooper()).post {
            val i = Money.debts.indexOfFirst { it.id == id }
            if (i >= 0) { Money.debts[i] = Money.debts[i].copy(reminded = true); Money.save() }
            notify(ctx, d)
        }
    }

    private fun notify(ctx: Context, d: Debt) {
        if (Build.VERSION.SDK_INT >= 26) {
            val nm = ctx.getSystemService(NotificationManager::class.java)
            if (nm.getNotificationChannel(CHANNEL) == null) nm.createNotificationChannel(NotificationChannel(CHANNEL, S.debtReminderChannel, NotificationManager.IMPORTANCE_HIGH))
        }
        val b = NotificationCompat.Builder(ctx, CHANNEL).setSmallIcon(R.drawable.ic_notify).setAutoCancel(true)
        run {
            val open = if (d.phone.isNotBlank()) PendingIntent.getActivity(ctx, (d.id % 100000).toInt(), WaClient.chatIntent(d.phone, WaClient.manualText(d)), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
                else Launch.pi(ctx, "money", (d.id % 100000).toInt())
            b.setContentTitle(S.waRemindTitle(d.person)).setContentText(if (d.phone.isNotBlank()) S.waTapToSend else S.waNoNumber)
                .setStyle(NotificationCompat.BigTextStyle().bigText(WaClient.manualText(d)))
                .setContentIntent(open).setPriority(NotificationCompat.PRIORITY_HIGH)
        }
        if (Build.VERSION.SDK_INT >= 33 && ContextCompat.checkSelfPermission(ctx, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED) return
        try { NotificationManagerCompat.from(ctx).notify((7000 + d.id % 100000).toInt(), b.build()) } catch (_: SecurityException) { }
    }
}

class DebtReminderReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        val id = intent.getLongExtra("id", -1L)
        if (id < 0) return
        val pending = goAsync()
        Thread { try { DebtReminders.fire(ctx.applicationContext, id) } finally { pending.finish() } }.start()
    }
}

/* ================================================================ UI: name with contact suggestions + reminder */

/** Name field that suggests contacts (WhatsApp ones marked); a typed name that matches nothing is fine too. */
@Composable
fun PersonField(name: String, phone: String, onChange: (name: String, phone: String) -> Unit) {
    val ctx = LocalContext.current
    var allowed by remember { mutableStateOf(Contacts.allowed(ctx)) }
    var all by remember { mutableStateOf<List<PhoneContact>>(emptyList()) }
    var focused by remember { mutableStateOf(false) }
    val ask = rememberLauncherForActivityResult(ActivityResultContracts.RequestPermission()) { allowed = it }
    LaunchedEffect(allowed) { if (allowed) all = withContext(Dispatchers.IO) { Contacts.load(ctx) } }
    PField(name, { onChange(it, phone) }, S.person, modifier = Modifier.fillMaxWidth().padding(bottom = 6.dp).onFocusChanged { focused = it.isFocused })
    val q = name.trim().lowercase()
    val hits = if (q.isEmpty() || !focused) emptyList() else all.filter { it.name.lowercase().contains(q) || it.phone.contains(q) }.take(6)
    if (hits.isNotEmpty() && !(hits.size == 1 && hits[0].name == name && hits[0].phone == phone)) {
        Column(Modifier.fillMaxWidth().padding(bottom = 8.dp).clip(RoundedCornerShape(16.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(16.dp))) {
            hits.forEachIndexed { i, c ->
                if (i > 0) Box(Modifier.padding(horizontal = 14.dp).fillMaxWidth().height(1.dp).background(P.line))
                Row(Modifier.fillMaxWidth().clickable { onChange(c.name, c.phone); focused = false }.padding(horizontal = 14.dp, vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(34.dp).clip(CircleShape).background(if (c.whatsapp) WaGreen.copy(alpha = 0.15f) else P.accentSoft), contentAlignment = Alignment.Center) {
                        Text(c.name.take(1).uppercase(), style = MaterialTheme.typography.labelLarge, color = if (c.whatsapp) WaGreen else P.accent, fontWeight = FontWeight.Bold)
                    }
                    Spacer(Modifier.width(10.dp))
                    Column(Modifier.weight(1f)) {
                        Text(c.name, style = MaterialTheme.typography.bodyMedium, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Text(c.phone, style = MaterialTheme.typography.labelSmall, color = P.muted)
                    }
                    if (c.whatsapp) Text("WhatsApp", style = MaterialTheme.typography.labelSmall, color = WaGreen, fontWeight = FontWeight.SemiBold)
                }
            }
        }
    }
    if (!allowed) Text(S.contactsAllow, style = MaterialTheme.typography.labelLarge, color = P.accent,
        modifier = Modifier.padding(bottom = 8.dp).clip(RoundedCornerShape(10.dp)).clickable { AppLock.external = true; ask.launch(Manifest.permission.READ_CONTACTS) }.padding(vertical = 4.dp, horizontal = 2.dp))
    PField(phone, { onChange(name, it.filter { ch -> ch.isDigit() || ch == '+' }) }, S.waNumberLabel, number = true)
}


/** Reminder on/off, date and time, and what will be sent. */
@Composable
fun ReminderFields(on: Boolean, at: Long, onChange: (on: Boolean, at: Long) -> Unit) {
    val ctx = LocalContext.current
    val dt = if (at > 0) Instant.ofEpochMilli(at).atZone(ZoneId.systemDefault()).toLocalDateTime() else LocalDateTime.of(LocalDate.now().plusDays(1), LocalTime.of(10, 0))
    Column(Modifier.fillMaxWidth().padding(bottom = 10.dp).clip(RoundedCornerShape(18.dp)).background(WaGreen.copy(alpha = 0.07f)).border(1.dp, WaGreen.copy(alpha = 0.3f), RoundedCornerShape(18.dp)).padding(14.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Icon(Icons.Outlined.NotificationsActive, null, tint = WaGreen, modifier = Modifier.size(20.dp))
            Spacer(Modifier.width(10.dp))
            Column(Modifier.weight(1f)) {
                Text(S.waReminder, style = MaterialTheme.typography.bodyLarge, color = P.text, fontWeight = FontWeight.SemiBold)
                Text(S.waManualNote, style = MaterialTheme.typography.labelMedium, color = P.muted)
            }
            Switch(on, { v -> onChange(v, if (v && at <= 0) dt.atZone(ZoneId.systemDefault()).toInstant().toEpochMilli() else at) })
        }
        if (on) {
            Spacer(Modifier.height(10.dp))
            Row(horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                Text(dateMedium(dt.toLocalDate()), style = MaterialTheme.typography.labelLarge, color = P.text, textAlign = androidx.compose.ui.text.style.TextAlign.Center,
                    modifier = Modifier.weight(1f).clip(RoundedCornerShape(12.dp)).background(P.card).clickable {
                        android.app.DatePickerDialog(ctx, { _, y, m, d -> onChange(true, LocalDateTime.of(LocalDate.of(y, m + 1, d), dt.toLocalTime()).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()) },
                            dt.year, dt.monthValue - 1, dt.dayOfMonth).show()
                    }.padding(vertical = 10.dp))
                Text(digits("%02d:%02d".format(dt.hour, dt.minute)), style = MaterialTheme.typography.labelLarge, color = P.text, textAlign = androidx.compose.ui.text.style.TextAlign.Center,
                    modifier = Modifier.weight(1f).clip(RoundedCornerShape(12.dp)).background(P.card).clickable {
                        android.app.TimePickerDialog(ctx, { _, h, mi -> onChange(true, LocalDateTime.of(dt.toLocalDate(), LocalTime.of(h, mi)).atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()) },
                            dt.hour, dt.minute, false).show()
                    }.padding(vertical = 10.dp))
            }
        }
    }
}
