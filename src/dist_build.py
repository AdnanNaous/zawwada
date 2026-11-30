import re,json
s=open('/home/claude/zw/index.html').read()
head='''<link rel="manifest" href="manifest.webmanifest">
<link rel="icon" href="word-48.png" sizes="48x48"><link rel="icon" href="word-192.png" sizes="192x192">
<link rel="apple-touch-icon" href="icon-192.png">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="description" content="زوّادة: صلاتك، أذكارك، تمرينك، أكلك، ودراستك بمكان واحد">'''
s=s.replace('<title>زوّادة</title>','<title>زوّادة</title>\n'+head,1)
s=s.replace('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js','vendor/html2canvas.min.js').replace('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js','vendor/jspdf.umd.min.js').replace('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js','vendor/three.min.js')
import hashlib as _h,base64 as _b
_i=s.index('<script>\n{');_j=s.index('</script>',_i);_code=s[_i+8:_j]
_hash=_b.b64encode(_h.sha256(_code.encode()).digest()).decode()
_csp="default-src 'self'; script-src 'self' 'sha256-%s'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: blob:; connect-src 'self'; media-src 'self' blob:; worker-src 'self'; manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-src 'none'"%_hash
s=s.replace('<meta charset="utf-8">','<meta charset="utf-8">\n<meta http-equiv="Content-Security-Policy" content="%s">\n<meta name="referrer" content="no-referrer">'%_csp,1)
open('/home/claude/zw/dist/index.html','w').write(s)
m={"name":"زوّادة","short_name":"زوّادة","description":"صلاتك، أذكارك، تمرينك، أكلك، ودراستك بمكان واحد","lang":"ar","dir":"rtl","start_url":"./","scope":"./","display":"standalone","display_override":["fullscreen","standalone"],"orientation":"portrait","background_color":"#fbf7f0","theme_color":"#fbf7f0","icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png"},{"src":"icon-maskable.png","sizes":"512x512","type":"image/png","purpose":"maskable"}],"categories":["lifestyle","health","productivity"]}
m["icons"]=[{"src":"word-48.png","sizes":"48x48","type":"image/png","purpose":"any"},{"src":"word-96.png","sizes":"96x96","type":"image/png","purpose":"any"},{"src":"word-144.png","sizes":"144x144","type":"image/png","purpose":"any"},{"src":"word-192.png","sizes":"192x192","type":"image/png","purpose":"any"},{"src":"word-512.png","sizes":"512x512","type":"image/png","purpose":"any"},{"src":"icon-maskable.png","sizes":"512x512","type":"image/png","purpose":"maskable"}]
m.pop("orientation",None)
m["shortcuts"]=[{"name":"الأذكار","url":"./?go=hisn","icons":[{"src":"icon-192.png","sizes":"192x192"}]},{"name":"التمرين","url":"./?go=gym","icons":[{"src":"icon-192.png","sizes":"192x192"}]},{"name":"الأكل","url":"./?go=food","icons":[{"src":"icon-192.png","sizes":"192x192"}]},{"name":"الموسوعة","url":"./?go=wiki","icons":[{"src":"icon-192.png","sizes":"192x192"}]}]
m["file_handlers"]=[{"action":"./","accept":{"application/json":[".json"]}}]
m["launch_handler"]={"client_mode":"focus-existing"}
open('/home/claude/zw/dist/manifest.webmanifest','w').write(json.dumps(m,ensure_ascii=False,indent=1))
import hashlib
ver=hashlib.md5(s.encode()).hexdigest()[:8]
sw='''const V='zw-%s';
const CORE=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','word-192.png','word-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
  if(u.origin===location.origin){e.respondWith(fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))));return}
  if(/fonts\\.(googleapis|gstatic)\\.com|cdnjs\\.cloudflare\\.com/.test(u.host)){e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{const cp=res.clone();caches.open(V).then(c=>c.put(r,cp));return res})))}});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(self.clients.matchAll({type:'window'}).then(cs=>cs.length?cs[0].focus():self.clients.openWindow('./')))});
'''%ver
open('/home/claude/zw/dist/sw.js','w').write(sw)
print('built',ver,len(s))
