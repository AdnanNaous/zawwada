/* ===== روتيناتك: الأساس الصلاة، وإنت بتركّب يومك فوقها ===== */
/* 1) الجدول ما يعبّي حاله: بس الصلاة والسنن المرتبطة فيها والنوم والدوام اللي حددته */
const AUTOGEN=new Set(['nap','wind','study','skill','job','fam','game']);
const ANCH=[['wake','بعد ما تصحى','sun'],['fajr','بعد الفجر','sunrise'],['dhuhr','بعد الظهر','sun'],['asr','بعد العصر','sun'],['maghrib','بعد المغرب','moon'],['isha','بعد العشاء','moon']];
const RT=()=>Array.isArray(G.routines)?G.routines:(G.routines=[]);
const rtById=id=>RT().find(r=>r.id===id);
function rtToday(){if(S.rid==='none')return null;if(S.rid&&rtById(S.rid))return rtById(S.rid);const m=G.rDays||{};const id=m[D.getDay()];return id&&rtById(id)||null}
const RTPL=[
 ['study','يوم دراسة','cap',{fajr:[['quran',15],['read',20]],dhuhr:[['study2',45]],asr:[['study2',45],['walk',30]],maghrib:[['fam',45]],isha:[['study2',30],['journal2',10]]}],
 ['work','يوم دوام','brief',{fajr:[['quran',15]],asr:[['walk',30]],maghrib:[['fam',45],['call',15]],isha:[['read',20],['journal2',10]]}],
 ['free','عمل حر','code',{fajr:[['quran',15],['proj',90]],dhuhr:[['proj',60]],asr:[['walk',30]],maghrib:[['learn',30]],isha:[['journal2',10]]}],
 ['off','يوم عطلة','sun',{fajr:[['quran',20],['walk',30]],dhuhr:[['fam',60]],asr:[['out',60]],maghrib:[['call',15]],isha:[['read',20]]}],
 ['calm','يوم هادئ','leaf',{fajr:[['quran',15]],asr:[['stretch',10]],isha:[['journal2',10]]}]];
function rtFromTpl(k){const t=RTPL.find(x=>x[0]===k);const b=[];for(const a in t[3])for(const[kk,d]of t[3][a])b.push({k:kk,a,d});return{id:'r'+Date.now().toString(36),n:t[1],ic:t[2],b}}

{const b0=build;build=function(...a){const r=b0.apply(this,a);try{
  r.it=r.it.filter(x=>!AUTOGEN.has(x.ty));
  const rt=rtToday();if(rt){const hide=new Set(S.hide||[]),adj=S.adj||{};const endOf={};
    for(const x of r.it){if(['wake','fajr','dhuhr','jumua','asr','maghrib','isha'].includes(x.ty)){const k=x.ty==='jumua'?'dhuhr':x.ty;endOf[k]=x.s+Math.max(x.d,5)}}
    const cur={};rt.b.forEach((b,i)=>{if(!BLKM[b.k])return;const id='r:'+rt.id+':'+i;if(hide.has(id))return;const base=endOf[b.a]!=null?endOf[b.a]:(S.wake||360);let s=(cur[b.a]!=null?cur[b.a]:base)+5;const d=+b.d||BLKM[b.k][3];
      const j=adj[id];let ss=s+(j?+j.ds||0:0),dd=Math.max(5,d+(j?+j.dd||0:0));r.it.push({id,ty:'u_'+b.k,s:ss,d:dd,rtb:1});cur[b.a]=s+d})}
  r.it.sort((a,b)=>a.s-b.s)}catch(_){}return r}}

