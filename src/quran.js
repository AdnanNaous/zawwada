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
/* آيات الصفحة: من بداية الصفحة لحد بداية اللي بعدها */
function qPage(p){const st=MP[p-1],nx=MP[p]||[115,1],out=[];let s=st[0],a=st[1];while(s<115&&cmpA([s,a],nx)<0){out.push([s,a]);a++;if(a>MS[s-1][1]){s++;a=1}}return out}
const QFS=[22,25,28,32,36];
function qrFs(){const i=Math.max(0,Math.min(4,G.qfs==null?1:G.qfs));return QFS[i]}
function qMarked(p){return MU().marks.find(x=>x.p===p&&!x.a)}
function qrHtml(p){const V=qPage(p);let h='',cur=0;
  for(const[s,a]of V){let tx=qAya(s,a);
    if(a===1){if(cur)h+='</p>';h+=`<div class="qsh"><span>سورة ${esc(MS[s-1][0])}</span><small>${MS[s-1][2]?'مدنية':'مكية'} · ${qAr(MS[s-1][1])} آية</small></div>`;
      if(s!==1&&s!==9){if(tx.startsWith(QRB))tx=tx.slice(QRB.length).trim();h+=`<p class="qbs">${QRB}</p>`}h+='<p class="qtx">';cur=s}
    else if(!cur){h+='<p class="qtx">';cur=s}
    const mk=MU().marks.some(x=>x.p===p&&x.s===s&&x.a===a);
    h+=`<span class="qa${mk?' mk':''}" data-qs="${s}" data-qa="${a}">${esc(tx)}<i class="qn">۝${qAr(a)}</i></span> `}
  return h+(cur?'</p>':'')}
function qrHead(p){const V=qPage(p),s=V.length?V[0][0]:1,pi=pageInfo(p);return{t:'سورة '+MS[s-1][0],j:pi.j}}
function qrDraw(dir){const el=$('#qr');if(!el)return;const m=MU(),p=m.p,pg=$('#qrPg'),hd=qrHead(p);QSEL=null;
  el.querySelector('.qrt b').textContent=hd.t;el.querySelector('.qrt small').textContent='الجزء '+qAr(hd.j)+' · صفحة '+qAr(p);
  el.querySelector('[data-qrmk]').classList.toggle('on',!!qMarked(p));el.querySelector('[data-qrmk]').setAttribute('aria-pressed',qMarked(p)?'true':'false');
  el.querySelector('.qrno').textContent=qAr(p);el.querySelector('[data-qrn="-1"]').disabled=p<=1;el.querySelector('[data-qrn="1"]').disabled=p>=604;
  el.style.setProperty('--qfs',qrFs()+'px');
  if(!QRT){pg.innerHTML='<div class="qload"><span></span><b>نجهّز المصحف…</b></div>';qrLoad().then(()=>qrDraw()).catch(()=>{pg.innerHTML='<div class="qload"><b>ما قدرنا نفتح المصحف</b><small>افتح زوّادة مرة وإنت متصل بالإنترنت، وبعدها بيشتغل بدون نت.</small><button type="button" class="pill" data-qrretry>جرّب مرة ثانية</button></div>'});return}
  pg.className='qrpg'+(p<=2?' qopen':'')+(dir?' in'+(dir>0?'n':'p'):'');
  pg.innerHTML=`<div class="qpaper"><div class="qin">${qrHtml(p)}</div><div class="qfoot"><span>${qAr(p)}</span></div></div><p class="qsrc">النص من <a href="https://tanzil.net" target="_blank" rel="noopener">مشروع تنزيل</a> · الرسم العثماني، رواية حفص · ترقيم مصحف المدينة</p>`;
  pg.scrollTop=0;$('#qrMk')&&$('#qrMk').remove()}
