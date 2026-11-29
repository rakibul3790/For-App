@file:OptIn(ExperimentalMaterial3Api::class, ExperimentalLayoutApi::class, ExperimentalFoundationApi::class)

package com.rakib.ledgerly

import androidx.compose.foundation.Canvas
import androidx.compose.foundation.combinedClickable
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Refresh
import kotlinx.coroutines.launch
import androidx.compose.material.icons.outlined.Search
import androidx.compose.material3.IconButton
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.SwipeToDismissBox
import androidx.compose.material3.SwipeToDismissBoxValue
import androidx.compose.material3.rememberSwipeToDismissBoxState
import androidx.compose.ui.draw.shadow
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.outlined.CalendarMonth
import androidx.compose.material.icons.outlined.Delete
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.DatePicker
import androidx.compose.material3.DatePickerDialog
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.ModalBottomSheet
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material3.OutlinedTextFieldDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.material3.rememberDatePickerState
import androidx.compose.material3.rememberModalBottomSheetState
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.text.input.KeyboardCapitalization
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import java.time.Instant
import java.time.LocalDate
import java.time.ZoneOffset

/* ---------------------------------------------------------------- basics */

@Composable
fun Panel(modifier: Modifier = Modifier, padding: Dp = 16.dp, content: @Composable ColumnScope.() -> Unit) {
    Column(
        modifier
            .fillMaxWidth()
            .clip(RoundedCornerShape(14.dp))
            .background(P.card)
            .border(1.dp, P.line, RoundedCornerShape(14.dp))
            .padding(padding),
        content = content,
    )
}

@Composable
fun SectionLabel(text: String, modifier: Modifier = Modifier) {
    Text(
        text.uppercase(),
        modifier = modifier.padding(start = 4.dp, bottom = 8.dp, top = 4.dp),
        style = MaterialTheme.typography.labelMedium,
        color = P.muted,
        letterSpacing = 0.6.sp,
    )
}

