/* ===== صقل: صلاحيات حقيقية، وإصلاحات من تجارب المستخدمين ===== */
/* ----- الصلاحيات: الحالة الفعلية من المتصفح، مع تجربة حيّة لكل صلاحية ----- */
{const rp=refreshPerms;refreshPerms=async function(){P_ST.cam=await pState('camera');return rp()}}
{const os=openSheet;openSheet=function(n,...a){if(n==='perms'){P_ST._t=0}return os(n,...a)}}
drawPerms=function(B){$('#shT').textContent='صلاحيات زوّادة';const s=P_ST,mb=v=>(v/1048576).toFixed(1)+' ميغابايت';
  const st=(k,txt)=>`<em class="pst ${k}">${txt}</em>`;
  const row=(ic,t,d,state,act)=>`<div class="prm2"><span class="pic">${I(ic)}</span><div><b>${t}</b><small>${d}</small>${state}</div><span class="pact">${act||''}</span></div>`;
  const nst=s.notif==='granted'?st('ok','مسموحة'):s.notif==='denied'?st('bad','محظورة من المتصفح'):s.notif==='no'?st('off','غير مدعومة هنا'):st('off','لسا ما سمحت');
  const gst=s.geo==='granted'?st('ok','مسموح'):s.geo==='denied'?st('bad','محظور من المتصفح'):st('off',G.loc&&G.loc.lat!=null?'غير مسموح · نستخدم آخر موقع حفظته':'غير مسموح · نقدّره من مدينتك');
  const cst=s.cam==='granted'?st('ok','مسموحة'):s.cam==='denied'?st('bad','محظورة'):st('off','تنطلب أول مرة تصوّر');
  const pst=s.persist===true?st('ok','مفعّل'):s.persist===null?st('off','غير مدعوم'):st('off','غير مفعّل');
  B.innerHTML=`<p class="note" style="margin-top:0">هذي الحالة الفعلية من متصفحك هلّق. كل شيء يبقى على جهازك.</p>
  <h4 class="nth">${I('shield')} صلاحيات تحتاج موافقتك</h4><div class="prms">
  ${row('bell','الإشعارات','تنبيهات الصلاة والمنبّهات والتذكيرات',nst,s.notif==='granted'?'<button type="button" class="pill sm" id="pmNT">جرّب</button>':s.notif==='default'?'<button type="button" class="pill sm pri" id="pmN">اسمح</button>':'')}
  ${row('pin','الموقع','لأوقات صلاة دقيقة حسب مكانك: '+esc(locName()),gst,'<button type="button" class="pill sm'+(s.geo==='granted'?'':' pri')+'" id="oGeo">'+(s.geo==='granted'?'حدّث':'اسمح')+'</button>')}
  ${row('camera','الكاميرا','لتصوير وجباتك وتحليلها',cst,'')}
  ${row('save','الحفظ الدائم','يمنع المتصفح يمسح بياناتك لما تمتلئ الذاكرة'+(s.used!=null?' · مستخدم '+mb(s.used):''),pst,s.persist===false?'<button type="button" class="pill sm pri" id="pmS">فعّل</button>':'')}
  ${CANDIR?row('folder','مجلد الحفظ بالكمبيوتر','نسخة تلقائية يومياً بالمجلد اللي تختاره',G.dirName?st('ok',esc(G.dirName)):st('off','ما اخترت مجلد'),'<button type="button" class="pill sm" id="pickDir">'+(G.dirName?'غيّر':'اختر')+'</button>'):''}
  </div>
  <h4 class="nth">${I('settings')} ميزات الجهاز</h4><div class="prms">
  ${'wakeLock' in navigator?row('sun','إبقاء الشاشة مضاءة','ما تنطفي الشاشة أثناء التمرين المباشر',st(UI().wake!==false?'ok':'off',UI().wake!==false?'شغّالة':'مطفية'),`<button type="button" class="pill sm tgl${UI().wake!==false?' pri':''}" id="pmW2" aria-pressed="${UI().wake!==false}">${UI().wake!==false?'شغّالة':'مطفية'}</button>`):row('sun','إبقاء الشاشة مضاءة','',st('off','غير مدعومة بهذا المتصفح'),'')}
  ${navigator.setAppBadge?row('badge','عدّاد على الأيقونة','عدد الصلوات الباقية على أيقونة زوّادة',st(UI().badge?'ok':'off',UI().badge?'شغّال':'مطفي'),`<button type="button" class="pill sm tgl${UI().badge?' pri':''}" id="pmB2" aria-pressed="${!!UI().badge}">${UI().badge?'شغّال':'مطفي'}</button>`):row('badge','عدّاد على الأيقونة','',st('off','يشتغل بعد تثبيت زوّادة كتطبيق'),'')}
  ${row('vib','الاهتزاز','اهتزاز خفيف مع المؤقت والتنبيهات','vibrate' in navigator?st('ok','مدعوم'):st('off','غير مدعوم (مثل الآيفون)'),'vibrate' in navigator?'<button type="button" class="pill sm" id="pmV">جرّب</button>':'')}
  </div>
  ${s.notif==='denied'||s.geo==='denied'?'<p class="note pwarn">'+I('help')+' المحظور ما بينفتح من هون: افتح إعدادات المتصفح ← إعدادات المواقع ← زوّادة، وغيّره لـ«سماح»، وارجع.</p>':''}`};
