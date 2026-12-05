package com.zawwada.app;

import android.os.Bundle;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import com.getcapacitor.BridgeActivity;

/* شاشة كاملة: بنخفي شريط الحالة وشريط التنقل، وبيرجعوا مؤقتاً بسحبة من الطرف.
   ما منلمس decorFitsSystemWindows حتى يضل الكيبورد يصغّر الصفحة طبيعي. */
public class MainActivity extends BridgeActivity {
    private void immersive() {
        WindowInsetsControllerCompat c = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        c.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        c.hide(WindowInsetsCompat.Type.systemBars());
    }

    @Override
    public void onCreate(Bundle savedInstanceState) {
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
