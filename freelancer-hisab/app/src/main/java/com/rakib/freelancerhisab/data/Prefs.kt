package com.rakib.freelancerhisab.data

import android.content.Context
import android.content.SharedPreferences
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow

/** Plain (non-secret) app settings. Secrets live in SecurityManager. */
class Prefs(context: Context) {
    private val sp: SharedPreferences = context.getSharedPreferences("settings", Context.MODE_PRIVATE)

    private val _theme = MutableStateFlow(sp.getString(KEY_THEME, "system") ?: "system")
    val theme: StateFlow<String> = _theme

    private val _version = MutableStateFlow(0)
    /** Bumps whenever any setting changes, so screens can refresh. */
    val version: StateFlow<Int> = _version

    var themeMode: String
        get() = _theme.value
        set(v) { sp.edit().putString(KEY_THEME, v).apply(); _theme.value = v; bump() }

    var language: String
        get() = sp.getString(KEY_LANG, "en") ?: "en"
        set(v) { sp.edit().putString(KEY_LANG, v).commit(); bump() }

    var backgroundService: Boolean
        get() = sp.getBoolean(KEY_SERVICE, false)
        set(v) { sp.edit().putBoolean(KEY_SERVICE, v).apply(); bump() }

    var notifyOnSave: Boolean
        get() = sp.getBoolean(KEY_NOTIFY, true)
        set(v) { sp.edit().putBoolean(KEY_NOTIFY, v).apply(); bump() }

    var seeded: Boolean
        get() = sp.getBoolean(KEY_SEEDED, false)
        set(v) { sp.edit().putBoolean(KEY_SEEDED, v).apply() }

    /** Wallet types whose SMS are auto-saved. Default: the four mobile wallets. */
    fun smsTracked(type: String): Boolean =
        (sp.getStringSet(KEY_SMS, DEFAULT_SMS) ?: DEFAULT_SMS).contains(type)

    fun setSmsTracked(type: String, on: Boolean) {
        val set = (sp.getStringSet(KEY_SMS, DEFAULT_SMS) ?: DEFAULT_SMS).toMutableSet()
        if (on) set.add(type) else set.remove(type)
        sp.edit().putStringSet(KEY_SMS, set).apply(); bump()
    }

    /** Wallet types whose app notifications are auto-saved. Off by default. */
    fun notifTracked(type: String): Boolean =
        (sp.getStringSet(KEY_NOTIF, emptySet()) ?: emptySet()).contains(type)

    fun setNotifTracked(type: String, on: Boolean) {
        val set = (sp.getStringSet(KEY_NOTIF, emptySet()) ?: emptySet()).toMutableSet()
        if (on) set.add(type) else set.remove(type)
        sp.edit().putStringSet(KEY_NOTIF, set).apply(); bump()
    }

    private fun bump() { _version.value = _version.value + 1 }

    companion object {
        private const val KEY_THEME = "theme"
        const val KEY_LANG = "language"
        private const val KEY_SERVICE = "bg_service"
        private const val KEY_NOTIFY = "notify_on_save"
        private const val KEY_SEEDED = "seeded"
        private const val KEY_SMS = "sms_tracked"
        private const val KEY_NOTIF = "notif_tracked"
        private val DEFAULT_SMS = setOf("bkash", "nagad", "rocket", "upay")

        @Volatile private var instance: Prefs? = null
        fun get(context: Context): Prefs = instance ?: synchronized(this) {
            instance ?: Prefs(context.applicationContext).also { instance = it }
        }

        /** Read the language before the app object exists (attachBaseContext). */
        fun languageOf(context: Context): String =
            context.getSharedPreferences("settings", Context.MODE_PRIVATE).getString(KEY_LANG, "en") ?: "en"
    }
}
