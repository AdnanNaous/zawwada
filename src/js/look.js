/* ===== البحث من جديد + انترو التطبيق ===== */

/* ---------- البحث: شاشة زجاجية، شبكة أقسام بأيقونات وقت الفراغ، ونتائج مرتبة ---------- */
const CKQUICK=['today','health','life','stats','fatla','mushaf','browse','notes','hisn','more','settings','notif'];
function ckQuick(){const out=[];try{for(const k of CKQUICK){const s=SBALL[k];if(!s)continue;out.push({t:s[0],ic:s[1],f:s[2]})}}catch(_){}return out}
{const cd=cmdDraw;cmdDraw=function(){const ul=$('#ckr'),q=($('#ckq')||{}).value||'';if(!ul)return cd();
  if(!q.trim()){const Q=ckQuick();ul.className='ckgrid';ul.innerHTML=Q.map((r,i)=>`<li data-ckq="${i}"><span class="cki">${I(r.ic)}</span><b>${esc(r.t)}</b></li>`).join('');ul._q=Q;return}
  ul.className='';cd();ul.querySelectorAll('li[data-ci]').forEach(li=>{const em=li.querySelector('em');const sp=li.querySelector(':scope>span');if(em&&sp){const k=em.textContent;em.remove();const sm=sp.querySelector('small');sp.insertAdjacentHTML('beforeend',`<small class="ckk">${esc(k)}${sm?' · '+sm.textContent:''}</small>`);if(sm)sm.remove()}const i=li.querySelector(':scope>i');if(i)i.className='cki'})}}
document.addEventListener('click',e=>{const li=e.target.closest('#ckr [data-ckq]');if(!li)return;const ul=$('#ckr'),r=ul&&ul._q&&ul._q[+li.dataset.ckq];if(!r)return;e.stopPropagation();cmdClose();try{r.f()}catch(_){}},true);
{const co=cmdOpen;cmdOpen=function(){co();try{const o=$('#cmdk');if(o&&!o.querySelector('.ckx')){const box=o.querySelector('.ck-in');box.insertAdjacentHTML('beforeend','<button type="button" class="ckx" aria-label="إغلاق">'+I('chev')+'</button>');box.querySelector('.ckx').addEventListener('click',cmdClose);
  const kb=box.querySelector('kbd');if(kb)kb.remove();const inp=$('#ckq');if(inp)inp.placeholder='ابحث بكل زوّادة…'}cmdDraw()}catch(_){}}}

