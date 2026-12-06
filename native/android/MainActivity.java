package com.zawwada.app;

import android.os.Bundle;
import android.view.KeyEvent;
import android.webkit.WebView;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/* شاشة كاملة: بنخفي شريط الحالة وشريط التنقل، وبيرجعوا مؤقتاً بسحبة من الطرف.
   ما منلمس decorFitsSystemWindows حتى يضل الكيبورد يصغّر الصفحة طبيعي. */
public class MainActivity extends BridgeActivity {
    /* المصحف بوضع التركيز: أزرار الصوت بتقلب الصفحات (تحت = التالية، فوق = السابقة).
       الصفحة بتشغّلها وبتطفّيها عبر إضافة ZwVol، وبرّا وضع التركيز أزرار الصوت بترجع للصوت عادي. */
    static volatile boolean volTurn = false;
    static java.lang.ref.WeakReference<MainActivity> me = new java.lang.ref.WeakReference<>(null);

    /* التنبيه وقف (بأي طريقة): منخبّر الصفحة تسكّر بطاقته إذا كانت مفتوحة */
    static void alarmStopped() {
        MainActivity a = me.get();
        if (a == null) return;
        try { final WebView w = a.getBridge().getWebView(); w.post(() -> w.evaluateJavascript("window.zwAlarmStop&&window.zwAlarmStop()", null)); } catch (Exception ex) { }
    }

    @CapacitorPlugin(name = "ZwVol")
    public static class VolPlugin extends Plugin {
        @PluginMethod
        public void set(PluginCall call) {
            volTurn = Boolean.TRUE.equals(call.getBoolean("on", false));
            call.resolve();
        }
    }

    @Override
    public boolean dispatchKeyEvent(KeyEvent e) {
        int k = e.getKeyCode();
        /* وقت الأذان أو التنبيه: زر الصوت بيوقفه */
        ZwAlarm.Svc al = ZwAlarm.running;
        if (al != null && (k == KeyEvent.KEYCODE_VOLUME_DOWN || k == KeyEvent.KEYCODE_VOLUME_UP)) {
            if (e.getAction() == KeyEvent.ACTION_DOWN) al.h.post(() -> al.finish(true));
            return true;
        }
        if (volTurn && (k == KeyEvent.KEYCODE_VOLUME_DOWN || k == KeyEvent.KEYCODE_VOLUME_UP)) {
            if (e.getAction() == KeyEvent.ACTION_DOWN && e.getRepeatCount() == 0) {
                final String js = "window.zwVolKey&&window.zwVolKey(" + (k == KeyEvent.KEYCODE_VOLUME_DOWN ? 1 : -1) + ")";
                try {
                    final WebView w = getBridge().getWebView();
                    w.post(() -> w.evaluateJavascript(js, null));
                } catch (Exception ex) { }
            }
            return true;
        }
        return super.dispatchKeyEvent(e);
    }

    private void immersive() {
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsetsCompat.Type.systemBars());
    }

    @Override
    public void onCreate(Bundle savedInstanceState) {
        registerPlugin(VolPlugin.class);
        registerPlugin(ZwAlarm.AlarmPlugin.class);
        me = new java.lang.ref.WeakReference<>(this);
        super.onCreate(savedInstanceState);
        /* حجم خط النظام الكبير كان يكبّر كل النصوص جوّا الصفحة ويخرب التصميم (أسماء مكسورة، حلقات مزاحة).
           التصميم محسوب على مقاسات ثابتة، فمنثبّت تكبير الويب على 100% (اللي بدو خط أكبر في «حجم الكتابة» بالإعدادات، والمصحف إله زر خاص) */
        try { getBridge().getWebView().getSettings().setTextZoom(100); } catch (Exception e) { }
        immersive();
    }

    @Override
    public void onResume() {
        super.onResume();
        immersive();
    }

    @Override
    public void onWindowFocusChanged(boolean hasFocus) {
        super.onWindowFocusChanged(hasFocus);
        if (hasFocus) immersive();
    }
}
