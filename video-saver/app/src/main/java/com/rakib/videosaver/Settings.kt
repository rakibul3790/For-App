package com.rakib.videosaver

import android.content.Context
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow

enum class SaveLocation(val title: String, val hint: String) {
    MEDIA("Movies & Music", "Videos → Movies/Video Saver, audio → Music/Video Saver"),
    DOWNLOAD("Download folder", "Everything → Download/Video Saver"),
}

data class AppSettings(
    val preferH264: Boolean = true,
    val maxParallel: Int = 2,
    val saveLocation: SaveLocation = SaveLocation.MEDIA,
    val detectClipboard: Boolean = true,
    val embedAudioInfo: Boolean = true,
)

object Settings {
    private lateinit var appContext: Context
    private val _state = MutableStateFlow(AppSettings())
    val state: StateFlow<AppSettings> = _state
    val now get() = _state.value

    fun init(context: Context) {
        appContext = context.applicationContext
        val p = prefs()
        _state.value = AppSettings(
            preferH264 = p.getBoolean("h264", true),
            maxParallel = p.getInt("parallel", 2).coerceIn(1, 3),
            saveLocation = runCatching { SaveLocation.valueOf(p.getString("save", "MEDIA")!!) }.getOrDefault(SaveLocation.MEDIA),
            detectClipboard = p.getBoolean("clip", true),
            embedAudioInfo = p.getBoolean("embed", true),
        )
    }

    fun update(block: (AppSettings) -> AppSettings) {
        val s = block(_state.value)
        _state.value = s
        prefs().edit()
            .putBoolean("h264", s.preferH264)
            .putInt("parallel", s.maxParallel)
            .putString("save", s.saveLocation.name)
            .putBoolean("clip", s.detectClipboard)
            .putBoolean("embed", s.embedAudioInfo)
            .apply()
    }

    private fun prefs() = appContext.getSharedPreferences("settings", Context.MODE_PRIVATE)
}
