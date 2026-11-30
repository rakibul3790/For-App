package com.rakib.freelancerhisab

import android.content.Context
import android.content.Intent
import android.graphics.Color as AColor
import android.os.Bundle
import androidx.activity.SystemBarStyle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.Crossfade
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleOut
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.gestures.detectDragGesturesAfterLongPress
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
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
import androidx.compose.foundation.layout.statusBars
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Add
import androidx.compose.material.icons.filled.DateRange
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Search
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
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
import androidx.compose.ui.draw.alpha
import androidx.compose.ui.draw.scale
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.hapticfeedback.HapticFeedbackType
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.onGloballyPositioned
import androidx.compose.ui.layout.positionInRoot
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.platform.LocalHapticFeedback
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.IntOffset
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.fragment.app.FragmentActivity
import androidx.lifecycle.viewmodel.compose.viewModel
import com.rakib.freelancerhisab.data.HisabTransaction
import com.rakib.freelancerhisab.data.Prefs
import com.rakib.freelancerhisab.data.Wallet
import com.rakib.freelancerhisab.security.LockScreen
import com.rakib.freelancerhisab.security.LockType
import com.rakib.freelancerhisab.security.SecurityManager
import com.rakib.freelancerhisab.service.AutoDetectService
import com.rakib.freelancerhisab.ui.AddWalletDialog
import com.rakib.freelancerhisab.ui.HistoryScreen
import com.rakib.freelancerhisab.ui.HomeScreen
import com.rakib.freelancerhisab.ui.MainViewModel
import com.rakib.freelancerhisab.ui.ScannerScreen
import com.rakib.freelancerhisab.ui.SettingsScreen
import com.rakib.freelancerhisab.ui.TransactionSheet
import com.rakib.freelancerhisab.ui.components.AppLogo
import com.rakib.freelancerhisab.ui.components.springClick
import com.rakib.freelancerhisab.ui.theme.HisabTheme
import com.rakib.freelancerhisab.ui.theme.LocalHisabColors
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlin.math.roundToInt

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
                Box(Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background)) {
                    if (!showSplash) {
                        if (locked) LockScreen { locked = false }
                        else AppShell(
                            openExternal = { i -> skipLockOnce = true; runCatching { startActivity(i) } },
                            onLanguage = { code -> prefs.language = code; recreate() }
                        )
                    }
                    AnimatedVisibility(showSplash, enter = fadeIn(), exit = fadeOut(tween(350)) + scaleOut(targetScale = 1.08f)) {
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
        if (backgroundAt > 0 && !skipLockOnce && !com.rakib.freelancerhisab.security.LockGuard.consume() && SecurityManager.get(this).lockType != LockType.NONE) locked = true
        skipLockOnce = false
        backgroundAt = 0
    }
}

@Composable
private fun Splash(onDone: () -> Unit) {
    val draw = remember { Animatable(0f) }
    val pop = remember { Animatable(0.6f) }
    var showName by remember { mutableStateOf(false) }
    LaunchedEffect(Unit) {
        launch { pop.animateTo(1f, spring(dampingRatio = 0.5f, stiffness = Spring.StiffnessLow)) }
        draw.animateTo(1f, tween(700))
        showName = true
        delay(650)
        onDone()
    }
    val nameAlpha by animateFloatAsState(if (showName) 1f else 0f, tween(300), label = "name")
    Box(Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background), contentAlignment = Alignment.Center) {
        Column(horizontalAlignment = Alignment.CenterHorizontally) {
            Box(Modifier.scale(pop.value)) { AppLogo(size = 96.dp, progress = draw.value) }
            Spacer(Modifier.height(22.dp))
            Text(
                stringResource(R.string.app_name), style = MaterialTheme.typography.titleLarge,
                modifier = Modifier.alpha(nameAlpha)
            )
            Text(
                stringResource(R.string.tagline), color = MaterialTheme.colorScheme.onSurfaceVariant,
                fontSize = 13.sp, modifier = Modifier.alpha(nameAlpha)
            )
        }
    }
}

private data class NavTab(val label: Int, val icon: ImageVector)

