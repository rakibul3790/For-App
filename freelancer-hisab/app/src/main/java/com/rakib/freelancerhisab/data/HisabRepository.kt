package com.rakib.freelancerhisab.data

import android.content.Context
import androidx.room.withTransaction
import com.rakib.freelancerhisab.parser.ParsedTransaction
import com.rakib.freelancerhisab.parser.SmsParser
import com.rakib.freelancerhisab.parser.TxnType
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.sync.Mutex
import kotlinx.coroutines.sync.withLock
import java.security.MessageDigest

enum class SaveResult { NEW, DUPLICATE }

data class ScanReport(
    val scanned: Int = 0,
    val newCount: Int = 0,
    val duplicate: Int = 0,
    val unreadable: Int = 0,
    val rejectedFake: Int = 0
)

/** One message waiting to be saved by a scan. */
data class ScanItem(
    val senderId: String,
    val walletType: String,
    val body: String,
    val smsTime: Long?,
    val parsed: ParsedTransaction?,
    val duplicate: Boolean
)

/** Result of a background auto-detect attempt. */
data class AutoSaved(val wallet: Wallet, val txn: HisabTransaction)

/**
 * All money logic lives here: balances, duplicate checks, trusted-sender checks.
 * Every write goes through [lock] so the SMS receiver, notification listener and UI never race.
 */
class HisabRepository private constructor(context: Context) {
    private val appContext = context.applicationContext
    private val db = AppDatabase.get(appContext)
    private val wallets = db.walletDao()
    private val txns = db.transactionDao()
    private val senders = db.senderDao()
    private val prefs = Prefs.get(appContext)
    private val lock = Mutex()

    val walletsFlow: Flow<List<Wallet>> = wallets.observeAll()
    val transactionsFlow: Flow<List<HisabTransaction>> = txns.observeAll()
    val sendersFlow: Flow<List<SenderRegistry>> = senders.observeAll()

    suspend fun seedIfNeeded() = lock.withLock {
        if (prefs.seeded && wallets.count() > 0) return@withLock
        if (wallets.count() == 0) {
            listOf("bank", "bkash", "nagad", "cash").forEachIndexed { i, t ->
                val k = Catalog.kind(t)
                wallets.insert(Wallet(name = k.label, type = t, brandColor = k.color, isDefault = true, sortOrder = i))
            }
        }
        senders.insertAll(Catalog.kinds.flatMap { k ->
            k.defaultSenders.map { (id, name) -> SenderRegistry(id, name, k.type, isBuiltIn = true) }
        })
        prefs.seeded = true
    }

    // ---------------- wallets ----------------

    suspend fun addWallet(name: String, type: String, opening: Double) = lock.withLock {
        val k = Catalog.kind(type)
        val order = (wallets.all().maxOfOrNull { it.sortOrder } ?: 0) + 1
        wallets.insert(Wallet(name = name.trim().ifEmpty { k.label }, type = type, balance = opening, brandColor = k.color, sortOrder = order))
    }

    suspend fun updateWallet(wallet: Wallet) = lock.withLock { wallets.update(wallet) }

    suspend fun deleteWallet(wallet: Wallet) = lock.withLock {
        db.withTransaction {
            txns.deleteForWallet(wallet.id)
            wallets.delete(wallet)
        }
    }

    private suspend fun walletForType(type: String): Wallet {
        wallets.firstOfType(type)?.let { return it }
        val k = Catalog.kind(type)
        val order = (wallets.all().maxOfOrNull { it.sortOrder } ?: 0) + 1
        val id = wallets.insert(Wallet(name = k.label, type = type, brandColor = k.color, sortOrder = order))
        return wallets.byId(id.toInt())!!
    }

    // ---------------- transactions ----------------

    suspend fun addManual(txn: HisabTransaction) = lock.withLock {
        db.withTransaction {
            txns.insert(txn)
            wallets.addToBalance(txn.walletId, TxnType.balanceDelta(txn.type, txn.amount, txn.fee))
        }
    }