document.addEventListener('click',async e=>{if(SH!=='perms')return;const id=(e.target.closest('button[id]')||{}).id;
  if(id==='pmNT'){try{sysNotify('تجربة إشعار من زوّادة ✓')}catch(_){}toast('أرسلنا إشعار تجربة')}
  if(id==='pmV'){try{navigator.vibrate([120,60,120])}catch(_){}}
  if(id==='pmW2'){UI().wake=UI().wake===false;saveG();drawSheet()}
  if(id==='pmB2'){UI().badge=!UI().badge;saveG();try{UI().badge?badgeTick():navigator.clearAppBadge&&navigator.clearAppBadge()}catch(_){}drawSheet()}},true);
/* ----- الرياضة ----- */
function spReps(id){let r='';try{const st=spToday();const x=st&&!st.rest&&st.day.ex.find(e=>e[0]===id);if(x)r=String(x[2])}catch(_){}
  const e=EXDB[id]||{},core=e.m==='core',sec=/ث|ثانية|sec/.test(r),n=sec?null:+((r.match(/\d+/)||[])[0])||null;
  const rest=sec||core?45:n==null?75:n<=5?180:n<=8?120:n<=12?90:60;return{n,rest}}
function spFinVis(){const b=$('#spFin');if(!b)return;const ss=SS(),any=Object.values(ss.ex||{}).some(a=>(a||[]).some(x=>x&&x.d))||(ss.free||[]).length>0;b.hidden=!any}
{const dt=drawToday;drawToday=function(){dt();spFinVis()}}
setTimeout(spFinVis,0);
/* ----- التغذية: أهداف أدق وأأمن ----- */
targets=function(){const p=G.prof;if(!p.w||!p.h)return null;const f=p.sex==='f',bmr=10*p.w+6.25*p.h-5*(p.a||23)+(f?-161:5),tdee=bmr*p.act,adj=[-450,0,250][p.g]??0;
  const floor=Math.max(f?1200:1500,Math.round(bmr/10)*10);let kcal=Math.round((tdee+adj)/10)*10;const low=kcal<floor;if(low)kcal=floor;
  const bmi=p.w/((p.h/100)**2),ideal=25*(p.h/100)**2,ref=bmi>30?ideal+0.4*(p.w-ideal):p.w;
  const prot=Math.round(ref*1.6),fat=Math.max(Math.round(ref*0.8),Math.round(kcal*0.22/9));
  const water=p.wt?+p.wt:Math.round(p.w*35/250)*250;
  return{kcal,tdee:Math.round(tdee),prot,fat,carb:Math.max(50,Math.round((kcal-prot*4-fat*9)/4)),water,bmi,floor:low,ref:Math.round(ref)}};
