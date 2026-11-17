package com.rakib.secondspace;

import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.media.AudioManager;
import android.net.ConnectivityManager;
import android.net.Network;
import android.net.NetworkCapabilities;
import android.os.BatteryManager;
import android.view.WindowManager;
import android.webkit.CookieManager;

import androidx.annotation.NonNull;
import androidx.biometric.BiometricManager;
import androidx.biometric.BiometricPrompt;
import androidx.core.content.ContextCompat;
import androidx.fragment.app.FragmentActivity;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

@CapacitorPlugin(name = "Stealth")
public class StealthPlugin extends Plugin {

    private static final int AUTHENTICATORS = BiometricManager.Authenticators.BIOMETRIC_STRONG;

    @PluginMethod
    public void enterImmersive(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            ((MainActivity) getActivity()).enterImmersive();
            call.resolve();
        });
    }

    @PluginMethod
    public void suspendKill(PluginCall call) {
        MainActivity.killSuspended = true;
        call.resolve();
    }

    @PluginMethod
    public void resumeKill(PluginCall call) {
        MainActivity.killSuspended = false;
        call.resolve();
    }

    @PluginMethod
    public void panicExit(PluginCall call) {
        call.resolve();
        getActivity().runOnUiThread(() -> {
            MainActivity.killSuspended = false;
            CookieManager.getInstance().flush();
            getActivity().finishAndRemoveTask();
        });
    }

    @PluginMethod
    public void biometricAvailable(PluginCall call) {
        int r = BiometricManager.from(getContext()).canAuthenticate(AUTHENTICATORS);
        JSObject ret = new JSObject();
        ret.put("available", r == BiometricManager.BIOMETRIC_SUCCESS);
        call.resolve(ret);
    }

    @PluginMethod
    public void authenticate(PluginCall call) {
        String title = call.getString("title", "Second Space");
        String subtitle = call.getString("subtitle", "");
        getActivity().runOnUiThread(() -> {
            BiometricPrompt prompt = new BiometricPrompt(
                (FragmentActivity) getActivity(),
                ContextCompat.getMainExecutor(getContext()),
                new BiometricPrompt.AuthenticationCallback() {
                    @Override
                    public void onAuthenticationSucceeded(@NonNull BiometricPrompt.AuthenticationResult result) {
                        JSObject ret = new JSObject();
                        ret.put("success", true);
                        call.resolve(ret);
                    }

                    @Override
                    public void onAuthenticationError(int code, @NonNull CharSequence msg) {
                        JSObject ret = new JSObject();
                        ret.put("success", false);
                        ret.put("error", msg.toString());
                        call.resolve(ret);
                    }
                    // onAuthenticationFailed = wrong finger; the prompt stays open and lets the user retry.
                });
            BiometricPrompt.PromptInfo info = new BiometricPrompt.PromptInfo.Builder()
                .setTitle(title)
                .setSubtitle(subtitle)
                .setNegativeButtonText("Use PIN")
                .setAllowedAuthenticators(AUTHENTICATORS)
                .setConfirmationRequired(false)
                .build();
            prompt.authenticate(info);
        });
    }

    @PluginMethod
    public void setBrightness(PluginCall call) {
        float v = call.getFloat("value", -1f);
        getActivity().runOnUiThread(() -> {
            WindowManager.LayoutParams lp = getActivity().getWindow().getAttributes();
            lp.screenBrightness = v < 0 ? WindowManager.LayoutParams.BRIGHTNESS_OVERRIDE_NONE : Math.max(0.01f, Math.min(1f, v));
            getActivity().getWindow().setAttributes(lp);
            call.resolve();
        });
    }

    private AudioManager audio() {
        return (AudioManager) getContext().getSystemService(Context.AUDIO_SERVICE);
    }

    @PluginMethod
    public void getVolume(PluginCall call) {
        AudioManager am = audio();
        int max = am.getStreamMaxVolume(AudioManager.STREAM_MUSIC);
        JSObject ret = new JSObject();
        ret.put("value", max == 0 ? 0 : (double) am.getStreamVolume(AudioManager.STREAM_MUSIC) / max);
        call.resolve(ret);
    }

    @PluginMethod
    public void setVolume(PluginCall call) {
        float v = call.getFloat("value", 0.5f);
        AudioManager am = audio();
        int max = am.getStreamMaxVolume(AudioManager.STREAM_MUSIC);
        try {
            am.setStreamVolume(AudioManager.STREAM_MUSIC, Math.round(Math.max(0f, Math.min(1f, v)) * max), 0);
        } catch (SecurityException ignored) { /* Do Not Disturb may block it */ }
        call.resolve();
    }

    @PluginMethod
    public void getStatus(PluginCall call) {
        Intent b = getContext().registerReceiver(null, new IntentFilter(Intent.ACTION_BATTERY_CHANGED));
        double level = 1;
        boolean charging = false;
        if (b != null) {
            int l = b.getIntExtra(BatteryManager.EXTRA_LEVEL, -1);
            int s = b.getIntExtra(BatteryManager.EXTRA_SCALE, 100);
            if (l >= 0 && s > 0) level = (double) l / s;
            int st = b.getIntExtra(BatteryManager.EXTRA_STATUS, -1);
            charging = st == BatteryManager.BATTERY_STATUS_CHARGING || st == BatteryManager.BATTERY_STATUS_FULL;
        }
        boolean online = false, wifi = false;
        ConnectivityManager cm = (ConnectivityManager) getContext().getSystemService(Context.CONNECTIVITY_SERVICE);
        if (cm != null) {
            Network n = cm.getActiveNetwork();
            NetworkCapabilities caps = n == null ? null : cm.getNetworkCapabilities(n);
            if (caps != null) {
                online = caps.hasCapability(NetworkCapabilities.NET_CAPABILITY_INTERNET);
                wifi = caps.hasTransport(NetworkCapabilities.TRANSPORT_WIFI);
            }
        }
        JSObject ret = new JSObject();
        ret.put("battery", level);
        ret.put("charging", charging);
        ret.put("online", online);
        ret.put("wifi", wifi);
        call.resolve(ret);
    }
}
