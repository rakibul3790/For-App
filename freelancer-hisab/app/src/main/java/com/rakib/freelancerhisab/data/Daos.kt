package com.rakib.freelancerhisab.data

import androidx.room.Dao
import androidx.room.Delete
import androidx.room.Insert
import androidx.room.OnConflictStrategy
import androidx.room.Query
import androidx.room.Update
import kotlinx.coroutines.flow.Flow

@Dao
interface WalletDao {
    @Query("SELECT * FROM wallets ORDER BY sortOrder, id")
    fun observeAll(): Flow<List<Wallet>>

    @Query("SELECT * FROM wallets ORDER BY sortOrder, id")
    suspend fun all(): List<Wallet>

    @Query("SELECT * FROM wallets WHERE id = :id")
    suspend fun byId(id: Int): Wallet?

    @Query("SELECT * FROM wallets WHERE type = :type ORDER BY sortOrder, id LIMIT 1")
    suspend fun firstOfType(type: String): Wallet?

    @Query("SELECT COUNT(*) FROM wallets")
    suspend fun count(): Int

    @Insert
    suspend fun insert(wallet: Wallet): Long

    @Update
    suspend fun update(wallet: Wallet)

    @Delete
    suspend fun delete(wallet: Wallet)

    @Query("UPDATE wallets SET balance = balance + :delta WHERE id = :id")
    suspend fun addToBalance(id: Int, delta: Double)

    @Query("UPDATE wallets SET balance = :balance WHERE id = :id")
    suspend fun setBalance(id: Int, balance: Double)
}

@Dao
interface TransactionDao {
    @Query("SELECT * FROM transactions ORDER BY timestamp DESC, id DESC")
    fun observeAll(): Flow<List<HisabTransaction>>

    @Query("SELECT COUNT(*) FROM transactions WHERE trxId = :trxId")
    suspend fun countByTrxId(trxId: String): Int

    @Query("SELECT COUNT(*) FROM transactions WHERE smsHash = :hash")
    suspend fun countByHash(hash: String): Int

    @Query("SELECT MAX(timestamp) FROM transactions WHERE walletId = :walletId AND id != :exceptId")
    suspend fun latestTimestamp(walletId: Int, exceptId: Int): Long?

    @Query("SELECT COUNT(*) FROM transactions")
    suspend fun count(): Int

    @Query("SELECT * FROM transactions WHERE walletId = :walletId")
    suspend fun forWallet(walletId: Int): List<HisabTransaction>

    @Query("SELECT * FROM transactions WHERE id = :id")
    suspend fun byId(id: Int): HisabTransaction?

    /** Same money event seen twice (e.g. app notification without TrxID, then the SMS). */
    @Query(
        "SELECT COUNT(*) FROM transactions WHERE walletId = :walletId AND type = :type " +
            "AND ABS(amount - :amount) < 0.01 AND timestamp BETWEEN :from AND :to " +
            "AND (trxId IS NULL OR :trxId IS NULL)"
    )
    suspend fun countSimilar(walletId: Int, type: String, amount: Double, from: Long, to: Long, trxId: String?): Int

    @Query("UPDATE transactions SET gapIgnored = 1 WHERE id = :id")
    suspend fun ignoreGap(id: Int)

    @Insert
    suspend fun insert(txn: HisabTransaction): Long

    @Update
    suspend fun update(txn: HisabTransaction)

    @Delete
    suspend fun delete(txn: HisabTransaction)

    @Query("DELETE FROM transactions WHERE walletId = :walletId")
    suspend fun deleteForWallet(walletId: Int)
}

@Dao
interface SenderDao {
    @Query("SELECT * FROM senders ORDER BY isBuiltIn DESC, displayName")
    fun observeAll(): Flow<List<SenderRegistry>>

    @Query("SELECT * FROM senders WHERE isEnabled = 1")
    suspend fun enabled(): List<SenderRegistry>

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    suspend fun upsert(sender: SenderRegistry)

    @Insert(onConflict = OnConflictStrategy.IGNORE)
    suspend fun insertAll(senders: List<SenderRegistry>)

    @Delete
    suspend fun delete(sender: SenderRegistry)
}
