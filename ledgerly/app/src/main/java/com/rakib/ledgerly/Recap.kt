package com.rakib.ledgerly

import android.content.Context
import android.content.Intent
import android.graphics.Bitmap
import android.graphics.LinearGradient
import android.graphics.Paint
import android.graphics.RectF
import android.graphics.Shader
import androidx.compose.animation.core.*
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.ExperimentalFoundationApi
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.*
import androidx.compose.foundation.pager.HorizontalPager
import androidx.compose.foundation.pager.rememberPagerState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Pause
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.outlined.*
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.drawscope.rotate as drawRotate
import androidx.compose.animation.togetherWith
import androidx.compose.ui.draw.scale
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import kotlinx.coroutines.delay
import java.io.File
import java.time.DayOfWeek
import java.time.Instant
import java.time.LocalDate
import java.time.YearMonth
import java.time.ZoneId
import java.time.temporal.TemporalAdjusters
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.sin

/* ================================================================ the numbers of one period */

enum class RecapKind { WEEK, MONTH, YEAR }

class RecapData(
    val kind: RecapKind, val from: LocalDate, val to: LocalDate, val label: String,
    val list: List<Expense>, val total: Double, val prevTotal: Double, val income: Double,
    val cats: List<Pair<Category, Double>>, val biggest: Expense?,
    val buckets: List<Pair<String, Double>>, val busiest: Pair<LocalDate, Double>?,
    val daysLogged: Int, val streak: Int, val noSpend: Int, val days: Int,
    val wallets: List<Triple<String, Double, Double>>,    // name, in, out
) {
    val saved get() = income - total
    val change: Int? get() = if (prevTotal > 0) (((total - prevTotal) / prevTotal) * 100).toInt() else null
}

object Recaps {
    fun range(kind: RecapKind, anchor: LocalDate): Pair<LocalDate, LocalDate> = when (kind) {
        RecapKind.WEEK -> { val s = anchor.with(TemporalAdjusters.previousOrSame(DayOfWeek.SATURDAY)); s to s.plusDays(6) }
        RecapKind.MONTH -> YearMonth.from(anchor).let { it.atDay(1) to it.atEndOfMonth() }
        RecapKind.YEAR -> LocalDate.of(anchor.year, 1, 1) to LocalDate.of(anchor.year, 12, 31)
    }

    fun shift(kind: RecapKind, anchor: LocalDate, by: Long): LocalDate = when (kind) {
        RecapKind.WEEK -> anchor.plusWeeks(by)
        RecapKind.MONTH -> anchor.plusMonths(by)
        RecapKind.YEAR -> anchor.plusYears(by)
    }

    fun label(kind: RecapKind, from: LocalDate, to: LocalDate): String = when (kind) {
        RecapKind.WEEK -> dateShort(from) + " – " + dateShort(to)
        RecapKind.MONTH -> monthTitle(YearMonth.from(from))
        RecapKind.YEAR -> digits(from.year)
    }

    private fun day(t: Long) = Instant.ofEpochMilli(t).atZone(ZoneId.systemDefault()).toLocalDate()

    fun build(kind: RecapKind, anchor: LocalDate, today: LocalDate): RecapData {
        val (from, to) = range(kind, anchor)
        val (pf, pt) = range(kind, shift(kind, anchor, -1))
        val inRange = { d: LocalDate -> !d.isBefore(from) && !d.isAfter(to) }
        val list = Store.expenses.filter { inRange(it.date) }
        val prev = Store.expenses.filter { !it.date.isBefore(pf) && !it.date.isAfter(pt) }.sumOf { it.shown }
        val income = Money.incomes.filter { it.isIncome && inRange(it.date) }.sumOf { Money.incomeShown(it) }
        val byDay = list.groupBy { it.date }.mapValues { (_, v) -> v.sumOf { it.shown } }
        val buckets = when (kind) {
            RecapKind.WEEK -> (0..6).map { i -> val d = from.plusDays(i.toLong()); dayShort(d) to (byDay[d] ?: 0.0) }
            RecapKind.MONTH -> (1..YearMonth.from(from).lengthOfMonth()).map { i -> val d = from.withDayOfMonth(i); digits(i) to (byDay[d] ?: 0.0) }
            RecapKind.YEAR -> (1..12).map { m -> monthShort(m) to list.filter { it.date.monthValue == m }.sumOf { it.shown } }
        }
        val lastDay = if (to.isAfter(today)) today else to
        val days = if (lastDay.isBefore(from)) 0 else (java.time.temporal.ChronoUnit.DAYS.between(from, lastDay) + 1).toInt()
        val logged = list.map { it.date }.toSet()
        var best = 0; var run = 0
        var d = from
        while (!d.isAfter(lastDay)) { if (d in logged) { run++; best = maxOf(best, run) } else run = 0; d = d.plusDays(1) }
        val wallets = Money.wallets.map { w ->
            val rows = WalletStatement.rows(w.id).filter { inRange(day(it.time)) }
            Triple(Money.walletName(w.id), rows.filter { it.delta > 0 }.sumOf { it.delta }, rows.filter { it.delta < 0 }.sumOf { -it.delta })
        }.filter { it.second + it.third > 0 }.sortedByDescending { it.second + it.third }.take(4)
        return RecapData(
            kind, from, to, label(kind, from, to), list, list.sumOf { it.shown }, prev, income, list.byCategory(), list.maxByOrNull { it.shown },
            buckets, byDay.maxByOrNull { it.value }?.let { it.key to it.value }, logged.size, best, maxOf(0, days - logged.size), days, wallets,
        )
    }

