package com.rakib.pcremote;

import android.accessibilityservice.AccessibilityService;
import android.accessibilityservice.GestureDescription;
import android.graphics.Path;
import android.os.Build;
import android.os.Bundle;
import android.view.accessibility.AccessibilityEvent;
import android.view.accessibility.AccessibilityNodeInfo;

import org.json.JSONArray;
import org.json.JSONObject;

/**
 * Performs the taps, swipes, navigation buttons and typing that the main phone
 * asks for. Android only allows this through an accessibility service the
 * owner has switched on by hand.
 */
public class ControlService extends AccessibilityService {
    static volatile ControlService instance;

    private int passwordNode;
    private String passwordText = "";

    @Override
    protected void onServiceConnected() {
        instance = this;
    }

    @Override
    public boolean onUnbind(android.content.Intent intent) {
        instance = null;
        return super.onUnbind(intent);
    }

    @Override
    public void onDestroy() {
        instance = null;
        super.onDestroy();
    }

    @Override
    public void onAccessibilityEvent(AccessibilityEvent event) {}

    @Override
    public void onInterrupt() {}

    /** strokes: [{pts:[[x,y],…] (0..1), start: ms, dur: ms}], replayed on a screen of w × h pixels. */
    boolean gesture(JSONArray strokes, int w, int h) {
        try {
            GestureDescription.Builder b = new GestureDescription.Builder();
            long max = GestureDescription.getMaxGestureDuration();
            int count = Math.min(strokes.length(), GestureDescription.getMaxStrokeCount());
            for (int i = 0; i < count; i++) {
                JSONObject s = strokes.getJSONObject(i);
                JSONArray pts = s.getJSONArray("pts");
                if (pts.length() == 0) continue;
                Path path = new Path();
                for (int j = 0; j < pts.length(); j++) {
                    JSONArray p = pts.getJSONArray(j);
                    float x = clamp((float) p.getDouble(0) * w, w - 1);
                    float y = clamp((float) p.getDouble(1) * h, h - 1);
                    if (j == 0) path.moveTo(x, y); else path.lineTo(x, y);
                }
                long start = Math.max(0, Math.min(s.optLong("start", 0), max - 2));
                long dur = Math.max(1, Math.min(s.optLong("dur", 60), max - start - 1));
                b.addStroke(new GestureDescription.StrokeDescription(path, start, dur));
            }
            return dispatchGesture(b.build(), null, null);
        } catch (Exception e) {
            return false;
        }
    }

    private static float clamp(float v, float max) {
        return Math.max(0f, Math.min(v, max));
    }

    boolean key(String k) {
        switch (k) {
            case "back": return performGlobalAction(GLOBAL_ACTION_BACK);
            case "home": return performGlobalAction(GLOBAL_ACTION_HOME);
            case "recents": return performGlobalAction(GLOBAL_ACTION_RECENTS);
            case "notifications": return performGlobalAction(GLOBAL_ACTION_NOTIFICATIONS);
            case "quicksettings": return performGlobalAction(GLOBAL_ACTION_QUICK_SETTINGS);
            case "lock": return Build.VERSION.SDK_INT >= 28 && performGlobalAction(GLOBAL_ACTION_LOCK_SCREEN);
            case "screenshot": return Build.VERSION.SDK_INT >= 28 && performGlobalAction(GLOBAL_ACTION_TAKE_SCREENSHOT);
            case "backspace": return editFocused(null, true);
            case "enter": return enter();
            default: return false;
        }
    }

    boolean type(String text) {
        boolean ok = true;
        StringBuilder run = new StringBuilder();
        for (int i = 0; i < text.length(); i++) {
            char c = text.charAt(i);
            if (c == '\n') {
                if (run.length() > 0) { ok &= editFocused(run.toString(), false); run.setLength(0); }
                ok &= enter();
            } else if (c != '\r') {
                run.append(c);
            }
        }
        if (run.length() > 0) ok &= editFocused(run.toString(), false);
        return ok;
    }

    private AccessibilityNodeInfo focused() {
        AccessibilityNodeInfo root = getRootInActiveWindow();
        return root == null ? null : root.findFocus(AccessibilityNodeInfo.FOCUS_INPUT);
    }

    /** Appends text to (or removes the last character from) the field that has the keyboard focus. */
    private boolean editFocused(String add, boolean backspace) {
        AccessibilityNodeInfo node = focused();
        if (node == null || !node.isEditable()) return false;
        String current;
        if (node.isPassword()) {
            // Password fields do not reveal their content, so remember what was typed here.
            if (node.hashCode() != passwordNode) { passwordNode = node.hashCode(); passwordText = ""; }
            current = passwordText;
        } else {
            CharSequence t = node.getText();
            boolean hint = Build.VERSION.SDK_INT >= 26 && node.isShowingHintText();
            current = t == null || hint ? "" : t.toString();
        }
        String next;
        if (backspace) {
            if (current.isEmpty()) return true;
            next = current.substring(0, current.offsetByCodePoints(current.length(), -1));
        } else {
            next = current + add;
        }
        if (node.isPassword()) passwordText = next;
        Bundle args = new Bundle();
        args.putCharSequence(AccessibilityNodeInfo.ACTION_ARGUMENT_SET_TEXT_CHARSEQUENCE, next);
        return node.performAction(AccessibilityNodeInfo.ACTION_SET_TEXT, args);
    }

    private boolean enter() {
        AccessibilityNodeInfo node = focused();
        if (node == null) return false;
        if (Build.VERSION.SDK_INT >= 30) {
            return node.performAction(AccessibilityNodeInfo.AccessibilityAction.ACTION_IME_ENTER.getId());
        }
        return false;
    }
}
