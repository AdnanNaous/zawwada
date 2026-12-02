/* ===== الكمبيوتر كنظام: لوحة جانبية حيّة، تثبيت، وقائمة بأيقونات ===== */
const DESKQ2=matchMedia('(min-width:1280px)');
const PRN={fajr:'الفجر',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'},PRK=['fajr','dhuhr','asr','maghrib','isha'];
/* آخر حفظ: نلتقط كل حفظ للإعدادات ولليوم */
let LASTSAVE=Date.now();
{const s0=saveG;saveG=function(...a){LASTSAVE=Date.now();return s0.apply(this,a)}}
{const s1=save;save=function(...a){LASTSAVE=Date.now();return s1.apply(this,a)}}
const agoTxt=t=>{const s=Math.round((Date.now()-t)/1000);return s<10?'الآن':s<60?'قبل '+s+' ثانية':s<3600?'قبل '+Math.round(s/60)+' د':'قبل '+Math.round(s/3600)+' س'};

/* ---------- عناصر قابلة للتثبيت ---------- */
const PINV=v=>{const k=(typeof SBALL!=='undefined'&&SBALL[v])?v:({gym:'health',food:'health',notes:'notes',hisn:'hisn'})[v]||v;const s=(typeof SBALL!=='undefined'&&SBALL[k])||null;return s?{k:'v:'+v,t:(typeof PGT!=='undefined'&&PGT[v])||s[0],ic:s[1]}:null};
const pins=()=>Array.isArray(G.pins)?G.pins:(G.pins=[]);
function togglePin(v){const p=PINV(v);if(!p)return;const L=pins(),i=L.findIndex(x=>x.k===p.k);if(i>=0){L.splice(i,1);toast('شلناها من المثبّت')}else{L.push(p);toast('ثبّتناها باللوحة')}saveG();drawRail();pinBtn()}
function openPin(k){const [type,v]=k.split(':');if(type==='v')go(v);else if(type==='s')openSheet(v)}

/* ---------- اللوحة الجانبية ---------- */
function railShouldShow(){const v=curView();return DESKQ2.matches&&!['today','browse'].includes(v)}
function ensureRail(){let r=$('#wrail');if(!r){r=document.createElement('aside');r.id='wrail';r.setAttribute('aria-label','لوحتك')}
  const gs=$('#gSide'),inGym=curView()==='gym'&&gs&&getComputedStyle(gs).display!=='contents'&&gs.offsetWidth;const host=inGym?gs:(document.querySelector('main.wrap')||document.body);
  if(r.parentElement!==host)host.appendChild(r);r.classList.toggle('inside',!!inGym);document.documentElement.classList.toggle('rail-side',!!inGym);return r}
function drawRail(){const on=railShouldShow();if(!on){document.documentElement.classList.remove('rail-on','rail-side');return}const r=ensureRail();document.documentElement.classList.toggle('rail-on',!r.classList.contains('inside'));
  const now=new Date(),nm=now.getHours()*60+now.getMinutes();let P0={};try{P0=prayers(now)}catch(_){}
  const nx=PRK.find(k=>P0[k]>nm);const mins=nx?P0[nx]-nm:null;const done=k=>typeof S!=='undefined'&&S.done&&(S.done.includes(k)||S.done.includes('q-'+k));
  const pct=(()=>{const e=document.querySelector('#v-today .ring span,#ringV+div span');const n=parseInt((e&&e.textContent)||'0',10);return isNaN(n)?0:n})();
  const sk=(streakInfo()||{}).n||0;const lv=(document.querySelector('#lvl>b')||{}).textContent||'1';
  const L=pins();
  r.innerHTML=`
  <section class="wg wpr"><header>${I('mosque')}<b>${nx?PRN[nx]+' بعد':'الصلوات'}</b>${mins!=null?`<span class="wbig">${mins>=60?Math.floor(mins/60)+' س ':''}${mins%60} د</span>`:''}</header>
    <ol>${PRK.map(k=>`<li class="${done(k)?'ok':''}${k===nx?' nx':''}"><i></i><span>${PRN[k]}</span><time>${P0[k]!=null?fmt(P0[k]):''}</time></li>`).join('')}</ol></section>
  <section class="wg wday"><div class="wring" style="--p:${pct}"><b>${pct}%</b></div><div class="wst"><span>${I('flame')}<b>${sk}</b><small>سلسلة</small></span><span>${I('trophy')}<b>${esc(lv)}</b><small>مستوى</small></span></div></section>
  <section class="wg wpins"><header>${I('pushpin')}<b>المثبّت</b></header>
    <div class="wpgrid">${L.map(p=>`<button type="button" class="wpin" data-wpin="${esc(p.k)}" title="${esc(p.t)}"><span class="wpi">${I(p.ic)}</span><small>${esc(p.t)}</small></button>`).join('')}
    ${L.length<8?`<button type="button" class="wpin add" data-wpadd title="ثبّت هالصفحة"><span class="wpi">${I('plus')}</span><small>${L.some(p=>p.k==='v:'+curView())?'مثبّتة':'ثبّت هون'}</small></button>`:''}</div></section>
  <section class="wg wnote"><header>${I('note')}<b>ملاحظة سريعة</b><span class="wsv" id="wNoteSv"></span></header><textarea id="wNote" rows="4" placeholder="اكتب أي فكرة… تنحفظ لحالها" dir="auto"></textarea></section>
  <section class="wg wsave"><span class="wdot"></span><span>محفوظ تلقائياً <b id="wSaved">${agoTxt(LASTSAVE)}</b></span><small>${G.lastBk?'نسخة يومية: '+(G.lastBk===todayKey()?'اليوم':esc(G.lastBk)):''}</small></section>`;
  const ta=$('#wNote');try{ta.value=localStorage.getItem('zw:scratch')||''}catch(_){}}
document.addEventListener('input',e=>{if(e.target.id!=='wNote')return;clearTimeout(drawRail._n);const v=e.target.value;drawRail._n=setTimeout(()=>{try{localStorage.setItem('zw:scratch',v);LASTSAVE=Date.now();const s=$('#wNoteSv');if(s){s.textContent='انحفظت';s.classList.add('on');setTimeout(()=>s.classList.remove('on'),1200)}}catch(_){}},350)});
document.addEventListener('click',e=>{const p=e.target.closest('[data-wpin]');if(p){openPin(p.dataset.wpin);return}if(e.target.closest('[data-wpadd]')){togglePin(curView())}});
{const g0=go;go=function(...a){const r=g0.apply(this,a);try{drawRail();pinBtn()}catch(_){}clearTimeout(go._dr);go._dr=setTimeout(()=>{try{drawRail();pinBtn()}catch(_){}},80);return r}}
{const rt=renderToday;renderToday=function(){rt();try{if(railShouldShow()){const w=$('#wSaved');if(w)w.textContent=agoTxt(LASTSAVE)}}catch(_){}}}
setInterval(()=>{try{if(railShouldShow()&&!(document.activeElement&&document.activeElement.id==='wNote'))drawRail()}catch(_){}},30000);
setInterval(()=>{const w=$('#wSaved');if(w)w.textContent=agoTxt(LASTSAVE)},5000);
DESKQ2.addEventListener('change',()=>{try{drawRail()}catch(_){}});setTimeout(()=>{try{drawRail();pinBtn()}catch(_){}},900);

/* ---------- زر التثبيت جنب عنوان الصفحة ---------- */
function pinBtn(){const v=curView(),el=document.getElementById('v-'+v),h=el&&el.querySelector(':scope>.pgt');document.querySelectorAll('.pgpin').forEach(b=>{if(!h||b.parentElement!==h)b.remove()});if(!h||!PINV(v))return;
  let b=h.querySelector('.pgpin');if(!b){b=document.createElement('button');b.type='button';b.className='pgpin';h.appendChild(b)}const on=pins().some(p=>p.k==='v:'+v);b.classList.toggle('on',on);b.title=on?'شيلها من المثبّت':'ثبّت هالصفحة';b.setAttribute('aria-label',b.title);b.innerHTML=I('pushpin')}
document.addEventListener('click',e=>{if(e.target.closest('.pgpin')){e.stopPropagation();togglePin(curView())}});

/* ---------- القائمة الجانبية: أسفلها أيقونات بدل كلام، والمتصفح خيار أساسي ---------- */
{const rs=renderSb;renderSb=function(...a){const r=rs.apply(this,a);try{const f=document.querySelector('#sbar .sbfoot');if(f){f.classList.add('icons');f.querySelectorAll('button').forEach(b=>{const t=b.querySelector('span');if(t&&!b.title)b.title=t.textContent;if(t)b.setAttribute('aria-label',t.textContent)})}}catch(_){}return r}}
try{const u=SBC();if(!u.sbBr){u.sbBr=1;let it=u.sbi.find(x=>x[0]==='browse');if(it){it[1]=1;u.sbi.splice(u.sbi.indexOf(it),1)}else it=['browse',1];const at=u.sbi.findIndex(x=>x[0]==='fatla');u.sbi.splice(at>=0?at+1:3,0,it);saveG();renderSb()}}catch(_){}
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const el=e.target.closest&&e.target.closest('.lgrp,.mgw,.ycard,.spcard,.quests,.pnear,#wrail .wg');if(!el)return;const r=el.getBoundingClientRect();el.style.setProperty('--mx',(e.clientX-r.left)+'px');el.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});

