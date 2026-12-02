/* ===== زوّادة حيّة: جماليات مرتبطة بمعنى (يومك، صلاتك، إنجازك، هويتك) ===== */
const AL_RM=matchMedia('(prefers-reduced-motion: reduce)');
const alOn=()=>!AL_RM.matches&&!document.documentElement.classList.contains('fx-off');
const alFull=()=>alOn()&&!document.documentElement.classList.contains('fx-lite');

/* ---------- 1) سماء بطاقة الصلاة تتبع وقتك الحقيقي ---------- */
function skyPhase(){try{const now=new Date(),nm=now.getHours()*60+now.getMinutes(),p=prayers(now);
  const f=p.fajr,sr=p.sunrise,dh=p.dhuhr,as=p.asr,mg=p.maghrib,is=p.isha;
  if(nm<f-20||nm>=is+40)return'night';if(nm<sr)return'fajr';if(nm<sr+60)return'sunrise';if(nm<dh-60)return'morning';
  if(nm<as)return'noon';if(nm<mg-35)return'asr';if(nm<mg+15)return'sunset';if(nm<is+40)return'dusk';return'night'}catch(_){return'noon'}}
function applySky(){const h=document.querySelector('#v-today .glass.hero');if(!h)return;let s=h.querySelector(':scope>.hsky');
  if(!s){s=document.createElement('div');s.className='hsky';s.setAttribute('aria-hidden','true');s.innerHTML='<i class="stars"></i><i class="sun"></i>';h.prepend(s)}
  const ph=skyPhase();if(h.dataset.sky!==ph)h.dataset.sky=ph}
{const rt=renderToday;renderToday=function(){rt();try{applySky()}catch(_){}}}
setInterval(()=>{try{applySky()}catch(_){}},60000);setTimeout(()=>{try{applySky()}catch(_){}},400);

/* ---------- 2) لحظة دخول وقت الصلاة ---------- */
{let last='';const watch=()=>{const n=document.querySelector('#nxN');if(!n)return setTimeout(watch,800);
  new MutationObserver(()=>{const t=n.textContent;if(last&&t!==last&&alOn()){const h=n.closest('.glass.hero');if(h){h.classList.remove('pentry');void h.offsetWidth;h.classList.add('pentry');setTimeout(()=>h.classList.remove('pentry'),2600)}
    try{navigator.vibrate&&navigator.vibrate([18,60,18])}catch(_){}}last=t}).observe(n,{childList:true,characterData:true,subtree:true});last=n.textContent};watch()}

/* ---------- 3) النجمة الثمانية ترسم نفسها عند الإنجاز ---------- */
const KHT='<svg viewBox="0 0 60 60" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect class="k1" x="16" y="16" width="28" height="28" pathLength="100"/><rect class="k2" x="16" y="16" width="28" height="28" transform="rotate(45 30 30)" pathLength="100"/><circle class="k3" cx="30" cy="30" r="6" pathLength="100"/><circle class="k4" cx="30" cy="30" r="27" pathLength="100"/></g></svg>';
function reattach(el){if(!el||el.isConnected)return el;const d=el.dataset||{};const q=d.p?`#prs [data-p="${d.p}"]`:d.prt?`[data-prt="${d.prt}"]`:d.main?`[data-main="${d.main}"]`:d.item?`[data-item="${d.item}"] .ck`:d.hub?`[data-hub="${d.hub}"]`:null;return q?document.querySelector(q):null}
function khatamAt(el,big){el=reattach(el);if(!el||!alOn())return;const b=el.getBoundingClientRect();if(!b.width)return;const s=document.createElement('i');s.className='kdraw'+(big?' big':'');s.innerHTML=KHT;
  s.style.left=(b.left+b.width/2)+'px';s.style.top=(b.top+b.height/2)+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),1300);woodTick(big?2:1)}
try{starBurst=function(el){khatamAt(el,true)}}catch(_){}
document.addEventListener('click',e=>{let c=e.target.closest('.ck,[data-main]');if(!c)return;const li0=c.closest('[data-item]'),id=c.dataset.main||(li0&&li0.dataset.item);setTimeout(()=>{let el=c.isConnected?c:(id?document.querySelector(`[data-item="${id}"] .ck,[data-main="${id}"]`):null);if(!el)return;const li=el.closest('li,[data-item]');const done=(li&&li.classList.contains('done'))||el.classList.contains('on')||el.getAttribute('aria-checked')==='true'||(typeof S!=='undefined'&&id&&S.done&&S.done.includes(id));if(done)khatamAt(el)},90)},true);

