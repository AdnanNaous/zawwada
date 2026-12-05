/* ===== الإنجاز: إشعار صغير ناعم فوق، فيه شعلة أنمي حيّة مرسومة على كانفس =====
   الشعلة طبقات ألوان حادة (cel) فوق بعض، كل طبقة تتأخر شوي عن اللي برّاها فتطلع حركة ملفوفة،
   ومعها شرار وتوهّج. كل ما كان الإنجاز أقوى: الشعلة أطول، ألسنتها أكتر، ألوانها أغنى، ومدتها أطول. */
let ZCT=0,ZCR=0;
const ZPAL={
  1:['#c2361c','#ff6f2a','#ffb54a','#fff1cf'],
  2:['#a3173a','#f0402e','#ff8a2a','#ffd25e','#fffaf0'],
  3:['#4a20b8','#b02aa8','#ff4466','#ff9a32','#ffe48a','#ffffff'],
  4:['#1d1580','#4f3cff','#c23cd8','#ff4f6a','#ffa436','#ffe58f','#ffffff']};
const ZSIZE={1:[44,48],2:[50,56],3:[62,66],4:[76,80]};
const ZTONG={1:[[0,1,1,0],[-.4,.55,.5,1.3]],2:[[0,1,1,0],[-.42,.55,.52,1.3],[.42,.5,.6,2.6]],
  3:[[0,1,1,0],[-.44,.58,.56,1.3],[.44,.52,.64,2.6],[-.7,.34,.34,4],[.72,.3,.42,5.1]],
  4:[[0,1,1,0],[-.45,.6,.6,1.3],[.45,.55,.68,2.6],[-.74,.38,.4,4],[.76,.34,.46,5.1],[0,.4,1.12,6.3]]};
const ZDUR={1:3400,2:4400,3:5600,4:7000};
function zPower(msg,a){const m=String(msg||'');
  if(a){if(/^(s100|s66|khatma)$/.test(a.id))return 4;if(/^(s30|gym40|sets200|quran100|study20|jobs30)$/.test(a.id))return 3;return a.max>1?2:1}
  if(/ختمت/.test(m))return 4;if(/رقم قياسي|المستوى/.test(m))return 2;return 1}
function zFlameRun(cv,P,o){o=o||{};if(!o.loop)cancelAnimationFrame(ZCR);cancelAnimationFrame(cv._raf);const [W,H]=o.size||ZSIZE[P],pal=o.pal||ZPAL[P],B=pal.length,TG=ZTONG[P],dpr=Math.min(3,devicePixelRatio||1);
  cv.width=W*dpr;cv.height=H*dpr;const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);
  const cx=W/2,by=H-5,w0=H*.2,h0=H*.84,t0=performance.now(),ign=.45+.15*P,sp=[],rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const back=k=>{const c=1.70158+P*.25;k-=1;return 1+(c+1)*k*k*k+c*k*k};
  function tongue(cx1,by1,w,h,ph,t){const N=22,L=[],R=[];
    for(let i=0;i<=N;i++){const y=i/N,hw=w*Math.pow(1-y,1.08)*Math.min(1,(y+.1)*2.6)*(1+.14*Math.sin(y*10-t*9+ph)),
      sx=cx1+w*.9*y*y*Math.sin(t*2.6+ph+y*2.2)+w*.22*y*Math.sin(t*6.3+ph*1.7),yy=by1-y*h;L.push([sx-hw,yy]);R.push([sx+hw,yy])}
    x.moveTo(cx1,by1);for(const p of L)x.lineTo(p[0],p[1]);for(let i=R.length-1;i>=0;i--)x.lineTo(R[i][0],R[i][1]);x.closePath()}
  function star(px,py,s){x.moveTo(px,py-s*2);x.quadraticCurveTo(px,py,px+s,py);x.quadraticCurveTo(px,py,px,py+s*2);x.quadraticCurveTo(px,py,px-s,py);x.quadraticCurveTo(px,py,px,py-s*2);x.closePath()}
  function frame(now){const t=Math.max(0,(now-t0)/1000),el=cv.closest('#zcele'),out=el&&el.classList.contains('out');
    if(o.loop){if(!cv.isConnected)return;if(!zwVis(cv)){setTimeout(()=>{cv._raf=requestAnimationFrame(frame)},600);return}}else if(!el||!el.classList.contains('on')){return}
    let g=t<ign?Math.max(0,back(t/ign)):1;g*=1+(P>=3?.12*Math.pow(Math.max(0,Math.sin(t*Math.PI/1.6)),12):0);
    if(out){cv._o=cv._o||t;g*=Math.max(0,1-(t-cv._o)/.45)}
    x.clearRect(0,0,W,H);const h=h0*g,w=w0*Math.min(1,.6+.4*g);
    /* توهّج خلفي ينبض */
    const gy=by-h*.32,gr0=Math.min(W*.48,h*.7+3),gl=x.createRadialGradient(cx,gy,1,cx,gy,gr0);gl.addColorStop(0,pal[Math.max(1,B-3)]+'77');gl.addColorStop(.55,pal[1]+'30');gl.addColorStop(1,pal[1]+'00');
    x.globalAlpha=Math.min(1,g)*(.7+.3*Math.sin(t*5));x.fillStyle=gl;x.beginPath();x.arc(cx,gy,gr0,0,7);x.fill();x.globalAlpha=1;
    /* موجة الاشتعال وأشعة خفيفة للإنجازات الكبيرة */
    if(P>=4){if(t<1.1){const k=t/1.1;x.strokeStyle=pal[5];x.globalAlpha=(1-k)*.8;x.lineWidth=2*(1-k)+.4;x.beginPath();x.ellipse(cx,by-h0*.35,k*W*.7,k*W*.5,0,0,7);x.stroke()}
      x.globalAlpha=.16*Math.min(1,g);x.strokeStyle=pal[4];x.lineWidth=.8;x.beginPath();for(let i=0;i<10;i++){const a=t*.5+i*Math.PI/5;x.moveTo(cx+Math.cos(a)*h*.28,by-h*.4+Math.sin(a)*h*.28);x.lineTo(cx+Math.cos(a)*h*.62,by-h*.4+Math.sin(a)*h*.62)}x.stroke();x.globalAlpha=1}
    if(h>1){for(let i=0;i<B;i++){const k=i/(B-1),ws=1-k*.68,hs=1-k*.5,b1=by-i*1.2,lag=i*.33;
      const gr=x.createLinearGradient(0,b1,0,b1-h*hs);gr.addColorStop(0,pal[i]);gr.addColorStop(.75,pal[i]);gr.addColorStop(1,pal[Math.max(0,i-1)]);
      x.fillStyle=gr;x.beginPath();for(const q of TG){if(i===B-1&&q[0])continue;tongue(cx+q[0]*w*ws*1.6,b1,w*ws*q[1],h*hs*q[2],q[3]+lag,t-lag*.12)}x.fill()}}
    /* شرار */
    if(!out&&g>.3){const n=P*.32+(t<ign+.3?P*.8:0);for(let k=n;k>0;k--){if(Math.random()<k)sp.push({x:cx+(Math.random()-.5)*w*1.6,y:by-Math.random()*h*.45,vx:(Math.random()-.5)*.5,vy:-(.5+Math.random()*1.1)*(H/55),l:1,d:.012+Math.random()*.018,s:.7+Math.random()*(.6+P*.25),c:pal[B-1-Math.floor(Math.random()*Math.min(3,B-1))],ph:Math.random()*6})}}
    for(let i=sp.length-1;i>=0;i--){const p=sp[i],px=p.x,py=p.y;p.vx+=Math.sin(t*3+p.ph)*.04;p.x+=p.vx;p.y+=p.vy;p.l-=p.d;if(p.l<=0||p.y<-4){sp.splice(i,1);continue}
      x.globalAlpha=Math.min(1,p.l*1.6);if(P>=3){x.strokeStyle=p.c;x.lineWidth=p.s*.5;x.beginPath();x.moveTo(px-p.vx*2,py-p.vy*2);x.lineTo(p.x,p.y);x.stroke()}
      x.fillStyle=p.c;x.beginPath();star(p.x,p.y,p.s*p.l);x.fill()}x.globalAlpha=1;
    if(!rm){if(o.loop){zwFrame(frame);return}const r=requestAnimationFrame(frame);cv._raf=r;ZCR=r}}
  if(rm){const f=frame;f(t0+1500)}else{cv._raf=requestAnimationFrame(frame);if(!o.loop)ZCR=cv._raf}}
