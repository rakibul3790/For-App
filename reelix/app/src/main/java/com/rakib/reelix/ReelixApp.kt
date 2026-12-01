package com.rakib.reelix

import android.app.Application
import coil.ImageLoader
import coil.ImageLoaderFactory
import coil.decode.VideoFrameDecoder
import com.rakib.reelix.data.Img
import com.rakib.reelix.data.Prefs
import com.rakib.reelix.data.TmdbApi
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.launch

/** App-wide objects. */
object SL {
    lateinit var prefs: Prefs
        private set
    lateinit var api: TmdbApi
        private set
    val appScope = CoroutineScope(SupervisorJob() + Dispatchers.Default)

    fun init(app: Application) {
        prefs = Prefs(app)
        api = TmdbApi { prefs.apiKey.first() }
        appScope.launch { prefs.dataSaver.collect { Img.dataSaver = it } }
    }
}

class ReelixApp : Application(), ImageLoaderFactory {
    override fun onCreate() {
        super.onCreate()
        SL.init(this)
    }

    override fun newImageLoader(): ImageLoader =
        ImageLoader.Builder(this)
            .crossfade(true)
            .components { add(VideoFrameDecoder.Factory()) }
            .build()
}
