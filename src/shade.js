/* ===== ضوء متموّج بألوان قزحية (شيدر WebGL) — خلفية الصفحة، فراغ الأوراق، وبطاقة اليوم =====
   محرك واحد يرسم بأكثر من مكان: دقة منخفضة (الضوء ناعم أصلاً)، 30 إطار كحد أقصى، يوقف لما تختفي الصفحة أو العنصر،
   ويطفى مع «حركة خفيفة/بدون» أو تقليل الحركة. لون الضوء يتبع القسم. */
const ZSH_PAL={
  today:{c:['#2b4fb8','#8fb4ff','#c9b8ff'],m:0},
  gym:{c:['#a3343a','#ff7a5c','#ffb36b'],m:1},food:{c:['#a3343a','#ff7a5c','#ffb36b'],m:1},
  life:{c:['#3157c9','#7fb0ff','#c3a6ff'],m:1},notes:{c:['#3157c9','#7fb0ff','#c3a6ff'],m:1},
  stats:{c:['#2c5fd6','#9f8cff','#ff6f91'],m:0},fatla:{c:['#6e685e','#b8b2a6','#d9d4ca'],m:1},
  mushaf:{c:['#8a6a45','#c9a97e','#efe3cf'],m:0},hisn:{c:['#8a6a45','#c9a97e','#efe3cf'],m:0},
  more:{c:['#2f6f8f','#8fd0e6','#c9b8ff'],m:1}
};
/* خلفية الصفحة: ماء ملوّن يجري (تشويه مجال بالضجيج)، يتموّج تحت إصبعك ويجري مع التمرير، وحبيبات خفيفة */
const ZSH_FS2=`precision mediump float;
uniform vec2 R;uniform float T;uniform vec3 C1,C2,C3;uniform float A,L;uniform vec3 P;uniform vec4 W[4];uniform float SC;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*n(p);p=p*2.03+vec2(1.7,9.2);a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;vec2 p=vec2(uv.x*asp,uv.y);float t=T*.05;
  vec2 d=vec2(0.);
  for(int i=0;i<4;i++){vec2 q=p-vec2(W[i].x*asp,W[i].y);float r=length(q)+1e-4,age=W[i].z;
    float ring=exp(-pow((r-age*.5)*11.,2.))*exp(-age*1.4)*W[i].w;d+=q/r*ring*.06*sin(r*40.-age*12.);}
  vec2 pq=p-vec2(P.x*asp,P.y);d-=pq*P.z*.22*exp(-dot(pq,pq)*5.);
  p+=d;p.y+=SC;
  vec2 q1=vec2(fbm(p*1.2+vec2(t,-t*.7)),fbm(p*1.2+vec2(5.2-t*.8,1.3+t)));
  vec2 r1=vec2(fbm(p*1.5+2.2*q1+vec2(1.7,9.2)+t*1.2),fbm(p*1.5+2.2*q1+vec2(8.3,2.8)-t));
  float f=fbm(p*1.3+2.6*r1);
  vec3 col=mix(C1,C2,smoothstep(.25,.8,f));col=mix(col,C3,smoothstep(.5,1.05,length(r1)*.95));
  float cau=pow(1.-abs(sin((f*1.6+r1.x)*11.)),10.);col+=cau*.22*mix(C2,vec3(1.),.5);
  float e=.28+.72*max(smoothstep(.5,1.,uv.y),smoothstep(.5,0.,uv.y)*.85);
  float pg=exp(-dot(pq,pq)*9.)*P.z;
  vec3 o=col*(e*(.55+.45*f)+pg*.5);
  o+=(h(gl_FragCoord.xy+fract(T*.37)*91.)-.5)*.05;
  o=max(o,0.);float a=clamp(max(o.r,max(o.g,o.b)),0.,1.)*A;
  vec3 c2=mix(o,mix(o,vec3(1.),.35),L);gl_FragColor=vec4(c2*A,a);}`;
/* ===== هاف‌تون: كل قسم إله شكل نقطة وزاوية وحبر (٤ درجات)، والمجال يتحرك مثل الماء ويتفاعل مع الإصبع =====
   الأشكال: 0 نقطة · 1 خطوط · 2 مربعات · 3 زائد · 4 حلقات · 5 ديذر بايَر · 6 معيّن · 7 تهشير مائل · 8 مثلثات */
