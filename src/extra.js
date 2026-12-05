/* ---------- الشكل: ألوان، خط، أرقام، حجم ---------- */
/* هويتان فقط: «جوز» داكن و«صدف» فاتح، مستوحاتان من الموزاييك الدمشقي (خشب الجوز، الصدف، النحاس) */
const THEMES={
  dark:['داكن',{'--bg1':'#1c1c1c','--bg2':'#161616','--ink':'#f2f0ee','--mut':'#9e9b97','--pri':'#f2f0ee','--pri2':'#ffffff','--acc':'#d9a75e','--ok':'#68bf93'},1],
  light:['فاتح',{'--bg1':'#f1eee8','--bg2':'#e8e4dc','--ink':'#1c1c1c','--mut':'#66625b','--pri':'#1c1c1c','--pri2':'#3a3a3a','--acc':'#a8641f','--ok':'#2b7a52'},0]};
const THMAP=t=>({comet:'dark',layl:'dark',kawni:'dark',fahmi:'dark',sahra:'dark',dark:'dark'})[t]||(t==='auto'?(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'):(t==='light'||!t?'light':'light'));
const FONTS={alx:['Alexandria','Alexandria:wght@400;500;600;700']};
const SIZES={sm:['صغير',.92],md:['عادي',1],lg:['كبير',1.12],xl:['كبير جداً',1.28]};

const fontsLoaded={};
function applyUI(){const u=UI(),r=document.documentElement;
  for(const k of new Set([].concat(...Object.values(THEMES).map(t=>Object.keys(t[1])))))r.style.removeProperty(k);
  const TH=THEMES[THMAP(u.th)];for(const[k,v]of Object.entries(TH[1]))r.style.setProperty(k,v);r.classList.toggle('dark',!!TH[2]);r.style.colorScheme=TH[2]?'dark':'light';
  const f=FONTS.alx;if(!fontsLoaded.alx){const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family='+f[1]+'&display=swap';document.head.appendChild(l);fontsLoaded.alx=1}
  let st=$('#uiFont');if(!st){st=document.createElement('style');st.id='uiFont';document.head.appendChild(st)}
  st.textContent=`body,button,input,select,textarea{font-family:Alx,"Alexandria",system-ui,sans-serif}`;
  document.body.style.zoom=(SIZES[u.sz]||SIZES.md)[1];
  const m=document.querySelector('meta[name=theme-color]');if(m)m.content=getComputedStyle(r).getPropertyValue('--bg1').trim()||'#212121';
  numWatch();if(u.num==='ar'||document.body.dataset.wasAr){convAll(document.body);document.body.dataset.wasAr=u.num==='ar'?1:''}}
/* الأرقام: ١٢٣ أو 123 بكل التطبيق */
const AD='٠١٢٣٤٥٦٧٨٩';
function convNode(n){const t=n.data;if(!t)return;const o=UI().num==='ar'?t.replace(/[0-9]/g,d=>AD[d]):t.replace(/[٠-٩]/g,d=>AD.indexOf(d));if(o!==t)n.data=o}
function convAll(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;return p&&p.closest('script,style,[data-nonum]')?2:1}});let n;while(n=w.nextNode())convNode(n)}
let NUMMO=null;function numWatch(){const on=UI().num==='ar';if(on&&!NUMMO){NUMMO=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData'){const p=m.target.parentElement;if(p&&!p.closest('[data-nonum],script,style'))convNode(m.target)}else for(const a of m.addedNodes){if(a.nodeType===3){const p=a.parentElement;if(p&&!p.closest('[data-nonum],script,style'))convNode(a)}else if(a.nodeType===1)convAll(a)}}});NUMMO.observe(document.body,{subtree:true,childList:true,characterData:true})}else if(!on&&NUMMO){NUMMO.disconnect();NUMMO=null}}
function uiPicker(){const u=UI();
  return`<div class="uip"><div class="row"><label>المظهر</label><div class="seg">${[['dark','داكن'],['light','فاتح'],['auto','تلقائي']].map(o=>`<button data-th="${o[0]}" class="${(u.th==='auto'?'auto':THMAP(u.th))===o[0]?'on':''}">${o[1]}</button>`).join('')}</div></div>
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
const EDGE_MOT=['خطوة صغيرة اليوم أفضل من خطة كبيرة غداً','لا يلزم أن تكون مثالياً، المهم أن تعود','كوب ماء الآن؟','قم وامشِ دقيقتين ثم عُد','الجوال ينتظر، أما هدفك فلا ينتظر','سلسلتك تكبر واصل','ركّز 25 دقيقة فقط، ثم استرح','ما تفعله كل يوم أهم مما تفعله مرة واحدة','نومك المبكر = يوم أقوى غداً','ابدأ بأصغر خطوة من المهمة'];
function nextPrayerLine(){try{const P=prayers(new Date()),k=ksa(),n=k.h*60+k.mi;for(const p of PK)if(P[p]>n){const d=P[p]-n;return`${PN[p]} بعد ${d>=60?Math.floor(d/60)+' س ':''}${d%60} د`}}catch(e){}return null}
let edgeI=0,edgeT=0,edgeLast=0;
let EDGE_K='sparkles';function edgeMsg(){edgeI++;const np=nextPrayerLine();if(edgeI%3===0&&np){EDGE_K='mosque';return np}EDGE_K=edgeI%3===1?'beads':'sparkles';return edgeI%3===1?''+EDGE_DHIKR[Math.floor(Math.random()*EDGE_DHIKR.length)]:''+EDGE_MOT[Math.floor(Math.random()*EDGE_MOT.length)]}
function edgeTick(now){let el=$('#edge');if(!el){el=document.createElement('div');el.id='edge';el.setAttribute('role','status');el.innerHTML='<span></span>';document.body.appendChild(el);
  el.onclick=()=>el.classList.remove('on')}
  if(!UI().edge||document.hidden||SH){el.classList.remove('on');return}
  const m=edgeMsg();el.querySelector('span').innerHTML=I(EDGE_K)+'<em>'+esc(m)+'</em>';el.classList.add('on');clearTimeout(edgeT);edgeT=setTimeout(()=>el.classList.remove('on'),7000)}
setTimeout(()=>edgeTick(),20000);setInterval(()=>edgeTick(),600000);
setInterval(()=>{if(UI().edgeN&&document.hidden&&Date.now()-edgeLast>2*3600e3&&typeof sysNotify==='function'){edgeLast=Date.now();try{if('Notification' in window&&Notification.permission==='granted')new Notification('زوّادة',{body:edgeMsg(),icon:'icons/icon-192.png',silent:true})}catch(e){}}},60000);

/* ---------- وين تحفظ نسختك ---------- */
const DESTS=[['drive','Google Drive','<i class="ii ii-cloud"></i>'],['wa','واتساب','<i class="ii ii-chat"></i>'],['tg','تيليجرام','<i class="ii ii-send"></i>'],['dl','على الجهاز','<i class="ii ii-phone"></i>'],['icloud','iCloud Drive','<i class="ii ii-cloud"></i>'],['onedrive','OneDrive','<i class="ii ii-cloud"></i>'],['dropbox','Dropbox','<i class="ii ii-archive"></i>'],['gmail','Gmail (بريدك)','<i class="ii ii-mail"></i>'],['dir','مجلد في الكمبيوتر','<i class="ii ii-folder"></i>'],['outlook','Outlook','<i class="ii ii-mail"></i>'],['signal','Signal','<i class="ii ii-chat"></i>'],['discord','Discord','<i class="ii ii-chat"></i>'],['mega','MEGA','<i class="ii ii-badge"></i>'],['box','Box','<i class="ii ii-archive"></i>'],['samsung','Samsung Cloud','<i class="ii ii-cloud"></i>'],['copy','نسخ كنص','<i class="ii ii-copy"></i>']];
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
const FB_CATS=[['bug','<i class="ii ii-bug"></i>','مشكلة أو خطأ'],['idea','<i class="ii ii-bulb"></i>','اقتراح'],['q','<i class="ii ii-help"></i>','سؤال'],['thx','<i class="ii ii-heart"></i>','شكر']];
const FB_AREAS=['الصلاة والأذكار','الرياضة','الأكل','السجل','الحفظ والنسخ','المظهر','أخرى'];
const FB_MAX=400,FB_PH=2,FB_WEEK=2,FB_H=[8,23];
let FBD={c:'',a:'',t:'',ph:[]};
function fbLog(){return ls.get('yawmi:fb',[]).filter(t=>Date.now()-t<7*864e5)}
function fbBlock(){const k=ksa();if(k.h<FB_H[0]||k.h>=FB_H[1])return`تُستقبل الرسائل من ${FB_H[0]} صباحاً حتى ${FB_H[1]-12} مساءً (بتوقيت السعودية). عُد لاحقاً`;
  const l=fbLog();if(l.length>=FB_WEEK){const d=Math.ceil((Math.min(...l)+7*864e5-Date.now())/864e5);return`أرسلت رسالتين هذا الأسبوع، شكراً لك يمكنك الإرسال مجدداً بعد ${d} ${d===1?'يوم':'أيام'}.`}
  if(l.length&&Date.now()-Math.max(...l)<3600e3)return'انتظر ساعة بين كل رسالة وأخرى';return''}
function drawFb(B){$('#shT').textContent='أرسل لنا ملاحظتك';const bl=fbBlock();
  if(bl){B.innerHTML=`<div class="onbh"><div style="font-size:48px"><i class="ii ii-timer"></i></div><p>${bl}</p></div>`;return}
  B.innerHTML=`<p class="note" style="margin-top:0">واجهتك مشكلة أو لديك فكرة؟ اختر، وستجهّز زوّادة الرسالة لك. (${FB_WEEK} رسائل أسبوعياً كحد أقصى)</p>
  <h4 style="margin:8px 0 6px">نوع الرسالة</h4><div class="dests" style="grid-template-columns:repeat(4,1fr)">${FB_CATS.map(c=>`<button data-fbc="${c[0]}"${FBD.c===c[0]?' class="on"':''}><i>${c[1]}</i>${c[2]}</button>`).join('')}</div>
  <h4 style="margin:12px 0 6px">أين؟</h4><div class="chips">${FB_AREAS.map((a,i)=>`<button class="pill sm${FBD.a===a?' pri':''}" data-fba="${i}">${a}</button>`).join('')}</div>
  <h4 style="margin:12px 0 6px">أخبرنا باختصار <small class="note" id="fbN">${FBD.t.length}/${FB_MAX}</small></h4><textarea id="fbT" maxlength="${FB_MAX}" placeholder="ماذا حدث بالضبط؟ أو ما فكرتك؟">${esc(FBD.t)}</textarea>
  <div class="row"><span>صور (حتى ${FB_PH})${FBD.ph.length?' · '+FBD.ph.length+' ✓':''}</span><label class="pill sm" style="cursor:pointer">${FBD.ph.length?'تغيير':'أضف صورة'}<input type="file" id="fbP" accept="image/*" multiple class="hide"></label></div>
  ${FBD.ph.length?`<div class="chips">${FBD.ph.map(f=>`<img src="${URL.createObjectURL(f)}" style="width:64px;height:64px;object-fit:cover;border-radius:12px">`).join('')}</div>`:''}
  <button class="pill pri big" id="fbGo" style="width:100%;margin-top:12px">جهّز الرسالة</button>
  <p class="note">سيُفتح تطبيق البريد والرسالة جاهزة، فقط اضغط «إرسال». نضيف معلومات جهازك ونسخة زوّادة تلقائياً لنتمكن من إصلاح المشكلة، ولا نرسل أي شيء من بياناتك.</p>`}
function fbBody(){const c=FB_CATS.find(x=>x[0]===FBD.c);return{sub:`[زوّادة ${VERSION}] ${c[2]} · ${FBD.a||'عام'}`,
  body:`نوع الرسالة: ${c[2]}\nالقسم: ${FBD.a||'عام'}\n\n${FBD.t.trim()||'(دون تفاصيل)'}\n\n———\nنسخة زوّادة: ${VERSION}\nالجهاز: ${navigator.userAgent.slice(0,140)}\nالشاشة: ${screen.width}×${screen.height}\nتطبيق مثبّت: ${STANDALONE&&matchMedia('(display-mode: standalone)').matches?'نعم':'لا'}`}}
async function fbSend(){if(!FBD.c){toast('اختر نوع الرسالة');return}if(FBD.c!=='thx'&&FBD.t.trim().length<10){toast('أخبرنا بتفاصيل أكثر (10 أحرف على الأقل)');return}
  const b=fbBody(),to=FB_TO(),done=()=>{const l=fbLog();l.push(Date.now());ls.set('yawmi:fb',l);FBD={c:'',a:'',t:'',ph:[]};closeSheet();celebrate('شكراً لك رسالتك تصنع فرقاً')};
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
  ${row('<i class="ii ii-bell"></i>','الإشعارات','تنبيهات الصلاة، والمنبّهات، والتذكيرات',s.notif==='granted',s.notif==='no'?'<small>غير مدعومة</small>':s.notif==='denied'?'<small>مغلقة من إعدادات الجهاز</small>':'<button class="pill sm pri" id="pmN">تفعيل</button>')}
  ${row('<i class="ii ii-pin"></i>','الموقع','لأوقات الصلاة الدقيقة',s.geo==='granted'||!!(G.loc&&G.loc.lat!=null),'<button class="pill sm pri" id="oGeo">تفعيل</button>')}
  ${row('<i class="ii ii-save"></i>','الحفظ الدائم','يمنع الجهاز من حذف بياناتك عند امتلاء الذاكرة'+(s.used!=null?` · المستخدم ${mb(s.used)}`:''),s.persist===true,s.persist===null?'<small>غير مدعوم</small>':'<button class="pill sm pri" id="pmS">تفعيل</button>')}
  ${row('<i class="ii ii-camera"></i>','الكاميرا','لتصوير وجباتك. تُطلب تلقائياً عند أول تصوير',false,'<small>عند الاستخدام</small>')}
  ${row('<i class="ii ii-sun"></i>','إبقاء الشاشة مضاءة','لا تنطفئ الشاشة أثناء التمرين المباشر','wakeLock' in navigator&&UI().wake!==false,'wakeLock' in navigator?'<button class="pill sm" id="pmW">تفعيل</button>':'<small>غير مدعوم</small>')}
  ${row('<i class="ii ii-badge"></i>','عدّاد على الأيقونة','عدد الصلوات المتبقية اليوم على أيقونة زوّادة',!!(navigator.setAppBadge&&UI().badge),navigator.setAppBadge?'<button class="pill sm" id="pmB">تفعيل</button>':'<small>بعد التثبيت</small>')}
  ${row('<i class="ii ii-vib"></i>','الاهتزاز','اهتزاز خفيف مع الأزرار والمؤقت','vibrate' in navigator,'<small>غير مدعوم</small>')}
  ${CANDIR?row('<i class="ii ii-folder"></i>','مجلد الحفظ في الكمبيوتر','نسخة تلقائية يومياً في المجلد الذي تختاره',!!G.dirName,'<button class="pill sm" id="pickDir">اختيار</button>'):''}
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
{const go0=go;go=function(v){const cur0=(document.querySelector('.view.on')||{}).id;if(!RM&&matchMedia('(pointer:fine)').matches&&document.startViewTransition&&cur0!=='v-'+v){if(window.__vt){go0(v);return}try{const t=document.startViewTransition(()=>go0(v));window.__vt=t;const z=()=>{window.__vt=null};t.ready.catch(()=>{});t.finished.then(z,z)}catch(_){go0(v)}}else go0(v)}}
/* ظهور البطاقات والقوائم الطويلة لما توصلها بالسكرول */
const rio=new IntersectionObserver(es=>{for(const e of es)if(e.isIntersecting){e.target.classList.add('in');rio.unobserve(e.target)}},{rootMargin:'0px 0px -8% 0px'});
function markRv(root){if(RM)return;(root||document).querySelectorAll('.gs,.lst>li,.wk,.lk,.ex,.tl li,.ach').forEach(el=>{if(el.dataset.rv)return;el.dataset.rv=1;const r=el.getBoundingClientRect();if(r.top<innerHeight)return;el.classList.add('rv');rio.observe(el)})}

