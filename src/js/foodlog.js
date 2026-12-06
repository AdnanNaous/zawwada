/* ===== يوميات الأكل (على طريقة تطبيقات عدّ السعرات): وجبات اليوم مقسّمة، شريط الأسبوع مع سلسلة التسجيل،
   الهدف/أكلت/الباقي، وتقرير أسبوعي (السعرات كل يوم مقابل الهدف، توزّعها على الوجبات، ونسب البروتين والكربوهيدرات والدهون).
   كل وجبة بتنحفظ مع خانتها (m) ووقتها (t). القديم بلا خانة بنحزره من نوع الأكلة (FMT). ===== */

const FSLOT=[['bf','الفطور','sun'],['ln','الغدا','utensils'],['dn','العشا','moon'],['sn','سناك','bulb']];
const fsName=m=>(FSLOT.find(s=>s[0]===m)||FSLOT[1])[1];
/* الخانة الحالية: لو ضغطت + على وجبة من شي ربع ساعة منمشي عليها، وإلا حسب الوقت ونوع الأكلة */
function fSlotNow(n){const u=UI().fslot;if(u&&Date.now()-u.t<15*6e4)return u.m;
  if(n&&FMT[n]==='sn')return'sn';if(VK!==todayKey())return n&&FMT[n]==='bf'?'bf':'ln';
  const h=new Date().getHours();return h>=4&&h<11?'bf':h<17?'ln':'dn'}