    suspend fun updateTransaction(old: HisabTransaction, new: HisabTransaction) = lock.withLock {
        db.withTransaction {
            wallets.addToBalance(old.walletId, -TxnType.balanceDelta(old.type, old.amount, old.fee))
            txns.update(new)
            wallets.addToBalance(new.walletId, TxnType.balanceDelta(new.type, new.amount, new.fee))
        }
    }

    suspend fun deleteTransaction(txn: HisabTransaction) = lock.withLock {
        db.withTransaction {
            txns.delete(txn)
            wallets.addToBalance(txn.walletId, -TxnType.balanceDelta(txn.type, txn.amount, txn.fee))
        }
    }

    private suspend fun isDuplicate(trxId: String?, hash: String?): Boolean {
        if (!trxId.isNullOrBlank() && txns.countByTrxId(trxId.uppercase()) > 0) return true
        if (hash != null && txns.countByHash(hash) > 0) return true
        return false
    }

    suspend fun isDuplicate(parsed: ParsedTransaction): Boolean =
        isDuplicate(parsed.trxId, parsed.rawText.takeIf { it.isNotBlank() }?.let { hash(it) })

    /**
     * Saves a parsed SMS. Skips it when the TrxID (or exact same SMS text) is already saved.
     * If the SMS states a balance and it is the newest transaction of that wallet,
     * the wallet balance is set to the SMS balance (the SMS is the truth).
     */
    private suspend fun saveParsedLocked(
        walletId: Int, p: ParsedTransaction, source: String, senderId: String?, note: String?, fallbackTime: Long?
    ): Pair<SaveResult, HisabTransaction?> {
        val h = p.rawText.takeIf { it.isNotBlank() }?.let { hash(it) }
        if (isDuplicate(p.trxId, h)) return SaveResult.DUPLICATE to null
        val time = p.timestamp ?: fallbackTime ?: System.currentTimeMillis()
        val txn = HisabTransaction(
            walletId = walletId, type = p.type, amount = p.amount, fee = p.fee,
            balanceAfter = p.balanceAfter, counterparty = p.counterparty,
            trxId = p.trxId?.uppercase(), source = source, senderId = senderId,
            note = note?.takeIf { it.isNotBlank() }, smsHash = h, timestamp = time
        )
        var saved: HisabTransaction? = null
        db.withTransaction {
            val id = txns.insert(txn).toInt()
            saved = txn.copy(id = id)
            wallets.addToBalance(walletId, TxnType.balanceDelta(p.type, p.amount, p.fee))
            val bal = p.balanceAfter
            if (bal != null) {
                val latestOther = txns.latestTimestamp(walletId, id) ?: Long.MIN_VALUE
                if (time >= latestOther) wallets.setBalance(walletId, bal)
            }
        }
        return SaveResult.NEW to saved
    }

    suspend fun saveParsed(
        walletId: Int, p: ParsedTransaction, source: String, senderId: String?, note: String? = null, fallbackTime: Long? = null
    ): SaveResult = lock.withLock { saveParsedLocked(walletId, p, source, senderId, note, fallbackTime).first }

    // ---------------- senders ----------------

    suspend fun addSender(rawId: String, displayName: String, walletType: String) = lock.withLock {
        val id = Catalog.normalizeSender(rawId)
        if (id.isEmpty()) return@withLock
        senders.upsert(SenderRegistry(id, displayName.trim().ifEmpty { rawId.trim() }, walletType, isBuiltIn = false, isEnabled = true))
    }

    suspend fun setSenderEnabled(s: SenderRegistry, on: Boolean) = lock.withLock { senders.upsert(s.copy(isEnabled = on)) }

    suspend fun deleteSender(s: SenderRegistry) = lock.withLock { senders.delete(s) }

    suspend fun trustedSenders(): List<SenderRegistry> = senders.enabled()

