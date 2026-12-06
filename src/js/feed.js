const BASM='بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ';
/* ===== «فتلة»: تصفّح مفيد لا ينتهي =====
   القرآن بالترتيب من حيث توقفت، وأذكار حصن المسلم، ومعلومات الموسوعة بمصادرها، ونصائح الدليل والتمارين والتغذية.
   كل المحتوى من مصادر موثّقة داخل التطبيق، والقرآن من مشروع تنزيل (tanzil.net) بنصه دون أي تعديل. */
const FEED={pools:null,Q:null,qLoad:null,n:0,seed:0,ptr:{},saved:null,cat:'all',shown:0,t0:0};
const FEED_SRC_Q='نص القرآن: مشروع تنزيل (tanzil.net) · Creative Commons Attribution 3.0';
const FCATS=[['all','الكل','sparkles'],['quran','القرآن','quran'],['dhikr','أذكار','beads'],['health','صحة ونوم','activity'],['food','تغذية','utensils'],['fit','تمرين','dumbbell'],['mind','عقل وتعلّم','brain'],['life','حياة وعمل','compass'],['mot','تحفيز','flame'],['faith','فتاوى','book'],['med','طب','aid'],['tech','تقنية','code'],['eng','هندسة','zap'],['saved','المحفوظة','heart']];
const WTOP={sleep:'health',mind:'health',aid:'health',food:'food',fit:'fit',brain:'mind',habit:'mind',tech:'mind',sci:'mind',money:'life',work:'life'};
/* أرقام الآيات جوّا الزخرفة ﴿١﴾ بالهندية مثل المصحف؛ أما بالعناوين والنصوص فلاتينية مثل باقي التطبيق */
const arN=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
function fSaved(){if(!FEED.saved)FEED.saved=new Set(ls.get('yawmi:fsave',[]));return FEED.saved}
function fSave(){ls.set('yawmi:fsave',[...fSaved()].slice(-800))}
function rng(seed){let s=seed>>>0||1;return()=>{s^=s<<13;s^=s>>>17;s^=s<<5;return(s>>>0)/4294967296}}
const _shc={};function shuffled(a,seed,key){const ck=key+'|'+seed;if(_shc[ck])return _shc[ck];const r=rng(seed),b=a.slice();for(let i=b.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[b[i],b[j]]=[b[j],b[i]]}return _shc[ck]=b}
function feedPools(){if(FEED.pools)return FEED.pools;const P={dhikr:[],health:[],food:[],fit:[],mind:[],life:[],mot:[],faith:[],med:[],tech:[],eng:[]};
  try{[['med','طب','aid'],['tech','تقنية','code'],['eng','هندسة','zap']].forEach(([k,lab,ic])=>FX[k].forEach((x,i)=>P[k].push({id:'x'+k[0]+i,k,lab,ic,t:x[0],b:x[1],s:x[2]})))}catch(e){}
  try{if(BZ)BZ.forEach(x=>{const a=x.a.length>700?(()=>{const c=x.a.slice(0,700),m=Math.max(c.lastIndexOf('.'),c.lastIndexOf('。'),c.lastIndexOf('؛'),c.lastIndexOf('\n'));const cut=m>250?c.slice(0,m+1):c.replace(/\s\S*$/,'')+'…';return cut.replace(/[:：]\s*$/,'')+'\n(مختصر، الفتوى كاملة بالرابط)'})():x.a;P.faith.push({id:'bz'+x.id,k:'fatwa',lab:'فتوى ابن باز',ic:'book',t:x.t,b:'س: '+x.q+'\n\nج: '+a,s:'موقع سماحة الشيخ ابن باز',url:x.u})})}catch(e){}
  try{HISN.forEach(c=>(c[2]||[]).forEach((d,i)=>{const b=String(d[0]||'').trim();if(b.length>8)P.dhikr.push({id:'h'+c[0]+'.'+i,k:'dhikr',lab:'ذكر',ic:'beads',t:c[1],b,n:d[1]>1&&!/^\s*(و?قال|عن|كان)\b|من قال/.test(b)?d[1]:0,s:'حصن المسلم',go:'hisn'})}))}catch(e){}
  try{WIKI.forEach((w,wi)=>{const cat=(WCAT[w[0]]||[])[1]||'معلومة',tp=WTOP[w[0]]||'mind';w[3].split('\n').map(x=>x.replace(/^[-•]\s*/,'').trim()).filter(x=>x.length>40&&!/^(ثم|و|أو|لكن|لذلك|فـ|ف)\s/.test(x)&&!/:$/.test(x)).forEach((l,li)=>P[tp].push({id:'w'+wi+'.'+li,k:'fact',lab:cat,ic:'bulb',t:w[1],b:l,s:w[2],go:'wiki'}))})}catch(e){}
  try{document.querySelectorAll('#v-guide details').forEach((d,di)=>{const sm=d.querySelector('summary'),t=sm?sm.textContent.replace(/^[\d٠-٩]+\.\s*/,'').trim():'';d.querySelectorAll('li').forEach((li,i)=>{const b=li.textContent.trim().replace(/\s+/g,' ');if(b.length>30)P.life.push({id:'g'+di+'.'+i,k:'tip',lab:'دليل الحياة',ic:'compass',t,b,go:'guide'})})})}catch(e){}
  try{Object.values(EXL).forEach(e=>{(e.tips||[]).forEach((x,i)=>P.fit.push({id:'x'+e.id+'.'+i,k:'ex',lab:'تمرين',ic:'dumbbell',t:e.ar,b:x}));if(e.err)P.fit.push({id:'x'+e.id+'.e',k:'ex',lab:'خطأ شائع',ic:'dumbbell',t:e.ar,b:e.err})})}catch(e){}
  try{FOOD.forEach((f,i)=>P.food.push({id:'f'+i,k:'food',lab:'تغذية',ic:'utensils',t:f[0],b:`${f[1]}: ${f[2]} سعرة حرارية، و${f[3]} غ بروتين${f[4]!=null?`، و${f[4]} غ كربوهيدرات`:''}${f[5]!=null?`، و${f[5]} غ دهون`:''}.`}))}catch(e){}
  try{[...EDGE_MOT,...HYPE].forEach((m,i)=>P.mot.push({id:'m'+i,k:'mot',lab:'تحفيز',ic:'flame',b:m}))}catch(e){}
  try{if(typeof YEAR!=='undefined')YEAR.forEach((w,i)=>P[w.tp||'life'].push({id:'y'+i,k:'tip',lab:'خطة السنة',ic:'calcheck',t:w.t,b:w.why+' '+w.do,s:w.src}))}catch(e){}
  return FEED.pools=P}
