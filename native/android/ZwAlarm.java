package com.zawwada.app;

import android.app.AlarmManager;
import android.app.Notification;
import android.app.NotificationChannel;
import android.app.NotificationManager;
import android.app.PendingIntent;
import android.app.Service;
import android.content.BroadcastReceiver;
import android.content.Context;
import android.content.Intent;
import android.content.SharedPreferences;
import android.content.pm.ServiceInfo;
import android.content.res.AssetFileDescriptor;
import android.database.ContentObserver;
import android.hardware.Sensor;
import android.hardware.SensorEvent;
import android.hardware.SensorEventListener;
import android.hardware.SensorManager;
import android.media.AudioAttributes;
import android.media.AudioManager;
import android.media.MediaPlayer;
import android.media.VolumeProvider;
import android.media.session.MediaSession;
import android.media.session.PlaybackState;
import android.net.Uri;
import android.os.Build;
import android.os.Handler;
import android.os.IBinder;
import android.os.Looper;
import android.os.PowerManager;
import android.os.SystemClock;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.provider.Settings;
import android.util.Base64;
import androidx.core.app.NotificationCompat;
import androidx.core.app.NotificationManagerCompat;
import androidx.core.content.ContextCompat;
import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import java.io.File;
import java.io.FileOutputStream;
import org.json.JSONArray;
import org.json.JSONObject;

/* منبّهات زوّادة على أندرويد: الأذان والإقامة والتكبير والتذكيرات بصوتها، حتى لو التطبيق مسكّر.
   الجدول بيجي من الصفحة (ZwAlarm.schedule)، بينحفظ، وبيرجع ينجدول بعد إعادة التشغيل أو تحديث التطبيق أو تغيير الوقت.
   وقت التنبيه: خدمة أمامية بتشغّل الصوت على مسار المنبّه (وبتحترم الوضع الصامت والهزّاز)،
   وبتوقف بزر «أوقف» بالإشعار، بسحب الإشعار، بقلب الجوال على وجهه، أو بزر الصوت. */
public class ZwAlarm {
    static final String PREF = "zw_alarm";
    static final String ACT_FIRE = "com.zawwada.app.AL_FIRE";
    static final String ACT_STOP = "com.zawwada.app.AL_STOP";
    static final String CH_ADHAN = "zw_al_adhan";
    static final String CH_REM = "zw_al_rem";
    static final String CH_DONE = "zw_al_done";
    static final int FG_ID = 7707;
    static volatile Svc running = null;

    static boolean isLong(String k) { return "adhan".equals(k) || "iqama".equals(k) || "takbir".equals(k); }

    static File soundDir(Context c) { File d = new File(c.getFilesDir(), "zw-sounds"); if (!d.exists()) d.mkdirs(); return d; }

    static File customSound(Context c, String name) {
        File[] fs = soundDir(c).listFiles();
        if (fs == null) return null;
        for (File f : fs) if (f.getName().startsWith(name + ".")) return f;
        return null;
    }

    static boolean canExact(Context c) {
        if (Build.VERSION.SDK_INT < 31) return true;
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        return am != null && am.canScheduleExactAlarms();
    }

    static PendingIntent firePI(Context c, int i, String ev, int flag) {
        Intent it = new Intent(c, Receiver.class).setAction(ACT_FIRE);
        if (ev != null) it.putExtra("ev", ev);
        return PendingIntent.getBroadcast(c, 1000 + i, it, flag | PendingIntent.FLAG_IMMUTABLE);
    }

