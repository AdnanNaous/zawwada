/* ===== «يومي»: الضغط على ويدجت الصلاة بالرئيسية بيفتح عمق اليوم كله =====
   · التاريخ الهجري (أم القرى) والميلادي، وتقدّم السنتين باليوم.
   · الصلاة: العدّ التنازلي الحي، قوس الشمس من الشروق للمغرب، والمواقيت الست مع الضحى ومنتصف الليل والثلث الأخير.
   · عبادات اليوم بأدلتها: الأذكار، الورد، الرواتب، الضحى، الوتر.
   · مناسبة اليوم من «الأحداث الدينية»، وسنن الجمعة والاثنين والخميس والأيام البيض. */
VIEWS.push('yawm');TABOF.yawm='today';DM_SEC.yawm='faith';PGT.yawm='يومي';
const YW_EX=[['duha','صلاة الضحى','«ويجزئ من ذلك ركعتان يركعهما من الضحى»','رواه مسلم'],
  ['witr','الوتر','«اجعلوا آخر صلاتكم بالليل وتراً»','متفق عليه']];
const YW_RW=[['f','قبل الفجر',2],['z1','قبل الظهر',4],['z2','بعد الظهر',2],['m','بعد المغرب',2],['i','بعد العشاء',2]];
function ywS(){if(!S.c.yw||typeof S.c.yw!=='object')S.c.yw={};return S.c.yw}
/* الوقت بسطر، وص/م صغيرة جنبه */
const ywT=m=>{const f=fmt(m),i=f.lastIndexOf(' ');return`<b>${f.slice(0,i)}</b><small>${f.slice(i+1)}</small>`};
/* تقدّم السنة الهجرية: نرجع ليوم 1 محرم (حتى 360 يوم) */
function ywHijriYear(d){let n=0;try{for(;n<360;n++){const h=hijriDM(new Date(+d-n*864e5));if(h.m===1&&h.d===1)break}}catch(_){}return n+1}
/* قوس الشمس: من الشروق للمغرب، والظهر بالقمة */
function ywArc(P,nm){const W=320,H=112,x0=22,x1=W-22,base=92,top=14;
  /* من اليمين لليسار متل اتجاه القراءة: الشروق يمين والمغرب يسار */
  const X=m=>x1-(x1-x0)*Math.min(1,Math.max(0,(m-P.sunrise)/(P.maghrib-P.sunrise)));
  const Y=x=>{const t=(x1-x)/(x1-x0);return base-(base-top)*4*t*(1-t)};
  const day=nm>=P.sunrise&&nm<=P.maghrib,sx=X(nm),sy=Y(sx);
  const pts=[['sunrise','الشروق'],['dhuhr','الظهر'],['asr','العصر'],['maghrib','المغرب']].map(([k,n])=>{const x=X(P[k]);return`<circle cx="${x.toFixed(1)}" cy="${Y(x).toFixed(1)}" r="3.5" class="ywp${nm>=P[k]?' on':''}"/>`}).join('');
  let d=`M${x0} ${base}`;for(let i=1;i<=32;i++){const x=x0+(x1-x0)*i/32;d+=` L${x.toFixed(1)} ${Y(x).toFixed(1)}`}
  let done=`M${x1} ${base}`;if(nm>P.sunrise){const e=Math.max(sx,x0);for(let i=1;i<=32;i++){const x=x1-(x1-e)*i/32;done+=` L${x.toFixed(1)} ${Y(x).toFixed(1)}`}}
  return`<svg class="ywarc" viewBox="0 0 ${W} ${H}" aria-hidden="true"><line x1="6" x2="${W-6}" y1="${base}" y2="${base}" class="ywh"/><path d="${d}" class="ywa"/>${nm>P.sunrise?`<path d="${done}" class="ywd"/>`:''}${pts}
    ${day?`<g class="ywsun" transform="translate(${sx.toFixed(1)} ${sy.toFixed(1)})"><circle r="9"/><circle r="14" class="ywr"/></g>`:`<g class="ywmoon" transform="translate(${nm<P.sunrise?x1:x0} ${base-18})"><path d="M4-8a9 9 0 1 0 6 13A7.5 7.5 0 0 1 4-8z"/></g>`}</svg>`}
