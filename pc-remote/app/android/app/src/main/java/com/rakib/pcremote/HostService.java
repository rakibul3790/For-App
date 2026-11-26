package com.rakib.pcremote;

import android.app.Activity;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.IntentFilter;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.content.res.Configuration;
import android.graphics.Bitmap;
import android.graphics.PixelFormat;
import android.graphics.Point;
import android.hardware.display.DisplayManager;
import android.hardware.display.VirtualDisplay;
import android.media.AudioManager;
import android.media.Image;
import android.media.ImageReader;
import android.media.projection.MediaProjection;
import android.media.projection.MediaProjectionManager;
import android.os.BatteryManager;
import android.os.Build;
import android.os.Handler;
import android.os.HandlerThread;
import android.os.IBinder;
import android.os.PowerManager;
import android.os.SystemClock;
import android.provider.Settings;
import android.util.Base64;
import android.util.Log;
import android.view.Display;
import android.view.WindowManager;

import androidx.core.app.NotificationCompat;
import androidx.core.app.ServiceCompat;

import org.java_websocket.WebSocket;
import org.java_websocket.client.WebSocketClient;
import org.java_websocket.handshake.ServerHandshake;
import org.java_websocket.handshake.ClientHandshake;
import org.java_websocket.server.WebSocketServer;
import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStreamReader;
import java.io.OutputStream;
import java.net.HttpURLConnection;
import java.net.Inet4Address;
import java.net.InetAddress;
import java.net.InetSocketAddress;
import java.net.NetworkInterface;
import java.net.URI;
import java.net.URL;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;
import java.util.Set;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.CountDownLatch;
import java.util.concurrent.LinkedBlockingQueue;
import java.util.concurrent.TimeUnit;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Makes this phone controllable: shares its screen and accepts touch commands
 * from the paired main phone over an end-to-end encrypted connection.
 */
public class HostService extends Service {
    static final String TAG = "PCRemoteHost";
    static final String PREFS = "pcr_host";
    static final int PORT = 47700;
    static final String ACTION_STOP = "com.rakib.pcremote.STOP_HOST";
    private static final String CHANNEL = "pcr_host";

    static volatile boolean running;
    static final AtomicInteger clients = new AtomicInteger();

    private MediaProjection projection;
    private VirtualDisplay display;
    private ImageReader reader;
    private HandlerThread captureThread;
    private Handler captureHandler;
    private Server server;
    private Thread announcer, relayThread;
    private volatile RelayClient relayClient;
    private final Set<Session> sessions = ConcurrentHashMap.newKeySet();
    private final java.util.concurrent.ExecutorService labelPool = java.util.concurrent.Executors.newSingleThreadExecutor();

    private final Object frameLock = new Object();
    private Bitmap latest;          // most recent screen picture
    private long frameNo;
    private int latestW;            // visible width inside `latest` (rows can be padded)
    private volatile HostExtras.Recorder recorder;
    private volatile Session recorderOwner;
    private HostExtras.SoundCapture sound;
    private final Set<Session> soundSessions = ConcurrentHashMap.newKeySet();
    private boolean weMuted;
    private int capW, capH, realW, realH;

    /* ───────────── identity ───────────── */

    static String code(Context ctx) {
        SharedPreferences p = ctx.getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String c = p.getString("code", "");
        if (HostCrypto.normalize(c == null ? "" : c).length() != 16) {
            c = HostCrypto.newCode();
            p.edit().putString("code", c).apply();
        }
        return c;
    }

    static String deviceName(Context ctx) {
        String n = null;
        try { n = Settings.Global.getString(ctx.getContentResolver(), "device_name"); } catch (Exception ignored) {}
        if (n == null || n.isEmpty()) n = Build.MODEL;
        return n == null || n.isEmpty() ? "Android phone" : n;
    }

    static List<String> lanAddresses() {
        List<String> out = new ArrayList<>();
        try {
            for (NetworkInterface ni : Collections.list(NetworkInterface.getNetworkInterfaces())) {
                if (!ni.isUp() || ni.isLoopback()) continue;
                for (InetAddress a : Collections.list(ni.getInetAddresses())) {
                    if (a instanceof Inet4Address && a.isSiteLocalAddress()) out.add(a.getHostAddress() + ":" + PORT);
                }
            }
        } catch (Exception ignored) {}
        return out;
    }

