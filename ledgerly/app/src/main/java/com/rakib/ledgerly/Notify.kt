package com.rakib.ledgerly

import android.Manifest
import android.app.AlarmManager
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.appwidget.AppWidgetManager
import android.appwidget.AppWidgetProvider
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.os.Build
import android.widget.RemoteViews
import androidx.compose.ui.graphics.toArgb
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import java.time.LocalDate
import java.time.LocalDateTime
import java.time.LocalTime
import java.time.YearMonth
import java.time.ZoneId

/** Something to do when the app is opened from a notification or the widget ("voice", "add", "money"). */
object Launch {
    const val EXTRA = "ledgerly.action"
    var pending by mutableStateOf<String?>(null)
    fun take(intent: Intent?) { intent?.getStringExtra(EXTRA)?.let { pending = it; intent.removeExtra(EXTRA) } }

    fun pi(ctx: Context, action: String, code: Int): PendingIntent {
        val i = Intent(ctx, MainActivity::class.java).putExtra(EXTRA, action)
            .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_SINGLE_TOP)
        return PendingIntent.getActivity(ctx, code, i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    }
}

object Notify {
    private const val CHANNEL = "ledgerly_main"

    fun allowed(ctx: Context) = Build.VERSION.SDK_INT < 33 ||
        ContextCompat.checkSelfPermission(ctx, Manifest.permission.POST_NOTIFICATIONS) == PackageManager.PERMISSION_GRANTED

    private fun channel(ctx: Context) {
        if (Build.VERSION.SDK_INT >= 26) {
            val nm = ctx.getSystemService(NotificationManager::class.java)
            if (nm.getNotificationChannel(CHANNEL) == null) {
                nm.createNotificationChannel(NotificationChannel(CHANNEL, S.notifChannel, NotificationManager.IMPORTANCE_DEFAULT))
            }
        }
    }

    @android.annotation.SuppressLint("MissingPermission")
    fun show(ctx: Context, id: Int, title: String, text: String, action: String = "open") {
        if (!allowed(ctx)) return
        channel(ctx)
        val n = NotificationCompat.Builder(ctx, CHANNEL)
            .setSmallIcon(R.drawable.ic_notify)
            .setContentTitle(title)
            .setContentText(text)
            .setStyle(NotificationCompat.BigTextStyle().bigText(text))
            .setContentIntent(Launch.pi(ctx, action, 100 + id))
            .setAutoCancel(true)
            .build()
        try { NotificationManagerCompat.from(ctx).notify(id, n) } catch (_: Exception) { }
    }
}

/** One gentle daily check at the chosen time: "logged today?", bills due tomorrow, debts due today. */
object Reminders {
    private const val ACTION = "com.rakib.ledgerly.DAILY"

    fun schedule(ctx: Context) {
        val am = ctx.getSystemService(AlarmManager::class.java) ?: return
        val pi = PendingIntent.getBroadcast(ctx, 7, Intent(ctx, ReminderReceiver::class.java).setAction(ACTION), PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
        am.cancel(pi)
        if (!Prefs.reminderOn && !Prefs.billAlerts) return
        val (h, m) = Prefs.reminderTime.split(":").let { (it.getOrNull(0)?.toIntOrNull() ?: 21) to (it.getOrNull(1)?.toIntOrNull() ?: 0) }
        var at = LocalDateTime.of(LocalDate.now(), LocalTime.of(h.coerceIn(0, 23), m.coerceIn(0, 59)))
        if (!at.isAfter(LocalDateTime.now())) at = at.plusDays(1)
        val ms = at.atZone(ZoneId.systemDefault()).toInstant().toEpochMilli()
        am.setInexactRepeating(AlarmManager.RTC_WAKEUP, ms, AlarmManager.INTERVAL_DAY, pi)
    }

    fun runChecks(ctx: Context) {
        val today = LocalDate.now()
        Money.postDueBills(today)
        if (Prefs.reminderOn && Store.day(today).isEmpty()) {
            Notify.show(ctx, 1, S.reminderTitle, S.reminderText, "voice")
        }
        if (Prefs.billAlerts) {
            val tomorrow = today.plusDays(1)
            val due = Money.bills.filter { it.active && !it.income && Money.nextDate(it, today) == tomorrow }
            if (due.isNotEmpty()) Notify.show(ctx, 2, S.billsTomorrow, due.joinToString(" · ") { it.item + " " + money(it.amount) }, "money")
            val debts = Money.debts.filter { !it.settled && it.due == today.toString() }
            if (debts.isNotEmpty()) Notify.show(ctx, 3, S.debtsDueToday, debts.joinToString(" · ") { it.person + " " + money(it.amount) }, "money")
        }
        Widget.refresh(ctx)
    }
}

class ReminderReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        Boot.ensure(ctx)
        when (intent.action) {
            Intent.ACTION_BOOT_COMPLETED, Intent.ACTION_MY_PACKAGE_REPLACED -> Reminders.schedule(ctx)
            else -> Reminders.runChecks(ctx)
        }
    }
}