/* ---------- القائمة الجانبية: مجموعات مرتبة بفواصل هندسية ---------- */
const SBGRP={today:0,health:0,life:0,stats:0,fatla:1,browse:1,mushaf:1,hisn:1,notes:1,wiki:1,guide:1,links:1,more:2,search:2,notif:2,apps:2,settings:2};
{const rs=renderSb;renderSb=function(...a){const r=rs.apply(this,a);try{const sb=document.querySelector('#sbar');let prev=null;sb.querySelectorAll('.sbsep').forEach(x=>x.remove());
  sb.querySelectorAll('.sbi[data-sbk]').forEach(b=>{const g=SBGRP[b.dataset.sbk]??1;if(prev!=null&&g!==prev){const s=document.createElement('i');s.className='sbsep';s.setAttribute('aria-hidden','true');b.before(s)}prev=g})}catch(_){}return r}}

/* ---------- ودجت الصلاة أسفل القائمة: الساعة + الصلوات الخمس + زخرفة شامية متحركة ---------- */
const ORN=['<svg viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1"><rect x="25" y="25" width="70" height="70"/><rect x="25" y="25" width="70" height="70" transform="rotate(45 60 60)"/><circle cx="60" cy="60" r="14"/><circle cx="60" cy="60" r="52"/></g></svg>',
 '<svg viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1">'+[0,30,60].map(r=>`<rect x="32" y="32" width="56" height="56" transform="rotate(${r} 60 60)"/>`).join('')+'<circle cx="60" cy="60" r="8"/></g></svg>',
 '<svg viewBox="0 0 120 120"><g fill="none" stroke="currentColor" stroke-width="1">'+[0,45,90,135].map(r=>`<ellipse cx="60" cy="60" rx="50" ry="18" transform="rotate(${r} 60 60)"/>`).join('')+'<circle cx="60" cy="60" r="10"/></g></svg>'];
{const st=sbStatus;sbStatus=function(){st();try{const w=document.querySelector('#sbar .sbst');if(!w)return;
  if(!w.querySelector('.sbo')){w.insertAdjacentHTML('afterbegin',`<i class="sbo a">${ORN[0]}</i><i class="sbo b">${ORN[1]}</i><i class="sbo c">${ORN[2]}</i>`)}
  let P0={};try{P0=prayers(new Date())}catch(_){}const nm=new Date().getHours()*60+new Date().getMinutes(),nx=PRK.find(k=>P0[k]>nm);
  const done=k=>typeof S!=='undefined'&&S.done&&(S.done.includes(k)||S.done.includes('q-'+k));
  let row=w.querySelector('.sbpr');if(!row){row=document.createElement('div');row.className='sbpr';w.appendChild(row)}
  row.innerHTML=PRK.map(k=>`<span class="${done(k)?'ok':''}${k===nx?' nx':''}" title="${PRN[k]} ${P0[k]!=null?fmt(P0[k]):''}"><i></i><small>${PRN[k]}</small></span>`).join('')}catch(_){}}}
setTimeout(()=>{try{sbStatus()}catch(_){}},700);
/* شعار القائمة: لوح ضبابي ومؤشر كتابة */
{const rs=renderSb;renderSb=function(...a){const r=rs.apply(this,a);try{const l=document.querySelector('#sbar .zlogo.sbl');if(l&&!l.querySelector('.zfrost')){l.insertAdjacentHTML('afterbegin','<i class="zfrost" aria-hidden="true"></i>');if(!window.__zwTyped){window.__zwTyped=1;l.insertAdjacentHTML('beforeend','<i class="zcar" aria-hidden="true"></i>')}else{const b=l.querySelector('b');if(b)b.style.animation='none'}}}catch(_){}return r}}
