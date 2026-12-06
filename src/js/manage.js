/* ===== إدارة بدل كتابة: يومك ببلوكات تضيفها بلمسة، وتديرها بأزرار ===== */
const BLK=[
 ['read','قراءة','book',20,'اقرأ كتاب أو مقالة مفيدة',['اخترت الكتاب','قرأت بدون جوال','كتبت فكرة وحدة تعلّمتها']],
 ['quran','ورد إضافي','quran',15,'صفحات زيادة من القرآن',['توضّأت','قرأت بتدبر','حفظت آية']],
 ['walk','مشي','steps',30,'مشي خفيف بالهواء',['لبست حذاء مريح','مشيت بدون توقف','شربت ماء بعدها']],
 ['stretch','إطالة','activity',10,'إطالة للظهر والرقبة',['رقبة وأكتاف','ظهر وورك','تنفّس عميق']],
 ['gym2','تمرين إضافي','dumbbell',30,'جلسة تمرين قصيرة',['إحماء','التمرين','تبريد']],
 ['proj','مشروع شخصي','code',60,'وقت لمشروعك أو شغلك الحر',['حدّدت مهمة وحدة','اشتغلت بدون مشتتات','سجّلت وين وقفت']],
 ['learn','تعلّم مهارة','brain',30,'كورس أو مهارة جديدة',['فتحت الدرس','طبّقت','لخّصت بسطرين']],
 ['study2','مذاكرة إضافية','cap',45,'مراجعة أو حل تمارين',['المادة جاهزة','25 د تركيز','مراجعة سريعة']],
 ['call','اتصال بالأهل','phone',15,'صلة رحم',['اتصلت','سألت عن أحوالهم','دعيت لهم']],
 ['fam','وقت مع العائلة','users',45,'وقت بدون جوالات',['جلسة سوا','ساعدت بشي','ضحكنا']],
 ['clean','ترتيب البيت','home',20,'ترتيب سريع',['غرفتي','المطبخ','رمي الزوايد']],
 ['shop','مشاوير وتسوّق','wallet',40,'أغراض البيت والمشاوير',['كتبت القائمة','اشتريت الأساسي','التزمت بالميزانية']],
 ['med','دواء','aid',5,'موعد الدواء',['أخذت الدواء','مع ماء','سجّلت الوقت']],
 ['nap2','قيلولة','bed',20,'قيلولة قصيرة (لا تزيد عن 20 د)',['منبّه 20 د','غرفة هادئة','قمت فوراً']],
 ['journal2','دفتر اليوم','journal',10,'راجع يومك بسرعة',['شو نجح','شو بدي أحسّن','خطة بكرا']],
 ['out','طلعة','sun',60,'طلعة أو زيارة',['نية صالحة','رجعت بوقتي','ما ضيّعت صلاة']]];
