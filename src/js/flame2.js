/* ===== الشعلة — نسخة ناعمة بتكبر معك على مدار سنين =====
   الرسم: حقل شدّة بينحسب نقطة نقطة (شكل دمعة + ضجيج طالع لفوق) بدقة منخفضة، وبعدين بيتكبّر بنعومة
   فالحواف بتطلع ناعمة طبيعياً (مش مضلعات حادة). الحركة: رجفة + تمايل + ألسنة بتنفصل من فوق وبتطفى.
   النظام: ١٣ مرحلة من «منطفية» لـ«نور» (٥ سنين). جوّا كل مرحلة كل يوم بيكبّر الشعلة شوي (مستوى مستمر).
   الحجم وعدد الألسنة والجمر والتوهّج واللون كلهم بيتبدلوا، ومن السنة الأولى اللب بيصير أبيض والقاعدة زرقا.
   بلا نجمة وبلا دوائر حوالين الشعلة — شعلة بس. */
const ZFS=[ /* [يوم البداية، الاسم، ألوان: أطراف ← وسط ← داخل ← لبّ] */
  [0,'منطفية',['#2a2422','#4a302a','#7a4535','#a8705a']],
  [1,'شرارة',['#7a1e08','#d9480f','#ff922b','#ffd8a8']],
  [3,'شمعة',['#8a2a06','#e8590c','#ffa94d','#fff1d6']],
  [7,'سراج',['#93210b','#f03e3e','#ff8f3f','#ffe8a3']],
  [14,'قنديل',['#8f1d1d','#f76707','#ffc046','#fff7d6']],
  [30,'شعلة',['#7a1230','#e8405a','#ff9e57','#fff2c8']],
  [60,'موقد',['#6b0f3a','#d6336c','#ff8c42','#ffe9b0']],
  [100,'نار ثابتة',['#7a3e00','#e07b00','#ffc23d','#fffbe6']],
  [180,'منارة',['#5a1f6e','#d9480f','#ffb020','#ffffff']],
  [365,'نار السنة',['#1d3a8a','#4f6df0','#ffb347','#ffffff']],
  [730,'نجم',['#232a7a','#5b7cff','#a5d8ff','#ffffff']],
  [1095,'شمس',['#4c1d95','#8b5cf6','#c4b5fd','#ffffff']],
  [1825,'نور',['#7a5a12','#e3c976','#fff3c4','#ffffff']]];
function zfStage(n){let i=0;for(let k=0;k<ZFS.length;k++)if(n>=ZFS[k][0])i=k;const a=ZFS[i][0],b=ZFS[i+1]?ZFS[i+1][0]:null;
  const f=b==null?Math.min(1,(n-a)/1825):(n-a)/(b-a);return{i,f,L:i+f,name:ZFS[i][1],next:ZFS[i+1]?ZFS[i+1][1]:null,left:b==null?0:b-n}}
/* جدول الدرجات القديم: بلا أخضر، وبنفس المراحل الجديدة (بيستعمله الشعار الصغير والرسائل) */
try{TIERS.length=0;ZFS.forEach(([d,nm,p])=>TIERS.push([d,p[2],p[1],d?nm:'منطفية']))}catch(_){}
const zfHex=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function zfPal(L){const i=Math.min(ZFS.length-1,Math.floor(L)),j=Math.min(ZFS.length-1,i+1),f=L-i;const A=ZFS[i][2].map(zfHex),B=ZFS[j][2].map(zfHex);
  /* الانتقال للمرحلة الجاية بيصير بآخر ٢٥٪ من المرحلة، فالتغيير بيبين */
  const k=Math.max(0,(f-.75)/.25);return A.map((c,n)=>c.map((v,m)=>v+(B[n][m]-v)*k))}
