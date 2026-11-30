package com.rakib.freelancerhisab.service

import android.Manifest
import android.app.Notification
import android.app.NotificationChannel
import android.app.NotificationManager
import android.app.PendingIntent
import android.app.Service
import android.content.BroadcastReceiver
import android.content.ComponentName
import android.content.Context
import android.content.Intent
import android.content.pm.PackageManager
import android.content.pm.ServiceInfo
import android.os.Build
import android.os.IBinder
import android.provider.Settings
import android.provider.Telephony
import android.service.notification.NotificationListenerService
import android.service.notification.StatusBarNotification
import androidx.core.app.NotificationCompat
import androidx.core.app.NotificationManagerCompat
import androidx.core.content.ContextCompat
import com.rakib.freelancerhisab.MainActivity
import com.rakib.freelancerhisab.R
import com.rakib.freelancerhisab.data.AutoSaved
import com.rakib.freelancerhisab.data.HisabRepository
import com.rakib.freelancerhisab.data.Prefs
import com.rakib.freelancerhisab.ui.formatMoney
import com.rakib.freelancerhisab.ui.typeLabelRes
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.cancel
import kotlinx.coroutines.launch

object Notifier {
    const val CH_SERVICE = "autodetect"
    const val CH_SAVED = "saved"

    fun createChannels(context: Context) {
        if (Build.VERSION.SDK_INT < 26) return
        val nm = context.getSystemService(NotificationManager::class.java)
        nm.createNotificationChannel(
            NotificationChannel(CH_SERVICE, context.getString(R.string.ch_service), NotificationManager.IMPORTANCE_MIN)
        )
        nm.createNotificationChannel(
            NotificationChannel(CH_SAVED, context.getString(R.string.ch_saved), NotificationManager.IMPORTANCE_DEFAULT)
        )
    }

    private fun openApp(context: Context): PendingIntent = PendingIntent.getActivity(
        context, 0, Intent(context, MainActivity::class.java).addFlags(Intent.FLAG_ACTIVITY_SINGLE_TOP),
        PendingIntent.FLAG_IMMUTABLE or PendingIntent.FLAG_UPDATE_CURRENT
    )

    fun serviceNotification(context: Context): Notification =
        NotificationCompat.Builder(context, CH_SERVICE)
            .setSmallIcon(R.drawable.ic_stat_hisab)
            .setContentTitle(context.getString(R.string.service_title))
            .setContentText(context.getString(R.string.service_text))
            .setOngoing(true)
            .setPriority(NotificationCompat.PRIORITY_MIN)
            .setContentIntent(openApp(context))
            .build()

    fun saved(context: Context, s: AutoSaved) {
        if (!Prefs.get(context).notifyOnSave) return
        if (Build.VERSION.SDK_INT >= 33 &&
            ContextCompat.checkSelfPermission(context, Manifest.permission.POST_NOTIFICATIONS) != PackageManager.PERMISSION_GRANTED
        ) return
        val title = context.getString(R.string.auto_saved_title, s.wallet.name)
        val text = context.getString(typeLabelRes(s.txn.type)) + " · " + formatMoney(s.txn.amount) +
            (s.txn.balanceAfter?.let { " · " + context.getString(R.string.balance) + " " + formatMoney(it) } ?: "")
        val n = NotificationCompat.Builder(context, CH_SAVED)
            .setSmallIcon(R.drawable.ic_stat_hisab)
            .setContentTitle(title)
            .setContentText(text)
            .setAutoCancel(true)
            .setContentIntent(openApp(context))
            .build()
        try {
            NotificationManagerCompat.from(context).notify(s.txn.id + 1000, n)
        } catch (_: SecurityException) {
        }
    }
}

/** Receives new SMS in the background. Only registered + selected senders are saved. */
class SmsReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action != Telephony.Sms.Intents.SMS_RECEIVED_ACTION) return
        val parts = Telephony.Sms.Intents.getMessagesFromIntent(intent) ?: return
        // A long SMS arrives in several parts: join them per sender.
        val grouped = LinkedHashMap<String, StringBuilder>()
        var time: Long? = null
        for (m in parts) {
            val from = m.displayOriginatingAddress ?: continue
            grouped.getOrPut(from) { StringBuilder() }.append(m.displayMessageBody ?: "")
            time = m.timestampMillis
        }
        if (grouped.isEmpty()) return
        val pending = goAsync()
        val app = context.applicationContext
        CoroutineScope(SupervisorJob() + Dispatchers.IO).launch {
            try {
                val repo = HisabRepository.get(app)
                for ((from, body) in grouped) {
                    repo.processIncoming(from, body.toString(), "sms", time)?.let { Notifier.saved(app, it) }
                }
            } finally {
                pending.finish()
            }
        }
    }
}

/** Reads notifications of selected wallet apps (bKash, Nagad...). */
class HisabNotificationListener : NotificationListenerService() {
    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

    override fun onNotificationPosted(sbn: StatusBarNotification?) {
        sbn ?: return
        if (sbn.packageName == packageName) return
        val extras = sbn.notification?.extras ?: return
        val text = (extras.getCharSequence(Notification.EXTRA_BIG_TEXT)
            ?: extras.getCharSequence(Notification.EXTRA_TEXT))?.toString() ?: return
        val title = extras.getCharSequence(Notification.EXTRA_TITLE)?.toString().orEmpty()
        val body = if (title.isNotBlank()) "$title. $text" else text
        val pkg = sbn.packageName
        scope.launch {
            HisabRepository.get(applicationContext)
                .processIncoming(pkg, body, "notification", sbn.postTime)
                ?.let { Notifier.saved(applicationContext, it) }
        }
    }

    override fun onDestroy() {
        scope.cancel()
        super.onDestroy()
    }

    companion object {
        fun isEnabled(context: Context): Boolean {
            val flat = Settings.Secure.getString(context.contentResolver, "enabled_notification_listeners") ?: return false
            val me = ComponentName(context, HisabNotificationListener::class.java)
            return flat.split(":").any { ComponentName.unflattenFromString(it) == me }
        }
    }
}

/** Keeps the app alive in the background with a quiet ongoing notification. */
class AutoDetectService : Service() {
    override fun onBind(intent: Intent?): IBinder? = null

    override fun onStartCommand(intent: Intent?, flags: Int, startId: Int): Int {
        Notifier.createChannels(this)
        val n = Notifier.serviceNotification(this)
        try {
            if (Build.VERSION.SDK_INT >= 34) {
                startForeground(1, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE)
            } else {
                startForeground(1, n)
            }
        } catch (_: Exception) {
            stopSelf()
        }
        return START_STICKY
    }

    companion object {
        fun sync(context: Context) {
            val i = Intent(context, AutoDetectService::class.java)
            if (Prefs.get(context).backgroundService) {
                try { ContextCompat.startForegroundService(context, i) } catch (_: Exception) { }
            } else {
                context.stopService(i)
            }
        }
    }
}

/** Restarts the background service after the phone reboots. */
class BootReceiver : BroadcastReceiver() {
    override fun onReceive(context: Context, intent: Intent) {
        if (intent.action == Intent.ACTION_BOOT_COMPLETED || intent.action == Intent.ACTION_MY_PACKAGE_REPLACED) {
            AutoDetectService.sync(context)
        }
    }
}
