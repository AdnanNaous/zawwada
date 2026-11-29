/* ---------- الشكل: ألوان، خط، أرقام، حجم ---------- */
const THEMES={beige:['بيج',{}],
  zaytoon:['زيتي',{'--bg1':'#f5f7ef','--bg2':'#e3ead3','--ink':'#2a3320','--mut':'#6f7a5e','--pri':'#4f6b2f','--pri2':'#6d8a45','--soft':'#edf2e2','--gb':'#d9e3c6','--line':'rgba(79,107,47,.16)'}],
  bahri:['بحري',{'--bg1':'#f2f6fa','--bg2':'#dde8f2','--ink':'#1d2b38','--mut':'#5f7386','--pri':'#1f5a85','--pri2':'#3b7bab','--acc':'#d0703a','--soft':'#e8f0f7','--gb':'#cfdeea','--line':'rgba(31,90,133,.16)'}],
  touti:['توتي',{'--bg1':'#fbf3f4','--bg2':'#f2dde1','--ink':'#3a1f27','--mut':'#8a6670','--pri':'#8a2f4b','--pri2':'#a84d68','--acc':'#c0702a','--soft':'#f6e8eb','--gb':'#ecd0d7','--line':'rgba(138,47,75,.15)'}],
  laylaki:['ليلكي',{'--bg1':'#f6f3fa','--bg2':'#e6ddf2','--ink':'#2a2238','--mut':'#75688a','--pri':'#5b3f8c','--pri2':'#7a5cae','--acc':'#c0703a','--soft':'#efe9f7','--gb':'#ddd0ee','--line':'rgba(91,63,140,.15)'}],
  ramli:['ذهبي',{'--bg1':'#fcf8ee','--bg2':'#f1e3c0','--ink':'#3a2e14','--mut':'#8a7a55','--pri':'#8a6516','--pri2':'#a8812e','--soft':'#f6edd6','--gb':'#ead9b0','--line':'rgba(138,101,22,.16)'}]};
const FONTS={plex:['IBM Plex Sans Arabic','IBM+Plex+Sans+Arabic:wght@400;500;600;700'],tajawal:['Tajawal','Tajawal:wght@400;500;700'],cairo:['Cairo','Cairo:wght@400;600;700'],almarai:['Almarai','Almarai:wght@400;700'],kufi:['Noto Kufi Arabic','Noto+Kufi+Arabic:wght@400;600;700'],readex:['Readex Pro','Readex+Pro:wght@400;600;700']};
const SIZES={sm:['صغير',.92],md:['عادي',1],lg:['كبير',1.1]};

const fontsLoaded={plex:1};
function applyUI(){const u=UI(),r=document.documentElement,base=THEMES.beige[1];
  for(const k of new Set([].concat(...Object.values(THEMES).map(t=>Object.keys(t[1])))))r.style.removeProperty(k);
  for(const[k,v]of Object.entries((THEMES[u.th]||THEMES.beige)[1]))r.style.setProperty(k,v);
  const f=FONTS[u.fn]||FONTS.plex;if(!fontsLoaded[u.fn]){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+f[1]+'&display=swap';document.head.appendChild(l);fontsLoaded[u.fn]=1}
  let st=$('#uiFont');if(!st){st=document.createElement('style');st.id='uiFont';document.head.appendChild(st)}
  st.textContent=`body,button,input,select,textarea{font-family:"${f[0]}","IBM Plex Sans Arabic",system-ui,sans-serif}`;
  document.body.style.zoom=(SIZES[u.sz]||SIZES.md)[1];
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(r).getPropertyValue('--bg1').trim()||'#f7efe2';
  convAll(document.body)}
