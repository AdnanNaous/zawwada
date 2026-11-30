/* ---------- game: streak, XP, levels, achievements ---------- */
const lit=s=>!!s&&(s.pray+(s.qada||0))>=5&&s.pct>=40;
function sumOf(k){return k===VK&&S?summ(build().it):ALL[k]&&ALL[k].sum}
function streakInfo(){const tk=todayKey();let n=0,gap=0,k=tk,first=null,lastLit=null;const ks=Object.keys(ALL).filter(isDay).sort();const start=ks[0]||tk;
  while(k>=start){const s=sumOf(k);if(lit(s)){n++;gap=0;if(!lastLit)lastLit=k}else{if(k!==tk)gap++;if(gap>=7)break}k=shift(k,-1)}
  let miss=0;k=shift(tk,-1);while(k>=start&&!lit(sumOf(k))&&miss<7){miss++;k=shift(k,-1)}
  return{n,todayLit:lit(sumOf(tk)),miss:lastLit?miss:0,left:7-miss}}
const TIERS=[[0,'#9a8f84','#cfc6bb','منطفية'],[1,'#ffb347','#ff6a1a','شرارة'],[3,'#ff8a1a','#e8401c','نار'],[7,'#ff4d2e','#b3131b','لهب أحمر'],[14,'#ff5fa2','#a020a8','لهب بنفسجي'],[30,'#5ec8ff','#2350e6','لهب أزرق'],[66,'#6ff2c4','#0e9a6e','لهب أخضر · عادة ثابتة'],[100,'#fff6c2','#f2b705','لهب ذهبي · أسطورة']];
const tierOf=n=>{let t=TIERS[0];for(const x of TIERS)if(n>=x[0])t=x;return t};
function flame(n,size){const t=tierOf(n),id='fl'+Math.random().toString(36).slice(2,7);return`<svg class="flame${n?' on':''}" viewBox="0 0 40 52" width="${size}" height="${size*1.3}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${t[2]}"/><stop offset="1" stop-color="${t[1]}"/></linearGradient></defs><path class="f1" d="M20 2C24 12 34 18 34 32a14 14 0 0 1-28 0c0-7 4-11 7-15 1 5 3 8 6 9-2-8 0-16 1-24z" fill="url(#${id})"/><path class="f2" d="M20 24c3 5 7 7 7 13a7 7 0 0 1-14 0c0-4 3-6 4-9 1 2 2 3 3 3 0-3-1-5 0-7z" fill="#fff" opacity=".55"/></svg>`}
function dayXP(s){if(!s)return 0;let x=s.pray*10+(s.qada||0)*4+Math.round(s.pct/2)+Math.round((s.study||0)/6)+(s.pages||0)*2+(s.sets||0)*3+(s.gym?20:0);if(s.rate)x+=10;if(s.steps&&s.steps>=5000)x+=15;return x}
const LVL=['مبتدئ','مستيقظ','ملتزم','مثابر','صاحب همّة','فارس','بطل','قدوة','أسطورة'];
function xpInfo(){let xp=0;for(const k of Object.keys(ALL).filter(isDay))xp+=dayXP(sumOf(k));if(!ALL[VK])xp+=dayXP(sumOf(VK));const lv=Math.floor(Math.sqrt(xp/60))+1,cur=60*(lv-1)**2,nxt=60*lv**2;return{xp,lv,name:LVL[Math.min(LVL.length-1,Math.floor((lv-1)/3))],p:(xp-cur)/(nxt-cur),need:nxt-xp}}
function adhkarDone(d,k){const A=sheetDef(k);const st=d&&d.dk&&d.dk[k];return!!st&&A.l.every((x,i)=>(st[i]||0)>=x[1])}
function achList(){const ks=Object.keys(ALL).filter(isDay).sort(),D=ks.map(k=>ALL[k]),Sm=D.map(d=>d.sum||{}),cnt=f=>Sm.filter(f).length,tot=f=>Sm.reduce((a,s)=>a+(f(s)||0),0),si=streakInfo(),T0=targets(),bestStreak=Math.max(si.n,G.best||0);
  return[
  ['first','أول خطوة','سجّلت أول يوم بزوّادة',ks.length,1],
  ['five','خمسة بوقتها','يوم كامل بالخمس صلوات بوقتها',cnt(s=>s.pray===5),1],
  ['fajr7','صاحب الفجر','الفجر بوقته 7 أيام',D.filter(d=>(d.done||[]).includes('fajr')).length,7],
  ['s3','شرارة','ستريك 3 أيام',bestStreak,3],['s7','أسبوع نار','ستريك 7 أيام',bestStreak,7],['s30','شهر مولّع','ستريك 30 يوم',bestStreak,30],['s66','عادة ثابتة','ستريك 66 يوم، معدل الوقت لتثبت العادة',bestStreak,66],['s100','أسطورة المية','ستريك 100 يوم',bestStreak,100],
  ['gym1','أول حديد','أول تمرين كامل',cnt(s=>s.gym),1],['gym10','حديدي','10 تمارين كاملة',cnt(s=>s.gym),10],['gym40','وحش البيت','40 تمرين، يعني 10 أسابيع',cnt(s=>s.gym),40],
  ['sets200','200 مجموعة','مجموع المجموعات اللي خلصتها',tot(s=>s.sets),200],
  ['quran100','مية صفحة','100 صفحة من وردك',tot(s=>s.pages),100],['khatma','ختمة','604 صفحات، ختمة كاملة',tot(s=>s.pages),604],
  ['morn7','حصن الصباح','أذكار الصباح كاملة 7 مرات',D.filter(d=>adhkarDone(d,'morning')).length,7],['eve7','حصن المساء','أذكار المساء كاملة 7 مرات',D.filter(d=>adhkarDone(d,'evening')).length,7],
  ['study20','مركّز','20 ساعة دراسة',Math.floor(tot(s=>s.study)/60),20],
  ['steps7','ماشي','وصلت هدف الخطوات 7 أيام',ks.filter(k=>{const s=ALL[k].sum;return s&&s.steps&&s.steps>=stepGoal(k)}).length,7],
  ['prot7','بروتين','وصلت هدف البروتين 7 أيام',cnt(s=>T0&&s.prot>=T0.prot),7],
  ['sleep7','نوم ملوكي','نمت 7 ساعات أو أكتر 7 مرات',cnt(s=>s.sleep!=null&&s.sleep>=420),7],
  ['journal7','كاتب','كتبت بدفتر اليوم 7 أيام',D.filter(d=>d.j&&(d.j.win||d.j.miss||d.j.next||d.j.plan)).length,7],
  ['game7','مسيطر','القيمنق ضمن الحد 7 أيام',D.filter(d=>d.c&&d.c.gameA>0&&d.c.gameA<=(d.game??90)).length,7],
  ['jobs30','دوّار شغل','قدّمت على 30 وظيفة',tot(s=>s.job)*3,30],
  ['notes10','عقل منظم','10 ملاحظات',(NOTES.items||[]).length,10]].map(a=>({id:a[0],n:a[1],d:a[2],v:Math.min(a[3]||0,a[4]),max:a[4],ok:(a[3]||0)>=a[4]}))}
