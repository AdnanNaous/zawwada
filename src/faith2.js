/* ===== الختمة: قسم خاص — خطة بعدد أيام، ورد اليوم محسوب منها، تقدّمك، وسجل ختماتك ===== */
const KPL=[7,10,15,20,30,60];
function kInfo(){const m=MU(),k=m.k,done=k.done||0,rem=604-done,today=(typeof S!=='undefined'&&S.c&&S.c.pages)||0,D=864e5;
  const o={done,rem,pct:done/604,n:k.n||0,today,plan:k.plan||0,start:k.start||Date.now()};
  if(o.plan){const ps=k.pstart||Date.now(),el=Math.max(0,(Date.now()-ps)/D),left=Math.max(1,Math.ceil(o.plan-el));
    o.left=left;o.end=new Date(ps+o.plan*D);o.target=Math.max(1,Math.ceil((rem+today)/left));
    const exp=(k.p0||0)+(604-(k.p0||0))*Math.min(1,el/o.plan);o.diff=Math.round(done-exp)}
  return o}
function kRing(f,sz){const r=44,c=2*Math.PI*r;return`<svg viewBox="0 0 100 100" width="${sz}" height="${sz}" class="kring" aria-hidden="true"><defs><linearGradient id="kg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6cd6a0"/><stop offset="1" stop-color="#d6b36a"/></linearGradient></defs>
  <circle cx="50" cy="50" r="${r}" class="kr0"/><circle cx="50" cy="50" r="${r}" class="kr1" style="stroke-dasharray:${(c*f).toFixed(1)} ${c.toFixed(1)}"/></svg>`}
function drawKhatma(B){$('#shT').textContent='ختمتي';const o=kInfo(),m=MU(),h=(m.k.hist||[]).slice().reverse();
  const st=o.plan?(o.diff>=3?`<em class="kok">متقدّم ${o.diff} صفحة</em>`:o.diff<=-3?`<em class="kbad">متأخر ${-o.diff} صفحة</em>`:'<em class="kok">على الخطة</em>'):'';
  B.innerHTML=`<div class="khero"><div class="kring-w">${kRing(o.pct,148)}<div class="kring-c"><b>${Math.round(o.pct*100)}%</b><small>${o.done} من ٦٠٤</small></div></div>
    <div class="kmeta"><small>الختمة رقم ${o.n+1}</small><b>${o.rem} صفحة باقية</b>${o.plan?`<span>ورد اليوم <strong>${o.target}</strong> صفحة · قرأت ${o.today}</span><span>تنتهي بإذن الله ${esc(dname(o.end,{weekday:'long',day:'numeric',month:'long'}))}</span>${st}`:'<span>اختر خطة تحت، ونحسب لك ورد كل يوم</span>'}</div></div>
   <button type="button" class="pill pri big kgo" data-kread>${I('quran')} تابع من صفحة ${m.p}</button>
   <h4 class="nth">خطة الختمة</h4>
   <div class="kplans">${KPL.map(d=>`<button type="button" data-kplan="${d}" class="${o.plan===d?'on':''}"><b>${d}</b><small>يوم · ${Math.ceil(604/d)} ص</small></button>`).join('')}<button type="button" data-kplan="0" class="${o.plan?'':'on'}"><b>بلا</b><small>على راحتك</small></button></div>
   ${o.plan?`<button type="button" class="pill kset" data-kwird>اجعل ورد الختمة (${o.target} صفحة) وردي اليومي</button>`:''}
   <h4 class="nth">ختماتي ${o.n?'· '+o.n:''}</h4>
   ${h.length?`<ol class="khist">${h.map((x,i)=>`<li><i></i><b>الختمة ${h.length-i}</b><small>${esc(dname(new Date(x.end),{day:'numeric',month:'long',year:'numeric'}))}${x.start?' · خلال '+Math.max(1,Math.round((x.end-x.start)/864e5))+' يوم':''}</small></li>`).join('')}</ol>`:'<p class="note">لسا ما ختمت مع زوّادة. كل صفحة تقلبها بالمصحف تنحسب هون تلقائياً.</p>'}
   <button type="button" class="pill sm kreset" data-kreset>ابدأ ختمة جديدة من الفاتحة</button>`}
