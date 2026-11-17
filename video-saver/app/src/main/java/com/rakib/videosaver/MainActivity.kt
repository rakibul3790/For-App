package com.rakib.videosaver

import android.content.ClipboardManager
import android.content.Context
import android.content.Intent
import android.net.Uri
import android.os.Bundle
import android.widget.Toast
import androidx.activity.ComponentActivity
import androidx.activity.compose.setContent
import androidx.activity.enableEdgeToEdge
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.expandVertically
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.shrinkVertically
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.horizontalScroll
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
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.text.BasicTextField
import androidx.compose.foundation.text.KeyboardActions
import androidx.compose.foundation.text.KeyboardOptions
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.CircularProgressIndicator
import androidx.compose.material3.Icon
import androidx.compose.material3.Switch
import androidx.compose.material3.SwitchDefaults
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.SolidColor
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.platform.LocalFocusManager
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.input.ImeAction
import androidx.compose.ui.text.input.KeyboardType
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.launch

class MainActivity : ComponentActivity() {
    private var sharedUrl by mutableStateOf<String?>(null)
    private var clipUrl by mutableStateOf<String?>(null)
    private var lastSeenClip: String? = null

    override fun onCreate(savedInstanceState: Bundle?) {
        enableEdgeToEdge()
        super.onCreate(savedInstanceState)
        askPermissions(this)
        lastSeenClip = getSharedPreferences("ui", MODE_PRIVATE).getString("last_clip", null)
        handle(intent)
        setContent {
            AppTheme {
                Home(
                    initialUrl = sharedUrl, consumed = { sharedUrl = null },
                    clipUrl = clipUrl, dismissClip = { dismissClip() },
                )
            }
        }
    }

    override fun onNewIntent(intent: Intent) {
        super.onNewIntent(intent)
        handle(intent)
    }

    // The clipboard can only be read while the app has focus.
    override fun onWindowFocusChanged(hasFocus: Boolean) {
        super.onWindowFocusChanged(hasFocus)
        if (!hasFocus || !Settings.now.detectClipboard) return
        val cm = getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
        val text = runCatching { cm.primaryClip?.getItemAt(0)?.coerceToText(this)?.toString() }.getOrNull()
        val url = Links.extract(text)
        if (url != null && url != lastSeenClip && Downloads.items.value.none { it.url == url }) clipUrl = url
    }

    private fun dismissClip() {
        lastSeenClip = clipUrl
        getSharedPreferences("ui", MODE_PRIVATE).edit().putString("last_clip", clipUrl).apply()
        clipUrl = null
    }

    private fun handle(intent: Intent?) {
        if (intent?.action == Intent.ACTION_SEND) sharedUrl = Links.extract(intent.getCharSequenceExtra(Intent.EXTRA_TEXT))
    }
}

