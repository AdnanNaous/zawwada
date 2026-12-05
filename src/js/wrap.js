/* ===== زوّادة «لفّة السنة»: أرضية غامقة واحدة + لون مفتاح لكل قسم + فن حراري على الأطراف + زخرفة شامية =====
   تطبيق خاص فينا مبني على قواعد موثّقة (مش منسوخ): الفن مجال شدّة ناعم ينرسم بدقة منخفضة (الضبابية جزء من الشكل)
   ويمرّ على سلّم ٨ ألوان؛ الوسط فاضي للكلام؛ الحركة بطيئة على ساعتها الخاصة وما بتتفاعل مع اللمس.
   فوقه: شبكة نجمة ثمانية شامية محفورة بس داخل الضوء. وحبيبات أحادية بـ12 إطار بالثانية (CSS). */
const ZRAMP={/* كل سلّم من عيلة لون القسم، ونواته الأسخن لون مكمّل فاتح — بلا أخضر */
  lilac:['#2b234b','#5138c7','#6a82df','#968ef1','#bdb8ff','#e8dbf7','#f3e6c4','#e3c976'],
  coral:['#4f262a','#a03936','#d0574f','#eb7d81','#f4a39a','#ffcf9e','#ffe6c8','#fff4e6'],
  tang:['#3a2210','#7a3d12','#c4621e','#f4a259','#ffc48a','#ffe0b8','#fff1dc','#fffaf2'],
  ice:['#13283a','#1d5a8a','#2f8fd0','#5fbdf0','#8fdcff','#c9efff','#e8dbf7','#ffffff'],
  peri:['#22284a','#3a4fb8','#4891ee','#6a82df','#a1bcf8','#cfdcff','#e8dbf7','#ffffff'],
  gold:['#33240f','#7a4a1c','#b76038','#c9a97e','#e3c976','#efe3cf','#fff3d6','#fffaf0'],
  silver:['#262524','#4a4845','#77736d','#a29d95','#cfcac2','#e6e2da','#f3f0ea','#ffffff']};
/* الأشكال: 0 أقواس · 1 حلقات · 2 بقع · 3 مروحة · 4 نجمة شامية (بوابة) */
/* p = حركة الكمبيوتر: 0 تموّج هادي · 1 نبض قلب · 2 فوانيس طالعة · 3 أشعة صفحات · 4 شرار طالع · 5 هلال ونجوم */
const ZWR={today:{k:0,p:0,g:'lilac'},gym:{k:1,p:1,g:'coral'},food:{k:1,p:1,g:'coral'},life:{k:2,p:2,g:'tang'},notes:{k:3,p:3,g:'tang'},
  stats:{k:0,p:4,g:'ice'},fatla:{k:3,p:3,g:'peri'},mushaf:{k:2,p:5,g:'gold'},hisn:{k:2,p:5,g:'gold'},more:{k:0,p:0,g:'silver'}};
const ZSH_FS4=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 R;uniform float T,A,L,PX,SD;uniform vec3 G[8];uniform vec3 KD;uniform vec3 HT;uniform float HA;
float bd(float d,float w){return exp(-d*d/(w*w));}
float sq(vec2 p,float h){vec2 d=abs(p)-h;return length(max(d,0.))+min(max(d.x,d.y),0.);}
float star(vec2 p,float h){float c=.70710678;return min(sq(p,h),sq(mat2(c,-c,c,c)*p,h));}
float fld(float k,vec2 uv,float asp,float t){vec2 p=vec2(uv.x*asp,uv.y);float I=0.;
  if(k<.5){for(int i=0;i<2;i++){vec2 c=vec2(asp*.5,i==0?1.3:-.3);float d=length(p-c);
      I+=bd(d-.36,.075)*.72;for(int j=0;j<3;j++){float a=fract(t*.035+float(j)/3.);I+=bd(d-.36-a*.3,.045)*(1.-a)*.5;}}}
  else if(k<1.5){vec2 c=vec2(asp*.5,1.32);float R0=.62+.025*sin(t*.25);I+=bd(length(p-c)-R0,.1)+.55*bd(length(p-c)-R0-.13,.05);
    vec2 c2=vec2(asp*.9,-.1);float d2=length(p-c2)*(1.+.05*sin(t*.33));I+=smoothstep(.5,0.,d2);}
  else if(k<2.5){vec2 c1=vec2(asp*.12+.04*sin(t*.2),.98+.03*cos(t*.17)),c2=vec2(asp*.9+.04*cos(t*.19),.04+.03*sin(t*.23));
    vec2 q1=(p-c1)*mat2(.8,.6,-.6,.8)*vec2(1.,1.9),q2=(p-c2)*mat2(.8,.6,-.6,.8)*vec2(1.,1.9);
    I+=exp(-dot(q1,q1)*7.)*(1.+.12*sin(length(q1)*20.-t*.6))+exp(-dot(q2,q2)*7.)*(1.+.12*sin(length(q2)*20.-t*.5));}
  else if(k<3.5){float y=uv.y;float lean=p.x+(y)*.45;float pet=pow(.5+.5*cos(lean*6.2831/.25-t*.25),3.);
    I+=smoothstep(.36,.0,y)*(.35+.75*pet)+smoothstep(.72,1.05,y)*.55*(.4+.6*pow(.5+.5*cos((p.x-(1.-y)*.45)*6.2831/.3+t*.2),3.));}
  else{vec2 q=(p-vec2(asp*.5,.5))/vec2(min(asp,1.)*.5,.5);float s=star(q,.74);
    float ph=atan(q.y,q.x);float w=.82+.18*sin(ph*4.-t*.5);I+=(bd(s,.065)+.5*bd(s-.14,.045)+.25*bd(s-.26,.04))*w*.92;}
  return clamp(I,0.,1.2);}
