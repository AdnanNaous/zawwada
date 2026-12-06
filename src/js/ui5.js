/* ---------- زوّادة 6: تنظيم، تخصيص، أداء ---------- */
/* الاسم جوّا التطبيق محايد على قد الثيم (عاجي بالغامق، فحمي بالفاتح) — الأيقونة الملوّنة للمشغّل بس */
const WORD=()=>document.documentElement.classList.contains('dark')?'icons/logo-word-dark.png':'icons/logo-word-light.png';
/* الشعار: الكلمة نفسها */
{const bi=document.querySelector('.brand i');if(bi){bi.style.background='var(--zword) center/contain no-repeat';bi.classList.add('wordi')}const sp=document.querySelector('#splash img');if(sp){sp.src=WORD();sp.classList.add('wordi')}const tb=document.querySelector('.tabbar');if(tb)tb.style.setProperty('--zi','var(--zword)')}
/* أيقونات خطية موحّدة */
const LI={settings:'<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',brush:'<path d="M14 4l6 6-9 9H5v-6z"/><path d="M12 6l6 6"/>',home:'<path d="M4 11l8-7 8 7v9a1 1 0 0 1-1 1h-5v-6h-4v6H5a1 1 0 0 1-1-1z"/>',
ai:'<path d="M12 3l1.8 4.9L19 9.7l-4.9 1.8L12 16.5l-1.8-5L5 9.7l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',save:'<path d="M5 3h11l3 3v15H5z"/><path d="M8 3v6h7V3M8 21v-7h8v7"/>',shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',reset:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>',
book:'<path d="M4 5c3-1.5 5.5-1.5 8 0v15c-2.5-1.5-5-1.5-8 0zM12 5c2.5-1.5 5-1.5 8 0v15c-3-1.5-5.5-1.5-8 0z"/>',beads:'<circle cx="12" cy="10" r="6.5" stroke-dasharray=".1 3.3" stroke-width="2.6"/><path d="M12 16.5V21M10 21h4"/>',note:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h5"/>',compass:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
flame:'<path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 2 1 3 2 3 0-3-1-5.5.5-8z"/>',link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',phone:'<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>',swap:'<path d="M7 4L3 8l4 4M3 8h14M17 20l4-4-4-4M21 16H7"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',spark:'<path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.8 2.8M16.2 16.2 19 19M5 19l2.8-2.8M16.2 7.8 19 5"/>',
lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',chev:'<path d="m15 6-6 6 6 6"/>'};
const svgI=k=>`<svg class="li" viewBox="0 0 24 24" aria-hidden="true">${LI[k]||ICONS[k]||''}</svg>`;

/* ===== قائمة «المزيد» مرتّبة بمجموعات ===== */
Object.assign(LI,{bell:'<path d="M6 9a6 6 0 0 1 12 0c0 6 2.5 7.5 2.5 7.5h-17S6 15 6 9"/><path d="M10.5 20a1.7 1.7 0 0 0 3 0"/>',pin:'<path d="M12 21s-7-6.3-7-11.5a7 7 0 0 1 14 0C19 14.7 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',badge:'<rect x="4" y="6" width="14" height="14" rx="4"/><circle cx="18" cy="6" r="3"/>',vib:'<rect x="8" y="4" width="8" height="16" rx="2"/><path d="M4 9v6M20 9v6"/>',folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',finger:'<path d="M12 11v4M8.5 8.5a5 5 0 0 1 7 0M6 12a6 6 0 0 1 .5-2.5M18 12c0 3-1 5-2.5 7M9 19c1-2 1.5-4 1.5-6.5a1.5 1.5 0 0 1 3 0"/>',key:'<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9M17 6l3 3"/>',up:'<path d="m6 15 6-6 6 6"/>',down:'<path d="m6 9 6 6 6-6"/>',palette:'<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.8 1.8-1.7 0-.5-.2-.9-.5-1.2-.3-.3-.5-.7-.5-1.2 0-.9.8-1.7 1.7-1.7H17a4 4 0 0 0 4-4c0-4.5-4-8.2-9-8.2z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10.5" cy="7.5" r="1"/><circle cx="15" cy="7.5" r="1"/>'});
{const M=document.querySelector('#v-more .menu');if(M){const btn=s=>M.querySelector(s);
  /* «المزيد» بثلاث طبقات واضحة: أماكن (خانات بأيقونة واسم) ← أدوات ← تصفّح، وبعدها الإعدادات كقائمة منفصلة */
  const G5T=[['الأساسيات',[['[data-go=din]','mosque','الدين'],['[data-go=mushaf]','quran','المصحف'],['[data-go=hisn]','beads','حصن المسلم'],['[data-sheet=khatma]','medal','ختمتي']]],
    ['أدواتك',[['[data-hub=steps]','h:steps','الخطوات'],['[data-hub=study]','h:study','الدراسة'],['[data-hub=journal]','h:journal','الدفتر'],['[data-hub=alarms]','h:alarms','المنبّهات'],['[data-hub=work]','h:work','عملي'],['[data-hub=notes]','h:notes','ملاحظاتي']]],
    ['تصفّح وتعلّم',[['[data-go=fatla]','sparkles','فتلة'],['[data-go=wiki]','book','الموسوعة'],['[data-go=guide]','compass','الدليل'],['[data-go=browse]','globe','المتصفح'],['[data-go=links]','link','روابط مهمة']]]];
  const tileIc=k=>k.startsWith('h:')?`<svg class="li" viewBox="0 0 24 24" aria-hidden="true">${(typeof HUBI!=='undefined'&&HUBI[k.slice(2)])||''}</svg>`:svgI(k);
  const tiles=document.createDocumentFragment();
  for(const[t,items]of G5T){const w=document.createElement('div');w.className='mgw mgt';const h=document.createElement('div');h.className='mgh';h.textContent=t;w.appendChild(h);const box=document.createElement('div');box.className='mtiles';
    for(const[s,ic,name]of items){const b=btn(s);if(!b)continue;b.className='mtile';b.innerHTML=`${tileIc(ic)}<b>${name}</b>`;box.appendChild(b)}w.appendChild(box);tiles.appendChild(w)}
  const G5=[['الإعدادات والتطبيق',[['[data-sheet=apps]','download'],['[data-sheet=notif]','bell'],['[data-sheet=settings]','settings'],['[data-sheet=move]','swap'],['[data-sheet=perms]','shield'],['[data-sheet=install]','phone'],['#deskInst','phone'],['[data-sheet=fb]','mail'],['[data-sheet=news]','spark']]]];
  const SUB={'[data-sheet=settings]':'الحساب، الشكل، الحفظ والنسخ','[data-sheet=install]':'يعمل دون إنترنت وبملء الشاشة','#deskInst':'في نافذة مستقلة على الكمبيوتر','[data-sheet=news]':'آخر التحديثات والإضافات'};
  const fix=(b,ic,s)=>{const sp=b.querySelector('span');if(sp){if(sp.firstChild&&sp.firstChild.nodeType===3)sp.firstChild.data=sp.firstChild.data.replace(/^[\u{1F300}-\u{1FAFF}☀-➿️\s]+/u,'').trim();sp.className='mt';let sm=sp.querySelector('small');if(sm)sm.textContent=sm.textContent.replace(/^\s*·\s*/,'');else if(s&&SUB[s])sp.insertAdjacentHTML('beforeend',`<small>${SUB[s]}</small>`)}
    b.insertAdjacentHTML('afterbegin',svgI(ic));const ch=b.lastElementChild;if(ch&&ch.textContent.trim()==='‹')ch.outerHTML=svgI('chev')};
  const frag=document.createDocumentFragment();frag.appendChild(tiles);
  for(const[t,items]of G5){const w=document.createElement('div');w.className='mgw';const h=document.createElement('div');h.className='mgh';h.textContent=t;w.appendChild(h);const box=document.createElement('div');box.className='mgb';
    for(const[s,ic]of items){const b=btn(s);if(!b)continue;fix(b,ic,s);box.appendChild(b)}w.appendChild(box);frag.appendChild(w)}
  [...M.children].forEach(c=>{if(c.tagName==='BUTTON'){fix(c,'spark');frag.lastChild.querySelector('.mgb').appendChild(c)}});M.appendChild(frag);M.classList.add('menu5')}}

/* ===== بطاقات مجمّعة (متل iOS): صفوف داخل بطاقة، وعناوين وحواشي برّاها ===== */
const zEl=(t,c,h)=>Object.assign(document.createElement(t),{className:c,innerHTML:h||''});
function zToggles(root){
  root.querySelectorAll('.row button.pill,#encT').forEach(b=>{const t=b.textContent.trim();if(b.id==='encT'||/^(مفعّل|مفعلة|مفعّلة|متوقف)( ✓)?$/.test(t)){const on=b.classList.contains('pri');b.classList.add('tgl');b.setAttribute('role','switch');b.setAttribute('aria-checked',on);b.setAttribute('aria-label',(b.closest('.row,.prm')?.querySelector('label,b')?.textContent||t).trim())}});
  root.querySelectorAll('.row select').forEach(s=>{const o=[...s.options].map(x=>x.textContent.trim());if(o.length!==2||!o.every(x=>/^(مفعّل|متوقف|نعم|ليس بعد)$/.test(x))||s.dataset.z)return;s.dataset.z=1;
    const on=(s.options[s.selectedIndex]||{}).textContent.trim();const isOn=on==='مفعّل'||on==='نعم';const b=zEl('button','pill sm tgl'+(isOn?' pri':''),isOn?'مفعّل':'متوقف');b.type='button';b.setAttribute('role','switch');b.setAttribute('aria-checked',isOn);
    const lb=s.closest('.row').querySelector('label');if(lb)b.setAttribute('aria-label',lb.textContent.trim());
    b.addEventListener('click',()=>{const want=[...s.options].find(x=>/^(مفعّل|نعم)$/.test(x.textContent.trim())===!isOn);if(want){s.value=want.value;s.dispatchEvent(new Event('change',{bubbles:true}))}});s.classList.add('hide');s.after(b)});
  root.querySelectorAll('.row>label small.note').forEach(s=>s.textContent=s.textContent.trim().replace(/^\(|\)$/g,''))}
function zCards(items){const out=document.createDocumentFragment();let card=null;const cur=()=>card||(card=out.appendChild(zEl('div','zc')));
  const flat=[];items.forEach(el=>{if(el.classList&&el.classList.contains('uip'))flat.push(...el.children);else flat.push(el)});
  for(let k=0;k<flat.length;k++){const el=flat[k];if(!el||el.nodeType!==1)continue;
    if(el.tagName==='H4'){const nx=flat[k+1],t=el.textContent.replace(/[\u{1F300}-\u{1FAFF}☀-➿️]/gu,'').trim();
      if(nx&&nx.matches&&nx.matches('.chips,.sw,.dests')){const r=zEl('div','row stk');r.appendChild(zEl('label','',t));r.appendChild(nx);cur().appendChild(r);k++;continue}
      card=null;out.appendChild(zEl('div','zh',t));continue}
    if(el.tagName==='P'&&el.classList.contains('note')){el.removeAttribute('style');if(/^لا توجد/.test(el.textContent.trim())){el.className='row zempty';cur().appendChild(el);continue}el.classList.add('zf');out.appendChild(el);card=null;continue}
    if(el.classList.contains('row')&&[...el.children].length&&[...el.children].every(c=>c.classList.contains('pill'))&&!el.querySelector('label:not(.pill)')){[...el.children].forEach(c=>{c.classList.add('zact');c.removeAttribute('style');cur().appendChild(c)});continue}
    cur().appendChild(el)}
  return out}

/* ===== الإعدادات: صفحة رئيسية وأقسام متل iOS ===== */
let SETG=null;
const SGRP=[['look','brush','عام','المظهر، الأرقام، حجم الكتابة، الحركة'],['me','user','الملف الشخصي','الاسم، الوضع، الموقع، النوم'],['today','cal','يومك','نوع اليوم، الصحيان، التمرين، المحاضرة'],['home','home','الرئيسية','ما يظهر فيها وترتيبه'],['ai','ai','الذكاء الاصطناعي','المساعد المفضّل والتحليل'],['save','save','البيانات','النسخ الاحتياطي والنقل بين الأجهزة'],['sec','shield','الأمان والخصوصية','القفل، التشفير، الصلاحيات'],['more','reset','متقدّم','إعادة الضبط وتنبيهات الكمبيوتر']];
function sgOf(el){const has=s=>el.matches(s)||el.querySelector(s);
  if(has('#uname,[data-role],#oGeo,#city,.mloc,#sleepT,#planT'))return'me';if(has('#mode,#wake,#wakeNow,#slept,#gym,#wt,#game,#lecS,#dayStart'))return'today';if(has('.uip,#fxSel'))return'look';
  if(has('#extAI,#useAI,#autoAI'))return'ai';if(has('.dests,#pickDir,#bkNow,#restore,[data-bk],#bkShare'))return'save';if(has('#deskPerm,#reset'))return'more';return null}
function groupSettings(){const B=$('#shB');if(!B||B.querySelector('.sgh'))return;const kids=[...B.children],bins={};let last=null;
  kids.forEach((el,i)=>{let g=sgOf(el);if(!g&&el.tagName==='H4'){let j=i+1;while(j<kids.length&&!(g=sgOf(kids[j])))j++}if(!g)g=last||'more';last=g;(bins[g]=bins[g]||[]).push(el)});
  /* الحركة تحت حجم الكتابة، والاستوديو بالآخر */
  const look=bins.look=bins.look||[],uip=look.find(e=>e.classList&&e.classList.contains('uip'));
  const fxRow=zEl('div','row',`<label>الحركة والتأثيرات</label><div class="seg" id="fxSel">${[['full','كاملة'],['lite','خفيفة'],['off','بدون']].map(o=>`<button data-fx="${o[0]}" class="${fxLevel()===o[0]?'on':''}">${o[1]}</button>`).join('')}</div>`);
  const szRow=uip&&uip.querySelector('[data-sz]')?.closest('.row');if(szRow)szRow.after(fxRow);else look.push(fxRow);
  const dirRow=zEl('div','row pconly',`<label>اتجاه الواجهة على الكمبيوتر</label><div class="seg" id="pcDir">${[['ltr','من اليسار'],['rtl','من اليمين']].map(o=>`<button data-pcdir="${o[0]}" class="${pcDir()===o[0]?'on':''}">${o[1]}</button>`).join('')}</div>`);if(fxRow.parentNode)fxRow.after(dirRow);else look.push(dirRow);
  B.innerHTML='';const home=zEl('div','sgh');
  home.innerHTML=`<div class="zc zl">${SGRP.map(g=>`<button data-sg="${g[0]}">${svgI(g[1])}<span class="mt">${g[2]}<small>${g[3]}</small></span>${svgI('chev')}</button>`).join('')}</div><p class="note sgfoot">زوّادة ${VERSION} · بياناتك على جهازك فقط</p>`;B.appendChild(home);
  for(const g of SGRP){const sec=zEl('section','sgs');sec.dataset.g=g[0];let L=bins[g[0]]||[];if(L[0]&&L[0].tagName==='H4')L=L.slice(1);sec.appendChild(zCards(L));B.appendChild(sec)}
  zToggles(B);showSG(false)}
const SGW=()=>matchMedia('(min-width:1024px)').matches;
function showSG(top){const B=$('#shB');if(!B.querySelector('.sgh'))return;const wide=SGW();if(wide&&!SETG)SETG=SGRP[0][0];B.querySelector('.sgh').hidden=!!SETG&&!wide;B.querySelectorAll('.sgh [data-sg]').forEach(x=>x.classList.toggle('on',x.dataset.sg===SETG));B.querySelectorAll('.sgs').forEach(s=>s.hidden=s.dataset.g!==SETG);
  const g=SGRP.find(x=>x[0]===SETG);$('#shT').textContent=g&&!wide?g[2]:'الإعدادات';
  const hd=$('#sheet .shd');let bk=hd&&hd.querySelector('.sgbk');
  if(SETG&&hd&&!wide){if(!bk){bk=zEl('button','icon sgbk',svgI('chev'));bk.type='button';bk.setAttribute('aria-label','رجوع إلى الإعدادات');bk.onclick=()=>{SETG=null;showSG(true)};hd.prepend(bk)}}else if(bk)bk.remove();
  if(top){B.scrollTop=0;const sh=$('#sheet>.glass');if(sh)sh.scrollTop=0}}
{const ds0=drawSheet;drawSheet=function(){const bk=document.querySelector('#sheet .sgbk');if(bk&&SH!=='settings')bk.remove();$('#sheet').classList.toggle('is-set',SH==='settings');ds0();if(SH==='settings'){groupSettings()}}}
{const cs0=closeSheet;closeSheet=function(){SETG=null;$('#sheet').classList.remove('is-set');const bk=document.querySelector('#sheet .sgbk');if(bk)bk.remove();cs0()}}
$('#shB').addEventListener('click',e=>{if(SH!=='settings')return;const s=e.target.closest('[data-sg]');if(s){const g=s.dataset.sg;if(g==='home'){openSheet('custom');return}if(g==='sec'){openSheet('perms');return}SETG=g||null;showSG(true);return}
  const pd=e.target.closest('[data-pcdir]');if(pd){UI().pcdir=pd.dataset.pcdir;saveG();applyPcDir();drawSheet();return}
  const fx=e.target.closest('[data-fx]');if(fx){UI().fx=fx.dataset.fx;saveG();applyFx();drawSheet()}},true);

/* ===== مستوى الحركة: كاملة / خفيفة / بدون ===== */
function fxLevel(){const u=UI();if(!u.fx&&u.fx2==='lite'&&!u.fx8){u.fx2='full';u.fx8=1}if(!u.fx&&zwLow())return'lite';return u.fx2||(u.fx2=matchMedia('(prefers-reduced-motion: reduce)').matches?'lite':'full')}
function applyFx(){const u=UI();if(u.fx&&['full','lite','off'].includes(u.fx))u.fx2=u.fx;const l=fxLevel(),r=document.documentElement;r.classList.toggle('fx-lite',l==='lite');r.classList.toggle('fx-off',l==='off')}
applyFx();
function pcDir(){return UI().pcdir||'ltr'}
function applyPcDir(){document.documentElement.classList.toggle('pc-ltr',pcDir()==='ltr')}
applyPcDir();

/* ===== تخصيص الرئيسية ===== */
const HUBK=['prs','adh','wird','gym','food','water','steps','study','journal','alarms','work','notes'];
const HUBN={prs:'الصلاة',adh:'الأذكار',wird:'الورد',gym:'التمرين',food:'الأكل',water:'الماء',steps:'الخطوات',study:'الدراسة',journal:'الدفتر',alarms:'المنبّهات',work:'عملي',notes:'ملاحظاتي'};
const SECN=[['ask','شريط البحث'],['now','الخطوة التالية'],['tl','جدول اليوم'],['side','الدفتر والمساعد']];
function hubCfg(){const u=UI();const c=u.home||{};c.order=(c.order||HUBK).filter(k=>HUBK.includes(k));HUBK.forEach(k=>{if(!c.order.includes(k))c.order.push(k)});c.main=c.main||6;c.hide=c.hide||[];c.sec=c.sec||{};
  /* تبسيط الرئيسية: الأدوات الجانبية صارت بـ«المزيد» — منخبّيها مرة وحدة، واللي بدو ياها بيرجّعها من التخصيص */
  if(!c.v2){c.v2=1;['steps','study','journal','alarms','work','notes'].forEach(k=>{if(!c.hide.includes(k)&&c.order.indexOf(k)>=c.main)c.hide.push(k)})}
  u.home=c;return c}
function applyHome(){const c=hubCfg(),hm=$('#hub .hubm'),hs=$('#hub .hubs');if(!hm||!hs)return;const all={};document.querySelectorAll('#hub [data-hub]').forEach(b=>all[b.dataset.hub]=b);
  const vis=c.order.filter(k=>!c.hide.includes(k)&&all[k]);vis.forEach((k,i)=>{const b=all[k];const isMain=i<c.main;
    if(isMain&&!b.classList.contains('hubt')||!isMain&&!b.classList.contains('hubx')){const nb=document.createElement('button');nb.dataset.hub=k;nb.style.cssText=b.style.cssText;const ic=b.querySelector('.hi>svg:not(.hr)'),t=b.querySelector('b'),s=b.querySelector('small');
      nb.className=isMain?'hubt':'hubx';nb.innerHTML=isMain?`<span class="hi">${b.querySelector('.hr')?b.querySelector('.hr').outerHTML:''}${ic?ic.outerHTML:''}</span><b>${t?t.textContent:''}</b><small>${s?s.textContent:''}</small>`:`<span class="hi sm">${ic?ic.outerHTML:''}</span><span><b>${t?t.textContent:''}</b><small>${s?s.textContent:''}</small></span>`;all[k]=nb}
    (isMain?hm:hs).appendChild(all[k])});Object.keys(all).forEach(k=>{if(c.hide.includes(k))all[k].remove()});hs.hidden=!hs.children.length;
  document.querySelectorAll('#hub .hv').forEach(c0=>{c0.classList.toggle('z',/100\b/.test(c0.style.strokeDashoffset||'')&&+c0.style.strokeDashoffset>=100)});
  const S5=c.sec,set=(sel,k)=>{const e=document.querySelector(sel);if(e)e.hidden=S5[k]===false};set('#v-today .askbar','ask');set('#v-today .now','now');{const tl=$('#tl');if(tl){const card=tl.closest('.card');if(card)card.hidden=S5.tl===false}}{const g=document.querySelector('#v-today .grid2>div:last-child');if(g)g.hidden=S5.side===false}}
/* أقسامك: اختصارات للأقسام الجانبية (الجدول والدراسة والدفتر…) تحت البطاقات الكبيرة — خانات متساوية، بس اللي مش ظاهر فوق */
const HSIDE=[['data-hsc="plan"','i:cal','الجدول'],['data-hub="study"','h:study','الدراسة'],['data-hub="journal"','h:journal','الدفتر'],['data-hub="notes"','h:notes','ملاحظاتي'],
  ['data-hub="alarms"','h:alarms','المنبّهات'],['data-hub="steps"','h:steps','الخطوات'],['data-sheet="khatma"','i:medal','ختمتي'],['data-go="wiki"','i:book','الموسوعة']];
function homeSide(){const hub=$('#hub'),card=hub&&(hub.closest('.glass.card')||hub);if(!card)return;let w=$('#hSide');
  if(!w){w=document.createElement('nav');w.id='hSide';w.className='hside';w.dataset.hpane='ov';w.setAttribute('aria-label','أقسامك');card.after(w)}
  const ic=k=>k.startsWith('h:')?`<svg class="ic" viewBox="0 0 24 24" aria-hidden="true">${(typeof HUBI!=='undefined'&&HUBI[k.slice(2)])||''}</svg>`:I(k.slice(2));
  const L=HSIDE.filter(([a])=>{const m=a.match(/^data-hub="(\w+)"/);return!m||!hub.querySelector(`[data-hub="${m[1]}"]`)});
  const sig=L.map(x=>x[2]).join();if(w._s===sig)return;w._s=sig;
  w.innerHTML=`<h3 class="hside-h">أقسامك</h3><div class="hside-g">${L.map(([a,k,t])=>`<button type="button" class="hside-b" ${a}>${ic(k)}<b>${t}</b></button>`).join('')}</div>`}
document.addEventListener('click',e=>{if(e.target.closest('[data-hsc=plan]')){setHomePane('plan');window.scrollTo({top:0,behavior:'smooth'})}});
{const rt0=renderToday;renderToday=function(){rt0();applyHome();try{homeSide()}catch(_){}}}
function drawCustom(B){const c=hubCfg();$('#shT').textContent='تخصيص الرئيسية';const sw=(on,attr,lab)=>`<button type="button" class="pill sm tgl${on?' pri':''}" role="switch" aria-checked="${on}" aria-label="${lab}" ${attr}>${on?'ظاهر':'مخفي'}</button>`;
  B.innerHTML=`<p class="note zf zlead">اختر ما يظهر في الرئيسية ورتّبه كما تحب. أول ${c.main} عناصر ظاهرة تظهر كبيرة.</p>
  <div class="zc"><div class="row"><label>عدد العناصر الكبيرة</label><div class="seg">${[3,6,9].map(n=>`<button data-hm="${n}" class="${c.main===n?'on':''}">${n}</button>`).join('')}</div></div></div>
  <div class="zh">الترتيب</div>
  <ol class="hord zc">${(()=>{let v=0;return c.order.map((k,i)=>{const hid=c.hide.includes(k),big=!hid&&v++<c.main;return`<li class="${hid?'off':''}"><span class="hn${big?' on':''}" title="${big?'كبير':'صغير'}"></span><b>${HUBN[k]}</b><span class="hb"><button data-mv="${k}:-1" aria-label="فوق" ${i?'':'disabled'}>${svgI('up')}</button><button data-mv="${k}:1" aria-label="تحت" ${i<c.order.length-1?'':'disabled'}>${svgI('down')}</button>${sw(!hid,`data-hd="${k}"`,HUBN[k])}</span></li>`}).join('')})()}</ol>
  <p class="note zf">النقطة الممتلئة تعني أن العنصر يظهر كبيراً.</p>
  <div class="zh">أقسام الصفحة</div>
  <div class="zc">${SECN.map(s=>`<div class="row"><label>${s[1]}</label>${sw(c.sec[s[0]]!==false,`data-sc="${s[0]}"`,s[1])}</div>`).join('')}
  <div class="row"><label for="startV">الصفحة عند الفتح</label><select id="startV">${[['today','اليوم'],['gym','الرياضة'],['food','الأكل'],['stats','السجل'],['notes','ملاحظاتي']].map(o=>`<option value="${o[0]}"${(UI().start||'today')===o[0]?' selected':''}>${o[1]}</option>`).join('')}</select></div></div>
  <div class="zc"><button class="pill sm zact" id="hReset">استرجاع الترتيب الافتراضي</button></div>`}
{const ds1=drawSheet;drawSheet=function(){if(SH==='custom'){drawCustom($('#shB'));return}ds1()}}
$('#shB').addEventListener('click',e=>{if(SH!=='custom')return;const c=hubCfg(),t=e.target;let ch=0;
  const hm=t.closest('[data-hm]');if(hm){c.main=+hm.dataset.hm;ch=1}
  const mv=t.closest('[data-mv]');if(mv){const[k,d]=mv.dataset.mv.split(':'),i=c.order.indexOf(k),j=i+ +d;if(j>=0&&j<c.order.length){c.order.splice(i,1);c.order.splice(j,0,k);ch=1}}
  const hd=t.closest('[data-hd]');if(hd){const k=hd.dataset.hd,i=c.hide.indexOf(k);i<0?c.hide.push(k):c.hide.splice(i,1);ch=1}
  const sc=t.closest('[data-sc]');if(sc){const k=sc.dataset.sc;c.sec[k]=c.sec[k]===false;ch=1}
  if(t.closest('#hReset')){UI().home=null;ch=1}
  if(ch){saveG();drawSheet();renderToday()}});
$('#shB').addEventListener('change',e=>{if(e.target.id==='startV'){UI().start=e.target.value;saveG();toast('تم ✓')}});
{const st=UI().start;if(st&&st!=='today'&&!new URLSearchParams(location.search).get('go'))setTimeout(()=>go(st),50)}
renderToday();

/* ===== أوقات الصلاة بتقويم جوالك (تنبيه حقيقي حتى والتطبيق مسكّر) ===== */
function prayerICS(days){const pad=n=>String(n).padStart(2,'0'),now=new Date(),L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Zawwada//AR','CALSCALE:GREGORIAN','X-WR-CALNAME:أوقات الصلاة · زوّادة'];
  const stamp=now.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
  for(let d=0;d<days;d++){const D=new Date(now.getFullYear(),now.getMonth(),now.getDate()+d),P=prayers(D);
    for(const k of PK){const m=P[k]-(TZN?tzOff(TZN,D):TZ)*60,u=new Date(Date.UTC(D.getFullYear(),D.getMonth(),D.getDate(),0,0)+m*60000),f=x=>x.getUTCFullYear()+pad(x.getUTCMonth()+1)+pad(x.getUTCDate())+'T'+pad(x.getUTCHours())+pad(x.getUTCMinutes())+'00Z',e=new Date(u.getTime()+15*60000);
      L.push('BEGIN:VEVENT','UID:zw-'+k+'-'+f(u)+'@zawwada','DTSTAMP:'+stamp,'DTSTART:'+f(u),'DTEND:'+f(e),'SUMMARY:صلاة '+PN[k],'DESCRIPTION:حان وقت صلاة '+PN[k]+' · زوّادة','BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:صلاة '+PN[k],'TRIGGER:PT0M','END:VALARM','END:VEVENT')}}
  L.push('END:VCALENDAR');return L.join('\r\n')}
async function exportICS(){const txt=prayerICS(30),name='اوقات الصلاة '+todayKey()+'.ics',f=new File([txt],name,{type:'text/calendar'});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'أوقات الصلاة'});return}}catch(e){if(e&&e.name==='AbortError')return}
  await saveFile(name,new Blob([txt],{type:'text/calendar'}));toast('افتح الملف ليُضاف إلى التقويم')}
{
  const dp=drawPerms;drawPerms=function(B){dp(B);
  const ics=zEl('div','prm',`<i><i class="ii ii-cal"></i></i><div><b>تنبيه الصلاة والتطبيق مغلق</b><small>أضف أوقات الصلاة لـ30 يوماً إلى تقويم جوالك، فتصلك التنبيهات حتى لو كانت زوّادة مغلقة. كرّرها كل شهر.</small></div><span><button class="pill sm pri" id="icsGo">أضف</button></span>`);
  const notes=[...B.querySelectorAll(':scope>p.note')],lastN=notes[notes.length-1];if(lastN)lastN.before(ics);else B.appendChild(ics);
  const intro=notes.find(n=>/كل صلاحية/.test(n.textContent));if(intro)intro.before(zEl('h4','','صلاحيات الجهاز'));
  B.querySelectorAll('.prm>i').forEach(i=>{const c=i.querySelector('.ii'),k=c?(c.className.match(/ii-(\w+)/)||[])[1]:'';if(k)i.outerHTML=svgI(k)});
  B.querySelectorAll('.prm>span>b').forEach(b=>b.removeAttribute('style'));
  const kids=[...B.children];B.innerHTML='';B.appendChild(zCards(kids));zToggles(B)}}
