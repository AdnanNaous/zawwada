const PN={fajr:'الفجر',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'},PK=Object.keys(PN);
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=m=>{m=((Math.round(m)%1440)+1440)%1440;let h=Math.floor(m/60),mm=m%60,s=h<12?'ص':'م';h=h%12||12;return h+':'+String(mm).padStart(2,'0')+' '+s};
const toM=v=>{if(!v)return null;const[a,b]=v.split(':').map(Number);return a*60+b};
const toV=m=>{m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0')};
const pad=n=>String(n).padStart(2,'0');
const key=d=>d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());
const fromKey=k=>{const[y,m,d]=k.split('-').map(Number);return new Date(y,m-1,d,12)};
const shift=(k,n)=>{const d=fromKey(k);d.setDate(d.getDate()+n);return key(d)};
const dname=(d,o)=>{try{return new Intl.DateTimeFormat('ar',o).format(d)}catch(e){return key(d)}};
const hm=m=>{m=Math.round(m||0);return Math.floor(m/60)+'س'+(m%60?' '+m%60+'د':'')};
const ksa=()=>{const n=new Date(Date.now()+TZ*3600e3);return{y:n.getUTCFullYear(),mo:n.getUTCMonth(),d:n.getUTCDate(),h:n.getUTCHours(),mi:n.getUTCMinutes(),s:n.getUTCSeconds()}};
const isDay=k=>/^\d{4}-\d\d-\d\d$/.test(k);
let toastT=0;function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>e.classList.remove('on'),2600)}

/* ---------- storage: device first, account sync when available ---------- */
const LS='yawmi:d:',ALL={};
const ls={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(LS)){const v=ls.get(k,null);if(v)ALL[k.slice(LS.length)]=v}}}catch(e){}
let NOTES=ls.get('yawmi:notes',{items:[],u:0});
const GDEF={name:'',city:'jed',onb:0,sleep:22*60,wp:1,ppp:2,dayStart:0,autoAI:false,useAI:false,extAI:'chatgpt',prof:{w:null,h:null,a:null,act:1.375,g:0,sex:'m'},myFoods:[],weekAI:{},aiTried:{},stepStart:null,u:0};
let G=Object.assign({},GDEF,ls.get('yawmi:set',{}));G.prof=Object.assign({},GDEF.prof,G.prof||{});
if(!G.name&&Object.keys(ALL).some(isDay)){G.name='عدنان';G.city='jed';G.onb=1}
setCity(G.city||'jed');
const saveG=()=>{G.u=Date.now();ls.set('yawmi:set',G);queue('settings')};
let COL=null,dirty=new Set(),writing=false,qt=0,syncMsg=window.claude?'محفوظ على هالجهاز':'محفوظ على جهازك · احفظ نسخة برا الجهاز من الإعدادات';
const setSync=t=>{syncMsg=t;const e=$('#sync');if(e)e.textContent=t};
function queue(k){if(!COL)return;dirty.add(k);clearTimeout(qt);qt=setTimeout(flush,1500)}
async function flush(){if(writing||!COL)return;writing=true;try{for(const k of[...dirty]){dirty.delete(k);const body=k==='notes'?NOTES:k==='settings'?G:ALL[k];if(!body)continue;try{await COL.doc(k).set(JSON.parse(JSON.stringify(body)))}catch(e){if(e&&e.code==='unavailable'){dirty.add(k);setTimeout(flush,3000+Math.random()*2000)}else if(e&&e.code==='quota_exceeded'){setSync('المساحة امتلت، محفوظ على الجهاز بس')}else{COL=null;setSync('محفوظ على هالجهاز بس');break}}}if(COL)setSync('محفوظ على حسابك ✓')}finally{writing=false}}
const syncReady=(async()=>{try{
  if(!window.claude||typeof claude.use!=='function')return;
  const db=await claude.use('db'),u=await claude.use('user');if(!db||!u)return;
  const id=await u.id();if(!id)return;setSync('عم يتزامن...');
  const col=db.collection('data/users/'+id),slow=setTimeout(()=>setSync('الاتصال بطيء، محفوظ على الجهاز'),10000);
  const snap=await col.limit(1000).get();clearTimeout(slow);const seen={};
  for(const d of snap.docs){const r=d.data();if(!r)continue;seen[d.id]=r.u||0;
    if(d.id==='settings'){if((r.u||0)>(G.u||0)){G=Object.assign({},GDEF,JSON.parse(JSON.stringify(r)));G.prof=Object.assign({},GDEF.prof,G.prof||{});ls.set('yawmi:set',G)}continue}
    if(d.id==='notes'){if((r.u||0)>(NOTES.u||0)){NOTES=JSON.parse(JSON.stringify(r));ls.set('yawmi:notes',NOTES)}continue}
    const l=ALL[d.id];if(!l||(r.u||0)>(l.u||0)){ALL[d.id]=JSON.parse(JSON.stringify(r));ls.set(LS+d.id,ALL[d.id])}}
  COL=col;for(const k in ALL)if((ALL[k].u||0)>(seen[k]||0))dirty.add(k);
  if((NOTES.u||0)>(seen.notes||0))dirty.add('notes');if((G.u||0)>(seen.settings||0))dirty.add('settings');
  setSync('محفوظ على حسابك ✓');load();renderAll();if(dirty.size)flush();
}catch(e){setSync('محفوظ على هالجهاز بس')}})();

/* ---------- day model ---------- */
function todayKey(){const k=ksa();const d=new Date(k.y,k.mo,k.d,12);if(k.h<(G.dayStart||0))d.setDate(d.getDate()-1);return key(d)}
function autoMode(d){const k=key(d);return k>='2026-12-31'&&k<='2027-01-14'?'off':'study'}
const PDAY={};for(const p of PROGS.home)PDAY[p.day]=p.id;
const MODE={study:{study:240,skill:60,job:30,game:90,n:'يوم دراسة'},lec:{study:240,skill:45,job:30,game:60,n:'يوم محاضرات'},off:{study:0,skill:120,job:90,game:120,n:'إجازة'}};
let VK=todayKey(),D,P,S;
function defaults(d,p){return{mode:autoMode(d),wake:p.fajr-20,slept:null,sleepT:G.sleep,gym:PDAY[d.getDay()]?1:0,wt:PDAY[d.getDay()]||'UA',game:null,lecS:960,lecD:120,done:[],sub:{},c:{water:0,pages:0,gameA:0,steps:null,bw:null,waist:null},j:{},w:{},wird:{start:null,done:[]},dk:{},food:[],u:0}}
function load(){D=fromKey(VK);P=prayers(D);const b=defaults(D,P);S=Object.assign(b,JSON.parse(JSON.stringify(ALL[VK]||{})));
  S.c=Object.assign({},b.c,S.c||{});if(S.c.waterMl==null)S.c.waterMl=(S.c.water||0)*250;for(const k of['sub','j','dk'])S[k]=S[k]||{};S.wird=S.wird||{start:null,done:[]};S.food=(S.food||[]).map(f=>Array.isArray(f)?{n:FOOD[f[0]]?FOOD[f[0]][0]:'أكلة',k:FOOD[f[0]]?FOOD[f[0]][2]:0,p:FOOD[f[0]]?FOOD[f[0]][3]:0,q:f[1]}:f);
  for(const id in S.w||{})if(S.w[id]&&!Array.isArray(S.w[id][0])&&!(S.w[id][0]&&typeof S.w[id][0]==='object'))S.w[id]=[{k:S.w[id][0],r:S.w[id][1],d:true}];S.w=S.w||{};
  if(S.wird.start==null)S.wird.start=G.wp;if(S.game==null)S.game=MODE[S.mode].game}
function savedFlash(){const s=$('#saved');if(!s)return;s.classList.remove('on');void s.offsetWidth;s.classList.add('on')}
function save(){savedFlash();const{it}=build();S.sum=summ(it);S.u=Date.now();ALL[VK]=JSON.parse(JSON.stringify(S));ls.set(LS+VK,ALL[VK]);queue(VK);clearTimeout(save.t);save.t=setTimeout(()=>{try{checkUnlocks();renderBadge()}catch(e){}},400)}
function cut(fr,a,b){const o=[];for(const[s,e]of fr){if(e<=a||s>=b){o.push([s,e]);continue}if(s<a)o.push([s,a]);if(e>b)o.push([b,e])}return o}
function build(){
  const W=S.wake,fri=D.getDay()===5;let SL=S.sleepT;if(SL<W+240)SL+=1440;
  const it=[];let busy=[];const add=(id,ty,s,d,x)=>{it.push(Object.assign({id,ty,s,d},x||{}));busy.push([s,s+d])};
  add('wake','wake',W,10);
  const ends={fajr:P.sunrise,dhuhr:P.asr,asr:P.maghrib,maghrib:P.isha,isha:1440+P.fajr},dur={fajr:40,dhuhr:25,asr:20,maghrib:30,isha:25};let q=W+10;
  for(const p of PK){
    if(ends[p]<=W+10){add('q-'+p,'qada',q,10,{nm:PN[p]});q+=10;continue}
    if(fri&&p==='dhuhr'){const j=Math.max(P.dhuhr-30,W+20);if(j-75>W)add('ghusl','ghusl',j-75,20);add('dhuhr','jumua',j,75);continue}
    add(p,p,Math.max(p==='fajr'?P.fajr-10:P[p],q,W+10),dur[p])}
  const fE=Math.max(P.fajr+30,W+50);
  if(P.dhuhr-30>W+30)add('duha','duha',Math.max(P.sunrise+20,W+25),10);
  add('bf','bf',Math.max(P.sunrise+40,W+35),20);
  if(fri)add('kahf','kahf',Math.max(P.sunrise+65,W+60),20);
  const lS=fri?Math.max(P.dhuhr-30,W+20)+75:Math.max(P.dhuhr,W+10)+25;add('lunch','lunch',lS,30);
  if(W<7*60&&lS+30<P.asr-25)add('nap','nap',lS+30,20);
  add('dinner','dinner',Math.max(P.isha+45,W+60),25);
  add('wind','wind',SL-45,15);add('witr','witr',SL-30,15);add('sleep','sleep',SL,0);
  if(S.mode==='lec'&&S.lecS!=null)add('lec','lec',S.lecS<W?S.lecS+1440:S.lecS,S.lecD);
  const J=G.job;if(J&&J.on&&(J.days||[]).includes(D.getDay())&&J.s!=null&&J.e!=null){const cm=+J.c||0,ws=J.s,we=J.e>J.s?J.e:J.e+1440;if(cm)add('com1','commute',ws-cm,cm);it.push({id:'work',ty:'work',s:ws,d:we-ws});busy.push([ws,we]);if(cm)add('com2','commute',we,cm)}
  let fr=[[W+10,SL-45]];for(const[a,b]of busy)fr=cut(fr,a,b+5);
  const warns=[],M0=MODE[S.mode],wk0=G.job&&G.job.on&&(G.job.days||[]).includes(D.getDay()),M=wk0?Object.assign({},M0,{study:Math.min(M0.study,120),skill:Math.min(M0.skill,30),job:0,game:Math.min(M0.game,60)}):M0;
  const alloc=(ty,pref,need,ch,mn,gap,maxE,lab)=>{let n=1;while(need>=mn){let best=null;for(const iv of fr){const s=iv[1]>pref?Math.max(iv[0],pref):iv[0],e=Math.min(iv[1],maxE),len=e-s;if(len<mn)continue;const sc=s>=pref?s-pref:pref-s+3000;if(!best||sc<best.sc)best={s,len,sc}}if(!best)break;const d=Math.min(need,ch,best.len);it.push({id:ty+'-'+n++,ty,s:best.s,d});fr=cut(fr,best.s,best.s+d+gap);need-=d}if(need>=mn)warns.push(lab+': ما لقيت مكان لـ'+need+' دقيقة. صحّي بكير أو خفّف شي.')};
  alloc('study',fE,M.study,50,25,10,9999,'الدراسة');
  alloc('skill',lS+60,M.skill,60,30,10,9999,'المهارة');
  alloc('job',lS+60,M.job,45,20,5,9999,'البحث عن شغل');
  alloc(S.gym?'gym':'walk',P.asr+20,S.gym?60:30,60,25,5,9999,'الرياضة');
  alloc('fam',P.maghrib+30,30,30,15,0,9999,'وقت الأهل');
  if(S.game>0)alloc('game',P.isha+25,S.game,S.game,20,0,SL-60,'القيمنق');
  it.sort((a,b)=>a.s-b.s);return{it,warns,free:fr}}
const steps=x=>T[x.ty][3];
const itemTitle=x=>x.ty==='qada'?'قضاء '+x.nm:x.ty==='gym'?'تمرين '+prog().find(p=>p.id===S.wt).n:T[x.ty][0];
function gymSetsDone(s){let n=0;for(const id in s.w||{})for(const st of s.w[id]||[])if(st&&st.d)n++;return n}
function foodTot(s){let k=0,p=0,c=0,f2=0;for(const f of(s||S).food||[]){k+=(+f.k||0)*f.q;p+=(+f.p||0)*f.q;c+=(+f.c||0)*f.q;f2+=(+f.f||0)*f.q}return{k:Math.round(k),p:Math.round(p),c:Math.round(c),f:Math.round(f2)}}
function summ(it){const dn=x=>S.done.includes(x.id),sum=f=>it.filter(x=>f(x)&&dn(x)).reduce((a,x)=>a+x.d,0);
  let sh=null;if(S.slept!=null){sh=S.wake-S.slept;if(sh<0)sh+=1440}const tot=it.filter(x=>x.ty!=='sleep'),ft=foodTot();
  return{pct:tot.length?Math.round(tot.filter(dn).length/tot.length*100):0,pray:PK.filter(p=>S.done.includes(p)).length,qada:it.filter(x=>x.ty==='qada').length,study:sum(x=>x.ty==='study'||x.ty==='lec'),skill:sum(x=>x.ty==='skill'),job:it.filter(x=>x.ty==='job'&&dn(x)).length,gym:it.some(x=>x.ty==='gym'&&dn(x))?1:0,sets:gymSetsDone(S),game:S.c.gameA||0,water:Math.round((S.c.waterMl||0)/250),waterMl:S.c.waterMl||0,pages:S.c.pages||0,steps:S.c.steps,sleep:sh,rate:S.j.rate||0,bw:S.c.bw,waist:S.c.waist,prot:ft.p,kcal:ft.k}}
function nowM(){const t=todayKey();if(VK!==t)return VK<t?1e9:-1;const k=ksa();return(k.h<(G.dayStart||0)?1440:0)+k.h*60+k.mi}
function toggleMain(id){const it=build().it.find(x=>x.id===id),i=S.done.indexOf(id);if(i<0){S.done.push(id);if(it)S.sub[id]=steps(it).map((_,j)=>j)}else{S.done.splice(i,1);S.sub[id]=[]}save();renderToday()}

/* ---------- targets ---------- */
function targets(){const p=G.prof;if(!p.w||!p.h)return null;const bmr=10*p.w+6.25*p.h-5*(p.a||23)+(p.sex==='f'?-161:5),tdee=bmr*p.act,adj=[-450,0,250][p.g];const kcal=Math.round((tdee+adj)/10)*10,prot=Math.round(p.w*1.6),fat=Math.round(p.w*0.8);return{kcal,tdee:Math.round(tdee),prot,fat,carb:Math.max(50,Math.round((kcal-prot*4-fat*9)/4)),water:Math.round(p.w*35/250)*250,bmi:p.w/((p.h/100)**2)}}
function stepGoal(k){if(!G.stepStart)return 5000;const w=Math.floor((fromKey(k)-fromKey(G.stepStart))/(7*864e5));return Math.min(10000,5000+Math.max(0,w)*1000)}

