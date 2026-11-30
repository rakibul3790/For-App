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
import kotlinx.coroutines.flow.first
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
import androidx.compose.ui.graphics.drawscope.DrawScope
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.graphics.asComposeRenderEffect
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
    /** Live motion of each target tile (driven every frame by the drag engine). */
    val fx = HashMap<String, TileFx>()
    /** Ticks once per animation frame while anything moves, so the tiles redraw without recomposing. */
    var frame by androidx.compose.runtime.mutableLongStateOf(0L)
    fun hit(p: Offset, slop: Float): String? =
        targets.entries.filter { val r = visual[it.key] ?: it.value.second; r.width > 1f && r.height > 1f && r.inflate(slop).contains(p) }
            .minByOrNull { ((visual[it.key] ?: it.value.second).center - p).getDistance() }?.key
    fun modeOf(key: String?): VoiceMode? = key?.let { targets[it]?.first }
}

/** Spring state of one target tile: offset toward the orb and scale. */
class TileFx { var ox = 0f; var oy = 0f; var vx = 0f; var vy = 0f; var s = 1f; var vs = 0f
    fun atRest() = kotlin.math.abs(ox) < 0.3f && kotlin.math.abs(oy) < 0.3f && kotlin.math.abs(s - 1f) < 0.002f &&
        kotlin.math.abs(vx) < 1f && kotlin.math.abs(vy) < 1f && kotlin.math.abs(vs) < 0.01f
}

/**
 * Registers a drop target for the dragged mic (only the button's tile — its label stays put).
 * Its motion comes from the drag engine every frame: drawn toward the orb and swelling as it
 * comes near, like a magnet and a drop of ferrofluid pulling on each other.
 */
