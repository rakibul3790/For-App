package com.rakib.pcremote;

import android.app.Activity;
import android.content.Context;
import android.content.Intent;
import android.content.pm.ApplicationInfo;
import android.os.Bundle;

import androidx.activity.OnBackPressedCallback;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {
    private ActivityResultLauncher<Intent> testCapture;

    @Override
    protected void onNewIntent(Intent intent) {
        super.onNewIntent(intent);
        setIntent(intent);
        takeIntent(intent);
    }

    /** Things shared to PC Remote from other apps, and taps on home-screen shortcuts. */
    private void takeIntent(Intent intent) {
        if (intent == null || intent.getAction() == null) return;
        String a = intent.getAction();
        try {
            if (Intent.ACTION_SEND.equals(a) || Intent.ACTION_SEND_MULTIPLE.equals(a)) {
                java.util.ArrayList<android.net.Uri> uris = new java.util.ArrayList<>();
                if (Intent.ACTION_SEND_MULTIPLE.equals(a)) {
                    java.util.ArrayList<android.net.Uri> list = intent.getParcelableArrayListExtra(Intent.EXTRA_STREAM);
                    if (list != null) uris.addAll(list);
                } else {
                    android.net.Uri u = intent.getParcelableExtra(Intent.EXTRA_STREAM);
                    if (u != null) uris.add(u);
                }
                HostPlugin.shared(this, uris, uris.isEmpty() ? intent.getStringExtra(Intent.EXTRA_TEXT) : null);
                notifyWeb("pcrShare");
            } else if (HostPlugin.ACTION_RUN.equals(a)) {
                HostPlugin.launch = new String[] { intent.getStringExtra("device"), intent.getStringExtra("action") };
                notifyWeb("pcrLaunch");
            }
        } catch (Exception ignored) {}
        intent.setAction(Intent.ACTION_MAIN);               // handle it once only
    }

    /** While the presentation remote is open, the volume keys change slides instead of the volume. */
    static volatile boolean volumeKeysToWeb;

    @Override
    public boolean dispatchKeyEvent(android.view.KeyEvent e) {
        int k = e.getKeyCode();
        if (volumeKeysToWeb && (k == android.view.KeyEvent.KEYCODE_VOLUME_UP || k == android.view.KeyEvent.KEYCODE_VOLUME_DOWN)) {
            if (e.getAction() == android.view.KeyEvent.ACTION_DOWN && e.getRepeatCount() == 0) {
                notifyWeb(k == android.view.KeyEvent.KEYCODE_VOLUME_UP ? "pcrVolUp" : "pcrVolDown");
            }
            return true;
        }
        return super.dispatchKeyEvent(e);
    }

    private void notifyWeb(String event) {
        try {
            if (getBridge() != null) getBridge().triggerWindowJSEvent(event);
        } catch (Exception ignored) {}
    }

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(WatchPlugin.class);
        registerPlugin(HostPlugin.class);
        super.onCreate(savedInstanceState);

        // Back button: let the app go one page back; only leave (to the background) from its first page.
        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                try {
                    getBridge().getWebView().evaluateJavascript("(window.__pcrBack && window.__pcrBack()) ? 'handled' : 'leave'", value -> {
                        if (value == null || !value.contains("handled")) moveTaskToBack(true);
                    });
                } catch (Exception e) {
                    moveTaskToBack(true);
                }
            }
        });

        takeIntent(getIntent());

        // Automated tests of debug builds start sharing without tapping through the app:
        //   am start -n com.rakib.pcremote/.MainActivity --ez autohost true --es code XXXX-…
        testCapture = registerForActivityResult(new ActivityResultContracts.StartActivityForResult(), result -> {
            if (result.getResultCode() == Activity.RESULT_OK && result.getData() != null) {
                HostPlugin.launchService(this, result.getResultCode(), result.getData());
            }
        });
        boolean debuggable = (getApplicationInfo().flags & ApplicationInfo.FLAG_DEBUGGABLE) != 0;
        Intent intent = getIntent();
        if (debuggable && intent != null && intent.getBooleanExtra("autohost", false) && !HostService.running) {
            String code = intent.getStringExtra("code");
            if (code != null) getSharedPreferences(HostService.PREFS, Context.MODE_PRIVATE).edit().putString("code", code).apply();
            getWindow().getDecorView().postDelayed(() -> testCapture.launch(HostPlugin.captureIntent(this)), 1500);
        }
    }
}
