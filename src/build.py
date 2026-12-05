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
JS_ORDER = ['rest.js', 'icons.js', 'prayer.js', 'surah.js', 'hisn.js', 'workout.js', 'T.js', 'food.js', 'wiki1.js', 'wiki2.js',
            'game.js', 'app.js', 'loc.js', 'extra.js', 'notes.js', 'os.js', 'security.js', 'ui5.js', 'home.js', 'system.js',
            'role.js', 'nutri.js', 'notif.js', 'health.js', 'exdb.js', 'sportprog.js', 'sport.js', 'home2.js', 'faith.js', 'planner.js', 'glow.js', 'mushaf-data.js', 'mushaf.js', 'year.js', 'feedx.js', 'feed.js', 'fixes.js', 'shell2.js', 'native.js', 'browser.js', 'vault.js', 'focus.js', 'polish.js', 'setup.js', 'life.js', 'design.js', 'alive.js', 'desk.js', 'gymx.js', 'look.js', 'manage.js', 'plans.js', 'foodx.js', 'routine.js', 'quran.js', 'shade.js', 'polish6.js', 'prog2.js', 'faith2.js', 'scrub.js', 'celeb.js', 'dock.js', 'inkorb.js', 'fatla2.js', 'wrap.js','nav.js','sb2.js','flame2.js','quran2.js']


def rd(name):
    with open(os.path.join(SRC, name), encoding='utf-8') as f:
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
    css = icon_css() + ''.join(open(f, encoding='utf-8').read() for f in sorted(glob.glob(os.path.join(SRC, 'ds', '*.css'))))
    body = rd('body.html').replace('<!--GUIDE-->', rd('guide.html'))
    js = '\n'.join(rd(f) for f in JS_ORDER if os.path.exists(os.path.join(SRC, f))).replace('</script', '<\\/script')
    js = js.replace('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js', 'vendor/html2canvas.min.js') \
           .replace('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js', 'vendor/jspdf.umd.min.js')
    bver = hashlib.md5((css + body + js).encode()).hexdigest()[:10]
    code = '\n{\nconst ZW_BUILD=\'%s\';\n' % bver + js + '\n}\n'
    with open(os.path.join(ROOT, 'version.json'), 'w', encoding='utf-8') as f:
        f.write(json.dumps({'v': bver}))
    digest = base64.b64encode(hashlib.sha256(code.encode()).digest()).decode()
    csp = ("default-src 'self'; script-src 'self' 'sha256-%s'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; "
           "font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self' https://adnannaous.github.io; media-src 'self' blob: https://everyayah.com; "
           "worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'") % digest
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
<link rel="icon" href="icons/word-48.png" sizes="48x48"><link rel="icon" href="icons/word-192.png" sizes="192x192">
<link rel="apple-touch-icon" href="icons/icon-192.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="description" content="زوّادة: صلاتك، أذكارك، تمرينك، أكلك، ودراستك بمكان واحد">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Arabic:wght@400;500;600;700&family=Noto+Naskh+Arabic:wght@500&display=swap" rel="stylesheet">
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
        "icons": [{"src": "word-%d.png" % s, "sizes": "%dx%d" % (s, s), "type": "image/png", "purpose": "any"} for s in (48, 96, 144, 192, 512)]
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
const CORE=['./','index.html','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable.png','icons/word-192.png','icons/word-512.png','icons/logo-word.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  if(/fonts\.(googleapis|gstatic)\.com/.test(u.host)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})))}});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')))});
''' % ver
    with open(os.path.join(ROOT, 'sw.js'), 'w', encoding='utf-8') as f:
        f.write(sw)
    print('built', ver, len(html.encode()), 'bytes')


if __name__ == '__main__':
    build()