const fSlotOf=f=>f.m||(FMT[f.n]==='bf'?'bf':FMT[f.n]==='sn'?'sn':'ln');
const FWD=['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];
const dayFood=k=>(k===VK?S.food:(ALL[k]&&ALL[k].food))||[];
const kOf=f=>(+f.k||0)*(f.q||1);

{const af=addFood;addFood=function(o,...a){o=Object.assign({},o);if(!o.m)o.m=fSlotNow(o.n);if(!o.t)o.t=Date.now();return af.call(this,o,...a)}}

/* سلسلة التسجيل: أيام ورا بعض فيها أكل مسجّل (لو اليوم لسا فاضي، منبلّش من مبارح) */
function fStreak(){const tk=todayKey();let k=dayFood(tk).length?tk:shift(tk,-1),n=0;while(n<400&&dayFood(k).length){n++;k=shift(k,-1)}return n}

function fWeekStrip(T0){const tk=todayKey();let end=tk;if(VK<shift(tk,-6)){end=shift(VK,3);if(end>tk)end=tk}const ks=lastDays(7,end);
  const cells=ks.map(k=>{const L=dayFood(k),kc=Math.round(L.reduce((a,f)=>a+kOf(f),0)),d=fromKey(k),p=T0&&kc?Math.min(1,kc/T0.kcal):kc?1:0;
    return`<button type="button" data-fday="${k}" class="${k===VK?'on':''}${L.length?' has':''}${k>tk?' fut':''}" aria-label="${dname(d,{weekday:'long',day:'numeric'})}${L.length?'، '+kc+' سعرة':''}">
      <small>${FWD[d.getDay()]}</small><i style="--p:${p}"><b>${d.getDate()}</b></i></button>`}).join('');
  const s=fStreak();return`<div class="fwk">${cells}</div><p class="fstk">${I('flame')}<span>${s?`سجّلت أكلك <b>${s}</b> ${s===1?'يوم':s<11?'أيام':'يوم'} ورا بعض`:'سجّل أكلك اليوم لتبلّش سلسلة جديدة'}</span></p>`}

function fSum3(t,T0){const c=(v,l,cls='')=>`<div class="${cls}"><b>${v}</b><small>${l}</small></div>`;
  return T0?c(T0.kcal,'الهدف')+c(t.k,'أكلت')+c(Math.abs(T0.kcal-t.k),t.k>T0.kcal?'زيادة':'الباقي',t.k>T0.kcal?'over':'left')
    :c(t.k,'أكلت')+`<button type="button" class="fsetg" data-fgoal>${I('pencil')}<span>حدّد هدفك</span></button>`}

function fDiary(){const tot=S.food.reduce((a,f)=>a+kOf(f),0)||1,y=dayFood(shift(VK,-1)),cur=(UI().fslot&&Date.now()-UI().fslot.t<15*6e4)?UI().fslot.m:'';
  return FSLOT.map(([m,n,ic])=>{const L=S.food.map((f,j)=>[f,j]).filter(([f])=>fSlotOf(f)===m),kc=Math.round(L.reduce((a,[f])=>a+kOf(f),0)),yc=y.filter(f=>fSlotOf(f)===m).length;
    return`<li class="fml${cur===m?' on':''}" data-fm="${m}"><div class="fmh"><span class="fmi">${I(ic)}</span><span class="fmn"><b>${n}</b><small>${L.length?kc+' سعرة · <bdi>'+Math.round(kc/tot*100)+'%</bdi>':'لسا ما سجّلت'}</small></span>
      <button type="button" class="fmadd" data-fslot="${m}" aria-label="أضف لـ${n}">${I('plus')}</button></div>
      ${L.length?`<ol class="fmb">${L.map(([f,j])=>`<li><div class="t"><span>${esc(f.n)} <small>× ${f.q}</small></span><span class="fq"><button type="button" class="pill sm" data-fd="${j}" data-dq="-0.5" aria-label="أنقص">−</button><button type="button" class="pill sm" data-fd="${j}" data-dq="0.5" aria-label="زِد">+</button></span></div><span class="s">${Math.round(kOf(f))} سعرة · ${Math.round((+f.p||0)*f.q*10)/10} غ بروتين</span></li>`).join('')}</ol>`
        :yc?`<button type="button" class="fcopy" data-fcopy="${m}">${I('undo')}<span>نفس ${n} مبارح (${yc})</span></button>`:''}</li>`}).join('')}

function fReport(T0){const tk=todayKey(),ks=lastDays(7,tk),days=ks.map(k=>dayFood(k)),kc=days.map(L=>Math.round(L.reduce((a,f)=>a+kOf(f),0))),logged=kc.filter(v=>v>0);
  if(!logged.length)return`<p class="empty">سجّل أكلك كم يوم، وهون بيطلع تقريرك: معدّل سعراتك، وكل وجبة قدّيش من يومك، ونسب البروتين والكربوهيدرات والدهون.</p>`;
  const avg=Math.round(logged.reduce((a,b)=>a+b,0)/logged.length),mx=Math.max(...kc,T0?T0.kcal:0)*1.12||1,W=320,H=130,B=20,bw=W/7;
  let g=T0?`<line class="gl" x1="0" x2="${W}" y1="${(H-B)*(1-T0.kcal/mx)}" y2="${(H-B)*(1-T0.kcal/mx)}"/>`:'';
  kc.forEach((v,i)=>{const h=(H-B)*v/mx,x=W-(i+1)*bw+bw*.22,d=fromKey(ks[i]);g+=`<rect class="${T0&&v>T0.kcal*1.05?'ov':''}${ks[i]===tk?' td':''}" x="${x}" y="${H-B-h}" width="${bw*.56}" height="${Math.max(v?3:0,h)}" rx="5"/><text x="${x+bw*.28}" y="${H-5}" text-anchor="middle">${d.getDate()}</text>`});
  const sl={bf:0,ln:0,dn:0,sn:0};let P=0,C=0,F=0;for(const L of days)for(const f of L){sl[fSlotOf(f)]+=kOf(f);P+=(+f.p||0)*f.q;C+=(+f.c||0)*f.q;F+=(+f.f||0)*f.q}
  const st=Object.values(sl).reduce((a,b)=>a+b,0)||1,mc=P*4+C*4+F*9,pc=v=>Math.round(v/st*100);
  return`<div class="frk"><div><b>${avg}</b><small>معدّل سعراتك باليوم</small></div><div><b>${logged.length}<small>/7</small></b><small>أيام سجّلت فيها</small></div>${T0?`<div><b>${Math.round(avg/T0.kcal*100)}%</b><small>من هدفك</small></div>`:''}</div>
    <svg class="frc" viewBox="0 0 ${W} ${H}" role="img" aria-label="سعرات آخر 7 أيام">${g}</svg>${T0?`<p class="frl"><i></i>هدفك ${T0.kcal} سعرة</p>`:''}
    <h4>كل وجبة قدّيش من أكلك</h4><div class="fsb" aria-hidden="true">${FSLOT.map(([m])=>`<i data-m="${m}" style="flex:${sl[m]||0}"></i>`).join('')}</div>
    <div class="fsl">${FSLOT.map(([m,n])=>`<div data-m="${m}"><i></i><span>${n}</span><b>${pc(sl[m])}%</b></div>`).join('')}</div>
    ${mc?`<h4>من وين إجت سعراتك</h4><div class="fsl fmc"><div><span>بروتين</span><b>${Math.round(P*4/mc*100)}%</b></div><div><span>كربوهيدرات</span><b>${Math.round(C*4/mc*100)}%</b></div><div><span>دهون</span><b>${Math.round(F*9/mc*100)}%</b></div></div>`:''}`}

/* أي أكلة جديدة دخلت S.food من أي طريق (البحث، المسح بالصورة، الخطط، المتكررة) بتاخد خانة الوجبة الحالية.
   اللي كان موجود لما فتحنا اليوم ما منلمسه (منحزره من نوعه بس). */
let fSeen=new WeakSet(),fSOf=null;
function fStamp(){if(S!==fSOf){fSOf=S;fSeen=new WeakSet();for(const f of S.food)fSeen.add(f);return}
  let ch=0;for(const f of S.food){if(fSeen.has(f))continue;fSeen.add(f);if(!f.m){f.m=fSlotNow(f.n);f.t=f.t||Date.now();ch=1}}if(ch)save()}
function fDiaryAll(){const lg=$('#fLog');if(!lg)return;fStamp();const T0=targets(),t=foodTot();
  const c1=$('#fRing')&&$('#fRing').closest('.glass.card');
  if(c1){let w=$('#fWeek');if(!w){w=document.createElement('div');w.id='fWeek';c1.querySelector('h3').after(w)}w.innerHTML=fWeekStrip(T0);
    let s3=$('#fSum3');if(!s3){s3=document.createElement('div');s3.id='fSum3';s3.className='fsum3';c1.querySelector('.fring').after(s3)}s3.innerHTML=fSum3(t,T0)}
  const se=$('#fSearch');if(se){let ss=$('#fSlotSel');if(!ss){ss=document.createElement('div');ss.id='fSlotSel';ss.className='fslsel';ss.setAttribute('role','group');ss.setAttribute('aria-label','لأي وجبة');se.before(ss)}
    const cm=fSlotNow();ss.innerHTML=`<small>بتنضاف لـ</small><div>${FSLOT.map(([m,n,ic])=>`<button type="button" data-fpick="${m}" class="${m===cm?'on':''}" aria-pressed="${m===cm}">${I(ic)}<span>${n}</span></button>`).join('')}</div>`}
  lg.classList.remove('lst');lg.classList.add('fdiary');lg.innerHTML=fDiary();
  const lc=lg.closest('.glass.card');if(lc){const h=lc.querySelector('h3');if(h&&h.textContent!=='يوميات الأكل')h.textContent='يوميات الأكل';
    let r=$('#fRep');if(!r){r=document.createElement('div');r.className='glass card frep';r.innerHTML='<h3>تقرير الأسبوع</h3><div id="fRep"></div>';lc.after(r);r=$('#fRep')}r.innerHTML=fReport(T0)}}
{const rf=renderFood;renderFood=function(...a){const r=rf.apply(this,a);try{fDiaryAll()}catch(e){console.error(e)}return r}}

document.addEventListener('click',e=>{const t=e.target;if(!t.closest||!t.closest('#v-food'))return;
  const d=t.closest('[data-fday]');if(d){const k=d.dataset.fday;if(k>todayKey()){toast('هاليوم لسا ما إجا');return}if(k!==VK)goDay(k);return}
  const sl=t.closest('[data-fslot]');if(sl){const m=sl.dataset.fslot;UI().fslot={m,t:Date.now()};saveG();renderFood();const ad=$('#fSearch');
    if(ad){ad.closest('.glass.card').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}toast('اختار أكلة، ومنضيفها لـ'+fsName(m));return}
  const cp=t.closest('[data-fcopy]');if(cp){const m=cp.dataset.fcopy,L=dayFood(shift(VK,-1)).filter(f=>fSlotOf(f)===m);if(!L.length)return;
    const n0=S.food.length;for(const f of L)S.food.push(Object.assign({},f,{m,t:Date.now()}));save();renderFood();renderToday();
    try{snack('نسخنا '+fsName(m)+' مبارح ('+L.length+')',()=>{S.food.splice(n0,L.length);save();renderFood();renderToday()})}catch(_){toast('نسخنا '+fsName(m)+' مبارح')}return}
  const pk=t.closest('[data-fpick]');if(pk){UI().fslot={m:pk.dataset.fpick,t:Date.now()};saveG();renderFood();return}
  if(t.closest('[data-fgoal]')){const p=$('#fProf');if(p){p.closest('.glass.card').scrollIntoView({block:'start'});const w=$('#pw');w&&w.focus({preventScroll:true})}}});
