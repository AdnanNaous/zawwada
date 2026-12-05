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
    h+=`<span class="qa${mk?' mk':''}" data-qs="${s}" data-qa="${a}">${qTx(tx).replace(/ (?=[\u06D6-\u06DC])/g,'\u00A0')}<i class="qn">۝${qAr(a)}</i></span> `}
  return h+(cur?'</p>':'')}
function qrHead(p){const V=qPage(p),s=V.length?V[0][0]:1,pi=pageInfo(p);return{t:'سورة '+MS[s-1][0],j:pi.j}}
/* ===== القارئ: شريط صفحات أفقي بالتمرير الأصلي =====
   كل صفحة (أو صفحتين متقابلتين بالكمبيوتر) «شريحة» بشريط أفقي مع scroll-snap: الإصبع بيقلب الصفحة مباشرة،
   والأسهم والكيبورد بيمرّروا بنعومة. الصفحة الحالية وجيرانها (±2) مرسومين مسبقاً بوقت الفراغ،
   فالقلب ما بيبني ولا بيقيس شي بلحظتها (هاد كان سبب التعليق بالكمبيوتر). البعيد بيتفرّغ ليضل خفيف. */
/* أيقونة وضع التركيز: إطار هادي حوالين مصحف مفتوح */
if(typeof LI!=='undefined'&&!LI.qfocus)LI.qfocus='<path d="M4 8.5V5.5A1.5 1.5 0 0 1 5.5 4h3M15.5 4h3A1.5 1.5 0 0 1 20 5.5v3M20 15.5v3a1.5 1.5 0 0 1-1.5 1.5h-3M8.5 20h-3A1.5 1.5 0 0 1 4 18.5v-3"/><path d="M12 9.6c-1.15-.85-2.5-1.15-3.9-1v6.3c1.4-.15 2.75.15 3.9 1 1.15-.85 2.5-1.15 3.9-1V8.6c-1.4-.15-2.75.15-3.9 1zM12 9.6v6.3"/>';
const QR={tk:null,sl:null,sp:null,n:0,cur:-1,tgt:-1,fill:new Set(),w:0,jt:0,bi:-1,scr:0,su:0,fx:false};
function qSpread(){return innerWidth>=1024&&innerWidth>innerHeight*1.1}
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
function qFit(s){if(!s)return;s.style.removeProperty('--qfs');if(!qFitOn())return;const Q=[...s.querySelectorAll('.qin')];if(!Q.length)return;let f=qrFs();
  for(let k=0;k<5;k++){let r=1;for(const q of Q){const v=q.scrollHeight/Math.max(1,q.clientHeight);if(v>r)r=v}if(r<=1.004)break;f=Math.max(14,f*Math.min(.975,1/Math.sqrt(r)));s.style.setProperty('--qfs',f.toFixed(2)+'px')}}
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
function qBub(u,x){const b=$('#qrBub');if(!b||u<0)return;
  if(u!==QR.bi){QR.bi=u;const P=qUnitPages(u),hd=qrHead(P[0]);b.querySelector('b').textContent=hd.t;b.querySelector('small').textContent='الجزء '+qAr(hd.j)+' · صفحة '+(P.length>1?qAr(P[0])+' – '+qAr(P[1]):qAr(P[0]))}
  if(x==null)b.style.left='';else{const h=b.offsetWidth/2+8;b.style.left=Math.max(h,Math.min(innerWidth-h,x))+'px'}
  b.classList.add('on');clearTimeout(qBub._t);if(!QR.scr)qBub._t=setTimeout(()=>b.classList.remove('on'),1400)}
/* شريط السحب: من اليمين (الفاتحة) لليسار (الناس)، وعليه علامات الأجزاء */
const qFrac=u=>(qUnitPages(u)[0]-1)/603;
function qScrubSet(u){const sc=$('#qrSc');if(!sc)return;const p=qUnitPages(u)[0];sc.style.setProperty('--f',qFrac(u).toFixed(4));sc.querySelector('.qrno').textContent=qAr(p);
  sc.setAttribute('aria-valuenow',p);sc.setAttribute('aria-valuetext','صفحة '+p+' · '+qrHead(p).t)}
