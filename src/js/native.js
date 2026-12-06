/* ===== الجسر للتطبيقات الأصلية: حفظ بملف حقيقي، وإشعارات مجدولة تشتغل والتطبيق مسكّر ===== */
const REPO='AdnanNaous/zawwada',ZW_WEB='https://adnannaous.github.io/zawwada/',ZW_DL=f=>`https://github.com/${REPO}/releases/latest/download/${f}`;
const NAT=window.zwNative?'desktop':(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())?'android':null;
/* رقم الإصدار: البناء على GitHub بيحط الرقم مكان العلامة بنسخة أندرويد (بالويب بيضل 0) */
const ZW_RUN=+'__ZW_RUN__'||0;
const natSnap=()=>{try{return JSON.stringify(backupDoc())}catch(_){return null}};
let natLast='';
async function natSave(force){const s=natSnap();if(!s||(!force&&s===natLast))return;natLast=s;
  try{if(NAT==='desktop')await window.zwNative.save(s);else if(NAT==='android')await andSave(s)}catch(_){}}
/* أندرويد: مثل الكمبيوتر — كتابة لملف مؤقت ثم إعادة تسمية (ما بيخرب الملف لو انقطعت الكتابة)،
   ونسخة سابقة .bak، ونسخة لكل يوم بمجلد backups (آخر 14 يوم) */
const AF='zawwada-data.json';
async function andSave(s){const F=Capacitor.Plugins.Filesystem;if(!F)return;const D='DATA';
  await F.writeFile({path:AF+'.tmp',data:s,directory:D,encoding:'utf8'});
  try{await F.copy({from:AF,to:AF+'.bak',directory:D,toDirectory:D})}catch(_){}
  try{await F.deleteFile({path:AF,directory:D})}catch(_){}
  await F.rename({from:AF+'.tmp',to:AF,directory:D,toDirectory:D});
  const day=new Date().toISOString().slice(0,10),bf='backups/zawwada-'+day+'.json';
  try{await F.stat({path:bf,directory:D})}catch(_){try{await F.writeFile({path:bf,data:s,directory:D,encoding:'utf8',recursive:true});
    const L=(await F.readdir({path:'backups',directory:D})).files.map(f=>f.name||f).filter(n=>/^zawwada-\d{4}-\d\d-\d\d\.json$/.test(n)).sort();
    for(const n of L.slice(0,Math.max(0,L.length-14)))try{await F.deleteFile({path:'backups/'+n,directory:D})}catch(_){}}catch(_){}}}
async function natLoad(){try{if(NAT==='desktop')return await window.zwNative.load();if(NAT==='android'){const F=Capacitor.Plugins.Filesystem;if(F){
  for(const f of [AF,AF+'.bak',AF+'.tmp']){try{const r=await F.readFile({path:f,directory:'DATA',encoding:'utf8'});if(r&&r.data){JSON.parse(r.data);return r.data}}catch(_){}}}}}catch(_){}return null}