/* الكمبيوتر: فن مصمم لشريط عمودي ورا القائمة الجانبية (مش فن الجوال مقصوص). p.x = البعد عن حافة الشاشة */
float h1(float n){return fract(sin(n*127.1)*43758.5453);}
float fldP(float k,vec2 p,float t){float I=0.;
  if(k<.5){for(int j=0;j<4;j++){float a=fract(t*.022+float(j)*.25);I+=bd(length(p-vec2(0.,-.05))-a*1.25,.05)*(1.-a)*.75;}
    I+=bd(length(p-vec2(0.,1.08))-.32,.07)*.5;}
  else if(k<1.5){float c=mod(t,2.6);float beat=exp(-c*5.)+.7*exp(-pow(c-.38,2.)*60.);vec2 o=vec2(.02,.5);float d=length((p-o)*vec2(1.,.8));
    I+=smoothstep(.34,0.,d)*(.35+.65*beat);float r=fract(t/2.6);I+=bd(d-.1-r*.55,.045)*(1.-r)*.8;}
  else if(k<2.5){for(int j=0;j<6;j++){float fj=float(j);float y=fract(h1(fj)+t*(.008+.006*h1(fj+3.)));vec2 c=vec2(.05+.2*h1(fj+7.)+.025*sin(t*.4+fj),y*1.3-.15);
      vec2 q=(p-c)*vec2(1.,.7);I+=exp(-dot(q,q)*(260.-120.*h1(fj+1.)))*(.8+.2*sin(t*1.3+fj*2.));}
    I+=smoothstep(.3,0.,p.y)*.35;}
  else if(k<3.5){float ray=pow(.5+.5*cos((p.x*1.6+p.y)*6.2831/.24-t*.22),5.);I+=ray*smoothstep(.36,.02,p.x)*(.55+.45*smoothstep(0.,1.,p.y));}
  else if(k<4.5){for(int j=0;j<9;j++){float fj=float(j);float y=fract(h1(fj*1.7)+t*(.03+.02*h1(fj)));vec2 c=vec2(.03+.22*h1(fj+2.)+.02*sin(t*.9+fj),y*1.2-.1);
      I+=bd(length(p-c),.018+.012*h1(fj+5.))*(1.-y)*1.1;}I+=smoothstep(.25,0.,p.y)*.45;}
  else{vec2 m=p-vec2(.12,.8);float moon=smoothstep(.13,.11,length(m))-smoothstep(.12,.1,length(m-vec2(.05,.03)));I+=max(moon,0.)*.9+bd(length(m)-.13,.05)*.25;
    for(int j=0;j<7;j++){float fj=float(j);vec2 c=vec2(.03+.25*h1(fj+11.),.15+.6*h1(fj+13.));float tw=.5+.5*sin(t*(.6+.5*h1(fj))+fj*3.);I+=bd(star(p-c,.006),.006)*tw*.9;}}
  return clamp(I,0.,1.2);}
