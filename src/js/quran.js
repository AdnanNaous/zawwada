/* ===== المصحف كامل داخل التطبيق =====
   النص: مشروع تنزيل (tanzil.net) — الرسم العثماني برواية حفص، منقول حرفياً، والمصدر مذكور بأسفل كل صفحة كما تشترط رخصته.
   الخط: Amiri Quran (رخصة SIL OFL المفتوحة). ترقيم الصفحات: مصحف المدينة النبوية (604 صفحات).
   الملف محفوظ بالمستودع نفسه (data/quran-uthmani.txt) ويشتغل بدون إنترنت بعد أول فتح. */
let QRT=null,QRL=null,QSEL=null;
try{ICONS.bookmark=ICONS.bookmark||'<path d="M6.5 3.5h11v17l-5.5-4-5.5 4z"/>';ICONS.type=ICONS.type||'<path d="M3.5 7V5h10v2M8.5 5v14M6.5 19h4M14 12v-1.5h7V12M17.5 10.5V19M16 19h3"/>'}catch(_){}
let QRB='بِسْمِ ٱللَّهِ ٱلرَّحْمَٰنِ ٱلرَّحِيمِ';
const QOFF=(()=>{const o=[0];for(let i=0;i<114;i++)o.push(o[i]+MS[i][1]);return o})();
const qAr=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function qrLoad(){if(QRT)return Promise.resolve(QRT);if(QRL)return QRL;
  QRL=fetch('data/quran-uthmani.txt').then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const A=new Array(6236);for(const l of t.split('\n')){const m=/^(\d+)\|(\d+)\|(.+)$/.exec(l);if(m)A[QOFF[m[1]-1]+(+m[2])-1]=m[3].trim()}QRT=A;if(A[0])QRB=A[0];return A}).catch(e=>{QRL=null;throw e});return QRL}
const qAya=(s,a)=>QRT?QRT[QOFF[s-1]+a-1]||'':'';
/* نص الآية بدون البسملة: تنزيل بيحط البسملة ببداية الآية الأولى من كل سورة (غير الفاتحة والتوبة)،
   وبسورتي التين (95) والقدر (97) مكتوبة «بِّسْمِ» بشدّة زيادة — فمنقارن الكلمات الأربع بدون الشدّات */
const qNoSh=t=>t.replace(/\u0651/g,'');
function qBody(s,a){const t=qAya(s,a);if(a!==1||s===1||s===9)return t;const w=t.split(' ');
  return qNoSh(w.slice(0,4).join(' '))===qNoSh(QRB)?w.slice(4).join(' ').trim():t}
/* آيات الصفحة: من بداية الصفحة لحد بداية اللي بعدها */
function qPage(p){const st=MP[p-1],nx=MP[p]||[115,1],out=[];let s=st[0],a=st[1];while(s<115&&cmpA([s,a],nx)<0){out.push([s,a]);a++;if(a>MS[s-1][1]){s++;a=1}}return out}
const QZ=[.8,.9,1,1.12,1.25,1.4,1.6];let qrBase=24;
function qrZ(){const i=G.qz==null?2:Math.max(0,Math.min(QZ.length-1,G.qz));return QZ[i]}
function qrFs(){return Math.round(qrBase*qrZ()*4)/4}
function qMarked(p){return MU().marks.find(x=>x.p===p&&!x.a)}
/* وضع التجويد (tajweed.js) بيلوّن نفس النص؛ بدونه النص كما هو */
const qTx=t=>G.qtj&&typeof tjHtml==='function'?tjHtml(t):esc(t);
function qrHtml(p){const V=qPage(p);let h='',cur=0;
  for(const[s,a]of V){const tx=qBody(s,a);
    if(a===1){if(cur)h+='</p>';h+=`<div class="qsh"><small>${MS[s-1][2]?'مدنية':'مكية'} · ${qAr(MS[s-1][1])} آية</small><span>سورة ${esc(MS[s-1][0])}</span></div>`;
      if(s!==1&&s!==9){h+=`<p class="qbs">${qTx(QRB)}</p>`}h+='<p class="qtx">';cur=s}
    else if(!cur){h+='<p class="qtx">';cur=s}
    const mk=MU().marks.some(x=>x.p===p&&x.s===s&&x.a===a);
    h+=`<span class="qa${mk?' mk':''}" data-qs="${s}" data-qa="${a}">${qTx(tx).replace(/ ([\u06D6-\u06DC])/g,'<i class="qw">\u00A0$1</i>')}<i class="qn">۝${qAr(a)}</i></span> `}
  return h+(cur?'</p>':'')}
function qrHead(p){const V=qPage(p),s=V.length?V[0][0]:1,pi=pageInfo(p);return{t:'سورة '+MS[s-1][0],j:pi.j}}
/* ===== القارئ: شريط صفحات أفقي بالتمرير الأصلي =====
   كل صفحة (أو صفحتين متقابلتين بالكمبيوتر) «شريحة» بشريط أفقي مع scroll-snap: الإصبع بيقلب الصفحة مباشرة،
   والأسهم والكيبورد بيمرّروا بنعومة. الصفحة الحالية وجيرانها (±2) مرسومين مسبقاً بوقت الفراغ،
   فالقلب ما بيبني ولا بيقيس شي بلحظتها (هاد كان سبب التعليق بالكمبيوتر). البعيد بيتفرّغ ليضل خفيف. */