@Composable
fun StatBlock(label: String, value: String, modifier: Modifier = Modifier, valueColor: Color = P.text) {
    Column(modifier) {
        Text(label, style = MaterialTheme.typography.labelMedium, color = P.muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
        Spacer(Modifier.height(4.dp))
        FitText(value, MaterialTheme.typography.titleMedium, valueColor, fontWeight = FontWeight.SemiBold)
    }
}

@Composable
fun CategoryBadge(c: Category, size: Dp = 38.dp) {
    Box(
        Modifier.size(size).clip(RoundedCornerShape(10.dp)).background(c.color().copy(alpha = 0.13f)),
        contentAlignment = Alignment.Center,
    ) {
        Icon(c.icon(), contentDescription = null, tint = c.color(), modifier = Modifier.size(size * 0.52f))
    }
}

@Composable
fun EmptyState(title: String, body: String? = null, modifier: Modifier = Modifier) {
    Column(modifier.fillMaxWidth().padding(vertical = 40.dp, horizontal = 24.dp), horizontalAlignment = Alignment.CenterHorizontally) {
        Text(title, style = MaterialTheme.typography.titleMedium, color = P.text)
        if (body != null) {
            Spacer(Modifier.height(6.dp))
            Text(body, style = MaterialTheme.typography.bodyMedium, color = P.muted, textAlign = androidx.compose.ui.text.style.TextAlign.Center)
        }
    }
}

/* ---------------------------------------------------------------- expense row */

@Composable
fun ExpenseRow(
    e: Expense,
    showDate: Boolean = false,
    selected: Boolean? = null,          // null = not in selection mode
    onLongClick: (() -> Unit)? = null,
    onClick: () -> Unit,
) {
    val c = Category.of(e.category)
    val bg by androidx.compose.animation.animateColorAsState(if (selected == true) P.accentSoft else Color.Transparent, label = "rowsel")
    Row(
        Modifier.fillMaxWidth().background(bg)
            .combinedClickable(onClick = onClick, onLongClick = onLongClick)
            .padding(horizontal = 16.dp, vertical = 12.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        androidx.compose.animation.AnimatedContent(selected != null, label = "selmode") { selecting ->
            if (selecting) {
                Box(Modifier.size(38.dp), contentAlignment = Alignment.Center) {
                    Box(
                        Modifier.size(24.dp).clip(CircleShape)
                            .background(if (selected == true) P.accent else Color.Transparent)
                            .border(2.dp, if (selected == true) P.accent else P.faint, CircleShape),
                        contentAlignment = Alignment.Center,
                    ) {
                        if (selected == true) Icon(Icons.Filled.Check, null, tint = P.onAccent, modifier = Modifier.size(16.dp))
                    }
                }
            } else CategoryBadge(c)
        }
        Spacer(Modifier.width(12.dp))
        Column(Modifier.weight(1f)) {
            Text(e.item.ifBlank { S.categoryName(c) }, style = MaterialTheme.typography.bodyLarge, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis)
            Text(
                (if (showDate) dateShort(e.date) + " · " else "") + clock(e.clock) + " · " + S.categoryName(c),
                style = MaterialTheme.typography.bodyMedium, color = P.muted, maxLines = 1, overflow = TextOverflow.Ellipsis,
            )
        }
        Spacer(Modifier.width(8.dp))
        Column(Modifier.widthIn(max = 160.dp), horizontalAlignment = Alignment.End) {
            FitText(money(e.shown), MaterialTheme.typography.titleMedium, P.text, fontWeight = FontWeight.SemiBold)
            if (e.currency != Prefs.currencyCode) {
                // the original amount, as spent
                FitText((if (Fx.approximate(e)) "≈ " else "") + moneyIn(e.amount, e.currency), MaterialTheme.typography.labelMedium, P.muted, minSize = 9.sp)
            }
        }
    }
}

@Composable
fun Divider(inset: Dp = 66.dp) {
    Box(Modifier.padding(start = inset).fillMaxWidth().height(1.dp).background(P.line))
}

/* ---------------------------------------------------------------- category breakdown */

@Composable
fun CategoryBreakdown(list: List<Expense>) {
    val total = list.total()
    val rows = list.groupBy { Category.of(it.category) }.map { it.key to it.value.total() }.sortedByDescending { it.second }
    if (rows.isEmpty()) { EmptyState(S.noData); return }
    // stacked overview bar
    Row(Modifier.fillMaxWidth().height(10.dp).clip(RoundedCornerShape(5.dp))) {
        rows.forEach { (c, v) ->
            val w = (v / total).toFloat()
            if (w > 0f) Box(Modifier.weight(w).height(10.dp).background(c.color()))
        }
    }
    Spacer(Modifier.height(14.dp))
    rows.forEachIndexed { i, (c, v) ->
        if (i > 0) Spacer(Modifier.height(12.dp))
        Row(verticalAlignment = Alignment.CenterVertically) {
            CategoryBadge(c, 32.dp)
            Spacer(Modifier.width(10.dp))
            Column(Modifier.weight(1f)) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Text(S.categoryName(c), style = MaterialTheme.typography.bodyMedium, color = P.text, modifier = Modifier.weight(1f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                    FitText(money(v), MaterialTheme.typography.bodyMedium, P.text, Modifier.widthIn(max = 150.dp), fontWeight = FontWeight.SemiBold)
                }
                Spacer(Modifier.height(5.dp))
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.weight(1f).height(4.dp).clip(RoundedCornerShape(2.dp)).background(P.line)) {
                        Box(Modifier.fillMaxWidth((v / total).toFloat().coerceIn(0.01f, 1f)).height(4.dp).background(c.color()))
                    }
                    Spacer(Modifier.width(8.dp))
                    Text(digits("${Math.round(v / total * 100)}%"), style = MaterialTheme.typography.labelMedium, color = P.muted, modifier = Modifier.width(38.dp), textAlign = androidx.compose.ui.text.style.TextAlign.End)
                }
            }
        }
    }
}