    private fun dayShort(d: LocalDate): String = S.weekdayShort(d.dayOfWeek.value)

    /** The summary card as a picture, for sharing. */
    fun shareImage(ctx: Context, r: RecapData, c1: Color, c2: Color) {
        val w = 1080; val h = 1350
        val bmp = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888)
        val cv = android.graphics.Canvas(bmp)
        val bg = Paint().apply { shader = LinearGradient(0f, 0f, w.toFloat(), h.toFloat(), c1.toArgb(), c2.toArgb(), Shader.TileMode.CLAMP) }
        cv.drawRect(0f, 0f, w.toFloat(), h.toFloat(), bg)
        val white = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = android.graphics.Color.WHITE }
        val soft = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = android.graphics.Color.argb(200, 255, 255, 255) }
        val tile = Paint(Paint.ANTI_ALIAS_FLAG).apply { color = android.graphics.Color.argb(36, 255, 255, 255) }
        cv.drawCircle(w * 0.88f, h * 0.08f, 220f, tile); cv.drawCircle(w * 0.05f, h * 0.95f, 260f, tile)
        soft.textSize = 44f; cv.drawText("Ledgerly · " + S.recapTitle, 80f, 150f, soft)
        white.textSize = 84f; white.isFakeBoldText = true; cv.drawText(r.label, 80f, 260f, white)
        soft.textSize = 40f; cv.drawText(S.recapSpent, 80f, 380f, soft)
        white.textSize = 130f; cv.drawText(money(r.total), 80f, 520f, white)
        val cells = listOf(
            S.recapIncome to money(r.income), S.recapSaved to money(r.saved),
            S.recapTopCat to (r.cats.firstOrNull()?.let { S.categoryName(it.first) } ?: "—"), S.recapEntries to digits(r.list.size),
            S.recapStreak to S.daysCount(r.streak), S.recapNoSpend to S.daysCount(r.noSpend),
        )
        cells.forEachIndexed { i, (k, v) ->
            val col = i % 2; val row = i / 2
            val x = 80f + col * 470f; val y = 600f + row * 210f
            cv.drawRoundRect(RectF(x, y, x + 440f, y + 180f), 40f, 40f, tile)
            soft.textSize = 34f; cv.drawText(k, x + 36f, y + 66f, soft)
            white.textSize = 58f; cv.drawText(v.take(16), x + 36f, y + 140f, white)
        }
        val dir = File(ctx.cacheDir, "share").apply { mkdirs() }
        val f = File(dir, "ledgerly-recap.png")
        f.outputStream().use { bmp.compress(Bitmap.CompressFormat.PNG, 100, it) }
        val uri = androidx.core.content.FileProvider.getUriForFile(ctx, ctx.packageName + ".files", f)
        val send = Intent(Intent.ACTION_SEND).setType("image/png").putExtra(Intent.EXTRA_STREAM, uri).addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        AppLock.external = true
        ctx.startActivity(Intent.createChooser(send, S.shareRecap).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK))
    }
}

/* ================================================================ screen */

private val slideColors = listOf(
    Color(0xFF4C1D95) to Color(0xFF7C3AED),   // intro
    Color(0xFF0F2A5C) to Color(0xFF2F6FDE),   // total
    Color(0xFFB4410E) to Color(0xFFF59E0B),   // categories
    Color(0xFF0B5E63) to Color(0xFF14B8A6),   // biggest
    Color(0xFF14532D) to Color(0xFF22C55E),   // rhythm
    Color(0xFF9D174D) to Color(0xFFEC4899),   // income
    Color(0xFF1E3A8A) to Color(0xFF60A5FA),   // wallets
    Color(0xFF92400E) to Color(0xFFFBBF24),   // habits
    Color(0xFF111827) to Color(0xFF374151),   // summary
)
private const val SLIDES = 9
private const val SLIDE_MS = 5200