/* أيقونة وضع التركيز: نفس شكل «ملء الشاشة» المعروف (أربع زوايا لبرّا)، والخروج زوايا لجوّا */
ICONS.qfocus='<path d="M4 9.5V4h5.5M14.5 4H20v5.5M20 14.5V20h-5.5M9.5 20H4v-5.5"/>';ICONS.qfocusx='<path d="M9.5 4v5.5H4M20 9.5h-5.5V4M14.5 20v-5.5H20M4 14.5h5.5V20"/>';
if(typeof LI!=='undefined'&&!LI.qfocus)LI.qfocus='<path d="M4 8.5V5.5A1.5 1.5 0 0 1 5.5 4h3M15.5 4h3A1.5 1.5 0 0 1 20 5.5v3M20 15.5v3a1.5 1.5 0 0 1-1.5 1.5h-3M8.5 20h-3A1.5 1.5 0 0 1 4 18.5v-3"/><path d="M12 9.6c-1.15-.85-2.5-1.15-3.9-1v6.3c1.4-.15 2.75.15 3.9 1 1.15-.85 2.5-1.15 3.9-1V8.6c-1.4-.15-2.75.15-3.9 1zM12 9.6v6.3"/>';
const QR={tk:null,sl:null,sp:null,n:0,cur:-1,tgt:-1,fill:new Set(),w:0,jt:0,bi:-1,scr:0,su:0,fx:false};window.zwQR=QR;/* للفحص الآلي لكل الصفحات */
function qSpread(){return ZW_DESK.matches&&innerWidth>innerHeight*1.1}
const qUnits=()=>QR.sp?302:604;
const qUnitOf=p=>QR.sp?((p-1)>>1):p-1;
const qUnitPages=u=>QR.sp?[2*u+1,Math.min(604,2*u+2)]:[u+1];
const qLeft=u=>-u*(QR.tk?QR.tk.clientWidth:innerWidth);
const qIdx=()=>QR.tk?Math.round(Math.abs(QR.tk.scrollLeft)/Math.max(1,QR.tk.clientWidth)):0;
function qSheet(q){return`<div class="qsheet${q%2?'':' ev'}${q<=2?' qopen':''}"><div class="qpaper${q%2?'':' ev'}">${qMarked(q)?'<i class="qrib" aria-hidden="true"></i>':''}<div class="qin">${qrHtml(q)}</div><div class="qfoot"><span>${qAr(q)}</span></div></div></div>`}
function qFill(u,force){const s=QR.sl&&QR.sl[u];if(!s)return;if(QR.fill.has(u)&&!force)return;
  const P=qUnitPages(u);s.innerHTML=`<div class="qspread${P.length>1?' two':''}">${P.map(qSheet).join('')}</div>`;
  s.scrollTop=0;QR.fill.add(u);qFit(s)}
/* الكمبيوتر (صفحتين): الصفحة بطول الشاشة متل الورق — إذا النص أطول منها منصغّر خط هالشريحة بس (خطوتين تلاتة بالكثير، وبوقت الفراغ للجيران) */
const qFitOn=()=>QR.sp&&(G.qz==null?2:G.qz)<=2;
function qFit(s){if(!s)return;s.style.removeProperty('--qfs');if(!qFitOn()){if(!QR.sp&&(G.qz==null?2:G.qz)<=2)qGrow(s);return}const Q=[...s.querySelectorAll('.qin')];if(!Q.length)return;
  const over=()=>Q.some(q=>q.scrollHeight>q.clientHeight+1);if(!over())return;
  /* أكبر خط بيساع الصفحة (بحث ثنائي، ست قياسات بالكثير) — ما بيصغّر أكتر من اللازم */
  let lo=14,hi=qrFs();for(let k=0;k<6&&hi-lo>.4;k++){const m=(lo+hi)/2;s.style.setProperty('--qfs',m.toFixed(2)+'px');if(over())hi=m;else lo=m}
  s.style.setProperty('--qfs',lo.toFixed(2)+'px')}
/* الجوال (صفحة وحدة): إذا نص الصفحة أقصر من الشاشة منكبّر خطها شوي لحد ما تعبّي (للحد 1.3×)، واللي بيضل منوزّعه فوق وتحت بدل فراغ كبير تحت */
function qGrow(s){const q=s.querySelector('.qin');if(!q)return;q.style.paddingTop='';const cs=getComputedStyle(q),avail=q.clientHeight-parseFloat(cs.paddingTop)-parseFloat(cs.paddingBottom)-2;if(avail<120)return;
  const rg=document.createRange(),h=()=>{rg.selectNodeContents(q);return rg.getBoundingClientRect().height};if(h()>=avail*.94)return;
  const base=qrFs();let lo=base,hi=base*1.3;s.style.setProperty('--qfs',hi.toFixed(2)+'px');
  if(h()>avail){for(let k=0;k<6&&hi-lo>.3;k++){const m=(lo+hi)/2;s.style.setProperty('--qfs',m.toFixed(2)+'px');if(h()>avail)hi=m;else lo=m}s.style.setProperty('--qfs',lo.toFixed(2)+'px')}
  const gap=avail-h();if(gap>20)q.style.paddingTop=Math.round(parseFloat(cs.paddingTop)+gap/2)+'px'}
/* الخط بيوصل متأخر أحياناً: لما يجهز منعيد الملاءمة (القياس بخط بديل كان يصغّر النص زيادة) */
try{document.fonts.load('24px zwq').then(()=>{if(QR.sl)qRefit()})}catch(_){}
const qRefit=()=>{const el=$('#qr');if(el)el.classList.toggle('qfit',qFitOn());for(const u of QR.fill)qFit(QR.sl[u])};
/* نافذة الرسم: الحالية فوراً، والجيران بوقت الفراغ، والبعيد بيتفرّغ */
const qIdle=f=>window.requestIdleCallback?requestIdleCallback(f,{timeout:600}):setTimeout(f,30);
function qWin(u){qFill(u);clearTimeout(qWin._t);const gen=qWin._g=(qWin._g||0)+1;
  qWin._t=setTimeout(()=>{if(!QR.sl)return;for(const k of[...QR.fill])if(Math.abs(k-u)>4){const s=QR.sl[k];if(s)s.textContent='';QR.fill.delete(k)}
    /* الجيران وحدة وحدة بوقت الفراغ: ولا إطار بيتحمّل أكتر من صفحة */
    const Q=[u+1,u-1,u+2,u-2].filter(k=>k>=0&&k<QR.n&&!QR.fill.has(k));const step=()=>{if(gen!==qWin._g||!QR.sl||!Q.length)return;qFill(Q.shift());qIdle(step)};qIdle(step)},180)}
/* حجم الخط: أساس من عرض سطر الصفحة (قياس واحد) × تكبير المستخدم */
function qrMeasure(){const s=QR.sl&&QR.sl[QR.cur<0?0:QR.cur],q=s&&s.querySelector('.qin');let w=q?q.clientWidth:0;
  if(!w){const pr=document.createElement('div');pr.className='qspread'+(QR.sp?' two':'');pr.innerHTML='<div class="qsheet"><div class="qpaper"><div class="qin"></div></div></div>';(s||QR.tk).appendChild(pr);w=pr.querySelector('.qin').clientWidth;pr.remove()}
  QR.w=w;qrBase=Math.max(19,Math.min(34,.03*w+11));$('#qr').style.setProperty('--qfs',qrFs()+'px')}
