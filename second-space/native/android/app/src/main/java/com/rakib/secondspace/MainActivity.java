package com.rakib.secondspace;

import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;
import android.view.WindowManager;

import android.view.View;

import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;

/**
 * Second Space host activity.
 *  - FLAG_SECURE: no screenshots, no screen recording, blank thumbnail in the task switcher.
 *  - Immersive sticky: real status + navigation bars hidden; a swipe shows them only briefly.
 *  - Auto-kill: as soon as the activity is no longer visible (Home gesture, app switch, screen off)
 *    it finishes, removes itself from Recents and kills the process, so all unlocked state is gone and
 *    the next launch starts at the lock screen again.
 */
public class MainActivity extends BridgeActivity {

    /** Set by StealthPlugin.suspendKill() while the system file picker is in front. */
    static volatile boolean killSuspended = false;

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(StealthPlugin.class);
        registerPlugin(PrivateBrowserPlugin.class);
        super.onCreate(savedInstanceState);

        getWindow().setFlags(WindowManager.LayoutParams.FLAG_SECURE, WindowManager.LayoutParams.FLAG_SECURE);
        getWindow().getDecorView().setBackgroundColor(Color.BLACK);

        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.P) {
            WindowManager.LayoutParams lp = getWindow().getAttributes();
            lp.layoutInDisplayCutoutMode = WindowManager.LayoutParams.LAYOUT_IN_DISPLAY_CUTOUT_MODE_SHORT_EDGES;
            getWindow().setAttributes(lp);
        }
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
            setRecentsScreenshotEnabled(false); // belt and braces on top of FLAG_SECURE
        }
        enterImmersive();

        // Edge-to-edge disables adjustResize, so shrink the content by the keyboard height ourselves.
        View content = findViewById(android.R.id.content);
        ViewCompat.setOnApplyWindowInsetsListener(content, (v, insets) -> {
            int ime = insets.getInsets(WindowInsetsCompat.Type.ime()).bottom;
            v.setPadding(0, 0, 0, ime);
            return insets;
        });
    }

    void enterImmersive() {
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.hide(WindowInsetsCompat.Type.systemBars());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) enterImmersive();
    }

    @Override
    public void onResume() {
        super.onResume();
        killSuspended = false;
        enterImmersive();
    }

    @Override
    public void onStop() {
        super.onStop();
        if (killSuspended || isChangingConfigurations()) return;
        // Left the virtual phone (Home, Recents, another app, screen off) → close everything.
        finishAndRemoveTask();
    }

    @Override
    public void onDestroy() {
        boolean finishing = isFinishing();
        super.onDestroy();
        if (finishing) {
            // Make sure nothing unlocked survives in RAM.
            android.os.Process.killProcess(android.os.Process.myPid());
        }
    }
}