function feedCount(){const P=feedPools();return Object.values(P).reduce((a,x)=>a+x.length,0)+6236}
/* القرآن: يُحمَّل عند الحاجة فقط، ويُعرض بالترتيب من حيث توقفت */
function loadQ(){if(FEED.Q)return Promise.resolve(FEED.Q);if(FEED.qLoad)return FEED.qLoad;
  FEED.qLoad=fetch('data/quran-simple.txt').then(r=>{if(!r.ok)throw 0;return r.text()}).then(t=>{const Q=[];for(const l of t.split('\n')){const m=/^(\d+)\|(\d+)\|(.+)$/.exec(l);if(m){let tx=m[3].trim(),bs=0;const S0=+m[1],A0=+m[2];if(S0!==1&&S0!==9&&A0===1){const w=tx.split(' '),ns=x=>x.replace(/\u0651/g,'');if(ns(w.slice(0,4).join(' '))===ns(BASM)){tx=w.slice(4).join(' ');bs=1}}Q.push([S0,A0,tx,bs])}}FEED.Q=Q;return Q}).catch(()=>{FEED.qLoad=null;return null});return FEED.qLoad}
const qPos=()=>(+ls.get('yawmi:fq',0)||0);
function nextQ(){const Q=FEED.Q;if(!Q)return null;let i=qPos()%Q.length;const s=Q[i][0],a0=Q[i][1];let b=Q[i][2],a1=a0,j=i+1;
  while(j<Q.length&&Q[j][0]===s&&b.length<140&&j-i<4){b+=' ﴿'+arN(Q[j-1][1])+'﴾ '+Q[j][2];a1=Q[j][1];j++}
  ls.set('yawmi:fq',j%Q.length);fDay('q',j-i);return{bas:Q[i][3],id:'q'+i,k:'q',lab:'القرآن الكريم',ic:'quran',t:'سورة '+SURAH[s-1]+' · '+(a1>a0?'الآيات '+a0+'–'+a1:'الآية '+a0),b,end:a1,s:FEED_SRC_Q}}
