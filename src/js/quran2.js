/* ===== المصحف: تفسير، استماع، وبحث =====
   ١. التفسير الميسّر (مجمع الملك فهد، عبر مشروع تنزيل) من ملف محلي — بيشتغل بدون نت بعد أول مرة.
   ٢. الاستماع: تلاوة آية آية من everyayah.com، مع تظليل الآية وقلب الصفحة لحاله، والبسملة قبل كل سورة (غير التوبة).
   ٣. البحث: بنص المصحف الإملائي بدون تشكيل، أو «البقرة 255» / «2:255» للانتقال مباشرة. */

/* ---------- مساعدات ---------- */
const qStep=(s,a,d)=>{a+=d;if(a<1){s--;if(s<1)return null;a=MS[s-1][1]}else if(a>MS[s-1][1]){s++;if(s>114)return null;a=1}return[s,a]};
/* الصفحات المعروضة هلّق (صفحتين على الكمبيوتر) */
function qShown(){const p=MU().p;if(qSpread()){const r0=p%2?p:p-1;return[r0,Math.min(604,r0+1)]}return[p]}
/* رأس الصفحة: إذا الصفحة فيها جزأين منكتبهم التنين */
{const h0=qrHead;qrHead=function(p){const r=h0(p);try{const V=qPage(p);if(V.length){const j2=juzOf(...V[V.length-1]);if(j2!==r.j)r.j=r.j+' و'+j2}}catch(_){}return r}}

/* ---------- ١. التفسير ---------- */
let QTF=null,QTFL=null;
function qtfLoad(){if(QTF)return Promise.resolve(QTF);if(QTFL)return QTFL;
  QTFL=fetch('data/tafsir-muyassar.txt').then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const A=new Array(6236);
    for(const l of t.split('\n')){const m=/^(\d+)\|(\d+)\|(.+)$/.exec(l);if(m)A[QOFF[m[1]-1]+(+m[2])-1]=m[3].trim()}QTF=A;return A}).catch(e=>{QTFL=null;throw e});return QTFL}
function qtfOpen(s,a){qrPick(null);$('#qrL')&&$('#qrL').remove();let box=$('#qrT');
  if(!box){box=document.createElement('div');box.id='qrT';box.className='qrl qtf';box.setAttribute('role','dialog');box.setAttribute('aria-label','التفسير');
    box.innerHTML=`<div class="qrl-in"><div class="qrlh"><b>التفسير الميسّر</b><button type="button" class="qib" data-qtfx aria-label="إغلاق التفسير">${I('plus')}</button></div><div class="qrl-b qtf-b"></div></div>`;$('#qr').appendChild(box)}
  box.querySelector('.qtf-b').innerHTML='<div class="qload"><span></span><b>نجهّز التفسير…</b></div>';
  Promise.all([qrLoad(),qtfLoad()]).then(()=>qtfDraw(s,a)).catch(()=>{const b=box.querySelector('.qtf-b');if(b)b.innerHTML='<p class="qempty"><b>ما قدرنا نفتح التفسير</b><small>افتحه مرة وإنت متصل بالإنترنت، وبعدها بيشتغل بدون نت.</small></p>'})}
/* الميسّر أحياناً بيفسّر كذا آية سوا بفقرة وحدة: منعرض المجموعة كاملة ومنتنقّل بين المجموعات */
function qtfGroup(s,a){const T=i=>QTF[QOFF[s-1]+i-1],x=T(a);let a0=a,a1=a;while(a0>1&&T(a0-1)===x)a0--;while(a1<MS[s-1][1]&&T(a1+1)===x)a1++;return[a0,a1]}
function qtfDraw(s,a){const box=$('#qrT');if(!box||!QTF)return;const[a0,a1]=qtfGroup(s,a);box.dataset.s=s;box.dataset.a=a0;box.dataset.e=a1;
  const B=box.querySelector('.qtf-b'),pv=qStep(s,a0,-1),nx=qStep(s,a1,1),ay=[];for(let k=a0;k<=a1;k++)ay.push(`${esc(qBody(s,k))} <i class="qn">۝${qAr(k)}</i>`);
  B.innerHTML=`<p class="qtf-ref">سورة ${esc(MS[s-1][0])} · ${a0===a1?'الآية '+qAr(a0):'الآيات '+qAr(a0)+'–'+qAr(a1)} · صفحة ${qAr(pageOf(s,a0))}</p>
    <p class="qtf-ay">${ay.join(' ')}</p>
    <p class="qtf-tx">${esc(QTF[QOFF[s-1]+a0-1]||'')}</p>
    <div class="qtf-nav"><button type="button" class="qtf-bt" data-qtfn="-1"${pv?'':' disabled'}>${I('chev')}<span>السابقة</span></button>
      <button type="button" class="qtf-bt pl" data-qtfpl>${I('play')}<span>استمع</span></button>
      <button type="button" class="qtf-bt nx" data-qtfn="1"${nx?'':' disabled'}><span>التالية</span>${I('chev')}</button></div>
    <p class="qsrc">التفسير الميسّر · مجمع الملك فهد لطباعة المصحف الشريف · عبر <a href="https://tanzil.net" target="_blank" rel="noopener">مشروع تنزيل</a></p>`;
  B.scrollTop=0}

