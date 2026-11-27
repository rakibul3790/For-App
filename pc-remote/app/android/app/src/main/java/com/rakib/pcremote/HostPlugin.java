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

    /* ── voice typing: speech to text with the phone's own recognizer ── */

    private android.speech.SpeechRecognizer recognizer;
    private PluginCall listenCall;

    @PluginMethod
    public void micPermission(PluginCall call) {
        if (ContextCompat.checkSelfPermission(getContext(), android.Manifest.permission.RECORD_AUDIO) == android.content.pm.PackageManager.PERMISSION_GRANTED) {
            call.resolve(new JSObject().put("granted", true));
            return;
        }
        requestPermissionForAlias("sound", call, "micDone");
    }

    @PermissionCallback
    private void micDone(PluginCall call) {
        boolean ok = ContextCompat.checkSelfPermission(getContext(), android.Manifest.permission.RECORD_AUDIO) == android.content.pm.PackageManager.PERMISSION_GRANTED;
        call.resolve(new JSObject().put("granted", ok));
    }

    /** Listens once; partial text arrives as "speech" events, the final text resolves the call. */
    @PluginMethod
    public void listen(PluginCall call) {
        if (ContextCompat.checkSelfPermission(getContext(), android.Manifest.permission.RECORD_AUDIO) != android.content.pm.PackageManager.PERMISSION_GRANTED) {
            call.reject("permission");
            return;
        }
        if (!android.speech.SpeechRecognizer.isRecognitionAvailable(getContext())) {
            call.reject("unavailable");
            return;
        }
        final String lang = call.getString("lang", "en-US");
        getActivity().runOnUiThread(() -> {
            try {
                if (recognizer != null) recognizer.destroy();
                if (listenCall != null) listenCall.reject("cancelled");
                listenCall = call;
                recognizer = android.speech.SpeechRecognizer.createSpeechRecognizer(getContext());
                recognizer.setRecognitionListener(new android.speech.RecognitionListener() {
                    long lastLevel;
                    @Override public void onReadyForSpeech(android.os.Bundle b) { notifyListeners("speech", new JSObject().put("state", "ready")); }
                    @Override public void onBeginningOfSpeech() {}
                    @Override public void onRmsChanged(float rms) {
                        long now = System.currentTimeMillis();
                        if (now - lastLevel > 80) { lastLevel = now; notifyListeners("speech", new JSObject().put("level", Math.max(0, Math.min(1, (rms + 2) / 12)))); }
                    }
                    @Override public void onBufferReceived(byte[] b) {}
                    @Override public void onEndOfSpeech() { notifyListeners("speech", new JSObject().put("state", "thinking")); }
                    @Override public void onError(int error) {
                        PluginCall c = listenCall; listenCall = null;
                        if (c == null) return;
                        if (error == android.speech.SpeechRecognizer.ERROR_NO_MATCH || error == android.speech.SpeechRecognizer.ERROR_SPEECH_TIMEOUT) c.resolve(new JSObject().put("text", ""));
                        else c.reject(error == android.speech.SpeechRecognizer.ERROR_NETWORK || error == android.speech.SpeechRecognizer.ERROR_NETWORK_TIMEOUT ? "network" : error == android.speech.SpeechRecognizer.ERROR_INSUFFICIENT_PERMISSIONS ? "permission" : "error " + error);
                    }
                    @Override public void onResults(android.os.Bundle b) {
                        PluginCall c = listenCall; listenCall = null;
                        java.util.ArrayList<String> r = b.getStringArrayList(android.speech.SpeechRecognizer.RESULTS_RECOGNITION);
                        if (c != null) c.resolve(new JSObject().put("text", r != null && !r.isEmpty() ? r.get(0) : ""));
                    }
                    @Override public void onPartialResults(android.os.Bundle b) {
                        java.util.ArrayList<String> r = b.getStringArrayList(android.speech.SpeechRecognizer.RESULTS_RECOGNITION);
                        if (r != null && !r.isEmpty()) notifyListeners("speech", new JSObject().put("partial", r.get(0)));
                    }
                    @Override public void onEvent(int t, android.os.Bundle b) {}
                });
                Intent i = new Intent(android.speech.RecognizerIntent.ACTION_RECOGNIZE_SPEECH);
                i.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE_MODEL, android.speech.RecognizerIntent.LANGUAGE_MODEL_FREE_FORM);
                i.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE, lang);
                i.putExtra(android.speech.RecognizerIntent.EXTRA_LANGUAGE_PREFERENCE, lang);
                i.putExtra(android.speech.RecognizerIntent.EXTRA_PARTIAL_RESULTS, true);
                i.putExtra(android.speech.RecognizerIntent.EXTRA_SPEECH_INPUT_COMPLETE_SILENCE_LENGTH_MILLIS, 1800L);
                recognizer.startListening(i);
            } catch (Exception e) {
                PluginCall c = listenCall; listenCall = null;
                if (c != null) c.reject(e.getMessage());
            }
        });
    }

    @PluginMethod
    public void stopListening(PluginCall call) {
        getActivity().runOnUiThread(() -> { try { if (recognizer != null) recognizer.stopListening(); } catch (Exception ignored) {} });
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

    /* ── things shared to PC Remote from other apps ── */

    static final String ACTION_RUN = "com.rakib.pcremote.RUN";
    static volatile String[] launch;                            // {device id, action id} from a home-screen shortcut
    private static final java.util.List<android.net.Uri> sharedUris = new java.util.ArrayList<>();
    private static String sharedText;

    static synchronized void shared(Context ctx, java.util.List<android.net.Uri> uris, String text) {
        sharedUris.clear();
        sharedUris.addAll(uris);
        sharedText = text;
    }

    /** What was shared: {text} or {files: [{id, name, size, mime}]}; empty once taken. */
    @PluginMethod
    public void takeShared(PluginCall call) {
        JSObject res = new JSObject();
        synchronized (HostPlugin.class) {
            if (sharedText != null) res.put("text", sharedText);
            JSArray files = new JSArray();
            android.content.ContentResolver cr = getContext().getContentResolver();
            for (int i = 0; i < sharedUris.size(); i++) {
                android.net.Uri u = sharedUris.get(i);
                String name = "file";
                long size = -1;
                try (android.database.Cursor c = cr.query(u, new String[] { android.provider.OpenableColumns.DISPLAY_NAME, android.provider.OpenableColumns.SIZE }, null, null, null)) {
                    if (c != null && c.moveToFirst()) {
                        if (!c.isNull(0)) name = c.getString(0);
                        if (!c.isNull(1)) size = c.getLong(1);
                    }
                } catch (Exception ignored) {}
                if (size < 0) {
                    try (android.content.res.AssetFileDescriptor fd = cr.openAssetFileDescriptor(u, "r")) { size = fd == null ? 0 : fd.getLength(); } catch (Exception ignored) {}
                }
                JSObject f = new JSObject();
                f.put("id", "s" + i + ":" + u.toString());
                f.put("name", name);
                f.put("size", Math.max(0, size));
                f.put("mime", cr.getType(u));
                files.put(f);
            }
            res.put("files", files);
            sharedText = null;
        }
        call.resolve(res);
    }

    private static final java.util.concurrent.ConcurrentHashMap<String, java.io.InputStream> readers = new java.util.concurrent.ConcurrentHashMap<>();

    /** Reads the next piece (base64) of a shared file; {data, done}. */
    @PluginMethod
    public void readShared(PluginCall call) {
        String id = call.getString("id", "");
        int max = call.getInt("max", 256 * 1024);
        try {
            java.io.InputStream in = readers.get(id);
            if (in == null) {
                in = getContext().getContentResolver().openInputStream(android.net.Uri.parse(id.substring(id.indexOf(':') + 1)));
                readers.put(id, in);
            }
            byte[] buf = new byte[max];
            int n = 0;
            while (n < max) {
                int r = in.read(buf, n, max - n);
                if (r < 0) break;
                n += r;
            }
            boolean done = n < max;
            if (done) { in.close(); readers.remove(id); }
            JSObject res = new JSObject();
            res.put("data", android.util.Base64.encodeToString(buf, 0, n, android.util.Base64.NO_WRAP));
            res.put("done", done);
            call.resolve(res);
        } catch (Exception e) {
            readers.remove(id);
            call.reject("could not read the shared file");
        }
    }

    @PluginMethod
    public void doneShared(PluginCall call) {
        synchronized (HostPlugin.class) { sharedUris.clear(); }
        for (java.io.InputStream in : readers.values()) { try { in.close(); } catch (Exception ignored) {} }
        readers.clear();
        call.resolve();
    }

    /* ── home-screen shortcuts ── */

    @PluginMethod
    public void takeLaunch(PluginCall call) {
        JSObject res = new JSObject();
        String[] l = launch;
        launch = null;
        if (l != null) { res.put("device", l[0]); res.put("action", l[1]); }
        call.resolve(res);
    }

    /** Asks the launcher to pin a shortcut that runs one quick action. */
    @PluginMethod
    public void pinShortcut(PluginCall call) {
        Context ctx = getContext();
        try {
            if (!androidx.core.content.pm.ShortcutManagerCompat.isRequestPinShortcutSupported(ctx)) { call.reject("this home screen does not take shortcuts"); return; }
            String device = call.getString("device", ""), action = call.getString("action", ""), label = call.getString("label", "Action");
            Intent i = new Intent(ctx, MainActivity.class).setAction(ACTION_RUN).putExtra("device", device).putExtra("action", action)
                .addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_CLEAR_TOP);
            androidx.core.graphics.drawable.IconCompat icon = null;
            String img = call.getString("icon", "");
            if (img != null && img.startsWith("data:image/") && !img.startsWith("data:image/svg")) {
                byte[] raw = android.util.Base64.decode(img.substring(img.indexOf(',') + 1), android.util.Base64.DEFAULT);
                android.graphics.Bitmap src = android.graphics.BitmapFactory.decodeByteArray(raw, 0, raw.length);
                if (src != null) {
                    // logos sit on a white rounded card so they look right on any home screen
                    int s = 192;
                    android.graphics.Bitmap b = android.graphics.Bitmap.createBitmap(s, s, android.graphics.Bitmap.Config.ARGB_8888);
                    android.graphics.Canvas cv = new android.graphics.Canvas(b);
                    android.graphics.Paint p = new android.graphics.Paint(android.graphics.Paint.ANTI_ALIAS_FLAG | android.graphics.Paint.FILTER_BITMAP_FLAG);
                    p.setColor(0xFFFFFFFF);
                    cv.drawRoundRect(new android.graphics.RectF(0, 0, s, s), 44, 44, p);
                    int pad = 36;
                    cv.drawBitmap(src, null, new android.graphics.Rect(pad, pad, s - pad, s - pad), p);
                    icon = androidx.core.graphics.drawable.IconCompat.createWithBitmap(b);
                }
            }
            if (icon == null) icon = androidx.core.graphics.drawable.IconCompat.createWithResource(ctx, R.mipmap.ic_launcher);
            androidx.core.content.pm.ShortcutInfoCompat info = new androidx.core.content.pm.ShortcutInfoCompat.Builder(ctx, "qa-" + device + "-" + action)
                .setShortLabel(label.length() > 24 ? label.substring(0, 24) : label).setLongLabel(label).setIcon(icon).setIntent(i).build();
            androidx.core.content.pm.ShortcutManagerCompat.requestPinShortcut(ctx, info, null);
            call.resolve();
        } catch (Exception e) {
            call.reject("could not add the shortcut");
        }
    }

    /** Shares a saved file (content:// uri) with another app. */
    @PluginMethod
    public void shareUri(PluginCall call) {
        try {
            android.net.Uri uri = android.net.Uri.parse(call.getString("uri", ""));
            Intent send = new Intent(Intent.ACTION_SEND).setType(call.getString("mime", "*/*")).putExtra(Intent.EXTRA_STREAM, uri)
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
            Intent chooser = Intent.createChooser(send, null).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_GRANT_READ_URI_PERMISSION);
            getContext().startActivity(chooser);
            call.resolve();
        } catch (Exception e) {
            call.reject("could not share it");
        }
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
    public void volumeKeys(PluginCall call) {
        MainActivity.volumeKeysToWeb = call.getBoolean("on", false);
        call.resolve();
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
