package com.rakib.gamebox;

import android.app.Activity;
import android.content.ContentResolver;
import android.content.ContentValues;
import android.content.Intent;
import android.media.MediaCodec;
import android.media.MediaExtractor;
import android.media.MediaFormat;
import android.media.MediaMuxer;
import android.net.Uri;
import android.os.Bundle;
import android.os.Environment;
import android.provider.MediaStore;
import android.util.Base64;
import android.os.Build;
import android.view.View;
import android.view.WindowInsetsController;
import android.webkit.ValueCallback;
import android.view.WindowManager;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.ByteBuffer;

public class MainActivity extends Activity {
    private WebView web;
    private ValueCallback<Uri[]> fileCb;
    private static final int PICK_FILE = 42;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);

        web = new WebView(this);
        web.setBackgroundColor(0xFFF6F5F2);
        WebSettings s = web.getSettings();
        s.setJavaScriptEnabled(true);
        s.setDomStorageEnabled(true);
        s.setMediaPlaybackRequiresUserGesture(false);
        s.setAllowFileAccess(true);
        web.setWebViewClient(new WebViewClient());
        web.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onShowFileChooser(WebView view, ValueCallback<Uri[]> cb, FileChooserParams params) {
                if (fileCb != null) fileCb.onReceiveValue(null);
                fileCb = cb;
                Intent i = new Intent(Intent.ACTION_GET_CONTENT);
                i.addCategory(Intent.CATEGORY_OPENABLE);
                i.setType("*/*");
                try {
                    startActivityForResult(Intent.createChooser(i, "Choose game file"), PICK_FILE);
                } catch (Exception e) {
                    fileCb = null;
                    return false;
                }
                return true;
            }
        });
        web.addJavascriptInterface(new Bridge(), "Android");
        setContentView(web);
        web.loadUrl("file:///android_asset/index.html");
    }

    @Override
    protected void onActivityResult(int requestCode, int resultCode, Intent data) {
        if (requestCode == PICK_FILE) {
            Uri[] result = null;
            if (resultCode == RESULT_OK && data != null && data.getData() != null) result = new Uri[]{data.getData()};
            if (fileCb != null) fileCb.onReceiveValue(result);
            fileCb = null;
            return;
        }
        super.onActivityResult(requestCode, resultCode, data);
    }

    private void applyBars(boolean dark) {
        int color = dark ? 0xFF0F0F12 : 0xFFF6F5F2;
        getWindow().setStatusBarColor(color);
        getWindow().setNavigationBarColor(color);
        web.setBackgroundColor(color);
        if (Build.VERSION.SDK_INT >= 30) {
            WindowInsetsController c = getWindow().getInsetsController();
            if (c != null) {
                int mask = WindowInsetsController.APPEARANCE_LIGHT_STATUS_BARS | WindowInsetsController.APPEARANCE_LIGHT_NAVIGATION_BARS;
                c.setSystemBarsAppearance(dark ? 0 : mask, mask);
            }
        } else {
            View d = getWindow().getDecorView();
            int f = d.getSystemUiVisibility();
            int light = View.SYSTEM_UI_FLAG_LIGHT_STATUS_BAR | View.SYSTEM_UI_FLAG_LIGHT_NAVIGATION_BAR;
            d.setSystemUiVisibility(dark ? (f & ~light) : (f | light));
        }
    }

    @Override
    public void onBackPressed() {
        web.evaluateJavascript("(window.onAndroidBack&&window.onAndroidBack())?'yes':'no'", value -> {
            if (value == null || !value.contains("yes")) finish();
        });
    }

    @Override
    protected void onDestroy() {
        if (web != null) web.destroy();
        super.onDestroy();
    }

    /**
     * Receives the recorded video from the page in base64 chunks, then rewrites it into a
     * standard MP4/WebM with a proper duration header (MediaRecorder output is fragmented and
     * shows a wrong length in the gallery / gets rejected by YouTube), and saves it to Movies/GameBox.
     */
    private class Bridge {
        private OutputStream out;
        private File raw;
        private Uri last;
        private String name = "";
        private String mime = "video/mp4";

        @JavascriptInterface
        public boolean begin(String fileName, String mimeType) {
            try {
                closeQuietly();
                name = fileName;
                mime = mimeType == null || mimeType.isEmpty() ? "video/mp4" : mimeType;
                raw = new File(getCacheDir(), "rec_raw.bin");
                out = new FileOutputStream(raw);
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public boolean append(String b64) {
            try {
                out.write(Base64.decode(b64, Base64.DEFAULT));
                return true;
            } catch (Exception e) {
                return false;
            }
        }

        @JavascriptInterface
        public String finish() {
            try {
                out.flush();
                out.close();
                out = null;
                boolean webm = mime.contains("webm");
                File fixed = new File(getCacheDir(), webm ? "rec_fixed.webm" : "rec_fixed.mp4");
                File toSave = raw;
                try {
                    remux(raw, fixed, webm);
                    if (fixed.length() > 1000) toSave = fixed;
                } catch (Exception ignored) {
                    toSave = raw;
                }
                Uri uri = insert(name, webm ? "video/webm" : "video/mp4");
                if (uri == null) return "";
                try (InputStream in = new FileInputStream(toSave); OutputStream os = getContentResolver().openOutputStream(uri)) {
                    byte[] b = new byte[1 << 16];
                    int n;
                    while ((n = in.read(b)) > 0) os.write(b, 0, n);
                }
                ContentValues v = new ContentValues();
                v.put(MediaStore.Video.Media.IS_PENDING, 0);
                getContentResolver().update(uri, v, null, null);
                last = uri;
                raw.delete();
                fixed.delete();
                return "Movies/GameBox/" + name;
            } catch (Exception e) {
                return "";
            }
        }

        private Uri insert(String fileName, String type) {
            ContentValues v = new ContentValues();
            v.put(MediaStore.Video.Media.DISPLAY_NAME, fileName);
            v.put(MediaStore.Video.Media.MIME_TYPE, type);
            v.put(MediaStore.Video.Media.RELATIVE_PATH, Environment.DIRECTORY_MOVIES + "/GameBox");
            v.put(MediaStore.Video.Media.IS_PENDING, 1);
            return getContentResolver().insert(MediaStore.Video.Media.getContentUri(MediaStore.VOLUME_EXTERNAL_PRIMARY), v);
        }

        /** Copies every audio/video sample into a fresh container so the file gets a real duration. */
        private void remux(File in, File dst, boolean webm) throws Exception {
            MediaExtractor ex = new MediaExtractor();
            MediaMuxer mx = null;
            try {
                ex.setDataSource(in.getAbsolutePath());
                mx = new MediaMuxer(dst.getAbsolutePath(), webm ? MediaMuxer.OutputFormat.MUXER_OUTPUT_WEBM : MediaMuxer.OutputFormat.MUXER_OUTPUT_MPEG_4);
                int n = ex.getTrackCount();
                int[] map = new int[n];
                long[] lastPts = new long[n];
                int added = 0;
                for (int i = 0; i < n; i++) {
                    MediaFormat f = ex.getTrackFormat(i);
                    String m = f.getString(MediaFormat.KEY_MIME);
                    map[i] = -1;
                    lastPts[i] = -1;
                    if (m != null && (m.startsWith("video/") || m.startsWith("audio/"))) {
                        ex.selectTrack(i);
                        map[i] = mx.addTrack(f);
                        added++;
                    }
                }
                if (added == 0) throw new IllegalStateException("no tracks");
                mx.start();
                ByteBuffer buf = ByteBuffer.allocate(8 * 1024 * 1024);
                MediaCodec.BufferInfo info = new MediaCodec.BufferInfo();
                long base = -1;
                while (true) {
                    int size = ex.readSampleData(buf, 0);
                    if (size < 0) break;
                    int t = ex.getSampleTrackIndex();
                    long pts = ex.getSampleTime();
                    if (base < 0) base = Math.max(0, pts);
                    pts = Math.max(0, pts - base);
                    if (t >= 0 && map[t] >= 0) {
                        if (pts <= lastPts[t]) pts = lastPts[t] + 1;
                        lastPts[t] = pts;
                        info.offset = 0;
                        info.size = size;
                        info.presentationTimeUs = pts;
                        info.flags = (ex.getSampleFlags() & MediaExtractor.SAMPLE_FLAG_SYNC) != 0 ? MediaCodec.BUFFER_FLAG_KEY_FRAME : 0;
                        mx.writeSampleData(map[t], buf, info);
                    }
                    ex.advance();
                }
                mx.stop();
            } finally {
                try { if (mx != null) mx.release(); } catch (Exception ignored) { }
                ex.release();
            }
        }

        @JavascriptInterface
        public void setTheme(boolean dark) {
            runOnUiThread(() -> applyBars(dark));
        }

        @JavascriptInterface
        public void share() {
            if (last == null) return;
            final Uri uri = last;
            runOnUiThread(() -> {
                Intent i = new Intent(Intent.ACTION_SEND);
                i.setType("video/*");
                i.putExtra(Intent.EXTRA_STREAM, uri);
                i.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION);
                startActivity(Intent.createChooser(i, "Share video"));
            });
        }

        private void closeQuietly() {
            try { if (out != null) out.close(); } catch (Exception ignored) { }
            out = null;
        }
    }
}