@OptIn(ExperimentalFoundationApi::class)
@Composable
fun RecapScreen(today: LocalDate, a: Actions) {
    var kind by remember { mutableStateOf(RecapKind.MONTH) }
    var anchor by remember { mutableStateOf(today) }
    var playing by remember { mutableStateOf(false) }
    val r = remember(kind, anchor, Store.expenses.size, Money.incomes.size) { Recaps.build(kind, anchor, today) }
    val pager = rememberPagerState { SLIDES }
    LaunchedEffect(kind, anchor) { pager.scrollToPage(0) }
    Column(Modifier.fillMaxSize()) {
        SubTopBar(S.recapTitle, a.back)
        Column(Modifier.padding(horizontal = 16.dp)) {
            Segmented(listOf(S.recapWeek, S.recapMonth, S.recapYear), kind.ordinal) { kind = RecapKind.entries[it]; anchor = today }
            Spacer(Modifier.height(8.dp))
            val (nf, _) = Recaps.range(kind, Recaps.shift(kind, anchor, 1))
            PeriodSwitcher(r.label, true, !nf.isAfter(today), { anchor = Recaps.shift(kind, anchor, -1) }, { anchor = Recaps.shift(kind, anchor, 1) })
        }
        if (r.list.isEmpty() && r.income <= 0) {
            Box(Modifier.weight(1f).fillMaxWidth(), contentAlignment = Alignment.Center) {
                Column(horizontalAlignment = Alignment.CenterHorizontally, modifier = Modifier.padding(32.dp)) {
                    Icon(Icons.Outlined.AutoAwesome, null, tint = P.faint, modifier = Modifier.size(42.dp))
                    Spacer(Modifier.height(10.dp))
                    Text(S.recapEmpty, style = MaterialTheme.typography.bodyMedium, color = P.muted, textAlign = TextAlign.Center)
                }
            }
            return@Column
        }
        HorizontalPager(pager, Modifier.weight(1f), contentPadding = PaddingValues(horizontal = 28.dp, vertical = 8.dp), pageSpacing = 14.dp) { page ->
            val k = (1f - abs(pager.currentPage - page + pager.currentPageOffsetFraction)).coerceIn(0f, 1f)
            Box(Modifier.fillMaxSize().graphicsLayer { scaleX = 0.9f + 0.1f * k; scaleY = 0.9f + 0.1f * k; alpha = 0.55f + 0.45f * k }) {
                RecapSlide(page, r, pager.currentPage == page && !playing, Modifier.fillMaxSize().clip(RoundedCornerShape(30.dp)))
            }
        }
        Row(Modifier.fillMaxWidth().padding(vertical = 6.dp), horizontalArrangement = Arrangement.Center) {
            repeat(SLIDES) { i -> Box(Modifier.padding(3.dp).height(6.dp).width(if (i == pager.currentPage) 18.dp else 6.dp).clip(RoundedCornerShape(3.dp)).background(if (i == pager.currentPage) P.accent else P.line)) }
        }
        Box(Modifier.padding(start = 16.dp, end = 16.dp, bottom = 16.dp)) {
            Row(
                Modifier.fillMaxWidth().height(54.dp).clip(RoundedCornerShape(18.dp)).background(Brush.horizontalGradient(listOf(Color(0xFF7C3AED), Color(0xFFEC4899)))).clickable { playing = true },
                verticalAlignment = Alignment.CenterVertically, horizontalArrangement = Arrangement.Center,
            ) {
                Icon(Icons.Filled.PlayArrow, null, tint = Color.White, modifier = Modifier.size(26.dp))
                Spacer(Modifier.width(8.dp))
                Text(S.recapPlay, style = MaterialTheme.typography.titleSmall, color = Color.White, fontWeight = FontWeight.Bold)
            }
        }
    }
    if (playing) RecapPlayer(r) { playing = false }
}

