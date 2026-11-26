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
    permissions = {
        @Permission(alias = "storage", strings = { android.Manifest.permission.READ_EXTERNAL_STORAGE, android.Manifest.permission.WRITE_EXTERNAL_STORAGE }),
        @Permission(alias = "sound", strings = { android.Manifest.permission.RECORD_AUDIO })
    }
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

    /** Lets this phone send what it plays to the main phone (asked once). */
    @PluginMethod
    public void requestSound(PluginCall call) {
        if (Build.VERSION.SDK_INT < 29) { call.reject("needs Android 10"); return; }
        requestPermissionForAlias("sound", call, "soundDone");
    }

    @PermissionCallback
    private void soundDone(PluginCall call) {
        call.resolve();
    }

    /* ── the main phone's own save folder (Android's folder picker) ── */

    /** Lets the owner choose a folder; Android remembers the permission. Resolves {uri, name}. */
    @PluginMethod
    public void pickFolder(PluginCall call) {
        Intent i = new Intent(Intent.ACTION_OPEN_DOCUMENT_TREE);
        i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION | Intent.FLAG_GRANT_PERSISTABLE_URI_PERMISSION);
        String start = call.getString("start", "");
        if (Build.VERSION.SDK_INT >= 26 && start != null && !start.isEmpty()) {
            try {
                android.net.Uri tree = android.net.Uri.parse(start);
                i.putExtra(android.provider.DocumentsContract.EXTRA_INITIAL_URI,
                    android.provider.DocumentsContract.buildDocumentUriUsingTree(tree, android.provider.DocumentsContract.getTreeDocumentId(tree)));
            } catch (Exception ignored) {}
        }
        try {
            startActivityForResult(call, i, "folderPicked");
        } catch (Exception e) {
            call.reject("no folder picker on this phone", e);
        }
    }

    @ActivityCallback
    private void folderPicked(PluginCall call, ActivityResult result) {
        if (call == null) return;
        if (result.getResultCode() != Activity.RESULT_OK || result.getData() == null || result.getData().getData() == null) {
            call.reject("cancelled");
            return;
        }
        android.net.Uri tree = result.getData().getData();
        try {
            getContext().getContentResolver().takePersistableUriPermission(tree, Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_GRANT_WRITE_URI_PERMISSION);
        } catch (Exception ignored) {}
        JSObject res = new JSObject();
        res.put("uri", tree.toString());
        res.put("name", folderName(tree));
        call.resolve(res);
    }

    private String folderName(android.net.Uri tree) {
        try {
            androidx.documentfile.provider.DocumentFile d = androidx.documentfile.provider.DocumentFile.fromTreeUri(getContext(), tree);
            String id = android.provider.DocumentsContract.getTreeDocumentId(tree); // e.g. primary:Pictures/Work
            String rel = id.contains(":") ? id.substring(id.indexOf(':') + 1) : id;
            if (!rel.isEmpty()) return rel;
            return d != null && d.getName() != null ? d.getName() : "Folder";
        } catch (Exception e) {
            return "Folder";
        }
    }

    /** Is a saved folder still usable? */
    @PluginMethod
    public void folderOk(PluginCall call) {
        boolean ok = false;
        try {
            androidx.documentfile.provider.DocumentFile d = androidx.documentfile.provider.DocumentFile.fromTreeUri(getContext(), android.net.Uri.parse(call.getString("uri", "")));
            ok = d != null && d.canWrite();
        } catch (Exception ignored) {}
        JSObject res = new JSObject();
        res.put("ok", ok);
        call.resolve(res);
    }

    private static final java.util.concurrent.ConcurrentHashMap<String, java.io.OutputStream> writers = new java.util.concurrent.ConcurrentHashMap<>();
    private static final java.util.concurrent.ConcurrentHashMap<String, android.net.Uri> written = new java.util.concurrent.ConcurrentHashMap<>();

    /** Creates path ("sub/folder/name.ext") inside the chosen folder; resolves {id}. A free name is used if it exists. */
    @PluginMethod
    public void fileOpen(PluginCall call) {
        String treeUri = call.getString("uri", ""), path = call.getString("path", "file"), mime = call.getString("mime", "application/octet-stream");
        new Thread(() -> {
            try {
                androidx.documentfile.provider.DocumentFile dir = androidx.documentfile.provider.DocumentFile.fromTreeUri(getContext(), android.net.Uri.parse(treeUri));
                if (dir == null || !dir.canWrite()) throw new java.io.IOException("folder not writable");
                String[] parts = path.replace('\\', '/').split("/");
                for (int i = 0; i < parts.length - 1; i++) {
                    if (parts[i].isEmpty() || parts[i].equals("..") || parts[i].equals(".")) continue;
                    androidx.documentfile.provider.DocumentFile sub = dir.findFile(parts[i]);
                    dir = sub != null && sub.isDirectory() ? sub : dir.createDirectory(parts[i]);
                    if (dir == null) throw new java.io.IOException("could not make folder");
                }
                String name = parts[parts.length - 1];
                String base = name, ext = "";
                int dot = name.lastIndexOf('.');
                if (dot > 0) { base = name.substring(0, dot); ext = name.substring(dot); }
                String candidate = name;
                for (int n = 1; dir.findFile(candidate) != null; n++) candidate = base + " (" + n + ")" + ext;
                androidx.documentfile.provider.DocumentFile f = dir.createFile(mime, candidate);
                if (f == null) throw new java.io.IOException("could not make file");
                java.io.OutputStream os = getContext().getContentResolver().openOutputStream(f.getUri(), "w");
                String id = Long.toHexString(System.nanoTime());
                writers.put(id, os);
                written.put(id, f.getUri());
                JSObject res = new JSObject();
                res.put("id", id);
                res.put("name", f.getName());
                call.resolve(res);
            } catch (Exception e) {
                call.reject(e.getMessage() == null ? "could not save" : e.getMessage());
            }
        }, "pcr-file-open").start();
    }

    @PluginMethod
    public void fileWrite(PluginCall call) {
        java.io.OutputStream os = writers.get(call.getString("id", ""));
        if (os == null) { call.reject("not open"); return; }
        try {
            os.write(android.util.Base64.decode(call.getString("data", ""), android.util.Base64.DEFAULT));
            call.resolve();
        } catch (Exception e) {
            call.reject("write failed");
        }
    }

    @PluginMethod
    public void fileClose(PluginCall call) {
        String id = call.getString("id", "");
        boolean keep = !Boolean.FALSE.equals(call.getBoolean("keep", true));
        java.io.OutputStream os = writers.remove(id);
        android.net.Uri uri = written.remove(id);
        try { if (os != null) os.close(); } catch (Exception ignored) {}
        if (!keep && uri != null) {
            try { android.provider.DocumentsContract.deleteDocument(getContext().getContentResolver(), uri); } catch (Exception ignored) {}
        }
        JSObject res = new JSObject();
        res.put("uri", uri == null ? "" : uri.toString());
        call.resolve(res);
    }

    /** Opens a saved file with the phone's own viewer. */
    @PluginMethod
    public void openFile(PluginCall call) {
        try {
            android.net.Uri uri = android.net.Uri.parse(call.getString("uri", ""));
            Intent i = new Intent(Intent.ACTION_VIEW).setDataAndType(uri, call.getString("mime", "*/*"))
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION | Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(i);
            call.resolve();
        } catch (Exception e) {
            call.reject("no app can open it");
        }
    }

    /* ── this phone's clipboard ── */

    @PluginMethod
    public void clipText(PluginCall call) {
        final String text = call.getString("text", "");
        getActivity().runOnUiThread(() -> {
            android.content.ClipboardManager cm = (android.content.ClipboardManager) getContext().getSystemService(Context.CLIPBOARD_SERVICE);
            cm.setPrimaryClip(android.content.ClipData.newPlainText("PC Remote", text));
            call.resolve();
        });
    }

    /** Puts a picture (PNG, base64) on this phone's clipboard. */
    @PluginMethod
    public void clipImage(PluginCall call) {
        try {
            byte[] png = android.util.Base64.decode(call.getString("data", ""), android.util.Base64.DEFAULT);
            java.io.File dir = new java.io.File(getContext().getCacheDir(), "clip");
            dir.mkdirs();
            java.io.File f = new java.io.File(dir, "clipboard.png");
            try (java.io.FileOutputStream os = new java.io.FileOutputStream(f)) { os.write(png); }
            android.net.Uri uri = androidx.core.content.FileProvider.getUriForFile(getContext(), getContext().getPackageName() + ".fileprovider", f);
            getActivity().runOnUiThread(() -> {
                android.content.ClipboardManager cm = (android.content.ClipboardManager) getContext().getSystemService(Context.CLIPBOARD_SERVICE);
                cm.setPrimaryClip(android.content.ClipData.newUri(getContext().getContentResolver(), "Picture", uri));
                call.resolve();
            });
        } catch (Exception e) {
            call.reject("could not copy the picture");
        }
    }

    @PluginMethod
    public void status(PluginCall call) {
        Context ctx = getContext();
        JSObject res = new JSObject();
        res.put("accessibility", accessibilityEnabled(ctx));
        res.put("running", HostService.running);
        res.put("files", filesAllowed(ctx));
        res.put("sound", HostExtras.soundAllowed(ctx));
        res.put("soundPossible", Build.VERSION.SDK_INT >= 29);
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
