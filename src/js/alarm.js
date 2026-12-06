/* ===== منظومة التنبيهات بالصوت: الأذان، «اقتربت الصلاة»، الإقامة، تكبيرات العيد، الأذكار، الورد، ومنبّهاتك.
   جدول واحد (alList) بيتحسب هون وبيروح لكل منصة:
   المتصفح ← مؤقّت داخل الصفحة · أندرويد ← منبّه النظام وخدمة صوت أصلية (ZwAlarm) · الكمبيوتر ← العملية الرئيسية بالخلفية.
   الإيقاف: زر «أوقف»، قلب الجوال على وجهه، أو زر الصوت. كل نوع إله صوت مختلف (sounds/). ===== */
{const n0=NT;NT=function(){const n=n0(),D={as:'adhan',iq:false,tk:true,flip:true,cs:{}};for(const k in D)if(n[k]===undefined)n[k]=D[k];
  if(!n.iqm)n.iqm={fajr:20,dhuhr:15,asr:15,maghrib:10,isha:15};return n}}
const AL_TKB='الله أكبر الله أكبر، لا إله إلا الله، والله أكبر الله أكبر، ولله الحمد';
const AL_K={adhan:['mosque','الأذان'],pre:['clock','اقتربت الصلاة'],iqama:['mosque','الإقامة'],takbir:['moon','تكبيرات العيد'],adhkar:['beads','الأذكار'],wird:['quran','الورد'],rem:['alarm','منبّه'],renew:['bell','زوّادة'],test:['bell','تجربة']};
/* الأصوات: الأذان تسجيل حقيقي (CC0)، والباقي نغمات مولّدة (src/tones.py) — كل تذكير بصوت مختلف */
const AL_TONES=[['pre','قبل الصلاة','نغمتين صاعدتين: استعد'],['iqama','الإقامة','ثلاث ضربات جرس'],['adhkar','الأذكار','رنين ريح ناعم'],['wird','الورد','نقرات وتر هادئة'],['rem','منبّهاتك','ماريمبا واضحة'],['eid','تكبيرات العيد','لحن جرس فرحان']];
const AL_AS=[['adhan','كامل'],['short','مختصر'],['bell','جرس'],['silent','صامت']];
const AL_CS=[['adhan','الأذان'],['fajr','أذان الفجر'],['takbir','تكبيرات العيد']];

const alNative=()=>{try{if(NAT==='desktop')return !!(window.zwNative&&window.zwNative.alarms);if(NAT==='android')return !!(window.Capacitor&&Capacitor.isPluginAvailable&&Capacitor.isPluginAvailable('ZwAlarm'))}catch(_){}return false};
const alPad=n=>String(n).padStart(2,'0');
const alDk=d=>d.getFullYear()+alPad(d.getMonth()+1)+alPad(d.getDate());
/* وقت بتوقيت المدينة ← لحظة حقيقية (حتى لو توقيت الجهاز مختلف) */
const alAt=(d,m)=>+new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),0,m)-(TZN?tzOff(TZN,d):TZ)*36e5);
function alEidOf(h){return h.m===10&&h.d===1?'الفطر':h.m===12&&h.d===10?'الأضحى':''}