/* الأرقام: ١٢٣ أو 123 بكل التطبيق */
const AD='٠١٢٣٤٥٦٧٨٩';
function convNode(n){const t=n.data;if(!t)return;const o=UI().num==='ar'?t.replace(/[0-9]/g,d=>AD[d]):t.replace(/[٠-٩]/g,d=>AD.indexOf(d));if(o!==t)n.data=o}
function convAll(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;return p&&p.closest('script,style,[data-nonum]')?2:1}});let n;while(n=w.nextNode())convNode(n)}
new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData'){const p=m.target.parentElement;if(p&&!p.closest('[data-nonum],script,style'))convNode(m.target)}else for(const a of m.addedNodes){if(a.nodeType===3){const p=a.parentElement;if(p&&!p.closest('[data-nonum],script,style'))convNode(a)}else if(a.nodeType===1)convAll(a)}}}).observe(document.body,{subtree:true,childList:true,characterData:true});
function uiPicker(){const u=UI();
  return`<div class="uip"><h4>الألوان</h4><div class="sw">${Object.entries(THEMES).map(([k,t])=>{const c=Object.assign({},{'--bg2':'#f2e7d5','--pri':'#7a4b2a'},t[1]);return`<button data-th="${k}" class="${u.th===k?'on':''}" style="--a:${c['--bg2']};--b:${c['--pri']}"><i></i>${t[0]}</button>`}).join('')}</div>
  <h4>الخط</h4><div class="chips">${Object.entries(FONTS).map(([k,f])=>{if(!fontsLoaded[k]){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+f[1]+'&display=swap';document.head.appendChild(l);fontsLoaded[k]=1}return`<button class="pill sm${u.fn===k?' pri':''}" data-fn="${k}" style="font-family:'${f[0]}'">زوّادة</button>`}).join('')}</div>
  <div class="row"><label>الأرقام</label><div class="seg" data-nonum><button data-num="en" class="${u.num==='en'?'on':''}">1 2 3</button><button data-num="ar" class="${u.num==='ar'?'on':''}">١ ٢ ٣</button></div></div>
  <div class="row"><label>حجم الكتابة</label><div class="seg">${Object.entries(SIZES).map(([k,s])=>`<button data-sz="${k}" class="${u.sz===k?'on':''}">${s[0]}</button>`).join('')}</div></div>
  <div class="row"><label>أذكار وتحفيز على طرف الشاشة</label><button class="pill sm${u.edge?' pri':''}" data-edge="1">${u.edge?'شغّال ✓':'مطفي'}</button></div>
  <div class="row"><label>ذكّرني بإشعار كل ساعتين <small class="note">(وزوّادة بالخلفية)</small></label><button class="pill sm${u.edgeN?' pri':''}" data-edgen="1">${u.edgeN?'شغّال ✓':'مطفي'}</button></div></div>`}
$('#shB').addEventListener('click',e=>{const t=e.target,u=UI();let hit=1;
  const th=t.closest('[data-th]'),fn=t.closest('[data-fn]'),nm=t.closest('[data-num]'),sz=t.closest('[data-sz]');
  if(th)u.th=th.dataset.th;else if(fn)u.fn=fn.dataset.fn;else if(nm)u.num=nm.dataset.num;else if(sz)u.sz=sz.dataset.sz;
  else if(t.closest('[data-edge]')){u.edge=!u.edge;edgeTick(true)}
  else if(t.closest('[data-edgen]')){u.edgeN=!u.edgeN;if(u.edgeN&&'Notification' in window&&Notification.permission==='default')Notification.requestPermission()}
  else hit=0;
  if(hit){saveG();applyUI();drawSheet();return}
  const ds=t.closest('[data-dest]');if(ds){saveTo(ds.dataset.dest);return}
  const tid=(t.closest('button[id]')||{}).id;if(tid==='gIn')cloudIn();if(tid==='gOut')cloudOut()});

