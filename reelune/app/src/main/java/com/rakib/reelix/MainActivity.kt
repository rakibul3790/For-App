package com.rakib.reelix

import android.content.Intent
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.provider.OpenableColumns
import androidx.activity.ComponentActivity
import androidx.activity.SystemBarStyle
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import com.rakib.reelix.player.PlayRequest
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.runBlocking
import com.rakib.reelix.player.Playback
import com.rakib.reelix.ui.AppNav
import com.rakib.reelix.ui.theme.ReeluneTheme
import com.rakib.reelix.ui.watch.PipBridge
import com.rakib.reelix.ui.common.playVideo
import com.rakib.reelix.ui.widget.ContinueWidget

class MainActivity : ComponentActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge(
            statusBarStyle = SystemBarStyle.dark(android.graphics.Color.TRANSPARENT),
            navigationBarStyle = SystemBarStyle.dark(android.graphics.Color.TRANSPARENT),
        )
        super.onCreate(savedInstanceState)
        val startMode = runBlocking { SL.prefs.themeModeSet.first() }
        setContent {
            val picked by SL.prefs.themeModeSet.collectAsState(initial = startMode)
            val mode = picked ?: com.rakib.reelix.data.Remote.config.defaultTheme.ifBlank { "dark" }
            ReeluneTheme(mode) {
                AppNav()
            }
        }
        if (savedInstanceState == null) openFrom(intent)
    }

    /** Back in the app: pick up anything new from Reelune Studio (at most once a minute). */
    override fun onStart() {
        super.onStart()
        SL.refreshBackend(applicationContext)
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        setIntent(intent)
        openFrom(intent)
    }

    /** Home pressed while a video plays: shrink it into a small window (Android 12+ does this by itself). */
    override fun onUserLeaveHint() {
        super.onUserLeaveHint()
        if (Build.VERSION.SDK_INT in Build.VERSION_CODES.O..Build.VERSION_CODES.R) PipBridge.onUserLeave?.invoke()
    }

    /** "Play with Reelune" from a file manager, gallery or browser. */
    private fun openFrom(intent: Intent?) {
        if (intent?.action == ContinueWidget.ACTION_RESUME) {
            val key = intent.getStringExtra(ContinueWidget.EXTRA_KEY) ?: return
            playVideo(
                uri = key,
                title = intent.getStringExtra(ContinueWidget.EXTRA_TITLE) ?: "Video",
                subtitle = intent.getStringExtra(ContinueWidget.EXTRA_SUBTITLE) ?: "",
                image = intent.getStringExtra(ContinueWidget.EXTRA_IMAGE),
            )
            return
        }
        if (intent?.action != Intent.ACTION_VIEW) return
        val uri = intent.data ?: return
        val name = displayName(uri) ?: uri.lastPathSegment?.substringAfterLast('/') ?: "Video"
        val fromWeb = uri.scheme == "http" || uri.scheme == "https"
        Playback.play(
            PlayRequest(
                uri = uri.toString(),
                title = name.substringBeforeLast('.').ifBlank { name },
                subtitle = if (fromWeb) (uri.host ?: "Web link") else "Opened from another app",
                image = if (fromWeb) null else uri.toString(),
            ),
        )
    }

    private fun displayName(uri: Uri): String? {
        if (uri.scheme != "content") return null
        return try {
            contentResolver.query(uri, arrayOf(OpenableColumns.DISPLAY_NAME), null, null, null)?.use { c ->
                if (c.moveToFirst()) c.getString(0) else null
            }
        } catch (e: Exception) {
            null
        }
    }
}