/* ---------- today ---------- */
const OPEN={bf:['food'],lunch:['food'],dinner:['food'],wake:['wake'],fajr:['after','morning','wird'],dhuhr:['after','wird'],asr:['after','evening','wird'],maghrib:['after','evening','wird'],isha:['after','wird'],jumua:['after'],witr:['sleep'],gym:['gym']};
const ONAME={food:'سجّل أكلك',gym:'افتح التمرين',wake:'أذكار الاستيقاظ',after:'أذكار بعد الصلاة',morning:'أذكار الصباح',evening:'أذكار المساء',sleep:'أذكار النوم',wird:'وردي'};
function renderToday(){
  const{it,warns}=build(),nm=nowM(),tk=todayKey(),isT=VK===tk;
  let hj='';try{hj=new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura',{day:'numeric',month:'long'}).format(D)}catch(e){}
  $('#hdate').textContent=dname(D,{weekday:'long',day:'numeric',month:'long'})+(hj?' · '+hj:'');
  $('#dayTitle').textContent=isT?'اليوم':VK===shift(tk,1)?'بكرا':VK===shift(tk,-1)?'مبارح':dname(D,{weekday:'short',day:'numeric',month:'short'});$('#dpick').value=VK;
  const sm=summ(it);$('#ringP').textContent=sm.pct+'%';$('#ringV').style.strokeDashoffset=263.9*(1-sm.pct/100);
  let nx=null;for(const p of PK)if(P[p]>nm){nx=p;break}
  $('#prs').innerHTML=PK.map(p=>`<button data-p="${p}" class="${S.done.includes(p)||S.done.includes('q-'+p)?'on':''}${isT&&p===nx?' nx':''}"><b>${PN[p]}</b><small>${fmt(P[p])}</small></button>`).join('');
  if(!isT){$('#nxN').textContent=VK>tk?'يوم جاي':'يوم سابق، بتقدر تسجّل عليه';$('#nxL').textContent=VK>tk?'الفجر '+fmt(P.fajr).replace(' ص',''):'';$('#nxA').textContent=''}
  else if(nx){const l=P[nx]-nm;$('#nxN').textContent=PN[nx]+' بعد';$('#nxL').textContent=(l>=60?Math.floor(l/60)+' س ':'')+(l%60)+' د';$('#nxA').textContent=fmt(P[nx])}
  else{$('#nxN').textContent='خلصت صلوات اليوم';$('#nxL').textContent='الفجر '+fmt(prayers(fromKey(shift(VK,1))).fajr).replace(' ص','');$('#nxA').textContent=''}
  // now card
  const und=it.filter(x=>!S.done.includes(x.id)&&x.ty!=='sleep'),cur=isT?(und.find(x=>nm>=x.s&&nm<x.s+Math.max(x.d,1))||und.find(x=>PK.includes(x.id)||x.ty==='qada')&&und.find(x=>(PK.includes(x.id)||x.ty==='qada')&&x.s<nm)||und.find(x=>x.s>nm)||und[und.length-1]):und[0];
  $('#nowAct').innerHTML=cur?`<button class="ck" data-main="${cur.id}" aria-label="خلصت"></button><div><b>${esc(itemTitle(cur))}</b><span>${isT&&nm>=cur.s+Math.max(cur.d,1)?'فاتت · '+fmt(cur.s):isT&&nm>=cur.s?'هلق':'الجاي '+fmt(cur.s)} · ${T[cur.ty][2]||'تمرين اليوم'}</span></div><button class="pill sm" data-item="${cur.id}">التفاصيل</button>`:`<div><b>خلصت كل شي، تقبل الله 👏</b><span>كمّل دفتر اليوم قبل النوم.</span></div>`;
  const qs=[];if(nm<P.dhuhr)qs.push('morning');if(nm>=P.asr&&nm<P.isha+60)qs.push('evening');qs.push('after','wird');if(nm>=P.isha)qs.push('sleep');
  $('#quick').innerHTML=qs.map(o=>`<button class="pill sm" data-open="${o}">${ONAME[o]}</button>`).join('')+'<button class="pill sm" data-go="hisn">حصن المسلم</button>';
  $('#sug').innerHTML=suggestions(it).slice(0,3).map(s=>`<li><b>${esc(s[0])}:</b> ${esc(s[1])}</li>`).join('');
  // trackers
  const T1=targets()||{water:2500},wp=Math.min(1,(S.c.waterMl||0)/T1.water),sp=Math.min(1,(S.c.steps||0)/stepGoal(VK));const tr=[['water'],['pages','قرآن',S.c.pages||0,' ص',0],['steps'],['gameA','قيمنق',S.c.gameA||0,' د',15]];
  $('#trk').innerHTML=tr.map(t=>t[0]==='water'?`<button class="glass trb" data-sheet="water">${mini(wp,'#4a90c2')}<small>مي</small><b>${((S.c.waterMl||0)/1000).toFixed(1)}<small style="display:inline"> ل</small></b></button>`:t[0]==='steps'?`<button class="glass trb" data-sheet="steps">${mini(sp,'#5c7a3d')}<small>خطوات</small><b>${S.c.steps!=null?(S.c.steps/1000).toFixed(1)+'k':'—'}</b></button>`:`<div class="glass"><small>${t[1]}</small><b>${t[2]}<small style="display:inline">${t[3]}</small></b>${t[0]==='pages'?`<div class="bt"><button data-open="wird" aria-label="الورد">📖</button></div>`:`<div class="bt"><button data-c="${t[0]}" data-d="-${t[4]}" aria-label="نقّص">−</button><button data-c="${t[0]}" data-d="${t[4]}" aria-label="زيد">+</button></div>`}</div>`).join('');
  {const T1=targets()||{water:2500,prot:140},ft=foodTot(),pr0=prog().find(p=>p.id===S.wt),gIt=it.find(x=>x.ty==='gym'),gd=gIt&&S.done.includes(gIt.id),stI=it.filter(x=>x.ty==='study'),stD=stI.filter(x=>S.done.includes(x.id)).length,dkM=adhkarDone(S,'morning'),dkE=adhkarDone(S,'evening');
   const H=[['🕌','الصلاة',(sm.pray+(sm.qada?0:0))+'/5','prs',sm.pray/5,'#7a4b2a'],['📿','الأذكار',(dkM?'✓':'·')+' صباح  '+(dkE?'✓':'·')+' مسا','adh',(dkM+dkE)/2,'#b07a48'],['📖','الورد',(S.c.pages||0)+'/'+G.ppp*5+' ص','wird',(S.c.pages||0)/(G.ppp*5),'#2f6b8f'],
   ['🏋️','التمرين',S.gym?(gd?'خلص ✓':pr0.n):'راحة ومشي','gym',gd?1:0,'#b4532f'],['🍽️','الأكل',ft.p+'/'+T1.prot+' غ','food',ft.p/T1.prot,'#5c7a3d'],['💧','المي',((S.c.waterMl||0)/1000).toFixed(1)+' ل','water',(S.c.waterMl||0)/T1.water,'#4a90c2'],
   ['👣','الخطوات',S.c.steps?(S.c.steps/1000).toFixed(1)+'k':'سجّل','steps',(S.c.steps||0)/stepGoal(VK),'#4d6b35'],['📚','الدراسة',stI.length?stD+'/'+stI.length+' جلسة':'إجازة','study',stI.length?stD/stI.length:1,'#3b6fd8'],['📝','الدفتر',S.j.rate?'✓ مكتوب':'اكتب','journal',S.j.rate?1:0,'#8a6a4a'],
   ['⏰','المنبّهات',(reminders().filter(r=>r.on).length)+' شغّال','alarms',0,'#a07a16'],['💼','شغلي',G.job&&G.job.on?'موظف ✓':'لسا','work',G.job&&G.job.on?1:0,'#6a5a4a'],['🗒️','ملاحظاتي',(NOTES.items||[]).length+'','notes',0,'#7b3fa0']];
   $('#hub').innerHTML=H.map(h=>`<button class="hubt" data-hub="${h[3]}" style="--c:${h[5]}"><i>${h[0]}</i><b>${h[1]}</b><small>${h[2]}</small><span class="hp"><s style="width:${Math.round(Math.min(1,h[4])*100)}%"></s></span></button>`).join('')}
  $('#modeL').textContent=MODE[S.mode].n+' · صحيان '+fmt(S.wake);
  $('#warns').innerHTML=warns.map(w=>`<div class="warn">${esc(w)}</div>`).join('')+(S.wake>P.sunrise?`<div class="warn">صحيت بعد الشروق. لا تنام بالنهار أكتر من 20 دقيقة، ونام الليلة بموعدك.</div>`:'');
  $('#tl').innerHTML=it.filter(x=>x.ty!=='sleep').map(x=>{const dn=S.done.includes(x.id),c=isT&&nm>=x.s&&nm<x.s+Math.max(x.d,1),sb=(S.sub[x.id]||[]).length,st=steps(x).length;
    return`<li class="${dn?'done':''}${c?' cur':''}" data-item="${x.id}"><span class="tm">${fmt(x.s)}</span><span><span class="tt">${esc(itemTitle(x))}</span>${x.ty==='qada'?'<span class="tag d">فاتت</span>':''}<span class="ts" style="display:block">${x.d?x.d+' د · ':''}${sb}/${st}</span></span><button class="ck${dn?' on':''}" data-main="${x.id}" aria-label="تم" aria-pressed="${dn}"></button></li>`}).join('')+`<li data-item="sleep"><span class="tm">${fmt(it.find(x=>x.ty==='sleep').s)}</span><span class="tt">نوم</span><span></span></li>`;
  $('#jS').textContent=S.j.rate?['','سيء','ضعيف','عادي','منيح','ممتاز'][S.j.rate]:'';
  renderAIDay();try{renderBadge()}catch(e){}}
function mini(p,col){const c=2*Math.PI*15;return`<svg class="mring" viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="none" stroke="var(--soft)" stroke-width="4"/><circle cx="18" cy="18" r="15" fill="none" stroke="${col}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-p)}" transform="rotate(-90 18 18)"/></svg>`}
function bigRing(p,col,inner){const c=2*Math.PI*44;return`<div class="bring"><svg viewBox="0 0 100 100"><circle cx="50" cy="50" r="44" fill="none" stroke="var(--soft)" stroke-width="9"/><circle class="bv" cx="50" cy="50" r="44" fill="none" stroke="${col}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${c}" stroke-dashoffset="${c*(1-Math.min(1,p))}" transform="rotate(-90 50 50)"/></svg><div>${inner}</div></div>`}
function suggestions(it){const out=[],nm=nowM(),isT=VK===todayKey(),y=ALL[shift(VK,-1)],ys=y&&y.sum,sm=summ(it);
  const missed=isT?it.filter(x=>x.s+x.d<nm&&!S.done.includes(x.id)&&(PK.includes(x.id)||x.ty==='qada')):[];
  if(missed.length)out.push(['صلاة',missed.length===1?'لسا ما علّمت على «'+itemTitle(missed[0])+'». إذا صليتها علّم، وإذا لا صلّيها هلق.':'في '+missed.length+' صلوات مو معلّم عليهن. ابدأ فيهن قبل أي شي.']);
  if(sm.sleep!=null&&sm.sleep<360)out.push(['نوم','نمت أقل من 6 ساعات. قيلولة 20 دقيقة قبل العصر، وخفف القيمنق، ونام بكير.']);
  if(ys&&ys.pray<5)out.push(['قاعدة','مبارح فاتتك صلوات. اليوم أهم يوم: ما تفوّت يومين ورا بعض.']);
  const wg=(targets()||{water:2500}).water;if(isT&&nm>=13*60&&(S.c.waterMl||0)<wg*0.4)out.push(['مي','شربت '+((S.c.waterMl||0)/1000).toFixed(2)+' لتر من '+(wg/1000).toFixed(1)+'. اشرب كاسة هلق.']);
  const T0=targets(),ft=foodTot();if(isT&&T0&&nm>=17*60&&ft.p<T0.prot*0.6)out.push(['بروتين','باقيلك حوالي '+(T0.prot-ft.p)+' غ بروتين. علبة تونة أو 3 بيضات أو كوب عدس.']);
  if(isT&&S.c.gameA>S.game&&S.game>0)out.push(['قيمنق','تعديت حد القيمنق. سكّر هلق.']);
  if(isT&&nm>=19*60&&(S.c.steps==null||S.c.steps<stepGoal(VK)*0.6))out.push(['خطوات','هدفك '+stepGoal(VK)+' خطوة. مشوار 20 دقيقة بعد العشا بيقرّبك كتير.']);
  if(!COL&&(!G.lastOut||Date.now()-G.lastOut>7*864e5)&&Object.keys(ALL).filter(isDay).length>2)out.push(['نسخة','صار أسبوع بدون نسخة برا جوالك. من الإعدادات: «احفظ نسخة بـ Drive أو واتساب».']);
  if(!S.j.plan)out.push(['خطة','اكتب خطة «إذا... رح...» وحدة بدفتر اليوم. أقوى طريقة مثبتة لتحويل النية لفعل.']);
  return out}

/* ---------- gym ---------- */
let GV=null,LIBF='all',LIBQ='';
const prog=()=>PROGS[G.place||'home'];
function progWeek(){if(!G.progStart)return{w:1,blk:1,ph:PHASES[0]};const n=Math.max(0,Math.floor((fromKey(todayKey())-fromKey(G.progStart))/(7*864e5)));const w=n%12+1;return{w,blk:Math.floor(n/12)+1,ph:PHASES.find(p=>w>=p[0]&&w<=p[1])}}
function slotEx(pid,i){const d=prog().find(p=>p.id===pid),s=d.ex[i],sw=G.swap&&G.swap[(G.place||'home')+pid+i],base=EXL[sw||s.id];const pw=progWeek();return Object.assign({},base,{sets:pw.w===12?Math.ceil(s.sets/2):s.sets,rep:s.rep,rest:s.rest,slot:i,pid})}
function dayEx(pid){return prog().find(p=>p.id===pid).ex.map((_,i)=>slotEx(pid,i))}
const e1=(k,r)=>k&&r?k*(1+r/30):0;
function history(id){const out=[];for(const k of Object.keys(ALL).filter(isDay).sort()){const w=(k===VK?S:ALL[k]).w&&(k===VK?S:ALL[k]).w[id];if(!w)continue;const d=w.filter(s=>s&&s.d&&s.k!=null&&s.r);if(!d.length)continue;const best=d.reduce((a,s)=>e1(+s.k,+s.r)>e1(+a.k,+a.r)?s:a);out.push({k,best,e:e1(+best.k,+best.r),vol:d.reduce((a,s)=>a+s.k*s.r,0)})}return out}
function prOf(id,before){const h=history(id).filter(x=>!before||x.k<before);return h.length?h.reduce((a,x)=>x.e>a.e?x:a):null}
function lastSession(id){const ks=Object.keys(ALL).filter(k=>isDay(k)&&k<VK).sort().reverse();for(const k of ks){const w=ALL[k].w&&ALL[k].w[id];if(w&&w.some(s=>s&&s.d))return{k,w}}return null}
function suggestKg(e){const l=lastSession(e.id);if(!l)return null;const done=l.w.filter(s=>s&&s.d&&s.k!=null);if(!done.length)return null;const mk=Math.max(...done.map(s=>+s.k||0)),top=(/(\d+)-(\d+)/.exec(e.rep)||[])[2];const all=done.length>=e.sets&&top&&done.every(s=>+s.r>=+top);const inc=(e.eq||[]).includes('bb')||e.pl==='machine'?2.5:mk>=10?2:1;return{k:all?mk+inc:mk,up:!!all}}
const JV={g1:['https://www.youtube.com/watch?v=bEv6CCg2BC8','Jeff Nippard'],lb1:['https://www.youtube.com/watch?v=VL5Ab0T07e4','Jeff Nippard'],la2:['https://www.youtube.com/watch?v=JCXUYuzwNrM','Scott Herman'],g4:['https://www.youtube.com/watch?v=CAwf7n6Luuc','Scott Herman'],la4:['https://www.youtube.com/watch?v=LM8XHLYJoYs','Bret Contreras'],lb2:['https://www.youtube.com/watch?v=2C-uNgKwPLE','Scott Herman'],la3:['https://www.youtube.com/watch?v=D7KaRcUTQeE','Scott Herman']};
const JN={g2:'جيف: ظبّط قوس ظهرك أول، وامسك البار بعرض حوالي مرة ونص عرض كتافك.',ua1:'جيف: نفس قواعد البنش: قوس مريح بالظهر، ولوحي الكتف مضمومين.',ub1:'جيف: الضغط المائل كان أكتر تمرين كبّر صدره بسنة، والميل 30-45 درجة بيركز على أعلى الصدر.',ua6:'جيف: الترايسبس فوق الراس كبّر العضلة أكتر من الدفع لتحت بدراسة اعتمد عليها.',g11:'جيف: إذا بدك أكبر نمو للترايسبس، فضّل التمارين اللي فوق الراس (متل ترايسبس خلف الراس).',g16:'جيف: الرفرفة الجانبية بتشتغل تقريباً بس على الكتف الجانبي، وهو اللي بيعطيك عرض.',g1:'شوف فيديو جيف المخصص للسكوات (الرابط الأحمر).'};
const ytUrl=(e,ch)=>ch===2?'https://www.youtube.com/@ScottHermanFitness/search?query='+encodeURIComponent(e.en):ch&&JV[e.id]?JV[e.id][0]:ch?'https://www.youtube.com/@JeffNippard/search?query='+encodeURIComponent(e.en):'https://www.youtube.com/results?search_query='+encodeURIComponent(e.en+' proper form tutorial');
function ytLinks(e){return`${JN[e.id]?`<div class="jn">${JN[e.id]}</div>`:''}<div class="jn">قاعدة جيف بكل تمرين: مدى حركة كامل، وتحكّم بالنزول.</div><div class="chips" style="justify-content:center"><a class="pill yt" href="${ytUrl(e,1)}" target="_blank" rel="noopener">▶ ${JV[e.id]?'فيديو '+JV[e.id][1]:'شرح Jeff Nippard'}</a>${JV[e.id]&&JV[e.id][1]!=='Jeff Nippard'?`<a class="pill" href="https://www.youtube.com/@JeffNippard/search?query=${encodeURIComponent(e.en)}" target="_blank" rel="noopener">▶ Jeff Nippard</a>`:`<a class="pill" href="${ytUrl(e,2)}" target="_blank" rel="noopener">▶ Scott Herman</a>`}</div><p class="note" style="text-align:center;margin-top:0">كل الروابط لمدربين رجال. إذا ما طلع فيديو عند جيف (خاصة الأجهزة)، جرّب قناة سكوت هيرمان: عنده شرح «How To» لأغلب التمارين.</p>`}
function renderGym(){
  const gv=GV||S.wt,pr=prog().find(p=>p.id===gv),T0=targets(),anim=!matchMedia('(prefers-reduced-motion: reduce)').matches,pw=progWeek();
  $('#gPlace').innerHTML=Object.entries({home:'بالبيت',gym:'بالجيم'}).map(([k,v])=>`<button data-place="${k}" class="${(G.place||'home')===k?'on':''}">${v}</button>`).join('');
  {const ex0=dayEx(gv),dn=ex0.reduce((a,x)=>a+Math.min(x.sets,(S.w[x.id]||[]).filter(s=>s&&s.d).length),0),tot=ex0.reduce((a,x)=>a+x.sets,0),mins=Math.round(ex0.reduce((a,x)=>a+x.sets*(x.rest+45),0)/60);
   $('#gHero').innerHTML=`<div class="ghfig">${figure(ex0[0],anim,false)}</div><div class="ghtx"><small>${pr.dn} · ${G.place==='gym'?'بالجيم':'بالبيت'}</small><h2>تمرين ${pr.n}</h2><span>${ex0.length} تمارين · ${tot} مجموعة · حوالي ${mins} دقيقة</span><div class="xpbar"><i style="width:${tot?dn/tot*100:0}%"></i></div><button class="gogo" id="liveGo">${dn?(dn>=tot?'خلص ✓ شوف الملخص':'كمّل التمرين ▶'):'ابدأ التمرين ▶'}</button></div>`}
  $('#gTitle').textContent='تمرين '+pr.n;$('#gSub').textContent=pr.dn+' · '+pr.sub;
  $('#gDay').innerHTML=prog().map(p=>`<button data-gv="${p.id}" class="${p.id===gv?'on':''}">${p.n}</button>`).join('');
  $('#gPhase').innerHTML=`<b>الأسبوع ${pw.w} من 12 · مرحلة ${pw.ph[2]}</b><span>${pw.ph[3]}${pw.blk>1?' · الدورة '+pw.blk:''}</span><div class="xpbar sm"><i style="width:${pw.w/12*100}%"></i></div>`;
  const isGymDay=PDAY[D.getDay()];$('#gNote').textContent=isGymDay?'اليوم '+prog().find(p=>p.id===isGymDay).dn+'، يعني يوم '+prog().find(p=>p.id===isGymDay).n+'. اضغط على الرسمة لتكبر، والراحة بتبلّش لما تعلّم ✓.':'اليوم راحة من الحديد: مشي وتمدد. بتقدر تعمل التمرين إذا فاتك يوم.';
  $('#gShare').classList.toggle('hide',!dayEx(gv).some(e=>(S.w[e.id]||[]).some(s=>s&&s.d)));
  $('#gEx').innerHTML=dayEx(gv).map(e=>{const sg=suggestKg(e),w=S.w[e.id]||[],low=(/(\d+)/.exec(e.rep)||[])[1]||'',p=prOf(e.id,VK);
    const rows=Array.from({length:e.sets},(_,i)=>{const s=w[i]||{};return`<div class="set"><span>${i+1}</span><input type="number" inputmode="decimal" step="0.5" data-ex="${e.id}" data-i="${i}" data-f="k" value="${s.k??''}" placeholder="${sg?sg.k:'كغ'}" aria-label="الوزن"><input type="number" inputmode="numeric" data-ex="${e.id}" data-i="${i}" data-f="r" value="${s.r??''}" placeholder="${low||'عدّة'}" aria-label="العدّات"><button class="ck${s.d?' on':''}" data-set="${e.id}" data-i="${i}" data-rest="${e.rest}" aria-label="خلصت المجموعة"></button></div>`}).join('');
    return`<div class="ex"><button class="figb" data-exv="${e.id}" aria-label="شوف الحركة كبيرة">${figure(e,anim)}</button><div><h4>${e.ar}</h4><span class="en">${e.en}</span><div class="meta">${e.sets} × ${e.rep} · راحة ${e.rest>=120?e.rest/60+' د':e.rest+' ث'} · ${MUS[e.m]}</div>${sg?`<div class="sg">${sg.up?'زيد الوزن اليوم: '+sg.k+' كغ':'نفس الوزن ('+sg.k+' كغ) وحاول تزيد عدة'}</div>`:'<div class="sg">أول مرة: اختار وزن بتعمل فيه أقل عدد بالمدى بشكل نضيف</div>'}${p?`<div class="prl">🏆 أفضل رقم: ${p.best.k} كغ × ${p.best.r}</div>`:''}<div class="chips" style="margin-top:6px"><button class="pill sm" data-swap="${gv}:${e.slot}">بدّل التمرين</button><a class="pill sm yt" href="${ytUrl(e,1)}" target="_blank" rel="noopener">▶ ${JV[e.id]?'فيديو الشرح':'Jeff Nippard'}</a></div></div><div class="sets"><div class="set"><span>#</span><span>كغ</span><span>عدّات</span><span></span></div>${rows}</div></div>`}).join('');
  if(T0){const sg=stepGoal(VK);$('#gPlan').innerHTML=`<div><b>${T0.kcal}</b><span>سعرة باليوم</span></div><div><b>${T0.prot}</b><span>غ بروتين</span></div><div><b>${(sg/1000).toFixed(0)}k</b><span>خطوة هالأسبوع</span></div>`;
    $('#gPlanN').textContent='مؤشر كتلة الجسم '+T0.bmi.toFixed(1)+'. '+[T0.bmi>=25?'هدفك تنشيف وبناء عضل: حديد تقيل بقاعدة التقدم، وبروتين عالي، ونقص سعرات خفيف، وخطوات بتزيد كل أسبوع. الميزان ممكن ينزل ببطء بس الخصر بينزل أوضح، فقيسه كل أسبوع.':'هدفك تنشيف خفيف مع الحفاظ على العضل: بروتين عالي وحديد تقيل ونقص سعرات صغير.','هدفك الثبات: نفس السعرات تقريباً، وركّز على قوتك بالتمارين.','هدفك زيادة عضل: فائض سعرات صغير (حوالي 250)، وبروتين عالي، وزيد أوزانك كل أسبوع. إذا الخصر عم يكبر بسرعة، خفف الفائض.'][G.prof.g||0];$('#gPlanT').textContent=['تنشيف وعضل','ثبات','زيادة عضل'][G.prof.g||0]}
  $('#stepG').textContent='الهدف '+stepGoal(VK);$('#stepIn').value=S.c.steps??'';$('#bwIn').value=S.c.bw??'';$('#waistIn').value=S.c.waist??'';
  const ks=lastDays(56);const bw=ks.map(k=>{const s=sumOf(k);return s?s.bw:null});
  $('#gCharts').innerHTML=bw.some(v=>v)?`<h3 style="font-size:14px;margin:12px 0 4px">الوزن (آخر 8 أسابيع)</h3>`+chart('line',bw,ks.map((k,i)=>i%7===0?fromKey(k).getDate()+'/'+(fromKey(k).getMonth()+1):'')):'';
  const wk=weekKeys(VK),vol={};for(const k of wk){const s=k===VK?S:ALL[k];if(!s||!s.w)continue;for(const id in s.w){const e=EXL[id];if(!e)continue;vol[e.m]=(vol[e.m]||0)+(s.w[id]||[]).filter(x=>x&&x.d).length}}
  $('#gVol').innerHTML=Object.keys(MUS).map(m=>{const v=vol[m]||0;return`<div class="r"><span>${MUS[m]}</span><span class="m"><i class="${v>=10?'ok':''}" style="width:${Math.min(100,v*10)}%"></i></span><span class="n">${v}</span></div>`}).join('');
  $('#gProg').innerHTML=`<table class="tbl"><tr><th>اليوم</th><th>التمارين</th></tr>${prog().map(p=>`<tr><td><b>${p.dn}</b><br><small>${p.n}</small></td><td>${dayEx(p.id).map(e=>e.ar+' <small>('+e.sets+'×'+e.rep+')</small>').join('<br>')}</td></tr>`).join('')}</table><p class="note">البرنامج ماشي على دورات من 12 أسبوع: أساس (1-4)، بناء (5-8)، دفع (9-11)، وتخفيف (12)، وبعدها دورة جديدة أقوى. قاعدة التقدم: لما تعمل كل المجموعات بآخر المدى، زيد الوزن. الأحد والثلاثاء والجمعة راحة ومشي.</p>`;
  renderLib()}
function renderLib(){const q=norm(LIBQ),L=Object.values(EXL).filter(e=>(LIBF==='all'||e.pl===LIBF||e.m===LIBF)&&(!q||norm(e.ar+' '+e.en+' '+MUS[e.m]).includes(q)));
  $('#libF').innerHTML=[['all','الكل'],['home','بيت'],['gym','جيم'],['machine','أجهزة'],...Object.entries(MUS)].map(([k,v])=>`<button class="pill sm${LIBF===k?' pri':''}" data-libf="${k}">${v}</button>`).join('');
  $('#libN').textContent=L.length+' تمرين';
  $('#lib').innerHTML=L.map(e=>`<button class="libi" data-exv="${e.id}">${figure(e,false)}<b>${e.ar}</b><small>${PLACE[e.pl]} · ${MUS[e.m]}</small></button>`).join('')}
function checkGymDone(){const ex=dayEx(S.wt);const all=ex.every(e=>(S.w[e.id]||[]).filter(x=>x&&x.d).length>=e.sets);const it=build().it.find(x=>x.ty==='gym');if(it&&all&&!S.done.includes(it.id)){S.done.push(it.id);S.sub[it.id]=steps(it).map((_,j)=>j);toast('خلصت التمرين كله، يعطيك العافية 💪');setTimeout(()=>shareCard(S.wt),900)}}

/* ---------- timer ---------- */
let TM={end:0,iv:0};
function startTimer(sec){TM.end=Date.now()+sec*1000;$('#timer').classList.remove('hide');clearInterval(TM.iv);TM.iv=setInterval(tick,500);tick()}
function tick(){const l=Math.max(0,Math.round((TM.end-Date.now())/1000));$('#tmV').textContent=Math.floor(l/60)+':'+pad(l%60);if(l<=0){clearInterval(TM.iv);$('#tmV').textContent='يلا!';try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}setTimeout(()=>$('#timer').classList.add('hide'),4000)}}
$('#tmAdd').addEventListener('click',()=>{TM.end+=30000;tick()});$('#tmX').addEventListener('click',()=>{clearInterval(TM.iv);$('#timer').classList.add('hide')});