function qrBuild(){const pg=$('#qrPg');if(!pg)return;QR.sp=qSpread();QR.n=qUnits();QR.fill.clear();QR.cur=-1;QR.tgt=-1;
  pg.innerHTML='<div class="qtrack" id="qrTk" dir="rtl">'+'<section class="qslide" tabindex="-1"></section>'.repeat(QR.n)+'</div>';
  QR.tk=pg.firstChild;QR.sl=QR.tk.children;$('#qr').classList.toggle('qspr',QR.sp);$('#qr').classList.toggle('qfit',qFitOn());
  const tk=QR.tk,done=()=>{const i=qIdx();QR.tgt=-1;if(i!==QR.cur)qSettle(i)};
  if('onscrollend' in window)tk.addEventListener('scrollend',done);
  tk.addEventListener('scroll',()=>{clearTimeout(tk._t);tk._t=setTimeout(done,'onscrollend' in window?400:140);qrPick(null);if(!QR.scr&&performance.now()-QR.jt>150)qBub(qIdx())},{passive:true})}
/* الشريحة استقرت: هي الصفحة الحالية */
function qSettle(i){const m=MU(),p=qUnitPages(i)[0];QR.cur=i;if(qUnitOf(m.p)!==i){const fw=p>m.p;setPage(p,true);if(fw&&!(p%5))toast('صفحة '+p+' · تقبّل الله')}
  qrHeadSet(i);qWin(i);try{if(QAU.on)qauMark()}catch(_){}}
function qrHeadSet(u){const el=$('#qr');if(!el)return;const P=qUnitPages(u),p=P[0],hd=qrHead(p);
  el.querySelector('.qrt b').textContent=hd.t;el.querySelector('.qrt small').textContent='الجزء '+qAr(hd.j)+' · '+(P.length>1?'صفحة '+qAr(P[0])+' – '+qAr(P[1]):'صفحة '+qAr(p));
  qScrubSet(u);
  el.querySelector('[data-qrn="-1"]').disabled=u<=0;el.querySelector('[data-qrn="1"]').disabled=u>=QR.n-1;
  const mk=el.querySelector('[data-qrmk]');mk.classList.toggle('on',!!qMarked(p));mk.setAttribute('aria-pressed',qMarked(p)?'true':'false')}
/* روح لشريحة: دايماً فوراً مع ظهور هادي (بلا انزلاق جانبي بيدوّخ)، والفقاعة بتقلك وين صرت */
function qGoUnit(u,show){if(!QR.tk)return;u=Math.max(0,Math.min(QR.n-1,u));qFill(u);QR.jt=performance.now();
  QR.tk.scrollTo({left:qLeft(u),behavior:'instant'});qSettle(u);
  if(show){qBub(u);const s=QR.sl[u];if(s&&s.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)s.animate([{opacity:.15},{opacity:1}],{duration:200,easing:'ease-out'})}}
/* الفقاعة العايمة: اسم السورة، الجزء، والصفحة — وقت السحب أو القلب، وبتختفي لحالها */
function qBub(u,x){const b=$('#qrBub');if(!b||u<0)return;if(!ZW_DESK.matches){try{qrHeadSet(u)}catch(_){}return}
  if(u!==QR.bi){QR.bi=u;const P=qUnitPages(u),hd=qrHead(P[0]);b.querySelector('b').textContent=hd.t;const R=qRange(P[0]);b.querySelector('small').textContent='صفحة '+(P.length>1?qAr(P[0])+' – '+qAr(P[1]):qAr(P[0]))+' · '+qAr(P[0]-R[0]+1)+' من '+qAr(R[1]-R[0]+1)+' بالسورة'}
  if(x==null)b.style.left='';else{const h=b.offsetWidth/2+8;b.style.left=Math.max(h,Math.min(innerWidth-h,x))+'px'}
  b.classList.add('on');clearTimeout(qBub._t);if(!QR.scr)qBub._t=setTimeout(()=>b.classList.remove('on'),1400)}
/* شريط السحب: بحدود السورة الحالية بس (من أول صفحة فيها لآخر صفحة) — كل صفحة إلها مسافة واضحة، والسور التانية من الفهرس أو الأسهم.
   «تقيل» عن قصد: لازم تمسك الدائرة وتحرّك مسافة حقيقية، والصفحة ما بتتغيّر إلا لما تتجاوز نص المسافة لجارتها بشوي،
   ومع كل صفحة رجّة خفيفة ونبضة عالدائرة حتى تحس فيها متل الدرجات. */
const qSura=p=>{const V=qPage(p);return V.length?V[0][0]:1};
function qRange(p){const s=qSura(p),p0=suraPage(s),p1=pageOf(s,MS[s-1][1]);return[p0,Math.max(p0,p1),s]}
const qFracP=(p,R)=>R[1]>R[0]?(Math.min(Math.max(p,R[0]),R[1])-R[0])/(R[1]-R[0]):0;
const qFrac=u=>{const sc=$('#qrSc');return sc&&sc._r?qFracP(qUnitPages(u)[0],sc._r):0};
function qBuzz(){try{const H=typeof CP==='function'&&NAT==='android'&&CP('Haptics');if(H){(H.selectionChanged?H.selectionChanged():H.impact({style:'LIGHT'})).catch(()=>{});return}}catch(_){}
  try{if(navigator.vibrate&&(!navigator.userActivation||navigator.userActivation.hasBeenActive))navigator.vibrate(8)}catch(_){}}
function qScrubSet(u,keep){const sc=$('#qrSc');if(!sc)return;const p=qUnitPages(u)[0];
  if(!keep||!sc._r){const R=qRange(p);if(!sc._r||sc._r[2]!==R[2]||sc._r[0]!==R[0]){sc._r=R;const n=R[1]-R[0],st=n>60?5:1;let h='';for(let q=R[0]+st;q<R[1];q+=st)h+=`<i style="--t:${qFracP(q,R).toFixed(4)}"></i>`;
    sc.querySelector('.qscr-t').innerHTML=h+'<i class="qscr-f"></i>';sc.classList.toggle('one',n===0);sc.setAttribute('aria-valuemin',R[0]);sc.setAttribute('aria-valuemax',R[1]);
    sc.querySelector('.qscr-a').textContent=qAr(R[0]);sc.querySelector('.qscr-z').textContent=qAr(R[1])}}
  sc.style.setProperty('--f',qFracP(p,sc._r).toFixed(4));sc.querySelector('.qrno').textContent=qAr(p-sc._r[0]+1)+' من '+qAr(sc._r[1]-sc._r[0]+1);
  sc.setAttribute('aria-valuenow',p);sc.setAttribute('aria-valuetext','صفحة '+p+' من سورة '+MS[sc._r[2]-1][0])}