/* لما يختم: نسجّلها بالتاريخ */
{const sp=setPage;setPage=function(...a){const m=MU(),n0=m.k.n||0,st=m.k.start;const r=sp.apply(this,a);const k=MU().k;if((k.n||0)>n0){k.hist=(k.hist||[]).concat({start:st,end:Date.now()});if(k.plan){k.pstart=Date.now();k.p0=0}saveG()}return r}}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest('#sheet'))return;
  const pl=t.closest('[data-kplan]');if(pl){const m=MU(),d=+pl.dataset.kplan;m.k.plan=d;m.k.pstart=Date.now();m.k.p0=m.k.done||0;saveG();drawSheet();toast(d?'خطة ختمة '+d+' يوم':'بدون خطة');return}
  if(t.closest('[data-kwird]')){const o=kInfo();G.ppp=Math.max(1,Math.ceil(o.target/5));saveG();toast('وردك صار '+G.ppp*5+' صفحات باليوم');drawSheet();return}
  if(t.closest('[data-kread]')){closeSheet();setTimeout(()=>qrOpen(),120);return}
  if(t.closest('[data-kreset]')){if(!confirm('نبدأ ختمة جديدة من الفاتحة؟ الختمات السابقة بتضل محفوظة.'))return;const m=MU();m.k.done=0;m.k.start=Date.now();m.k.pstart=Date.now();m.k.p0=0;setPage(1,true,true);drawSheet();return}});

/* ===== رمضان: جدول يومك بالعبادات فقط ===== */
const RAMG=[['السحور','moon',[['suhoor','السحور ولو بشربة ماء','«تسحّروا فإن في السحور بركة» متفق عليه'],['niya','تبييت نيّة الصيام','']]],
  ['الفجر','sun',[['fajr','صلاة الفجر',''],['morning','أذكار الصباح','']]],
  ['النهار','book',[['fast','الصيام وحفظ اللسان والجوارح',''],['quran','وردك من القرآن','#q'],['duha','صلاة الضحى',''],['dhuhr','صلاة الظهر',''],['asr','صلاة العصر',''],['sadaqa','صدقة اليوم','ولو بالقليل']]],
  ['المغرب','sun',[['evening','أذكار المساء',''],['dua','الدعاء قبل الإفطار',''],['iftar','تعجيل الفطر على رطب أو تمر','من السنّة'],['maghrib','صلاة المغرب',''],['iftars','تفطير صائم','إن تيسّر']]],
  ['الليل','moon',[['isha','صلاة العشاء',''],['tarawih','التراويح والقيام','«من قام رمضان إيماناً واحتساباً غُفر له ما تقدم من ذنبه» متفق عليه'],['witr','الوتر',''],['istighfar','الاستغفار','']]]];
const RAM10=['العشر الأواخر','spark',[['qadr','تحرّي ليلة القدر بالقيام','بالليالي الوترية آكد'],['afw','«اللهم إنك عفوٌّ تحب العفو فاعفُ عني»','رواه الترمذي'],['itikaf','الاعتكاف','إن تيسّر']]];
const RAMZ=['قبل العيد','sparkles',[['zakat','إخراج زكاة الفطر','قبل صلاة العيد']]];
function ramInfo(){const now=new Date(),h=hijriDM(now),D=864e5;if(h.m===9)return{on:1,day:h.d,start:new Date(now-(h.d-1)*D)};
  for(let i=1;i<400;i++){const d=new Date(+now+i*D),x=hijriDM(d);if(x.m===9&&x.d===1)return{on:0,until:i,start:d}}return{on:0,until:0}}
function ramGroups(r){const g=RAMG.slice();if(!r.on||r.day>=20)g.push(RAM10);if(!r.on||r.day>=27)g.push(RAMZ);return g}
const PRI=['fajr','dhuhr','asr','maghrib','isha'];
function ramDone(id){const L=(S.ram||[]);if(L.includes(id))return true;if(PRI.includes(id)&&S.done&&S.done.includes(id))return true;
  if(id==='morning'||id==='evening'){try{return adhkarDone(S,id)}catch(_){}}if(id==='quran'){const g=Math.max(1,(G.ppp||2)*5);return(S.c&&S.c.pages||0)>=g}return false}
