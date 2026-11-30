package com.rakib.freelancerhisab.security

import android.content.Context
import android.content.SharedPreferences
import androidx.biometric.BiometricManager
import androidx.security.crypto.EncryptedSharedPreferences
import androidx.security.crypto.MasterKey
import java.security.MessageDigest
import java.security.SecureRandom

enum class LockType { NONE, PIN, PASSWORD, BIOMETRIC, FACE }

/**
 * App lock settings. The PIN / password is never stored: only a salted SHA-256 hash,
 * inside EncryptedSharedPreferences (keys protected by the Android Keystore).
 * Biometric and Face always need a backup PIN for when the sensor fails.
 */
class SecurityManager private constructor(context: Context) {

    private val sp: SharedPreferences = try {
        val key = MasterKey.Builder(context).setKeyScheme(MasterKey.KeyScheme.AES256_GCM).build()
        EncryptedSharedPreferences.create(
            context, "secure_lock", key,
            EncryptedSharedPreferences.PrefKeyEncryptionScheme.AES256_SIV,
            EncryptedSharedPreferences.PrefValueEncryptionScheme.AES256_GCM
        )
    } catch (_: Exception) {
        // Keystore broken on this device: still never plain text, only hashes.
        context.getSharedPreferences("secure_lock_fallback", Context.MODE_PRIVATE)
    }

    val lockType: LockType
        get() = runCatching { LockType.valueOf(sp.getString(K_TYPE, "NONE")!!) }.getOrDefault(LockType.NONE)

    /** Sets PIN or password lock. */
    fun setSecret(type: LockType, secret: String) {
        val salt = newSalt()
        sp.edit()
            .putString(K_TYPE, type.name)
            .putString(K_SALT, salt)
            .putString(K_HASH, hash(secret, salt))
            .apply()
    }

    /** Sets biometric / face lock with its backup PIN. */
    fun setBiometric(type: LockType, backupPin: String) {
        val salt = newSalt()
        sp.edit()
            .putString(K_TYPE, type.name)
            .putString(K_SALT, salt)
            .putString(K_HASH, hash(backupPin, salt))
            .apply()
    }

    fun clear() { sp.edit().clear().apply() }

    /** Checks the PIN/password (or the backup PIN for biometric/face). */
    fun verify(input: String): Boolean {
        val salt = sp.getString(K_SALT, null) ?: return false
        val saved = sp.getString(K_HASH, null) ?: return false
        return MessageDigest.isEqual(hash(input, salt).toByteArray(), saved.toByteArray())
    }

    /** True for PIN-style input (PIN lock or backup PIN). */
    val usesDigits: Boolean get() = lockType != LockType.PASSWORD

    companion object {
        private const val K_TYPE = "type"
        private const val K_SALT = "salt"
        private const val K_HASH = "hash"

        @Volatile private var instance: SecurityManager? = null
        fun get(context: Context): SecurityManager = instance ?: synchronized(this) {
            instance ?: SecurityManager(context.applicationContext).also { instance = it }
        }

        fun hash(value: String, salt: String = ""): String {
            val bytes = MessageDigest.getInstance("SHA-256").digest((salt + value).toByteArray())
            return bytes.joinToString("") { "%02x".format(it) }
        }

        private fun newSalt(): String {
            val b = ByteArray(16); SecureRandom().nextBytes(b)
            return b.joinToString("") { "%02x".format(it) }
        }

        /** Strong = fingerprint class sensors; weak also allows most face unlock. */
        fun biometricAvailable(context: Context, face: Boolean): Boolean {
            val auth = if (face) BiometricManager.Authenticators.BIOMETRIC_WEAK else BiometricManager.Authenticators.BIOMETRIC_STRONG
            return BiometricManager.from(context).canAuthenticate(auth) == BiometricManager.BIOMETRIC_SUCCESS
        }
    }
}

/** Lets a screen open the system picker / settings without the app locking itself on return. */
object LockGuard {
    @Volatile private var skip = false
    fun skipNext() { skip = true }
    fun consume(): Boolean { val v = skip; skip = false; return v }
}
