package com.rakib.inknest

import android.app.Activity
import android.app.Application
import android.content.ClipData
import android.content.ClipboardManager
import android.content.Context
import android.os.Build
import android.widget.ScrollView
import android.widget.TextView
import java.io.File
import java.io.PrintWriter
import java.io.StringWriter

/** Catches crashes, saves the error, and shows it (with a Copy button) the next time the app opens. */
class App : Application() {
    override fun onCreate() {
        super.onCreate()
        val previous = Thread.getDefaultUncaughtExceptionHandler()
        Thread.setDefaultUncaughtExceptionHandler { t, e ->
            try { CrashLog.save(this, "Uncaught on thread ${t.name}", e) } catch (_: Throwable) { }
            previous?.uncaughtException(t, e)
        }
    }
}

object CrashLog {
    private fun file(ctx: Context) = File(ctx.filesDir, "last_error.txt")

    fun describe(ctx: Context, where: String, e: Throwable): String {
        val sw = StringWriter()
        e.printStackTrace(PrintWriter(sw))
        // The real app version, not a hardcoded literal: every report used to claim "1.0",
        // so fixed and unfixed crashes were indistinguishable.
        val ver = try { ctx.packageManager.getPackageInfo(ctx.packageName, 0).versionName ?: "" } catch (_: Throwable) { "" }
        return "InkNest $ver · Android ${Build.VERSION.RELEASE} (API ${Build.VERSION.SDK_INT}) · ${Build.MANUFACTURER} ${Build.MODEL}\n" +
            "$where\n\n$sw"
    }

    fun save(ctx: Context, where: String, e: Throwable) {
        file(ctx).writeText(describe(ctx, where, e))
    }

    fun pending(ctx: Context): String? {
        val f = file(ctx)
        return if (f.exists()) f.readText().also { f.delete() } else null
    }

    fun show(a: Activity, text: String, onDismiss: (() -> Unit)? = null) {
        val tv = TextView(a).apply {
            this.text = text
            textSize = 11f
            setTextColor(C.TEXT)
            setTextIsSelectable(true)
            setPadding(a.dp(18), a.dp(8), a.dp(18), a.dp(8))
        }
        val sv = ScrollView(a).apply { addView(tv) }
        a.dialogBuilder()
            .setTitle(R.string.crash_title)
            .setMessage(R.string.crash_message)
            .setView(sv)
            .setPositiveButton(R.string.copy) { _, _ ->
                val cm = a.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
                cm.setPrimaryClip(ClipData.newPlainText("InkNest error", text))
                a.toast(a.getString(R.string.copied))
            }
            .setNegativeButton(R.string.close) { _, _ -> onDismiss?.invoke() }
            .setOnCancelListener { onDismiss?.invoke() }
            .show()
    }
}
