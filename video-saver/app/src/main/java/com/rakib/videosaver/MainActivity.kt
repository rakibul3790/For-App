package com.rakib.videosaver

import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.imePadding
import androidx.compose.foundation.layout.navigationBarsPadding
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.statusBarsPadding
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.lazy.LazyColumn
import androidx.compose.foundation.lazy.items
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.launch

class MainActivity : ComponentActivity() {
    private var sharedUrl by mutableStateOf<String?>(null)

    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge()
        super.onCreate(savedInstanceState)
        askPermissions(this)
        handle(intent)
        setContent { AppTheme { Home(sharedUrl) { sharedUrl = null } } }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        handle(intent)
    }

    private fun handle(intent: Intent?) {
        if (intent?.action == Intent.ACTION_SEND) sharedUrl = Links.extract(intent.getCharSequenceExtra(Intent.EXTRA_TEXT))
    }
}

@Composable
private fun Home(initialUrl: String?, consumed: () -> Unit) {
    val context = LocalContext.current
    val focus = LocalFocusManager.current
    val scope = rememberCoroutineScope()
    val items by Downloads.items.collectAsState()
    val engineStatus by Engine.status.collectAsState()
    val engineBusy by Engine.busy.collectAsState()
    var input by remember { mutableStateOf("") }
    var sheetUrl by remember { mutableStateOf<String?>(null) }
    if (initialUrl != null && sheetUrl == null) { sheetUrl = initialUrl; consumed() }

    fun find() {
        val url = Links.extract(input)
        if (url == null) {
            Toast.makeText(context, "Paste a video link first", Toast.LENGTH_SHORT).show()
        } else {
            focus.clearFocus(); sheetUrl = url
        }
    }

    Box(Modifier.fillMaxSize().background(C.Bg)) {
        LazyColumn(
            Modifier.fillMaxSize().statusBarsPadding().imePadding(),
            contentPadding = PaddingValues(start = 18.dp, end = 18.dp, top = 12.dp, bottom = 40.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp),
        ) {
            item {
                // header
                Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.padding(vertical = 8.dp)) {
                    Box(Modifier.size(44.dp).clip(RoundedCornerShape(14.dp)).background(C.Accent), contentAlignment = Alignment.Center) {
                        Icon(painterResource(R.drawable.ic_download), null, tint = Color.White, modifier = Modifier.size(24.dp))
                    }
                    Spacer(Modifier.width(12.dp))
                    Column(Modifier.weight(1f)) {
                        Text("Video Saver", color = C.Text, fontWeight = FontWeight.ExtraBold, fontSize = 24.sp)
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Box(Modifier.size(7.dp).clip(CircleShape).background(if (engineBusy) C.Violet else C.Green))
                            Spacer(Modifier.width(6.dp))
                            Text(engineStatus, color = C.Muted, fontSize = 12.sp, maxLines = 1)
                        }
                    }
                    if (engineBusy) {
                        CircularProgressIndicator(color = C.Violet, strokeWidth = 2.dp, modifier = Modifier.size(22.dp))
                    } else {
                        IconBtn(R.drawable.ic_refresh, "Update engine") {
                            scope.launch {
                                Toast.makeText(context, "Checking for engine update…", Toast.LENGTH_SHORT).show()
                                Toast.makeText(context, Engine.update(), Toast.LENGTH_SHORT).show()
                            }
                        }
                    }
                }
            }

            item {
                // link box
                Column(
                    Modifier.fillMaxWidth().clip(RoundedCornerShape(22.dp)).background(C.Surface)
                        .border(1.dp, C.Line, RoundedCornerShape(22.dp)).padding(16.dp),
                ) {
                    Text("Download a video", color = C.Text, fontWeight = FontWeight.Bold, fontSize = 18.sp)
                    Text("YouTube · Facebook · Instagram · TikTok and more", color = C.Muted, fontSize = 13.sp)
                    Spacer(Modifier.height(14.dp))
                    Row(
                        Modifier.fillMaxWidth().clip(RoundedCornerShape(14.dp)).background(C.Surface2).padding(start = 14.dp, end = 4.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Box(Modifier.weight(1f).padding(vertical = 15.dp)) {
                            if (input.isEmpty()) Text("Paste video link here", color = C.Muted, fontSize = 15.sp)
                            BasicTextField(
                                value = input, onValueChange = { input = it }, singleLine = true,
                                textStyle = TextStyle(color = C.Text, fontSize = 15.sp),
                                cursorBrush = SolidColor(C.Coral),
                                keyboardOptions = KeyboardOptions(keyboardType = KeyboardType.Uri, imeAction = ImeAction.Go),
                                keyboardActions = KeyboardActions(onGo = { find() }),
                                modifier = Modifier.fillMaxWidth(),
                            )
                        }
                        if (input.isNotEmpty()) {
                            IconBtn(R.drawable.ic_close, "Clear") { input = "" }
                        } else {
                            Row(
                                Modifier.clip(RoundedCornerShape(10.dp)).background(C.Bg)
                                    .clickable {
                                        val cm = context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
                                        val clip = cm.primaryClip?.getItemAt(0)?.coerceToText(context)?.toString()
                                        val url = Links.extract(clip)
                                        if (url != null) input = url
                                        else Toast.makeText(context, "No link in clipboard", Toast.LENGTH_SHORT).show()
                                    }
                                    .padding(horizontal = 10.dp, vertical = 8.dp),
                                verticalAlignment = Alignment.CenterVertically,
                            ) {
                                Icon(painterResource(R.drawable.ic_paste), null, tint = C.Text, modifier = Modifier.size(16.dp))
                                Spacer(Modifier.width(5.dp))
                                Text("Paste", color = C.Text, fontSize = 13.sp, fontWeight = FontWeight.SemiBold)
                            }
                        }
                    }
                    Spacer(Modifier.height(12.dp))
                    GradientButton("Find video", Modifier.fillMaxWidth(), icon = R.drawable.ic_download) { find() }
                }
            }

            item {
                // how-to tip
                Row(
                    Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(C.Surface).padding(14.dp),
                    verticalAlignment = Alignment.Top,
                ) {
                    Icon(painterResource(R.drawable.ic_share), null, tint = C.Violet, modifier = Modifier.size(20.dp))
                    Spacer(Modifier.width(10.dp))
                    Column {
                        Text("Fastest way", color = C.Text, fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                        Text(
                            "While watching a video, tap Share → (More / Other apps) → Video Saver. Pick a quality and it downloads.",
                            color = C.Muted, fontSize = 13.sp, lineHeight = 18.sp,
                        )
                    }
                }
            }

            item {
                Row(Modifier.fillMaxWidth().padding(top = 10.dp), verticalAlignment = Alignment.CenterVertically) {
                    Text("Downloads", color = C.Text, fontWeight = FontWeight.Bold, fontSize = 18.sp, modifier = Modifier.weight(1f))
                    if (items.any { !it.active }) {
                        Text(
                            "Clear list", color = C.Muted, fontSize = 13.sp,
                            modifier = Modifier.clip(RoundedCornerShape(8.dp)).clickable { Downloads.clearFinished() }.padding(6.dp),
                        )
                    }
                }
            }

            if (items.isEmpty()) {
                item {
                    Column(Modifier.fillMaxWidth().padding(vertical = 36.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                        Icon(painterResource(R.drawable.ic_movie), null, tint = C.Line, modifier = Modifier.size(48.dp))
                        Spacer(Modifier.height(8.dp))
                        Text("No downloads yet", color = C.Muted, fontSize = 14.sp)
                        Text("Saved to Movies/Video Saver and Music/Video Saver", color = C.Line, fontSize = 12.sp)
                    }
                }
            } else {
                items(items, key = { it.id }) { DownloadRow(it) }
            }
        }

        sheetUrl?.let { url ->
            BottomSheet(url = url, onClose = { sheetUrl = null; input = "" })
        }
    }
}