    /* ───────────── lifecycle ───────────── */

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        if (intent == null || ACTION_STOP.equals(intent.getAction())) {
            Log.i(TAG, "stop requested");
            stopSelf();
            return START_NOT_STICKY;
        }
        if (running) return START_NOT_STICKY;
        try {
            startForegroundNow();
            int resultCode = intent.getIntExtra("resultCode", Activity.RESULT_CANCELED);
            Intent data = intent.getParcelableExtra("data");
            MediaProjectionManager mpm = (MediaProjectionManager) getSystemService(Context.MEDIA_PROJECTION_SERVICE);
            projection = mpm.getMediaProjection(resultCode, data);
            if (projection == null) throw new IllegalStateException("screen capture was not granted");
            captureThread = new HandlerThread("pcr-capture");
            captureThread.start();
            captureHandler = new Handler(captureThread.getLooper());
            projection.registerCallback(new MediaProjection.Callback() {
                @Override
                public void onStop() {
                    Log.i(TAG, "Android ended the screen capture");
                    stopSelf();
                }
            }, captureHandler);
            startCapture();
            server = new Server(new InetSocketAddress(PORT));
            server.setReuseAddr(true);
            server.setConnectionLostTimeout(60);
            server.start();
            running = true;
            announcer = new Thread(this::announceLoop, "pcr-announce");
            announcer.start();
            relayThread = new Thread(this::relayLoop, "pcr-relay");
            relayThread.start();
            Log.i(TAG, "hosting on port " + PORT + " " + lanAddresses());
        } catch (Exception e) {
            Log.e(TAG, "could not start hosting", e);
            stopSelf();
        }
        return START_NOT_STICKY;
    }

    private void startForegroundNow() {
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationChannel ch = new NotificationChannel(CHANNEL, "Screen sharing", NotificationManager.IMPORTANCE_LOW);
            getSystemService(NotificationManager.class).createNotificationChannel(ch);
        }
        Intent open = new Intent(this, MainActivity.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        Intent stop = new Intent(this, HostService.class).setAction(ACTION_STOP);
        Notification n = new NotificationCompat.Builder(this, CHANNEL)
            .setSmallIcon(R.drawable.ic_stat_pc)
            .setContentTitle("This phone can be controlled")
            .setContentText("Your main phone can see and use this screen")
            .setOngoing(true)
            .setContentIntent(PendingIntent.getActivity(this, 0, open, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE))
            .addAction(0, "Stop", PendingIntent.getService(this, 1, stop, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE))
            .build();
        int type = Build.VERSION.SDK_INT >= 29 ? ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PROJECTION : 0;
        ServiceCompat.startForeground(this, 3, n, type);
    }

    @Override
    public void onDestroy() {
        Log.i(TAG, "hosting stopped");
        for (Session x : new ArrayList<>(soundSessions)) soundOff(x);
        if (recorder != null) { recorder.abort(); recorder = null; }
        running = false;
        clients.set(0);
        for (Session s : sessions) s.close();
        try { if (server != null) server.stop(500); } catch (Exception ignored) {}
        try { if (display != null) display.release(); } catch (Exception ignored) {}
        try { if (reader != null) reader.close(); } catch (Exception ignored) {}
        try { if (projection != null) projection.stop(); } catch (Exception ignored) {}
        if (captureThread != null) captureThread.quitSafely();
        if (announcer != null) announcer.interrupt();
        if (relayThread != null) relayThread.interrupt();
        try { RelayClient rc = relayClient; if (rc != null) rc.close(); } catch (Exception ignored) {}
        super.onDestroy();
    }

    @Override
    public void onConfigurationChanged(Configuration newConfig) {
        super.onConfigurationChanged(newConfig);
        if (captureHandler != null) captureHandler.post(this::resizeCaptureIfNeeded);   // rotation
    }

    /* ───────────── screen capture ───────────── */

    private Point realSize() {
        Point p = new Point();
        WindowManager wm = (WindowManager) getSystemService(Context.WINDOW_SERVICE);
        if (Build.VERSION.SDK_INT >= 30) {
            android.graphics.Rect r = wm.getMaximumWindowMetrics().getBounds();
            p.set(r.width(), r.height());
        } else {
            Display d = wm.getDefaultDisplay();
            d.getRealSize(p);
        }
        return p;
    }

    private void computeSizes() {
        Point p = realSize();
        realW = p.x;
        realH = p.y;
        float k = Math.min(1f, 1280f / Math.max(realW, realH));
        capW = Math.max(2, Math.round(realW * k) & ~1);
        capH = Math.max(2, Math.round(realH * k) & ~1);
    }

    private ImageReader newReader() {
        ImageReader r = ImageReader.newInstance(capW, capH, PixelFormat.RGBA_8888, 2);
        r.setOnImageAvailableListener(this::onImage, captureHandler);
        return r;
    }

    private void startCapture() {
        computeSizes();
        reader = newReader();
        int dpi = getResources().getDisplayMetrics().densityDpi;
        display = projection.createVirtualDisplay("pcr-screen", capW, capH, dpi,
            DisplayManager.VIRTUAL_DISPLAY_FLAG_AUTO_MIRROR, reader.getSurface(), null, captureHandler);
    }

    private void resizeCaptureIfNeeded() {
        int ow = capW, oh = capH;
        computeSizes();
        if (ow == capW && oh == capH || display == null) return;
        ImageReader old = reader;
        reader = newReader();
        display.resize(capW, capH, getResources().getDisplayMetrics().densityDpi);
        display.setSurface(reader.getSurface());
        if (old != null) old.close();
    }

    private Bitmap spare;           // reused while nobody is watching, so idle copies cost no memory churn

    /** Asks Android for a picture right now (it normally sends one only when the screen changes). */
    private void forceFrame() {
        try {
            if (display != null && reader != null) {
                display.setSurface(null);
                display.setSurface(reader.getSurface());
            }
        } catch (Exception e) {
            Log.w(TAG, "could not request a frame", e);
        }
    }

    /**
     * Android delivers a picture only when the screen changes, so every one is
     * copied: a stream that starts later can then begin with the current screen.
     */
    private void onImage(ImageReader r) {
        Image img = null;
        try {
            img = r.acquireLatestImage();
            if (img == null) return;
            boolean watched = recorder != null;
            for (Session s : sessions) if (s.streaming || s.video != null) { watched = true; break; }
            Image.Plane plane = img.getPlanes()[0];
            int rowPixels = plane.getRowStride() / plane.getPixelStride();
            int h = img.getHeight();
            Bitmap bmp;
            if (watched) {
                bmp = Bitmap.createBitmap(rowPixels, h, Bitmap.Config.ARGB_8888);   // a sender may still hold the previous one
            } else {
                if (spare == null || spare.getWidth() != rowPixels || spare.getHeight() != h) spare = Bitmap.createBitmap(rowPixels, h, Bitmap.Config.ARGB_8888);
                bmp = spare;
            }
            ByteBuffer px = plane.getBuffer();
            if (px.remaining() < bmp.getByteCount()) {           // some devices leave the last row unpadded
                ByteBuffer padded = ByteBuffer.allocate(bmp.getByteCount());
                padded.put(px);
                padded.rewind();
                px = padded;
            }
            bmp.copyPixelsFromBuffer(px);
            synchronized (frameLock) {
                latest = bmp;
                latestW = img.getWidth();
                if (frameNo == 0) Log.i(TAG, "first picture " + img.getWidth() + "x" + h + " (row " + rowPixels + ")");
                frameNo++;
                frameLock.notifyAll();
            }
            HostExtras.Recorder rec = recorder;
            if (rec != null) rec.frame(bmp, img.getWidth());
            for (Session s : sessions) { HostExtras.VideoSender v = s.video; if (v != null) v.frame(bmp, img.getWidth()); }
        } catch (Exception e) {
            Log.w(TAG, "frame failed", e);
        } finally {
            if (img != null) img.close();
        }
    }

    /** A picture of the whole screen at its real resolution (the stream itself is smaller). */
    private Bitmap fullShot() {
        final Bitmap[] result = new Bitmap[1];
        final java.util.concurrent.CountDownLatch got = new java.util.concurrent.CountDownLatch(1);
        final ImageReader[] full = new ImageReader[1];
        captureHandler.post(() -> {
            try {
                Point p = realSize();
                int w = p.x & ~1, h = p.y & ~1;
                full[0] = ImageReader.newInstance(w, h, PixelFormat.RGBA_8888, 2);
                full[0].setOnImageAvailableListener(r -> {
                    Image img = r.acquireLatestImage();
                    if (img == null || result[0] != null) { if (img != null) img.close(); return; }
                    try {
                        Image.Plane plane = img.getPlanes()[0];
                        int row = plane.getRowStride() / plane.getPixelStride();
                        Bitmap b = Bitmap.createBitmap(row, img.getHeight(), Bitmap.Config.ARGB_8888);
                        ByteBuffer px = plane.getBuffer();
                        if (px.remaining() < b.getByteCount()) { ByteBuffer pad = ByteBuffer.allocate(b.getByteCount()); pad.put(px); pad.rewind(); px = pad; }
                        b.copyPixelsFromBuffer(px);
                        result[0] = row == img.getWidth() ? b : Bitmap.createBitmap(b, 0, 0, img.getWidth(), img.getHeight());
                    } finally {
                        img.close();
                        got.countDown();
                    }
                }, captureHandler);
                display.resize(w, h, getResources().getDisplayMetrics().densityDpi);
                display.setSurface(full[0].getSurface());
            } catch (Exception e) {
                got.countDown();
            }
        });
        try { got.await(3, TimeUnit.SECONDS); } catch (InterruptedException ignored) {}
        captureHandler.post(() -> {                      // back to the stream's size
            try {
                display.resize(capW, capH, getResources().getDisplayMetrics().densityDpi);
                display.setSurface(reader.getSurface());
            } catch (Exception ignored) {}
            if (full[0] != null) full[0].close();
        });
        if (result[0] != null) return result[0];
        synchronized (frameLock) {                       // fall back to the latest stream picture
            return latest == null ? null : Bitmap.createBitmap(latest, 0, 0, latestW, latest.getHeight());
        }
    }

    /** Sound on the main phone: capture what plays here, and keep this phone quiet meanwhile. */
    private synchronized String soundOn(Session s) {
        if (!HostExtras.soundAllowed(this)) return "sound not allowed";
        soundSessions.add(s);
        if (sound != null) return null;
        try {
            sound = new HostExtras.SoundCapture(projection, (buf, n, rate) -> {
                byte[] pkt = HostExtras.adpcm(buf, n);
                for (Session x : soundSessions) {
                    try { x.send(new JSONObject().put("t", "aud").put("sr", rate).put("ch", 2).put("n", n / 2), pkt); } catch (Exception ignored) {}
                }
            });
        } catch (Exception e) {
            soundSessions.remove(s);
            return "sound capture unavailable";
        }
        try {
            AudioManager am = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
            if (Build.VERSION.SDK_INT >= 23 && !am.isStreamMute(AudioManager.STREAM_MUSIC)) {
                am.adjustStreamVolume(AudioManager.STREAM_MUSIC, AudioManager.ADJUST_MUTE, 0);
                weMuted = true;
            }
        } catch (Exception ignored) {}
        return null;
    }

    private synchronized void soundOff(Session s) {
        soundSessions.remove(s);
        if (!soundSessions.isEmpty() || sound == null) return;
        sound.stop();
        sound = null;
        if (weMuted) {
            try {
                AudioManager am = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
                am.adjustStreamVolume(AudioManager.STREAM_MUSIC, AudioManager.ADJUST_UNMUTE, 0);
            } catch (Exception ignored) {}
            weMuted = false;
        }
    }

    /* ───────────── presence ───────────── */

    private void announceLoop() {
        while (running) {
            try {
                byte[] master = HostCrypto.master(code(this));
                JSONObject body = new JSONObject();
                body.put("v", 1).put("name", deviceName(this)).put("lan", new JSONArray(lanAddresses()))
                    .put("tunnel", "").put("ts", System.currentTimeMillis() / 1000).put("kind", "beat");
                byte[] sealed = HostCrypto.sealAnnounce(HostCrypto.hmac(master, "announce"), body.toString().getBytes(StandardCharsets.UTF_8));
                HttpURLConnection c = (HttpURLConnection) new URL("https://ntfy.sh/" + HostCrypto.topic(master)).openConnection();
                c.setRequestMethod("POST");
                c.setConnectTimeout(15000);
                c.setReadTimeout(15000);
                c.setDoOutput(true);
                c.setRequestProperty("Title", "beat");
                try (OutputStream os = c.getOutputStream()) {
                    os.write(Base64.encode(sealed, Base64.NO_WRAP));
                }
                c.getResponseCode();
                c.disconnect();
            } catch (Exception ignored) {
                // no internet: the main phone can still connect directly over Wi-Fi
            }
            try {
                Thread.sleep(5 * 60 * 1000);
            } catch (InterruptedException e) {
                return;
            }
        }
    }

    /* ───────────── connections ───────────── */

    private final List<Long> failures = Collections.synchronizedList(new ArrayList<>());

    private boolean tooManyFailures() {
        long cut = System.currentTimeMillis() - 5 * 60 * 1000;
        synchronized (failures) {
            failures.removeIf(t -> t < cut);
            return failures.size() >= 8;
        }
    }

    /** Starts the key handshake on a connection, however it was made (direct or through the relay). */
    private Session openSession(WebSocket ws) {
        Session s = new Session(ws);
        try {
            ws.send(new JSONObject().put("t", "hello").put("v", 1).put("nonce", s.nonce).put("name", deviceName(this)).toString());
        } catch (Exception e) {
            ws.close();
        }
        return s;
    }

    private void onText(WebSocket ws, Session s, String text) {
        if (s == null || s.ready) return;
        try {
            JSONObject m = new JSONObject(text);
            String cnonce = m.optString("cnonce");
            byte[] master = HostCrypto.master(code(this));
            byte[] auth = HostCrypto.hmac(master, "auth");
            String want = HostCrypto.hex(HostCrypto.hmac(auth, "c|" + s.nonce + "|" + cnonce));
            boolean ok = cnonce.length() >= 16 && MessageDigest.isEqual(want.getBytes(StandardCharsets.UTF_8), m.optString("mac").getBytes(StandardCharsets.UTF_8));
            if (!ok) {
                failures.add(System.currentTimeMillis());
                Thread.sleep(1000);
                ws.send("{\"t\":\"fail\"}");
                ws.close();
                return;
            }
            byte[] sk = HostCrypto.hmac(master, "session|" + s.nonce + "|" + cnonce);
            s.out = new HostCrypto.Sealer(sk, 1);
            s.in = new HostCrypto.Sealer(sk, 2);
            ws.send(new JSONObject().put("t", "ok").put("mac", HostCrypto.hex(HostCrypto.hmac(auth, "s|" + s.nonce + "|" + cnonce))).toString());
            s.ready = true;
            sessions.add(s);
            clients.set(sessions.size());
        } catch (Exception e) {
            ws.close();
        }
    }

    private void onBinary(WebSocket ws, Session s, ByteBuffer data) {
        if (s == null || !s.ready) return;
        try {
            byte[] ct = new byte[data.remaining()];
            data.get(ct);
            byte[] plain = s.in.open(ct);
            int ml = ByteBuffer.wrap(plain, 0, 4).getInt();
            JSONObject meta = new JSONObject(new String(plain, 4, ml, StandardCharsets.UTF_8));
            s.dispatch(meta, Arrays.copyOfRange(plain, 4 + ml, plain.length));
        } catch (Exception e) {
            Log.w(TAG, "bad message", e);
            ws.close();
        }
    }

    private class Server extends WebSocketServer {
        Server(InetSocketAddress addr) {
            super(addr);
        }

        @Override
        public void onStart() {}

        @Override
        public void onOpen(WebSocket ws, ClientHandshake h) {
            if (tooManyFailures() || !"/ws".equals(h.getResourceDescriptor())) {
                ws.close();
                return;
            }
            ws.setAttachment(openSession(ws));
        }

        @Override
        public void onMessage(WebSocket ws, String text) {
            onText(ws, ws.getAttachment(), text);
        }

        @Override
        public void onMessage(WebSocket ws, ByteBuffer data) {
            onBinary(ws, ws.getAttachment(), data);
        }

        @Override
        public void onClose(WebSocket ws, int code, String reason, boolean remote) {
            Session s = ws.getAttachment();
            if (s != null) s.close();
        }

        @Override
        public void onError(WebSocket ws, Exception e) {
            Log.w(TAG, "socket error", e);
        }
    }

    /* ───────────── remote access through the owner's PC ───────────── */

    /**
     * Away from the main phone's Wi-Fi the two phones meet on the owner's PC:
     * this phone connects out to it and waits; the PC passes messages along.
     * They stay encrypted with this phone's own key, so the PC cannot read them.
     */
    private class RelayClient extends WebSocketClient {
        final CountDownLatch closed = new CountDownLatch(1);
        Session session;

        RelayClient(URI uri) {
            super(uri);
        }

        @Override
        public void onOpen(ServerHandshake h) {
            Log.i(TAG, "waiting on the relay");
        }

        @Override
        public void onMessage(String text) {
            if (session == null) {
                if (text.contains("\"relay.open\"")) { session = openSession(this); session.via = "your PC"; }
            } else if (text.contains("\"relay.close\"")) {
                close();                                   // one visit per connection: reconnect and wait again
            } else {
                onText(this, session, text);
            }
        }

        @Override
        public void onMessage(ByteBuffer data) {
            onBinary(this, session, data);
        }

        @Override
        public void onClose(int code, String reason, boolean remote) {
            if (session != null) session.close();
            closed.countDown();
        }

        @Override
        public void onError(Exception e) {}
    }

    private static String asWs(String url) {
        String u = url.trim();
        while (u.endsWith("/")) u = u.substring(0, u.length() - 1);
        if (u.startsWith("https://")) return "wss://" + u.substring(8);
        if (u.startsWith("http://")) return "ws://" + u.substring(7);
        return u;
    }

    /** Finds where the PC can be reached right now: its tunnel address from its presence note, else what we were told. */
    private String relayBase(SharedPreferences p) {
        try {
            String base = p.getString("relay_base", "https://ntfy.sh");
            while (base.endsWith("/")) base = base.substring(0, base.length() - 1);
            HttpURLConnection c = (HttpURLConnection) new URL(base + "/" + p.getString("relay_topic", "") + "/json?poll=1&since=12h").openConnection();
            c.setConnectTimeout(10000);
            c.setReadTimeout(10000);
            String last = null;
            try (BufferedReader r = new BufferedReader(new InputStreamReader(c.getInputStream(), StandardCharsets.UTF_8))) {
                String line;
                while ((line = r.readLine()) != null) {
                    if (line.contains("\"message\"")) last = line;
                }
            }
            c.disconnect();
            if (last != null) {
                byte[] sealed = Base64.decode(new JSONObject(last).optString("message").trim(), Base64.DEFAULT);
                JSONObject note = new JSONObject(new String(HostCrypto.openAnnounce(HostCrypto.unhex(p.getString("relay_akey", "")), sealed), StandardCharsets.UTF_8));
                String tunnel = note.optString("tunnel");
                if (!tunnel.isEmpty()) {
                    p.edit().putString("relay_url", tunnel).apply();
                    return asWs(tunnel);
                }
            }
        } catch (Exception ignored) {
            // no internet or no fresh note: fall back to what the main phone told us
        }
        String url = p.getString("relay_url", "");
        if (!url.isEmpty()) return asWs(url);
        try {
            JSONArray lan = new JSONArray(p.getString("relay_lan", "[]"));
            if (lan.length() > 0) return asWs(lan.getString(0));
        } catch (Exception ignored) {}
        return null;
    }

    private void relayLoop() {
        long wait = 3000;
        while (running) {
            try {
                SharedPreferences p = getSharedPreferences(PREFS, Context.MODE_PRIVATE);
                String rkey = p.getString("relay_rkey", "");
                String base = rkey.isEmpty() ? null : relayBase(p);
                if (base == null) {
                    Thread.sleep(rkey.isEmpty() ? 5000 : 30000);
                    continue;
                }
                byte[] master = HostCrypto.master(code(this));
                String room = HostCrypto.hex(HostCrypto.hmac(master, "room")).substring(0, 32);
                String auth = HostCrypto.hex(HostCrypto.hmac(HostCrypto.unhex(rkey), "relay|" + room + "|host"));
                RelayClient c = new RelayClient(new URI(base + "/relay?room=" + room + "&role=host&auth=" + auth));
                c.setConnectionLostTimeout(40);
                relayClient = c;
                if (c.connectBlocking(15, TimeUnit.SECONDS)) {
                    wait = 1500;
                    c.closed.await();
                } else {
                    c.close();
                    wait = Math.min(wait * 2, 60000);
                }
                relayClient = null;
                Thread.sleep(wait);
            } catch (InterruptedException e) {
                if (!running) return;                       // otherwise: new settings arrived, go round again
            } catch (Exception e) {
                Log.w(TAG, "relay", e);
                try { Thread.sleep(15000); } catch (InterruptedException ie) { if (!running) return; }
            }
        }
    }

    /* ───────────── files ───────────── */

    private boolean filesAllowed() {
        if (Build.VERSION.SDK_INT >= 30) return android.os.Environment.isExternalStorageManager();
        return checkSelfPermission(android.Manifest.permission.WRITE_EXTERNAL_STORAGE) == android.content.pm.PackageManager.PERMISSION_GRANTED;
    }

    private JSONObject entry(String name, File f, String kind) throws Exception {
        JSONObject o = new JSONObject().put("name", name).put("path", f.getAbsolutePath()).put("dir", f.isDirectory())
            .put("size", f.isDirectory() ? 0 : f.length()).put("mtime", f.lastModified());
        if (kind != null) o.put("kind", kind);
        return o;
    }

    private JSONObject listDir(String path) throws Exception {
        if (!filesAllowed()) throw new IOException("no file access");
        File root = android.os.Environment.getExternalStorageDirectory();
        JSONArray out = new JSONArray();
        JSONObject res = new JSONObject().put("root", root.getAbsolutePath());
        if (path == null || path.isEmpty()) {
            out.put(entry("Internal storage", root, "drive"));
            for (String n : new String[] { "Download", "DCIM", "Pictures", "Movies", "Music", "Documents" }) {
                File f = new File(root, n);
                if (f.isDirectory()) out.put(entry(n, f, "folder"));
            }
            return res.put("path", "").put("parent", JSONObject.NULL).put("entries", out);
        }
        File dir = new File(path).getCanonicalFile();
        File[] files = dir.listFiles();
        if (files == null) throw new IOException(dir.exists() ? "access denied" : "not found");
        Arrays.sort(files, (x, y) -> x.isDirectory() != y.isDirectory() ? (x.isDirectory() ? -1 : 1) : x.getName().compareToIgnoreCase(y.getName()));
        for (File f : files) {
            if (!f.getName().startsWith(".")) out.put(entry(f.getName(), f, null));
        }
        boolean top = dir.equals(root) || dir.getParentFile() == null;
        return res.put("path", dir.getAbsolutePath()).put("parent", top ? "" : dir.getParent()).put("entries", out);
    }

    private static class Upload {
        File tmp, target;
        FileOutputStream out;

        void abort() {
            try { out.close(); } catch (Exception ignored) {}
            tmp.delete();
        }
    }

    private static File freeName(File dir, String name) {
        File f = new File(dir, name);
        if (!f.exists()) return f;
        int dot = name.lastIndexOf('.');
        String stem = dot > 0 ? name.substring(0, dot) : name, ext = dot > 0 ? name.substring(dot) : "";
        for (int i = 1; ; i++) {
            f = new File(dir, stem + " (" + i + ")" + ext);
            if (!f.exists()) return f;
        }
    }

    private class Session {
        final WebSocket ws;
        final String nonce = HostCrypto.randHex(16);
        HostCrypto.Sealer out, in;
        volatile boolean ready, streaming, closed;
        volatile int maxW = 720, quality = 55;
        final AtomicInteger inflight = new AtomicInteger();
        volatile long lastAck;
        volatile boolean resend;                   // a new stream starts by sending the current picture again
        Thread streamer;
        float downX, downY;                         // where the current live touch started (pixels)
        volatile java.util.concurrent.Future<String> downLabel;
        final ConcurrentHashMap<String, Upload> uploads = new ConcurrentHashMap<>();
        final ConcurrentHashMap<String, LinkedBlockingQueue<Boolean>> downloads = new ConcurrentHashMap<>();
        volatile HostExtras.VideoSender video;      // smooth video (H.264) instead of pictures
        volatile boolean videoSkipping;
        String via = "Wi-Fi", clientName = "";
        long histAt;

        Session(WebSocket ws) {
            this.ws = ws;
        }

        void close() {
            closed = true;
            streaming = false;
            sessions.remove(this);
            clients.set(sessions.size());
            synchronized (frameLock) { frameLock.notifyAll(); }
            for (Upload u : uploads.values()) u.abort();
            uploads.clear();
            for (LinkedBlockingQueue<Boolean> q : downloads.values()) q.offer(false);
            stopVideo();
            if (histAt != 0) HostExtras.connHistoryEnd(HostService.this, histAt, (System.currentTimeMillis() - histAt) / 1000);
            soundOff(this);
            if (recorderOwner == this && recorder != null) { HostExtras.Recorder r = recorder; recorder = null; r.abort(); }
            try { ws.close(); } catch (Exception ignored) {}
        }

        synchronized void send(JSONObject meta, byte[] payload) {
            if (closed) return;
            try {
                byte[] mj = meta.toString().getBytes(StandardCharsets.UTF_8);
                int pl = payload == null ? 0 : payload.length;
                ByteBuffer buf = ByteBuffer.allocate(4 + mj.length + pl);
                buf.putInt(mj.length).put(mj);
                if (payload != null) buf.put(payload);
                ws.send(out.seal(buf.array()));
            } catch (Exception e) {
                close();
            }
        }

        void reply(JSONObject req, JSONObject res, String err) throws Exception {
            if (!req.has("id")) return;
            if (res == null) res = new JSONObject();
            res.put("re", req.get("id")).put("ok", err == null);
            if (err != null) res.put("err", err);
            send(res, null);
        }

        void stopVideo() {
            HostExtras.VideoSender v = video;
            video = null;
            if (v != null) v.stop();
        }

        /** Starts H.264 frames; null when this phone cannot encode them (pictures are used then). */
        JSONObject startVideo(int maxW, int q) {
            if (Build.VERSION.SDK_INT < 23 || capW == 0) return null;
            try {
                inflight.set(0);
                videoSkipping = false;
                final int[] seq = {0};
                HostExtras.VideoSender v = new HostExtras.VideoSender(capW, capH, maxW, q, (data, key) -> {
                    if (inflight.get() >= 12) {
                        if (SystemClock.elapsedRealtime() - lastAck > 4000) inflight.set(0);
                        if (!videoSkipping) { videoSkipping = true; HostExtras.VideoSender cur = video; if (cur != null) cur.keyFrame(); }
                    }
                    if (videoSkipping) {
                        if (SystemClock.elapsedRealtime() - lastAck > 4000) { inflight.set(0); lastAck = SystemClock.elapsedRealtime(); }
                        if (!key || inflight.get() >= 4) return;
                        videoSkipping = false;
                    }
                    try {
                        HostExtras.VideoSender cur = video;
                        if (cur == null) return;
                        inflight.incrementAndGet();
                        send(new JSONObject().put("t", "vf").put("seq", ++seq[0]).put("key", key).put("w", cur.w).put("h", cur.h)
                            .put("sw", realW).put("sh", realH).put("cx", -1).put("cy", -1).put("display", 0), data);
                    } catch (Exception ignored) {}
                });
                video = v;
                lastAck = SystemClock.elapsedRealtime();
                Bitmap now;
                int nowW;
                synchronized (frameLock) { now = latest; nowW = latestW; }
                if (now != null) v.frame(now, nowW);               // start with the current screen
                if (captureHandler != null) captureHandler.post(HostService.this::forceFrame);
                return new JSONObject().put("codec", "h264").put("w", v.w).put("h", v.h).put("sw", realW).put("sh", realH);
            } catch (Exception e) {
                Log.w(TAG, "smooth video unavailable", e);
                stopVideo();
                return null;
            }
        }

        void dispatch(JSONObject m, byte[] payload) throws Exception {
            ControlService control = ControlService.instance;
            switch (m.optString("t")) {
                case "hi":
                    if (histAt == 0) {
                        clientName = m.optString("name", "A phone");
                        histAt = System.currentTimeMillis();
                        HostExtras.connHistoryAdd(HostService.this, clientName, via, histAt);
                    }
                    reply(m, new JSONObject().put("view", false), null);
                    break;
                case "hist":
                    reply(m, new JSONObject().put("items", HostExtras.connHistory(HostService.this)), null);
                    break;
                case "snap": {
                    Bitmap now;
                    int nowW;
                    synchronized (frameLock) { now = latest; nowW = latestW; }
                    if (now == null) { reply(m, null, "no picture"); break; }
                    int w = Math.max(120, Math.min(800, m.optInt("w", 400)));
                    int h = Math.max(2, now.getHeight() * w / Math.max(1, nowW));
                    Bitmap sm = Bitmap.createBitmap(w, h, Bitmap.Config.ARGB_8888);
                    new android.graphics.Canvas(sm).drawBitmap(now, new android.graphics.Rect(0, 0, nowW, now.getHeight()), new android.graphics.Rect(0, 0, w, h), new android.graphics.Paint(android.graphics.Paint.FILTER_BITMAP_FLAG));
                    ByteArrayOutputStream bo = new ByteArrayOutputStream();
                    sm.compress(Bitmap.CompressFormat.JPEG, 60, bo);
                    sm.recycle();
                    reply(m, new JSONObject().put("jpg", android.util.Base64.encodeToString(bo.toByteArray(), android.util.Base64.NO_WRAP)).put("w", w).put("h", h), null);
                    break;
                }
                case "ping":
                    reply(m, new JSONObject().put("now", System.currentTimeMillis()), null);
                    break;
                case "info":
                    JSONArray caps = new JSONArray().put("screen").put("touch").put("nav").put("text").put("clipset").put("files").put("relay").put("taplabel")
                        .put("shot").put("record").put("cliphist").put("recent").put("qa").put("refresh")
                        .put("fsops").put("thumbs").put("share").put("hist").put("snap");
                    if (Build.VERSION.SDK_INT >= 23) caps.put("h264");
                    if (HostExtras.soundAllowed(HostService.this)) caps.put("audio");
                    if (Build.VERSION.SDK_INT >= 26) caps.put("live");
                    reply(m, new JSONObject().put("info", info()).put("kind", "android").put("version", "3.4").put("caps", caps), null);
                    break;
                case "screen": {
                    streaming = false;
                    stopVideo();
                    synchronized (frameLock) { frameLock.notifyAll(); }
                    JSONObject res = new JSONObject().put("codec", "jpeg");
                    if (m.optBoolean("on")) {
                        int w = m.optInt("maxW", 720), q = m.optInt("q", 55);
                        maxW = w < 240 ? 720 : w;
                        quality = q < 20 || q > 95 ? 55 : q;
                        JSONObject v = "h264".equals(m.optString("codec")) ? startVideo(maxW, quality) : null;
                        if (v != null) res = v; else startStream();
                    }
                    reply(m, res, null);
                    break;
                }
                case "ack":
                    if (inflight.decrementAndGet() < 0) inflight.set(0);
                    lastAck = SystemClock.elapsedRealtime();
                    synchronized (frameLock) { frameLock.notifyAll(); }
                    break;
                case "g": {
                    JSONArray strokes = m.getJSONArray("strokes");
                    if (control != null && strokes.length() == 1 && strokes.getJSONObject(0).getJSONArray("pts").length() == 1) {   // a tap
                        JSONArray p = strokes.getJSONObject(0).getJSONArray("pts").getJSONArray(0);
                        tapped(control.labelAt((int) (p.getDouble(0) * realW), (int) (p.getDouble(1) * realH), realW, realH));
                    }
                    Log.i(TAG, "gesture -> " + (control == null ? "control service is off" : String.valueOf(control.gesture(strokes, realW, realH))));
                    break;
                }
                case "gs": {
                    if (control == null) break;
                    final String a = m.optString("a");
                    final float px = (float) m.optDouble("x", 0) * realW, py = (float) m.optDouble("y", 0) * realH;
                    if ("down".equals(a)) {                  // look at what is under the finger before the touch changes the screen
                        downX = px; downY = py;
                        final ControlService cs = control;
                        downLabel = labelPool.submit(() -> cs.labelAt((int) px, (int) py, realW, realH));
                    }
                    control.live(a, px, py, realW, realH);
                    if ("up".equals(a) && downLabel != null) {
                        java.util.concurrent.Future<String> f = downLabel;
                        downLabel = null;
                        if (Math.hypot(px - downX, py - downY) < Math.max(realW, realH) * 0.02) {      // it was a tap, not a swipe
                            try { tapped(f.get(350, TimeUnit.MILLISECONDS)); } catch (Exception ignored) {}
                        }
                    }
                    break;
                }
                case "text":
                    if (control != null) control.type(m.optString("s"));
                    break;
                case "clip.set": {
                    final String text = m.optString("text");
                    HostExtras.remember(HostService.this, text);
                    new Handler(android.os.Looper.getMainLooper()).post(() -> {
                        try {
                            android.content.ClipboardManager cm = (android.content.ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                            cm.setPrimaryClip(android.content.ClipData.newPlainText("PC Remote", text));
                        } catch (Exception ignored) {}
                    });
                    reply(m, null, null);
                    break;
                }
                case "relay.set":
                    getSharedPreferences(PREFS, Context.MODE_PRIVATE).edit()
                        .putString("relay_base", m.optString("base", "https://ntfy.sh")).putString("relay_topic", m.optString("topic"))
                        .putString("relay_akey", m.optString("akey")).putString("relay_rkey", m.optString("rkey"))
                        .putString("relay_url", m.optString("url")).putString("relay_lan", String.valueOf(m.optJSONArray("lan") == null ? "[]" : m.optJSONArray("lan")))
                        .apply();
                    reply(m, null, null);
                    try { RelayClient rc = relayClient; if (rc != null) rc.close(); } catch (Exception ignored) {}
                    if (relayThread != null) relayThread.interrupt();
                    break;
                case "shot":
                    new Thread(() -> {
                        try {
                            Bitmap b = fullShot();
                            if (b == null) { reply(m, null, "no picture yet"); return; }
                            android.graphics.Rect r = HostExtras.area(m.optJSONArray("rect"), b.getWidth(), b.getHeight());
                            if (r.width() != b.getWidth() || r.height() != b.getHeight()) b = Bitmap.createBitmap(b, r.left, r.top, r.width(), r.height());
                            ByteArrayOutputStream bos = new ByteArrayOutputStream();
                            b.compress(Bitmap.CompressFormat.PNG, 100, bos);
                            byte[] png = bos.toByteArray();
                            sendStream(m, "Screenshot " + HostExtras.stamp() + ".png", new java.io.ByteArrayInputStream(png), png.length, null);
                        } catch (Exception e) {
                            try { reply(m, null, "screenshot failed"); } catch (Exception ignored) {}
                        }
                    }, "pcr-shot").start();
                    break;
                case "rec.start": {
                    if (recorder != null) { reply(m, null, "a recording is already running"); break; }
                    try {
                        recorder = new HostExtras.Recorder(new File(getCacheDir(), "recordings"), capW, capH, m.optJSONArray("rect"));
                        recorderOwner = this;
                        captureHandler.post(HostService.this::forceFrame);
                        reply(m, null, null);
                        send(new JSONObject().put("t", "rec").put("state", "recording").put("sound", false), null);
                    } catch (Exception e) {
                        recorder = null;
                        reply(m, null, "recording is not available on this phone");
                    }
                    break;
                }
                case "rec.stop": {
                    final HostExtras.Recorder r = recorder;
                    if (r == null) { reply(m, null, "not recording"); break; }
                    recorder = null;
                    new Thread(() -> {
                        try {
                            if (!r.stop()) { r.file.delete(); reply(m, null, "the recording could not be saved"); return; }
                            reply(m, new JSONObject().put("path", r.file.getAbsolutePath()).put("size", r.file.length())
                                .put("name", r.file.getName()).put("secs", (System.currentTimeMillis() - r.started) / 1000), null);
                        } catch (Exception ignored) {}
                    }, "pcr-record-stop").start();
                    break;
                }
                case "aud":
                    if (m.optBoolean("on")) reply(m, null, soundOn(this)); else { soundOff(this); reply(m, null, null); }
                    break;
                case "clip.list":
                    reply(m, new JSONObject().put("items", HostExtras.history(HostService.this)), null);
                    break;
                case "clip.use":
                case "clip.paste": {
                    final String text = HostExtras.historyText(HostService.this, m.optString("item"));
                    if (text == null) { reply(m, null, "not found"); break; }
                    final boolean paste = "clip.paste".equals(m.optString("t"));
                    new Handler(android.os.Looper.getMainLooper()).post(() -> {
                        try {
                            android.content.ClipboardManager cm = (android.content.ClipboardManager) getSystemService(Context.CLIPBOARD_SERVICE);
                            cm.setPrimaryClip(android.content.ClipData.newPlainText("PC Remote", text));
                            if (paste && ControlService.instance != null) ControlService.instance.paste();
                        } catch (Exception ignored) {}
                    });
                    reply(m, null, null);
                    break;
                }
                case "clip.del":
                    HostExtras.forget(HostService.this, m.optString("item"));
                    reply(m, null, null);
                    break;
                case "clip.clear":
                    HostExtras.forget(HostService.this, null);
                    reply(m, null, null);
                    break;
                case "fs.rename": {
                    if (!filesAllowed()) { reply(m, null, "no file access"); break; }
                    File f = new File(m.optString("path"));
                    String name = m.optString("name");
                    if (!HostExtras.validName(name)) { reply(m, null, "that name cannot be used"); break; }
                    File to = new File(f.getParentFile(), name);
                    if (to.exists()) { reply(m, null, "something with that name already exists"); break; }
                    if (!f.renameTo(to)) { reply(m, null, "could not rename"); break; }
                    android.media.MediaScannerConnection.scanFile(HostService.this, new String[] { f.getAbsolutePath(), to.getAbsolutePath() }, null, null);
                    reply(m, new JSONObject().put("path", to.getAbsolutePath()), null);
                    break;
                }
                case "fs.mkdir": {
                    if (!filesAllowed()) { reply(m, null, "no file access"); break; }
                    String name = m.optString("name");
                    if (!HostExtras.validName(name)) { reply(m, null, "that name cannot be used"); break; }
                    File d = freeName(HostExtras.resolve(m.optString("dir")), name);
                    if (!d.mkdirs()) { reply(m, null, "could not make the folder"); break; }
                    reply(m, new JSONObject().put("path", d.getAbsolutePath()), null);
                    break;
                }
                case "fs.delete": {
                    if (!filesAllowed()) { reply(m, null, "no file access"); break; }
                    JSONArray paths = m.optJSONArray("paths");
                    JSONArray failed = new JSONArray();
                    for (int i = 0; paths != null && i < paths.length(); i++) {
                        File f = new File(paths.getString(i));
                        if (!HostExtras.deleteTree(f)) failed.put(f.getName());
                        else android.media.MediaScannerConnection.scanFile(HostService.this, new String[] { f.getAbsolutePath() }, null, null);
                    }
                    reply(m, new JSONObject().put("recycled", false).put("failed", failed), failed.length() > 0 ? "could not delete " + failed.join(", ") : null);
                    break;
                }
                case "fs.find":
                    new Thread(() -> {
                        try {
                            if (!filesAllowed()) { reply(m, null, "no file access"); return; }
                            reply(m, new JSONObject().put("entries", HostExtras.find(new File(m.optString("dir")), m.optString("q"))), null);
                        } catch (Exception e) { try { reply(m, null, "search failed"); } catch (Exception ignored) {} }
                    }, "pcr-find").start();
                    break;
                case "thumbs":
                    new Thread(() -> {
                        try {
                            if (!filesAllowed()) { reply(m, new JSONObject().put("thumbs", new JSONObject()), null); return; }
                            reply(m, new JSONObject().put("thumbs", HostExtras.thumbs(m.optJSONArray("paths"), Math.max(32, Math.min(1600, m.optInt("size", 160))))), null);
                        } catch (Exception e) { try { reply(m, null, "previews failed"); } catch (Exception ignored) {} }
                    }, "pcr-thumbs").start();
                    break;
                case "known": {
                    JSONObject d = new JSONObject();
                    for (String k : new String[] { "desktop", "downloads", "documents", "pictures" }) d.put(k, HostExtras.known(k).getAbsolutePath());
                    reply(m, new JSONObject().put("dirs", d), null);
                    break;
                }
                case "recent":
                    new Thread(() -> {
                        try {
                            if (!filesAllowed()) { reply(m, null, "no file access"); return; }
                            reply(m, new JSONObject().put("items", HostExtras.recent(HostService.this)), null);
                        } catch (Exception e) {
                            try { reply(m, null, "could not list the files"); } catch (Exception ignored) {}
                        }
                    }, "pcr-recent").start();
                    break;
                case "qa.apps":
                    reply(m, new JSONObject().put("apps", HostExtras.apps(HostService.this)), null);
                    break;
                case "qa.profiles":
                    reply(m, new JSONObject().put("profiles", HostExtras.browsers(HostService.this)), null);
                    break;
                case "qa.icon":
                    reply(m, new JSONObject().put("icon", HostExtras.appIcon(HostService.this, m.optString("app"))), null);
                    break;
                case "qa.favicon":
                    reply(m, new JSONObject().put("icon", ""), null);
                    break;
                case "qa.run":
                    reply(m, null, HostExtras.run(HostService.this, m));
                    break;
                case "qa.detect": {
                    JSONObject f = control == null ? null : control.front();
                    if (f == null) { reply(m, null, control == null ? "control is off on that phone" : "nothing open in front"); break; }
                    String pkg = "url".equals(f.optString("kind")) ? f.optString("browser") : f.optString("app");
                    f.put("icon", HostExtras.appIcon(HostService.this, pkg));
                    reply(m, f, null);
                    break;
                }
                case "refresh":
                    if (control != null) control.refresh(realW, realH);
                    reply(m, null, control == null ? "control is off on that phone" : null);
                    break;
                case "ls":
                    try { reply(m, listDir(m.optString("path")), null); } catch (Exception e) { reply(m, null, e.getMessage() == null ? "failed" : e.getMessage()); }
                    break;
                case "dl":
                    new Thread(() -> download(m), "pcr-download").start();
                    break;
                case "dl.ack": {
                    LinkedBlockingQueue<Boolean> q = downloads.get(m.optString("dl"));
                    if (q != null) q.offer(!m.optBoolean("cancel"));
                    break;
                }
                case "ul.start":
                    reply(m, null, uploadStart(m));
                    break;
                case "ul.chunk":
                    reply(m, null, uploadChunk(m, payload));
                    break;
                case "ul.cancel": {
                    Upload u = uploads.remove(m.optString("ul"));
                    if (u != null) u.abort();
                    break;
                }
                case "key":
                    key(m.optString("k"), control);
                    break;
                default:
                    reply(m, null, "not supported on a phone");
            }
        }

        /** Reports the name of the thing that was just tapped, so the main phone can show it. */
        void tapped(String label) {
            if (label == null || label.isEmpty()) return;
            try { send(new JSONObject().put("t", "tap").put("label", label), null); } catch (Exception ignored) {}
        }

        void download(JSONObject m) {
            try {
                File f = new File(m.optString("path"));
                boolean own = f.getCanonicalPath().startsWith(getCacheDir().getCanonicalPath() + File.separator);
                if (!own && !filesAllowed()) { reply(m, null, "no file access"); return; }
                if (!f.isFile()) { reply(m, null, "not found"); return; }
                final boolean temp = own && m.optBoolean("temp");
                sendStream(m, f.getName(), new FileInputStream(f), f.length(), ok -> { if (temp && ok) f.delete(); });
            } catch (Exception e) {
                try { reply(m, null, "read failed"); } catch (Exception ignored) {}
            }
        }

        /** Answers m with {dl, size, name}, then sends the data in chunks, each confirmed by the phone. */
        void sendStream(JSONObject m, String name, java.io.InputStream in, long size, java.util.function.Consumer<Boolean> done) {
            String id = HostCrypto.randHex(6);
            LinkedBlockingQueue<Boolean> acks = new LinkedBlockingQueue<>();
            boolean ok = false;
            try (java.io.InputStream src = in) {
                downloads.put(id, acks);
                reply(m, new JSONObject().put("dl", id).put("size", size).put("name", name), null);
                byte[] buf = new byte[256 * 1024];
                long off = 0;
                while (!closed) {
                    int n = 0;
                    while (n < buf.length) {
                        int r = src.read(buf, n, buf.length - n);
                        if (r < 0) break;
                        n += r;
                    }
                    boolean last = off + n >= size || n < buf.length;
                    send(new JSONObject().put("t", "dl.chunk").put("dl", id).put("off", off).put("last", last), Arrays.copyOf(buf, n));
                    off += n;
                    if (last) { ok = true; break; }
                    Boolean good = acks.poll(60, TimeUnit.SECONDS);
                    if (good == null || !good) break;
                }
            } catch (Exception e) {
                try { send(new JSONObject().put("t", "dl.chunk").put("dl", id).put("err", "read failed"), null); } catch (Exception ignored) {}
            } finally {
                downloads.remove(id);
                if (done != null) done.accept(ok);
            }
        }

        String uploadStart(JSONObject m) {
            try {
                if (!filesAllowed()) return "no file access";
                File dir = HostExtras.resolve(m.optString("dir"));
                String name = new File(m.optString("name").replace('\\', '/')).getName();
                if (name.isEmpty() || name.equals(".") || name.equals("..")) return "bad file name";
                if (!dir.isDirectory()) return "folder not found";
                Upload u = new Upload();
                u.target = freeName(dir, name);
                u.tmp = new File(dir, u.target.getName() + ".part");
                u.out = new FileOutputStream(u.tmp);
                uploads.put(m.optString("ul"), u);
                return null;
            } catch (Exception e) {
                return "access denied";
            }
        }

        String uploadChunk(JSONObject m, byte[] data) {
            String id = m.optString("ul");
            Upload u = uploads.get(id);
            if (u == null) return "upload not found";
            try {
                u.out.write(data);
                if (m.optBoolean("last")) {
                    uploads.remove(id);
                    u.out.close();
                    if (!u.tmp.renameTo(u.target)) return "could not save";
                    android.media.MediaScannerConnection.scanFile(HostService.this, new String[] { u.target.getAbsolutePath() }, null, null);
                }
                return null;
            } catch (Exception e) {
                uploads.remove(id);
                u.abort();
                return "write failed";
            }
        }

        void key(String k, ControlService control) {
            AudioManager am = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
            switch (k) {
                case "volup": am.adjustStreamVolume(AudioManager.STREAM_MUSIC, AudioManager.ADJUST_RAISE, AudioManager.FLAG_SHOW_UI); break;
                case "voldown": am.adjustStreamVolume(AudioManager.STREAM_MUSIC, AudioManager.ADJUST_LOWER, AudioManager.FLAG_SHOW_UI); break;
                case "volmute": am.adjustStreamVolume(AudioManager.STREAM_MUSIC, AudioManager.ADJUST_TOGGLE_MUTE, AudioManager.FLAG_SHOW_UI); break;
                case "wake": wake(); break;
                default: Log.i(TAG, "key " + k + " -> " + (control == null ? "control service is off" : String.valueOf(control.key(k))));
            }
        }

        void startStream() {
            streaming = true;
            inflight.set(0);
            lastAck = SystemClock.elapsedRealtime();
            resend = true;
            synchronized (frameLock) { frameLock.notifyAll(); }
            if (captureHandler != null) captureHandler.post(HostService.this::forceFrame);   // in case nothing has been delivered yet
            if (streamer != null && streamer.isAlive()) return;
            streamer = new Thread(this::streamLoop, "pcr-stream");
            streamer.start();
        }

        void streamLoop() {
            long sent = -1;
            int seq = 0;
            ByteArrayOutputStream bos = new ByteArrayOutputStream(256 * 1024);
            while (!closed && running) {
                Bitmap bmp;
                int visibleW;
                synchronized (frameLock) {
                    while (!closed && running && (!streaming || (frameNo == sent && !resend) || latest == null || inflight.get() >= 2)) {
                        if (streaming && inflight.get() >= 2 && SystemClock.elapsedRealtime() - lastAck > 4000) {
                            inflight.set(0);                    // lost acknowledgements: start over
                            lastAck = SystemClock.elapsedRealtime();
                            continue;
                        }
                        try { frameLock.wait(1000); } catch (InterruptedException e) { return; }
                    }
                    if (closed || !running) return;
                    bmp = latest;
                    visibleW = latestW;
                    sent = frameNo;
                    resend = false;
                }
                try {
                    // Crop row padding and scale down in one step.
                    int outW = Math.min(visibleW, maxW);
                    int outH = Math.max(2, bmp.getHeight() * outW / visibleW);
                    Bitmap outBmp = bmp;
                    if (outW != bmp.getWidth() || visibleW != bmp.getWidth()) {
                        outBmp = Bitmap.createBitmap(outW, outH, Bitmap.Config.ARGB_8888);
                        android.graphics.Canvas cv = new android.graphics.Canvas(outBmp);
                        cv.drawBitmap(bmp, new android.graphics.Rect(0, 0, visibleW, bmp.getHeight()), new android.graphics.Rect(0, 0, outW, outH), new android.graphics.Paint(android.graphics.Paint.FILTER_BITMAP_FLAG));
                    }
                    bos.reset();
                    outBmp.compress(Bitmap.CompressFormat.JPEG, quality, bos);
                    JSONObject meta = new JSONObject().put("t", "frame").put("seq", ++seq)
                        .put("w", outBmp.getWidth()).put("h", outBmp.getHeight())
                        .put("sw", realW).put("sh", realH).put("cx", -1).put("cy", -1).put("display", 0);
                    if (outBmp != bmp) outBmp.recycle();
                    inflight.incrementAndGet();
                    send(meta, bos.toByteArray());
                    Thread.sleep(50);                           // at most ~20 pictures a second
                } catch (InterruptedException e) {
                    return;
                } catch (Exception e) {
                    Log.w(TAG, "stream failed", e);
                }
            }
        }
    }

    private JSONObject info() throws Exception {
        int battery = -1;
        boolean charging = false;
        Intent b = registerReceiver(null, new IntentFilter(Intent.ACTION_BATTERY_CHANGED));
        if (b != null) {
            int level = b.getIntExtra(BatteryManager.EXTRA_LEVEL, -1), scale = b.getIntExtra(BatteryManager.EXTRA_SCALE, 100);
            if (level >= 0 && scale > 0) battery = level * 100 / scale;
            charging = b.getIntExtra(BatteryManager.EXTRA_PLUGGED, 0) != 0;
        }
        JSONObject d = new JSONObject().put("index", 0).put("x", 0).put("y", 0).put("w", realW).put("h", realH);
        return new JSONObject().put("host", deviceName(this)).put("user", Build.MANUFACTURER + " " + Build.MODEL)
            .put("os", "Android " + Build.VERSION.RELEASE).put("uptime", SystemClock.elapsedRealtime() / 1000)
            .put("cpu", -1).put("memTotal", 0).put("memUsed", 0).put("battery", battery).put("charging", charging)
            .put("displays", new JSONArray().put(d));
    }

    @SuppressWarnings("deprecation")
    private void wake() {
        try {
            PowerManager pm = (PowerManager) getSystemService(Context.POWER_SERVICE);
            PowerManager.WakeLock wl = pm.newWakeLock(PowerManager.SCREEN_BRIGHT_WAKE_LOCK | PowerManager.ACQUIRE_CAUSES_WAKEUP, "pcremote:wake");
            wl.acquire(3000);
        } catch (Exception ignored) {}
    }
}