function qScrub(sc){let on=0,mv=0,x0=0,dx=0,pc=0;
  const E=34,geo=()=>{const r=sc.getBoundingClientRect();return{r,w:Math.max(1,r.width-2*E)}};
  const pos=x=>{const R=sc._r;if(!R||R[1]===R[0])return;const {r,w}=geo(),n=R[1]-R[0],f=Math.max(0,Math.min(1,(r.right-x-E)/w)),v=f*n;
    /* مقاومة: منبدّل بس لما نتجاوز نص المسافة لجارتها بـ 15% زيادة */
    if(Math.abs(v-(pc-R[0]))<.65)return;const np=R[0]+Math.max(0,Math.min(n,Math.round(v)));if(np===pc)return;pc=np;
    const u=qUnitOf(np);QR.su=u;qScrubSet(u,1);qBuzz();const k=sc.querySelector('.qscr-k');k.classList.remove('tick');void k.offsetWidth;k.classList.add('tick');
    qBub(u,r.right-E-qFracP(np,R)*w)};
  sc.addEventListener('pointerdown',e=>{if(e.button>0||!QR.tk||!sc._r)return;const k=sc.querySelector('.qscr-k').getBoundingClientRect();
    if(e.clientX<k.left-14||e.clientX>k.right+14||sc._r[1]===sc._r[0]){qBub(QR.cur);return}
    on=1;mv=0;x0=e.clientX;dx=(k.left+k.width/2)-x0;QR.su=QR.cur;pc=qUnitPages(QR.cur)[0];try{sc.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  sc.addEventListener('pointermove',e=>{if(!on)return;if(!mv){if(Math.abs(e.clientX-x0)<12)return;mv=1;QR.scr=1;qrPick(null);sc.classList.add('drag')}pos(e.clientX+dx)});
  const end=e=>{if(!on)return;on=0;const was=mv;mv=0;QR.scr=0;sc.classList.remove('drag');
    if(!was||e.type==='pointercancel'||QR.su===QR.cur){qScrubSet(QR.cur);qBub(QR.cur)}else qGoUnit(QR.su,1)};
  sc.addEventListener('pointerup',end);sc.addEventListener('pointercancel',end)}
/* عجلة الماوس والتاتش باد (الكمبيوتر): إذا الصفحة لسا بتنزل بتنزل، وإذا خلصت حركة وحدة = صفحة وحدة (القصور الذاتي ما بيقلب كذا صفحة) */
function qWheel(pg){const W={t:0,acc:0,lock:0};
  pg.addEventListener('wheel',e=>{if(e.ctrlKey||!QR.tk||Math.abs(e.deltaX)>Math.abs(e.deltaY))return;
    const now=performance.now();if(now-W.t>260){W.acc=0;W.lock=0}W.t=now;
    const s=QR.sl[QR.cur],dy=e.deltaY*(e.deltaMode===1?40:e.deltaMode===2?800:1);
    if(s&&((dy>0&&s.scrollTop+s.clientHeight<s.scrollHeight-2)||(dy<0&&s.scrollTop>1))){W.lock=1;return}
    e.preventDefault();if(W.lock)return;W.acc+=dy;if(Math.abs(W.acc)>=40){W.lock=1;qrTurn(W.acc>0?1:-1)}},{passive:false})}
/* وضع التركيز: المصحف لحاله بالنص — بلا رأس ولا شريط ولا أسهم. بتقلب بإصبعك، أو بأزرار الصوت (تطبيق أندرويد)، أو بالعجلة والتاتش باد.
   لمسة عالصفحة بتطلّع زر «إنهاء وضع التركيز» شوي، والرجوع كمان بيطلّعك منه */
const qVol=on=>{try{const P=typeof CP==='function'&&CP('ZwVol');if(P&&NAT==='android')P.set({on:!!on}).catch(()=>{})}catch(_){}};
window.zwVolKey=d=>{if(QR.fx&&QR.tk)qrTurn(d)};
function qFocus(on){const el=$('#qr');if(!el)return;on=!!on;if(QR.fx===on)return;QR.fx=on;el.classList.toggle('qfocus',on);
  qrPick(null);$('#qrS')&&$('#qrS').remove();$('#qrL')&&$('#qrL').remove();
  let au=false;try{au=QAU.on}catch(_){}qVol(on&&!au);
  try{const D=document;if(on&&NAT!=='android'&&D.documentElement.requestFullscreen&&!D.fullscreenElement)D.documentElement.requestFullscreen({navigationUI:'hide'}).catch(()=>{});else if(!on&&D.fullscreenElement)D.exitFullscreen().catch(()=>{})}catch(_){}
  requestAnimationFrame(()=>{if(!QR.tk||!el.classList.contains('on'))return;QR.w=0;qrMeasure();qRefit();QR.jt=performance.now();QR.tk.scrollTo({left:qLeft(QR.cur),behavior:'instant'})});
  if(on)qFxShow();else{el.classList.remove('qfxs');clearTimeout(qFxShow._t)}}
/* بوضع التركيز: أي لمسة (أو حركة ماوس) بتطلّع شريط صغير فيه وين إنت وزر «إنهاء التركيز» واضح، وبيختفي لحاله */
function qFxShow(){const el=$('#qr');if(!el||!QR.fx)return;const b=$('#qrFxb');
  if(b&&QR.cur>=0){const P=qUnitPages(QR.cur);b.querySelector('.qfxb-p').textContent=qrHead(P[0]).t+' · صفحة '+qAr(P[0])}
  el.classList.add('qfxs');clearTimeout(qFxShow._t);qFxShow._t=setTimeout(()=>el.classList.remove('qfxs'),3200)}
/* طلعت من ملء الشاشة (Esc أو زر النظام): منطلع من وضع التركيز كمان، ما منعلّقك فيه */
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&QR.fx)qFocus(false)});
function qrDraw(dir){const el=$('#qr');if(!el)return;QSEL=null;$('#qrMk')&&$('#qrMk').remove();qrTheme();
  const pg=$('#qrPg');
  if(!QRT){QR.tk=null;pg.innerHTML='<div class="qload"><span></span><b>نجهّز المصحف…</b></div>';qrLoad().then(()=>qrDraw()).catch(()=>{pg.innerHTML='<div class="qload"><b>ما قدرنا نفتح المصحف</b><small>افتح زوّادة مرة وإنت متصل بالإنترنت، وبعدها بيشتغل بدون نت.</small><button type="button" class="pill" data-qrretry>جرّب مرة ثانية</button></div>'});return}
  if(!QR.tk||!document.getElementById('qrTk')||QR.sp!==qSpread()){qrBuild();qrMeasure()}
  const u=qUnitOf(MU().p);
  if(dir===undefined){qFill(u,true)}
  if(u!==QR.cur)qGoUnit(u,dir!==undefined);else{qrHeadSet(u);qWin(u)}}
