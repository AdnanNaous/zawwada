/* ---------- الشكل: ألوان، خط، أرقام، حجم ---------- */
const THEMES={comet:['Comet',{'--bg1':'#0c0d0e','--bg2':'#17181a','--ink':'#ececec','--mut':'#8b8e92','--pri':'#25b9cd','--pri2':'#7fe3ef','--acc':'#e8b061','--ok':'#4ade80','--soft':'rgba(255,255,255,.05)','--gb':'rgba(255,255,255,.07)','--line':'rgba(255,255,255,.08)','--glass':'rgba(23,24,26,.8)','--glass2':'#17181a','--card':'transparent','--card2':'rgba(255,255,255,.04)','--rim':'rgba(255,255,255,.07)','--chip':'rgba(255,255,255,.06)','--field':'rgba(255,255,255,.05)','--shadow':'none','--sh1':'none','--sh2':'0 30px 70px -30px rgba(0,0,0,.8)'},1],
  beige:['بيج',{}],
  zaytoon:['زيتي',{'--bg1':'#f5f7ef','--bg2':'#e3ead3','--ink':'#2a3320','--mut':'#6f7a5e','--pri':'#4f6b2f','--pri2':'#6d8a45','--soft':'#edf2e2','--gb':'#d9e3c6','--line':'rgba(79,107,47,.16)'}],
  bahri:['بحري',{'--bg1':'#f2f6fa','--bg2':'#dde8f2','--ink':'#1d2b38','--mut':'#5f7386','--pri':'#1f5a85','--pri2':'#3b7bab','--acc':'#d0703a','--soft':'#e8f0f7','--gb':'#cfdeea','--line':'rgba(31,90,133,.16)'}],
  touti:['توتي',{'--bg1':'#fbf3f4','--bg2':'#f2dde1','--ink':'#3a1f27','--mut':'#8a6670','--pri':'#8a2f4b','--pri2':'#a84d68','--acc':'#c0702a','--soft':'#f6e8eb','--gb':'#ecd0d7','--line':'rgba(138,47,75,.15)'}],
  laylaki:['ليلكي',{'--bg1':'#f6f3fa','--bg2':'#e6ddf2','--ink':'#2a2238','--mut':'#75688a','--pri':'#5b3f8c','--pri2':'#7a5cae','--acc':'#c0703a','--soft':'#efe9f7','--gb':'#ddd0ee','--line':'rgba(91,63,140,.15)'}],
  layl:['ليلي',{"--bg1": "#0b0e17", "--bg2": "#141a29", "--ink": "#ece8f4", "--mut": "#98a0b8", "--pri": "#e8b061", "--pri2": "#f6cd8b", "--acc": "#ff7a59", "--ok": "#7cc98a", "--soft": "rgba(255,255,255,.06)", "--gb": "rgba(255,255,255,.08)", "--line": "rgba(255,255,255,.10)", "--glass": "rgba(22,27,43,.72)", "--glass2": "#141a29", "--card": "rgba(22,27,43,.72)", "--card2": "rgba(255,255,255,.04)", "--rim": "rgba(255,255,255,.09)", "--chip": "rgba(255,255,255,.07)", "--field": "rgba(255,255,255,.05)", "--shadow": "0 10px 30px -12px rgba(0,0,0,.6)", "--sh1": "0 1px 0 rgba(255,255,255,.04) inset,0 18px 40px -20px rgba(0,0,0,.7)", "--sh2": "0 30px 70px -30px rgba(0,0,0,.8)"},1],
  kawni:['كوني',{"--bg1": "#0a0713", "--bg2": "#1b1131", "--ink": "#efe9fc", "--mut": "#a99fc7", "--pri": "#b892ff", "--pri2": "#d7c2ff", "--acc": "#ff8fb7", "--ok": "#7cd6a8", "--soft": "rgba(255,255,255,.06)", "--gb": "rgba(255,255,255,.08)", "--line": "rgba(255,255,255,.10)", "--glass": "rgba(30,20,52,.70)", "--glass2": "#1b1131", "--card": "rgba(30,20,52,.70)", "--card2": "rgba(255,255,255,.04)", "--rim": "rgba(255,255,255,.09)", "--chip": "rgba(255,255,255,.07)", "--field": "rgba(255,255,255,.05)", "--shadow": "0 10px 30px -12px rgba(0,0,0,.6)", "--sh1": "0 1px 0 rgba(255,255,255,.04) inset,0 18px 40px -20px rgba(0,0,0,.7)", "--sh2": "0 30px 70px -30px rgba(0,0,0,.8)"},1],
  fahmi:['فحمي',{"--bg1": "#0f0f10", "--bg2": "#1c1c1f", "--ink": "#f2f2f4", "--mut": "#a1a1a8", "--pri": "#dcb37e", "--pri2": "#f1d1a2", "--acc": "#ff9f0a", "--ok": "#8fd18f", "--soft": "rgba(255,255,255,.06)", "--gb": "rgba(255,255,255,.08)", "--line": "rgba(255,255,255,.10)", "--glass": "rgba(32,32,36,.72)", "--glass2": "#1c1c1f", "--card": "rgba(32,32,36,.72)", "--card2": "rgba(255,255,255,.04)", "--rim": "rgba(255,255,255,.09)", "--chip": "rgba(255,255,255,.07)", "--field": "rgba(255,255,255,.05)", "--shadow": "0 10px 30px -12px rgba(0,0,0,.6)", "--sh1": "0 1px 0 rgba(255,255,255,.04) inset,0 18px 40px -20px rgba(0,0,0,.7)", "--sh2": "0 30px 70px -30px rgba(0,0,0,.8)"},1],
  sahra:['صحراء ليلية',{"--bg1": "#120c08", "--bg2": "#231710", "--ink": "#f4e7d4", "--mut": "#b59e86", "--pri": "#e3a95b", "--pri2": "#f5c98a", "--acc": "#e8643c", "--ok": "#9cc37a", "--soft": "rgba(255,255,255,.06)", "--gb": "rgba(255,255,255,.08)", "--line": "rgba(255,255,255,.10)", "--glass": "rgba(40,27,18,.74)", "--glass2": "#231710", "--card": "rgba(40,27,18,.74)", "--card2": "rgba(255,255,255,.04)", "--rim": "rgba(255,255,255,.09)", "--chip": "rgba(255,255,255,.07)", "--field": "rgba(255,255,255,.05)", "--shadow": "0 10px 30px -12px rgba(0,0,0,.6)", "--sh1": "0 1px 0 rgba(255,255,255,.04) inset,0 18px 40px -20px rgba(0,0,0,.7)", "--sh2": "0 30px 70px -30px rgba(0,0,0,.8)"},1],
  ramli:['ذهبي',{'--bg1':'#fcf8ee','--bg2':'#f1e3c0','--ink':'#3a2e14','--mut':'#8a7a55','--pri':'#8a6516','--pri2':'#a8812e','--soft':'#f6edd6','--gb':'#ead9b0','--line':'rgba(138,101,22,.16)'}]};