/* الجدول: كل التنبيهات لعدد أيام قدام، مرتبة بالوقت */
function alList(days,withRenew){days=days||2;const n=NT(),cs=n.cs||{},out=[],now=Date.now(),mute=G.snd===false;
  const add=(id,at,k,s,t,b,max)=>{if(at>now-18e4&&isFinite(at))out.push({id,at,k,s:mute?'':s,t,b:b||'',max:max||0})};
  const adS=p=>n.as==='silent'?'':n.as==='bell'?'bell':p==='fajr'&&cs.fajr?'c:fajr':cs.adhan?'c:adhan':'adhan';
  for(let i=0;i<days;i++){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+i);let P2;try{P2=prayers(d)}catch(_){continue}
    const dk=alDk(d),fri=d.getDay()===5;
    for(const p of PK){if(!n.pk.includes(p))continue;const nm=p==='dhuhr'&&fri?'الجمعة':PN[p];
      if(n.adhan)add('a'+dk+p,alAt(d,P2[p]),'adhan',adS(p),'حان وقت صلاة '+nm,p==='fajr'?'الصلاة خير من النوم.':'قم فتوضأ وصلِّ، وكل شيء آخر ينتظر.',n.as==='short'?31:0);
      if(G.preP)add('p'+dk+p,alAt(d,P2[p]-G.preP),'pre','pre',nm+' بعد '+G.preP+' دقيقة','اترك ما بيدك واستعد.');
      if(n.iq&&!(fri&&p==='dhuhr')){const m=+(n.iqm||{})[p]||15;add('q'+dk+p,alAt(d,P2[p]+m),'iqama','iqama','إقامة صلاة '+nm,'قد قامت الصلاة، الحق الجماعة.')}}
    if(n.tk){const e0=alEidOf(hijriDM(d)),e1=alEidOf(hijriDM(new Date(+d+864e5))),tk=cs.takbir?'c:takbir':'eid';
      if(e1)add('te'+dk,alAt(d,P2.maghrib+12),'takbir',tk,'ليلة عيد '+e1+' · كبّر',AL_TKB);
      if(e0)add('tm'+dk,alAt(d,P2.sunrise-35),'takbir',tk,'عيد '+e0+' مبارك · كبّر',AL_TKB)}
    if(n.adhM)add('m'+dk,alAt(d,P2.fajr+30),'adhkar','adhkar','أذكار الصباح','دقيقتين تحصّن فيهن يومك.');
    if(n.adhE)add('e'+dk,alAt(d,P2.asr+30),'adhkar','adhkar','أذكار المساء','خذ نفَس واقرأ أذكار المساء.');
    if(n.wird!=null&&!(i===0&&S.c&&S.c.pages))add('w'+dk,alAt(d,n.wird),'wird','wird','وردك من القرآن','ولو صفحة، المهم ما ينقطع.');
    for(const r of reminders()){if(!r.on||!(r.days||[]).includes(d.getDay()))continue;add('r'+dk+r.id,alAt(d,r.t),'rem','rem',r.n,r.note||'منبّه من زوّادة')}
    if(withRenew&&i===days-1)add('n'+dk,alAt(d,12*60),'renew','','افتح زوّادة لحظة','حتى نجدّد مواعيد الأذان للأيام الجاية.')}
  return out.sort((a,b)=>a.at-b.at)}
const alCache={t:0,l:null};
const alNow=()=>{if(!alCache.l||Date.now()-alCache.t>6e4){alCache.l=alList(2);alCache.t=Date.now()}return alCache.l};

/* ---------- الأصوات الخاصة (ملفات المستخدم) بـ IndexedDB، ونسخة عند التطبيق الأصلي ---------- */
let alDBp=null;
const alDB=()=>alDBp||(alDBp=new Promise((ok,no)=>{try{const r=indexedDB.open('zw-snd',1);r.onupgradeneeded=()=>r.result.createObjectStore('s');r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)}catch(e){no(e)}}));
async function alPut(k,v){const db=await alDB();return new Promise((ok,no)=>{const tx=db.transaction('s','readwrite'),st=tx.objectStore('s');v==null?st.delete(k):st.put(v,k);tx.oncomplete=()=>ok();tx.onerror=()=>no(tx.error)})}
async function alGet(k){try{const db=await alDB();return await new Promise(ok=>{const r=db.transaction('s').objectStore('s').get(k);r.onsuccess=()=>ok(r.result||null);r.onerror=()=>ok(null)})}catch(_){return null}}
const alUrls={};
async function alSrc(s){if(!s)return '';if(s.startsWith('c:')){const k=s.slice(2);if(alUrls[k])return alUrls[k];const b=await alGet(k);if(!b)return 'sounds/'+(k==='takbir'?'eid':'adhan')+'.mp3';return alUrls[k]=URL.createObjectURL(b)}return 'sounds/'+s+'.mp3'}

/* ---------- التشغيل داخل الصفحة (المتصفح، والمعاينة بكل المنصات) ---------- */
const AL={fired:null,a:null,e:null,mt:0,fl:null};
function alFired(){if(!AL.fired){let a=[];try{a=JSON.parse(localStorage.getItem('zw-alf')||'[]')}catch(_){}AL.fired=new Set(a)}return AL.fired}
function alMark(id){const s=alFired();s.add(id);try{localStorage.setItem('zw-alf',JSON.stringify([...s].slice(-200)))}catch(_){}}
async function alPlay(s,max){alStop(true);const src=await alSrc(s);if(!src)return false;const a=new Audio(src);AL.a=a;a.preload='auto';
  a.onended=()=>{if(AL.a===a)alStop()};
  try{await a.play()}catch(_){if(AL.a===a)AL.a=null;return false}
  if(max){clearTimeout(AL.mt);AL.mt=setTimeout(()=>{if(AL.a===a)alStop()},max*1e3)}
  alFlip(true);alDraw();return true}