/** Home-screen widgets, four styles. All share the app's colour; the mic opens quick voice right on the home screen. */
class LedgerlyWidget : AppWidgetProvider() {
    override fun onUpdate(ctx: Context, mgr: AppWidgetManager, ids: IntArray) { Boot.ensure(ctx); ids.forEach { mgr.updateAppWidget(it, Widget.today(ctx)) } }
}
class VoiceWidget : AppWidgetProvider() {
    override fun onUpdate(ctx: Context, mgr: AppWidgetManager, ids: IntArray) { Boot.ensure(ctx); ids.forEach { mgr.updateAppWidget(it, Widget.voice(ctx)) } }
}
class MonthWidget : AppWidgetProvider() {
    override fun onUpdate(ctx: Context, mgr: AppWidgetManager, ids: IntArray) { Boot.ensure(ctx); ids.forEach { mgr.updateAppWidget(it, Widget.month(ctx)) } }
}
class BalanceWidget : AppWidgetProvider() {
    override fun onUpdate(ctx: Context, mgr: AppWidgetManager, ids: IntArray) { Boot.ensure(ctx); ids.forEach { mgr.updateAppWidget(it, Widget.balance(ctx)) } }
}

object Widget {
    private fun hero(): Int = paletteFor(Prefs.palette, false).hero.toArgb()

    /** Quick voice over the home screen (no app window). */
    fun voicePi(ctx: Context, code: Int): PendingIntent {
        val i = Intent(ctx, VoiceActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK)
        return PendingIntent.getActivity(ctx, code, i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    }

    private fun tint(v: RemoteViews) {
        v.setInt(R.id.w_bg, "setColorFilter", hero())
        try { v.setInt(R.id.w_mic_icon, "setColorFilter", hero()) } catch (_: Exception) { }
    }

    fun today(ctx: Context): RemoteViews {
        val today = LocalDate.now()
        val v = RemoteViews(ctx.packageName, R.layout.widget_today)
        tint(v)
        v.setTextViewText(R.id.w_title, S.todaySpending)
        v.setTextViewText(R.id.w_today, money(Store.day(today).total()))
        v.setTextViewText(R.id.w_month, S.thisMonth + " · " + money(Store.inMonth(YearMonth.from(today)).total()))
        v.setOnClickPendingIntent(R.id.w_root, Launch.pi(ctx, "open", 11))
        v.setOnClickPendingIntent(R.id.w_mic, voicePi(ctx, 12))
        v.setOnClickPendingIntent(R.id.w_add, Launch.pi(ctx, "add", 13))
        return v
    }

    fun voice(ctx: Context): RemoteViews {
        val v = RemoteViews(ctx.packageName, R.layout.widget_voice)
        v.setInt(R.id.w_bg, "setColorFilter", hero())
        v.setOnClickPendingIntent(R.id.w_root, voicePi(ctx, 21))
        return v
    }

    fun month(ctx: Context): RemoteViews {
        val today = LocalDate.now()
        val ym = YearMonth.from(today)
        val spent = Store.inMonth(ym).total()
        val v = RemoteViews(ctx.packageName, R.layout.widget_month)
        tint(v)
        v.setTextViewText(R.id.w_title, S.todaySpending)
        v.setTextViewText(R.id.w_today, money(Store.day(today).total()))
        v.setTextViewText(R.id.w_month, S.thisMonth + " · " + money(spent))
        val limit = Money.budgets["all"]
        if (limit != null && limit > 0) {
            v.setProgressBar(R.id.w_progress, 100, ((spent / limit) * 100).toInt().coerceIn(0, 100), false)
            v.setTextViewText(R.id.w_budget, if (spent > limit) S.overBy(money(spent - limit)) else S.leftAmount(money(limit - spent)))
        } else {
            val days = today.dayOfMonth
            v.setProgressBar(R.id.w_progress, ym.lengthOfMonth(), days, false)
            v.setTextViewText(R.id.w_budget, S.dailyAverage + " · " + money(spent / days))
        }
        v.setOnClickPendingIntent(R.id.w_root, Launch.pi(ctx, "open", 31))
        v.setOnClickPendingIntent(R.id.w_mic, voicePi(ctx, 32))
        v.setOnClickPendingIntent(R.id.w_add, Launch.pi(ctx, "add", 33))
        return v
    }

    fun balance(ctx: Context): RemoteViews {
        val ym = YearMonth.now()
        val v = RemoteViews(ctx.packageName, R.layout.widget_balance)
        tint(v)
        v.setTextViewText(R.id.w_title, S.totalBalance)
        v.setTextViewText(R.id.w_today, money(Money.totalBalance()))
        v.setTextViewText(R.id.w_in, "↑ " + money(Money.incomeIn(ym)))
        v.setTextViewText(R.id.w_out, "↓ " + money(Money.spentIn(ym)))
        v.setOnClickPendingIntent(R.id.w_root, Launch.pi(ctx, "money", 41))
        v.setOnClickPendingIntent(R.id.w_mic, voicePi(ctx, 42))
        return v
    }

    fun refresh(ctx: Context) {
        try {
            val mgr = AppWidgetManager.getInstance(ctx)
            fun upd(cls: Class<*>, make: () -> RemoteViews) {
                val ids = mgr.getAppWidgetIds(ComponentName(ctx, cls))
                if (ids.isNotEmpty()) { val rv = make(); ids.forEach { mgr.updateAppWidget(it, rv) } }
            }
            upd(LedgerlyWidget::class.java) { today(ctx) }
            upd(VoiceWidget::class.java) { voice(ctx) }
            upd(MonthWidget::class.java) { month(ctx) }
            upd(BalanceWidget::class.java) { balance(ctx) }
        } catch (_: Exception) { }
    }
}