/* ---------- ٢. الاستماع ---------- */
const QRC=[['Alafasy_128kbps','مشاري العفاسي'],['Husary_128kbps','محمود خليل الحصري'],['Minshawy_Murattal_128kbps','محمد صديق المنشاوي'],['Abdul_Basit_Murattal_192kbps','عبد الباسط عبد الصمد'],
  ['Maher_AlMuaiqly_64kbps','ماهر المعيقلي'],['Abdurrahmaan_As-Sudais_192kbps','عبد الرحمن السديس'],['Yasser_Ad-Dussary_128kbps','ياسر الدوسري'],
  ['Husary_Muallim_128kbps','الحصري · المصحف المعلّم'],['Minshawy_Teacher_128kbps','المنشاوي · المصحف المعلّم']];
const QAU={el:null,on:false,paused:false,s:0,a:0,bs:false};
const q3=n=>String(n).padStart(3,'0');
const qauRc=()=>QRC.find(x=>x[0]===G.qrc)||QRC[0];
const qauUrl=(s,a)=>`https://everyayah.com/data/${qauRc()[0]}/${q3(s)}${q3(a)}.mp3`;
let qauNx=null;
function qauPlay(s,a){if(navigator.onLine===false){toast('الاستماع بدو إنترنت');return}
  const A=QAU.el||(QAU.el=new Audio());A.preload='auto';
  if(!A._zw){A._zw=1;A.addEventListener('ended',qauNext);A.addEventListener('error',()=>{if(!QAU.on)return;toast('ما قدرنا نشغّل التلاوة، تأكد من النت');qauStop()})}
  Object.assign(QAU,{on:true,paused:false,s,a,bs:a===1&&s!==1&&s!==9});
  A.src=QAU.bs?qauUrl(1,1):qauUrl(s,a);A.play().catch(()=>{});
  /* نجهّز الآية الجاية بالخلفية حتى ما يصير سكوت بين الآيات */
  const n=qStep(s,a,1);if(n){qauNx=qauNx||new Audio();qauNx.preload='auto';qauNx.src=qauUrl(n[0],n[1])}
  qauFollow();qauBar();qauMedia()}
function qauNext(){if(!QAU.on)return;if(QAU.bs){QAU.bs=false;QAU.el.src=qauUrl(QAU.s,QAU.a);QAU.el.play().catch(()=>{});return}
  const n=qStep(QAU.s,QAU.a,1);if(!n){qauStop();toast('ختمت الاستماع، تقبّل الله');return}qauPlay(n[0],n[1])}
function qauSkip(d){if(!QAU.on)return;const n=qStep(QAU.s,QAU.a,d);if(n)qauPlay(n[0],n[1])}
function qauToggle(){if(!QAU.on){const v=qPage(qShown()[0]);if(v.length)qauPlay(v[0][0],v[0][1]);return}const A=QAU.el;
  if(A.paused){A.play().catch(()=>{});QAU.paused=false}else{A.pause();QAU.paused=true}qauBar()}
function qauStop(){QAU.on=false;QAU.paused=false;if(QAU.el){QAU.el.pause();QAU.el.removeAttribute('src');try{QAU.el.load()}catch(_){}}
  document.querySelectorAll('#qr .qa.play').forEach(x=>x.classList.remove('play'));const b=$('#qrAu');if(b)b.remove();const q=$('#qr');if(q)q.classList.remove('qau-on');
  try{if('mediaSession' in navigator)navigator.mediaSession.playbackState='none'}catch(_){}}