/* السحب بس من الدائرة نفسها، وبعد حركة حقيقية: لمسة غلط على الشريط ما بتنقلك لمكان تاني */
function qScrub(sc){const K=46;let on=0,mv=0,x0=0,dx=0;
  const pos=x=>{const r=sc.getBoundingClientRect(),f=Math.max(0,Math.min(1,(r.right-x-K/2)/Math.max(1,r.width-K))),u=qUnitOf(Math.round(f*603)+1);
    if(u===QR.su&&mv>1)return;mv=2;QR.su=u;qScrubSet(u);qBub(u,r.right-K/2-qFrac(u)*(r.width-K))};
  sc.addEventListener('pointerdown',e=>{if(e.button>0||!QR.tk)return;const k=sc.querySelector('.qscr-k').getBoundingClientRect();
    if(e.clientX<k.left-16||e.clientX>k.right+16){qBub(QR.cur);return}
    on=1;mv=0;x0=e.clientX;dx=(k.left+k.width/2)-x0;QR.su=QR.cur;try{sc.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  sc.addEventListener('pointermove',e=>{if(!on)return;if(!mv){if(Math.abs(e.clientX-x0)<6)return;mv=1;QR.scr=1;qrPick(null);sc.classList.add('drag')}pos(e.clientX+dx)});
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
  const h=$('#qrFx');if(on){if((G.qfxn||0)<3){G.qfxn=(G.qfxn||0)+1;saveG();qFocusHint()}}else if(h)h.classList.remove('on')}
function qFocusHint(){const el=$('#qr');let h=$('#qrFx');if(!h){h=document.createElement('div');h.id='qrFx';h.className='qfx';h.setAttribute('role','status');el.appendChild(h)}
  const pc=matchMedia('(pointer:fine)').matches,how=pc?'اقلب بعجلة الماوس أو التاتش باد':'اقلب بإصبعك'+(NAT==='android'?' أو بأزرار الصوت':''),out=pc?'وللخروج Esc مرتين':'وللخروج ارجع مرتين';
  h.innerHTML='<b>وضع التركيز</b><small>'+how+' · '+out+'</small>';
  h.classList.add('on');clearTimeout(qFocusHint._t);qFocusHint._t=setTimeout(()=>h.classList.remove('on'),3800)}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&QR.fx)qrBack._f=Date.now()});
function qrDraw(dir){const el=$('#qr');if(!el)return;QSEL=null;$('#qrMk')&&$('#qrMk').remove();qrTheme();
  const pg=$('#qrPg');
  if(!QRT){QR.tk=null;pg.innerHTML='<div class="qload"><span></span><b>نجهّز المصحف…</b></div>';qrLoad().then(()=>qrDraw()).catch(()=>{pg.innerHTML='<div class="qload"><b>ما قدرنا نفتح المصحف</b><small>افتح زوّادة مرة وإنت متصل بالإنترنت، وبعدها بيشتغل بدون نت.</small><button type="button" class="pill" data-qrretry>جرّب مرة ثانية</button></div>'});return}
  if(!QR.tk||!document.getElementById('qrTk')||QR.sp!==qSpread()){qrBuild();qrMeasure()}
  const u=qUnitOf(MU().p);
  if(dir===undefined){qFill(u,true)}
  if(u!==QR.cur)qGoUnit(u,dir!==undefined);else{qrHeadSet(u);qWin(u)}}
