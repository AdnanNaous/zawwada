import re,json
s=open('/home/claude/zw/index.html').read()
head='''<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="icon-192.png">
<link rel="apple-touch-icon" href="icon-192.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="description" content="زوّادة: صلاتك، أذكارك، تمرينك، أكلك، ودراستك بمكان واحد">'''
s=s.replace('<title>زوّادة</title>','<title>زوّادة</title>\n'+head,1)
open('/home/claude/zw/dist/index.html','w').write(s)
m={"name":"زوّادة","short_name":"زوّادة","description":"صلاتك، أذكارك، تمرينك، أكلك، ودراستك بمكان واحد","lang":"ar","dir":"rtl","start_url":"./","scope":"./","display":"standalone","display_override":["fullscreen","standalone"],"orientation":"portrait","background_color":"#fbf7f0","theme_color":"#fbf7f0","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-maskable.png","sizes":"512x512","type":"image/png","purpose":"maskable"}],"categories":["lifestyle","health","productivity"]}
m["shortcuts"]=[{"name":"الأذكار","url":"./?go=hisn","icons":[{"src":"icon-192.png","sizes":"192x192"}]},{"name":"التمرين","url":"./?go=gym","icons":[{"src":"icon-192.png","sizes":"192x192"}]},{"name":"الأكل","url":"./?go=food","icons":[{"src":"icon-192.png","sizes":"192x192"}]},{"name":"الموسوعة","url":"./?go=wiki","icons":[{"src":"icon-192.png","sizes":"192x192"}]}]
m["file_handlers"]=[{"action":"./","accept":{"application/json":[".json"]}}]
m["launch_handler"]={"client_mode":"focus-existing"}
open('/home/claude/zw/dist/manifest.webmanifest','w').write(json.dumps(m,ensure_ascii=False,indent=1))
import hashlib
ver=hashlib.md5(s.encode()).hexdigest()[:8]
sw='''const V='zw-%s';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  if(/fonts\\.(googleapis|gstatic)\\.com|cdnjs\\.cloudflare\\.com/.test(u.host)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})))}});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')))});
'''%ver
open('/home/claude/zw/dist/sw.js','w').write(sw)
print('built',ver,len(s))