/* ---------------------------------------------------------------- bar chart */

@Composable
fun BarChart(values: List<Double>, labels: List<String>, highlight: Int = -1, height: Dp = 150.dp) {
    val max = (values.maxOrNull() ?: 0.0).coerceAtLeast(1.0)
    val accent = P.accent
    val soft = P.accent.copy(alpha = 0.35f)
    val grid = P.line
    Column {
        Canvas(Modifier.fillMaxWidth().height(height)) {
            val n = values.size.coerceAtLeast(1)
            val slot = size.width / n
            val barW = (slot * 0.62f).coerceAtMost(28.dp.toPx())
            for (g in 1..3) {
                val y = size.height * g / 4f
                drawLine(grid, Offset(0f, y), Offset(size.width, y), strokeWidth = 1f)
            }
            values.forEachIndexed { i, v ->
                val h = (v / max).toFloat() * (size.height - 4.dp.toPx())
                if (v > 0) {
                    drawRoundRect(
                        color = if (highlight == -1 || i == highlight) accent else soft,
                        topLeft = Offset(i * slot + (slot - barW) / 2f, size.height - h),
                        size = Size(barW, h.coerceAtLeast(2f)),
                        cornerRadius = CornerRadius(3.dp.toPx(), 3.dp.toPx()),
                    )
                }
            }
        }
        Spacer(Modifier.height(6.dp))
        if (labels.size == values.size) {
            // one label under each bar
            Row(Modifier.fillMaxWidth()) {
                labels.forEach {
                    Box(Modifier.weight(1f), contentAlignment = Alignment.Center) {
                        Text(it, style = MaterialTheme.typography.labelMedium, color = P.faint, maxLines = 1)
                    }
                }
            }
        } else {
            Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.SpaceBetween) {
                labels.forEach { Text(it, style = MaterialTheme.typography.labelMedium, color = P.faint) }
            }
        }
    }
}

/* ---------------------------------------------------------------- editor */

@Composable
fun ConfirmDialog(title: String, body: String, confirm: String, onConfirm: () -> Unit, onDismiss: () -> Unit) {
    AlertDialog(
        onDismissRequest = onDismiss,
        title = { Text(title) },
        text = { Text(body) },
        confirmButton = { TextButton(onClick = { onConfirm(); onDismiss() }) { Text(confirm, color = P.danger) } },
        dismissButton = { TextButton(onClick = onDismiss) { Text(S.cancel) } },
        containerColor = P.card,
    )
}

@Composable
fun fieldColors() = OutlinedTextFieldDefaults.colors(
    focusedBorderColor = P.accent, unfocusedBorderColor = P.line, focusedLabelColor = P.accent,
    cursorColor = P.accent, focusedContainerColor = P.card, unfocusedContainerColor = P.card,
)

/**
 * Bottom sheet to add or edit one expense. [initial] null = new expense on [defaultDate].
 */