function qrOpen(p){if(p)setPage(p,true,true);let el=$('#qr');
  if(!el){el=document.createElement('div');el.id='qr';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','المصحف');el.dir='rtl';
    el.innerHTML=`<header class="qrh"><button type="button" class="qib qx" data-qrx aria-label="إغلاق المصحف">${I('plus')}</button><div class="qrt"><b></b><small></small></div>
      <div class="qrh-e"><div class="qslot"></div><button type="button" class="qib qfs" data-qfx aria-label="وضع التركيز: ملء الشاشة" title="وضع التركيز (ملء الشاشة)">${I('qfocus')}<span>تركيز</span></button></div></header>
      <div class="qrpg" id="qrPg"></div>
      <footer class="qrf"><div class="qrf-nav"><button type="button" class="qnav" data-qrn="-1" aria-label="الصفحة السابقة">${I('chev')}</button>
        <div class="qscr" id="qrSc" role="slider" tabindex="0" aria-label="اسحب لتتنقّل بين صفحات السورة"><b class="qscr-a" aria-hidden="true"></b><div class="qscr-t"><i class="qscr-f"></i></div><span class="qscr-k"><b class="qrno"></b></span><b class="qscr-z" aria-hidden="true"></b></div>
        <button type="button" class="qnav nx" data-qrn="1" aria-label="الصفحة التالية">${I('chev')}</button></div>
        <div class="qtools"><button type="button" class="qib" data-qrlist aria-label="الفهرس والعلامات">${I('list')}<span>الفهرس</span></button><button type="button" class="qib qmk" data-qrmk aria-label="علامة على هذه الصفحة">${I('bookmark')}<span>علامة</span></button><button type="button" class="qib" data-qrset aria-label="الخط والورق">${I('type')}<span>المظهر</span></button></div></footer>
      <svg class="qinkdef" width="0" height="0" aria-hidden="true" focusable="false"><filter id="zwInk" x="-1%" y="-1%" width="102%" height="102%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="1" seed="7" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale=".55" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation=".6" result="b"/><feComponentTransfer in="b" result="h"><feFuncA type="linear" slope=".5"/></feComponentTransfer><feMerge><feMergeNode in="h"/><feMergeNode in="d"/></feMerge></filter></svg>
      <div class="qfxb" id="qrFxb"><span class="qfxb-p"></span><button type="button" data-qfxx>${I('qfocusx')}<span>إنهاء التركيز</span></button></div>
      <div class="qbub" id="qrBub" aria-hidden="true"><b></b><small></small></div>`;
    document.body.appendChild(el);qrPinch($('#qrPg'));qWheel($('#qrPg'));qScrub($('#qrSc'));qTools();{let mt=0;el.addEventListener('mousemove',()=>{if(!QR.fx)return;const n=performance.now();if(n-mt>400){mt=n;qFxShow()}},{passive:true})}ZW_DESK.addEventListener('change',qTools)}
  document.documentElement.classList.add('qr-on');el.classList.add('on');
  try{if(!(history.state&&history.state.qr))history.pushState({zw:1,qr:1,v:curView()},'')}catch(_){}
  QR.tk=null;QR.bi=-1;qrDraw();setTimeout(()=>{try{const s=QR.sl&&QR.sl[QR.cur];s&&s.focus({preventScroll:true})}catch(_){}},60)}
/* الأدوات: تحت بمتناول الإبهام على الجوال، وفوق جنب «تركيز» على الكمبيوتر — نفس الأزرار */
function qTools(){const el=$('#qr');if(!el)return;const t=el.querySelector('.qtools'),to=ZW_DESK.matches?el.querySelector('.qslot'):el.querySelector('.qrf');if(t&&t.parentNode!==to)to.appendChild(t)}
function qrClose(fromPop){const el=$('#qr');if(!el||!el.classList.contains('on'))return;if(QR.fx)qFocus(false);el.classList.remove('on');document.documentElement.classList.remove('qr-on');$('#qrS')&&$('#qrS').remove();
  if(!fromPop&&history.state&&history.state.qr){try{history.back()}catch(_){}}
  setTimeout(()=>{if(!el.classList.contains('on')){const pg=$('#qrPg');if(pg)pg.textContent='';QR.tk=null;QR.sl=null;QR.fill.clear()}},400);
  try{if(curView()==='mushaf')renderMushaf();renderToday()}catch(_){}}
function qrTurn(d){if(!QR.tk)return;const u=QR.cur+d;if(u<0||u>=QR.n)return;qrPick(null);qGoUnit(u,true)}
const qrStep=qrTurn;
/* الرجوع (زر أندرويد أو سحبة الطرف، رجوع المتصفح، Esc) ما بيطلّعك من المصحف فجأة:
   أول شي بيسكّر اللي فاتح (لوحة، اختيار آية، وضع التركيز)، وبعدها لازم ترجع مرة تانية خلال ثانيتين */
function qrBack(k){if($('#qrS')){$('#qrS').remove();return 0}if($('#qrL')){$('#qrL').remove();return 0}if($('#qrT')){$('#qrT').remove();return 0}
  if(QSEL||$('#qrMk')){qrPick(null);return 0}if(QR.fx){qFocus(false);return 0}
  const now=Date.now();if(now-(qrBack._t||0)<2200){qrBack._t=0;return 1}qrBack._t=now;toast(k==='esc'?'اضغط Esc كمان مرة لتطلع من المصحف':'ارجع كمان مرة لتطلع من المصحف');return 0}
