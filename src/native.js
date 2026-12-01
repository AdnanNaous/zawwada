/* ===== الجسر للتطبيقات الأصلية: حفظ بملف حقيقي، وإشعارات مجدولة تشتغل والتطبيق مسكّر ===== */
const REPO='AdnanNaous/zawwada',ZW_WEB='https://adnannaous.github.io/zawwada/',ZW_DL=f=>`https://github.com/${REPO}/releases/latest/download/${f}`;
const NAT=window.zwNative?'desktop':(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())?'android':null;
const natSnap=()=>{try{return JSON.stringify(backupDoc())}catch(_){return null}};
let natLast='';
async function natSave(force){const s=natSnap();if(!s||(!force&&s===natLast))return;natLast=s;
  try{if(NAT==='desktop')await window.zwNative.save(s);else if(NAT==='android'){const F=Capacitor.Plugins.Filesystem;if(F)await F.writeFile({path:'zawwada-data.json',data:s,directory:'DATA',encoding:'utf8'})}}catch(_){}}
async function natLoad(){try{if(NAT==='desktop')return await window.zwNative.load();if(NAT==='android'){const F=Capacitor.Plugins.Filesystem;if(F){const r=await F.readFile({path:'zawwada-data.json',directory:'DATA',encoding:'utf8'});return r&&r.data}}}catch(_){}return null}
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
async function natSchedule(){if(NAT!=='android')return;const LN=Capacitor.Plugins.LocalNotifications;if(!LN)return;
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
