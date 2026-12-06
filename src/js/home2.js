/* ===== الرئيسية 9: أقسام منفصلة بدل صفحة طويلة =====
   نظرة: الصلاة والملخص وخطوتك التالية · جدولي: الجدول والعدّادات والدفتر · المساعد: التخطيط مع الذكاء الاصطناعي */
const HPANES=[['ov','نظرة','home'],['plan','جدولي','cal'],['ai','المساعد','bot'],['fatla','فتلة','sparkles']];
function homePane(){const p=UI().hp;return HPANES.some(x=>x[0]===p)&&p!=='fatla'?p:'ov'}
function setHomePane(p){UI().hp=p;try{saveG()}catch(e){}const v=$('#v-today');if(v)v.dataset.hp=p;
  document.querySelectorAll('#hPanes [data-hpn]').forEach(b=>{const on=b.dataset.hpn===p;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  if(p==='ov')setTimeout(drawMap,30)}
function markHome(){const v=$('#v-today');if(!v)return;const mk=(el,p)=>{if(el&&!el.dataset.hpane)el.dataset.hpane=p};
  mk($('#greet'),'all');mk(v.querySelector('.glass.hero'),'ov');mk(($('#hub')||{}).closest?$('#hub').closest('.glass.card'):null,'ov');mk($('#ycardH'),'plan');
  const nw=$('#nowAct');mk(nw&&nw.closest('.glass.card'),'ov');mk($('#trk'),'plan');const tl=$('#tl');mk(tl&&tl.closest('.glass.card'),'plan');
  mk($('#aiDay'),'ai');const j=v.querySelector('[data-sheet="journal"]');mk(j&&j.closest('.glass.card'),'plan');mk($('#hLinks'),'none');mk($('#feed'),'ov');
  [...v.querySelectorAll(':scope>.orn-band')].forEach(x=>mk(x,'none'));
  if(!$('#hPanes')){const n=document.createElement('div');n.className='gpanes hpanes';n.id='hPanes';n.setAttribute('role','tablist');
    n.innerHTML=HPANES.map(([k,t,i])=>`<button type="button" role="tab" data-hpn="${k}">${I(i)}<span>${t}</span></button>`).join('');const g=$('#greet');if(g)g.after(n);else v.prepend(n)}
  v.dataset.hp=homePane();setHomePane(homePane())}
document.addEventListener('click',e=>{const b=e.target.closest('#hPanes [data-hpn]');if(b){if(b.dataset.hpn==='fatla'){go('fatla');return}setHomePane(b.dataset.hpn);window.scrollTo({top:0,behavior:'smooth'})}});

/* ===== لوحة الصلاة: خلفية جغرافية لمنطقتك (حدود وسواحل من Natural Earth، تُرسم على جهازك دون إرسال موقعك لأي جهة) ===== */
let GEO=null,GEOL=null;
function loadGeo(){if(GEO)return Promise.resolve(GEO);if(GEOL)return GEOL;GEOL=fetch('data/geo.json').then(r=>r.json()).then(j=>{
  GEO={c:j.c,r:j.r.map(([fi,s])=>{const a=s.split(',').map(Number),pts=[];let x=0,y=0;for(let i=0;i<a.length;i+=2){x+=a[i];y+=a[i+1];pts.push([x/100,y/100])}let mnx=1e9,mny=1e9,mxx=-1e9,mxy=-1e9;for(const[px,py]of pts){if(px<mnx)mnx=px;if(px>mxx)mxx=px;if(py<mny)mny=py;if(py>mxy)mxy=py}return{fi,pts,bb:[mnx,mny,mxx,mxy]}})};return GEO}).catch(()=>{GEOL=null;return null});return GEOL}
function myCountry(){if(typeof CC!=='undefined'&&CC)return CC;return''}
function drawMap(){const hero=document.querySelector('#v-today .glass.hero');if(!hero)return;
  /* اليوم مخفي: رسمها هلق بيجبر تخطيط وبيطلع بحجم صفر؛ منرسمها لما ترجع */
  if(!hero.closest('.view.on')){drawMap._d=1;return}drawMap._d=0;let cv=hero.querySelector('canvas.pmap');
  if(!cv){cv=document.createElement('canvas');cv.className='pmap';cv.setAttribute('aria-hidden','true');hero.prepend(cv);
    const tag=document.createElement('div');tag.className='ploc';hero.prepend(tag)}
  const tag=hero.querySelector('.ploc');if(tag&&!cv._sig)tag.innerHTML=`${I('pin')}<span>${esc(locName())}</span>`;
  loadGeo().then(G0=>requestAnimationFrame(()=>{if(!G0||!hero.isConnected)return;const W=Math.max(1,hero.offsetWidth),H=Math.max(1,hero.offsetHeight),zf=Math.max(1,(hero.getBoundingClientRect().width||W)/W),dpr=Math.min(3,(devicePixelRatio||1)*zf);
    /* نفس المقاس والمكان والثيم؟ الرسمة الموجودة صحيحة، بلا إعادة رسم بكل رجعة للرئيسية */
    const prsE0=hero.querySelector('.prs'),sig=[W,H,dpr,LAT,LNG,document.documentElement.className.includes('dark'),getComputedStyle(document.body).getPropertyValue('--sec'),prsE0&&prsE0.offsetTop].join('|');if(cv._sig===sig)return;cv._sig=sig;
    cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
    const cs=getComputedStyle(document.documentElement),ink=cs.getPropertyValue('--t1').trim()||'#eee',acc=getComputedStyle(document.body).getPropertyValue('--sec').trim()||'#d4a45c',dark=document.documentElement.classList.contains('dark');
    const lat=LAT,lng=LNG,kx=Math.cos(lat*Math.PI/180),mine=myCountry();
    /* حلقات دولتك القريبة من مدينتك، ونحدّد إطار الرسم عليها (شكل الدولة كامل وواضح) */
    const own=G0.r.filter(g=>G0.c[g.fi]&&G0.c[g.fi][0]===mine&&g.bb[0]-12<lng&&g.bb[2]+12>lng&&g.bb[1]-12<lat&&g.bb[3]+12>lat);
    let bx0=lng-3,bx1=lng+3,by0=lat-3,by1=lat+3;for(const g of own){bx0=Math.min(bx0,g.bb[0]);bx1=Math.max(bx1,g.bb[2]);by0=Math.min(by0,g.bb[1]);by1=Math.max(by1,g.bb[3])}
    const maxSpan=22;if(bx1-bx0>maxSpan){bx0=Math.max(bx0,lng-maxSpan/2);bx1=Math.min(bx1,lng+maxSpan/2)}if(by1-by0>maxSpan*.8){by0=Math.max(by0,lat-maxSpan*.4);by1=Math.min(by1,lat+maxSpan*.4)}
    const prsE=hero.querySelector('.prs'),lim=prsE&&prsE.offsetTop>40?prsE.offsetTop-6:H*.89,big=W>=640,boxW=big?W*.46:W<360?W*.46:W*.56,oy=H*.11,boxH=Math.min(H*.78,lim-oy),ox=big?W*.04:W*.02;
    const sc=Math.min(boxW/((bx1-bx0)*kx),boxH/(by1-by0)),mx=ox+(boxW-(bx1-bx0)*kx*sc)/2,my=oy+(boxH-(by1-by0)*sc)/2;
    const P=(lo,la)=>[mx+(lo-bx0)*kx*sc,my+(by1-la)*sc];
    const vx0=bx0-(mx/(kx*sc))-1,vx1=bx1+((W-mx)/(kx*sc))+1,vy0=by0-((H-my)/sc)-1,vy1=by1+(my/sc)+1;
    const path=g=>{x.beginPath();g.pts.forEach(([lo,la],i)=>{const[p,q]=P(lo,la);i?x.lineTo(p,q):x.moveTo(p,q)});x.closePath()};
    /* الجيران: خطوط خفيفة */
    for(const g of G0.r){const b=g.bb;if(b[2]<vx0||b[0]>vx1||b[3]<vy0||b[1]>vy1)continue;if(own.includes(g))continue;path(g);x.globalAlpha=dark?.05:.04;x.fillStyle=ink;x.fill();x.globalAlpha=dark?.14:.12;x.strokeStyle=ink;x.lineWidth=.7;x.stroke()}
    if(own.length){
      /* تعبئة بلون القسم + زخرفة هندسية (نجمة ثمانية) داخل حدود دولتك */
      const gr=x.createLinearGradient(mx,my,mx+boxW,my+boxH);gr.addColorStop(0,acc);gr.addColorStop(1,dark?'rgba(0,0,0,0)':'rgba(255,255,255,0)');
      x.save();x.beginPath();own.forEach(g=>{g.pts.forEach(([lo,la],i)=>{const[p,q]=P(lo,la);i?x.lineTo(p,q):x.moveTo(p,q)});x.closePath()});x.clip();
      x.globalAlpha=dark?.30:.22;x.fillStyle=gr;x.fillRect(0,0,W,H);
      const pc=document.createElement('canvas'),ps=W>600?34:26;pc.width=pc.height=ps*2;const px=pc.getContext('2d');px.strokeStyle=acc;px.lineWidth=.9;px.scale(2,2);
      const st=(cx,cy,R)=>{const q=R*.72;px.strokeRect(cx-q,cy-q,2*q,2*q);px.save();px.translate(cx,cy);px.rotate(Math.PI/4);px.strokeRect(-q,-q,2*q,2*q);px.restore();px.beginPath();px.arc(cx,cy,R*.2,0,7);px.stroke();px.beginPath();px.moveTo(cx,cy-R*1.02);px.lineTo(cx,0);px.moveTo(cx,cy+R*1.02);px.lineTo(cx,ps);px.moveTo(cx-R*1.02,cy);px.lineTo(0,cy);px.moveTo(cx+R*1.02,cy);px.lineTo(ps,cy);px.stroke()};
      st(ps/2,ps/2,ps*.46);x.globalAlpha=(dark?.17:.26)*(W>600?.7:1);x.fillStyle=x.createPattern(pc,'repeat');x.fillRect(0,0,W,H);
      x.restore();
      /* حدود دولتك: خط بلون القسم بلا وهج */
      x.globalAlpha=.9;x.strokeStyle=acc;x.lineWidth=1.5;own.forEach(g=>{path(g);x.stroke()})}
    /* مدن دولتك */
    for(const k in CITIES){const c=CITIES[k];if(c[4]!==mine)continue;const[p,q]=P(c[2],c[1]);if(p<0||p>W||q<0||q>H)continue;x.globalAlpha=.45;x.fillStyle=ink;x.beginPath();x.arc(p,q,1.5,0,7);x.fill()}
    const[cx,cy]=P(lng,lat);x.globalAlpha=1;x.fillStyle=acc;x.beginPath();x.arc(cx,cy,4,0,7);x.fill();x.strokeStyle=dark?'#1d1c1a':'#fff';x.lineWidth=1.5;x.stroke();
    hero.style.setProperty('--px',cx+'px');hero.style.setProperty('--py',cy+'px');
    let pin=hero.querySelector('.ppulse');if(!pin){pin=document.createElement('i');pin.className='ppulse';pin.setAttribute('aria-hidden','true');hero.appendChild(pin)}
    if(tag){const cn=(CTRY[mine]||[])[0]||'';tag.innerHTML=`${I('pin')}<span>${esc(locName())}</span>${cn&&!locName().includes(cn)?`<small>${esc(cn)}</small>`:''}<small class="pxy">${Math.abs(lat).toFixed(2)}°${lat>=0?'N':'S'} ${Math.abs(lng).toFixed(2)}°${lng>=0?'E':'W'}</small>`}}))}
addEventListener('resize',()=>{clearTimeout(drawMap._t);drawMap._t=setTimeout(drawMap,150)});
{const rt=renderToday;renderToday=function(){rt();try{markHome();drawMap()}catch(e){}}}
{const g0=go;go=function(...a){const x=g0.apply(this,a);if(drawMap._d&&a[0]==='today')zwCalm(drawMap,420);return x}}
setTimeout(()=>{try{markHome();drawMap()}catch(e){}},700);