addEventListener('popstate',()=>{const el=$('#qr');if(!el||!el.classList.contains('on')||(history.state&&history.state.qr))return;
  if(qrBack()){qrClose(true);return}try{history.pushState({zw:1,qr:1,v:curView()},'')}catch(_){}});
/* تكبير بإصبعين: بيتطبّق لما تشيل إصبعك (خطوة أو أكتر حسب قدّيش فتحت) */
function qrPinch(pg){let d0=0,r=1;const D=t=>Math.hypot(t[0].clientX-t[1].clientX,t[0].clientY-t[1].clientY);
  pg.addEventListener('touchstart',e=>{if(e.touches.length===2){d0=D(e.touches);r=1}},{passive:true});
  pg.addEventListener('touchmove',e=>{if(d0&&e.touches.length===2)r=D(e.touches)/d0},{passive:true});
  pg.addEventListener('touchend',e=>{if(!d0||e.touches.length>=2)return;const st=Math.round(Math.log(r)/Math.log(1.18));d0=0;if(st)qrZoom(st)},{passive:true})}
function qrZoom(d){const i=Math.max(0,Math.min(QZ.length-1,(G.qz==null?2:G.qz)+d));if(i===(G.qz==null?2:G.qz)){toast(d>0?'هاد أكبر حجم':'هاد أصغر حجم');return}
  G.qz=i;saveG();const el=$('#qr');if(el)el.style.setProperty('--qfs',qrFs()+'px');qRefit();const b=$('#qrS');if(b)qrSetDraw(b);else toast('حجم الخط '+Math.round(QZ[i]*100)+'%')}
/* علامات متعددة: علامة على الصفحة أو على آية بعينها، وكلها بقائمة وحدة */
function qMarkAdd(p,s,a){if(s&&a)p=pageOf(s,a);const m=MU();const nm=MS[(s||qPage(p)[0][0])-1][0];m.marks.push({id:Date.now().toString(36),p,s:s||0,a:a||0,t:nm+(a?' · آية '+a:'')+' · ص '+p});saveG()}
function qrList(){const m=MU(),el=$('#qr');let box=$('#qrL');if(box){box.remove();return}
  box=document.createElement('div');box.id='qrL';box.className='qrl';
  box.innerHTML=`<div class="qrl-in"><div class="qrlh"><b>الفهرس والعلامات</b><button type="button" class="qib" data-qrlx aria-label="إغلاق">${I('plus')}</button></div><div class="seg qrlt"><button type="button" data-qlt="marks" class="on">علاماتي ${m.marks.length?'· '+m.marks.length:''}</button><button type="button" data-qlt="sura">السور</button><button type="button" data-qlt="juz">الأجزاء</button></div><div class="qrl-b"></div></div>`;
  el.appendChild(box);qrListTab(m.marks.length?'marks':'sura')}
function qrListTab(k){const box=$('#qrL');if(!box)return;const m=MU();box.querySelectorAll('[data-qlt]').forEach(b=>b.classList.toggle('on',b.dataset.qlt===k));const B=box.querySelector('.qrl-b');
  const row=(n,t,s,p,id)=>`<li><button type="button" class="mrow" data-qgo="${p}"><span class="mn">${n}</span><span class="mt"><b>${esc(t)}</b><small>${esc(s)}</small></span><span class="mpg">ص ${p}</span></button>${id?`<button type="button" class="mdel" data-qdel="${id}" aria-label="احذف العلامة">${I('plus')}</button>`:''}</li>`;
  B.innerHTML=k==='marks'?(m.marks.length?`<ol class="mlist">${m.marks.slice().reverse().map((x,i)=>row(m.marks.length-i,x.t||'علامة','الجزء '+pageInfo(x.p).j+(x.a?' · علامة على آية':' · علامة على الصفحة'),x.p,x.id)).join('')}</ol>`:`<p class="qempty">${I('bookmark')}<b>ما في علامات لسا</b><small>اضغط على أي آية أو على زر العلامة فوق، وبتقدر تحفظ أكثر من مكان.</small></p>`)
    :k==='sura'?`<ol class="mlist">${MS.map((x,i)=>row(i+1,x[0],(x[2]?'مدنية':'مكية')+' · '+x[1]+' آية',suraPage(i+1))).join('')}</ol>`
    :`<ol class="mlist">${MJ.map((x,i)=>row(i+1,'الجزء '+(i+1),'يبدأ من '+MS[x[0]-1][0]+' '+x[1],juzPage(i+1))).join('')}</ol>`}
/* اختيار آية: علامة، نسخ، مشاركة */
function qrPick(sp){$('#qrMk')&&$('#qrMk').remove();$('#qr')&&$('#qr').classList.remove('qsel');document.querySelectorAll('#qr .qa.sel').forEach(x=>x.classList.remove('sel'));if(!sp){QSEL=null;return}
  $('#qrS')&&$('#qrS').remove();sp.classList.add('sel');const s=+sp.dataset.qs,a=+sp.dataset.qa;QSEL={s,a};const has=MU().marks.some(x=>x.s===s&&x.a===a);
  const b=document.createElement('div');b.id='qrMk';b.className='qrmk';b.setAttribute('role','toolbar');b.setAttribute('aria-label','الآية '+a);
  const bt=(k,ic,l,on)=>`<button type="button" ${k}${on?' class="on" aria-pressed="true"':''}><i>${I(ic)}</i><span>${l}</span></button>`;
  b.innerHTML=`<div class="qrmk-h"><span><b>سورة ${esc(MS[s-1][0])}</b><small>الآية ${qAr(a)} · صفحة ${qAr(pageOf(s,a))}</small></span><button type="button" class="qib" data-qmkx aria-label="إغلاق">${I('plus')}</button></div>
    <div class="qrmk-b">${bt('data-qpl','headphones','استمع')}${bt('data-qtf','book','تفسير')}${bt('data-qam','bookmark',has?'محفوظة':'علامة',has)}${bt('data-qac','copy','نسخ')}${bt('data-qai','image','صورة')}${bt('data-qas','share','مشاركة')}</div>`;
  $('#qr').appendChild(b);$('#qr').classList.add('qsel');
  /* اللوحة تحت؛ إذا الآية تحتها منطلّعها لفوق شوي */
  requestAnimationFrame(()=>{const r=sp.getBoundingClientRect(),B=b.getBoundingClientRect(),sl=sp.closest('.qslide');if(sl&&r.bottom>B.top-10)sl.scrollBy({top:r.bottom-B.top+28,behavior:'smooth'})})}