const ZHT={
  today:{s:5,a:0,c:6,k:['#E6F7FF','#8FD3FF','#3B6BE0','#1E2A5A']},
  gym:{s:0,a:45,c:6,k:['#F8C9AE','#F07A4A','#FD370A','#3A0E05']},
  food:{s:8,a:0,c:9,k:['#F8C9AE','#F07A4A','#C2410C','#3A0E05']},
  life:{s:2,a:15,c:7,k:['#C9CBF2','#7B7FE0','#3A3DB8','#12133D']},
  notes:{s:3,a:0,c:8,k:['#E2DFD8','#9A9A9A','#3D3D3D','#111111']},
  stats:{s:6,a:0,c:8,k:['#FFD38A','#F59E3B','#C2410C','#3B1305']},
  fatla:{s:4,a:30,c:8,k:['#ECE7DE','#B8B2A6','#6E685E','#2A2722']},
  mushaf:{s:1,a:0,c:7,k:['#EFE3CF','#C9A97E','#8A6A45','#3B2A1A']},hisn:{s:1,a:0,c:7,k:['#EFE3CF','#C9A97E','#8A6A45','#3B2A1A']},
  more:{s:7,a:45,c:7,k:['#DCC8EE','#A985D6','#6A43A8','#24123F']}};
const ZSH_FS3=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R;uniform float T;uniform vec3 K0,K1,K2,K3;uniform float A;uniform vec3 P;uniform vec4 W[4];uniform float SC;uniform vec3 HS;uniform vec2 AG,CL;uniform float PX;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<3;i++){v+=a*n(p);p=p*2.07+vec2(1.7,9.2);a*=.5;}return v;}
float B2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);}
float B4(vec2 a){return B2(.5*a)*.25+B2(a);}
float tri(vec2 p,float r){const float k=1.7320508;p.x=abs(p.x)-r;p.y=p.y+r/k;if(p.x+k*p.y>0.)p=vec2(p.x-k*p.y,-k*p.x-p.y)/2.;p.x-=clamp(p.x,-2.*r,0.);return -length(p)*sign(p.y);}
float field(vec2 uv){float asp=R.x/R.y;vec2 p=vec2(uv.x*asp,uv.y);float t=T*.022;
  /* بلا تموّج ولا تشويه: انجراف بطيء ناعم، والتمرير يحرّكه شوي، والإصبع يكبّر النقاط تحته بلطف */
  vec2 pq=p-vec2(P.x*asp,P.y);p.y+=SC*.6;
  vec2 q=vec2(fbm(p*.9+vec2(t,-t*.6)),fbm(p*.9+vec2(5.2-t*.7,1.3+t*.8)));
  float f=fbm(p*1.05+1.6*q+vec2(t*.3,0.));
  float v=smoothstep(.32,.74,f);
  vec2 cu=(uv-.5)*2.;float e=.18+.82*smoothstep(.5,1.25,length(cu*vec2(min(1.,asp),min(1.,1./asp)*1.1)));
  v*=e;v+=exp(-dot(pq,pq)*10.)*P.z*.28;return clamp(v,0.,1.);}
float shp(float s,vec2 l,float t,vec2 id){float r=sqrt(t);
  if(s<.5)return length(l)-r*.6;
  if(s<1.5)return abs(l.y)-t*.5;
  if(s<2.5)return max(abs(l.x),abs(l.y))-r*.5;
  if(s<3.5)return min(max(abs(l.x)-.45*r,abs(l.y)-.13*r),max(abs(l.y)-.45*r,abs(l.x)-.13*r));
  if(s<4.5)return abs(length(l)-(.1+.27*r))-(.025+.11*t);
  if(s<5.5)return t>B4(id)+.02?max(abs(l.x),abs(l.y))-.38:1.;
  if(s<6.5)return abs(l.x)+abs(l.y)-r*.72;
  if(s<7.5)return abs(l.y)-t*.46;
  return tri(vec2(l.x,l.y+.06),r*.4);}
vec3 ramp(float t){t=clamp(t,0.,1.)*3.;return t<1.?mix(K0,K1,t):t<2.?mix(K1,K2,t-1.):mix(K2,K3,t-2.);}
vec4 layer(float s,float ang,float cell,vec2 fc){float a=radians(ang);mat2 m=mat2(cos(a),-sin(a),sin(a),cos(a));vec2 g=m*fc/cell,id=floor(g),l=fract(g)-.5;
  vec2 c=((id+.5)*cell)*m;float t=field(c*PX/R);float d=shp(s,l,t,id);float cov=clamp(.5-d*cell*PX,0.,1.)*smoothstep(.015,.09,t);return vec4(ramp(t),cov);}