/** Full-screen, plays itself like a story: progress bars on top, tap right/left to skip, hold to pause. */
@Composable
private fun RecapPlayer(r: RecapData, onClose: () -> Unit) {
    val ctx = LocalContext.current
    var index by remember { mutableIntStateOf(0) }
    var paused by remember { mutableStateOf(false) }
    val prog = remember { Animatable(0f) }
    // each slide fills its bar in small steps, so holding a finger pauses it at once
    LaunchedEffect(index) {
        prog.snapTo(0f)
        while (prog.value < 1f) {
            if (paused) { delay(60); continue }
            prog.animateTo(minOf(1f, prog.value + 0.02f), tween(SLIDE_MS / 50, easing = LinearEasing))
        }
        if (index < SLIDES - 1) index++
    }
    Dialog(onDismissRequest = onClose, properties = DialogProperties(usePlatformDefaultWidth = false, decorFitsSystemWindows = false)) {
        Box(Modifier.fillMaxSize().background(Color.Black)) {
            androidx.compose.animation.AnimatedContent(index, label = "slide", transitionSpec = {
                (androidx.compose.animation.fadeIn(tween(380)) + androidx.compose.animation.scaleIn(tween(380), initialScale = 0.96f)) togetherWith androidx.compose.animation.fadeOut(tween(260))
            }) { i -> RecapSlide(i, r, true, Modifier.fillMaxSize(), big = true) }
            // tap: left third back, rest forward; hold: pause
            Box(Modifier.fillMaxSize().pointerInput(Unit) {
                detectTapGestures(
                    onPress = { paused = true; tryAwaitRelease(); paused = false },
                    onTap = { o ->
                        if (o.x < size.width / 3f) { if (index > 0) index-- } else { if (index < SLIDES - 1) index++ else onClose() }
                    },
                )
            })
            Column(Modifier.fillMaxWidth().statusBarsPadding().padding(horizontal = 12.dp, vertical = 10.dp)) {
                Row(horizontalArrangement = Arrangement.spacedBy(4.dp)) {
                    repeat(SLIDES) { i ->
                        Box(Modifier.weight(1f).height(3.dp).clip(RoundedCornerShape(2.dp)).background(Color.White.copy(alpha = 0.3f))) {
                            val f = when { i < index -> 1f; i == index -> prog.value; else -> 0f }
                            Box(Modifier.fillMaxWidth(f).height(3.dp).background(Color.White))
                        }
                    }
                }
                Row(Modifier.fillMaxWidth().padding(top = 10.dp), verticalAlignment = Alignment.CenterVertically) {
                    Text("Ledgerly · " + r.label, style = MaterialTheme.typography.labelLarge, color = Color.White, modifier = Modifier.weight(1f))
                    if (paused) Icon(Icons.Filled.Pause, null, tint = Color.White, modifier = Modifier.size(20.dp))
                    Spacer(Modifier.width(10.dp))
                    if (index == SLIDES - 1) Box(Modifier.size(36.dp).clip(CircleShape).background(Color.White.copy(alpha = 0.2f)).clickable {
                        runCatching { Recaps.shareImage(ctx, r, slideColors.last().first, Color(0xFF4C1D95)) }
                    }, contentAlignment = Alignment.Center) { Icon(Icons.Outlined.Share, null, tint = Color.White, modifier = Modifier.size(18.dp)) }
                    Spacer(Modifier.width(8.dp))
                    Box(Modifier.size(36.dp).clip(CircleShape).background(Color.White.copy(alpha = 0.2f)).clickable { onClose() }, contentAlignment = Alignment.Center) {
                        Icon(Icons.Outlined.Close, null, tint = Color.White, modifier = Modifier.size(18.dp))
                    }
                }
            }
        }
    }
}

/* ================================================================ slides */

/** Runs 0 → 1 each time the slide becomes active. */
@Composable
private fun reveal(active: Boolean, ms: Int = 1400): Float {
    val p = remember { Animatable(0f) }
    LaunchedEffect(active) { if (active) { p.snapTo(0f); p.animateTo(1f, tween(ms, easing = FastOutSlowInEasing)) } }
    return p.value
}

/** 0..1 for item [i] of a staggered list. */
private fun stagger(p: Float, i: Int, n: Int): Float = ((p * (n + 2) - i) / 2f).coerceIn(0f, 1f)

@Composable
fun RecapSlide(page: Int, r: RecapData, active: Boolean, modifier: Modifier, big: Boolean = false) {
    val (c1, c2) = slideColors[page]
    val inf = rememberInfiniteTransition(label = "bg")
    val drift by inf.animateFloat(0f, 1f, infiniteRepeatable(tween(9000, easing = LinearEasing)), label = "d")
    val p = reveal(active)
    Box(modifier.background(Brush.linearGradient(listOf(c1, c2)))) {
        // soft moving shapes, a different pattern per slide
        Canvas(Modifier.fillMaxSize()) {
            val t = drift * 2f * Math.PI.toFloat()
            when (page % 3) {
                0 -> { drawCircle(Color.White.copy(alpha = 0.08f), size.width * 0.45f, Offset(size.width * (0.85f + 0.05f * sin(t)), size.height * 0.12f))
                       drawCircle(Color.White.copy(alpha = 0.06f), size.width * 0.55f, Offset(size.width * 0.1f, size.height * (0.92f + 0.03f * cos(t)))) }
                1 -> for (i in 0..5) drawCircle(Color.White.copy(alpha = 0.05f + 0.01f * i), size.width * (0.08f + 0.03f * i),
                        Offset(size.width * ((i * 0.19f + drift * 0.3f) % 1f), size.height * (0.15f + 0.13f * i)))
                else -> { drawRotate(t * 8f, Offset(size.width * 0.9f, 0f)) { drawRoundRect(Color.White.copy(alpha = 0.07f), Offset(size.width * 0.55f, -size.height * 0.05f), Size(size.width * 0.7f, size.width * 0.7f), CornerRadius(size.width * 0.18f)) }
                          drawCircle(Color.White.copy(alpha = 0.06f), size.width * 0.35f, Offset(size.width * 0.05f, size.height * 0.85f)) }
            }
        }
        val pad = if (big) 30.dp else 22.dp
        Column(Modifier.fillMaxSize().padding(start = pad, end = pad, top = if (big) 96.dp else pad, bottom = pad), verticalArrangement = Arrangement.Center) {
            when (page) {
                0 -> IntroSlide(r, p)
                1 -> TotalSlide(r, p)
                2 -> CategorySlide(r, p)
                3 -> BiggestSlide(r, p)
                4 -> RhythmSlide(r, p)
                5 -> IncomeSlide(r, p)
                6 -> WalletSlide(r, p)
                7 -> HabitSlide(r, p)
                else -> SummarySlide(r, p)
            }
        }
    }
}


