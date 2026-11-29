package com.rakib.ledgerly

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.animateContentSize
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.Easing
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.MutableTransitionState
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.scaleIn
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Check
import androidx.compose.material.icons.filled.Mic
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.derivedStateOf
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.runtime.snapshotFlow
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.geometry.RoundRect
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.graphics.Outline
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.PathOperation
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.TransformOrigin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.translate
import androidx.compose.ui.graphics.drawscope.withTransform
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.vector.rememberVectorPainter
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.layout.boundsInRoot
import androidx.compose.ui.composed
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.graphics.CompositingStrategy
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.unit.IntOffset
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.draw.clip
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.automirrored.filled.StickyNote2
import androidx.compose.animation.AnimatedContent
import kotlin.math.roundToInt
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.Density
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.dp
import kotlin.math.PI
import kotlin.math.cos
import kotlin.math.hypot
import kotlin.math.max
import kotlin.math.sin

/** What a voice session may save: anything (auto), only transactions, or only a note. */
enum class VoiceMode { AUTO, EXPENSE, NOTE }

/** Long-press-and-drag of the mic onto + or Notes. */
object VoiceDrag {
    var active by mutableStateOf(false)
    /** Finger position (root px). */
    var pos by mutableStateOf(Offset.Zero)
    /** Key of the drop target under the finger. */
    var hover by mutableStateOf<String?>(null)
    val targets = HashMap<String, Pair<VoiceMode, Rect>>()
    /** Where each target is drawn right now (after its water-like pull), for the spotlight. */
    val visual = HashMap<String, Rect>()
    fun hit(p: Offset, slop: Float): String? =
        targets.entries.filter { val r = it.value.second; r.width > 1f && r.height > 1f && r.inflate(slop).contains(p) }.minByOrNull { (it.value.second.center - p).getDistance() }?.key
    fun modeOf(key: String?): VoiceMode? = key?.let { targets[it]?.first }
}

/**
 * Registers a drop target for the dragged mic. It behaves like a drop of water: as the orb comes
 * near it is pulled toward it, swells and stretches in that direction, then wobbles back.
 */
fun Modifier.voiceDropTarget(key: String, mode: VoiceMode): Modifier = composed {
    androidx.compose.runtime.DisposableEffect(key) { onDispose { VoiceDrag.targets.remove(key); VoiceDrag.visual.remove(key) } }
    val density = androidx.compose.ui.platform.LocalDensity.current
    val on = VoiceDrag.active
    val rect = VoiceDrag.targets[key]?.second
    val finger = VoiceDrag.pos
    var pull = 0f
    var dir = Offset.Zero
    if (on && rect != null) {
        val d = finger - rect.center
        val dist = d.getDistance().coerceAtLeast(1f)
        val reach = with(density) { 170.dp.toPx() }
        val k = (1f - dist / reach).coerceIn(0f, 1f)
        pull = k * k * (3f - 2f * k)
        dir = d / dist
    }
    val hov = on && VoiceDrag.hover == key
    val water = spring<Float>(dampingRatio = 0.72f, stiffness = 260f)
    val reachPx = with(density) { 9.dp.toPx() }
    val tx by animateFloatAsState(dir.x * reachPx * pull, water, label = "tx")
    val ty by animateFloatAsState(dir.y * reachPx * pull, water, label = "ty")
    val base = 1f + 0.10f * pull + (if (hov) 0.12f else 0f) + (if (on) 0.02f else 0f)
    val sx by animateFloatAsState(base, water, label = "sx")
    val sy by animateFloatAsState(base, water, label = "sy")
    this.onGloballyPositioned { VoiceDrag.targets[key] = mode to it.boundsInRoot() }
        .graphicsLayer {
            translationX = tx; translationY = ty; scaleX = sx; scaleY = sy
            rect?.let { r ->
                val c = r.center + Offset(tx, ty)
                VoiceDrag.visual[key] = Rect(c.x - r.width * sx / 2f, c.y - r.height * sy / 2f, c.x + r.width * sx / 2f, c.y + r.height * sy / 2f)
            }
        }
}