/* ---------- طرف الشاشة: أذكار وتحفيز وتذكير ---------- */
const EDGE_DHIKR=['سبحان الله وبحمده، سبحان الله العظيم','لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير','أستغفر الله وأتوب إليه','اللهم صلِّ وسلّم على نبينا محمد','لا حول ولا قوة إلا بالله','سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر','حسبي الله لا إله إلا هو، عليه توكلت','رضيت بالله رباً، وبالإسلام ديناً، وبمحمد ﷺ نبياً'];
const EDGE_MOT=['خطوة صغيرة اليوم أحسن من خطة كبيرة بكرة','مو لازم تكون كامل، لازم ترجع','كاسة مي هلق؟ 💧','قوم امشي دقيقتين وارجع','الجوال بيستنى، هدفك ما بيستنى','نارك عم تكبر 🔥 كمّل','ركّز 25 دقيقة بس، وبعدين ارتاح','اللي بتعمله كل يوم أهم من اللي بتعمله مرة','نومك بكير = يومك أقوى بكرة','ابدأ بأصغر نسخة من المهمة'];
function nextPrayerLine(){try{const P=prayers(new Date()),k=ksa(),n=k.h*60+k.mi;for(const p of PK)if(P[p]>n){const d=P[p]-n;return`🕌 ${PN[p]} بعد ${d>=60?Math.floor(d/60)+' س ':''}${d%60} د`}}catch(e){}return null}
let edgeI=0,edgeT=0,edgeLast=0;
function edgeMsg(){edgeI++;const np=nextPrayerLine();if(edgeI%3===0&&np)return np;return edgeI%3===1?'📿 '+EDGE_DHIKR[Math.floor(Math.random()*EDGE_DHIKR.length)]:'✨ '+EDGE_MOT[Math.floor(Math.random()*EDGE_MOT.length)]}
function edgeTick(now){let el=$('#edge');if(!el){el=document.createElement('div');el.id='edge';el.setAttribute('role','status');el.innerHTML='<span></span><button aria-label="سكّر">×</button>';document.body.appendChild(el);
  el.querySelector('button').onclick=e=>{e.stopPropagation();el.classList.remove('on')};el.onclick=()=>el.classList.remove('on')}
  if(!UI().edge||document.hidden||SH){el.classList.remove('on');return}
  el.querySelector('span').textContent=edgeMsg();el.classList.add('on');clearTimeout(edgeT);edgeT=setTimeout(()=>el.classList.remove('on'),9000)}
setTimeout(()=>edgeTick(),12000);setInterval(()=>edgeTick(),75000);
setInterval(()=>{if(UI().edgeN&&document.hidden&&Date.now()-edgeLast>2*3600e3&&typeof sysNotify==='function'){edgeLast=Date.now();try{if('Notification' in window&&Notification.permission==='granted')new Notification('زوّادة',{body:edgeMsg().replace(/^\S+ /,''),icon:'icon-192.png',silent:true})}catch(e){}}},60000);

/* ---------- وين تحفظ نسختك ---------- */
const DESTS=[['drive','Google Drive','🟢'],['wa','واتساب','💬'],['tg','تيليجرام','✈️'],['dl','على الجهاز','📱'],['icloud','iCloud Drive','☁️'],['onedrive','OneDrive','🔷'],['dropbox','Dropbox','📦'],['gmail','Gmail (لإيميلك)','✉️'],['dir','مجلد بالكمبيوتر','📁'],['outlook','Outlook','📧'],['signal','Signal','🔵'],['discord','Discord','🎮'],['mega','MEGA','🔴'],['box','Box','🗃️'],['samsung','Samsung Cloud','🌀'],['copy','انسخها كنص','📋']];
function destGrid(){const last=G.dest,L=DESTS.filter(d=>d[0]!=='dir'||CANDIR).slice().sort((a,b)=>(b[0]===last)-(a[0]===last));
  return`<h4 style="margin:12px 0 6px">وين بدك تحفظ نسختك؟</h4><div class="dests">${L.map(d=>`<button data-dest="${d[0]}"${d[0]===last?' class="on"':''}><i>${d[2]}</i>${d[1]}</button>`).join('')}</div><p class="note" style="margin:4px 0 0">بتختار المكان من قائمة المشاركة بجوالك. اللي بتختاره بيطلع أول المرة الجاية.</p>`}
