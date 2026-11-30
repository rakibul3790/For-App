package com.rakib.freelancerhisab

import android.content.Context
import android.content.Intent
import android.os.Bundle
import androidx.activity.SystemBarStyle
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.animation.scaleOut
import androidx.compose.animation.slideInHorizontally
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.slideOutHorizontally
import androidx.compose.animation.slideOutVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.detectDragGesturesAfterLongPress
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.asPaddingValues
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.navigationBars
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Snackbar
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateMapOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.saveable.rememberSaveable
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Rect
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.fragment.app.FragmentActivity
import androidx.lifecycle.viewmodel.compose.viewModel
import com.rakib.freelancerhisab.data.HisabTransaction
import com.rakib.freelancerhisab.data.Prefs
import com.rakib.freelancerhisab.data.Wallet
import com.rakib.freelancerhisab.ledger.Gap
import com.rakib.freelancerhisab.scanner.ScannerViewModel
import com.rakib.freelancerhisab.security.LockGuard
import com.rakib.freelancerhisab.security.LockScreen
import com.rakib.freelancerhisab.security.LockType
import com.rakib.freelancerhisab.security.SecurityManager
import com.rakib.freelancerhisab.service.AutoDetectService
import com.rakib.freelancerhisab.ui.AddWalletDialog
import com.rakib.freelancerhisab.ui.GapSheet
import com.rakib.freelancerhisab.ui.HistoryScreen
import com.rakib.freelancerhisab.ui.HomeScreen
import com.rakib.freelancerhisab.ui.ImportStatementSheet
import com.rakib.freelancerhisab.ui.MainViewModel
import com.rakib.freelancerhisab.ui.RealBalanceSheet
import com.rakib.freelancerhisab.ui.ScannerScreen
import com.rakib.freelancerhisab.ui.SettingsScreen
import com.rakib.freelancerhisab.ui.TransactionSheet
import com.rakib.freelancerhisab.ui.WalletDetailScreen
import com.rakib.freelancerhisab.ui.WalletEditDialog
import com.rakib.freelancerhisab.ui.components.AppIcons
import com.rakib.freelancerhisab.ui.components.AppLogo
import com.rakib.freelancerhisab.ui.components.springClick
import com.rakib.freelancerhisab.ui.theme.HisabTheme
import com.rakib.freelancerhisab.ui.theme.hc
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlin.math.roundToInt
import android.graphics.Color as AColor

class MainActivity : FragmentActivity() {
    private var locked by mutableStateOf(false)
    private var showSplash by mutableStateOf(true)
    private var backgroundAt = 0L
    private var skipLockOnce = false

    override fun attachBaseContext(newBase: Context) {
        super.attachBaseContext(newBase.withLanguage(Prefs.languageOf(newBase)))
    }

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        val sec = SecurityManager.get(this)
        if (savedInstanceState == null) {
            locked = sec.lockType != LockType.NONE
            showSplash = true
        } else {
            locked = savedInstanceState.getBoolean("locked") && sec.lockType != LockType.NONE
            showSplash = false
        }
        AutoDetectService.sync(this)
        val prefs = Prefs.get(this)
        setContent {
            val mode by prefs.theme.collectAsState()
            val dark = when (mode) { "dark" -> true; "light" -> false; else -> isSystemInDarkTheme() }
            LaunchedEffect(dark) {
                enableEdgeToEdge(
                    statusBarStyle = if (dark) SystemBarStyle.dark(AColor.TRANSPARENT) else SystemBarStyle.light(AColor.TRANSPARENT, AColor.TRANSPARENT),
                    navigationBarStyle = if (dark) SystemBarStyle.dark(AColor.TRANSPARENT) else SystemBarStyle.light(AColor.TRANSPARENT, AColor.TRANSPARENT)
                )
            }
            HisabTheme(mode) {
                Box(Modifier.fillMaxSize().background(hc.bg)) {
                    if (!showSplash) {
                        AnimatedContent(locked, transitionSpec = { fadeIn(tween(300)) togetherWith fadeOut(tween(200)) }, label = "lock") { isLocked ->
                            if (isLocked) LockScreen { locked = false }
                            else AppShell(
                                openExternal = { i -> skipLockOnce = true; runCatching { startActivity(i) } },
                                onLanguage = { code -> prefs.language = code; recreate() }
                            )
                        }
                    }
                    AnimatedVisibility(showSplash, enter = fadeIn(), exit = fadeOut(tween(420)) + scaleOut(targetScale = 1.12f, animationSpec = tween(420))) {
                        Splash { showSplash = false }
                    }
                }
            }
        }
    }

    override fun onSaveInstanceState(outState: Bundle) {
        super.onSaveInstanceState(outState)
        outState.putBoolean("locked", locked)
    }

    override fun onStop() {
        super.onStop()
        if (!isChangingConfigurations) backgroundAt = System.currentTimeMillis()
    }

    override fun onStart() {
        super.onStart()
        if (backgroundAt > 0 && !skipLockOnce && !LockGuard.consume() && SecurityManager.get(this).lockType != LockType.NONE) locked = true
        skipLockOnce = false
        backgroundAt = 0
    }
}

