/* ===== احتفال بطابع الألعاب: إنجازات ومستويات بوهج وقصاصات ملوّنة وصوت ===== */
function confetti(host,n){const cv=document.createElement('canvas');cv.className='confetti';host.appendChild(cv);const W=cv.width=innerWidth*(devicePixelRatio>1?2:1),H=cv.height=innerHeight*(devicePixelRatio>1?2:1);const x=cv.getContext('2d');
  const cs=getComputedStyle(document.documentElement),cols=['--c-ach','--c-pray','--c-dhikr','--c-quran','--c-sport'].map(v=>cs.getPropertyValue(v).trim()||'#e2bc5c');
  const P=Array.from({length:n||140},()=>({x:W/2+(Math.random()-.5)*W*.2,y:H*.42,vx:(Math.random()-.5)*W*.018,vy:-Math.random()*H*.022-H*.006,r:(Math.random()*6+4)*(W/innerWidth),c:cols[Math.random()*cols.length|0],a:Math.random()*6,va:(Math.random()-.5)*.3}));
  let t=0;(function f(){t++;x.clearRect(0,0,W,H);for(const p of P){p.vy+=H*.0006;p.vx*=.99;p.x+=p.vx;p.y+=p.vy;p.a+=p.va;x.save();x.translate(p.x,p.y);x.rotate(p.a);x.globalAlpha=Math.max(0,1-t/150);x.fillStyle=p.c;x.fillRect(-p.r/2,-p.r/4,p.r,p.r/2);x.restore()}if(t<150)requestAnimationFrame(f);else cv.remove()})()}
{const c0=celebrate;celebrate=function(msg,a){c0(msg,a);const box=$('#cele');if(!box)return;
  const big=!!a||/المستوى|ختمت|إنجاز/.test(msg);box.classList.toggle('epic',big);
  if(big&&fxLevel()!=='off'){const b=box.querySelector('.cbox');if(b&&!b.querySelector('.ctag'))b.insertAdjacentHTML('afterbegin',`<i class="ctag">${a?'إنجاز جديد':'مبروك'}</i>`);confetti(box);try{chime('')}catch(e){}try{navigator.vibrate&&navigator.vibrate([30,40,60])}catch(e){}}}}
