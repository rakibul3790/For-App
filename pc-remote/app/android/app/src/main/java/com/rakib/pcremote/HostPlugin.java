package com.rakib.pcremote;

import android.app.Activity;
import android.content.ComponentName;
import android.content.Context;
import android.content.Intent;
import android.media.projection.MediaProjectionConfig;
import android.media.projection.MediaProjectionManager;
import android.os.Build;
import android.provider.Settings;

import androidx.activity.result.ActivityResult;
import androidx.core.content.ContextCompat;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.ActivityCallback;
import com.getcapacitor.annotation.CapacitorPlugin;

/** Lets the app's interface set this phone up as a controlled device. */
@CapacitorPlugin(name = "Host")
public class HostPlugin extends Plugin {

    static boolean accessibilityEnabled(Context ctx) {
        if (ControlService.instance != null) return true;
        try {
            String enabled = Settings.Secure.getString(ctx.getContentResolver(), Settings.Secure.ENABLED_ACCESSIBILITY_SERVICES);
            String me = new ComponentName(ctx, ControlService.class).flattenToString();
            return enabled != null && enabled.contains(me);
        } catch (Exception e) {
            return false;
        }
    }

    static Intent captureIntent(Context ctx) {
        MediaProjectionManager mpm = (MediaProjectionManager) ctx.getSystemService(Context.MEDIA_PROJECTION_SERVICE);
        if (Build.VERSION.SDK_INT >= 34) {
            return mpm.createScreenCaptureIntent(MediaProjectionConfig.createConfigForDefaultDisplay());   // whole screen, not one app
        }
        return mpm.createScreenCaptureIntent();
    }

    static void launchService(Context ctx, int resultCode, Intent data) {
        Intent i = new Intent(ctx, HostService.class);
        i.putExtra("resultCode", resultCode);
        i.putExtra("data", data);
        ContextCompat.startForegroundService(ctx, i);
    }

    /** Colours the system bars to match the app's light or dark theme. */
    @PluginMethod
    public void theme(PluginCall call) {
        final boolean dark = Boolean.TRUE.equals(call.getBoolean("dark", true));
        final int color;
        try {
            color = android.graphics.Color.parseColor(call.getString("color", "#08090b"));
        } catch (Exception e) {
            call.reject("bad color");
            return;
        }
        getActivity().runOnUiThread(() -> {
            try {
                android.view.Window w = getActivity().getWindow();
                w.getDecorView().setBackgroundColor(color);
                w.setStatusBarColor(color);
                w.setNavigationBarColor(color);
                androidx.core.view.WindowInsetsControllerCompat c = androidx.core.view.WindowCompat.getInsetsController(w, w.getDecorView());
                c.setAppearanceLightStatusBars(!dark);
                c.setAppearanceLightNavigationBars(!dark);
            } catch (Exception ignored) {}
        });
        call.resolve();
    }

    @PluginMethod
    public void status(PluginCall call) {
        Context ctx = getContext();
        JSObject res = new JSObject();
        res.put("accessibility", accessibilityEnabled(ctx));
        res.put("running", HostService.running);
        res.put("code", HostService.code(ctx));
        res.put("name", HostService.deviceName(ctx));
        res.put("clients", HostService.clients.get());
        JSArray lan = new JSArray();
        for (String a : HostService.lanAddresses()) lan.put(a);
        res.put("lan", lan);
        call.resolve(res);
    }

    @PluginMethod
    public void openAccessibility(PluginCall call) {
        try {
            getContext().startActivity(new Intent(Settings.ACTION_ACCESSIBILITY_SETTINGS).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            call.resolve();
        } catch (Exception e) {
            call.reject("could not open settings", e);
        }
    }

    @PluginMethod
    public void start(PluginCall call) {
        if (HostService.running) {
            call.resolve();
            return;
        }
        try {
            startActivityForResult(call, captureIntent(getContext()), "captureResult");
        } catch (Exception e) {
            call.reject("screen capture is not available", e);
        }
    }

    @ActivityCallback
    private void captureResult(PluginCall call, ActivityResult result) {
        if (call == null) return;
        if (result.getResultCode() != Activity.RESULT_OK || result.getData() == null) {
            call.reject("screen capture was not allowed");
            return;
        }
        try {
            launchService(getContext(), result.getResultCode(), result.getData());
            call.resolve();
        } catch (Exception e) {
            call.reject("could not start sharing", e);
        }
    }

    @PluginMethod
    public void stop(PluginCall call) {
        getContext().stopService(new Intent(getContext(), HostService.class));
        HostService.running = false;
        call.resolve();
    }
}
