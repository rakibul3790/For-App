package com.rakib.secondspace;

import android.annotation.SuppressLint;
import android.content.SharedPreferences;
import android.graphics.Bitmap;
import android.graphics.Color;
import android.net.Uri;
import android.view.Gravity;
import android.view.View;
import android.webkit.CookieManager;
import android.webkit.GeolocationPermissions;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceRequest;
import android.webkit.WebSettings;
import android.webkit.WebStorage;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.util.HashMap;
import java.util.HashSet;
import java.util.Map;
import java.util.Set;

/**
 * Real Android WebViews (one per browser tab) placed exactly over the React content box.
 * Unlike an <iframe>, sites that forbid framing (Google, Facebook, banks…) load normally.
 * All cookies / localStorage live in this app's private data dir; clearSession() wipes them
 * WITHOUT touching the vault's own IndexedDB (only origins the browser visited are deleted).
 */
@CapacitorPlugin(name = "PrivateBrowser")
public class PrivateBrowserPlugin extends Plugin {

    private final Map<String, WebView> tabs = new HashMap<>();

    private SharedPreferences prefs() {
        return getContext().getSharedPreferences("private_browser", 0);
    }

    private void rememberOrigin(String url) {
        try {
            Uri u = Uri.parse(url);
            if (u.getScheme() == null || u.getHost() == null) return;
            String origin = u.getScheme() + "://" + u.getHost() + (u.getPort() > 0 ? ":" + u.getPort() : "");
            Set<String> set = new HashSet<>(prefs().getStringSet("origins", new HashSet<>()));
            if (set.add(origin)) prefs().edit().putStringSet("origins", set).apply();
        } catch (Exception ignored) { }
    }

    private void emit(String tabId, WebView v, int progress) {
        JSObject d = new JSObject();
        d.put("tabId", tabId);
        d.put("url", v.getUrl() == null ? "" : v.getUrl());
        d.put("title", v.getTitle() == null ? "" : v.getTitle());
        d.put("progress", progress);
        d.put("canGoBack", v.canGoBack());
        notifyListeners("pageChange", d);
    }

    private FrameLayout root() {
        return getActivity().findViewById(android.R.id.content);
    }

    @SuppressLint("SetJavaScriptEnabled")
    private WebView create(String tabId) {
        WebView wv = new WebView(getActivity());
        WebSettings s = wv.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setLoadWithOverviewMode(true);
        s.setUseWideViewPort(true);
        s.setBuiltInZoomControls(true);
        s.setDisplayZoomControls(false);
        s.setSupportMultipleWindows(false);
        s.setMediaPlaybackRequiresUserGesture(true);
        s.setAllowFileAccess(false);
        s.setAllowContentAccess(false);
        s.setGeolocationEnabled(false);
        // Drop the "; wv" WebView marker so sites serve their normal mobile pages / sign-in.
        s.setUserAgentString(s.getUserAgentString().replace("; wv", ""));
        CookieManager.getInstance().setAcceptCookie(true);
        CookieManager.getInstance().setAcceptThirdPartyCookies(wv, true);

        wv.setWebViewClient(new WebViewClient() {
            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest req) {
                String scheme = req.getUrl().getScheme();
                // Only web pages. intent:, market:, tel:… would leave Second Space (and trigger auto-kill).
                return !("http".equals(scheme) || "https".equals(scheme));
            }

            @Override
            public void onPageStarted(WebView view, String url, Bitmap favicon) {
                emit(tabId, view, 5);
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                rememberOrigin(url);
                emit(tabId, view, 100);
            }

            @Override
            public void doUpdateVisitedHistory(WebView view, String url, boolean isReload) {
                emit(tabId, view, view.getProgress());
            }
        });
        wv.setWebChromeClient(new WebChromeClient() {
            @Override
            public void onProgressChanged(WebView view, int p) {
                emit(tabId, view, p);
            }

            @Override
            public void onReceivedTitle(WebView view, String title) {
                emit(tabId, view, view.getProgress());
            }
        });
        // Downloads are ignored on purpose: they would land in the phone's public Downloads folder.
        wv.setDownloadListener((url, ua, cd, mime, len) -> { });

