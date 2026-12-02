package com.rakib.reelunestudio

import android.os.Bundle
import androidx.activity.ComponentActivity
import androidx.activity.compose.BackHandler
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.material3.SnackbarDuration
import androidx.compose.material3.SnackbarResult
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.material3.Snackbar
import androidx.compose.material3.SnackbarHost
import androidx.compose.material3.SnackbarHostState
import androidx.compose.material3.Text
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        Store.init(this)
        setContent {
            StudioTheme {
                val snack = remember { SnackbarHostState() }
                val msg = Store.message
                val err = Store.error
                LaunchedEffect(msg) {
                    if (msg != null) {
                        val undo = Store.undo
                        Store.message = null
                        val r = snack.showSnackbar(
                            msg,
                            actionLabel = if (undo != null) "Undo" else null,
                            duration = if (undo != null) SnackbarDuration.Long else SnackbarDuration.Short,
                        )
                        if (r == SnackbarResult.ActionPerformed) undo?.invoke()
                        if (Store.undo === undo) Store.undo = null
                    }
                }
                LaunchedEffect(err) {
                    if (err != null) {
                        snack.showSnackbar("! $err")
                        Store.error = null
                    }
                }
                val page = Store.page
                BackHandler(enabled = page !is Page.Login && !(page is Page.Home && page.tab == 0)) {
                    if (!Store.back()) Store.goHome(0)
                }
                Box(
                    Modifier
                        .fillMaxSize()
                        .background(Bg)
                        .safeDrawingPadding(),
                ) {
                    when (page) {
                        Page.Login -> LoginScreen()
                        is Page.Home -> HomeScreen(page.tab)
                        is Page.EditTitle -> TitleEditor(page.id)
                        is Page.EditCategory -> CategoryEditor(page.id)
                        is Page.EditBanner -> BannerEditor(page.id)
                        is Page.Control -> ControlScreen(page.section)
                        is Page.Tool -> ToolScreen(page.name)
                        Page.Help -> HelpScreen()
                    }
                    SnackbarHost(
                        snack,
                        Modifier
                            .align(Alignment.BottomCenter)
                            .imePadding()
                            .padding(bottom = 88.dp),
                    ) { data ->
                        val text = data.visuals.message
                        val bad = text.startsWith("! ")
                        Snackbar(
                            action = if (data.visuals.actionLabel != null) {
                                {
                                    androidx.compose.material3.TextButton(onClick = { data.performAction() }) {
                                        Text(data.visuals.actionLabel.orEmpty(), color = Gold, fontWeight = androidx.compose.ui.text.font.FontWeight.Bold)
                                    }
                                }
                            } else {
                                null
                            },
                            containerColor = if (bad) Danger else if (Look.dark) CardHi else androidx.compose.ui.graphics.Color(0xFF1E2034),
                            contentColor = if (bad) androidx.compose.ui.graphics.Color.White else androidx.compose.ui.graphics.Color(0xFFF3F3F8),
                            shape = androidx.compose.foundation.shape.RoundedCornerShape(14.dp),
                        ) { Text(text.removePrefix("! ")) }
                    }
                }
            }
        }
    }
}
