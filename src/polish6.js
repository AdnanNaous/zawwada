/* ===== الإعدادات: بطاقة شخصية فوق، وتحكم سريع بالمظهر والحركة بدون ما تدخل للأقسام ===== */
function setMeCard(){const B=$('#shB'),h=B&&B.querySelector('.sgh');if(!h||h.querySelector('.sgme'))return;const u=UI();
  const nm=(G.name||'').trim(),role=(ROLES.find(r=>r[0]===G.role)||[])[1]||'',city=(()=>{try{return locName()}catch(_){return''}})();
  const thv=u.th==='auto'?'auto':THMAP(u.th),fx=fxLevel();
  h.insertAdjacentHTML('afterbegin',`<button type="button" class="sgme" data-sg="me"><i class="dmlat" aria-hidden="true"></i><span class="sgmt"><b>${esc(nm||'عرّفنا عليك')}</b><small>${esc([role,city].filter(Boolean).join(' · ')||'الاسم، الوضع، الموقع')}</small></span>${svgI('chev')}</button>
   <div class="sgq"><div class="sgqr"><span class="sgqi">${svgI('moon')}</span><div class="seg">${[['dark','داكن'],['light','فاتح'],['auto','تلقائي']].map(o=>`<button type="button" data-th="${o[0]}" class="${thv===o[0]?'on':''}">${o[1]}</button>`).join('')}</div></div>
   <div class="sgqr"><span class="sgqi">${svgI('sparkles')}</span><div class="seg">${[['full','حركة كاملة'],['lite','خفيفة'],['off','بدون']].map(o=>`<button type="button" data-fx="${o[0]}" class="${fx===o[0]?'on':''}">${o[1]}</button>`).join('')}</div></div></div>`)}
{const ds=drawSheet;drawSheet=function(...a){const r=ds.apply(this,a);if(SH==='settings')try{setMeCard()}catch(_){}return r}}

/* ===== شريط مضفور (تشبيك إسلامي): خطّان يتقاطعان فوق وتحت بالتناوب ===== */
let KBN=0;
function knotBand(h){const id='kb'+(++KBN);h=h||22;
  return`<svg class="kband" aria-hidden="true" preserveAspectRatio="none" height="${h}"><defs><pattern id="${id}" width="44" height="22" patternUnits="userSpaceOnUse">
  <g fill="none" stroke-linecap="butt"><path class="kg" d="M-2 16.5C11 16.5 11 5.5 22 5.5C33 5.5 33 16.5 46 16.5"/><path class="kf" d="M-2 16.5C11 16.5 11 5.5 22 5.5C33 5.5 33 16.5 46 16.5"/>
  <path class="kg" d="M-2 5.5C11 5.5 11 16.5 22 16.5C33 16.5 33 5.5 46 5.5"/><path class="kf" d="M-2 5.5C11 5.5 11 16.5 22 16.5C33 16.5 33 5.5 46 5.5"/>
  <path class="kg" d="M22 5.5C33 5.5 33 16.5 46 16.5"/><path class="kf" d="M22 5.5C33 5.5 33 16.5 46 16.5"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#${id})"/></svg>`}

/* ===== بطاقة اليوم: ضوء متحرك خلفها، تميل مع إصبعك، التاريخين بأرقام عربية بخط الرقعة، ومسار الشمس بين الصلوات ===== */
const dcAr=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function dayCardHtml(){const d=new Date(),L='ar-u-nu-latn';const f=(o,cal)=>{try{return new Intl.DateTimeFormat(L+(cal?'-ca-islamic-umalqura':''),o).format(d)}catch(_){return''}};
  const wd=f({weekday:'long'}),gm=f({month:'long'}),gd=f({day:'numeric'}),gy=f({year:'numeric'}),hm=f({month:'long'},1),hd=f({day:'numeric'},1),hy=f({year:'numeric'},1).replace(/[^\d]/g,'');
  return`<div class="dcard" id="dcard"><i class="dmlat" aria-hidden="true"></i><i class="dc-sheen" aria-hidden="true"></i>
    <div class="dc-in">
      <div class="dc-dates"><div class="dc-d h"><b>${dcAr(hd)}</b><span>${esc(hm)}<small>${dcAr(hy)} هـ</small></span></div>
        <b class="dcw">${esc(wd)}</b>
        <div class="dc-d g"><b>${dcAr(gd)}</b><span>${esc(gm)}<small>${dcAr(gy)} م</small></span></div></div>
      <div class="dc-arc" id="dcArc"></div>
      <div class="dcl" id="dcL"></div>
    </div></div>`}