@Composable private fun Kicker(t: String, p: Float) = Text(t.uppercase(), style = MaterialTheme.typography.labelLarge, color = Color.White.copy(alpha = 0.75f), letterSpacing = 1.5.sp,
    modifier = Modifier.alpha(stagger(p, 0, 4)).graphicsLayer { translationY = (1f - stagger(p, 0, 4)) * 30f })
@Composable private fun Title(t: String, p: Float, i: Int = 1) = Text(t, style = MaterialTheme.typography.headlineMedium, color = Color.White, fontWeight = FontWeight.Bold,
    modifier = Modifier.alpha(stagger(p, i, 4)).graphicsLayer { translationY = (1f - stagger(p, i, 4)) * 40f })
@Composable private fun Big(t: String, p: Float, i: Int = 2) = Text(t, style = MaterialTheme.typography.displaySmall.copy(fontSize = 46.sp), color = Color.White, fontWeight = FontWeight.Black,
    maxLines = 1, overflow = TextOverflow.Ellipsis, modifier = Modifier.alpha(stagger(p, i, 4)).scale(0.8f + 0.2f * stagger(p, i, 4)))
@Composable private fun Line(t: String, p: Float, i: Int = 3) = Text(t, style = MaterialTheme.typography.bodyLarge, color = Color.White.copy(alpha = 0.88f),
    modifier = Modifier.alpha(stagger(p, i, 4)).padding(top = 6.dp))

@Composable
private fun IntroSlide(r: RecapData, p: Float) {
    val title = when (r.kind) { RecapKind.WEEK -> S.recapYourWeek; RecapKind.MONTH -> S.recapYourMonth; RecapKind.YEAR -> S.recapYourYear }
    Kicker("Ledgerly · " + S.recapTitle, p)
    Spacer(Modifier.height(10.dp))
    Title(title, p)
    Text(r.label, style = MaterialTheme.typography.titleLarge, color = Color.White.copy(alpha = 0.85f), modifier = Modifier.alpha(stagger(p, 2, 4)))
    Spacer(Modifier.height(28.dp))
    Big(digits((r.list.size * p).toInt()), p, 3)
    Line(S.recapIntroLine(r.daysLogged, r.days), p, 4)
}

@Composable
private fun TotalSlide(r: RecapData, p: Float) {
    Kicker(S.recapSpent, p)
    Spacer(Modifier.height(10.dp))
    Big(money(r.total * p), p, 1)
    r.change?.let { ch ->
        val up = ch > 0
        Row(Modifier.padding(top = 10.dp).alpha(stagger(p, 2, 4)).clip(RoundedCornerShape(14.dp)).background(Color.White.copy(alpha = 0.16f)).padding(horizontal = 12.dp, vertical = 6.dp), verticalAlignment = Alignment.CenterVertically) {
            Icon(if (up) Icons.Outlined.TrendingUp else Icons.Outlined.TrendingDown, null, tint = Color.White, modifier = Modifier.size(18.dp))
            Spacer(Modifier.width(6.dp))
            Text(S.recapVsPrev((if (up) "+" else "") + digits(ch) + "%"), style = MaterialTheme.typography.labelLarge, color = Color.White)
        }
    }
    Line(S.recapPerDay(money(if (r.days > 0) r.total / r.days else 0.0)), p, 3)
    Spacer(Modifier.height(26.dp))
    // the spending line draws itself
    val vals = r.buckets.map { it.second }
    val max = (vals.maxOrNull() ?: 0.0).coerceAtLeast(1.0)
    Canvas(Modifier.fillMaxWidth().height(110.dp)) {
        if (vals.size < 2) return@Canvas
        val step = size.width / (vals.size - 1)
        val path = Path()
        vals.forEachIndexed { i, v -> val x = i * step; val y = size.height - (v / max).toFloat() * size.height * 0.9f; if (i == 0) path.moveTo(x, y) else path.lineTo(x, y) }
        val measure = androidx.compose.ui.graphics.PathMeasure().apply { setPath(path, false) }
        val part = Path(); measure.getSegment(0f, measure.length * stagger(p, 2, 3), part, true)
        drawPath(part, Color.White, style = Stroke(width = 4.dp.toPx(), cap = StrokeCap.Round))
    }
}