const FW={quran:3,dhikr:2,health:2,mind:2,fit:1.5,life:1.5,food:1,mot:1,faith:1.5,med:1.5,tech:1.5,eng:1};
const FUSER=(()=>{let v=+ls.get('yawmi:fuser',0);if(!v){v=1+Math.floor(Math.random()*2e9);ls.set('yawmi:fuser',v)}return v})();
const FPTR=ls.get('yawmi:fptr',{})||{};let FN=+ls.get('yawmi:fn',0)||0;const fSaveP=()=>{ls.set('yawmi:fptr',FPTR);ls.set('yawmi:fn',FN)};
function feedNext(){const P=feedPools();
  const pickK=()=>{if(FEED.cat!=='all')return FEED.cat;const r=rng(FUSER+FN*2654435761)();const ks=Object.keys(FW).filter(k=>k==='quran'||(P[k]&&P[k].length));const tot=ks.reduce((a,k)=>a+FW[k],0);let x=r*tot;for(const k of ks){x-=FW[k];if(x<=0)return k}return ks[0]};
  for(let tries=0;tries<6;tries++){const k=pickK();FN++;
    if(k==='quran'){const q=nextQ();if(q)return q;continue}
    const pool=P[k];if(!pool||!pool.length)continue;const p=FPTR[k]=(FPTR[k]||0);FPTR[k]++;
    const round=Math.floor(p/pool.length);return shuffled(pool,FUSER+round*7919+k.length*104729,k+pool.length)[p%pool.length]}
  return null}