function renderYawm(){const v=$('#v-yawm');if(!v)return;if(VK!==todayKey())goDay(todayKey());
  const now=new Date(),P=prayers(now),nm=nowM(),tm=new Date(+now+864e5),Pn=prayers(tm);
  const fajrN=Pn.fajr+1440,night=fajrN-P.maghrib,mid=P.maghrib+night/2,third=fajrN-night/3,duha0=P.sunrise+15,duha1=P.dhuhr-10;
  /* الصلاة الجاية */
  const L=[['fajr',P.fajr],['sunrise',P.sunrise],['dhuhr',P.dhuhr],['asr',P.asr],['maghrib',P.maghrib],['isha',P.isha]];
  let nx=L.find(x=>x[0]!=='sunrise'&&x[1]>nm);const nxName=nx?PN[nx[0]]:'الفجر',nxAt=nx?nx[1]:fajrN;
  /* التواريخ */
  let hd='',hy='',gd='',wd='';try{hd=zwDF('ar-SA-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long'}).format(now);hy=zwDF('en-u-ca-islamic-umalqura-nu-latn',{year:'numeric'}).format(now).replace(/\D/g,'');
    gd=zwDF('ar-u-nu-latn',{day:'numeric',month:'long',year:'numeric'}).format(now);wd=zwDF('ar',{weekday:'long'}).format(now)}catch(_){gd=now.toDateString()}
  const y0=new Date(now.getFullYear(),0,1),yN=new Date(now.getFullYear()+1,0,1),yDays=Math.round((yN-y0)/864e5),yDay=Math.floor((now-y0)/864e5)+1,hDay=ywHijriYear(now);
  /* عبادات اليوم */
  const st=ywS(),dkM=adhkarDone(S,'morning'),dkE=adhkarDone(S,'evening'),pg=S.c.pages||0,goal=(G.ppp||2)*5;
  const prDone=PK.filter(p=>S.done.includes(p)).length,rw=YW_RW.filter(r=>st['r'+r[0]]).reduce((a,r)=>a+r[2],0);
  /* مناسبة اليوم */
  const occ=[];try{for(const e of evToday())occ.push([e.n,e.day>1||EVK(e.k).len>1?'اليوم '+e.day+' من '+EVK(e.k).len:'اليوم',e.k])}catch(_){}
  const wk=now.getDay(),hdm=hijriDM(now);
  if(wk===5)occ.push(['يوم الجمعة','الغسل والتبكير، سورة الكهف، والإكثار من الصلاة على النبي ﷺ','']);
  if(wk===0||wk===3)occ.push([wk===0?'بكرة الاثنين':'بكرة الخميس','يُستحب صيامه، وتُعرض فيه الأعمال · رواه الترمذي بمعناه','']);
  if(hdm.d>=12&&hdm.d<=15)occ.push(['الأيام البيض',hdm.d===12?'تبدأ بكرة: 13 و14 و15':'اليوم '+(hdm.d-12)+' منها','']);
  let up=null;try{up=evCal().out.find(x=>!x.on&&x.nx)}catch(_){}
  v.innerHTML=`<header class="ywhead"><div><small>${esc(wd)}</small><h2>${esc(hd)} <em>${hy} هـ</em></h2><p>${esc(gd)}</p></div></header>
  <div class="ywgrid">
   <section class="ywcard ywpr" aria-label="الصلاة">
    <div class="ywnx"><small>${nx?'باقي على صلاة':'صلاة الفجر بكرة'}</small><b>${nxName}</b><strong id="ywCd" data-at="${nxAt}"></strong><span>الساعة ${fmt(nxAt)}</span></div>
    ${ywArc(P,nm)}
    <ol class="ywlist">${L.map(([k,m])=>{const isP=PK.includes(k),dn=isP&&S.done.includes(k),cur=nx&&nx[0]===k;
      return`<li class="${cur?'nx':''}${m<=nm?' past':''}"><span class="ywn">${k==='sunrise'?'الشروق':PN[k]}</span><span class="ywt">${ywT(m)}</span>${isP?`<button type="button" class="ywck${dn?' on':''}" data-ywp="${k}" aria-pressed="${dn}" aria-label="${dn?'صلّيت':'سجّل'} ${PN[k]}">${I('check')}</button>`:'<i class="ywck0"></i>'}</li>`}).join('')}</ol>
    <div class="ywext"><span><small>الضحى</small><b>${fmt(duha0)} – ${fmt(duha1)}</b></span><span><small>منتصف الليل</small><b>${fmt(mid)}</b></span><span><small>الثلث الأخير</small><b>${fmt(third)}</b></span></div>
    <p class="ywsrc">${esc(typeof locName==='function'?locName():'')} · وقت الضحى بعد ارتفاع الشمس بنحو ربع ساعة إلى قبيل الزوال، ونهاية وقت العشاء المختار نصف الليل (رواه مسلم).</p>
    <button type="button" class="pill" data-sheet="prayers">${I('settings')}<span>إعدادات المواقيت والتنبيهات</span></button>
   </section>
   <div class="ywcol">
    <section class="ywcard ywdt" aria-label="السنة">
     <div class="ywyr"><span><small>السنة الميلادية</small><b>اليوم ${yDay} من ${yDays}</b><i style="--f:${(yDay/yDays).toFixed(3)}"></i><em>باقي ${yDays-yDay} يوم على ${now.getFullYear()+1}</em></span>
      <span><small>السنة الهجرية ${hy}</small><b>اليوم ${hDay} من 354</b><i style="--f:${Math.min(1,hDay/354).toFixed(3)}"></i><em>${hdm.m?HMN[hdm.m-1]+' · الشهر '+hdm.m+' من 12':''}</em></span></div>
    </section>
    ${occ.length||up?`<section class="ywcard ywoc" aria-label="مناسبة اليوم"><h3>${I('moon')} اليوم</h3>${occ.map(([t,s,k])=>`<${k?`button type="button" data-ywev="${k}"`:'div'} class="ywrow"><b>${t}</b><small>${s}</small></${k?'button':'div'}>`).join('')}
      ${up?`<button type="button" class="ywrow ywup" data-ywev="${up.e.k}"><b>${up.e.n}</b><small>${evLeft(up.nx.i)} · ${evHij(up.nx.d)}</small></button>`:''}</section>`:''}
    <section class="ywcard ywib" aria-label="عبادات اليوم"><h3>${I('beads')} عبادات اليوم</h3>
     <div class="ywrow2"><span>الصلوات</span><b>${prDone}/5</b></div>
     <button type="button" class="ywrow2" data-sheet="morning"><span>أذكار الصباح</span><b class="${dkM?'ok':''}">${dkM?I('check'):'افتح'}</b></button>
     <button type="button" class="ywrow2" data-sheet="evening"><span>أذكار المساء</span><b class="${dkE?'ok':''}">${dkE?I('check'):'افتح'}</b></button>
     <button type="button" class="ywrow2" data-open="wird"><span>الورد</span><b class="${pg>=goal?'ok':''}">${pg}/${goal} صفحة</b></button>
     ${YW_EX.map(([k,t,q,s])=>`<button type="button" class="ywrow2" data-ywx="${k}" aria-pressed="${!!st[k]}"><span>${t}<small>${q} · ${s}</small></span><b class="${st[k]?'ok':''}">${st[k]?I('check'):'تمّ؟'}</b></button>`).join('')}
     <div class="ywrw"><div class="ywrwh"><span>السنن الرواتب</span><b>${rw}/12</b></div><small>«من صلّى اثنتي عشرة ركعة في يوم وليلة بُني له بهنّ بيت في الجنة» · رواه مسلم</small>
      <div class="ywchips">${YW_RW.map(([k,t,n])=>`<button type="button" data-ywr="${k}" class="${st['r'+k]?'on':''}" aria-pressed="${!!st['r'+k]}">${t} <em>${n}</em></button>`).join('')}</div></div>
    </section>
   </div>
  </div>`;
  ywTick()}
