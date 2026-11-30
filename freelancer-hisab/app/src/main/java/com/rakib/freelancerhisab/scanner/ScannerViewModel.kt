package com.rakib.freelancerhisab.scanner

import android.app.Application
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.rakib.freelancerhisab.data.HisabRepository
import com.rakib.freelancerhisab.data.SaveResult
import com.rakib.freelancerhisab.data.ScanItem
import com.rakib.freelancerhisab.data.ScanReport
import com.rakib.freelancerhisab.data.SenderRegistry
import com.rakib.freelancerhisab.parser.ParsedTransaction
import com.rakib.freelancerhisab.parser.SmsParser
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.SharingStarted
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.stateIn
import kotlinx.coroutines.launch
import kotlinx.coroutines.withContext

data class ScanState(
    val busy: Boolean = false,
    /** Messages found by the last inbox scan / bulk paste, waiting for "Save". */
    val pending: List<ScanItem> = emptyList(),
    val pendingFake: Int = 0,
    val pendingSource: String = "inbox",
    val report: ScanReport? = null,
    val noPermission: Boolean = false
)

class ScannerViewModel(app: Application) : AndroidViewModel(app) {
    private val repo = HisabRepository.get(app)
    private val inbox = InboxScanner(app)

    val senders: StateFlow<List<SenderRegistry>> =
        repo.sendersFlow.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val state = MutableStateFlow(ScanState())

    fun scanInbox() {
        if (state.value.busy) return
        if (!inbox.hasPermission()) { state.value = state.value.copy(noPermission = true); return }
        state.value = state.value.copy(busy = true, report = null, noPermission = false)
        viewModelScope.launch {
            val (items, fake) = withContext(Dispatchers.IO) { repo.prepareScan(inbox.readInbox()) }
            state.value = state.value.copy(busy = false, pending = items, pendingFake = fake, pendingSource = "inbox")
        }
    }

    /** Bulk paste: messages separated by a blank line, all from the chosen sender. */
    fun scanPasted(text: String, sender: SenderRegistry) {
        val bodies = text.split(Regex("""\n\s*\n""")).map { it.trim() }.filter { it.isNotEmpty() }
        if (bodies.isEmpty()) return
        state.value = state.value.copy(busy = true, report = null)
        viewModelScope.launch {
            val (items, fake) = withContext(Dispatchers.IO) {
                repo.prepareScan(bodies.map { Triple(sender.senderId, it, null) })
            }
            state.value = state.value.copy(busy = false, pending = items, pendingFake = fake, pendingSource = "paste")
        }
    }

    fun saveAllPending() {
        val s = state.value
        if (s.pending.isEmpty() && s.pendingFake == 0) return
        state.value = s.copy(busy = true)
        viewModelScope.launch {
            val report = withContext(Dispatchers.IO) { repo.commitScan(s.pending, s.pendingFake, s.pendingSource) }
            state.value = ScanState(report = report)
        }
    }

    fun clearPending() { state.value = ScanState() }
    fun dismissPermission() { state.value = state.value.copy(noPermission = false) }

    /** Single paste: returns the parsed fields for the editable form, or null if unreadable. */
    fun parseSingle(sender: SenderRegistry, body: String): ParsedTransaction? =
        SmsParser.parse(sender.walletType, body)

    suspend fun isDuplicate(p: ParsedTransaction) = withContext(Dispatchers.IO) { repo.isDuplicate(p) }

    suspend fun saveSingle(walletType: String, p: ParsedTransaction, senderId: String, note: String?): SaveResult =
        withContext(Dispatchers.IO) {
            val wid = repo.walletIdForType(walletType)
            repo.saveParsed(wid, p, "paste", senderId, note)
        }

    fun addSender(id: String, name: String, type: String) = viewModelScope.launch { repo.addSender(id, name, type) }
    fun deleteSender(s: SenderRegistry) = viewModelScope.launch { repo.deleteSender(s) }
    fun toggleSender(s: SenderRegistry, on: Boolean) = viewModelScope.launch { repo.setSenderEnabled(s, on) }
}
