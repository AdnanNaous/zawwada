/* ===== المصحف: فهرس، وعلامات حفظ، وختمة، وورد يومي؛ والقراءة من مصحف المدينة الرسمي =====
   صفحات المصحف تُفتح في موقع جامعة الملك سعود (quran.ksu.edu.sa) الذي يعرض صور مصحف المدينة من مجمع الملك فهد.
   لا نعرض نص المصحف داخل التطبيق حتى يتيح المجمع نسخة رسمية قابلة للاستخدام. */
const cmpA=(a,b)=>a[0]-b[0]||a[1]-b[1];
function pageOf(s,a){let lo=0,hi=MP.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(cmpA(MP[m],[s,a])<=0)lo=m;else hi=m-1}return lo+1}
function juzOf(s,a){let j=1;for(let i=0;i<MJ.length;i++)if(cmpA(MJ[i],[s,a])<=0)j=i+1;return j}
function suraPage(s){return pageOf(s,1)}
function juzPage(j){return pageOf(MJ[j-1][0],MJ[j-1][1])}
/* معلومات صفحة: السور التي فيها، والجزء */
pageInfo=p=>{p=Math.max(1,Math.min(604,p|0));const st=MP[p-1],nx=MP[p]||[115,1];const last=nx[1]===1?nx[0]-1:nx[0];const ss=[];for(let s=st[0];s<=Math.max(st[0],last);s++)ss.push(MS[s-1][0]);return{s:ss.join('، '),j:juzOf(st[0],st[1]),st}};
const ksuUrl=p=>{const a=MP[Math.max(1,Math.min(604,p))-1];return`https://quran.ksu.edu.sa/index.php?l=ar#aya=${a[0]}_${a[1]}`};
/* الحالة: الصفحة الحالية، والعلامات، والختمة */
function MU(){const m=G.mushaf=Object.assign({p:Math.max(1,Math.min(604,G.wp||1)),marks:[],k:{start:Date.now(),n:0,done:0}},G.mushaf||{});if(!G.mushaf.k)G.mushaf.k={start:Date.now(),n:0,done:0};return m}
function setPage(p,silent,nocount){const m=MU();p=Math.max(1,Math.min(604,p|0));const read=p-m.p;m.p=p;if(read>0&&!nocount){m.k.done=Math.min(604,(m.k.done||0)+read);if(typeof S!=='undefined'&&S.c){S.c.pages=(S.c.pages||0)+read;try{save()}catch(e){}}}
  if(m.k.done>=604){m.k.n=(m.k.n||0)+1;m.k.done=0;m.k.start=Date.now();try{celebrate('ختمت القرآن، تقبّل الله منك')}catch(e){}}saveG();if(!silent)renderMushaf()}
