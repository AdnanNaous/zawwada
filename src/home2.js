/* ===== الرئيسية 9: أقسام منفصلة بدل صفحة طويلة =====
   نظرة: الصلاة والملخص وخطوتك التالية · جدولي: الجدول والعدّادات والدفتر · المساعد: التخطيط مع الذكاء الاصطناعي */
const HPANES=[['ov','نظرة','home'],['plan','جدولي','cal'],['ai','المساعد','bot'],['fatla','فتلة','sparkles']];
function homePane(){const p=UI().hp;return HPANES.some(x=>x[0]===p)&&p!=='fatla'?p:'ov'}
function setHomePane(p){UI().hp=p;try{saveG()}catch(e){}const v=$('#v-today');if(v)v.dataset.hp=p;
  document.querySelectorAll('#hPanes [data-hpn]').forEach(b=>{const on=b.dataset.hpn===p;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});
  if(p==='ov')setTimeout(drawMap,30)}
function markHome(){const v=$('#v-today');if(!v)return;const mk=(el,p)=>{if(el&&!el.dataset.hpane)el.dataset.hpane=p};
  mk($('#greet'),'all');mk(v.querySelector('.glass.hero'),'ov');mk(($('#hub')||{}).closest?$('#hub').closest('.glass.card'):null,'ov');mk($('#ycardH'),'ov');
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
function drawMap(){const hero=document.querySelector('#v-today .glass.hero');if(!hero)return;let cv=hero.querySelector('canvas.pmap');
  if(!cv){cv=document.createElement('canvas');cv.className='pmap';cv.setAttribute('aria-hidden','true');hero.prepend(cv);
    const tag=document.createElement('div');tag.className='ploc';hero.prepend(tag)}
  const tag=hero.querySelector('.ploc');if(tag)tag.innerHTML=`${I('pin')}<span>${esc(locName())}</span>`;
  loadGeo().then(G0=>{if(!G0)return;const r=hero.getBoundingClientRect(),W=Math.max(1,r.width),H=Math.max(1,r.height),dpr=Math.min(2,devicePixelRatio||1);
    cv.width=W*dpr;cv.height=H*dpr;cv.style.width=W+'px';cv.style.height=H+'px';const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
    const cs=getComputedStyle(document.documentElement),ink=cs.getPropertyValue('--t1').trim()||'#eee',acc=cs.getPropertyValue('--brand').trim()||'#d4a45c';
    const lat=LAT,lng=LNG,kx=Math.cos(lat*Math.PI/180),span=Math.max(5,W/58);/* عرض المنطقة بالدرجات */
    const sc=W/(span*kx),cx=W*.36,cy=H*.5;/* موقعك على يسار البطاقة بعيداً عن النص */
    const P=(lo,la)=>[cx+(lo-lng)*kx*sc,cy-(la-lat)*sc];
    const vx0=lng-(cx/(kx*sc))-1,vx1=lng+((W-cx)/(kx*sc))+1,vy0=lat-((H-cy)/sc)-1,vy1=lat+(cy/sc)+1;
    const mine=myCountry();
    for(const g of G0.r){const b=g.bb;if(b[2]<vx0||b[0]>vx1||b[3]<vy0||b[1]>vy1)continue;const own=G0.c[g.fi]&&G0.c[g.fi][0]===mine;
      x.beginPath();g.pts.forEach(([lo,la],i)=>{const[p,q]=P(lo,la);i?x.lineTo(p,q):x.moveTo(p,q)});x.closePath();
      x.fillStyle=own?acc:ink;x.globalAlpha=own?.10:.04;x.fill();x.globalAlpha=own?.45:.16;x.strokeStyle=own?acc:ink;x.lineWidth=own?1.2:.8;x.stroke()}
    /* شبكة خطوط الطول والعرض */
    x.globalAlpha=.06;x.strokeStyle=ink;x.lineWidth=.6;x.setLineDash([2,4]);for(let d=Math.floor(vx0);d<=vx1;d++){const[p]=P(d,0);x.beginPath();x.moveTo(p,0);x.lineTo(p,H);x.stroke()}for(let d=Math.floor(vy0);d<=vy1;d++){const[,q]=P(0,d);x.beginPath();x.moveTo(0,q);x.lineTo(W,q);x.stroke()}x.setLineDash([]);
    /* المدن القريبة */
    x.font='600 10.5px '+(cs.getPropertyValue('--font')||'sans-serif');x.textAlign='center';
    for(const k in CITIES){const c=CITIES[k];if(c[2]<vx0||c[2]>vx1||c[1]<vy0||c[1]>vy1)continue;const[p,q]=P(c[2],c[1]);if(Math.hypot(p-cx,q-cy)<14)continue;x.globalAlpha=.28;x.fillStyle=ink;x.beginPath();x.arc(p,q,1.6,0,7);x.fill()}
    /* موقعك */
    if(innerWidth>=1024){x.globalAlpha=1;x.fillStyle=acc;x.beginPath();x.arc(cx,cy,4.5,0,7);x.fill();x.globalAlpha=.35;x.beginPath();x.arc(cx,cy,10,0,7);x.strokeStyle=acc;x.lineWidth=1.5;x.stroke();x.globalAlpha=1;}
    hero.style.setProperty('--px',cx+'px');hero.style.setProperty('--py',cy+'px')})}
addEventListener('resize',()=>{clearTimeout(drawMap._t);drawMap._t=setTimeout(drawMap,150)});
{const rt=renderToday;renderToday=function(){rt();try{markHome();drawMap()}catch(e){}}}
setTimeout(()=>{try{markHome();drawMap()}catch(e){}},700);