/* ---------- food ---------- */
let fq='';
function renderFood(){const t=foodTot(),T0=targets();
  const bar=(v,m,lab,u)=>`<div class="r"><span>${lab}</span><span class="m"><i class="${m&&v>m*1.05?'hi':m&&v>=m*.9?'ok':''}" style="width:${m?Math.min(100,v/m*100):0}%"></i></span><span class="n">${v}${m?'/'+m:''}${u}</span></div>`;
  $('#fRing').innerHTML=bigRing(T0?t.k/T0.kcal:0,t.k>(T0?T0.kcal*1.05:1e9)?'#b4532f':'#7a4b2a',`<b style="font-size:24px">${T0?Math.max(0,T0.kcal-t.k):t.k}</b><small>${T0?'سعرة باقية':'سعرة'}</small>`);$('#fTot').innerHTML=bar(t.p,T0&&T0.prot,'بروتين',' غ')+bar(t.c,T0&&T0.carb,'كربوهيدرات',' غ')+bar(t.f,T0&&T0.fat,'دهون',' غ');
  $('#fHint').textContent=T0?(t.p<T0.prot?'باقيلك '+(T0.prot-t.p)+' غ بروتين و'+Math.max(0,T0.kcal-t.k)+' سعرة.':'وصلت لهدف البروتين اليوم 👌'):'';
  const mine=(G.myFoods||[]).map((f,i)=>[f.n,'أكلاتي',f.k,f.p,'m'+i]);
  $('#fList').innerHTML=mine.concat(FOOD.map((f,i)=>[f[0],f[1],f[2],f[3],i])).filter(f=>!fq||f[0].includes(fq)).map(f=>`<button data-fi="${f[4]}"><b>${esc(f[0])}</b><span>${esc(f[1])} · ${f[2]} سعرة · ${f[3]} غ</span></button>`).join('');
  $('#fPh').innerHTML=(S.photos||[]).map((x,i)=>`<img src="${x.img}" alt="وجبة ${i+1}">`).join('');$('#fPh').classList.toggle('hide',!(S.photos||[]).length);
  $('#fLog').innerHTML=S.food.map((f,j)=>`<li><div class="t"><span>${esc(f.n)} × ${f.q}</span><span><button class="pill sm" data-fd="${j}" data-dq="-0.5">−</button> <button class="pill sm" data-fd="${j}" data-dq="0.5">+</button></span></div><span class="s">${Math.round(f.k*f.q)} سعرة · ${Math.round(f.p*f.q*10)/10} غ بروتين</span></li>`).join('')||'<li class="empty">لسا ما سجلت شي.</li>';
  const p=G.prof;$('#fProf').innerHTML=`<div class="row"><label for="pw">الوزن (كغ)</label><input id="pw" type="number" inputmode="decimal" value="${p.w??''}" style="width:90px"></div><div class="row"><label for="ph">الطول (سم)</label><input id="ph" type="number" value="${p.h??''}" style="width:90px"></div><div class="row"><label for="pa">العمر</label><input id="pa" type="number" value="${p.a??''}" style="width:90px"></div><div class="row"><label for="pact">النشاط</label><select id="pact">${[[1.2,'قاعد أغلب الوقت'],[1.375,'خفيف + حديد'],[1.55,'متوسط'],[1.725,'عالي']].map(o=>`<option value="${o[0]}"${+p.act===o[0]?' selected':''}>${o[1]}</option>`).join('')}</select></div><div class="row"><label for="pg">الهدف</label><select id="pg">${['أنشّف وأبني عضل','أثبت','أزيد عضل'].map((o,i)=>`<option value="${i}"${+p.g===i?' selected':''}>${o}</option>`).join('')}</select></div>${T0?`<p class="note">حرقك اليومي حوالي ${T0.tdee} سعرة (معادلة Mifflin-St Jeor). البروتين 1.6 غ لكل كيلو، والأبحاث لقت إن الزيادة بعده ما بتفرق كتير بالعضل. وزّعه على 3-4 وجبات. إذا وزنك ما تغير بـ3 أسابيع، غيّر السعرات 200.</p>`:''}`}
function addFood(o){S.food.push(Object.assign({q:1},o));save();renderFood();renderToday()}

/* ---------- stats ---------- */
let RNG=7;
function lastDays(n,end){const e=end||todayKey(),o=[];for(let i=n-1;i>=0;i--)o.push(shift(e,-i));return o}
function weekKeys(k){const d=fromKey(k);d.setDate(d.getDate()-d.getDay());const s=key(d);return lastDays(7,shift(s,6))}
const MET={pct:['إنجاز اليوم','line','%',null],pray:['الصلوات بوقتها','bar','',5],sleep:['النوم','line','س',7*60],steps:['الخطوات','bar','',null],bw:['الوزن','line','كغ',null],prot:['البروتين','bar','غ',null],study:['الدراسة','bar','س',null],game:['القيمنق','bar','د',null]};
function series(m,ks){return ks.map(k=>{const s=(k===VK&&S?summ(build().it):ALL[k]&&ALL[k].sum);if(!s)return null;const v=s[m];return v==null?null:m==='sleep'||m==='study'?v/60:v})}
function monthly(m){const out=[],lab=[];const t=fromKey(todayKey());for(let i=11;i>=0;i--){const d=new Date(t.getFullYear(),t.getMonth()-i,1);const pre=d.getFullYear()+'-'+pad(d.getMonth()+1);const vs=Object.keys(ALL).filter(k=>k.startsWith(pre)).map(k=>{const s=ALL[k].sum;if(!s||s[m]==null)return null;return m==='sleep'||m==='study'?s[m]/60:s[m]}).filter(v=>v!=null);out.push(vs.length?vs.reduce((a,b)=>a+b,0)/vs.length:null);lab.push(dname(d,{month:'short'}))}return[out,lab]}
function chart(type,vals,labels,o={}){const W=320,H=140,L=30,R=6,Tt=10,B=20,iw=W-L-R,ih=H-Tt-B,n=vals.length;const nums=vals.filter(v=>v!=null);if(!nums.length)return'<p class="empty">ما في بيانات لسا.</p>';
  let mx=Math.max(...nums,o.target||0),mn=type==='line'?Math.min(...nums,o.target??Infinity):0;if(type==='line'){const pd=(mx-mn)*.15||1;mx+=pd;mn=Math.max(0,mn-pd)}if(mx===mn)mx=mn+1;
  const x=i=>L+(n===1?iw/2:i*iw/(n-1)),xb=i=>L+i*iw/n,y=v=>Tt+ih-(v-mn)/(mx-mn)*ih,f=v=>Math.abs(v)>=1000?(v/1000).toFixed(1)+'k':Math.round(v*10)/10;
  let g=`<line class="ax" x1="${L}" y1="${Tt+ih}" x2="${W-R}" y2="${Tt+ih}"/><text x="${L-4}" y="${Tt+8}" text-anchor="end">${f(mx)}</text><text x="${L-4}" y="${Tt+ih}" text-anchor="end">${f(mn)}</text>`;
  if(o.target!=null)g+=`<line class="tg" x1="${L}" x2="${W-R}" y1="${y(o.target)}" y2="${y(o.target)}"/>`;
  if(type==='bar'){const bw=Math.max(2,iw/n*.66);vals.forEach((v,i)=>{if(v==null)return;g+=`<rect class="br${o.target&&v>=o.target?' g':''}" x="${xb(i)+(iw/n-bw)/2}" y="${y(v)}" width="${bw}" height="${Math.max(1,Tt+ih-y(v))}" rx="2"/>`})}
  else{let d='',pen=false;vals.forEach((v,i)=>{if(v==null){pen=false;return}d+=(pen?'L':'M')+x(i).toFixed(1)+' '+y(v).toFixed(1);pen=true});g+=`<path class="ln" d="${d}"/>`;vals.forEach((v,i)=>{if(v!=null&&n<=31)g+=`<circle class="dt" cx="${x(i)}" cy="${y(v)}" r="2.4"/>`})}
  labels.forEach((l,i)=>{if(l)g+=`<text x="${type==='bar'?xb(i)+iw/n/2:x(i)}" y="${H-5}" text-anchor="middle">${esc(l)}</text>`});
  return`<svg class="chart" viewBox="0 0 ${W} ${H}" role="img">${g}</svg>`}
function rangeKeys(){return lastDays(RNG)}
function statsData(){const ks=rangeKeys(),days=ks.filter(k=>ALL[k]&&ALL[k].sum).map(k=>ALL[k].sum),n=days.length||1;
  const s=f=>days.reduce((a,d)=>a+(f(d)||0),0),avg=(f)=>{const v=days.map(f).filter(x=>x!=null&&!isNaN(x));return v.length?v.reduce((a,b)=>a+b,0)/v.length:null};
  return{ks,days,n:days.length,pct:avg(d=>d.pct),pray:s(d=>d.pray),qada:s(d=>d.qada),study:s(d=>d.study),gym:s(d=>d.gym),sleep:avg(d=>d.sleep),steps:avg(d=>d.steps),prot:avg(d=>d.prot||null),game:s(d=>d.game),pages:s(d=>d.pages)}}
function streak(){let n=0,k=todayKey();if(!(ALL[k]&&ALL[k].sum&&ALL[k].sum.pray===5))k=shift(k,-1);while(ALL[k]&&ALL[k].sum&&ALL[k].sum.pray===5){n++;k=shift(k,-1)}return n}
function renderStats(){const d=statsData();
  $$('#rng button').forEach(b=>b.classList.toggle('on',+b.dataset.r===RNG));
  $('#sTiles').innerHTML=`<div><b>${d.pct!=null?Math.round(d.pct)+'%':'—'}</b><span>معدل الإنجاز</span></div><div><b>${d.pray}/${d.n*5}</b><span>صلوات بوقتها</span></div><div><b>${streak()}</b><span>أيام ورا بعض بالخمس</span></div><div><b>${hm(d.study)}</b><span>دراسة</span></div><div><b>${d.gym}</b><span>تمارين حديد</span></div><div><b>${d.sleep!=null?hm(d.sleep):'—'}</b><span>معدل النوم</span></div>`;
  const T0=targets();let h='';
  for(const m in MET){const[t,ty,u,tg]=MET[m];let vals,lab;if(RNG===365){[vals,lab]=monthly(m)}else{vals=series(m,d.ks);lab=d.ks.map((k,i)=>RNG===7?dname(fromKey(k),{weekday:'narrow'}):i%5===0?String(fromKey(k).getDate()):'')}
    const target=m==='sleep'?7:m==='prot'&&T0?T0.prot:m==='steps'?stepGoal(todayKey()):m==='pray'?5:null;h+=`<div class="glass card"><h3>${t}<small>${u}</small></h3>${chart(ty,vals,lab,{target})}</div>`}
  $('#sCharts').innerHTML=h;
  const wk=weekKeys(shift(todayKey(),-7))[0],wa=G.weekAI&&G.weekAI[wk];$('#wkAI').textContent=wa?wa.t:'لسا ما في تحليل. أول ما تفتح زوّادة بأسبوع جديد، بيحلل الأسبوع اللي قبله لحاله.';$('#wkS').textContent=wa?'أسبوع '+dname(fromKey(wk),{day:'numeric',month:'short'}):'';
  const all=Object.keys(ALL).filter(isDay).sort().reverse();
  $('#hist').innerHTML=all.slice(0,90).map(k=>{const s=ALL[k].sum||{},j=ALL[k].j||{};return`<li><button class="open" data-k="${k}"><span class="t"><span>${dname(fromKey(k),{weekday:'long',day:'numeric',month:'long'})}</span><span>${s.pct||0}%</span></span><span class="s">الصلوات ${s.pray||0}/5${s.qada?' · قضاء '+s.qada:''} · دراسة ${hm(s.study)}${s.sets?' · '+s.sets+' مجموعة حديد':''}${s.sleep!=null?' · نوم '+hm(s.sleep):''}${ALL[k].ai?' · فيه تحليل':''}</span>${j.next?`<span class="s" style="display:block">بكرا: ${esc(String(j.next).slice(0,70))}</span>`:''}</button></li>`}).join('')||'<li class="empty">لسا ما في أيام مسجلة.</li>'}

