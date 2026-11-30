@file:OptIn(ExperimentalMaterial3Api::class)

package com.rakib.ledgerly

import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.horizontalScroll
import androidx.compose.material.icons.outlined.LocalFireDepartment
import androidx.compose.material.icons.outlined.PieChart
import androidx.compose.material.icons.outlined.CalendarMonth
import androidx.compose.material.icons.outlined.CallSplit
import androidx.compose.material.icons.outlined.Handshake
import androidx.compose.material.icons.outlined.DocumentScanner
import androidx.compose.ui.draw.drawBehind
import androidx.compose.material.icons.outlined.Refresh
import androidx.compose.material.icons.outlined.PictureAsPdf
import androidx.compose.material3.OutlinedTextField
import androidx.compose.material.icons.outlined.Search
import androidx.compose.material.icons.outlined.AccountBalanceWallet
import androidx.compose.animation.core.VectorConverter
import androidx.compose.foundation.gestures.awaitFirstDown
import androidx.compose.foundation.gestures.awaitEachGesture
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.material.icons.outlined.ErrorOutline
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.ime
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.union
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.Check
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.widthIn
import kotlinx.coroutines.launch
import androidx.compose.material.icons.filled.ArrowDropDown
import androidx.compose.material.icons.filled.ExpandMore
import androidx.compose.material.icons.outlined.Delete
import androidx.compose.material3.TextButton
import androidx.compose.animation.core.animateFloat
import androidx.compose.foundation.interaction.collectIsPressedAsState
import androidx.compose.material.icons.filled.ArrowDownward
import androidx.compose.material.icons.filled.ArrowUpward
import androidx.compose.material.icons.outlined.AutoAwesome
import androidx.compose.material.icons.outlined.Insights
import androidx.compose.material.icons.automirrored.outlined.StickyNote2
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.foundation.lazy.itemsIndexed
import androidx.compose.animation.togetherWith
import androidx.compose.material.icons.outlined.Person
import androidx.compose.ui.unit.sp
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.Send
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.ChevronLeft
import androidx.compose.material.icons.filled.ChevronRight
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material3.ExperimentalMaterial3Api
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.material3.TopAppBar
import androidx.compose.material3.TopAppBarDefaults
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import java.time.LocalDate
import java.time.YearMonth
import kotlin.math.roundToInt

/* ---------------------------------------------------------------- shared pieces */

@Composable
fun ScreenTitle(title: String, subtitle: String? = null, trailing: (@Composable () -> Unit)? = null) {
    Row(Modifier.fillMaxWidth().statusBarsPadding().padding(start = 20.dp, end = 12.dp, top = 16.dp, bottom = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        Column(Modifier.weight(1f)) {
            Text(title, style = MaterialTheme.typography.headlineSmall, color = P.text)
            if (subtitle != null) Text(subtitle, style = MaterialTheme.typography.bodyMedium, color = P.muted)
        }
        trailing?.invoke()
    }
}

@Composable
fun SubTopBar(title: String, onBack: () -> Unit) {
    Column {
        TopAppBar(
            title = { Text(title, style = MaterialTheme.typography.titleLarge, maxLines = 1, overflow = TextOverflow.Ellipsis) },
            navigationIcon = { IconButton(onClick = onBack) { Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = null) } },
            colors = TopAppBarDefaults.topAppBarColors(containerColor = P.bg, titleContentColor = P.text, navigationIconContentColor = P.text),
        )
        Box(Modifier.fillMaxWidth().height(1.dp).background(P.line))
    }
}

@Composable
fun PeriodSwitcher(title: String, canPrev: Boolean, canNext: Boolean, onPrev: () -> Unit, onNext: () -> Unit) {
    Row(Modifier.fillMaxWidth().padding(horizontal = 8.dp), verticalAlignment = Alignment.CenterVertically) {
        IconButton(onClick = onPrev, enabled = canPrev) { Icon(Icons.Filled.ChevronLeft, null, tint = if (canPrev) P.text else P.line) }
        Text(title, style = MaterialTheme.typography.titleMedium, color = P.text, modifier = Modifier.weight(1f), textAlign = androidx.compose.ui.text.style.TextAlign.Center)
        IconButton(onClick = onNext, enabled = canNext) { Icon(Icons.Filled.ChevronRight, null, tint = if (canNext) P.text else P.line) }
    }
}

/**
 * Typing + mic bar. The mic softly pulses to invite speaking.
 *
 * After something is added by voice, the message grows out of the mic button. Swipe it right and
 * it shrinks back into the mic on the right; swipe it left and the mic moves to the left side (the
 * + button swaps to the right). The chosen side is remembered.
 */
