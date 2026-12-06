#!/usr/bin/env python3
"""Build زوّادة into a single-file PWA at the repository root.

Usage (from anywhere):  python3 src/build.py
Outputs: index.html, sw.js, manifest.webmanifest (next to this folder).
"""
import base64
import glob
import hashlib
import json
import os

SRC = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(SRC)
JS = os.path.join(SRC, 'js')
CSS = os.path.join(SRC, 'css')
HTML = os.path.join(SRC, 'html')
# ترتيب تحميل الكود: كل ملف ممكن يلفّ دوال الملفات اللي قبله (x=function(...){...x0...})،
# فالترتيب مهم — ملف جديد بينضاف آخر القائمة.
JS_ORDER = [
    'rest.js',       # إيقاف الزخارف وقت الراحة (لازم أول ملف)
    'icons.js',      # الأيقونات
    'prayer.js',     # المدن وحساب أوقات الصلاة
    'surah.js',      # أسماء السور
    'hisn.js',       # حصن المسلم
    'workout.js',    # التمارين الأساسية ورسوماتها
    'T.js',          # أنواع مهام اليوم
    'food.js',       # الأكلات العربية
    'wiki1.js',      # الموسوعة 1
    'wiki2.js',      # الموسوعة 2
    'game.js',       # النقاط والمستويات
    'app.js',        # النواة: التخزين، الحالة، الرسم، الأوراق
    'loc.js',        # الموقع ودقة الأوقات
    'extra.js',      # الشكل والثيمات
    'notes.js',      # الملاحظات والبحث السريع
    'os.js',         # الساعة والتاريخ
    'security.js',   # القفل والتشفير
    'ui5.js',        # الإعدادات ومستوى الحركة
    'home.js',       # الرئيسية: الترحيب والاقتراحات
    'system.js',     # بنية الأقسام
    'role.js',       # التخصيص حسب نوع الحياة
    'nutri.js',      # التغذية والماء
    'notif.js',      # مركز الإشعارات
    'health.js',     # صفحات الصحة
    'exdb.js',       # قاعدة +200 تمرين
    'sportprog.js',  # برامج البيت والجيم
    'sport.js',      # الرياضة: الأدوات وتمرين اليوم
    'home2.js',      # أقسام الرئيسية
    'faith.js',      # الإيمان والفتاوى
    'planner.js',    # خطة اليوم بالذكاء الاصطناعي
    'mushaf-data.js',# صفحات المصحف والأجزاء
    'mushaf.js',     # الفهرس والعلامات والختمة
    'year.js',       # خطة السنة
    'feedx.js',      # محتوى فتلة الإضافي
    'feed.js',       # فتلة
    'fixes.js',      # الأوراق والرجوع
    'shell2.js',     # الغلاف بلا شريط علوي
    'native.js',     # جسر التطبيقات الأصلية والتحديث
    'browser.js',    # المتصفح المدمج
    'vault.js',      # خزنة الملاحظات والخريطة
    'focus.js',      # جلسة التركيز
    'polish.js',     # الصلاحيات وإصلاحات المستخدمين
    'setup.js',      # الإعداد الأول
    'life.js',       # لمسات هندسية
    'design.js',     # نظام التصميم وفحص النصوص
    'alive.js',      # الجماليات الحيّة
    'desk.js',       # الكمبيوتر: اللوحة الجانبية
    'gymx.js',       # فيديوهات التمارين
    'look.js',       # البحث والانترو
    'manage.js',     # بلوكات اليوم
    'plans.js',      # برامجك وأكلك
    'foodx.js',      # أطباق العالم الإسلامي
    'routine.js',    # الروتينات
    'quran.js',      # قارئ المصحف
    'polish6.js',    # بطاقة الإعدادات
    'prog2.js',      # صفحة الإنجازات
    'faith2.js',     # قسم الختمة
    'scrub.js',      # سحب الشريط السفلي
    'celeb.js',      # إشعار الإنجاز
    'dock.js',       # الشريط السفلي
    'inkorb.js',     # كرة الحبر
    'fatla2.js',     # شكل فتلة
    'wrap.js',       # الأرضية وألوان الأقسام
    'nav.js',        # التنقّل الناعم
    'sb2.js',        # القائمة الجانبية الجديدة
    'flame2.js',     # الشعلة
    'quran2.js',     # التفسير والاستماع والبحث
    'din.js',        # الدين: منظومة الخدمات من مصادر موثوقة
    'tajweed.js',    # المصحف: وضع التجويد (ألوان الأحكام من علامات الضبط) والتكرار للحفظ والترتيل
    'ahdath.js',     # الأحداث الدينية: المواسم بسننها وأدلتها، وصانع بطاقات التهنئة
    'yawm.js',       # يومي: عمق ويدجت الصلاة (المواقيت الحية والتواريخ وعبادات اليوم)
    'alarm.js',      # التنبيهات بالصوت: الأذان والإقامة والتكبير والتذكيرات، لكل المنصات (المتصفح، أندرويد، الكمبيوتر)
    'merge.js',      # «الدين» و«العبادة» قسم واحد: زر الشريط بيفتح الدين، وفيه عبادات اليوم فوق الخدمات
    'din2.js',       # الدين (2): أسماء الله الحسنى، حاسبة الزكاة، صفة الوضوء والصلاة، المساجد القريبة، الرواتب وصيام التطوع
    'din3.js',       # الدين (3): السبحة، الأذكار حسب الحاجة، الرقية الشرعية، الفضائل، وأذكاري المخصّصة (من حصن المسلم ونص المصحف)
    'foodlog.js',    # يوميات الأكل: الوجبات مقسّمة (فطور/غدا/عشا/سناك)، شريط الأسبوع والسلسلة، الهدف/أكلت/الباقي، وتقرير الأسبوع
]