void main(){vec2 fc=gl_FragCoord.xy/PX;vec4 o=vec4(0.);
  if(HS.z<.999)o+=layer(HS.x,AG.x,CL.x,fc)*vec4(1.,1.,1.,1.-HS.z);
  if(HS.z>.001){vec4 b=layer(HS.y,AG.y,CL.y,fc);o=vec4(HS.z<.999?mix(o.rgb,b.rgb,HS.z):b.rgb,o.a+b.a*HS.z);}
  float a=clamp(o.a,0.,1.)*A;gl_FragColor=vec4(o.rgb*a,a);}`;
/* حالة التفاعل: مكان الإصبع، تموّجات اللمس، وسرعة التمرير */
const ZW={x:.5,y:.5,tx:.5,ty:.5,s:0,ts:0,rip:[],sc:0,scv:0,lastY:scrollY};
addEventListener('pointermove',e=>{ZW.tx=e.clientX/innerWidth;ZW.ty=1-e.clientY/innerHeight;ZW.ts=e.pointerType==='mouse'?.55:1},{passive:true});
addEventListener('pointerdown',e=>{ZW.tx=ZW.x=e.clientX/innerWidth;ZW.ty=ZW.y=1-e.clientY/innerHeight;ZW.ts=1;ZW.rip.push({x:ZW.x,y:ZW.y,t0:performance.now()});if(ZW.rip.length>4)ZW.rip.shift()},{passive:true});
addEventListener('pointerup',()=>{ZW.ts=0},{passive:true});addEventListener('pointercancel',()=>{ZW.ts=0},{passive:true});
document.addEventListener('scroll',e=>{const y=(e.target&&e.target.scrollTop!=null&&e.target!==document)?e.target.scrollTop:scrollY;ZW.scv+=(y-ZW.lastY)/innerHeight;ZW.lastY=y},{passive:true,capture:true});

const ZSH_FS=`precision mediump float;
uniform vec2 R;uniform float T;uniform vec3 C1,C2,C3;uniform float A,M,L;uniform vec2 E;uniform float K;
float ring(vec2 p,vec2 c,float k,float t,float off){float d=length(p-c);float w=sin(d*k-t+off);return pow(max(w,0.),7.)*smoothstep(1.25,.25,d);}
float ribbon(vec2 p,float y0,float dir,float t,float off){
  float y=y0+dir*(.045*sin(p.x*2.6+t*.55+off)+.03*sin(p.x*6.3-t*.4+off*1.7)+.02*sin(p.x*11.-t*.9));
  float f=(p.y-y)*dir;return exp(-f*f*900.)+.55*exp(-pow(f-.035,2.)*1400.)+.35*exp(-pow(f-.075,2.)*1900.);}