/* ---------- 4) وردة السلسلة: تكبر مع أيامك (8 ← 16 ← 24 رأس) ---------- */
function rosette(n,size){const L=n>=30?3:n>=7?2:n>=1?1:0,c=size/2,R=size*.46;let g='';
  const star=(r,rot,cls)=>`<g class="${cls}" transform="rotate(${rot} ${c} ${c})"><rect x="${c-r*.7071}" y="${c-r*.7071}" width="${r*1.4142}" height="${r*1.4142}" pathLength="100"/><rect x="${c-r*.7071}" y="${c-r*.7071}" width="${r*1.4142}" height="${r*1.4142}" transform="rotate(45 ${c} ${c})" pathLength="100"/></g>`;
  g+=`<circle cx="${c}" cy="${c}" r="${R}" class="rg0" pathLength="100"/>`;
  g+=star(R*.62,0,'rg1');if(L>=2)g+=star(R*.8,22.5,'rg2');if(L>=3)g+=star(R*.92,11.25,'rg3')+star(R*.92,33.75,'rg3');
  g+=`<circle cx="${c}" cy="${c}" r="${R*.18}" class="rg0" pathLength="100"/>`;
  return`<svg class="rosette L${L}" viewBox="0 0 ${size} ${size}" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round">${g}</g></svg>`}
function placeRosette(){const ph=document.querySelector('#prog .phero');if(!ph)return;const n=(streakInfo()||{}).n||0;let r=ph.querySelector('.rosw');
  if(!r){r=document.createElement('div');r.className='rosw';ph.prepend(r)}const key='n'+(n>=30?3:n>=7?2:n>=1?1:0);if(r.dataset.k!==key){r.dataset.k=key;r.innerHTML=rosette(n,220)}
  r.title=n>=30?'وردة كاملة: 30 يوم وأكثر':n>=7?'وردة 16 رأس: أسبوع وأكثر':n>=1?'نجمة 8 رؤوس: بداية سلسلتك':'ابدأ سلسلتك اليوم'}
{const g0=go;go=function(...a){const r=g0.apply(this,a);if(a[0]==='stats')setTimeout(()=>{try{placeRosette();const w=document.querySelector('#prog .rosw');if(w){w.classList.remove('draw');void w.offsetWidth;w.classList.add('draw')}}catch(_){}},60);return r}}
setTimeout(()=>{try{placeRosette()}catch(_){}},900);