@Composable
fun EntryBar(onSend: (String) -> Unit, onMic: () -> Unit, onPlus: () -> Unit, coverNavBar: Boolean, allowDrag: Boolean = false) {
    var text by remember { mutableStateOf("") }
    val insets = if (coverNavBar) Modifier.windowInsetsPadding(WindowInsets.ime.union(WindowInsets.navigationBars)) else Modifier.imePadding()
    val scope = androidx.compose.runtime.rememberCoroutineScope()
    val density = androidx.compose.ui.platform.LocalDensity.current
    androidx.compose.runtime.DisposableEffect(Unit) { VoiceToasts.bars++; onDispose { VoiceToasts.bars-- } }

    val micLeft = Prefs.micLeft
    val toast = VoiceToasts.current
    val plusKey = remember { "bar-plus-" + System.nanoTime() }
    val micAction = androidx.compose.runtime.rememberUpdatedState(onMic)
    val sendAction = androidx.compose.runtime.rememberUpdatedState(onSend)
    val haptic = androidx.compose.ui.platform.LocalHapticFeedback.current
    val sending = text.isNotBlank()
    val pulse = androidx.compose.animation.core.rememberInfiniteTransition(label = "pulse")
    val ring by pulse.animateFloat(
        0f, 1f,
        androidx.compose.animation.core.infiniteRepeatable(androidx.compose.animation.core.tween(1800), androidx.compose.animation.core.RepeatMode.Restart),
        label = "ring",
    )
    val expand = remember { androidx.compose.animation.core.Animatable(0f) }        // 0 = mic circle, 1 = full-width message
    val side = remember { androidx.compose.animation.core.Animatable(if (micLeft) 0f else 1f) }   // 0 = left, 1 = right
    val drag = remember { androidx.compose.animation.core.Animatable(0f) }
    LaunchedEffect(micLeft) { side.animateTo(if (micLeft) 0f else 1f, androidx.compose.animation.core.spring(dampingRatio = 0.8f)) }

    var toastLife by remember { androidx.compose.runtime.mutableFloatStateOf(1f) }
    fun collapse(toLeft: Boolean) {
        scope.launch {
            if (toLeft != Prefs.micLeft) Prefs.updateMicLeft(toLeft)
            launch { drag.animateTo(0f, androidx.compose.animation.core.tween(380)) }
            launch { side.animateTo(if (toLeft) 0f else 1f, androidx.compose.animation.core.tween(420, easing = androidx.compose.animation.core.FastOutSlowInEasing)) }
            expand.animateTo(0f, androidx.compose.animation.core.tween(420, easing = androidx.compose.animation.core.FastOutSlowInEasing))
            VoiceToasts.current = null
        }
    }

    LaunchedEffect(toast?.id) {
        if (toast != null) {
            drag.snapTo(0f)
            // let the voice orb fly back into the mic first, then grow the message out of it
            while (VoiceUi.progress > 0.05f) kotlinx.coroutines.delay(16)
            launch { expand.animateTo(1f, androidx.compose.animation.core.spring(dampingRatio = 0.78f, stiffness = 320f)) }
            // left alone, it folds back into the mic by itself — on the side the mic already is
            var left = 6500L
            toastLife = 1f
            while (left > 0 && VoiceToasts.current?.id == toast.id) {
                kotlinx.coroutines.delay(50)
                if (drag.value == 0f) left -= 50           // paused while a finger is on it
                toastLife = left / 6500f
            }
            if (VoiceToasts.current?.id == toast.id) collapse(side.value < 0.5f)
        } else if (expand.value > 0f) expand.animateTo(0f)
    }

    androidx.compose.foundation.layout.BoxWithConstraints(
        Modifier.fillMaxWidth().then(insets).padding(start = 12.dp, end = 12.dp, top = 6.dp, bottom = 8.dp).height(58.dp),
    ) {
        val micSize = 58.dp
        val fullPx = with(density) { maxWidth.toPx() }
        val micPx = with(density) { micSize.toPx() }

        // the typing pill (+ button sits on the side away from the mic)
        androidx.compose.animation.AnimatedContent(
            micLeft, label = "sides",
            transitionSpec = { androidx.compose.animation.fadeIn(androidx.compose.animation.core.tween(260)) togetherWith androidx.compose.animation.fadeOut(androidx.compose.animation.core.tween(160)) },
        ) { left ->
            Row(Modifier.fillMaxSize(), verticalAlignment = Alignment.CenterVertically) {
                if (left) Spacer(Modifier.width(micSize + 10.dp))
                Row(
                    Modifier.weight(1f).height(54.dp).clip(RoundedCornerShape(27.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(27.dp)),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    val plus = @Composable {
                        IconButton(onClick = onPlus) {
                            Box(Modifier.size(32.dp).clip(CircleShape).background(P.accentSoft), contentAlignment = Alignment.Center) {
                                Icon(Icons.Filled.Add, contentDescription = S.addExpense, tint = P.accent, modifier = Modifier.size(20.dp))
                            }
                        }
                    }
                    if (!left) plus() else Spacer(Modifier.width(16.dp))
                    Box(Modifier.weight(1f).padding(end = if (left) 0.dp else 12.dp)) {
                        if (text.isEmpty()) Text(S.typeHint, style = MaterialTheme.typography.bodyLarge, color = P.faint, maxLines = 1)
                        BasicTextField(
                            value = text,
                            onValueChange = { text = it },
                            singleLine = true,
                            textStyle = MaterialTheme.typography.bodyLarge.copy(color = P.text),
                            cursorBrush = SolidColor(P.accent),
                            keyboardOptions = KeyboardOptions(imeAction = ImeAction.Send),
                            keyboardActions = KeyboardActions(onSend = { if (text.isNotBlank()) { onSend(text); text = "" } }),
                            modifier = Modifier.fillMaxWidth(),
                        )
                    }
                    if (left) plus()
                }
                if (!left) Spacer(Modifier.width(10.dp + micSize))
            }
        }

        // the mic — which can stretch into the message pill
        val e = expand.value
        val widthPx = micPx + (fullPx - micPx) * e
        val x = side.value * (fullPx - widthPx) + drag.value
        val onRight = side.value >= 0.5f
        if (e < 0.02f && !sending) {
            Box(
                Modifier.offset { androidx.compose.ui.unit.IntOffset(x.roundToInt(), 0) }.size(micSize)
                    .graphicsLayer { scaleX = 0.8f + ring * 0.45f; scaleY = 0.8f + ring * 0.45f; alpha = (1f - ring) * 0.45f * (1f - (VoiceUi.progress * 5f).coerceIn(0f, 1f)) }
                    .clip(CircleShape).background(P.accent),
            )
        }
        Box(
            Modifier
                .offset { androidx.compose.ui.unit.IntOffset(x.roundToInt(), 0) }
                .width(with(density) { widthPx.toDp() }).height(micSize)
                .onGloballyPositioned { c -> if (expand.value < 0.01f) VoiceUi.micCenter = c.positionInRoot() + androidx.compose.ui.geometry.Offset(c.size.width / 2f, c.size.height / 2f) }
                // the mic itself lifts off as the voice orb, so it hides while the panel is open
                .graphicsLayer { val k = (VoiceUi.progress * 5f).coerceIn(0f, 1f); alpha = (1f - k) * (if (VoiceDrag.active) 0f else 1f); scaleX = 1f - 0.4f * k; scaleY = 1f - 0.4f * k }
                .shadow(8.dp, RoundedCornerShape(29.dp), ambientColor = P.accent, spotColor = P.accent)
                .clip(RoundedCornerShape(29.dp))
                .background(androidx.compose.ui.graphics.Brush.linearGradient(listOf(P.hero, P.heroEnd)))
                .draggable(
                    orientation = androidx.compose.foundation.gestures.Orientation.Horizontal,
                    enabled = toast != null,
                    state = androidx.compose.foundation.gestures.rememberDraggableState { d -> scope.launch { drag.snapTo(drag.value + d) } },
                    onDragStopped = { v ->
                        val threshold = fullPx * 0.18f
                        when {
                            drag.value > threshold || v > 1400f -> collapse(toLeft = false)
                            drag.value < -threshold || v < -1400f -> collapse(toLeft = true)
                            else -> drag.animateTo(0f, androidx.compose.animation.core.spring())
                        }
                    },
                )
                .pointerInput(toast == null, sending) {
                    if (toast != null) return@pointerInput      // while the message shows, the pill is swiped instead
                    awaitEachGesture {
                        val down = awaitFirstDown()
                        var tapped = false
                        val moved = withTimeoutOrNull(viewConfiguration.longPressTimeoutMillis) {
                            var result = false
                            while (true) {
                                val ev = awaitPointerEvent()
                                val ch = ev.changes.firstOrNull { it.id == down.id }
                                if (ch == null) { result = true; break }
                                if (!ch.pressed) { tapped = true; break }
                                if ((ch.position - down.position).getDistance() > viewConfiguration.touchSlop) { result = true; break }
                            }
                            result
                        }
                        // a long press where dragging isn't offered just acts like a tap
                        if (tapped || (moved == null && !allowDrag)) {
                            if (sending) { sendAction.value(text); text = "" } else { VoiceUi.launchFrom = VoiceUi.micCenter; micAction.value() }
                        } else if (moved == null && !sending && allowDrag) {
                            // held long enough: the mic lifts off and follows the finger
                            val center = VoiceUi.micCenter ?: return@awaitEachGesture
                            val local = androidx.compose.ui.geometry.Offset(size.width / 2f, size.height / 2f)
                            haptic.performHapticFeedback(androidx.compose.ui.hapticfeedback.HapticFeedbackType.LongPress)
                            VoiceDrag.hover = null
                            VoiceDrag.pos = center
                            VoiceDrag.active = true
                            val slop = 18.dp.toPx()
                            var dropped = false
                            try {
                                while (true) {
                                    val ev = awaitPointerEvent()
                                    val ch = ev.changes.firstOrNull { it.id == down.id } ?: break
                                    if (!ch.pressed) { dropped = true; break }
                                    ch.consume()
                                    VoiceDrag.pos = center + (ch.position - local)
                                    val h = VoiceDrag.hit(VoiceDrag.pos, slop)
                                    if (h != VoiceDrag.hover) {
                                        VoiceDrag.hover = h
                                        if (h != null) haptic.performHapticFeedback(androidx.compose.ui.hapticfeedback.HapticFeedbackType.TextHandleMove)
                                    }
                                }
                            } finally {
                                val key = if (dropped) VoiceDrag.hover else null
                                val target = key?.let { VoiceDrag.targets[it] }
                                if (target != null) {
                                    VoiceDrag.active = false
                                    VoiceDrag.hover = null
                                    VoiceUi.launchFrom = target.second.center
                                    VoiceUi.pendingMode = target.first
                                    micAction.value()
                                } else {
                                    // missed: float back into the mic
                                    VoiceDrag.hover = null
                                    scope.launch {
                                        val back = androidx.compose.animation.core.Animatable(VoiceDrag.pos, androidx.compose.ui.geometry.Offset.VectorConverter)
                                        back.animateTo(center, androidx.compose.animation.core.spring(dampingRatio = 0.75f, stiffness = 380f)) { VoiceDrag.pos = value }
                                        VoiceDrag.active = false
                                    }
                                }
                            }
                        }
                    }
                },
        ) {
            // a hairline that runs down until the message folds back into the mic
            if (toast != null && e > 0.6f) {
                Box(
                    Modifier.align(Alignment.BottomCenter).padding(start = 30.dp, end = 30.dp, bottom = 5.dp).fillMaxWidth().height(2.dp)
                        .graphicsLayer { alpha = ((e - 0.6f) / 0.4f).coerceIn(0f, 1f) }
                        .drawBehind {
                            drawRoundRect(Color.White.copy(alpha = 0.18f), cornerRadius = androidx.compose.ui.geometry.CornerRadius(1.dp.toPx()))
                            drawRoundRect(Color.White.copy(alpha = 0.7f), size = size.copy(width = size.width * toastLife), cornerRadius = androidx.compose.ui.geometry.CornerRadius(1.dp.toPx()))
                        },
                )
            }
            // message text fades with the stretch
            if (toast != null && e > 0.05f) {
                Row(
                    Modifier.fillMaxSize().padding(start = if (onRight) 20.dp else micSize + 2.dp, end = if (onRight) micSize + 2.dp else 8.dp)
                        .graphicsLayer { alpha = ((e - 0.35f) / 0.65f).coerceIn(0f, 1f) },
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Column(Modifier.weight(1f)) {
                        Text(toast.title, style = MaterialTheme.typography.labelLarge, color = Color.White, fontWeight = FontWeight.Bold, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        if (toast.sub.isNotBlank()) Text(toast.sub, style = MaterialTheme.typography.labelMedium, color = Color.White.copy(alpha = 0.8f), maxLines = 1, overflow = TextOverflow.Ellipsis)
                    }
                    if (toast.undo != null) {
                        TextButton(onClick = { toast.undo.invoke(); collapse(Prefs.micLeft) }) {
                            Text(S.undo, color = Color.White, fontWeight = FontWeight.Bold)
                        }
                    }
                }
            }
            Box(
                Modifier.align(if (onRight) Alignment.CenterEnd else Alignment.CenterStart).size(micSize),
                contentAlignment = Alignment.Center,
            ) {
                androidx.compose.animation.AnimatedContent(if (toast != null) 2 else if (sending) 1 else 0, label = "micicon") { st ->
                    Icon(
                        when (st) { 1 -> Icons.AutoMirrored.Filled.Send; 2 -> if (toast?.error == true) Icons.Outlined.ErrorOutline else Icons.Filled.Check; else -> Icons.Filled.Mic },
                        contentDescription = if (st == 1) S.add else S.voice,
                        tint = Color.White,
                        modifier = Modifier.size(if (st == 0) 26.dp else 22.dp),
                    )
                }
            }
        }
    }
}

@Composable
private fun EntriesPanel(list: List<Expense>, a: Actions, showDate: Boolean = false) {
    Panel(Modifier.padding(horizontal = 16.dp), padding = 0.dp) {
        Spacer(Modifier.height(4.dp))
        list.forEachIndexed { i, e ->
            if (i > 0) Divider()
            ExpenseRow(e, showDate) { a.openEditor(EditorRequest(e, e.date)) }
        }
        Spacer(Modifier.height(4.dp))
    }
}

/* ---------------------------------------------------------------- today */

/** Money that counts up/down smoothly when it changes. */
@Composable
fun AnimatedMoney(amount: Double, style: androidx.compose.ui.text.TextStyle, color: Color, modifier: Modifier = Modifier) {
    val v by androidx.compose.animation.core.animateFloatAsState(amount.toFloat(), androidx.compose.animation.core.tween(800), label = "money")
    val shown = if (kotlin.math.abs(v - amount.toFloat()) < 0.01f) amount else kotlin.math.round(v.toDouble())
    // sized by the final value, so a counting number never jitters; long amounts shrink to fit
    FitText(money(shown), style, color, modifier, measureAs = money(amount))
}

/** Fades and slides a block in, a little after the block before it. */
@Composable
fun Reveal(index: Int, content: @Composable () -> Unit) {
    val anim = remember { androidx.compose.animation.core.Animatable(0f) }
    LaunchedEffect(Unit) {
        kotlinx.coroutines.delay(70L * index)
        anim.animateTo(1f, androidx.compose.animation.core.tween(420, easing = androidx.compose.animation.core.FastOutSlowInEasing))
    }
    Box(Modifier.graphicsLayer { alpha = anim.value; translationY = (1f - anim.value) * 40f }) { content() }
}

fun greeting(): String = when (java.time.LocalTime.now().hour) {
    in 4..11 -> S.goodMorning
    in 12..16 -> S.goodAfternoon
    in 17..20 -> S.goodEvening
    else -> S.goodNight
}

@Composable
private fun HomeHeader(today: LocalDate, a: Actions) {
    Row(
        Modifier.fillMaxWidth().statusBarsPadding().padding(start = 20.dp, end = 16.dp, top = 14.dp, bottom = 14.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column(Modifier.weight(1f)) {
            Text(greeting(), style = MaterialTheme.typography.bodyMedium, color = P.muted)
            Text(dayName(today.dayOfWeek) + ", " + dateShort(today), style = MaterialTheme.typography.titleLarge, color = P.text, fontWeight = FontWeight.Bold)
        }
        if (Prefs.hasKey) {
            Box(
                Modifier.size(42.dp).clip(CircleShape).background(P.card).border(1.dp, P.line, CircleShape).clickable { a.openAssistant() },
                contentAlignment = Alignment.Center,
            ) { Icon(Icons.Outlined.AutoAwesome, contentDescription = S.askAi, tint = P.accent, modifier = Modifier.size(20.dp)) }
            Spacer(Modifier.width(10.dp))
        }
        if (Prefs.signedIn) {
            Box(Modifier.clip(CircleShape).clickable { a.openAccount() }) { Avatar(Prefs.accountEmail, 42.dp) }
        } else {
            Box(
                Modifier.size(42.dp).clip(CircleShape).background(P.card).border(1.dp, P.line, CircleShape).clickable { a.openAccount() },
                contentAlignment = Alignment.Center,
            ) { Icon(Icons.Outlined.Person, contentDescription = S.profile, tint = P.text, modifier = Modifier.size(22.dp)) }
        }
    }
}

@Composable
private fun HeroCard(today: LocalDate, list: List<Expense>, a: Actions) {
    val month = YearMonth.from(today)
    val monthTotal = Store.inMonth(month).total()
    val yesterday = Store.expenses.filter { it.date == today.minusDays(1) }.total()
    val todayTotal = list.total()
    val avg = monthTotal / today.dayOfMonth
    var pickCurrency by remember { mutableStateOf(false) }
    var preview by remember { mutableStateOf<Pair<Double, String>?>(null) }
    if (pickCurrency) CurrencyPickerSheet(onDismiss = { pickCurrency = false })
    preview?.let { (amt, label) -> ConversionPreviewSheet(amt, label, onDismiss = { preview = null }) }
    Box(
        Modifier.padding(horizontal = 16.dp).fillMaxWidth()
            .shadow(14.dp, RoundedCornerShape(28.dp), ambientColor = P.hero, spotColor = P.hero)
            .clip(RoundedCornerShape(28.dp))
            .background(androidx.compose.ui.graphics.Brush.linearGradient(listOf(P.hero, P.heroEnd))),
    ) {
        // quiet decorative rings, top-right
        androidx.compose.foundation.Canvas(Modifier.matchParentSize()) {
            val c = androidx.compose.ui.geometry.Offset(size.width * 0.92f, size.height * 0.05f)
            for (r in listOf(70f, 130f, 190f)) {
                drawCircle(Color.White.copy(alpha = 0.07f), radius = r * density, center = c, style = androidx.compose.ui.graphics.drawscope.Stroke(1.2f * density))
            }
        }
        Column(Modifier.padding(22.dp)) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Text(S.todaySpending, style = MaterialTheme.typography.bodyMedium, color = P.heroMuted, modifier = Modifier.weight(1f))
                if (Prefs.signedIn && Cloud.syncing) {
                    androidx.compose.material3.CircularProgressIndicator(color = P.heroText, strokeWidth = 1.5.dp, modifier = Modifier.size(14.dp))
                    Spacer(Modifier.width(10.dp))
                }
                // currency chip: tap to change the currency
                Row(
                    Modifier.clip(RoundedCornerShape(22.dp)).background(Color.White.copy(alpha = 0.12f))
                        .border(1.dp, Color.White.copy(alpha = 0.22f), RoundedCornerShape(22.dp))
                        .clickable { pickCurrency = true }
                        .padding(start = 4.dp, end = 4.dp, top = 4.dp, bottom = 4.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Box(Modifier.size(26.dp).clip(CircleShape).background(Color.White), contentAlignment = Alignment.Center) {
                        Text(Currencies.byCode(Prefs.currencyCode)?.flag ?: "💱", fontSize = 15.sp)
                    }
                    Spacer(Modifier.width(7.dp))
                    Text(Prefs.currencyCode, style = MaterialTheme.typography.labelLarge, color = P.heroText, fontWeight = FontWeight.Bold)
                    Spacer(Modifier.width(6.dp))
                    Box(Modifier.size(22.dp).clip(CircleShape).background(Color.White.copy(alpha = 0.16f)), contentAlignment = Alignment.Center) {
                        Icon(Icons.Filled.ExpandMore, null, tint = P.heroText, modifier = Modifier.size(16.dp))
                    }
                }
            }
            Spacer(Modifier.height(4.dp))
            AnimatedMoney(todayTotal, MaterialTheme.typography.displaySmall, P.heroText,
                Modifier.clip(RoundedCornerShape(10.dp)).clickable { preview = todayTotal to S.todaySpending })
            Spacer(Modifier.height(10.dp))
            // vs yesterday
            if (yesterday > 0 || todayTotal > 0) {
                val diff = todayTotal - yesterday
                val label = when {
                    yesterday == 0.0 -> S.entries(list.size)
                    kotlin.math.abs(diff) < 0.5 -> S.sameAsYesterday
                    diff < 0 -> money(-diff) + " " + S.yesterdayLess
                    else -> money(diff) + " " + S.yesterdayMore
                }
                Row(
                    Modifier.clip(RoundedCornerShape(20.dp)).background(Color.White.copy(alpha = 0.14f)).padding(horizontal = 10.dp, vertical = 5.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    if (yesterday > 0 && kotlin.math.abs(diff) >= 0.5) {
                        Icon(
                            if (diff < 0) Icons.Filled.ArrowDownward else Icons.Filled.ArrowUpward, null,
                            tint = P.heroText, modifier = Modifier.size(14.dp),
                        )
                        Spacer(Modifier.width(4.dp))
                    }
                    FitText(label, MaterialTheme.typography.labelMedium, P.heroText, minSize = 9.sp)
                }
            }
            Spacer(Modifier.height(18.dp))
            Box(Modifier.fillMaxWidth().height(1.dp).background(Color.White.copy(alpha = 0.16f)))
            Spacer(Modifier.height(14.dp))
            Row {
                Column(Modifier.weight(1f).offset(x = (-6).dp).clip(RoundedCornerShape(10.dp)).clickable { preview = monthTotal to S.thisMonth }.padding(horizontal = 6.dp, vertical = 2.dp)) {
                    Text(S.thisMonth, style = MaterialTheme.typography.labelMedium, color = P.heroMuted)
                    AnimatedMoney(monthTotal, MaterialTheme.typography.titleMedium, P.heroText)
                }
                Column(Modifier.weight(1f).offset(x = (-6).dp).clip(RoundedCornerShape(10.dp)).clickable { preview = avg to S.dailyAverage }.padding(horizontal = 6.dp, vertical = 2.dp)) {
                    Text(S.dailyAverage, style = MaterialTheme.typography.labelMedium, color = P.heroMuted)
                    AnimatedMoney(avg, MaterialTheme.typography.titleMedium, P.heroText)
                }
            }
            // monthly budget, only when one is set: one slim line, nothing more
            Money.budgets["all"]?.let { limit ->
                val k = (monthTotal / limit).toFloat()
                val anim by androidx.compose.animation.core.animateFloatAsState(k.coerceIn(0f, 1f), androidx.compose.animation.core.tween(800), label = "heroBudget")
                Spacer(Modifier.height(14.dp))
                Box(Modifier.fillMaxWidth().height(6.dp).clip(RoundedCornerShape(3.dp)).background(Color.White.copy(alpha = 0.18f))) {
                    Box(Modifier.fillMaxWidth(anim).height(6.dp).clip(RoundedCornerShape(3.dp)).background(if (k >= 1f) Color(0xFFFF8A80) else if (k >= 0.8f) Color(0xFFFFD166) else Color.White))
                }
                Spacer(Modifier.height(6.dp))
                Text(
                    if (k >= 1f) S.overBy(money(monthTotal - limit)) else S.budgetLeftOf(money(limit - monthTotal), money(limit)),
                    style = MaterialTheme.typography.labelMedium, color = P.heroMuted,
                )
            }
        }
    }
}

@Composable
private fun QuickAction(icon: androidx.compose.ui.graphics.vector.ImageVector, label: String, modifier: Modifier = Modifier, dropMode: VoiceMode? = null, onClick: () -> Unit) {
    val src = remember { androidx.compose.foundation.interaction.MutableInteractionSource() }
    val pressed by src.collectIsPressedAsState()
    val sc by androidx.compose.animation.core.animateFloatAsState(if (pressed) 0.92f else 1f, label = "qa")
    var center by remember { mutableStateOf(androidx.compose.ui.geometry.Offset.Zero) }
    Column(
        modifier.graphicsLayer { scaleX = sc; scaleY = sc }.clip(RoundedCornerShape(18.dp))
            .clickable(interactionSource = src, indication = null) { VoiceUi.launchFrom = center; onClick() }
            .padding(vertical = 6.dp),
        horizontalAlignment = Alignment.CenterHorizontally,
    ) {
        Box(
            Modifier.size(54.dp)
                .then(if (dropMode != null) Modifier.voiceDropTarget("qa-$label", dropMode) else Modifier)
                .onGloballyPositioned { c -> center = c.positionInRoot() + androidx.compose.ui.geometry.Offset(c.size.width / 2f, c.size.height / 2f) }
                .clip(RoundedCornerShape(18.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(18.dp)),
            contentAlignment = Alignment.Center,
        ) { Icon(icon, null, tint = P.accent, modifier = Modifier.size(24.dp)) }
        Spacer(Modifier.height(6.dp))
        Text(label, style = MaterialTheme.typography.labelMedium, color = P.text, maxLines = 1, overflow = androidx.compose.ui.text.style.TextOverflow.Ellipsis, modifier = Modifier.padding(horizontal = 2.dp))
    }
}

@Composable
private fun CategoryChips(list: List<Expense>) {
    val rows = list.groupBy { Category.of(it.category) }.map { it.key to it.value.total() }.sortedByDescending { it.second }
    androidx.compose.foundation.lazy.LazyRow(
        contentPadding = PaddingValues(horizontal = 16.dp),
        horizontalArrangement = Arrangement.spacedBy(10.dp),
    ) {
        items(rows.size) { i ->
            val (c, v) = rows[i]
            Row(
                Modifier.widthIn(max = 230.dp).clip(RoundedCornerShape(16.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(16.dp)).padding(start = 8.dp, end = 14.dp, top = 8.dp, bottom = 8.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                CategoryBadge(c, 34.dp)
                Spacer(Modifier.width(10.dp))
                Column {
                    Text(S.categoryName(c), style = MaterialTheme.typography.labelMedium, color = P.muted, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    FitText(money(v), MaterialTheme.typography.titleMedium, P.text)
                }
            }
        }
    }
}

@Composable
private fun NotesPreview(a: Actions) {
    val notes = Notes.sorted
    Panel(Modifier.padding(horizontal = 16.dp).clickable { a.openNotes() }) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.size(34.dp).clip(RoundedCornerShape(10.dp)).background(P.accentSoft), contentAlignment = Alignment.Center) {
                Icon(Icons.AutoMirrored.Outlined.StickyNote2, null, tint = P.accent, modifier = Modifier.size(18.dp))
            }
            Spacer(Modifier.width(10.dp))
            Text(S.quickNotes, style = MaterialTheme.typography.titleMedium, color = P.text, modifier = Modifier.weight(1f))
            Text(S.notesCount(notes.size), style = MaterialTheme.typography.labelMedium, color = P.muted)
            Icon(Icons.Filled.ChevronRight, null, tint = P.faint, modifier = Modifier.size(20.dp))
        }
        notes.take(2).forEach { n ->
            Spacer(Modifier.height(10.dp))
            Row(verticalAlignment = Alignment.Top) {
                Box(Modifier.padding(top = 7.dp).size(6.dp).clip(CircleShape).background(P.accent2))
                Spacer(Modifier.width(10.dp))
                Text(n.text, style = MaterialTheme.typography.bodyMedium, color = P.text, maxLines = 2, overflow = TextOverflow.Ellipsis, modifier = Modifier.weight(1f))
            }
        }
    }
}

@Composable
private fun EntryCard(
    e: Expense, first: Boolean, last: Boolean, a: Actions, showDate: Boolean = false,
    selected: Boolean? = null, onLongClick: (() -> Unit)? = null, onTap: (() -> Unit)? = null,
    modifier: Modifier = Modifier,
) {
    val shape = RoundedCornerShape(
        topStart = if (first) 20.dp else 0.dp, topEnd = if (first) 20.dp else 0.dp,
        bottomStart = if (last) 20.dp else 0.dp, bottomEnd = if (last) 20.dp else 0.dp,
    )
    Column(modifier.padding(horizontal = 16.dp).fillMaxWidth().clip(shape).background(P.card)) {
        if (first) Spacer(Modifier.height(4.dp))
        ExpenseRow(e, showDate, selected, onLongClick) { onTap?.invoke() ?: a.openEditor(EditorRequest(e, e.date)) }
        if (!last) Divider() else Spacer(Modifier.height(4.dp))
    }
}

/** Sticky day title in the transaction history: stays pinned until that day's rows have scrolled past. */
@Composable
private fun DayHeader(date: LocalDate, today: LocalDate, total: Double, count: Int) {
    val label = when (date) { today -> S.today; today.minusDays(1) -> S.yesterday; else -> dayName(date.dayOfWeek) + ", " + dateShort(date) }
    Row(
        Modifier.fillMaxWidth().background(P.bg).padding(start = 20.dp, end = 20.dp, top = 14.dp, bottom = 10.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column(Modifier.weight(1f)) {
            Text(label, style = MaterialTheme.typography.titleMedium, color = P.text)
            // the year only appears for earlier years
            if (date.year != today.year) Text(digits(date.year), style = MaterialTheme.typography.labelMedium, color = P.muted)
        }
        Column(Modifier.widthIn(max = 180.dp), horizontalAlignment = Alignment.End) {
            FitText(money(total), MaterialTheme.typography.titleMedium, P.text)
            Text(S.entries(count), style = MaterialTheme.typography.labelMedium, color = P.muted)
        }
    }
}

/** Fades, slows and slightly shrinks a top block as it scrolls away (parallax). */
private fun Modifier.parallax(state: androidx.compose.foundation.lazy.LazyListState, key: String): Modifier = this.graphicsLayer {
    val info = state.layoutInfo.visibleItemsInfo.firstOrNull { it.key == key }
    if (info != null && info.offset < 0 && info.size > 0) {
        val f = (-info.offset.toFloat() / info.size).coerceIn(0f, 1f)
        alpha = (1f - f * 1.25f).coerceIn(0f, 1f)
        translationY = -info.offset * 0.45f
        scaleX = 1f - 0.05f * f; scaleY = 1f - 0.05f * f
    }
}

/**
 * Sticky day title fade: while the next day's title pushes this one up, it fades and lifts away
 * smoothly instead of just being shoved off.
 */
private fun Modifier.stickyFade(state: androidx.compose.foundation.lazy.LazyListState, key: String): Modifier = this.graphicsLayer {
    val items = state.layoutInfo.visibleItemsInfo
    val me = items.firstOrNull { it.key == key } ?: return@graphicsLayer
    val next = items.firstOrNull { it.index > me.index && (it.key as? String)?.startsWith("h-") == true }
    if (next != null && me.size > 0 && next.offset < me.size && next.offset >= 0 && me.offset <= 0) {
        val f = (next.offset.toFloat() / me.size).coerceIn(0f, 1f)   // 1 = untouched, 0 = fully replaced
        alpha = f * f
        translationY = (f - 1f) * me.size * 0.35f
        scaleX = 0.96f + 0.04f * f; scaleY = 0.96f + 0.04f * f
    }
}

@OptIn(androidx.compose.foundation.ExperimentalFoundationApi::class)
@Composable
fun TodayScreen(today: LocalDate, a: Actions) {
    val all = Store.expenses.sortedByDescending { it.time }
    val list = all.filter { it.date == today }
    val byDay = all.groupBy { it.date }.toSortedMap(Comparator.reverseOrder())
    val listState = androidx.compose.foundation.lazy.rememberLazyListState()
    val selected = remember { androidx.compose.runtime.mutableStateListOf<Long>() }
    // dragging the mic: bring the Add / Notes buttons into view
    LaunchedEffect(VoiceDrag.active) { if (VoiceDrag.active && listState.firstVisibleItemIndex > 2) listState.animateScrollToItem(1) }
    val selecting = selected.isNotEmpty()
    var confirmDelete by remember { mutableStateOf(false) }
    androidx.activity.compose.BackHandler(enabled = selecting) { selected.clear() }

    fun toggle(id: Long) { if (id in selected) selected.remove(id) else selected.add(id) }

    Box(Modifier.fillMaxSize()) {
        Column(Modifier.fillMaxSize()) {
            // statusBarsPadding on the list itself: rows and sticky headers never slide under the status bar
            LazyColumn(Modifier.weight(1f).statusBarsPadding(), state = listState, contentPadding = PaddingValues(bottom = 20.dp)) {
                item(key = "header") { Box(Modifier.parallax(listState, "header")) { Reveal(0) { HomeHeader(today, a) } } }
                item(key = "hero") { Box(Modifier.parallax(listState, "hero")) { Reveal(1) { HeroCard(today, list, a) } } }
                item(key = "actions") {
                    Box(Modifier.parallax(listState, "actions")) {
                        Reveal(2) {
                            // four fit the screen; swipe sideways for the rest
                            androidx.compose.foundation.layout.BoxWithConstraints(Modifier.fillMaxWidth().padding(vertical = 18.dp)) {
                                val w = (maxWidth - 24.dp) / 4
                                Row(Modifier.fillMaxWidth().horizontalScroll(rememberScrollState()).padding(horizontal = 12.dp)) {
                                    QuickAction(Icons.Filled.Add, S.add, Modifier.width(w), dropMode = VoiceMode.EXPENSE) { a.openEditor(EditorRequest(null, today)) }
                                    QuickAction(Icons.Filled.Mic, S.voice, Modifier.width(w)) { a.startVoice(today) }
                                    QuickAction(Icons.AutoMirrored.Outlined.StickyNote2, S.tabNotes, Modifier.width(w), dropMode = VoiceMode.NOTE) { a.openNotes() }
                                    QuickAction(Icons.Outlined.AccountBalanceWallet, S.moneyTile, Modifier.width(w)) { a.openMoney() }
                                    QuickAction(Icons.Outlined.DocumentScanner, S.scanShort, Modifier.width(w)) { a.scanReceipt() }
                                    QuickAction(Icons.Outlined.Handshake, S.debtsShort, Modifier.width(w)) { a.openDebts() }
                                    QuickAction(Icons.Outlined.CallSplit, S.splitShort, Modifier.width(w)) { a.openSplit() }
                                    QuickAction(Icons.Outlined.CalendarMonth, S.calendar, Modifier.width(w)) { a.openCalendar() }
                                    QuickAction(Icons.Outlined.PieChart, S.charts, Modifier.width(w)) { a.openCharts() }
                                    QuickAction(Icons.Outlined.LocalFireDepartment, S.challengesShort, Modifier.width(w)) { a.openChallenges() }
                                }
                            }
                        }
                    }
                }
                if (list.isNotEmpty()) {
                    item(key = "cats") {
                        Box(Modifier.parallax(listState, "cats")) { Reveal(3) {
                            Column {
                                Text(S.todayCategories, style = MaterialTheme.typography.titleMedium, color = P.text, modifier = Modifier.padding(start = 20.dp, bottom = 10.dp))
                                CategoryChips(list)
                                Spacer(Modifier.height(18.dp))
                            }
                        } }
                    }
                }
                if (Notes.list.isNotEmpty()) {
                    item(key = "notes") { Box(Modifier.parallax(listState, "notes")) { Reveal(4) { Column { NotesPreview(a); Spacer(Modifier.height(10.dp)) } } } }
                }
                item(key = "histTitle") {
                    Box(Modifier.parallax(listState, "histTitle")) {
                        Reveal(5) {
                            Column(Modifier.fillMaxWidth().padding(start = 20.dp, end = 20.dp, top = 8.dp)) {
                                Text(S.history, style = MaterialTheme.typography.titleLarge, color = P.text)
                                if (all.isNotEmpty()) {
                                    Spacer(Modifier.height(2.dp))
                                    Text(S.longPressHint, style = MaterialTheme.typography.labelMedium, color = P.faint)
                                }
                            }
                        }
                    }
                }
                if (list.isEmpty()) {
                    stickyHeader(key = "h-today") { Box(Modifier.stickyFade(listState, "h-today")) { DayHeader(today, today, 0.0, 0) } }
                    item(key = "empty") {
                        Column(
                            Modifier.padding(horizontal = 16.dp).fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(P.card).padding(horizontal = 24.dp, vertical = 22.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                        ) {
                            Box(Modifier.graphicsLayer { alpha = 0.6f }) { LogoMark(52.dp, tile = false) }
                            Spacer(Modifier.height(8.dp))
                            Text(S.noSpendYet, style = MaterialTheme.typography.bodyMedium, color = P.muted, textAlign = androidx.compose.ui.text.style.TextAlign.Center)
                            Spacer(Modifier.height(4.dp))
                            Text(S.currencyHint, style = MaterialTheme.typography.labelMedium, color = P.faint, textAlign = androidx.compose.ui.text.style.TextAlign.Center)
                        }
                    }
                }
                byDay.forEach { (date, dayList) ->
                    stickyHeader(key = "h-$date") { Box(Modifier.stickyFade(listState, "h-$date")) { DayHeader(date, today, dayList.total(), dayList.size) } }
                    itemsIndexed(dayList, key = { _, e -> e.id }) { i, e ->
                        EntryCard(
                            e, i == 0, i == dayList.lastIndex, a,
                            selected = if (selecting) e.id in selected else null,
                            onLongClick = { toggle(e.id) },
                            onTap = { if (selecting) toggle(e.id) else a.openEditor(EditorRequest(e, e.date)) },
                            modifier = Modifier.animateItem(),
                        )
                    }
                }
            }
            androidx.compose.animation.AnimatedVisibility(
                visible = !selecting,
                enter = androidx.compose.animation.slideInVertically { it } + androidx.compose.animation.fadeIn(),
                exit = androidx.compose.animation.slideOutVertically { it } + androidx.compose.animation.fadeOut(),
            ) {
                EntryBar(
                    onSend = { a.quickAdd(it, today) },
                    onMic = { a.startVoice(today) },
                    onPlus = { a.openEditor(EditorRequest(null, today)) },
                    coverNavBar = false,
                    allowDrag = true,
                )
            }
        }

        // selection bar slides down from the top
        androidx.compose.animation.AnimatedVisibility(
            visible = selecting,
            modifier = Modifier.align(Alignment.TopCenter),
            enter = androidx.compose.animation.slideInVertically { -it } + androidx.compose.animation.fadeIn(),
            exit = androidx.compose.animation.slideOutVertically { -it } + androidx.compose.animation.fadeOut(),
        ) {
            Row(
                Modifier.statusBarsPadding().padding(horizontal = 12.dp, vertical = 8.dp).fillMaxWidth()
                    .shadow(10.dp, RoundedCornerShape(20.dp)).clip(RoundedCornerShape(20.dp)).background(P.card)
                    .border(1.dp, P.line, RoundedCornerShape(20.dp)).padding(horizontal = 6.dp, vertical = 4.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                IconButton(onClick = { selected.clear() }) { Icon(Icons.Filled.Close, S.cancel, tint = P.text) }
                Column(Modifier.weight(1f)) {
                    Text(S.selectedCount(selected.size), style = MaterialTheme.typography.titleMedium, color = P.text)
                    Text(money(all.filter { it.id in selected }.total()), style = MaterialTheme.typography.labelMedium, color = P.muted)
                }
                TextButton(onClick = { val ids = all.map { it.id }; if (selected.size == ids.size) selected.clear() else { selected.clear(); selected.addAll(ids) } }) {
                    Text(S.selectAll, color = P.accent)
                }
                IconButton(onClick = { confirmDelete = true }) { Icon(Icons.Outlined.Delete, S.delete, tint = P.danger) }
            }
        }
    }

    if (confirmDelete) {
        ConfirmDialog(
            S.deleteSelectedTitle(selected.size), S.deleteConfirmBody, S.delete,
            onConfirm = {
                val gone = all.filter { it.id in selected }
                Store.deleteAll(gone.map { it.id })
                selected.clear()
                a.toastUndo(S.deletedCount(gone.size)) { gone.forEach { Store.restore(it) } }
            },
            onDismiss = { confirmDelete = false },
        )
    }
}

/** Draggable spending chart with Bar/Graph switch (and Days/Months when [allowMonths]). */
@Composable
fun TrendCard(today: LocalDate, a: Actions, title: String, height: androidx.compose.ui.unit.Dp, allowMonths: Boolean) {
    var gran by remember { mutableStateOf(Granularity.DAY) }
    Panel(Modifier.padding(horizontal = 16.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            Text(title, style = MaterialTheme.typography.titleMedium, color = P.text, modifier = Modifier.weight(1f))
            MiniToggle(listOf(S.bar, S.lineGraph), if (Prefs.chartType == "line") 1 else 0) { Prefs.updateChartType(if (it == 1) "line" else "bar") }
        }
        if (allowMonths) {
            Spacer(Modifier.height(10.dp))
            MiniToggle(listOf(S.daysTab, S.monthsTab), if (gran == Granularity.DAY) 0 else 1) { gran = if (it == 0) Granularity.DAY else Granularity.MONTH }
        }
        Spacer(Modifier.height(12.dp))
        TrendChart(today, gran, Prefs.chartType, height = height, onOpen = { d -> a.openDay(d) })
        Spacer(Modifier.height(6.dp))
        Text(S.dragHint, style = MaterialTheme.typography.labelMedium, color = P.faint)
    }
}

/* ---------------------------------------------------------------- one day */

@Composable
fun DayScreen(date: LocalDate, today: LocalDate, a: Actions) {
    val list = Store.day(date).sortedByDescending { it.time }
    Column(Modifier.fillMaxSize()) {
        SubTopBar(dateLong(date), a.back)
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(top = 16.dp, bottom = 16.dp)) {
            item {
                Panel(Modifier.padding(horizontal = 16.dp)) {
                    Row {
                        StatBlock(S.dayTotal, money(list.total()), Modifier.weight(1f))
                        StatBlock(S.entriesLabel, digits(list.size), Modifier.weight(1f))
                    }
                }
                Spacer(Modifier.height(16.dp))
            }
            if (list.isEmpty()) item { EmptyState(S.noData) } else item { EntriesPanel(list, a) }
        }
        if (!date.isAfter(today)) {
            EntryBar(
                onSend = { a.quickAdd(it, date) },
                onMic = { a.startVoice(date) },
                onPlus = { a.openEditor(EditorRequest(null, date)) },
                coverNavBar = true,
            )
        }
    }
}

/* ---------------------------------------------------------------- history: years → months */

@Composable
fun HistoryScreen(today: LocalDate, a: Actions) {
    val minYear = (Store.expenses.minOfOrNull { it.date.year } ?: today.year).coerceAtMost(today.year)
    var year by remember { mutableIntStateOf(today.year) }
    val yearList = Store.expenses.filter { it.date.year == year }
    val byMonth = yearList.groupBy { it.date.monthValue }.mapValues { it.value.total() }
    val lastMonth = if (year == today.year) today.monthValue else 12
    val months = (lastMonth downTo 1).toList()
    val maxMonth = (byMonth.values.maxOrNull() ?: 0.0).coerceAtLeast(1.0)
    var searching by remember { mutableStateOf(false) }
    androidx.activity.compose.BackHandler(enabled = searching) { searching = false }

    Column(Modifier.fillMaxSize()) {
        ScreenTitle(S.tabHistory, trailing = {
            IconButton(onClick = { searching = !searching }) {
                Icon(if (searching) Icons.Filled.Close else Icons.Outlined.Search, contentDescription = S.search, tint = P.text)
            }
        })
        androidx.compose.animation.AnimatedContent(searching, label = "search",
            transitionSpec = { androidx.compose.animation.fadeIn(androidx.compose.animation.core.tween(200)) togetherWith androidx.compose.animation.fadeOut(androidx.compose.animation.core.tween(150)) },
        ) { on ->
        if (on) SearchPanel(today, a) else Column {
        PeriodSwitcher(digits(year), year > minYear, year < today.year, { year-- }, { year++ })
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 8.dp, bottom = 24.dp)) {
            item {
                Panel {
                    Text(S.yearTotal, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                    Spacer(Modifier.height(2.dp))
                    Text(money(yearList.total()), style = MaterialTheme.typography.headlineSmall, color = P.text)
                    Spacer(Modifier.height(14.dp))
                    Row {
                        val activeMonths = if (year == today.year) today.monthValue else 12
                        StatBlock(S.monthlyAverage, money(yearList.total() / activeMonths), Modifier.weight(1f))
                        StatBlock(S.entriesLabel, digits(yearList.size), Modifier.weight(1f))
                    }
                }
                Spacer(Modifier.height(20.dp))
                SectionLabel(S.month)
            }
            item {
                Panel(padding = 0.dp) {
                    months.forEachIndexed { i, m ->
                        if (i > 0) Divider(16.dp)
                        val v = byMonth[m] ?: 0.0
                        val running = year == today.year && m == today.monthValue
                        Row(
                            Modifier.fillMaxWidth().clickable { a.openMonth(YearMonth.of(year, m)) }.padding(horizontal = 16.dp, vertical = 14.dp),
                            verticalAlignment = Alignment.CenterVertically,
                        ) {
                            Column(Modifier.weight(1f)) {
                                Row(verticalAlignment = Alignment.CenterVertically) {
                                    Text(monthName(m), style = MaterialTheme.typography.bodyLarge, color = if (v > 0) P.text else P.faint)
                                    if (running) {
                                        Spacer(Modifier.width(8.dp))
                                        Text(
                                            S.running, style = MaterialTheme.typography.labelMedium, color = P.accent,
                                            modifier = Modifier.clip(RoundedCornerShape(6.dp)).background(P.accentSoft).padding(horizontal = 6.dp, vertical = 2.dp),
                                        )
                                    }
                                }
                                Spacer(Modifier.height(6.dp))
                                Box(Modifier.fillMaxWidth(0.7f).height(4.dp).clip(RoundedCornerShape(2.dp)).background(P.line)) {
                                    if (v > 0) Box(Modifier.fillMaxWidth((v / maxMonth).toFloat().coerceIn(0.02f, 1f)).height(4.dp).background(P.accent))
                                }
                            }
                            Text(money(v), style = MaterialTheme.typography.titleMedium, color = if (v > 0) P.text else P.faint, fontWeight = FontWeight.SemiBold)
                            Icon(Icons.Filled.ChevronRight, null, tint = P.faint, modifier = Modifier.padding(start = 4.dp).size(20.dp))
                        }
                    }
                }
            }
        }
        }
        }
    }
}

/** Search every expense by words, with quick filters for period, category and wallet. */
@OptIn(androidx.compose.foundation.layout.ExperimentalLayoutApi::class)
@Composable
private fun SearchPanel(today: LocalDate, a: Actions) {
    var q by remember { mutableStateOf("") }
    var period by remember { mutableIntStateOf(0) }       // 0 all, 1 this month, 2 last 30 days
    var cat by remember { mutableStateOf<String?>(null) }
    var wallet by remember { mutableStateOf<String?>(null) }
    val words = q.trim().lowercase().split(Regex("\\s+")).filter { it.isNotBlank() }
    val results = Store.expenses.asSequence()
        .filter { e ->
            when (period) { 1 -> e.month == YearMonth.from(today); 2 -> !e.date.isBefore(today.minusDays(29)); else -> true }
        }
        .filter { cat == null || it.category == cat }
        .filter { wallet == null || it.wallet.ifBlank { Money.CASH } == wallet }
        .filter { e ->
            if (words.isEmpty()) true else {
                val hay = (e.item + " " + e.note + " " + S.categoryName(Category.of(e.category)) + " " + plainAmount(e.amount)).lowercase()
                words.all { hay.contains(it) }
            }
        }
        .sortedByDescending { it.time }.toList()
    Column(Modifier.fillMaxSize()) {
        OutlinedTextField(
            value = q, onValueChange = { q = it }, singleLine = true,
            placeholder = { Text(S.searchHint) },
            leadingIcon = { Icon(Icons.Outlined.Search, null, tint = P.muted) },
            shape = RoundedCornerShape(16.dp), colors = fieldColors(),
            modifier = Modifier.fillMaxWidth().padding(horizontal = 16.dp),
        )
        Spacer(Modifier.height(10.dp))
        androidx.compose.foundation.lazy.LazyRow(contentPadding = PaddingValues(horizontal = 16.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            item { FilterPill(S.allTime, period == 0) { period = 0 } }
            item { FilterPill(S.thisMonth, period == 1) { period = 1 } }
            item { FilterPill(S.last30Days, period == 2) { period = 2 } }
            if (Money.wallets.size > 1) items(Money.wallets.size) { i ->
                val w = Money.wallets[i]
                FilterPill(Money.walletName(w.id), wallet == w.id) { wallet = if (wallet == w.id) null else w.id }
            }
        }
        val tagList = remember { allTags().map { it.first }.take(12) }
        if (tagList.isNotEmpty()) {
            Spacer(Modifier.height(8.dp))
            androidx.compose.foundation.lazy.LazyRow(contentPadding = PaddingValues(horizontal = 16.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                items(tagList.size) { i -> val tg = tagList[i]; FilterPill(tg, q.trim().lowercase() == tg) { q = if (q.trim().lowercase() == tg) "" else tg } }
            }
        }
        Spacer(Modifier.height(8.dp))
        androidx.compose.foundation.lazy.LazyRow(contentPadding = PaddingValues(horizontal = 16.dp), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
            items(Category.entries.size) { i ->
                val c = Category.entries[i]
                FilterPill(S.categoryName(c), cat == c.key, c.color()) { cat = if (cat == c.key) null else c.key }
            }
        }
        Spacer(Modifier.height(10.dp))
        Row(Modifier.fillMaxWidth().padding(horizontal = 20.dp), verticalAlignment = Alignment.CenterVertically) {
            Text(S.resultsCount(results.size), style = MaterialTheme.typography.labelLarge, color = P.muted, modifier = Modifier.weight(1f))
            Text(money(results.total()), style = MaterialTheme.typography.titleSmall, color = P.text, fontWeight = FontWeight.SemiBold)
        }
        Spacer(Modifier.height(6.dp))
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(start = 16.dp, end = 16.dp, bottom = 24.dp)) {
            if (results.isEmpty()) item {
                Text(S.noResults, style = MaterialTheme.typography.bodyMedium, color = P.muted, modifier = Modifier.padding(vertical = 30.dp).fillMaxWidth(), textAlign = androidx.compose.ui.text.style.TextAlign.Center)
            }
            items(results.size.coerceAtMost(300)) { i ->
                val e = results[i]
                Panel(Modifier.padding(bottom = 8.dp), padding = 0.dp) {
                    ExpenseRow(e, showDate = true) { a.openEditor(EditorRequest(e, e.date)) }
                }
            }
        }
    }
}

@Composable
private fun FilterPill(label: String, on: Boolean, tint: Color = P.accent, onClick: () -> Unit) {
    Text(
        label, style = MaterialTheme.typography.labelLarge, color = if (on) Color.White else P.text, maxLines = 1,
        modifier = Modifier.clip(RoundedCornerShape(16.dp)).background(if (on) tint else P.card).border(1.dp, if (on) tint else P.line, RoundedCornerShape(16.dp))
            .clickable(onClick = onClick).padding(horizontal = 12.dp, vertical = 8.dp),
    )
}

/* ---------------------------------------------------------------- one month */

@Composable
fun MonthScreen(ym: YearMonth, today: LocalDate, a: Actions) {
    val list = Store.inMonth(ym)
    val total = list.total()
    val isCurrent = ym == YearMonth.from(today)
    val daysCounted = when {
        isCurrent -> today.dayOfMonth
        ym.isAfter(YearMonth.from(today)) -> 1
        else -> ym.lengthOfMonth()
    }
    val byDay = list.groupBy { it.date }.toSortedMap(Comparator.reverseOrder())

    Column(Modifier.fillMaxSize()) {
        SubTopBar(monthTitle(ym), a.back)
        LazyColumn(
            Modifier.weight(1f).windowInsetsPadding(WindowInsets.navigationBars),
            contentPadding = PaddingValues(start = 16.dp, end = 16.dp, top = 16.dp, bottom = 24.dp),
        ) {
            item {
                Panel {
                    Text(S.monthTotal, style = MaterialTheme.typography.bodyMedium, color = P.muted)
                    Spacer(Modifier.height(2.dp))
                    Text(money(total), style = MaterialTheme.typography.headlineSmall, color = P.text)
                    Spacer(Modifier.height(14.dp))
                    Row {
                        StatBlock(S.dailyAverage, money(total / daysCounted), Modifier.weight(1f))
                        StatBlock(S.entriesLabel, digits(list.size), Modifier.weight(1f))
                    }
                }
                Spacer(Modifier.height(20.dp))
            }
            if (list.isEmpty()) {
                item { EmptyState(S.noData) }
            } else {
                item {
                    SectionLabel(S.weeks)
                    Panel(padding = 0.dp) {
                        val len = ym.lengthOfMonth()
                        var start = 1
                        var first = true
                        while (start <= len) {
                            val end = minOf(start + 6, len)
                            val s = start
                            val v = list.filter { it.date.dayOfMonth in s..end }.total()
                            val running = isCurrent && today.dayOfMonth in s..end
                            if (!first) Divider(16.dp)
                            first = false
                            Row(Modifier.fillMaxWidth().padding(horizontal = 16.dp, vertical = 13.dp), verticalAlignment = Alignment.CenterVertically) {
                                Text(S.weekRange(s, end), style = MaterialTheme.typography.bodyLarge, color = P.text, modifier = Modifier.weight(1f))
                                if (running) {
                                    Text(S.running, style = MaterialTheme.typography.labelMedium, color = P.accent, modifier = Modifier.padding(end = 10.dp))
                                }
                                Text(money(v), style = MaterialTheme.typography.titleMedium, color = if (v > 0) P.text else P.faint, fontWeight = FontWeight.SemiBold)
                            }
                            start = end + 1
                        }
                    }
                    Spacer(Modifier.height(20.dp))
                    SectionLabel(S.byCategory)
                    Panel { CategoryBreakdown(list) }
                    Spacer(Modifier.height(20.dp))
                    SectionLabel(S.days)
                }
                item {
                    Panel(padding = 0.dp) {
                        var first = true
                        byDay.forEach { (d, items) ->
                            if (!first) Divider(16.dp)
                            first = false
                            Row(
                                Modifier.fillMaxWidth().clickable { a.openDay(d) }.padding(horizontal = 16.dp, vertical = 12.dp),
                                verticalAlignment = Alignment.CenterVertically,
                            ) {
                                Column(
                                    Modifier.size(44.dp).clip(RoundedCornerShape(10.dp)).background(if (d == today) P.accentSoft else P.bg),
                                    horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = Arrangement.Center,
                                ) {
                                    Text(digits(d.dayOfMonth), style = MaterialTheme.typography.titleMedium, color = if (d == today) P.accent else P.text, fontWeight = FontWeight.SemiBold)
                                    Text(dayShort(d.dayOfWeek), style = MaterialTheme.typography.labelMedium, color = P.muted, maxLines = 1)
                                }
                                Spacer(Modifier.width(12.dp))
                                Column(Modifier.weight(1f)) {
                                    Text(dayName(d.dayOfWeek), style = MaterialTheme.typography.bodyLarge, color = P.text)
                                    Text(S.entries(items.size), style = MaterialTheme.typography.bodyMedium, color = P.muted)
                                }
                                Text(money(items.total()), style = MaterialTheme.typography.titleMedium, color = P.text, fontWeight = FontWeight.SemiBold)
                                Icon(Icons.Filled.ChevronRight, null, tint = P.faint, modifier = Modifier.padding(start = 4.dp).size(20.dp))
                            }
                        }
                    }
                }
            }
        }
    }
}

/* ---------------------------------------------------------------- reports */

private val enInitials = listOf("J", "F", "M", "A", "M", "J", "J", "A", "S", "O", "N", "D")

@Composable
fun ReportsScreen(today: LocalDate, a: Actions) {
    var mode by remember { mutableIntStateOf(0) }
    var ym by remember { mutableStateOf(YearMonth.from(today)) }
    var yr by remember { mutableIntStateOf(today.year) }
    val minYear = (Store.expenses.minOfOrNull { it.date.year } ?: today.year).coerceAtMost(today.year)
    val minYm = Store.expenses.minOfOrNull { it.month }?.let { if (it.isBefore(YearMonth.from(today))) it else YearMonth.from(today) } ?: YearMonth.from(today)

    Column(Modifier.fillMaxSize()) {
        ScreenTitle(S.tabReports)
        LazyColumn(Modifier.weight(1f), contentPadding = PaddingValues(top = 4.dp, bottom = 24.dp)) {
            item { TrendCard(today, a, S.trend, 200.dp, allowMonths = true) }
            item { Spacer(Modifier.height(16.dp)); AiReviewCard(today) }
            item {
                Spacer(Modifier.height(20.dp))
                Box(Modifier.padding(horizontal = 16.dp)) { Segmented(listOf(S.month, S.year), mode) { mode = it } }
                Spacer(Modifier.height(6.dp))
                if (mode == 0) PeriodSwitcher(monthTitle(ym), ym.isAfter(minYm), ym.isBefore(YearMonth.from(today)), { ym = ym.minusMonths(1) }, { ym = ym.plusMonths(1) })
                else PeriodSwitcher(digits(yr), yr > minYear, yr < today.year, { yr-- }, { yr++ })
            }
            item {
                Box(Modifier.padding(horizontal = 16.dp)) {
                    androidx.compose.animation.AnimatedContent(
                        targetState = if (mode == 0) "m$ym" else "y$yr", label = "period",
                        transitionSpec = { androidx.compose.animation.fadeIn(androidx.compose.animation.core.tween(220)) togetherWith androidx.compose.animation.fadeOut(androidx.compose.animation.core.tween(150)) },
                    ) { key ->
                        if (key.startsWith("m")) Column {
                            MonthReport(ym, today, a)
                            Spacer(Modifier.height(12.dp))
                            PdfButton(ym, a)
                        } else YearReport(yr, today, a)
                    }
                }
            }
        }
    }
}

@Composable
private fun ChangeChip(now: Double, before: Double) {
    if (before <= 0.0) return
    val pct = ((now - before) / before * 100).roundToInt()
    val up = pct > 0
    val color = if (up) P.up else P.down
    Text(
        (if (up) "▲ " else if (pct < 0) "▼ " else "") + digits("${kotlin.math.abs(pct)}%") + "  " + S.vsLast,
        style = MaterialTheme.typography.labelMedium, color = color,
        modifier = Modifier.clip(RoundedCornerShape(6.dp)).background(color.copy(alpha = 0.10f)).padding(horizontal = 8.dp, vertical = 4.dp),
    )
}

@Composable
private fun MonthReport(ym: YearMonth, today: LocalDate, a: Actions) {
    val list = Store.inMonth(ym)
    val prev = Store.expenses.filter { it.month == ym.minusMonths(1) }.total()
    val total = list.total()
    val isCurrent = ym == YearMonth.from(today)
    val days = if (isCurrent) today.dayOfMonth else ym.lengthOfMonth()
    val perDay = list.groupBy { it.date }.mapValues { it.value.total() }
    val best = perDay.maxByOrNull { it.value }

    Column {
        Panel(Modifier.clickable { a.openMonth(ym) }) {
            Text(S.monthTotal, style = MaterialTheme.typography.bodyMedium, color = P.muted)
            Spacer(Modifier.height(2.dp))
            Row(verticalAlignment = Alignment.CenterVertically) {
                AnimatedMoney(total, MaterialTheme.typography.headlineSmall, P.text, Modifier.weight(1f))
                ChangeChip(total, prev)
            }
            Spacer(Modifier.height(14.dp))
            Row {
                StatBlock(S.dailyAverage, money(total / days), Modifier.weight(1f))
                StatBlock(S.highestDay, if (best != null && best.value > 0) dateShort(best.key) + " · " + money(best.value) else "—", Modifier.weight(1.4f))
            }
        }
        Spacer(Modifier.height(16.dp))
        SectionLabel(S.byCategory)
        Panel { CategoryBreakdown(list) }
    }
}

@Composable
private fun YearReport(yr: Int, today: LocalDate, a: Actions) {
    val list = Store.expenses.filter { it.date.year == yr }
    val prev = Store.expenses.filter { it.date.year == yr - 1 }.total()
    val total = list.total()
    val months = if (yr == today.year) today.monthValue else 12
    val perMonth = (1..12).map { m -> list.filter { it.date.monthValue == m }.total() }
    val best = perMonth.withIndex().maxByOrNull { it.value }

    Column {
        Panel {
            Text(S.yearTotal, style = MaterialTheme.typography.bodyMedium, color = P.muted)
            Spacer(Modifier.height(2.dp))
            Row(verticalAlignment = Alignment.CenterVertically) {
                AnimatedMoney(total, MaterialTheme.typography.headlineSmall, P.text, Modifier.weight(1f))
                ChangeChip(total, prev)
            }
            Spacer(Modifier.height(14.dp))
            Row {
                StatBlock(S.monthlyAverage, money(total / months), Modifier.weight(1f))
                StatBlock(S.highestMonth, if (best != null && best.value > 0) monthName(best.index + 1) + " · " + money(best.value) else "—", Modifier.weight(1.4f))
            }
        }
        Spacer(Modifier.height(16.dp))
        SectionLabel(S.monthlySpending)
        Panel {
            BarChart(perMonth, (1..12).map { if (Prefs.lang == "en") enInitials[it - 1] else digits(it) }, highlight = if (yr == today.year) today.monthValue - 1 else -1)
            Spacer(Modifier.height(8.dp))
            perMonth.forEachIndexed { i, v ->
                if (v > 0) {
                    Row(
                        Modifier.fillMaxWidth().clip(RoundedCornerShape(8.dp)).clickable { a.openMonth(YearMonth.of(yr, i + 1)) }.padding(vertical = 8.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Text(monthName(i + 1), style = MaterialTheme.typography.bodyMedium, color = P.text, modifier = Modifier.weight(1f))
                        Text(money(v), style = MaterialTheme.typography.bodyMedium, color = P.text, fontWeight = FontWeight.SemiBold)
                    }
                }
            }
        }
        Spacer(Modifier.height(16.dp))
        SectionLabel(S.byCategory)
        Panel { CategoryBreakdown(list) }
    }
}


/** Saves the month as a PDF report (to share, print or keep). */
@Composable
private fun PdfButton(ym: YearMonth, a: Actions) {
    val ctx = androidx.compose.ui.platform.LocalContext.current
    val save = androidx.activity.compose.rememberLauncherForActivityResult(androidx.activity.result.contract.ActivityResultContracts.CreateDocument("application/pdf")) { uri ->
        AppLock.external = false
        if (uri != null) try {
            ctx.contentResolver.openOutputStream(uri)?.use { MonthPdf.write(it, ym) }
            a.toast(S.pdfSaved)
        } catch (_: Exception) { a.toast(S.failed) }
    }
    Row(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(P.card).border(1.dp, P.line, RoundedCornerShape(16.dp))
            .clickable { AppLock.external = true; save.launch("Ledgerly-$ym.pdf") }.padding(14.dp),
        verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.Center,
    ) {
        Icon(Icons.Outlined.PictureAsPdf, null, tint = P.accent, modifier = Modifier.size(20.dp))
        Spacer(Modifier.width(8.dp))
        Text(S.exportPdf, style = MaterialTheme.typography.labelLarge, color = P.accent, fontWeight = FontWeight.SemiBold)
    }
}

/** AI weekly review (needs a Gemini key): a few observations and tips, refreshed once a week or on demand. */
@Composable
private fun AiReviewCard(today: LocalDate) {
    val week = today.with(java.time.DayOfWeek.MONDAY).toString()
    var busy by remember { mutableStateOf(false) }
    var err by remember { mutableStateOf<String?>(null) }
    val scope = androidx.compose.runtime.rememberCoroutineScope()
    fun load() {
        busy = true; err = null
        scope.launch {
            try {
                Money.aiTips = Gemini.weeklyTips(today); Money.aiTipsWeek = week; Money.save(touch = false)
            } catch (e: GeminiException) { err = e.userMessage() } catch (_: Exception) { err = S.errGeneric }
            busy = false
        }
    }
    Panel(Modifier.padding(horizontal = 16.dp)) {
        Row(verticalAlignment = Alignment.CenterVertically) {
            AssistantOrb(36.dp, busy)
            Spacer(Modifier.width(10.dp))
            Column(Modifier.weight(1f)) {
                Text(S.aiReview, style = MaterialTheme.typography.titleMedium, color = P.text, fontWeight = FontWeight.SemiBold)
                Text(S.aiReviewDesc, style = MaterialTheme.typography.labelMedium, color = P.muted)
            }
            if (Prefs.hasKey && Money.aiTips.isNotBlank() && !busy) IconButton(onClick = { load() }) { Icon(Icons.Outlined.Refresh, null, tint = P.muted) }
        }
        Spacer(Modifier.height(10.dp))
        when {
            !Prefs.hasKey -> Text(S.aiReviewNeedsKey, style = MaterialTheme.typography.bodyMedium, color = P.muted)
            busy -> Text(S.thinking, style = MaterialTheme.typography.bodyMedium, color = P.accent)
            Money.aiTips.isNotBlank() && Money.aiTipsWeek == week -> Text(formatReply(Money.aiTips), style = MaterialTheme.typography.bodyMedium, color = P.text)
            else -> Text(
                S.aiReviewGet, style = MaterialTheme.typography.labelLarge, color = P.onAccent, fontWeight = FontWeight.SemiBold,
                modifier = Modifier.clip(RoundedCornerShape(14.dp)).background(P.accent).clickable { load() }.padding(horizontal = 14.dp, vertical = 10.dp),
            )
        }
        err?.let { Spacer(Modifier.height(6.dp)); Text(it, style = MaterialTheme.typography.labelMedium, color = P.danger) }
    }
}
