/* ===== القائمة الجانبية للكمبيوتر — نسخة جديدة كاملة =====
   كل شي مهم بمكان واحد وبلا تمرير:
   ١. فوق: الشعار + الإعدادات + تصغير.  ٢. اليوم + البحث.
   ٣. الأقسام الأساسية (ثابتة).  ٤. المثبّت: إنت بتختاره، بتشيله، وبتعيد ترتيبه بالسحب.
   ٥. كل الأقسام: شبكة أيقونات — مرّر فوق أي وحدة واضغط الدبوس لتثبّتها.
   إذا الشاشة قصيرة القائمة بتنضغط لحالها (صفوف أقصر، بعدين بلا عناوين) بدال ما يطلع تمرير. */
Object.assign(SBALL,{
  gym:['الرياضة','dumbbell',()=>go('gym')],food:['الأكل','utensils',()=>go('food')],
  journal:['اليوميات','journal',()=>openSheet('journal')],alarms:['المنبّهات','alarm',()=>openSheet('alarms')],work:['عملي','brief',()=>openSheet('work')]});
const SB_MAIN=['today','health','life','stats'];
const SB_FIXED=new Set([...SB_MAIN,'search','settings']);
const SB_ORDER=['fatla','mushaf','browse','hisn','notes','gym','food','journal','wiki','guide','links','alarms','work','notif','apps','more'];
/* إجراءات سريعة أسفل القائمة */
const SB_QUICK=[['note','ملاحظة جديدة','pencil'],['water','كاسة مي (250 مل)','droplet'],['quran','كمّل المصحف من وين وقفت','quran'],['focus','مؤقت تركيز 25 دقيقة','alarm']];
const SB_QDO={note:()=>newNote(),water:()=>{addWater(250);toast('زدنا 250 مل مي')},quran:()=>{go('mushaf');setTimeout(()=>qrOpen(),120)},focus:()=>{startTimer(1500);toast('بلّش التركيز: 25 دقيقة')}};
function sbPins(){const u=SBC();return u.sbi.filter(x=>x[1]&&!SB_FIXED.has(x[0])&&SBALL[x[0]]).map(x=>x[0])}
function sbSetPins(keys){const u=SBC();const rest=u.sbi.filter(x=>!keys.includes(x[0])).map(x=>[x[0],SB_FIXED.has(x[0])?1:0]);
  u.sbi=[...SB_MAIN.map(k=>[k,1]),...keys.map(k=>[k,1]),...rest.filter(x=>!SB_MAIN.includes(x[0]))];saveG()}
