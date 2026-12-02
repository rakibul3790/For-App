package com.rakib.reelix

import android.app.Application
import coil.ImageLoader
import coil.ImageLoaderFactory
import coil.decode.VideoFrameDecoder
import coil.disk.DiskCache
import coil.memory.MemoryCache
import com.rakib.reelix.data.FreeCatalog
import com.rakib.reelix.player.WatchController
import okhttp3.OkHttpClient
import java.util.concurrent.TimeUnit
import com.rakib.reelix.data.Img
import com.rakib.reelix.data.Prefs
import com.rakib.reelix.data.TmdbApi
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.launch
import com.rakib.reelix.data.PlayerLook
import com.rakib.reelix.data.Remote
import com.rakib.reelix.ui.online.BackendWorker

/** App-wide objects. */
object SL {
    lateinit var prefs: Prefs
        private set
    lateinit var api: TmdbApi
        private set
    val appScope = CoroutineScope(SupervisorJob() + Dispatchers.Default)

    /** One web client for pictures, with the app's own name so Wikimedia serves it. */
    val http: OkHttpClient by lazy {
        OkHttpClient.Builder()
            .connectTimeout(15, TimeUnit.SECONDS)
            .readTimeout(20, TimeUnit.SECONDS)
            .addInterceptor { chain ->
                chain.proceed(chain.request().newBuilder().header("User-Agent", WatchController.USER_AGENT).build())
            }
            .build()
    }

    fun init(app: Application) {
        WatchController.loadUserAgent(app)
        Remote.init(app)
        FreeCatalog.init(app)
        prefs = Prefs(app)
        api = TmdbApi { prefs.apiKey.first() }
        appScope.launch { prefs.dataSaver.collect { Img.dataSaver = it } }
        appScope.launch { prefs.subSize.collect { PlayerLook.subSize = it } }
        appScope.launch { prefs.subColor.collect { PlayerLook.subColor = it } }
        appScope.launch { prefs.subBox.collect { PlayerLook.subBox = it } }
        appScope.launch { prefs.wifiOnly.collect { PlayerLook.wifiOnly = it } }
        // New free titles from the latest build, without installing a new APK.
        appScope.launch(Dispatchers.IO) { FreeCatalog.refresh(app, http) }
        // Titles, categories, look and announcements from Reelune Studio.
        refreshBackend(app)
        BackendWorker.schedule(app)
    }

    fun refreshBackend(context: android.content.Context) {
        appScope.launch(Dispatchers.IO) { Remote.refresh(context.applicationContext, http) }
    }
}

class ReelixApp : Application(), ImageLoaderFactory {
    override fun onCreate() {
        super.onCreate()
        SL.init(this)
    }

    override fun newImageLoader(): ImageLoader =
        ImageLoader.Builder(this)
            .crossfade(180)
            .okHttpClient { SL.http }
            .memoryCache { MemoryCache.Builder(this).maxSizePercent(0.25).build() }
            .diskCache { DiskCache.Builder().directory(cacheDir.resolve("pictures")).maxSizeBytes(200L * 1024 * 1024).build() }
            .respectCacheHeaders(false)
            .components { add(VideoFrameDecoder.Factory()) }
            .build()
}
