/* ===== الرياضة: أدوات أولاً، ثم تمرين اليوم من برنامجك، ثم البرامج، ثم كل التمارين ===== */
const WDN=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const WDDEF={3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,4],6:[6,0,1,2,3,4]};
function SPST(){G.sp=Object.assign({pid:'zw',wd:null},G.sp||{});return G.sp}
function allProgs(){return SPROGS.concat(G.myProgs||[])}
const progById=id=>allProgs().find(p=>p.id===id);
const exName=id=>{const e=EXDB[id];return e?e.ar:id};
function exVideo(id){const f=EXFIG[id];if(f&&JV[f])return[JV[f][0],JV[f][1]];const e=EXDB[id];return['https://www.youtube.com/@BuffDudes/search?query='+encodeURIComponent(e?e.en:id),'Buff Dudes']}
/* اليوم في البرنامج المثبّت */
function spToday(){const s=SPST(),p=progById(s.pid);if(!p)return null;const wd=s.wd||WDDEF[Math.min(6,Math.max(3,p.days.length))]||[0,2,4],dw=D.getDay(),i=wd.indexOf(dw);
  if(i<0){let k=1;while(k<8&&wd.indexOf((dw+k)%7)<0)k++;const wk2=Math.floor((D-new Date(2024,0,7))/6048e5)+((dw+k)%7<dw?1:0);return{p,rest:true,next:WDN[(dw+k)%7],nextDay:p.days[(wk2*wd.length+wd.indexOf((dw+k)%7))%p.days.length]}}
  const wk=Math.floor((D-new Date(2024,0,7))/6048e5),di=(wk*wd.length+i)%p.days.length;return{p,rest:false,di,day:p.days[di]}}
/* سجل جلسة اليوم */
function SS(){S.sp=Object.assign({ex:{},free:[],t0:null,done:false},S.sp||{});return S.sp}

/* ========== الأدوات: ساعة إيقاف، مؤقّت، جولات، عدّاد ========== */
const TL=Object.assign({tab:'sw',sw:{run:false,t0:0,acc:0,laps:[]},tm:{run:false,end:0,left:90,dur:90},iv:{run:false,work:40,rest:20,rounds:8,t0:0,ph:'work',r:1,done:false},cnt:0},ls.get('yawmi:tools',{}));
const saveTL=()=>ls.set('yawmi:tools',TL);
const mmss=ms=>{ms=Math.max(0,ms);const t=Math.floor(ms/1000),h=Math.floor(t/3600),m=Math.floor(t%3600/60),s=t%60;return(h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s).padStart(2,'0')};
function swNow(){const w=TL.sw;return w.acc+(w.run?Date.now()-w.t0:0)}
function ivState(){const v=TL.iv;if(!v.run)return v;const cyc=(v.work+v.rest)*1000,el=Date.now()-v.t0,r=Math.floor(el/cyc)+1;if(r>v.rounds)return Object.assign({},v,{ph:'end',r:v.rounds,left:0});const inC=el%cyc,ph=inC<v.work*1000?'work':'rest';return Object.assign({},v,{ph,r,left:ph==='work'?v.work*1000-inC:cyc-inC})}
let lastPh='',tmFired=false;
function toolsTick(){const box=$('#spTools');if(!box||!box.isConnected)return;const d=box.querySelector('.tdig');if(!d)return;
  /* بنكتب بس إذا الرقم تغيّر (كل كتابة بتصحّي مراقبين الصفحة) */const put=t=>{if(d.textContent!==t)d.textContent=t};
  if(TL.tab==='sw')put(mmss(swNow()));
  else if(TL.tab==='tm'){const left=TL.tm.run?TL.tm.end-Date.now():TL.tm.left*1000;put(mmss(Math.ceil(Math.max(0,left)/1000)*1000));
    if(TL.tm.run&&left<=0&&!tmFired){tmFired=true;TL.tm.run=false;TL.tm.left=TL.tm.dur;saveTL();try{chime('');navigator.vibrate&&navigator.vibrate([300,100,300])}catch(e){}toast('انتهى الوقت');drawTools()}}
  else if(TL.tab==='iv'){const s=ivState();d.textContent=s.run?mmss(Math.ceil(s.left/1000)*1000):mmss(TL.iv.work*1000);const ph=box.querySelector('.tph');if(ph)ph.textContent=s.run?(s.ph==='end'?'انتهت الجولات':(s.ph==='work'?'تمرين':'راحة')+' · الجولة '+s.r+' من '+s.rounds):'جاهز';
    box.classList.toggle('rest',s.run&&s.ph==='rest');if(s.run&&s.ph!==lastPh){if(lastPh)try{chime(s.ph==='work'?'':'pre');navigator.vibrate&&navigator.vibrate(200)}catch(e){}lastPh=s.ph}if(s.run&&s.ph==='end'){TL.iv.run=false;saveTL();lastPh='';toast('أحسنت، خلصت الجولات');drawTools()}}}
