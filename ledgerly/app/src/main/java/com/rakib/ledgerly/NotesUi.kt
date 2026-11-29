@file:OptIn(ExperimentalMaterial3Api::class)

package com.rakib.ledgerly

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material.icons.filled.PushPin
import androidx.compose.material.icons.outlined.Delete
import androidx.compose.material.icons.outlined.PushPin
import androidx.compose.material.icons.automirrored.outlined.ReceiptLong
import androidx.compose.material3.Button
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import java.time.LocalDate

/* ---------------------------------------------------------------- notes tab */

@Composable
fun NotesScreen(today: LocalDate, a: Actions) {
    var editing by remember { mutableStateOf<Note?>(null) }
    var creating by remember { mutableStateOf(false) }
    val notes = Notes.sorted

    Box(Modifier.fillMaxSize()) {
        Column(Modifier.fillMaxSize()) {
            ScreenTitle(S.quickNotes, S.quickNotesDesc)
            if (notes.isEmpty()) {
                Column(Modifier.fillMaxWidth().padding(32.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                    Spacer(Modifier.height(40.dp))
                    Box(Modifier.size(72.dp).clip(RoundedCornerShape(22.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
                        Icon(Icons.Filled.Mic, null, tint = P.accent, modifier = Modifier.size(32.dp))
                    }
                    Spacer(Modifier.height(16.dp))
                    Text(S.noNotes, style = MaterialTheme.typography.titleMedium, color = P.text)
                    Spacer(Modifier.height(6.dp))
                    Text(S.noNotesHint, style = MaterialTheme.typography.bodyMedium, color = P.muted, textAlign = androidx.compose.ui.text.style.TextAlign.Center)
                }
            } else {
                LazyColumn(
                    Modifier.weight(1f),
                    contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 6.dp, bottom = 110.dp),
                    verticalArrangement = Arrangement.spacedBy(10.dp),
                ) {
                    items(notes, key = { it.id }) { n ->
                        Column(
                            Modifier.animateItem().fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(P.card)
                                .border(1.dp, if (n.pinned) P.accent.copy(alpha = 0.5f) else P.line, RoundedCornerShape(18.dp))
                                .clickable { editing = n }.padding(16.dp),
                        ) {
                            Text(n.text, style = MaterialTheme.typography.bodyLarge, color = P.text, maxLines = 6, overflow = TextOverflow.Ellipsis)
                            Spacer(Modifier.height(10.dp))
                            Row(verticalAlignment = Alignment.CenterVertically) {
                                if (n.pinned) {
                                    Icon(Icons.Filled.PushPin, null, tint = P.accent, modifier = Modifier.size(14.dp))
                                    Spacer(Modifier.width(6.dp))
                                }
                                Text(relTime(n.time), style = MaterialTheme.typography.labelMedium, color = P.muted)
                            }
                        }
                    }
                }
            }
        }
        // floating actions: new note + speak
        Row(Modifier.align(Alignment.BottomEnd).padding(18.dp), verticalAlignment = Alignment.CenterVertically) {
            Box(
                Modifier.size(48.dp).shadow(6.dp, CircleShape).clip(CircleShape).background(P.card).clickable { creating = true },
                contentAlignment = Alignment.Center,
            ) { Icon(Icons.Filled.Add, S.newNote, tint = P.accent) }
            Spacer(Modifier.width(12.dp))
            Box(
                Modifier.size(60.dp).shadow(10.dp, CircleShape, ambientColor = P.accent, spotColor = P.accent).clip(CircleShape)
                    .background(Brush.linearGradient(listOf(P.hero, P.heroEnd))).clickable { a.startVoice(today) },
                contentAlignment = Alignment.Center,
            ) { Icon(Icons.Filled.Mic, S.voice, tint = Color.White, modifier = Modifier.size(28.dp)) }
        }
    }

    if (creating) NoteSheet(null, onDismiss = { creating = false }, a = a, today = today)
    editing?.let { n -> NoteSheet(n, onDismiss = { editing = null }, a = a, today = today) }
}

/** Write or edit a note; pin, delete, or turn it into an expense. */
@Composable
fun NoteSheet(note: Note?, onDismiss: () -> Unit, a: Actions, today: LocalDate) {
    val sheet = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    var text by remember { mutableStateOf(note?.text ?: "") }
    var pinned by remember { mutableStateOf(note?.pinned ?: false) }
    ModalBottomSheet(onDismissRequest = onDismiss, sheetState = sheet, containerColor = P.bg) {
        Column(Modifier.fillMaxWidth().padding(horizontal = 20.dp).navigationBarsPadding().imePadding()) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(if (note == null) S.newNote else S.editNote, style = MaterialTheme.typography.titleLarge, color = P.text, modifier = Modifier.weight(1f))
                IconButton(onClick = { pinned = !pinned }) {
                    Icon(if (pinned) Icons.Filled.PushPin else Icons.Outlined.PushPin, if (pinned) S.unpin else S.pin, tint = if (pinned) P.accent else P.muted)
                }
                if (note != null) {
                    IconButton(onClick = {
                        Notes.delete(note.id); onDismiss()
                        a.toast(S.deleted)
                    }) { Icon(Icons.Outlined.Delete, S.delete, tint = P.danger) }
                }
            }
            Spacer(Modifier.height(10.dp))
            OutlinedTextField(
                value = text, onValueChange = { text = it }, placeholder = { Text(S.noteHint) },
                minLines = 5, colors = fieldColors(), modifier = Modifier.fillMaxWidth().heightIn(min = 140.dp),
            )
            Spacer(Modifier.height(14.dp))
            Row(verticalAlignment = Alignment.CenterVertically) {
                if (note != null) {
                    TextButton(onClick = { onDismiss(); a.openEditor(EditorRequest(null, today, text.lines().firstOrNull().orEmpty().take(60))) }) {
                        Icon(Icons.AutoMirrored.Outlined.ReceiptLong, null, tint = P.accent, modifier = Modifier.size(18.dp))
                        Spacer(Modifier.width(6.dp))
                        Text(S.toExpense, color = P.accent)
                    }
                }
                Spacer(Modifier.weight(1f))
                Button(
                    onClick = {
                        val t = text.trim()
                        if (t.isNotEmpty()) {
                            if (note == null) { val n = Notes.add(t); if (pinned) Notes.update(n.copy(pinned = true)) }
                            else Notes.update(note.copy(text = t, pinned = pinned))
                        } else if (note != null) Notes.delete(note.id)
                        onDismiss()
                    },
                    shape = RoundedCornerShape(14.dp), modifier = Modifier.height(48.dp),
                ) { Text(S.save) }
            }
            Spacer(Modifier.height(18.dp))
        }
    }
}

