package com.rakib.reelunestudio

import android.content.Context
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.withContext
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.JsonArray
import kotlinx.serialization.json.JsonElement
import kotlinx.serialization.json.JsonNull
import kotlinx.serialization.json.JsonObject
import kotlinx.serialization.json.JsonPrimitive
import kotlinx.serialization.json.booleanOrNull
import kotlinx.serialization.json.doubleOrNull
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import kotlinx.serialization.json.longOrNull
import okhttp3.MediaType.Companion.toMediaType
import okhttp3.OkHttpClient
import okhttp3.Request
import okhttp3.RequestBody.Companion.toRequestBody
import java.util.concurrent.TimeUnit

/** A problem worth showing to the person, in plain words. */
class StudioError(message: String) : Exception(message)

/** Converts between plain JSON and Firestore's typed JSON ({"stringValue": "x"}). */
object Fs {
    fun value(v: JsonElement?): JsonElement {
        val o = v as? JsonObject ?: return JsonNull
        o["stringValue"]?.let { return JsonPrimitive(it.jsonPrimitive.content) }
        o["integerValue"]?.let { return JsonPrimitive(it.jsonPrimitive.content.toLongOrNull() ?: 0L) }
        o["doubleValue"]?.let { return JsonPrimitive(it.jsonPrimitive.doubleOrNull ?: 0.0) }
        o["booleanValue"]?.let { return JsonPrimitive(it.jsonPrimitive.booleanOrNull ?: false) }
        o["timestampValue"]?.let { return JsonPrimitive(it.jsonPrimitive.content) }
        o["arrayValue"]?.let { a ->
            val list = (a as? JsonObject)?.get("values") as? JsonArray ?: return JsonArray(emptyList())
            return JsonArray(list.map { value(it) })
        }
        o["mapValue"]?.let { m -> return fields((m as? JsonObject)?.get("fields") as? JsonObject) }
        return JsonNull
    }

    fun fields(f: JsonObject?): JsonObject = JsonObject(f.orEmpty().mapValues { value(it.value) })

    fun doc(d: JsonElement): JsonObject {
        val o = d.jsonObject
        val id = o["name"]?.jsonPrimitive?.content.orEmpty().substringAfterLast('/')
        return JsonObject(fields(o["fields"] as? JsonObject) + ("id" to JsonPrimitive(id)))
    }

    /** Plain JSON to a Firestore value. */
    fun toValue(e: JsonElement): JsonObject = when (e) {
        is JsonNull -> JsonObject(mapOf("nullValue" to JsonNull))
        is JsonPrimitive -> when {
            e.isString -> JsonObject(mapOf("stringValue" to e))
            e.booleanOrNull != null -> JsonObject(mapOf("booleanValue" to JsonPrimitive(e.booleanOrNull!!)))
            e.longOrNull != null && !e.content.contains('.') && !e.content.contains('e', true) ->
                JsonObject(mapOf("integerValue" to JsonPrimitive(e.longOrNull!!.toString())))
            else -> JsonObject(mapOf("doubleValue" to JsonPrimitive(e.doubleOrNull ?: 0.0)))
        }
        is JsonArray -> JsonObject(mapOf("arrayValue" to JsonObject(mapOf("values" to JsonArray(e.map { toValue(it) })))))
        // Inside a document every key is kept, "id" included (nav tabs and announcements need it).
        is JsonObject -> JsonObject(mapOf("mapValue" to JsonObject(mapOf("fields" to JsonObject(e.mapValues { toValue(it.value) })))))
    }

    /** A whole document: its own "id" is the document's name, so it isn't stored twice. */
    fun toFields(o: JsonObject): JsonObject = JsonObject(o.filterKeys { it != "id" }.mapValues { toValue(it.value) })
}

/**
 * Talks to Firebase with its public REST addresses: Authentication (email and password sign-in)
 * and Cloud Firestore. Only the signed-in admin can write; the security rules check that.
 */
class Api(context: Context) {
    private val store = context.getSharedPreferences("studio", Context.MODE_PRIVATE)
    private val json = Json { ignoreUnknownKeys = true }
    private val http = OkHttpClient.Builder()
        .connectTimeout(20, TimeUnit.SECONDS)
        .readTimeout(30, TimeUnit.SECONDS)
        .build()
    private val jsonType = "application/json; charset=utf-8".toMediaType()

    var projectId: String
        get() = store.getString("project", "").orEmpty()
        set(v) = store.edit().putString("project", v.trim()).apply()
    var apiKey: String
        get() = store.getString("key", "").orEmpty()
        set(v) = store.edit().putString("key", v.trim()).apply()
    var email: String
        get() = store.getString("email", "").orEmpty()
        private set(v) = store.edit().putString("email", v).apply()
    private var refreshToken: String
        get() = store.getString("refresh", "").orEmpty()
        set(v) = store.edit().putString("refresh", v).apply()
    private var idToken = ""
    private var idTokenUntil = 0L

    val signedIn: Boolean get() = refreshToken.isNotBlank() && projectId.isNotBlank() && apiKey.isNotBlank()

    private val base get() = "https://firestore.googleapis.com/v1/projects/$projectId/databases/(default)/documents"

    private fun call(req: Request): JsonObject {
        try {
            http.newCall(req).execute().use { r ->
                val text = r.body?.string().orEmpty()
                val body = runCatching { json.parseToJsonElement(text).jsonObject }.getOrNull() ?: JsonObject(emptyMap())
                if (!r.isSuccessful) throw StudioError(friendly(r.code, body))
                return body
            }
        } catch (e: StudioError) {
            throw e
        } catch (e: java.io.IOException) {
            throw StudioError("No internet connection. Check your connection and try again.")
        }
    }

