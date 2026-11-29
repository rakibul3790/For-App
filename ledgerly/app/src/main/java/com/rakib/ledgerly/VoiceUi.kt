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
        val reach = with(density) { 190.dp.toPx() }
        val k = (1f - dist / reach).coerceIn(0f, 1f)
        pull = k * k * (3f - 2f * k)
        dir = d / dist
    }
    val hov = on && VoiceDrag.hover == key
    val water = spring<Float>(dampingRatio = 0.42f, stiffness = 230f)
    val reachPx = with(density) { 16.dp.toPx() }
    val tx by animateFloatAsState(dir.x * reachPx * pull, water, label = "tx")
    val ty by animateFloatAsState(dir.y * reachPx * pull, water, label = "ty")
    val base = 1f + 0.12f * pull + (if (hov) 0.14f else 0f) + (if (on) 0.03f else 0f)
    val sx by animateFloatAsState(base + 0.07f * pull * kotlin.math.abs(dir.x), water, label = "sx")
    val sy by animateFloatAsState(base + 0.07f * pull * kotlin.math.abs(dir.y), water, label = "sy")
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


/** Metaball bridge between two circles — the "water" neck between the orb and a target. */
private fun gooBridge(c1: Offset, r1: Float, c2: Offset, r2: Float, maxDist: Float, v: Float = 0.5f): Path? {
    val d = (c2 - c1).getDistance()
    if (d > maxDist || d <= kotlin.math.abs(r1 - r2) || d < 1f) return null
    val u1: Float
    val u2: Float
    if (d < r1 + r2) {
        u1 = kotlin.math.acos(((r1 * r1 + d * d - r2 * r2) / (2 * r1 * d)).coerceIn(-1f, 1f))
        u2 = kotlin.math.acos(((r2 * r2 + d * d - r1 * r1) / (2 * r2 * d)).coerceIn(-1f, 1f))
    } else { u1 = 0f; u2 = 0f }
    val between = kotlin.math.atan2(c2.y - c1.y, c2.x - c1.x)
    val spread = kotlin.math.acos(((r1 - r2) / d).coerceIn(-1f, 1f))
    val pi = PI.toFloat()
    val a1 = between + u1 + (spread - u1) * v
    val a2 = between - u1 - (spread - u1) * v
    val a3 = between + pi - u2 - (pi - u2 - spread) * v
    val a4 = between - pi + u2 + (pi - u2 - spread) * v
    fun at(c: Offset, r: Float, a: Float) = Offset(c.x + r * cos(a), c.y + r * sin(a))
    val p1 = at(c1, r1, a1); val p2 = at(c1, r1, a2); val p3 = at(c2, r2, a3); val p4 = at(c2, r2, a4)
    val total = r1 + r2
    val d2 = minOf(v * 2.4f, (p1 - p3).getDistance() / total) * minOf(1f, d * 2f / total)
    val h1 = at(p1, r1 * d2, a1 - pi / 2f); val h2 = at(p2, r1 * d2, a2 + pi / 2f)
    val h3 = at(p3, r2 * d2, a3 + pi / 2f); val h4 = at(p4, r2 * d2, a4 - pi / 2f)
    return Path().apply {
        moveTo(p1.x, p1.y); cubicTo(h1.x, h1.y, h3.x, h3.y, p3.x, p3.y)
        lineTo(p4.x, p4.y); cubicTo(h4.x, h4.y, h2.x, h2.y, p2.x, p2.y); close()
    }
}

/**
 * Shown while the mic is being dragged: the screen dims except Add and Notes, a hint at the top
 * says what each does, and the mic follows the finger as a glowing orb. The orb stretches with its
 * speed and leaves a soft trail; near a target the two pull toward each other and a water-like
 * neck forms between them; over a target the orb's icon becomes + or a note.
 */