if(NAT){
  document.documentElement.classList.add('native','native-'+NAT);
  /* استرجاع تلقائي لو بيانات المتصفح انمسحت بس ملف التطبيق موجود */
  (async()=>{if(!G.onb){const tx=await natLoad();if(tx&&importBackup(tx,true)>=0){toast('رجّعنا بياناتك من ملف الجهاز');setTimeout(()=>location.reload(),600)}}})();
  setInterval(()=>natSave(false),45000);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){natSave(true);if(NAT==='android')natSchedule()}});
  addEventListener('pagehide',()=>natSave(true));
}
/* الكمبيوتر: إشعارات النظام حتى لو النافذة مخفية */
if(NAT==='desktop'){const sn=sysNotify;sysNotify=function(body){try{window.zwNative.notify('زوّادة',String(body||''));return}catch(_){}return sn(body)}}
/* أندرويد: جدولة تنبيهات الصلاة والأذكار والمنبّهات ليومين قدام، حتى لو التطبيق مسكّر */
async function natSchedule(){if(NAT!=='android')return;if(typeof alNative==='function'&&alNative()){alSoon();return}const LN=Capacitor.Plugins.LocalNotifications;if(!LN)return;
  try{const pr=await LN.checkPermissions();if(pr.display!=='granted'){const r=await LN.requestPermissions();if(r.display!=='granted')return}
    if(LN.checkExactNotificationSetting){const ex=await LN.checkExactNotificationSetting();if(ex&&ex.exact_alarm!=='granted'&&!UI().exAsk){UI().exAsk=1;saveG();try{await LN.changeExactNotificationSetting()}catch(_){}}}
    const pend=await LN.getPending();if(pend.notifications&&pend.notifications.length)await LN.cancel({notifications:pend.notifications.map(n=>({id:n.id}))});
    const n=NT(),out=[],now=Date.now();let id=1;
    /* الأوقات بتوقيت مدينتك، نحولها لوقت حقيقي (UTC) حتى لو توقيت الجوال مختلف */
    const at=(d,m)=>new Date(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate(),0,m)-(TZN?tzOff(TZN,d):TZ)*36e5);
    for(let k=0;k<5;k++){const d=new Date();d.setDate(d.getDate()+k);const P2=prayers(d);
      for(const p of PK){if(!n.pk.includes(p))continue;
        if(n.adhan){const t=at(d,P2[p]);if(+t>now)out.push({id:id++,title:'حان وقت صلاة '+PN[p],body:'قم فتوضأ وصلِّ، وكل شيء آخر ينتظر.',schedule:{at:t,allowWhileIdle:true}})}
        if(G.preP){const t=at(d,P2[p]-G.preP);if(+t>now)out.push({id:id++,title:PN[p]+' بعد '+G.preP+' دقيقة',body:'اترك ما بيدك واستعد.',schedule:{at:t,allowWhileIdle:true}})}}
      if(n.adhM){const t=at(d,P2.fajr+30);if(+t>now)out.push({id:id++,title:'أذكار الصباح',body:'دقيقتين تحصّن فيهن يومك.',schedule:{at:t,allowWhileIdle:true}})}
      if(n.adhE){const t=at(d,P2.asr+30);if(+t>now)out.push({id:id++,title:'أذكار المساء',body:'خذ نفَس واقرأ أذكار المساء.',schedule:{at:t,allowWhileIdle:true}})}
      if(n.wird!=null){const t=at(d,n.wird);if(+t>now)out.push({id:id++,title:'وردك من القرآن',body:'ولو صفحة، المهم ما ينقطع.',schedule:{at:t,allowWhileIdle:true}})}
      for(const r of reminders()){if(!r.on||!(r.days||[]).includes(d.getDay()))continue;const t=at(d,r.t);if(+t>now)out.push({id:id++,title:r.n,body:r.note||'منبّه من زوّادة',schedule:{at:t,allowWhileIdle:true}})}}
    if(LN.createChannel&&!natSchedule._ch){natSchedule._ch=1;try{await LN.createChannel({id:'zw-adhan',name:'أوقات الصلاة',description:'تنبيه دخول وقت الصلاة',importance:5,visibility:1,vibration:true,lights:true,lightColor:'#D9B26A'});await LN.createChannel({id:'zw-rem',name:'تذكيرات زوّادة',description:'الأذكار والورد والمنبّهات',importance:4,visibility:1,vibration:true})}catch(_){}}
    out.forEach(o=>{o.channelId=/^حان وقت/.test(o.title)?'zw-adhan':'zw-rem'});
    if(out.length)await LN.schedule({notifications:out.slice(0,64)})}catch(_){}}