async function saveTo(k){G.dest=k;saveG();const nm=(DESTS.find(d=>d[0]===k)||[,''])[1];
  if(k==='dir'){pickDir();return}
  if(k==='copy'){try{await navigator.clipboard.writeText(JSON.stringify(backupDoc()));toast('انسخت ✓ الصقها بأي مكان بتحفظ فيه نصوص');G.lastOut=Date.now();saveG()}catch(e){toast('ما قدرت أنسخ')}return}
  if(k==='dl'){const ok=await saveFile(bkName(),new Blob([JSON.stringify(backupDoc(),null,1)],{type:'application/json'}));if(ok){G.lastOut=Date.now();saveG()}return}
  toast('من القائمة اختار «'+nm+'»');await shareBackup()}

/* ---------- تسجيل دخول Google ومزامنة تلقائية (مجاني، Firebase) ---------- */
/* لتشغيلها: حط إعدادات مشروع Firebase هون (الشرح بملف README). إذا فاضية، الميزة بتختفي. */
const FB_CFG=null;
let FBU=null;
const loadJS=s=>new Promise((r,j)=>{const e=document.createElement('script');e.src=s;e.onload=r;e.onerror=j;document.head.appendChild(e)});
function fsCol(db,uid){const c=db.collection('users').doc(uid).collection('data');
  return{doc:k=>({set:v=>c.doc(k).set(v),get:async()=>{const d=await c.doc(k).get();return{exists:d.exists,data:()=>d.data()}},delete:()=>c.doc(k).delete()}),
    limit:n=>({get:async()=>{const s=await c.limit(n).get();return{docs:s.docs.map(d=>({id:d.id,data:()=>d.data()}))}}})}}
async function cloudInit(){if(!FB_CFG||window.claude)return;try{const V='https://www.gstatic.com/firebasejs/10.12.2/';await loadJS(V+'firebase-app-compat.js');await loadJS(V+'firebase-auth-compat.js');await loadJS(V+'firebase-firestore-compat.js');
  firebase.initializeApp(FB_CFG);firebase.firestore().enablePersistence({synchronizeTabs:true}).catch(()=>{});
  firebase.auth().onAuthStateChanged(async u=>{FBU=u;if(!u){COL=null;setSync('محفوظ على جهازك');if(SH==='settings')drawSheet();return}
    setSync('عم يتزامن مع حسابك...');try{await mergeFrom(fsCol(firebase.firestore(),u.uid));setSync('محفوظ على حسابك ('+(u.email||'Google')+') ✓')}catch(e){setSync('محفوظ على جهازك، المزامنة رح ترجع لحالها')}if(SH==='settings')drawSheet()});
  firebase.auth().getRedirectResult().catch(()=>{})}catch(e){}}
async function cloudIn(){if(!window.firebase){toast('لحظة...');await cloudInit()}if(!window.firebase){toast('ما قدرت أتصل، جرّب بعدين');return}const pr=new firebase.auth.GoogleAuthProvider();
  try{await firebase.auth().signInWithPopup(pr)}catch(e){if(e&&/popup|operation-not-supported/.test(e.code||''))firebase.auth().signInWithRedirect(pr);else toast('ما تم تسجيل الدخول')}}
async function cloudOut(){try{await firebase.auth().signOut();toast('طلعت من الحساب. بياناتك لسا على جهازك')}catch(e){}}
function cloudBox(){if(window.claude)return`<p class="note" style="margin:0 0 6px">✓ بياناتك بتتزامن لحالها مع حسابك على Claude.</p>`;
  if(!FB_CFG)return'';return FBU?`<div class="row"><span>✓ مسجّل بـ ${esc(FBU.email||'Google')}<br><small class="note">كل شي بينحفظ بحسابك لحاله، وبيرجع على أي جهاز بتسجّل فيه</small></span><button class="pill sm" id="gOut">خروج</button></div>`
  :`<button class="hubt wide" id="gIn"><i>🔐</i><b>سجّل دخول بـ Google</b><small>حفظ تلقائي بحسابك متل الألعاب، وبترجع بياناتك على أي جوال أو كمبيوتر</small></button>`}
{const bi=document.querySelector('.brand i');if(bi)bi.style.background='url('+ICON+') center/cover';}
applyUI();cloudInit();