setInterval(toolsTick,200);
function drawTools(){const box=$('#spTools');if(!box)return;const t=TL.tab;
  const tabs=[['sw','توقيت','clock'],['tm','مؤقّت','timer'],['iv','جولات','activity'],['ct','عدّاد','plus']].map(([k,n,i])=>`<button type="button" data-tt="${k}" class="${t===k?'on':''}">${I(i)}<span>${n}</span></button>`).join('');
  let body='';
  if(t==='sw'){const w=TL.sw;body=`<div class="tdig">${mmss(swNow())}</div><div class="tbtns"><button type="button" class="tbig${w.run?' pause':''}" data-tw="${w.run?'pause':'start'}">${w.run?'إيقاف مؤقت':'ابدأ'}</button><button type="button" class="tsec" data-tw="lap" ${w.run?'':'disabled'}>لفّة</button><button type="button" class="tsec" data-tw="reset">تصفير</button></div>${w.laps.length?`<ol class="laps">${w.laps.slice(-5).map((l,i)=>`<li><span>لفّة ${w.laps.length-Math.min(5,w.laps.length)+i+1}</span><b>${mmss(l)}</b></li>`).join('')}</ol>`:''}`}
  else if(t==='tm'){const m=TL.tm;body=`<div class="tdig">${mmss((m.run?Math.max(0,m.end-Date.now()):m.left*1000))}</div><div class="tpre">${[30,45,60,90,120,180,300].map(s=>`<button type="button" data-tp="${s}" class="${m.dur===s?'on':''}">${s<60?s+' ث':s/60+' د'}</button>`).join('')}</div><div class="tbtns"><button type="button" class="tbig${m.run?' pause':''}" data-tm="${m.run?'pause':'start'}">${m.run?'إيقاف مؤقت':'ابدأ'}</button><button type="button" class="tsec" data-tm="+30">+30 ث</button><button type="button" class="tsec" data-tm="reset">تصفير</button></div>`}
  else if(t==='iv'){const v=TL.iv,f=(k,n,step,mn)=>`<label><span>${n}</span><span class="stp"><button type="button" data-iv="${k}" data-d="${-step}">−</button><b>${v[k]}${k==='rounds'?'':' ث'}</b><button type="button" data-iv="${k}" data-d="${step}">+</button></span></label>`;
    body=`<div class="tph">جاهز</div><div class="tdig">${mmss(v.work*1000)}</div>${v.run?'':`<div class="ivset">${f('work','تمرين',5)}${f('rest','راحة',5)}${f('rounds','جولات',1)}</div>`}<div class="tbtns"><button type="button" class="tbig${v.run?' pause':''}" data-ivr="${v.run?'stop':'start'}">${v.run?'أوقف':'ابدأ الجولات'}</button></div>`}
  else{body=`<div class="tdig cnt">${TL.cnt}</div><p class="tnote">عدّاد للمجموعات أو الجولات أو العدّات</p><div class="tbtns"><button type="button" class="tbig" data-ct="1">+1</button><button type="button" class="tsec" data-ct="-1">−1</button><button type="button" class="tsec" data-ct="0">تصفير</button></div>`}
  box.innerHTML=`<div class="ttabs">${tabs}</div><div class="tbody">${body}</div>`;toolsTick()}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest('#spTools'))return;
  const tt=t.closest('[data-tt]');if(tt){TL.tab=tt.dataset.tt;saveTL();drawTools();return}
  const w=t.closest('[data-tw]');if(w){const s=TL.sw,a=w.dataset.tw;if(a==='start'){s.run=true;s.t0=Date.now()}else if(a==='pause'){s.acc=swNow();s.run=false}else if(a==='lap'){s.laps.push(swNow())}else{s.run=false;s.acc=0;s.laps=[]}saveTL();drawTools();return}
  const tp=t.closest('[data-tp]');if(tp){TL.tm.dur=TL.tm.left=+tp.dataset.tp;TL.tm.run=false;saveTL();drawTools();return}
  const tm=t.closest('[data-tm]');if(tm){const m=TL.tm,a=tm.dataset.tm;if(a==='start'){m.end=Date.now()+m.left*1000;m.run=true;tmFired=false}else if(a==='pause'){m.left=Math.ceil(Math.max(0,m.end-Date.now())/1000);m.run=false}else if(a==='+30'){if(m.run)m.end+=30000;else m.left+=30}else{m.run=false;m.left=m.dur}saveTL();drawTools();return}
  const iv=t.closest('[data-iv]');if(iv){const v=TL.iv,k=iv.dataset.iv;v[k]=Math.max(k==='rounds'?1:5,Math.min(k==='rounds'?50:600,v[k]+(+iv.dataset.d)));saveTL();drawTools();return}
  const ir=t.closest('[data-ivr]');if(ir){const v=TL.iv;if(ir.dataset.ivr==='start'){v.run=true;v.t0=Date.now();lastPh=''}else v.run=false;saveTL();drawTools();return}
  const ct=t.closest('[data-ct]');if(ct){const d=+ct.dataset.ct;TL.cnt=d===0?0:Math.max(0,TL.cnt+d);saveTL();try{navigator.vibrate&&navigator.vibrate(10)}catch(_){}drawTools()}});
/* بدء مؤقت الراحة من أي مكان */
function startRest(sec){TL.tab='tm';TL.tm.dur=TL.tm.left=sec;TL.tm.end=Date.now()+sec*1000;TL.tm.run=true;tmFired=false;saveTL();drawTools()}

