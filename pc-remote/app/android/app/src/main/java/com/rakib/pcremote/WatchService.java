package com.rakib.pcremote;

import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.os.Build;
import android.os.IBinder;

import androidx.core.app.NotificationCompat;
import androidx.core.app.ServiceCompat;

import org.json.JSONObject;

import java.io.BufferedReader;
import java.io.InputStreamReader;
import java.net.HttpURLConnection;
import java.net.URL;
import java.nio.charset.StandardCharsets;

/**
 * Keeps one quiet connection open to the rendezvous channel and shows a
 * notification when the PC announces that it has just started.
 * The messages themselves are encrypted; only the "boot" label is read here.
 */
public class WatchService extends Service {
    static final String PREFS = "pcr_watch";
    private static final String CH_STATUS = "pcr_status";
    private static final String CH_ALERT = "pcr_alert";
    private static final int ID_STATUS = 1;
    private static final int ID_ALERT = 2;

    private volatile boolean running;
    private volatile String activeTopic = "";
    private volatile HttpURLConnection current;
    private Thread worker;

    @Override
    public IBinder onBind(Intent intent) {
        return null;
    }

    @Override
    public void onCreate() {
        super.onCreate();
        if (Build.VERSION.SDK_INT >= 26) {
            NotificationManager nm = getSystemService(NotificationManager.class);
            NotificationChannel status = new NotificationChannel(CH_STATUS, "Running in the background", NotificationManager.IMPORTANCE_MIN);
            status.setShowBadge(false);
            nm.createNotificationChannel(status);
            nm.createNotificationChannel(new NotificationChannel(CH_ALERT, "PC turned on", NotificationManager.IMPORTANCE_HIGH));
        }
    }

    private PendingIntent openApp() {
        Intent i = new Intent(this, MainActivity.class);
        i.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(this, 0, i, PendingIntent.FLAG_UPDATE_CURRENT | PendingIntent.FLAG_IMMUTABLE);
    }

    @Override
    public int onStartCommand(Intent intent, int flags, int startId) {
        SharedPreferences prefs = getSharedPreferences(PREFS, Context.MODE_PRIVATE);
        String topic = prefs.getString("topic", "");
        Notification n = new NotificationCompat.Builder(this, CH_STATUS)
            .setSmallIcon(R.drawable.ic_stat_pc)
            .setContentTitle("PC Remote")
            .setContentText("You will be told when your PC turns on")
            .setOngoing(true)
            .setPriority(NotificationCompat.PRIORITY_MIN)
            .setContentIntent(openApp())
            .build();
        try {
            int type = Build.VERSION.SDK_INT >= 34 ? ServiceInfo.FOREGROUND_SERVICE_TYPE_SPECIAL_USE : 0;
            ServiceCompat.startForeground(this, ID_STATUS, n, type);
        } catch (Exception e) {
            stopSelf();
            return START_NOT_STICKY;
        }
        if (topic == null || topic.isEmpty()) {
            stopForeground(true);
            stopSelf();
            return START_NOT_STICKY;
        }
        if (!topic.equals(activeTopic) || worker == null || !worker.isAlive()) {
            activeTopic = topic;
            running = true;
            HttpURLConnection c = current;
            if (c != null) c.disconnect();
            if (worker == null || !worker.isAlive()) {
                worker = new Thread(this::loop, "pcr-watch");
                worker.start();
            }
        }
        return START_STICKY;
    }

    @Override
    public void onDestroy() {
        running = false;
        HttpURLConnection c = current;
        if (c != null) c.disconnect();
        super.onDestroy();
    }

    private void loop() {
        long backoff = 5000;
        String since = String.valueOf(System.currentTimeMillis() / 1000);
        String topicOfSince = "";
        while (running) {
            SharedPreferences prefs = getSharedPreferences(PREFS, Context.MODE_PRIVATE);
            String topic = activeTopic;
            String base = prefs.getString("base", "https://ntfy.sh");
            if (!topic.equals(topicOfSince)) {
                since = String.valueOf(System.currentTimeMillis() / 1000);
                topicOfSince = topic;
            }
            HttpURLConnection conn = null;
            try {
                while (base.endsWith("/")) base = base.substring(0, base.length() - 1);
                conn = (HttpURLConnection) new URL(base + "/" + topic + "/json?since=" + since).openConnection();
                conn.setConnectTimeout(20000);
                conn.setReadTimeout(120000); // the server sends a keep-alive line about every 45 s
                current = conn;
                BufferedReader reader = new BufferedReader(new InputStreamReader(conn.getInputStream(), StandardCharsets.UTF_8));
                String line;
                while (running && topic.equals(activeTopic) && (line = reader.readLine()) != null) {
                    backoff = 5000;
                    if (line.isEmpty()) continue;
                    JSONObject ev = new JSONObject(line);
                    if (!"message".equals(ev.optString("event"))) continue;
                    String id = ev.optString("id", "");
                    if (!id.isEmpty()) since = id;
                    long age = System.currentTimeMillis() / 1000 - ev.optLong("time", 0);
                    if ("boot".equals(ev.optString("title")) && age < 20 * 60) {
                        String name = "Your PC";
                        try {
                            name = new JSONObject(prefs.getString("names", "{}")).optString(ev.optString("topic"), name);
                        } catch (Exception ignored) {}
                        alert(name);
                    }
                }
            } catch (Exception ignored) {
                // offline, timeout or switched topic: reconnect below
            } finally {
                current = null;
                if (conn != null) conn.disconnect();
            }
            if (!running) break;
            try {
                Thread.sleep(backoff);
            } catch (InterruptedException e) {
                break;
            }
            backoff = Math.min(backoff * 2, 60000);
        }
    }

    private void alert(String name) {
        Notification n = new NotificationCompat.Builder(this, CH_ALERT)
            .setSmallIcon(R.drawable.ic_stat_pc)
            .setContentTitle(name + " is on")
            .setContentText("It just came online — tap to control it")
            .setAutoCancel(true)
            .setPriority(NotificationCompat.PRIORITY_HIGH)
            .setCategory(NotificationCompat.CATEGORY_STATUS)
            .setContentIntent(openApp())
            .build();
        NotificationManager nm = (NotificationManager) getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm != null) nm.notify(ID_ALERT, n);
    }
}