const BLKM=Object.fromEntries(BLK.map(b=>[b[0],b]));
for(const b of BLK){T['u_'+b[0]]=[b[1],'عادة',b[4],b[5]]}
const WDN3=['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];
const PRAYID=new Set(['fajr','dhuhr','asr','maghrib','isha','jumua','wake','sleep']);
const blkAll=()=>Array.isArray(G.blk)?G.blk:(G.blk=[]);
/* البناء: نشيل المخفي، نطبّق التعديلات، ونحط بلوكاتك بأول وقت فاضي */
{const b0=build;build=function(...a){const r=b0.apply(this,a);try{
  const hide=new Set(S.hide||[]),adj=S.adj||{},dow=D.getDay();
  r.it=r.it.filter(x=>!hide.has(x.id)||PRAYID.has(x.ty));
  for(const x of r.it){const j=adj[x.id];if(j&&!PRAYID.has(x.ty)){x.s+=(+j.ds||0);x.d=Math.max(5,(x.d||0)+(+j.dd||0))}}
  const mine=blkAll().filter(b=>!b.days||b.days.includes(dow)).map(b=>Object.assign({rep:1},b)).concat((S.blk||[]).map(b=>Object.assign({rep:0},b)));
  let fr=(r.free||[]).map(x=>x.slice());const isT=VK===todayKey(),now=isT?nowM():0;let FB=Math.max(now>0&&now<2000?Math.ceil(now/5)*5:0,(S.sleepT||1380)-120);
  const cutF=(s,e)=>{const o=[];for(const[a,b]of fr){if(e<=a||s>=b){o.push([a,b]);continue}if(s>a)o.push([a,s]);if(e<b)o.push([e,b])}fr=o};
  for(const b of mine){const P0=BLKM[b.k];if(!P0)continue;const id='u:'+b.id;if(hide.has(id))continue;let d=(+b.d||P0[3]),s=b.s;
    if(s==null){const after=Math.max(now?Math.ceil(now/5)*5:0,0);let best=null;for(const[a,e]of fr){const st=Math.max(a,after);if(e-st>=d){best=st;break}}if(best==null)for(const[a,e]of fr){if(e-a>=d){best=a;break}}if(best==null){s=FB;FB+=d}else s=best}
    const j=adj[id];if(j){s+=(+j.ds||0);d=Math.max(5,d+(+j.dd||0))}
    r.it.push({id,ty:'u_'+b.k,s,d,blk:b.id,rep:b.rep});cutF(s,s+d)}
  r.it.sort((a,b)=>a.s-b.s);r.free=fr}catch(_){}return r}}

/* ---------- ورقة البلوكات: شبكة أيقونات، لمسة = إضافة ---------- */
let BLKREP=0;
function drawBlocks(B){$('#shT').textContent='أضف ليومك';const dow=D.getDay();
  B.innerHTML=`<div class="seg bkseg"><button type="button" data-bkrep="0" class="${BLKREP?'':'on'}">${I('cal')} اليوم بس</button><button type="button" data-bkrep="1" class="${BLKREP?'on':''}">${I('swap')} كل ${WDN3[dow]}</button><button type="button" data-bkrep="2" class="${BLKREP===2?'on':''}">${I('sparkles')} كل يوم</button></div>
  <div class="bkgrid">${BLK.map(b=>`<button type="button" class="bkc" data-bkadd="${b[0]}"><span class="bki">${I(b[2])}</span><b>${b[1]}</b><small>${b[3]} د</small></button>`).join('')}</div>
  ${blkAll().length?`<h4 class="nth">${I('swap')} عاداتك الثابتة</h4><div class="bkmine">${blkAll().map(b=>`<span class="bkm"><span class="bki sm">${I((BLKM[b.k]||[])[2]||'dot')}</span><b>${(BLKM[b.k]||[])[1]||''}</b><small>${b.days?b.days.map(d=>WDN3[d]).join('، '):'كل يوم'}</small><button type="button" data-bkdel="${b.id}" aria-label="احذف">${I('undo')}</button></span>`).join('')}</div>`:''}`}
document.addEventListener('click',e=>{if(SH!=='blocks')return;const t=e.target;
  const r=t.closest('[data-bkrep]');if(r){BLKREP=+r.dataset.bkrep;drawSheet();return}
  const a=t.closest('[data-bkadd]');if(a){const k=a.dataset.bkadd,id=Date.now().toString(36);
    if(BLKREP===0){S.blk=(S.blk||[]).concat({id,k});save()}else{blkAll().push({id,k,days:BLKREP===1?[D.getDay()]:null});saveG()}
    try{renderToday()}catch(_){}a.classList.remove('added');void a.offsetWidth;a.classList.add('added');try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}
    const x=build().it.find(i=>i.id==='u:'+id);toast(BLKM[k][1]+(x?' · '+fmt(x.s):'')+(BLKREP?' · ثابتة':''));return}
  const d=t.closest('[data-bkdel]');if(d){G.blk=blkAll().filter(b=>b.id!==d.dataset.bkdel);saveG();try{renderToday()}catch(_){}drawSheet()}},true);
{const ds=drawSheet;drawSheet=function(){if(SH==='blocks'){drawBlocks($('#shB'));return}ds();
  /* إدارة أي عنصر بالجدول بأزرار */
  try{if(SH&&SH.startsWith('item:')){const id=SH.slice(5),x=build().it.find(i=>i.id===id),B=$('#shB');if(!x||!B||B.querySelector('.mgbar'))return;const pr=PRAYID.has(x.ty);
    const bar=document.createElement('div');bar.className='mgbar';bar.innerHTML=`<div class="mgt">${I('clock')}<b>${fmt(x.s)}</b><small>${x.d?x.d+' دقيقة':''}</small></div>
      ${pr?'':`<div class="mgb2"><button type="button" data-mg="ds:-15">${I('arrowup')}<small>أبكر</small></button><button type="button" data-mg="ds:15" class="dn">${I('arrowup')}<small>أأخر</small></button><button type="button" data-mg="dd:-10">${I('minus')}<small>أقصر</small></button><button type="button" data-mg="dd:10">${I('plus')}<small>أطول</small></button>
      <button type="button" data-mg="hide" class="del">${I('phoneoff')}<small>${x.blk&&!x.rep?'احذف':'شيله اليوم'}</small></button>${x.blk&&x.rep?`<button type="button" data-mg="delrep" class="del">${I('phoneoff')}<small>احذف العادة</small></button>`:''}</div>`}`;
    B.prepend(bar)}}catch(_){}}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mg]');if(!b||!SH||!SH.startsWith('item:'))return;const id=SH.slice(5),x=build().it.find(i=>i.id===id);if(!x)return;const k=b.dataset.mg;
  if(k==='hide'){if(x.blk&&!x.rep){S.blk=(S.blk||[]).filter(z=>z.id!==x.blk)}else{S.hide=(S.hide||[]).concat(id)}save();closeSheet();try{renderToday()}catch(_){}toast('شلناه من اليوم');return}
  if(k==='delrep'){G.blk=blkAll().filter(z=>z.id!==x.blk);saveG();closeSheet();try{renderToday()}catch(_){}toast('حذفنا العادة');return}
  const[f,v]=k.split(':');S.adj=S.adj||{};const j=S.adj[id]=S.adj[id]||{};j[f]=(+j[f]||0)+(+v);save();try{renderToday()}catch(_){}const B=$('#shB');const bar=B&&B.querySelector('.mgbar');if(bar)bar.remove();drawSheet()},true);