/* ---------- 5) لمعة الصدف على الأوسمة المفتوحة ---------- */
function pearl(root){(root||document).querySelectorAll('.ach.ok>svg:not(.pw *)').forEach(s=>{if(s.parentElement.classList.contains('pw'))return;const w=document.createElement('span');w.className='pw';s.replaceWith(w);w.appendChild(s)})}
new MutationObserver(()=>{clearTimeout(pearl._t);pearl._t=setTimeout(()=>pearl(),80)}).observe(document.body,{subtree:true,childList:true});
document.addEventListener('pointermove',e=>{const a=e.target.closest&&e.target.closest('.ach.ok,.pnear');if(!a)return;const r=a.getBoundingClientRect();a.style.setProperty('--px',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');a.style.setProperty('--py',((e.clientY-r.top)/r.height*100).toFixed(1)+'%')},{passive:true});

/* ---------- 6) أرقام تتدحرج بدل ما تقفز ---------- */
const ROLLSEL='#nxL,#fire>b,#lvl>b,#hub .hubt small,#hub .hubx small,.quests .qn,#prog .phero b';
const RPREV=new Map();
const rkey=el=>{const h=el.closest('[data-hub]');return(h?'hub:'+h.dataset.hub+':'+el.tagName:'')||(el.id?'#'+el.id:'')||(el.parentElement&&el.parentElement.id?'#'+el.parentElement.id+'>'+el.tagName:'')||null};
function rollOne(el,prev){const t=el.textContent;if(prev==null||prev===t)return;const E=c=>c.replace(/[<&>]/g,m=>({'<':'&lt;','&':'&amp;','>':'&gt;'})[m]);let h='',k=0,i=0;
  const re=/\d[\d\/.,:%٫]*/g;let m,last=0;while((m=re.exec(t))){h+=E(t.slice(last,m.index));let run='';for(let j=0;j<m[0].length;j++){const ch=m[0][j],pi=m.index+j;run+=/\d/.test(ch)&&ch!==prev[pi]?`<span class="rd" style="--d:${Math.min(k++,6)*30}ms">${ch}</span>`:E(ch)}
    h+=`<span class="rnum">${run}</span>`;last=m.index+m[0].length}h+=E(t.slice(last));if(!k)return;el._rolling=1;el.innerHTML=h;el._rolling=0}
function rollScan(animate){document.querySelectorAll(ROLLSEL).forEach(el=>{if(el._rolling)return;const k=rkey(el);if(!k)return;const t=el.textContent;if(animate&&alOn())rollOne(el,RPREV.get(k));RPREV.set(k,t)})}
{let tm=0;new MutationObserver(ms=>{if(ms.every(m=>m.target.closest&&m.target.closest('.rd')))return;cancelAnimationFrame(tm);tm=requestAnimationFrame(()=>rollScan(true))}).observe(document.querySelector('main')||document.body,{subtree:true,childList:true,characterData:true});setTimeout(()=>rollScan(false),600)}

/* ---------- 7) الفراغ برسمة هندسية بدل جملة باهتة ---------- */
const EMPTYRX=/^(لم تسجّل شيئاً بعد|لا يوجد|لا توجد|ما في |لسا ما |لم تضف|لا شيء)/;
function emptyArt(){document.querySelectorAll('main p,main .note,main .empty,.sheet p.note,main li.empty').forEach(p=>{if(p.classList.contains('emptyg')||p.children.length>1)return;const t=p.textContent.trim();if(t.length>90||!EMPTYRX.test(t))return;p.classList.add('emptyg')})}
new MutationObserver(()=>{clearTimeout(emptyArt._t);emptyArt._t=setTimeout(emptyArt,150)}).observe(document.body,{subtree:true,childList:true});setTimeout(emptyArt,800);

/* ---------- 8) عمق الخريطة: تتحرك مع الماوس أو ميلان الجوال ---------- */
{let tx=0,ty=0,cx=0,cy=0,raf=0;const tick=()=>{raf=0;cx+=(tx-cx)*.12;cy+=(ty-cy)*.12;const cv=document.querySelector('#v-today .glass.hero canvas.pmap');if(cv)cv.style.transform=`translate3d(${cx.toFixed(2)}px,${cy.toFixed(2)}px,0) scale(1.04)`;
    const s=document.querySelector('#v-today .glass.hero .hsky .sun');if(s)s.style.translate=`${(-cx*1.6).toFixed(1)}px ${(-cy*1.6).toFixed(1)}px`;if(Math.abs(tx-cx)>.05||Math.abs(ty-cy)>.05)raf=requestAnimationFrame(tick)};
  const set=(x,y)=>{if(!alFull())return;tx=Math.max(-1,Math.min(1,x))*7;ty=Math.max(-1,Math.min(1,y))*5;if(!raf)raf=requestAnimationFrame(tick)};
  document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse')return;const h=e.target.closest&&e.target.closest('#v-today .glass.hero');if(!h){if(tx||ty)set(0,0);return}const r=h.getBoundingClientRect();set((e.clientX-r.left)/r.width*2-1,(e.clientY-r.top)/r.height*2-1)},{passive:true});
  if('DeviceOrientationEvent' in window&&typeof DeviceOrientationEvent.requestPermission!=='function'){let b0=null,g0=null;addEventListener('deviceorientation',e=>{if(e.beta==null||!document.querySelector('#v-today.on'))return;if(b0==null){b0=e.beta;g0=e.gamma}set(-(e.gamma-g0)/25,-(e.beta-b0)/25)},{passive:true})}}

/* ---------- 9) أيام خاصة: الجمعة، رمضان، العيد (بالسنّة والتقويم الرسمي) ---------- */
function hijriDM(d){try{const p=new Intl.DateTimeFormat('en-u-ca-islamic-umalqura',{day:'numeric',month:'numeric'}).formatToParts(d);return{d:+p.find(x=>x.type==='day').value,m:+p.find(x=>x.type==='month').value}}catch(_){return{d:0,m:0}}}
function specialDay(){const now=new Date(),h=hijriDM(now),dow=now.getDay();
  if((h.m===10&&h.d<=3)||(h.m===12&&h.d>=10&&h.d<=13))return{k:'eid',t:'عيد مبارك',s:'تقبّل الله منا ومنكم',i:'sparkles'};
  if(h.m===9){let s='';try{const p=prayers(now),nm=now.getHours()*60+now.getMinutes();if(nm<p.maghrib){const m=p.maghrib-nm;s='إفطارك بعد '+(m>=60?Math.floor(m/60)+' س ':'')+(m%60)+' د'}else if(nm<p.fajr+1440&&nm>p.isha)s='السحور قبل الفجر '+fmt(p.fajr);else s='تقبّل الله صيامك'}catch(_){}return{k:'ram',t:'رمضان مبارك',s,i:'moon'}}
  if(h.m===12&&h.d>=1&&h.d<=9)return{k:'dhul',t:'عشر ذي الحجة',s:h.d===9?'يوم عرفة: صيامه يكفّر السنة الماضية والباقية':'أفضل أيام الدنيا: أكثر من الذكر والعمل الصالح',i:'sparkles'};
  if(dow===5)return{k:'fri',t:'يوم الجمعة',s:'سورة الكهف، والإكثار من الصلاة على النبي ﷺ',i:'quran',go:'kahf'};
  return null}
function placeSpecial(){const h=document.querySelector('#v-today .glass.hero');if(!h)return;const sd=specialDay();let c=document.querySelector('#v-today .sday');
  document.documentElement.dataset.sday=sd?sd.k:'';if(!sd){if(c)c.remove();return}
  if(!c){c=document.createElement('button');c.type='button';c.className='sday';h.before(c)}
  c.dataset.k=sd.k;c.innerHTML=`<span class="sdi">${I(sd.i)}</span><span><b>${esc(sd.t)}</b><small>${esc(sd.s||'')}</small></span>${sd.go?I('chev'):''}`}
document.addEventListener('click',e=>{const c=e.target.closest('#v-today .sday[data-k=fri]');if(!c)return;try{MQ='الكهف';MTAB='sura'}catch(_){}go('mushaf')});
{const rt=renderToday;renderToday=function(){rt();try{placeSpecial()}catch(_){}}}
setTimeout(()=>{try{placeSpecial()}catch(_){}},500);setInterval(()=>{try{if(document.documentElement.dataset.sday==='ram')placeSpecial()}catch(_){}},60000);

/* ---------- 10) صوت خشبي ناعم للإنجاز (اختياري، متوقف افتراضياً) ---------- */
function woodTick(n){if(!G.fxSnd)return;try{const c=actx();if(!c)return;const t=c.currentTime;for(let i=0;i<(n||1);i++){const o=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();
  o.type='triangle';o.frequency.setValueAtTime(i?1180:880,t+i*.09);o.frequency.exponentialRampToValueAtTime(i?760:520,t+i*.09+.12);f.type='lowpass';f.frequency.value=2400;
  g.gain.setValueAtTime(0,t+i*.09);g.gain.linearRampToValueAtTime(.16,t+i*.09+.006);g.gain.exponentialRampToValueAtTime(.0008,t+i*.09+.22);o.connect(f);f.connect(g);g.connect(c.destination);o.start(t+i*.09);o.stop(t+i*.09+.25)}}catch(_){}}
{const ds=drawSheet;drawSheet=function(){ds();try{if(SH==='notif'){const B=$('#shB');const row=B&&B.querySelector('[data-nt=snd]');const it=row&&row.closest('.ntit');if(it&&!B.querySelector('[data-fxsnd]')){it.insertAdjacentHTML('afterend',`<div class="ntit"><div><b>صوت الإنجاز</b><small>طقة خشبية خفيفة لما تخلّص صلاة أو مهمة</small></div><button type="button" class="pill sm tgl${G.fxSnd?' pri':''}" data-fxsnd aria-pressed="${!!G.fxSnd}" aria-label="صوت الإنجاز">${G.fxSnd?'مفعّل':'متوقف'}</button></div>`)}}}catch(_){}}}
document.addEventListener('click',e=>{if(!e.target.closest('[data-fxsnd]'))return;G.fxSnd=!G.fxSnd;saveG();drawSheet();if(G.fxSnd)woodTick(2)});

/* ---------- 11) القائمة الجانبية (كمبيوتر): مؤشّر منزلق بعمق ---------- */
function sbInd(){const sb=document.querySelector('#sbar');if(!sb||innerWidth<1024)return;const on=sb.querySelector('.sbi.on');let i=sb.querySelector(':scope>.sbind');
  if(!i){i=document.createElement('i');i.className='sbind';i.setAttribute('aria-hidden','true');sb.appendChild(i)}
  if(!on){i.style.opacity='0';return}const top=on.offsetTop,first=!i._s;i._s=1;if(first)i.style.transition='none';
  i.style.transform=`translate3d(0,${top}px,0)`;i.style.height=on.offsetHeight+'px';i.style.width=on.offsetWidth+'px';i.style.left=on.offsetLeft+'px';i.style.opacity='1';if(first){void i.offsetWidth;i.style.transition=''}}
{const rs=renderSb;renderSb=function(...a){const r=rs.apply(this,a);try{requestAnimationFrame(sbInd)}catch(_){}return r}}
addEventListener('resize',()=>{const i=document.querySelector('#sbar>.sbind');if(i)i._s=0;sbInd()});setTimeout(sbInd,700);

/* ---------- 12) الشريط السفلي (جوال): الأيقونة تقفز بنعومة عند الاختيار ---------- */
new MutationObserver(ms=>{for(const m of ms){const b=m.target;if(b.matches&&b.matches('.tabbar>button[data-tab]')&&b.getAttribute('aria-selected')==='true'&&alOn()){b.classList.remove('tpop');void b.offsetWidth;b.classList.add('tpop');setTimeout(()=>b.classList.remove('tpop'),600)}}})
  .observe(document.querySelector('.tabbar')||document.body,{subtree:true,attributes:true,attributeFilter:['aria-selected']});

/* ---------- إشعار الذكر: مكانه محسوب فوق الأشرطة وبنص المحتوى، والسحب الجانبي يسكّره ---------- */
function edgePlace(){const el=document.querySelector('#edge');if(!el)return;const H=innerHeight;let top=H;
  document.querySelectorAll('.tabbar,.view.on>.subnav,.view.on>.gpanes,.view.on>.hpanes,#restFab').forEach(b=>{const s=getComputedStyle(b);if(s.position!=='fixed'||s.display==='none')return;const r=b.getBoundingClientRect();if(r.height&&r.top>H*.5)top=Math.min(top,r.top)});
  const m=document.querySelector('main.wrap')||document.body,mr=m.getBoundingClientRect();const cx=innerWidth>=1024?(mr.left+mr.right)/2:innerWidth/2;
  el.style.setProperty('--edgeb',Math.max(16,H-top+12)+'px');el.style.setProperty('--edgex',Math.round(cx)+'px')}
new MutationObserver(ms=>{if(ms.some(m=>m.target.id==='edge'||[...m.addedNodes].some(n=>n.id==='edge')))edgePlace()}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['class']});
addEventListener('resize',edgePlace);setTimeout(edgePlace,600);
{let x0=0,dx=0,on=false;document.addEventListener('touchstart',e=>{const el=e.target.closest('#edge');if(!el)return;on=true;x0=e.touches[0].clientX;dx=0;el.classList.add('drag')},{passive:true,capture:true});
  document.addEventListener('touchmove',e=>{if(!on)return;const el=document.querySelector('#edge');dx=e.touches[0].clientX-x0;el.style.setProperty('--edx',dx+'px');el.style.setProperty('--edo',String(Math.max(0,1-Math.abs(dx)/220)))},{passive:true,capture:true});
  document.addEventListener('touchend',()=>{if(!on)return;on=false;const el=document.querySelector('#edge');el.classList.remove('drag');if(Math.abs(dx)>80){el.style.setProperty('--edx',(dx>0?1:-1)*innerWidth+'px');setTimeout(()=>{el.classList.remove('on');el.style.removeProperty('--edx');el.style.removeProperty('--edo')},300)}else{el.style.removeProperty('--edx');el.style.removeProperty('--edo')}},{capture:true})}
/* علامة الصلاة: نلتقطها قبل ما يوقفها التطبيق */
document.addEventListener('click',e=>{const b=e.target.closest('#prs [data-p],[data-prt]');if(!b||b.disabled)return;const p=b.dataset.p||b.dataset.prt;const was=typeof S!=='undefined'&&S.done&&(S.done.includes(p)||S.done.includes('q-'+p));
  setTimeout(()=>{const now=typeof S!=='undefined'&&S.done&&(S.done.includes(p)||S.done.includes('q-'+p));if(now&&!was)khatamAt(b,true)},70)},true);

/* ---------- حواف ناعمة: تلاشي الصفوف الأفقية، وضباب فوق الشريط وأعلى الشاشة ---------- */
{const HF=new Set();function hfScan(){document.querySelectorAll('main *,.sheet *').forEach(e=>{if(HF.has(e))return;const c=getComputedStyle(e);if(!/(auto|scroll)/.test(c.overflowX)||c.display==='none')return;if(e.scrollWidth<=e.clientWidth+4||e.clientWidth<120||e.closest('#sbar'))return;HF.add(e);e.classList.add('hfade');
    const upd=()=>{if(!e.isConnected){HF.delete(e);return}const max=e.scrollWidth-e.clientWidth,s=Math.abs(e.scrollLeft),rtl=getComputedStyle(e).direction==='rtl';const atStart=s<=2,atEnd=s>=max-2;
      /* RTL: البداية يمين */e.classList.toggle(rtl?'fr':'fl',!atStart&&max>4);e.classList.toggle(rtl?'fl':'fr',!atEnd&&max>4)};
    e.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});new ResizeObserver(upd).observe(e);upd()})}
  new MutationObserver(()=>{clearTimeout(hfScan._t);hfScan._t=setTimeout(hfScan,120)}).observe(document.body,{subtree:true,childList:true});addEventListener('resize',()=>{clearTimeout(hfScan._r);hfScan._r=setTimeout(hfScan,150)});setTimeout(hfScan,700)}
{const bf=document.createElement('div');bf.id='bfade';bf.setAttribute('aria-hidden','true');const tf=document.createElement('div');tf.id='tfade';tf.setAttribute('aria-hidden','true');document.body.append(bf,tf);
  const place=()=>{let top=innerHeight;document.querySelectorAll('.tabbar,.view.on>.subnav,.view.on>.gpanes,.view.on>.hpanes').forEach(b=>{const s=getComputedStyle(b);if(s.position!=='fixed'||s.display==='none')return;const r=b.getBoundingClientRect();if(r.height&&r.top>innerHeight*.5)top=Math.min(top,r.top)});
    document.documentElement.style.setProperty('--fadeH',Math.round(innerHeight-top+44)+'px')};
  new MutationObserver(()=>{cancelAnimationFrame(place._r);place._r=requestAnimationFrame(place)}).observe(document.body,{subtree:true,attributes:true,attributeFilter:['class']});
  addEventListener('resize',place);setTimeout(place,500);
  addEventListener('scroll',()=>{document.documentElement.classList.toggle('scrolled',scrollY>6)},{passive:true})}

