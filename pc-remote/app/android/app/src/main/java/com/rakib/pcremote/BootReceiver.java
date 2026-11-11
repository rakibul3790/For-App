package com.rakib.pcremote;

import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;

import androidx.core.content.ContextCompat;

/** Restarts the watcher after the phone reboots or the app is updated. */
public class BootReceiver extends BroadcastReceiver {
    @Override
    public void onReceive(Context context, Intent intent) {
        String topic = context.getSharedPreferences(WatchService.PREFS, Context.MODE_PRIVATE).getString("topic", "");
        if (topic == null || topic.isEmpty()) return;
        try {
            ContextCompat.startForegroundService(context, new Intent(context, WatchService.class));
        } catch (Exception ignored) {
            // The system may refuse background starts; the watcher starts again when the app is opened.
        }
    }
}