/** Shared bits between the entry bar's mic and the voice panel. */
object VoiceUi {
    /** Mode for the next voice session (set by a drop). */
    var pendingMode = VoiceMode.AUTO
    /** 0 = closed … 1 = fully open; the app behind blurs/scales with it. */
    var progress by mutableFloatStateOf(0f)
    /** Centre of the entry bar's mic (root px) — where the orb lands back. */
    var micCenter: Offset? = null
    /** Where the last voice tap happened (mic or the Voice tile) — where the orb lifts off from. */
    var launchFrom: Offset? = null
}

private val OrbTop = 18.dp          // orb slot: padding above it inside the card
private val OrbSlot = 168.dp        // orb slot height (orb + rings + bars)
private val OrbSize = 92.dp
private val BackOut = CubicBezierEasing(0.34f, 1.56f, 0.64f, 1f)

private fun seg(t: Float, a: Float, b: Float, ease: Easing = FastOutSlowInEasing) = ease.transform(((t - a) / (b - a)).coerceIn(0f, 1f))
private fun lerpF(a: Float, b: Float, f: Float) = a + (b - a) * f

/** Rounded card ∩ a circle growing from the orb: the panel "unfolds" out of the orb. */
private class RevealShape(private val reveal: Float, private val corner: Float, private val cy: Float, private val r0: Float) : Shape {
    override fun createOutline(size: Size, layoutDirection: LayoutDirection, density: Density): Outline {
        val card = Path().apply { addRoundRect(RoundRect(0f, 0f, size.width, size.height, corner, corner)) }
        if (reveal >= 0.999f) return Outline.Generic(card)
        val cx = size.width / 2f
        val far = hypot(max(cx, size.width - cx), max(cy, size.height - cy))
        val r = lerpF(r0, far, reveal)
        val circle = Path().apply { addOval(Rect(Offset(cx, cy), r)) }
        return Outline.Generic(Path().apply { op(card, circle, PathOperation.Intersect) })
    }
}