@Composable
private fun CategorySlide(r: RecapData, p: Float) {
    Kicker(S.recapWhere, p)
    Spacer(Modifier.height(8.dp))
    Title(r.cats.firstOrNull()?.let { S.categoryName(it.first) } ?: "—", p)
    Spacer(Modifier.height(20.dp))
    val top = r.cats.take(5)
    val max = top.maxOfOrNull { it.second } ?: 1.0
    top.forEachIndexed { i, (c, v) ->
        val k = stagger(p, i + 1, top.size + 1)
        Row(Modifier.fillMaxWidth().padding(vertical = 6.dp).alpha(k), verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.size(36.dp).clip(RoundedCornerShape(11.dp)).background(Color.White.copy(alpha = 0.18f)), contentAlignment = Alignment.Center) { Icon(c.icon(), null, tint = Color.White, modifier = Modifier.size(19.dp)) }
            Spacer(Modifier.width(10.dp))
            Column(Modifier.weight(1f)) {
                Row { Text(S.categoryName(c), style = MaterialTheme.typography.labelLarge, color = Color.White, modifier = Modifier.weight(1f), maxLines = 1); Text(digits(((v / maxOf(r.total, 1.0)) * 100).toInt()) + "%", style = MaterialTheme.typography.labelLarge, color = Color.White.copy(alpha = 0.85f)) }
                Spacer(Modifier.height(4.dp))
                Box(Modifier.fillMaxWidth().height(8.dp).clip(RoundedCornerShape(4.dp)).background(Color.White.copy(alpha = 0.18f))) {
                    Box(Modifier.fillMaxWidth(((v / max) * k).toFloat().coerceIn(0f, 1f)).height(8.dp).clip(RoundedCornerShape(4.dp)).background(Color.White))
                }
            }
        }
    }
}

@Composable
private fun BiggestSlide(r: RecapData, p: Float) {
    Kicker(S.recapBiggest, p)
    Spacer(Modifier.height(18.dp))
    val e = r.biggest ?: run { Title("—", p); return }
    val k = stagger(p, 1, 3)
    // a receipt that slides up
    Column(
        Modifier.fillMaxWidth().graphicsLayer { translationY = (1f - k) * 220f; rotationZ = (1f - k) * -6f }.alpha(k)
            .clip(RoundedCornerShape(24.dp)).background(Color.White).padding(20.dp),
    ) {
        val c = Category.of(e.category)
        Row(verticalAlignment = Alignment.CenterVertically) {
            Box(Modifier.size(44.dp).clip(RoundedCornerShape(14.dp)).background(c.color().copy(alpha = 0.15f)), contentAlignment = Alignment.Center) { Icon(c.icon(), null, tint = c.color(), modifier = Modifier.size(24.dp)) }
            Spacer(Modifier.width(12.dp))
            Column(Modifier.weight(1f)) {
                Text(e.item.ifBlank { S.categoryName(c) }, style = MaterialTheme.typography.titleMedium, color = Color(0xFF111827), fontWeight = FontWeight.Bold, maxLines = 1, overflow = TextOverflow.Ellipsis)
                Text(dateFull(e.date), style = MaterialTheme.typography.labelMedium, color = Color(0xFF6B7280))
            }
        }
        Spacer(Modifier.height(16.dp))
        Box(Modifier.fillMaxWidth().height(1.dp).background(Color(0xFFE5E7EB)))
        Spacer(Modifier.height(14.dp))
        Text(money(e.shown), style = MaterialTheme.typography.headlineMedium, color = Color(0xFF111827), fontWeight = FontWeight.Black)
        Text(S.recapBiggestShare(digits(((e.shown / maxOf(r.total, 1.0)) * 100).toInt())), style = MaterialTheme.typography.labelMedium, color = Color(0xFF6B7280))
    }
    r.busiest?.let { (d, v) -> Line(S.recapBusiest(dateFull(d), money(v)), p, 3) }
}