/* عدّاد اليوم */
function fDay(k,n){const d=ls.get('yawmi:fday',{});const t=todayKey();if(d.k!==t){d.k=t;d.n=0;d.q=0}if(k==='q')d.q+=n;else d.n+=n;ls.set('yawmi:fday',d)}
const plAr=(n,one,few,many)=>{const f=n.toLocaleString('ar-u-nu-'+NUL());return n===1?one:n===2?(few==='منشورات'?'منشوران':'آيتان'):n%100>=3&&n%100<=10?f+' '+few:f+' '+many};
function fDayTxt(){const d=ls.get('yawmi:fday',{});if(d.k!==todayKey()||!(d.n||d.q))return'ابدأ فتلتك';return'اليوم: '+plAr(d.n||0,'منشور واحد','منشورات','منشوراً')+(d.q?' · '+plAr(d.q,'آية واحدة','آيات','آية'):'')}
function fCard(x){const sv=fSaved().has(x.id);
  return`<article class="fpost k-${x.k}" data-fid="${x.id}"><header>${I(x.ic)}<span>${esc(x.lab)}</span>${x.t?`<small>${esc(x.t)}</small>`:''}</header>
  ${x.bas?`<p class="qbas">${BASM}</p>`:''}<p class="fb${x.k==='q'?' qr':''}">${esc(x.b)}${x.k==='q'?` <span class="qn">﴿${arN(x.end)}﴾</span>`:''}</p>
  ${x.n?`<p class="fn">يُقال ${x.n==1?'مرة واحدة':x.n==2?'مرتين':x.n<=10?x.n+' مرات':x.n+' مرة'}</p>`:''}${x.s?`<cite>${x.k==='q'?`نص القرآن: <a href="https://tanzil.net" target="_blank" rel="noopener">مشروع تنزيل</a>`:esc(x.s).replace(/(^|\s)و(?=[A-Za-z])/g,'$1و ').replace(/([A-Za-z][\w .&()'’\-]*[\w).])/g,(m0,g)=>{let x=g,tail='';while(x.endsWith(')')&&(x.match(/\(/g)||[]).length<(x.match(/\)/g)||[]).length){x=x.slice(0,-1);tail+=')'}return'<bdi>'+x+'</bdi>'+tail})}</cite>`:''}
  <footer><button type="button" class="fbtn${sv?' on':''}" data-fsave aria-label="${sv?'إزالة من المحفوظات':'احفظ'}" aria-pressed="${sv}">${I('heart')}</button><button type="button" class="fbtn" data-fshare aria-label="شارك">${I('share')}</button><button type="button" class="fbtn" data-fcopy aria-label="انسخ">${I('copy')}</button>${x.url?`<a class="fmore" href="${x.url}" target="_blank" rel="noopener">الفتوى كاملة</a>`:x.go?`<button type="button" class="fmore" data-go="${x.go}">المزيد</button>`:''}</footer></article>`}
/* استراحة صحية كل 40 منشوراً: ضد التصفّح المؤذي */
function fBreak(){const m=Math.max(1,Math.round((Date.now()-FEED.t0)/6e4));
  return`<article class="fpost fbreak"><header>${I('clock')}<span>استراحة قصيرة</span></header><p class="fb">صار لك ${m.toLocaleString('ar-u-nu-'+NUL())} دقيقة بالفتلة. قوم اشرب كاسة مي، أو امشِ دقيقتين، أو ارجع لهدفك اليوم. الفتلة باقية.</p><footer><button type="button" class="fmore" data-go="today">ارجع ليومي</button><button type="button" class="fmore" data-fgoon>كمّل</button></footer></article>`}
const FCACHE={};
function feedMore(n){const L=$('#fatlaL');if(!L||FEED.cat==='saved')return;let h='';
  for(let i=0;i<n;i++){const x=feedNext();if(!x)break;FCACHE[x.id]=x;h+=fCard(x);FEED.shown++;if(x.k!=='q')fDay('n',1);if(FEED.shown%40===0&&Date.now()-FEED.t0>15*6e4)h+=fBreak()}fSaveP();
  L.insertAdjacentHTML('beforeend',h);const c=$('#fatlaC');if(c)c.textContent=fDayTxt()}
function findPost(id){const P=feedPools();for(const k in P){const x=P[k].find(p=>p.id===id);if(x)return x}
  if(id[0]==='q'&&FEED.Q){const i=+id.slice(1),q=FEED.Q[i];if(q)return{bas:q[3],id,k:'q',lab:'القرآن الكريم',ic:'quran',t:'سورة '+SURAH[q[0]-1]+' · الآية '+q[1],b:q[2],end:q[1],s:FEED_SRC_Q}}return null}
function qWhere(){const Q=FEED.Q;if(!Q)return'';const i=qPos()%Q.length;return'تتابع من سورة '+SURAH[Q[i][0]-1]+'، الآية '+Q[i][1]}
function renderFatla(){const v=$('#v-fatla');if(!v)return;FEED.t0=FEED.t0||Date.now();
  v.innerHTML=`<div class="fatla"><div class="fhd"><div><h2>فتلة</h2><p>تصفّح مفيد لا ينتهي: القرآن بالترتيب، وأذكار، وعلم موثّق للصحة والحياة. أكثر من ${feedCount().toLocaleString('ar-u-nu-'+NUL())} منشور.</p></div><span class="fcnt" id="fatlaC">${fDayTxt()}</span></div>
  <div class="fcats" role="tablist">${FCATS.map(([k,n,i])=>`<button type="button" role="tab" data-fcat="${k}" class="${FEED.cat===k?'on':''}" aria-selected="${FEED.cat===k}">${I(i)}<span>${n}</span></button>`).join('')}</div>
  ${FEED.cat==='quran'||FEED.cat==='all'?`<p class="fq" id="fatlaQ"><span>${qWhere()}</span><button type="button" class="fmore" data-fqreset>من البداية</button></p>`:''}
  <div id="fatlaL" class="feedl"></div><div id="fatlaS" class="feeds" aria-hidden="true"></div></div>`;
  FEED.shown=0;
  if(FEED.cat==='saved'){const ids=[...fSaved()].reverse(),L=$('#fatlaL');
    const show=()=>{L.innerHTML=ids.map(id=>FCACHE[id]||findPost(id)).filter(Boolean).map(fCard).join('')||'<p class="note fempty">لم تحفظ شيئاً بعد. اضغط على القلب في أي منشور.</p>'};
    if(ids.some(id=>id[0]==='q'))loadQ().then(show);else show();return}
  Promise.all([loadQ(),typeof loadBZ==='function'?loadBZ().then(d=>{if(d&&!feedPools().faith.length)FEED.pools=null}):0]).then(()=>{const q=$('#fatlaQ span');if(q)q.textContent=qWhere();feedMore(12);fObserve()})}
let FIO=null;function fObserve(){const s=$('#fatlaS');if(!s)return;if(FIO)FIO.disconnect();
  FIO=new IntersectionObserver(es=>{if(es.some(e=>e.isIntersecting)&&$('#v-fatla.on'))feedMore(8)},{rootMargin:'900px 0px'});FIO.observe(s)}
/* لمحة في آخر الرئيسية: ثلاثة منشورات اليوم وزر للفتلة */
function renderTeaser(){const host=$('#v-today');if(!host)return;let f=$('#feed');
  if(!f){f=document.createElement('section');f.id='feed';f.className='feed';host.appendChild(f)}
  const P=feedPools(),day=Math.floor(Date.now()/864e5),pick=(k,o)=>P[k]&&P[k].length?shuffled(P[k],day*13+o,k)[0]:null;
  const xs=[pick('dhikr',1),pick('health',2),pick('life',3)].filter(Boolean);xs.forEach(x=>FCACHE[x.id]=x);
  f.innerHTML=`<div class="fhd"><div><h2>فتلة</h2><p>تصفّح مفيد: قرآن، وذكر، وعلم للصحة والحياة.</p></div><button type="button" class="pill pri" data-go="fatla">كمّل الفتلة</button></div><div class="feedl">${xs.map(fCard).join('')}</div>`}
document.addEventListener('click',async e=>{const t=e.target;
  const fc=t.closest('[data-fcat]');if(fc){FEED.cat=fc.dataset.fcat;renderFatla();window.scrollTo({top:0,behavior:'smooth'});return}
  if(t.closest('[data-fqreset]')){ls.set('yawmi:fq',0);renderFatla();toast('رجعنا لأول القرآن');return}
  const gn=t.closest('[data-fgoon]');if(gn){gn.closest('.fbreak').remove();FEED.t0=Date.now();return}
  const card=t.closest('.fpost');if(!card||!card.dataset.fid)return;const id=card.dataset.fid,x=FCACHE[id]||findPost(id);if(!x)return;
  if(t.closest('[data-fsave]')){const S0=fSaved(),b=t.closest('[data-fsave]');if(S0.has(id))S0.delete(id);else S0.add(id);fSave();const on=S0.has(id);b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');toast(on?'حُفظ في المحفوظات':'أزيل من المحفوظات');return}
  const txt=(x.t?x.t+'\n':'')+x.b+(x.s?'\n— '+(x.k==='q'?'القرآن الكريم':x.s):'')+'\n\nمن زوّادة';
  if(t.closest('[data-fshare]')){try{if(navigator.share){await navigator.share({text:txt});return}}catch(_){return}try{await navigator.clipboard.writeText(txt);toast('تم النسخ للمشاركة')}catch(_){}return}
  if(t.closest('[data-fcopy]')){try{await navigator.clipboard.writeText(txt);toast('تم النسخ')}catch(_){toast('تعذّر النسخ')}}});
/* ربط الصفحة بالتنقّل */
{const g0=go;go=function(v){g0(v);if(v==='fatla'&&!$('#fatlaL'))renderFatla()}}
/* لمحة فتلة بآخر الرئيسية انشالت لتبسيط «نظرة» — فتلة إلها تبويب بالرئيسية ومكان بالمزيد */