const HUES={first:'#8a5a36',five:'#2f8f6b',fajr7:'#d9822b',s3:'#ff6a1a',s7:'#e8401c',s30:'#a020a8',s66:'#0e9a6e',s100:'#f2b705',gym1:'#6b4226',gym10:'#a8432a',gym40:'#3e2618',sets200:'#7a2e1d',quran100:'#2f6b8f',khatma:'#c7a008',morn7:'#e0a040',eve7:'#5a4ab0',study20:'#3b6fd8',steps7:'#4d6b35',prot7:'#b85c3a',sleep7:'#34407a',journal7:'#8a6a4a',game7:'#7b3fa0',jobs30:'#2d7a7a',notes10:'#6a5a4a'};
function medal(a){const h=HUES[a.id]||'#8a5a36';return`<svg viewBox="0 0 48 48" width="48" height="48" aria-hidden="true"><path d="M24 3l17 10v22L24 45 7 35V13z" fill="${a.ok?h:'var(--soft)'}" stroke="${a.ok?'rgba(255,255,255,.5)':'var(--line)'}" stroke-width="1.5"/><path d="M24 13l3 7 7 3-7 3-3 7-3-7-7-3 7-3z" fill="${a.ok?'#fff7e6':'var(--mut)'}" opacity="${a.ok?1:.4}"/></svg>`}
let celebrating=false;
function checkUnlocks(){if(!G.ach)G.ach={};const si=streakInfo();if(si.n>(G.best||0)){G.best=si.n}const xi=xpInfo();const news=achList().filter(a=>a.ok&&!G.ach[a.id]);let lvUp=G.lv&&xi.lv>G.lv;
  if(!news.length&&!lvUp){if(G.lv!==xi.lv){G.lv=xi.lv;saveG()}return}
  for(const a of news)G.ach[a.id]=Date.now();G.lv=xi.lv;saveG();
  if(news.length)celebrate('إنجاز جديد: '+news.map(a=>a.n).join('، '),news[0]);else celebrate('وصلت للمستوى '+xi.lv+' · '+xi.name)}