/**
 * Voice panel. Opening: the mic lifts off as a glowing orb, sweeps along a curve to the centre of the
 * screen leaving a soft trail, lands with a little bounce, and the panel unfolds out of it in a
 * circle while the app behind blurs. The orb then stays as the live mic (sound bars + rings follow
 * the voice). Closing plays it backwards: the panel folds into the orb and it flies back to the mic.
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun VoiceOverlay(
    open: Boolean, phase: VoicePhase, level: Float, heard: String, partial: String, offline: Boolean,
    onDone: () -> Unit, onCancel: () -> Unit, mode: VoiceMode = VoiceMode.AUTO,
) {
    val t = remember { Animatable(0f) }
    var from by remember { mutableStateOf<Offset?>(null) }
    LaunchedEffect(open) {
        if (open) {
            from = VoiceUi.launchFrom ?: VoiceUi.micCenter
            VoiceUi.launchFrom = null
            t.animateTo(1f, tween(1050, easing = LinearEasing))
        } else {
            from = VoiceUi.micCenter ?: from
            t.animateTo(0f, tween(640, easing = LinearEasing))
        }
    }
    LaunchedEffect(Unit) { snapshotFlow { t.value }.collect { VoiceUi.progress = it } }
    val visible by remember { derivedStateOf { t.value > 0f } }
    if (!open && !visible) return

    val lvl = animateFloatAsState(if (phase == VoicePhase.PROCESSING) 0f else level, tween(110), label = "lvl")
    val loop = rememberInfiniteTransition(label = "orb")
    val clock = loop.animateFloat(0f, 1f, infiniteRepeatable(tween(2600, easing = LinearEasing), RepeatMode.Restart), label = "clock")
    val wob = loop.animateFloat(0f, (2 * PI).toFloat(), infiniteRepeatable(tween(1300, easing = LinearEasing), RepeatMode.Restart), label = "wob")
    val spin = loop.animateFloat(0f, 360f, infiniteRepeatable(tween(1100, easing = LinearEasing), RepeatMode.Restart), label = "spin")
    val mic = rememberVectorPainter(Icons.Filled.Mic)
    val badge = rememberVectorPainter(if (mode == VoiceMode.NOTE) Icons.AutoMirrored.Filled.StickyNote2 else Icons.Filled.Add)
    val cardColor = P.card
    val accent = P.accent
    val hero = P.hero
    val heroEnd = P.heroEnd
    val processing = phase == VoicePhase.PROCESSING

    var overlayPos by remember { mutableStateOf(Offset.Zero) }
    var cardPos by remember { mutableStateOf<Offset?>(null) }
    var cardW by remember { mutableFloatStateOf(0f) }
    val noRipple = remember { MutableInteractionSource() }

    BoxWithConstraints(Modifier.fillMaxSize().onGloballyPositioned { overlayPos = it.positionInRoot() }) {
        val wPx = constraints.maxWidth.toFloat()
        val hPx = constraints.maxHeight.toFloat()

        // scrim: a deep tint with a soft glow where the panel sits
        Box(
            Modifier.fillMaxSize()
                .graphicsLayer { alpha = seg(t.value, 0f, 0.4f) }
                .background(Brush.radialGradient(listOf(hero.copy(alpha = 0.50f), Color.Black.copy(alpha = 0.66f)), center = Offset(wPx / 2f, hPx * 0.45f), radius = max(wPx, hPx) * 0.75f))
                .clickable(interactionSource = noRipple, indication = null) { if (!processing) onCancel() },
        )

        // the panel, centred in the safe area
        Box(Modifier.fillMaxSize().safeDrawingPadding().padding(horizontal = 18.dp), contentAlignment = Alignment.Center) {
            Column(
                Modifier
                    .onGloballyPositioned { cardPos = it.positionInRoot() - overlayPos; cardW = it.size.width.toFloat() }
                    .widthIn(max = 430.dp).fillMaxWidth()
                    .graphicsLayer {
                        val k = seg(t.value, 0.30f, 0.74f)
                        val slotY = (OrbTop + OrbSlot / 2).toPx()
                        transformOrigin = TransformOrigin(0.5f, if (size.height > 0f) slotY / size.height else 0.3f)
                        val sc = 0.88f + 0.12f * k
                        scaleX = sc; scaleY = sc
                        alpha = if (k <= 0f) 0f else 1f
                        shape = RevealShape(k, 30.dp.toPx(), slotY, OrbSize.toPx() / 2f)
                        clip = true
                        shadowElevation = 26.dp.toPx() * k
                    }
                    .background(P.card)
                    .clickable(interactionSource = noRipple, indication = null) {}
                    .animateContentSize(spring(dampingRatio = 0.85f, stiffness = 400f))
                    .padding(start = 22.dp, end = 22.dp, top = OrbTop, bottom = 20.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
            ) {
                Spacer(Modifier.height(OrbSlot))     // the orb is drawn on top, right here
                Stagger(t, 0) {
                    Row(horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                        if (mode != VoiceMode.AUTO) {
                            Text(
                                if (mode == VoiceMode.NOTE) S.onlyNote else S.onlyTransaction,
                                style = MaterialTheme.typography.labelMedium, color = P.onAccent, fontWeight = FontWeight.SemiBold,
                                modifier = Modifier.background(P.accent, RoundedCornerShape(20.dp)).padding(horizontal = 12.dp, vertical = 5.dp),
                            )
                        }
                        Text(
                            when { phase == VoicePhase.RECORDING || processing -> S.listeningSmart; offline -> S.listeningOffline; else -> S.listeningOnline },
                            style = MaterialTheme.typography.labelMedium, color = P.accent,
                            modifier = Modifier.background(P.accentSoft, RoundedCornerShape(20.dp)).padding(horizontal = 12.dp, vertical = 5.dp),
                        )
                    }
                }
                Spacer(Modifier.height(12.dp))
                Stagger(t, 1) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Text(if (processing) S.understanding else S.listening, style = MaterialTheme.typography.headlineSmall, color = P.text, fontWeight = FontWeight.SemiBold)
                        Spacer(Modifier.height(4.dp))
                        Text(S.keepTalking, style = MaterialTheme.typography.bodyMedium, color = P.muted, textAlign = TextAlign.Center)
                    }
                }
                if (phase == VoicePhase.LISTENING) {
                    Spacer(Modifier.height(16.dp))
                    Stagger(t, 2) {
                        Column(horizontalAlignment = Alignment.CenterHorizontally) {
                            val shown = buildString {
                                append(heard)
                                if (partial.isNotBlank()) { if (isNotEmpty()) append(", "); append(partial) }
                            }
                            Box(
                                Modifier.fillMaxWidth().heightIn(min = 60.dp, max = 150.dp)
                                    .background(P.bg, RoundedCornerShape(16.dp)).border(1.dp, P.line, RoundedCornerShape(16.dp))
                                    .padding(14.dp).verticalScroll(rememberScrollState(), reverseScrolling = true),
                                contentAlignment = Alignment.Center,
                            ) {
                                Text(
                                    shown.ifBlank { "…" }, style = MaterialTheme.typography.bodyLarge,
                                    color = if (shown.isBlank()) P.faint else P.text, textAlign = TextAlign.Center,
                                    modifier = Modifier.fillMaxWidth(),
                                )
                            }
                            val liveItems = remember(heard, partial, mode) {
                                val joined = listOf(heard, partial).filter { it.isNotBlank() }.joinToString(", ")
                                when (mode) {
                                    VoiceMode.NOTE -> emptyList()
                                    VoiceMode.EXPENSE -> ExpenseParser.parseVoice(joined).items.ifEmpty { ExpenseParser.parse(joined) }
                                    VoiceMode.AUTO -> ExpenseParser.parseVoice(joined).items
                                }
                            }
                            Spacer(Modifier.height(10.dp))
                            if (liveItems.isEmpty()) {
                                Text(
                                    when (mode) { VoiceMode.NOTE -> S.noteModeHint; VoiceMode.EXPENSE -> S.txModeHint; else -> S.currencyHint },
                                    style = MaterialTheme.typography.labelMedium, color = P.faint, textAlign = TextAlign.Center,
                                )
                            } else {
                                FlowRow(
                                    horizontalArrangement = Arrangement.spacedBy(6.dp, Alignment.CenterHorizontally),
                                    verticalArrangement = Arrangement.spacedBy(6.dp),
                                ) {
                                    liveItems.forEach { p ->
                                        val appear = remember(p) { MutableTransitionState(false).apply { targetState = true } }
                                        AnimatedVisibility(visibleState = appear, enter = scaleIn(spring(dampingRatio = 0.6f)) + fadeIn()) {
                                            Row(
                                                Modifier.background(P.accentSoft, RoundedCornerShape(16.dp)).padding(horizontal = 10.dp, vertical = 6.dp),
                                                verticalAlignment = Alignment.CenterVertically,
                                            ) {
                                                Icon(p.category.icon(), null, tint = p.category.color(), modifier = Modifier.size(14.dp))
                                                Spacer(Modifier.width(5.dp))
                                                Text((p.item.ifBlank { S.categoryName(p.category) }) + " · " + moneyIn(p.amount, resolveCurrency(p.currency)), style = MaterialTheme.typography.labelMedium, color = P.text)
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }
                if (!processing) {
                    Spacer(Modifier.height(20.dp))
                    Stagger(t, 3) {
                        Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                            Box(
                                Modifier.weight(1f).height(50.dp).background(P.bg, RoundedCornerShape(16.dp)).border(1.dp, P.line, RoundedCornerShape(16.dp))
                                    .clickable { onCancel() },
                                contentAlignment = Alignment.Center,
                            ) { Text(S.cancel, style = MaterialTheme.typography.labelLarge, color = P.muted, fontWeight = FontWeight.SemiBold) }
                            Row(
                                Modifier.weight(1f).height(50.dp).background(Brush.linearGradient(listOf(hero, heroEnd)), RoundedCornerShape(16.dp))
                                    .clickable { onDone() },
                                horizontalArrangement = Arrangement.Center, verticalAlignment = Alignment.CenterVertically,
                            ) {
                                Icon(Icons.Filled.Check, null, tint = Color.White, modifier = Modifier.size(18.dp))
                                Spacer(Modifier.width(6.dp))
                                Text(S.done, style = MaterialTheme.typography.labelLarge, color = Color.White, fontWeight = FontWeight.Bold)
                            }
                        }
                    }
                }
            }
        }

        // the orb: lift-off ripples, flight with a trail, landing bounce, then the live mic
        Canvas(Modifier.fillMaxSize()) {
            val p = t.value
            val start = (from?.let { it - overlayPos }) ?: Offset(wPx / 2f, hPx - 120.dp.toPx())
            val cp = cardPos
            val end = if (cp != null && cardW > 0f) Offset(cp.x + cardW / 2f, cp.y + (OrbTop + OrbSlot / 2).toPx()) else Offset(wPx / 2f, hPx * 0.4f)
            // curve: rises first, then swings over to the centre
            val ctrl = Offset(lerpF(start.x, end.x, 0.18f), lerpF(end.y, start.y, 0.12f))
            fun at(q: Float): Offset {
                val u = 1f - q
                return Offset(u * u * start.x + 2 * u * q * ctrl.x + q * q * end.x, u * u * start.y + 2 * u * q * ctrl.y + q * q * end.y)
            }
            val fly = seg(p, 0f, 0.44f)
            val pos = at(fly)
            val startR = 29.dp.toPx()
            val r = lerpF(startR, OrbSize.toPx() / 2f, seg(p, 0f, 0.48f, BackOut))
            val live = seg(p, 0.46f, 0.84f)
            val lv = lvl.value

            // lift-off ripples where the mic was
            val rip = seg(p, 0f, 0.34f, LinearEasing)
            if (rip in 0.001f..0.999f) {
                for (k in 0..1) {
                    val q = (rip * 1.3f - k * 0.3f).coerceIn(0f, 1f)
                    if (q > 0f) drawCircle(accent.copy(alpha = (1f - q) * 0.45f), radius = startR + q * 60.dp.toPx(), center = start, style = Stroke(2.dp.toPx()))
                }
            }
            // comet trail while flying
            if (fly in 0.001f..0.999f) {
                for (k in 1..7) {
                    val q = (fly - k * 0.035f).coerceAtLeast(0f)
                    drawCircle(accent.copy(alpha = 0.22f * (1f - k / 8f)), radius = r * (1f - k * 0.09f), center = at(q))
                }
            }
            // glow
            drawCircle(Brush.radialGradient(listOf(accent.copy(alpha = 0.32f + 0.25f * lv * live), Color.Transparent), center = pos, radius = r * 2.1f), radius = r * 2.1f, center = pos)

            if (live > 0f) {
                // rings that breathe outward with the voice
                for (k in 0..2) {
                    val q = (clock.value + k / 3f) % 1f
                    val rr = r + 8.dp.toPx() + q * (26.dp.toPx() + 30.dp.toPx() * lv)
                    drawCircle(accent.copy(alpha = live * (1f - q) * (0.18f + 0.35f * lv)), radius = rr, center = pos, style = Stroke(1.5.dp.toPx()))
                }
                if (processing) {
                    drawArc(
                        accent.copy(alpha = live), startAngle = spin.value, sweepAngle = 100f, useCenter = false,
                        topLeft = pos - Offset(r + 9.dp.toPx(), r + 9.dp.toPx()), size = Size((r + 9.dp.toPx()) * 2, (r + 9.dp.toPx()) * 2),
                        style = Stroke(3.dp.toPx(), cap = StrokeCap.Round),
                    )
                } else {
                    // radial sound bars around the orb
                    val n = 40
                    for (i in 0 until n) {
                        val ang = (i.toFloat() / n) * 2f * PI.toFloat() - PI.toFloat() / 2f
                        val w = (sin(wob.value + i * 0.85f) + sin(wob.value * 1.7f + i * 0.37f) + 2f) / 4f
                        val len = (3.dp.toPx() + (4.dp.toPx() + 22.dp.toPx() * lv) * w) * seg(live, (i % 8) / 16f, 1f, LinearEasing)
                        val r1 = r + 10.dp.toPx()
                        val dir = Offset(cos(ang), sin(ang))
                        drawLine(
                            accent.copy(alpha = live * (0.35f + 0.55f * w)), start = pos + dir * r1, end = pos + dir * (r1 + len),
                            strokeWidth = 3.dp.toPx(), cap = StrokeCap.Round,
                        )
                    }
                }
            }
            // the orb body + a soft gloss
            val breathe = 1f + live * (0.025f * sin(clock.value * 2f * PI.toFloat()) + 0.06f * lv)
            val rb = r * breathe
            drawCircle(Brush.linearGradient(listOf(hero, heroEnd), start = pos - Offset(rb, rb), end = pos + Offset(rb, rb)), radius = rb, center = pos)
            drawCircle(Brush.radialGradient(listOf(Color.White.copy(alpha = 0.22f), Color.Transparent), center = pos + Offset(-rb * 0.35f, -rb * 0.42f), radius = rb * 0.9f), radius = rb, center = pos)
            val icon = lerpF(24.dp.toPx(), 38.dp.toPx(), seg(p, 0f, 0.48f))
            translate(pos.x - icon / 2f, pos.y - icon / 2f) {
                with(mic) { draw(Size(icon, icon), colorFilter = ColorFilter.tint(Color.White)) }
            }
            // mode badge (transaction only / note only) pops onto the orb after it lands
            if (mode != VoiceMode.AUTO) {
                val bk = seg(p, 0.42f, 0.62f, BackOut)
                if (bk > 0f) {
                    val br = 15.dp.toPx() * bk
                    val bc = pos + Offset(rb * 0.72f, rb * 0.72f)
                    drawCircle(cardColor, radius = br + 2.5.dp.toPx() * bk, center = bc)
                    drawCircle(accent, radius = br, center = bc)
                    val bi = 17.dp.toPx() * bk
                    translate(bc.x - bi / 2f, bc.y - bi / 2f) {
                        with(badge) { draw(Size(bi, bi), colorFilter = ColorFilter.tint(Color.White)) }
                    }
                }
            }
        }
    }
}

/** Panel content arrives one block after another once the panel has opened. */
@Composable
private fun Stagger(t: Animatable<Float, *>, index: Int, content: @Composable () -> Unit) {
    val a = 0.56f + index * 0.08f
    val b = (a + 0.22f).coerceAtMost(1f)
    Box(Modifier.graphicsLayer {
        val k = seg(t.value, a, b)
        alpha = k
        translationY = (1f - k) * 22.dp.toPx()
    }) { content() }
}