/** Opening animation: the mark pops in, its line draws, the name rises, then everything opens up. */
@Composable
private fun Splash(onDone: () -> Unit) {
    val c = hc
    val draw = remember { Animatable(0f) }
    val pop = remember { Animatable(0.4f) }
    val name = remember { Animatable(0f) }
    LaunchedEffect(Unit) {
        launch { pop.animateTo(1f, spring(dampingRatio = 0.55f, stiffness = Spring.StiffnessLow)) }
        delay(150)
        draw.animateTo(1f, tween(650, easing = FastOutSlowInEasing))
        name.animateTo(1f, tween(380, easing = FastOutSlowInEasing))
        delay(420)
        onDone()
    }
    Box(Modifier.fillMaxSize().background(c.bg), contentAlignment = Alignment.Center) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Box(Modifier.graphicsLayer { scaleX = pop.value; scaleY = pop.value; alpha = pop.value.coerceIn(0f, 1f) }) {
                AppLogo(size = 104.dp, progress = draw.value)
            }
            Spacer(Modifier.height(24.dp))
            Column(
                Modifier.graphicsLayer { alpha = name.value; translationY = (1f - name.value) * 40f },
                horizontalAlignment = Alignment.CenterHorizontally
            ) {
                Text(stringResource(R.string.app_name), style = MaterialTheme.typography.headlineSmall, color = c.ink)
                Spacer(Modifier.height(4.dp))
                Text(stringResource(R.string.tagline), style = MaterialTheme.typography.bodyMedium, color = c.muted)
            }
        }
    }
}

private data class NavTab(val label: Int, val icon: ImageVector)

private val TAB_W = 62.dp
private val PLUS_W = 72.dp
private val NAV_PAD = 8.dp