function celebrate(msg,a){const box=$('#cele');box.innerHTML=`<div class="cbox glass">${a?medal(Object.assign({},a,{ok:true})):flame(streakInfo().n,48)}<b>${esc(msg)}</b><span>${a?esc(a.d):'كمّل هيك'}</span></div>`;box.classList.add('on');
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches){const cols=['#f2b705','#e8401c','#6b4226','#2f8f6b','#ff8a1a','#f1e2c6'];let h='';for(let i=0;i<46;i++){h+=`<i style="--x:${(Math.random()*2-1)*48}vw;--y:${-(30+Math.random()*55)}vh;--r:${Math.random()*720-360}deg;--d:${.9+Math.random()*.9}s;background:${cols[i%cols.length]};left:50%;top:60%"></i>`}box.insertAdjacentHTML('beforeend','<div class="conf">'+h+'</div>')}
  try{navigator.vibrate&&navigator.vibrate([30,40,30])}catch(e){}clearTimeout(celebrating);celebrating=setTimeout(()=>box.classList.remove('on'),3200)}
function renderBadge(){const si=streakInfo(),xi=xpInfo(),t=tierOf(si.n);
  $('#fire').innerHTML=`${flame(si.n,26)}<b>${si.n}</b>`;$('#fire').title=t[3];$('#fire').classList.toggle('dim',!si.todayLit);
  $('#lvl').innerHTML=`<small>مستواك</small><b>${xi.lv}</b><i style="width:${Math.round(xi.p*100)}%"></i>`}
function drawGame(){const si=streakInfo(),xi=xpInfo(),t=tierOf(si.n),nx=TIERS.find(x=>x[0]>si.n),A=achList(),ok=A.filter(a=>a.ok).length;
  $('#shT').textContent='النار والإنجازات';
  $('#shB').innerHTML=`<div class="gamehero"><div class="bigfire">${flame(si.n,86)}</div><div><b style="font-size:42px;line-height:1">${si.n}</b><span style="display:block;color:var(--mut)">يوم مولّع · ${t[3]}</span>${nx?`<span class="note" style="display:block">باقي ${nx[0]-si.n} يوم وبتصير النار «${nx[3]}»</span>`:''}</div></div>
  <div class="warn" style="border-color:var(--line);background:var(--soft)">${si.todayLit?'اليوم مولّع ✓ زاد على الستريك.':'اليوم لسا مو مولّع. خلّص الخمس صلوات (بوقتها أو قضاء) و40% من يومك لحتى يزيد الستريك.'}${si.miss?`<br>فاتك ${si.miss} ${si.miss===1?'يوم':'أيام'} ورا بعض. النار ما بتنطفي إلا إذا فاتك أسبوع كامل، يعني باقيلك ${si.left} ${si.left===1?'يوم':'أيام'}. وإذا رجعت عبّيت يوم فاتك، بيرجع ينحسب.`:''}</div>
  <h4 style="margin:14px 0 6px">المستوى ${xi.lv} · ${xi.name}</h4><div class="xpbar"><i style="width:${Math.round(xi.p*100)}%"></i></div><p class="note">${xi.xp} نقطة · باقي ${xi.need} للمستوى الجاي. النقاط من: الصلاة بوقتها (10)، القضاء (4)، الإنجاز، الدراسة، الورد، الحديد، الخطوات، والدفتر.</p>
  <div class="tiersrow">${TIERS.slice(1).map(x=>`<div class="${si.n>=x[0]?'on':''}">${flame(si.n>=x[0]?x[0]:0,22)}<small>${x[0]}</small></div>`).join('')}</div>
  <h4 style="margin:16px 0 8px">الإنجازات ${ok}/${A.length}</h4><div class="achs">${A.map(a=>`<div class="ach${a.ok?' ok':''}">${medal(a)}<b>${esc(a.n)}</b><small>${esc(a.d)}</small>${a.ok?'':`<div class="xpbar sm"><i style="width:${Math.round(a.v/a.max*100)}%"></i></div><small>${a.v}/${a.max}</small>`}</div>`).join('')}</div>`}