function profExtra(){const b=$('#fProf');if(!b||b.querySelector('.psex'))return;const p=G.prof,T0=targets();
  b.insertAdjacentHTML('afterbegin',`<div class="row psex"><label>الجنس</label><div class="seg">${[['m','ذكر'],['f','أنثى']].map(([k,n])=>`<button type="button" data-psex="${k}" class="${(p.sex||'m')===k?'on':''}">${n}</button>`).join('')}</div></div>`);
  b.insertAdjacentHTML('beforeend',`<div class="row"><label for="pwt">هدف الماء (مل)</label><input id="pwt" type="number" inputmode="numeric" min="500" max="6000" placeholder="تلقائي ${T0?T0.water:''}" value="${p.wt??''}" style="width:120px"></div>
  <p class="note pformula">المعادلة: Mifflin-St Jeor${T0?` · الحرق اليومي ${T0.tdee} سعرة`:''}${T0&&T0.floor?` · <b>رفعنا هدفك للحد الآمن (${T0.kcal})</b>، لا تنزل تحته بدون إشراف طبي`:''}${T0&&T0.ref!==G.prof.w?` · البروتين محسوب على وزن معدّل ${T0.ref} كغ`:''}. واستشر طبيبك إذا عندك مرض بالكلى أو القلب.</p>`)}
{const rf=renderFood;renderFood=function(){rf();profExtra()}}
document.addEventListener('click',e=>{const x=e.target.closest('[data-psex]');if(!x)return;G.prof.sex=x.dataset.psex;saveG();renderFood();try{renderToday()}catch(_){}});
document.addEventListener('change',e=>{if(e.target.id==='pwt'){const v=+e.target.value;G.prof.wt=v>=500&&v<=6000?v:null;saveG();renderFood();try{renderToday()}catch(_){}}});
/* ----- التنقّل والنوافذ ----- */
{const d=drawSheet;drawSheet=function(){const sh=$('#sheet');if(sh&&SH!=='settings'){sh.classList.remove('is-set');const bk=sh.querySelector('.sgbk');if(bk)bk.remove()}d()}}
/* نافذة اليوم: Esc وزر الرجوع يسكّروها */
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dayPop.classList.contains('on')){closeDayPop();e.stopPropagation()}},true);
new MutationObserver(()=>{if(dayPop.classList.contains('on')&&!(window.history.state&&window.history.state.dp)){try{window.history.pushState({zw:1,dp:1,v:curView()},'')}catch(_){}}}).observe(dayPop,{attributes:true,attributeFilter:['class']});
addEventListener('popstate',()=>{if(dayPop.classList.contains('on'))closeDayPop()});
/* ضغطة على «زوّادة» وأنت بالرئيسية على يوم قديم: ترجع لليوم */
{const hb=document.querySelector('.tabbar>button[data-tab=today]');if(hb)hb.addEventListener('click',()=>{if(curView()==='today'&&VK!==todayKey()){setTimeout(()=>{if(curView()==='today'&&!(document.querySelector('#cmdk.on'))){VK=todayKey();load();renderAll();toast('رجعنا لليوم')}},360)}})}
/* مفاتيح للكمبيوتر: [ و ] لليوم السابق/التالي، W للماء */
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||'')||SH)return;
  if(e.code==='BracketLeft'||e.code==='BracketRight'){const b=$(e.code==='BracketLeft'?'#prev':'#next');if(b){b.click();e.preventDefault()}}
  else if(e.code==='KeyW'){openSheet('water');e.preventDefault()}});