/* ---------- التنقل بالسحب على الشريط: المؤشر يتبع إصبعك، والإفلات يفتح القسم ---------- */
function barScrub(bar,itemSel,mode){if(!bar||bar._scrub)return;bar._scrub=1;let st=null;
  const pick=(x,y)=>{const r=bar.getBoundingClientRect();const items=[...bar.querySelectorAll(itemSel)].filter(b=>b.offsetParent);const vert=r.height>r.width*1.3;let best=null,bd=1e9;
    for(const b of items){const q=b.getBoundingClientRect();const d=vert?Math.abs((q.top+q.bottom)/2-y):Math.abs((q.left+q.right)/2-x);if(d<bd){bd=d;best=b}}return best};
  bar.addEventListener('pointerdown',e=>{if(e.button>0)return;st={x:e.clientX,y:e.clientY,id:e.pointerId,on:false,hov:null}},{passive:true});
  bar.addEventListener('pointermove',e=>{if(!st||e.pointerId!==st.id)return;const dx=e.clientX-st.x,dy=e.clientY-st.y,r=bar.getBoundingClientRect(),vert=r.height>r.width*1.3;
    if(!st.on){if(Math.abs(vert?dy:dx)<10)return;st.on=true;bar.classList.add('scrubbing');try{bar.setPointerCapture(e.pointerId)}catch(_){}}
    const b=pick(e.clientX,e.clientY);if(b&&b!==st.hov){if(st.hov)st.hov.classList.remove('hov');st.hov=b;b.classList.add('hov');try{window.zwSlideInd&&zwSlideInd(bar,b,mode)}catch(_){}try{navigator.vibrate&&navigator.vibrate(4)}catch(_){}}},{passive:true});
  const end=e=>{if(!st)return;const s=st;st=null;bar.classList.remove('scrubbing');if(s.hov)s.hov.classList.remove('hov');if(!s.on)return;
    const cur=bar.querySelector(mode==='svg'?'[aria-selected=true]':'button.on');const stop=ev=>{if(!ev.isTrusted)return;ev.stopPropagation();ev.preventDefault()};bar.addEventListener('click',stop,{capture:true});setTimeout(()=>bar.removeEventListener('click',stop,{capture:true}),80);
    if(s.hov&&s.hov!==cur){setTimeout(()=>s.hov.click(),0)}else{try{cur&&window.zwSlideInd&&zwSlideInd(bar,cur,mode)}catch(_){}}};
  bar.addEventListener('pointerup',end);bar.addEventListener('pointercancel',end)}
