package com.rakib.pcremote;

import android.Manifest;
import android.content.Context;
import android.content.Intent;
import android.net.Uri;
import android.os.Build;
import android.os.PowerManager;
import android.provider.Settings;

import androidx.core.content.ContextCompat;

import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

/** Lets the web part of the app switch the "PC came online" watcher on and off. */
@CapacitorPlugin(
    name = "Watch",
    permissions = { @Permission(alias = "notifications", strings = { Manifest.permission.POST_NOTIFICATIONS }) }
)
public class WatchPlugin extends Plugin {

    @PluginMethod
    public void start(PluginCall call) {
        String topic = call.getString("topics", "");
        if (topic == null || topic.isEmpty()) {
            call.reject("topics missing");
            return;
        }
        getContext().getSharedPreferences(WatchService.PREFS, Context.MODE_PRIVATE).edit()
            .putString("topic", topic)
            .putString("base", call.getString("base", "https://ntfy.sh"))
            .putString("names", call.getString("names", "{}"))
            .apply();
        if (Build.VERSION.SDK_INT >= 33 && getPermissionState("notifications") != PermissionState.GRANTED) {
            requestPermissionForAlias("notifications", call, "permissionDone");
            return;
        }
        launch(call);
    }

    @PermissionCallback
    private void permissionDone(PluginCall call) {
        if (getPermissionState("notifications") == PermissionState.GRANTED) {
            launch(call);
        } else {
            getContext().getSharedPreferences(WatchService.PREFS, Context.MODE_PRIVATE).edit().remove("topic").apply();
            call.reject("notification permission denied");
        }
    }

    private void launch(PluginCall call) {
        try {
            ContextCompat.startForegroundService(getContext(), new Intent(getContext(), WatchService.class));
            call.resolve();
        } catch (Exception e) {
            call.reject("could not start watcher", e);
        }
    }

    @PluginMethod
    public void stop(PluginCall call) {
        getContext().getSharedPreferences(WatchService.PREFS, Context.MODE_PRIVATE).edit().remove("topic").apply();
        getContext().stopService(new Intent(getContext(), WatchService.class));
        call.resolve();
    }

    /** Opens the system screen that exempts the app from battery saving. */
    @PluginMethod
    public void batteryExemption(PluginCall call) {
        Context ctx = getContext();
        try {
            PowerManager pm = (PowerManager) ctx.getSystemService(Context.POWER_SERVICE);
            Intent intent;
            if (pm != null && pm.isIgnoringBatteryOptimizations(ctx.getPackageName())) {
                intent = new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS);
            } else {
                intent = new Intent(Settings.ACTION_REQUEST_IGNORE_BATTERY_OPTIMIZATIONS, Uri.parse("package:" + ctx.getPackageName()));
            }
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            ctx.startActivity(intent);
            call.resolve();
        } catch (Exception e) {
            try {
                Intent fallback = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, Uri.parse("package:" + ctx.getPackageName()));
                fallback.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
                ctx.startActivity(fallback);
                call.resolve();
            } catch (Exception e2) {
                call.reject("could not open settings", e2);
            }
        }
    }
}
