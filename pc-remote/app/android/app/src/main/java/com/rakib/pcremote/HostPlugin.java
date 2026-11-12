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
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

/** Lets the app's interface set this phone up as a controlled device. */
@CapacitorPlugin(
    name = "Host",
    permissions = { @Permission(alias = "storage", strings = { android.Manifest.permission.READ_EXTERNAL_STORAGE, android.Manifest.permission.WRITE_EXTERNAL_STORAGE }) }
)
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

    static boolean filesAllowed(Context ctx) {
        if (Build.VERSION.SDK_INT >= 30) return android.os.Environment.isExternalStorageManager();
        return ctx.checkSelfPermission(android.Manifest.permission.WRITE_EXTERNAL_STORAGE) == android.content.pm.PackageManager.PERMISSION_GRANTED;
    }

    /** Opens this app's "App info" page — where "Allow restricted settings" lives. */
    @PluginMethod
    public void openAppInfo(PluginCall call) {
        try {
            Intent i = new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS, android.net.Uri.parse("package:" + getContext().getPackageName()));
            getContext().startActivity(i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
            call.resolve();
        } catch (Exception e) {
            call.reject("could not open settings", e);
        }
    }

    /** Asks for access to the phone's files, so the main phone can browse and transfer them. */
    @PluginMethod
    public void requestFiles(PluginCall call) {
        try {
            if (Build.VERSION.SDK_INT >= 30) {
                Intent i = new Intent(Settings.ACTION_MANAGE_APP_ALL_FILES_ACCESS_PERMISSION, android.net.Uri.parse("package:" + getContext().getPackageName()));
                try {
                    getContext().startActivity(i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
                } catch (Exception e) {
                    getContext().startActivity(new Intent(Settings.ACTION_MANAGE_ALL_FILES_ACCESS_PERMISSION).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK));
                }
                call.resolve();
            } else {
                requestPermissionForAlias("storage", call, "storageDone");
            }
        } catch (Exception e) {
            call.reject("could not open settings", e);
        }
    }

    @PermissionCallback
    private void storageDone(PluginCall call) {
        call.resolve();
    }

    /** Sends "wake up" packets to a PC on the local network. targets: JSON [{mac, bcast}]. */
    @PluginMethod
    public void wol(PluginCall call) {
        final String targets = call.getString("targets", "[]");
        new Thread(() -> {
            int sent = 0;
            try (java.net.DatagramSocket socket = new java.net.DatagramSocket()) {
                socket.setBroadcast(true);
                org.json.JSONArray list = new org.json.JSONArray(targets);
                for (int i = 0; i < list.length(); i++) {
                    org.json.JSONObject t = list.getJSONObject(i);
                    String[] parts = t.optString("mac").split("[:-]");
                    if (parts.length != 6) continue;
                    byte[] packet = new byte[102];
                    java.util.Arrays.fill(packet, 0, 6, (byte) 0xFF);
                    for (int r = 0; r < 16; r++) {
                        for (int b = 0; b < 6; b++) packet[6 + r * 6 + b] = (byte) Integer.parseInt(parts[b], 16);
                    }
                    for (String host : new String[] { t.optString("bcast", "255.255.255.255"), "255.255.255.255" }) {
                        for (int port : new int[] { 9, 7 }) {
                            try {
                                socket.send(new java.net.DatagramPacket(packet, packet.length, java.net.InetAddress.getByName(host), port));
                                sent++;
                            } catch (Exception ignored) {}
                        }
                    }
                }
            } catch (Exception ignored) {}
            if (sent > 0) call.resolve(); else call.reject("nothing could be sent");
        }, "pcr-wol").start();
    }

    /** Saves a PNG (base64) into the phone's gallery under Pictures/PCRemote. */
    @PluginMethod
    public void saveImage(PluginCall call) {
        final String name = call.getString("name", "screenshot.png");
        final String data = call.getString("data", "");
        new Thread(() -> {
            try {
                byte[] png = android.util.Base64.decode(data, android.util.Base64.DEFAULT);
                android.content.ContentResolver cr = getContext().getContentResolver();
                if (Build.VERSION.SDK_INT >= 29) {
                    android.content.ContentValues v = new android.content.ContentValues();
                    v.put(android.provider.MediaStore.Images.Media.DISPLAY_NAME, name);
                    v.put(android.provider.MediaStore.Images.Media.MIME_TYPE, "image/png");
                    v.put(android.provider.MediaStore.Images.Media.RELATIVE_PATH, "Pictures/PCRemote");
                    android.net.Uri uri = cr.insert(android.provider.MediaStore.Images.Media.EXTERNAL_CONTENT_URI, v);
                    if (uri == null) throw new java.io.IOException("no place to save");
                    try (java.io.OutputStream os = cr.openOutputStream(uri)) {
                        os.write(png);
                    }
                } else {
                    android.graphics.Bitmap bmp = android.graphics.BitmapFactory.decodeByteArray(png, 0, png.length);
                    if (android.provider.MediaStore.Images.Media.insertImage(cr, bmp, name, "PC Remote") == null) throw new java.io.IOException("not saved");
                }
                call.resolve();
            } catch (Exception e) {
                call.reject("could not save the picture", e);
            }
        }, "pcr-save").start();
    }

    /** Asks for fingerprint / face / screen lock. Resolves {available:false} when the phone has no lock set up. */
    @PluginMethod
    public void authenticate(PluginCall call) {
        final String reason = call.getString("reason", "Unlock PC Remote");
        final int allowed = androidx.biometric.BiometricManager.Authenticators.BIOMETRIC_WEAK | androidx.biometric.BiometricManager.Authenticators.DEVICE_CREDENTIAL;
        getActivity().runOnUiThread(() -> {
            try {
                int state = androidx.biometric.BiometricManager.from(getContext()).canAuthenticate(allowed);
                if (state != androidx.biometric.BiometricManager.BIOMETRIC_SUCCESS) {
                    JSObject res = new JSObject();
                    res.put("available", false);
                    call.resolve(res);
                    return;
                }
                androidx.biometric.BiometricPrompt prompt = new androidx.biometric.BiometricPrompt(getActivity(), ContextCompat.getMainExecutor(getContext()),
                    new androidx.biometric.BiometricPrompt.AuthenticationCallback() {
                        @Override
                        public void onAuthenticationSucceeded(androidx.biometric.BiometricPrompt.AuthenticationResult result) {
                            JSObject res = new JSObject();
                            res.put("available", true);
                            call.resolve(res);
                        }

                        @Override
                        public void onAuthenticationError(int code, CharSequence message) {
                            call.reject(String.valueOf(message));
                        }
                    });
                prompt.authenticate(new androidx.biometric.BiometricPrompt.PromptInfo.Builder()
                    .setTitle("PC Remote").setSubtitle(reason).setAllowedAuthenticators(allowed).build());
            } catch (Exception e) {
                call.reject("could not ask", e);
            }
        });
    }

    /** mode: landscape | portrait | auto */
    @PluginMethod
    public void orientation(PluginCall call) {
        final String mode = call.getString("mode", "auto");
        getActivity().runOnUiThread(() -> {
            try {
                int o = "landscape".equals(mode) ? android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_LANDSCAPE
                    : "portrait".equals(mode) ? android.content.pm.ActivityInfo.SCREEN_ORIENTATION_SENSOR_PORTRAIT
                    : android.content.pm.ActivityInfo.SCREEN_ORIENTATION_UNSPECIFIED;
                getActivity().setRequestedOrientation(o);
            } catch (Exception ignored) {}
        });
        call.resolve();
    }

    /** Hides or shows the system bars for a full-screen remote view. */
    @PluginMethod
    public void immersive(PluginCall call) {
        final boolean on = Boolean.TRUE.equals(call.getBoolean("on", false));
        getActivity().runOnUiThread(() -> {
            try {
                android.view.Window w = getActivity().getWindow();
                androidx.core.view.WindowInsetsControllerCompat c = androidx.core.view.WindowCompat.getInsetsController(w, w.getDecorView());
                if (on) {
                    c.setSystemBarsBehavior(androidx.core.view.WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
                    c.hide(androidx.core.view.WindowInsetsCompat.Type.systemBars());
                } else {
                    c.show(androidx.core.view.WindowInsetsCompat.Type.systemBars());
                }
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
        res.put("files", filesAllowed(ctx));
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