@Composable
private fun Home(initialUrl: String?, consumed: () -> Unit, clipUrl: String?, dismissClip: () -> Unit) {
    val context = LocalContext.current
    val focus = LocalFocusManager.current
    val scope = rememberCoroutineScope()
    val items by Downloads.items.collectAsState()
    val engineStatus by Engine.status.collectAsState()
    val engineBusy by Engine.busy.collectAsState()
    var input by remember { mutableStateOf("") }
    var sheetUrl by remember { mutableStateOf<String?>(null) }
    var showSettings by remember { mutableStateOf(false) }
    var filter by remember { mutableIntStateOf(0) }
    if (initialUrl != null && sheetUrl == null) { sheetUrl = initialUrl; consumed() }

    fun find() {
        val url = Links.extract(input)
        if (url == null) Toast.makeText(context, "Paste a video link first", Toast.LENGTH_SHORT).show()
        else { focus.clearFocus(); sheetUrl = url }
    }

    val shown = when (filter) {
        1 -> items.filter { it.kind == Kind.VIDEO }
        2 -> items.filter { it.kind == Kind.AUDIO }
        else -> items
    }
    val doneCount = items.count { it.status == Status.DONE }
    val savedBytes = items.filter { it.status == Status.DONE }.sumOf { if (it.fileBytes > 0) it.fileBytes else it.expectedBytes }
    val activeCount = items.count { it.active }

    Box(Modifier.fillMaxSize().background(C.Bg)) {
        // soft glow behind the header
        Box(
            Modifier.fillMaxWidth().height(360.dp).background(
                Brush.radialGradient(
                    listOf(C.Coral.copy(alpha = 0.22f), Color.Transparent), center = Offset(120f, 80f), radius = 700f,
                ),
            ),
        )
        Box(
            Modifier.fillMaxWidth().height(360.dp).background(
                Brush.radialGradient(
                    listOf(C.Violet.copy(alpha = 0.20f), Color.Transparent), center = Offset(1000f, 220f), radius = 750f,
                ),
            ),
        )

        LazyColumn(
            Modifier.fillMaxSize().statusBarsPadding().imePadding(),
            contentPadding = PaddingValues(start = 18.dp, end = 18.dp, top = 10.dp, bottom = 48.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp),
        ) {
            item {
                Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.padding(vertical = 8.dp)) {
                    Box(Modifier.size(48.dp).clip(RoundedCornerShape(16.dp)).background(C.Accent), contentAlignment = Alignment.Center) {
                        Icon(painterResource(R.drawable.ic_download), null, tint = Color.White, modifier = Modifier.size(26.dp))
                    }
                    Spacer(Modifier.width(13.dp))
                    Column(Modifier.weight(1f)) {
                        Text("Video Saver", color = C.Text, fontWeight = FontWeight.ExtraBold, fontSize = 25.sp, letterSpacing = (-0.5).sp)
                        Row(verticalAlignment = Alignment.CenterVertically) {
                            Box(Modifier.size(7.dp).clip(CircleShape).background(if (engineBusy) C.Gold else C.Green))
                            Spacer(Modifier.width(6.dp))
                            Text(engineStatus, color = C.Muted, fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        }
                    }
                    Box(
                        Modifier.size(44.dp).clip(CircleShape).background(C.Surface2).border(1.dp, C.Line, CircleShape)
                            .clickable { showSettings = true },
                        contentAlignment = Alignment.Center,
                    ) {
                        Icon(painterResource(R.drawable.ic_settings), "Settings", tint = C.Text, modifier = Modifier.size(21.dp))
                    }
                }
            }

            item {
                AnimatedVisibility(clipUrl != null, enter = expandVertically() + fadeIn(), exit = shrinkVertically() + fadeOut()) {
                    val url = clipUrl ?: ""
                    Row(
                        Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(C.Surface)
                            .border(1.dp, C.Accent, RoundedCornerShape(18.dp)).padding(start = 14.dp, end = 6.dp, top = 10.dp, bottom = 10.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Box(Modifier.size(36.dp).clip(CircleShape).background(C.AccentSoft), contentAlignment = Alignment.Center) {
                            Icon(painterResource(R.drawable.ic_link), null, tint = C.Coral, modifier = Modifier.size(18.dp))
                        }
                        Spacer(Modifier.width(10.dp))
                        Column(Modifier.weight(1f)) {
                            Text("Copied link found", color = C.Text, fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                            Text(Uri.parse(url).host?.removePrefix("www.") ?: url, color = C.Muted, fontSize = 12.sp, maxLines = 1, overflow = TextOverflow.Ellipsis)
                        }
                        Text(
                            "Download", color = Color.White, fontWeight = FontWeight.Bold, fontSize = 13.sp,
                            modifier = Modifier.clip(RoundedCornerShape(11.dp)).background(C.Accent)
                                .clickable { sheetUrl = url; dismissClip() }.padding(horizontal = 12.dp, vertical = 8.dp),
                        )
                        IconBtn(R.drawable.ic_close, "Dismiss") { dismissClip() }
                    }
                }
            }

            item {
                Column(
                    Modifier.fillMaxWidth().clip(RoundedCornerShape(26.dp)).background(C.Surface.copy(alpha = 0.92f))
                        .border(1.dp, Brush.verticalGradient(listOf(C.Line, C.Line.copy(alpha = 0.3f))), RoundedCornerShape(26.dp))
                        .padding(18.dp),
                ) {
                    Text("Download any video", color = C.Text, fontWeight = FontWeight.ExtraBold, fontSize = 20.sp)
                    Spacer(Modifier.height(2.dp))
                    Text("Up to 4K · MP4 & MP3 · real file sizes", color = C.Muted, fontSize = 13.sp)
                    Spacer(Modifier.height(16.dp))
                    Row(
                        Modifier.fillMaxWidth().clip(RoundedCornerShape(16.dp)).background(C.Surface2)
                            .border(1.dp, C.Line, RoundedCornerShape(16.dp)).padding(start = 14.dp, end = 5.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Icon(painterResource(R.drawable.ic_link), null, tint = C.Faint, modifier = Modifier.size(18.dp))
                        Spacer(Modifier.width(10.dp))
                        Box(Modifier.weight(1f).padding(vertical = 17.dp)) {
                            if (input.isEmpty()) Text("Paste video link here", color = C.Faint, fontSize = 15.sp)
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
                                Modifier.clip(RoundedCornerShape(12.dp)).background(C.Surface3)
                                    .clickable {
                                        val cm = context.getSystemService(Context.CLIPBOARD_SERVICE) as ClipboardManager
                                        val clip = cm.primaryClip?.getItemAt(0)?.coerceToText(context)?.toString()
                                        val url = Links.extract(clip)
                                        if (url != null) input = url
                                        else Toast.makeText(context, "No link in clipboard", Toast.LENGTH_SHORT).show()
                                    }
                                    .padding(horizontal = 12.dp, vertical = 9.dp),
                                verticalAlignment = Alignment.CenterVertically,
                            ) {
                                Icon(painterResource(R.drawable.ic_paste), null, tint = C.Text, modifier = Modifier.size(15.dp))
                                Spacer(Modifier.width(6.dp))
                                Text("Paste", color = C.Text, fontSize = 13.sp, fontWeight = FontWeight.SemiBold)
                            }
                        }
                    }
                    Spacer(Modifier.height(12.dp))
                    GradientButton("Find video", Modifier.fillMaxWidth(), icon = R.drawable.ic_download) { find() }
                    Spacer(Modifier.height(16.dp))
                    Row(Modifier.horizontalScroll(rememberScrollState()), horizontalArrangement = Arrangement.spacedBy(8.dp)) {
                        listOf("YouTube", "Facebook", "Instagram", "TikTok", "X", "1000+ more").forEach { site ->
                            Row(
                                Modifier.clip(RoundedCornerShape(10.dp)).background(C.Surface2).padding(horizontal = 10.dp, vertical = 6.dp),
                                verticalAlignment = Alignment.CenterVertically,
                            ) {
                                Box(Modifier.size(8.dp).clip(CircleShape).background(platformBrush(site)))
                                Spacer(Modifier.width(6.dp))
                                Text(site, color = C.Muted, fontSize = 12.sp, fontWeight = FontWeight.Medium)
                            }
                        }
                    }
                }
            }

            item {
                Row(
                    Modifier.fillMaxWidth().clip(RoundedCornerShape(20.dp)).background(C.Surface).padding(14.dp),
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Box(Modifier.size(40.dp).clip(RoundedCornerShape(12.dp)).background(C.AccentSoft), contentAlignment = Alignment.Center) {
                        Icon(painterResource(R.drawable.ic_share), null, tint = C.Violet, modifier = Modifier.size(19.dp))
                    }
                    Spacer(Modifier.width(12.dp))
                    Column {
                        Text("Fastest way: the Share button", color = C.Text, fontWeight = FontWeight.SemiBold, fontSize = 14.sp)
                        Text(
                            "In any app tap Share → More → Video Saver, pick a quality, done.",
                            color = C.Muted, fontSize = 12.sp, lineHeight = 17.sp,
                        )
                    }
                }
            }

            item {
                Row(Modifier.fillMaxWidth(), horizontalArrangement = Arrangement.spacedBy(10.dp)) {
                    StatCard("Downloaded", doneCount.toString(), Modifier.weight(1f))
                    StatCard("Saved", formatSize(savedBytes).ifEmpty { "0 MB" }, Modifier.weight(1f))
                    StatCard("Active", activeCount.toString(), Modifier.weight(1f))
                }
            }

            item {
                Row(Modifier.fillMaxWidth().padding(top = 6.dp), verticalAlignment = Alignment.CenterVertically) {
                    Text("Downloads", color = C.Text, fontWeight = FontWeight.ExtraBold, fontSize = 19.sp, modifier = Modifier.weight(1f))
                    if (items.any { !it.active }) {
                        Text(
                            "Clear list", color = C.Muted, fontSize = 13.sp,
                            modifier = Modifier.clip(RoundedCornerShape(8.dp)).clickable { Downloads.clearFinished() }.padding(6.dp),
                        )
                    }
                }
            }

            if (items.isNotEmpty()) {
                item {
                    Segmented(
                        listOf("All" to null, "Video" to R.drawable.ic_movie, "Audio" to R.drawable.ic_music),
                        filter, { filter = it },
                    )
                }
            }

            if (shown.isEmpty()) {
                item {
                    Column(Modifier.fillMaxWidth().padding(vertical = 34.dp), horizontalAlignment = Alignment.CenterHorizontally) {
                        Box(Modifier.size(76.dp).clip(CircleShape).background(C.Surface), contentAlignment = Alignment.Center) {
                            Icon(painterResource(R.drawable.ic_folder), null, tint = C.Faint, modifier = Modifier.size(34.dp))
                        }
                        Spacer(Modifier.height(12.dp))
                        Text("Nothing here yet", color = C.Text, fontSize = 15.sp, fontWeight = FontWeight.SemiBold)
                        Text(Settings.now.saveLocation.hint, color = C.Faint, fontSize = 12.sp)
                    }
                }
            } else {
                items(shown, key = { it.id }) { DownloadRow(it) }
            }
        }

        sheetUrl?.let { url -> BottomSheet(url = url, onClose = { sheetUrl = null; input = "" }) }
        if (showSettings) SettingsSheet(onClose = { showSettings = false }, scopeLaunchUpdate = {
            scope.launch {
                Toast.makeText(context, "Checking for engine update…", Toast.LENGTH_SHORT).show()
                Toast.makeText(context, Engine.update(), Toast.LENGTH_SHORT).show()
            }
        })
    }
}

@Composable
private fun StatCard(label: String, value: String, modifier: Modifier) {
    Column(modifier.clip(RoundedCornerShape(18.dp)).background(C.Surface).padding(horizontal = 14.dp, vertical = 12.dp)) {
        Text(value, style = TextStyle(brush = C.Accent, fontWeight = FontWeight.ExtraBold, fontSize = 19.sp), maxLines = 1)
        Text(label, color = C.Muted, fontSize = 12.sp)
    }
}

// ----------------------------------------------------------------- settings

@Composable
private fun SettingsSheet(onClose: () -> Unit, scopeLaunchUpdate: () -> Unit) {
    val s by Settings.state.collectAsState()
    val engineStatus by Engine.status.collectAsState()
    val engineBusy by Engine.busy.collectAsState()
    val context = LocalContext.current
    SheetContainer(onClose, title = "Settings") { _ ->
        Column(Modifier.weight(1f, fill = false).verticalScroll(rememberScrollState())) {
            SectionTitle("Video")
            ToggleRow(
                "Prefer H.264", "Plays on every phone & editor. Turn off for smaller VP9/AV1 files where available.",
                s.preferH264,
            ) { v -> Settings.update { it.copy(preferH264 = v) } }

            SectionTitle("Downloads")
            Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(C.Surface).padding(14.dp)) {
                Text("Download at the same time", color = C.Text, fontWeight = FontWeight.SemiBold, fontSize = 15.sp)
                Text("Applies to the next downloads", color = C.Muted, fontSize = 12.sp)
                Spacer(Modifier.height(10.dp))
                Segmented(listOf("1" to null, "2" to null, "3" to null), s.maxParallel - 1, { i -> Settings.update { it.copy(maxParallel = i + 1) } })
            }
            Spacer(Modifier.height(10.dp))
            Column(Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(C.Surface).padding(vertical = 6.dp)) {
                Text("Save to", color = C.Text, fontWeight = FontWeight.SemiBold, fontSize = 15.sp, modifier = Modifier.padding(horizontal = 14.dp, vertical = 8.dp))
                SaveLocation.entries.forEach { loc ->
                    val on = s.saveLocation == loc
                    Row(
                        Modifier.fillMaxWidth().clickable { Settings.update { it.copy(saveLocation = loc) } }.padding(horizontal = 14.dp, vertical = 10.dp),
                        verticalAlignment = Alignment.CenterVertically,
                    ) {
                        Box(
                            Modifier.size(22.dp).clip(CircleShape).background(if (on) C.Accent else C.None)
                                .border(if (on) 0.dp else 2.dp, if (on) Color.Transparent else C.Line, CircleShape),
                            contentAlignment = Alignment.Center,
                        ) {
                            if (on) Icon(painterResource(R.drawable.ic_tick), null, tint = Color.White, modifier = Modifier.size(14.dp))
                        }
                        Spacer(Modifier.width(12.dp))
                        Column {
                            Text(loc.title, color = C.Text, fontSize = 14.sp, fontWeight = FontWeight.Medium)
                            Text(loc.hint, color = C.Muted, fontSize = 12.sp)
                        }
                    }
                }
            }
            Spacer(Modifier.height(10.dp))
            ToggleRow("Detect copied links", "Offer to download when you copy a video link and open the app.", s.detectClipboard) { v ->
                Settings.update { it.copy(detectClipboard = v) }
            }
            Spacer(Modifier.height(10.dp))
            ToggleRow("Add title to audio files", "Writes title & artist into MP3/M4A so music players show them.", s.embedAudioInfo) { v ->
                Settings.update { it.copy(embedAudioInfo = v) }
            }

            SectionTitle("Engine")
            Row(
                Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(C.Surface).padding(14.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Column(Modifier.weight(1f)) {
                    Text("Download engine (yt-dlp)", color = C.Text, fontWeight = FontWeight.SemiBold, fontSize = 15.sp)
                    Text(engineStatus, color = C.Muted, fontSize = 12.sp)
                    Text("Updates itself every 12 hours", color = C.Faint, fontSize = 11.sp)
                }
                if (engineBusy) CircularProgressIndicator(color = C.Coral, strokeWidth = 2.dp, modifier = Modifier.size(24.dp))
                else Text(
                    "Update", color = Color.White, fontWeight = FontWeight.Bold, fontSize = 13.sp,
                    modifier = Modifier.clip(RoundedCornerShape(11.dp)).background(C.Accent).clickable { scopeLaunchUpdate() }
                        .padding(horizontal = 14.dp, vertical = 8.dp),
                )
            }
            Spacer(Modifier.height(10.dp))
            Row(
                Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(C.Surface).clickable {
                    Downloads.clearFinished()
                    Toast.makeText(context, "Download list cleared (files are kept)", Toast.LENGTH_SHORT).show()
                }.padding(14.dp),
                verticalAlignment = Alignment.CenterVertically,
            ) {
                Icon(painterResource(R.drawable.ic_delete), null, tint = C.Red, modifier = Modifier.size(20.dp))
                Spacer(Modifier.width(12.dp))
                Text("Clear download history", color = C.Text, fontSize = 15.sp, fontWeight = FontWeight.Medium)
            }
            Spacer(Modifier.height(16.dp))
            val version = runCatching { context.packageManager.getPackageInfo(context.packageName, 0).versionName }.getOrNull() ?: ""
            Text("Video Saver $version", color = C.Faint, fontSize = 12.sp, modifier = Modifier.align(Alignment.CenterHorizontally))
            Spacer(Modifier.height(8.dp))
        }
    }
}

@Composable
private fun SectionTitle(text: String) {
    Text(
        text.uppercase(), color = C.Faint, fontSize = 12.sp, fontWeight = FontWeight.Bold, letterSpacing = 1.sp,
        modifier = Modifier.padding(top = 14.dp, bottom = 8.dp, start = 4.dp),
    )
}

@Composable
private fun ToggleRow(title: String, sub: String, value: Boolean, onChange: (Boolean) -> Unit) {
    Row(
        Modifier.fillMaxWidth().clip(RoundedCornerShape(18.dp)).background(C.Surface).clickable { onChange(!value) }.padding(14.dp),
        verticalAlignment = Alignment.CenterVertically,
    ) {
        Column(Modifier.weight(1f)) {
            Text(title, color = C.Text, fontWeight = FontWeight.SemiBold, fontSize = 15.sp)
            Text(sub, color = C.Muted, fontSize = 12.sp, lineHeight = 16.sp)
        }
        Spacer(Modifier.width(10.dp))
        Switch(
            checked = value, onCheckedChange = onChange,
            colors = SwitchDefaults.colors(
                checkedThumbColor = Color.White, checkedTrackColor = C.Coral,
                uncheckedThumbColor = C.Muted, uncheckedTrackColor = C.Surface3, uncheckedBorderColor = C.Line,
            ),
        )
    }
}
