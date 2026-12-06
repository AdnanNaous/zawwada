/* ===== إنت المدير: الرياضة والأكل فاضيين لحد ما تختار أو تركّب ===== */

/* ---------- الرياضة: بدون برنامج افتراضي ---------- */
{const s0=SPST;SPST=function(){const s=s0();if(!G.spChosen&&s.pid==='zw')s.pid='none';return s}}
const spNone=()=>SPST().pid==='none';
document.addEventListener('click',e=>{const p=e.target.closest('[data-pin]');if(p&&p.closest('#shB')){G.spChosen=1;if(p.dataset.pin==='zw')G.sp.pid='zw'}},true);
document.addEventListener('click',e=>{if(e.target.closest('[data-spclear]')){G.spChosen=0;G.sp.pid='none';G.sp.wd=null;saveG();try{drawToday();drawProgs();renderToday()}catch(_){}toast('شلنا البرنامج')}});
{const dt=drawToday;drawToday=function(...a){if(!spNone())return dt.apply(this,a);const box=$('#spToday');if(!box)return;const v=$('#v-gym');if(v)v.classList.add('spx');
  box.innerHTML=`<div class="pempty"><span class="pei">${I('dumbbell')}</span><b>ما عندك برنامج تمرين</b><small>إنت بتقرّر: اختار برنامج جاهز على قدّك، أو ركّب برنامجك تمرين تمرين</small>
    <div class="pea"><button type="button" class="pill pri big" data-sheet="spsmart">${I('sparkles')}<span>صمّملي برنامج</span></button><button type="button" class="pill big" data-gp2="prog">${I('list')}<span>اختر برنامج</span></button><button type="button" class="pill big" data-sheet="spbuild:new">${I('plus')}<span>ركّب برنامجك</span></button></div></div>`;
  try{const L=typeof progSuggest==='function'?progSuggest():[];if(L.length)box.insertAdjacentHTML('beforeend',`<div class="psug"><div class="psh">${I('sparkles')}<b>ممكن تبدأ بواحد من هدول</b></div><div class="psl">${L.map(p=>`<button type="button" class="psc" data-sheet="spp:${p.id}"><span class="psi">${I(TYIC(p.ty))}</span><b>${esc(p.n)}</b><small>${p.days.length} أيام · ${esc(LVN[p.lv]||'')}</small></button>`).join('')}</div></div>`)}catch(_){}
  /* زر البرنامج الأساسي يصير خيار من الخيارات بس */}}
/* شريط البرنامج: زر «شيل البرنامج» */
{const dt=drawToday;drawToday=function(...a){const r=dt.apply(this,a);try{if(!spNone()){const act=$('#spToday .spact');if(act&&!act.querySelector('[data-spclear]'))act.insertAdjacentHTML('beforeend',`<button type="button" class="fmore" data-spclear aria-label="شيل البرنامج">${I('phoneoff')}</button>`);
  if(SPST().pid==='zw'&&act){const sp=act.querySelector('span');if(sp)sp.textContent='برنامجك: برنامج زوّادة الأساسي'}}}catch(_){}return r}}
/* الجدول والرئيسية: ما في تمرين أو مشي إذا ما اخترت */
{const b0=build;build=function(...a){const r=b0.apply(this,a);try{if(spNone())r.it=r.it.filter(x=>!['gym','walk'].includes(x.ty))}catch(_){}return r}}
{const rt=renderToday;renderToday=function(){rt();try{const h=document.querySelector('[data-hub=gym] small');if(h&&spNone())h.textContent='اختر برنامج';const hb=document.querySelector('[data-hub=gym]');if(hb&&spNone())hb.dataset.nogym=1}catch(_){}}}
document.addEventListener('click',e=>{const h=e.target.closest('[data-hub=gym][data-nogym]');if(h&&spNone()){e.stopImmediatePropagation();go('gym');setTimeout(()=>{try{setGymPane('prog')}catch(_){}},60)}},true);

