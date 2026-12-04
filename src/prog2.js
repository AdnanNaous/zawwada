/* ===== الإنجازات كنظام واحد: «الشمسة» =====
   حلقة خارجية = نقاط المستوى، حلقة وسطى = آخر ٣٠ يوم (المضيء بلون سلسلتك)، حلقة داخلية = مهام اليوم بألوانها،
   وبالقلب نجمة ١٦ رأس فيها رقم السلسلة. تحتها: درب الرتب، المهام بنفس ألوان الحلقة، الأوسمة نجوم ثمانية، وجدار أيامك. */
const PQC=['#5cbcae','#82a6ec','#e5826f','#b597e6','#6cc196','#e98aa8','#d9a36a'];
const pAr=n=>String(n);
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

/* البطل: الشعلة نفسها (كل ما طالت السلسلة صارت أقوى)، الرقم تحتها، وتحتهم سطور مواصفات بخط رفيع مثل ورق الطباعة */
function progHero(si,xi,Q){const t=tierOf(si.n),D=pDays(30),litN=D.filter(d=>d.lit).length,qd=Q.filter(q=>q[1]>=1).length;
  const P=si.n>=100?4:si.n>=30?3:si.n>=7?2:1,gw=Math.min(1,Math.log(1+si.n)/Math.log(101));
  const tone=D.map(d=>`<i class="${d.lit?'l':''}${d.today?' t':''}" style="--d:${d.lit?1:(d.pct/100*.85).toFixed(2)}" title="${d.pct}%"></i>`).join('');
  return`<div class="pfh${si.n?'':' off'}" style="--gw:${gw.toFixed(2)}">
    <div class="pfh-v"><canvas class="pfhc" data-p="${P}" aria-hidden="true"></canvas></div>
    <div class="pfh-n"><b>${si.n}</b><span>${si.n===1?'يوم':'يوماً'} متتالياً</span><em>${esc(si.n?t[3]:'الشعلة منطفية، أضئ يومك لتشعلها')}</em></div></div>
  <div class="pspec">
    <button type="button" class="psr" data-sheet="game"><span>المستوى</span><b>${esc(xi.name)} · ${xi.lv}</b><i class="psx"><i style="width:${Math.round(xi.p*100)}%"></i></i><small>باقي ${xi.need} نقطة للمستوى التالي</small></button>
    <div class="psr"><span>آخر 30 يوم</span><b>${litN} مضيء</b><i class="ptone">${tone}</i><small>${si.todayLit?'اليوم مضيء':'اليوم لسا ما أضاء'}</small></div>
    <a class="psr" href="#pqs"><span>مهام اليوم</span><b>${qd} من ${Q.length}</b><small>${qd===Q.length?'كاملة':'كمّلها لتضيء يومك'}</small></a>
  </div>`}
function progFlame(){const c=document.querySelector('#prog .pfhc');if(!c||typeof zFlameRun!=='function')return;const P=+c.dataset.p||1,off=c.closest('.pfh.off');
  zFlameRun(c,P,{loop:1,size:innerWidth>=1024?[190,240]:[150,190],pal:off?['#2c2b29','#4a4845','#6d6a66','#a19d97']:null})}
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
  P0.innerHTML='<div class="pcA">'+progHero(si,xi,Q)+
  `<p class="pnote2">${si.todayLit?'أكملت يومك، وزادت سلسلتك يوماً.':'أكمل الصلوات الخمس و40% من يومك لتضيء اليوم.'}${nx?` ${nx[0]-si.n===1?'بعد يوم واحد':'بعد '+pAr(nx[0]-si.n)+' أيام'} يصير لهبك «${esc(nx[3])}».`:''}</p>`+
  progRanks(xi)+'</div><div class="pcB">'+
  `<h3 class="sttl" id="pqs">مهام اليوم <small>${pAr(Q.filter(q=>q[1]>=1).length)} من ${pAr(Q.length)}</small></h3>
  <div class="pqlist">${Q.map((q,i)=>{const f=Math.max(0,Math.min(1,q[1])),c=PQC[i%PQC.length];return`<div class="pqr${f>=1?' done':''}" style="--c:${c}">
    <svg viewBox="-12 -12 24 24" aria-hidden="true"><circle r="9" class="pqrb"/><circle r="9" class="pqrf" pathLength="1" style="stroke-dasharray:${f.toFixed(3)} 1"/>${f>=1?'<path d="M-4 0l3 3 5-6" class="pqrk"/>':''}</svg>
    <span class="pqt"><b>${q[0]}</b><span class="pqbar"><i style="width:${Math.round(f*100)}%"></i></span></span><span class="pqv"><small>${q[2]}</small><em>${q[3]}</em></span></div>`}).join('')}</div>
  <h3 class="sttl">الأوسمة <small>${pAr(ok)} من ${pAr(A.length)}</small></h3>
  <div class="pmds">${M.map(medalStar).join('')}</div>
  <h3 class="sttl">جدار أيامك <small>آخر 12 أسبوع</small></h3>${progWall()}
  <div class="pwhy" id="whyBox">${G.why?`<blockquote>${esc(G.why)}</blockquote><button type="button" class="pill sm" id="whyEd">عدّل</button>`:`<div><b>لماذا بدأت؟</b><small>اكتب سببك بجملة، وستراه كل يوم في الرئيسية.</small></div><button type="button" class="pill sm pri" id="whyEd">اكتب سببك</button>`}</div>`+'</div>';
  try{progFlame()}catch(_){}};

/* الشمسة تميل مع الإصبع */
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('#pros .pros-v');if(!c||document.documentElement.classList.contains('fx-off'))return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.style.setProperty('--rx',((.5-y)*10).toFixed(2)+'deg');c.style.setProperty('--ry',((x-.5)*10).toFixed(2)+'deg');c.classList.add('tilt')},{passive:true});
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('#pros .pros-v');if(c&&!c.contains(e.relatedTarget)){c.classList.remove('tilt');c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}},{passive:true});