/* زر الإضافة فوق الجدول + «رجّع المخفي» */
function tlTools(){const tl=$('#tl');if(!tl)return;const card=tl.closest('.glass.card');if(!card||card.querySelector('.tltools'))return;
  const t=document.createElement('div');t.className='tltools';t.innerHTML=`<button type="button" class="pill pri" data-sheet="blocks">${I('plus')}<span>أضف بلوك</span></button><button type="button" class="pill tlrst" data-tlrst hidden>${I('undo')}<span>رجّع المخفي</span></button>`;tl.before(t)}
document.addEventListener('click',e=>{if(e.target.closest('[data-tlrst]')){S.hide=[];S.adj={};save();try{renderToday()}catch(_){}toast('رجّعنا الجدول')}});
{const rt=renderToday;renderToday=function(){rt();try{tlTools();const r=document.querySelector('[data-tlrst]');if(r)r.hidden=!((S.hide||[]).length||Object.keys(S.adj||{}).length);
  document.querySelectorAll('#tl li[data-item^="u:"]').forEach(li=>{li.classList.add('ublk');const x=build().it.find(i=>i.id===li.dataset.item);const P0=x&&BLKM[x.ty.slice(2)];if(P0&&!li.querySelector('.ubi'))li.querySelector('.tt')?.insertAdjacentHTML('beforebegin',`<span class="ubi">${I(P0[2])}</span>`)})}catch(_){}}}
setTimeout(()=>{try{renderToday()}catch(_){}},600);