/* العدّاد الحي: كل ثانية بس والصفحة ظاهرة */
function ywTick(){clearTimeout(ywTick.t);const el=$('#ywCd');if(!el||!$('#v-yawm.on')||document.hidden)return;
  const k=ksa(),at=+el.dataset.at,ns=((k.h<(G.dayStart||0)?1440:0)+k.h*60+k.mi)*60+k.s,left=Math.max(0,at*60-ns),h=Math.floor(left/3600),m=Math.floor(left%3600/60),s=left%60;
  el.textContent=(h?h+':':'')+String(m).padStart(h?2:1,'0')+':'+String(s).padStart(2,'0');
  if(left===0){setTimeout(renderYawm,1500);return}ywTick.t=setTimeout(ywTick,1000-Date.now()%1000+5)}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&$('#v-yawm.on'))renderYawm()});
{const a0=afterGo;afterGo=function(v){a0(v);if(v==='yawm')renderYawm();else clearTimeout(ywTick.t)}}
/* الرئيسية: ويدجت الصلاة بيفتح «يومي»، وإشارة صغيرة إنه بينضغط */
document.addEventListener('click',e=>{const t=e.target;
  const h=t.closest&&t.closest('#v-today .glass.hero');if(h&&!t.closest('button,a,input,[data-p],[data-go],[data-sheet],[data-open]')){go('yawm');return}
  if(!t.closest||!t.closest('#v-yawm'))return;
  const p=t.closest('[data-ywp]');if(p){toggleMain(p.dataset.ywp);renderYawm();return}
  const x=t.closest('[data-ywx]');if(x){const st=ywS();st[x.dataset.ywx]=st[x.dataset.ywx]?0:1;save();renderYawm();return}
  const r=t.closest('[data-ywr]');if(r){const st=ywS(),k='r'+r.dataset.ywr;st[k]=st[k]?0:1;save();renderYawm();return}
  const ev=t.closest('[data-ywev]');if(ev){go('din');setTimeout(()=>{try{dinGo('ev',{k:ev.dataset.ywev})}catch(_){}},60);return}});
{const rt=renderToday;renderToday=function(){rt();try{const h=document.querySelector('#v-today .glass.hero');if(h&&!h.querySelector('.ywhint')){
  h.setAttribute('role','link');h.setAttribute('aria-label','يومي: المواقيت والتاريخ وعبادات اليوم');h.tabIndex=0;
  const nxt=h.querySelector('.nxt');if(nxt)nxt.insertAdjacentHTML('beforeend',`<span class="ywhint">يومك بالتفصيل ${I('chev')}</span>`)}}catch(_){}}}
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('#v-today .glass.hero')){e.preventDefault();go('yawm')}});
