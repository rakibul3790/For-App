package com.rakib.videosaver

import android.app.Application

class App : Application() {
    override fun onCreate() {
        super.onCreate()
        createChannels(this)
        Settings.init(this)
        Downloads.init(this)
        Engine.start(this)
    }
}
