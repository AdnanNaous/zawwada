/* ===== كرة الحبر: بطل حي صغير لكل قسم (نفس لغة الهاف‌تون) =====
   دائرة من خلايا هاف‌تون بحبر القسم، تتعبّى مثل سائل حسب النسبة الحقيقية، وسطحها يتموّج بنعومة.
   ترسم بس وهي ظاهرة، وتوقف مع «تقليل الحركة». */
const INKO={today:{s:'square',k:['#E6F7FF','#8FD3FF','#3B6BE0','#1E2A5A']},faith:{s:'line',k:['#EFE3CF','#C9A97E','#8A6A45','#3B2A1A']},
  health:{s:'dot',k:['#F8C9AE','#F07A4A','#FD370A','#3A0E05']},life:{s:'square',k:['#C9CBF2','#7B7FE0','#3A3DB8','#12133D']}};
function inkHex(h){return[1,3,5].map(i=>parseInt(h.slice(i,i+2),16))}
function inkOrb(cv,o){if(!cv||cv._ink)return;cv._ink=o;const rm=matchMedia('(prefers-reduced-motion: reduce)').matches;let f=0,t0=performance.now();
  const B2=(x,y)=>((x&1)*2+(y&1)*3)%4/4,B4=(x,y)=>B2(x>>1,y>>1)*.25+B2(x,y);
  let lst=0;function draw(now){if(!cv.isConnected)return;if(!zwVis(cv)){setTimeout(()=>requestAnimationFrame(draw),700);return}
    if(now-lst<40&&!rm){requestAnimationFrame(draw);return}lst=now;
    const r=zwSize(cv),dpr=Math.min(2,devicePixelRatio||1),W=Math.round(r.w),H=Math.round(r.h);if(!W||!H){ZW_SZ.delete(cv);setTimeout(()=>requestAnimationFrame(draw),300);return}
    if(cv.width!==W*dpr){cv.width=W*dpr;cv.height=H*dpr}const x=cv.getContext('2d');x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
    const t=(now-t0)/1000,dark=document.documentElement.classList.contains('dark'),P=INKO[o.sec]||INKO.today,K=(dark&&!o.onDark?P.k.slice().reverse():P.k).map(inkHex);
    const tgt=Math.max(0,Math.min(1,typeof o.fill==='function'?o.fill():o.fill||0));f+=(tgt-f)*(rm?1:.06);
    const cx=W/2,cy=H/2,R=Math.min(W,H)/2-1,c=o.cell||5,lv=cy+R-f*2*R;
    for(let gy=0;gy*c<H;gy++)for(let gx=0;gx*c<W;gx++){const px=gx*c+c/2,py=gy*c+c/2,d=Math.hypot(px-cx,py-cy)/R;if(d>1)continue;
      const wave=Math.sin(px*.09+t*2.2)*2.2+Math.sin(px*.05-t*1.4)*1.6,inside=py>lv+wave;
      let tone=inside?(.55+.42*(1-d*d))*(.86+.14*Math.sin(t*1.6+px*.04+py*.03)):(d>.9?.16:.035);
      if(inside&&py<lv+wave+c*1.2)tone=Math.min(1,tone+.25);
      if(tone<.03)continue;const k=Math.min(2.999,tone*3),i=Math.floor(k),u=k-i,col=K[i].map((v,j)=>Math.round(v+(K[i+1][j]-v)*u));
      x.fillStyle=`rgb(${col})`;const s=P.s;
      if(s==='dither'){if(tone>B4(gx,gy)+.03)x.fillRect(px-c*.42,py-c*.42,c*.84,c*.84)}
      else if(s==='line'){x.fillRect(px-c/2,py-tone*c*.5,c,tone*c)}
      else if(s==='square'){const q=Math.sqrt(tone)*c*.9;x.fillRect(px-q/2,py-q/2,q,q)}
      else{x.beginPath();x.arc(px,py,Math.sqrt(tone)*c*.55,0,7);x.fill()}}
    if(!rm)zwFrame(draw)}
  requestAnimationFrame(draw)}

/* الرئيسية: حلقة «من يومك» تصير كرة حبر */
function inkHome(){const ring=document.querySelector('#v-today .heroin .ring');if(!ring||ring.querySelector('.inko'))return;
  const cv=document.createElement('canvas');cv.className='inko';cv.setAttribute('aria-hidden','true');ring.prepend(cv);
  inkOrb(cv,{sec:'today',cell:4,fill:()=>{const p=document.getElementById('ringP');return p?(parseFloat(p.textContent)||0)/100:0}})}
/* المصحف: كرة الختمة جنب «صفحة N» */
function inkMushaf(){const h=document.querySelector('.mshf .mhero');if(!h||h.querySelector('.inko'))return;
  const cv=document.createElement('canvas');cv.className='inko inko-m';cv.setAttribute('aria-hidden','true');h.appendChild(cv);
  inkOrb(cv,{sec:'faith',cell:6,onDark:1,fill:()=>{try{const k=MU().k;return Math.min(1,(k.done||0)/604)}catch(_){return 0}}})}
{const g0=go;go=function(...a){const r=g0.apply(this,a);setTimeout(()=>{try{inkHome();inkMushaf()}catch(_){}},60);return r}}
{const r0=renderMushaf;renderMushaf=function(...a){const r=r0.apply(this,a);try{inkMushaf()}catch(_){}return r}}
setTimeout(()=>{try{inkHome();inkMushaf()}catch(_){}},900);