/* ----- الكمبيوتر: ودجت حالة مثل أنظمة التشغيل أسفل القائمة ----- */
function sbStatus(){const a=$('#sbar');if(!a||!DESKQ.matches)return;let w=a.querySelector('.sbst');if(!w){w=document.createElement('div');w.className='sbst';w.setAttribute('role','status');const f=a.querySelector('.sbfoot');if(f)f.before(w);else a.appendChild(w)}
  const k=ksa(),t=String(k.h%12||12)+':'+String(k.mi).padStart(2,'0'),ap=k.h<12?'ص':'م',hd=(($('#hdate')||{}).textContent||'').split(' · ');let np='';try{np=nextPrayerLine()}catch(_){}
  w.innerHTML=`<b class="sbclk">${t}<small>${ap}</small></b><span class="sbdt">${esc(hd[1]||hd[0]||'')}</span>${np?`<span class="sbnp">${I('mosque')}${esc(np)}</span>`:''}`}
{const r=renderSb;renderSb=function(){r();sbStatus()}}
setInterval(sbStatus,20000);setTimeout(sbStatus,500);
/* ----- أذكار الصباح والمساء: كل وقت بنصه الصحيح ----- */
{const HR=/[\u064B-\u0652\u0670\u0640]/g,pl=t=>t.replace(HR,''),dz=w=>new RegExp([...w].map(c=>c===' '?'\\s+':c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'[\\u064B-\\u0652\\u0670\\u0640]*').join(''),'g');
  const SUB=[['أصبحنا','أَمْسَيْنَا'],['وأصبح الملك','وَأَمْسَى الْمُلْكُ'],['أصبحت','أَمْسَيْتُ'],['ما أصبح بي','مَا أَمْسَى بِي'],['هذا اليوم','هَذِهِ اللَّيْلَةِ'],['ما بعده','مَا بَعْدَهَا'],['ما فيه','مَا فِيهَا']];
  const base=HC(27);if(base){const L=base[2],M=[],E=[];
    for(const d of L){const t=String(d[0]),p=pl(t),onlyM=/إذا أصبح\)/.test(p)&&!/أمسى/.test(p),onlyE=/إذا أمسى\)/.test(p)&&!/أصبح/.test(p);
      const segs=[...t.matchAll(/\[[^\]]*\]/g)],eSeg=segs.find(m=>/أمسى/.test(pl(m[0]))),core=t.replace(/\[[^\]]*\]/g,'').trim();
      if(!onlyE)M.push([core,d[1]]);
      if(onlyM)continue;
      if(onlyE){E.push([core,d[1]]);continue}
      let ev=core;if(eSeg){const inner=eSeg[0].slice(1,-1),c=inner.indexOf(':'),txt=(c>=0?inner.slice(c+1):inner).trim();if(txt&&!/(\.\.\.|…)\s*$/.test(txt)&&pl(txt).length>20){ev='(('+txt.replace(/^\(+|\)+\.?$/g,'').trim()+'))'+(core.match(/\)\)\s*(\(.*\))\s*$/)||['',''])[1]}}
      if(ev===core){for(const[a,b]of SUB)ev=ev.replace(dz(a),b)}
      E.push([ev,d[1]])}
    HISN.push([9027,'أذكار الصباح',M],[9028,'أذكار المساء',E]);ADHKAR.morning.c=9027;ADHKAR.evening.c=9028;ADHKAR.evening.w='من بعد العصر حتى المغرب'}}
/* ----- إتاحة: الورقة تحبس التركيز، والتنقل له aria-current ----- */
{let trig=null;const bg=()=>[document.querySelector('main.wrap'),document.querySelector('.tabbar'),$('#sbar'),$('#sbOpen'),$('#dayPop')].filter(Boolean);
  const os=openSheet;openSheet=function(...a){if(!SH)trig=document.activeElement;const r=os.apply(this,a);if(SH)bg().forEach(e=>e.inert=true);return r};
  const cs=closeSheet;closeSheet=function(...a){const r=cs.apply(this,a);if(!SH){bg().forEach(e=>e.inert=false);const t=trig;trig=null;if(t&&t.isConnected&&t.offsetParent)try{t.focus({preventScroll:true})}catch(_){}}return r}}
{const tb=document.querySelector('.tabbar');if(tb){tb.setAttribute('role','navigation');tb.setAttribute('aria-label','الأقسام');tb.querySelectorAll('button[data-tab]').forEach(b=>b.removeAttribute('role'))}
  const sb=$('#sbar'),mn=document.querySelector('main.wrap');if(sb&&mn&&sb.compareDocumentPosition(mn)&Node.DOCUMENT_POSITION_PRECEDING)mn.before(sb)}