/* ---------- notes ---------- */
const norm=s=>String(s||'').replace(/[ً-ْـ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').toLowerCase();
let nq='';
function renderNotes(){const words=norm(nq).split(/\s+/).filter(w=>w.length>1);const items=(NOTES.items||[]).map(n=>{const t=norm(n.txt);return[n,words.length?words.filter(w=>t.includes(w)).length:1]}).filter(x=>x[1]>0).sort((a,b)=>b[1]-a[1]||b[0].t-a[0].t).map(x=>x[0]);
  $('#nlist').innerHTML=items.map(n=>`<li data-n="${esc(n.id)}"><div class="t"><span class="s">${dname(new Date(n.t),{weekday:'short',day:'numeric',month:'long',year:'numeric'})}</span><button class="pill sm" data-del="1">حذف</button></div><div style="white-space:pre-wrap">${esc(n.txt)}</div></li>`).join('')||'<li class="empty">ما في ملاحظات.</li>'}
function saveNotes(){NOTES.u=Date.now();ls.set('yawmi:notes',NOTES);queue('notes')}

/* ---------- hisn ---------- */
let hq='';
function renderHisn(){const q=norm(hq);$('#hList').innerHTML=HISN.filter(c=>!q||norm(c[1]).includes(q)||c[2].some(d=>norm(d[0]).includes(q))).map(c=>`<li><button class="open" data-open="h${c[0]}"><span class="t"><span>${esc(c[1])}</span><span class="s">${c[2].length}</span></span></button></li>`).join('')||'<li class="empty">ما في نتيجة.</li>'}

/* ---------- sheets ---------- */
const HC=id=>HISN.find(c=>c[0]===id);
const ADHKAR={morning:{n:'أذكار الصباح',w:'من بعد الفجر لطلوع الشمس',c:27},evening:{n:'أذكار المساء',w:'من بعد العصر للمغرب. وين ما في «أصبحنا» قول «أمسينا»',c:27},after:{n:'أذكار بعد الصلاة',w:'بعد السلام من كل فريضة',c:25},sleep:{n:'أذكار النوم',w:'قبل ما تنام على فراشك',c:28},wake:{n:'أذكار الاستيقاظ',w:'أول ما تصحى',c:1}};
const sheetDef=k=>{if(ADHKAR[k]){const A=ADHKAR[k];return{n:A.n,w:A.w,l:HC(A.c)[2]}}const m=/^h(\d+)$/.exec(k);if(m){const c=HC(+m[1]);return{n:c[1],w:'من حصن المسلم',l:c[2]}}return null};
const wrapP=p=>((p-1)%604+604)%604+1;
function seg(i){const a=wrapP(S.wird.start+i*G.ppp);return[a,wrapP(a+G.ppp-1)]}
let SH=null,ONB=0;
function openSheet(k){if(k==='gym'){go('gym');return}if(k==='food'){go('food');return}SH=k;$('#sheet').classList.add('on');document.body.style.overflow='hidden';drawSheet();setTimeout(()=>$('#shX').focus(),30)}
function closeSheet(){SH=null;$('#sheet').classList.remove('on');document.body.style.overflow=''}
const PRESETS=['إذا خلصت أذكار الصباح، رح أفتح المادة فوراً','إذا حسيت بدي ألعب قبل الدراسة، رح أكمل 10 دقايق أول','إذا رن منبه القيمنق، رح أطلّع بعد الماتش','إذا خلصت صلاة العصر، رح ألبس لبس الرياضة','إذا صارت 9:30، رح أحط الجوال برا الغرفة'];
function drawSheet(){if(!SH)return;const B=$('#shB');
  if(SH==='game'){drawGame();return}
  if(SH.startsWith('swap:')){const[pid,i]=SH.slice(5).split(':'),cur=slotEx(pid,+i),alts=Object.values(EXL).filter(x=>x.m===cur.m&&x.id!==cur.id&&((G.place||'home')==='gym'||x.pl==='home'));$('#shT').textContent='بدّل: '+cur.ar;B.innerHTML=`<p class="note" style="margin-top:0">تمارين لنفس العضلة (${MUS[cur.m]}). بيضل نفس عدد المجموعات والعدات.</p><div class="lib">${alts.map(x=>`<button class="libi" data-pick="${x.id}">${figure(x,false)}<b>${x.ar}</b><small>${PLACE[x.pl]}</small></button>`).join('')}</div><div class="chips"><button class="pill" data-pick="">رجّع الأصلي</button></div>`;return}
  if(SH.startsWith('ex:')){const e=Object.assign({},EXL[SH.slice(3)]);const h=history(e.id),p=h.length?h.reduce((a,x)=>x.e>a.e?x:a):null;$('#shT').textContent=e.ar;B.innerHTML=`<div class="bigfig">${figure(e,!matchMedia('(prefers-reduced-motion: reduce)').matches,true)}</div><p class="note" style="text-align:center;margin-top:4px">${e.en} · ${PLACE[e.pl]} · ${e.sets} × ${e.rep} · راحة ${e.rest>=120?e.rest/60+' دقيقة':e.rest+' ثانية'}<br>العضلة الشغالة باللون الأحمر: <b>${MUS[e.m]}</b>. الإيقاع: ادفع بقوة بثانية، وانزل بتحكم بـ2-3 ثواني.</p>${ytLinks(e)}<ul class="subl">${e.tips.map(t=>`<li style="cursor:default"><span>• ${t}</span></li>`).join('')}</ul>${e.err?`<div class="warn" style="margin-top:10px"><b>أشهر غلط:</b> ${e.err}</div>`:''}${p?`<h4 style="margin:12px 0 4px">🏆 أفضل رقم: ${p.best.k} كغ × ${p.best.r} <small style="color:var(--mut)">(${p.k})</small></h4>`+(h.length>1?chart('line',h.map(x=>Math.round(x.e)),h.map((x,i)=>i%2?'':x.k.slice(5)))+'<p class="note">الرسم: قوتك التقديرية (1RM) بكل جلسة.</p>':''):''}`;return}
  if(SH==='onb'){const st=ONB||0;$('#shT').textContent='أهلاً بزوّادة 👋';const p=G.prof,dots=`<div class="ldots">${[0,1,2,3].map(i=>`<i class="${i<st?'d':''}${i===st?' c':''}"></i>`).join('')}</div>`;
    const steps=[`<div class="onbh"><div class="bigfire">${flame(7,70)}</div><h3>زوّادتك ليومك</h3><p class="note">صلاتك، وأذكارك، وتمرينك، وأكلك، ودراستك، وكل شي بمكان واحد. دقيقة وبنظبطها إلك.</p></div><div class="row"><label for="oName">شو اسمك؟</label><input id="oName" value="${esc(G.name||'')}" placeholder="اسمك" style="width:170px"></div>`,
      `<h4 style="margin:4px 0 8px">وين ساكن؟ (لأوقات الصلاة)</h4><div class="chips">${Object.entries(CITIES).map(([k,c])=>`<button class="pill sm${(G.city||'jed')===k?' pri':''}" data-city="${k}">${c[0]}</button>`).join('')}</div><p class="note">الأوقات على طريقة أم القرى. برا السعودية ممكن تفرق دقائق عن تقويم بلدك.</p>`,
      `<h4 style="margin:4px 0 8px">جسمك (لأهداف الأكل والتمرين)</h4><div class="seg" id="oSex"><button data-sex="m" class="${p.sex!=='f'?'on':''}">ذكر</button><button data-sex="f" class="${p.sex==='f'?'on':''}">أنثى</button></div><div class="row"><label for="pw">الوزن (كغ)</label><input id="pw" type="number" inputmode="decimal" value="${p.w??''}" style="width:100px"></div><div class="row"><label for="ph">الطول (سم)</label><input id="ph" type="number" inputmode="numeric" value="${p.h??''}" style="width:100px"></div><div class="row"><label for="pa">العمر</label><input id="pa" type="number" inputmode="numeric" value="${p.a??''}" style="width:100px"></div><div class="row"><label for="pg">هدفك</label><select id="pg">${['أنشّف وأبني عضل','أثبت','أزيد عضل'].map((o,i)=>`<option value="${i}"${+p.g===i?' selected':''}>${o}</option>`).join('')}</select></div>`,
      `<h4 style="margin:4px 0 8px">وين بتتمرن؟</h4><div class="seg" id="oPlace"><button data-op="home" class="${(G.place||'home')==='home'?'on':''}">بالبيت</button><button data-op="gym" class="${G.place==='gym'?'on':''}">بالجيم</button></div><div class="row"><label for="sleepT">بتنام الساعة</label><input type="time" id="sleepT" value="${toV(G.sleep)}"></div><div class="row"><label for="extAI">الذكاء الاصطناعي المفضّل (اختياري)</label><select id="extAI">${Object.entries(EXT).map(([k,v])=>`<option value="${k}"${G.extAI===k?' selected':''}>${v[0]}</option>`).join('')}</select></div><label class="note" for="oAbout" style="display:block;margin:10px 0 6px">شي عن حالك بتحب المساعد يعرفه (اختياري)</label><textarea id="oAbout" placeholder="مثلاً: طالب، بدوّر على شغل، نومي متقلب...">${esc(G.about||'')}</textarea>`];
    B.innerHTML=dots+steps[st]+`<div class="chips" style="justify-content:space-between;margin-top:14px">${st?'<button class="pill" id="oBack">رجوع</button>':'<span></span>'}<button class="pill pri big" id="oNext" style="width:auto;min-width:160px">${st<3?'التالي ‹':'يلا نبلّش 🔥'}</button></div>`;return}
  if(SH==='photo'){$('#shT').textContent='صورة وجبتك';const nm=EXT[G.extAI||'chatgpt'][0];
    B.innerHTML=`<img src="${PHOTO.url}" class="scimg" alt=""><div class="hub" style="grid-template-columns:1fr"><button class="hubt" id="phSave"><i>🗂️</i><b>احفظها بالسجل بس</b><small>بتنحفظ بيوم اليوم، وبتقدر تحلّلها بعدين</small></button><button class="hubt" id="phExt"><i>🤖</i><b>حلّلها بـ ${nm}</b><small>بنسخلك الطلب، إنت ارفع الصورة هناك والصق الطلب، وبعدين الصق الرد هون</small></button>${G.useAI&&SAMPLE?`<button class="hubt" id="phIn"><i>⚡</i><b>حلّلها هون</b><small>بالمساعد المدمج (بيستهلك)</small></button>`:''}</div>`;return}
  if(SH==='ext'){const Q=EXTQ,E=EXT[G.extAI||'chatgpt'];$('#shT').textContent=Q.title;
    B.innerHTML=`<ol class="steps"><li><b>انسخ الطلب وافتح ${E[0]}</b> (زر واحد).</li>${Q.kind==='photo'?'<li><b>ارفع صورة الأكل</b> هناك، والصق الطلب معها.</li>':'<li><b>الصق الطلب</b> هناك وابعته.</li>'}<li><b>انسخ الرد</b> وارجع الصقه تحت.</li></ol>
    <a class="pill pri big" id="extGo" href="${E[1]}" target="_blank" rel="noopener">انسخ وافتح ${E[0]}</a>
    <details style="margin:10px 0"><summary class="note">شوف الطلب</summary><textarea readonly style="min-height:140px">${esc(Q.prompt)}</textarea></details>
    <label class="note" for="extIn" style="display:block;margin:12px 0 6px">الصق الرد هون</label><textarea id="extIn" placeholder="الصق رد الذكاء الاصطناعي..."></textarea><div class="chips"><button class="pill pri" id="extSave">احفظ الرد بزوّادة</button></div>`;return}
  if(SH==='live'){drawLive();return}
  if(SH==='share'){$('#shT').textContent='شارك تمرينك';B.innerHTML=SHARE?`<img src="${SHARE.url}" class="shimg" alt="بطاقة التمرين"><div class="chips" style="justify-content:center"><button class="pill pri" id="shDl">حمّل الصورة</button><button class="pill" id="shTx">انسخ النص</button></div><p class="note" style="text-align:center">حمّل الصورة وشاركها بالواتساب أو الستوري، أو انسخ النص.</p>`:'';return}
  if(SH==='alarms'){$('#shT').textContent='المنبّهات والتنبيهات';const R=reminders();
    B.innerHTML=`<div class="row"><label for="preP">تنبيه قبل كل صلاة</label><select id="preP">${[0,5,10,15,20].map(v=>`<option value="${v}"${(G.preP||0)===v?' selected':''}>${v?v+' دقيقة':'مطفي'}</option>`).join('')}</select></div>
    <h4 style="margin:12px 0 6px">منبّهاتي</h4>${R.map(r=>`<div class="wd"><div><b>${esc(r.n)} · ${fmt(r.t)}</b><span class="s">${(r.days||[]).length===7?'كل يوم':(r.days||[]).map(d=>DAYN[d]).join('، ')}${r.note?' · '+esc(r.note):''}</span></div><span style="display:flex;gap:6px"><button class="pill sm${r.on?' pri':''}" data-rtog="${r.id}">${r.on?'شغّال':'مطفي'}</button><button class="pill sm" data-rdel="${r.id}">حذف</button></span></div>`).join('')||'<p class="note">لسا ما في منبهات.</p>'}
    <h4 style="margin:14px 0 6px">منبّه جديد</h4><input class="in" id="rn" placeholder="شو المنبّه؟ مثلاً: شرب مي، قيام الليل، دوا، مذاكرة" style="width:100%"><div class="row"><label for="rt">الساعة</label><input type="time" id="rt" value="09:00"></div><div class="chips" id="rdays">${DAYN.map((d,i)=>`<button class="pill sm pri" data-rd="${i}">${d}</button>`).join('')}</div><input class="in" id="rnote" placeholder="ملاحظة (اختياري)" style="width:100%;margin-top:8px"><div class="chips"><button class="pill pri" id="radd">ضيف المنبّه</button></div>
    <div class="chips" style="margin-top:4px">${[['💧 مي كل ساعتين','water'],['🌙 قيام الليل','qiyam'],['📖 مراجعة دراسة','study'],['📵 الجوال برا الغرفة','phone']].map(x=>`<button class="pill sm" data-rpre="${x[1]}">${x[0]}</button>`).join('')}</div>
    ${STANDALONE&&'Notification' in window?`<div class="row"><label>إشعارات النظام</label><button class="pill sm${Notification.permission==='granted'?' pri':''}" id="notifOn">${Notification.permission==='granted'?'مفعّلة ✓':'فعّلها'}</button></div>`:''}
    <p class="note">المنبّه بيرن (اهتزاز وتنبيه بالشاشة) لما تكون زوّادة مفتوحة. على الكمبيوتر، تطبيق زوّادة بيبعت إشعار حتى لو كان مصغّر. على الجوال، إذا زوّادة مسكّرة ما بيوصل إشعار، فللمنبّهات المهمة كتير (متل الصحيان)، حطها كمان بمنبّه الجوال.</p>`;return}
  if(SH==='work'){$('#shT').textContent='شغلي';const J=Object.assign({on:false,t:'',s:540,e:1020,c:30,days:[0,1,2,3,4],sal:'',note:''},G.job||{});
    B.innerHTML=`<p class="note" style="margin-top:0">إن شاء الله تتوظف قريب. لما تشتغل، فعّل هون، وزوّادة بتحط الدوام والطريق بجدولك، وبتخفف الدراسة والقيمنق بأيام الشغل لحالها.</p>
    <div class="row"><label for="jon">أنا موظف</label><select id="jon"><option value="0"${J.on?'':' selected'}>لسا</option><option value="1"${J.on?' selected':''}>إيه</option></select></div>
    <div class="row"><label for="jt">المسمّى الوظيفي</label><input id="jt" value="${esc(J.t)}" placeholder="مثلاً: خدمة عملاء" style="width:170px"></div>
    <div class="row"><label>الدوام</label><span><input type="time" id="js" value="${toV(J.s)}"> لـ <input type="time" id="je" value="${toV(J.e)}"></span></div>
    <div class="row"><label for="jc">الطريق (دقيقة كل اتجاه)</label><input id="jc" type="number" inputmode="numeric" value="${J.c}" style="width:90px"></div>
    <label class="note" style="display:block;margin:8px 0 6px">أيام الدوام</label><div class="chips" id="jdays">${DAYN.map((d,i)=>`<button class="pill sm${J.days.includes(i)?' pri':''}" data-jd="${i}">${d}</button>`).join('')}</div>
    <div class="row"><label for="jsal">الراتب الشهري (اختياري)</label><input id="jsal" type="number" inputmode="numeric" value="${esc(J.sal)}" style="width:120px"></div>
    <label class="note" for="jnote" style="display:block;margin:10px 0 6px">ملاحظات الشغل: مهام، أسماء زملاء، أهداف</label><textarea id="jnote">${esc(J.note)}</textarea>
    <h4 style="margin:14px 0 6px">نصائح لأول شهر بالشغل</h4><ul class="subl">${['وصل قبل الدوام بـ10 دقايق كل يوم.','اكتب كل شي بيعلموك ياه بأول أسبوعين.','احفظ أسماء الزملاء والمدير.','اسأل بدل ما تخمّن، بس جمّع أسئلتك وما تقاطع كل شوي.','الصلاة بوقتها بالشغل: اسأل وين المصلى من أول يوم.','حط 10% من أول راتب على جنب، وساعد بالبيت.'].map(t=>`<li style="cursor:default"><span>• ${t}</span></li>`).join('')}</ul>`;return}
  if(SH==='water'){const T1=targets()||{water:2500},ml=S.c.waterMl||0,pc=Math.min(1,ml/T1.water);$('#shT').textContent='المي';
    B.innerHTML=`<div class="glassw"><svg viewBox="0 0 120 160" class="cup"><defs><clipPath id="cupc"><path d="M22 16h76l-9 132a8 8 0 0 1-8 7H39a8 8 0 0 1-8-7z"/></clipPath></defs><path d="M22 16h76l-9 132a8 8 0 0 1-8 7H39a8 8 0 0 1-8-7z" fill="#eef5fa" stroke="#9cc3df" stroke-width="3"/><g clip-path="url(#cupc)"><g class="wave" style="transform:translateY(${(1-pc)*140}px)"><path d="M0 18 Q15 10 30 18 T60 18 T90 18 T120 18 T150 18 T180 18 V200 H0z" fill="#6fb2e0"/><path d="M0 22 Q15 14 30 22 T60 22 T90 22 T120 22 T150 22 T180 22 V200 H0z" fill="#4a90c2" opacity=".55"/></g></g></svg><div><b style="font-size:34px">${(ml/1000).toFixed(2)}</b><span> من ${(T1.water/1000).toFixed(1)} لتر</span><p class="note">الهدف محسوب على وزنك (35 مل لكل كيلو تقريباً). زيد عليه بالأيام الحارة ويوم الحديد.</p></div></div>
    <div class="wbtn">${[150,250,500,750].map(v=>`<button class="pill" data-wml="${v}">+${v} مل</button>`).join('')}<button class="pill" data-wml="-250">−250</button></div>`;return}
  if(SH==='steps'){const g=stepGoal(VK),s=S.c.steps||0,ks=lastDays(7);$('#shT').textContent='الخطوات';
    B.innerHTML=bigRing(s/g,'#5c7a3d',`<b style="font-size:28px">${s.toLocaleString('en')}</b><small>من ${g.toLocaleString('en')}</small>`)+`<div class="row"><label for="stepIn2">خطواتي اليوم</label><input id="stepIn2" type="number" inputmode="numeric" value="${S.c.steps??''}" style="width:130px" placeholder="من تطبيق الصحة"></div><div class="wbtn">${[1000,2000,5000].map(v=>`<button class="pill sm" data-stp="${v}">+${v.toLocaleString('en')}</button>`).join('')}</div><h4 style="margin:12px 0 4px">آخر 7 أيام</h4>`+chart('bar',ks.map(k=>{const x=sumOf(k);return x?x.steps:null}),ks.map(k=>dname(fromKey(k),{weekday:'narrow'})),{target:g})+`<p class="note">الهدف بيبلّش 5,000 وبيزيد 1,000 كل أسبوع لحد 10,000. انسخ الرقم من تطبيق الصحة بجوالك (Google Fit أو Apple Health) آخر اليوم.</p>`;return}
  if(SH==='scan'){$('#shT').textContent='صحنك';B.innerHTML=SCAN?`${SCAN.img?`<img src="${SCAN.img}" class="scimg" alt="">`:''}${SCAN.items?SCAN.items.map((x,i)=>`<div class="wd"><div><b>${esc(x.name)}</b><span class="s">${esc(x.amount||'')} · ${Math.round(x.kcal)} سعرة · ب ${Math.round(x.protein)} · ك ${Math.round(x.carbs||0)} · د ${Math.round(x.fat||0)}</span></div><button class="pill sm" data-scdel="${i}">شيل</button></div>`).join('')+`<p class="note">تقدير تقريبي من الصورة. شيل اللي مو صح، أو عدّل الرقم بعدين من «اللي أكلته».</p><div class="chips"><button class="pill pri" id="scAdd">ضيف الكل (${Math.round(SCAN.items.reduce((a,x)=>a+(+x.kcal||0),0))} سعرة)</button></div>`:`<p class="aiout">${esc(SCAN.msg||'عم حلّل الصورة...')}</p>`}`:'';return}
  if(SH==='news'){$('#shT').textContent='الجديد بزوّادة';B.innerHTML=NEWS.map(n=>`<div class="wd"><div><b>${n[0]}</b><span class="s">${n[1]}</span></div></div>`).join('')+'<div class="chips"><button class="pill pri" id="newsOk">تمام، يلا</button></div>';return}
  if(SH.startsWith('item:')){const id=SH.slice(5),x=build().it.find(i=>i.id===id);if(!x){closeSheet();return}$('#shT').textContent=itemTitle(x);const sb=S.sub[id]||[];
    B.innerHTML=`<p class="note" style="margin-top:0">${fmt(x.s)}${x.d?' · '+x.d+' دقيقة':''} · ${T[x.ty][2]||''}</p><ul class="subl">${steps(x).map((s,i)=>`<li class="${sb.includes(i)?'on':''}" data-s="${i}"><span class="ck${sb.includes(i)?' on':''}"></span><span>${esc(s)}</span></li>`).join('')}</ul>${OPEN[x.ty]?`<div class="chips" style="flex-wrap:wrap">${OPEN[x.ty].map(o=>`<button class="pill" data-open="${o}">${ONAME[o]}</button>`).join('')}</div>`:''}<div class="chips"><button class="pill pri" data-main="${id}">${S.done.includes(id)?'رجّعها مو مخلّصة':'خلصتها كلها ✓'}</button></div>`;return}
  if(SH==='wird'){$('#shT').textContent='وردي اليوم';
    B.innerHTML=`<p class="note" style="margin-top:0">كل صلاة إلها ${G.ppp===1?'صفحة':G.ppp+' صفحات'} من مصحف المدينة. لما تعلّم «قرأتها» الورد بيتقدم لحاله.</p>`+PK.map((p,i)=>{const[a,b]=seg(i),pi=pageInfo(a),dn=S.wird.done.includes(i);return`<div class="wd"><div><b>بعد ${PN[p]}: ص ${a}${b!==a?'-'+b:''}</b><span class="s">${esc(pi.s)} · الجزء ${pi.j}</span></div><button class="pill${dn?' pri':''}" data-wi="${i}">${dn?'قرأتها ✓':'قرأتها'}</button></div>`}).join('')+`<div class="chips"><a class="pill pri" style="display:inline-flex;align-items:center;text-decoration:none" href="https://quran.ksu.edu.sa/index.php?l=ar" target="_blank" rel="noopener">افتح المصحف (جامعة الملك سعود)</a></div><p class="note">بالموقع اختار «الصفحة» واكتب الرقم. صور الصفحات من مجمع الملك فهد، وفيه تفسير السعدي والميسر.</p><div class="row"><label for="wp">الورد الجاي بيبلّش من صفحة</label><input type="number" id="wp" min="1" max="604" value="${G.wp}" style="width:90px"></div><div class="row"><label for="ppp">صفحات بعد كل صلاة</label><select id="ppp">${[[1,'1 (5 باليوم)'],[2,'2 (نص جزء)'],[4,'4 (جزء)']].map(o=>`<option value="${o[0]}"${G.ppp===o[0]?' selected':''}>${o[1]}</option>`).join('')}</select></div>`;return}
  if(SH==='journal'){$('#shT').textContent='دفتر اليوم';
    B.innerHTML=`<label class="note" style="display:block;margin:0 0 6px">كيف كان يومك؟</label><div class="seg" id="rate">${['سيء','ضعيف','عادي','منيح','ممتاز'].map((r,i)=>`<button data-r="${i+1}" class="${S.j.rate===i+1?'on':''}">${r}</button>`).join('')}</div>
    <label class="note" for="j-plan" style="display:block;margin:12px 0 6px">خطتي: «إذا صار... رح أعمل...»</label><textarea id="j-plan" data-j="plan">${esc(S.j.plan||'')}</textarea><div class="chips">${PRESETS.map((p,i)=>`<button class="pill sm" data-pi="${i}">${esc(p)}</button>`).join('')}</div>
    ${[['win','شو نجحت فيه اليوم؟'],['miss','شو اللي ما زبط، وليش؟'],['next','أهم شي لبكرا'],['note','ملاحظات حرة']].map(f=>`<label class="note" for="j-${f[0]}" style="display:block;margin:12px 0 6px">${f[1]}</label><textarea id="j-${f[0]}" data-j="${f[0]}">${esc(S.j[f[0]]||'')}</textarea>`).join('')}`;return}
  if(SH==='settings'){$('#shT').textContent='الإعدادات';
    B.innerHTML=`<div class="row"><label>نوع اليوم</label><div class="seg" id="mode" style="min-width:220px">${Object.keys(MODE).map(m=>`<button data-m="${m}" class="${S.mode===m?'on':''}">${MODE[m].n}</button>`).join('')}</div></div>
    <div class="row"><label for="uname">اسمك</label><input id="uname" value="${esc(G.name||'')}" style="width:150px"></div>
    <div class="row"><label for="city">المدينة</label><select id="city">${Object.entries(CITIES).map(([k,c])=>`<option value="${k}"${(G.city||'jed')===k?' selected':''}>${c[0]}</option>`).join('')}</select></div>
    <div class="row"><label for="wake">صحيت الساعة</label><span><input type="time" id="wake" value="${toV(S.wake)}"> <button class="pill sm" id="wakeNow">هلق</button></span></div>
    <div class="row"><label for="slept">نمت مبارح الساعة</label><input type="time" id="slept" value="${S.slept!=null?toV(S.slept):''}"></div>
    <div class="row"><label for="sleepT">موعد النوم</label><input type="time" id="sleepT" value="${toV(S.sleepT)}"></div>
    <div class="row"><label for="gym">رياضة اليوم</label><select id="gym"><option value="1"${S.gym?' selected':''}>حديد</option><option value="0"${S.gym?'':' selected'}>راحة ومشي</option></select></div>
    <div class="row"><label for="wt">تمرين اليوم</label><select id="wt">${prog().map(p=>`<option value="${p.id}"${S.wt===p.id?' selected':''}>${p.n}</option>`).join('')}</select></div>
    <div class="row"><label for="game">حد القيمنق</label><select id="game">${[0,30,60,90,120].map(v=>`<option value="${v}"${S.game===v?' selected':''}>${v?v+' دقيقة':'ولا دقيقة'}</option>`).join('')}</select></div>
    ${S.mode==='lec'?`<div class="row"><label for="lecS">المحاضرة</label><span><input type="time" id="lecS" value="${toV(S.lecS)}"> <select id="lecD">${[60,90,120,180].map(v=>`<option value="${v}"${S.lecD===v?' selected':''}>${v} د</option>`).join('')}</select></span></div>`:''}
    <div class="row"><label for="dayStart">اليوم الجديد بيبلّش</label><select id="dayStart"><option value="0"${!G.dayStart?' selected':''}>12 بالليل</option><option value="3"${G.dayStart===3?' selected':''}>3 الفجر</option></select></div>
    <div class="row"><label for="extAI">الذكاء الاصطناعي المفضّل</label><select id="extAI">${Object.entries(EXT).map(([k,v])=>`<option value="${k}"${G.extAI===k?' selected':''}>${v[0]}</option>`).join('')}</select></div>
    <div class="row"><label for="useAI">المساعد المدمج (Claude، بيستهلك)</label><select id="useAI"><option value="0"${G.useAI?'':' selected'}>مطفي</option><option value="1"${G.useAI?' selected':''}>شغّال</option></select></div>
    <div class="row"><label for="autoAI">تحليل تلقائي يومي وأسبوعي (مع المدمج)</label><select id="autoAI"><option value="1"${G.autoAI?' selected':''}>شغّال</option><option value="0"${G.autoAI?'':' selected'}>مطفي</option></select></div>
    <h4 style="margin:14px 0 4px">النسخ الاحتياطية</h4><p class="note" style="margin:0 0 6px">زوّادة بتعمل نسخة لحالها كل يوم، وبتحتفظ بآخر 7 نسخ.</p>${listBackups().map(b=>`<div class="row"><span>${dname(new Date(b.at),{weekday:'long',day:'numeric',month:'short'})} <small class="s" style="color:var(--mut)">· ${b.n} يوم</small></span><button class="pill sm" data-bk="${b.id}">رجّعها</button></div>`).join('')||'<p class="note">لسا ما في نسخ.</p>'}
    <div class="row"><button class="pill sm pri" id="bkShare">احفظ نسخة بـ Drive أو واتساب أو تيليجرام</button></div><p class="note" style="margin:0">${G.lastOut?'آخر نسخة برا الجهاز: '+dname(new Date(G.lastOut),{weekday:'long',day:'numeric',month:'short'}):'لسا ما حفظت نسخة برا الجهاز.'} بترجعها من «رجّع من ملف».</p>
    <div class="row"><button class="pill sm" id="bkNow">اعمل نسخة هلق</button><label class="pill sm" style="display:inline-flex;align-items:center;cursor:pointer">رجّع من ملف<input type="file" id="restore" accept="application/json,.json" class="hide"></label></div>
    ${DESK&&DESK.notification?`<div class="row"><label>تنبيهات الصلاة على الكمبيوتر</label><button class="pill sm" id="deskPerm">فعّلها</button></div>`:''}
    <div class="row"><button class="pill" id="reset">رجّع جدول اليوم للأصل</button></div>
    <p class="note">${esc(syncMsg)}. إذا اليوم بيبلّش 12 بالليل وسهرت بعدها، الوتر وأذكار النوم بينحسبوا على اليوم الجديد.</p>`;return}
  if(SH==='install'&&STANDALONE){$('#shT').textContent='نزّل زوّادة كتطبيق';B.innerHTML=`<p class="note" style="margin-top:0">زوّادة بتشتغل كتطبيق كامل، مجانية وبدون إنترنت، وبياناتك على جهازك.</p><h4 style="margin:6px 0">أندرويد (Chrome)</h4><ol><li>اضغط زر «⬇ نزّل التطبيق» إذا طلعلك، أو النقاط التلاتة ثم «تثبيت التطبيق».</li><li>بتطلع أيقونة زوّادة، وبتفتح بشاشة كاملة.</li></ol><h4 style="margin:6px 0">آيفون (Safari)</h4><ol><li>زر المشاركة ⬆️.</li><li>«إضافة إلى الشاشة الرئيسية».</li></ol><h4 style="margin:6px 0">ويندوز وماك (Chrome أو Edge)</h4><ol><li>بشريط العنوان فوق، اضغط أيقونة التثبيت ⊕ أو «تثبيت زوّادة».</li><li>بتصير تطبيق بنافذة لحاله.</li></ol><p class="note">مهم: احفظ نسخة احتياطية كل أسبوع من الإعدادات (Drive أو واتساب أو تيليجرام)، لأن بياناتك على جهازك.</p>`;return}
  if(SH==='install'){$('#shT').textContent='نزّل زوّادة على جوالك';
    B.innerHTML=`<h4 style="margin:6px 0">آيفون</h4><ol><li>افتح رابط زوّادة بـ Safari، وسجّل دخولك على Claude.</li><li>اضغط زر المشاركة (المربع مع السهم لفوق).</li><li>اختار «إضافة إلى الشاشة الرئيسية»، واكتب الاسم زوّادة.</li></ol><h4 style="margin:6px 0">أندرويد</h4><ol><li>افتحه بـ Chrome وسجّل دخولك.</li><li>اضغط النقاط التلاتة فوق.</li><li>اختار «إضافة إلى الشاشة الرئيسية».</li></ol><h4 style="margin:6px 0">الكمبيوتر (ويندوز وماك)</h4><ol><li>نزّل تطبيق Claude للكمبيوتر من claude.ai/download وسجّل دخولك.</li><li>افتح زوّادة جوا تطبيق Claude.</li><li>اضغط زر «⬇ نزّل التطبيق» فوق، أو «Install as app» من قائمة الصفحة.</li></ol><p>بتصير تطبيق إله نافذة وأيقونة لحاله، وبتشتغل بملء الشاشة، وبيوصلك منها إشعار وقت الصلاة والمنبّهات.</p><p class="note">بياناتك محفوظة على حسابك، فبتشوف نفس الشي على الجوال والكمبيوتر.</p>`;return}
  const A=sheetDef(SH);if(!A){closeSheet();return}const st=S.dk[SH]||{};$('#shT').textContent=A.n;const left=A.l.reduce((a,d,i)=>a+Math.max(0,d[1]-(st[i]||0)),0);
  B.innerHTML=`<p class="note" style="margin-top:0">${esc(A.w)} · اضغط الزر كل ما تقول الذكر.${left?'':' <b>خلصتها كلها، تقبل الله.</b>'}</p>`+A.l.map((d,i)=>{const n=st[i]||0,fin=n>=d[1];return`<div class="dk${fin?' fin':''}"><p>${esc(d[0])}</p><button class="tap" data-di="${i}">${fin?'تم ✓':d[1]>1?'باقي '+(d[1]-n)+' من '+d[1]:'قلتها'}</button></div>`}).join('')+`<p class="note">من «حصن المسلم» للشيخ سعيد بن علي بن وهف القحطاني. <button class="pill sm" data-reset="1">صفّر العداد</button></p>`}

/* ---------- AI ---------- */
let SAMPLE=null,aiBusy=false;
let SYS='';function mkSYS(){const p=G.prof,c=CITIES[G.city||'jed'];return 'إنت مساعد شخصي داخل تطبيق اسمه زوّادة. المستخدم: '+(G.name||'مستخدم')+'، عمره '+(p.a||'')+'، عايش بـ'+c[0]+'، وزنه '+(p.w||'?')+' وطوله '+(p.h||'?')+'، بيتمرن '+(G.place==='gym'?'بالجيم':'بالبيت')+' 4 أيام، هدفه '+['تنشيف وبناء عضل','ثبات','زيادة عضل'][p.g||0]+'.'+(G.about?' عن حاله: '+G.about+'.':'')+' الدين أولويته.'}
const SYS_TAIL=' رد بلهجة شامية-سعودية بسيطة، عملي ومباشر وصادق، بدون مدح زايد. استخدم الأرقام من البيانات. بالأمور الدينية اعتمد مصادر سعودية (ابن باز، ابن عثيمين، حصن المسلم) ولا تفتي. لا تعطي نصائح طبية مفصلة. خلي الرد قصير: 3-6 نقاط، كل نقطة سطر أو سطرين، بدون جداول وبدون عناوين.';
function ctx(ks){return ks.filter(k=>ALL[k]&&ALL[k].sum).map(k=>({day:k,...ALL[k].sum,plan:(ALL[k].j||{}).plan||'',miss:(ALL[k].j||{}).miss||'',win:(ALL[k].j||{}).win||''}))}
async function ask(prompt,out){if(!SAMPLE)throw{code:'not_granted'};const r=await SAMPLE(prompt,{modelTier:'default',onText:out?({text})=>{out.textContent=text}:undefined});return r.text}
const EXT={chatgpt:['ChatGPT','https://chatgpt.com/'],gemini:['Gemini','https://gemini.google.com/app'],claude:['Claude','https://claude.ai/new'],copilot:['Copilot','https://copilot.microsoft.com/']};
let EXTQ=null;
function extOpen(title,prompt,kind,img){EXTQ={title,prompt,kind,img};openSheet('ext')}
function renderAIDay(){if(!G.useAI){$('#aiDayS').textContent='بـ '+EXT[G.extAI||'chatgpt'][0];const y=shift(VK,-1),a2=ALL[VK]&&ALL[VK].aiToday||ALL[y]&&ALL[y].ai;$('#aiDayB').innerHTML=(a2?`<div class="aiout">${esc(a2)}</div>`:'')+`<p class="note" style="margin:0 0 6px">اختار سؤال، وزوّادة بتكتبلك الطلب مع بياناتك وبتنسخه. الصقه بـ ${EXT[G.extAI||'chatgpt'][0]}، وبعدين الصق الرد هون.</p>`;$('#aiAsk').classList.remove('hide');$('#aiQ').placeholder='اكتب سؤالك، أو اختار واحد من فوق';return}const y=shift(VK,-1),a=ALL[VK]&&ALL[VK].aiToday||ALL[y]&&ALL[y].ai;$('#aiDayS').textContent=SAMPLE?'':'مو متاح هون';
  $('#aiDayB').innerHTML=a?`<div class="aiout">${esc(a)}</div><p class="note">تحليل يوم ${dname(fromKey(y),{weekday:'long'})} (مبارح).</p>`:`<p class="note" style="margin:0">${SAMPLE?'أول ما يكون عندك يوم مسجّل، بكتبلك كل يوم تحليل ليوم مبارح لحالي.':'المساعد بيشتغل لما تفتح زوّادة من Claude.'}</p>`;$('#aiAsk').classList.toggle('hide',!SAMPLE)}
async function autoAI(){if(!SAMPLE||!G.useAI||!G.autoAI||aiBusy)return;const tk=todayKey(),y=shift(tk,-1);
  if(ALL[y]&&ALL[y].sum&&!ALL[y].ai&&!G.aiTried[y]){G.aiTried[y]=1;saveG();aiBusy=true;try{const t=await ask((mkSYS()+SYS_TAIL)+'\n\nحلل يوم مبارح ('+y+') مقارنة بالأيام اللي قبله، وقلّي أهم 3 شغلات: شو زبط، شو المشكلة، وشو أعمل اليوم بالزبط.\nالبيانات (JSON):\n'+JSON.stringify(ctx(lastDays(7,y))));if(t){ALL[y].ai=t;ls.set(LS+y,ALL[y]);queue(y);renderAIDay()}}catch(e){}finally{aiBusy=false}}
  const wk=weekKeys(shift(tk,-7))[0];if(!G.weekAI[wk]&&ctx(weekKeys(wk)).length>=3&&!G.aiTried['w'+wk]){G.aiTried['w'+wk]=1;saveG();aiBusy=true;try{const t=await ask((mkSYS()+SYS_TAIL)+'\n\nحلل الأسبوع ('+wk+' لـ'+shift(wk,6)+') كامل: الصلوات، النوم، الدراسة، الحديد، الأكل والبروتين، الخطوات، القيمنق. قلّي شو تحسن، شو المشكلة المتكررة، وأهم تغيير واحد للأسبوع الجاي.\nالبيانات:\n'+JSON.stringify(ctx(weekKeys(wk)))+'\nالأسبوع اللي قبله:\n'+JSON.stringify(ctx(weekKeys(shift(wk,-7)))));if(t){G.weekAI[wk]={t,at:Date.now()};saveG()}}catch(e){}finally{aiBusy=false}}}
(async()=>{try{if(!window.claude||typeof claude.use!=='function')return;SAMPLE=await claude.use('sample');renderAIDay();await Promise.race([syncReady,new Promise(r=>setTimeout(r,5000))]);setTimeout(autoAI,1500)}catch(e){}})();

/* ---------- export ---------- */
let DL=null;(async()=>{try{if(window.claude&&claude.use)DL=await claude.use('downloads')}catch(e){}})();
const STANDALONE=!window.claude;
async function saveFile(name,data){if(!DL){try{const b=data instanceof Blob?data:new Blob([data]);const u=URL.createObjectURL(b),el=document.createElement('a');el.href=u;el.download=name;document.body.appendChild(el);el.click();el.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('تم ✓');return true}catch(e){toast('ما تم التحميل');return false}}try{await DL.save({filename:name,data});toast('تم ✓');return true}catch(e){toast('ما تم التحميل');return false}}
const COLS=[['day','اليوم'],['pct','الإنجاز%'],['pray','صلوات بوقتها'],['qada','قضاء'],['study','دراسة (د)'],['skill','مهارة (د)'],['job','وظائف'],['sets','مجموعات حديد'],['steps','خطوات'],['sleep','نوم (د)'],['bw','وزن'],['waist','خصر'],['kcal','سعرات'],['prot','بروتين'],['water','مي'],['pages','صفحات قرآن'],['game','قيمنق (د)'],['rate','تقييم']];
function csv(ks){const rows=[COLS.map(c=>c[1]).join(',')];for(const k of ks){const s=ALL[k]&&ALL[k].sum;if(!s)continue;rows.push(COLS.map(c=>c[0]==='day'?k:(s[c[0]]??'')).join(','))}return'﻿'+rows.join('\n')}
function loadLib(src){return new Promise((res,rej)=>{if(document.querySelector('script[src="'+src+'"]'))return res();const s=document.createElement('script');s.src=src;s.onload=res;s.onerror=rej;document.head.appendChild(s)})}
async function makePDF(){const btn=$('#pdf');btn.disabled=true;btn.textContent='عم جهّز...';try{
  const d=statsData(),T0=targets(),R={7:'آخر أسبوع',30:'آخر شهر',365:'آخر سنة'}[RNG];let ch='';
  for(const m in MET){const[t,ty]=MET[m];let vals,lab;if(RNG===365)[vals,lab]=monthly(m);else{vals=series(m,d.ks);lab=d.ks.map((k,i)=>RNG===7?dname(fromKey(k),{weekday:'short'}):i%5===0?String(fromKey(k).getDate()):'')}ch+=`<div style="width:48%;display:inline-block;vertical-align:top;margin:0 1% 10px"><b>${t}</b>${chart(ty,vals,lab,{target:m==='sleep'?7:m==='prot'&&T0?T0.prot:null})}</div>`}
  const rows=d.ks.filter(k=>ALL[k]&&ALL[k].sum).map(k=>{const s=ALL[k].sum;return`<tr><td>${k}</td><td>${s.pct}%</td><td>${s.pray}/5</td><td>${hm(s.study)}</td><td>${s.sets||0}</td><td>${s.sleep!=null?hm(s.sleep):'-'}</td><td>${s.steps??'-'}</td><td>${s.prot||'-'}</td></tr>`}).join('');
  const wk=weekKeys(shift(todayKey(),-7))[0],wa=G.weekAI&&G.weekAI[wk];
  $('#rep').innerHTML=`<h1>زوّادة · تقرير ${R}</h1><p>${esc(G.name||'')} · ${dname(new Date(),{day:'numeric',month:'long',year:'numeric'})}</p><h2>الملخص</h2><table><tr><td>معدل الإنجاز</td><td>${d.pct!=null?Math.round(d.pct)+'%':'-'}</td><td>صلوات بوقتها</td><td>${d.pray} من ${d.n*5}</td></tr><tr><td>قضاء</td><td>${d.qada}</td><td>دراسة</td><td>${hm(d.study)}</td></tr><tr><td>تمارين حديد</td><td>${d.gym}</td><td>معدل النوم</td><td>${d.sleep!=null?hm(d.sleep):'-'}</td></tr><tr><td>معدل الخطوات</td><td>${d.steps!=null?Math.round(d.steps):'-'}</td><td>معدل البروتين</td><td>${d.prot!=null?Math.round(d.prot)+' غ':'-'}</td></tr><tr><td>صفحات قرآن</td><td>${d.pages}</td><td>قيمنق</td><td>${hm(d.game)}</td></tr></table><h2>الرسومات</h2>${ch}${RNG<=31?`<h2>كل يوم</h2><table><tr><th>اليوم</th><th>إنجاز</th><th>صلوات</th><th>دراسة</th><th>مجموعات</th><th>نوم</th><th>خطوات</th><th>بروتين</th></tr>${rows}</table>`:''}${wa?`<h2>تحليل المساعد للأسبوع</h2><p style="white-space:pre-wrap">${esc(wa.t)}</p>`:''}`;
  await loadLib('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');await loadLib('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
  const cv=await html2canvas($('#rep'),{scale:2,backgroundColor:'#fffdf8'});const pdf=new jspdf.jsPDF('p','pt','a4'),pw=595.28,ph=841.89,ih=cv.height*pw/cv.width;
  let y=0;while(y<ih){if(y>0)pdf.addPage();pdf.addImage(cv,'JPEG',0,-y,pw,ih,undefined,'FAST');y+=ph}
  await saveFile('zawwada-'+todayKey()+'.pdf',pdf.output('blob'))}catch(e){toast('ما قدرت أعمل الـ PDF هلق')}finally{btn.disabled=false;btn.textContent='تقرير PDF';$('#rep').innerHTML=''}}

/* ---------- routing ---------- */
const VIEWS=['today','gym','food','stats','more','hisn','notes','guide'];
function go(v){if(!VIEWS.includes(v))v='today';for(const x of VIEWS){const el=$('#v-'+x);el.classList.toggle('on',x===v);if(x===v){el.classList.remove('enter');void el.offsetWidth;el.classList.add('enter')}}const tb=['hisn','notes','guide'].includes(v)?'more':v;$$('.tabbar button').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===tb));
  if(v==='gym')renderGym();if(v==='food')renderFood();if(v==='stats')renderStats();if(v==='notes')renderNotes();if(v==='hisn')renderHisn();if(v==='more')setSync(syncMsg);
  try{history.replaceState(null,'','#'+v)}catch(e){}window.scrollTo({top:0})}
function cur(){return(VIEWS.find(v=>$('#v-'+v).classList.contains('on')))||'today'}
function renderAll(){renderToday();const v=cur();if(v!=='today')go(v)}
function goDay(k){VK=k;GV=null;load();renderToday();const v=cur();if(v==='gym')renderGym();if(v==='food')renderFood()}


/* ---------- backups ---------- */
const BK='yawmi:bk';
function listBackups(){return ls.get(BK,[]).slice().sort((x,y)=>y.at-x.at)}
function makeBackup(manual){const id=todayKey()+(manual?'-'+Date.now().toString(36):'');const data={days:ALL,notes:NOTES,settings:Object.assign({},G,{weekAI:{}})};const txt=JSON.stringify(data);
  try{localStorage.setItem('yawmi:bkd:'+id,txt)}catch(e){}let l=ls.get(BK,[]).filter(b=>b.id!==id);l.push({id,at:Date.now(),n:Object.keys(ALL).filter(isDay).length});l.sort((x,y)=>y.at-x.at);
  for(const old of l.slice(7)){try{localStorage.removeItem('yawmi:bkd:'+old.id)}catch(e){}if(COL)COL.doc('backup-'+old.id).delete().catch(()=>{})}l=l.slice(0,7);ls.set(BK,l);
  if(COL&&txt.length<240000)COL.doc('backup-'+id).set({at:Date.now(),data:txt}).catch(()=>{});G.lastBk=todayKey();saveG();return id}
async function restoreBackup(id){let txt=null;try{txt=localStorage.getItem('yawmi:bkd:'+id)}catch(e){}if(!txt&&COL){try{const d=await COL.doc('backup-'+id).get();if(d.exists)txt=d.data().data}catch(e){}}if(!txt){toast('ما لقيت النسخة');return}
  makeBackup(true);const o=JSON.parse(txt);for(const k of Object.keys(ALL))if(isDay(k)&&!o.days[k]){delete ALL[k];try{localStorage.removeItem(LS+k)}catch(e){}}
  for(const k in o.days){ALL[k]=Object.assign(o.days[k],{u:Date.now()});ls.set(LS+k,ALL[k]);queue(k)}NOTES=Object.assign(o.notes||{items:[]},{u:Date.now()});saveNotes();load();renderAll();toast('رجعت النسخة ✓ (وعملت نسخة من الحالي قبلها)')}
function autoBackup(){if(G.lastBk!==todayKey()&&Object.keys(ALL).some(isDay))makeBackup(false)}
async function shareBackup(){const txt=JSON.stringify({days:ALL,notes:NOTES,settings:G,app:'zawwada',at:Date.now()}),name='zawwada-backup-'+todayKey()+'.json',f=new File([txt],name,{type:'application/json'});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'نسخة زوّادة الاحتياطية'});G.lastOut=Date.now();saveG();toast('انشاركت ✓');return}}catch(e){if(e&&e.name==='AbortError')return}
  const ok=await saveFile(name,new Blob([txt],{type:'application/json'}));if(ok){G.lastOut=Date.now();saveG()}}
