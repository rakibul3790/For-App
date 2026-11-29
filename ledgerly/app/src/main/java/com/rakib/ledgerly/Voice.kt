package com.rakib.ledgerly

import android.content.Context
import android.content.Intent
import android.net.ConnectivityManager
import android.net.NetworkCapabilities
import android.os.Build
import android.os.Bundle
import android.os.Handler
import android.os.Looper
import android.speech.RecognitionListener
import android.speech.RecognizerIntent
import android.speech.SpeechRecognizer

fun isOnline(ctx: Context): Boolean {
    val cm = ctx.getSystemService(Context.CONNECTIVITY_SERVICE) as? ConnectivityManager ?: return false
    val caps = cm.getNetworkCapabilities(cm.activeNetwork ?: return false) ?: return false
    return caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET) &&
        caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_VALIDATED)
}

/** Speech language for the phone's recognizer. "auto" listens in Bangla, which also catches English words. */
fun speechLanguage(): String = when (val v = Prefs.voiceLang) {
    "auto" -> "bn-BD"
    else -> v
}

/**
 * Continuous listening with the phone's own speech service (Google on most phones).
 *
 * The system recognizer stops after a short pause, so this restarts it after every phrase
 * and keeps adding to the text until the user taps Done. Online it uses Google's servers
 * (most accurate); offline it asks for the on-device model.
 */