function drawRam(B){$('#shT').textContent='رمضان';const r=ramInfo(),G0=ramGroups(r),all=G0.flatMap(g=>g[2]),dn=all.filter(x=>ramDone(x[0])).length;
  let tm='';try{const nm=nowM();if(nm<P.fajr)tm=`<span>السحور حتى الفجر <b>${fmt(P.fajr)}</b></span>`;else if(nm<P.maghrib){const m=P.maghrib-nm;tm=`<span>الإفطار بعد <b>${m>=60?Math.floor(m/60)+' س ':''}${m%60} د</b> · ${fmt(P.maghrib)}</span>`}else tm=`<span>تقبّل الله صيامك · الفجر ${fmt(P.fajr+0)}</span>`}catch(_){}
  const days=r.on?Array.from({length:30},(_,i)=>{const k=key(new Date(+r.start+i*864e5)),d=k===VK?S:ALL[k],n=d&&d.ram?d.ram.length:0;return`<i class="${k===VK?'t ':''}${n>=12?'l':n>=6?'p2':n?'p1':''}"><small>${i+1}</small></i>`}).join(''):'';
  B.innerHTML=`<div class="rhero">${r.on?`<small>رمضان ${esc(dname(new Date(),{year:'numeric'}))}</small><b>اليوم ${r.day}</b>${tm}`:`<small>رمضان القادم</small><b>بعد ${r.until} يوم</b><span>${esc(dname(r.start,{weekday:'long',day:'numeric',month:'long'}))} تقريباً · تقدر تجرّب الجدول من هلق</span>`}
    <div class="rprog"><i style="width:${Math.round(dn/all.length*100)}%"></i></div><em>${dn} من ${all.length}</em></div>
   ${r.on?`<div class="rdays">${days}</div>`:''}
   ${G0.map(g=>`<h4 class="nth">${g[0]}</h4><div class="rlist">${g[2].map(x=>{const ok=ramDone(x[0]);return`<button type="button" class="rck${ok?' on':''}" data-ram="${x[0]}" aria-pressed="${ok}"><span class="rbox">${ok?I('check'):''}</span><span><b>${esc(x[1])}</b>${x[2]&&x[2]!=='#q'?`<small>${esc(x[2])}</small>`:x[2]==='#q'?`<small>${(S.c&&S.c.pages)||0} من ${Math.max(1,(G.ppp||2)*5)} صفحات</small>`:''}</span></button>`}).join('')}</div>`).join('')}
   <button type="button" class="pill kset" data-kplan30>ختمة رمضان: ٢٠ صفحة باليوم = ختمة بثلاثين يوم</button>`}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest('#sheet'))return;
  const b=t.closest('[data-ram]');if(b){const id=b.dataset.ram;if(id==='quran'){closeSheet();setTimeout(()=>qrOpen(),120);return}S.ram=S.ram||[];const i=S.ram.indexOf(id);if(i>=0)S.ram.splice(i,1);else{S.ram.push(id);try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}}save();drawSheet();return}
  if(t.closest('[data-kplan30]')){const m=MU();m.k.plan=30;m.k.pstart=Date.now();m.k.p0=m.k.done||0;G.ppp=4;saveG();toast('خطة ختمة ٣٠ يوم، وردك ٢٠ صفحة');SH='khatma';drawSheet();return}});
{const ds=drawSheet;drawSheet=function(...a){if(SH==='khatma'){drawKhatma($('#shB'));return}if(SH==='ramadan'){drawRam($('#shB'));return}return ds.apply(this,a)}}
if(!ICONS.check)ICONS.check='<path d="M5 12.5l4.5 4.5L19 7.5"/>';

/* المداخل: صفحة العبادة، بطاقة بالمصحف، وبطاقة رمضان بالرئيسية تفتح الجدول */
{const rl=renderLife;renderLife=function(...a){const r=rl.apply(this,a);try{const B=$('#lifeB');if(B&&LIFEP!=='plan'&&!B.querySelector('[data-sheet=ramadan]')){const ri=ramInfo(),o=kInfo();
  B.insertAdjacentHTML('afterbegin',`<h3 class="sttl">مواسم وختمة</h3><div class="lgrp">${ROW('data-sheet="khatma"','book','ختمتي',(o.plan?'ورد اليوم '+o.target+' صفحة · ':'')+Math.round(o.pct*100)+'% من الختمة',false)}${ROW('data-sheet="ramadan"','moon','رمضان',ri.on?'اليوم '+ri.day+' من رمضان · جدولك':'بعد '+ri.until+' يوم · جدول يومك بالعبادات',false)}</div>`)}}catch(_){}return r}}
{const rm=renderMushaf;renderMushaf=function(...a){const r=rm.apply(this,a);try{const sd=document.querySelector('#v-mushaf .mside');if(sd&&!sd.querySelector('.kcard')){const o=kInfo();
  sd.insertAdjacentHTML('beforeend',`<button type="button" class="kcard" data-sheet="khatma">${kRing(o.pct,54)}<span><small>ختمتي${o.n?' · ختمت '+o.n:''}</small><b>${o.plan?'ورد اليوم '+o.target+' صفحة':Math.round(o.pct*100)+'% · '+o.rem+' صفحة باقية'}</b><em>${o.plan?'خطة '+o.plan+' يوم':'اختر خطة ختمة'}</em></span>${I('chev')}</button>`)}}catch(_){}return r}}
document.addEventListener('click',e=>{const c=e.target.closest('#v-today .sday');if(c&&document.documentElement.dataset.sday==='ram'){e.stopPropagation();openSheet('ramadan')}},true);
{const c0=cmdIndex;cmdIndex=function(){const R=c0();R.push({k:'صفحة',t:'ختمتي',i:I('book'),f:()=>openSheet('khatma')},{k:'صفحة',t:'رمضان',i:I('moon'),f:()=>openSheet('ramadan')});return R}}