/* ---------- what's new ---------- */
const VERSION='3.4';
const NEWS=[['زوّادة لكل الناس','صار في ترحيب بأول مرة: الاسم، والمدينة (23 مدينة لأوقات الصلاة)، والجسم، ومكان التمرين. والدليل صار عام لأي حدا.'],['زر تحميل للكمبيوتر','فوق بنسخة الكمبيوتر: «⬇ نزّل التطبيق».'],['الرئيسية صارت لوحة تحكم','12 مربع لكل شي: الصلاة، الأذكار، الورد، التمرين، الأكل، المي، الخطوات، الدراسة، الدفتر، المنبّهات، شغلي، ملاحظاتي.'],['وضع التمرين الحي','اضغط «ابدأ التمرين»: تمرين تمرين بشاشة كبيرة، رسمة متحركة، أزرار + و −، مؤقت راحة بحلقة، وكلام حماسي.'],['بدون استهلاك','زوّادة صارت تشتغل بلا ذكاء اصطناعي. للتحليل بتكتبلك الطلب وبتنسخه لـ ChatGPT أو غيره، وإنت بتلصق الرد بزوّادة. صورة الأكل بتنحفظ بالسجل كمان.'],['منبّهات وتنبيهات','زر الجرس فوق: منبّهات إلك بأيام وساعات، وتنبيه قبل كل صلاة.'],['شغلي','زر الشنطة فوق: لما تتوظف، بتحط دوامك وزوّادة بترتب يومك حواليه.'],['دليل الحياة أكبر','أقسام جديدة: إدارة الوقت، الضغط النفسي، المظهر، أخلاق الشغل، الصيام والمواسم، الأمان الرقمي، الأهداف السنوية.'],['فيديوهات لكل تمرين','فيديو مخصص للتمارين الأساسية، ولباقي التمارين بحث بقناتي جيف نيبارد وسكوت هيرمان. كلهم مدربين رجال.'],['مكتبة 48 تمرين','بيت وجيم وأجهزة (Leg Press، Lat Pulldown، Pec Deck، كيبل...)، كل واحد برسمة متحركة والعضلة ملونة، وأشهر غلط، وأفضل رقم إلك مع رسم تطورك.'],['برنامج بالبيت أو بالجيم','4 أيام، ماشي على دورات 12 أسبوع (أساس، بناء، دفع، تخفيف)، وبتقدر تبدّل أي تمرين بتمرين لنفس العضلة.'],['صوّر أكلك','متل Cal AI: صوّر صحنك وبيقدّر السعرات والبروتين والكربوهيدرات والدهون.'],['المي والخطوات','كاسة بتتعبّى وهدف محسوب على وزنك، وحلقة خطوات مع رسم أسبوعي.'],['رسومات تمارين أوضح','جسم بنسب حقيقية، وإيقاع الحركة (دفع سريع ونزول بتحكم)، والعضلة الشغالة باللون الأحمر. اضغط على الرسمة لتكبر.'],['نسخ احتياطية تلقائية','كل يوم نسخة، وبترجع أي وحدة من آخر 7 من الإعدادات.'],['الدليل صار عملاق','أقسام جديدة: الدراسة الذكية، الإنجليزي، البرمجة، الشغل خطوة بخطوة، المصاري، التركيز، الخشوع، الأكل الشامي والسعودي، وبحث جوا الدليل.'],['تنبيه الصلاة','لما يجي وقت الصلاة وزوّادة مفتوحة بيطلعلك تنبيه، وعلى الكمبيوتر إشعار.'],['ملء الشاشة ونسخة كمبيوتر','زر ملء الشاشة فوق، وعلى الكمبيوتر شريط جانبي وتطبيق بينزل من تطبيق Claude.']];
/* ---------- desktop app ---------- */
let DESK=null;
function iconData(){const c=document.createElement('canvas');c.width=c.height=256;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,0,256);g.addColorStop(0,'#2e2924');g.addColorStop(1,'#050404');x.fillStyle=g;x.beginPath();x.moveTo(128,8);x.bezierCurveTo(222,8,248,34,248,128);x.bezierCurveTo(248,222,222,248,128,248);x.bezierCurveTo(34,248,8,222,8,128);x.bezierCurveTo(8,34,34,8,128,8);x.fill();
  const s=x.createLinearGradient(50,50,206,206);s.addColorStop(0,'#ffe2a6');s.addColorStop(.5,'#f0a35e');s.addColorStop(1,'#b8402a');x.fillStyle=s;x.beginPath();const P=[[0,-80],[21,-21],[80,0],[21,21],[0,80],[-21,21],[-80,0],[-21,-21]];P.forEach((p,i)=>i?x.lineTo(128+p[0],128+p[1]):x.moveTo(128+p[0],128+p[1]));x.closePath();x.fill();x.fillStyle='#141210';x.beginPath();x.arc(128,128,16,0,7);x.fill();return c.toDataURL('image/png')}