/* ---------------------------------------------------------------- confirm voice result */

/** Shown when auto-confirm is off: review what was heard before it is saved. */
@Composable
fun VoiceConfirmSheet(items0: List<ParsedItem>, note0: String, onSave: (List<ParsedItem>, String) -> Unit, onDismiss: () -> Unit) {
    val sheet = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    val items = remember { mutableStateListOf<ParsedItem>().apply { addAll(items0) } }
    var note by remember { mutableStateOf(note0) }
    ModalBottomSheet(onDismissRequest = onDismiss, sheetState = sheet, containerColor = P.bg) {
        Column(Modifier.fillMaxWidth().verticalScroll(rememberScrollState()).padding(horizontal = 20.dp).navigationBarsPadding()) {
            Text(S.confirmTitle, style = MaterialTheme.typography.titleLarge, color = P.text)
            Spacer(Modifier.height(14.dp))
            if (items.isNotEmpty()) {
                SectionLabel(S.detected)
                Panel(padding = 0.dp) {
                    items.forEachIndexed { i, p ->
                        if (i > 0) Divider()
                        Row(Modifier.fillMaxWidth().padding(start = 16.dp, end = 4.dp, top = 10.dp, bottom = 10.dp), verticalAlignment = Alignment.CenterVertically) {
                            CategoryBadge(p.category)
                            Spacer(Modifier.width(12.dp))
                            Column(Modifier.weight(1f)) {
                                Text(p.item.ifBlank { S.categoryName(p.category) }, style = MaterialTheme.typography.bodyLarge, color = P.text)
                                Text(S.categoryName(p.category), style = MaterialTheme.typography.bodyMedium, color = P.muted)
                            }
                            Text(moneyIn(p.amount, resolveCurrency(p.currency)), style = MaterialTheme.typography.titleMedium, color = P.text)
                            IconButton(onClick = { items.removeAt(i) }) { Icon(Icons.Filled.Close, S.remove, tint = P.muted, modifier = Modifier.size(18.dp)) }
                        }
                    }
                }
                Spacer(Modifier.height(14.dp))
            }
            if (note.isNotBlank()) {
                SectionLabel(S.willBeNote)
                Row(
                    Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(14.dp)).padding(start = 14.dp, top = 6.dp, bottom = 6.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text(note, style = MaterialTheme.typography.bodyMedium, color = P.text, modifier = Modifier.weight(1f))
                    IconButton(onClick = { note = "" }) { Icon(Icons.Filled.Close, S.remove, tint = P.muted, modifier = Modifier.size(18.dp)) }
                }
                Spacer(Modifier.height(14.dp))
            }
            Row(verticalAlignment = Alignment.CenterVertically) {
                TextButton(onClick = onDismiss) { Text(S.cancel, color = P.muted) }
                Spacer(Modifier.weight(1f))
                Button(
                    onClick = { onSave(items.toList(), note) }, enabled = items.isNotEmpty() || note.isNotBlank(),
                    shape = RoundedCornerShape(14.dp), modifier = Modifier.height(50.dp),
                ) { Text(S.addAll) }
            }
            Spacer(Modifier.height(18.dp))
        }
    }
}