/* إيقاف ناعم: الصوت بيخفت بربع ثانية بدل ما ينقطع */
function alStop(quick){const a=AL.a;AL.a=null;clearTimeout(AL.mt);alFlip(false);if(a){if(quick){a.pause()}else{const v0=a.volume;let k=0;const f=setInterval(()=>{k++;a.volume=Math.max(0,v0*(1-k/6));if(k>=6){clearInterval(f);a.pause()}},40)}}
  if(NAT==='android'){try{CP('ZwAlarm').stop().catch(()=>{})}catch(_){}}alDraw()}
/* قلب الجوال على وجهه = إيقاف (لازم يكون مرفوع أول، حتى ما يوقف لو كان أصلاً مقلوب على الطاولة) */
function alFlip(on){if(!on){if(AL.fl){removeEventListener('devicemotion',AL.fl);AL.fl=null}return}if(AL.fl||!NT().flip||!('DeviceMotionEvent' in window))return;
  const ios=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);let armed=false,since=0;
  AL.fl=ev=>{const g=ev.accelerationIncludingGravity;if(!g||g.z==null)return;const z=ios?-g.z:g.z;if(z>-3)armed=true;
    if(armed&&z<-8){if(!since)since=performance.now();else if(performance.now()-since>450){alStop();toast('وقّفنا الصوت')}}else since=0};
  addEventListener('devicemotion',AL.fl)}
function alClock(at){try{const m=Math.round((at-alAt(new Date(at),0))/6e4);return fmt(((m%1440)+1440)%1440)}catch(_){return ''}}
/* بطاقة التنبيه: فوق الصفحة، بزر إيقاف واضح */
function alDraw(){const e=AL.e;let el=$('#zwal');if(!e){if(el)el.classList.remove('on');return}
  if(!el){el=document.createElement('div');el.id='zwal';el.setAttribute('role','alertdialog');el.setAttribute('aria-live','assertive');el.setAttribute('aria-labelledby','zwalT');document.body.appendChild(el)}
  const [ic,lab]=AL_K[e.k]||AL_K.rem,pl=!!AL.a,touch=matchMedia('(pointer:coarse)').matches;
  el.className='zwal on k-'+e.k+(pl?' pl':'');
  el.innerHTML=`<span class="zwal-ic">${I(ic)}</span><div class="zwal-tx"><small>${esc(lab)}${e.at?' · '+esc(alClock(e.at)):''}</small><b id="zwalT">${esc(e.t)}</b>${e.b?`<span>${esc(e.b)}</span>`:''}</div>
   <div class="zwal-bt">${pl?`<button type="button" class="pill sm pri" data-zwal="stop"><i class="zwal-eq" aria-hidden="true"><i></i><i></i><i></i></i>أوقف الصوت</button>`:''}<button type="button" class="pill sm" data-zwal="x">${pl?'سكّر':'تمام'}</button></div>
   ${pl&&touch&&NT().flip?'<p class="zwal-h">أو اقلب الجوال على وجهه</p>':''}`}
function alFire(e){AL.e=e;alDraw();try{sysNotify(e.t+(e.b?' · '+e.b:''))}catch(_){}
  try{if(navigator.vibrate&&(!navigator.userActivation||navigator.userActivation.hasBeenActive))navigator.vibrate(e.k==='adhan'||e.k==='takbir'?[400,160,400,160,400]:[200,100,200])}catch(_){}
  if(e.s)alPlay(e.s,e.max).then(ok=>{if(!ok)try{chime(e.k==='pre'?'pre':'')}catch(_){}})}
function alTick(){if(alNative()||typeof VK==='undefined')return;const now=Date.now(),tk=todayKey();
  /* التنبيهات القديمة صارت هون: منعلّمها كأنها انبعتت حتى ما يتكرر التنبيه */
  ['ntam','ntpm','ntwd'].forEach(k=>ALERTED.add(k+tk));
  for(const e of alNow())if(now>=e.at&&now<e.at+18e4&&e.k!=='renew'&&!alFired().has(e.id)){alMark(e.id);alFire(e)}}
prayerAlert=function(){};checkReminders=function(){};
setInterval(alTick,5000);setTimeout(alTick,1500);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){alCache.l=null;alTick()}});
document.addEventListener('click',e=>{const b=e.target.closest('[data-zwal]');if(!b)return;e.stopPropagation();
  if(b.dataset.zwal==='stop')alStop();else{alStop();AL.e=null;alDraw()}},true);