    /* يلغي القديم ويجدول كل الجاي من الجدول المحفوظ */
    static int scheduleAll(Context c) {
        SharedPreferences sp = c.getSharedPreferences(PREF, Context.MODE_PRIVATE);
        AlarmManager am = (AlarmManager) c.getSystemService(Context.ALARM_SERVICE);
        if (am == null) return 0;
        int old = sp.getInt("n", 0);
        for (int i = 0; i < old; i++) {
            PendingIntent p = firePI(c, i, null, PendingIntent.FLAG_NO_CREATE);
            if (p != null) { am.cancel(p); p.cancel(); }
        }
        int n = 0;
        long now = System.currentTimeMillis();
        boolean exact = canExact(c);
        try {
            JSONArray list = new JSONArray(sp.getString("list", "[]"));
            for (int i = 0; i < list.length() && n < 400; i++) {
                JSONObject e = list.getJSONObject(i);
                long at = e.optLong("at", 0);
                if (at <= now) continue;
                PendingIntent p = firePI(c, n, e.toString(), PendingIntent.FLAG_UPDATE_CURRENT);
                String k = e.optString("k");
                if (exact && (isLong(k) || "pre".equals(k))) {
                    /* الصلاة: منبّه ساعة (ما بيأخره توفير البطارية أبداً) */
                    Intent open = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
                    PendingIntent show = PendingIntent.getActivity(c, 3, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
                    am.setAlarmClock(new AlarmManager.AlarmClockInfo(at, show), p);
                } else if (exact && Build.VERSION.SDK_INT >= 23) {
                    am.setExactAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p);
                } else if (Build.VERSION.SDK_INT >= 23) {
                    am.setAndAllowWhileIdle(AlarmManager.RTC_WAKEUP, at, p);
                } else {
                    am.setExact(AlarmManager.RTC_WAKEUP, at, p);
                }
                n++;
            }
        } catch (Exception ex) { }
        sp.edit().putInt("n", n).apply();
        return n;
    }

    static void channels(Context c) {
        if (Build.VERSION.SDK_INT < 26) return;
        NotificationManager nm = (NotificationManager) c.getSystemService(Context.NOTIFICATION_SERVICE);
        if (nm == null) return;
        NotificationChannel a = new NotificationChannel(CH_ADHAN, "الأذان والإقامة والتكبير", NotificationManager.IMPORTANCE_HIGH);
        a.setDescription("الصوت بيشغّله زوّادة نفسه، وبيوقف بقلب الجوال أو زر الصوت");
        a.setSound(null, null); a.enableVibration(false); a.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
        NotificationChannel r = new NotificationChannel(CH_REM, "التذكيرات (قبل الصلاة، الأذكار، الورد، منبّهاتك)", NotificationManager.IMPORTANCE_HIGH);
        r.setSound(null, null); r.enableVibration(false);
        NotificationChannel d = new NotificationChannel(CH_DONE, "تنبيهات خلصت", NotificationManager.IMPORTANCE_LOW);
        d.setSound(null, null);
        nm.createNotificationChannel(a); nm.createNotificationChannel(r); nm.createNotificationChannel(d);
    }

    static int iconId(Context c) {
        int id = c.getResources().getIdentifier("ic_stat_zw", "drawable", c.getPackageName());
        return id != 0 ? id : c.getApplicationInfo().icon;
    }

    static PendingIntent openPI(Context c) {
        Intent open = c.getPackageManager().getLaunchIntentForPackage(c.getPackageName());
        if (open != null) open.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK | Intent.FLAG_ACTIVITY_SINGLE_TOP);
        return PendingIntent.getActivity(c, 2, open, PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
    }

    /* ---------- المنبّه وصل ---------- */
    public static class Receiver extends BroadcastReceiver {
        @Override
        public void onReceive(Context c, Intent i) {
            if (i == null || !ACT_FIRE.equals(i.getAction())) return;
            String ev = i.getStringExtra("ev");
            if (ev == null) return;
            try {
                JSONObject e = new JSONObject(ev);
                if ("renew".equals(e.optString("k"))) { plain(c, e); return; }
            } catch (Exception ex) { return; }
            try {
                ContextCompat.startForegroundService(c, new Intent(c, Svc.class).setAction(ACT_FIRE).putExtra("ev", ev));
            } catch (Exception ex) {
                /* النظام رفض الخدمة (منبّه غير دقيق): على الأقل إشعار */
                try { plain(c, new JSONObject(ev)); } catch (Exception e2) { }
            }
        }
    }

    static void plain(Context c, JSONObject e) {
        channels(c);
        String k = e.optString("k");
        NotificationCompat.Builder b = new NotificationCompat.Builder(c, isLong(k) ? CH_ADHAN : CH_REM)
            .setSmallIcon(iconId(c)).setContentTitle(e.optString("t", "زوّادة")).setContentText(e.optString("b", ""))
            .setStyle(new NotificationCompat.BigTextStyle().bigText(e.optString("b", ""))).setAutoCancel(true)
            .setContentIntent(openPI(c)).setPriority(NotificationCompat.PRIORITY_HIGH).setCategory(NotificationCompat.CATEGORY_REMINDER);
        try { NotificationManagerCompat.from(c).notify(e.optString("id", "x").hashCode(), b.build()); } catch (SecurityException ex) { }
    }

