package com.rakib.freelancerhisab.ui.components

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animate
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.RowScope
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.wrapContentHeight
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.LazyListScope
import androidx.compose.foundation.lazy.LazyListState
import androidx.compose.foundation.lazy.rememberLazyListState
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.composed
import androidx.compose.ui.draw.clipToBounds
import androidx.compose.ui.draw.drawWithContent
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.BlendMode
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.CompositingStrategy
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.nestedscroll.NestedScrollConnection
import androidx.compose.ui.input.nestedscroll.NestedScrollSource
import androidx.compose.ui.input.nestedscroll.nestedScroll
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.Velocity
import androidx.compose.ui.unit.dp
import com.rakib.freelancerhisab.ui.theme.hc
import kotlinx.coroutines.delay
import kotlin.math.min

/**
 * Screen with a large header that collapses while you scroll.
 * The top bar stays pinned; the header shrinks and fades into it, and list cards
 * dissolve as they slide up under the pinned edge instead of being cut off hard.
 */
@Composable
fun CollapsingScreen(
    title: String,
    bottomPadding: Dp,
    modifier: Modifier = Modifier,
    subtitle: String? = null,
    listState: LazyListState = rememberLazyListState(),
    navigation: (@Composable () -> Unit)? = null,
    actions: @Composable RowScope.() -> Unit = {},
    pinned: @Composable RowScope.(progress: Float) -> Unit = {},
    header: @Composable ColumnScope.(progress: Float) -> Unit = {},
    content: LazyListScope.() -> Unit
) {
    val c = hc
    val maxPx = remember { mutableFloatStateOf(0f) }
    val offset = remember { mutableFloatStateOf(0f) }
    val density = LocalDensity.current

    val connection = remember {
        object : NestedScrollConnection {
            override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset {
                val dy = available.y
                if (dy >= 0f) return Offset.Zero
                val new = (offset.floatValue - dy).coerceAtMost(maxPx.floatValue)
                val used = new - offset.floatValue
                offset.floatValue = new
                return Offset(0f, -used)
            }

            override fun onPostScroll(consumed: Offset, available: Offset, source: NestedScrollSource): Offset {
                val dy = available.y
                if (dy <= 0f) return Offset.Zero
                val new = (offset.floatValue - dy).coerceAtLeast(0f)
                val used = offset.floatValue - new
                offset.floatValue = new
                return Offset(0f, used)
            }

            override suspend fun onPostFling(consumed: Velocity, available: Velocity): Velocity {
                val o = offset.floatValue
                val m = maxPx.floatValue
                if (o > 0f && o < m) {
                    val target = if (o > m * 0.45f) m else 0f
                    animate(o, target, animationSpec = spring(stiffness = Spring.StiffnessMediumLow)) { v, _ -> offset.floatValue = v }
                }
                return Velocity.Zero
            }
        }
    }

    val progress = if (maxPx.floatValue > 0f) (offset.floatValue / maxPx.floatValue).coerceIn(0f, 1f) else 0f

    Column(modifier.fillMaxSize().nestedScroll(connection)) {
        // Pinned bar.
        Row(
            Modifier.fillMaxWidth().statusBarsPadding().height(58.dp).padding(horizontal = 14.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            if (navigation != null) { navigation(); Spacer(Modifier.width(4.dp)) }
            Text(
                title, style = MaterialTheme.typography.titleMedium, color = c.ink, maxLines = 1, overflow = TextOverflow.Ellipsis,
                modifier = Modifier.weight(1f).padding(start = if (navigation == null) 6.dp else 0.dp)
                    .graphicsLayer { alpha = ((progress - 0.45f) / 0.55f).coerceIn(0f, 1f) }
            )
            Row(
                Modifier.graphicsLayer { alpha = ((progress - 0.55f) / 0.45f).coerceIn(0f, 1f) },
                verticalAlignment = Alignment.CenterVertically
            ) { pinned(progress) }
            actions()
        }

        // Collapsing header: measured at its natural height, then shrunk by the scroll offset.
        val visible = (maxPx.floatValue - offset.floatValue).coerceAtLeast(0f)
        Box(
            Modifier.fillMaxWidth()
                .then(if (maxPx.floatValue > 0f) Modifier.height(with(density) { visible.toDp() }) else Modifier)
                .clipToBounds()
        ) {
            Column(
                Modifier.fillMaxWidth()
                    .wrapContentHeight(Alignment.Top, unbounded = true)
                    .onSizeChanged { maxPx.floatValue = it.height.toFloat() }
                    .graphicsLayer {
                        alpha = (1f - progress * 1.35f).coerceIn(0f, 1f)
                        translationY = -offset.floatValue * 0.35f
                        val s = 1f - progress * 0.06f
                        scaleX = s; scaleY = s
                        transformOrigin = androidx.compose.ui.graphics.TransformOrigin(0.5f, 0f)
                    }
                    .padding(horizontal = 20.dp)
            ) {
                Text(title, style = MaterialTheme.typography.headlineLarge, color = c.ink)
                if (subtitle != null) Text(subtitle, style = MaterialTheme.typography.bodyMedium, color = c.muted)
                header(progress)
                Spacer(Modifier.height(10.dp))
            }
        }

        val fade by animateDpAsState(if (listState.canScrollBackward || progress > 0.98f) 34.dp else 0.dp, label = "fade")
        LazyColumn(
            Modifier.weight(1f).fillMaxWidth().fadeTopEdge(fade),
            state = listState,
            contentPadding = PaddingValues(start = 18.dp, end = 18.dp, top = 6.dp, bottom = bottomPadding),
            verticalArrangement = Arrangement.spacedBy(12.dp),
            content = content
        )
    }
}

/** Content fades to transparent at the top edge (cards "disappear" under the pinned bar). */
fun Modifier.fadeTopEdge(height: Dp): Modifier = this
    .graphicsLayer { compositingStrategy = CompositingStrategy.Offscreen }
    .drawWithContent {
        drawContent()
        val h = height.toPx()
        if (h > 0f) {
            drawRect(
                Brush.verticalGradient(0f to Color.Transparent, 1f to Color.Black, startY = 0f, endY = h),
                size = androidx.compose.ui.geometry.Size(size.width, h),
                blendMode = BlendMode.DstIn
            )
        }
    }

/** Remembers which items already played their entrance, so scrolling back does not replay it. */
class EntranceState { val played = HashSet<Any>() }

@Composable
fun rememberEntrance(): EntranceState = remember { EntranceState() }

/** Staggered rise-and-fade entrance for list cards. */
fun Modifier.entrance(state: EntranceState, key: Any, index: Int): Modifier = composed {
    val first = remember { key !in state.played }
    val anim = remember { Animatable(if (first) 0f else 1f) }
    LaunchedEffect(Unit) {
        if (first) {
            state.played.add(key)
            delay(min(index, 8) * 55L)
            anim.animateTo(1f, spring(dampingRatio = 0.82f, stiffness = Spring.StiffnessLow))
        }
    }
    graphicsLayer {
        val v = anim.value
        alpha = v.coerceIn(0f, 1f)
        translationY = (1f - v) * 36.dp.toPx()
        val s = 0.96f + 0.04f * v
        scaleX = s; scaleY = s
    }
}