/* ---------- الأكل: خطة غذائية تختارها أو تركّبها ---------- */
const FI=n=>{const i=FOOD.findIndex(f=>f[0]===n);if(i<0)return null;const f=FOOD[i];return{n:f[0],k:f[2],p:f[3],c:f[4],f:f[5]}};
const MPT=[
 ['bal','متوازن','scale','3 وجبات وسناك',[['الفطور',7*60+30,['بيضة كبيرة','بيضة كبيرة','خبز عربي','لبنة','زيتون']],['الغدا',14*60,['صدر دجاج مشوي','رز مطبوخ','سلطة خضار']],['سناك',17*60,['تفاحة','لبن / زبادي']],['العشا',20*60+30,['فول مدمس','خبز عربي','سلطة خضار']]]],
 ['cut','تنشيف (بروتين عالي)','flame','أقل سعرات، شبع أكتر',[['الفطور',7*60+30,['بيضة كبيرة','بيضة كبيرة','بيضة كبيرة','سلطة خضار']],['الغدا',14*60,['صدر دجاج مشوي','صدر دجاج مشوي','سلطة خضار']],['سناك',17*60,['زبادي يوناني']],['العشا',20*60,['تونة بالماء','سلطة خضار']]]],
 ['bulk','زيادة عضل','trophy','سعرات وبروتين أعلى',[['الفطور',7*60+30,['شوفان','حليب كامل','موز','زبدة فول سوداني']],['الغدا',13*60+30,['صدر دجاج مشوي','رز مطبوخ','رز مطبوخ','سلطة خضار']],['سناك',16*60+30,['زبادي يوناني','تمر','تمر','تمر']],['العشا',20*60,['بيضة كبيرة','بيضة كبيرة','خبز عربي','حمص بطحينة']]]],
 ['if','صيام متقطع 16:8','clock','وجبتين وسناك، والباقي صيام',[['أول وجبة',12*60+30,['بيضة كبيرة','بيضة كبيرة','خبز عربي','لبن / زبادي','موز']],['سناك',16*60,['تمر','تمر','لبن / زبادي']],['آخر وجبة',19*60+30,['صدر دجاج مشوي','رز مطبوخ','سلطة خضار']]]],
 ['arab','أكل البيت','home','أكلات عربية بحصص معقولة',[['الفطور',7*60+30,['فول مدمس','خبز عربي','بيضة كبيرة']],['الغدا',14*60,['دجاج من أكل البيت','رز مطبوخ','سلطة خضار']],['العشا',20*60+30,['لبنة','زيتون','خبز عربي','شاي أو قهوة بسكر']]]]];
const MPL=()=>G.mp&&Array.isArray(G.mp.meals)?G.mp:null;
const mealK=m=>Math.round((m.items||[]).reduce((s,f)=>s+(+f.k||0),0)),mealP=m=>Math.round((m.items||[]).reduce((s,f)=>s+(+f.p||0),0));
function mpFrom(id){const t=MPT.find(x=>x[0]===id);if(!t)return null;return{id,n:t[1],meals:t[4].map(([n,tm,L])=>({n,t:tm,items:L.map(FI).filter(Boolean)}))}}
const mpLogged=i=>((S.mpl||[]).includes(i));
function logMeal(i){const m=MPL()&&MPL().meals[i];if(!m)return;for(const f of m.items)S.food.push(Object.assign({q:1,mp:i},f));S.mpl=(S.mpl||[]).concat(i);save();try{renderFood();renderToday()}catch(_){}
  try{snack('سجّلنا '+m.n+' · '+mealK(m)+' سعرة',()=>{S.food=S.food.filter(f=>f.mp!==i);S.mpl=(S.mpl||[]).filter(x=>x!==i);save();renderFood();renderToday()})}catch(_){toast('سجّلنا '+m.n)}}
/* إعادة رسم الصفحات ورا الورقة بعد ما تخلص حركة فتحها (كانت تجبر تخطيط ثلاث مرات قبل أول إطار) */
const mpRe=()=>{renderFood();renderToday()};
function mpCard(){const s=$('#fSearch');const host=s&&s.closest('.glass.card');const col=host&&host.parentElement;if(!col)return;let c=$('#mpCard');
  if(!c){c=document.createElement('div');c.id='mpCard';c.className='glass card mpcard';col.prepend(c)}const p=MPL();
  if(!p){c.innerHTML=`<div class="pempty"><span class="pei">${I('utensils')}</span><b>ما عندك خطة أكل</b><small>اختار خطة جاهزة وعدّلها، أو ركّب خطتك وجبة وجبة. وبعدها بتسجّل كل وجبة بلمسة</small></div>
    <div class="mptpl">${MPT.map(t=>`<button type="button" class="psc" data-mpt="${t[0]}"><span class="psi">${I(t[2])}</span><b>${t[1]}</b><small>${t[3]}</small></button>`).join('')}<button type="button" class="psc mpown" data-mpnew><span class="psi">${I('plus')}</span><b>من الصفر</b><small>ركّب خطتك وجبة وجبة</small></button></div>`;return}
  const tk=p.meals.reduce((s,m)=>s+mealK(m),0);
  c.innerHTML=`<div class="mph"><span class="pei sm">${I('utensils')}</span><div><b>${esc(p.n||'خطتي')}</b><small>${p.meals.length} وجبات · ${tk} سعرة باليوم</small></div><button type="button" class="fmore" data-sheet="mplan">${I('pencil')}<span>عدّل</span></button></div>
    <div class="mpl">${p.meals.map((m,i)=>`<div class="mpm${mpLogged(i)?' ok':''}"><div class="mpt"><b>${esc(m.n)}</b><small>${fmt(m.t)} · ${mealK(m)} سعرة · ${mealP(m)} غ بروتين</small><span class="mpi">${(m.items||[]).map(f=>esc(f.n)).join('، ')||'فاضية'}</span></div>
      <button type="button" class="mpdo${mpLogged(i)?' on':''}" data-mpeat="${i}" aria-label="أكلتها">${I('check')}</button></div>`).join('')}</div>`}