def rd(name, d=JS):
    with open(os.path.join(d, name), encoding='utf-8') as f:
        return f.read()


def icon_css():
    import re
    import urllib.parse
    src = rd('icons.js')
    out = ['.ii{display:inline-block;width:1.2em;height:1.2em;flex:none;vertical-align:-.22em;background:currentColor;'
           '-webkit-mask:var(--i) center/contain no-repeat;mask:var(--i) center/contain no-repeat}']
    for name, body in re.findall(r"^(\w+):'(.*)',?$", src, re.M):
        svg = ('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="#000" stroke-width="1.75" '
               'stroke-linecap="round" stroke-linejoin="round">%s</svg>') % body.replace('currentColor', '#000')
        out.append('.ii-%s{--i:url("data:image/svg+xml,%s")}' % (name, urllib.parse.quote(svg, safe=' =:/,-.')))
    return '\n'.join(out) + '\n'


def build():
    css = icon_css() + ''.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(CSS, '*.css'))))
    body = rd('body.html', HTML).replace('<!--GUIDE-->', rd('guide.html', HTML))
    js = '\n'.join(rd(f) for f in JS_ORDER if os.path.exists(os.path.join(JS, f))).replace('</script', '<\\/script')
    bver = hashlib.md5((css + body + js).encode()).hexdigest()[:10]
    code = '\n{\nconst ZW_BUILD=\'%s\';\n' % bver + js + '\n}\n'
    with open(os.path.join(ROOT, 'version.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps({'v': bver}))
    digest = base64.b64encode(hashlib.sha256(code.encode()).digest()).decode()
    csp = ("default-src 'self'; script-src 'self' 'sha256-%s'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
           "font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://adnannaous.github.io https://hadeethenc.com; media-src 'self' blob: https://everyayah.com; "
           "worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src https://www.youtube-nocookie.com") % digest
    html = '''<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="%s">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="زوّادة">
<meta name="theme-color" content="#1c1c1c">
<title>زوّادة</title>
<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icons/word-48.png" sizes="48x48"><link rel="icon" href="icons/icon-192.png" sizes="192x192">
<link rel="apple-touch-icon" href="icons/icon-192.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="description" content="زوّادة: صلاتك، أذكارك، تمرينك، أكلك، ودراستك بمكان واحد">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@500&display=swap" rel="stylesheet">
<style>
%s</style>
</head>
<body>
%s
<script>%s</script>
</body>
</html>
''' % (csp, css, body, code)
    with open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8') as f:
        f.write(html)

    manifest = {
        "name": "زوّادة", "short_name": "زوّادة", "description": "صلاتك، أذكارك، تمرينك، أكلك، ودراستك بمكان واحد",
        "lang": "ar", "dir": "rtl", "start_url": "./", "scope": "./", "display": "standalone",
        "display_override": ["fullscreen", "standalone"], "background_color": "#1c1c1c", "theme_color": "#1c1c1c",
        "icons": [{"src": "icons/%s-%d.png" % ("word" if s < 192 else "icon", s), "sizes": "%dx%d" % (s, s), "type": "image/png", "purpose": "any"} for s in (48, 96, 144, 192, 512)]
        + [{"src": "icons/icon-maskable.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"}],
        "categories": ["lifestyle", "health", "productivity"],
        "shortcuts": [{"name": n, "url": "./?go=" + g, "icons": [{"src": "icons/icon-192.png", "sizes": "192x192"}]}
                      for n, g in (("الأذكار", "hisn"), ("التمرين", "gym"), ("الأكل", "food"), ("الموسوعة", "wiki"))],
        "file_handlers": [{"action": "./", "accept": {"application/json": [".json"]}}],
        "launch_handler": {"client_mode": "focus-existing"},
    }
    with open(os.path.join(ROOT, 'manifest.webmanifest'), 'w', encoding='utf-8') as f:
        f.write(json.dumps(manifest, ensure_ascii=False, indent=1))

    ver = hashlib.md5(html.encode()).hexdigest()[:8]
    sw = r'''const V='zw-%s';
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable.png','icons/logo-word-dark.png','icons/logo-word-light.png',%s];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&!k.startsWith('zw-keep')).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  if(/fonts\.(googleapis|gstatic)\.com/.test(u.host)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})))}});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')))});
''' % (ver, ','.join("'sounds/%s'" % f for f in sorted(os.listdir(os.path.join(ROOT, 'sounds'))) if f.endswith('.mp3')))
    with open(os.path.join(ROOT, 'sw.js'), 'w', encoding='utf-8') as f:
        f.write(sw)
    print('built', ver, len(html.encode()), 'bytes')


if __name__ == '__main__':
    build()
