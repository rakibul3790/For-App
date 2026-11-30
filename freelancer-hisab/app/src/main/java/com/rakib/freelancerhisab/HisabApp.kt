package com.rakib.freelancerhisab

import android.app.Application
import android.content.Context
import android.content.res.Configuration
import com.rakib.freelancerhisab.data.HisabRepository
import com.rakib.freelancerhisab.service.Notifier
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.launch
import java.util.Locale

class HisabApp : Application() {
    override fun onCreate() {
        super.onCreate()
        Notifier.createChannels(this)
        // Make sure default wallets and senders exist even if the first thing that runs is the SMS receiver.
        CoroutineScope(SupervisorJob() + Dispatchers.IO).launch { HisabRepository.get(this@HisabApp).seedIfNeeded() }
    }
}

/** Context with the chosen app language. Urdu and Arabic switch the layout to right-to-left. */
fun Context.withLanguage(code: String): Context {
    val locale = Locale.forLanguageTag(code)
    val cfg = Configuration(resources.configuration)
    cfg.setLocale(locale)
    cfg.setLayoutDirection(locale)
    return createConfigurationContext(cfg)
}