function qrOpen(p){if(p)setPage(p,true,true);let el=$('#qr');
  if(!el){el=document.createElement('div');el.id='qr';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label','المصحف');
    el.innerHTML=`<header class="qrh"><button type="button" class="qib" data-qrx aria-label="إغلاق المصحف">${I('plus')}</button><div class="qrt"><b></b><small></small></div>
      <button type="button" class="qib" data-qrsz aria-label="حجم الخط">${I('type')}</button><button type="button" class="qib" data-qrlist aria-label="الفهرس والعلامات">${I('list')}</button><button type="button" class="qib qmk" data-qrmk aria-label="علامة على هذه الصفحة">${I('bookmark')}</button></header>
      <div class="qrpg" id="qrPg" tabindex="-1"></div>
      <footer class="qrf"><button type="button" class="qnav" data-qrn="-1" aria-label="الصفحة السابقة">${I('chev')}</button><span class="qrno"></span><button type="button" class="qnav nx" data-qrn="1" aria-label="الصفحة التالية">${I('chev')}</button></footer>`;
    document.body.appendChild(el);qrSwipe($('#qrPg'))}
  document.documentElement.classList.add('qr-on');requestAnimationFrame(()=>el.classList.add('on'));
  try{if(!(history.state&&history.state.qr))history.pushState({zw:1,qr:1,v:curView()},'')}catch(_){}
  qrDraw();setTimeout(()=>{try{$('#qrPg').focus({preventScroll:true})}catch(_){}},60)}
function qrClose(fromPop){const el=$('#qr');if(!el||!el.classList.contains('on'))return;el.classList.remove('on');document.documentElement.classList.remove('qr-on');
  if(!fromPop&&history.state&&history.state.qr){try{history.back()}catch(_){}}
  try{if(curView()==='mushaf')renderMushaf();renderToday()}catch(_){}}
function qrStep(d){const m=MU(),p=Math.max(1,Math.min(604,m.p+d));if(p===m.p)return;setPage(p,true);qrDraw(d);if(d>0&&!(p%5))toast('صفحة '+p+' · تقبّل الله')}
addEventListener('popstate',()=>{const el=$('#qr');if(el&&el.classList.contains('on')&&!(history.state&&history.state.qr))qrClose(true)});
/* السحب: بالمصحف الورقي الصفحة الجاية على اليسار، فسحب الإصبع لليمين يقلب للأمام */
function qrSwipe(pg){let x0=0,y0=0,on=false,dx=0,lock=0;
  pg.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse')return;x0=e.clientX;y0=e.clientY;dx=0;lock=0;on=true},{passive:true});
  pg.addEventListener('pointermove',e=>{if(!on)return;dx=e.clientX-x0;const dy=e.clientY-y0;if(!lock&&(Math.abs(dx)>10||Math.abs(dy)>10))lock=Math.abs(dx)>Math.abs(dy)*1.4?1:2;
    if(lock===1){const pp=pg.querySelector('.qpaper');if(pp)pp.style.transform=`translate3d(${dx*.35}px,0,0)`}},{passive:true});
  const end=()=>{if(!on)return;on=false;const pp=pg.querySelector('.qpaper');if(pp)pp.style.transform='';if(lock===1&&Math.abs(dx)>60)qrStep(dx>0?1:-1)};
  pg.addEventListener('pointerup',end);pg.addEventListener('pointercancel',end)}
/* علامات متعددة: علامة على الصفحة أو على آية بعينها، وكلها بقائمة وحدة */
function qMarkAdd(p,s,a){const m=MU();const nm=MS[(s||qPage(p)[0][0])-1][0];m.marks.push({id:Date.now().toString(36),p,s:s||0,a:a||0,t:nm+(a?' · آية '+a:'')+' · ص '+p});saveG()}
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
function qrPick(sp){$('#qrMk')&&$('#qrMk').remove();document.querySelectorAll('#qr .qa.sel').forEach(x=>x.classList.remove('sel'));if(!sp)return;
  sp.classList.add('sel');const s=+sp.dataset.qs,a=+sp.dataset.qa;QSEL={s,a};const has=MU().marks.some(x=>x.s===s&&x.a===a);
  const b=document.createElement('div');b.id='qrMk';b.className='qrmk';b.innerHTML=`<b>${esc(MS[s-1][0])} · ${qAr(a)}</b><button type="button" data-qam>${I('bookmark')} ${has?'شيل العلامة':'علامة'}</button><button type="button" data-qac>${I('copy')} نسخ</button><button type="button" data-qas>${I('share')} مشاركة</button>`;
  $('#qr').appendChild(b);const r=sp.getBoundingClientRect(),R=$('#qr').getBoundingClientRect();const top=Math.max(64,Math.min(R.height-120,r.top-R.top-56));b.style.top=top+'px'}