(async()=>{try{if(!window.claude||!claude.use)return;DESK=await claude.use('desktop');if(!DESK)return;
  if(DESK.app&&DESK.app.dock){DESK.app.dock.setIcon(iconData()).catch(()=>{});DESK.window.setOptions({titleBarStyle:'hiddenInset',dragHeight:40,width:1240,height:860,minWidth:420,minHeight:600,backgroundColor:'#fbf7f0'}).catch(()=>{});document.documentElement.classList.add('desk');deskTray()}
  else if(DESK.install){const st=await DESK.install.state();if(st==='available'){$('#deskInst').classList.remove('hide');$('#dlTop').dataset.can='1'}}}catch(e){}})();
async function deskTray(){if(!DESK||!DESK.tray)return;try{if(await DESK.permissions.state('menu-bar')!=='granted')return;const nm=nowM();let nx=PK.find(p=>P[p]>nm);const title=nx?PN[nx]+' '+fmt(P[nx]).replace(/ [صم]$/,''):'زوّادة';await DESK.tray.set({title,toolTip:'زوّادة · الصلاة الجاية',menu:[{label:'افتح زوّادة',click:()=>DESK.window.show()}]})}catch(e){}}
/* ---------- reminders ---------- */
const DAYN=['أحد','إثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];
function reminders(){return G.rem||[]}
function checkReminders(){if(VK!==todayKey())return;const nm=nowM(),k=ksa(),dow=fromKey(todayKey()).getDay();
  for(const r of reminders()){if(!r.on||!(r.days||[]).includes(dow))continue;const key='r'+r.id+todayKey();if(nm>=r.t&&nm<r.t+3&&!ALERTED.has(key)){ALERTED.add(key);showAlert('⏰ '+r.n,r.note||'منبّه من زوّادة');try{navigator.vibrate&&navigator.vibrate([400,150,400,150,400])}catch(e){}if(DESK&&DESK.notification)DESK.notification.show({body:'⏰ '+r.n}).catch(()=>{})}}
  if(G.preP){for(const p of PK){const key='pre'+p+todayKey();if(nm>=P[p]-G.preP&&nm<P[p]-G.preP+3&&!ALERTED.has(key)){ALERTED.add(key);showAlert(PN[p]+' بعد '+G.preP+' دقيقة','وقف اللي بإيدك وتجهّز.');try{navigator.vibrate&&navigator.vibrate(200)}catch(e){}if(DESK&&DESK.notification)DESK.notification.show({body:PN[p]+' بعد '+G.preP+' دقيقة'}).catch(()=>{})}}}}
/* ---------- prayer alerts ---------- */
const ALERTED=new Set();
function prayerAlert(){if(VK!==todayKey())return;const nm=nowM();for(const p of PK){const k=todayKey()+p;if(nm>=P[p]&&nm<P[p]+3&&!ALERTED.has(k)){ALERTED.add(k);showAlert('حان وقت صلاة '+PN[p]+' 🕌','قوم توضّى وصلّي، والباقي بيستنى.');try{navigator.vibrate&&navigator.vibrate([300,120,300])}catch(e){}if(DESK&&DESK.notification)DESK.notification.show({body:'حان وقت صلاة '+PN[p]+' · زوّادة'}).catch(()=>{})}}}
function sysNotify(body){try{if(STANDALONE&&'Notification' in window&&Notification.permission==='granted'){if(navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.ready.then(r=>r.showNotification('زوّادة',{body,icon:'icon-192.png',badge:'icon-192.png',vibrate:[200,100,200]}));else new Notification('زوّادة',{body})}}catch(e){}}
function showAlert(t,s){sysNotify(t+(s?' · '+s:''));const b=$('#alert');b.innerHTML=`<b>${esc(t)}</b><span>${esc(s)}</span><button class="pill sm" id="alX">تمام</button>`;b.classList.add('on')}
/* ---------- live guided workout ---------- */
let LIVE=null,LT=0;
const HYPE=['يلا يا بطل، مجموعة كمان! 💪','كل عدة عم تبني نسخة أقوى منك.','الحديد ما بيكذب: اللي بتعطيه بيرجعلك.','تنفّس، ركّز، ادفع.','ما في شي اسمه ما بقدر. في شي اسمه لسا.','بسم الله، وابدأ.','العضل بينبني بالتكرار والصبر.'];
function startLive(pid){LIVE={pid,i:0,rest:0,end:0};const ex=dayEx(pid);for(let i=0;i<ex.length;i++){const d=(S.w[ex[i].id]||[]).filter(s=>s&&s.d).length;if(d<ex[i].sets){LIVE.i=i;break}if(i===ex.length-1)LIVE.i=0}if(!G.progStart){G.progStart=VK;saveG()}openSheet('live')}
function liveSet(e){const w=S.w[e.id]||[];let n=0;while(n<e.sets&&w[n]&&w[n].d)n++;return n}
function drawLive(){const ex=dayEx(LIVE.pid),e=ex[LIVE.i],sn=liveSet(e),sg=suggestKg(e),w=(S.w[e.id]||[])[sn]||{},low=+((/(\d+)/.exec(e.rep)||[])[1]||8),anim=!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const kg=w.k??(LIVE.kg!=null&&LIVE.ex===e.id?LIVE.kg:(sg?sg.k:((S.w[e.id]||[]).find(s=>s&&s.k!=null)||{}).k??0)),rp=w.r??(LIVE.rp!=null&&LIVE.ex===e.id?LIVE.rp:low);LIVE.kg=kg;LIVE.rp=rp;LIVE.ex=e.id;
  $('#shT').textContent=(LIVE.i+1)+'/'+ex.length+' · '+e.ar;
  const dots=ex.map((x,i)=>`<i class="${i<LIVE.i||liveSet(x)>=x.sets?'d':''}${i===LIVE.i?' c':''}"></i>`).join('');
  if(LIVE.rest){$('#shB').innerHTML=`<div class="ldots">${dots}</div><div class="restbig">${bigRing(0,'#b4532f','<b id="lrt" style="font-size:44px">0:00</b><small>راحة</small>')}<p class="hype">${HYPE[Math.floor(Math.random()*HYPE.length)]}</p><p class="note" style="text-align:center">${sn>=e.sets&&LIVE.i<ex.length-1?'الجاي: '+ex[LIVE.i+1].ar:sn<e.sets?'المجموعة '+(sn+1)+' من '+e.sets:'آخر مجموعة بالتمرين!'}</p><div class="chips" style="justify-content:center"><button class="pill" id="lAdd">+30 ث</button><button class="pill pri" id="lSkip">يلا، كمّل</button></div></div>`;liveTick();return}
  if(sn>=e.sets&&ex.every(x=>liveSet(x)>=x.sets)){$('#shB').innerHTML=`<div class="ldots">${dots}</div><div class="fin"><div class="bigfire">${flame(Math.max(1,streakInfo().n),90)}</div><h3 style="font-size:28px">خلصت التمرين! 🔥</h3><p class="note">يعطيك العافية. سجّلت ${ex.reduce((a,x)=>a+liveSet(x),0)} مجموعة.</p><div class="chips" style="justify-content:center"><button class="pill pri" id="lShare">شارك تمرينك</button><button class="pill" id="shX2">سكّر</button></div></div>`;return}
  $('#shB').innerHTML=`<div class="ldots">${dots}</div><div class="bigfig live">${figure(e,anim,true)}</div><div class="lmeta"><b>المجموعة ${sn+1} من ${e.sets}</b><span>${e.rep} عدّة · ${MUS[e.m]}${sg&&sg.up?' · زيد الوزن اليوم 🔼':''}</span></div>
  <div class="step2"><div><small>الوزن (كغ)</small><div class="stp"><button data-lk="-2.5">−</button><b id="lkg">${kg}</b><button data-lk="2.5">+</button></div></div><div><small>العدّات</small><div class="stp"><button data-lr="-1">−</button><b id="lrp">${rp}</b><button data-lr="1">+</button></div></div></div>
  <button class="pill pri big" id="lDone">✓ خلصت المجموعة</button><div class="chips" style="justify-content:space-between"><button class="pill sm" id="lPrev" ${LIVE.i?'':'disabled'}>‹ اللي قبل</button><button class="pill sm" data-exv="${e.id}">النصائح والفيديو</button><button class="pill sm" id="lNext" ${LIVE.i<ex.length-1?'':'disabled'}>الجاي ›</button></div>`}
function liveTick(){clearInterval(LT);LT=setInterval(()=>{if(!LIVE||!LIVE.rest||SH!=='live'){clearInterval(LT);return}const l=Math.max(0,Math.round((LIVE.end-Date.now())/1000)),el=$('#lrt'),c=document.querySelector('.restbig .bv');if(el)el.textContent=Math.floor(l/60)+':'+pad(l%60);if(c){const C=2*Math.PI*44;c.style.strokeDashoffset=C*(l/LIVE.rest)}if(l<=0){clearInterval(LT);try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(e){}LIVE.rest=0;drawLive()}},250)}
/* ---------- share workout (Lyfta style) ---------- */
let SHARE=null;
async function shareCard(pid){const ex=dayEx(pid).map(e=>{const d=(S.w[e.id]||[]).filter(s=>s&&s.d&&s.k!=null);if(!d.length)return null;const best=d.reduce((a,s)=>e1(+s.k,+s.r)>e1(+a.k,+a.r)?s:a);const pr=prOf(e.id,VK);return{n:e.ar,sets:d.length,best,vol:d.reduce((a,s)=>a+(+s.k)*(+s.r||0),0),pr:!pr||e1(+best.k,+best.r)>pr.e}}).filter(Boolean);
  if(!ex.length){toast('سجّل مجموعة وحدة على الأقل');return}
  try{await document.fonts.load('700 40px "IBM Plex Sans Arabic"');await document.fonts.load('400 30px "IBM Plex Sans Arabic"')}catch(e){}
  const W=1080,H=Math.max(1350,560+ex.length*118),c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#fbf7f0');g.addColorStop(1,'#efe2cc');x.fillStyle=g;x.fillRect(0,0,W,H);
  x.strokeStyle='rgba(165,117,74,.14)';x.lineWidth=2;for(let yy=0;yy<H;yy+=120)for(let xx=0;xx<W;xx+=120){x.beginPath();const cx=xx+60,cy=yy+60,r=34,q=14;x.moveTo(cx,cy-r);x.lineTo(cx+q,cy-q);x.lineTo(cx+r,cy);x.lineTo(cx+q,cy+q);x.lineTo(cx,cy+r);x.lineTo(cx-q,cy+q);x.lineTo(cx-r,cy);x.lineTo(cx-q,cy-q);x.closePath();x.stroke()}
  for(let i=0;i<W;i+=40){x.fillStyle='#7a2e1d';x.fillRect(i,0,40,22);x.fillStyle='#f1e2c6';x.beginPath();x.moveTo(i,22);x.lineTo(i+10,6);x.lineTo(i+20,22);x.fill();x.fillStyle='#2a1a10';x.beginPath();x.moveTo(i+20,22);x.lineTo(i+30,6);x.lineTo(i+40,22);x.fill()}
  x.direction='rtl';x.textAlign='right';const F=(w,s)=>`${w} ${s}px "IBM Plex Sans Arabic", sans-serif`;
  const pr=prog().find(p=>p.id===pid),tv=ex.reduce((a,e)=>a+e.vol,0),ts=ex.reduce((a,e)=>a+e.sets,0),nPR=ex.filter(e=>e.pr).length;
  x.fillStyle='#3a2a1e';x.font=F(700,64);x.fillText('تمرين '+pr.n,W-70,140);x.fillStyle='#8a7360';x.font=F(400,34);x.fillText(dname(D,{weekday:'long',day:'numeric',month:'long',year:'numeric'})+' · '+(G.place==='gym'?'بالجيم':'بالبيت'),W-70,195);
  const tiles=[[Math.round(tv).toLocaleString('en')+' كغ','الحجم الكلي'],[String(ts),'مجموعة'],[String(ex.length),'تمرين'],[String(nPR),'رقم قياسي 🏆']];const tw=(W-140-3*20)/4;
  tiles.forEach((t,i)=>{const tx=W-70-(i+1)*tw-i*20;x.fillStyle='rgba(255,253,248,.92)';rr(x,tx,240,tw,140,28);x.fill();x.fillStyle='#7a4b2a';x.font=F(700,42);x.textAlign='center';x.fillText(t[0],tx+tw/2,310);x.fillStyle='#8a7360';x.font=F(400,26);x.fillText(t[1],tx+tw/2,350)});x.textAlign='right';
  let y=440;for(const e of ex){x.fillStyle='rgba(255,253,248,.95)';rr(x,70,y,W-140,100,24);x.fill();x.fillStyle='#3a2a1e';x.font=F(700,36);x.fillText(e.n,W-100,y+48);x.fillStyle='#8a7360';x.font=F(400,28);x.fillText(e.sets+' مجموعات',W-100,y+84);
    x.textAlign='left';x.fillStyle='#7a4b2a';x.font=F(700,36);x.fillText(e.best.k+' × '+e.best.r,100,y+48);if(e.pr){x.fillStyle='#a07a16';x.font=F(700,26);x.fillText('🏆 PR',100,y+84)}x.textAlign='right';y+=118}
  const si=streakInfo();x.fillStyle='#3a2a1e';x.font=F(700,40);x.fillText('زوّادة',W-70,H-70);x.fillStyle='#8a7360';x.font=F(400,28);x.fillText('🔥 '+si.n+' يوم ورا بعض · ليفل '+xpInfo().lv,W-70,H-30);
  x.fillStyle='#141210';rr(x,70,H-120,90,90,24);x.fill();x.fillStyle='#f0a35e';x.beginPath();const sx=115,sy=H-75,P2=[[0,-30],[8,-8],[30,0],[8,8],[0,30],[-8,8],[-30,0],[-8,-8]];P2.forEach((p,i)=>i?x.lineTo(sx+p[0],sy+p[1]):x.moveTo(sx+p[0],sy+p[1]));x.fill();
  const url=c.toDataURL('image/png');SHARE={url,txt:'💪 تمرين '+pr.n+' · '+dname(D,{day:'numeric',month:'long'})+'\n'+ex.map(e=>'• '+e.n+': '+e.sets+' مجموعات، أفضل مجموعة '+e.best.k+' كغ × '+e.best.r+(e.pr?' 🏆':'')).join('\n')+'\nالحجم الكلي: '+Math.round(tv)+' كغ\n🔥 '+si.n+' يوم · زوّادة',blob:await new Promise(r=>c.toBlob(r,'image/png'))};openSheet('share')}
function rr(x,X,Y,w,h,r){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath()}
/* ---------- food photo ---------- */
let SCAN=null;
function shrink(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>{const s=Math.min(1,1024/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);const url=c.toDataURL('image/jpeg',.82);c.toBlob(b=>res({blob:b,url}),'image/jpeg',.82)};im.onerror=rej;im.src=u})}
async function thumb(file){const u=URL.createObjectURL(file);const im=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=u});const s=Math.min(1,320/Math.max(im.width,im.height)),c=document.createElement('canvas');c.width=Math.round(im.width*s);c.height=Math.round(im.height*s);c.getContext('2d').drawImage(im,0,0,c.width,c.height);URL.revokeObjectURL(u);return c.toDataURL('image/jpeg',.7)}
let PHOTO=null;
async function photoChoice(file){PHOTO={file,url:await thumb(file)};openSheet('photo')}
async function scanFood(file){SCAN={msg:'عم حلّل الصورة...'};openSheet('scan');try{const{blob,url}=await shrink(file);SCAN.img=url;drawSheet();
  if(!SAMPLE){SCAN.msg='التحليل بالصورة بيشتغل لما تفتح زوّادة وإنت مسجل دخولك على Claude.';drawSheet();return}
  let ok=true;try{const l=SAMPLE.limits?await SAMPLE.limits():null;if(l&&l.images===false)ok=false}catch(e){}if(!ok){SCAN.msg='تحليل الصور مو متاح هون.';drawSheet();return}
  const r=await SAMPLE('هاي صورة أكل (غالباً أكل سعودي أو شامي من البيت). حدد كل أكلة بالصحن وقدّر كميتها، والسعرات، والبروتين، والكربوهيدرات، والدهون بالغرام. رد بـ JSON بس بدون أي كلام، بهالشكل: [{"name":"اسم الأكلة بالعربي","amount":"الكمية التقريبية","kcal":0,"protein":0,"carbs":0,"fat":0}]',{images:[blob],modelTier:'default'});
  const m=/\[[\s\S]*\]/.exec(r.text||'');SCAN.items=JSON.parse(m[0]).filter(x=>x&&x.name);if(!SCAN.items.length)SCAN.msg='ما قدرت أتعرف على أكل بالصورة.';drawSheet()}
  catch(e){SCAN={msg:e&&e.code==='not_granted'?'التحليل بالصورة مو متاح هون.':'ما قدرت حلّل الصورة. جرّب صورة أوضح من فوق.'};drawSheet()}}