    /**
     * Exact match only. "16247" never matches a personal number like 01716247xxx,
     * and "bKash" never matches "bKash-Offer" or "FakebKash".
     */
    fun matchSender(address: String, trusted: List<SenderRegistry>): SenderRegistry? {
        val a = Catalog.normalizeSender(address)
        return trusted.firstOrNull { it.senderId == a }
    }

    // ---------------- scanning ----------------

    /** Classifies messages without saving. Untrusted senders are counted as fake and dropped. */
    suspend fun prepareScan(messages: List<Triple<String, String, Long?>>): Pair<List<ScanItem>, Int> {
        val trusted = trustedSenders()
        val items = mutableListOf<ScanItem>()
        var fake = 0
        val seenIds = HashSet<String>()
        for ((address, body, time) in messages) {
            val s = matchSender(address, trusted)
            if (s == null) {
                if (looksLikeMoneySms(body)) fake++
                continue
            }
            val parsed = SmsParser.parse(s.walletType, body)
            val key = parsed?.trxId ?: hash(body)
            val dup = parsed != null && (isDuplicate(parsed) || !seenIds.add(key))
            items.add(ScanItem(s.senderId, s.walletType, body, time, parsed, dup))
        }
        return items to fake
    }

    /** Saves every new item of a scan and returns the report. */
    suspend fun commitScan(items: List<ScanItem>, fake: Int, source: String): ScanReport = lock.withLock {
        var new = 0; var dup = 0; var bad = 0
        // Oldest first so the newest SMS sets the final balance.
        for (item in items.sortedBy { i -> i.parsed?.timestamp ?: i.smsTime ?: 0L }) {
            val p = item.parsed
            if (p == null) { bad++; continue }
            val w = walletForType(item.walletType)
            val (r, _) = saveParsedLocked(w.id, p, source, item.senderId, null, item.smsTime)
            if (r == SaveResult.NEW) new++ else dup++
        }
        ScanReport(scanned = items.size, newCount = new, duplicate = dup, unreadable = bad, rejectedFake = fake)
    }

    /**
     * Background path for SMS and notifications.
     * SMS: sender must be registered + enabled, and that wallet type selected in Settings.
     * Notification: package must map to a wallet type selected for notifications.
     */
    suspend fun processIncoming(address: String, body: String, source: String, time: Long?): AutoSaved? {
        val walletType: String
        val senderId: String
        if (source == "notification") {
            walletType = Catalog.typeForPackage(address) ?: return null
            if (!prefs.notifTracked(walletType)) return null
            senderId = address
        } else {
            val s = matchSender(address, trustedSenders()) ?: return null
            if (!prefs.smsTracked(s.walletType)) return null
            walletType = s.walletType
            senderId = s.senderId
        }
        val parsed = SmsParser.parse(walletType, body) ?: return null
        return lock.withLock {
            val w = walletForType(walletType)
            val (r, t) = saveParsedLocked(w.id, parsed, source, senderId, null, time)
            if (r == SaveResult.NEW && t != null) AutoSaved(w, t) else null
        }
    }

    suspend fun walletIdForType(type: String): Int = lock.withLock { walletForType(type).id }

    suspend fun counts(): Pair<Int, Int> = wallets.count() to txns.count()

    companion object {
        @Volatile private var instance: HisabRepository? = null
        fun get(context: Context): HisabRepository = instance ?: synchronized(this) {
            instance ?: HisabRepository(context).also { instance = it }
        }

        fun hash(text: String): String {
            val norm = text.trim().replace(Regex("""\s+"""), " ")
            return MessageDigest.getInstance("SHA-256").digest(norm.toByteArray())
                .joinToString("") { "%02x".format(it) }.take(32)
        }

        private fun looksLikeMoneySms(body: String): Boolean {
            val l = body.lowercase()
            return ("tk" in l || "bdt" in l || "৳" in body) &&
                ("trxid" in l || "txnid" in l || "balance" in l || "bkash" in l || "nagad" in l)
        }
    }
}