fun Modifier.voiceDropTarget(key: String, mode: VoiceMode): Modifier = composed {
    androidx.compose.runtime.DisposableEffect(key) { onDispose { VoiceDrag.targets.remove(key); VoiceDrag.visual.remove(key); VoiceDrag.fx.remove(key) } }
    this.onGloballyPositioned { VoiceDrag.targets[key] = mode to it.boundsInRoot() }
        .graphicsLayer {
            @Suppress("UNUSED_VARIABLE") val tick = VoiceDrag.frame
            val f = VoiceDrag.fx[key]
            val tx = f?.ox ?: 0f
            val ty = f?.oy ?: 0f
            val sc = f?.s ?: 1f
            translationX = tx; translationY = ty; scaleX = sc; scaleY = sc
            VoiceDrag.targets[key]?.second?.let { r ->
                val c = r.center + Offset(tx, ty)
                VoiceDrag.visual[key] = Rect(c.x - r.width * sc / 2f, c.y - r.height * sc / 2f, c.x + r.width * sc / 2f, c.y + r.height * sc / 2f)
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


/** Metaball neck between two circles (used where the gooey render effect isn't available). */
private fun gooBridge(c1: Offset, r1: Float, c2: Offset, r2: Float, v: Float = 0.5f): Path? {
    val d = (c2 - c1).getDistance()
    if (d <= kotlin.math.abs(r1 - r2) || d < 1f) return null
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

/** Blur, then a hard alpha threshold: overlapping circles melt into one smooth liquid shape. */
private fun gooEffect(blurPx: Float): androidx.compose.ui.graphics.RenderEffect? {
    if (android.os.Build.VERSION.SDK_INT < 31) return null
    val m = android.graphics.ColorMatrix(floatArrayOf(
        1f, 0f, 0f, 0f, 0f,
        0f, 1f, 0f, 0f, 0f,
        0f, 0f, 1f, 0f, 0f,
        0f, 0f, 0f, 22f, -22f * 112f,
    ))
    val blur = android.graphics.RenderEffect.createBlurEffect(blurPx, blurPx, android.graphics.Shader.TileMode.DECAL)
    val threshold = android.graphics.RenderEffect.createColorFilterEffect(android.graphics.ColorMatrixColorFilter(m))
    return android.graphics.RenderEffect.createChainEffect(threshold, blur).asComposeRenderEffect()
}

private class Fluid {
    var pos = Offset.Zero
    var vel = Offset.Zero
    val trail = ArrayDeque<Offset>()
    var near = 0f
    var targetKey: String? = null
    var time = 0f
}

private fun smooth(x: Float): Float { val k = x.coerceIn(0f, 1f); return k * k * (3f - 2f * k) }

/**
 * While the mic is dragged it becomes a drop of magnetic liquid (ferrofluid), and Add / Notes
 * act as magnets:
 *  • the drop lifts off the bar, floats just above the finger and follows on a soft spring; moved
 *    quickly it trails a liquid tail that flows back in when it slows;
 *  • from well away (~300 dp) the drop and the nearest button start pulling on each other: the
 *    button glides toward the drop and grows, the drop leans toward the button, the facing side
 *    of the drop ripples into travelling waves, and liquid reaches out from both — the drop and
 *    the button's edge — until the two necks meet and melt into one bridge;
 *  • over the button the drop flows onto it and its icon becomes + or a note.
 * All shapes go through a blur + alpha-threshold "goo" effect, so they melt into one surface.
 */
@Composable
fun VoiceDragLayer() {
    val show = remember { Animatable(0f) }
    LaunchedEffect(VoiceDrag.active) {
        if (VoiceDrag.active) show.animateTo(1f, spring(dampingRatio = 0.75f, stiffness = 260f)) else show.animateTo(0f, tween(260, easing = FastOutSlowInEasing))
    }
    val density = androidx.compose.ui.platform.LocalDensity.current.density
    val fluid = remember { Fluid() }
    val hoverAnim = remember { Animatable(0f) }

    // ---- the engine: one simulation step per frame for the drop and every target tile ----
    LaunchedEffect(Unit) {
        while (true) {
            snapshotFlow { VoiceDrag.active }.first { it }
            fluid.pos = VoiceDrag.pos; fluid.vel = Offset.Zero; fluid.trail.clear(); fluid.near = 0f
            var lastT = 0L
            while (VoiceDrag.active || show.value > 0.001f || VoiceDrag.fx.values.any { !it.atRest() }) {
                androidx.compose.runtime.withFrameNanos { now ->
                    val dt = if (lastT == 0L) 0.016f else ((now - lastT) / 1e9f).coerceIn(0.004f, 0.034f)
                    lastT = now
                    fluid.time += dt
                    val active = VoiceDrag.active
                    val finger = VoiceDrag.pos
                    val range = 340f * density
                    // nearest target to the finger
                    var bestKey: String? = null
                    var best = Float.MAX_VALUE
                    VoiceDrag.targets.forEach { (k, v) -> val d = (v.second.center - finger).getDistance(); if (d < best) { best = d; bestKey = k } }
                    val k = if (active && bestKey != null) smooth(1f - best / range) else 0f
                    fluid.near += (k - fluid.near) * (1f - kotlin.math.exp(-dt * 5.5f))
                    fluid.targetKey = bestKey
                    val hovering = active && VoiceDrag.hover != null
                    // the drop: under the finger, leaning toward the magnet, or settled on it
                    val tc = bestKey?.let { (VoiceDrag.visual[it] ?: VoiceDrag.targets[it]?.second)?.center }
                    val want = when {
                        hovering && tc != null -> tc
                        tc != null -> finger + (tc - finger) * (0.42f * fluid.near * fluid.near)
                        else -> finger
                    }
                    val kS = 320f
                    val cS = 2f * kotlin.math.sqrt(kS) * 0.97f
                    fluid.vel += ((want - fluid.pos) * kS - fluid.vel * cS) * dt
                    fluid.pos += fluid.vel * dt
                    fluid.trail.addFirst(fluid.pos)
                    while (fluid.trail.size > 12) fluid.trail.removeLast()
                    // every tile: pulled toward the drop and swelling — a soft, slightly elastic spring
                    VoiceDrag.targets.forEach { (key, v) ->
                        val f = VoiceDrag.fx.getOrPut(key) { TileFx() }
                        val r = v.second
                        var gx = 0f; var gy = 0f; var gs = 1f
                        if (active) {
                            val d = fluid.pos - r.center
                            val dist = d.getDistance().coerceAtLeast(1f)
                            val pull = smooth(1f - dist / range)
                            if (VoiceDrag.hover == key) { gs = 1.3f } else {
                                val shift = 30f * density * pull * pull
                                gx = d.x / dist * shift; gy = d.y / dist * shift
                                gs = 1f + 0.24f * pull
                            }
                        }
                        val k2 = 190f
                        val c2 = 2f * kotlin.math.sqrt(k2) * 0.86f
                        f.vx += ((gx - f.ox) * k2 - f.vx * c2) * dt; f.ox += f.vx * dt
                        f.vy += ((gy - f.oy) * k2 - f.vy * c2) * dt; f.oy += f.vy * dt
                        f.vs += ((gs - f.s) * 240f - f.vs * (2f * kotlin.math.sqrt(240f) * 0.84f)) * dt; f.s += f.vs * dt
                    }
                    VoiceDrag.frame = now
                }
            }
            // everything back at rest
            VoiceDrag.fx.values.forEach { it.ox = 0f; it.oy = 0f; it.vx = 0f; it.vy = 0f; it.s = 1f; it.vs = 0f }
            VoiceDrag.frame = System.nanoTime()
        }
    }
    LaunchedEffect(VoiceDrag.hover) { hoverAnim.animateTo(if (VoiceDrag.hover != null) 1f else 0f, spring(dampingRatio = 0.8f, stiffness = 220f)) }

    val visible by remember { derivedStateOf { show.value > 0.001f } }
    if (!visible) return
    var layerPos by remember { mutableStateOf(Offset.Zero) }
    val accent = P.accent
    val hero = P.hero
    val heroEnd = P.heroEnd
    val hoverMode = VoiceDrag.modeOf(VoiceDrag.hover)
    val iconMic = rememberVectorPainter(Icons.Filled.Mic)
    val iconAdd = rememberVectorPainter(Icons.Filled.Add)
    val iconNote = rememberVectorPainter(Icons.AutoMirrored.Filled.StickyNote2)
    val goo = remember { gooEffect(12f * density) }
    val softShadow = remember { if (android.os.Build.VERSION.SDK_INT >= 31) android.graphics.RenderEffect.createBlurEffect(7f * density, 7f * density, android.graphics.Shader.TileMode.DECAL).asComposeRenderEffect() else null }
    val tileColor = P.card

    Box(Modifier.fillMaxSize().onGloballyPositioned { layerPos = it.positionInRoot() }) {
        val sv0 = show.value
        fun geo(): Triple<Offset, Float, Float> {
            val sv = show.value.coerceIn(0f, 1.15f)
            val over = hoverAnim.value
            val lift = 30f * density * sv.coerceAtMost(1f) * (1f - over)
            val c = fluid.pos - layerPos - Offset(0f, lift)
            val r = (29f + 4f * sv.coerceAtMost(1f)) * density * (1f + 0.07f * fluid.near) * (1f - 0.14f * over)
            return Triple(c, r, lift)
        }

        // 1) soft shadow + glow
        Canvas(Modifier.fillMaxSize().graphicsLayer { alpha = sv0.coerceIn(0f, 1f) }) {
            if (VoiceDrag.frame < 0L) return@Canvas
            val (c, r, lift) = geo()
            val over = hoverAnim.value
            drawOval(Color.Black.copy(alpha = 0.16f * (1f - over)), topLeft = Offset(c.x - r * 0.75f, c.y + r + lift * 0.5f - r * 0.15f), size = Size(r * 1.5f, r * 0.32f))
            drawCircle(Brush.radialGradient(listOf(accent.copy(alpha = 0.2f + 0.16f * fluid.near), Color.Transparent), center = c, radius = r * 2.3f), radius = r * 2.3f, center = c)
        }

        // All liquid shapes, drawn twice: once as a soft shadow (so white liquid stays visible on a light
        // background) and once for real through the goo effect.
        fun DrawScope.liquid(shadow: Boolean) {
            val (c, r, lift) = geo()
            val over = hoverAnim.value
            val near = fluid.near
            val shade = Color.Black.copy(alpha = 0.10f)
            fun col(mix: Float): Color = if (shadow) shade else lerp(hero, tileColor, mix.coerceIn(0f, 1f))
            val orbBrush: Brush = if (shadow) SolidColor(shade) else Brush.linearGradient(listOf(hero, heroEnd), start = c - Offset(r * 1.6f, r * 1.6f), end = c + Offset(r * 1.6f, r * 1.6f))
            // tail (with in-between points, so a fast swipe stays one smooth stream)
            val tr = fluid.trail.toList()
            for (i in 1 until tr.size) {
                for (h in 0..1) {
                    val f = i - 0.5f * h
                    val p = tr[i] + (tr[i - 1] - tr[i]) * (0.5f * h)
                    val rr = r * (0.9f - f * 0.055f)
                    if (rr > 2f) drawCircle(orbBrush, radius = rr, center = p - layerPos - Offset(0f, lift))
                }
            }
            drawCircle(orbBrush, radius = r, center = c)
            val key = fluid.targetKey
            val t = key?.let { VoiceDrag.visual[it] }?.translate(-layerPos) ?: return
            if (near <= 0.01f) return
            val tc = t.center
            val half = minOf(t.width, t.height) / 2f
            val toT = tc - c
            val dist = toT.getDistance().coerceAtLeast(1f)
            val dir = toT / dist
            val perp = Offset(-dir.y, dir.x)
            val gap = (dist - r - half).coerceAtLeast(0f)
            val tipR = r * 0.24f
            val grow = smooth(near * 1.15f) * (1f - over)
            val n = 20
            // neck from the drop: its own blue, turning lighter toward the middle
            val reachA = gap * 0.64f * grow
            for (j in 1..n) {
                val q = j / n.toFloat()
                val wave = sin(fluid.time * 5f - j * 0.65f) * 4f * density * near * (1f - q * 0.4f)
                val p = c + dir * (r * 0.55f + reachA * q) + perp * wave
                val rr = (r * 0.78f + (tipR - r * 0.78f) * q) * (0.55f + 0.45f * near)
                drawCircle(col(0.5f * q), radius = rr, center = p)
            }
            // neck from the button: white like the button, turning blue toward the middle — the two
            // meet half-way in the same colour, so the bridge is one smooth gradient
            val reachB = gap * 0.64f * grow
            val root = tc - dir * (half * 0.82f)
            for (j in 0..n) {
                val q = j / n.toFloat()
                val wave = sin(fluid.time * 5f + j * 0.65f) * 3.4f * density * near * q
                val p = root - dir * (reachB * q) + perp * wave
                val rr = (half * 0.62f + (tipR - half * 0.62f) * q) * smooth(near * 1.3f)
                drawCircle(col(1f - 0.5f * q), radius = rr, center = p)
            }
            // travelling waves on the side of the drop that faces the button
            val base = kotlin.math.atan2(dir.y, dir.x)
            for (i in -4..4) {
                val a = base + i * 0.3f
                val fall = cos(i * 0.3f).coerceAtLeast(0f)
                val crest = 0.5f + 0.5f * sin(fluid.time * 6.5f - i * 1.05f)
                val rise = r * (0.88f + 0.48f * near * fall * (0.5f + 0.5f * crest)) * (1f - over)
                drawCircle(col(0.12f * fall * near), radius = r * 0.3f * (0.4f + 0.6f * near) * fall, center = c + Offset(cos(a), sin(a)) * rise)
            }
            // flowing over the button when hovering
            if (over > 0.01f) drawCircle(col(0.25f), radius = half * 0.75f * over, center = tc)
        }

        // 2a) shadow of the liquid
        Canvas(Modifier.fillMaxSize().graphicsLayer { alpha = sv0.coerceIn(0f, 1f); renderEffect = softShadow; translationY = 3f * density }) {
            if (VoiceDrag.frame < 0L || goo == null) return@Canvas
            liquid(shadow = true)
        }
        // 2b) the liquid
        Canvas(Modifier.fillMaxSize().graphicsLayer { alpha = sv0.coerceIn(0f, 1f); renderEffect = goo }) {
            if (VoiceDrag.frame < 0L) return@Canvas
            if (goo != null) liquid(shadow = false) else {
                // older phones: metaball neck without the blur effect
                val (c, r, _) = geo()
                val over = hoverAnim.value
                val brush = Brush.linearGradient(listOf(hero, heroEnd), start = c - Offset(r, r), end = c + Offset(r, r))
                drawCircle(brush, radius = r, center = c)
                val t = fluid.targetKey?.let { VoiceDrag.visual[it] }?.translate(-layerPos)
                if (t != null && fluid.near > 0.15f) {
                    val half = minOf(t.width, t.height) / 2f
                    val dir = (t.center - c) / (t.center - c).getDistance().coerceAtLeast(1f)
                    val r2 = half * (0.3f + 0.45f * over)
                    gooBridge(c, r, t.center - dir * (half * (1f - over)), r2, 0.45f)?.let { drawPath(it, brush, alpha = fluid.near) }
                    if (over > 0.01f) drawCircle(brush, radius = r2, center = t.center)
                }
            }
        }

        // 3) gloss + icon
        Canvas(Modifier.fillMaxSize().graphicsLayer { alpha = sv0.coerceIn(0f, 1f) }) {
            if (VoiceDrag.frame < 0L) return@Canvas
            val (c, r, _) = geo()
            val over = hoverAnim.value
            drawCircle(Brush.radialGradient(listOf(Color.White.copy(alpha = 0.32f), Color.Transparent), center = c + Offset(-r * 0.34f, -r * 0.4f), radius = r * 0.72f), radius = r, center = c)
            val icon = when (hoverMode) { VoiceMode.NOTE -> iconNote; VoiceMode.EXPENSE -> iconAdd; else -> iconMic }
            val isz = 26.dp.toPx() * (1f + 0.08f * over)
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
