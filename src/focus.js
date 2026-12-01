/* ===== جلسة تركيز: مذاكرة أو شغل على مشروع، بمؤقت يسجّل الدقائق لكل مادة/مشروع، وعدّاد للامتحانات ===== */
function FO(){G.fo=Object.assign({list:[],dur:25},G.fo||{});return G.fo}
function foPush(k,x){if(!k||k===VK){foLog().push(x);save();return}const d=ALL[k]||(ALL[k]={});(d.focus=d.focus||[]).push(x);d.u=Date.now();ls.set(LS+k,d);try{queue(k)}catch(_){}}
function foLog(){S.focus=S.focus||[];return S.focus}
let FOT=JSON.parse(localStorage.getItem('yawmi:fot')||'null');/* {n,end,dur} */
const foSave=()=>{try{localStorage.setItem('yawmi:fot',JSON.stringify(FOT))}catch(_){}};
const foWord=()=>STUDENT(G.role)?['مادة','المواد','ذاكر']:['مشروع','المشاريع','اشتغل على'];
const daysTo=d=>Math.ceil((new Date(d)-new Date(todayKey()))/864e5);
function drawFocus(B){const f=FO(),[one,many,verb]=foWord(),L=foLog(),tot={};L.forEach(x=>tot[x.n]=(tot[x.n]||0)+x.m);const all=L.reduce((a,x)=>a+x.m,0);
  $('#shT').textContent='جلسة تركيز';const run=FOT&&FOT.end>Date.now();
  const wk=lastDays(7).reduce((a,k)=>a+((ALL[k]&&ALL[k].focus)||[]).reduce((b,x)=>b+x.m,0),0);
  B.innerHTML=`${run?`<div class="fo-run"><small>${esc(FOT.n)}</small><b id="foClk">--:--</b><button type="button" class="pill" data-fostop>أنهِ الجلسة</button></div>`:`
  <p class="note" style="margin-top:0">اختر ${one} واضبط الوقت، الجوال بعيد، وزوّادة تسجّل وقتك.</p>
  <div class="fo-sub">${f.list.map((x,i)=>{const d=x.exam?daysTo(x.exam):null;return`<button type="button" data-fopick="${i}" class="${f.cur===i?'on':''}"><b>${esc(x.n)}</b><small>${tot[x.n]?tot[x.n]+' د اليوم':'لسا ما بدأت'}${d!=null&&d>=0?` · ${d===0?'الامتحان اليوم':d===1?'الامتحان بكرة':'باقي '+d+' يوم للامتحان'}`:''}</small></button>`}).join('')||`<p class="note">أضف ${one} أول.</p>`}</div>
  <div class="seg fo-dur">${[25,50,90].map(m=>`<button type="button" data-fodur="${m}" class="${f.dur===m?'on':''}">${m} د</button>`).join('')}</div>
  <button type="button" class="pill pri big" data-fogo ${f.list.length?'':'disabled'} style="width:100%">${I('play')} ابدأ ${f.dur} دقيقة</button>`}
  <div class="fo-stat"><span><b>${all}</b><small>دقيقة اليوم</small></span><span><b>${wk}</b><small>دقيقة هالأسبوع</small></span></div>
  <h4 class="nth">${I('list')} ${many}</h4>
  <div class="fo-add"><input id="foN" class="in" placeholder="${STUDENT(G.role)?'مثلاً: رياضيات':'مثلاً: موقع عميل'}"><input id="foE" type="date" aria-label="${STUDENT(G.role)?'موعد الامتحان (اختياري)':'الموعد النهائي (اختياري)'}"><button type="button" class="pill pri" data-foadd>أضف</button></div>
  <ul class="fo-list">${f.list.map((x,i)=>`<li><b>${esc(x.n)}</b>${x.exam?`<small>${STUDENT(G.role)?'امتحان':'تسليم'} ${dname(new Date(x.exam),{day:'numeric',month:'short'})}</small>`:''}<button type="button" class="mdel" data-fodel="${i}" aria-label="احذف">${I('plus')}</button></li>`).join('')}</ul>`;
  if(run)foTick()}
function foTick(){const c=$('#foClk');if(!FOT)return;const left=Math.max(0,FOT.end-Date.now());if(c)c.textContent=String(Math.floor(left/60000)).padStart(2,'0')+':'+String(Math.floor(left/1000)%60).padStart(2,'0');
  if(left<=0){const n=FOT.n,m=FOT.dur,k=FOT.k;FOT=null;foSave();foPush(k,{n,m,t:Date.now()});showAlert('خلصت جلسة '+m+' دقيقة','خذ 5 دقايق راحة، امشِ واشرب ماء.');if(SH==='focus')drawSheet();try{renderToday()}catch(_){}}}
setInterval(foTick,1000);
document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('[data-hub=study]')){e.stopImmediatePropagation();e.preventDefault();openSheet('focus');return}
  if(SH!=='focus'||!t.closest('#shB'))return;const f=FO();
  const pk=t.closest('[data-fopick]');if(pk){f.cur=+pk.dataset.fopick;saveG();drawSheet();return}
  const du=t.closest('[data-fodur]');if(du){f.dur=+du.dataset.fodur;saveG();drawSheet();return}
  if(t.closest('[data-fogo]')){const x=f.list[f.cur??0]||f.list[0];if(!x)return;FOT={n:x.n,dur:f.dur,end:Date.now()+f.dur*60000,k:VK};foSave();drawSheet();toast('بالتوفيق، ركّز');return}
  if(t.closest('[data-fostop]')){const m=Math.round((FOT.dur*60000-(FOT.end-Date.now()))/60000);if(m>=5){foPush(FOT.k,{n:FOT.n,m,t:Date.now()});toast('سجّلنا '+m+' دقيقة')}else toast('أقل من 5 دقايق، ما سجّلناها');FOT=null;foSave();drawSheet();return}
  if(t.closest('[data-foadd]')){const n=$('#foN').value.trim().slice(0,40),ex=$('#foE').value||null;if(!n){toast('اكتب الاسم');return}f.list.push({n,exam:ex});f.cur=f.list.length-1;saveG();drawSheet();return}
  const dl=t.closest('[data-fodel]');if(dl){f.list.splice(+dl.dataset.fodel,1);f.cur=0;saveG();drawSheet()}},true);
{const ds=drawSheet;drawSheet=function(){if(SH==='focus'){drawFocus($('#shB'));return}ds()}}