const FONTS={plex:['IBM Plex Sans Arabic','IBM+Plex+Sans+Arabic:wght@400;500;600;700'],tajawal:['Tajawal','Tajawal:wght@400;500;700'],cairo:['Cairo','Cairo:wght@400;600;700'],almarai:['Almarai','Almarai:wght@400;700'],kufi:['Noto Kufi Arabic','Noto+Kufi+Arabic:wght@400;600;700'],readex:['Readex Pro','Readex+Pro:wght@400;600;700']};
const SIZES={sm:['صغير',.92],md:['عادي',1],lg:['كبير',1.1]};

const fontsLoaded={plex:1};
function applyUI(){const u=UI(),r=document.documentElement,base=THEMES.beige[1];
  for(const k of new Set([].concat(...Object.values(THEMES).map(t=>Object.keys(t[1])))))r.style.removeProperty(k);
  const TH=THEMES[u.th]||THEMES.beige;for(const[k,v]of Object.entries(TH[1]))r.style.setProperty(k,v);r.classList.toggle('dark',!!TH[2]);r.style.colorScheme=TH[2]?'dark':'light';
  const f=FONTS[u.fn]||FONTS.plex;if(!fontsLoaded[u.fn]){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+f[1]+'&display=swap';document.head.appendChild(l);fontsLoaded[u.fn]=1}
  let st=$('#uiFont');if(!st){st=document.createElement('style');st.id='uiFont';document.head.appendChild(st)}
  st.textContent=`body,button,input,select,textarea{font-family:"${f[0]}","IBM Plex Sans Arabic",system-ui,sans-serif}`;
  document.body.style.zoom=(SIZES[u.sz]||SIZES.md)[1];
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(r).getPropertyValue('--bg1').trim()||'#f7efe2';
  numWatch();if(u.num==='ar'||document.body.dataset.wasAr){convAll(document.body);document.body.dataset.wasAr=u.num==='ar'?1:''}}