@Composable
private fun RhythmSlide(r: RecapData, p: Float) {
    Kicker(S.recapRhythm, p)
    Spacer(Modifier.height(8.dp))
    Title(r.busiest?.let { S.recapBusiestShort(if (r.kind == RecapKind.YEAR) monthName(it.first.monthValue) else dateShort(it.first)) } ?: "—", p)
    Spacer(Modifier.height(22.dp))
    val max = (r.buckets.maxOfOrNull { it.second } ?: 0.0).coerceAtLeast(1.0)
    if (r.kind == RecapKind.MONTH) {
        // calendar heat map: each day a square, darker = more spent
        val first = r.from.dayOfWeek.value % 7
        val cells = List(first) { null } + r.buckets.map { it.second }
        cells.chunked(7).forEachIndexed { row, week ->
            Row(Modifier.fillMaxWidth().padding(vertical = 3.dp), horizontalArrangement = Arrangement.spacedBy(6.dp)) {
                for (i in 0 until 7) {
                    val v = week.getOrNull(i)
                    val k = stagger(p, row * 7 + i, cells.size)
                    Box(Modifier.weight(1f).aspectRatio(1f).scale(k).clip(RoundedCornerShape(8.dp))
                        .background(if (v == null) Color.Transparent else Color.White.copy(alpha = 0.12f + 0.78f * (v / max).toFloat())))
                }
            }
        }
    } else {
        Row(Modifier.fillMaxWidth().height(170.dp), horizontalArrangement = Arrangement.spacedBy(6.dp), verticalAlignment = Alignment.Bottom) {
            r.buckets.forEachIndexed { i, (lab, v) ->
                val k = stagger(p, i, r.buckets.size)
                Column(Modifier.weight(1f).fillMaxHeight(), verticalArrangement = Arrangement.Bottom, horizontalAlignment = Alignment.CenterHorizontally) {
                    Box(Modifier.fillMaxWidth().fillMaxHeight((0.04f + 0.86f * (v / max).toFloat()) * k).clip(RoundedCornerShape(topStart = 8.dp, topEnd = 8.dp))
                        .background(if (v == max) Color.White else Color.White.copy(alpha = 0.45f)))
                    Text(lab.take(3), style = MaterialTheme.typography.labelSmall, color = Color.White.copy(alpha = 0.8f), maxLines = 1, modifier = Modifier.padding(top = 4.dp))
                }
            }
        }
    }
}

@Composable
private fun IncomeSlide(r: RecapData, p: Float) {
    Kicker(S.recapMoneyInOut, p)
    Spacer(Modifier.height(8.dp))
    Title(if (r.saved >= 0) S.recapSavedLine(money(r.saved * p)) else S.recapOverLine(money(-r.saved * p)), p)
    Spacer(Modifier.height(24.dp))
    val max = maxOf(r.income, r.total, 1.0)
    Row(Modifier.fillMaxWidth().height(180.dp), horizontalArrangement = Arrangement.spacedBy(28.dp), verticalAlignment = Alignment.Bottom) {
        listOf(Triple(S.recapIncome, r.income, Color.White), Triple(S.recapSpent, r.total, Color.White.copy(alpha = 0.5f))).forEachIndexed { i, (lab, v, col) ->
            val k = stagger(p, i + 1, 3)
            Column(Modifier.weight(1f).fillMaxHeight(), verticalArrangement = Arrangement.Bottom, horizontalAlignment = Alignment.CenterHorizontally) {
                Text(money(v * k), style = MaterialTheme.typography.titleSmall, color = Color.White, fontWeight = FontWeight.Bold, maxLines = 1)
                Spacer(Modifier.height(6.dp))
                Box(Modifier.fillMaxWidth().fillMaxHeight((0.05f + 0.75f * (v / max).toFloat()) * k).clip(RoundedCornerShape(16.dp)).background(col))
                Text(lab, style = MaterialTheme.typography.labelLarge, color = Color.White.copy(alpha = 0.85f), modifier = Modifier.padding(top = 6.dp))
            }
        }
    }
    if (r.income > 0) Line(S.recapRate(digits(((r.saved / r.income) * 100).toInt())), p, 3)
}

@Composable
private fun WalletSlide(r: RecapData, p: Float) {
    Kicker(S.recapWallets, p)
    Spacer(Modifier.height(8.dp))
    Title(r.wallets.firstOrNull()?.first ?: "—", p)
    Spacer(Modifier.height(18.dp))
    if (r.wallets.isEmpty()) Line(S.recapNoWallets, p, 2)
    r.wallets.forEachIndexed { i, (name, inn, out) ->
        val k = stagger(p, i + 1, r.wallets.size + 1)
        Row(
            Modifier.fillMaxWidth().padding(vertical = 5.dp).graphicsLayer { translationX = (1f - k) * 300f }.alpha(k)
                .clip(RoundedCornerShape(18.dp)).background(Color.White.copy(alpha = 0.15f)).padding(14.dp),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            Box(Modifier.size(36.dp).clip(CircleShape).background(Color.White.copy(alpha = 0.22f)), contentAlignment = Alignment.Center) { Icon(Icons.Outlined.AccountBalanceWallet, null, tint = Color.White, modifier = Modifier.size(18.dp)) }
            Spacer(Modifier.width(12.dp))
            Text(name, style = MaterialTheme.typography.titleSmall, color = Color.White, fontWeight = FontWeight.SemiBold, modifier = Modifier.weight(1f), maxLines = 1)
            Column(horizontalAlignment = Alignment.End) {
                Text("+" + money(inn), style = MaterialTheme.typography.labelLarge, color = Color.White)
                Text("−" + money(out), style = MaterialTheme.typography.labelLarge, color = Color.White.copy(alpha = 0.75f))
            }
        }
    }
}