function scrubBind(){if(innerWidth>=1024)return;barScrub(document.querySelector('.tabbar'),'button[data-tab]','svg');document.querySelectorAll('.view>:is(.subnav,.gpanes,.hpanes)').forEach(b=>barScrub(b,':scope>button','btn'))}
new MutationObserver(()=>{clearTimeout(scrubBind._t);scrubBind._t=setTimeout(scrubBind,200)}).observe(document.querySelector('main')||document.body,{childList:true,subtree:true});setTimeout(scrubBind,800);addEventListener('resize',scrubBind);

/* ---------- الشريط يصغر مع التمرير لتحت ويرجع لما تطلع ---------- */
{let ly=scrollY,acc=0;addEventListener('scroll',()=>{if(innerWidth>=1024)return;const y=scrollY,d=y-ly;ly=y;const root=document.documentElement;
  const nearEnd=y+innerHeight>document.documentElement.scrollHeight-80;if(y<80||nearEnd){root.classList.remove('bar-compact');acc=0;return}
  acc=(Math.sign(d)===Math.sign(acc)?acc:0)+d;if(acc>40)root.classList.add('bar-compact');else if(acc<-24)root.classList.remove('bar-compact')},{passive:true})}
{const g0=go;go=function(...a){document.documentElement.classList.remove('bar-compact');return g0.apply(this,a)}}