/* ---------- انترو: الاسم ينكتب، التحية تطلع، ثم يذوب لداخل التطبيق ---------- */
function introPlay(){try{if(!G.onb)return;const k=todayKey();let seen='';try{seen=localStorage.getItem('zw:hi')||''}catch(_){}if(seen===k)return;try{localStorage.setItem('zw:hi',k)}catch(_){}
  const h=new Date().getHours(),nm=(G.name||'').trim();let line='',sub='';try{const p=prayers(new Date()),n=h*60+new Date().getMinutes(),K=['fajr','dhuhr','asr','maghrib','isha'],N={fajr:'الفجر',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'};const nx=K.find(x=>p[x]>n);
    if(nx){const m=p[nx]-n;line=N[nx];sub=(m>=60?Math.floor(m/60)+' س ':'')+(m%60)+' د'}}catch(_){}
  const sd=typeof specialDay==='function'?specialDay():null;const sk=(streakInfo()||{}).n||0;
  const el=document.createElement('div');el.id='intro';el.setAttribute('role','status');
  el.innerHTML=`<div class="inb"></div><div class="inc"><div class="inw"><span>زوّادة</span></div><b class="ing">${esc(greetWord(h)+(nm?'، '+nm:''))}</b>
    <div class="inr">${line?`<span>${I('mosque')}<b>${esc(line)}</b><small>بعد ${esc(sub)}</small></span>`:''}${sd?`<span>${I(sd.i)}<b>${esc(sd.t)}</b></span>`:''}${sk>1?`<span>${I('flame')}<b>${sk}</b><small>يوم</small></span>`:''}</div></div>`;
  document.body.appendChild(el);document.querySelector('#dayhi')?.remove();
  const end=()=>{if(!el.isConnected||el.classList.contains('out'))return;el.classList.add('out');document.documentElement.classList.add('intro-out');setTimeout(()=>{el.remove();document.documentElement.classList.remove('intro-out')},700)};
  el.addEventListener('pointerdown',end);setTimeout(end,2600)}catch(_){}}
/* يحل محل الترحيب اليومي السابق */
try{dayHello=function(){introPlay()}}catch(_){}
setTimeout(()=>{if(!SH&&!document.querySelector('#intro'))introPlay()},300);

/* ---------- كل خيار بمكان واحد ---------- */
const DESKN=matchMedia('(min-width:1024px)');
function dedupe(){const pc=DESKN.matches,root=document.documentElement;root.classList.toggle('nav-pc',pc);
  /* الكمبيوتر: اللي بالقائمة الجانبية ما يتكرر بالمزيد */
  const inSb=new Set([...document.querySelectorAll('#sbar .sbi[data-sbk]')].map(b=>b.dataset.sbk));
  document.querySelectorAll('#v-more [data-go],#v-more [data-sheet]').forEach(b=>{const k=b.dataset.go||b.dataset.sheet;b.classList.toggle('dupnav',pc&&inSb.has(k))});
  /* الجوال: فتلة موجودة بتبويب الرئيسية، فما نكررها بالمزيد */
  document.querySelectorAll('#v-more .mfatla,#v-more [data-go=fatla]').forEach(b=>b.classList.toggle('dupnav',!pc||inSb.has('fatla')));
  /* الكمبيوتر: البحث بأعلى القائمة الجانبية فقط */
  const s=document.querySelector('#sbar .sbi[data-sbk=search]');if(s){s.classList.add('sbsearch');const top=document.querySelector('#sbar .sbday,#sbar .sbtop');const after=document.querySelector('#sbar .sbday')||top;if(after&&s.previousElementSibling!==after)after.after(s);if(!s.querySelector('kbd'))s.insertAdjacentHTML('beforeend','<kbd>Ctrl K</kbd>')}}
{const rs=renderSb;renderSb=function(...a){const r=rs.apply(this,a);try{dedupe()}catch(_){}return r}}
{const g0=go;go=function(...a){const r=g0.apply(this,a);try{dedupe()}catch(_){}return r}}
DESKN.addEventListener('change',()=>{try{dedupe()}catch(_){}});setTimeout(()=>{try{dedupe()}catch(_){}},600);

/* ---------- إصلاحات جولة الاختبار 5 ---------- */
/* البحث من أي مكان يفتح الواجهة الجديدة */
setTimeout(()=>{document.querySelectorAll('.askbar,#cmdB').forEach(a=>{a.onclick=e=>{e&&e.preventDefault&&e.preventDefault();cmdOpen()}})},300);
/* الانترو هو شاشة البداية الوحيدة (القديمة كانت تغطيه) */
{const sp=document.querySelector('#splash');if(sp)sp.remove()}
/* انتقال الصفحات بالكمبيوتر كان يضيّع الضغطات أول ربع ثانية */
try{document.startViewTransition=undefined}catch(_){}
/* البحث يلاقي السور والصلوات والوزن */
{const c0=cmdIndex;cmdIndex=function(){const R=c0();try{
  (typeof SURAH!=='undefined'?SURAH:[]).forEach((n,i)=>R.push({k:'سورة',t:'سورة '+n,s:'المصحف · '+(i+1),i:I('quran'),f:()=>{try{MQ=n;MTAB='sura'}catch(_){}go('mushaf')}}));
  ['الفجر','الظهر','العصر','المغرب','العشاء','الجمعة'].forEach(n=>R.push({k:'صلاة',t:'صلاة '+n,s:'أوقات الصلاة',i:I('mosque'),f:()=>openSheet('prayers')}));
  [['الوزن','الجسم والوزن والخصر',()=>{go('gym');setTimeout(()=>{try{setGymPane('body')}catch(_){}},60)}],['الخطوات','سجّل خطواتك',()=>{go('gym');setTimeout(()=>{try{setGymPane('body')}catch(_){}},60)}],['الماء','سجّل الماء',()=>openSheet('water')],['خطة الأكل','خطتك الغذائية',()=>{go('food')}],['برنامج التمرين','اختر أو ركّب برنامج',()=>{go('gym');setTimeout(()=>{try{setGymPane('prog')}catch(_){}},60)}],['أضف بلوك','أضف ليومك',()=>openSheet('blocks')]]
    .forEach(([t,s,f])=>R.push({k:'إجراء',t,s,i:I('sparkles'),f}))}catch(_){}return R}}