    /* بعد إعادة تشغيل الجوال، تحديث التطبيق، أو تغيير الساعة: منرجع نجدول */
    public static class Boot extends BroadcastReceiver {
        @Override
        public void onReceive(Context c, Intent i) {
            String a = i == null ? null : i.getAction();
            if (a == null) return;
            if (a.equals(Intent.ACTION_BOOT_COMPLETED) || a.equals(Intent.ACTION_MY_PACKAGE_REPLACED) || a.equals(Intent.ACTION_TIME_CHANGED)
                || a.equals(Intent.ACTION_TIMEZONE_CHANGED) || a.equals("android.intent.action.QUICKBOOT_POWERON")
                || a.equals("android.app.action.SCHEDULE_EXACT_ALARM_PERMISSION_STATE_CHANGED")) scheduleAll(c);
        }
    }

    /* ---------- الخدمة اللي بتشغّل الصوت ---------- */
    public static class Svc extends Service implements SensorEventListener {
        MediaPlayer mp;
        SensorManager sm;
        MediaSession ms;
        ContentObserver vo;
        final Handler h = new Handler(Looper.getMainLooper());
        JSONObject cur;
        int vol0 = -1;
        boolean armed = false;
        long since = 0;

        @Override public IBinder onBind(Intent i) { return null; }

        @Override
        public int onStartCommand(Intent i, int flags, int id) {
            if (i == null) { stopSelf(); return START_NOT_STICKY; }
            if (ACT_STOP.equals(i.getAction())) { finish(true); return START_NOT_STICKY; }
            try { cur = new JSONObject(i.getStringExtra("ev")); } catch (Exception e) { stopSelf(); return START_NOT_STICKY; }
            channels(this);
            Notification n = build(true);
            try {
                if (Build.VERSION.SDK_INT >= 29) startForeground(FG_ID, n, ServiceInfo.FOREGROUND_SERVICE_TYPE_MEDIA_PLAYBACK);
                else startForeground(FG_ID, n);
            } catch (Exception e) { plain(this, cur); stopSelf(); return START_NOT_STICKY; }
            running = this;
            stopSound();
            play();
            return START_NOT_STICKY;
        }

        Notification build(boolean playing) {
            String k = cur.optString("k");
            PendingIntent stop = PendingIntent.getService(this, 1, new Intent(this, Svc.class).setAction(ACT_STOP), PendingIntent.FLAG_IMMUTABLE | PendingIntent.FLAG_UPDATE_CURRENT);
            String body = cur.optString("b", "");
            NotificationCompat.Builder b = new NotificationCompat.Builder(this, isLong(k) ? CH_ADHAN : CH_REM)
                .setSmallIcon(iconId(this)).setContentTitle(cur.optString("t", "زوّادة")).setContentText(body)
                .setStyle(new NotificationCompat.BigTextStyle().bigText(body + (playing ? "\nاقلب الجوال على وجهه أو اضغط زر الصوت ليوقف." : "")))
                .setCategory(isLong(k) ? NotificationCompat.CATEGORY_ALARM : NotificationCompat.CATEGORY_REMINDER)
                .setPriority(NotificationCompat.PRIORITY_MAX).setVisibility(NotificationCompat.VISIBILITY_PUBLIC)
                .setOngoing(true).setSilent(true).setContentIntent(openPI(this)).setDeleteIntent(stop)
                .addAction(0, "أوقف", stop);
            return b.build();
        }