document.addEventListener('click',e=>{const t=e.target;
  const tp=t.closest('[data-mpt]');if(tp){G.mp=mpFrom(tp.dataset.mpt);saveG();openSheet('mplan');toast('هاي خطتك، عدّلها متل ما بدك');zwCalm(mpRe,420);return}
  if(t.closest('[data-mpnew]')){G.mp={id:'mine',n:'خطتي',meals:[{n:'الفطور',t:450,items:[]},{n:'الغدا',t:840,items:[]},{n:'العشا',t:1230,items:[]}]};saveG();openSheet('mplan');return}
  const ea=t.closest('[data-mpeat]');if(ea){const i=+ea.dataset.mpeat;if(mpLogged(i)){S.food=S.food.filter(f=>f.mp!==i);S.mpl=(S.mpl||[]).filter(x=>x!==i);save();renderFood();renderToday();return}logMeal(i)}});
{const rf=renderFood;renderFood=function(...a){const r=rf.apply(this,a);try{mpCard()}catch(_){}return r}}
setTimeout(()=>{try{mpCard()}catch(_){}},900);

/* ---------- محرّر الخطة: كل شي بأزرار ---------- */
let MPSEL=0,MPQ='';
const MPPOP=['بيضة كبيرة','فول مدمس','لبنة','خبز عربي','شوفان','حليب كامل','لبن / زبادي','زبادي يوناني','صدر دجاج مشوي','دجاج من أكل البيت','لحمة من أكل البيت','تونة بالماء','رز مطبوخ','عدس مطبوخ / شوربة عدس','سلطة خضار','حمص بطحينة','تمر','موز','تفاحة','زبدة فول سوداني','جبنة بيضاء','زيتون','شاي أو قهوة بسكر'];
const MSLOTS=[['الفطور',450],['سناك صباحي',630],['الغدا',840],['سناك العصر',1020],['العشا',1230],['قبل النوم',1350]];
function drawMplan(B){const p=MPL();if(!p){closeSheet();return}$('#shT').textContent='خطتك الغذائية';if(MPSEL>=p.meals.length)MPSEL=0;const m=p.meals[MPSEL];
  const pool=(MPQ?FOOD.filter(f=>fMatch?fMatch(f[0],MPQ):f[0].includes(MPQ)).slice(0,24).map(f=>f[0]):MPPOP);
  B.innerHTML=`<div class="mpsel">${p.meals.map((x,i)=>`<button type="button" data-mps="${i}" class="${i===MPSEL?'on':''}"><b>${esc(x.n)}</b><small>${mealK(x)} سعرة</small></button>`).join('')}<button type="button" class="add" data-mpslot>${I('plus')}</button></div>
  <div class="mpedit"><div class="mpeh"><b>${esc(m.n)}</b><div class="mptm"><button type="button" data-mptm="-15" aria-label="أبكر">${I('minus')}</button><span>${fmt(m.t)}</span><button type="button" data-mptm="15" aria-label="أأخر">${I('plus')}</button></div><button type="button" class="mprm" data-mprm aria-label="احذف الوجبة">${I('phoneoff')}</button></div>
    <div class="qchips mpitems">${(m.items||[]).map((f,i)=>`<button type="button" class="on" data-mpdel="${i}">${esc(f.n)}<small>${Math.round(f.k)}</small>${I('minus')}</button>`).join('')||'<small class="note">اضغط على الأكلات تحت لتضيفها</small>'}</div></div>
  <h4 class="nth">${I('plus')} أضف إلى ${esc(m.n)}</h4><input class="in" id="mpQ" type="search" placeholder="أو ابحث عن أكلة…" value="${esc(MPQ)}" autocomplete="off">
  <div class="qchips">${pool.map(n=>`<button type="button" data-mpadd="${esc(n)}">${I('plus')}${esc(n)}</button>`).join('')}</div>
  <div class="mpfoot"><span>المجموع: <b>${p.meals.reduce((s,x)=>s+mealK(x),0)}</b> سعرة · <b>${p.meals.reduce((s,x)=>s+mealP(x),0)}</b> غ بروتين${(()=>{try{const T0=targets();return T0?` · هدفك ${T0.kcal} سعرة`:''}catch(_){return''}})()}</span><button type="button" class="pill sm" data-mpclear>${I('phoneoff')}<span>احذف الخطة</span></button></div>`}
