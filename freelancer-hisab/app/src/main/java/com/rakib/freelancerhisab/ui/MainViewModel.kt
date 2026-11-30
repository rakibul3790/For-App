package com.rakib.freelancerhisab.ui

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.rakib.freelancerhisab.data.HisabRepository
import com.rakib.freelancerhisab.data.HisabTransaction
import com.rakib.freelancerhisab.data.SaveResult
import com.rakib.freelancerhisab.data.Wallet
import com.rakib.freelancerhisab.ledger.Gap
import com.rakib.freelancerhisab.parser.ParsedTransaction
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.combine
import kotlinx.coroutines.flow.flowOn
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

class MainViewModel(app: Application) : AndroidViewModel(app) {
    val repo = HisabRepository.get(app)

    val wallets: StateFlow<List<Wallet>> =
        repo.walletsFlow.stateIn(viewModelScope, SharingStarted.Eagerly, emptyList())
    val transactions: StateFlow<List<HisabTransaction>> =
        repo.transactionsFlow.stateIn(viewModelScope, SharingStarted.Eagerly, emptyList())

    /** Missing-transaction warnings for every wallet, recalculated whenever data changes. */
    val gaps: StateFlow<Map<Int, List<Gap>>> =
        combine(repo.walletsFlow, repo.transactionsFlow) { ws, ts -> ws.associate { w -> w.id to repo.gapsFor(w.id, ts) } }
            .flowOn(Dispatchers.Default)
            .stateIn(viewModelScope, SharingStarted.Eagerly, emptyMap())

    init {
        viewModelScope.launch(Dispatchers.IO) { repo.seedIfNeeded() }
    }

    /** New entry (manual, pasted SMS or screenshot). Skips duplicates by TrxID / SMS text. */
    suspend fun saveNew(walletId: Int, p: ParsedTransaction, source: String, note: String?): SaveResult =
        withContext(Dispatchers.IO) { repo.saveParsed(walletId, p, source, null, note) }

    fun update(old: HisabTransaction, new: HisabTransaction) = viewModelScope.launch(Dispatchers.IO) { repo.updateTransaction(old, new) }
    fun delete(t: HisabTransaction) = viewModelScope.launch(Dispatchers.IO) { repo.deleteTransaction(t) }

    fun addWallet(name: String, type: String, opening: Double) = viewModelScope.launch(Dispatchers.IO) { repo.addWallet(name, type, opening) }
    fun renameWallet(id: Int, name: String) = viewModelScope.launch(Dispatchers.IO) { repo.renameWallet(id, name) }
    fun setRealBalance(id: Int, real: Double, note: String?) = viewModelScope.launch(Dispatchers.IO) { repo.setRealBalance(id, real, note) }
    fun deleteWallet(w: Wallet) = viewModelScope.launch(Dispatchers.IO) { repo.deleteWallet(w) }

    fun fillGap(g: Gap, type: String, amount: Double, note: String?) = viewModelScope.launch(Dispatchers.IO) { repo.fillGap(g, type, amount, note) }
    fun ignoreGap(g: Gap) = viewModelScope.launch(Dispatchers.IO) { repo.ignoreGap(g) }
}