/* مسار الشمس: قوس من الفجر للعشاء، الصلوات نقاط عليه، والشمس تمشي بالوقت الحقيقي */
function dcArc(){const el=$('#dcArc');if(!el)return;const K=[['fajr','الفجر'],['sunrise','الشروق'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب'],['isha','العشاء']];
  const a0=P.fajr-20,a1=P.isha+20,nm=nowM(),W=320,H=150,cx=160,cy=136,rx=140,ry=118;
  const pt=m=>{const f=Math.max(0,Math.min(1,(m-a0)/(a1-a0))),an=Math.PI*(1-f);return[cx+rx*Math.cos(an),cy-ry*Math.sin(an)]};
  const nx=(K.find(([k])=>k!=='sunrise'&&P[k]>nm)||[])[0];const fr=Math.max(0,Math.min(1,(nm-a0)/(a1-a0))),night=nm<a0||nm>a1;
  const len=Math.PI*(3*(rx+ry)-Math.sqrt((3*rx+ry)*(rx+3*ry)))/2;const[sx,sy]=pt(Math.max(a0,Math.min(a1,nm)));
  el.innerHTML=`<svg viewBox="0 0 ${W} ${H+8}" aria-hidden="true"><defs><linearGradient id="dcg" x1="0" x2="1"><stop offset="0" stop-color="#6f8fe6"/><stop offset=".28" stop-color="#9fe0d6"/><stop offset=".5" stop-color="#f4f1ea"/><stop offset=".75" stop-color="#f2a3b4"/><stop offset="1" stop-color="#8a74e8"/></linearGradient>
    <radialGradient id="dcs"><stop offset="0" stop-color="#ffffff"/><stop offset=".3" stop-color="#e9f6f3"/><stop offset="1" stop-color="#bfe7df" stop-opacity="0"/></radialGradient></defs>
    <path d="M${cx-rx} ${cy} A${rx} ${ry} 0 0 1 ${cx+rx} ${cy}" class="dca-bg"/>
    <path d="M${cx+rx} ${cy} A${rx} ${ry} 0 0 0 ${cx-rx} ${cy}" class="dca-run" style="stroke-dasharray:${len.toFixed(1)};stroke-dashoffset:${(len*(1-(night&&nm>a1?1:fr))).toFixed(1)}"/>
    ${K.map(([k,n])=>{const[x,y]=pt(P[k]);const on=k===nx,past=P[k]<=nm;return`<g class="dcp${on?' on':''}${past?' past':''}${k==='sunrise'?' sr':''}" data-dcp="${k}"><circle cx="${(W-x).toFixed(1)}" cy="${y.toFixed(1)}" r="${on?5.5:3.6}"/>${on?`<circle class="dcp-ring" cx="${(W-x).toFixed(1)}" cy="${y.toFixed(1)}" r="9"/>`:''}</g>`}).join('')}
    ${night?'':`<g class="dcsun"><circle cx="${(W-sx).toFixed(1)}" cy="${sy.toFixed(1)}" r="16" fill="url(#dcs)"/><circle cx="${(W-sx).toFixed(1)}" cy="${sy.toFixed(1)}" r="4.5" fill="#ffffff"/></g>`}
    <line x1="10" x2="${W-10}" y1="${cy+.5}" y2="${cy+.5}" class="dca-hz"/></svg>
    <div class="dca-l">${(()=>{const Ls=K.map(([k,n])=>{const[x,y]=pt(P[k]);return{k,n,x:x/W*100,y,lo:y>88}});
      /* اللي قريبين من الأفق بصف واحد تحت الخط، ونبعّدهم عن بعض لجوّا القوس إذا تزاحموا */
      const lo=Ls.filter(L=>L.lo).sort((a,b)=>a.x-b.x),G=17;
      lo.filter(L=>L.x<50).forEach((L,i,A)=>{L.x=Math.max(L.x,7);if(i)L.x=Math.max(L.x,A[i-1].x+G)});
      const lr=lo.filter(L=>L.x>=50).reverse();lr.forEach((L,i,A)=>{L.x=Math.min(L.x,93);if(i)L.x=Math.min(L.x,A[i-1].x-G)});
      return Ls.map(L=>`<span class="${L.k===nx?'on':''}${L.k==='sunrise'?' sr':''}" style="right:${L.x.toFixed(2)}%;top:${((L.lo?cy+6:L.y-31)/(H+8)*100).toFixed(1)}%"><small>${L.n}</small><b>${fmt(P[L.k]).replace(/ [صم]$/,'')}</b></span>`).join('')})()}</div>`}
function dcTick(){const c=$('#dcL');if(!c)return;const K=['fajr','dhuhr','asr','maghrib','isha'],nm=nowM();let nx=K.find(k=>P[k]>nm),s;
  if(!nx){c.innerHTML='<span>انتهت صلوات اليوم</span>';return}s=Math.max(0,(P[nx]-nm)*60-new Date().getSeconds());
  const hh=Math.floor(s/3600),mm=String(Math.floor(s/60)%60).padStart(2,'0'),ss=String(s%60).padStart(2,'0');
  c.innerHTML=`<span>${PN[nx]} بعد</span><b>${hh?hh+':':''}${mm}<i>:${ss}</i></b>`;if(!(s%60))dcArc()}
setInterval(dcTick,1000);
/* الميلان: البطاقة تميل مع الإصبع أو الفأرة، واللمعة تتبعه */
document.addEventListener('pointermove',e=>{const c=e.target.closest&&e.target.closest('#dcard');if(!c||zshOff())return;const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
  c.style.setProperty('--rx',((.5-y)*7).toFixed(2)+'deg');c.style.setProperty('--ry',((x-.5)*9).toFixed(2)+'deg');c.style.setProperty('--mx',(x*100).toFixed(1)+'%');c.style.setProperty('--my',(y*100).toFixed(1)+'%');c.classList.add('tilt')},{passive:true});
document.addEventListener('pointerleave',e=>{},true);
document.addEventListener('pointerout',e=>{const c=e.target.closest&&e.target.closest('#dcard');if(c&&!c.contains(e.relatedTarget)){c.classList.remove('tilt');c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')}},{passive:true});
{const ds=drawSheet;drawSheet=function(...a){const r=ds.apply(this,a);if(SH==='prayers'&&VK===todayKey())try{const B=$('#shB');if(!B.querySelector('.dcard')){B.insertAdjacentHTML('afterbegin',dayCardHtml());dcArc();dcTick()}}catch(_){}return r}}
/* الشريط المضفور تحت بطاقة اليوم المميز (الجمعة، رمضان…) */


/* ===== أيقونات بلا بلاطات: تدرّج ضوء على الخطوط نفسها (فوق فاتح، تحت أغمق) ===== */
(function(){if(document.getElementById('zicg'))return;const d=document.createElementNS('http://www.w3.org/2000/svg','svg');d.id='zicg';d.setAttribute('aria-hidden','true');d.setAttribute('width','0');d.setAttribute('height','0');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';
  d.innerHTML='<defs><linearGradient id="zgB" gradientUnits="userSpaceOnUse" x1="0" y1="1" x2="0" y2="23"><stop offset="0" class="zgb0"/><stop offset=".55" class="zgb1"/><stop offset="1" class="zgb2"/></linearGradient>'+
   '<linearGradient id="zgI" gradientUnits="userSpaceOnUse" x1="0" y1="1" x2="0" y2="23"><stop offset="0" class="zgi0"/><stop offset="1" class="zgi1"/></linearGradient></defs>';document.body.prepend(d)})();

/* الصفوف الأفقية القابلة للتمرير: نعلّمها حتى تاخذ مساحة للظلال وأطراف ناعمة */
function zMarkHs(){for(const e of document.querySelectorAll('.view.on *,#shB *')){if(e.classList.contains('zhs')||e.closest('#qr,.dcard,svg'))continue;const c=getComputedStyle(e);
  if((c.overflowX==='auto'||c.overflowX==='scroll')&&e.scrollHeight<=e.clientHeight+2&&e.scrollWidth>e.clientWidth+4&&e.clientHeight<260&&!e.matches('textarea,pre,table,.tabbar,.subnav,.gpanes,.hpanes'))e.classList.add('zhs')}}
{const g0=go;go=function(...a){const r=g0.apply(this,a);setTimeout(zMarkHs,350);return r}}
{const ds=drawSheet;drawSheet=function(...a){const r=ds.apply(this,a);setTimeout(zMarkHs,120);return r}}
setTimeout(zMarkHs,1200);

document.addEventListener('click',e=>{if(SH&&e.target.closest('#sheet [data-sg],#sheet .sgbk,#sheet [data-tab],#sheet .seg>button'))setTimeout(()=>{try{zshSheetFill()}catch(_){}},80)});

/* ===== كل قسم إله لونه من البلاط الدمشقي (يتغير مع التنقل) ===== */
const DM_SEC={today:'today',gym:'health',food:'health',life:'life',notes:'life',stats:'stats',more:'more',guide:'more',links:'more',wiki:'more',fatla:'fatla',mushaf:'faith',hisn:'faith'};
function dmSec(){let v='today';try{v=curView()}catch(_){}document.body.dataset.sec=DM_SEC[v]||'today'}
{const g0=go;go=function(...a){const r=g0.apply(this,a);dmSec();return r}}
dmSec();