/* ---------- الجزيرة: خلفية واحدة تغطي الصفين بدون خط فاصل قبيح ---------- */
{const bg=document.createElement('div');bg.id='islandBg';bg.setAttribute('aria-hidden','true');document.body.appendChild(bg);
  const setC=(el,c,on)=>{if(el.classList.contains(c)!==!!on)el.classList.toggle(c,!!on)};let last='';
  const place=()=>{const root=document.documentElement;const tb=document.querySelector('.tabbar');if(!tb||innerWidth>=1024||matchMedia('(orientation:landscape) and (max-height:560px)').matches){setC(root,'has-island',false);return}
    const sub=[...document.querySelectorAll('.view.on>:is(.subnav,.gpanes,.hpanes)')].find(x=>getComputedStyle(x).display!=='none'&&x.offsetWidth);
    const a=tb.getBoundingClientRect();let top=a.top,left=a.left,right=a.right;if(sub){const s=sub.getBoundingClientRect();top=Math.min(top,s.top);left=Math.min(left,s.left);right=Math.max(right,s.right)}
    const key=[top,left,right,a.bottom,!!sub].map(v=>typeof v==='number'?Math.round(v):v).join(',');if(key!==last){last=key;bg.style.top=top+'px';bg.style.left=left+'px';bg.style.width=(right-left)+'px';bg.style.height=(a.bottom-top)+'px';bg.style.setProperty('--isep',(a.top-top)+'px')}
    setC(bg,'two',!!sub);setC(root,'has-island',true)};
  let raf=0,until=0;const tick=()=>{place();if(performance.now()<until)raf=requestAnimationFrame(tick);else raf=0};
  const kick=ms=>{until=Math.max(until,performance.now()+(ms||0));if(!raf)raf=requestAnimationFrame(tick)};
  new MutationObserver(ms=>{if(ms.every(m=>m.target===bg||(m.target===document.documentElement&&m.attributeName==='class'&&!/bar-compact|scrolled|sb-|rv-armed/.test(m.oldValue||'')&&false)))return;kick(650)})
    .observe(document.body,{subtree:true,attributes:true,attributeFilter:['class','aria-selected']});
  new MutationObserver(()=>kick(650)).observe(document.documentElement,{attributes:true,attributeFilter:['data-sday']});
  addEventListener('scroll',()=>kick(650),{passive:true});addEventListener('resize',()=>kick(300));setTimeout(()=>kick(800),300)}