let MTAB='sura',MQ='';
function renderMushaf(){const v=$('#v-mushaf');if(!v)return;const m=MU(),pi=pageInfo(m.p),goal=Math.max(1,(G.ppp||2)*5),today=(typeof S!=='undefined'&&S.c&&S.c.pages)||0;
  const pct=Math.round((m.k.done||0)/604*100);
  const list=MTAB==='sura'?MS.map((x,i)=>({n:i+1,t:x[0],s:`${x[2]?'مدنية':'مكية'} · ${x[1]===1?'آية واحدة':x[1]===2?'آيتان':x[1]%100>=3&&x[1]%100<=10?x[1]+' آيات':x[1]+' آية'}`,p:suraPage(i+1),en:x[3]})).filter(x=>!MQ||x.t.includes(MQ)||x.en.toLowerCase().includes(MQ.toLowerCase())||String(x.n)===MQ)
    :MTAB==='juz'?MJ.map((x,i)=>({n:i+1,t:'الجزء '+(i+1),s:'يبدأ من '+MS[x[0]-1][0]+' '+x[1],p:juzPage(i+1)}))
    :m.marks.slice().reverse().map((x,i)=>({n:m.marks.length-i,t:x.t||('علامة '+(m.marks.length-i)),s:pageInfo(x.p).s,p:x.p,mk:x.id}));
  v.innerHTML=`<div class="mshf"><div class="mside">
   <div class="mhero"><div class="mh-t"><small>مصحف المدينة النبوية</small><h2>صفحة ${m.p}</h2><span>${esc(pi.s)} · الجزء ${pi.j}</span></div>
     <a class="pill pri big mopen" href="${ksuUrl(m.p)}" target="_blank" rel="noopener">${I('quran')} افتح الصفحة ${m.p}</a>
     <div class="mstep"><button type="button" class="pill" data-mp="-1" aria-label="رجوع صفحة" title="رجوع صفحة">${I('undo')}</button><label><span>وصلت إلى صفحة</span><input type="number" id="mpIn" min="1" max="604" value="${m.p}" inputmode="numeric"></label><button type="button" class="pill pri" data-mp="+1" aria-label="قرأت صفحة">قرأت صفحة</button></div>
     <button type="button" class="pill mmark" data-mmark>${I('pushpin')} ضع علامة هنا</button></div>
   <div class="mstats"><div><b>${today}/${goal}</b><span>ورد اليوم (صفحات)</span><i style="--v:${Math.min(100,today/goal*100)}%"></i></div><div><b>${pct}%</b><span>الختمة${m.k.n?' · ختمت '+m.k.n+' مرة':''}</span><i style="--v:${pct}%"></i></div><div><b>${Math.max(0,604-(m.k.done||0))}</b><span>صفحة باقية للختم</span></div></div></div><div class="mmain">
   <div class="seg mtabs"><button type="button" data-mt="sura" class="${MTAB==='sura'?'on':''}">السور</button><button type="button" data-mt="juz" class="${MTAB==='juz'?'on':''}">الأجزاء</button><button type="button" data-mt="marks" class="${MTAB==='marks'?'on':''}">علاماتي ${m.marks.length?'('+m.marks.length+')':''}</button></div>
   ${MTAB==='sura'?`<input class="in msearch" id="mQ" placeholder="ابحث عن سورة: الكهف، يس، 36…" value="${esc(MQ)}">`:''}
   <ol class="mlist">${list.map(x=>`<li><button type="button" class="mrow" data-mgo="${x.p}"><span class="mn">${x.n}</span><span class="mt"><b>${esc(x.t)}</b><small>${esc(x.s)}</small></span><span class="mpg">ص ${x.p}</span></button>${x.mk?`<button type="button" class="mdel" data-mdel="${x.mk}" aria-label="احذف العلامة">${I('plus')}</button>`:''}</li>`).join('')||'<li class="note mempty">لا توجد علامات بعد. ضع علامة من الأعلى.</li>'}</ol>
   <p class="note msrc">الصفحات تُفتح من موقع جامعة الملك سعود، ويعرض صور مصحف المدينة النبوية الصادر عن مجمع الملك فهد لطباعة المصحف الشريف. ترقيم الصفحات والأجزاء مطابق لمصحف المدينة (604 صفحات).</p></div></div>`}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest('#v-mushaf'))return;
  const st=t.closest('[data-mp]');if(st){const m=MU();setPage(m.p+(+st.dataset.mp));if(+st.dataset.mp>0)toast('صفحة '+MU().p+' · تقبّل الله');return}
  const tb=t.closest('[data-mt]');if(tb){MTAB=tb.dataset.mt;renderMushaf();return}
  const g=t.closest('[data-mgo]');if(g){const p=+g.dataset.mgo;const m=MU();if(p!==m.p){m.p=p;saveG()}window.open(ksuUrl(p),'_blank','noopener');renderMushaf();return}
  if(t.closest('[data-mmark]')){const m=MU();m.marks.push({id:Date.now().toString(36),p:m.p,t:(()=>{const st=MP[m.p-1],nx=MP[m.p]||[115,1];let s=st[0];for(let k=st[0]+(st[1]===1?0:1);k<=114&&cmpA([k,1],nx)<0;k++)s=k;return MS[s-1][0]})()+' · ص '+m.p,at:Date.now()});m.marks=m.marks.slice(-50);saveG();MTAB='marks';renderMushaf();toast('حُفظت العلامة');return}
  const d=t.closest('[data-mdel]');if(d){const m=MU();m.marks=m.marks.filter(x=>x.id!==d.dataset.mdel);saveG();renderMushaf();return}});
document.addEventListener('change',e=>{if(e.target.id==='mpIn'){const v=+e.target.value,d=v-MU().p;if(v>=1&&v<=604){if(d>0&&d<=20){setPage(v);toast('سجّلنا '+d+' صفحات بوردك')}else{setPage(v,false,true);toast('حفظنا مكانك عند صفحة '+v+'. لتسجيل القراءة اضغط «قرأت صفحة»')}}}});
document.addEventListener('input',e=>{if(e.target.id==='mQ'){MQ=e.target.value.trim();const c=e.target.selectionStart;renderMushaf();const n=$('#mQ');if(n){n.focus();try{n.setSelectionRange(c,c)}catch(_){}}}});
/* الورد اليومي يفتح المصحف بدل قائمة ثابتة */
{const os=openSheet;openSheet=function(k){if(k==='wird'){go('mushaf');return}os(k)}}
{const g0=go;go=function(v){g0(v);if(v==='mushaf')renderMushaf()}}