/* ========== تمرين اليوم من برنامجك ========== */
function drawToday(){const box=$('#spToday');if(!box)return;const s=SPST(),st=spToday(),ss=SS();
  const v=$('#v-gym');if(v)v.classList.toggle('spx',s.pid!=='zw');if(s.pid==='zw'&&renderGym._skip)try{renderGym()}catch(_){}
  if(s.pid==='zw'){box.innerHTML=`<div class="spact"><span>برنامجك: برنامج زوّادة الأساسي</span><button type="button" class="fmore" data-gp2="prog">غيّره</button></div>${freeList()}`;return}
  if(!st){box.innerHTML='';return}
  const pin=`<div class="spact"><span>${I('pushpin')} ${esc(st.p.n)} · ${LVN[st.p.lv]||''}</span><button type="button" class="fmore" data-gp2="prog">غيّره</button></div>`;
  if(st.rest){box.innerHTML=pin+`<div class="sprest">${I('moon')}<div><b>اليوم راحة</b><span>تمرينك الجاي يوم ${st.next}: ${esc(st.nextDay.n)}. امشِ شوي وتمدد.</span></div></div>${freeList()}`;return}
  const rows=st.day.ex.map(([id,sets,reps],k)=>{const e=EXDB[id]||{ar:id,en:''},lg=(ss.ex[id]||[]),dn=lg.filter(x=>x&&x.d).length;
    return`<div class="spx-ex${ss.open===id?' open':''}" data-se="${id}"><button type="button" class="spx-h" data-seo="${id}"><span class="n">${k+1}</span><span class="t"><b>${esc(e.ar)}</b><small>${esc(e.en)} · ${sets} × ${esc(String(reps))}</small></span><span class="c${dn>=sets?' ok':''}">${dn>=sets?I('check'):dn+'/'+sets}</span></button>
    <div class="spx-b">${Array.from({length:sets},(_,i)=>{const x=lg[i]||{};return`<div class="spset"><span>${i+1}</span>${(EXDB[id]||{}).cat==='bw'?'<span class="bwk">وزن الجسم</span>':`<input type="number" inputmode="decimal" placeholder="كغ" value="${x.k??''}" data-sk="${id}:${i}:k" aria-label="الوزن">`}<input type="number" inputmode="numeric" placeholder="${/\d/.test(reps)?String(reps).match(/\d+/)[0]:'عدّات'}" value="${x.r??''}" data-sk="${id}:${i}:r" aria-label="العدّات"><button type="button" class="spck${x.d?' on':''}" data-sd="${id}:${i}" aria-label="أنهيت المجموعة">${I('check')}</button></div>`}).join('')}
    <a class="pill sm" href="${exVideo(id)[0]}" target="_blank" rel="noopener">${I('play')} شرح بالفيديو · ${exVideo(id)[1]}</a></div></div>`}).join('');
  const tot=st.day.ex.reduce((a,x)=>a+x[1],0),dn=st.day.ex.reduce((a,[id,s])=>a+Math.min(s,(ss.ex[id]||[]).filter(x=>x&&x.d).length),0);
  box.innerHTML=pin+`<div class="sptd"><div class="sptd-h"><small>${WDN[D.getDay()]} · ${esc(st.p.n)}</small><h3>${esc(st.day.n)}</h3><span>${st.day.ex.length} تمارين · ${tot} مجموعة</span><div class="xpbar"><i style="width:${tot?dn/tot*100:0}%"></i></div></div>${rows}</div>${freeList()}`}
function freeList(){const ss=SS();if(!ss.free.length)return`<button type="button" class="spfree" data-gp2="lib">${I('plus')} سجّل تمرين حر من المكتبة</button>`;
  return`<div class="spfl"><h4>تمارين أضفتها اليوم</h4>${ss.free.map((f,i)=>`<div class="spfi"><b>${esc(exName(f.id))}</b><span>${f.sets} مجموعات${f.k?' · '+f.k+' كغ':''}${f.r?' × '+f.r:''}</span><button type="button" class="mdel" data-frd="${i}" aria-label="احذف">${I('plus')}</button></div>`).join('')}<button type="button" class="spfree" data-gp2="lib">${I('plus')} أضف تمرين</button></div>`}
document.addEventListener('click',e=>{const t=e.target;
  const g2=t.closest('[data-gp2]');if(g2){setGymPane(g2.dataset.gp2);window.scrollTo({top:0,behavior:'smooth'});return}
  const o=t.closest('[data-seo]');if(o){const ss=SS();ss.open=ss.open===o.dataset.seo?null:o.dataset.seo;drawToday();return}
  const sd=t.closest('[data-sd]');if(sd){const[id,i]=sd.dataset.sd.split(':'),ss=SS();ss.ex[id]=ss.ex[id]||[];const x=ss.ex[id][+i]=ss.ex[id][+i]||{};x.d=!x.d;const rp=spReps(id);if(x.d){const pv=ss.ex[id][+i-1]||{};if(x.r==null&&rp.n)x.r=pv.r??rp.n;if(x.k==null&&pv.k!=null)x.k=pv.k}if(!ss.t0)ss.t0=Date.now();save();drawToday();spFinVis();if(x.d){startRest(rp.rest);try{navigator.vibrate&&navigator.vibrate(15)}catch(_){}}return}
  const fr=t.closest('[data-frd]');if(fr){SS().free.splice(+fr.dataset.frd,1);save();drawToday();return}});