        void play() {
            String s = cur.optString("s", "");
            AudioManager am = (AudioManager) getSystemService(Context.AUDIO_SERVICE);
            int mode = am != null ? am.getRingerMode() : AudioManager.RINGER_MODE_NORMAL;
            if (s.isEmpty() || mode != AudioManager.RINGER_MODE_NORMAL) {
                /* صامت أو هزّاز: منحترمه — هزّة بس (إلا بالصامت التام) والإشعار بيضل */
                if (mode != AudioManager.RINGER_MODE_SILENT) vibrate();
                h.postDelayed(() -> finish(false), 1500);
                return;
            }
            try {
                mp = new MediaPlayer();
                mp.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM)
                    .setContentType(isLong(cur.optString("k")) ? AudioAttributes.CONTENT_TYPE_SPEECH : AudioAttributes.CONTENT_TYPE_SONIFICATION).build());
                mp.setWakeMode(getApplicationContext(), PowerManager.PARTIAL_WAKE_LOCK);
                File custom = null;
                if (s.startsWith("c:")) { custom = customSound(this, s.substring(2)); if (custom == null) s = "takbir".equals(s.substring(2)) ? "eid" : "adhan"; }
                if (custom != null) mp.setDataSource(custom.getAbsolutePath());
                else {
                    int rid = getResources().getIdentifier(s.replaceAll("[^a-z]", ""), "raw", getPackageName());
                    if (rid == 0) rid = getResources().getIdentifier("rem", "raw", getPackageName());
                    AssetFileDescriptor afd = getResources().openRawResourceFd(rid);
                    mp.setDataSource(afd.getFileDescriptor(), afd.getStartOffset(), afd.getLength());
                    afd.close();
                }
                mp.setOnCompletionListener(p -> finish(false));
                mp.setOnErrorListener((p, w, x) -> { finish(false); return true; });
                mp.prepare();
                mp.start();
            } catch (Exception e) { vibrate(); h.postDelayed(() -> finish(false), 1500); return; }
            int max = cur.optInt("max", 0);
            if (max > 0) h.postDelayed(() -> finish(false), max * 1000L);
            h.postDelayed(() -> finish(false), 8 * 60 * 1000L);
            stoppers(am);
            if (isLong(cur.optString("k"))) vibrate();
        }

        void vibrate() {
            try {
                Vibrator v = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
                if (v == null) return;
                long[] pat = {0, 400, 160, 400, 160, 400};
                if (Build.VERSION.SDK_INT >= 26) v.vibrate(VibrationEffect.createWaveform(pat, -1)); else v.vibrate(pat, -1);
            } catch (Exception e) { }
        }

        /* طرق الإيقاف: قلب الجوال، زر الصوت (جلسة وسائط + مراقبة مستوى الصوت احتياط) */
        void stoppers(AudioManager am) {
            armed = false; since = 0;
            try {
                sm = (SensorManager) getSystemService(Context.SENSOR_SERVICE);
                Sensor acc = sm != null ? sm.getDefaultSensor(Sensor.TYPE_ACCELEROMETER) : null;
                if (acc != null) sm.registerListener(this, acc, SensorManager.SENSOR_DELAY_UI);
            } catch (Exception e) { }
            try {
                ms = new MediaSession(this, "zw-alarm");
                ms.setPlaybackToRemote(new VolumeProvider(VolumeProvider.VOLUME_CONTROL_RELATIVE, 100, 50) {
                    @Override public void onAdjustVolume(int d) { if (d != 0) h.post(() -> finish(true)); }
                });
                ms.setCallback(new MediaSession.Callback() {
                    @Override public void onStop() { finish(true); }
                    @Override public void onPause() { finish(true); }
                });
                ms.setPlaybackState(new PlaybackState.Builder().setActions(PlaybackState.ACTION_STOP | PlaybackState.ACTION_PAUSE | PlaybackState.ACTION_PLAY_PAUSE)
                    .setState(PlaybackState.STATE_PLAYING, 0, 1f, SystemClock.elapsedRealtime()).build());
                ms.setActive(true);
            } catch (Exception e) { }
            try {
                if (am != null) {
                    vol0 = am.getStreamVolume(AudioManager.STREAM_ALARM);
                    vo = new ContentObserver(h) {
                        @Override public void onChange(boolean self) {
                            try { if (am.getStreamVolume(AudioManager.STREAM_ALARM) != vol0) finish(true); } catch (Exception e) { }
                        }
                    };
                    getContentResolver().registerContentObserver(Settings.System.CONTENT_URI, true, vo);
                }
            } catch (Exception e) { }
        }

        @Override
        public void onSensorChanged(SensorEvent ev) {
            if (mp == null) return;
            float z = ev.values[2];
            if (z > -3f) armed = true;
            if (armed && z < -8f) {
                long t = SystemClock.elapsedRealtime();
                if (since == 0) since = t; else if (t - since > 450) finish(true);
            } else since = 0;
        }

        @Override public void onAccuracyChanged(Sensor s, int a) { }

        void stopSound() {
            h.removeCallbacksAndMessages(null);
            if (mp != null) { try { mp.stop(); } catch (Exception e) { } try { mp.release(); } catch (Exception e) { } mp = null; }
            if (sm != null) { try { sm.unregisterListener(this); } catch (Exception e) { } sm = null; }
            if (ms != null) { try { ms.setActive(false); ms.release(); } catch (Exception e) { } ms = null; }
            if (vo != null) { try { getContentResolver().unregisterContentObserver(vo); } catch (Exception e) { } vo = null; }
        }

        /* خلص الصوت: الإشعار بيضل عادي (بلا صوت) لحد ما تشوفه */
        void finish(boolean byUser) {
            stopSound();
            if (cur != null) {
                try {
                    NotificationCompat.Builder b = new NotificationCompat.Builder(this, CH_DONE).setSmallIcon(iconId(this))
                        .setContentTitle(cur.optString("t", "زوّادة")).setContentText(cur.optString("b", "")).setAutoCancel(true)
                        .setContentIntent(openPI(this)).setSilent(true);
                    NotificationManagerCompat.from(this).notify(cur.optString("id", "x").hashCode(), b.build());
                } catch (Exception e) { }
            }
            running = null;
            try { if (Build.VERSION.SDK_INT >= 24) stopForeground(STOP_FOREGROUND_REMOVE); else stopForeground(true); } catch (Exception e) { }
            stopSelf();
            MainActivity.alarmStopped();
        }

        @Override public void onDestroy() { stopSound(); running = null; super.onDestroy(); }
    }

    /* ---------- الجسر مع الصفحة ---------- */
    @CapacitorPlugin(name = "ZwAlarm")
    public static class AlarmPlugin extends Plugin {
        @PluginMethod
        public void schedule(PluginCall call) {
            Context c = getContext();
            try {
                JSONArray list = call.getArray("list");
                c.getSharedPreferences(PREF, Context.MODE_PRIVATE).edit().putString("list", list == null ? "[]" : list.toString()).apply();
            } catch (Exception e) { call.reject("bad list"); return; }
            int n = scheduleAll(c);
            JSObject r = new JSObject();
            r.put("count", n); r.put("exact", canExact(c));
            call.resolve(r);
        }

        @PluginMethod
        public void stop(PluginCall call) {
            Svc s = running;
            if (s != null) s.h.post(() -> s.finish(true));
            call.resolve();
        }

        @PluginMethod
        public void test(PluginCall call) {
            Context c = getContext();
            JSObject ev = call.getObject("ev", new JSObject());
            try {
                ContextCompat.startForegroundService(c, new Intent(c, Svc.class).setAction(ACT_FIRE).putExtra("ev", ev.toString()));
                call.resolve();
            } catch (Exception e) { call.reject("fg"); }
        }

        @PluginMethod
        public void status(PluginCall call) {
            Context c = getContext();
            JSObject r = new JSObject();
            r.put("exact", canExact(c));
            r.put("notif", NotificationManagerCompat.from(c).areNotificationsEnabled());
            boolean bat = true;
            try { if (Build.VERSION.SDK_INT >= 23) { PowerManager pm = (PowerManager) c.getSystemService(Context.POWER_SERVICE); bat = pm != null && pm.isIgnoringBatteryOptimizations(c.getPackageName()); } } catch (Exception e) { }
            r.put("battery", bat);
            r.put("playing", running != null);
            r.put("count", c.getSharedPreferences(PREF, Context.MODE_PRIVATE).getInt("n", 0));
            call.resolve(r);
        }

        @PluginMethod
        public void openExact(PluginCall call) {
            try {
                if (Build.VERSION.SDK_INT >= 31) getActivity().startActivity(new Intent(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM, Uri.parse("package:" + getContext().getPackageName())));
            } catch (Exception e) { }
            call.resolve();
        }

        @PluginMethod
        public void openBattery(PluginCall call) {
            try { if (Build.VERSION.SDK_INT >= 23) getActivity().startActivity(new Intent(Settings.ACTION_IGNORE_BATTERY_OPTIMIZATION_SETTINGS)); } catch (Exception e) { }
            call.resolve();
        }

        @PluginMethod
        public void setSound(PluginCall call) {
            String name = call.getString("name", "");
            if (!("adhan".equals(name) || "fajr".equals(name) || "takbir".equals(name))) { call.reject("name"); return; }
            Context c = getContext();
            File old = customSound(c, name);
            if (old != null) old.delete();
            String b64 = call.getString("b64");
            if (b64 == null || b64.isEmpty()) { call.resolve(); return; }
            String ext = call.getString("ext", "mp3").replaceAll("[^a-z0-9]", "");
            if (ext.isEmpty() || ext.length() > 4) ext = "mp3";
            try (FileOutputStream o = new FileOutputStream(new File(soundDir(c), name + "." + ext))) {
                o.write(Base64.decode(b64, Base64.DEFAULT));
                call.resolve();
            } catch (Exception e) { call.reject("write"); }
        }
    }
}
