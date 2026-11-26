package com.rakib.pcremote;

import android.Manifest;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.PackageManager;
import android.content.pm.ResolveInfo;
import android.database.Cursor;
import android.graphics.Bitmap;
import android.graphics.BitmapFactory;
import android.graphics.Canvas;
import android.graphics.Paint;
import android.graphics.Rect;
import android.graphics.drawable.Drawable;
import android.media.AudioAttributes;
import android.media.AudioFormat;
import android.media.AudioPlaybackCaptureConfiguration;
import android.media.AudioRecord;
import android.media.MediaCodec;
import android.media.MediaCodecInfo;
import android.media.MediaFormat;
import android.media.MediaMuxer;
import android.media.ThumbnailUtils;
import android.media.projection.MediaProjection;
import android.net.Uri;
import android.os.Build;
import android.provider.MediaStore;
import android.util.Base64;
import android.util.Log;
import android.util.Size;
import android.view.Surface;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.ByteArrayOutputStream;
import java.io.File;
import java.nio.ByteBuffer;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Collections;
import java.util.Date;
import java.util.List;
import java.util.Locale;

/** The newer abilities of a controlled phone: recording, sound, recent files, apps and copy history. */
final class HostExtras {
    private static final String TAG = HostService.TAG;

    private HostExtras() {}

    static String stamp() {
        return new SimpleDateFormat("yyyy-MM-dd HH-mm-ss", Locale.US).format(new Date());
    }

    static String dataUrl(Bitmap bmp, boolean png, int quality) {
        ByteArrayOutputStream bos = new ByteArrayOutputStream();
        bmp.compress(png ? Bitmap.CompressFormat.PNG : Bitmap.CompressFormat.JPEG, quality, bos);
        return (png ? "data:image/png;base64," : "data:image/jpeg;base64,") + Base64.encodeToString(bos.toByteArray(), Base64.NO_WRAP);
    }

    /** rect (0..1 of the picture) → pixels, or the whole picture. */
    static Rect area(JSONArray rect, int w, int h) {
        if (rect == null || rect.length() != 4) return new Rect(0, 0, w, h);
        double x = rect.optDouble(0), y = rect.optDouble(1), rw = rect.optDouble(2), rh = rect.optDouble(3);
        int x0 = (int) Math.max(0, Math.min(w, x * w)), y0 = (int) Math.max(0, Math.min(h, y * h));
        int x1 = (int) Math.max(0, Math.min(w, (x + rw) * w)), y1 = (int) Math.max(0, Math.min(h, (y + rh) * h));
        if (x1 - x0 < 4 || y1 - y0 < 4) return new Rect(0, 0, w, h);
        return new Rect(x0, y0, x1, y1);
    }

    /* ───────────────────────────── recording ───────────────────────────── */

    /**
     * Records the shared screen to an MP4. The pictures the phone already captures
     * are drawn onto the encoder, so sharing keeps working while it records.
     */
    static final class Recorder {
        final File file;
        final long started = System.currentTimeMillis();
        private final Rect crop;
        private final int w, h;
        private MediaCodec codec;
        private MediaMuxer muxer;
        private Surface input;
        private int track = -1;
        private boolean muxing;
        private volatile boolean stopping;
        private Thread drain;
        private Bitmap last;
        private int lastVisibleW;
        private long lastDraw;
        private final Paint paint = new Paint(Paint.FILTER_BITMAP_FLAG);