const qTxt=({s,a})=>`${qBody(s,a)} ﴿${MS[s-1][0]}: ${a}﴾`;
document.addEventListener('click',async e=>{const t=e.target;if(!t.closest('#qr'))return;
  if(QR.fx){if(t.closest('[data-qfxx]'))qFocus(false);else qFxShow();return}
  if(t.closest('[data-qfx]')){qFocus(true);return}
  if(t.closest('[data-qrx]')){qrClose();return}
  const n=t.closest('[data-qrn]');if(n){qrTurn(+n.dataset.qrn);return}
  if(t.closest('[data-qrset]')){qrSet();return}
  if(t.closest('[data-qrsx]')||(t.closest('#qrS')&&!t.closest('.qrs-in'))){$('#qrS')&&$('#qrS').remove();return}
  const qz=t.closest('[data-qz]');if(qz){qrZoom(+qz.dataset.qz);return}
  const qt=t.closest('[data-qsth]');if(qt){G.qth=qt.dataset.qsth;saveG();qrTheme();qrSetDraw($('#qrS'));return}
  if(t.closest('[data-qrmk]')){const m=MU(),x=qMarked(m.p);if(x){m.marks=m.marks.filter(y=>y!==x);saveG();toast('شلنا العلامة')}else{qMarkAdd(m.p);toast('حفظنا الصفحة '+m.p+' بعلاماتك')}qrDraw();return}
  if(t.closest('[data-qrlist]')){qrList();return}
  const lt=t.closest('[data-qlt]');if(lt){qrListTab(lt.dataset.qlt);return}
  const g=t.closest('[data-qgo]');if(g){$('#qrL')&&$('#qrL').remove();setPage(+g.dataset.qgo,true,true);qrDraw();return}
  const d=t.closest('[data-qdel]');if(d){const m=MU();m.marks=m.marks.filter(x=>x.id!==d.dataset.qdel);saveG();qrListTab('marks');qrDraw();return}
  if(t.closest('[data-qrretry]')){qrDraw();return}
  if(t.closest('[data-qrlx]')||(t.closest('#qrL')&&!t.closest('.qrl-in'))){$('#qrL').remove();return}
  if(QSEL&&t.closest('[data-qam]')){const m=MU(),{s,a}=QSEL;const ex=m.marks.find(x=>x.s===s&&x.a===a);if(ex){m.marks=m.marks.filter(x=>x!==ex);toast('شلنا العلامة')}else{qMarkAdd(m.p,s,a);toast('حفظنا الآية بعلاماتك')}saveG();qrDraw();return}
  if(QSEL&&t.closest('[data-qac]')){try{await navigator.clipboard.writeText(qTxt(QSEL));toast('نسخنا الآية')}catch(_){toast('ما قدرنا ننسخ')}qrPick(null);return}
  if(QSEL&&t.closest('[data-qai]')){const q=QSEL;qrPick(null);qShareImg(q);return}
  if(QSEL&&t.closest('[data-qas]')){const tx=qTxt(QSEL);try{if(navigator.share){await navigator.share({text:tx});qrPick(null);return}}catch(_){qrPick(null);return}try{await navigator.clipboard.writeText(tx);toast('نسخنا الآية للمشاركة')}catch(_){}qrPick(null);return}
  if(t.closest('[data-qmkx]')){qrPick(null);return}
  const sp=t.closest('.qa');if(sp&&!t.closest('#qrMk')){qrPick(sp.classList.contains('sel')?null:sp);return}
  if(!t.closest('#qrMk'))qrPick(null)});
document.addEventListener('keydown',e=>{const el=$('#qr');if(!el||!el.classList.contains('on')||e.target.closest('input,textarea'))return;
  if(e.key==='Escape'){if(qrBack('esc'))qrClose();e.preventDefault();e.stopPropagation()}
  else if(e.key==='ArrowLeft'||e.key==='PageDown'){qrTurn(1);e.preventDefault()}else if(e.key==='ArrowRight'||e.key==='PageUp'){qrTurn(-1);e.preventDefault()}},true);
/* كل مداخل المصحف تفتح القارئ هون بدل موقع خارجي */
document.addEventListener('click',e=>{const t=e.target;if(!t.closest('#v-mushaf'))return;
  const o=t.closest('.mopen');if(o){e.preventDefault();e.stopPropagation();qrOpen();return}
  const g=t.closest('[data-mgo]');if(g){e.preventDefault();e.stopPropagation();qrOpen(+g.dataset.mgo)}},true);
{const rm=renderMushaf;renderMushaf=function(...a){const r=rm.apply(this,a);try{const o=document.querySelector('#v-mushaf .mopen');if(o){o.removeAttribute('target');o.setAttribute('href','#');o.innerHTML=I('quran')+' اقرأ من صفحة '+MU().p}
  const n=document.querySelector('#v-mushaf .msrc');if(n)n.innerHTML='المصحف كامل داخل زوّادة ويشتغل بدون إنترنت: النص من <a href="https://tanzil.net" target="_blank" rel="noopener">مشروع تنزيل</a> (الرسم العثماني، رواية حفص)، بخط Amiri Quran المفتوح، وبترقيم صفحات مصحف المدينة النبوية. اضغط على أي آية لتحفظها بعلاماتك.'}catch(_){}return r}}
try{ACT.quran[2]=()=>qrOpen()}catch(_){}
/* البحث يفتح السورة مباشرة بالقارئ */
{const c0=cmdIndex;cmdIndex=function(){const R=c0();try{R.forEach(r=>{if(r.k==='سورة'){const n=r.t.replace(/^سورة /,''),i=MS.findIndex(x=>x[0]===n);if(i>=0)r.f=()=>{go('mushaf');qrOpen(suraPage(i+1))}}})}catch(_){}return R}}
/* تحميل مسبق بهدوء لما يفتح صفحة المصحف */
{const g0=go;go=function(v,...a){const r=g0(v,...a);if(v==='mushaf')setTimeout(()=>qrLoad().catch(()=>{}),400);return r}}