celebrate=function(msg,a){let el=document.getElementById('zcele');if(!el){el=document.createElement('div');el.id='zcele';el.setAttribute('role','status');el.setAttribute('aria-live','polite');document.body.appendChild(el)}
  const P=zPower(msg,a),pal=ZPAL[P],[W,H]=ZSIZE[P];
  const sub=a?a.d:'كمّل هيك';el.innerHTML=`<div class="zc-in zl${P}" style="--z1:${pal[1]};--z2:${pal[pal.length-3]};--z3:${pal[pal.length-2]}"><canvas class="zfc" style="--fw:${W}px;--fh:${H}px" aria-hidden="true"></canvas><span><small>${a?'إنجاز جديد':'تقدّم'}</small><b>${esc(String(msg).replace(/^إنجاز جديد:\s*/,''))}</b>${sub?`<em>${esc(sub)}</em>`:''}</span></div>`;
  el.classList.remove('on','out');void el.offsetWidth;el.classList.add('on');try{navigator.vibrate&&navigator.vibrate(P>=3?[10,60,18]:12)}catch(_){}
  el.style.setProperty('--lift',Math.max(0,H-40)+'px');zFlameRun(el.querySelector('.zfc'),P);
  clearTimeout(ZCT);ZCT=setTimeout(()=>{el.classList.add('out');setTimeout(()=>el.classList.remove('on','out'),520)},ZDUR[P])};
document.addEventListener('click',e=>{const z=e.target.closest&&e.target.closest('#zcele');if(z){clearTimeout(ZCT);z.classList.add('out');setTimeout(()=>z.classList.remove('on','out'),520);try{if(curView()!=='stats')go('stats')}catch(_){}}});
/* الاحتفال ما بيقاطع الأذكار أو أي ورقة مفتوحة: بيستنى لحد ما تتسكّر (آخر واحد بس) */
{let Q=null;const c1=celebrate,busy=()=>SH||document.documentElement.classList.contains('qr-on');celebrate=function(...a){if(busy()){Q=a;return}return c1.apply(this,a)};
  const flush=()=>{if(!busy()&&Q){const q=Q;Q=null;setTimeout(()=>{try{celebrate(...q)}catch(_){}},450)}};
  const cs=closeSheet;closeSheet=function(...a){const r=cs.apply(this,a);flush();return r};
  /* والمصحف كمان: ما منقاطع القراءة */
  const qc=qrClose;qrClose=function(...a){const r=qc.apply(this,a);flush();return r}}