document.addEventListener('change',e=>{const k=e.target.dataset&&e.target.dataset.sk;if(!k)return;const[id,i,f]=k.split(':'),ss=SS();ss.ex[id]=ss.ex[id]||[];const x=ss.ex[id][+i]=ss.ex[id][+i]||{};x[f]=e.target.value===''?null:+e.target.value;if(!ss.t0)ss.t0=Date.now();save()});

/* ========== البرامج: 40 بيت، 40 جيم، وبرامجي ========== */
let PTAB='home',PDAYS=0,PLV=0;
function drawProgs(){const box=$('#spProgs');if(!box)return;const s=SPST();
  const list=PTAB==='mine'?(G.myProgs||[]):SPROGS.filter(p=>p.pl===PTAB&&(!PDAYS||p.days.length===PDAYS)&&(!PLV||p.lv===PLV));
  box.innerHTML=`<div class="sph"><h3>البرامج</h3><button type="button" class="pill pri" data-sheet="spbuild">${I('pencil')} صمّم برنامجك</button></div>
  <div class="seg sptabs"><button type="button" data-pt="home" class="${PTAB==='home'?'on':''}">البيت (40)</button><button type="button" data-pt="gym" class="${PTAB==='gym'?'on':''}">الجيم (40)</button><button type="button" data-pt="mine" class="${PTAB==='mine'?'on':''}">برامجي (${(G.myProgs||[]).length})</button></div>
  ${PTAB==='mine'?'':`<div class="fcats spdays">${[0,3,4,5,6].map(d=>`<button type="button" data-pd="${d}" class="${PDAYS===d?'on':''}"><span>${d?d+' أيام':'كل الأيام'}</span></button>`).join('')}</div><div class="fcats spdays">${[[0,'كل المستويات'],[1,'مبتدئ'],[2,'متوسط'],[3,'متقدم']].map(([l,n])=>`<button type="button" data-plv="${l}" class="${PLV===l?'on':''}"><span>${n}</span></button>`).join('')}</div>`}
  ${s.pid!=='zw'?'':`<div class="spcur">${I('pushpin')} المثبّت الآن: برنامج زوّادة الأساسي (4 أيام)</div>`}
  <div class="spgrid">${list.map(p=>`<button type="button" class="spcard${s.pid===p.id?' on':''}" data-sheet="spp:${p.id}"><span class="spt">${esc(p.ty||'مخصص')}</span><b>${esc(p.n)}</b><span class="spm">${p.days.length} أيام · ${LVN[p.lv]||'مخصص'}</span><span class="spd">${p.days.map(d=>esc(d.n)).slice(0,4).join(' · ')}${p.days.length>4?'…':''}</span>${s.pid===p.id?`<i class="spon">${I('pushpin')} مثبّت</i>`:''}</button>`).join('')||'<p class="note">ما عندك برامج بعد. اضغط «صمّم برنامجك».</p>'}</div>`}
document.addEventListener('click',e=>{const t=e.target;const pt=t.closest('[data-pt]');if(pt){PTAB=pt.dataset.pt;drawProgs();return}const pd=t.closest('[data-pd]');if(pd){PDAYS=+pd.dataset.pd;drawProgs();return}const pl=t.closest('[data-plv]');if(pl){PLV=+pl.dataset.plv;drawProgs();return}});
/* ورقة البرنامج */
function drawProgSheet(B,id){const p=progById(id);if(!p){closeSheet();return}const s=SPST(),on=s.pid===id,n=p.days.length,wd=(on&&s.wd)||WDDEF[Math.min(6,Math.max(3,n))]||[0,2,4];
  $('#shT').textContent=p.n;
  B.innerHTML=`<p class="note">${esc(p.ty||'برنامج مخصص')} · ${n} أيام في الأسبوع · ${LVN[p.lv]||'مخصص'}${p.pl==='home'?' · في البيت':p.pl==='gym'?' · في الجيم':''}</p>
  <h4>أيام التمرين (اختر ${n})</h4><div class="spwd">${WDN.map((d,i)=>`<button type="button" data-wd="${i}" class="${wd.includes(i)?'on':''}">${d}</button>`).join('')}</div>
  ${p.days.map((d,k)=>`<div class="sppd"><h4>اليوم ${k+1}: ${esc(d.n)}</h4><ol>${d.ex.map(([x,st,r])=>`<li><b>${esc(exName(x))}</b><small>${esc((EXDB[x]||{}).en||'')}</small><span>${st} × ${esc(String(r))}</span></li>`).join('')}</ol></div>`).join('')}
  <div class="chips sppbtn"><button type="button" class="pill pri big" data-pin="${id}">${I('pushpin')} ${on?'محدّث: احفظ الأيام':'ثبّت هذا البرنامج'}</button>${on?`<button type="button" class="pill" data-pin="zw">ارجع لبرنامج زوّادة</button>`:''}${String(id)[0]==='u'?`<button type="button" class="pill" data-sheet="spbuild:${id}">${I('pencil')} عدّل</button><button type="button" class="pill" data-pdel="${id}">احذف</button>`:''}</div>`;
  B.dataset.wdsel=JSON.stringify(wd)}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest('#shB'))return;
  const w=t.closest('button[data-wd]');if(w){const B=$('#shB');let wd=JSON.parse(B.dataset.wdsel||'[]');const i=+w.dataset.wd;{const pp=String(SH||'').startsWith('spp:')?progById(SH.slice(4)):null;if(pp&&!wd.includes(i)&&wd.length>=pp.days.length){toast('هالبرنامج '+pp.days.length+' أيام، شيل يوم أول');return}}wd=wd.includes(i)?wd.filter(x=>x!==i):wd.concat(i).sort((a,b)=>a-b);B.dataset.wdsel=JSON.stringify(wd);w.classList.toggle('on');return}
  const pn=t.closest('[data-pin]');if(pn){const id=pn.dataset.pin,s=SPST();if(id==='zw'){s.pid='zw';s.wd=null}else{const p=progById(id),wd=JSON.parse($('#shB').dataset.wdsel||'[]');if(wd.length<1){toast('اختر أيام التمرين');return}s.pid=id;s.wd=wd;if(wd.length!==p.days.length)toast('رح نوزّع '+p.days.length+' أيام البرنامج على '+wd.length+' أيام بالترتيب')}
    saveG();closeSheet();drawToday();drawProgs();setGymPane('today');celebrate(id==='zw'?'رجعنا لبرنامج زوّادة':'ثبّتنا برنامجك، شوفه بتمرين اليوم');return}
  const pdl=t.closest('[data-pdel]');if(pdl){G.myProgs=(G.myProgs||[]).filter(p=>p.id!==pdl.dataset.pdel);if(SPST().pid===pdl.dataset.pdel)SPST().pid='zw';saveG();closeSheet();drawProgs();drawToday();return}},true);

