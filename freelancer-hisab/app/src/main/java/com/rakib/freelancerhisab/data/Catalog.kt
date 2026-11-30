package com.rakib.freelancerhisab.data

import android.content.Context
import android.content.pm.PackageManager

/** A kind of wallet/account the app knows about: its brand colour, SMS senders and app package. */
data class WalletKind(
    val type: String,
    val label: String,
    val color: Long,
    val glyph: String,
    /** Sender IDs registered by default (id to display name). */
    val defaultSenders: List<Pair<String, String>> = emptyList(),
    /** Known app package names, then keywords used as a fallback match. */
    val packages: List<String> = emptyList(),
    val packageKeywords: List<String> = emptyList()
)

object Catalog {
    val kinds = listOf(
        WalletKind(
            "bkash", "bKash", 0xFFE2136E, "bK",
            listOf("bkash" to "bKash", "16247" to "bKash (16247)"),
            listOf("com.bKash.customerapp", "com.bkash.customerapp"), listOf("bkash")
        ),
        WalletKind(
            "nagad", "Nagad", 0xFFF7941D, "N",
            listOf("nagad" to "Nagad", "16167" to "Nagad (16167)"),
            listOf("com.konasl.nagad", "com.konasl.nagad.customerapp"), listOf("nagad")
        ),
        WalletKind(
            "rocket", "Rocket", 0xFF8C3494, "R",
            listOf("rocket" to "Rocket", "16216" to "Rocket (16216)"),
            listOf("com.dbbl.mbs.apps.main"), listOf("dbbl.mbs", "rocket")
        ),
        WalletKind(
            "upay", "Upay", 0xFF1B4F9C, "U",
            listOf("upay" to "Upay", "16268" to "Upay (16268)"),
            listOf("com.upay.android", "com.ucb.upay"), listOf("upay")
        ),
        WalletKind("bank", "Bank", 0xFF1F5FAD, "B"),
        WalletKind("cash", "Cash", 0xFF2E7D4F, "৳"),
        WalletKind("payoneer", "Payoneer", 0xFFFF4800, "P", packages = listOf("com.payoneer.android"), packageKeywords = listOf("payoneer")),
        WalletKind("wise", "Wise", 0xFF163300, "W", packages = listOf("com.transferwise.android"), packageKeywords = listOf("transferwise")),
        WalletKind("custom", "Custom", 0xFF5B6472, "•")
    )

    /** Sources that can be auto-detected (SMS and/or app notifications). */
    val sourceTypes = listOf("bkash", "nagad", "rocket", "upay", "bank", "payoneer", "wise")

    /** Types that can arrive by SMS from a registered sender. */
    val smsTypes = setOf("bkash", "nagad", "rocket", "upay", "bank")

    fun kind(type: String): WalletKind = kinds.firstOrNull { it.type == type } ?: kinds.last()

    /** Installed package for a wallet kind, or null when the app is not on this phone. */
    fun installedPackage(context: Context, type: String): String? {
        val k = kind(type)
        val pm = context.packageManager
        for (p in k.packages) {
            if (isInstalled(pm, p)) return p
        }
        if (k.packageKeywords.isEmpty()) return null
        return try {
            pm.getInstalledApplications(0).firstOrNull { app ->
                val n = app.packageName.lowercase()
                k.packageKeywords.any { it in n }
            }?.packageName
        } catch (_: Exception) {
            null
        }
    }

    /** Which wallet type a notification's package belongs to. */
    fun typeForPackage(pkg: String): String? {
        val n = pkg.lowercase()
        return kinds.firstOrNull { k ->
            k.packages.any { it.equals(pkg, ignoreCase = true) } || k.packageKeywords.any { it in n }
        }?.type
    }

    @Suppress("DEPRECATION")
    private fun isInstalled(pm: PackageManager, pkg: String): Boolean = try {
        pm.getPackageInfo(pkg, 0); true
    } catch (_: Exception) {
        false
    }

    /** "+88 016247" -> "16247", "bKash" -> "bkash", "+8801712345678" -> "01712345678". */
    fun normalizeSender(raw: String): String {
        var s = raw.trim().lowercase().replace(Regex("""[\s\-_]"""), "")
        s = s.removePrefix("+")
        if (s.all { it.isDigit() } && s.startsWith("88") && s.length > 7) s = s.substring(2)
        if (s.all { it.isDigit() } && s.startsWith("0") && s.length in 6..7) s = s.substring(1)
        return s
    }
}