/**
 * Shown while the mic is being dragged. Calm and clean: the screen softly dims except Add and
 * Notes, which breathe gently to show they can take the mic. The mic floats above the finger as
 * a glossy orb with a soft shadow and follows with a light, fluid lag. Near a button it is eased
 * toward it like a magnet and the button grows to meet it; over the button the orb settles onto
 * it, shrinks a little as if being taken in, and its icon becomes + or a note.
 */
@Composable
fun VoiceDragLayer() {
    val show = remember { Animatable(0f) }
    LaunchedEffect(VoiceDrag.active) {
        show.animateTo(if (VoiceDrag.active) 1f else 0f, if (VoiceDrag.active) spring(dampingRatio = 0.8f, stiffness = 300f) else tween(220))
    }
    val visible by remember { derivedStateOf { show.value > 0.001f } }
    if (!visible) return
    var layerPos by remember { mutableStateOf(Offset.Zero) }
    val loop = rememberInfiniteTransition(label = "drag")
    val breathe = loop.animateFloat(0f, 1f, infiniteRepeatable(tween(1600, easing = FastOutSlowInEasing), RepeatMode.Reverse), label = "breathe")
    val accent = P.accent
    val hero = P.hero
    val heroEnd = P.heroEnd
    val hoverMode = VoiceDrag.modeOf(VoiceDrag.hover)
    val over by animateFloatAsState(if (hoverMode != null) 1f else 0f, spring(dampingRatio = 0.75f, stiffness = 260f), label = "over")
    val iconMic = rememberVectorPainter(Icons.Filled.Mic)
    val iconAdd = rememberVectorPainter(Icons.Filled.Add)
    val iconNote = rememberVectorPainter(Icons.AutoMirrored.Filled.StickyNote2)
    val density = androidx.compose.ui.platform.LocalDensity.current.density

    var orb by remember { mutableStateOf(VoiceDrag.pos) }
    var tilt by remember { mutableStateOf(0f) }
    var near by remember { mutableStateOf(0f) }
    var nearKey by remember { mutableStateOf<String?>(null) }
    LaunchedEffect(Unit) {
        orb = VoiceDrag.pos
        var last = VoiceDrag.pos
        while (true) {
            androidx.compose.runtime.withFrameNanos {
                val p = VoiceDrag.pos
                // nearest drop target and how close it is (smoothstep over ~170dp)
                var best = Float.MAX_VALUE
                var bc = p
                var bk: String? = null
                VoiceDrag.visual.forEach { (k, r) -> val d = (r.center - p).getDistance(); if (d < best) { best = d; bc = r.center; bk = k } }
                val raw = (1f - best / (170f * density)).coerceIn(0f, 1f)
                val k = raw * raw * (3f - 2f * raw)
                near += (k - near) * 0.18f
                nearKey = bk
                // over a target the orb settles onto it; near one it is eased toward it
                val snap = if (VoiceDrag.hover != null) 1f else near * 0.35f
                val want = p + (bc - p) * snap
                orb = Offset(orb.x + (want.x - orb.x) * 0.3f, orb.y + (want.y - orb.y) * 0.3f)
                // a gentle lean in the direction of travel
                val dx = (p.x - last.x)
                tilt += ((dx * 0.6f).coerceIn(-14f, 14f) - tilt) * 0.15f
                last = p
            }
        }
    }

    Box(Modifier.fillMaxSize().onGloballyPositioned { layerPos = it.positionInRoot() }) {
        Canvas(Modifier.fillMaxSize().graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen; alpha = show.value.coerceIn(0f, 1f) }) {
            val sv = show.value.coerceIn(0f, 1.2f)
            drawRect(Color.Black.copy(alpha = 0.38f))
            VoiceDrag.visual.forEach { (key, vr) ->
                val r = vr.translate(-layerPos)
                if (r.width <= 1f || r.height <= 1f) return@forEach
                val k = if (key == nearKey) near else 0f
                val on = key == VoiceDrag.hover
                val pad = 8.dp.toPx() + 3.dp.toPx() * breathe.value * (1f - k)
                val cr = CornerRadius(22.dp.toPx())
                val tl = Offset(r.left - pad, r.top - pad)
                val sz = Size(r.width + pad * 2, r.height + pad * 2)
                drawRoundRect(Color.Black, topLeft = tl, size = sz, cornerRadius = cr, blendMode = BlendMode.Clear)
                // soft glow that warms up as the orb comes close
                drawRoundRect(accent.copy(alpha = 0.10f + 0.18f * k + (if (on) 0.12f else 0f)), topLeft = tl, size = sz, cornerRadius = cr)
                drawRoundRect(
                    accent.copy(alpha = 0.35f + 0.5f * k + (if (on) 0.15f else 0f)), topLeft = tl, size = sz, cornerRadius = cr,
                    style = Stroke((1.5f + 1.5f * k + (if (on) 1f else 0f)).dp.toPx()),
                )
            }

            // the orb, floating a little above the finger
            val lift = 34.dp.toPx() * sv * (1f - over)
            val c = orb - layerPos - Offset(0f, lift)
            val r = 32.dp.toPx() * (0.7f + 0.3f * sv) * (1f + 0.08f * near) * (1f - 0.18f * over)
            // shadow on the "ground" below it
            drawOval(
                Color.Black.copy(alpha = 0.22f * sv * (1f - over)),
                topLeft = Offset(c.x - r * 0.8f, c.y + r + lift * 0.55f - r * 0.18f), size = Size(r * 1.6f, r * 0.36f),
            )
            drawCircle(Brush.radialGradient(listOf(accent.copy(alpha = 0.30f), Color.Transparent), center = c, radius = r * 1.9f), radius = r * 1.9f, center = c)
            withTransform({ rotate(tilt, c) }) {
                drawCircle(Brush.linearGradient(listOf(hero, heroEnd), start = c - Offset(r, r), end = c + Offset(r, r)), radius = r, center = c)
                drawCircle(Brush.radialGradient(listOf(Color.White.copy(alpha = 0.30f), Color.Transparent), center = c + Offset(-r * 0.35f, -r * 0.42f), radius = r * 0.75f), radius = r, center = c)
                drawCircle(Color.White.copy(alpha = 0.16f), radius = r - 0.75.dp.toPx(), center = c, style = Stroke(1.5.dp.toPx()))
                val icon = when (hoverMode) { VoiceMode.NOTE -> iconNote; VoiceMode.EXPENSE -> iconAdd; else -> iconMic }
                val isz = 26.dp.toPx() * (1f + 0.1f * over)
                translate(c.x - isz / 2f, c.y - isz / 2f) { with(icon) { draw(Size(isz, isz), colorFilter = ColorFilter.tint(Color.White)) } }
            }
        }

        // hint at the top
        Box(
            Modifier.align(Alignment.TopCenter).statusBarsPadding().padding(top = 14.dp, start = 24.dp, end = 24.dp)
                .graphicsLayer { alpha = show.value; translationY = (1f - show.value) * -24.dp.toPx() }
                .shadow(12.dp, RoundedCornerShape(20.dp)).background(P.card, RoundedCornerShape(20.dp))
                .padding(horizontal = 16.dp, vertical = 11.dp),
        ) {
            AnimatedContent(hoverMode, label = "hint") { m ->
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(
                        when (m) { VoiceMode.NOTE -> Icons.AutoMirrored.Filled.StickyNote2; VoiceMode.EXPENSE -> Icons.Filled.Add; else -> Icons.Filled.Mic },
                        null, tint = P.accent, modifier = Modifier.size(18.dp),
                    )
                    Spacer(Modifier.width(8.dp))
                    Text(
                        when (m) { VoiceMode.NOTE -> S.onlyNote; VoiceMode.EXPENSE -> S.onlyTransaction; else -> S.dropHint },
                        style = MaterialTheme.typography.labelLarge, color = P.text, fontWeight = FontWeight.SemiBold, textAlign = TextAlign.Center,
                    )
                }
            }
        }
    }
}