/* الهاف‌تون القديم (أشكال كل قسم) — نفس المجال بس مرسوم بنقاط/خطوط */
float B2(vec2 a){a=floor(a);return fract(a.x/2.+a.y*a.y*.75);}
float B4(vec2 a){return B2(.5*a)*.25+B2(a);}
float tri(vec2 p,float r){const float k=1.7320508;p.x=abs(p.x)-r;p.y=p.y+r/k;if(p.x+k*p.y>0.)p=vec2(p.x-k*p.y,-k*p.x-p.y)/2.;p.x-=clamp(p.x,-2.*r,0.);return -length(p)*sign(p.y);}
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
vec3 rmp(float t){t=clamp(t,0.,1.)*7.;vec3 c=mix(G[0],G[1],clamp(t,0.,1.));c=mix(c,G[2],clamp(t-1.,0.,1.));c=mix(c,G[3],clamp(t-2.,0.,1.));
  c=mix(c,G[4],clamp(t-3.,0.,1.));c=mix(c,G[5],clamp(t-4.,0.,1.));c=mix(c,G[6],clamp(t-5.,0.,1.));return mix(c,G[7],clamp(t-6.,0.,1.));}
float hw(vec2 l){return min(abs(star(l,.21)),abs(abs(l.x)+abs(l.y)-.5));}
float fAt(vec2 uv,float asp){float sx=SD>.5?1.-uv.x:uv.x;float I;
  if(asp>1.2){vec2 pp=vec2(sx*asp,uv.y);I=fldP(KD.x,pp,T);if(KD.z>.001)I=mix(I,fldP(KD.y,pp,T),KD.z);
    /* الكمبيوتر: بس ورا الشريط الجانبي، أخفت، وبلا وهج تحت */
    return I*smoothstep(.21,.04,sx)*.78;}
  I=fld(KD.x,uv,asp,T);if(KD.z>.001)I=mix(I,fld(KD.y,uv,asp,T),KD.z);
  /* الجوال: أسفل الشاشة (يلمع من ورا زجاج الشريط) + أعلى خافت */
  float m=smoothstep(.21,.02,uv.y)+smoothstep(.9,1.,uv.y)*.3;return I*mix(.04,1.,clamp(m,0.,1.));}