/* مشاركة الآية كصورة: ورقة مصحف بإطار أخضر وذهبي وخط القرآن نفسه */
async function qShareImg({s,a}){const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  try{await document.fonts.load('64px zwq')}catch(_){}
  const g=x.createRadialGradient(W/2,H*.35,100,W/2,H/2,900);g.addColorStop(0,'#fbf4e2');g.addColorStop(1,'#efe2c3');x.fillStyle=g;x.fillRect(0,0,W,H);
  for(let i=0;i<9000;i++){x.fillStyle=`rgba(110,85,40,${Math.random()*.05})`;x.fillRect(Math.random()*W,Math.random()*H,1+Math.random()*2,1)}
  x.strokeStyle='#2c2566';x.lineWidth=8;x.strokeRect(44,44,W-88,H-88);x.strokeStyle='#b08a3e';x.lineWidth=3;x.strokeRect(60,60,W-120,H-120);
  const star=(cx,cy,R,col)=>{x.beginPath();for(let k=0;k<16;k++){const r=k%2?R*.7654:R,an=k*Math.PI/8;x.lineTo(cx+r*Math.sin(an),cy-r*Math.cos(an))}x.closePath();x.fillStyle=col;x.fill()};
  x.direction='rtl';x.textAlign='center';x.textBaseline='middle';
  x.fillStyle='#2c2566';x.font='700 58px zwq, Amiri, serif';x.fillText('سورة '+MS[s-1][0],W/2,170);star(W/2-260,170,14,'#b08a3e');star(W/2+260,170,14,'#b08a3e');
  x.fillStyle='rgba(176,138,62,.6)';x.fillRect(W/2-200,222,400,2);
  const tx=qBody(s,a)+' ﴿'+qAr(a)+'﴾',words=tx.split(/\s+/);let fs=70,lines=[];
  const wrap=()=>{x.font=fs+'px zwq, Amiri, serif';lines=[];let ln='';for(const w of words){const t2=ln?ln+' '+w:w;if(x.measureText(t2).width>W-220&&ln){lines.push(ln);ln=w}else ln=t2}if(ln)lines.push(ln)};
  wrap();while(lines.length*fs*1.95>H-560&&fs>34){fs-=4;wrap()}
  x.fillStyle='#1d1912';const lh=fs*1.95,y0=H/2+40-(lines.length-1)*lh/2;lines.forEach((l,i)=>x.fillText(l,W/2,y0+i*lh));
  x.font='500 30px Alx, Alexandria, sans-serif';x.fillStyle='#7a6a4e';x.fillText(MS[s-1][0]+' · الآية '+qAr(a),W/2,H-170);
  star(W/2,H-112,10,'#2c2566');x.font='600 26px Alx, Alexandria, sans-serif';x.fillStyle='#9a8a6c';x.fillText('زوّادة',W/2,H-80);
  const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob){toast('ما قدرنا نجهّز الصورة');return}
  const f=new File([blob],'aya-'+s+'-'+a+'.png',{type:'image/png'});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:qTxt({s,a})});return}}catch(e){if(e&&e.name==='AbortError')return}
  const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=f.name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('حفظنا الصورة')}
if(!ICONS.image)ICONS.image='<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/>';
/* لون الورق: كل نوع ورق مع حبره ولون أرقامه وتظليله — الورق نفسه هو خلفية القارئ كلها */
const QTH=[['paper','ورقي'],['new','جديد'],['antique','عتيق'],['silk','حريري'],['calm','مريح للعين'],['night','غامق']];
const QTH_OLD={white:'new',sepia:'antique'};
function qrTheme(){const el=$('#qr');if(!el)return;if(QTH_OLD[G.qth]){G.qth=QTH_OLD[G.qth];saveG()}el.dataset.qth=QTH.some(x=>x[0]===G.qth)?G.qth:'paper'}
/* لوحة «الخط والورق»: حجم واضح بـ − و +، وأنواع الورق كصفحات صغيرة حقيقية */
function qrSet(){let b=$('#qrS');if(b){b.remove();return}$('#qrL')&&$('#qrL').remove();qrPick(null);
  b=document.createElement('div');b.id='qrS';b.className='qrs';b.setAttribute('role','dialog');b.setAttribute('aria-label','الخط والورق');qrSetDraw(b);$('#qr').appendChild(b)}
function qrSetDraw(b){if(!b)return;const zi=G.qz==null?2:G.qz,th=$('#qr').dataset.qth;
  b.innerHTML=`<div class="qrs-in"><div class="qrs-h"><b>الخط والورق</b><button type="button" class="qib" data-qrsx aria-label="إغلاق">${I('plus')}</button></div>
    <div class="qrs-r"><span>حجم الخط</span><div class="qrs-z"><button type="button" data-qz="-1" aria-label="صغّر الخط"${zi<=0?' disabled':''}>${I('minus')}</button><b>${Math.round(QZ[zi]*100)}%</b><button type="button" data-qz="1" aria-label="كبّر الخط"${zi>=QZ.length-1?' disabled':''}>${I('plus')}</button></div></div>
    <p class="qrs-tip">وبتقدر تكبّر وتصغّر بإصبعين على الصفحة</p>
    <div class="qrs-c"><span>الورق</span><div class="qrs-sw">${QTH.map(([k,t])=>`<button type="button" data-qsth="${k}" class="${k===th?'on':''}" aria-pressed="${k===th}"><i class="pv" data-qth="${k}"><em></em><em></em><em></em></i><small>${t}</small></button>`).join('')}</div></div>
    ${typeof tjPanel==='function'?tjPanel():''}
    <p class="qrs-src">النص من <a href="https://tanzil.net" target="_blank" rel="noopener">مشروع تنزيل</a> · الرسم العثماني، رواية حفص · خط Amiri Quran · ترقيم مصحف المدينة النبوية</p></div>`}
/* تغيّر حجم النافذة (فتح وتسكير جوال الفولد، تدوير، كمبيوتر): منحافظ على نفس الصفحة */
{let t=0,w0=innerWidth,h0=innerHeight;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{const el=$('#qr');if(!el||!el.classList.contains('on')||!QRT)return;
  const wc=Math.abs(innerWidth-w0)>1;w0=innerWidth;h0=innerHeight;
  if(QR.sp!==qSpread()){QR.tk=null;qrDraw();return}
  if(!QR.tk)return;if(wc){QR.w=0;qrMeasure()}qRefit();QR.tk.scrollTo({left:qLeft(QR.cur),behavior:'instant'})},140)})}