if(NAT==='android'){setTimeout(natSchedule,2500);{const s=saveG;saveG=function(...a){const r=s.apply(this,a);clearTimeout(natSchedule._t);natSchedule._t=setTimeout(natSchedule,1500);return r}}}
/* ===== صفحة التحميل: روابط مباشرة لكل الأنظمة ===== */
function drawApps(B){$('#shT').textContent='حمّل زوّادة';const ua=navigator.userAgent,os=/Android/i.test(ua)?'android':/iPhone|iPad|iPod/i.test(ua)?'ios':/Mac/i.test(ua)?'mac':/Win/i.test(ua)?'win':/Linux/i.test(ua)?'linux':'';
  const L=[['android','أندرويد','phone','Zawwada.apk','تنبيهات صلاة تشتغل والتطبيق مسكّر، وحفظ بملف على الجوال'],['win','ويندوز','laptop','Zawwada-Setup.exe','أيقونة جنب الساعة، إشعارات، تشغيل مع الجهاز'],['mac','ماك','laptop','Zawwada-mac.dmg','أول مرة: كليك يمين ← فتح'],['linux','لينكس','laptop','Zawwada-linux.AppImage','اعطه صلاحية تشغيل ثم افتحه']];
  B.innerHTML=`${NAT?`<p class="note napp">${I('check')} أنت تستخدم تطبيق زوّادة ${NAT==='desktop'?'للكمبيوتر':'لأندرويد'}: بياناتك محفوظة كمان بملف على جهازك.</p>`:''}
  <div class="dlist">${L.map(([k,n,ic,f,d])=>`<a class="dl${k===os?' me':''}" href="${ZW_DL(f)}" rel="noopener" download><span class="dic">${I(ic)}</span><span><b>${n}${k===os?' · جهازك':''}</b><small>${d}</small></span>${I('download')}</a>`).join('')}
  <div class="dl${os==='ios'?' me':''}"><span class="dic">${I('phone')}</span><span><b>آيفون وآيباد${os==='ios'?' · جهازك':''}</b><small>افتح الرابط بسفاري ← مشاركة ← «إضافة إلى الشاشة الرئيسية»</small></span></div></div>
  <div class="dweb"><b>رابط زوّادة على الويب</b><a href="${ZW_WEB}" target="_blank" rel="noopener">${ZW_WEB}</a><button type="button" class="pill sm" data-cplink>انسخ الرابط</button></div>
  <p class="note">كل التطبيقات مبنية تلقائياً من نفس الكود المفتوح على GitHub وبتتحدّث مع كل إصلاح. ${NAT==='desktop'?'<button type="button" class="pill sm" data-natdir>افتح مجلد بياناتي</button> <button type="button" class="pill sm" data-natauto>شغّل زوّادة مع الجهاز</button>':''}</p>`}
document.addEventListener('click',async e=>{const t=e.target;if(SH!=='apps')return;
  if(t.closest('[data-cplink]')){try{await navigator.clipboard.writeText(ZW_WEB);toast('نسخنا الرابط')}catch(_){toast(ZW_WEB)}}
  if(t.closest('[data-natdir]'))window.zwNative.openDir();
  if(t.closest('[data-natauto]')){const on=await window.zwNative.autostart(true);toast(on?'زوّادة بتشتغل مع الجهاز بالخلفية':'ما قدرنا نفعّلها')}},true);
{const ds=drawSheet;drawSheet=function(){if(SH==='apps'){drawApps($('#shB'));return}ds()}}

/* ===== صلاحيات أعمق للتطبيقات الأصلية ===== */
const CP=n=>{try{const C=window.Capacitor;return(C.Plugins&&C.Plugins[n])||(C.registerPlugin&&C.registerPlugin(n))||null}catch(_){return null}};
/* إبقاء الشاشة صاحية: جلسة تركيز، تمرين مباشر، أو قراءة المصحف */
function natAwakeNeed(){try{return !!(typeof FOT!=='undefined'&&FOT)||SH==='live'||!!document.querySelector('#qr.on')||curView()==='mushaf'}catch(_){return false}}
let natAwakeOn=false;
async function natAwake(){const need=natAwakeNeed()&&!document.hidden;if(need===natAwakeOn)return;natAwakeOn=need;
  try{if(NAT==='desktop'&&window.zwNative.awake)await window.zwNative.awake(need);else if(NAT==='android'){const K=CP('KeepAwake');if(K)await(need?K.keepAwake():K.allowSleep())}}catch(_){}}