function qrOpen(p){if(p)setPage(p,true,true);let el=$('#qr');
  if(!el){el=document.createElement('div');el.id='qr';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','المصحف');el.dir='rtl';
    el.innerHTML=`<header class="qrh"><button type="button" class="qib" data-qrx aria-label="إغلاق المصحف">${I('plus')}</button><div class="qrt"><b></b><small></small></div>
      <div class="qtools"><button type="button" class="qib" data-qfx aria-label="وضع التركيز" title="وضع التركيز">${I('qfocus')}<span>وضع التركيز</span></button><button type="button" class="qib" data-qrset aria-label="الخط والألوان" title="الخط والألوان">${I('type')}<span>الخط والألوان</span></button><button type="button" class="qib" data-qrlist aria-label="الفهرس والعلامات" title="الفهرس والعلامات">${I('list')}<span>الفهرس</span></button><button type="button" class="qib qmk" data-qrmk aria-label="علامة على هذه الصفحة" title="علامة">${I('bookmark')}<span>علامة</span></button></div></header>
      <div class="qrpg" id="qrPg"></div>
      <footer class="qrf"><button type="button" class="qnav" data-qrn="-1" aria-label="الصفحة السابقة">${I('chev')}</button>
        <div class="qscr" id="qrSc" role="slider" tabindex="0" aria-label="اسحب لتتنقّل بين الصفحات" aria-valuemin="1" aria-valuemax="604"><div class="qscr-t">${MJ.slice(1).map(x=>`<i style="--t:${((pageOf(x[0],x[1])-1)/603).toFixed(4)}"></i>`).join('')}<i class="qscr-f"></i></div><span class="qscr-k"><b class="qrno"></b></span></div>
        <button type="button" class="qnav nx" data-qrn="1" aria-label="الصفحة التالية">${I('chev')}</button></footer>
      <div class="qbub" id="qrBub" aria-hidden="true"><b></b><small></small></div>`;
    document.body.appendChild(el);qrPinch($('#qrPg'));qWheel($('#qrPg'));qScrub($('#qrSc'))}
  document.documentElement.classList.add('qr-on');el.classList.add('on');
  try{if(!(history.state&&history.state.qr))history.pushState({zw:1,qr:1,v:curView()},'')}catch(_){}
  QR.tk=null;QR.bi=-1;qrDraw();setTimeout(()=>{try{const s=QR.sl&&QR.sl[QR.cur];s&&s.focus({preventScroll:true})}catch(_){}},60)}
function qrClose(fromPop){const el=$('#qr');if(!el||!el.classList.contains('on'))return;if(QR.fx)qFocus(false);el.classList.remove('on');document.documentElement.classList.remove('qr-on');$('#qrS')&&$('#qrS').remove();
  if(!fromPop&&history.state&&history.state.qr){try{history.back()}catch(_){}}
  setTimeout(()=>{if(!el.classList.contains('on')){const pg=$('#qrPg');if(pg)pg.textContent='';QR.tk=null;QR.sl=null;QR.fill.clear()}},400);
  try{if(curView()==='mushaf')renderMushaf();renderToday()}catch(_){}}
function qrTurn(d){if(!QR.tk)return;const u=QR.cur+d;if(u<0||u>=QR.n)return;qrPick(null);qGoUnit(u,true)}
const qrStep=qrTurn;
/* الرجوع (زر أندرويد أو سحبة الطرف، رجوع المتصفح، Esc) ما بيطلّعك من المصحف فجأة:
   أول شي بيسكّر اللي فاتح (لوحة، اختيار آية، وضع التركيز)، وبعدها لازم ترجع مرة تانية خلال ثانيتين */