@Composable
private fun HabitSlide(r: RecapData, p: Float) {
    Kicker(S.recapHabits, p)
    Spacer(Modifier.height(18.dp))
    val inf = rememberInfiniteTransition(label = "flame")
    val flick by inf.animateFloat(0.92f, 1.08f, infiniteRepeatable(tween(600), RepeatMode.Reverse), label = "f")
    Row(horizontalArrangement = Arrangement.spacedBy(12.dp), modifier = Modifier.fillMaxWidth().height(IntrinsicSize.Max)) {
        listOf(Triple(Icons.Outlined.LocalFireDepartment, S.recapStreak, r.streak), Triple(Icons.Outlined.Spa, S.recapNoSpend, r.noSpend)).forEachIndexed { i, (ic, lab, n) ->
            val k = stagger(p, i + 1, 3)
            Column(Modifier.weight(1f).fillMaxHeight().scale(0.85f + 0.15f * k).alpha(k).clip(RoundedCornerShape(24.dp)).background(Color.White.copy(alpha = 0.16f)).padding(18.dp)) {
                Icon(ic, null, tint = Color.White, modifier = Modifier.size(34.dp).scale(if (i == 0) flick else 1f))
                Spacer(Modifier.height(10.dp))
                Text(digits((n * k).toInt()), style = MaterialTheme.typography.displaySmall, color = Color.White, fontWeight = FontWeight.Black)
                Text(lab, style = MaterialTheme.typography.labelLarge, color = Color.White.copy(alpha = 0.85f))
            }
        }
    }
    Spacer(Modifier.height(16.dp))
    val earned = Badges.all().count { it.earned }
    Row(Modifier.alpha(stagger(p, 3, 4)).clip(RoundedCornerShape(16.dp)).background(Color.White.copy(alpha = 0.16f)).padding(horizontal = 14.dp, vertical = 10.dp), verticalAlignment = Alignment.CenterVertically) {
        Icon(Icons.Outlined.EmojiEvents, null, tint = Color.White, modifier = Modifier.size(20.dp))
        Spacer(Modifier.width(8.dp))
        Text(S.recapBadges(earned), style = MaterialTheme.typography.labelLarge, color = Color.White)
    }
}

@Composable
private fun SummarySlide(r: RecapData, p: Float) {
    Kicker(S.recapSummary, p)
    Spacer(Modifier.height(6.dp))
    Title(r.label, p)
    Spacer(Modifier.height(18.dp))
    val cells = listOf(
        Triple(Icons.Outlined.Payments, S.recapSpent, money(r.total)),
        Triple(Icons.Outlined.Savings, S.recapIncome, money(r.income)),
        Triple(Icons.Outlined.TrendingUp, S.recapSaved, money(r.saved)),
        Triple(Icons.Outlined.PieChart, S.recapTopCat, r.cats.firstOrNull()?.let { S.categoryName(it.first) } ?: "—"),
        Triple(Icons.Outlined.ReceiptLong, S.recapEntries, digits(r.list.size)),
        Triple(Icons.Outlined.LocalFireDepartment, S.recapStreak, S.daysCount(r.streak)),
    )
    cells.chunked(2).forEachIndexed { row, pair ->
        Row(horizontalArrangement = Arrangement.spacedBy(10.dp), modifier = Modifier.padding(bottom = 10.dp)) {
            pair.forEachIndexed { col, (ic, lab, v) ->
                val k = stagger(p, row * 2 + col + 1, cells.size + 1)
                Column(Modifier.weight(1f).height(92.dp).scale(0.9f + 0.1f * k).alpha(k).clip(RoundedCornerShape(20.dp)).background(Color.White.copy(alpha = 0.12f)).border(1.dp, Color.White.copy(alpha = 0.18f), RoundedCornerShape(20.dp)).padding(12.dp)) {
                    Icon(ic, null, tint = Color.White.copy(alpha = 0.85f), modifier = Modifier.size(18.dp))
                    Spacer(Modifier.weight(1f))
                    Text(v, style = MaterialTheme.typography.titleMedium, color = Color.White, fontWeight = FontWeight.Bold, maxLines = 1, overflow = TextOverflow.Ellipsis)
                    Text(lab, style = MaterialTheme.typography.labelSmall, color = Color.White.copy(alpha = 0.7f), maxLines = 1)
                }
            }
        }
    }
}
