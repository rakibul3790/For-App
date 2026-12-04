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
            val loans = Money.loans.filter { it.paid < it.months && it.day == tomorrow.dayOfMonth }
            if (loans.isNotEmpty()) Notify.show(ctx, 5, S.emiTomorrow, loans.joinToString(" · ") { it.name + " " + money(Loans.emi(it)) }, "money")
            val soon = Money.debts.filter { !it.settled && it.due == tomorrow.toString() }
            if (soon.isNotEmpty()) Notify.show(ctx, 6, S.debtsDueTomorrow, soon.joinToString(" · ") { it.person + " " + money(it.amount) }, "money")
        }
        Widget.refresh(ctx)
    }
}

class ReminderReceiver : BroadcastReceiver() {
    override fun onReceive(ctx: Context, intent: Intent) {
        Boot.ensure(ctx)
        when (intent.action) {
            Intent.ACTION_BOOT_COMPLETED, Intent.ACTION_MY_PACKAGE_REPLACED -> { Reminders.schedule(ctx); DebtReminders.syncAll(ctx) }
            else -> Reminders.runChecks(ctx)
        }
    }
}

/** Home-screen widgets, four styles. All share the app's colour; the mic opens quick voice right on the home screen. */
/** The one Ledgerly widget: its look changes with its size (see [Widget.Size]). */
class LedgerlyWidget : AppWidgetProvider() {
    override fun onUpdate(ctx: Context, mgr: AppWidgetManager, ids: IntArray) { Boot.ensure(ctx); ids.forEach { Widget.update(ctx, mgr, it) } }
    override fun onAppWidgetOptionsChanged(ctx: Context, mgr: AppWidgetManager, id: Int, options: android.os.Bundle) { Boot.ensure(ctx); Widget.update(ctx, mgr, id) }
}

object Widget {
    /** 1×1 mic · 2×1 today · 4×1 today + buttons · 2×2 today + month · 4×2 month & budget · 4×3 everything. */
    enum class Size(val layout: Int, val minW: Float, val minH: Float) {
        MIC(R.layout.widget_a_mic, 40f, 40f),
        SMALL(R.layout.widget_a_small, 130f, 40f),
        WIDE(R.layout.widget_a_wide, 235f, 40f),
        SQUARE(R.layout.widget_a_square, 130f, 160f),
        LARGE(R.layout.widget_a_large, 235f, 160f),
        XL(R.layout.widget_a_xl, 235f, 300f),
    }

    private fun palette() = paletteFor(Prefs.palette, false)
    private fun hero(): Int = palette().hero.toArgb()
    private fun background(): Int = when (Prefs.palette) {
        "emerald" -> R.drawable.widget_bg_emerald
        "indigo" -> R.drawable.widget_bg_indigo
        "coral" -> R.drawable.widget_bg_coral
        "plum" -> R.drawable.widget_bg_plum
        else -> R.drawable.widget_bg_gold
    }

    /** Quick voice over the home screen (no app window). */
    fun voicePi(ctx: Context, code: Int): PendingIntent {
        val i = Intent(ctx, VoiceActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK or Intent.FLAG_ACTIVITY_CLEAR_TASK)
        return PendingIntent.getActivity(ctx, code, i, PendingIntent.FLAG_UPDATE_CURRENT or PendingIntent.FLAG_IMMUTABLE)
    }

    /** Pre-Android 12: pick the look from the size the launcher reports. */
    fun sizeFor(wDp: Int, hDp: Int): Size = when {
        wDp <= 0 || hDp <= 0 -> Size.WIDE
        wDp < 130 -> Size.MIC
        hDp < 160 -> if (wDp < 235) Size.SMALL else Size.WIDE
        hDp < 300 -> if (wDp < 235) Size.SQUARE else Size.LARGE
        else -> if (wDp < 235) Size.SQUARE else Size.XL
    }