function drawICS(B){$('#shT').textContent='تنبيه الصلاة والتطبيق مغلق';
  const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua),and=/Android/.test(ua);
  const step=(n,t)=>`<li><b>${n}</b><span>${t}</span></li>`;
  const how=ios?[step(1,'اضغط «نزّل ملف التقويم».'),step(2,'اختر «إضافة الكل» في التقويم.')]
    :and?[step(1,'اضغط «نزّل ملف التقويم».'),step(2,'افتح الملف من الإشعار أو من «التنزيلات».'),step(3,'اختر <b>تقويم سامسونج</b> أو أي تقويم يقبل الاستيراد.'),step('!','تطبيق <b>Google Calendar</b> على الجوال لا يفتح هذه الملفات. استوردها مرة واحدة من الكمبيوتر: calendar.google.com ← الإعدادات ← استيراد وتصدير، وستظهر في جوالك تلقائياً.')]
    :[step(1,'اضغط «نزّل ملف التقويم».'),step(2,'افتحه بـ Outlook أو تقويم Apple، أو استورده في calendar.google.com ← الإعدادات ← استيراد وتصدير.')];
  B.innerHTML=`<div class="ics-h">${I('calcheck')}<p>المتصفح لا يسمح لأي موقع بإرسال تنبيهات وهو مغلق. الحل: نضيف أوقات الصلاة لـ30 يوماً إلى تقويم جوالك، فيرنّ التقويم نفسه عند كل صلاة.</p></div>
  <ol class="ics-steps">${how.join('')}</ol>
  <button class="pill pri big" id="icsDl" style="width:100%">${I('download')} نزّل ملف التقويم</button>
  <p class="note">الأوقات محسوبة لموقعك الحالي: ${esc(locName())}. كرّرها أول كل شهر.</p>`}
