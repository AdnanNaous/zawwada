/* ===== الصحة 8: صفحات واضحة بدل صفحة طويلة واحدة =====
   اليوم: تمرين اليوم وتمارينه كبطاقات تنفتح عند الضغط
   البرنامج: خطتك ومرحلتك وحجم العمل لكل عضلة والبرنامج الكامل
   المكتبة: كل التمارين
   الجسم: الخطوات والوزن والخصر */
const GPANES=[['today','اليوم','dumbbell'],['prog','البرنامج','cal'],['lib','المكتبة','book'],['body','الجسم','activity'],['food','الأكل','utensils']];
const EXOPEN=new Set();
function gymPane(){const p=UI().gp;return GPANES.some(x=>x[0]===p)&&p!=='food'?p:'today'}
function setGymPane(p){UI().gp=p;try{saveG()}catch(e){}const v=$('#v-gym');if(v)v.dataset.pane=p;
  document.querySelectorAll('#gPanes [data-gp]').forEach(b=>{const on=b.dataset.gp===p;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  if(p==='lib'){const q=$('#libQ');if(q&&DESK_OS.matches)setTimeout(()=>q.focus(),50)}}
{const v=$('#v-gym');if(v){
  const card=id=>{const el=$('#'+id);return el?el.closest('.glass.card'):null};
  const mark=(el,p)=>{if(el)el.dataset.pane=p};
  mark($('#gHero'),'today');mark(card('gPlace'),'today');mark(card('gEx'),'today');
  mark(card('gPlan'),'prog');mark(card('gVol'),'prog');mark(card('gProg'),'prog');
  mark(card('lib'),'lib');mark(card('stepIn'),'body');
  /* المرحلة تنتقل إلى البرنامج، ويبقى في اليوم اختيار البيت أو الجيم فقط */
  const ph=$('#gPhase'),pc=card('gPlan');if(ph&&pc){const c=document.createElement('div');c.className='glass card';c.dataset.pane='prog';c.innerHTML='<h3>مرحلتك</h3>';c.appendChild(ph);pc.before(c)}
  const pl=$('#gPlace');if(pl)pl.style.margin='0';
  const nav=document.createElement('div');nav.className='gpanes';nav.id='gPanes';nav.setAttribute('role','tablist');
  nav.innerHTML=GPANES.map(([k,n,i])=>`<button type="button" role="tab" data-gp="${k}">${I(i)}<span>${n}</span></button>`).join('');
  v.querySelector('.grid2').before(nav);v.dataset.pane=gymPane();setGymPane(gymPane())}}
document.addEventListener('click',e=>{const t=e.target;
  const gp=t.closest('#gPanes [data-gp],#fPanes [data-gp]');if(gp){const k=gp.dataset.gp;if(k==='food'){go('food');return}if(!$('#v-gym.on'))go('gym');setGymPane(k);return}
  const hd=t.closest('#gEx .exhd');if(hd){const ex=hd.closest('.ex'),id=ex&&ex.dataset.id;if(!id)return;
    const op=!ex.classList.contains('open');ex.classList.toggle('open',op);hd.setAttribute('aria-expanded',op);op?EXOPEN.add(id):EXOPEN.delete(id);
    if(op)setTimeout(()=>ex.scrollIntoView({block:'nearest',behavior:'smooth'}),60)}});
function decorateGym(){const box=$('#gEx');if(!box)return;const list=[...box.querySelectorAll(':scope>.ex')];let firstOpen=null;
  list.forEach((ex,idx)=>{const fb=ex.querySelector('.figb'),id=fb&&fb.dataset.exv;if(!id||ex.dataset.id)return;ex.dataset.id=id;
    const e=EXL[id],sets=ex.querySelectorAll('.set .ck').length,done=ex.querySelectorAll('.set .ck.on').length;
    const info=ex.children[1];if(!info)return;
    const h4=info.querySelector('h4'),en=info.querySelector('.en'),meta=info.querySelector('.meta');
    const hd=document.createElement('button');hd.type='button';hd.className='exhd';hd.setAttribute('aria-expanded','false');
    hd.innerHTML=`<span class="exn">${idx+1}</span><span class="ext"></span><span class="exc${done>=sets&&sets?' ok':''}">${done>=sets&&sets?I('check'):done+'/'+sets}</span>${I('chev','exch')}`;
    const tx=hd.querySelector('.ext');[h4,en,meta].forEach(x=>{if(x)tx.appendChild(x)});
    info.prepend(hd);ex.classList.toggle('done',done>=sets&&sets>0);
    if(EXOPEN.has(id))ex.classList.add('open');else if(firstOpen===null&&done<sets&&!EXOPEN.size)firstOpen=ex});
  if(firstOpen&&!box.dataset.auto){firstOpen.classList.add('open');EXOPEN.add(firstOpen.dataset.id);box.dataset.auto='1'}
  list.forEach(ex=>{const hd=ex.querySelector('.exhd');if(hd)hd.setAttribute('aria-expanded',ex.classList.contains('open'))});
  const gp=$('#gPlan');if(gp&&!gp.innerHTML.trim()){gp.innerHTML='';const n=$('#gPlanN');if(n)n.innerHTML=`<span class="gcta">${I('target')}<span>أدخل وزنك وطولك وهدفك، ونحسب لك السعرات والبروتين والخطوات المناسبة.</span></span><button class="pill pri" id="gPlanGo" style="margin-top:12px">أدخل بياناتي</button>`}
  const t=$('#gTitle');if(t){const h=t.closest('h3');if(h)h.classList.add('gsel')}}
{const rg=renderGym;renderGym=function(){rg();try{decorateGym()}catch(e){}}}
try{decorateGym()}catch(e){}
/* الأكل: سجل اليوم قبل إضافة وجبة، والأهداف تُفتح من «خطتك» */
{const lg=$('#fLog'),ad=$('#fSearch');const lc=lg&&lg.closest('.glass.card'),ac=ad&&ad.closest('.glass.card');if(lc&&ac&&ac.compareDocumentPosition(lc)&Node.DOCUMENT_POSITION_FOLLOWING)ac.before(lc)}
document.addEventListener('click',e=>{const b=e.target.closest('#gPlanGo');if(!b)return;e.stopPropagation();go('food');setTimeout(()=>{const p=$('#fProf');if(p)p.closest('.glass.card').scrollIntoView({behavior:'smooth',block:'start'})},350)},true);
/* الأكل: تصنيف المطابخ العربية فوق القائمة */
{const fs=$('#fSearch');if(fs&&!$('#fCuis')){const c=document.createElement('div');c.className='fcats';c.id='fCuis';c.style.margin='8px -16px 6px';
  c.innerHTML=CUIS.map(([k,n])=>`<button type="button" data-cu="${k}" class="${(UI().cuis||'all')===k?'on':''}"><span>${n}</span></button>`).join('');fs.after(c);
  const note=document.createElement('p');note.className='note';note.style.margin='0 0 6px';note.textContent='السعرات تقريبية لحصة معتادة، وتختلف حسب طريقة الطبخ والكمية.';c.after(note)}}
document.addEventListener('click',e=>{const b=e.target.closest('#fCuis [data-cu]');if(!b)return;UI().cuis=b.dataset.cu;saveG();document.querySelectorAll('#fCuis [data-cu]').forEach(x=>x.classList.toggle('on',x===b));try{renderFood()}catch(_){}});
/* زر مشاركة واضح في بطاقة تمرين اليوم */
function gymShareBtn(){const h=$('#gHero .ghtx');if(!h||h.querySelector('.gshare'))return;const b=document.createElement('button');b.type='button';b.className='gshare';b.setAttribute('aria-label','شارك تمرينك');b.innerHTML=I('share')+'<span>شارك</span>';h.appendChild(b)}
document.addEventListener('click',async e=>{const b=e.target.closest('.gshare');if(!b)return;const pid=GV||S.wt;
  if(dayEx(pid).some(x=>(S.w[x.id]||[]).some(s=>s&&s.d))){shareCard(pid);return}
  const pr=prog().find(p=>p.id===pid),txt=`تمريني اليوم: ${pr.n} (${pr.sub})\n`+dayEx(pid).map(x=>`• ${x.ar} · ${x.en}: ${x.sets}×${x.rep}`).join('\n')+'\n\nمن زوّادة';
  try{if(navigator.share){await navigator.share({text:txt});return}}catch(_){return}try{await navigator.clipboard.writeText(txt);toast('تم نسخ التمرين للمشاركة')}catch(_){}});
{const rg=renderGym;renderGym=function(){rg();try{gymShareBtn()}catch(e){}}}
try{gymShareBtn()}catch(e){}

/* شريط واحد للصحة في صفحة الأكل أيضاً */
{const fv=$('#v-food');if(fv&&!$('#fPanes')){const n=document.createElement('div');n.className='gpanes';n.id='fPanes';n.setAttribute('role','tablist');
  n.innerHTML=GPANES.map(([k,t,i])=>`<button type="button" role="tab" data-gp="${k}" class="${k==='food'?'on':''}" aria-selected="${k==='food'}">${I(i)}<span>${t}</span></button>`).join('');fv.prepend(n)}}

/* بطاقة التمرين: يوم الراحة واضح بدل اسم يوم البرنامج */
function heroDayLabel(){const sm=$('#gHero .ghtx>small');if(!sm)return;const gv=GV||S.wt,pr=prog().find(p=>p.id===gv),td=PDAY[D.getDay()],pl=G.place==='gym'?'في الجيم':'في البيت';
  sm.textContent=!td?`اليوم راحة · التمرين الجاي يوم ${pr.dn} · ${pl}`:td!==gv?`معاينة تمرين يوم ${pr.dn} · ${pl}`:`اليوم · ${pl}`}
{const rg=renderGym;renderGym=function(){rg();try{heroDayLabel()}catch(e){}}}
try{heroDayLabel()}catch(e){}
