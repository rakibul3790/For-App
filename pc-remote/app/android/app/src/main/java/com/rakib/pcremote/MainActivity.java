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