$('#fCam').addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];if(f)photoChoice(f);e.target.value=''});
function xpFloat(x,y,t){if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;const s=document.createElement('span');s.className='xpf';s.textContent=t;s.style.left=x+'px';s.style.top=y+'px';document.body.appendChild(s);setTimeout(()=>s.remove(),1100)}
/* ---------- events ---------- */
const TAPSEL='button,[data-item],[data-open],[data-sheet],[data-go],label.pill,.subl li,a.pill';
document.addEventListener('pointerdown',e=>{const t=e.target.closest(TAPSEL);if(!t||t.disabled)return;try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}},{passive:true});
document.addEventListener('click',e=>{const t=e.target;
  const tb=t.closest('.tabbar button');if(tb){go(tb.dataset.tab);return}
  const gg=t.closest('[data-go]');if(gg){closeSheet();go(gg.dataset.go);return}
  const sh=t.closest('[data-sheet]');if(sh){openSheet(sh.dataset.sheet);return}
  const op=t.closest('[data-open]');if(op){e.preventDefault();openSheet(op.dataset.open);return}
  const mn=t.closest('[data-main]');if(mn){const wasOn=mn.classList.contains('on');toggleMain(mn.dataset.main);if(!wasOn){const n=document.querySelector('[data-main="'+mn.dataset.main+'"]');if(n){n.classList.add('pop');setTimeout(()=>n.classList.remove('pop'),500)}xpFloat(e.clientX,e.clientY,PK.includes(mn.dataset.main)?'+10 XP':'+5 XP')}if(SH&&SH.startsWith('item:'))drawSheet();return}
  const it=t.closest('[data-item]');if(it){if(it.dataset.item!=='sleep')openSheet('item:'+it.dataset.item);return}
  const pr=t.closest('#prs [data-p]');if(pr){const p=pr.dataset.p;toggleMain(build().it.some(x=>x.id==='q-'+p)?'q-'+p:p);return}
  const c=t.closest('#trk [data-c]');if(c){const k=c.dataset.c;S.c[k]=Math.max(0,(S.c[k]||0)+ +c.dataset.d);save();renderToday();return}
  if(t.closest('#gShare')){shareCard(GV||S.wt);return}
  const pl=t.closest('[data-place]');if(pl){G.place=pl.dataset.place;saveG();renderGym();renderToday();return}
  const sw=t.closest('[data-swap]');if(sw){openSheet('swap:'+sw.dataset.swap);return}
  const pk=t.closest('[data-pick]');if(pk&&SH&&SH.startsWith('swap:')){const[pid,i]=SH.slice(5).split(':');G.swap=G.swap||{};const key=(G.place||'home')+pid+i;if(pk.dataset.pick)G.swap[key]=pk.dataset.pick;else delete G.swap[key];saveG();closeSheet();renderGym();toast('تبدّل ✓');return}
  const lf=t.closest('[data-libf]');if(lf){LIBF=lf.dataset.libf;renderLib();return}
  const xv=t.closest('[data-exv]');if(xv){openSheet('ex:'+xv.dataset.exv);return}
  if(t.closest('#alX')){$('#alert').classList.remove('on');return}
  if(t.closest('#fs')){const d=document;try{if(d.fullscreenElement)d.exitFullscreen();else d.documentElement.requestFullscreen().catch(()=>toast('ملء الشاشة مو متاح هون، جرّبه من أيقونة الشاشة الرئيسية'))}catch(e){toast('ملء الشاشة مو متاح هون')}return}
  if(t.closest('#dlTop')&&BIP){BIP.prompt();BIP.userChoice.then(c=>{if(c.outcome==='accepted'){toast('انثبّتت ✓');$('#dlTop').classList.add('hide')}BIP=null});return}
  if(t.closest('#dlTop')){if($('#dlTop').dataset.can){DESK.install.request().then(r=>{if(r==='installed')toast('عم يتثبّت ✓')}).catch(()=>openSheet('install'))}else openSheet('install');return}
  if(t.closest('#deskInst')){DESK&&DESK.install.request().catch(()=>{});return}
  if(t.closest('#gSearchBtn')){return}
  const hb=t.closest('[data-hub]');if(hb){const h=hb.dataset.hub;if(h==='prs'){$('#prs').scrollIntoView({behavior:'smooth',block:'center'});return}if(h==='adh'){openSheet(nowM()<P.asr?'morning':'evening');return}if(h==='study'){const s0=build().it.find(x=>x.ty==='study'&&!S.done.includes(x.id));if(s0)openSheet('item:'+s0.id);else toast('ما في جلسات دراسة باقية اليوم');return}if(h==='gym'||h==='food'){go(h);return}if(h==='notes'){go('notes');return}openSheet(h);return}
  if(t.closest('#liveGo')){startLive(GV||S.wt);return}
  const hk=t.closest('[data-k]');if(hk&&t.closest('#hist')){go('today');goDay(hk.dataset.k);return}
});
$('#prev').addEventListener('click',()=>goDay(shift(VK,-1)));$('#next').addEventListener('click',()=>goDay(shift(VK,1)));
$('#dpick').addEventListener('change',e=>{if(e.target.value)goDay(e.target.value)});
$('#dlab').addEventListener('dblclick',()=>goDay(todayKey()));
$('#gear').addEventListener('click',()=>openSheet('settings'));
$('#trk').addEventListener('change',e=>{if(e.target.dataset.steps){S.c.steps=e.target.value===''?null:+e.target.value;if(S.c.steps&&!G.stepStart){G.stepStart=VK;saveG()}save();renderToday()}});
$('#shX').addEventListener('click',closeSheet);$('#sheet').addEventListener('click',e=>{if(e.target.id==='sheet')closeSheet()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&SH)closeSheet()});
$('#shB').addEventListener('click',e=>{const t=e.target,tid=(t.closest('button[id],a[id]')||{}).id;
  const di=t.closest('[data-di]');if(di){const st=S.dk[SH]=S.dk[SH]||{},i=+di.dataset.di,max=sheetDef(SH).l[i][1];st[i]=Math.min(max,(st[i]||0)+1);save();drawSheet();return}
  if(t.closest('[data-reset]')){S.dk[SH]={};save();drawSheet();return}
  const sb=t.closest('[data-s]');if(sb&&SH.startsWith('item:')){const id=SH.slice(5),n=+sb.dataset.s,a=S.sub[id]=S.sub[id]||[],k=a.indexOf(n);k<0?a.push(n):a.splice(k,1);const x=build().it.find(i=>i.id===id),all=x&&a.length===steps(x).length,dI=S.done.indexOf(id);if(all&&dI<0)S.done.push(id);if(!all&&dI>=0)S.done.splice(dI,1);save();drawSheet();renderToday();return}
  const w=t.closest('[data-wi]');if(w){const i=+w.dataset.wi,k=S.wird.done.indexOf(i);if(k<0){S.wird.done.push(i);S.c.pages=(S.c.pages||0)+G.ppp}else{S.wird.done.splice(k,1);S.c.pages=Math.max(0,(S.c.pages||0)-G.ppp)}if(VK===todayKey()){const mx=S.wird.done.length?Math.max(...S.wird.done):-1;G.wp=wrapP(S.wird.start+(mx+1)*G.ppp);saveG()}save();drawSheet();renderToday();return}
  const r=t.closest('#rate [data-r]');if(r){S.j.rate=S.j.rate===+r.dataset.r?0:+r.dataset.r;save();drawSheet();renderToday();return}
  const pi=t.closest('[data-pi]');if(pi){S.j.plan=(S.j.plan?S.j.plan+'\n':'')+PRESETS[+pi.dataset.pi];save();drawSheet();return}
  const md=t.closest('#mode [data-m]');if(md){S.mode=md.dataset.m;S.game=MODE[S.mode].game;save();drawSheet();renderToday();return}
  if(tid==='wakeNow'){const k=ksa();S.wake=k.h*60+k.mi;save();drawSheet();renderToday();return}
  if(tid==='newsOk'){closeSheet();return}
  if(SH==='onb'){const ct=t.closest('[data-city]');if(ct){G.city=ct.dataset.city;setCity(G.city);saveG();load();drawSheet();return}const sx=t.closest('[data-sex]');if(sx){G.prof.sex=sx.dataset.sex;saveG();drawSheet();return}const op=t.closest('[data-op]');if(op){G.place=op.dataset.op;saveG();drawSheet();return}
    if(tid==='oNext'){if(ONB===0){const n=($('#oName')||{}).value;if(!n||!n.trim()){toast('اكتب اسمك');return}G.name=n.trim()}if(ONB===3){G.about=($('#oAbout')||{}).value||'';G.onb=1;saveG();closeSheet();load();renderAll();celebrate('أهلاً '+G.name+'! زوّادتك جاهزة');return}ONB++;saveG();drawSheet();return}
    if(tid==='oBack'){ONB--;drawSheet();return}}
  if(SH==='live'){const lk=t.closest('[data-lk]');if(lk){LIVE.kg=Math.max(0,Math.round(((+LIVE.kg||0)+ +lk.dataset.lk)*10)/10);$('#lkg').textContent=LIVE.kg;return}const lr=t.closest('[data-lr]');if(lr){LIVE.rp=Math.max(1,(+LIVE.rp||0)+ +lr.dataset.lr);$('#lrp').textContent=LIVE.rp;return}
    if(tid==='lDone'){const ex=dayEx(LIVE.pid),e=ex[LIVE.i],sn=liveSet(e),arr=S.w[e.id]=S.w[e.id]||[];arr[sn]={k:+LIVE.kg,r:+LIVE.rp,d:true};{const r0=document.getElementById('lDone').getBoundingClientRect();xpFloat(r0.left+r0.width/2,r0.top,'+'+Math.round(3+ +LIVE.kg/10)+' XP 💪')}const pb=prOf(e.id,VK);if(S.wt!==LIVE.pid)S.wt=LIVE.pid;checkGymDone();save();renderToday();
      if(pb&&e1(+LIVE.kg,+LIVE.rp)>pb.e)celebrate('رقم قياسي جديد! 🏆 '+e.ar);else{const b0=$('#lDone');b0.classList.add('pop')}
      if(sn+1>=e.sets&&LIVE.i<ex.length-1){LIVE.i++;LIVE.kg=null;LIVE.rp=null}
      if(!ex.every(x=>liveSet(x)>=x.sets)){LIVE.rest=e.rest;LIVE.end=Date.now()+e.rest*1000}drawLive();return}
    if(tid==='lSkip'){LIVE.rest=0;drawLive();return}if(tid==='lAdd'){LIVE.end+=30000;LIVE.rest+=30;return}
    if(tid==='lNext'){LIVE.i++;LIVE.kg=LIVE.rp=null;drawLive();return}if(tid==='lPrev'){LIVE.i--;LIVE.kg=LIVE.rp=null;drawLive();return}
    if(tid==='lShare'){shareCard(LIVE.pid);return}if(tid==='shX2'){closeSheet();renderGym();return}}
  if(tid==='phSave'){S.photos=(S.photos||[]).concat([{t:Date.now(),img:PHOTO.url}]);save();closeSheet();renderFood();toast('انحفظت الصورة ✓');return}
  if(tid==='phExt'){S.photos=(S.photos||[]).concat([{t:Date.now(),img:PHOTO.url}]);save();extOpen('حلّل وجبتي','حلل صورة الأكل المرفقة (غالباً أكل سعودي أو شامي من البيت). حدد كل أكلة بالصحن وقدّر كميتها، والسعرات، والبروتين، والكربوهيدرات، والدهون بالغرام. رد بـ JSON بس بدون أي كلام، بهالشكل: [{"name":"اسم الأكلة بالعربي","amount":"الكمية التقريبية","kcal":0,"protein":0,"carbs":0,"fat":0}]','photo');return}
  if(tid==='phIn'){scanFood(PHOTO.file);return}
  if(t.closest('#extGo')){try{navigator.clipboard.writeText(EXTQ.prompt).then(()=>toast('انسخ الطلب ✓ الصقه هناك'))}catch(_){}return}
  if(tid==='extSave'){const v=$('#extIn').value.trim();if(!v){toast('الصق الرد أول');return}const K=EXTQ.kind;
    if(K==='photo'||K==='food'){try{const m=/\[[\s\S]*\]/.exec(v)||/\{[\s\S]*\}/.exec(v);let arr=JSON.parse(m[0]);if(!Array.isArray(arr))arr=[arr];arr=arr.filter(x=>x&&(x.name||x.kcal!=null));for(const x of arr)S.food.push({n:(x.name||'أكلة')+(x.amount?' ('+x.amount+')':''),k:Math.round(+x.kcal||0),p:Math.round(+x.protein||0),c:Math.round(+x.carbs||0),f:Math.round(+x.fat||0),q:1});save();closeSheet();go('food');toast('انضاف '+arr.length+' ✓')}catch(e){toast('ما فهمت الرد. اطلب منه يرد بـ JSON بس')}return}
    if(K==='week'){const wk=weekKeys(shift(todayKey(),-7))[0];G.weekAI[wk]={t:v,at:Date.now()};saveG();closeSheet();renderStats();toast('انحفظ التحليل ✓');return}
    if(K==='notes'){NOTES.items=(NOTES.items||[]).concat([{id:Date.now().toString(36),t:Date.now(),txt:'🤖 '+v}]);saveNotes();closeSheet();renderNotes();toast('انحفظ كملاحظة ✓');return}
    S.aiToday=v;save();closeSheet();renderAIDay();toast('انحفظ ✓');return}
  if(tid==='shDl'){saveFile('zawwada-workout-'+VK+'.png',SHARE.blob);return}
  if(tid==='shTx'){navigator.clipboard.writeText(SHARE.txt).then(()=>toast('انسخ ✓')).catch(()=>toast('ما قدرت أنسخ'));return}
  const rd=t.closest('[data-rd]');if(rd){rd.classList.toggle('pri');return}
  const rp=t.closest('[data-rpre]');if(rp){const P0={water:['اشرب مي',600,[0,1,2,3,4,5,6]],qiyam:['قيام الليل',(P.fajr-60+1440)%1440,[0,1,2,3,4,5,6]],study:['مراجعة دراسة',20*60,[0,1,2,3,4]],phone:['الجوال برا الغرفة',(G.sleep||1320)-30,[0,1,2,3,4,5,6]]}[rp.dataset.rpre];G.rem=reminders().concat([{id:Date.now().toString(36),n:P0[0],t:P0[1],days:P0[2],on:true}]);if(rp.dataset.rpre==='water')for(const h of[12,14,16,18,20])G.rem.push({id:Date.now().toString(36)+h,n:'اشرب مي',t:h*60,days:P0[2],on:true});saveG();drawSheet();toast('انضاف ✓');return}
  if(tid==='radd'){const n=$('#rn').value.trim(),tm=toM($('#rt').value),days=$$('#rdays .pri').map(b=>+b.dataset.rd);if(!n||tm==null||!days.length){toast('اكتب اسم المنبّه والساعة واختار يوم');return}G.rem=reminders().concat([{id:Date.now().toString(36),n,t:tm,days,note:$('#rnote').value.trim(),on:true}]);saveG();drawSheet();toast('انضاف المنبّه ✓');return}
  const rt=t.closest('[data-rtog]');if(rt){const r=reminders().find(x=>x.id===rt.dataset.rtog);r.on=!r.on;saveG();drawSheet();return}
  const rdl=t.closest('[data-rdel]');if(rdl){if(rdl.textContent!=='متأكد؟'){rdl.textContent='متأكد؟';return}G.rem=reminders().filter(x=>x.id!==rdl.dataset.rdel);saveG();drawSheet();return}
  const jd=t.closest('[data-jd]');if(jd){G.job=Object.assign({on:false,s:540,e:1020,c:30,days:[0,1,2,3,4]},G.job||{});const d=+jd.dataset.jd,i=G.job.days.indexOf(d);i<0?G.job.days.push(d):G.job.days.splice(i,1);saveG();drawSheet();renderToday();return}
  const wm=t.closest('[data-wml]');if(wm){S.c.waterMl=Math.max(0,(S.c.waterMl||0)+ +wm.dataset.wml);save();drawSheet();renderToday();return}
  const st2=t.closest('[data-stp]');if(st2){S.c.steps=(S.c.steps||0)+ +st2.dataset.stp;if(!G.stepStart){G.stepStart=VK;saveG()}save();drawSheet();renderToday();return}
  const sd=t.closest('[data-scdel]');if(sd){SCAN.items.splice(+sd.dataset.scdel,1);drawSheet();return}
  if(tid==='scAdd'){for(const x of SCAN.items)S.food.push({n:x.name+(x.amount?' ('+x.amount+')':''),k:Math.round(+x.kcal||0),p:Math.round(+x.protein||0),c:Math.round(+x.carbs||0),f:Math.round(+x.fat||0),q:1});save();closeSheet();renderFood();renderToday();toast('انضافوا ✓');return}
  const bk=t.closest('[data-bk]');if(bk){if(bk.textContent!=='متأكد؟'){bk.textContent='متأكد؟';return}restoreBackup(bk.dataset.bk).then(()=>closeSheet());return}
  if(tid==='notifOn'){try{Notification.requestPermission().then(()=>drawSheet())}catch(e){}return}
  if(tid==='bkShare'){shareBackup();return}
  if(tid==='bkNow'){makeBackup(true);toast('انعملت نسخة ✓');drawSheet();return}
  if(tid==='deskPerm'){DESK.permissions.request(['notifications','menu-bar']).then(()=>{toast('تم ✓');deskTray()}).catch(()=>toast('ما تفعّلت'));return}
  if(tid==='reset'){const keep={j:S.j,c:S.c,w:S.w,food:S.food,dk:S.dk,wird:S.wird};delete ALL[VK];load();Object.assign(S,keep);save();drawSheet();renderToday();toast('رجع الجدول للأصل');return}});