vec3 edge(vec2 uv,float asp,float top,float t){
  vec2 p=vec2(uv.x*asp,uv.y);float e=top>.5?1.-uv.y:uv.y;float fade=exp(-e*e*K)*1.15;
  float cx=asp*(.5+.18*sin(t*.07+top*2.));vec2 c=vec2(cx,top>.5?1.18:-.18);
  float dir=top>.5?-1.:1.;float y0=top>.5?.93:.07;
  vec3 rg=vec3(ring(p,c,24.,t*1.1,0.),ring(p,c,24.,t*1.1,.55),ring(p,c,24.,t*1.1,1.1));
  vec3 rb=vec3(ribbon(p,y0,dir,t,0.),ribbon(p,y0+.012*dir,dir,t,.4),ribbon(p,y0+.024*dir,dir,t,.8));
  vec3 k=mix(rg,rb,M);return (C1*k.r+C2*k.g+C3*k.b)*fade;}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;float t=T;
  vec3 col=E.x*edge(uv,asp,1.,t)+E.y*edge(uv,asp,0.,t+7.);
  col+=E.x*.10*(C1+C3)*exp(-pow(1.-uv.y,2.)*K*2.3)+E.y*.08*(C2+C3)*exp(-uv.y*uv.y*K*2.3);
  col=1.-exp(-col*1.25);float a=clamp(max(col.r,max(col.g,col.b)),0.,1.)*A;
  vec3 c2=mix(col,col*vec3(.92,.82,.7),L);gl_FragColor=vec4(c2*A,a);}`;
const ZSH_VS='attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}';
const zshHex=h=>{const n=parseInt(h.slice(1),16);return[(n>>16&255)/255,(n>>8&255)/255,(n&255)/255]};
function zshOff(){const r=document.documentElement;return r.classList.contains('fx-off')||r.classList.contains('fx-lite')||matchMedia('(prefers-reduced-motion: reduce)').matches}
/* سطح رسم واحد: كانفس + برنامج الشيدر */
function zshSurface(cv,o){const gl=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false,depth:false,stencil:false,powerPreference:'low-power'});if(!gl)return null;
  const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
  const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,ZSH_VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,(o&&o.fs)||ZSH_FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return null;gl.useProgram(pr);
  const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const lp=gl.getAttribLocation(pr,'p');gl.enableVertexAttribArray(lp);gl.vertexAttribPointer(lp,2,gl.FLOAT,false,0,0);
  const U={};for(const k of['R','T','C1','C2','C3','A','M','L','E','K','P','W','SC','K0','K1','K2','K3','HS','AG','CL','PX'])U[k]=gl.getUniformLocation(pr,k);
  const S={cv,gl,U,o:Object.assign({scale:.42,e:[1,.85],k:26,a:1,pal:null},o||{}),cur:null,tgt:null,t0:performance.now()+Math.random()*9e3};
  cv.addEventListener('webglcontextlost',e=>{e.preventDefault();S.lost=1});return S}
function zshSize(S){const r=S.cv.getBoundingClientRect(),w=Math.max(2,Math.round(r.width*S.o.scale)),h=Math.max(2,Math.round(r.height*S.o.scale));if(S.cv.width!==w||S.cv.height!==h){S.cv.width=w;S.cv.height=h;S.gl.viewport(0,0,w,h)}}
function zshPalOf(S,now){let v='today';try{v=S.o.pal||curView()}catch(_){}const P=ZSH_PAL[v]||ZSH_PAL.more,dark=document.documentElement.classList.contains('dark');
  S.tgt={c:P.c.map(zshHex),m:S.o.m!=null?S.o.m:P.m,a:(S.o.water?(dark?.5:.32):(dark?.62:.34))*S.o.a,l:dark?0:1};if(S.o.ht){const H=ZHT[v]||ZHT.more,ks=H.k.map(zshHex);S.tgt.k=dark?ks.slice().reverse():ks;S.tgt.a=dark?.7:.5;
    if(!S.hs)S.hs={a:H,b:H,m:1};else if(S.hs.b!==H){S.hs={a:S.hs.m>.5?S.hs.b:S.hs.a,b:H,m:0}}}
  if(now||!S.cur)S.cur=JSON.parse(JSON.stringify(S.tgt))}
function zshDraw(S,ts){if(S.lost)return;const c=S.cur,g=S.tgt,k=.06;for(let i=0;i<3;i++)for(let j=0;j<3;j++)c.c[i][j]+=(g.c[i][j]-c.c[i][j])*k;c.m+=(g.m-c.m)*k;c.a+=(g.a-c.a)*k;c.l+=(g.l-c.l)*k;
  const{gl,U}=S;gl.uniform2f(U.R,S.cv.width,S.cv.height);gl.uniform1f(U.T,(ts-S.t0)/1000);gl.uniform3fv(U.C1,c.c[0]);gl.uniform3fv(U.C2,c.c[1]);gl.uniform3fv(U.C3,c.c[2]);
  gl.uniform1f(U.A,c.a);gl.uniform1f(U.M,c.m);gl.uniform1f(U.L,c.l);gl.uniform2f(U.E,S.o.e[0],S.o.e[1]);if(S.o.water){const now=performance.now();ZW.x+=(ZW.tx-ZW.x)*.08;ZW.y+=(ZW.ty-ZW.y)*.08;ZW.s+=(ZW.ts-ZW.s)*.05;ZW.sc+=ZW.scv*.35;ZW.scv*=.9;
    const w=new Float32Array(16);ZW.rip.forEach((r,i)=>{const age=(now-r.t0)/1000;w.set([r.x,r.y,age,age<3?1:0],i*4)});gl.uniform3f(U.P,ZW.x,ZW.y,ZW.s);gl.uniform4fv(U.W,w);gl.uniform1f(U.SC,ZW.sc)}
  if(S.o.ht){if(!c.k)c.k=JSON.parse(JSON.stringify(g.k));for(let i=0;i<4;i++){for(let j=0;j<3;j++)c.k[i][j]+=(g.k[i][j]-c.k[i][j])*k;gl.uniform3fv(U['K'+i],c.k[i])}
    const hs=S.hs;hs.m=Math.min(1,hs.m+.045);gl.uniform3f(U.HS,hs.a.s,hs.b.s,hs.m);gl.uniform2f(U.AG,hs.a.a,hs.b.a);gl.uniform2f(U.CL,hs.a.c,hs.b.c);gl.uniform1f(U.PX,S.cv.width/Math.max(1,S.cv.getBoundingClientRect().width))}
  gl.uniform1f(U.K,S.o.k);gl.drawArrays(gl.TRIANGLES,0,3)}
/* كل الأسطح بحلقة وحدة */
const ZSHS=new Set();let ZSH=null,zshRaf=0,zshLast=0,zshFps=30,zshSlow=0;
function zshLoop(ts){if(zwRest()){zshRaf=-1;zwFrame(()=>{if(zshRaf!==-1)return;zshLast=0;zshRaf=ZSHS.size?requestAnimationFrame(zshLoop):0});return}zshRaf=requestAnimationFrame(zshLoop);if(ts-zshLast<1000/zshFps-1)return;const dt=ts-(zshLast||ts);zshLast=ts;
  if(dt>60)zshSlow++;else if(zshSlow>0)zshSlow-=.25;if(zshSlow>40&&zshFps>20){zshFps=20;zshSlow=0;for(const S of ZSHS){S.o.scale*=.75;zshSize(S)}}
  for(const S of ZSHS){if(!S.cv.isConnected){zshDrop(S);continue}if(!S.cv.offsetParent&&S!==ZSH)continue;zshDraw(S,ts)}}
function zshAdd(cv,o){if(zshOff())return null;try{const S=zshSurface(cv,o);if(!S)return null;ZSHS.add(S);zshSize(S);zshPalOf(S,true);if(!zshRaf)zshRaf=requestAnimationFrame(zshLoop);return S}catch(_){return null}}
function zshDrop(S){ZSHS.delete(S);try{S.gl.getExtension('WEBGL_lose_context')?.loseContext()}catch(_){}if(!ZSHS.size){cancelAnimationFrame(zshRaf);zshRaf=0}}
/* خلفية الصفحة */
function zshInit(){if(ZSH||zshOff())return;const cv=document.createElement('canvas');cv.id='zsh';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
  ZSH=zshAdd(cv,{scale:Math.min(1.25,devicePixelRatio||1),water:1,ht:1,fs:ZSH_FS3});if(ZSH)document.documentElement.classList.add('zsh-on');else cv.remove()}
function zshKill(){for(const S of [...ZSHS])zshDrop(S);if(ZSH){ZSH.cv.remove();ZSH=null}const de=document.documentElement;if(de.classList.contains('zsh-on'))de.classList.remove('zsh-on');document.querySelectorAll('.zshx').forEach(e=>e.remove())}
addEventListener('resize',()=>{clearTimeout(zshInit._t);zshInit._t=setTimeout(()=>{for(const S of ZSHS)zshSize(S)},150)});
{const g0=go;go=function(...a){const r=g0.apply(this,a);try{for(const S of ZSHS)zshPalOf(S)}catch(_){}return r}}
new MutationObserver(()=>{if(zshOff())zshKill();else{zshInit();for(const S of ZSHS)zshPalOf(S)}}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
setTimeout(zshInit,500);

/* فراغ أسفل الأوراق القصيرة: ضوء يطلع من تحت متل الفيديو، بدل ما يضل فاضي */
function zshSheetFill(){const B=$('#shB');if(!B)return;let h=B.querySelector(':scope>.zshx');
  if(!SH||zshOff()||SH==='prayers'){if(h)h.remove();return}
  const box=B.closest('.glass')||B.parentElement;if(!box)return;if(h)h.style.height='0px';
  const br=box.getBoundingClientRect(),last=[...B.children].filter(x=>x!==h&&x.offsetHeight).pop();const bottom=last?last.getBoundingClientRect().bottom:br.top;
  const free=Math.round(br.top+box.clientHeight-bottom-8);if(free<150){if(h)h.remove();return}
  if(!h){h=document.createElement('div');h.className='zshx';h.setAttribute('aria-hidden','true');h.innerHTML='<canvas></canvas>';B.appendChild(h);h.style.height=free+'px';
    h._s=zshAdd(h.firstChild,{scale:.4,e:[0,1],k:9,a:1.15,m:null});if(!h._s){h.remove();return}}
  h.style.height=free+'px';zshSize(h._s)}
{const ds=drawSheet;drawSheet=function(...a){const r=ds.apply(this,a);requestAnimationFrame(()=>{try{zshSheetFill()}catch(_){}});setTimeout(()=>{try{zshSheetFill()}catch(_){}},420);return r}}

/* ضغطة الشريط: إحساس فوري من أول لمسة */
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.tabbar>button[data-tab],.view.on>:is(.subnav,.gpanes,.hpanes)>button');if(!b)return;b.classList.add('zpress');
  const up=()=>{setTimeout(()=>b.classList.remove('zpress'),90);removeEventListener('pointerup',up,true);removeEventListener('pointercancel',up,true)};addEventListener('pointerup',up,true);addEventListener('pointercancel',up,true)},{passive:true,capture:true});