@Composable
private fun AppShell(openExternal: (Intent) -> Unit, onLanguage: (String) -> Unit) {
    val vm: MainViewModel = viewModel()
    val wallets by vm.wallets.collectAsState()
    val txns by vm.transactions.collectAsState()
    var tab by rememberSaveable { mutableIntStateOf(0) }
    val snackbar = remember { SnackbarHostState() }
    val scope = rememberCoroutineScope()
    val onMessage: (String) -> Unit = { m -> scope.launch { snackbar.currentSnackbarData?.dismiss(); snackbar.showSnackbar(m) } }

    var sheetOpen by remember { mutableStateOf(false) }
    var sheetWallet by remember { mutableStateOf<Wallet?>(null) }
    var editTxn by remember { mutableStateOf<HisabTransaction?>(null) }
    var addWallet by remember { mutableStateOf(false) }

    val walletBounds = remember { mutableStateMapOf<Int, androidx.compose.ui.geometry.Rect>() }
    var dragPos by remember { mutableStateOf<Offset?>(null) }
    var plusOrigin by remember { mutableStateOf(Offset.Zero) }
    val haptic = LocalHapticFeedback.current
    val density = LocalDensity.current

    val top = WindowInsets.statusBars.asPaddingValues().calculateTopPadding()
    val bottom = WindowInsets.navigationBars.asPaddingValues().calculateBottomPadding()
    val padding = PaddingValues(start = 18.dp, end = 18.dp, top = top + 16.dp, bottom = bottom + 120.dp)

    fun openSheet(w: Wallet?, t: HisabTransaction?) { sheetWallet = w; editTxn = t; sheetOpen = true }

    Box(Modifier.fillMaxSize()) {
        Crossfade(tab, animationSpec = tween(220), label = "tabs") { t ->
            when (t) {
                0 -> HomeScreen(wallets, txns, walletBounds, dragPos, padding, { w -> openSheet(w, null) }, { addWallet = true })
                1 -> HistoryScreen(wallets, txns, padding) { tx -> openSheet(null, tx) }
                2 -> ScannerScreen(padding, onMessage)
                else -> SettingsScreen(vm, wallets, txns, padding, openExternal, onLanguage, { addWallet = true }, onMessage)
            }
        }

        SnackbarHost(snackbar, Modifier.align(Alignment.BottomCenter).padding(bottom = bottom + 96.dp))

        // Floating glass pill navigation.
        val c = LocalHisabColors.current
        val tabs = listOf(
            NavTab(R.string.tab_home, Icons.Default.Home), NavTab(R.string.tab_history, Icons.Default.DateRange),
            NavTab(R.string.tab_scanner, Icons.Default.Search), NavTab(R.string.tab_settings, Icons.Default.Settings)
        )
        Row(
            Modifier.align(Alignment.BottomCenter).navigationBarsPadding().padding(bottom = 14.dp)
                .shadow(18.dp, RoundedCornerShape(32.dp), clip = false)
                .background(c.navGlass, RoundedCornerShape(32.dp))
                .border(1.dp, c.glassBorder, RoundedCornerShape(32.dp))
                .padding(horizontal = 10.dp, vertical = 8.dp),
            verticalAlignment = Alignment.CenterVertically,
            horizontalArrangement = Arrangement.spacedBy(4.dp)
        ) {
            tabs.take(2).forEachIndexed { i, nt -> NavItem(nt, tab == i) { tab = i } }
            // Draggable +: tap = new entry; press-hold and drag onto a wallet = that wallet's quick entry.
            Box(
                Modifier.padding(horizontal = 6.dp).size(56.dp)
                    .onGloballyPositioned { plusOrigin = it.positionInRoot() }
                    .alpha(if (dragPos != null) 0.35f else 1f)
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
                    .background(MaterialTheme.colorScheme.primary, CircleShape),
                contentAlignment = Alignment.Center
            ) {
                Icon(Icons.Default.Add, stringResource(R.string.add), tint = MaterialTheme.colorScheme.onPrimary, modifier = Modifier.size(28.dp))
            }
            tabs.drop(2).forEachIndexed { i, nt -> NavItem(nt, tab == i + 2) { tab = i + 2 } }
        }

        // The bubble that follows the finger while dragging +.
        dragPos?.let { p ->
            val half = with(density) { 30.dp.toPx() }
            Box(
                Modifier.offset { IntOffset((p.x - half).roundToInt(), (p.y - half * 2.4f).roundToInt()) }
                    .size(60.dp).shadow(12.dp, CircleShape).background(MaterialTheme.colorScheme.primary, CircleShape),
                contentAlignment = Alignment.Center
            ) {
                Icon(Icons.Default.Add, null, tint = MaterialTheme.colorScheme.onPrimary, modifier = Modifier.size(30.dp))
            }
        }
    }

    if (sheetOpen) {
        TransactionSheet(
            vm = vm, wallets = wallets, fixedWallet = sheetWallet, existing = editTxn,
            onDismiss = { sheetOpen = false; sheetWallet = null; editTxn = null },
            onMessage = onMessage
        )
    }
    if (addWallet) {
        AddWalletDialog(onDismiss = { addWallet = false }) { name, type, opening ->
            vm.addWallet(name, type, opening); addWallet = false
        }
    }
}

@Composable
private fun NavItem(t: NavTab, selected: Boolean, onClick: () -> Unit) {
    val color = if (selected) MaterialTheme.colorScheme.primary else MaterialTheme.colorScheme.onSurfaceVariant
    Column(
        Modifier.width(60.dp).springClick(onClick = onClick).padding(vertical = 6.dp),
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Box(
            Modifier.background(
                if (selected) MaterialTheme.colorScheme.primaryContainer.copy(alpha = 0.7f) else androidx.compose.ui.graphics.Color.Transparent,
                RoundedCornerShape(12.dp)
            ).padding(horizontal = 12.dp, vertical = 4.dp)
        ) { Icon(t.icon, null, tint = color, modifier = Modifier.size(22.dp)) }
        Spacer(Modifier.height(2.dp))
        Text(stringResource(t.label), fontSize = 11.sp, color = color, fontWeight = if (selected) FontWeight.SemiBold else FontWeight.Normal, maxLines = 1)
    }
}