function qrBack(k){if($('#qrS')){$('#qrS').remove();return 0}if($('#qrL')){$('#qrL').remove();return 0}if($('#qrT')){$('#qrT').remove();return 0}
  if(QSEL||$('#qrMk')){qrPick(null);return 0}if(QR.fx){const n=Date.now();if(n-(qrBack._f||0)<2200){qrBack._f=0;qFocus(false)}else{qrBack._f=n;toast(k==='esc'?'اضغط Esc كمان مرة لتطلع من وضع التركيز':'ارجع كمان مرة لتطلع من وضع التركيز')}return 0}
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
function qrPick(sp){$('#qrMk')&&$('#qrMk').remove();document.querySelectorAll('#qr .qa.sel').forEach(x=>x.classList.remove('sel'));if(!sp){QSEL=null;return}
  $('#qrS')&&$('#qrS').remove();sp.classList.add('sel');const s=+sp.dataset.qs,a=+sp.dataset.qa;QSEL={s,a};const has=MU().marks.some(x=>x.s===s&&x.a===a);
  const b=document.createElement('div');b.id='qrMk';b.className='qrmk';b.setAttribute('role','toolbar');b.setAttribute('aria-label','الآية '+a);
  b.innerHTML=`<b>${esc(MS[s-1][0])} · ${qAr(a)}</b><div class="qrmk-b"><button type="button" data-qam${has?' class="on" aria-pressed="true"':''}>${I('bookmark')}<span>${has?'محفوظة':'علامة'}</span></button><button type="button" data-qtf>${I('book')}<span>تفسير</span></button><button type="button" data-qpl>${I('headphones')}<span>استمع</span></button><button type="button" data-qac>${I('copy')}<span>نسخ</span></button><button type="button" data-qai>${I('image')}<span>صورة</span></button><button type="button" data-qas>${I('share')}<span>مشاركة</span></button></div>`;
  $('#qr').appendChild(b);
  /* اللوحة تحت؛ إذا الآية تحتها منطلّعها لفوق شوي */
  requestAnimationFrame(()=>{const r=sp.getBoundingClientRect(),B=b.getBoundingClientRect(),sl=sp.closest('.qslide');if(sl&&r.bottom>B.top-10)sl.scrollBy({top:r.bottom-B.top+28,behavior:'smooth'})})}
const qTxt=({s,a})=>`${qBody(s,a)} ﴿${MS[s-1][0]}: ${a}﴾`;
document.addEventListener('click',async e=>{const t=e.target;if(!t.closest('#qr'))return;
  if(QR.fx)return;
  if(t.closest('[data-qfx]')){qFocus(true);return}
  if(t.closest('[data-qrx]')){qrClose();return}
  const n=t.closest('[data-qrn]');if(n){qrTurn(+n.dataset.qrn);return}
  if(t.closest('[data-qrset]')){qrSet();return}
  if(t.closest('[data-qrsx]')||(t.closest('#qrS')&&!t.closest('.qrs-in'))){$('#qrS')&&$('#qrS').remove();return}
  const qz=t.closest('[data-qz]');if(qz){qrZoom(+qz.dataset.qz);return}
  const qt=t.closest('[data-qsth]');if(qt){G.qth=qt.dataset.qsth;saveG();qrTheme();qrSetDraw($('#qrS'));return}
  const qb=t.closest('[data-qsbg]');if(qb){G.qbg=qb.dataset.qsbg;saveG();qrTheme();qrSetDraw($('#qrS'));return}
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
  x.strokeStyle='#1d6b4f';x.lineWidth=8;x.strokeRect(44,44,W-88,H-88);x.strokeStyle='#b08a3e';x.lineWidth=3;x.strokeRect(60,60,W-120,H-120);
  const star=(cx,cy,R,col)=>{x.beginPath();for(let k=0;k<16;k++){const r=k%2?R*.7654:R,an=k*Math.PI/8;x.lineTo(cx+r*Math.sin(an),cy-r*Math.cos(an))}x.closePath();x.fillStyle=col;x.fill()};
  x.direction='rtl';x.textAlign='center';x.textBaseline='middle';
  x.fillStyle='#1d6b4f';x.font='700 58px zwq, Amiri, serif';x.fillText('سورة '+MS[s-1][0],W/2,170);star(W/2-260,170,14,'#b08a3e');star(W/2+260,170,14,'#b08a3e');
  x.fillStyle='rgba(176,138,62,.6)';x.fillRect(W/2-200,222,400,2);
  const tx=qBody(s,a)+' ﴿'+qAr(a)+'﴾',words=tx.split(/\s+/);let fs=70,lines=[];
  const wrap=()=>{x.font=fs+'px zwq, Amiri, serif';lines=[];let ln='';for(const w of words){const t2=ln?ln+' '+w:w;if(x.measureText(t2).width>W-220&&ln){lines.push(ln);ln=w}else ln=t2}if(ln)lines.push(ln)};
  wrap();while(lines.length*fs*1.95>H-560&&fs>34){fs-=4;wrap()}
  x.fillStyle='#1d1912';const lh=fs*1.95,y0=H/2+40-(lines.length-1)*lh/2;lines.forEach((l,i)=>x.fillText(l,W/2,y0+i*lh));
  x.font='500 30px Alx, Alexandria, sans-serif';x.fillStyle='#7a6a4e';x.fillText(MS[s-1][0]+' · الآية '+qAr(a),W/2,H-170);
  star(W/2,H-112,10,'#1d6b4f');x.font='600 26px Alx, Alexandria, sans-serif';x.fillStyle='#9a8a6c';x.fillText('زوّادة',W/2,H-80);
  const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob){toast('ما قدرنا نجهّز الصورة');return}
  const f=new File([blob],'aya-'+s+'-'+a+'.png',{type:'image/png'});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:qTxt({s,a})});return}}catch(e){if(e&&e.name==='AbortError')return}
  const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download=f.name;document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('حفظنا الصورة')}