const qTxt=({s,a})=>`${qAya(s,a).replace(QRB+' ','')} ﴿${MS[s-1][0]}: ${a}﴾`;
document.addEventListener('click',async e=>{const t=e.target;if(!t.closest('#qr'))return;
  if(t.closest('[data-qrx]')){qrClose();return}
  const n=t.closest('[data-qrn]');if(n){qrStep(+n.dataset.qrn);return}
  if(t.closest('[data-qrsz]')){G.qfs=((G.qfs==null?1:G.qfs)+1)%5;saveG();$('#qr').style.setProperty('--qfs',qrFs()+'px');toast('حجم الخط '+(G.qfs+1)+' من 5');return}
  if(t.closest('[data-qrmk]')){const m=MU(),x=qMarked(m.p);if(x){m.marks=m.marks.filter(y=>y!==x);saveG();toast('شلنا العلامة')}else{qMarkAdd(m.p);toast('حفظنا الصفحة '+m.p+' بعلاماتك')}qrDraw();return}
  if(t.closest('[data-qrlist]')){qrList();return}
  const lt=t.closest('[data-qlt]');if(lt){qrListTab(lt.dataset.qlt);return}
  const g=t.closest('[data-qgo]');if(g){$('#qrL')&&$('#qrL').remove();setPage(+g.dataset.qgo,true,true);qrDraw();return}
  const d=t.closest('[data-qdel]');if(d){const m=MU();m.marks=m.marks.filter(x=>x.id!==d.dataset.qdel);saveG();qrListTab('marks');qrDraw();return}
  if(t.closest('[data-qrretry]')){qrDraw();return}
  if(t.closest('[data-qrlx]')||(t.closest('#qrL')&&!t.closest('.qrl-in'))){$('#qrL').remove();return}
  if(QSEL&&t.closest('[data-qam]')){const m=MU(),{s,a}=QSEL;const ex=m.marks.find(x=>x.s===s&&x.a===a);if(ex){m.marks=m.marks.filter(x=>x!==ex);toast('شلنا العلامة')}else{qMarkAdd(m.p,s,a);toast('حفظنا الآية بعلاماتك')}saveG();qrDraw();return}
  if(QSEL&&t.closest('[data-qac]')){try{await navigator.clipboard.writeText(qTxt(QSEL));toast('نسخنا الآية')}catch(_){toast('ما قدرنا ننسخ')}qrPick(null);return}
  if(QSEL&&t.closest('[data-qas]')){const tx=qTxt(QSEL);try{if(navigator.share){await navigator.share({text:tx});qrPick(null);return}}catch(_){qrPick(null);return}try{await navigator.clipboard.writeText(tx);toast('نسخنا الآية للمشاركة')}catch(_){}qrPick(null);return}
  const sp=t.closest('.qa');if(sp&&!t.closest('#qrMk')){qrPick(sp.classList.contains('sel')?null:sp);return}
  if(!t.closest('#qrMk'))qrPick(null)});
document.addEventListener('keydown',e=>{const el=$('#qr');if(!el||!el.classList.contains('on')||e.target.closest('input,textarea'))return;
  if(e.key==='Escape'){if($('#qrL')){$('#qrL').remove()}else qrClose();e.preventDefault();e.stopPropagation()}
  else if(e.key==='ArrowLeft'||e.key==='PageDown'){qrStep(1);e.preventDefault()}else if(e.key==='ArrowRight'||e.key==='PageUp'){qrStep(-1);e.preventDefault()}},true);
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