$('#shB').addEventListener('click',e=>{if(e.target.closest('#icsGo')){openSheet('ics');return}if(e.target.closest('#icsDl'))exportICS()});

/* ===== رسومات التمارين: تتحرك بس لما تكون ظاهرة (أداء) ===== */
{const io=new IntersectionObserver(es=>{for(const e of es){const s=e.target;try{e.isIntersecting?s.unpauseAnimations():s.pauseAnimations()}catch(x){}}},{rootMargin:'80px'});
  const scan=()=>document.querySelectorAll('.ex svg,.libi svg,.fig svg,svg.fig').forEach(s=>{if(!s.dataset.io){s.dataset.io=1;try{s.pauseAnimations()}catch(x){}io.observe(s)}});
  let t=0;new MutationObserver(()=>{clearTimeout(t);t=setTimeout(scan,120)}).observe(document.querySelector('#v-gym')||document.body,{childList:true,subtree:true});setTimeout(scan,500)}

/* ===== الشعار كنص حيّ حاد بأي دقة (بدل الصور) ===== */
{const l=document.createElement('link');l.rel='stylesheet';l.href='https://fonts.googleapis.com/css2?family=Aref+Ruqaa+Ink:wght@700&display=swap';document.head.appendChild(l)}
const zlogo=(c='')=>`<span class="zlogo ${c}" role="img" aria-label="زوّادة"><b>زوّادة</b></span>`;
function swapLogos(){
  const bi=document.querySelector('.brand i');if(bi&&!bi.dataset.z){bi.dataset.z=1;bi.style.display='none';bi.insertAdjacentHTML('afterend',zlogo('sm'))}
  const sp=document.querySelector('#splash img');if(sp)sp.outerHTML=zlogo('xl');
  const lk=document.querySelector('#lock .lk-in img');if(lk)lk.outerHTML=zlogo('lg');
  const ob=document.querySelector('.logoA img');if(ob)ob.outerHTML=zlogo('lg');
  const tb=document.querySelector('.tabbar');if(tb&&!tb.querySelector('.zlogo'))tb.insertAdjacentHTML('afterbegin',zlogo('rail'))}
swapLogos();
{const ds2=drawSheet;drawSheet=function(){ds2();if(SH==='onb')swapLogos()}}
{const lu=lockUI;lockUI=function(){lu();swapLogos()}}