document.addEventListener('click',e=>{if(SH!=='mplan')return;const t=e.target,p=MPL();if(!p)return;const m=p.meals[MPSEL];
  const s=t.closest('[data-mps]');if(s){MPSEL=+s.dataset.mps;drawSheet();return}
  if(t.closest('[data-mpslot]')){const have=new Set(p.meals.map(x=>x.n));const nx=MSLOTS.find(x=>!have.has(x[0]))||['وجبة',1200];p.meals.push({n:nx[0],t:nx[1],items:[]});p.meals.sort((a,b)=>a.t-b.t);MPSEL=p.meals.findIndex(x=>x.n===nx[0]);saveG();drawSheet();return}
  const tm=t.closest('[data-mptm]');if(tm){m.t=Math.max(0,Math.min(1435,m.t+(+tm.dataset.mptm)));saveG();drawSheet();return}
  if(t.closest('[data-mprm]')){p.meals.splice(MPSEL,1);MPSEL=0;if(!p.meals.length){G.mp=null;saveG();closeSheet();try{renderFood();renderToday()}catch(_){}return}saveG();drawSheet();return}
  const d=t.closest('[data-mpdel]');if(d){m.items.splice(+d.dataset.mpdel,1);saveG();drawSheet();return}
  const a=t.closest('[data-mpadd]');if(a){const f=FI(a.dataset.mpadd);if(f){m.items.push(f);saveG();drawSheet()}return}
  if(t.closest('[data-mpclear]')){G.mp=null;saveG();closeSheet();try{renderFood();renderToday()}catch(_){}toast('حذفنا الخطة')}},true);
document.addEventListener('input',e=>{if(e.target.id==='mpQ'&&SH==='mplan'){MPQ=e.target.value.trim();clearTimeout(drawMplan._t);drawMplan._t=setTimeout(()=>{const c=e.target.selectionStart;drawSheet();const n=$('#mpQ');if(n){n.focus();try{n.setSelectionRange(c,c)}catch(_){}}},200)}});
{const ds=drawSheet;drawSheet=function(){if(SH==='mplan'){drawMplan($('#shB'));return}ds()}}
{const cs=closeSheet;closeSheet=function(...a){const was=SH;const r=cs.apply(this,a);if(was==='mplan'){MPQ='';try{renderFood();renderToday()}catch(_){}}return r}}

/* ---------- الجدول: الوجبات من خطتك، وبدون خطة ما في وجبات مفترضة ---------- */
{const b0=build;build=function(...a){const r=b0.apply(this,a);try{r.it=r.it.filter(x=>!['bf','lunch','dinner'].includes(x.ty));const p=MPL();
  if(p)p.meals.forEach((m,i)=>{T['mp'+i]=[m.n,'أكل',(m.items||[]).map(f=>f.n).join('، ')||'من خطتك',(m.items||[]).map(f=>f.n)];r.it.push({id:'mp'+i,ty:'mp'+i,s:m.t,d:20})});
  r.it.sort((a,b)=>a.s-b.s)}catch(_){}return r}}
/* تعليم وجبة بالجدول = تسجيلها بالأكل */
document.addEventListener('click',e=>{const c=e.target.closest('[data-main^="mp"]');if(!c)return;const i=+c.dataset.main.slice(2);if(isNaN(i))return;setTimeout(()=>{if(S.done.includes('mp'+i)&&!mpLogged(i))logMeal(i)},60)});
