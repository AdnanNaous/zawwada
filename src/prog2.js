/* ===== الإنجازات كنظام واحد: «الشمسة» =====
   حلقة خارجية = نقاط المستوى، حلقة وسطى = آخر ٣٠ يوم (المضيء بلون سلسلتك)، حلقة داخلية = مهام اليوم بألوانها،
   وبالقلب نجمة ١٦ رأس فيها رقم السلسلة. تحتها: درب الرتب، المهام بنفس ألوان الحلقة، الأوسمة نجوم ثمانية، وجدار أيامك. */
const PQC=['#5cbcae','#82a6ec','#e5826f','#b597e6','#6cc196','#e98aa8','#d9a36a'];
const pAr=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function pPt(r,a){a=a*Math.PI/180;return(r*Math.sin(a)).toFixed(2)+' '+(-r*Math.cos(a)).toFixed(2)}
function pArc(r,a0,a1){return`M${pPt(r,a0)}A${r} ${r} 0 ${a1-a0>180?1:0} 1 ${pPt(r,a1)}`}
function pStar(R,ri,rot){let d='';for(let k=0;k<16;k++){const r=k%2?R*ri:R;d+=(k?'L':'M')+pPt(r,k*22.5+(rot||0))}return d+'Z'}

/* ===== «كروما»: شكل مغبّش يمر على خريطة ألوان + حبيبات (نفس تقنية Wrapped) — كل قسم إله سلّم ألوانه ===== */
const CHROMA={stats:['#0a0f24','#2c5fd6','#9f8cff','#ff6f91','#ff8f6b'],today:['#06201f','#1d8f86','#7fe0d2','#b9a6ff','#ff9fb2'],
  health:['#220a0e','#a3343a','#ff7a5c','#ffc27a','#fff0d8'],life:['#0a1430','#3157c9','#7fb0ff','#c3a6ff','#ffd2e6'],faith:['#061b12','#1f7a4f','#6cd6a0','#e8d08a','#fff6e0'],
  fatla:['#22061a','#b03a78','#ff7fb0','#ffb38a','#fff0e0'],more:['#0b1820','#2f6f8f','#8fd0e6','#c9b8ff','#ffe2ef']};
function chromaFilter(id,pal,blur,grain){const c=pal.map(h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)/255));const tv=k=>c.map(x=>x[k].toFixed(3)).join(' ');
  return`<filter id="${id}" x="-60%" y="-60%" width="220%" height="220%" color-interpolation-filters="sRGB">
   <feGaussianBlur in="SourceAlpha" stdDeviation="${blur}" result="b"/>
   <feColorMatrix in="b" type="matrix" values="0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 0 0 1" result="l"/>
   <feComponentTransfer in="l" result="m"><feFuncR type="table" tableValues="${tv(0)}"/><feFuncG type="table" tableValues="${tv(1)}"/><feFuncB type="table" tableValues="${tv(2)}"/></feComponentTransfer>
   <feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="7" result="n"/><feColorMatrix in="n" type="saturate" values="0" result="ng"/>
   <feComposite in="m" in2="ng" operator="arithmetic" k1="0" k2="1" k3="${grain}" k4="${(-grain/2).toFixed(3)}" result="g"/>
   <feComponentTransfer in="b" result="a"><feFuncA type="table" tableValues="0 .55 .9 1 1"/></feComponentTransfer>
   <feComposite in="g" in2="a" operator="in"/></filter>`}
function pDays(n){const tk=todayKey(),o=[];for(let i=n-1;i>=0;i--){const k=shift(tk,-i);let s=null;try{s=sumOf(k)}catch(_){}o.push({k,pct:s?Math.max(0,Math.min(100,s.pct||0)):0,lit:lit(s),today:!i,has:!!s})}return o}