/* ========== صمّم برنامجك ========== */
let BLD=null,BLDQ='',BLDD=0;
function drawBuild(B,id){if(!BLD||BLD._for!==id){const p=id&&progById(id);BLD=p?JSON.parse(JSON.stringify(p)):{id:'u'+Date.now().toString(36),n:'برنامجي',pl:'custom',ty:'مخصص',lv:0,days:[{n:'اليوم 1',ex:[]},{n:'اليوم 2',ex:[]},{n:'اليوم 3',ex:[]}]};BLD._for=id;BLDD=0}
  $('#shT').textContent=id?'عدّل برنامجك':'صمّم برنامجك';const d=BLD.days[BLDD],q=norm(BLDQ);
  const res=q?Object.values(EXDB).filter(e=>exMatch(e,q)).slice(0,30):[];
  B.innerHTML=`<div class="row"><label for="bldN">اسم البرنامج</label><input id="bldN" class="in" value="${esc(BLD.n)}"></div>
  <h4>كم يوم بالأسبوع؟</h4><div class="seg spnd">${[2,3,4,5,6,7].map(n=>`<button type="button" data-bn="${n}" class="${BLD.days.length===n?'on':''}">${n}</button>`).join('')}</div>
  <div class="fcats bldd">${BLD.days.map((x,i)=>`<button type="button" data-bd="${i}" class="${BLDD===i?'on':''}"><span>${esc(x.n)} (${x.ex.length})</span></button>`).join('')}</div>
  <div class="row"><label for="bldDn">اسم اليوم</label><input id="bldDn" class="in" value="${esc(d.n)}"></div>
  <ol class="bldl">${d.ex.map(([x,s,r],i)=>`<li><b>${esc(exName(x))}</b><span class="stp"><button type="button" data-bs="${i}" data-d="-1">−</button><b>${s}</b><button type="button" data-bs="${i}" data-d="1">+</button></span><input class="in" value="${esc(String(r))}" data-br="${i}" aria-label="العدّات"><button type="button" class="mdel" data-bx="${i}" aria-label="احذف">${I('plus')}</button></li>`).join('')||'<li class="note">ما في تمارين بهاليوم. ابحث وأضف من تحت.</li>'}</ol>
  <input class="in" id="bldQ" placeholder="ابحث تمرين: squat، ضغط، دمبل، صدر…" value="${esc(BLDQ)}" style="width:100%">
  <div class="bldr">${res.map(e=>`<button type="button" data-ba="${e.id}"><b>${esc(e.ar)}</b><small>${esc(e.en)} · ${EXCAT[e.cat]}</small>${I('plus')}</button>`).join('')}</div>
  <button type="button" class="pill pri big" id="bldSave" style="width:100%;margin-top:12px">${I('check')} احفظ البرنامج</button>`}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest('#shB')||!BLD)return;const d=BLD.days[BLDD];
  const bn=t.closest('[data-bn]');if(bn){const n=+bn.dataset.bn;while(BLD.days.length<n)BLD.days.push({n:'اليوم '+(BLD.days.length+1),ex:[]});BLD.days.length=n;BLDD=Math.min(BLDD,n-1);drawSheet();return}
  const bd=t.closest('[data-bd]');if(bd){BLDD=+bd.dataset.bd;drawSheet();return}
  const ba=t.closest('[data-ba]');if(ba){d.ex.push([ba.dataset.ba,3,'10']);toast('أضفنا '+exName(ba.dataset.ba));drawSheet();return}
  const bs=t.closest('[data-bs]');if(bs){const x=d.ex[+bs.dataset.bs];x[1]=Math.max(1,Math.min(10,x[1]+(+bs.dataset.d)));drawSheet();return}
  const bx=t.closest('[data-bx]');if(bx){d.ex.splice(+bx.dataset.bx,1);drawSheet();return}
  if(t.closest('#bldSave')){const em=BLD.days.findIndex(x=>!x.ex.length);if(em>=0){toast('اليوم '+(em+1)+' فاضي، أضف له تمارين أو قلّل عدد الأيام');return}const p=JSON.parse(JSON.stringify(BLD));delete p._for;G.myProgs=(G.myProgs||[]).filter(x=>x.id!==p.id).concat(p);saveG();BLD=null;PTAB='mine';closeSheet();drawProgs();celebrate('حفظنا برنامجك');setTimeout(()=>openSheet('spp:'+p.id),400)}},true);