/* الأرقام: ١٢٣ أو 123 بكل التطبيق */
const AD='٠١٢٣٤٥٦٧٨٩';
function convNode(n){const t=n.data;if(!t)return;const o=UI().num==='ar'?t.replace(/[0-9]/g,d=>AD[d]):t.replace(/[٠-٩]/g,d=>AD.indexOf(d));if(o!==t)n.data=o}
function convAll(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;return p&&p.closest('script,style,[data-nonum]')?2:1}});let n;while(n=w.nextNode())convNode(n)}
let NUMMO=null;function numWatch(){const on=UI().num==='ar';if(on&&!NUMMO){NUMMO=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData'){const p=m.target.parentElement;if(p&&!p.closest('[data-nonum],script,style'))convNode(m.target)}else for(const a of m.addedNodes){if(a.nodeType===3){const p=a.parentElement;if(p&&!p.closest('[data-nonum],script,style'))convNode(a)}else if(a.nodeType===1)convAll(a)}}});NUMMO.observe(document.body,{subtree:true,childList:true,characterData:true})}else if(!on&&NUMMO){NUMMO.disconnect();NUMMO=null}}
function uiPicker(){const u=UI();
  return`<div class="uip"><h4>الألوان</h4><div class="sw">${Object.entries(THEMES).map(([k,t])=>{const c=Object.assign({},{'--bg2':'#f2e7d5','--pri':'#7a4b2a'},t[1]);return`<button data-th="${k}" class="${u.th===k?'on':''}" style="--a:${c['--bg2']};--b:${c['--pri']}"><i></i>${t[0]}</button>`}).join('')}</div>
  <h4>الخط</h4><div class="chips">${Object.entries(FONTS).map(([k,f])=>{if(!fontsLoaded[k]){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+f[1]+'&display=swap';document.head.appendChild(l);fontsLoaded[k]=1}return`<button class="pill sm${u.fn===k?' pri':''}" data-fn="${k}" style="font-family:'${f[0]}'">زوّادة</button>`}).join('')}</div>
  <div class="row"><label>الأرقام</label><div class="seg" data-nonum><button data-num="en" class="${u.num==='en'?'on':''}">1 2 3</button><button data-num="ar" class="${u.num==='ar'?'on':''}">١ ٢ ٣</button></div></div>
  <div class="row"><label>حجم الكتابة</label><div class="seg">${Object.entries(SIZES).map(([k,s])=>`<button data-sz="${k}" class="${u.sz===k?'on':''}">${s[0]}</button>`).join('')}</div></div>
  <div class="row"><label>أذكار وعبارات تحفيزية على طرف الشاشة</label><button class="pill sm${u.edge?' pri':''}" data-edge="1">${u.edge?'مفعّل ✓':'متوقف'}</button></div>
  <div class="row"><label>ذكّرني بإشعار كل ساعتين <small class="note">(وزوّادة في الخلفية)</small></label><button class="pill sm${u.edgeN?' pri':''}" data-edgen="1">${u.edgeN?'مفعّل ✓':'متوقف'}</button></div></div>`}
$('#shB').addEventListener('click',e=>{const t=e.target,u=UI();let hit=1;
  const th=t.closest('[data-th]'),fn=t.closest('[data-fn]'),nm=t.closest('[data-num]'),sz=t.closest('[data-sz]');
  if(th)u.th=th.dataset.th;else if(fn)u.fn=fn.dataset.fn;else if(nm)u.num=nm.dataset.num;else if(sz)u.sz=sz.dataset.sz;
  else if(t.closest('[data-edge]')){u.edge=!u.edge;edgeTick(true)}
  else if(t.closest('[data-edgen]')){u.edgeN=!u.edgeN;if(u.edgeN&&'Notification' in window&&Notification.permission==='default')Notification.requestPermission()}
  else hit=0;
  if(hit){saveG();applyUI();drawSheet();return}
  const ds=t.closest('[data-dest]');if(ds){saveTo(ds.dataset.dest);return}
});

/* ---------- طرف الشاشة: أذكار وتحفيز وتذكير ---------- */
const EDGE_DHIKR=['سبحان الله وبحمده، سبحان الله العظيم','لا إله إلا الله وحده لا شريك له، له الملك وله الحمد وهو على كل شيء قدير','أستغفر الله وأتوب إليه','اللهم صلِّ وسلّم على نبينا محمد','لا حول ولا قوة إلا بالله','سبحان الله، والحمد لله، ولا إله إلا الله، والله أكبر','حسبي الله لا إله إلا هو، عليه توكلت','رضيت بالله رباً، وبالإسلام ديناً، وبمحمد ﷺ نبياً'];
const EDGE_MOT=['خطوة صغيرة اليوم أفضل من خطة كبيرة غداً','لا يلزم أن تكون مثالياً، المهم أن تعود','كوب ماء الآن؟ 💧','قم وامشِ دقيقتين ثم عُد','الجوال ينتظر، أما هدفك فلا ينتظر','سلسلتك تكبر 🔥 واصل','ركّز 25 دقيقة فقط، ثم استرح','ما تفعله كل يوم أهم مما تفعله مرة واحدة','نومك المبكر = يوم أقوى غداً','ابدأ بأصغر خطوة من المهمة'];
function nextPrayerLine(){try{const P=prayers(new Date()),k=ksa(),n=k.h*60+k.mi;for(const p of PK)if(P[p]>n){const d=P[p]-n;return`🕌 ${PN[p]} بعد ${d>=60?Math.floor(d/60)+' س ':''}${d%60} د`}}catch(e){}return null}
let edgeI=0,edgeT=0,edgeLast=0;
function edgeMsg(){edgeI++;const np=nextPrayerLine();if(edgeI%3===0&&np)return np;return edgeI%3===1?'📿 '+EDGE_DHIKR[Math.floor(Math.random()*EDGE_DHIKR.length)]:'✨ '+EDGE_MOT[Math.floor(Math.random()*EDGE_MOT.length)]}
function edgeTick(now){let el=$('#edge');if(!el){el=document.createElement('div');el.id='edge';el.setAttribute('role','status');el.innerHTML='<span></span><button aria-label="إغلاق">×</button>';document.body.appendChild(el);
  el.querySelector('button').onclick=e=>{e.stopPropagation();el.classList.remove('on')};el.onclick=()=>el.classList.remove('on')}
  if(!UI().edge||document.hidden||SH){el.classList.remove('on');return}
  el.querySelector('span').textContent=edgeMsg();el.classList.add('on');clearTimeout(edgeT);edgeT=setTimeout(()=>el.classList.remove('on'),9000)}
setTimeout(()=>edgeTick(),12000);setInterval(()=>edgeTick(),75000);
setInterval(()=>{if(UI().edgeN&&document.hidden&&Date.now()-edgeLast>2*3600e3&&typeof sysNotify==='function'){edgeLast=Date.now();try{if('Notification' in window&&Notification.permission==='granted')new Notification('زوّادة',{body:edgeMsg().replace(/^\S+ /,''),icon:'icon-192.png',silent:true})}catch(e){}}},60000);

/* ---------- وين تحفظ نسختك ---------- */
const DESTS=[['drive','Google Drive','🟢'],['wa','واتساب','💬'],['tg','تيليجرام','✈️'],['dl','على الجهاز','📱'],['icloud','iCloud Drive','☁️'],['onedrive','OneDrive','🔷'],['dropbox','Dropbox','📦'],['gmail','Gmail (بريدك)','✉️'],['dir','مجلد في الكمبيوتر','📁'],['outlook','Outlook','📧'],['signal','Signal','🔵'],['discord','Discord','🎮'],['mega','MEGA','🔴'],['box','Box','🗃️'],['samsung','Samsung Cloud','🌀'],['copy','نسخ كنص','📋']];
function destGrid(){const last=G.dest,L=DESTS.filter(d=>d[0]!=='dir'||CANDIR).slice().sort((a,b)=>(b[0]===last)-(a[0]===last));
  return`<h4 style="margin:12px 0 6px">أين تريد حفظ نسختك؟</h4><div class="dests">${L.map(d=>`<button data-dest="${d[0]}"${d[0]===last?' class="on"':''}><i>${d[2]}</i>${d[1]}</button>`).join('')}</div><p class="note" style="margin:4px 0 0">اختر المكان من قائمة المشاركة في جوالك، وسيظهر اختيارك أولاً في المرة القادمة.</p>`}
async function saveTo(k){G.dest=k;saveG();const nm=(DESTS.find(d=>d[0]===k)||[,''])[1];
  if(k==='dir'){pickDir();return}
  if(k==='copy'){try{await navigator.clipboard.writeText(JSON.stringify(backupDoc()));toast('تم النسخ ✓ الصقها في أي مكان تحفظ فيه النصوص');G.lastOut=Date.now();saveG()}catch(e){toast('تعذّر النسخ')}return}
  if(k==='dl'){const ok=await saveFile(bkName(),new Blob([JSON.stringify(backupDoc(),null,1)],{type:'application/json'}));if(ok){G.lastOut=Date.now();saveG()}return}
  toast('اختر من القائمة «'+nm+'»');await shareBackup()}

function cloudBox(){return window.claude?`<p class="note" style="margin:0 0 6px">✓ تتم مزامنة بياناتك تلقائياً مع حسابك على Claude.</p>`:''}
{const bi=document.querySelector('.brand i');if(bi)bi.style.background='url('+ICON+') center/cover';}
applyUI();

/* ---------- ملاحظاتك للمطوّر ---------- */
const FB_TO=()=>atob('bW9jLmtvb2x0dW9Ac3VvYU4ubmFuZEE=').split('').reverse().join('');
const FB_CATS=[['bug','🐞','مشكلة أو خطأ'],['idea','💡','اقتراح'],['q','❓','سؤال'],['thx','🤍','شكر']];
const FB_AREAS=['الصلاة والأذكار','الرياضة','الأكل','السجل','الحفظ والنسخ','المظهر','أخرى'];
const FB_MAX=400,FB_PH=2,FB_WEEK=2,FB_H=[8,23];
let FBD={c:'',a:'',t:'',ph:[]};
function fbLog(){return ls.get('yawmi:fb',[]).filter(t=>Date.now()-t<7*864e5)}
function fbBlock(){const k=ksa();if(k.h<FB_H[0]||k.h>=FB_H[1])return`تُستقبل الرسائل من ${FB_H[0]} صباحاً حتى ${FB_H[1]-12} مساءً (بتوقيت السعودية). عُد لاحقاً 🌙`;
  const l=fbLog();if(l.length>=FB_WEEK){const d=Math.ceil((Math.min(...l)+7*864e5-Date.now())/864e5);return`أرسلت رسالتين هذا الأسبوع، شكراً لك 🤍 يمكنك الإرسال مجدداً بعد ${d} ${d===1?'يوم':'أيام'}.`}
  if(l.length&&Date.now()-Math.max(...l)<3600e3)return'انتظر ساعة بين كل رسالة وأخرى 🙏';return''}
function drawFb(B){$('#shT').textContent='أرسل لنا ملاحظتك';const bl=fbBlock();
  if(bl){B.innerHTML=`<div class="onbh"><div style="font-size:48px">⏳</div><p>${bl}</p></div>`;return}
  B.innerHTML=`<p class="note" style="margin-top:0">واجهتك مشكلة أو لديك فكرة؟ اختر، وستجهّز زوّادة الرسالة لك. (${FB_WEEK} رسائل أسبوعياً كحد أقصى)</p>
  <h4 style="margin:8px 0 6px">نوع الرسالة</h4><div class="dests" style="grid-template-columns:repeat(4,1fr)">${FB_CATS.map(c=>`<button data-fbc="${c[0]}"${FBD.c===c[0]?' class="on"':''}><i>${c[1]}</i>${c[2]}</button>`).join('')}</div>
  <h4 style="margin:12px 0 6px">أين؟</h4><div class="chips">${FB_AREAS.map((a,i)=>`<button class="pill sm${FBD.a===a?' pri':''}" data-fba="${i}">${a}</button>`).join('')}</div>
  <h4 style="margin:12px 0 6px">أخبرنا باختصار <small class="note" id="fbN">${FBD.t.length}/${FB_MAX}</small></h4><textarea id="fbT" maxlength="${FB_MAX}" placeholder="ماذا حدث بالضبط؟ أو ما فكرتك؟">${esc(FBD.t)}</textarea>
  <div class="row"><span>صور (حتى ${FB_PH})${FBD.ph.length?' · '+FBD.ph.length+' ✓':''}</span><label class="pill sm" style="cursor:pointer">${FBD.ph.length?'تغيير':'أضف صورة'}<input type="file" id="fbP" accept="image/*" multiple class="hide"></label></div>
  ${FBD.ph.length?`<div class="chips">${FBD.ph.map(f=>`<img src="${URL.createObjectURL(f)}" style="width:64px;height:64px;object-fit:cover;border-radius:12px">`).join('')}</div>`:''}
  <button class="pill pri big" id="fbGo" style="width:100%;margin-top:12px">جهّز الرسالة ✉️</button>
  <p class="note">سيُفتح تطبيق البريد والرسالة جاهزة، فقط اضغط «إرسال». نضيف معلومات جهازك ونسخة زوّادة تلقائياً لنتمكن من إصلاح المشكلة، ولا نرسل أي شيء من بياناتك.</p>`}
function fbBody(){const c=FB_CATS.find(x=>x[0]===FBD.c);return{sub:`[زوّادة ${VERSION}] ${c[2]} · ${FBD.a||'عام'}`,
  body:`نوع الرسالة: ${c[2]}\nالقسم: ${FBD.a||'عام'}\n\n${FBD.t.trim()||'(دون تفاصيل)'}\n\n———\nنسخة زوّادة: ${VERSION}\nالجهاز: ${navigator.userAgent.slice(0,140)}\nالشاشة: ${screen.width}×${screen.height}\nتطبيق مثبّت: ${STANDALONE&&matchMedia('(display-mode: standalone)').matches?'نعم':'لا'}`}}
async function fbSend(){if(!FBD.c){toast('اختر نوع الرسالة');return}if(FBD.c!=='thx'&&FBD.t.trim().length<10){toast('أخبرنا بتفاصيل أكثر (10 أحرف على الأقل)');return}
  const b=fbBody(),to=FB_TO(),done=()=>{const l=fbLog();l.push(Date.now());ls.set('yawmi:fb',l);FBD={c:'',a:'',t:'',ph:[]};closeSheet();celebrate('شكراً لك 🤍 رسالتك تصنع فرقاً')};
  if(FBD.ph.length&&navigator.canShare&&navigator.canShare({files:FBD.ph})){try{await navigator.clipboard.writeText(to)}catch(e){}
    toast('انسخ عنوان البريد، ثم اختر تطبيق البريد والصقه في خانة «إلى»');try{await navigator.share({files:FBD.ph,title:b.sub,text:b.sub+'\n\n'+b.body});done()}catch(e){if(!e||e.name!=='AbortError')location.href=`mailto:${to}?subject=${encodeURIComponent(b.sub)}&body=${encodeURIComponent(b.body)}`}return}
  if(FBD.ph.length){for(const[i,f]of FBD.ph.entries())await saveFile('صورة-'+(i+1)+'-'+f.name,f);toast('تم تنزيل الصور، أرفقها بالرسالة')}
  location.href=`mailto:${to}?subject=${encodeURIComponent(b.sub)}&body=${encodeURIComponent(b.body+(FBD.ph.length?'\n\n(مرفق '+FBD.ph.length+' صور)':''))}`;setTimeout(done,800)}
$('#shB').addEventListener('click',e=>{if(SH!=='fb')return;const t=e.target,c=t.closest('[data-fbc]'),a=t.closest('[data-fba]');
  if(c){FBD.c=c.dataset.fbc;drawSheet();return}if(a){const v=FB_AREAS[+a.dataset.fba];FBD.a=FBD.a===v?'':v;drawSheet();return}if(t.closest('#fbGo'))fbSend()});
$('#shB').addEventListener('input',e=>{if(e.target.id==='fbT'){FBD.t=e.target.value.slice(0,FB_MAX);const n=$('#fbN');if(n)n.textContent=FBD.t.length+'/'+FB_MAX}});
$('#shB').addEventListener('change',e=>{if(e.target.id==='fbP'){const fs=[...e.target.files].filter(f=>f.type.startsWith('image/')&&f.size<8e6).slice(0,FB_PH);if(e.target.files.length>FB_PH)toast('الحد الأقصى '+FB_PH+' صور');FBD.ph=fs;drawSheet()}});

/* ---------- صلاحيات الجهاز ---------- */
let WL=null;const P_ST={};
async function pState(n){try{return(await navigator.permissions.query({name:n})).state}catch(e){return'?'}}
async function refreshPerms(){P_ST.notif='Notification' in window?Notification.permission:'no';P_ST.geo=await pState('geolocation');
  P_ST.persist=navigator.storage&&navigator.storage.persisted?await navigator.storage.persisted():null;
  try{const e=await navigator.storage.estimate();P_ST.used=e.usage;P_ST.quota=e.quota}catch(e){}if(SH==='perms')drawSheet()}
function drawPerms(B){$('#shT').textContent='صلاحيات زوّادة';const s=P_ST,ok='<b style="color:var(--ok)">مفعّلة ✓</b>',mb=v=>(v/1048576).toFixed(1)+' ميغابايت';
  const row=(ic,t,d,st,btn)=>`<div class="prm"><i>${ic}</i><div><b>${t}</b><small>${d}</small></div><span>${st?ok:btn}</span></div>`;
  B.innerHTML=`<p class="note" style="margin-top:0">كل صلاحية تجعل زوّادة أقوى، وتبقى جميعها على جهازك.</p>
  ${row('🔔','الإشعارات','تنبيهات الصلاة، والمنبّهات، والتذكيرات',s.notif==='granted',s.notif==='no'?'<small>غير مدعومة</small>':s.notif==='denied'?'<small>مغلقة من إعدادات الجهاز</small>':'<button class="pill sm pri" id="pmN">تفعيل</button>')}
  ${row('📍','الموقع','لأوقات الصلاة الدقيقة',s.geo==='granted'||!!(G.loc&&G.loc.lat!=null),'<button class="pill sm pri" id="oGeo">تفعيل</button>')}
  ${row('💾','الحفظ الدائم','يمنع الجهاز من حذف بياناتك عند امتلاء الذاكرة'+(s.used!=null?` · المستخدم ${mb(s.used)}`:''),s.persist===true,s.persist===null?'<small>غير مدعوم</small>':'<button class="pill sm pri" id="pmS">تفعيل</button>')}
  ${row('📷','الكاميرا','لتصوير وجباتك. تُطلب تلقائياً عند أول تصوير',false,'<small>عند الاستخدام</small>')}
  ${row('🔆','إبقاء الشاشة مضاءة','لا تنطفئ الشاشة أثناء التمرين المباشر','wakeLock' in navigator&&UI().wake!==false,'wakeLock' in navigator?'<button class="pill sm" id="pmW">تفعيل</button>':'<small>غير مدعوم</small>')}
  ${row('🔴','عدّاد على الأيقونة','عدد الصلوات المتبقية اليوم على أيقونة زوّادة',!!(navigator.setAppBadge&&UI().badge),navigator.setAppBadge?'<button class="pill sm" id="pmB">تفعيل</button>':'<small>بعد التثبيت</small>')}
  ${row('📳','الاهتزاز','اهتزاز خفيف مع الأزرار والمؤقت','vibrate' in navigator,'<small>غير مدعوم</small>')}
  ${CANDIR?row('📁','مجلد الحفظ في الكمبيوتر','نسخة تلقائية يومياً في المجلد الذي تختاره',!!G.dirName,'<button class="pill sm" id="pickDir">اختيار</button>'):''}
  <p class="note">إذا كانت الصلاحية «مغلقة»: فعّلها من إعدادات المتصفح أو الجوال ← المواقع ← زوّادة.</p>`}
$('#shB').addEventListener('click',async e=>{if(SH!=='perms')return;const id=(e.target.closest('button[id]')||{}).id;
  if(id==='pmN'){await Notification.requestPermission();refreshPerms()}
  if(id==='pmS'){const r=await navigator.storage.persist();toast(r?'تم، بياناتك محمية ✓':'رفض المتصفح الطلب، ثبّت زوّادة كتطبيق وحاول مرة أخرى');refreshPerms()}
  if(id==='pmW'){UI().wake=true;saveG();drawSheet()}if(id==='pmB'){UI().badge=true;saveG();badgeTick();drawSheet()}
  if(id==='oGeo')setTimeout(refreshPerms,3000)});
/* إبقاء الشاشة شغالة بالتمرين الحي */
setInterval(async()=>{const want=SH==='live'&&UI().wake!==false&&'wakeLock' in navigator&&!document.hidden;try{if(want&&!WL){WL=await navigator.wakeLock.request('screen');WL.addEventListener('release',()=>WL=null)}else if(!want&&WL){await WL.release();WL=null}}catch(e){}},2000);
/* عداد الصلوات الباقية على أيقونة التطبيق */
function badgeTick(){if(!navigator.setAppBadge||!UI().badge)return;try{const d=ALL[todayKey()],done=(d&&d.done)||[],P=prayers(new Date()),k=ksa(),n=k.h*60+k.mi;
  const left=PK.filter(p=>P[p]<=n&&!done.includes(p)).length;left?navigator.setAppBadge(left):navigator.clearAppBadge()}catch(e){}}
setInterval(badgeTick,60000);setTimeout(badgeTick,3000);
/* حفظ دائم: بيتطلب لحالها بعد ما تثبّت أو تخلص المقدمة */
if(navigator.storage&&navigator.storage.persist&&G.onb)navigator.storage.persisted().then(p=>{if(!p)navigator.storage.persist()});
/* اختصارات الأيقونة (?go=) وفتح ملف النسخة من الكمبيوتر */
{const q=new URLSearchParams(location.search).get('go');if(q)setTimeout(()=>{if(['food','gym','hisn','wiki','stats'].includes(q))go(q);else if(q==='fb')openSheet('fb')},600)}
if('launchQueue' in window)launchQueue.setConsumer(async p=>{if(!p.files||!p.files.length)return;const f=await p.files[0].getFile(),n=importBackup(await f.text(),!G.onb);if(n<0)toast('هذا الملف ليس نسخة من زوّادة');else{G.onb=1;saveG();closeSheet();load();renderAll();celebrate('تم استرجاع '+n+' يوم من الملف ✓')}});

/* ---------- حركة سينمائية ---------- */
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
/* شاشة البداية: مرة وحدة بكل فتحة */
(()=>{if(RM)return;let seen=0;try{seen=sessionStorage.getItem('zwSp')}catch(e){}if(seen)return;try{sessionStorage.setItem('zwSp',1)}catch(e){}
  const s=document.createElement('div');s.id='splash';s.innerHTML=`<img src="${ICON}" alt=""><b>زوّادة</b>`;document.body.appendChild(s);
  setTimeout(()=>{s.classList.add('out');const v=document.querySelector('.view.on');if(v){v.classList.remove('enter');void v.offsetWidth;v.classList.add('enter')}},1250);setTimeout(()=>s.remove(),2150)})();
/* مؤشّر الشريط السفلي */
const tind=document.createElement('span');tind.className='tind';$('.tabbar').prepend(tind);
function moveInd(){const b=document.querySelector('.tabbar button[aria-selected=true]'),bar=$('.tabbar');if(!b){tind.style.opacity=0;return}tind.style.opacity=1;
  const r=b.getBoundingClientRect(),p=bar.getBoundingClientRect();tind.style.left=(r.left-p.left+r.width/2-2)+'px'}
new MutationObserver(moveInd).observe($('.tabbar'),{subtree:true,attributes:true,attributeFilter:['aria-selected']});addEventListener('resize',moveInd);setTimeout(moveInd,50);
/* انتقال ناعم بين الصفحات */
{const go0=go;go=function(v){const cur0=(document.querySelector('.view.on')||{}).id;if(!RM&&matchMedia('(pointer:fine)').matches&&document.startViewTransition&&cur0!=='v-'+v){document.startViewTransition(()=>go0(v))}else go0(v)}}
/* ظهور البطاقات والقوائم الطويلة لما توصلها بالسكرول */
const rio=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}},{rootMargin:'0px 0px -8% 0px'});
function markRv(root){if(RM)return;(root||document).querySelectorAll('.gs,.lst>li,.wk,.lk,.ex,.tl li,.ach').forEach(el=>{if(el.dataset.rv)return;el.dataset.rv=1;const r=el.getBoundingClientRect();if(r.top<innerHeight)return;el.classList.add('rv');rio.observe(el)})}

