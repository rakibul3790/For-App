package com.rakib.freelancerhisab.data

import android.content.Context
import androidx.room.Database
import androidx.room.Room
import androidx.room.RoomDatabase
import androidx.room.migration.Migration
import androidx.sqlite.db.SupportSQLiteDatabase

@Database(
    entities = [Wallet::class, HisabTransaction::class, SenderRegistry::class],
    version = 2,
    exportSchema = false
)
abstract class AppDatabase : RoomDatabase() {
    abstract fun walletDao(): WalletDao
    abstract fun transactionDao(): TransactionDao
    abstract fun senderDao(): SenderDao

    companion object {
        /** v2: derived balances (base balance + time) and dismissible gap warnings. Keeps current balances. */
        val MIGRATION_1_2 = object : Migration(1, 2) {
            override fun migrate(db: SupportSQLiteDatabase) {
                db.execSQL("ALTER TABLE wallets ADD COLUMN baseBalance REAL NOT NULL DEFAULT 0")
                db.execSQL("ALTER TABLE wallets ADD COLUMN baseTime INTEGER NOT NULL DEFAULT 0")
                db.execSQL("ALTER TABLE transactions ADD COLUMN gapIgnored INTEGER NOT NULL DEFAULT 0")
                db.execSQL("UPDATE wallets SET baseBalance = balance, baseTime = CAST(strftime('%s','now') AS INTEGER) * 1000")
            }
        }

        @Volatile private var instance: AppDatabase? = null

        fun get(context: Context): AppDatabase = instance ?: synchronized(this) {
            instance ?: Room.databaseBuilder(context.applicationContext, AppDatabase::class.java, "hisab.db")
                .addMigrations(MIGRATION_1_2)
                .build().also { instance = it }
        }
    }
}