if(NAT)setInterval(natAwake,3000);
/* حالة اليوم للتطبيق: الصلاة الجاية وأوقاتها */
function natStatus(){try{if(VK!==todayKey())return null;const nm=nowM(),sec=new Date().getSeconds();let nx=PK.find(p=>P[p]>nm),at;
  if(nx)at=Date.now()+((P[nx]-nm)*60-sec)*1000;else{const t=prayers(fromKey(shift(VK,1)));nx='fajr';at=Date.now()+((t.fajr+1440-nm)*60-sec)*1000}
  const m=Math.round((at-Date.now())/60000),left=(m>=60?Math.floor(m/60)+' س ':'')+(m%60)+' د';
  const it=build().it.filter(x=>x.ty!=='sleep'),done=it.filter(x=>S.done.includes(x.id)).length;
  let prog=-1;if(typeof FOT!=='undefined'&&FOT&&FOT.end){const tot=(FOT.dur||25)*60000;prog=Math.max(0,Math.min(1,1-(FOT.end-Date.now())/tot))}
  let hijri='';try{hijri=zwDF('ar-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long'}).format(new Date())}catch(_){}
  return{next:PN[nx],left,at,done,total:it.length,prog,hijri,dark:document.documentElement.classList.contains('dark'),list:PK.map(p=>({n:PN[p],t:fmt(P[p]),next:p===nx}))}}catch(_){return null}}

if(NAT==='desktop'){const N=window.zwNative;
  /* إشعار الأذان يبقى ظاهر لحد ما تشوفه */
  {const sn=sysNotify;sysNotify=function(body){try{N.notify('زوّادة',String(body||''),/حان وقت/.test(String(body||'')));return}catch(_){}return sn(body)}}
  if(N.status){const push=()=>{const s=natStatus();if(s)N.status(s)};setInterval(push,20000);setTimeout(push,1500);{const r=renderToday;renderToday=function(...a){const x=r.apply(this,a);clearTimeout(push._t);push._t=setTimeout(push,300);return x}}}
  /* أوامر من النظام: الاختصارات، قائمة المهام، الروابط */
  if(N.onCmd)N.onCmd(c=>{if(c&&c.save){natSave(true);return}if(!c||!c.go)return;const v=c.go;if(v==='search'){try{cmdOpen()}catch(_){}return}
    if(v==='mushaf'){go('mushaf');return}if(['focus','prayers','water','settings','apps'].includes(v)){openSheet(v);return}if(SBALL[v]){SBALL[v][2]();return}go(v)});
  /* البحث يلاقي ميزات الكمبيوتر */
  {const c0=cmdIndex;cmdIndex=function(){const R=c0();try{if(N.miniToggle)R.push({k:'إجراء',t:'نافذة الصلاة فوق الشاشة',s:'Ctrl+Shift+P',i:I('mosque'),f:()=>N.miniToggle()});
    if(N.exportFile)R.push({k:'إجراء',t:'احفظ نسخة بمجلد تختاره',s:'نسخة كاملة من بياناتك',i:I('download'),f:()=>natExport()})}catch(_){}return R}}}