/* ---------- كبسات بدل كتابة: المواد، ودفتر اليوم ---------- */
const SUBJ_STU=['رياضيات','فيزياء','كيمياء','أحياء','عربي','إنجليزي','قرآن','برمجة','تاريخ','جغرافيا'],SUBJ_WRK=['مشروع العميل','تقارير','إيميلات','تعلّم أداة','تصميم','برمجة','قراءة','تخطيط'];
const JCH={win:['صلّيت بوقتها','ذاكرت بتركيز','مشيت أو تمرنت','نمت بكير','قرأت','ما ضيّعت وقت عالجوال','ساعدت حدا','أكلت صحي'],miss:['سهرت','تأخرت عن صلاة','الجوال سحبني','ما ذاكرت كفاية','أكلت كتير','ما شربت ماء'],next:['أصحى عالفجر','أخلّص أهم مهمة أول شي','أمشي 30 د','أقرأ 10 صفحات','أنام بكير','أتصل بأهلي']};
{const ds=drawSheet;drawSheet=function(){ds();try{const B=$('#shB');if(!B)return;
  if(SH==='focus'){const fa=B.querySelector('.fo-add');if(fa&&!B.querySelector('.fochips')){const L=STUDENT(G.role)?SUBJ_STU:SUBJ_WRK;const have=new Set((FO().list||[]).map(x=>x.n));
    fa.insertAdjacentHTML('beforebegin',`<div class="qchips fochips">${L.filter(n=>!have.has(n)).map(n=>`<button type="button" data-foq="${n}">${I('plus')}${n}</button>`).join('')}</div>`)}}
  if(SH==='journal'){for(const k of Object.keys(JCH)){const ta=B.querySelector('#j-'+k);if(ta&&!ta.nextElementSibling?.classList.contains('jchips'))ta.insertAdjacentHTML('afterend',`<div class="qchips jchips">${JCH[k].map(n=>`<button type="button" data-jq="${k}">${n}</button>`).join('')}</div>`)}}}catch(_){}}}
document.addEventListener('click',e=>{const f=e.target.closest('[data-foq]');if(f&&SH==='focus'){const i=$('#foN');if(i){i.value=f.dataset.foq;const a=$('[data-foadd]');a&&a.click()}return}
  const j=e.target.closest('[data-jq]');if(j&&SH==='journal'){const ta=$('#j-'+j.dataset.jq);if(!ta)return;const v=j.textContent;const lines=ta.value.split('\n').filter(Boolean);
    if(lines.includes(v)){ta.value=lines.filter(l=>l!==v).join('\n');j.classList.remove('on')}else{ta.value=lines.concat(v).join('\n');j.classList.add('on')}ta.dispatchEvent(new Event('input',{bubbles:true}));ta.dispatchEvent(new Event('change',{bubbles:true}))}},true);

/* ---------- فتلة: المنشورات الطويلة تنطوي، والقراءة الكاملة بلمسة ---------- */
function fClamp(root){(root||document).querySelectorAll('.fpost .fb:not(.qr)').forEach(p=>{if(p.dataset.cl)return;p.dataset.cl=1;if(p.textContent.length<420)return;p.classList.add('clamp');
  const b=document.createElement('button');b.type='button';b.className='fexp';b.innerHTML='<span>اقرأ المزيد</span>'+I('chev');p.after(b)})}
document.addEventListener('click',e=>{const b=e.target.closest('.fexp');if(!b)return;const p=b.previousElementSibling;if(!p)return;const open=p.classList.toggle('open');b.querySelector('span').textContent=open?'أقل':'اقرأ المزيد';b.classList.toggle('open',open);if(!open)p.closest('.fpost').scrollIntoView({block:'nearest',behavior:'smooth'})});
new MutationObserver(()=>{clearTimeout(fClamp._t);fClamp._t=setTimeout(()=>fClamp(),80)}).observe(document.querySelector('main')||document.body,{subtree:true,childList:true});setTimeout(()=>fClamp(),800);

