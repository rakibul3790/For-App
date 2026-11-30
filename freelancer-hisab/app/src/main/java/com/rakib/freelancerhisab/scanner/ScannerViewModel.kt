package com.rakib.freelancerhisab.scanner

import android.app.Application
import android.net.Uri
import androidx.lifecycle.AndroidViewModel
import androidx.lifecycle.viewModelScope
import com.rakib.freelancerhisab.data.HisabRepository
import com.rakib.freelancerhisab.data.SaveResult
import com.rakib.freelancerhisab.data.ScanItem
import com.rakib.freelancerhisab.data.ScanReport
import com.rakib.freelancerhisab.data.SenderRegistry
import com.rakib.freelancerhisab.parser.ParsedTransaction
import com.rakib.freelancerhisab.parser.SmsParser
import com.rakib.freelancerhisab.parser.StatementParser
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
    val noPermission: Boolean = false,
    val lastScan: Long = 0L
)

/** Statement import flow: pick PDF → (password) → preview → save. */
sealed class ImportState {
    data object Idle : ImportState()
    data object Reading : ImportState()
    data class NeedPassword(val uri: Uri, val wrong: Boolean) : ImportState()
    data class Preview(val walletType: String, val items: List<ScanItem>) : ImportState()
    data class Done(val report: ScanReport) : ImportState()
    data class Error(val message: String) : ImportState()
}

class ScannerViewModel(app: Application) : AndroidViewModel(app) {
    private val repo = HisabRepository.get(app)
    private val inbox = InboxScanner(app)

    val senders: StateFlow<List<SenderRegistry>> =
        repo.sendersFlow.stateIn(viewModelScope, SharingStarted.WhileSubscribed(5000), emptyList())

    val state = MutableStateFlow(ScanState())
    val importState = MutableStateFlow<ImportState>(ImportState.Idle)

    fun scanInbox() {
        if (state.value.busy) return
        if (!inbox.hasPermission()) { state.value = state.value.copy(noPermission = true); return }
        state.value = state.value.copy(busy = true, report = null, noPermission = false)
        viewModelScope.launch {
            val (items, fake) = withContext(Dispatchers.IO) { repo.prepareScan(inbox.readInbox()) }
            state.value = state.value.copy(busy = false, pending = items, pendingFake = fake, pendingSource = "inbox", lastScan = System.currentTimeMillis())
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
            state.value = ScanState(report = report, lastScan = s.lastScan)
        }
    }

    fun clearPending() { state.value = ScanState(lastScan = state.value.lastScan) }
    fun dismissPermission() { state.value = state.value.copy(noPermission = false) }

    // ---- statement import ----

    fun openStatement(uri: Uri, password: String?, walletHint: String?) {
        importState.value = ImportState.Reading
        viewModelScope.launch {
            val result = withContext(Dispatchers.IO) { StatementReader.read(getApplication<Application>(), uri, password) }
            importState.value = when (result) {
                is StatementText.NeedsPassword -> ImportState.NeedPassword(uri, result.wrong)
                is StatementText.Failed -> ImportState.Error(result.message)
                is StatementText.Ok -> {
                    val type = walletHint ?: StatementParser.detectWallet(result.text) ?: "bkash"
                    val rows = StatementParser.parse(result.text, type)
                    if (rows.isEmpty()) ImportState.Error("")
                    else ImportState.Preview(type, withContext(Dispatchers.IO) { repo.prepareRows(type, rows) })
                }
            }
        }
    }

    fun saveStatement() {
        val p = importState.value as? ImportState.Preview ?: return
        importState.value = ImportState.Reading
        viewModelScope.launch {
            val report = withContext(Dispatchers.IO) { repo.commitScan(p.items, 0, "statement") }
            importState.value = ImportState.Done(report)
        }
    }

    fun closeImport() { importState.value = ImportState.Idle }

    // ---- single SMS ----

    /** Single paste: returns the parsed fields for the editable form, or null if unreadable. */
    fun parseSingle(sender: SenderRegistry, body: String): ParsedTransaction? =
        SmsParser.parse(sender.walletType, body)

    suspend fun saveSingle(walletType: String, p: ParsedTransaction, senderId: String, note: String?): SaveResult =
        withContext(Dispatchers.IO) {
            val wid = repo.walletIdForType(walletType)
            repo.saveParsed(wid, p, "paste", senderId, note)
        }

    fun addSender(id: String, name: String, type: String) = viewModelScope.launch { repo.addSender(id, name, type) }
    fun deleteSender(s: SenderRegistry) = viewModelScope.launch { repo.deleteSender(s) }
    fun toggleSender(s: SenderRegistry, on: Boolean) = viewModelScope.launch { repo.setSenderEnabled(s, on) }
}