/* تظليل الآية، وقلب الصفحة إذا الآية على صفحة مو ظاهرة */
function qauFollow(){if(!QAU.on)return;const el=$('#qr');if(!el||!el.classList.contains('on'))return;const p=pageOf(QAU.s,QAU.a);
  if(!qShown().includes(p)){const d=p>MU().p?1:-1;setPage(p,true);qrDraw(d);return}qauMark()}
function qauMark(){document.querySelectorAll('#qr .qa.play').forEach(x=>x.classList.remove('play'));if(!QAU.on)return;
  const sp=document.querySelector(`#qr .qa[data-qs="${QAU.s}"][data-qa="${QAU.a}"]`);if(!sp)return;sp.classList.add('play');
  const q=sp.closest('.qslide');if(q&&q.scrollHeight>q.clientHeight+2){const r=sp.getBoundingClientRect(),Q=q.getBoundingClientRect();if(r.top<Q.top||r.bottom>Q.bottom)q.scrollTop+=r.top-Q.top-Q.height/3}}
function qauBar(){if(!QAU.on)return;let b=$('#qrAu');const el=$('#qr');if(!el)return;
  el.classList.add('qau-on');if(!b){b=document.createElement('div');b.id='qrAu';b.className='qau';b.setAttribute('role','group');b.setAttribute('aria-label','التلاوة');el.appendChild(b)}
  b.innerHTML=`<button type="button" class="qau-r" data-qaur title="غيّر القارئ"><b>${esc(qauRc()[1])}</b><small>${esc(MS[QAU.s-1][0])} · ${qAr(QAU.a)}</small></button>
    <button type="button" class="qau-b" data-qaus="-1" aria-label="الآية السابقة">${I('chev')}</button>
    <button type="button" class="qau-b pp" data-qaup aria-label="${QAU.paused?'كمّل':'وقّف مؤقتاً'}">${I(QAU.paused?'play':'pause')}</button>
    <button type="button" class="qau-b nx" data-qaus="1" aria-label="الآية التالية">${I('chev')}</button>
    <button type="button" class="qau-b x" data-qaux aria-label="وقّف التلاوة">${I('plus')}</button>`;
  try{if('mediaSession' in navigator)navigator.mediaSession.playbackState=QAU.paused?'paused':'playing'}catch(_){}}
function qauMedia(){if(!('mediaSession' in navigator))return;try{const M=navigator.mediaSession;
  M.metadata=new MediaMetadata({title:'سورة '+MS[QAU.s-1][0]+' · الآية '+QAU.a,artist:qauRc()[1],album:'زوّادة · المصحف',artwork:[{src:'icons/icon-512.png',sizes:'512x512',type:'image/png'}]});
  if(!qauMedia._h){qauMedia._h=1;M.setActionHandler('play',()=>{if(QAU.paused)qauToggle()});M.setActionHandler('pause',()=>{if(!QAU.paused)qauToggle()});
    M.setActionHandler('nexttrack',()=>qauSkip(1));M.setActionHandler('previoustrack',()=>qauSkip(-1));M.setActionHandler('stop',qauStop)}}catch(_){}}
/* زر الاستماع مع أدوات الرأس */
{const o0=qrOpen;qrOpen=function(...a){const r=o0.apply(this,a);const f=document.querySelector('#qr .qrf');
  const tl=document.querySelector('#qr .qtools');if(tl&&!tl.querySelector('[data-qau]')){tl.insertAdjacentHTML('beforeend',`<button type="button" class="qib" data-qau aria-label="استمع للتلاوة" title="استمع">${I('headphones')}<span>استمع</span></button>`)}return r}}
/* بعد أي رسم للصفحة: نرجع نظلل الآية اللي عم تنقرا */
{const d0=qrDraw;qrDraw=function(...a){const r=d0.apply(this,a);try{if(QAU.on)qauMark()}catch(_){}return r}}
/* سكّرت المصحف: بتوقف التلاوة والتفسير */
{const c0=qrClose;qrClose=function(...a){qauStop();$('#qrT')&&$('#qrT').remove();return c0.apply(this,a)}}