function sbCur(){const cur=((document.querySelector('.view.on')||{}).id||'v-today').slice(2);return{cur,tab:TABOF[cur]||cur}}
/* (رقم صفحة المصحف جنب اسمه انشال: شكله مزحوم بالقائمة) */
function sbMeta(k){return ''}
const sbRow=(k,cls)=>{const[n,ic]=SBALL[k],m=sbMeta(k);return`<div class="zsb-row ${cls||''}" data-k="${k}"${cls==='pin'?' draggable="true"':''}><button type="button" class="zsb-i" data-sbk="${k}" title="${n}">${I(ic)}<span>${n}</span>${m?`<small>${m}</small>`:''}</button>${cls==='pin'?`<button type="button" class="zsb-x" data-sbunpin="${k}" aria-label="شيل ${n} من المثبّت" title="شيل من المثبّت">${I('pushpin')}</button>`:''}</div>`};
function sbSig(){const u=SBC();return u.sbm+'|'+sbPins().join(',')+'|'+Object.keys(SBALL).join(',')}
renderSb=function(){let a=$('#sbar');
  if(!a){a=document.createElement('aside');a.id='sbar';a.setAttribute('aria-label','القائمة');document.body.appendChild(a);
    const op=document.createElement('button');op.type='button';op.id='sbOpen';op.setAttribute('aria-label','أظهر القائمة');op.innerHTML=I('list');document.body.appendChild(op)}
  const sig=sbSig();
  if(a.dataset.sig!==sig||!a.querySelector('.zsb')){a.dataset.sig=sig;const pins=sbPins();const tools=SB_ORDER.filter(k=>SBALL[k]&&!pins.includes(k));
    a.innerHTML=`<div class="zsb">
      <div class="zsb-top"><span class="zlogo sbl" role="img" aria-label="زوّادة"><b>زوّادة</b></span>
        <button type="button" class="zsb-ib sbm" data-sbmode title="صغّر القائمة" aria-label="صغّر أو كبّر القائمة">${I('chev')}</button></div>
      <div id="sbDay" class="sbday"></div>
      <button type="button" class="zsb-search" data-sbk="search" title="البحث">${I('search')}<span>البحث</span><kbd>Ctrl K</kbd></button>
      <nav class="zsb-nav" aria-label="الأقسام">
        <div class="zsb-g zsb-main">${SB_MAIN.map(k=>sbRow(k)).join('')}</div>
        <div class="zsb-g zsb-pins"><div class="zsb-h"><span>المثبّت</span><small>اسحب لترتّب</small></div>
          <div class="zsb-pl">${pins.map(k=>sbRow(k,'pin')).join('')||'<p class="zsb-empty">مرّر فوق أي أيقونة تحت واضغط الدبوس</p>'}</div></div>
        ${tools.length?`<div class="zsb-g zsb-all"><div class="zsb-h"><span>كل الأقسام</span></div>
          <div class="zsb-grid">${tools.map(k=>{const[n,ic]=SBALL[k];return`<div class="zsb-t" data-k="${k}"><button type="button" class="zsb-ti" data-sbk="${k}" title="${n}" aria-label="${n}">${I(ic)}</button><button type="button" class="zsb-p" data-sbpin="${k}" title="ثبّت ${n}" aria-label="ثبّت ${n}">${I('pushpin')}</button></div>`}).join('')}</div></div>`:''}
      </nav>
      <div class="zsb-quick" role="group" aria-label="إجراءات سريعة">${SB_QUICK.map(([k,n,ic])=>`<button type="button" data-sbq="${k}" title="${n}" aria-label="${n}">${I(ic)}</button>`).join('')}<button type="button" class="zsb-set" data-sbk="settings" title="الإعدادات" aria-label="الإعدادات">${I('settings')}</button></div></div>`;
    try{placeDayNav()}catch(_){}requestAnimationFrame(sbFitH)}
  sbMark();try{dedupe()}catch(_){}};