/* ---------- ترحيب أول مرة: اسم زوّادة بارز ثلاثي الأبعاد، وخياران صغيران ---------- */
{const ds=drawSheet;drawSheet=function(){ds();try{if(SH!=='onb'||(ONB||0)!==0)return;const B=$('#shB');if(!B||B.querySelector('.hi3d'))return;
  const w=B.querySelector('.onbh.welcome');if(w){w.innerHTML=`<div class="hi3d" aria-label="زوّادة"><span class="w3">زوّادة</span></div><p class="hisub">زوّادتك ليومك: صلاتك وأذكارك وتمرينك وأكلك ونومك، بمكان واحد. بدون حساب، وبياناتك على جهازك.</p>`}
  const nw=$('#oNew'),rs=B.querySelector('label.hubt'),ct=$('#oCont');const row=document.createElement('div');row.className='hiacts';
  if(ct){ct.className='pill pri hia';ct.innerHTML='كمّل من بياناتك';row.appendChild(ct)}
  if(nw){nw.className=ct?'pill hia':'pill pri hia';nw.innerHTML=(ct?'':I('sparkles'))+'<span>ابدأ</span>';row.appendChild(nw)}
  if(rs){rs.className='pill hia';const inp=rs.querySelector('input');rs.innerHTML=I('inbox')+'<span>عندي نسخة محفوظة</span>';if(inp)rs.appendChild(inp);row.appendChild(rs)}
  (w||B).after(row);$('#shT').textContent=''}catch(_){}}}
/* إغلاق الترحيب بدون اختيار = شافه؛ ما نرجع نعامله كجديد (بطاقة «زوّادة لسا ما بتعرفك» تكمّل الباقي) */
{const cs=closeSheet;closeSheet=function(...a){const was=SH;const r=cs.apply(this,a);try{if(was==='onb'&&!G.onb){G.onb=1;if(G.plan===undefined)G.plan=false;saveG();try{localStorage.setItem('zw:hi',todayKey())}catch(_){}}}catch(_){}return r}}