/* ---------- ٣. البحث ---------- */
let QSIMP=null,QSL=null;
const qsNorm=t=>String(t).replace(/[ؐ-ًؚ-ٰٟۖ-ۭـ]/g,'').replace(/[ٱأإآ]/g,'ا').replace(/ى/g,'ي').replace(/ة/g,'ه').replace(/ؤ/g,'و').replace(/ئ/g,'ي').replace(/\s+/g,' ').trim();
function qsLoad(){if(QSIMP)return Promise.resolve(QSIMP);if(QSL)return QSL;const BS=qsNorm('بسم الله الرحمن الرحيم');
  QSL=fetch('data/quran-simple.txt').then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const A=[];for(const l of t.split('\n')){const m=/^(\d+)\|(\d+)\|(.+)$/.exec(l);if(!m)continue;
    const s=+m[1],a=+m[2];let tx=m[3].trim();if(a===1&&s!==1&&s!==9){const w=tx.split(' ');if(qsNorm(w.slice(0,4).join(' '))===BS)tx=w.slice(4).join(' ')}A.push([s,a,tx,' '+qsNorm(tx)+' '])}QSIMP=A;return A}).catch(e=>{QSL=null;throw e});return QSL}
/* اسم سورة + رقم آية، أو 2:255 */
function qsRef(q){let m=/^(\d{1,3})\s*[:：.\-]\s*(\d{1,3})$/.exec(q);if(m){const s=+m[1],a=+m[2];return s>=1&&s<=114&&a>=1&&a<=MS[s-1][1]?[s,a]:null}
  m=/^(?:سوره\s+)?(.+?)\s+(\d{1,3})$/.exec(qsNorm(q));if(!m)return null;const nm=qsNorm(m[1]).replace(/^ال/,'');
  const i=MS.findIndex(x=>qsNorm(x[0]).replace(/^ال/,'')===nm);if(i<0)return null;const a=+m[2];return a>=1&&a<=MS[i][1]?[i+1,a]:null}
function qsRun(q){const R=$('#qsR');if(!R)return;q=String(q||'').trim();if(q.length<2){R.innerHTML='<p class="qs-h">اكتب كلمة أو أكثر من الآية، بدون تشكيل. أو اكتب «البقرة 255» أو «2:255» لتروح عالآية.</p>';return}
  const ref=qsRef(q),out=[];
  if(ref)out.push(`<li><button type="button" class="mrow" data-qgf="${ref[0]}:${ref[1]}"><span class="mn">${I('chev')}</span><span class="mt"><b>روح لسورة ${esc(MS[ref[0]-1][0])} · الآية ${ref[1]}</b><small>صفحة ${pageOf(ref[0],ref[1])}</small></span></button></li>`);
  const nq=qsNorm(q);if(!QSIMP){R.innerHTML='<div class="qload"><span></span><b>نجهّز البحث…</b></div>';qsLoad().then(()=>{const i=$('#qsI');if(i&&i.value.trim()===q)qsRun(q)}).catch(()=>{R.innerHTML='<p class="qs-h">ما قدرنا نحمّل نص البحث. جرّب وإنت متصل بالإنترنت.</p>'});return}
  const toks=nq.split(' ').filter(Boolean);let n=0;
  for(const[s,a,tx,nt]of QSIMP){if(!toks.every(t=>nt.includes(t)))continue;n++;if(n>80)continue;
    const hl=tx.split(' ').map(w=>{const nw=qsNorm(w);return nw&&toks.some(t=>nw.includes(t)||t.includes(nw)&&nw.length>2)?`<mark>${esc(w)}</mark>`:esc(w)}).join(' ');
    out.push(`<li><button type="button" class="mrow qs-r" data-qgf="${s}:${a}"><span class="mt"><b>${esc(MS[s-1][0])} · ${a}</b><small>${hl}</small></span><span class="mpg">ص ${pageOf(s,a)}</span></button></li>`)}
  R.innerHTML=(ref||n?`<p class="qs-n">${n?(n>80?`أول 80 من ${n} آية`:n+(n===1?' آية':n<=10?' آيات':' آية')):'ما لقينا الكلمة بنص الآيات'}</p>`:'<p class="qs-h">ما لقينا شي. جرّب كلمة تانية أو بدون «ال».</p>')+(out.length?`<ol class="mlist">${out.join('')}</ol>`:'')}
