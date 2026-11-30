package com.rakib.freelancerhisab.data

import androidx.room.ColumnInfo
import androidx.room.Entity
import androidx.room.Index
import androidx.room.PrimaryKey

@Entity(tableName = "wallets")
data class Wallet(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val name: String,
    /** bank, bkash, nagad, rocket, upay, cash, payoneer, wise, custom */
    val type: String,
    val balance: Double = 0.0,
    val currency: String = "BDT",
    val brandColor: Long = 0xFF757575,
    val isDefault: Boolean = false,
    val sortOrder: Int = 0,
    /** Balance the user set by hand (or the opening balance) and when. Newer SMS balances win. */
    @ColumnInfo(defaultValue = "0") val baseBalance: Double = 0.0,
    @ColumnInfo(defaultValue = "0") val baseTime: Long = 0L
)

@Entity(
    tableName = "transactions",
    indices = [Index("walletId"), Index("trxId"), Index("smsHash"), Index("timestamp")]
)
data class HisabTransaction(
    @PrimaryKey(autoGenerate = true) val id: Int = 0,
    val walletId: Int,
    val type: String,
    val amount: Double,
    val fee: Double = 0.0,
    val balanceAfter: Double? = null,
    val counterparty: String? = null,
    val trxId: String? = null,
    /** manual, paste, inbox, sms, notification, screenshot */
    val source: String,
    val senderId: String? = null,
    val note: String? = null,
    /** Hash of the SMS text, used to skip duplicates when there is no TrxID. */
    val smsHash: String? = null,
    val timestamp: Long = System.currentTimeMillis(),
    /** User said "this mismatch is fine", so the gap warning before this entry is hidden. */
    @ColumnInfo(defaultValue = "0") val gapIgnored: Boolean = false
)

@Entity(tableName = "senders")
data class SenderRegistry(
    /** Stored normalised (lower case, no spaces or +88). */
    @PrimaryKey val senderId: String,
    val displayName: String,
    val walletType: String,
    val isBuiltIn: Boolean = false,
    val isEnabled: Boolean = true
)