/* ---------- ترحيب يومي: مرة باليوم، لطيف وسريع، وبيعرفك ---------- */
function dayHello(force){try{if(!G.onb)return;const k=todayKey();let seen='';try{seen=localStorage.getItem('zw:hi')||''}catch(_){}if(!force&&seen===k)return;try{localStorage.setItem('zw:hi',k)}catch(_){}
  const h=new Date().getHours(),nm=(G.name||'').trim();let line='';try{const p=prayers(new Date()),nmn=h*60+new Date().getMinutes();const order=['fajr','dhuhr','asr','maghrib','isha'],N={fajr:'الفجر',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'};
    const nx=order.find(x=>p[x]>nmn);if(nx){const m=p[nx]-nmn;line=`${N[nx]} بعد ${m>=60?Math.floor(m/60)+' س ':''}${m%60} د · ${fmt(p[nx])}`}else line='الفجر '+fmt(p.fajr)}catch(_){}
  let hj='';try{hj=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long'}).format(new Date())}catch(_){}
  const sk=(streakInfo()||{}).n||0;const sd=typeof specialDay==='function'?specialDay():null;
  const el=document.createElement('div');el.id='dayhi';el.setAttribute('role','status');
  el.innerHTML=`<div class="dhin"><div class="hi3d sm"><span class="w3">زوّادة</span></div><b class="dhg">${esc(greetWord(h)+(nm?'، '+nm:''))}</b><small class="dhd">${esc(new Intl.DateTimeFormat('ar',{weekday:'long',day:'numeric',month:'long'}).format(new Date()))}${hj?' · '+esc(hj):''}</small>
    ${sd?`<span class="dhs">${esc(sd.t)}</span>`:''}${line?`<span class="dhp">${I('mosque')}${esc(line)}</span>`:''}${sk>1?`<span class="dhk">${sk} يوم ورا بعض، كمّل</span>`:''}</div>`;
  document.body.appendChild(el);requestAnimationFrame(()=>el.classList.add('on'));const close=()=>{if(!el.isConnected)return;el.classList.remove('on');el.classList.add('off');setTimeout(()=>el.remove(),450)};
  el.addEventListener('pointerdown',close);setTimeout(close,2800)}catch(_){}}
setTimeout(()=>{if(!SH)dayHello()},900);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>{if(!SH)dayHello()},400)});

/* ---------- تحديث التطبيقات المثبّتة: إذا في نسخة أحدث على GitHub نعرض شريط تحميل ---------- */
function updCheck(){try{if(!NAT||typeof ZW_BUILD==='undefined')return;fetch(ZW_WEB+'version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{if(!j||!j.v||j.v===ZW_BUILD||document.querySelector('#updbar'))return;
  const b=document.createElement('button');b.type='button';b.id='updbar';b.innerHTML=`${I('download')}<span><b>نسخة أحدث من زوّادة جاهزة</b><small>اضغط وحمّلها، بياناتك بتضل</small></span>`;b.addEventListener('click',()=>{b.remove();openSheet('apps')});document.body.appendChild(b);requestAnimationFrame(()=>b.classList.add('on'))}).catch(()=>{})}catch(_){}}
setTimeout(updCheck,4000);setInterval(updCheck,6*3600e3);

/* ---------- أقل كلام: أيقونة لكل تبويب، والاسم للمختار فقط ---------- */
const SUBIC={gym:'dumbbell',food:'utensils',life:'moon',notes:'note',plan:'listcheck'};
function iconTabs(){document.querySelectorAll('.view>.subnav>button[data-sub]').forEach(b=>{if(b.querySelector('svg'))return;const ic=SUBIC[b.dataset.sub];if(!ic)return;const t=b.textContent.trim();b.innerHTML=I(ic)+`<span>${esc(t)}</span>`;b.title=t;b.setAttribute('aria-label',t)});
  document.querySelectorAll('.view>:is(.gpanes,.hpanes)>button,.tabbar>button[data-tab]').forEach(b=>{const s=b.querySelector('span,.tlab');if(s&&!b.getAttribute('aria-label'))b.setAttribute('aria-label',s.textContent.trim());if(s&&!b.title)b.title=s.textContent.trim()})}
new MutationObserver(()=>{clearTimeout(iconTabs._t);iconTabs._t=setTimeout(iconTabs,60)}).observe(document.querySelector('main')||document.body,{subtree:true,childList:true});setTimeout(iconTabs,500);