document.addEventListener('input',e=>{if(!BLD)return;const id=e.target.id;if(id==='bldN')BLD.n=e.target.value;else if(id==='bldDn')BLD.days[BLDD].n=e.target.value;else if(e.target.dataset.br!=null)BLD.days[BLDD].ex[+e.target.dataset.br][2]=e.target.value;
  else if(id==='bldQ'){BLDQ=e.target.value;clearTimeout(drawBuild._t);drawBuild._t=setTimeout(()=>{const c=e.target.selectionStart;drawSheet();const n=$('#bldQ');if(n){n.focus();try{n.setSelectionRange(c,c)}catch(_){}}},200)}});

/* ========== كل التمارين ========== */
let XC='all',XQ='';
function exRows(){const q=norm(XQ);const L=Object.values(EXDB).filter(e=>(XC==='all'||e.cat===XC||e.m===XC)&&(!q||exMatch(e,q)));
  return L.map(e=>`<button type="button" class="xrow" data-sheet="spx:${e.id}"><span class="xi">${I({bw:'user',cardio:'activity',db:'dumbbell',bb:'dumbbell',kb:'dumbbell',band:'activity',gym:'dumbbell',st:'leaf'}[e.cat])}</span><span class="xt"><b>${esc(e.ar)}</b><small><bdi>${esc(e.en)}</bdi> · <span>${EXCAT[e.cat]}</span> · <span>${EXMUS[e.m]}</span></small></span></button>`).join('')||'<p class="note">لا نتائج.</p>'}
/* الإطار (العنوان + البحث + الشرائح) بيترسم مرة؛ الفلترة بتبدّل القائمة بس — فما بيقفز شريط الشرائح ولا بيضيع التركيز من البحث */
function drawExAll(){const box=$('#spAll');if(!box)return;
  /* قائمة 200+ تمرين (أكثر من 2000 عنصر) ما منرسمها إلا لما تقرب تبيّن — كانت تنرسم مع فتح التطبيق وهي مخفية */
  if(!box._seen&&'IntersectionObserver' in window){if(!box._io){box._io=new IntersectionObserver(es=>{if(es.some(x=>x.isIntersecting)){box._seen=1;box._io.disconnect();drawExAll()}},{rootMargin:'900px 0px'});box._io.observe(box)}return}
  const lst=box.querySelector(':scope>.xlist');
  if(lst){lst.innerHTML=exRows();box.querySelectorAll('[data-xc]').forEach(b=>b.classList.toggle('on',b.dataset.xc===XC));return}
  box.innerHTML=`<div class="sph"><h3>كل التمارين <small>${Object.keys(EXDB).length} تمرين</small></h3></div>
  <input class="in" id="xQ" type="search" placeholder="ابحث عن تمرين أو عضلة" value="${esc(XQ)}" style="width:100%">
  <div class="fcats">${[['all','الكل'],...Object.entries(EXCAT),...Object.entries(EXMUS).filter(([k])=>!['cardio','mob','full'].includes(k))].map(([k,n])=>`<button type="button" data-xc="${k}" class="${XC===k?'on':''}"><span>${n}</span></button>`).join('')}</div>
  <div class="xlist">${exRows()}</div>`}