/* المحدد: لون القسم بدون مؤشر منزلق */
function sbMark(){const a=$('#sbar');if(!a)return;const{cur,tab}=sbCur();const rows=[...a.querySelectorAll('[data-sbk]')];
  const exact=rows.some(b=>b.dataset.sbk===cur&&!b.closest('.zsb-main'));
  rows.forEach(b=>{const k=b.dataset.sbk;const on=exact?k===cur:(k===cur||k===tab||(k==='health'&&(cur==='gym'||cur==='food'))||(k==='life'&&cur==='notes'&&!rows.some(x=>x.dataset.sbk==='notes')));
    (b.closest('.zsb-row,.zsb-t')||b).classList.toggle('on',on);if(on)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
  /* لما تكون بقسم فرعي (الأكل أو الرياضة) القسم الأب بالرئيسية بيبيّن إنك جوّاته — لون بلا توهج */
  const par=exact&&(cur==='gym'||cur==='food')?'health':exact&&cur==='notes'?'life':'';a.querySelectorAll('.zsb-main .zsb-row').forEach(r=>r.classList.toggle('in',r.dataset.k===par));
  a.querySelectorAll('.zsb-row small').forEach(s=>{const k=s.closest('[data-k]').dataset.k,m=sbMeta(k);if(s.textContent!==m)s.textContent=m})}
/* بلا تمرير: إذا ما ساع، صفوف أقصر، وبعدين بلا عناوين، وبعدين شبكة أصغر */
function sbFitH(){const a=$('#sbar');if(!a||!ZW_DESK.matches)return;const z=a.querySelector('.zsb');if(!z)return;
  a.classList.remove('zt1','zt2','zt3');const nv=z.querySelector('.zsb-nav');const over=()=>nv.scrollHeight>nv.clientHeight+1||z.scrollHeight>z.clientHeight+1;
  for(const c of ['zt1','zt2','zt3','zt4']){if(!over())break;a.classList.add(c)}}
addEventListener('resize',()=>{clearTimeout(sbFitH._t);sbFitH._t=setTimeout(sbFitH,120)});
/* تثبيت / إزالة / ترتيب */
window.addEventListener('click',e=>{const t=e.target;
  const q=t.closest('#sbar [data-sbq]');if(q){e.preventDefault();e.stopImmediatePropagation();try{SB_QDO[q.dataset.sbq]()}catch(_){}return}
  const p=t.closest('#sbar [data-sbpin]');if(p){e.preventDefault();e.stopImmediatePropagation();const k=p.dataset.sbpin;sbSetPins([...sbPins(),k]);renderSb();
    const r=document.querySelector(`#sbar .zsb-pins [data-k="${k}"]`);if(r)r.classList.add('zsb-new');toast('ثبّتنا «'+SBALL[k][0]+'»');return}
  const x=t.closest('#sbar [data-sbunpin]');if(x){e.preventDefault();e.stopImmediatePropagation();const k=x.dataset.sbunpin;const row=x.closest('.zsb-row');
    const done=()=>{sbSetPins(sbPins().filter(y=>y!==k));renderSb();const tl=document.querySelector(`#sbar .zsb-t[data-k="${k}"]`);if(tl)tl.classList.add('zsb-new');toast('شلنا «'+SBALL[k][0]+'» من المثبّت')};
    if(row&&!matchMedia('(prefers-reduced-motion: reduce)').matches){row.classList.add('zsb-out');setTimeout(done,160)}else done();return}},true);
/* زر يمين على أي أيقونة: تثبيت أو إزالة بسرعة */
document.addEventListener('contextmenu',e=>{const b=e.target.closest('#sbar .zsb-t,#sbar .zsb-pins .zsb-row');if(!b)return;e.preventDefault();const k=b.dataset.k;
  if(b.classList.contains('zsb-t'))b.querySelector('[data-sbpin]').click();else b.querySelector('[data-sbunpin]').click()});
/* السحب لإعادة الترتيب */
{let drag=null;
  document.addEventListener('dragstart',e=>{const r=e.target.closest&&e.target.closest('#sbar .zsb-pins .zsb-row');if(!r)return;drag=r;r.classList.add('zsb-drag');try{e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',r.dataset.k)}catch(_){}});
  document.addEventListener('dragover',e=>{if(!drag)return;const l=document.querySelector('#sbar .zsb-pl');const r=e.target.closest&&e.target.closest('#sbar .zsb-pins .zsb-row');if(!l||!r||r===drag)return;e.preventDefault();
    const bx=r.getBoundingClientRect();if(e.clientY<bx.top+bx.height/2)r.before(drag);else r.after(drag)});
  document.addEventListener('dragend',()=>{if(!drag)return;drag.classList.remove('zsb-drag');const keys=[...document.querySelectorAll('#sbar .zsb-pins .zsb-row')].map(r=>r.dataset.k);drag=null;sbSetPins(keys);renderSb()})}
/* بالكمبيوتر: اللي بالقائمة ما يتكرر بصفحة المزيد */
dedupe=function(){const pc=DESKN.matches;document.documentElement.classList.toggle('nav-pc',pc);
  const inSb=new Set([...document.querySelectorAll('#sbar [data-sbk]')].map(b=>b.dataset.sbk));
  document.querySelectorAll('#v-more [data-go],#v-more [data-sheet]').forEach(b=>{const k=b.dataset.go||b.dataset.sheet;b.classList.toggle('dupnav',pc&&inSb.has(k))});
  document.querySelectorAll('#v-more .mfatla,#v-more [data-go=fatla]').forEach(b=>b.classList.toggle('dupnav',pc&&inSb.has('fatla')))};
/* التنقل: بس نحدّث المحدد (ما نعيد بناء القائمة كل مرة) */
{const g0=go;go=function(...a){const r=g0.apply(this,a);try{sbMark()}catch(_){}return r}}
/* أول تشغيل: المثبّت الافتراضي إذا ما في شي مثبت */
try{const u=SBC();if(!u.sbPinV2){u.sbPinV2=1;const had=sbPins();sbSetPins(had.length?had:['fatla','mushaf','hisn','notes'])}}catch(_){}
renderSb();