void main(){vec2 uv=gl_FragCoord.xy/R;float asp=R.x/R.y;
  if(asp>1.2&&(SD>.5?1.-uv.x:uv.x)>.25){gl_FragColor=vec4(0.);return;}
  float I=fAt(uv,asp);
  /* ١) الوهج الملوّن الجديد: خافت ورا */
  float cell=96.*PX;vec2 g=gl_FragCoord.xy/cell;vec2 l=fract(g)-.5;float ln=smoothstep(1.4/cell,0.,hw(l));
  float tt=L>.5?.22+.78*I:I;vec3 col=rmp(tt);col=mix(col,G[7],ln*smoothstep(.25,.9,I)*.45);
  float ga=(L>.5?smoothstep(.16,.5,I)*.72:smoothstep(.02,.18,I))*mix(1.,.5,HA);
  /* ٢) الهاف‌تون القديم فوقه: كل خلية بتاخد شدّة المجال بمركزها وبترسم شكل القسم بحجم الشدّة */
  vec2 fc=gl_FragCoord.xy/PX;float an=radians(HT.y);mat2 M=mat2(cos(an),-sin(an),sin(an),cos(an));
  vec2 hg=M*fc/HT.z,id=floor(hg),hl=fract(hg)-.5;vec2 c=((id+.5)*HT.z)*M;
  float t=clamp(fAt(c*PX/R,asp)*1.1,0.,1.);float d=shp(HT.x,hl,t,id);
  float da=clamp(.5-d*HT.z*PX,0.,1.)*smoothstep(.03,.14,t)*HA*(L>.5?.85:.95);
  vec3 dc=L>.5?rmp(.78-.62*t):rmp(.25+.75*t);
  vec3 o=col*ga*(1.-da)+dc*da;float a=(ga+da*(1.-ga))*A;
  gl_FragColor=vec4(o*A,a);}`;
function zwrCfg(){let v='today';try{v=curView()}catch(_){}return ZWR[v]||ZWR.more}
function zwrDraw(S,ts){if(S.lost)return;const gl=S.gl;if(!S.W){const pr=gl.getParameter(gl.CURRENT_PROGRAM);S.W={G:gl.getUniformLocation(pr,'G'),KD:gl.getUniformLocation(pr,'KD'),L:gl.getUniformLocation(pr,'L'),PX:gl.getUniformLocation(pr,'PX'),R:gl.getUniformLocation(pr,'R'),T:gl.getUniformLocation(pr,'T'),A:gl.getUniformLocation(pr,'A'),SD:gl.getUniformLocation(pr,'SD')}}
  const c0=zwrCfg(),pc=S.cv.width>S.cv.height*1.2,c={g:c0.g,k:pc?c0.p:c0.k},dark=document.documentElement.classList.contains('dark'),tg=ZRAMP[c.g].map(zshHex);
  if(!S.g){S.g=tg.map(x=>x.slice());S.kd={a:c.k,b:c.k,m:0}}
  for(let i=0;i<8;i++)for(let j=0;j<3;j++)S.g[i][j]+=(tg[i][j]-S.g[i][j])*.05;
  const kd=S.kd;if(c.k!==kd.b&&kd.m===0){kd.b=c.k}if(kd.b!==kd.a){kd.m=Math.min(1,kd.m+.03);if(kd.m>=1){kd.a=kd.b;kd.m=0}}
  S.al=(S.al==null?0:S.al)+(((dark?.88:1))-(S.al||0))*.05;
  if(!S.W.HT){const pr=gl.getParameter(gl.CURRENT_PROGRAM);S.W.HT=gl.getUniformLocation(pr,'HT');S.W.HA=gl.getUniformLocation(pr,'HA')}
  {let v='today';try{v=curView()}catch(_){}const h=(typeof ZHT!=='undefined'&&(ZHT[v]||ZHT.more))||{s:0,a:45,c:7};
   /* تبديل الشكل: يخفت الهاف‌تون ثم يرجع بالشكل الجديد */
   if(S.hs==null){S.hs=h;S.ha=0}if(S.hs!==h){S.ha-=.08;if(S.ha<=0){S.hs=h;S.ha=0}}else S.ha=Math.min(1,S.ha+.05);
   gl.uniform3f(S.W.HT,S.hs.s,S.hs.a,S.hs.c);gl.uniform1f(S.W.HA,S.ha)}
  const W=S.W;gl.uniform2f(W.R,S.cv.width,S.cv.height);gl.uniform1f(W.T,(ts-S.t0)/1000);gl.uniform1f(W.A,S.al);gl.uniform1f(W.L,dark?0:1);{if(!S._sbT||ts-S._sbT>1000||ts<S._sbT){const sb=document.getElementById('sbar'),r=sb&&sb.offsetWidth?sb.getBoundingClientRect():null;S._sb=r&&r.left>innerWidth/2?1:0;S._sbT=ts}gl.uniform1f(W.SD,S._sb)}
  gl.uniform1f(W.PX,S.cv.width/Math.max(1,zwSize(S.cv).w));gl.uniform3fv(W.G,new Float32Array(S.g.flat()));gl.uniform3f(W.KD,kd.a,kd.b,kd.m);gl.drawArrays(gl.TRIANGLES,0,3)}
{const d0=zshDraw;zshDraw=function(S,ts){if(S.o&&S.o.wr)return zwrDraw(S,ts);return d0(S,ts)}}
/* الخلفية صارت المجال الحراري بدل الهاف‌تون */
zshInit=function(){if(ZSH||zshOff())return;const cv=document.createElement('canvas');cv.id='zsh';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
  ZSH=zshAdd(cv,{scale:Math.min(1.25,devicePixelRatio||1),wr:1,fs:ZSH_FS4});if(ZSH)document.documentElement.classList.add('zsh-on');else cv.remove()};
/* الحبيبات: طبقة وحدة ثابتة */
function zwrGrain(){if(document.getElementById('zgrain'))return;const g=document.createElement('div');g.id='zgrain';g.setAttribute('aria-hidden','true');const z=document.getElementById('zsh');if(z)z.after(g);else document.body.prepend(g)}
/* لون القسم على <html> كمان (وهج الأطراف والزجاج بيقروه من هون) */
function zwrSec(){const s=document.body.dataset.sec||'today';if(document.documentElement.dataset.sec!==s)document.documentElement.dataset.sec=s}
new MutationObserver(zwrSec).observe(document.body,{attributes:true,attributeFilter:['data-sec']});zwrSec();
/* وهج الأطراف: يشتد لحظة تغيير القسم ثم يهدى */
/* نبضة الأطراف: طبقة خاصة بتتحرك بالشفافية بس (على المركّب)، بلا كلاس على الجذر ولا إعادة حساب للصفحة كلها */
function zwrPulse(){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;let g=document.getElementById('zwglow');
  if(!g){g=document.createElement('i');g.id='zwglow';g.setAttribute('aria-hidden','true');document.body.appendChild(g)}
  try{if(zwrPulse._a)zwrPulse._a.cancel();zwrPulse._a=g.animate([{opacity:0},{opacity:1,offset:.22},{opacity:0}],{duration:1150,easing:'cubic-bezier(.2,.8,.2,1)'})}catch(_){}}
{const g0=go;go=function(...a){const prev=document.body.dataset.sec;const r=g0.apply(this,a);setTimeout(()=>{if(document.body.dataset.sec!==prev)zwrPulse()},30);return r}}
setTimeout(()=>{try{zshInit()}catch(_){}zwrGrain()},250);