    private fun friendly(code: Int, body: JsonObject): String {
        val err = body["error"]
        val msg = when (err) {
            is JsonObject -> err["message"]?.jsonPrimitive?.content.orEmpty()
            is JsonPrimitive -> err.content
            else -> ""
        }
        return when {
            msg.contains("INVALID_LOGIN_CREDENTIALS") || msg.contains("INVALID_PASSWORD") || msg.contains("EMAIL_NOT_FOUND") ->
                "Wrong email or password."
            msg.contains("API key not valid") || msg.contains("API_KEY_INVALID") -> "The Web API key is not right. Copy it again from Firebase."
            msg.contains("TOO_MANY_ATTEMPTS") -> "Too many tries. Wait a few minutes and try again."
            msg.contains("USER_DISABLED") -> "This account is turned off in Firebase."
            msg.contains("OPERATION_NOT_ALLOWED") || msg.contains("PASSWORD_LOGIN_DISABLED") -> "Turn on Email/Password sign-in in Firebase Authentication."
            code == 403 || msg.contains("PERMISSION_DENIED") || msg.contains("insufficient permissions") ->
                "Firebase said no. Check that the security rules have your admin email."
            msg.contains("does not exist") && msg.contains("database", ignoreCase = true) -> "No Firestore database yet. Create it in the Firebase console."
            code == 404 -> "Not found. Check the project ID."
            msg.isNotBlank() -> msg
            else -> "Something went wrong (error $code). Try again."
        }
    }

    // ---------- Sign in ----------

    suspend fun signIn(project: String, key: String, mail: String, password: String) = withContext(Dispatchers.IO) {
        if (project.isBlank() || key.isBlank() || mail.isBlank() || password.isBlank()) throw StudioError("Fill in all four boxes.")
        val body = JsonObject(
            mapOf(
                "email" to JsonPrimitive(mail.trim()),
                "password" to JsonPrimitive(password),
                "returnSecureToken" to JsonPrimitive(true),
            ),
        ).toString().toRequestBody(jsonType)
        val req = Request.Builder()
            .url("https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${key.trim()}")
            .post(body)
            .build()
        val r = call(req)
        projectId = project
        apiKey = key
        email = mail.trim()
        refreshToken = r["refreshToken"]?.jsonPrimitive?.content.orEmpty()
        idToken = r["idToken"]?.jsonPrimitive?.content.orEmpty()
        idTokenUntil = System.currentTimeMillis() + 50 * 60_000L
    }

    fun signOut() {
        refreshToken = ""
        idToken = ""
        idTokenUntil = 0
    }

    private fun token(): String {
        if (idToken.isNotBlank() && System.currentTimeMillis() < idTokenUntil) return idToken
        if (refreshToken.isBlank()) throw StudioError("Please sign in again.")
        val body = "grant_type=refresh_token&refresh_token=$refreshToken"
            .toRequestBody("application/x-www-form-urlencoded".toMediaType())
        val req = Request.Builder().url("https://securetoken.googleapis.com/v1/token?key=$apiKey").post(body).build()
        val r = call(req)
        idToken = r["id_token"]?.jsonPrimitive?.content.orEmpty()
        r["refresh_token"]?.jsonPrimitive?.content?.let { refreshToken = it }
        idTokenUntil = System.currentTimeMillis() + 50 * 60_000L
        return idToken
    }

    private fun authed(url: String) = Request.Builder().url(url).header("Authorization", "Bearer ${token()}")

    // ---------- Firestore ----------

    /** One document as plain JSON, or null if it doesn't exist yet. */
    suspend fun get(path: String): JsonObject? = withContext(Dispatchers.IO) {
        try {
            Fs.doc(call(authed("$base/$path").get().build()))
        } catch (e: StudioError) {
            if (e.message?.startsWith("Not found") == true) null else throw e
        }
    }

    suspend fun list(collection: String): List<JsonObject> = withContext(Dispatchers.IO) {
        val out = mutableListOf<JsonObject>()
        var token: String? = null
        var guard = 0
        do {
            val url = "$base/$collection?pageSize=300" + (token?.let { "&pageToken=$it" } ?: "")
            val page = call(authed(url).get().build())
            (page["documents"] as? JsonArray)?.forEach { out += Fs.doc(it) }
            token = page["nextPageToken"]?.jsonPrimitive?.content
            guard++
        } while (token != null && guard < 30)
        out
    }

    /** Writes a whole document (creating it if needed). */
    suspend fun set(path: String, data: JsonObject) = withContext(Dispatchers.IO) {
        val body = JsonObject(mapOf("fields" to Fs.toFields(data))).toString().toRequestBody(jsonType)
        call(authed("$base/$path").patch(body).build())
        Unit
    }

    /** Changes only the named top-level fields of a document. */
    suspend fun update(path: String, data: JsonObject) = withContext(Dispatchers.IO) {
        val mask = data.keys.joinToString("&") { "updateMask.fieldPaths=$it" }
        val body = JsonObject(mapOf("fields" to Fs.toFields(data))).toString().toRequestBody(jsonType)
        call(authed("$base/$path?$mask").patch(body).build())
        Unit
    }

    suspend fun delete(path: String) = withContext(Dispatchers.IO) {
        call(authed("$base/$path").delete().build())
        Unit
    }

    /** Tells every Reelune app that the lists changed, so they read them again. */
    suspend fun touch() = update("config/app", JsonObject(mapOf("contentVersion" to JsonPrimitive(System.currentTimeMillis()))))
}