function progHero(si,xi,Q){const gw=Math.min(1,Math.log(1+si.n)/Math.log(101)),t=tierOf(si.n),D=pDays(30),litN=D.filter(d=>d.lit).length,qd=Q.filter(q=>q[1]>=1).length;
  const ticks=Array.from({length:32},(_,i)=>`<path d="M${pPt(i%2?153:151,i*11.25)}L${pPt(158,i*11.25)}" class="pt${i%2?'':' pt2'}"/>`).join('');
  const days=D.map((d,i)=>{const c=(29-i)*12;const cls=d.lit?'pd lit':d.pct>0?'pd part':'pd';
    return`<path d="${pArc(124,c-4.6,c+4.6)}" class="${cls}${d.today?' tdy':''}" style="--o:${(.22+.6*d.pct/100).toFixed(2)};animation-delay:${(i*18)}ms"/>`}).join('');
  const qn=Math.max(1,Q.length),seg=360/qn,quests=Q.map((q,i)=>{const a0=i*seg+3,a1=(i+1)*seg-3,f=Math.max(0,Math.min(1,q[1]));
    return`<path d="${pArc(100,a0,a1)}" class="pqb"/>${f>0?`<path d="${pArc(100,a0,a0+(a1-a0)*f)}" class="pq" pathLength="1" style="stroke:${PQC[i%PQC.length]};animation-delay:${300+i*90}ms"/>`:''}`}).join('');
  const xa=Math.max(.5,Math.min(359.5,xi.p*360));
  return`<div class="pros" id="pros" style="--t1c:${t[1]};--t2c:${t[2]}">
    <div class="pros-v"><i class="pros-sw" aria-hidden="true"></i>
    <svg viewBox="-160 -160 320 320" aria-hidden="true"><defs>
      <linearGradient id="pxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" class="pxg0"/><stop offset="1" class="pxg1"/></linearGradient>
      <radialGradient id="pcg"><stop offset="0" stop-color="${t[1]}" stop-opacity=".34"/><stop offset=".7" stop-color="${t[2]}" stop-opacity=".08"/><stop offset="1" stop-color="${t[2]}" stop-opacity="0"/></radialGradient></defs>
      ${chromaFilter('pchr',CHROMA.stats,(7+6*gw).toFixed(1),.16)}
      <g class="ptk">${ticks}</g>
      <circle r="146" class="pxb"/><path d="${pArc(146,0,xa)}" class="px" pathLength="1"/><circle cx="${pPt(146,xa).split(' ')[0]}" cy="${pPt(146,xa).split(' ')[1]}" r="5" class="pxk"/>
      <g class="pdays">${days}</g>
      <g class="pqs">${quests}</g>
      <g filter="url(#pchr)" class="pchr"><path d="${pStar(Math.round(40+24*gw),.7654,0)}" fill="#fff" class="pchs" style="opacity:${(.55+.45*gw).toFixed(2)}"/></g>
    </svg>
    <div class="pros-c">${flame(si.n,22)}<b>${pAr(si.n)}</b><small>${si.n===1?'يوم':'يوماً'} متتالياً</small><em>${esc(t[3])}</em></div></div>
    <div class="plg">
      <button type="button" class="plgi" data-sheet="game"><i style="--c:var(--sec)"></i><span><small>المستوى ${pAr(xi.lv)}</small><b>${esc(xi.name)}</b><em>باقي ${pAr(xi.need)} نقطة</em></span></button>
      <button type="button" class="plgi" data-sheet="game"><i style="--c:${t[1]}"></i><span><small>آخر ٣٠ يوم</small><b>${pAr(litN)} مضيء</b><em>${si.todayLit?'اليوم مضيء':'اليوم لسا'}</em></span></button>
      <a class="plgi" href="#pqs"><i style="--c:conic-gradient(${PQC.slice(0,4).join(',')},${PQC[0]})"></i><span><small>مهام اليوم</small><b>${pAr(qd)} من ${pAr(Q.length)}</b><em>${qd===Q.length?'كاملة':'كمّلها'}</em></span></a>
    </div></div>`}

function progRanks(xi){const i=Math.min(LVL.length-1,Math.floor((xi.lv-1)/3));
  return`<div class="prk"><div class="prk-t"><span>رتبتك</span><b>${esc(LVL[i])}</b>${i<LVL.length-1?`<small>التالية «${esc(LVL[i+1])}» من المستوى ${pAr((i+1)*3+1)}</small>`:'<small>أعلى رتبة</small>'}</div>
    <div class="prk-r" style="--f:${(i/(LVL.length-1)*100).toFixed(1)}%">${LVL.map((n,k)=>`<i class="${k<i?'pass':k===i?'on':''}" title="${esc(n)}"></i>`).join('')}</div></div>`}

function medalStar(a,i){const h=HUES[a.id]||'#8a7a6a',id='pm'+a.id,f=a.max?Math.min(1,a.v/a.max):0;
  return`<button type="button" class="pmd${a.ok?' ok':''}" data-sheet="game" style="--h:${h};--i:${i}"><svg viewBox="-32 -32 64 64" aria-hidden="true">
    <defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:color-mix(in srgb,${h} 40%,#fff)"/><stop offset="1" style="stop-color:${h}"/></linearGradient></defs>
    ${a.ok?'':`<circle r="29" class="pmr"/><circle r="29" class="pmp" pathLength="1" style="stroke-dasharray:${f.toFixed(3)} 1"/>`}
    <path d="${pStar(a.ok?27:22,.7654,0)}" class="pms" ${a.ok?`style="fill:url(#${id})"`:''}/><path d="${pStar(a.ok?12:9,.7654,22.5)}" class="pmi"/></svg>
    <b>${esc(a.n)}</b><small>${a.ok?'مكتمل':pAr(a.v)+' / '+pAr(a.max)}</small></button>`}