/* ضجيج قيمي ناعم */
function zfH(x,y){let h=(x*374761393+y*668265263)|0;h=(h^(h>>>13))*1274126177|0;return((h^(h>>>16))>>>0)/4294967295}
function zfN(x,y){const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi,u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  const a=zfH(xi,yi),b=zfH(xi+1,yi),c=zfH(xi,yi+1),d=zfH(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v}
const zfF=(x,y)=>zfN(x,y)*.6+zfN(x*2.1+5.3,y*2.1+1.7)*.3+zfN(x*4.3+9.1,y*4.3+3.3)*.1;
const zfSS=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
/* الرسّام: cv = الكانفاس، o = {n: أيام السلسلة | L: مستوى مباشر، size:[w,h], loop, ignite} */
function zFlame2(cv,o){o=o||{};cancelAnimationFrame(cv._raf);clearTimeout(cv._to);
  const [W,H]=o.size||[150,190],dpr=Math.min(2,devicePixelRatio||1),rm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const st=o.L!=null?{L:o.L,i:Math.floor(o.L)}:zfStage(o.n||0),L=st.L,off=st.i===0;
  cv.width=W*dpr;cv.height=H*dpr;const x=cv.getContext('2d');
  const SC=2.6,GW=Math.ceil(W/SC),GH=Math.ceil(H/SC),buf=document.createElement('canvas');buf.width=GW;buf.height=GH;const bx=buf.getContext('2d'),img=bx.createImageData(GW,GH),D=img.data;
  /* شكل الشعلة حسب المستوى */
  const e=1-Math.exp(-L/4.2),hf=off?.13:.28+.5*e,wf=off?.16:.15+.13*(1-Math.exp(-L/5)),turb=off?.25:.5+.25*e,
    side=off?0:Math.min(4,Math.floor(L/2.2)),emb=off?0:Math.round(1+L*1.6),glow=off?.25:.35+.5*e,rate=off?.5:1+.25*e;
  /* اللسان: [إزاحة، عرض، طول، طور] — الجانبية لاصقة بالجسم وبتميل لبرّا، فالشعلة بتضل جسم واحد */
  const tongues=[[0,1,1,0]];for(let k=1;k<=side;k++){const s=k%2?1:-1,r=Math.ceil(k/2);tongues.push([s*r*.36,.68-.1*r,.66-.12*r,k*1.7])}
  const lgt=!document.documentElement.classList.contains('dark'),a0=lgt?.1:.03,a1=lgt?.4:.3,pal=zfPal(L),sp=[],bl=[],t0=performance.now();let last=0,lt=0,nb=.4;
  function field(t){const asp=W/H;
    for(let j=0;j<GH;j++){const v=1-(j+.5)/GH;
      for(let i=0;i<GW;i++){const u=((i+.5)/GW-.5)*asp;let I=0;
        for(const[ox,sw,sh,ph]of tongues){
          /* الطول بيرجف شوي مع الوقت */
          const hh=hf*sh*(.9+.2*zfN(t*1.6*rate,ph*5+3)),y=(v-.04)/hh;if(y<-.12||y>1.1)continue;
          const yy=Math.max(0,y),nz=zfF(u*3.4+ph,yy*3-t*2.2*rate);
          const sway=((zfN(yy*1.4-t*1.05*rate,ph*3.1+7)-.5)*1.3+Math.sin(t*1.25+ph)*.18)*wf*turb*Math.pow(yy,1.4)+ox*wf*.14*yy*yy;
          /* دمعة: قاعدة مدوّرة، أعرض شي بالربع الأول، ورأس مدبّب */
          const w=wf*sw*1.7*Math.sqrt(yy+.08)*Math.pow(Math.max(0,1-yy),1.2)+1e-4,d=Math.abs(u-ox*wf-sway)/w;
          const m=(1-zfSS(.45,1.05,d+(nz-.5)*.36))*zfSS(-.12,.06,y);if(m<=0)continue;
          const k=m*(1-d*d*.5)*(1-yy*.7)*(.84+.32*nz)*(ox?.8:1);I=I+k-I*k}
        /* ألسنة صغيرة بتنفصل من الرأس، بتطلع وبتصغر وبتطفى */
        for(const b of bl){const dx=(u-b.u)/(b.r*.62),dy=(v-b.v)/(b.r*1.5),d2=dx*dx+dy*dy;if(d2<1){const k=(1-d2)*(1-d2)*b.l*.9;I=I+k-I*k}}
        const p=(j*GW+i)*4;if(I<=.02){D[p+3]=0;continue}
        const c=Math.min(2.99,Math.min(1,I)*(2.85-.025*L)+(lgt?.55:0)),a=Math.floor(Math.min(2,c)),f=Math.min(1,c-a),C0=pal[a],C1=pal[Math.min(3,a+1)];
        D[p]=C0[0]+(C1[0]-C0[0])*f;D[p+1]=C0[1]+(C1[1]-C0[1])*f;D[p+2]=C0[2]+(C1[2]-C0[2])*f;D[p+3]=255*zfSS(a0,a1,I)}}}
  function blobs(t){const dt=Math.min(.1,t-lt);lt=t;if(off||rm)return;
    if(t>nb){nb=t+.35+Math.random()*(.9-.4*e);const s=zfN(.5,-t*1.05*rate+7)-.5;
      bl.push({u:s*wf*turb*.9,v:.04+hf*(.8+Math.random()*.1),r:wf*(.22+Math.random()*.16),vy:hf*(.45+Math.random()*.3),l:1})}
    for(let i=bl.length-1;i>=0;i--){const b=bl[i];b.v+=b.vy*dt;b.r*=1-dt*.9;b.l-=dt*1.6;b.u+=Math.sin(t*2+i)*dt*.02;if(b.l<=0)bl.splice(i,1)}}
  function frame(now){const t=(now-t0)/1000;
    if(o.loop){if(!cv.isConnected)return;if(!zwVis(cv)){cv._to=setTimeout(()=>{cv._raf=requestAnimationFrame(frame)},700);return}}
    else{const el=cv.closest('#zcele');if(!el||!el.classList.contains('on'))return}
    /* وقت التنقّل والتمرير منوقف الرسم (الحساب نقطة نقطة)، وبالجوال 24 إطار كفاية */
    if(!rm&&(now-last<(!ZW_DESK.matches?41:33)||(o.loop&&((window.ZWNAV&&performance.now()<ZWNAV.pause)||zwCovered())))){cv._raf=requestAnimationFrame(frame);return}last=now;
    /* اشتعال: بتطلع من جمرة لحجمها */
    let g=1;if(o.ignite){const k=Math.min(1,t/.9);g=1-Math.pow(1-k,3)}
    blobs(t);field(t);bx.putImageData(img,0,0);
    x.setTransform(dpr,0,0,dpr,0,0);x.clearRect(0,0,W,H);
    /* توهّج ناعم وراها، بيتنفّس */
    const gy=H*(1-.05-hf*.38),gr=Math.min(W*.49,H*.49,H*hf*.95+20),br=glow*(lgt?.55:1)*(.85+.15*Math.sin(t*2.1))*g,gl=x.createRadialGradient(W/2,gy,2,W/2,gy,gr),c1=pal[1],c2=pal[2];
    gl.addColorStop(0,`rgba(${c2[0]|0},${c2[1]|0},${c2[2]|0},${.42*br})`);gl.addColorStop(.5,`rgba(${c1[0]|0},${c1[1]|0},${c1[2]|0},${.16*br})`);gl.addColorStop(1,'rgba(0,0,0,0)');
    x.fillStyle=gl;x.fillRect(0,0,W,H);
    x.save();x.translate(W/2,H);x.scale(g,g);x.translate(-W/2,-H);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.filter='blur('+(SC*.45)+'px)';x.drawImage(buf,0,0,W,H);x.filter='none';
    /* طبقة تانية أنعم فوقها لتوهّج الحواف */
    x.globalCompositeOperation='lighter';x.globalAlpha=.35;x.filter='blur('+(SC*1.6)+'px)';x.drawImage(buf,0,0,W,H);x.filter='none';x.globalAlpha=1;x.globalCompositeOperation='source-over';x.restore();
    /* جمر طالع (دوائر ناعمة) */
    if(!rm&&emb&&sp.length<emb&&Math.random()<.18+emb*.01)sp.push({x:W/2+(Math.random()-.5)*W*wf*1.4,y:H*(1-.05-hf*(.25+Math.random()*.4)),vx:(Math.random()-.5)*.25,vy:-(.35+Math.random()*.55),l:1,d:.006+Math.random()*.01,s:.8+Math.random()*(1+L*.12),ph:Math.random()*6});
    for(let i=sp.length-1;i>=0;i--){const p=sp[i];p.vx+=Math.sin(t*2+p.ph)*.015;p.x+=p.vx;p.y+=p.vy;p.l-=p.d;if(p.l<=0){sp.splice(i,1);continue}
      const c=pal[2+(i%2)],R=p.s*2.4,rg=x.createRadialGradient(p.x,p.y,0,p.x,p.y,R);rg.addColorStop(0,`rgba(${c[0]|0},${c[1]|0},${c[2]|0},${Math.min(1,p.l*1.3)})`);rg.addColorStop(1,`rgba(${c[0]|0},${c[1]|0},${c[2]|0},0)`);
      x.fillStyle=rg;x.beginPath();x.arc(p.x,p.y,R,0,7);x.fill()}
    if(!rm){if(o.loop)zwFrame(frame);else cv._raf=requestAnimationFrame(frame)}}
  cv._raf=requestAnimationFrame(frame)}
/* بطل الإنجازات: الشعلة الجديدة + اسم المرحلة والمرحلة الجاية */
{const h0=progHero;progHero=function(si,...a){let r=h0.call(this,si,...a);const s=zfStage(si.n);
  r=r.replace('class="pfhc"',`class="pfhc" data-n="${si.n}"`);
  const line=s.i===0?'':`<i class="pfh-st"><b>${s.name}</b>${s.next?` · «${s.next}» بعد ${s.left} ${s.left===1?'يوم':s.left<=10?'أيام':'يوم'}`:' · أعلى مرحلة'}</i><i class="pfh-sb" aria-hidden="true"><i style="width:${Math.round(s.f*100)}%"></i></i>`;
  return r.replace(/(متتالياً<\/span>)/,'$1'+line)}}
progFlame=function(){const c=document.querySelector('#prog .pfhc');if(!c)return;const pc=ZW_DESK.matches;zFlame2(c,{n:+c.dataset.n||0,loop:1,size:pc?[220,270]:[170,210]})};
/* احتفال الإنجاز: نفس الشعلة الناعمة، بتشتعل من جمرة */
zFlameRun=function(cv,P,o){o=o||{};const sz=o.size||(typeof ZSIZE!=='undefined'&&ZSIZE[P])||[120,150];zFlame2(cv,{L:[0,2.5,4.5,6.5,9.2][P]||3,size:sz,loop:o.loop,ignite:!o.loop})};
/* الشعلة المنطفية: الرسم بالحقل كان يطلع كتلة بنية مبهمة — منحط شكل شعلة مرسوم بخط واضح (فاضي) بدل الكانفاس */
{const h1=progHero;progHero=function(si,...a){const r=h1.call(this,si,...a);if(zfStage(si.n).i!==0)return r;
  return r.replace(/<canvas class="pfhc"[^>]*><\/canvas>/,'<svg class="pfh-off" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.5 1.5-4 2.5-5 0 2 1 3 2 3 0-3-1-5.5.5-8z"/></svg>')}}