/* تبويب «بحث» بالفهرس */
{const l0=qrList;qrList=function(...a){const r=l0.apply(this,a);const box=$('#qrL');if(box){const t=box.querySelector('.qrlt');if(t&&!t.querySelector('[data-qlt=find]'))t.insertAdjacentHTML('afterbegin',`<button type="button" data-qlt="find">${I('search')} بحث</button>`)}return r}}
{const t0=qrListTab;qrListTab=function(k){if(k!=='find')return t0(k);const box=$('#qrL');if(!box)return;box.querySelectorAll('[data-qlt]').forEach(b=>b.classList.toggle('on',b.dataset.qlt===k));
  const B=box.querySelector('.qrl-b');B.innerHTML=`<div class="qs"><label class="qs-f">${I('search')}<input id="qsI" type="search" placeholder="ابحث بالقرآن…" autocomplete="off" enterkeyhint="search" aria-label="ابحث بالقرآن"></label><div id="qsR"></div></div>`;
  const i=$('#qsI');let tm=0;i.value=qrListTab._q||'';i.addEventListener('input',()=>{qrListTab._q=i.value;clearTimeout(tm);tm=setTimeout(()=>qsRun(i.value),180)});qsRun(i.value);qsLoad().catch(()=>{});setTimeout(()=>i.focus(),60)}}
/* نروح عالآية ونومّضها */
function qGoAya(s,a){$('#qrL')&&$('#qrL').remove();$('#qrT')&&$('#qrT').remove();setPage(pageOf(s,a),true,true);qrDraw();
  setTimeout(()=>{const sp=document.querySelector(`#qr .qa[data-qs="${s}"][data-qa="${a}"]`);if(!sp)return;sp.classList.add('flash');
    const q=sp.closest('.qslide');if(q&&q.scrollHeight>q.clientHeight+2){const r=sp.getBoundingClientRect(),Q=q.getBoundingClientRect();q.scrollTop+=r.top-Q.top-Q.height/3}setTimeout(()=>sp.classList.remove('flash'),2200)},120)}

/* ---------- الضغطات ---------- */
document.addEventListener('click',e=>{const t=e.target;if(!t.closest||!t.closest('#qr'))return;
  const hit=(sel,fn)=>{const x=t.closest(sel);if(!x)return false;e.preventDefault();e.stopImmediatePropagation();fn(x);return true};
  if(hit('[data-qtf]',()=>{if(QSEL)qtfOpen(QSEL.s,QSEL.a)}))return;
  if(hit('[data-qpl]',()=>{if(QSEL){const{s,a}=QSEL;qrPick(null);qauPlay(s,a)}}))return;
  if(hit('[data-qtfx]',()=>{const b=$('#qrT');if(b)b.remove()}))return;
  if(hit('[data-qtfn]',x=>{const b=$('#qrT'),d=+x.dataset.qtfn,n=b&&qStep(+b.dataset.s,d>0?+b.dataset.e:+b.dataset.a,d);if(n)qtfDraw(n[0],n[1])}))return;
  if(hit('[data-qtfpl]',()=>{const b=$('#qrT');if(!b)return;const s=+b.dataset.s,a=+b.dataset.a;b.remove();qauPlay(s,a)}))return;
  if(t.id==='qrT'){t.remove();return}
  if(hit('[data-qau]',()=>qauToggle()))return;
  if(hit('[data-qaup]',()=>qauToggle()))return;
  if(hit('[data-qaus]',x=>qauSkip(+x.dataset.qaus)))return;
  if(hit('[data-qaux]',()=>qauStop()))return;
  if(hit('[data-qaur]',()=>{const i=(QRC.findIndex(x=>x[0]===qauRc()[0])+1)%QRC.length;G.qrc=QRC[i][0];saveG();toast('القارئ: '+QRC[i][1]);if(QAU.on)qauPlay(QAU.s,QAU.a)}))return;
  if(hit('[data-qgf]',x=>{const[s,a]=x.dataset.qgf.split(':').map(Number);qGoAya(s,a)}))return},true);
/* لوحة المفاتيح: مسافة = تشغيل/إيقاف التلاوة، و Ctrl+F = بحث بالمصحف */
document.addEventListener('keydown',e=>{const el=$('#qr');if(!el||!el.classList.contains('on'))return;if(e.target&&/INPUT|TEXTAREA/.test(e.target.tagName))return;
  if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='f'){e.preventDefault();if(!$('#qrL'))qrList();qrListTab('find');return}
  if(e.key===' '&&!e.ctrlKey&&!e.metaKey){e.preventDefault();qauToggle()}},true);