class SpeechSession(
    private val ctx: Context,
    private val listener: Listener,
) {
    interface Listener {
        fun onText(full: String, partial: String)
        fun onLevel(level: Float)
        fun onModeChanged(offline: Boolean)
        fun onProblem(code: Int)
        fun onFinished(text: String)
    }

    private val main = Handler(Looper.getMainLooper())
    private var rec: SpeechRecognizer? = null
    private val parts = ArrayList<String>()
    private var partial = ""
    private var active = false
    private var finishing = false
    private var delivered = false
    var offline = false
        private set
    private var startedAt = 0L
    private var silentRounds = 0
    private var failures = 0      // consecutive client/busy errors, to avoid a restart loop

    val text: String get() = (parts + listOfNotNull(partial.takeIf { it.isNotBlank() })).joinToString(", ")

    fun start() {
        active = true
        finishing = false
        delivered = false
        startedAt = System.currentTimeMillis()
        offline = !isOnline(ctx)
        listener.onModeChanged(offline)
        begin()
    }

    private fun create(): SpeechRecognizer =
        if (offline && Build.VERSION.SDK_INT >= 31 && SpeechRecognizer.isOnDeviceRecognitionAvailable(ctx))
            SpeechRecognizer.createOnDeviceSpeechRecognizer(ctx)
        else SpeechRecognizer.createSpeechRecognizer(ctx)

    private fun intent(): Intent = Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).apply {
        val lang = speechLanguage()
        putExtra(RecognizerIntent.EXTRA_LANGUAGE_MODEL, RecognizerIntent.LANGUAGE_MODEL_FREE_FORM)
        putExtra(RecognizerIntent.EXTRA_LANGUAGE, lang)
        putExtra(RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, lang)
        putExtra(RecognizerIntent.EXTRA_ONLY_RETURN_LANGUAGE_PREFERENCE, false)
        putExtra(RecognizerIntent.EXTRA_PARTIAL_RESULTS, true)
        putExtra(RecognizerIntent.EXTRA_MAX_RESULTS, 1)
        putExtra(RecognizerIntent.EXTRA_PREFER_OFFLINE, offline)
        putExtra(RecognizerIntent.EXTRA_CALLING_PACKAGE, ctx.packageName)
        // Ask for long pauses before the service decides the sentence is over.
        putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 4000L)
        putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_POSSIBLY_COMPLETE_SILENCE_LENGTH_MILLIS, 3000L)
        putExtra(RecognizerIntent.EXTRA_SPEECH_INPUT_MINIMUM_LENGTH_MILLIS, 5000L)
    }

    private fun begin() {
        if (!active) return
        try {
            rec?.destroy()
        } catch (_: Exception) {}
        val r = try { create() } catch (_: Exception) { null }
        if (r == null) { listener.onProblem(SpeechRecognizer.ERROR_CLIENT); finish(); return }
        rec = r
        r.setRecognitionListener(object : RecognitionListener {
            override fun onReadyForSpeech(params: Bundle?) {}
            override fun onBeginningOfSpeech() { silentRounds = 0; failures = 0 }
            override fun onRmsChanged(rmsdB: Float) { listener.onLevel(((rmsdB + 2f) / 12f).coerceIn(0f, 1f)) }
            override fun onBufferReceived(buffer: ByteArray?) {}
            override fun onEndOfSpeech() { listener.onLevel(0f) }
            override fun onPartialResults(b: Bundle?) {
                val t = b?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)?.firstOrNull().orEmpty()
                if (t.isNotBlank()) { partial = t; listener.onText(parts.joinToString(", "), partial) }
            }
            override fun onResults(b: Bundle?) {
                val t = b?.getStringArrayList(SpeechRecognizer.RESULTS_RECOGNITION)?.firstOrNull().orEmpty().ifBlank { partial }
                if (t.isNotBlank()) parts.add(t.trim())
                failures = 0
                partial = ""
                listener.onText(parts.joinToString(", "), "")
                next()
            }
            override fun onError(error: Int) {
                // Keep what was heard so far even if this round failed.
                if (partial.isNotBlank()) { parts.add(partial.trim()); partial = "" }
                when (error) {
                    SpeechRecognizer.ERROR_NO_MATCH, SpeechRecognizer.ERROR_SPEECH_TIMEOUT -> { silentRounds++; next() }
                    SpeechRecognizer.ERROR_RECOGNIZER_BUSY -> retry(error, 400)
                    SpeechRecognizer.ERROR_NETWORK, SpeechRecognizer.ERROR_NETWORK_TIMEOUT, SpeechRecognizer.ERROR_SERVER -> {
                        if (!offline && !finishing) {
                            offline = true
                            listener.onModeChanged(true)
                            main.postDelayed({ begin() }, 200)
                        } else { fail(error) }
                    }
                    SpeechRecognizer.ERROR_CLIENT -> if (finishing) finish() else retry(error, 300)
                    else -> { fail(error) }
                }
            }
            override fun onEvent(eventType: Int, params: Bundle?) {}
        })
        try {
            r.startListening(intent())
        } catch (_: Exception) {
            listener.onProblem(SpeechRecognizer.ERROR_CLIENT); finish()
        }
    }

    /** A round failed for good. Once something was heard, deliver it quietly — no error on top of the result. */
    private fun fail(error: Int) {
        if (parts.isEmpty() && partial.isBlank() && !finishing) listener.onProblem(error)
        finish()
    }

    private fun retry(error: Int, delayMs: Long) {
        failures++
        if (failures > 4) { fail(error); return }
        main.postDelayed({ begin() }, delayMs * failures)
    }

    private fun next() {
        if (finishing || !active) { finish(); return }
        // Safety limits: 4 minutes in total, or about a minute of silence.
        if (System.currentTimeMillis() - startedAt > 240_000 || silentRounds >= 8) { finish(); return }
        // Spoke, then stayed quiet for a whole round: that's the end — deliver it (expenses or a note).
        if (parts.isNotEmpty() && silentRounds >= 1) { finish(); return }
        main.postDelayed({ begin() }, 60)
    }

    /** User tapped Done: let the current phrase finish, then deliver everything. */
    fun stop() {
        if (!active || finishing) return
        finishing = true
        try { rec?.stopListening() } catch (_: Exception) {}
        main.postDelayed({ finish() }, 2500)    // in case the service never answers
    }

    fun cancel() {
        active = false
        delivered = true
        main.removeCallbacksAndMessages(null)
        try { rec?.cancel(); rec?.destroy() } catch (_: Exception) {}
        rec = null
    }

    private fun finish() {
        if (delivered) return
        delivered = true
        active = false
        main.removeCallbacksAndMessages(null)
        val out = text
        try { rec?.destroy() } catch (_: Exception) {}
        rec = null
        listener.onFinished(out)
    }

    companion object {
        fun available(ctx: Context) = SpeechRecognizer.isRecognitionAvailable(ctx)

        /** Android 13+: asks the speech service to download the offline model for the voice language. */
        fun downloadOfflineModel(ctx: Context): Boolean {
            if (Build.VERSION.SDK_INT < 33) return false
            return try {
                if (!SpeechRecognizer.isOnDeviceRecognitionAvailable(ctx)) return false
                val r = SpeechRecognizer.createOnDeviceSpeechRecognizer(ctx)
                r.triggerModelDownload(Intent(RecognizerIntent.ACTION_RECOGNIZE_SPEECH).putExtra(RecognizerIntent.EXTRA_LANGUAGE, speechLanguage()))
                Handler(Looper.getMainLooper()).postDelayed({ try { r.destroy() } catch (_: Exception) {} }, 4000)
                true
            } catch (_: Exception) { false }
        }
    }
}