async function natExport(){try{const s=natSnap();if(!s)return;const d=new Date(),k=d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  const ok=await window.zwNative.exportFile(s,'zawwada-'+k+'.json');if(ok){G.lastOut=Date.now();saveG();toast('حفظنا النسخة')}}catch(_){toast('ما قدرنا نحفظ')}}
async function natImport(){try{const tx=await window.zwNative.importFile();if(!tx)return;if(importBackup(tx,true)>=0){toast('رجّعنا بياناتك');setTimeout(()=>location.reload(),600)}else toast('هالملف مو نسخة زوّادة')}catch(_){}}
/* صفحة التحميل بالكمبيوتر: النسخ اليومية، تصدير واستيراد، النافذة المصغرة، والاختصارات */
{const da=drawApps;drawApps=function(B){da(B);if(NAT!=='desktop'||!window.zwNative.backups)return;const N=window.zwNative;
  B.insertAdjacentHTML('beforeend',`<h4 class="nth">${I('laptop')} زوّادة على جهازك</h4><div class="dlist natx">
   <button type="button" class="dl" data-natmini><span class="dic">${I('mosque')}</span><span><b>نافذة الصلاة فوق الشاشة</b><small>صغيرة، فوق كل النوافذ، فيها العد التنازلي</small></span></button>
   <button type="button" class="dl" data-natexp><span class="dic">${I('download')}</span><span><b>احفظ نسخة بأي مجلد</b><small>فلاشة، درايف، أو أي مكان تختاره</small></span></button>
   <button type="button" class="dl" data-natimp><span class="dic">${I('upload')}</span><span><b>رجّع من نسخة</b><small>من ملف، أو من النسخ اليومية التلقائية</small></span></button></div>
   <p class="note" id="natBk">${I('save')} زوّادة تحفظ نسخة كل يوم وتحتفظ بآخر 30 يوم…</p><div class="nkeys" id="natKeys"></div>`);
  N.backups().then(L=>{const e=$('#natBk');if(e&&L.length)e.innerHTML=`${I('save')} عندك ${L.length} نسخة يومية تلقائية، آخرها ${esc(L[0].d)} (${L[0].kb} ك.ب).`}).catch(()=>{});
  N.shortcuts&&N.shortcuts().then(K=>{const e=$('#natKeys');if(e)e.innerHTML=K.map(k=>`<span><kbd>${esc(k.k)}</kbd>${esc(k.d)}${k.ok?'':' <small>(مستخدم من برنامج ثاني)</small>'}</span>`).join('')}).catch(()=>{})}}
document.addEventListener('click',e=>{if(SH!=='apps'||NAT!=='desktop')return;const t=e.target;
  if(t.closest('[data-natmini]'))window.zwNative.miniToggle();else if(t.closest('[data-natexp]'))natExport();else if(t.closest('[data-natimp]'))natImport()},true);