if(!ICONS.image)ICONS.image='<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 17l-5-5-9 8"/>';
/* ألوان الصفحة والخلفية ورا المصحف */
const QTH=[['paper','ورقي'],['white','أبيض'],['sepia','عتيق'],['night','ليلي']];
const QBG=[['auto','تلقائي'],['ink','حبري'],['walnut','جوزي'],['slate','رمادي'],['linen','كتّاني']];
function qrTheme(){const el=$('#qr');if(!el)return;el.dataset.qth=QTH.some(x=>x[0]===G.qth)?G.qth:'paper';
  let b=QBG.some(x=>x[0]===G.qbg)?G.qbg:'auto';if(b==='auto')b=document.documentElement.classList.contains('dark')?'ink':'linen';el.dataset.qbg=b}
/* لوحة «الخط والألوان»: حجم واضح بـ − و +، ولون الصفحة، والخلفية */
function qrSet(){let b=$('#qrS');if(b){b.remove();return}$('#qrL')&&$('#qrL').remove();qrPick(null);
  b=document.createElement('div');b.id='qrS';b.className='qrs';b.setAttribute('role','dialog');b.setAttribute('aria-label','الخط والألوان');qrSetDraw(b);$('#qr').appendChild(b)}
function qrSetDraw(b){const zi=G.qz==null?2:G.qz,th=$('#qr').dataset.qth,bg=QBG.some(x=>x[0]===G.qbg)?G.qbg:'auto';
  b.innerHTML=`<div class="qrs-in"><div class="qrs-h"><b>الخط والألوان</b><button type="button" class="qib" data-qrsx aria-label="إغلاق">${I('plus')}</button></div>
    <div class="qrs-r"><span>حجم الخط</span><div class="qrs-z"><button type="button" data-qz="-1" aria-label="صغّر الخط"${zi<=0?' disabled':''}>${I('minus')}</button><b>${Math.round(QZ[zi]*100)}%</b><button type="button" data-qz="1" aria-label="كبّر الخط"${zi>=QZ.length-1?' disabled':''}>${I('plus')}</button></div></div>
    <p class="qrs-tip">وبتقدر تكبّر وتصغّر بإصبعين على الصفحة</p>
    <div class="qrs-c"><span>لون الصفحة</span><div class="qrs-sw">${QTH.map(([k,t])=>`<button type="button" data-qsth="${k}" class="${k===th?'on':''}" aria-pressed="${k===th}"><i class="pv-${k}"></i><small>${t}</small></button>`).join('')}</div></div>
    <div class="qrs-c"><span>الخلفية</span><div class="qrs-sw">${QBG.map(([k,t])=>`<button type="button" data-qsbg="${k}" class="${k===bg?'on':''}" aria-pressed="${k===bg}"><i class="bv-${k}"></i><small>${t}</small></button>`).join('')}</div></div>
    ${typeof tjPanel==='function'?tjPanel():''}
    <p class="qrs-src">النص من <a href="https://tanzil.net" target="_blank" rel="noopener">مشروع تنزيل</a> · الرسم العثماني، رواية حفص · خط Amiri Quran · ترقيم مصحف المدينة النبوية</p></div>`}
/* تغيّر حجم النافذة (فتح وتسكير جوال الفولد، تدوير، كمبيوتر): منحافظ على نفس الصفحة */
{let t=0,w0=innerWidth,h0=innerHeight;addEventListener('resize',()=>{clearTimeout(t);t=setTimeout(()=>{const el=$('#qr');if(!el||!el.classList.contains('on')||!QRT)return;
  const wc=Math.abs(innerWidth-w0)>1;w0=innerWidth;h0=innerHeight;
  if(QR.sp!==qSpread()){QR.tk=null;qrDraw();return}
  if(!QR.tk)return;if(wc){QR.w=0;qrMeasure()}qRefit();QR.tk.scrollTo({left:qLeft(QR.cur),behavior:'instant'})},140)})}