/* 2) شريط اختيار روتين اليوم بأعلى «جدولي» */
function rtBar(){const tl=$('#tl');if(!tl)return;const card=tl.closest('.glass.card');if(!card)return;let bar=card.querySelector('.rtbar');if(!bar){bar=document.createElement('div');bar.className='rtbar';const tt=card.querySelector('.tltools');(tt||tl).before(bar)}
  const cur=rtToday(),L=RT();
  bar.innerHTML=`<div class="rth">${I('cal')}<b>روتين اليوم</b><button type="button" class="fmore" data-sheet="routines">${I('settings')}<span>روتيناتي</span></button></div>
  <div class="qchips">${L.map(r=>`<button type="button" data-rtpick="${r.id}" class="${cur&&cur.id===r.id?'on':''}">${I(r.ic||'cal')}${esc(r.n)}</button>`).join('')}
  <button type="button" data-rtpick="none" class="${!cur?'on':''}">${I('mosque')}الصلاة بس</button>${L.length?'':`<button type="button" data-sheet="routines" class="rtnew">${I('plus')}ركّب روتين</button>`}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-rtpick]');if(!b)return;S.rid=b.dataset.rtpick;save();try{renderToday()}catch(_){}});
{const rt=renderToday;renderToday=function(){rt();try{rtBar()}catch(_){}}}

/* 3) ورقة الروتينات: قائمة، جديد من الصفر أو من اقتراح، وتوزيع على أيام الأسبوع */
function drawRoutines(B){$('#shT').textContent='روتيناتي';const L=RT(),m=G.rDays||{};
  B.innerHTML=`<p class="note" style="margin-top:0">كل روتين مبني على أوقات الصلاة: «بعد الفجر»، «بعد العصر»… وبيتحرك معها كل يوم. اختار أي روتين لأي يوم بالأسبوع.</p>
  ${L.map(r=>`<button type="button" class="rtc" data-sheet="rt:${r.id}"><span class="pei sm">${I(r.ic||'cal')}</span><span><b>${esc(r.n)}</b><small>${r.b.length} مهمة · ${[0,1,2,3,4,5,6].filter(d=>m[d]===r.id).map(d=>WDN3[d]).join('، ')||'ما إله أيام ثابتة'}</small></span>${I('chev')}</button>`).join('')}
  <h4 class="nth">${I('plus')} روتين جديد</h4><div class="mptpl">${RTPL.map(t=>`<button type="button" class="psc" data-rtnew="${t[0]}"><span class="psi">${I(t[2])}</span><b>${t[1]}</b><small>${Object.values(t[3]).flat().length} مهام فوق الصلاة</small></button>`).join('')}</div>
  <button type="button" class="pill big mpnew" data-rtnew="">${I('plus')}<span>من الصفر</span></button>
  ${L.length?`<h4 class="nth">${I('cal')} أيام الأسبوع</h4><div class="rtweek">${[6,0,1,2,3,4,5].map(d=>`<div><b>${WDN3[d]}</b><select data-rtday="${d}"><option value="">الصلاة بس</option>${L.map(r=>`<option value="${r.id}"${m[d]===r.id?' selected':''}>${esc(r.n)}</option>`).join('')}</select></div>`).join('')}</div>`:''}`}
document.addEventListener('click',e=>{if(SH!=='routines')return;const n=e.target.closest('[data-rtnew]');if(!n)return;const r=n.dataset.rtnew?rtFromTpl(n.dataset.rtnew):{id:'r'+Date.now().toString(36),n:'روتيني',ic:'cal',b:[]};RT().push(r);saveG();openSheet('rt:'+r.id)},true);
document.addEventListener('change',e=>{const s=e.target.closest('[data-rtday]');if(!s)return;G.rDays=G.rDays||{};const d=+s.dataset.rtday;if(s.value)G.rDays[d]=s.value;else delete G.rDays[d];saveG();try{renderToday()}catch(_){}});

/* 4) محرّر الروتين: كل مرساة صلاة إلها بلوكاتها، والإضافة والحذف بلمسة */
let RTA=null;const RTNAMES=['يوم دراسة','يوم دوام','عمل حر','يوم عطلة','يوم الجمعة','رمضان','يوم هادئ','أيام الامتحانات'];
function drawRt(B,id){const r=rtById(id);if(!r){closeSheet();return}$('#shT').textContent=r.n;const m=G.rDays||{};
  B.innerHTML=`<div class="qchips">${RTNAMES.map(n=>`<button type="button" data-rtname="${n}" class="${r.n===n?'on':''}">${n}</button>`).join('')}</div>
  <div class="rtdays">${[6,0,1,2,3,4,5].map(d=>`<button type="button" data-rtd="${d}" class="${m[d]===r.id?'on':''}">${WDN3[d]}</button>`).join('')}</div>
  ${ANCH.map(([a,lab,ic])=>{const L=r.b.map((b,i)=>[b,i]).filter(([b])=>b.a===a);return`<section class="rta"><div class="rtah">${I(ic)}<b>${lab}</b><button type="button" data-rtadd="${a}" class="${RTA===a?'on':''}" aria-label="أضف">${I('plus')}</button></div>
    ${L.length?`<div class="rtbl">${L.map(([b,i])=>`<div class="rtb"><span class="bki sm">${I((BLKM[b.k]||[])[2]||'dot')}</span><b>${esc((BLKM[b.k]||[])[1]||b.k)}</b><span class="rtdur"><button type="button" data-rtdd="${i}:-5">${I('minus')}</button><small>${b.d} د</small><button type="button" data-rtdd="${i}:5">${I('plus')}</button></span><button type="button" class="rtx" data-rtdel="${i}" aria-label="احذف">${I('phoneoff')}</button></div>`).join('')}</div>`:''}
    ${RTA===a?`<div class="bkgrid sm">${BLK.map(b=>`<button type="button" class="bkc" data-rtput="${b[0]}"><span class="bki">${I(b[2])}</span><b>${b[1]}</b></button>`).join('')}</div>`:''}</section>`}).join('')}
  <div class="mpfoot"><span>${r.b.length} مهمة فوق الصلاة</span><button type="button" class="pill sm" data-rtkill>${I('phoneoff')}<span>احذف الروتين</span></button></div>`}
document.addEventListener('click',e=>{if(!SH||!SH.startsWith('rt:'))return;const r=rtById(SH.slice(3));if(!r)return;const t=e.target;
  const nm=t.closest('[data-rtname]');if(nm){r.n=nm.dataset.rtname;saveG();drawSheet();return}
  const d=t.closest('[data-rtd]');if(d){G.rDays=G.rDays||{};const k=+d.dataset.rtd;if(G.rDays[k]===r.id)delete G.rDays[k];else G.rDays[k]=r.id;saveG();drawSheet();try{renderToday()}catch(_){}return}
  const ad=t.closest('[data-rtadd]');if(ad){RTA=RTA===ad.dataset.rtadd?null:ad.dataset.rtadd;drawSheet();return}
  const pu=t.closest('[data-rtput]');if(pu&&RTA){r.b.push({k:pu.dataset.rtput,a:RTA,d:BLKM[pu.dataset.rtput][3]});saveG();pu.classList.add('added');setTimeout(()=>{drawSheet();try{renderToday()}catch(_){}},250);return}
  const dd=t.closest('[data-rtdd]');if(dd){const[i,v]=dd.dataset.rtdd.split(':');r.b[+i].d=Math.max(5,r.b[+i].d+(+v));saveG();drawSheet();try{renderToday()}catch(_){}return}
  const dl=t.closest('[data-rtdel]');if(dl){r.b.splice(+dl.dataset.rtdel,1);saveG();drawSheet();try{renderToday()}catch(_){}return}
  if(t.closest('[data-rtkill]')){G.routines=RT().filter(x=>x.id!==r.id);for(const k in (G.rDays||{}))if(G.rDays[k]===r.id)delete G.rDays[k];saveG();openSheet('routines');try{renderToday()}catch(_){}}},true);
{const ds=drawSheet;drawSheet=function(){if(SH==='routines'){drawRoutines($('#shB'));return}if(SH&&SH.startsWith('rt:')){drawRt($('#shB'),SH.slice(3));return}ds()}}
{const cs=closeSheet;closeSheet=function(...a){RTA=null;return cs.apply(this,a)}}

/* 5) عمق المهمة: شو تعمل، ليش، وزر يبدأها */
const ACT={read:['ابدأ جلسة قراءة','timer',()=>openSheet('focus')],study2:['ابدأ جلسة تركيز','timer',()=>openSheet('focus')],learn:['ابدأ جلسة تركيز','timer',()=>openSheet('focus')],proj:['ابدأ جلسة تركيز','timer',()=>openSheet('focus')],
  quran:['افتح المصحف من وين وقفت','quran',()=>go('mushaf')],walk:['افتح المؤقت','timer',()=>{go('gym');setTimeout(()=>{try{setGymPane('today')}catch(_){}},60)}],stretch:['افتح المؤقت','timer',()=>{go('gym');setTimeout(()=>{try{setGymPane('today')}catch(_){}},60)}],
  gym2:['افتح تمرين اليوم','dumbbell',()=>go('gym')],journal2:['افتح دفتر اليوم','journal',()=>openSheet('journal')],med:['اضبط منبّه الدواء','alarm',()=>openSheet('alarms')],nap2:['اضبط منبّه 20 د','alarm',()=>openSheet('alarms')],
  shop:['افتح ملاحظاتي (قائمة الأغراض)','note',()=>go('notes')],fam:['خلّي الجوال بعيد','phoneoff',null],call:['اتصل الآن','phone',null],out:['خطط طلعتك بملاحظة','note',()=>go('notes')],clean:['ابدأ مؤقت 20 د','timer',()=>{go('gym')}]};
const WHY={read:'القراءة اليومية تبني المعرفة وتزيد التركيز مع الوقت.',quran:'قال ﷺ: «اقرؤوا القرآن فإنه يأتي يوم القيامة شفيعاً لأصحابه» (رواه مسلم).',walk:'30 دقيقة مشي يومياً تحسّن صحة القلب والمزاج والنوم.',stretch:'الإطالة بعد الجلوس الطويل تخفف شد الظهر والرقبة.',
  gym2:'التمرين المنتظم يقوّي العضل والعظم ويحسّن المزاج.',proj:'وقت ثابت لمشروعك هو اللي بيحوّل الفكرة لشي حقيقي.',learn:'جلسات قصيرة منتظمة أنفع من جلسة طويلة متقطعة.',study2:'المراجعة بالاسترجاع (تغلق الكتاب وتتذكر) أقوى طرق التثبيت.',
  call:'صلة الرحم سبب لبسط الرزق وطول العمر، كما في الحديث المتفق عليه.',fam:'وقت بلا جوالات يقوّي العلاقة أكثر من ساعات بجانب بعض.',clean:'ترتيب سريع يومي أخف من ترتيب كبير أسبوعي.',shop:'قائمة مكتوبة تقلل الشراء العشوائي.',
  med:'الالتزام بوقت الدواء جزء من فعاليته.',nap2:'قيلولة 10-20 دقيقة تنعش بدون ما تثقل النوم الليلي.',journal2:'مراجعة يومك دقيقتين بتخلّي بكرا أوضح.',out:'الطلعة مع نية صالحة ترويح مباح ومفيد.'};
{const ds=drawSheet;drawSheet=function(){ds();try{if(!SH||!SH.startsWith('item:'))return;const id=SH.slice(5),x=build().it.find(i=>i.id===id),B=$('#shB');if(!x||!B||B.querySelector('.itdeep'))return;
  const k=String(x.ty).startsWith('u_')?x.ty.slice(2):x.ty;const a=ACT[k],w=WHY[k];if(!a&&!w)return;
  const box=document.createElement('div');box.className='itdeep';box.innerHTML=`${w?`<p class="itwhy">${I('bulb')}<span>${esc(w)}</span></p>`:''}${a&&a[2]?`<button type="button" class="pill pri big itgo" data-itgo="${k}">${I(a[1])}<span>${a[0]}</span></button>`:a?`<p class="itwhy">${I(a[1])}<span>${a[0]}</span></p>`:''}`;
  const ul=B.querySelector('.subl');(ul||B.lastElementChild).before(box)}catch(_){}}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-itgo]');if(!b)return;const a=ACT[b.dataset.itgo];closeSheet();setTimeout(()=>{try{a[2]()}catch(_){}},120)});