document.addEventListener('keydown',e=>{if(AL.e&&e.key==='Escape'){alStop();AL.e=null;alDraw()}});

/* ---------- المزامنة مع التطبيقات الأصلية ---------- */
let alSyncT=0;
async function alSync(){if(!alNative())return;const list=alList(7,NAT==='android').map(e=>Object.assign(e,{tm:alClock(e.at)}));
  try{if(NAT==='desktop'){const days=[];for(let i=0;i<7;i++){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+i);const P2=prayers(d);
        days.push({k:alDk(d),list:PK.map(p=>({n:PN[p],t:fmt(P2[p]),at:alAt(d,P2[p])}))})}
      let hijri='';try{hijri=zwDF('ar-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long'}).format(new Date())}catch(_){}
      await window.zwNative.alarms({list,days,hijri,dark:document.documentElement.classList.contains('dark')})}
    else{const Z=CP('ZwAlarm'),LN=CP('LocalNotifications');
      if(LN){const pr=await LN.checkPermissions();if(pr.display!=='granted')await LN.requestPermissions();
        /* تنبيهات النسخ القديمة (بدون صوت أذان) منلغيها حتى ما يتكرر */
        const pend=await LN.getPending();if(pend.notifications&&pend.notifications.length)await LN.cancel({notifications:pend.notifications.map(n=>({id:n.id}))})}
      const r=await Z.schedule({list});alSync.st=r||null;
      if(r&&r.exact===false&&!UI().exAsk2){UI().exAsk2=1;saveG();try{await Z.openExact()}catch(_){}}}}catch(_){}}
const alSoon=()=>{alCache.l=null;clearTimeout(alSyncT);alSyncT=setTimeout(alSync,1200)};
{const s=saveG;saveG=function(...a){const r=s.apply(this,a);alSoon();return r}}
if(alNative()){setTimeout(alSync,3000);setInterval(alSync,6*36e5);document.addEventListener('visibilitychange',()=>{if(!document.hidden)alSoon()})}
if(NAT==='android')window.zwAlarmStop=()=>{AL.e=null;alDraw()};

/* ---------- الإعدادات: جوّا «الإشعارات والتنبيهات» ---------- */
function alNextEid(){const n0=new Date();n0.setHours(12,0,0,0);for(let i=0;i<400;i++){const d=new Date(+n0+i*864e5),e=alEidOf(hijriDM(d));if(e)return 'عيد '+e+' · '+d.getDate()+' '+zwDF('ar-u-nu-latn',{month:'long'}).format(d)}return ''}
function alPrayRows(n,pk){const cs=n.cs||{},pv=k=>`<button type="button" class="alpv" data-alpv="${k}" aria-label="اسمع الصوت">${I('play')}</button>`,eid=alNextEid();
  /* كل صف: نص يمين ومفتاح يسار وبس. الاختيارات (نوع الصوت، الدقايق، الصلوات) بسطر كامل تحت عنوانها */
  return `<div class="ntit"><div><b>تنبيه عند الأذان</b><small>${n.as==='silent'?'إشعار بلا صوت':'بصوت الأذان'+(alNative()?'، حتى لو زوّادة مسكّرة':'')}</small></div>${ntT(n.adhan,'data-nt="adhan"','تنبيه عند الأذان')}</div>
  ${pk}
  ${n.adhan?`<div class="ntit alas"><div><b>صوت الأذان</b><small>${cs.adhan?'تسجيلك: '+esc(cs.adhan):'أذان المسجد الحرام، تسجيل حقيقي'}</small></div><span class="alrow"><span class="seg ntseg">${AL_AS.map(([k,l])=>`<button type="button" data-alas="${k}" class="${n.as===k?'on':''}">${l}</button>`).join('')}</span>${n.as!=='silent'?pv(n.as==='bell'?'bell':cs.adhan?'c:adhan':'adhan'):''}</span></div>`:''}
  <div class="ntit alas"><div><b>تنبيه قبل الصلاة</b><small>ضربة وحدة واضحة قبل الأذان</small></div><span class="alrow"><span class="seg ntseg">${[0,5,10,15,20].map(v=>`<button type="button" data-ntpre="${v}" class="${(G.preP||0)===v?'on':''}">${v?v+' د':'لا'}</button>`).join('')}</span>${G.preP?pv('pre'):''}</span></div>
  <div class="ntit"><div><b>الإقامة</b><small>ضربتين واضحتين بعد الأذان بدقايق تحددها لكل صلاة</small></div>${ntT(n.iq,'data-nt="iq"','الإقامة')}</div>
  ${n.iq?`<div class="alsub"><p class="alsh">كم دقيقة بعد الأذان؟<small>اضغط لتغيّر</small></p><div class="alg5">${PK.map(p=>`<button type="button" class="alc" data-aliq="${p}"><b>${PN[p]}</b><small>${(n.iqm||{})[p]||15} د</small></button>`).join('')}</div></div>`:''}
  <div class="ntit"><div><b>تكبيرات العيد</b><small>ليلة العيد بعد المغرب، وصباحه قبل الصلاة</small>${eid?`<small>الجاي: ${esc(eid)}</small>`:''}</div>${ntT(n.tk,'data-nt="tk"','تكبيرات العيد')}</div>
  <div class="ntit"><div><b>إيقاف الصوت بحركة</b><small>${NAT==='android'?'اقلب الجوال على وجهه، أو اضغط زر الصوت':NAT==='desktop'?'زر الصوت أو زر التشغيل بالكيبورد، أو «أوقف» بالنافذة':'اقلب الجوال على وجهه، أو «أوقف» بالبطاقة'}</small></div>${ntT(n.flip,'data-nt="flip"','الإيقاف بالحركة')}</div>`}