/* ---------- ذكاء خفيف: اقتراحات بلمسة حسب وقتك وشو عملت ---------- */
function smartActs(){const out=[];try{if(VK!==todayKey())return out;const n=nowM(),T1=(typeof targets==='function'&&targets())||{water:2500};
  const ml=(S.c&&S.c.waterMl)||0,exp=T1.water*Math.min(1,Math.max(0,(n-(S.wake||360))/((S.sleepT||1380)-(S.wake||360))));
  const nx=['fajr','dhuhr','asr','maghrib','isha'].find(k=>P[k]>n),mins=nx?P[nx]-n:null;
  if(nx&&mins<=20)out.push({ic:'mosque',t:'جهّز لـ'+PN[nx],s:'بعد '+mins+' د',f:()=>openSheet('prayers')});
  if(n>=(P.fajr||0)&&n<P.dhuhr&&!adhkarDone(S,'morning'))out.push({ic:'beads',t:'أذكار الصباح',s:'باقي وقتها',f:()=>openSheet('morning')});
  if(n>=P.asr&&n<P.maghrib+30&&!adhkarDone(S,'evening'))out.push({ic:'beads',t:'أذكار المساء',s:'وقتها الآن',f:()=>openSheet('evening')});
  if(exp-ml>=400)out.push({ic:'droplet',t:'كاسة ماء',s:'متأخر '+Math.round((exp-ml)/250)+' كاسات',f:()=>{addWater(250);toast('أضفنا كاسة · 250 مل');try{renderToday()}catch(_){}}});
  const fr=(build().free||[]).find(([a,b])=>a<=n+5&&b-Math.max(a,n)>=30);if(fr){const len=fr[1]-Math.max(fr[0],n);const k=len>=60?'proj':len>=40?'read':'walk';
    out.push({ic:BLKM[k][2],t:'عندك '+Math.min(len,180)+' د فاضية',s:'أضف '+BLKM[k][1],f:()=>{S.blk=(S.blk||[]).concat({id:Date.now().toString(36),k,s:Math.ceil(n/5)*5});save();try{renderToday()}catch(_){}toast('أضفنا '+BLKM[k][1]+' لجدولك')}})}
  const ft=(typeof foodTot==='function'&&foodTot())||{k:0};if(n>=13*60&&n<16*60&&!(ft.k>0))out.push({ic:'utensils',t:'سجّل الغدا',s:'بلمسة من المحفوظ',f:()=>go('food')});
  }catch(_){}return out.slice(0,4)}
function smartRow(){const v=$('#v-today');if(!v)return;let r=$('#smartRow');const A=smartActs();if(!A.length){if(r)r.remove();return}
  if(!r){r=document.createElement('div');r.id='smartRow';r.className='smartrow'}const h=v.querySelector('.glass.hero');if(h){if(ZW_DESK.matches){if(r.nextElementSibling!==h)h.before(r)}else if(h.nextElementSibling!==r)h.after(r)}else if(!r.isConnected)v.prepend(r);
  r._a=A;const html=A.map((a,i)=>`<button type="button" class="sma" data-sma="${i}"><span class="smi">${I(a.ic)}</span><span><b>${esc(a.t)}</b><small>${esc(a.s)}</small></span></button>`).join('');if(r._h!==html){r._h=html;r.innerHTML=html}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-sma]');if(!b)return;const r=$('#smartRow'),a=r&&r._a&&r._a[+b.dataset.sma];if(!a)return;b.classList.add('done');setTimeout(()=>{try{a.f()}catch(_){}smartRow()},180)});
{const rt=renderToday;renderToday=function(){rt();try{smartRow()}catch(_){}}}
setInterval(()=>{try{smartRow()}catch(_){}},60000);setTimeout(()=>{try{smartRow()}catch(_){}},700);

/* ---------- الأكل: أكلاتك المتكررة بلمسة ---------- */
function frequentFoods(){const c={};try{for(const k of Object.keys(ALL).filter(isDay).sort().slice(-30)){for(const f of (ALL[k].food||[])){if(!f||!f.n||Array.isArray(f))continue;const key=f.n;(c[key]=c[key]||{o:f,n:0}).n++}}}catch(_){}
  return Object.values(c).sort((a,b)=>b.n-a.n).slice(0,10).map(x=>x.o)}
function foodQuick(){const s=$('#fSearch');if(!s)return;const card=s.closest('.glass.card');if(!card)return;let r=card.querySelector('.fquick');const L=frequentFoods();
  if(!L.length){if(r)r.remove();return}if(!r){r=document.createElement('div');r.className='fquick';s.before(r)}
  r._L=L;r.innerHTML=`<div class="fqh">${I('swap')}<b>أكلاتك المتكررة</b><small>لمسة وحدة</small></div><div class="qchips">${L.map((f,i)=>`<button type="button" data-fq="${i}">${I('plus')}${esc(f.n)}<small>${Math.round(f.k||0)}</small></button>`).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-fq]');if(!b)return;const r=b.closest('.fquick'),f=r&&r._L&&r._L[+b.dataset.fq];if(!f)return;const o=Object.assign({},f);delete o.q;o.t=Date.now();addFood(o);b.classList.add('on');setTimeout(()=>b.classList.remove('on'),600)});
{const rf=renderFood;renderFood=function(...a){const r=rf.apply(this,a);try{foodQuick()}catch(_){}return r}}
setTimeout(()=>{try{foodQuick()}catch(_){}},900);