@Composable
private fun AppShell(openExternal: (Intent) -> Unit, onLanguage: (String) -> Unit) {
    val c = hc
    val vm: MainViewModel = viewModel()
    val scanVm: ScannerViewModel = viewModel()
    val wallets by vm.wallets.collectAsState()
    val txns by vm.transactions.collectAsState()
    val gaps by vm.gaps.collectAsState()
    var tab by rememberSaveable { mutableIntStateOf(0) }
    var detailId by rememberSaveable { mutableStateOf<Int?>(null) }
    val detailWallet = wallets.firstOrNull { it.id == detailId }
    val snackbar = remember { SnackbarHostState() }
    val scope = rememberCoroutineScope()
    val onMessage: (String) -> Unit = { m -> scope.launch { snackbar.currentSnackbarData?.dismiss(); snackbar.showSnackbar(m) } }

    var sheetOpen by remember { mutableStateOf(false) }
    var sheetWallet by remember { mutableStateOf<Wallet?>(null) }
    var editTxn by remember { mutableStateOf<HisabTransaction?>(null) }
    var addWallet by remember { mutableStateOf(false) }
    var editWallet by remember { mutableStateOf<Wallet?>(null) }
    var realBalanceFor by remember { mutableStateOf<Wallet?>(null) }
    var gapOpen by remember { mutableStateOf<Gap?>(null) }
    var importOpen by remember { mutableStateOf(false) }
    var importHint by remember { mutableStateOf<String?>(null) }
    var deleteWallet by remember { mutableStateOf<Wallet?>(null) }

    val walletBounds = remember { mutableStateMapOf<Int, Rect>() }
    var dragPos by remember { mutableStateOf<Offset?>(null) }
    var plusOrigin by remember { mutableStateOf(Offset.Zero) }
    val haptic = LocalHapticFeedback.current
    val density = LocalDensity.current
    val bottom = WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding()
    val listBottom = bottom + 118.dp

    fun openSheet(w: Wallet?, t: HisabTransaction?) { sheetWallet = w; editTxn = t; sheetOpen = true }

    BackHandler(enabled = detailId != null) { detailId = null }
    BackHandler(enabled = detailId == null && tab != 0) { tab = 0 }

    Box(Modifier.fillMaxSize()) {
        AnimatedContent(
            tab,
            transitionSpec = {
                val dir = if (targetState > initialState) 1 else -1
                (fadeIn(tween(260)) + slideInHorizontally(tween(320)) { it / 10 * dir }) togetherWith
                    (fadeOut(tween(160)) + slideOutHorizontally(tween(320)) { -it / 14 * dir })
            },
            label = "tabs"
        ) { t ->
            when (t) {
                0 -> HomeScreen(wallets, txns, gaps, walletBounds, dragPos, listBottom, { w -> detailId = w.id }, { addWallet = true })
                1 -> HistoryScreen(wallets, txns, listBottom) { tx -> openSheet(null, tx) }
                2 -> ScannerScreen(listBottom, onMessage) { importHint = null; importOpen = true }
                else -> SettingsScreen(vm, wallets, txns, listBottom, openExternal, onLanguage, { addWallet = true }, { w -> editWallet = w }, onMessage)
            }
        }

        // Wallet page slides in over the tabs.
        AnimatedVisibility(
            detailWallet != null,
            enter = slideInHorizontally(spring(dampingRatio = 0.9f, stiffness = Spring.StiffnessMediumLow)) { it } + fadeIn(),
            exit = slideOutHorizontally(tween(260)) { it } + fadeOut(tween(260))
        ) {
            val w = detailWallet ?: wallets.firstOrNull()
            if (w != null) Box(Modifier.fillMaxSize().background(c.bg)) {
                WalletDetailScreen(
                    wallet = w, transactions = txns, gaps = gaps[w.id] ?: emptyList(), bottomPadding = bottom + 32.dp,
                    onBack = { detailId = null },
                    onAdd = { openSheet(w, null) },
                    onRealBalance = { realBalanceFor = w },
                    onImport = { importHint = w.type.takeIf { it == "bkash" || it == "nagad" || it == "rocket" }; importOpen = true },
                    onEdit = { editWallet = w },
                    onDelete = { deleteWallet = w },
                    onOpenTxn = { t -> openSheet(null, t) },
                    onGap = { g -> gapOpen = g }
                )
            }
        }

        SnackbarHost(snackbar, Modifier.align(Alignment.BottomCenter).padding(bottom = bottom + 100.dp, start = 16.dp, end = 16.dp)) { data ->
            Snackbar(data, containerColor = c.ink, contentColor = c.bg, shape = RoundedCornerShape(16.dp))
        }

        // Floating glass navigation with a sliding indicator and the draggable +.
        AnimatedVisibility(
            detailWallet == null,
            modifier = Modifier.align(Alignment.BottomCenter),
            enter = slideInVertically { it } + fadeIn(),
            exit = slideOutVertically { it } + fadeOut()
        ) {
            val tabs = listOf(
                NavTab(R.string.tab_home, Icons.Default.Home), NavTab(R.string.tab_history, AppIcons.History),
                NavTab(R.string.tab_scanner, AppIcons.Sync), NavTab(R.string.tab_settings, Icons.Default.Settings)
            )
            val indicatorX by animateDpAsState(
                NAV_PAD + TAB_W * tab + (if (tab >= 2) PLUS_W else 0.dp),
                spring(dampingRatio = 0.72f, stiffness = Spring.StiffnessMediumLow), label = "ind"
            )
            Box(
                Modifier.navigationBarsPadding().padding(bottom = 14.dp)
                    .shadow(24.dp, RoundedCornerShape(30.dp), ambientColor = c.shadow, spotColor = c.shadow)
                    .clip(RoundedCornerShape(30.dp))
                    .background(c.nav)
                    .border(1.dp, c.line, RoundedCornerShape(30.dp))
            ) {
                Box(
                    Modifier.offset { IntOffset(indicatorX.roundToPx(), 8.dp.roundToPx()) }
                        .size(TAB_W, 52.dp).clip(RoundedCornerShape(18.dp)).background(c.accentSoft)
                )
                Row(Modifier.padding(NAV_PAD), verticalAlignment = Alignment.CenterVertically) {
                    tabs.take(2).forEachIndexed { i, nt -> NavItem(nt, tab == i) { tab = i } }
                    Box(Modifier.width(PLUS_W), contentAlignment = Alignment.Center) {
                        Box(
                            Modifier.size(54.dp)
                                .onGloballyPositioned { plusOrigin = it.positionInRoot() }
                                .graphicsLayer { alpha = if (dragPos != null) 0.3f else 1f }
                                .pointerInput(Unit) { detectTapGestures(onTap = { openSheet(null, null) }) }
                                .pointerInput(Unit) {
                                    detectDragGesturesAfterLongPress(
                                        onDragStart = { o ->
                                            haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                                            tab = 0
                                            dragPos = plusOrigin + o
                                        },
                                        onDrag = { change, amount -> change.consume(); dragPos = (dragPos ?: plusOrigin) + amount },
                                        onDragEnd = {
                                            val p = dragPos
                                            val hit = p?.let { pos -> wallets.firstOrNull { w -> walletBounds[w.id]?.contains(pos) == true } }
                                            dragPos = null
                                            if (hit != null) {
                                                haptic.performHapticFeedback(HapticFeedbackType.LongPress)
                                                openSheet(hit, null)
                                            }
                                        },
                                        onDragCancel = { dragPos = null }
                                    )
                                }
                                .shadow(10.dp, CircleShape, ambientColor = c.accent, spotColor = c.accent)
                                .clip(CircleShape)
                                .background(c.accent),
                            contentAlignment = Alignment.Center
                        ) {
                            Icon(Icons.Default.Add, stringResource(R.string.add), tint = c.onAccent, modifier = Modifier.size(28.dp))
                        }
                    }
                    tabs.drop(2).forEachIndexed { i, nt -> NavItem(nt, tab == i + 2) { tab = i + 2 } }
                }
            }
        }

        // Bubble that follows the finger while dragging +.
        dragPos?.let { p ->
            val half = with(density) { 30.dp.toPx() }
            Box(
                Modifier.offset { IntOffset((p.x - half).roundToInt(), (p.y - half * 2.4f).roundToInt()) }
                    .size(60.dp).shadow(14.dp, CircleShape).clip(CircleShape).background(c.accent),
                contentAlignment = Alignment.Center
            ) {
                Icon(Icons.Default.Add, null, tint = c.onAccent, modifier = Modifier.size(30.dp))
            }
        }
    }

    // ----- sheets & dialogs -----
    if (sheetOpen) {
        TransactionSheet(
            vm = vm, wallets = wallets, fixedWallet = sheetWallet, existing = editTxn,
            onDismiss = { sheetOpen = false; sheetWallet = null; editTxn = null },
            onMessage = onMessage
        )
    }
    val msgSaved = stringResource(R.string.saved)
    realBalanceFor?.let { w ->
        RealBalanceSheet(w, onDismiss = { realBalanceFor = null }) { real, note ->
            vm.setRealBalance(w.id, real, note); realBalanceFor = null; onMessage(msgSaved)
        }
    }
    gapOpen?.let { g ->
        GapSheet(
            g, wallets.firstOrNull { it.id == g.walletId }?.name ?: "",
            onDismiss = { gapOpen = null },
            onAdd = { type, note -> vm.fillGap(g, type, g.amount, note); gapOpen = null; onMessage(msgSaved) },
            onIgnore = { vm.ignoreGap(g); gapOpen = null }
        )
    }
    if (importOpen) ImportStatementSheet(scanVm, importHint) { importOpen = false }
    if (addWallet) {
        AddWalletDialog(onDismiss = { addWallet = false }) { name, type, opening -> vm.addWallet(name, type, opening); addWallet = false }
    }
    editWallet?.let { w -> WalletEditDialog(w, onDismiss = { editWallet = null }) { name -> vm.renameWallet(w.id, name); editWallet = null } }
    deleteWallet?.let { w ->
        androidx.compose.material3.AlertDialog(
            onDismissRequest = { deleteWallet = null },
            title = { Text(stringResource(R.string.delete_wallet_q, w.name)) },
            text = { Text(stringResource(R.string.delete_wallet_body)) },
            confirmButton = {
                androidx.compose.material3.TextButton(onClick = { vm.deleteWallet(w); deleteWallet = null; detailId = null }) {
                    Text(stringResource(R.string.delete), color = MaterialTheme.colorScheme.error)
                }
            },
            dismissButton = { androidx.compose.material3.TextButton(onClick = { deleteWallet = null }) { Text(stringResource(R.string.cancel)) } }
        )
    }
}

@Composable
private fun NavItem(t: NavTab, selected: Boolean, onClick: () -> Unit) {
    val c = hc
    val color = if (selected) c.accent else c.muted
    Column(
        Modifier.width(TAB_W).height(52.dp).springClick(pressedScale = 0.9f, onClick = onClick),
        horizontalAlignment = Alignment.CenterHorizontally, verticalArrangement = androidx.compose.foundation.layout.Arrangement.Center
    ) {
        Icon(t.icon, null, tint = color, modifier = Modifier.size(22.dp))
        Spacer(Modifier.height(3.dp))
        Text(stringResource(t.label), style = MaterialTheme.typography.labelSmall, color = color, maxLines = 1)
    }
}