function jobSet(k,v){G.job=Object.assign({on:false,s:540,e:1020,c:30,days:[0,1,2,3,4]},G.job||{});G.job[k]=v;saveG()}
let jt=0;$('#shB').addEventListener('input',e=>{if(e.target.id==='jnote'){jobSet('note',e.target.value);return}const f=e.target.dataset.j;if(f){S.j[f]=e.target.value;clearTimeout(jt);jt=setTimeout(()=>{save();renderToday()},600)}});
$('#shB').addEventListener('change',e=>{const t=e.target,v=t.value,id=t.id;
  const set={wake:()=>{const m=toM(v);if(m!=null)S.wake=m},slept:()=>S.slept=toM(v),sleepT:()=>{const m=toM(v);if(m!=null){S.sleepT=m;G.sleep=m;saveG()}},gym:()=>S.gym=+v,wt:()=>{S.wt=v;GV=null},game:()=>S.game=+v,lecS:()=>S.lecS=toM(v),lecD:()=>S.lecD=+v,
    dayStart:()=>{G.dayStart=+v;saveG()},pw:()=>{G.prof.w=v===''?null:+v;saveG()},ph:()=>{G.prof.h=v===''?null:+v;saveG()},pa:()=>{G.prof.a=v===''?null:+v;saveG()},pg:()=>{G.prof.g=+v;saveG()},city:()=>{G.city=v;setCity(v);saveG();load()},uname:()=>{G.name=v.trim();saveG()},extAI:()=>{G.extAI=v;saveG()},useAI:()=>{G.useAI=v==='1';saveG();renderAIDay()},preP:()=>{G.preP=+v;saveG()},jon:()=>{jobSet('on',v==='1')},jt:()=>jobSet('t',v),js:()=>jobSet('s',toM(v)),je:()=>jobSet('e',toM(v)),jc:()=>jobSet('c',+v||0),jsal:()=>jobSet('sal',v),stepIn2:()=>{S.c.steps=v===''?null:+v;if(S.c.steps&&!G.stepStart){G.stepStart=VK;saveG()}},autoAI:()=>{G.autoAI=v==='1';saveG()},wp:()=>{G.wp=Math.max(1,Math.min(604,+v||1));if(VK===todayKey()&&!S.wird.done.length)S.wird.start=G.wp;saveG()},ppp:()=>{G.ppp=+v;saveG()}};
  if(set[id]){set[id]();save();drawSheet();renderToday();return}
  if(id==='restore'&&t.files&&t.files[0]){t.files[0].text().then(tx=>{try{const o=JSON.parse(tx);let n=0;for(const k in o.days||{})if(isDay(k)&&(!ALL[k]||(o.days[k].u||0)>(ALL[k].u||0))){ALL[k]=o.days[k];ls.set(LS+k,ALL[k]);queue(k);n++}if(o.notes&&(o.notes.u||0)>(NOTES.u||0)){NOTES=o.notes;saveNotes()}toast('رجّعت '+n+' يوم');load();renderAll()}catch(err){toast('الملف مو صحيح')}})}});
// gym
$('#gDay').addEventListener('click',e=>{const b=e.target.closest('[data-gv]');if(b){GV=b.dataset.gv;renderGym()}});
$('#libQ').addEventListener('input',e=>{LIBQ=e.target.value.trim();renderLib()});
$('#gEx').addEventListener('change',e=>{const t=e.target;if(!t.dataset.ex)return;const a=S.w[t.dataset.ex]=S.w[t.dataset.ex]||[],i=+t.dataset.i;a[i]=a[i]||{};a[i][t.dataset.f]=t.value===''?null:+t.value;save()});
$('#gEx').addEventListener('click',e=>{const b=e.target.closest('[data-set]');if(!b)return;const id=b.dataset.set,i=+b.dataset.i,e0={rest:+b.dataset.rest||90},a=S.w[id]=S.w[id]||[];a[i]=a[i]||{};
  if(!a[i].d){const row=b.parentElement,ik=row.querySelector('[data-f="k"]'),ir=row.querySelector('[data-f="r"]');if(a[i].k==null&&ik.placeholder&&!isNaN(+ik.placeholder))a[i].k=+ik.placeholder;if(a[i].r==null&&ir.placeholder&&!isNaN(+ir.placeholder))a[i].r=+ir.placeholder;a[i].d=true;if(GV&&S.wt!==GV){S.wt=GV}startTimer(e0.rest);const pb=prOf(id,VK);if(pb&&e1(+a[i].k,+a[i].r)>pb.e)setTimeout(()=>celebrate('رقم قياسي جديد! 🏆 '+EXL[id].ar),300)}else a[i].d=false;
  if(!G.progStart){G.progStart=VK;saveG()}checkGymDone();save();renderGym();renderToday()});
for(const[id,f]of[['#stepIn','steps'],['#bwIn','bw'],['#waistIn','waist']])$(id).addEventListener('change',e=>{S.c[f]=e.target.value===''?null:+e.target.value;if(f==='steps'&&S.c.steps&&!G.stepStart){G.stepStart=VK;saveG()}if(f==='bw'&&S.c.bw){G.prof.w=S.c.bw;saveG()}save();renderGym();renderToday()});
// food
$('#fList').addEventListener('click',e=>{const b=e.target.closest('[data-fi]');if(!b)return;const v=b.dataset.fi;const f=v[0]==='m'?G.myFoods[+v.slice(1)]:{n:FOOD[+v][0],k:FOOD[+v][2],p:FOOD[+v][3],c:FOOD[+v][4],f:FOOD[+v][5]};const ex=S.food.find(x=>x.n===f.n&&x.k===f.k);if(ex)ex.q+=1;else S.food.push({n:f.n,k:f.k,p:f.p,c:f.c||0,f:f.f||0,q:1});save();renderFood();toast('انضافت: '+f.n)});
$('#fLog').addEventListener('click',e=>{const b=e.target.closest('[data-fd]');if(!b)return;const j=+b.dataset.fd,x=S.food[j];x.q=Math.round((x.q+ +b.dataset.dq)*10)/10;if(x.q<=0)S.food.splice(j,1);save();renderFood()});
$('#fSearch').addEventListener('input',e=>{fq=e.target.value.trim();renderFood()});
$('#fAdd').addEventListener('click',()=>{const n=$('#fn').value.trim(),k=+$('#fk').value||0,p=+$('#fp').value||0,c=+$('#fc').value||0,f=+$('#ff').value||0;if(!n){toast('اكتب اسم الأكلة');return}if($('#fSave').checked&&!(G.myFoods||[]).some(x=>x.n===n)){G.myFoods=(G.myFoods||[]).concat([{n,k,p,c,f}]);saveG()}addFood({n,k,p,c,f});$('#fn').value=$('#fk').value=$('#fp').value=$('#fc').value=$('#ff').value='';toast('انضافت ✓')});
$('#fAI').addEventListener('click',async()=>{const n=$('#fn').value.trim();if(!n){toast('اكتب الأكلة وكميتها أول');return}if(!G.useAI||!SAMPLE){extOpen('قدّر السعرات','قدّر السعرات والبروتين والكربوهيدرات والدهون لهالأكلة بالكمية المذكورة، حسب الطبخ الشائع بالسعودية وسوريا: «'+n+'». رد بـ JSON بس بدون أي كلام: [{"name":"'+n.replace(/"/g,'')+'","amount":"","kcal":0,"protein":0,"carbs":0,"fat":0}]','food');return}const b=$('#fAI');b.disabled=true;b.textContent='عم قدّر...';try{const t=await ask('قدّر السعرات والبروتين لهالأكلة بالكمية المذكورة، حسب الطبخ الشائع بالسعودية وسوريا: «'+n+'». رد بـ JSON بس بدون أي كلام: {"kcal":رقم,"protein":رقم,"carbs":رقم,"fat":رقم}');const m=/\{[^}]*\}/.exec(t||'');const o=JSON.parse(m[0]);$('#fk').value=Math.round(o.kcal);$('#fp').value=Math.round(o.protein);$('#fc').value=Math.round(o.carbs||0);$('#ff').value=Math.round(o.fat||0);toast('تقدير تقريبي، عدّل إذا بدك واضغط ضيف')}catch(e){toast('ما قدرت قدّر هلق')}finally{b.disabled=false;b.textContent='قدّرلي السعرات'}});
$('#fProf').addEventListener('change',e=>{const m={pw:'w',ph:'h',pa:'a',pact:'act',pg:'g'}[e.target.id];if(!m)return;G.prof[m]=e.target.value===''?null:+e.target.value;saveG();renderFood()});
// stats
$('#rng').addEventListener('click',e=>{const b=e.target.closest('[data-r]');if(b){RNG=+b.dataset.r;renderStats()}});
$('#wkGo').addEventListener('click',async()=>{if(!G.useAI||!SAMPLE){extOpen('حلّل أسبوعي',(mkSYS()+SYS_TAIL)+'\n\nحلل آخر 7 أيام كاملين وقارن بالأسبوع اللي قبله: شو تحسن، شو المشكلة المتكررة، وأهم تغيير واحد.\n'+JSON.stringify(ctx(lastDays(7)))+'\nقبله:\n'+JSON.stringify(ctx(lastDays(7,shift(todayKey(),-7)))),'week');return}const o=$('#wkAI');o.textContent='عم حلّل...';try{const ks=lastDays(7),t=await ask((mkSYS()+SYS_TAIL)+'\n\nحلل آخر 7 أيام كاملين وقارن بالأسبوع اللي قبله: شو تحسن، شو المشكلة المتكررة، وأهم تغيير واحد.\n'+JSON.stringify(ctx(ks))+'\nقبله:\n'+JSON.stringify(ctx(lastDays(7,shift(todayKey(),-7)))),o);const wk=weekKeys(shift(todayKey(),-7))[0];G.weekAI[wk]={t,at:Date.now()};saveG()}catch(e){o.textContent='ما قدرت حلّل هلق.'}});
$('#pdf').addEventListener('click',makePDF);
$('#csv').addEventListener('click',()=>saveFile('zawwada-'+RNG+'days.csv',new Blob([csv(RNG===365?lastDays(365):rangeKeys())],{type:'text/csv'})));
$('#json').addEventListener('click',()=>saveFile('zawwada-backup-'+todayKey()+'.json',new Blob([JSON.stringify({days:ALL,notes:NOTES,settings:G})],{type:'application/json'})));
$('#copyAI').addEventListener('click',async()=>{const txt='هاد سجل يومي من تطبيق متابعة شخصي (صلاة، نوم، دراسة، حديد، أكل، خطوات). حلله وقلّي شو ماشي منيح، شو المشاكل المتكررة، وأهم 3 تغييرات أعملها. رد باللهجة الشامية وبشكل عملي.\n\n'+csv(RNG===365?lastDays(365):rangeKeys()).replace('﻿','');try{await navigator.clipboard.writeText(txt);toast('انسخ ✓ الصقه بأي ذكاء اصطناعي')}catch(e){SH='copy';$('#sheet').classList.add('on');$('#shT').textContent='انسخ هالنص';$('#shB').innerHTML='<textarea style="min-height:300px" readonly>'+esc(txt)+'</textarea>'}});
// notes
$('#nadd').addEventListener('click',()=>{const v=$('#ntext').value.trim();if(!v)return;NOTES.items=NOTES.items||[];NOTES.items.push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),t:Date.now(),txt:v});$('#ntext').value='';saveNotes();renderNotes();toast('انحفظت ✓')});
$('#nsearch').addEventListener('input',e=>{nq=e.target.value.trim();renderNotes()});
$('#nlist').addEventListener('click',e=>{const b=e.target.closest('[data-del]');if(!b)return;if(b.textContent==='حذف'){b.textContent='متأكد؟';return}const id=b.closest('li').dataset.n;NOTES.items=NOTES.items.filter(n=>n.id!==id);saveNotes();renderNotes()});
$('#nAsk').addEventListener('click',async()=>{const q=$('#nsearch').value.trim();if(!q){toast('اكتب سؤالك أو وصف للي بتدور عليه');return}if(!G.useAI||!SAMPLE){extOpen('دوّر بملاحظاتي','هي ملاحظاتي (JSON). جاوب على سؤالي منها بس، واذكر تاريخ الملاحظة. سؤالي: «'+q+'»\n\n'+JSON.stringify((NOTES.items||[]).map(n=>({date:new Date(n.t).toISOString().slice(0,10),text:n.txt.slice(0,800)}))),'notes');return}const o=$('#nOut');o.classList.remove('hide');o.textContent='عم دوّر...';const list=(NOTES.items||[]).slice().sort((a,b)=>b.t-a.t).map(n=>({id:n.id,date:new Date(n.t).toISOString().slice(0,10),text:n.txt.slice(0,800)}));let tot=0;const cut2=list.filter(n=>(tot+=n.text.length)<40000);
  try{await ask('هي ملاحظات عدنان (JSON). جاوب على سؤاله منها بس، وإذا ما في جواب قول هيك. اذكر تاريخ الملاحظة اللي اعتمدت عليها. سؤاله أو وصفه: «'+q+'»\n\n'+JSON.stringify(cut2),o)}catch(e){o.textContent='ما قدرت دوّر هلق.'}});
$('#gq').addEventListener('input',e=>{const q=norm(e.target.value.trim());let n=0;$$('#v-guide details.gs').forEach(d=>{const hit=!q||norm(d.textContent).includes(q);d.classList.toggle('hide',!hit);if(q&&hit){d.open=true;n++}});$('#gqN').textContent=q?n+' نتيجة':''});
$('#hSearch').addEventListener('input',e=>{hq=e.target.value.trim();renderHisn()});
$('#aiGo').addEventListener('click',async()=>{const q=$('#aiQ').value.trim();if(!q||aiBusy)return;if(!G.useAI){const{it}=build();extOpen('اسأل '+EXT[G.extAI||'chatgpt'][0],(mkSYS()+SYS_TAIL)+'\n\nيومي اليوم: '+JSON.stringify({date:VK,now:fmt(nowM()),schedule:it.map(x=>({t:fmt(x.s),what:itemTitle(x),done:S.done.includes(x.id)})),counters:S.c,food:foodTot(),journal:S.j})+'\nآخر 7 أيام: '+JSON.stringify(ctx(lastDays(7)))+'\n\nسؤالي: '+q,'day');return}const o=$('#aiOut');o.classList.remove('hide');o.textContent='عم فكّر...';aiBusy=true;try{const{it}=build();await ask((mkSYS()+SYS_TAIL)+'\n\nيومه اليوم: '+JSON.stringify({date:VK,now:fmt(nowM()),mode:S.mode,schedule:it.map(x=>({t:fmt(x.s),what:itemTitle(x),done:S.done.includes(x.id)})),counters:S.c,food:foodTot(),journal:S.j})+'\nآخر 7 أيام: '+JSON.stringify(ctx(lastDays(7)))+'\n\nسؤاله: '+q,o)}catch(e){o.textContent=e&&e.code==='rate_limited'?'كتير أسئلة ورا بعض، جرب بعد شوي.':'ما قدرت جاوب هلق.'}finally{aiBusy=false}});
$('#aiChips').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(!b)return;$('#aiQ').value=b.dataset.q;$('#aiGo').click()});
$('#aiWeek').addEventListener('click',()=>{$('#aiQ').value='حلل آخر 7 أيام: شو ماشي منيح، شو المشكلة اللي عم تتكرر، وشو أهم تغيير أعمله الأسبوع الجاي؟';$('#aiGo').click()});

/* ---------- start ---------- */
let BIP=null;window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();BIP=e;const b=$('#dlTop');if(b){b.style.display='inline-flex';b.classList.remove('hide')}});
if(STANDALONE&&(matchMedia('(display-mode: standalone)').matches||matchMedia('(display-mode: fullscreen)').matches))document.documentElement.classList.add('pwa');
if(STANDALONE&&'serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register('sw.js').catch(()=>{})}
load();const h0=location.hash.slice(1);renderToday();if(VIEWS.includes(h0)&&h0!=='today')go(h0);
Promise.race([syncReady,new Promise(r=>setTimeout(r,4000))]).then(()=>{if(!G.onb){ONB=0;openSheet('onb');return}autoBackup();if(G.ver!==VERSION){const first=!Object.keys(ALL).some(isDay);G.ver=VERSION;saveG();if(!first)setTimeout(()=>openSheet('news'),900)}});prayerAlert();checkReminders();
let lastT=todayKey();setInterval(()=>{const t=todayKey();if(t!==lastT){if(VK===lastT)VK=t;lastT=t;load();autoAI()}if(!SH)renderToday();prayerAlert();checkReminders();deskTray()},30000);