function alMoreRows(n){const cs=n.cs||{},nx=alList(2).filter(e=>e.at>Date.now()&&e.k!=='renew').slice(0,4);
  return `<h4 class="nth">${I('headphones')} صوت كل تذكير</h4><div class="altones">${AL_TONES.map(([k,l,d])=>`<button type="button" class="altone" data-alpv="${k}"><span><b>${l}</b><small>${d}</small></span>${I('play')}</button>`).join('')}</div>
  <h4 class="nth">${I('upload')} أصواتك</h4><p class="ntpkh">اختر تسجيل من جهازك بدل الصوت الافتراضي (حتى 12 ميغا).</p>
  <div class="alcs">${AL_CS.map(([k,l])=>`<div class="ntit"><div><b>${l}</b><small>${cs[k]?esc(cs[k]):k==='takbir'?'الافتراضي: نغمة مع نص التكبير':k==='fajr'?'الافتراضي: نفس صوت الأذان':'الافتراضي: الأذان المرفق'}</small></div><span class="alrow"><label class="pill sm">${cs[k]?'غيّر':'اختر ملف'}<input type="file" accept="audio/*" data-alfile="${k}" hidden></label>${cs[k]?`<button type="button" class="pill sm" data-alreset="${k}">الافتراضي</button>`:''}</span></div>`).join('')}</div>
  ${nx.length?`<h4 class="nth">${I('clock')} الجاي</h4><ul class="alnx">${nx.map(e=>`<li><span>${I((AL_K[e.k]||AL_K.rem)[0])}${esc(e.t)}</span><b>${esc(alClock(e.at))}</b></li>`).join('')}</ul>`:''}
  ${NAT==='desktop'?`<div class="ntit"><div><b>شغّل زوّادة مع الجهاز</b><small>بالخلفية وبأقل موارد، حتى يوصلك الأذان والتذكير بالصوت</small></div><span id="alAuto">${ntT(false,'data-alauto','التشغيل مع الجهاز')}</span></div>`:''}
  ${NAT==='android'?`<div class="ntit"><div><b>دقة المواعيد</b><small id="alSt">منفحص…</small></div><button type="button" class="pill sm" data-albat>البطارية</button></div>`:''}`}
/* الملاحظة السفلية حسب المنصة */
function alNote(){return NAT==='android'?'التنبيهات مجدولة بمنبّه النظام لأسبوع قدام، وبتشتغل والتطبيق مسكّر. الصوت على مسار المنبّه وبيحترم الوضع الصامت والهزّاز.'
  :NAT==='desktop'?'زوّادة بتضل بأيقونة جنب الساعة وبتنبّهك بنافذة صغيرة مع الصوت، حتى لو سكّرت النافذة.'
  :'بالمتصفح، الصوت بيشتغل بس وزوّادة مفتوحة (ولو بتبويب بالخلفية) وبعد ما تلمسها مرة. للأذان والتطبيق مسكّر نزّل تطبيق أندرويد أو الكمبيوتر من «حمّل زوّادة».'}
