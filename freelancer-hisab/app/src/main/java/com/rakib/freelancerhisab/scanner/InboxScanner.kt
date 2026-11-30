package com.rakib.freelancerhisab.scanner

import android.Manifest
import android.content.Context
import android.content.pm.PackageManager
import android.net.Uri
import androidx.core.content.ContextCompat

/** Reads the phone's SMS inbox. Filtering to trusted senders happens in the repository. */
class InboxScanner(private val context: Context) {

    fun hasPermission(): Boolean =
        ContextCompat.checkSelfPermission(context, Manifest.permission.READ_SMS) == PackageManager.PERMISSION_GRANTED

    /** Returns (address, body, date) for recent inbox messages, newest first. */
    fun readInbox(maxMessages: Int = 3000, days: Int = 365): List<Triple<String, String, Long?>> {
        if (!hasPermission()) return emptyList()
        val since = System.currentTimeMillis() - days * 24L * 60 * 60 * 1000
        val out = ArrayList<Triple<String, String, Long?>>()
        val cursor = try {
            context.contentResolver.query(
                Uri.parse("content://sms/inbox"),
                arrayOf("address", "body", "date"),
                "date >= ?", arrayOf(since.toString()), "date DESC"
            )
        } catch (_: SecurityException) {
            null
        } ?: return out
        cursor.use {
            val a = it.getColumnIndexOrThrow("address")
            val b = it.getColumnIndexOrThrow("body")
            val d = it.getColumnIndexOrThrow("date")
            while (it.moveToNext() && out.size < maxMessages) {
                val address = it.getString(a) ?: continue
                val body = it.getString(b) ?: continue
                out.add(Triple(address, body, it.getLong(d)))
            }
        }
        return out
    }
}