function progWall(){const D=pDays(84),si=streakInfo(),t=tierOf(Math.max(1,si.n));
  return`<div class="pwall" style="--lc:${t[1]}">${D.map(d=>`<i class="${d.lit?'l':d.pct>=60?'p3':d.pct>=30?'p2':d.pct>0?'p1':''}${d.today?' t':''}" title="${esc(dname(fromKey(d.k),{weekday:'long',day:'numeric',month:'long'}))} · ${d.pct}%"></i>`).join('')}</div>
   <div class="pwl"><span>أقل</span><i></i><i class="p1"></i><i class="p2"></i><i class="p3"></i><i class="l" style="--lc:${t[1]}"></i><span>مضيء</span></div>`}

renderProg=function(){const P0=$('#prog');if(!P0)return;let si,xi,A;try{si=streakInfo();xi=xpInfo();A=achList()}catch(e){return}
  const t=tierOf(si.n),nx=TIERS.find(x=>x[0]>si.n),Q=quests(),ok=A.filter(a=>a.ok).length;
  const M=A.slice().sort((a,b)=>(b.ok-a.ok)||((b.max?b.v/b.max:0)-(a.max?a.v/a.max:0)));
  P0.innerHTML=progHero(si,xi,Q)+
  `<p class="pnote2">${si.todayLit?'أكملت يومك، وزادت سلسلتك يوماً.':'أكمل الصلوات الخمس و٤٠٪ من يومك لتضيء اليوم.'}${nx?` ${nx[0]-si.n===1?'بعد يوم واحد':'بعد '+pAr(nx[0]-si.n)+' أيام'} يصير لهبك «${esc(nx[3])}».`:''}</p>`+
  progRanks(xi)+
  `<h3 class="sttl" id="pqs">مهام اليوم <small>${pAr(Q.filter(q=>q[1]>=1).length)} من ${pAr(Q.length)}</small></h3>
  <div class="pqlist">${Q.map((q,i)=>{const f=Math.max(0,Math.min(1,q[1])),c=PQC[i%PQC.length];return`<div class="pqr${f>=1?' done':''}" style="--c:${c}">
    <svg viewBox="-12 -12 24 24" aria-hidden="true"><circle r="9" class="pqrb"/><circle r="9" class="pqrf" pathLength="1" style="stroke-dasharray:${f.toFixed(3)} 1"/>${f>=1?'<path d="M-4 0l3 3 5-6" class="pqrk"/>':''}</svg>
    <span class="pqt"><b>${q[0]}</b><span class="pqbar"><i style="width:${Math.round(f*100)}%"></i></span></span><span class="pqv"><small>${q[2]}</small><em>${q[3]}</em></span></div>`}).join('')}</div>
  <h3 class="sttl">الأوسمة <small>${pAr(ok)} من ${pAr(A.length)}</small></h3>
  <div class="pmds">${M.map(medalStar).join('')}</div>
  <h3 class="sttl">جدار أيامك <small>آخر ١٢ أسبوع</small></h3>${progWall()}
  <div class="pwhy" id="whyBox">${G.why?`<blockquote>${esc(G.why)}</blockquote><button type="button" class="pill sm" id="whyEd">عدّل</button>`:`<div><b>لماذا بدأت؟</b><small>اكتب سببك بجملة، وستراه كل يوم في الرئيسية.</small></div><button type="button" class="pill sm pri" id="whyEd">اكتب سببك</button>`}</div>`;
  const pr=$('#pros');if(pr){pr.classList.remove('in');void pr.offsetWidth;pr.classList.add('in')}};

/* الشمسة تميل مع الإصبع */
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('#pros .pros-v');if(!c||document.documentElement.classList.contains('fx-off'))return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.style.setProperty('--rx',((.5-y)*10).toFixed(2)+'deg');c.style.setProperty('--ry',((x-.5)*10).toFixed(2)+'deg');c.classList.add('tilt')},{passive:true});
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('#pros .pros-v');if(c&&!c.contains(e.relatedTarget)){c.classList.remove('tilt');c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}},{passive:true});