document.addEventListener('click',e=>{const x=e.target.closest('[data-xc]');if(x){XC=x.dataset.xc;drawExAll()}});
document.addEventListener('input',e=>{if(e.target.id==='xQ'){XQ=e.target.value;clearTimeout(drawExAll._t);drawExAll._t=setTimeout(drawExAll,160)}});
function drawExSheet(B,id){const e=EXDB[id];if(!e){closeSheet();return}$('#shT').textContent=e.ar;const f=EXFIG[id]&&EXL[EXFIG[id]],v=exVideo(id);
  B.innerHTML=`<p class="xen">${esc(e.en)}</p><p class="note">${EXCAT[e.cat]} · ${EXMUS[e.m]}</p>${f?`<div class="bigfig">${figure(f,true,true)}</div>`:''}
  ${f&&f.tips?`<ol class="steps">${f.tips.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${f.err?`<p class="note"><b>خطأ شائع:</b> ${esc(f.err)}</p>`:''}`:''}
  <a class="pill pri big" href="${v[0]}" target="_blank" rel="noopener" style="width:100%;justify-content:center">${I('play')} شاهد الشرح بالفيديو · ${v[1]}</a>
  <h4>سجّله لتمرين اليوم</h4><div class="xlog"><label>مجموعات<input type="number" id="xlS" value="3" min="1" inputmode="numeric"></label><label>وزن (كغ)<input type="number" id="xlK" inputmode="decimal" placeholder="اختياري"></label><label>عدّات<input type="number" id="xlR" inputmode="numeric" placeholder="10"></label></div>
  <button type="button" class="pill big" id="xlAdd" data-x="${id}" style="width:100%">${I('plus')} أضف لتمرين اليوم</button>`}
document.addEventListener('click',e=>{const b=e.target.closest('#xlAdd');if(!b)return;const ss=SS();ss.free.push({id:b.dataset.x,sets:+($('#xlS')||{}).value||3,k:+($('#xlK')||{}).value||null,r:+($('#xlR')||{}).value||null});if(!ss.t0)ss.t0=Date.now();save();closeSheet();setGymPane('today');drawToday();toast('أضفناه لتمرين اليوم')},true);

/* ========== الأوراق ========== */
{const ds=drawSheet;drawSheet=function(){if(SH&&String(SH).startsWith('spp:')){drawProgSheet($('#shB'),SH.slice(4));return}if(SH&&String(SH).startsWith('spx:')){drawExSheet($('#shB'),SH.slice(4));return}
  if(SH==='spbuild'||(SH&&String(SH).startsWith('spbuild:'))){drawBuild($('#shB'),SH.includes(':')?SH.split(':')[1]:null);return}if(SH==='spdone'){drawDone($('#shB'));return}ds()}}

/* ========== تركيب الصفحة ========== */
function sportMount(){const v=$('#v-gym');if(!v||$('#spTools'))return;const grid=v.querySelector('.grid2');
  const top=document.createElement('div');top.className='sptop';top.dataset.pane='today';top.innerHTML=`<div class="glass card sptools" id="spTools"></div><div id="spToday"></div><button type="button" class="spfin" id="spFin">${I('trophy')} <span class="spft">خلصت تمارين اليوم · اعرض النتيجة</button>`;grid.before(top);
  const pr=document.createElement('div');pr.className='glass card';pr.id='spProgs';pr.dataset.pane='prog';grid.before(pr);
  const al=document.createElement('div');al.className='glass card';al.id='spAll';al.dataset.pane='lib';grid.before(al);
  ['#gHero'].forEach(s=>{const x=$(s);if(x)x.dataset.legacy='1'});['gPlace','gEx'].forEach(i=>{const x=$('#'+i);const c=x&&x.closest('.glass.card');if(c)c.dataset.legacy='1'});
  const lc=$('#lib');const lcc=lc&&lc.closest('.glass.card');if(lcc){lcc.dataset.pane='none';lc.textContent=''}
  drawTools();drawToday();drawProgs();drawExAll()}
{const g0=go;go=function(v){g0(v);if(v==='gym'||v==='health'){sportMount();drawToday()}}}
setTimeout(()=>{try{sportMount()}catch(e){}},700);
/* ========== نهاية التمرين: بطاقة نتيجة فخمة للمشاركة ========== */
function workoutSummary(){const ss=SS(),s=SPST(),rows=[];let sets=0,vol=0;
  const add=(id,arr)=>{const d=(arr||[]).filter(x=>x&&x.d);if(!d.length)return;let best=null;d.forEach(x=>{sets++;if(x.k&&x.r)vol+=x.k*x.r;if(!best||(x.k||0)*(x.r||0)>(best.k||0)*(best.r||0))best=x});rows.push({n:exName(id),en:(EXDB[id]||{}).en||'',sets:d.length,best})};
  if(s.pid==='zw'){try{dayEx(GV||S.wt).forEach(e=>{const d=(S.w[e.id]||[]).filter(x=>x&&x.d);if(!d.length)return;let best=null;d.forEach(x=>{sets++;if(x.k&&x.r)vol+=x.k*x.r;if(!best||(x.k||0)*(x.r||0)>(best.k||0)*(best.r||0))best=x});rows.push({n:e.ar,en:e.en,sets:d.length,best})})}catch(e){}}
  else Object.keys(ss.ex).forEach(id=>add(id,ss.ex[id]));
  ss.free.forEach(f=>{sets+=f.sets;if(f.k&&f.r)vol+=f.k*f.r*f.sets;rows.push({n:exName(f.id),en:(EXDB[f.id]||{}).en||'',sets:f.sets,best:{k:f.k,r:f.r}})});
  const dur=ss.t0?Math.max(1,Math.round(((ss.t1||Date.now())-ss.t0)/6e4)):Math.round(swNow()/6e4);
  const st=spToday(),title=s.pid==='zw'?(()=>{try{return'تمرين '+prog().find(p=>p.id===(GV||S.wt)).n}catch(e){return'تمرين اليوم'}})():st&&!st.rest?st.day.n:'تمرين حر';
  return{rows,sets,vol:Math.round(vol),dur,title,prog:s.pid==='zw'?'برنامج زوّادة':(progById(s.pid)||{}).n||''}}
async function drawCard(sm){const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');try{await document.fonts.load('800 60px Alx');await document.fonts.load('500 30px Alx')}catch(e){}
  const F=(w,s)=>`${w} ${s}px Alx, Alexandria, sans-serif`;x.fillStyle='#18181b';x.fillRect(0,0,W,H);
  /* شبكة خاتم خفيفة */
  x.save();x.strokeStyle='rgba(255,255,255,.045)';x.lineWidth=2;for(let gy=-40;gy<H+80;gy+=120)for(let gx=-40;gx<W+80;gx+=120){x.beginPath();x.moveTo(gx,gy-42);x.lineTo(gx+42,gy);x.lineTo(gx,gy+42);x.lineTo(gx-42,gy);x.closePath();x.stroke();x.strokeRect(gx-30,gy-30,60,60)}x.restore();
  const g=x.createRadialGradient(W*.8,120,40,W*.8,120,700);g.addColorStop(0,'rgba(212,164,92,.22)');g.addColorStop(1,'rgba(212,164,92,0)');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.direction='rtl';x.textAlign='right';x.fillStyle='#d4a45c';x.font=F(700,30);x.fillText(dname(D,{weekday:'long',day:'numeric',month:'long'}),W-80,130);
  x.fillStyle='#fff';x.font=F(800,78);x.fillText(sm.title,W-80,225);x.fillStyle='rgba(255,255,255,.55)';x.font=F(500,32);x.fillText(sm.prog,W-80,280);
  const stats=[[sm.dur+' د','المدة'],[String(sm.sets),'مجموعة'],[sm.vol?sm.vol.toLocaleString('en')+' كغ':'—','الحجم الكلي'],[String(sm.rows.length),'تمرين']];
  stats.forEach((s,i)=>{const bw=(W-160-3*20)/4,bx=W-80-(i+1)*bw-i*20,by=330;x.fillStyle='rgba(255,255,255,.06)';x.beginPath();x.roundRect(bx,by,bw,150,28);x.fill();x.strokeStyle='rgba(255,255,255,.10)';x.stroke();
    x.textAlign='center';x.fillStyle='#fff';x.font=F(800,46);x.fillText(s[0],bx+bw/2,by+78);x.fillStyle='rgba(255,255,255,.55)';x.font=F(500,26);x.fillText(s[1],bx+bw/2,by+122)});
  x.textAlign='right';let y=560;sm.rows.slice(0,8).forEach((r,i)=>{x.fillStyle=i%2?'rgba(255,255,255,.03)':'rgba(255,255,255,.06)';x.beginPath();x.roundRect(80,y-50,W-160,86,22);x.fill();
    x.fillStyle='#fff';x.font=F(700,34);x.fillText(r.n,W-110,y);x.fillStyle='rgba(255,255,255,.45)';x.font=F(500,22);x.textAlign='right';x.fillText(r.en,W-110,y+28);
    x.textAlign='left';x.fillStyle='#d4a45c';x.font=F(700,30);x.fillText(r.sets+' × '+(r.best&&r.best.k?r.best.k+' كغ':'')+(r.best&&r.best.r?' × '+r.best.r:''),110,y+8);x.textAlign='right';y+=100});
  if(sm.rows.length>8){x.fillStyle='rgba(255,255,255,.5)';x.font=F(500,26);x.fillText('و'+(sm.rows.length-8)+' تمارين أخرى',W-110,y);}
  x.fillStyle='rgba(255,255,255,.08)';x.fillRect(80,H-150,W-160,2);x.fillStyle='#fff';x.font=F(800,52);x.fillText('زوّادة',W-80,H-70);
  let si=0;try{si=streakInfo().n}catch(e){}x.textAlign='left';x.fillStyle='rgba(255,255,255,.6)';x.font=F(500,28);x.fillText(si?'سلسلة '+si+' يوم':'كل يوم خطوة',80,H-80);
  return c}
async function drawDone(B){$('#shT').textContent='نتيجة تمرين اليوم';const sm=workoutSummary();
  if(!sm.rows.length){B.innerHTML='<p class="note">ما سجّلت أي مجموعة اليوم بعد. علّم المجموعات ✓ أو أضف تمرين حر، وبعدها اعرض النتيجة.</p>';return}
  B.innerHTML='<p class="note">جاري تجهيز البطاقة…</p>';const c=await drawCard(sm);const url=c.toDataURL('image/png');
  B.innerHTML=`<img src="${url}" class="spcardimg" alt="نتيجة التمرين"><div class="chips spshare"><button type="button" class="pill pri big" id="spShare">${I('share')} شارك</button><button type="button" class="pill big" id="spSave">${I('download')} احفظ الصورة</button></div>`;
  $('#spShare').onclick=()=>c.toBlob(async b=>{const f=new File([b],'تمرين-زوادة.png',{type:'image/png'}),txt=`${sm.title} · ${sm.dur} د · ${sm.sets} مجموعة${sm.vol?' · '+sm.vol+' كغ':''}\nمن زوّادة`;try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:txt});return}}catch(e){if(e&&e.name==='AbortError')return}try{await saveFile('تمرين-زوادة.png',b);toast('حفظنا الصورة')}catch(e){}},'image/png');
  $('#spSave').onclick=()=>c.toBlob(b=>{try{saveFile('تمرين-زوادة.png',b);toast('حفظنا الصورة')}catch(e){}},'image/png')}
document.addEventListener('click',e=>{if(!e.target.closest('#spFin'))return;const ss=SS();ss.t1=Date.now();ss.done=true;save();openSheet('spdone');try{celebrate('عاش! خلصت تمرين اليوم')}catch(_){}});