if(NAT==='android'){
  /* اهتزاز حقيقي */
  const H=CP('Haptics');if(H)try{Object.defineProperty(navigator,'vibrate',{configurable:true,value:p=>{try{const a=Array.isArray(p)?p:[p],ms=a.filter((_,i)=>!(i%2)).reduce((x,y)=>x+(+y||0),0);if(!ms)return true;
    if(ms<=12)H.impact({style:'LIGHT'});else if(a.length>1)H.notification({type:'SUCCESS'});else H.vibrate({duration:Math.min(ms,1000)})}catch(_){}return true}})}catch(_){}
  /* مشاركة من نافذة النظام، مع الملفات */
  const SHP=CP('Share');if(SHP)try{const b64=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>ok(String(r.result).split(',')[1]);r.onerror=no;r.readAsDataURL(f)});
    const sh=async d=>{d=d||{};try{if(d.files&&d.files.length){const F=CP('Filesystem'),urls=[];for(const f of d.files){const r=await F.writeFile({path:'share/'+(f.name||'file'),data:await b64(f),directory:'CACHE',recursive:true});urls.push(r.uri)}
      await SHP.share({title:d.title,text:d.text,files:urls,dialogTitle:d.title||'مشاركة'});return}await SHP.share({title:d.title,text:d.text,url:d.url,dialogTitle:'مشاركة'})}catch(e){throw new DOMException(String(e&&e.message||e),/cancel/i.test(String(e&&e.message))?'AbortError':'NotAllowedError')}};
    Object.defineProperty(navigator,'share',{configurable:true,value:sh});Object.defineProperty(navigator,'canShare',{configurable:true,value:()=>true})}catch(_){}
  /* الموقع من GPS الجوال */
  const GE=CP('Geolocation');if(GE&&navigator.geolocation)try{Object.defineProperty(navigator.geolocation,'getCurrentPosition',{configurable:true,value:(ok,err,o)=>{(async()=>{try{let p=await GE.checkPermissions();
    if(p.location!=='granted'&&p.coarseLocation!=='granted')p=await GE.requestPermissions({permissions:['location','coarseLocation']});
    const r=await GE.getCurrentPosition({enableHighAccuracy:false,timeout:(o&&o.timeout)||12000,maximumAge:(o&&o.maximumAge)||0});ok&&ok(r)}catch(e){err&&err({code:1,message:String(e&&e.message||e)})}})()}})}catch(_){}
  /* شريط الحالة بلون الثيم */
  const SB=CP('StatusBar');if(SB){const lum=h=>{const m=/^#?([0-9a-f]{6})$/i.exec(String(h).trim());if(!m)return .1;const n=parseInt(m[1],16);return(.2126*(n>>16&255)+.7152*(n>>8&255)+.0722*(n&255))/255};
    const apply=()=>{try{const c=(document.querySelector('meta[name=theme-color]')||{}).content||'#1c1c1c';SB.setBackgroundColor({color:/^#[0-9a-f]{6}$/i.test(c)?c:'#2a2927'});SB.setStyle({style:lum(c)<.5?'DARK':'LIGHT'})}catch(_){}};
    apply();const m=document.querySelector('meta[name=theme-color]');if(m)new MutationObserver(apply).observe(m,{attributes:true})}
  /* زر الرجوع: يسكّر اللي فوق، يرجع للرئيسية، وبالرئيسية يصغّر التطبيق بدل ما يسكّره */
  const AP=CP('App');if(AP){AP.addListener('backButton',({canGoBack})=>{try{if(document.querySelector('#qr.on')){if(qrBack())qrClose();return}if(document.querySelector('#cmdk.on,#ck.on')){cmdClose();return}if(SH){dismissSheet();return}
    if(canGoBack&&history.state&&history.state.zw&&history.length>1){history.back();return}if(curView()!=='today'){go('today');return}AP.minimizeApp()}catch(_){}});
    AP.addListener('appStateChange',({isActive})=>{if(isActive){try{load();renderToday()}catch(_){}}else{natSave(true);natSchedule()}})}}

/* ===== التحديث: إذا نزل إصدار أحدث من التطبيق، منقلّك مرة وبتلاقي الرابط بصفحة «حمّل زوّادة» ===== */
let natUpd=null;
async function natCheckUpd(){try{
  if(NAT==='desktop'&&window.zwNative.update){const r=await window.zwNative.update();natUpd=r&&r.latest&&r.latest>r.cur?{cur:r.cur,v:r.latest}:null;return}
  if(NAT!=='android'||!ZW_RUN)return;const u=UI();if(Date.now()-(u.updChk||0)<6*36e5&&u.updV==null)return;
  u.updChk=Date.now();const r=await fetch('https://api.github.com/repos/'+REPO+'/releases/latest',{headers:{Accept:'application/vnd.github+json'}});if(!r.ok)return;
  const m=/^v1\.(\d+)$/.exec(String((await r.json()).tag_name||''));if(!m)return;const v=+m[1];
  natUpd=v>ZW_RUN?{cur:ZW_RUN,v}:null;u.updV=natUpd?v:null;
  if(natUpd&&Date.now()-(u.updToast||0)>3*864e5){u.updToast=Date.now();toast('في نسخة أحدث من زوّادة · من المزيد ← «حمّل زوّادة»')}saveG()}catch(_){}}
if(NAT){setTimeout(natCheckUpd,25000);setInterval(natCheckUpd,6*36e5)}
{const da=drawApps;drawApps=function(B){da(B);if(!NAT)return;const cur=NAT==='android'?ZW_RUN:(natUpd&&natUpd.cur)||0;
  const f=NAT==='android'?'Zawwada.apk':null;
  const h=natUpd?`<div class="dupd"><span>${I('download')}<b>في نسخة أحدث: 1.${natUpd.v}</b><small>عندك 1.${natUpd.cur}. التحديث بينزل فوق القديم وبياناتك بتضل.</small></span>${f?`<a class="pill sm" href="${ZW_DL(f)}" rel="noopener">نزّلها</a>`:'<button type="button" class="pill sm" data-natdl>نزّلها</button>'}</div>`
    :cur?`<p class="note dver">${I('check')} عندك آخر إصدار (1.${cur}).</p>`:'';
  if(h)B.insertAdjacentHTML('afterbegin',h)}}
document.addEventListener('click',e=>{if(SH==='apps'&&e.target.closest('[data-natdl]')&&window.zwNative&&window.zwNative.download)window.zwNative.download()},true);