        Recorder(File dir, int capW, int capH, JSONArray rect) throws Exception {
            Rect r = area(rect, capW, capH);
            crop = r;
            // the encoder wants even sizes; keep long sides at most 1920
            double k = Math.min(1.0, 1920.0 / Math.max(r.width(), r.height()));
            w = Math.max(16, ((int) (r.width() * k)) & ~1);
            h = Math.max(16, ((int) (r.height() * k)) & ~1);
            dir.mkdirs();
            file = new File(dir, "Recording " + stamp() + ".mp4");
            MediaFormat f = MediaFormat.createVideoFormat(MediaFormat.MIMETYPE_VIDEO_AVC, w, h);
            f.setInteger(MediaFormat.KEY_COLOR_FORMAT, MediaCodecInfo.CodecCapabilities.COLOR_FormatSurface);
            f.setInteger(MediaFormat.KEY_BIT_RATE, Math.max(2_000_000, w * h * 6));
            f.setInteger(MediaFormat.KEY_FRAME_RATE, 30);
            f.setInteger(MediaFormat.KEY_I_FRAME_INTERVAL, 2);
            codec = MediaCodec.createEncoderByType(MediaFormat.MIMETYPE_VIDEO_AVC);
            codec.configure(f, null, null, MediaCodec.CONFIGURE_FLAG_ENCODE);
            input = codec.createInputSurface();
            codec.start();
            muxer = new MediaMuxer(file.getAbsolutePath(), MediaMuxer.OutputFormat.MUXER_OUTPUT_MPEG_4);
            drain = new Thread(this::drainLoop, "pcr-record");
            drain.start();
            Thread keep = new Thread(() -> {               // a still screen still needs pictures in the video
                while (!stopping) {
                    try { Thread.sleep(250); } catch (InterruptedException e) { return; }
                    synchronized (this) {
                        if (last != null && System.currentTimeMillis() - lastDraw > 400) draw(last, lastVisibleW);
                    }
                }
            }, "pcr-record-keep");
            keep.start();
        }

        /** Called with every new screen picture (capture size; visibleW excludes row padding). */
        synchronized void frame(Bitmap bmp, int visibleW) {
            if (stopping) return;
            last = bmp;
            lastVisibleW = visibleW;
            draw(bmp, visibleW);
        }

        private void draw(Bitmap bmp, int visibleW) {
            try {
                Canvas c = Build.VERSION.SDK_INT >= 23 ? input.lockHardwareCanvas() : input.lockCanvas(null);
                Rect src = new Rect(crop);
                if (src.right > visibleW) src.right = visibleW;
                c.drawBitmap(bmp, src, new Rect(0, 0, w, h), paint);
                input.unlockCanvasAndPost(c);
                lastDraw = System.currentTimeMillis();
            } catch (Exception e) {
                Log.w(TAG, "record frame", e);
            }
        }

        private void drainLoop() {
            MediaCodec.BufferInfo info = new MediaCodec.BufferInfo();
            while (true) {
                int i;
                try { i = codec.dequeueOutputBuffer(info, 100_000); } catch (Exception e) { return; }
                if (i == MediaCodec.INFO_OUTPUT_FORMAT_CHANGED) {
                    track = muxer.addTrack(codec.getOutputFormat());
                    muxer.start();
                    muxing = true;
                } else if (i >= 0) {
                    ByteBuffer out = codec.getOutputBuffer(i);
                    if ((info.flags & MediaCodec.BUFFER_FLAG_CODEC_CONFIG) != 0) info.size = 0;
                    if (info.size > 0 && muxing && out != null) {
                        out.position(info.offset);
                        out.limit(info.offset + info.size);
                        muxer.writeSampleData(track, out, info);
                    }
                    codec.releaseOutputBuffer(i, false);
                    if ((info.flags & MediaCodec.BUFFER_FLAG_END_OF_STREAM) != 0) return;
                }
            }
        }

        /** Finishes the file. Returns false if nothing usable was recorded. */
        boolean stop() {
            synchronized (this) { stopping = true; }
            try {
                draw(last != null ? last : Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888), last != null ? lastVisibleW : w);
                codec.signalEndOfInputStream();
                drain.join(5000);
            } catch (Exception ignored) {}
            boolean ok = muxing;
            try { codec.stop(); } catch (Exception ignored) {}
            try { codec.release(); } catch (Exception ignored) {}
            try { input.release(); } catch (Exception ignored) {}
            try { if (muxing) muxer.stop(); } catch (Exception e) { ok = false; }
            try { muxer.release(); } catch (Exception ignored) {}
            return ok && file.length() > 1000;
        }