    fun build(ctx: Context, size: Size): RemoteViews {
        val today = LocalDate.now()
        val ym = YearMonth.from(today)
        val spent = Store.inMonth(ym).total()
        val v = RemoteViews(ctx.packageName, size.layout)
        v.setImageViewResource(R.id.w_bg, background())
        v.setInt(R.id.w_mic_icon, "setColorFilter", hero())
        v.setOnClickPendingIntent(R.id.w_mic, voicePi(ctx, 12))
        if (size == Size.MIC) { v.setOnClickPendingIntent(R.id.w_root, voicePi(ctx, 11)); return v }
        v.setOnClickPendingIntent(R.id.w_root, Launch.pi(ctx, "open", 11))
        v.setTextViewText(R.id.w_title, S.todaySpending)
        v.setTextViewText(R.id.w_today, money(Store.day(today).total()))
        if (size == Size.SMALL) return v
        v.setOnClickPendingIntent(R.id.w_add, Launch.pi(ctx, "add", 13))
        v.setTextViewText(R.id.w_month, S.thisMonth + " · " + money(spent))
        if (size == Size.WIDE) return v

        val limit = Money.budgets["all"]
        if (limit != null && limit > 0) {
            v.setProgressBar(R.id.w_progress, 100, ((spent / limit) * 100).toInt().coerceIn(0, 100), false)
            if (size != Size.SQUARE) v.setTextViewText(R.id.w_budget, if (spent > limit) S.overBy(money(spent - limit)) else S.leftAmount(money(limit - spent)))
        } else {
            v.setProgressBar(R.id.w_progress, ym.lengthOfMonth(), today.dayOfMonth, false)
            if (size != Size.SQUARE) v.setTextViewText(R.id.w_budget, S.dailyAverage + " · " + money(spent / today.dayOfMonth))
        }
        if (size == Size.SQUARE) return v
        v.setTextViewText(R.id.w_in, "↑ " + money(Money.incomeIn(ym)))
        v.setTextViewText(R.id.w_out, "↓ " + money(Money.spentIn(ym)))
        // wallet balances (hidden wallets stay hidden)
        val shown = Money.wallets.filter { !it.hidden }.sortedByDescending { Money.balance(it.id) }.take(3)
        v.setTextViewText(R.id.w_wallets, shown.joinToString("  ·  ") { Money.walletName(it.id) + " " + money(Money.balance(it.id)) })
        v.setOnClickPendingIntent(R.id.w_wallets, Launch.pi(ctx, "money", 42))
        if (size == Size.LARGE) return v

        v.setTextViewText(R.id.w_bal, S.totalBalance + " · " + money(Money.totalBalance()))
        v.setOnClickPendingIntent(R.id.w_bal, Launch.pi(ctx, "money", 41))
        val recent = Store.expenses.sortedByDescending { it.time }.take(3)
        v.setTextViewText(R.id.w_recent, if (recent.isEmpty()) S.widgetNothingYet else S.widgetRecent)
        listOf(Triple(R.id.w_r1, R.id.w_r1n, R.id.w_r1a), Triple(R.id.w_r2, R.id.w_r2n, R.id.w_r2a), Triple(R.id.w_r3, R.id.w_r3n, R.id.w_r3a)).forEachIndexed { i, (row, n, a) ->
            val e = recent.getOrNull(i)
            if (e == null) v.setViewVisibility(row, android.view.View.GONE)
            else {
                v.setViewVisibility(row, android.view.View.VISIBLE)
                v.setTextViewText(n, e.item.ifBlank { S.categoryName(Category.of(e.category)) })
                v.setTextViewText(a, money(e.shown))
            }
        }
        return v
    }

    /** Android 12+: hand the launcher every look and let it switch as the widget is resized. */
    fun adaptive(ctx: Context, mgr: AppWidgetManager, id: Int): RemoteViews =
        if (Build.VERSION.SDK_INT >= 31) {
            RemoteViews(Size.entries.associate { android.util.SizeF(it.minW, it.minH) to build(ctx, it) })
        } else {
            val o = mgr.getAppWidgetOptions(id)
            build(ctx, sizeFor(o.getInt(AppWidgetManager.OPTION_APPWIDGET_MIN_WIDTH), o.getInt(AppWidgetManager.OPTION_APPWIDGET_MAX_HEIGHT)))
        }

    fun update(ctx: Context, mgr: AppWidgetManager, id: Int) {
        try { mgr.updateAppWidget(id, adaptive(ctx, mgr, id)) } catch (_: Exception) { }
    }

    fun refresh(ctx: Context) {
        try {
            val mgr = AppWidgetManager.getInstance(ctx)
            mgr.getAppWidgetIds(ComponentName(ctx, LedgerlyWidget::class.java)).forEach { update(ctx, mgr, it) }
        } catch (_: Exception) { }
    }
}