@Composable
fun ExpenseEditor(
    initial: Expense?,
    defaultDate: LocalDate,
    prefillItem: String = "",
    onSave: (Expense) -> Unit,
    onDelete: (Expense) -> Unit,
    onDismiss: () -> Unit,
) {
    val sheet = rememberModalBottomSheetState(skipPartiallyExpanded = true)
    var item by remember { mutableStateOf(initial?.item ?: prefillItem) }
    var amount by remember { mutableStateOf(initial?.let { plainAmount(it.amount) } ?: "") }
    var cat by remember { mutableStateOf(initial?.let { Category.of(it.category) } ?: ExpenseParser.categorize(prefillItem)) }
    var catTouched by remember { mutableStateOf(initial != null) }
    var currency by remember { mutableStateOf(initial?.currency ?: Prefs.currencyCode) }
    var pickCurrency by remember { mutableStateOf(false) }
    var date by remember { mutableStateOf(initial?.date ?: defaultDate) }
    var note by remember { mutableStateOf(initial?.note ?: "") }
    var error by remember { mutableStateOf(false) }
    var pickDate by remember { mutableStateOf(false) }
    var confirmDelete by remember { mutableStateOf(false) }

    ModalBottomSheet(onDismissRequest = onDismiss, sheetState = sheet, containerColor = P.bg) {
        Column(
            Modifier.fillMaxWidth().verticalScroll(rememberScrollState()).padding(horizontal = 20.dp).navigationBarsPadding().imePadding(),
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(if (initial == null) S.addExpense else S.editExpense, style = MaterialTheme.typography.titleLarge, color = P.text, modifier = Modifier.weight(1f))
                if (initial != null) {
                    TextButton(onClick = { confirmDelete = true }) {
                        Icon(Icons.Outlined.Delete, null, tint = P.danger, modifier = Modifier.size(18.dp))
                        Spacer(Modifier.width(4.dp))
                        Text(S.delete, color = P.danger)
                    }
                }
            }
            Spacer(Modifier.height(16.dp))
            OutlinedTextField(
                value = amount,
                onValueChange = { v -> amount = ExpenseParser.normalize(v).filter { it.isDigit() || it == '.' }; error = false },
                label = { Text(S.amount) },
                prefix = { Text((Currencies.byCode(currency)?.symbol ?: "$currency ").let { if (it.endsWith(" ")) it else "$it " }) },
                trailingIcon = {
                    Row(
                        Modifier.padding(end = 8.dp).clip(RoundedCornerShape(10.dp)).background(P.accentSoft).clickable { pickCurrency = true }
                            .padding(horizontal = 8.dp, vertical = 6.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Currencies.byCode(currency)?.let { Text(it.flag, fontSize = 14.sp); Spacer(Modifier.width(4.dp)) }
                        Text(currency, style = MaterialTheme.typography.labelLarge, color = P.accent)
                    }
                },
                singleLine = true,
                isError = error,
                supportingText = { if (error) Text(S.amountRequired) },
                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Decimal),
                textStyle = MaterialTheme.typography.headlineSmall,
                colors = fieldColors(),
                modifier = Modifier.fillMaxWidth(),
            )
            Spacer(Modifier.height(10.dp))
            OutlinedTextField(
                value = item,
                onValueChange = { item = it; if (!catTouched) cat = ExpenseParser.categorize(it) },
                label = { Text(S.item) },
                placeholder = { Text(S.itemHint) },
                singleLine = true,
                keyboardOptions = KeyboardOptions(capitalization = KeyboardCapitalization.Sentences),
                colors = fieldColors(),
                modifier = Modifier.fillMaxWidth(),
            )
            Spacer(Modifier.height(16.dp))
            Text(S.category, style = MaterialTheme.typography.labelLarge, color = P.muted)
            Spacer(Modifier.height(8.dp))
            FlowRow(horizontalArrangement = Arrangement.spacedBy(8.dp), verticalArrangement = Arrangement.spacedBy(8.dp)) {
                Category.entries.forEach { c ->
                    val sel = c == cat
                    Row(
                        Modifier
                            .clip(RoundedCornerShape(20.dp))
                            .background(if (sel) c.color().copy(alpha = 0.14f) else P.card)
                            .border(1.dp, if (sel) c.color() else P.line, RoundedCornerShape(20.dp))
                            .clickable { cat = c; catTouched = true }
                            .padding(horizontal = 12.dp, vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Icon(c.icon(), null, tint = c.color(), modifier = Modifier.size(16.dp))
                        Spacer(Modifier.width(6.dp))
                        Text(S.categoryName(c), style = MaterialTheme.typography.labelLarge, color = if (sel) P.text else P.muted)
                    }
                }
            }
            Spacer(Modifier.height(16.dp))
            Row(
                Modifier.fillMaxWidth().clip(RoundedCornerShape(10.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(10.dp))
                    .clickable { pickDate = true }.padding(horizontal = 14.dp, vertical = 14.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Icon(Icons.Outlined.CalendarMonth, null, tint = P.muted, modifier = Modifier.size(20.dp))
                Spacer(Modifier.width(10.dp))
                Text(S.date, color = P.muted, style = MaterialTheme.typography.bodyMedium, modifier = Modifier.weight(1f))
                Text(dateMedium(date), color = P.text, style = MaterialTheme.typography.bodyLarge)
            }
            Spacer(Modifier.height(10.dp))
            OutlinedTextField(
                value = note, onValueChange = { note = it }, label = { Text(S.note) }, singleLine = true,
                colors = fieldColors(), modifier = Modifier.fillMaxWidth(),
            )
            Spacer(Modifier.height(20.dp))
            Button(
                onClick = {
                    val a = amount.toDoubleOrNull()
                    if (a == null || a <= 0) { error = true; return@Button }
                    val time = if (initial != null && initial.date == date) initial.time
                        else if (initial != null) millisOf(date, initial.clock) else millisOf(date)
                    onSave(
                        Expense(
                            id = initial?.id ?: Store.newId(),
                            item = item.trim(),
                            amount = a,
                            category = cat.key,
                            time = time,
                            note = note.trim(),
                            currency = currency,
                            // a new expense locks today's rate table; an edited one keeps its original lock
                            rateDate = if (initial == null) Fx.lockKey() else initial.rateDate,
                        )
                    )
                },
                shape = RoundedCornerShape(12.dp),
                modifier = Modifier.fillMaxWidth().height(52.dp),
            ) { Text(S.save, style = MaterialTheme.typography.titleMedium) }
            Spacer(Modifier.height(16.dp))
        }
    }

    if (pickDate) {
        val state = rememberDatePickerState(
            initialSelectedDateMillis = date.atStartOfDay(ZoneOffset.UTC).toInstant().toEpochMilli(),
        )
        DatePickerDialog(
            onDismissRequest = { pickDate = false },
            confirmButton = {
                TextButton(onClick = {
                    state.selectedDateMillis?.let { date = Instant.ofEpochMilli(it).atZone(ZoneOffset.UTC).toLocalDate() }
                    pickDate = false
                }) { Text(S.ok) }
            },
            dismissButton = { TextButton(onClick = { pickDate = false }) { Text(S.cancel) } },
        ) { DatePicker(state = state) }
    }

    if (pickCurrency) CurrencyPickerSheet(onDismiss = { pickCurrency = false }, selectedCode = currency, onPick = { currency = it.code })

    if (confirmDelete && initial != null) {
        ConfirmDialog(S.deleteConfirmTitle, S.deleteConfirmBody, S.delete, onConfirm = { onDelete(initial) }, onDismiss = { confirmDelete = false })
    }
}

/* ---------------------------------------------------------------- small helpers */

@Composable
fun PillButton(text: String, selected: Boolean, onClick: () -> Unit, modifier: Modifier = Modifier) {
    Box(
        modifier
            .clip(RoundedCornerShape(8.dp))
            .background(if (selected) P.card else Color.Transparent)
            .then(if (selected) Modifier.border(1.dp, P.line, RoundedCornerShape(8.dp)) else Modifier)
            .clickable(onClick = onClick)
            .padding(vertical = 8.dp),
        contentAlignment = Alignment.Center,
    ) {
        Text(text, style = MaterialTheme.typography.labelLarge, color = if (selected) P.text else P.muted)
    }
}

@Composable
fun Segmented(options: List<String>, selected: Int, onSelect: (Int) -> Unit) {
    Row(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(10.dp)).background(P.line.copy(alpha = 0.6f)).padding(3.dp),
    ) {
        options.forEachIndexed { i, o -> PillButton(o, i == selected, { onSelect(i) }, Modifier.weight(1f)) }
    }
}

@Composable
fun Dot(color: Color, size: Dp = 8.dp) {
    Box(Modifier.size(size).clip(CircleShape).background(color))
}

/* ---------------------------------------------------------------- snackbar */

/** Bottom message that can be swiped away sideways. */
@Composable
fun AppSnackbarHost(state: SnackbarHostState) {
    SnackbarHost(state) { data ->
        androidx.compose.runtime.key(data) {
            val swipe = rememberSwipeToDismissBoxState(confirmValueChange = { v ->
                if (v != SwipeToDismissBoxValue.Settled) { data.dismiss(); true } else false
            })
            SwipeToDismissBox(
                state = swipe,
                backgroundContent = {},
                modifier = Modifier.padding(horizontal = 14.dp, vertical = 8.dp),
            ) {
                val inverseBg = P.text
                val inverseFg = P.bg
                Row(
                    Modifier.fillMaxWidth().shadow(10.dp, RoundedCornerShape(18.dp)).clip(RoundedCornerShape(18.dp)).background(inverseBg)
                        .padding(start = 14.dp, end = 6.dp, top = 10.dp, bottom = 10.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Box(Modifier.size(30.dp).clip(CircleShape).background(P.accent2.copy(alpha = 0.22f)), contentAlignment = Alignment.Center) {
                        Icon(Icons.Filled.Check, null, tint = P.accent2, modifier = Modifier.size(18.dp))
                    }
                    Spacer(Modifier.width(12.dp))
                    val lines = data.visuals.message.split("\n")
                    Column(Modifier.weight(1f).padding(vertical = 2.dp)) {
                        Text(lines.first(), style = MaterialTheme.typography.bodyMedium, color = inverseFg, fontWeight = FontWeight.SemiBold, maxLines = 2)
                        if (lines.size > 1) Text(lines.drop(1).joinToString(" "), style = MaterialTheme.typography.labelMedium, color = inverseFg.copy(alpha = 0.75f), maxLines = 2, overflow = TextOverflow.Ellipsis)
                    }
                    val action = data.visuals.actionLabel
                    if (action != null) {
                        TextButton(onClick = { data.performAction() }) { Text(action, color = P.accent2, fontWeight = FontWeight.Bold) }
                    } else {
                        IconButton(onClick = { data.dismiss() }) { Icon(Icons.Filled.Close, null, tint = inverseFg.copy(alpha = 0.6f), modifier = Modifier.size(18.dp)) }
                    }
                }
            }
        }
    }
}

/* ---------------------------------------------------------------- currency picker */

/**
 * Searchable currency list with flags. Default: changes the app's display currency.
 * With [onPick] it just returns the choice (e.g. the currency of one expense).
 */
@Composable
fun CurrencyPickerSheet(onDismiss: () -> Unit, selectedCode: String = Prefs.currencyCode, onPick: ((Currency) -> Unit)? = null) {
    var q by remember { mutableStateOf("") }
    val list = Currencies.search(q)
    AppSheet(onDismiss = onDismiss) { ctl ->
        Column(Modifier.fillMaxWidth().padding(horizontal = 18.dp)) {
            Text(S.chooseCurrency, style = MaterialTheme.typography.titleLarge, color = P.text)
            Text(S.currencyNoteConvert, style = MaterialTheme.typography.bodyMedium, color = P.muted)
            Spacer(Modifier.height(12.dp))
            OutlinedTextField(
                value = q, onValueChange = { q = it }, singleLine = true,
                placeholder = { Text(S.searchCurrency) },
                leadingIcon = { Icon(Icons.Outlined.Search, null, tint = P.muted) },
                shape = RoundedCornerShape(16.dp), colors = fieldColors(), modifier = Modifier.fillMaxWidth(),
            )
            Spacer(Modifier.height(8.dp))
        }
        if (list.isEmpty()) Text(S.noResults, color = P.muted, modifier = Modifier.padding(24.dp))
        androidx.compose.foundation.lazy.LazyColumn(
            Modifier.fillMaxWidth().weight(1f).imePadding(),
            contentPadding = androidx.compose.foundation.layout.PaddingValues(start = 10.dp, end = 10.dp, bottom = 40.dp),
        ) {
            items(list.size) { i ->
                val c = list[i]
                val sel = c.code == selectedCode
                Row(
                    Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(if (sel) P.accentSoft else Color.Transparent)
                        .clickable {
                            if (onPick != null) onPick(c) else Prefs.updateCurrency(c.symbol, c.code)
                            ctl.close()
                        }
                        .padding(horizontal = 10.dp, vertical = 10.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Box(Modifier.size(42.dp).clip(CircleShape).background(P.card), contentAlignment = Alignment.Center) { Text(c.flag, fontSize = 24.sp) }
                    Spacer(Modifier.width(12.dp))
                    Column(Modifier.weight(1f)) {
                        Text(c.country, style = MaterialTheme.typography.bodyLarge, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Text(c.name + " · " + c.code, style = MaterialTheme.typography.bodyMedium, color = P.muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    }
                    Text(
                        c.symbol.trim(), style = MaterialTheme.typography.titleMedium, color = if (sel) P.accent else P.text,
                        modifier = Modifier.clip(RoundedCornerShape(10.dp)).background(if (sel) P.card else P.line.copy(alpha = 0.5f)).padding(horizontal = 10.dp, vertical = 4.dp),
                    )
                }
            }
        }
    }
}

/** "What is this amount in other currencies?" — uses the latest rates and says where they came from. */
@Composable
fun ConversionPreviewSheet(amount: Double, label: String, onDismiss: () -> Unit) {
    val scope = androidx.compose.runtime.rememberCoroutineScope()
    androidx.compose.runtime.LaunchedEffect(Unit) { Fx.refresh() }
    val from = Prefs.currencyCode
    val codes = (listOf("USD", "EUR", "GBP", "INR", "AED", "SAR", "MYR", "SGD", "CNY", "JPY", "CAD", "AUD", "BDT", "PKR", "NPR").filter { it != from })
    AppSheet(onDismiss = onDismiss) { _ ->
        Column(Modifier.fillMaxWidth().padding(horizontal = 20.dp)) {
            Text(label, style = MaterialTheme.typography.bodyMedium, color = P.muted)
            Text(money(amount), style = MaterialTheme.typography.headlineLarge, color = P.text)
            Spacer(Modifier.height(6.dp))
            RateSourceLine { scope.launch { Fx.refresh(force = true) } }
            Spacer(Modifier.height(12.dp))
        }
        androidx.compose.foundation.lazy.LazyColumn(
            Modifier.fillMaxWidth().weight(1f),
            contentPadding = androidx.compose.foundation.layout.PaddingValues(start = 12.dp, end = 12.dp, bottom = 40.dp),
        ) {
            items(codes.size) { i ->
                val code = codes[i]
                val c = Currencies.byCode(code) ?: return@items
                val v = Fx.convertLatest(amount, from, code)
                val r = Fx.rate(Fx.latest, from, code)
                Row(Modifier.fillMaxWidth().padding(horizontal = 8.dp, vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
                    Box(Modifier.size(40.dp).clip(CircleShape).background(P.card), contentAlignment = Alignment.Center) { Text(c.flag, fontSize = 22.sp) }
                    Spacer(Modifier.width(12.dp))
                    Column(Modifier.weight(1f)) {
                        Text(c.name, style = MaterialTheme.typography.bodyLarge, color = P.text, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        Text(if (r != null) "1 $from = ${rateText(r)} $code" else S.ratesNone, style = MaterialTheme.typography.labelMedium, color = P.muted)
                    }
                    Text(if (v != null) moneyIn(v, code) else "—", style = MaterialTheme.typography.titleMedium, color = P.text)
                }
            }
        }
    }
}

fun rateText(r: Double): String {
    val pattern = when { r >= 100 -> "#,##0.##"; r >= 1 -> "#,##0.####"; else -> "0.######" }
    return java.text.DecimalFormat(pattern, java.text.DecimalFormatSymbols(java.util.Locale.US)).format(r)
}

/** "Rates: ExchangeRate-API · updated 30 Nov, 8:00 AM" (+ offline note), with a refresh button. */
@Composable
fun RateSourceLine(onRefresh: () -> Unit) {
    Row(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(12.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(12.dp))
            .padding(start = 12.dp, top = 8.dp, bottom = 8.dp, end = 4.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column(Modifier.weight(1f)) {
            Text(S.ratesSource(Fx.SOURCE), style = MaterialTheme.typography.labelMedium, color = P.muted)
            Text(
                (if (Fx.offline || Fx.latest == null) S.ratesOffline + " · " else "") + S.ratesUpdated(Fx.updatedLabel(Fx.latest)),
                style = MaterialTheme.typography.labelMedium, color = if (Fx.offline) P.danger else P.text,
            )
        }
        if (Fx.fetching) androidx.compose.material3.CircularProgressIndicator(color = P.accent, strokeWidth = 2.dp, modifier = Modifier.padding(12.dp).size(18.dp))
        else IconButton(onClick = onRefresh) { Icon(Icons.Filled.Refresh, S.refreshRates, tint = P.accent, modifier = Modifier.size(20.dp)) }
    }
}

/* ---------------------------------------------------------------- fit-to-width text */

/**
 * One line of text that shrinks its font until it fits the available width (down to [minSize]),
 * and only then ends with "…". Text that already fits is left exactly as styled.
 * [measureAs] lets an animating number size itself by its final value, so it doesn't jitter.
 */
@Composable
fun FitText(
    text: String,
    style: androidx.compose.ui.text.TextStyle,
    color: Color,
    modifier: Modifier = Modifier,
    fontWeight: FontWeight? = null,
    minSize: androidx.compose.ui.unit.TextUnit = 11.sp,
    measureAs: String = text,
) {
    androidx.compose.foundation.layout.BoxWithConstraints(modifier) {
        val measurer = androidx.compose.ui.text.rememberTextMeasurer()
        val maxW = constraints.maxWidth
        val base = style.fontSize.value
        val size = remember(measureAs, style, maxW, fontWeight) {
            if (maxW == androidx.compose.ui.unit.Constraints.Infinity) base
            else {
                var fs = base
                val min = minSize.value
                while (fs > min) {
                    val w = measurer.measure(
                        measureAs, style.copy(fontSize = fs.sp, fontWeight = fontWeight ?: style.fontWeight),
                        maxLines = 1, softWrap = false,
                    ).size.width
                    if (w <= maxW) break
                    fs -= 1f
                }
                fs.coerceAtLeast(min)
            }
        }
        Text(
            text, style = style.copy(fontSize = size.sp), color = color, fontWeight = fontWeight,
            maxLines = 1, softWrap = false, overflow = TextOverflow.Ellipsis,
        )
    }
}

/* ---------------------------------------------------------------- voice toast (merged with the mic) */

data class VoiceToast(val id: Long, val title: String, val sub: String, val undo: (() -> Unit)?)

/** The message that grows out of the mic button after something is added by voice. */
object VoiceToasts {
    var current by mutableStateOf<VoiceToast?>(null)
    /** How many entry bars are on screen (the toast needs one to grow out of). */
    var bars by mutableStateOf(0)
    fun show(title: String, sub: String, undo: (() -> Unit)?): Boolean {
        if (bars <= 0) return false
        current = VoiceToast(System.nanoTime(), title, sub, undo)
        return true
    }
}