        void abort() {
            stop();
            file.delete();
        }
    }

    /* ───────────────────────────── smooth video ───────────────────────────── */

    /** Encodes the screen pictures as H.264 with the phone's video hardware, frame by frame, for live viewing. */
    static final class VideoSender {
        interface Sink { void frame(byte[] data, boolean key); }
        final int w, h;
        private final MediaCodec codec;
        private final Surface input;
        private final Thread drain;
        private final Sink sink;
        private volatile boolean stopping;
        private byte[] config;
        private final Paint paint = new Paint(Paint.FILTER_BITMAP_FLAG);

        VideoSender(int srcW, int srcH, int maxW, int quality, Sink sink) throws Exception {
            this.sink = sink;
            int ow = Math.min(srcW, maxW) & ~1;
            w = Math.max(16, ow);
            h = Math.max(16, (srcH * w / Math.max(srcW, 1)) & ~1);
            int base = quality <= 45 ? 1_200_000 : quality >= 70 ? 4_500_000 : 2_400_000;
            MediaFormat f = MediaFormat.createVideoFormat(MediaFormat.MIMETYPE_VIDEO_AVC, w, h);
            f.setInteger(MediaFormat.KEY_COLOR_FORMAT, MediaCodecInfo.CodecCapabilities.COLOR_FormatSurface);
            f.setInteger(MediaFormat.KEY_BIT_RATE, (int) (base * Math.max(0.5, (w * (double) h) / (720.0 * 1560.0))));
            f.setInteger(MediaFormat.KEY_FRAME_RATE, 30);
            f.setInteger(MediaFormat.KEY_I_FRAME_INTERVAL, 2);
            f.setInteger(MediaFormat.KEY_PROFILE, MediaCodecInfo.CodecProfileLevel.AVCProfileBaseline);
            f.setInteger(MediaFormat.KEY_LEVEL, MediaCodecInfo.CodecProfileLevel.AVCLevel41);
            if (Build.VERSION.SDK_INT >= 23) f.setInteger(MediaFormat.KEY_PRIORITY, 0);          // real time
            if (Build.VERSION.SDK_INT >= 29) f.setLong(MediaFormat.KEY_REPEAT_PREVIOUS_FRAME_AFTER, 500_000);
            codec = MediaCodec.createEncoderByType(MediaFormat.MIMETYPE_VIDEO_AVC);
            try {
                codec.configure(f, null, null, MediaCodec.CONFIGURE_FLAG_ENCODE);
            } catch (Exception e) {                         // some encoders refuse the profile/level hints
                f.setInteger(MediaFormat.KEY_PROFILE, 0);
                f.setInteger(MediaFormat.KEY_LEVEL, 0);
                codec.configure(f, null, null, MediaCodec.CONFIGURE_FLAG_ENCODE);
            }
            input = codec.createInputSurface();
            codec.start();
            drain = new Thread(this::drainLoop, "pcr-video");
            drain.start();
        }

        /** Called with each new screen picture (visibleW excludes row padding). */
        synchronized void frame(Bitmap bmp, int visibleW) {
            if (stopping) return;
            try {
                Canvas c = Build.VERSION.SDK_INT >= 23 ? input.lockHardwareCanvas() : input.lockCanvas(null);
                c.drawBitmap(bmp, new Rect(0, 0, visibleW, bmp.getHeight()), new Rect(0, 0, w, h), paint);
                input.unlockCanvasAndPost(c);
            } catch (Exception e) {
                Log.w(TAG, "video frame", e);
            }
        }

        void keyFrame() {
            try {
                android.os.Bundle b = new android.os.Bundle();
                b.putInt(MediaCodec.PARAMETER_KEY_REQUEST_SYNC_FRAME, 0);
                codec.setParameters(b);
            } catch (Exception ignored) {}
        }

        private void drainLoop() {
            MediaCodec.BufferInfo info = new MediaCodec.BufferInfo();
            while (!stopping) {
                int i;
                try { i = codec.dequeueOutputBuffer(info, 100_000); } catch (Exception e) { return; }
                if (i < 0) continue;
                try {
                    ByteBuffer out = codec.getOutputBuffer(i);
                    if (out != null && info.size > 0) {
                        byte[] b = new byte[info.size];
                        out.position(info.offset);
                        out.get(b);
                        if ((info.flags & MediaCodec.BUFFER_FLAG_CODEC_CONFIG) != 0) {
                            config = b;                    // sequence headers: sent in front of every key frame
                        } else {
                            boolean key = (info.flags & MediaCodec.BUFFER_FLAG_KEY_FRAME) != 0;
                            if (key && config != null) {
                                byte[] k = new byte[config.length + b.length];
                                System.arraycopy(config, 0, k, 0, config.length);
                                System.arraycopy(b, 0, k, config.length, b.length);
                                b = k;
                            }
                            sink.frame(b, key);
                        }
                    }
                    codec.releaseOutputBuffer(i, false);
                } catch (Exception e) {
                    return;
                }
            }
        }

        void stop() {
            synchronized (this) { stopping = true; }
            try { drain.join(500); } catch (Exception ignored) {}
            try { codec.stop(); } catch (Exception ignored) {}
            try { codec.release(); } catch (Exception ignored) {}
            try { input.release(); } catch (Exception ignored) {}
        }
    }

    /* ───────────────────────────── connection history ───────────────────────────── */

    static synchronized void connHistoryAdd(Context ctx, String name, String via, long at) {
        try {
            SharedPreferences p = ctx.getSharedPreferences("pcremote_host", Context.MODE_PRIVATE);
            JSONArray a = new JSONArray(p.getString("history", "[]"));
            a.put(new JSONObject().put("at", at).put("name", name).put("via", via).put("result", "allowed").put("secs", 0).put("live", true));
            JSONArray keep = new JSONArray();
            for (int i = Math.max(0, a.length() - 100); i < a.length(); i++) keep.put(a.get(i));
            p.edit().putString("history", keep.toString()).apply();
        } catch (Exception ignored) {}
    }

    static synchronized void connHistoryEnd(Context ctx, long at, long secs) {
        try {
            SharedPreferences p = ctx.getSharedPreferences("pcremote_host", Context.MODE_PRIVATE);
            JSONArray a = new JSONArray(p.getString("history", "[]"));
            for (int i = a.length() - 1; i >= 0; i--) {
                JSONObject e = a.getJSONObject(i);
                if (e.optLong("at") == at) { e.put("secs", secs); e.remove("live"); break; }
            }
            p.edit().putString("history", a.toString()).apply();
        } catch (Exception ignored) {}
    }

    static synchronized JSONArray connHistory(Context ctx) {
        try {
            JSONArray a = new JSONArray(ctx.getSharedPreferences("pcremote_host", Context.MODE_PRIVATE).getString("history", "[]"));
            JSONArray out = new JSONArray();
            for (int i = a.length() - 1; i >= 0; i--) out.put(a.get(i));
            return out;
        } catch (Exception e) {
            return new JSONArray();
        }
    }

    /* ───────────────────────────── sound ───────────────────────────── */

    interface PcmSink { void pcm(short[] buf, int n, int rate); }

    /** Captures what apps on this phone play (Android 10+). Muting the speaker is up to the caller. */
    static final class SoundCapture {
        private final AudioRecord rec;
        private volatile boolean running = true;
        static final int RATE = 48000;

        SoundCapture(MediaProjection projection, PcmSink sink) {
            AudioPlaybackCaptureConfiguration cfg = new AudioPlaybackCaptureConfiguration.Builder(projection)
                .addMatchingUsage(AudioAttributes.USAGE_MEDIA)
                .addMatchingUsage(AudioAttributes.USAGE_GAME)
                .addMatchingUsage(AudioAttributes.USAGE_UNKNOWN)
                .build();
            AudioFormat fmt = new AudioFormat.Builder().setEncoding(AudioFormat.ENCODING_PCM_16BIT)
                .setSampleRate(RATE).setChannelMask(AudioFormat.CHANNEL_IN_STEREO).build();
            int min = AudioRecord.getMinBufferSize(RATE, AudioFormat.CHANNEL_IN_STEREO, AudioFormat.ENCODING_PCM_16BIT);
            rec = new AudioRecord.Builder().setAudioFormat(fmt).setBufferSizeInBytes(Math.max(min, RATE / 2 * 4))
                .setAudioPlaybackCaptureConfig(cfg).build();
            if (rec.getState() != AudioRecord.STATE_INITIALIZED) throw new IllegalStateException("sound capture unavailable");
            rec.startRecording();
            Thread t = new Thread(() -> {
                short[] buf = new short[RATE / 25 * 2];        // 40 ms
                while (running) {
                    int n = rec.read(buf, 0, buf.length);
                    if (n > 0) sink.pcm(buf, n, RATE);
                    else if (n < 0) break;
                }
            }, "pcr-sound");
            t.start();
        }

        void stop() {
            running = false;
            try { rec.stop(); } catch (Exception ignored) {}
            rec.release();
        }
    }

    private static final int[] STEP = {7, 8, 9, 10, 11, 12, 13, 14, 16, 17, 19, 21, 23, 25, 28, 31, 34, 37, 41, 45,
        50, 55, 60, 66, 73, 80, 88, 97, 107, 118, 130, 143, 157, 173, 190, 209, 230, 253, 279, 307,
        337, 371, 408, 449, 494, 544, 598, 658, 724, 796, 876, 963, 1060, 1166, 1282, 1411, 1552,
        1707, 1878, 2066, 2272, 2499, 2749, 3024, 3327, 3660, 4026, 4428, 4871, 5358, 5894, 6484,
        7132, 7845, 8630, 9493, 10442, 11487, 12635, 13899, 15289, 16818, 18500, 20350, 22385,
        24623, 27086, 29794, 32767};
    private static final int[] INDEX = {-1, -1, -1, -1, 2, 4, 6, 8, -1, -1, -1, -1, 2, 4, 6, 8};

    /** IMA ADPCM, same layout as the PC program: per channel {int16 first, uint8 index, 0}, then one byte per frame. */
    static byte[] adpcm(short[] pcm, int n) {
        int frames = n / 2;
        byte[] out = new byte[8 + frames];
        int[] pred = new int[2], idx = new int[2];
        for (int c = 0; c < 2; c++) {
            pred[c] = frames > 0 ? pcm[c] : 0;
            idx[c] = 20;
            out[c * 4] = (byte) pred[c];
            out[c * 4 + 1] = (byte) (pred[c] >> 8);
            out[c * 4 + 2] = (byte) idx[c];
        }
        for (int f = 0; f < frames; f++) {
            int b = 0;
            for (int c = 0; c < 2; c++) {
                int step = STEP[idx[c]];
                int diff = pcm[f * 2 + c] - pred[c];
                int nib = 0;
                if (diff < 0) { nib = 8; diff = -diff; }
                int delta = step >> 3;
                if (diff >= step) { nib |= 4; diff -= step; delta += step; }
                if (diff >= step >> 1) { nib |= 2; diff -= step >> 1; delta += step >> 1; }
                if (diff >= step >> 2) { nib |= 1; delta += step >> 2; }
                pred[c] += (nib & 8) != 0 ? -delta : delta;
                pred[c] = Math.max(-32768, Math.min(32767, pred[c]));
                idx[c] = Math.max(0, Math.min(88, idx[c] + INDEX[nib]));
                b |= nib << (4 * c);
            }
            out[8 + f] = (byte) b;
        }
        return out;
    }

    static boolean soundAllowed(Context ctx) {
        return Build.VERSION.SDK_INT >= 29 && ctx.checkSelfPermission(Manifest.permission.RECORD_AUDIO) == PackageManager.PERMISSION_GRANTED;
    }

    /* ───────────────────────────── recent files ───────────────────────────── */

    /** The newest photos, videos and downloads on this phone, with small previews. */
    static JSONArray recent(Context ctx) throws Exception {
        JSONArray out = new JSONArray();
        Uri files = MediaStore.Files.getContentUri("external");
        String[] cols = {MediaStore.Files.FileColumns.DATA, MediaStore.Files.FileColumns.DISPLAY_NAME, MediaStore.Files.FileColumns.SIZE,
            MediaStore.Files.FileColumns.DATE_MODIFIED, MediaStore.Files.FileColumns.MEDIA_TYPE};
        String where = MediaStore.Files.FileColumns.MEDIA_TYPE + " IN (1,2,3) OR " + MediaStore.Files.FileColumns.DATA + " LIKE '%/Download/%'";
        try (Cursor c = ctx.getContentResolver().query(files, cols, where, null, MediaStore.Files.FileColumns.DATE_MODIFIED + " DESC")) {
            if (c == null) return out;
            int thumbs = 0;
            while (c.moveToNext() && out.length() < 60) {
                String path = c.getString(0);
                if (path == null) continue;
                File f = new File(path);
                if (!f.isFile() || f.getName().startsWith(".")) continue;
                int type = c.getInt(4);
                String kind = type == 1 ? "image" : type == 3 ? "video" : type == 2 ? "audio" : "file";
                JSONObject o = new JSONObject().put("path", path).put("name", f.getName()).put("size", f.length())
                    .put("mtime", c.getLong(3) * 1000).put("kind", kind);
                if (thumbs < 45 && (type == 1 || type == 3)) {
                    String t = thumb(f, type == 3);
                    if (t != null) { o.put("thumb", t); thumbs++; }
                }
                out.put(o);
            }
        }
        return out;
    }

    @SuppressWarnings("deprecation")
    private static String thumb(File f, boolean video) {
        try {
            Bitmap b;
            if (Build.VERSION.SDK_INT >= 29) {
                b = video ? ThumbnailUtils.createVideoThumbnail(f, new Size(200, 200), null) : ThumbnailUtils.createImageThumbnail(f, new Size(200, 200), null);
            } else if (video) {
                b = ThumbnailUtils.createVideoThumbnail(f.getAbsolutePath(), MediaStore.Images.Thumbnails.MINI_KIND);
            } else {
                BitmapFactory.Options o = new BitmapFactory.Options();
                o.inSampleSize = 8;
                b = BitmapFactory.decodeFile(f.getAbsolutePath(), o);
            }
            if (b == null) return null;
            return dataUrl(b, false, 60);
        } catch (Exception e) {
            return null;
        }
    }

    /* ───────────────────────────── apps (quick actions) ───────────────────────────── */

    static JSONArray apps(Context ctx) throws Exception {
        PackageManager pm = ctx.getPackageManager();
        Intent i = new Intent(Intent.ACTION_MAIN).addCategory(Intent.CATEGORY_LAUNCHER);
        List<ResolveInfo> list = pm.queryIntentActivities(i, 0);
        List<JSONObject> items = new ArrayList<>();
        for (ResolveInfo r : list) {
            String pkg = r.activityInfo.packageName;
            if (pkg.equals(ctx.getPackageName())) continue;
            items.add(new JSONObject().put("name", String.valueOf(r.loadLabel(pm))).put("app", pkg));
        }
        Collections.sort(items, (a, b) -> a.optString("name").compareToIgnoreCase(b.optString("name")));
        JSONArray out = new JSONArray();
        String seen = "|";
        for (JSONObject o : items) {
            if (seen.contains("|" + o.optString("app") + "|")) continue;
            seen += o.optString("app") + "|";
            out.put(o);
        }
        return out;
    }

    static JSONArray browsers(Context ctx) throws Exception {
        PackageManager pm = ctx.getPackageManager();
        Intent i = new Intent(Intent.ACTION_VIEW, Uri.parse("https://example.com")).addCategory(Intent.CATEGORY_BROWSABLE);
        JSONArray out = new JSONArray();
        String seen = "|";
        for (ResolveInfo r : pm.queryIntentActivities(i, Build.VERSION.SDK_INT >= 23 ? PackageManager.MATCH_ALL : 0)) {
            String pkg = r.activityInfo.packageName;
            if (seen.contains("|" + pkg + "|")) continue;
            seen += pkg + "|";
            out.put(new JSONObject().put("browser", pkg).put("browserName", String.valueOf(r.loadLabel(pm))).put("dir", "").put("name", String.valueOf(r.loadLabel(pm))));
        }
        return out;
    }

    static String appIcon(Context ctx, String pkg) {
        try {
            Drawable d = ctx.getPackageManager().getApplicationIcon(pkg);
            Bitmap b = Bitmap.createBitmap(96, 96, Bitmap.Config.ARGB_8888);
            Canvas c = new Canvas(b);
            d.setBounds(0, 0, 96, 96);
            d.draw(c);
            return dataUrl(b, true, 100);
        } catch (Exception e) {
            return "";
        }
    }

    static String appName(Context ctx, String pkg) {
        try {
            PackageManager pm = ctx.getPackageManager();
            return String.valueOf(pm.getApplicationLabel(pm.getApplicationInfo(pkg, 0)));
        } catch (Exception e) {
            return pkg;
        }
    }

    /** Opens an app, or a link in a chosen browser. Started from the accessibility service when it runs (allowed from the background). */
    static String run(Context ctx, JSONObject m) {
        Context starter = ControlService.instance != null ? ControlService.instance : ctx;
        try {
            Intent i;
            if ("app".equals(m.optString("kind"))) {
                i = starter.getPackageManager().getLaunchIntentForPackage(m.optString("app"));
                if (i == null) return "app not found";
            } else {
                String u = m.optString("url");
                if (!u.startsWith("http://") && !u.startsWith("https://")) u = "https://" + u;
                i = new Intent(Intent.ACTION_VIEW, Uri.parse(u));
                String b = m.optString("browser");
                if (!b.isEmpty()) i.setPackage(b);
            }
            i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            starter.startActivity(i);
            return null;
        } catch (Exception e) {
            return "could not open it";
        }
    }

    /* ───────────────────────────── copy history ───────────────────────────── */

    private static final String HIST = "pcr_clip_history";

    /** Remembers a text that was copied on this phone (newest first, at most 50). */
    static synchronized void remember(Context ctx, String text) {
        if (text == null || text.trim().isEmpty() || text.length() > 100_000) return;
        try {
            SharedPreferences p = ctx.getSharedPreferences(HIST, Context.MODE_PRIVATE);
            JSONArray old = new JSONArray(p.getString("items", "[]"));
            JSONArray out = new JSONArray();
            out.put(new JSONObject().put("id", HostCrypto.randHex(6)).put("kind", "text").put("text", text).put("ts", System.currentTimeMillis()));
            for (int i = 0; i < old.length() && out.length() < 50; i++) {
                if (!text.equals(old.getJSONObject(i).optString("text"))) out.put(old.getJSONObject(i));
            }
            p.edit().putString("items", out.toString()).apply();
        } catch (Exception ignored) {}
    }

    static synchronized JSONArray history(Context ctx) {
        try {
            return new JSONArray(ctx.getSharedPreferences(HIST, Context.MODE_PRIVATE).getString("items", "[]"));
        } catch (Exception e) {
            return new JSONArray();
        }
    }

    static synchronized String historyText(Context ctx, String id) {
        JSONArray a = history(ctx);
        for (int i = 0; i < a.length(); i++) if (id.equals(a.optJSONObject(i).optString("id"))) return a.optJSONObject(i).optString("text");
        return null;
    }

    static synchronized void forget(Context ctx, String id) {
        JSONArray a = history(ctx), out = new JSONArray();
        for (int i = 0; i < a.length(); i++) if (id == null || !id.equals(a.optJSONObject(i).optString("id"))) out.put(a.optJSONObject(i));
        ctx.getSharedPreferences(HIST, Context.MODE_PRIVATE).edit().putString("items", (id == null ? new JSONArray() : out).toString()).apply();
    }


    /* ───────────────────────────── file management ───────────────────────────── */

    static boolean validName(String n) {
        return n != null && !n.isEmpty() && !n.equals(".") && !n.equals("..") && !n.matches(".*[<>:\"/\\\\|?*].*") && n.trim().equals(n);
    }

    static File known(String name) {
        String d;
        switch (name) {
            case "pictures": d = android.os.Environment.DIRECTORY_PICTURES; break;
            case "documents": d = android.os.Environment.DIRECTORY_DOCUMENTS; break;
            default: d = android.os.Environment.DIRECTORY_DOWNLOADS;      // a phone has no desktop
        }
        File f = android.os.Environment.getExternalStoragePublicDirectory(d);
        f.mkdirs();
        return f;
    }

    static File resolve(String dir) {
        return dir != null && dir.startsWith("~") ? known(dir.substring(1)) : new File(dir == null ? "" : dir);
    }

    static boolean deleteTree(File f) {
        File[] kids = f.isDirectory() ? f.listFiles() : null;
        if (kids != null) for (File k : kids) deleteTree(k);
        return f.delete();
    }

    static JSONArray find(File dir, String q) throws Exception {
        JSONArray out = new JSONArray();
        String needle = q.trim().toLowerCase(Locale.ROOT);
        if (needle.isEmpty()) return out;
        long deadline = System.currentTimeMillis() + 8000;
        java.util.ArrayDeque<File> todo = new java.util.ArrayDeque<>();
        todo.add(dir);
        int seen = 0;
        while (!todo.isEmpty() && out.length() < 200 && seen < 60000 && System.currentTimeMillis() < deadline) {
            File[] kids = todo.poll().listFiles();
            if (kids == null) continue;
            for (File k : kids) {
                seen++;
                if (k.getName().startsWith(".")) continue;
                if (k.isDirectory()) todo.add(k);
                if (k.getName().toLowerCase(Locale.ROOT).contains(needle)) {
                    out.put(new JSONObject().put("name", k.getName()).put("path", k.getAbsolutePath()).put("dir", k.isDirectory())
                        .put("size", k.isDirectory() ? 0 : k.length()).put("mtime", k.lastModified()));
                }
            }
        }
        return out;
    }

    static JSONObject thumbs(JSONArray paths, int size) throws Exception {
        JSONObject out = new JSONObject();
        for (int i = 0; i < paths.length() && i < 80; i++) {
            File f = new File(paths.getString(i));
            String n = f.getName().toLowerCase(Locale.ROOT);
            boolean video = n.endsWith(".mp4") || n.endsWith(".mkv") || n.endsWith(".webm") || n.endsWith(".3gp") || n.endsWith(".mov");
            boolean picture = n.endsWith(".jpg") || n.endsWith(".jpeg") || n.endsWith(".png") || n.endsWith(".webp") || n.endsWith(".gif") || n.endsWith(".heic");
            if (!f.isFile() || !(video || picture)) continue;
            String t = thumbSized(f, video, size);
            if (t != null) out.put(f.getAbsolutePath(), t);
        }
        return out;
    }

    @SuppressWarnings("deprecation")
    private static String thumbSized(File f, boolean video, int size) {
        try {
            Bitmap b;
            if (Build.VERSION.SDK_INT >= 29) {
                b = video ? ThumbnailUtils.createVideoThumbnail(f, new Size(size, size), null) : ThumbnailUtils.createImageThumbnail(f, new Size(size, size), null);
            } else if (video) {
                b = ThumbnailUtils.createVideoThumbnail(f.getAbsolutePath(), MediaStore.Images.Thumbnails.MINI_KIND);
            } else {
                BitmapFactory.Options o = new BitmapFactory.Options();
                o.inJustDecodeBounds = true;
                BitmapFactory.decodeFile(f.getAbsolutePath(), o);
                o.inSampleSize = Math.max(1, Math.max(o.outWidth, o.outHeight) / size);
                o.inJustDecodeBounds = false;
                b = BitmapFactory.decodeFile(f.getAbsolutePath(), o);
            }
            return b == null ? null : dataUrl(b, false, 72);
        } catch (Exception e) {
            return null;
        }
    }
}