async function alAfterDraw(){if(SH!=='notif')return;
  if(NAT==='desktop'){try{const on=await window.zwNative.autostart();const el=$('#alAuto');if(el)el.innerHTML=ntT(on,'data-alauto','التشغيل مع الجهاز')}catch(_){}}
  if(NAT==='android'){try{const r=await CP('ZwAlarm').status(),el=$('#alSt');if(el)el.textContent=(r.exact?'دقيقة بالثانية':'المنبّه الدقيق مو مسموح، اضغط لتسمح')+' · '+(r.battery?'البطارية ما بتوقفها':'وفّر البطارية ممكن يأخرها')+(r.count?' · '+r.count+' تنبيه مجدول':'');if(el&&!r.exact){el.style.cursor='pointer';el.onclick=()=>CP('ZwAlarm').openExact()}}catch(_){}}}
async function alPreview(s,btn){if(AL.a&&AL.pv===s){alStop();AL.pv=null;return}const ok=await alPlay(s,s==='adhan'||s.startsWith('c:')?12:0);AL.pv=ok?s:null;if(!ok)toast('ما قدرنا نشغّل الصوت');
  document.querySelectorAll('[data-alpv]').forEach(b=>b.classList.toggle('on',ok&&b.dataset.alpv===s))}
const alB64=buf=>{let s='';const u=new Uint8Array(buf);for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode.apply(null,u.subarray(i,i+32768));return btoa(s)};
async function alSetFile(k,f){const n=NT();
  if(f){if(f.size>12e6){toast('الملف أكبر من 12 ميغا');return}const buf=await f.arrayBuffer(),ext=(/\.(\w{2,4})$/.exec(f.name)||[,'mp3'])[1].toLowerCase();
    await alPut(k,new Blob([buf],{type:f.type||'audio/mpeg'}));
    try{if(NAT==='desktop'&&window.zwNative.sound)await window.zwNative.sound(k,buf,ext);else if(NAT==='android')await CP('ZwAlarm').setSound({name:k,b64:alB64(buf),ext})}catch(_){toast('ما قدرنا نحفظ الملف للتطبيق');return}
    n.cs[k]=f.name.slice(0,60);toast('تمام، صار هاد صوت '+(AL_CS.find(x=>x[0]===k)||[,''])[1])}
  else{await alPut(k,null);try{if(NAT==='desktop'&&window.zwNative.sound)await window.zwNative.sound(k,null,'');else if(NAT==='android')await CP('ZwAlarm').setSound({name:k})}catch(_){}delete n.cs[k]}
  if(alUrls[k]){URL.revokeObjectURL(alUrls[k]);delete alUrls[k]}saveG();drawSheet()}
document.addEventListener('click',async e=>{const t=e.target;if(SH!=='notif'||!t.closest('#shB'))return;const n=NT();
  const pv=t.closest('[data-alpv]');if(pv){e.stopPropagation();alPreview(pv.dataset.alpv,pv);return}
  const as=t.closest('[data-alas]');if(as){e.stopPropagation();n.as=as.dataset.alas;saveG();drawSheet();return}
  const iq=t.closest('[data-aliq]');if(iq){e.stopPropagation();const p=iq.dataset.aliq,L=[5,10,15,20,25,30],c=+(n.iqm[p]||15);n.iqm[p]=L[(L.indexOf(c)+1)%L.length];saveG();drawSheet();return}
  const rs=t.closest('[data-alreset]');if(rs){e.stopPropagation();alSetFile(rs.dataset.alreset,null);return}
  if(t.closest('[data-alauto]')){e.stopPropagation();try{const on=await window.zwNative.autostart();const r=await window.zwNative.autostart(!on);toast(r?'زوّادة بتشتغل مع الجهاز بالخلفية':'ما رح تشتغل مع الجهاز');alAfterDraw()}catch(_){}return}
  if(t.closest('[data-albat]')){e.stopPropagation();try{CP('ZwAlarm').openBattery()}catch(_){}return}},true);
document.addEventListener('change',e=>{const f=e.target.closest&&e.target.closest('[data-alfile]');if(!f||SH!=='notif')return;const x=f.files&&f.files[0];if(x)alSetFile(f.dataset.alfile,x)});
{const ds=drawSheet;drawSheet=function(){if(SH!=='notif'&&AL.pv){alStop();AL.pv=null}const r=ds();if(SH==='notif')alAfterDraw();return r}}