@Composable
fun VoiceDragLayer() {
    val show = remember { Animatable(0f) }
    LaunchedEffect(VoiceDrag.active) { show.animateTo(if (VoiceDrag.active) 1f else 0f, tween(if (VoiceDrag.active) 220 else 260)) }
    val visible by remember { derivedStateOf { show.value > 0f } }
    if (!visible) return
    var layerPos by remember { mutableStateOf(Offset.Zero) }
    val loop = rememberInfiniteTransition(label = "drag")
    val pulse = loop.animateFloat(0f, 1f, infiniteRepeatable(tween(1300, easing = LinearEasing), RepeatMode.Restart), label = "pulse")
    val accent = P.accent
    val hero = P.hero
    val heroEnd = P.heroEnd
    val hoverMode = VoiceDrag.modeOf(VoiceDrag.hover)
    val lift by animateFloatAsState(if (hoverMode != null) 1.15f else 1f, spring(dampingRatio = 0.45f, stiffness = 420f), label = "lift")
    val iconMic = rememberVectorPainter(Icons.Filled.Mic)
    val iconAdd = rememberVectorPainter(Icons.Filled.Add)
    val iconNote = rememberVectorPainter(Icons.AutoMirrored.Filled.StickyNote2)

    val density = androidx.compose.ui.platform.LocalDensity.current.density
    // motion: smoothed velocity + a short trail, sampled every frame
    val trail = remember { ArrayDeque<Offset>() }
    var vel by remember { mutableStateOf(Offset.Zero) }
    var orb by remember { mutableStateOf(VoiceDrag.pos) }
    LaunchedEffect(Unit) {
        var last = VoiceDrag.pos
        var lastT = 0L
        while (true) {
            androidx.compose.runtime.withFrameNanos { now ->
                val p = VoiceDrag.pos
                val dt = if (lastT == 0L) 0.016f else ((now - lastT) / 1e9f).coerceIn(0.001f, 0.05f)
                lastT = now
                val raw = (p - last) / dt
                vel = Offset(vel.x + (raw.x - vel.x) * 0.25f, vel.y + (raw.y - vel.y) * 0.25f)
                last = p
                // the orb is gently pulled toward a nearby target
                var target = p
                var best = Float.MAX_VALUE
                VoiceDrag.visual.values.forEach { r ->
                    val dd = (r.center - p).getDistance()
                    if (dd < best) { best = dd; target = r.center }
                }
                val reach = 190f * density
                val k = (1f - best / reach).coerceIn(0f, 1f)
                val want = p + (target - p) * (0.22f * k * k)
                orb = Offset(orb.x + (want.x - orb.x) * 0.45f, orb.y + (want.y - orb.y) * 0.45f)
                trail.addFirst(orb)
                while (trail.size > 9) trail.removeLast()
            }
        }
    }

    Box(Modifier.fillMaxSize().onGloballyPositioned { layerPos = it.positionInRoot() }) {
        Canvas(Modifier.fillMaxSize().graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen; alpha = show.value }) {
            // dim with holes where Add and Notes sit (following their wobble)
            drawRect(Color.Black.copy(alpha = 0.5f))
            val hov = VoiceDrag.hover
            VoiceDrag.visual.forEach { (key, vr) ->
                val r = vr.translate(-layerPos)
                if (r.width <= 1f || r.height <= 1f) return@forEach
                val pad = 7.dp.toPx()
                drawRoundRect(Color.Black, topLeft = Offset(r.left - pad, r.top - pad), size = Size(r.width + pad * 2, r.height + pad * 2), cornerRadius = CornerRadius(22.dp.toPx()), blendMode = BlendMode.Clear)
                val on = key == hov
                val q = pulse.value
                val grow = (if (on) 9.dp.toPx() else 3.dp.toPx()) + q * 9.dp.toPx()
                drawRoundRect(
                    accent.copy(alpha = if (on) 0.95f else 0.6f * (1f - q) + 0.2f),
                    topLeft = Offset(r.left - pad - grow * 0.5f, r.top - pad - grow * 0.5f),
                    size = Size(r.width + pad * 2 + grow, r.height + pad * 2 + grow),
                    cornerRadius = CornerRadius(24.dp.toPx()),
                    style = Stroke(if (on) 3.dp.toPx() else 2.dp.toPx()),
                )
            }

            val c = orb - layerPos + Offset(0f, -30.dp.toPx() * show.value)
            val baseR = 34.dp.toPx() * (0.6f + 0.4f * show.value) * lift
            // soft trail
            trail.forEachIndexed { i, tp ->
                if (i == 0) return@forEachIndexed
                val k = 1f - i / trail.size.toFloat()
                drawCircle(accent.copy(alpha = 0.16f * k * show.value), radius = baseR * (0.45f + 0.45f * k), center = tp - layerPos + Offset(0f, -30.dp.toPx() * show.value))
            }
            // water neck to the nearest target
            var near: Rect? = null
            var nd = Float.MAX_VALUE
            VoiceDrag.visual.values.forEach { vr -> val r = vr.translate(-layerPos); val dd = (r.center - c).getDistance(); if (dd < nd) { nd = dd; near = r } }
            near?.let { r ->
                val r2 = minOf(r.width, r.height) * 0.42f
                gooBridge(c, baseR * 0.82f, r.center, r2, maxDist = baseR + r2 + 120.dp.toPx())?.let { path ->
                    val k = (1f - (nd - baseR - r2) / (120.dp.toPx())).coerceIn(0f, 1f)
                    drawPath(path, Brush.linearGradient(listOf(hero.copy(alpha = 0.55f * k), heroEnd.copy(alpha = 0.35f * k)), start = c, end = r.center))
                }
            }
            // the orb: stretched along its motion
            val speed = vel.getDistance()
            val stretch = (speed / 4500f).coerceIn(0f, 0.32f)
            val ang = Math.toDegrees(kotlin.math.atan2(vel.y, vel.x).toDouble()).toFloat()
            drawCircle(Brush.radialGradient(listOf(accent.copy(alpha = 0.35f), Color.Transparent), center = c, radius = baseR * 2f), radius = baseR * 2f, center = c)
            withTransform({
                rotate(ang, c)
                scale(1f + stretch, 1f - stretch * 0.55f, c)
            }) {
                drawCircle(Brush.linearGradient(listOf(hero, heroEnd), start = c - Offset(baseR, baseR), end = c + Offset(baseR, baseR)), radius = baseR, center = c)
                drawCircle(Brush.radialGradient(listOf(Color.White.copy(alpha = 0.22f), Color.Transparent), center = c + Offset(-baseR * 0.3f, -baseR * 0.35f), radius = baseR * 0.85f), radius = baseR, center = c)
            }
            val icon = when (hoverMode) { VoiceMode.NOTE -> iconNote; VoiceMode.EXPENSE -> iconAdd; else -> iconMic }
            val isz = 28.dp.toPx() * lift
            translate(c.x - isz / 2f, c.y - isz / 2f) { with(icon) { draw(Size(isz, isz), colorFilter = ColorFilter.tint(Color.White)) } }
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
