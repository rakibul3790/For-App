package com.rakib.ledgerly

import androidx.activity.compose.BackHandler
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.Orientation
import androidx.compose.foundation.gestures.draggable
import androidx.compose.foundation.gestures.rememberDraggableState
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ColumnScope
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.nestedscroll.NestedScrollConnection
import androidx.compose.ui.input.nestedscroll.NestedScrollSource
import androidx.compose.ui.input.nestedscroll.nestedScroll
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.Velocity
import androidx.compose.ui.unit.dp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import kotlinx.coroutines.launch
import kotlin.math.abs
import kotlin.math.roundToInt

/** Lets content close its sheet with the same slide-down animation. */
class SheetControl(val close: () -> Unit)

/**
 * Bottom sheet that opens at three quarters of the screen. Drag (or scroll) up and it fills the
 * whole screen: corners become square and the grab handle fades away. Drag down from the top to
 * bring it back to three quarters, or further to close it.
 */
@Composable
fun AppSheet(onDismiss: () -> Unit, content: @Composable ColumnScope.(SheetControl) -> Unit) {
    Dialog(
        onDismissRequest = onDismiss,
        properties = DialogProperties(usePlatformDefaultWidth = false, decorFitsSystemWindows = false),
    ) {
        // we draw our own scrim, so turn off the dialog window's dimming
        val dialogWindow = (androidx.compose.ui.platform.LocalView.current.parent as? androidx.compose.ui.window.DialogWindowProvider)?.window
        androidx.compose.runtime.SideEffect { dialogWindow?.setDimAmount(0f) }
        BoxWithConstraints(Modifier.fillMaxSize()) {
            val density = LocalDensity.current
            val h = with(density) { maxHeight.toPx() }
            val full = 0f
            val partial = h * 0.25f                 // sheet top at 25% => 75% of the screen visible
            val hidden = h
            val offset = remember { Animatable(hidden) }
            val scope = rememberCoroutineScope()
            val statusTop = WindowInsets.statusBars.getTop(density).toFloat()

            fun close() { scope.launch { offset.animateTo(hidden, tween(220)); onDismiss() } }

            fun settle(velocity: Float) {
                scope.launch {
                    val v = velocity
                    val y = offset.value
                    val target = when {
                        v > 1800f -> if (y < partial - 10f) partial else hidden
                        v < -1800f -> full
                        y > partial + (hidden - partial) * 0.30f -> hidden
                        abs(y - full) < abs(y - partial) -> full
                        else -> partial
                    }
                    offset.animateTo(target, spring(dampingRatio = 0.85f, stiffness = 420f), initialVelocity = v)
                    if (target == hidden) onDismiss()
                }
            }

            LaunchedEffect(Unit) { offset.animateTo(partial, spring(dampingRatio = 0.85f, stiffness = 380f)) }
            BackHandler { close() }

            val connection = remember {
                object : NestedScrollConnection {
                    override fun onPreScroll(available: Offset, source: NestedScrollSource): Offset {
                        // finger moving up: first grow the sheet to full screen, then let the list scroll
                        if (available.y < 0 && offset.value > full) {
                            val next = (offset.value + available.y).coerceAtLeast(full)
                            val used = next - offset.value
                            scope.launch { offset.snapTo(next) }
                            return Offset(0f, used)
                        }
                        return Offset.Zero
                    }

                    override fun onPostScroll(consumed: Offset, available: Offset, source: NestedScrollSource): Offset {
                        // list is at its top and the finger keeps moving down: move the sheet down
                        if (available.y > 0 && source == NestedScrollSource.UserInput) {
                            val next = (offset.value + available.y).coerceAtMost(hidden)
                            scope.launch { offset.snapTo(next) }
                            return Offset(0f, available.y)
                        }
                        return Offset.Zero
                    }

                    override suspend fun onPreFling(available: Velocity): Velocity {
                        val y = offset.value
                        if (y > full + 0.5f && y != partial) { settle(available.y); return available }
                        return Velocity.Zero
                    }

                    override suspend fun onPostFling(consumed: Velocity, available: Velocity): Velocity {
                        val y = offset.value
                        if (y != full && y != partial) settle(available.y)
                        return Velocity.Zero
                    }
                }
            }

            val y = offset.value
            val visible = (1f - y / hidden).coerceIn(0f, 1f)
            val fullness = (1f - y / partial).coerceIn(0f, 1f)     // 0 at three quarters, 1 at full screen
            val corner = (28f * (1f - fullness)).dp

            // scrim
            Box(
                Modifier.fillMaxSize().background(Color.Black.copy(alpha = 0.45f * visible))
                    .clickable(interactionSource = remember { MutableInteractionSource() }, indication = null) { close() },
            )
            Column(
                Modifier
                    .offset { IntOffset(0, offset.value.roundToInt()) }
                    .fillMaxWidth()
                    .height(maxHeight)
                    .clip(RoundedCornerShape(topStart = corner, topEnd = corner))
                    .background(P.bg)
                    .nestedScroll(connection),
            ) {
                // grab area: drag handle that fades out at full screen; also pads under the status bar
                Box(
                    Modifier
                        .fillMaxWidth()
                        .draggable(
                            orientation = Orientation.Vertical,
                            state = rememberDraggableState { d -> scope.launch { offset.snapTo((offset.value + d).coerceIn(full, hidden)) } },
                            onDragStopped = { v -> settle(v) },
                        )
                        .padding(top = with(density) { (statusTop * fullness).toDp() }),
                    contentAlignment = Alignment.Center,
                ) {
                    Column(horizontalAlignment = Alignment.CenterHorizontally) {
                        Spacer(Modifier.height(10.dp))
                        Box(
                            Modifier.graphicsLayer { alpha = 1f - fullness }.size(width = 40.dp, height = 4.dp)
                                .clip(RoundedCornerShape(2.dp)).background(P.faint),
                        )
                        Spacer(Modifier.height(12.dp))
                    }
                }
                content(SheetControl { close() })
            }
        }
    }
}
