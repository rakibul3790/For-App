package com.rakib.pcremote;

import android.accessibilityservice.AccessibilityService;
import android.accessibilityservice.GestureDescription;
import android.graphics.Path;
import android.os.Build;
import android.os.Bundle;
import android.view.accessibility.AccessibilityEvent;
import android.graphics.Rect;
import android.view.accessibility.AccessibilityNodeInfo;
import android.view.accessibility.AccessibilityWindowInfo;

import java.util.List;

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
    public void onAccessibilityEvent(AccessibilityEvent event) {
        try {
            switch (event.getEventType()) {
                case AccessibilityEvent.TYPE_WINDOW_STATE_CHANGED: {
                    // remember the last real app that came to the front
                    CharSequence p = event.getPackageName();
                    if (p != null) {
                        String pkg = p.toString();
                        if (!pkg.equals(getPackageName()) && !pkg.equals("com.android.systemui") && !pkg.contains("inputmethod") && !pkg.contains("keyboard")) lastPkg = pkg;
                    }
                    break;
                }
                case AccessibilityEvent.TYPE_VIEW_TEXT_SELECTION_CHANGED: {
                    // remember what is selected, so a following "Copy" can be added to the copy history
                    int from = event.getFromIndex(), to = event.getToIndex();
                    CharSequence text = event.getText() != null && !event.getText().isEmpty() ? event.getText().get(0) : null;
                    if (event.isPassword() || text == null || from < 0 || to <= from || to > text.length()) break;
                    selection = text.subSequence(from, to).toString();
                    selectionAt = System.currentTimeMillis();
                    break;
                }
                case AccessibilityEvent.TYPE_VIEW_CLICKED: {
                    String what = event.getText() != null && !event.getText().isEmpty() ? String.valueOf(event.getText().get(0)) : String.valueOf(event.getContentDescription());
                    String w = what.trim().toLowerCase(java.util.Locale.ROOT);
                    boolean copy = w.equals("copy") || w.equals("cut") || w.equals("কপি") || w.equals("কাট") || w.startsWith("copy ");
                    if (copy && selection != null && System.currentTimeMillis() - selectionAt < 120_000) {
                        HostExtras.remember(this, selection);
                    }
                    break;
                }
            }
        } catch (Exception ignored) {}
    }

    private volatile String lastPkg;
    private volatile String selection;
    private volatile long selectionAt;

    /** Pastes the clipboard into the field that has the focus. */
    boolean paste() {
        AccessibilityNodeInfo root = getRootInActiveWindow();
        AccessibilityNodeInfo node = root == null ? null : root.findFocus(AccessibilityNodeInfo.FOCUS_INPUT);
        return node != null && node.performAction(AccessibilityNodeInfo.ACTION_PASTE);
    }

    /** The app in front, and the page address when it is a browser. */
    org.json.JSONObject front() throws Exception {
        AccessibilityNodeInfo root = null;
        List<AccessibilityWindowInfo> windows = getWindows();
        if (windows != null) {
            for (AccessibilityWindowInfo w : windows) {        // the app window that has the focus…
                if (w.getType() == AccessibilityWindowInfo.TYPE_APPLICATION && (w.isActive() || w.isFocused()) && w.getRoot() != null) { root = w.getRoot(); break; }
            }
            if (root == null) {
                for (AccessibilityWindowInfo w : windows) {    // …or else the top-most app window
                    if (w.getType() == AccessibilityWindowInfo.TYPE_APPLICATION && w.getRoot() != null) { root = w.getRoot(); break; }
                }
            }
        }
        if (root == null) root = getRootInActiveWindow();
        String pkg = root != null && root.getPackageName() != null ? root.getPackageName().toString() : lastPkg;
        android.util.Log.i(HostService.TAG, "in front: " + pkg + " (window root " + (root != null) + ", last " + lastPkg + ", windows " + (windows == null ? -1 : windows.size()) + ")");
        if (pkg == null) return null;
        if ((pkg.equals(getPackageName()) || pkg.equals("com.android.systemui")) && lastPkg != null) pkg = lastPkg;
        if (root != null && !pkg.equals(String.valueOf(root.getPackageName()))) root = null;   // the window root belongs to something else
        if (pkg.equals(getPackageName()) || pkg.contains("launcher") || pkg.equals("com.android.systemui")) return null;
        if (root == null) return new org.json.JSONObject().put("kind", "app").put("app", pkg).put("name", HostExtras.appName(this, pkg));
        String[] bars = {":id/url_bar", ":id/mozac_browser_toolbar_url_view", ":id/location_bar_edit_text", ":id/url_field", ":id/search_box_text"};
        for (String bar : bars) {
            List<AccessibilityNodeInfo> found = root.findAccessibilityNodeInfosByViewId(pkg + bar);
            if (found == null || found.isEmpty() || found.get(0).getText() == null) continue;
            String u = found.get(0).getText().toString().trim();
            if (u.isEmpty() || u.contains(" ")) continue;
            if (!u.contains("://")) u = "https://" + u;
            return new org.json.JSONObject().put("kind", "url").put("url", u).put("browser", pkg).put("name", HostExtras.appName(this, pkg));
        }
        return new org.json.JSONObject().put("kind", "app").put("app", pkg).put("name", HostExtras.appName(this, pkg));
    }

    /** "Pull to refresh": a slow swipe down in the middle of the screen. */
    boolean refresh(int w, int h) {
        try {
            org.json.JSONArray pts = new org.json.JSONArray();
            for (int i = 0; i <= 10; i++) pts.put(new org.json.JSONArray().put(0.5).put(0.3 + 0.045 * i));
            org.json.JSONArray strokes = new org.json.JSONArray().put(new org.json.JSONObject().put("pts", pts).put("start", 0).put("dur", 450));
            return gesture(strokes, w, h);
        } catch (Exception e) {
            return false;
        }
    }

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
                    if (pts.length() == 1) path.lineTo(x, y);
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

    /* ── live touch: the finger goes down on this phone the moment it goes down on the main phone ── */

    private GestureDescription.StrokeDescription liveStroke;   // the touch that is currently held down
    private boolean liveBusy, liveEnding, liveHasTarget;
    private float liveX, liveY, liveTargetX, liveTargetY;

    /** a = down | move | up | cancel, at pixel x, y. */
    synchronized void live(String a, float x, float y, int w, int h) {
        if (Build.VERSION.SDK_INT < 26) return;
        x = clamp(x, w - 1);
        y = clamp(y, h - 1);
        try {
            if ("down".equals(a)) {
                Path p = new Path();
                p.moveTo(x, y);
                p.lineTo(x, y);
                liveStroke = new GestureDescription.StrokeDescription(p, 0, 30, true);
                liveX = x; liveY = y;
                liveEnding = false; liveHasTarget = false; liveBusy = true;
                if (!dispatchGesture(new GestureDescription.Builder().addStroke(liveStroke).build(), liveCallback, null)) resetLive();
            } else if (liveStroke != null) {
                liveTargetX = x; liveTargetY = y;
                liveHasTarget = true;
                if (!"move".equals(a)) liveEnding = true;
                if (!liveBusy) liveStep();
            }
        } catch (Exception e) {
            resetLive();
        }
    }

    private void resetLive() {
        liveStroke = null;
        liveBusy = false;
        liveEnding = false;
        liveHasTarget = false;
    }

    /** Sends the next piece of the held touch. Called when the previous piece has finished. */
    private void liveStep() {
        if (liveStroke == null || Build.VERSION.SDK_INT < 26 || (!liveHasTarget && !liveEnding)) return;
        try {
            float tx = liveHasTarget ? liveTargetX : liveX, ty = liveHasTarget ? liveTargetY : liveY;
            Path p = new Path();
            p.moveTo(liveX, liveY);
            p.lineTo(tx, ty);
            boolean more = !liveEnding;
            GestureDescription.StrokeDescription next = liveStroke.continueStroke(p, 0, more ? 24 : 12, more);
            liveX = tx; liveY = ty;
            liveHasTarget = false;
            liveStroke = more ? next : null;
            liveBusy = true;
            if (!dispatchGesture(new GestureDescription.Builder().addStroke(next).build(), liveCallback, null)) resetLive();
        } catch (Exception e) {
            resetLive();
        }
    }

    private final GestureResultCallback liveCallback = new GestureResultCallback() {
        @Override
        public void onCompleted(GestureDescription g) {
            synchronized (ControlService.this) {
                liveBusy = false;
                liveStep();
            }
        }

        @Override
        public void onCancelled(GestureDescription g) {
            synchronized (ControlService.this) {
                resetLive();
            }
        }
    };

    /**
     * The visible name of whatever is at this point of the screen — a button's
     * caption, a keyboard key, an icon's label — or null if it has none.
     * Shown on the main phone so its owner can see what a tap landed on.
     */
    String labelAt(int x, int y, int screenW, int screenH) {
        try {
            long maxArea = (long) screenW * screenH * 2 / 5;
            List<AccessibilityWindowInfo> windows = getWindows();          // front-most first
            if (windows != null) {
                Rect b = new Rect();
                for (AccessibilityWindowInfo w : windows) {
                    w.getBoundsInScreen(b);
                    if (!b.contains(x, y)) continue;
                    String label = labelIn(w.getRoot(), x, y, 0, maxArea);
                    if (label != null) return label;
                }
            }
            return labelIn(getRootInActiveWindow(), x, y, 0, maxArea);
        } catch (Exception e) {
            return null;
        }
    }

    private String labelIn(AccessibilityNodeInfo node, int x, int y, int depth, long maxArea) {
        if (node == null || depth > 60) return null;
        Rect r = new Rect();
        node.getBoundsInScreen(r);
        if (!r.contains(x, y) || !node.isVisibleToUser()) return null;
        for (int i = node.getChildCount() - 1; i >= 0; i--) {             // later children are drawn on top
            String inner = labelIn(node.getChild(i), x, y, depth + 1, maxArea);
            if (inner != null) return inner;
        }
        if ((long) r.width() * r.height() > maxArea && !node.isClickable()) return null;   // a whole page is not "a button"
        CharSequence t = node.isPassword() ? null : node.getText();
        if (t == null || t.toString().trim().isEmpty()) t = node.getContentDescription();
        if (t == null) return null;
        String s = t.toString().trim().replace('\n', ' ');
        if (s.isEmpty()) return null;
        return s.length() > 32 ? s.substring(0, 31) + "…" : s;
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
