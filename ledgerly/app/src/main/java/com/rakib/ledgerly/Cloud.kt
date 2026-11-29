package com.rakib.ledgerly

import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.setValue
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.Job
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import kotlinx.coroutines.withContext
import org.json.JSONArray
import org.json.JSONObject
import java.io.IOException
import java.net.HttpURLConnection
import java.net.URL

/** Error from the Ledgerly server; [code] is the API's error code (e.g. WRONG_PASSWORD). */
class CloudException(val code: String, val status: Int, msg: String, val retryIn: Int = 0) : Exception(msg) {
    fun userMessage(): String = S.cloudError(code, retryIn)
}

data class Profile(
    val email: String,
    val verified: Boolean,
    val twofa: Boolean,
    val backupEmail: String?,
    val created: Long,
    val lastSync: Long,
    val mail: Boolean,
) {
    companion object {
        fun from(o: JSONObject) = Profile(
            email = o.optString("email"),
            verified = o.optBoolean("verified"),
            twofa = o.optBoolean("twofa"),
            backupEmail = o.optString("backupEmail").takeIf { it.isNotBlank() && it != "null" },
            created = o.optLong("created"),
            lastSync = o.optLong("lastSync"),
            mail = o.optBoolean("mail"),
        )
    }
}

/** Account + cloud sync. Data always lives on the phone first; the cloud is a synced copy. */
object Cloud {
    /** The Ledgerly API on Vercel (production domain of the ledgerly-api project). */
    const val BASE = "https://ledgerly-api-tawny.vercel.app/api/"

    private val scope = CoroutineScope(SupervisorJob() + Dispatchers.Main)
    private val syncLock = Mutex()
    private var pending: Job? = null

    var profile by mutableStateOf<Profile?>(null)
        private set
    var syncing by mutableStateOf(false)
        private set
    var syncError by mutableStateOf<String?>(null)
        private set

    /* ---- HTTP ---- */

    suspend fun call(action: String, body: JSONObject = JSONObject(), authed: Boolean = false): JSONObject = withContext(Dispatchers.IO) {
        val c = URL(BASE + action).openConnection() as HttpURLConnection
        try {
            c.requestMethod = "POST"
            c.connectTimeout = 15_000
            c.readTimeout = 40_000
            c.doOutput = true
            c.setRequestProperty("Content-Type", "application/json; charset=utf-8")
            if (authed) c.setRequestProperty("Authorization", "Bearer " + Prefs.token)
            body.put("lang", Prefs.lang)
            body.put("deviceId", Prefs.deviceId)
            c.outputStream.use { it.write(body.toString().toByteArray(Charsets.UTF_8)) }
            val code = c.responseCode
            val text = (if (code in 200..299) c.inputStream else c.errorStream)?.bufferedReader()?.use { it.readText() } ?: ""
            val json = try { JSONObject(text) } catch (_: Exception) { JSONObject() }
            if (code !in 200..299) {
                throw CloudException(json.optString("error", "HTTP_$code"), code, json.optString("message", "HTTP $code"), json.optInt("retryIn", 0))
            }
            json
        } catch (e: IOException) {
            throw CloudException("NO_INTERNET", 0, e.message ?: "offline")
        } finally {
            c.disconnect()
        }
    }

    /** Handles a successful sign-in response: stores the token and pulls/pushes data. */
    fun acceptSession(o: JSONObject) {
        val t = o.optString("token")
        val p = o.optJSONObject("profile")?.let { Profile.from(it) }
        if (t.isBlank() || p == null) return
        val switchedAccount = Prefs.accountEmail.isNotBlank() && !Prefs.accountEmail.equals(p.email, ignoreCase = true)
        Prefs.signIn(t, p.email)
        if (switchedAccount) Prefs.updateLastSync(0L)
        profile = p
        syncSoon(0)
    }

    fun updateProfile(p: Profile) { profile = p }

    fun signOut() {
        pending?.cancel()
        Prefs.signOut()
        profile = null
        syncError = null
    }

    /** Called on app start: refresh profile + sync. */
    fun start() {
        Store.onChange = { syncSoon() }
        Notes.onChange = { syncSoon() }
        Money.onChange = { syncSoon() }
        if (!Prefs.signedIn) return
        scope.launch {
            try {
                profile = Profile.from(call("me", authed = true).getJSONObject("profile"))
            } catch (e: CloudException) {
                if (e.code == "SIGNED_OUT") { signOut(); return@launch }
            }
            syncSoon(0)
        }
    }

    fun syncSoon(delayMs: Long = 2500) {
        if (!Prefs.signedIn) return
        pending?.cancel()
        pending = scope.launch {
            delay(delayMs)
            syncNow()
        }
    }

    suspend fun syncNow(): Boolean {
        if (!Prefs.signedIn) return false
        return syncLock.withLock {
            syncing = true
            try {
                val since = Prefs.lastSync
                val started = System.currentTimeMillis()
                val from = if (since == 0L) 0L else since - 60_000
                val r = call("sync", JSONObject().put("entries", Store.changesSince(from)).put("notes", Notes.changesSince(from)).put("rates", Fx.allJson())
                    .put("money", JSONObject().put("updated", Money.updated).put("data", Money.toJson().toString())), authed = true)
                Store.applyRemote(r.optJSONArray("entries") ?: JSONArray())
                r.optJSONArray("notes")?.let { Notes.applyRemote(it) }
                r.optJSONArray("rates")?.let { Fx.applyRemote(it) }
                r.optJSONObject("money")?.let { m -> Money.applyRemote(m.optLong("updated"), m.optString("data")) }
                Prefs.updateLastSync(started)
                syncError = null
                true
            } catch (e: CloudException) {
                if (e.code == "SIGNED_OUT") signOut()
                syncError = e.userMessage()
                false
            } catch (e: Exception) {
                syncError = S.cloudError("SERVER_ERROR", 0)
                false
            } finally {
                syncing = false
            }
        }
    }
}