function navCurrent(){document.querySelectorAll('.tabbar button[data-tab]').forEach(b=>{if(b.getAttribute('aria-selected')==='true')b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  document.querySelectorAll('#sbar .sbi[data-sbk]').forEach(b=>{if(b.classList.contains('on'))b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})}
{const g=go;go=function(v){g(v);setTimeout(navCurrent,80)}}
setTimeout(navCurrent,300);
/* ملاحظة جديدة: التركيز على الكتابة فوراً، والفارغة ما تنحفظ */
{const nn=newNote;newNote=function(t){const n=nn(t);setTimeout(()=>{const x=$('#shB textarea');if(x)x.focus()},80);return n}}
{const cs=closeSheet;closeSheet=function(...a){if(SH==='note'&&typeof NED!=='undefined'&&NED){const n=(NOTES.items||[]).find(x=>x.id===NED);if(n&&!String(n.txt||'').trim()&&!(n.title||'').trim()){NOTES.items=NOTES.items.filter(x=>x!==n);saveNotes()}}return cs.apply(this,a)}}
/* زر نهاية التمرين يبيّن التقدّم */
{const f=spFinVis;spFinVis=function(){f();const b=$('#spFin');if(!b||b.hidden)return;let tot=0,dn=0;try{const st=spToday();if(st&&!st.rest){st.day.ex.forEach(([id,s])=>{tot+=s;dn+=Math.min(s,((SS().ex[id]||[]).filter(x=>x&&x.d)).length)})}}catch(_){}
  const lab=b.querySelector('.spfl2')||(()=>{const sp=document.createElement('span');sp.className='spfl2';b.appendChild(sp);return sp})();lab.textContent=tot&&dn<tot?` (${dn}/${tot} مجموعة)`:''}}
/* الصلاة: تأكيد واضح وإمكانية التراجع بنفس الزر */
document.addEventListener('click',e=>{const b=e.target.closest('#prs [data-p]');if(!b)return;const p=b.dataset.p;setTimeout(()=>{const on=S.done.includes(p)||S.done.includes('q-'+p);toast(on?'سجّلنا صلاة '+PN[p]+' ✓ · اضغطها مرة ثانية للتراجع':'ألغينا تسجيل '+PN[p])},60)});
/* الاحتفالات ما تقاطع الأذكار أو أي نافذة مفتوحة: تنتظر لحد ما تتسكّر */
{let Q=[];const c0=celebrate;celebrate=function(...a){if(SH){Q.push(a);return}return c0.apply(this,a)};
  const cs=closeSheet;closeSheet=function(...a){const r=cs.apply(this,a);if(!SH&&Q.length){const q=Q.splice(0);setTimeout(()=>{q.slice(-1).forEach(x=>c0.apply(null,x))},450)}return r}}
/* الرجوع للرئيسية يحدّث بطاقاتها */
{const g=go;go=function(v){g(v);if(v==='today')try{renderToday()}catch(_){}}}
/* فتلة: محتوى الصيف/الحر بس بموسمه */
{const fp=feedPools;let done=null;feedPools=function(){const P=fp();const m=new Date().getMonth(),hot=m>=4&&m<=8;if(done!==P&&!hot){for(const k in P)if(Array.isArray(P[k]))P[k]=P[k].filter(x=>!/صيف|ضربة الشمس|الحر الشديد/.test((x.t||'')+' '+(x.b||'')));done=P}return P}}
/* ----- بحث التمارين: يفهم لغة الجيم ----- */
const EXSYN=[['بنش','bench press','ضغط صدر'],['لات','lat pulldown','سحب علوي'],['ديدلفت','ديد لفت','deadlift'],['سكوات','سكوت','squat'],['عقله','بول اب','pull up','pullup','pull-up'],['ضغط','push'],['دمبل','دامبل','dumbbell'],['بار','barbell'],['كيبل','cable'],['كتف','اكتاف','shoulder'],['بايسبس','باي','biceps'],['ترايسبس','تراي','triceps'],['بطن','core','abs'],['رجل','ارجل','legs','leg'],['ظهر','back'],['صدر','chest'],['تمدد','stretch'],['جري','ركض','run']].map(g=>g.map(fNorm));
function exMatch(e,q){const h=fNorm(e.ar+' '+e.en+' '+(EXMUS[e.m]||'')+' '+(EXCAT[e.cat]||'')),hs=h.replace(/[\s-]/g,''),qq=fNorm(q);if(!qq)return true;
  if(hs.includes(qq.replace(/[\s-]/g,'')))return true;
  const alts=t=>{const o=new Set([t]);if(t.length>3&&t.startsWith('ال'))o.add(t.slice(2));for(const g of EXSYN)if(g.some(w=>w===t||w.replace(/\s/g,'')===t||(t.length>2&&w.startsWith(t))))g.forEach(w=>o.add(w));return[...o]};
  for(const g of EXSYN)if(g.some(w=>w===qq||w.replace(/\s/g,'')===qq.replace(/\s/g,'')))if(g.some(w=>h.includes(w)||hs.includes(w.replace(/\s/g,''))))return true;
  return qq.split(' ').every(t=>alts(t).some(a=>h.includes(a)||hs.includes(a.replace(/\s/g,''))))}
/* زر النهاية: «أنهِ التمرين» لحد ما تخلّص كل المجموعات */
{const f=spFinVis;spFinVis=function(){f();const b=$('#spFin');if(!b||b.hidden)return;const l=b.querySelector('.spfl2'),t=b.querySelector('.spft');const m=(l&&l.textContent.match(/(\d+)\/(\d+)/))||null;
  if(t)t.textContent=m&&+m[1]<+m[2]?'أنهِ التمرين واعرض النتيجة':'خلصت تمارين اليوم · اعرض النتيجة'}}
/* مؤقت الراحة العائم لما تكون نازل بالتمارين */
{const fab=document.createElement('button');fab.type='button';fab.id='restFab';fab.hidden=true;fab.setAttribute('aria-live','polite');document.body.appendChild(fab);
  fab.addEventListener('click',()=>{const t=$('#spTools');if(t)t.scrollIntoView({behavior:'smooth',block:'center'})});
  let vis=true;const io=new IntersectionObserver(es=>{vis=es[0].isIntersecting},{threshold:.3});let obs=null;
  setInterval(()=>{const t=$('#spTools');if(t&&t!==obs){io.disconnect();io.observe(t);obs=t}
    const m=TL&&TL.tm,run=m&&m.run&&m.end>Date.now(),onGym=curView()==='gym',hide=!(run&&onGym&&!vis);if(fab.hidden!==hide)fab.hidden=hide;
    if(!hide){const l=Math.max(0,m.end-Date.now()),tx=Math.floor(l/60000)+':'+String(Math.floor(l/1000)%60).padStart(2,'0');if(fab._t!==tx){fab._t=tx;fab.innerHTML=I('timer')+'<b>'+tx+'</b><small>راحة</small>'}}},250)}
/* زر الرئيسية = أيقونة التطبيق نفسها */
{const hb=document.querySelector('.tabbar>button[data-tab=today]');if(hb){hb.querySelectorAll('.hlogo,.hicon').forEach(x=>x.remove());hb.insertAdjacentHTML('beforeend','<span class="hbtn" aria-hidden="true"><b>زوّادة</b></span>');hb.setAttribute('aria-label','الرئيسية: زوّادة')}}
/* ----- نافذة الصلاة: تسجيل واضح لكل صلاة ----- */
function prId(p){try{return build().it.some(x=>x.id==='q-'+p)?'q-'+p:p}catch(_){return p}}
function drawPrayers(B){const tk=todayKey(),isT=VK===tk,nm=nowM();let n=0;$('#shT').textContent='صلوات اليوم';
  const rows=PK.map(p=>{const id=prId(p),done=S.done.includes(p)||S.done.includes('q-'+p);if(done)n++;const early=isT&&nm<P[p]&&!done;
    return`<div class="prow${done?' done':''}"><span class="pnm"><b>${PN[p]}</b><small>${fmt(P[p])}${early?' · ما دخل وقتها':''}</small></span>
    <button type="button" class="pbtn${done?' on':''}" data-prt="${p}" ${early?'disabled':''} aria-pressed="${done}">${done?I('check')+' صلّيتها':'صلّيتها'}</button></div>`}).join('');
  B.innerHTML=`<div class="pstat"><b>${n}/5</b><span>${n===5?'تقبّل الله، كمّلت صلوات اليوم':'سجّل كل صلاة بعد ما تصليها'}</span></div><div class="plist">${rows}</div>
  <p class="note">ضغطة ثانية على «صلّيتها» تلغي التسجيل. الأوقات حسب ${esc(locName())}.</p>`}
document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('[data-hub=prs]')){e.stopImmediatePropagation();e.preventDefault();openSheet('prayers');return}
  if(SH!=='prayers')return;const b=t.closest('[data-prt]');if(!b||b.disabled)return;const p=b.dataset.prt;const was=S.done.includes(p)||S.done.includes('q-'+p);
  toggleMain(was?(S.done.includes(p)?p:'q-'+p):prId(p));drawSheet();if(!was)try{navigator.vibrate&&navigator.vibrate(18)}catch(_){}},true);
{const ds=drawSheet;drawSheet=function(){if(SH==='prayers'){drawPrayers($('#shB'));return}ds()}}
/* ----- تراجع سريع (شريط صغير فوق الأزرار) ----- */
const snackEl=document.createElement('div');snackEl.id='snack';snackEl.setAttribute('role','status');snackEl.setAttribute('aria-live','polite');document.body.appendChild(snackEl);
let snackT=0,snackFn=null;
function snack(msg,undo){snackFn=undo||null;snackEl.innerHTML=`<span>${esc(msg)}</span>${undo?'<button type="button" data-snundo>تراجع</button>':''}`;snackEl.classList.add('on');clearTimeout(snackT);snackT=setTimeout(()=>snackEl.classList.remove('on'),4800)}
snackEl.addEventListener('click',e=>{if(e.target.closest('[data-snundo]')&&snackFn){const f=snackFn;snackFn=null;f();snackEl.classList.remove('on')}});
{const af=addFood;addFood=function(o){af(o);snack('سجّلنا '+(o.n||'الوجبة'),()=>{S.food.pop();save();renderFood();renderToday();toast('ألغينا')})}}
document.addEventListener('click',e=>{const b=e.target.closest('#grSug [data-sheet=water],#quick [data-sheet=water]');if(!b)return;e.stopImmediatePropagation();e.preventDefault();
  S.c.waterMl=(S.c.waterMl||0)+250;(S.c.wlog=S.c.wlog||[]).push(250);save();renderToday();snack('+250 مل ماء',()=>{S.c.waterMl=Math.max(0,S.c.waterMl-250);S.c.wlog.pop();save();renderToday()})},true);
/* ----- إنهاء التمرين يُحسب فعلاً: يوم تمرين + مهمة التمرين منجزة + إيقاف مؤقت الراحة ----- */
document.addEventListener('click',e=>{if(!e.target.closest('#spFin'))return;setTimeout(()=>{try{S.gym=S.gym||true;const gi=build().it.find(x=>x.ty==='gym');if(gi&&!S.done.includes(gi.id)){S.done.push(gi.id);S.sub[gi.id]=steps(gi).map((_,j)=>j)}save();renderToday()}catch(_){}
  try{if(TL&&TL.tm){TL.tm.run=false;saveTL()}}catch(_){}},50)});
/* الملاحظات: القائمة تتحدّث لما تتسكّر النافذة */
{const cs=closeSheet;closeSheet=function(...a){const was=SH;const r=cs.apply(this,a);if(was==='note'||was==='ngraph')try{renderNotes()}catch(_){}return r}}
/* اختصارات إضافية تبين بقائمة «?» */
try{KEYS.push(['[ ]','اليوم السابق / التالي',()=>{}],['W','سجّل ماء',()=>openSheet('water')])}catch(_){}