        wv.setBackgroundColor(Color.WHITE);
        wv.setVisibility(View.GONE);
        FrameLayout.LayoutParams lp = new FrameLayout.LayoutParams(1, 1);
        lp.gravity = Gravity.TOP | Gravity.START;
        root().addView(wv, lp);
        tabs.put(tabId, wv);
        return wv;
    }

    private WebView tab(String id) {
        WebView w = tabs.get(id);
        return w != null ? w : create(id);
    }

    @PluginMethod
    public void open(PluginCall call) {
        String id = call.getString("tabId");
        String url = call.getString("url");
        getActivity().runOnUiThread(() -> {
            tab(id).loadUrl(url);
            call.resolve();
        });
    }

    @PluginMethod
    public void navigate(PluginCall call) {
        open(call);
    }

    @PluginMethod
    public void show(PluginCall call) {
        String id = call.getString("tabId");
        float x = call.getFloat("x", 0f), y = call.getFloat("y", 0f);
        float w = call.getFloat("width", 0f), h = call.getFloat("height", 0f);
        getActivity().runOnUiThread(() -> {
            float d = getContext().getResources().getDisplayMetrics().density;
            // Offset of the Capacitor WebView inside the content frame (0 in immersive mode, but be exact).
            int[] web = new int[2], frame = new int[2];
            getBridge().getWebView().getLocationInWindow(web);
            root().getLocationInWindow(frame);
            for (Map.Entry<String, WebView> e : tabs.entrySet()) {
                if (!e.getKey().equals(id) && e.getValue().getVisibility() == View.VISIBLE) {
                    e.getValue().setVisibility(View.GONE);
                    e.getValue().onPause();
                }
            }
            WebView v = tab(id);
            FrameLayout.LayoutParams lp = (FrameLayout.LayoutParams) v.getLayoutParams();
            lp.width = Math.round(w * d);
            lp.height = Math.round(h * d);
            lp.leftMargin = Math.round(x * d) + web[0] - frame[0];
            lp.topMargin = Math.round(y * d) + web[1] - frame[1];
            lp.gravity = Gravity.TOP | Gravity.START;
            v.setLayoutParams(lp);
            v.setVisibility(View.VISIBLE);
            v.bringToFront();
            v.onResume();
            call.resolve();
        });
    }

    @PluginMethod
    public void hideAll(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            for (WebView v : tabs.values()) {
                if (v.getVisibility() == View.VISIBLE) {
                    v.setVisibility(View.GONE);
                    v.onPause();
                }
            }
            call.resolve();
        });
    }

    @PluginMethod
    public void goBack(PluginCall call) {
        String id = call.getString("tabId");
        getActivity().runOnUiThread(() -> {
            WebView v = tabs.get(id);
            JSObject ret = new JSObject();
            boolean can = v != null && v.canGoBack();
            if (can) v.goBack();
            ret.put("handled", can);
            call.resolve(ret);
        });
    }

    @PluginMethod
    public void goForward(PluginCall call) {
        String id = call.getString("tabId");
        getActivity().runOnUiThread(() -> {
            WebView v = tabs.get(id);
            if (v != null && v.canGoForward()) v.goForward();
            call.resolve();
        });
    }

    @PluginMethod
    public void reload(PluginCall call) {
        String id = call.getString("tabId");
        getActivity().runOnUiThread(() -> {
            WebView v = tabs.get(id);
            if (v != null) v.reload();
            call.resolve();
        });
    }

    @PluginMethod
    public void closeTab(PluginCall call) {
        String id = call.getString("tabId");
        getActivity().runOnUiThread(() -> {
            WebView v = tabs.remove(id);
            if (v != null) {
                root().removeView(v);
                v.stopLoading();
                v.destroy();
            }
            call.resolve();
        });
    }

    @PluginMethod
    public void clearSession(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            for (WebView v : tabs.values()) {
                v.clearHistory();
                v.clearCache(true);
                v.clearFormData();
            }
            WebStorage storage = WebStorage.getInstance();
            for (String origin : prefs().getStringSet("origins", new HashSet<>())) storage.deleteOrigin(origin);
            prefs().edit().remove("origins").apply();
            GeolocationPermissions.getInstance().clearAll();
            CookieManager cm = CookieManager.getInstance();
            cm.removeAllCookies(ok -> {
                cm.flush();
                call.resolve();
            });
        });
    }

    @Override
    protected void handleOnDestroy() {
        for (WebView v : tabs.values()) {
            try { v.destroy(); } catch (Exception ignored) { }
        }
        tabs.clear();
    }
}
