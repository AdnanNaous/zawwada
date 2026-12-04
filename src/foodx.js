/* ===== الأكل: أطباق من العالم العربي والإسلامي + مُركِّب الحصة (العدد والحجم) =====
   القيم تقريبية لحصة معتادة [الاسم، الحصة، سعرات، بروتين، كربوهيدرات، دهون، المطبخ]، محسوبة من مكوّنات قياسية
   (USDA FoodData Central وجداول التغذية الإقليمية)، وتختلف حسب الوصفة والطبخ والكمية. */
CUIS.push(['tr','تركي'],['ir','إيراني وأفغاني'],['pk','باكستاني وهندي'],['ml','ماليزي وإندونيسي'],['sd','سوداني ويمني']);
const FOODX=[
/* فطور */
['بيض بالقاورما','بيضتان مع 30 غ قاورما',330,16,1,29,'sy','bf'],['حلوم مشوي','شريحتان 60 غ',190,13,1,15,'sy','bf'],['مناقيش لبنة','رغيف',420,14,45,20,'sy','bf'],['كعك بسمسم (كعك القدس)','حبة',300,9,55,5,'sy','sn'],
['جبنة قريش','100 غ',98,11,3,4,'eg','bf'],['بيض بالبسطرمة','بيضتان',300,20,2,24,'eg','bf'],['عيش بلدي','رغيف متوسط',230,8,48,1.5,'eg','bf'],['فول بالطحينة','كوب',280,15,35,10,'eg','bf'],
['بلاليط','صحن 250 غ',450,10,70,14,'sa','bf'],['خبز رقاق','قطعة 30 غ',100,3,21,0.5,'sa','bf'],['شكشوكة خليجية (بيض بالطماطم)','بيضتان',220,13,9,15,'sa','bf'],['خمير','حبة',260,6,40,8,'sa','bf'],
['كاهي وقيمر','قطعة مع قيمر',450,6,40,30,'iq','bf'],['باقلاء بالدهن','صحن',400,18,45,16,'iq','bf'],['كاهي بالشيرة','قطعة',380,5,52,17,'iq','sn'],
['مسمن','حبة 90 غ',300,6,40,13,'mg','bf'],['بغرير بالعسل والزبدة','حبتان',300,6,48,10,'mg','bf'],['حرشة','حبة 80 غ',250,5,38,9,'mg','bf'],['بيصارة','صحن 300 غ',330,18,45,9,'mg','bf'],
['شفوت','صحن 300 غ',350,12,45,12,'sd','bf'],['خبز ملوّح','رغيف',300,7,40,12,'sd','bf'],['فول سوداني بالجبنة والزيت','صحن',420,20,40,20,'sd','bf'],['عصيدة دخن بالملاح','صحن',480,14,75,13,'sd','ln'],
['منمن (بيض بالخضار)','بيضتان',250,13,10,18,'tr','bf'],['سيميت','حلقة',280,9,50,5,'tr','bf'],['بوريك بالجبنة','قطعة 120 غ',350,11,30,20,'tr','bf'],['فطور تركي (جبنة وزيتون وخيار)','صحن',350,16,15,25,'tr','bf'],
['خبز سنگک','100 غ',270,9,55,1,'ir','bf'],['حليم إيراني','بولة 300 غ',380,20,50,10,'ir','bf'],['نان أفغاني','قطعة 100 غ',270,9,52,3,'ir','bf'],
['براتا','حبة 80 غ',260,5,36,11,'pk','bf'],['آلو باراتا','حبة',300,7,45,11,'pk','bf'],['حلوى بوري (بوري مع حلوى)','2 بوري وحلوى',550,9,70,26,'pk','bf'],['شانا (حمص بالكاري)','كوب',270,12,35,9,'pk','ln'],
['ناسي ليماك','صحن',650,18,80,28,'ml','bf'],['روتي تشاناي','حبة',300,6,40,13,'ml','bf'],['ناسي أودوك','صحن',450,10,60,18,'ml','bf'],
/* سناكات */
['سمسمية','30 غ',150,4,15,9,'sw','sn'],['ترمس','كوب',120,15,10,3,'sy','sn'],['ذرة مشوية','كوز',150,5,30,2,'eg','sn'],['بليلة حمص بالليمون','كوب',210,11,35,3,'sy','sn'],['مهلبية','كوب',220,6,35,6,'sw','sn'],
['لبن بالخيار','كوب',120,7,10,6,'sy','sn'],['عصير برتقال طازج','كوب 250 مل',110,2,26,0.5,'fr','sn'],['حليب بالتمر','كوب',260,8,45,5,'hw','sn'],['سمبوسة خضار','حبة',140,3,17,7,'pk','sn'],
['بقصم','4 حبات',160,4,25,5,'iq','sn'],['تمر مجدول','حبة',66,0.4,18,0,'fr','sn'],['خبز بالزعتر والزيت','نص رغيف',230,5,30,10,'sy','sn'],['قطعة جبنة مع خيار','30 غ جبنة',110,7,3,8,'hw','sn'],
['لقمة القاضي (مقلية)','5 حبات',250,3,35,11,'sw','sn'],['حلاوة جزر (جاجر)','كوب',330,6,45,15,'pk','sn'],['كيكة تمر','قطعة 60 غ',220,3,35,8,'sw','sn'],['بسكويت شوفان','حبتان',150,2,20,7,'sn','sn'],
/* غدا وعشا */
['فريكة بالدجاج','صحن 350 غ',600,35,70,18,'sy','ln'],['شيشبرك','صحن',550,22,50,28,'sy','ln'],['كفتة بالطحينة','صحن 300 غ',500,30,20,33,'sy','ln'],['لحم بعجين','حبة',250,10,30,9,'tr','sn'],
['فتة لحم مصرية','صحن 400 غ',750,40,80,30,'eg','ln'],['محشي كرنب','6 قطع',330,9,55,8,'eg','ln'],['رز بالشعرية مع خضار ودجاج','صحن',600,32,75,18,'eg','ln'],
['هريس','بولة 300 غ',350,20,45,10,'sa','ln'],['مرقوق باللحم','صحن',450,28,50,15,'sa','ln'],['مرقة بامية مع رز','صحن',550,25,70,18,'sa','ln'],['مضبي دجاج','صحن 350 غ',600,40,55,24,'sa','ln'],
['فحسة يمنية','بولة',450,35,10,30,'sd','ln'],['زربيان','صحن 350 غ',700,35,85,24,'sd','ln'],['مندي لحم يمني','صحن',760,42,80,30,'sd','ln'],
['باميا مع تمن','صحن',600,25,80,20,'iq','ln'],['قيمة نجفية مع تمن','صحن',620,28,80,20,'iq','ln'],['برياني عراقي','صحن 350 غ',650,30,80,22,'iq','ln'],
['بسطيلة دجاج','قطعة 200 غ',500,25,40,27,'mg','ln'],['ثريد','صحن',600,30,60,25,'mg','ln'],['رفيسة','صحن',550,25,60,22,'mg','ln'],['لوبيا مغربية','صحن 300 غ',300,15,45,7,'mg','ln'],
['إسكندر كباب','صحن',700,40,45,40,'tr','ln'],['عدس تركي (مرجمك شوربة)','بولة',230,13,35,5,'tr','ln'],['كفتة تركية مع رز','صحن',650,35,60,30,'tr','ln'],
['قورمه سبزي مع رز','صحن',650,28,80,22,'ir','ln'],['جلو كباب','صحن',650,40,75,20,'ir','ln'],['قابلي بلاو','صحن 350 غ',650,28,85,22,'ir','ln'],['منتو أفغاني','8 حبات',450,22,45,20,'ir','ln'],
['برياني دجاج','صحن 350 غ',600,30,75,18,'pk','ln'],['نهاري','بولة',500,32,10,36,'pk','ln'],['كورما دجاج','300 غ',450,30,15,30,'pk','ln'],['دال مع رز','صحن',450,16,75,9,'pk','ln'],['تكا دجاج','6 قطع 150 غ',260,38,5,10,'pk','ln'],
['ناسي قوريڠ','صحن',600,20,75,22,'ml','ln'],['رندانغ مع رز','صحن',650,30,70,28,'ml','ln'],['ساتيه دجاج بصلصة الفول','5 أسياخ',350,28,10,22,'ml','ln'],['ميه قوريڠ','صحن',550,15,70,22,'ml','ln'],
/* أكلات صافية بالحبة (معدل) */
['برتقالة','حبة وسط',62,1.2,15,0.2,'fr','sn'],['خيارة','حبة وسط',16,0.7,4,0.1,'fr','sn'],['حبة طماطم','حبة وسط',22,1,5,0.2,'fr','sn'],['رمانة','حبة وسط',234,5,53,3,'fr','sn'],
['مانجا','كوب مقطّع',100,1.4,25,0.6,'fr','sn'],['عنب','كوب',104,1,27,0.2,'fr','sn'],['بطيخ','شريحة 280 غ',86,1.7,22,0.4,'fr','sn'],['تين طازج','حبة',37,0.4,10,0.2,'fr','sn'],
['خوخ','حبة',59,1.4,14,0.4,'fr','sn'],['كيوي','حبة',42,0.8,10,0.4,'fr','sn'],['فراولة','كوب',49,1,12,0.5,'fr','sn'],['أفوكادو','نص حبة',160,2,9,15,'fr','sn'],
['جزرة','حبة وسط',25,0.6,6,0.1,'fr','sn'],['بطاطا مسلوقة','حبة وسط',160,4,37,0.2,'fr','ln'],['خس','صحن',15,1,3,0.2,'fr','ln'],['إجاصة','حبة وسط',100,0.6,27,0.2,'fr','sn']];
const FMT={};
{const have=new Set(FOOD.map(f=>f[0]));for(const f of FOODX){if(have.has(f[0]))continue;FOOD.push(f.slice(0,7));FMT[f[0]]=f[7];have.add(f[0])}}
/* نوع الوجبة للأكلات الموجودة أصلاً */
{const BF=/بيض|فول|لبنة|جبنة|خبز|منقوشة|مناقيش|شوفان|حليب|زيت وزعتر|زيتون|مربّى|عسل|قشطة|شكشوكة|حواوشي|طعمية|فلافل|مسخّن|فطير|كاهي|صاج|تنّور|عيش|حمص بطحينة|متبّل|فتة حمص|لبن|شاي|قهوة/,
  SN=/تمر|موز|تفاح|مكسرات|لوز|كاجو|فستق|بزر|قضامة|فشار|بسكويت|كب كيك|كرواسون|دونات|آيس|شوكولا|شيبس|سمبوسة|لقيمات|حلاوة|كنافة|بقلاوة|معمول|عوامة|قطايف|بسبوسة|أم علي|رز بلبن|عصير|مشروب|زبادي|ليمون|صفيحة|فطيرة|كليجة|كبة مقلية/;
  for(const f of FOOD){if(FMT[f[0]])continue;FMT[f[0]]=SN.test(f[0])?'sn':BF.test(f[0])?'bf':'ln'}}

/* ---------- محرّك الحصة: العدد والحجم ---------- */
const BREADRX=/خبز|رغيف|منقوشة|مناقيش|مسمن|براتا|سيميت|كعك|صاج|تنّور|رقاق|عيش|نان|سنگک|روتي|خمير|باراتا|حرشة|بغرير|ملوّح/;
const CNTRX=/^(\d+(?:[.,]\d+)?)?\s*(حبة|حبات|حبتان|بيضة|بيضتان|قطعة|قطع|أصابع|سيخ|سيخان|أسياخ|شريحة|شريحتان|كوز|حلقة|رغيف|بوري)/;
function portInfo(f){const name=f[0],por=String(f[1]||'');const m=por.match(CNTRX);let n=1,unit='',kind='mult';
  if(m){n=m[1]?parseFloat(m[1].replace(',','.')):(/تان$|ان$/.test(m[2])?2:1);unit=m[2].replace(/تان$/,'ة').replace(/ان$/,'').replace(/^حبات$/,'حبة').replace(/^قطع$/,'قطعة').replace(/^أسياخ$/,'سيخ');kind='count'}
  else if(/^\d+\s/.test(por)&&/بيض|حب/.test(name)){n=parseInt(por);unit='حبة';kind='count'}
  const sizes=BREADRX.test(name+por)?[['نص',0.5],['صغير',0.7],['وسط',1],['كبير',1.35]]:/صحن|بولة|طبق/.test(por)?[['صغير',0.7],['وسط',1],['كبير',1.4]]:/كوب|كاسة/.test(por)?[['نص كوب',0.5],['كوب',1],['كوب كبير',1.5]]:null;
  return{n,unit:unit||'حصة',kind,sizes}}
let FP=null;const PLU=(n,u)=>n>=2&&n<=10?({'حبة':'حبات','قطعة':'قطع','شريحة':'شرائح','سيخ':'أسياخ','رغيف':'أرغفة','بيضة':'بيضات'}[u]||u):u;
function openPortion(idx,opts){const f=FOOD[idx];if(!f)return;const pi=portInfo(f);FP={idx,pi,qty:pi.kind==='count'?pi.n:1,size:pi.sizes?pi.sizes.findIndex(s=>s[1]===1):-1,to:(opts&&opts.to)||null};openSheet('fport')}
function fpVals(){const f=FOOD[FP.idx],pi=FP.pi,sm=FP.size>=0?pi.sizes[FP.size][1]:1,mult=(pi.kind==='count'?FP.qty/pi.n:FP.qty)*sm;
  return{k:Math.round(f[2]*mult),p:+(f[3]*mult).toFixed(1),c:+((f[4]||0)*mult).toFixed(1),f:+((f[5]||0)*mult).toFixed(1),mult,label:(pi.kind==='count'?FP.qty+' '+(FP.qty>=2&&FP.qty<=10?({'حبة':'حبات','قطعة':'قطع','شريحة':'شرائح','سيخ':'أسياخ','رغيف':'أرغفة','بيضة':'بيضات'}[pi.unit]||pi.unit):pi.unit):(FP.qty!==1?'×'+FP.qty:''))+(FP.size>=0&&pi.sizes[FP.size][1]!==1?' · '+pi.sizes[FP.size][0]:'')}}
function drawPortion(B){const f=FOOD[FP.idx],pi=FP.pi,v=fpVals();$('#shT').textContent=f[0];const p=typeof MPL==='function'?MPL():null;
  B.innerHTML=`<p class="note" style="margin-top:0">الحصة المرجعية: ${esc(f[1])} · ${f[2]} سعرة. القيم تقريبية.</p>
  <div class="fpq"><button type="button" data-fpq="-1" aria-label="أقل">${I('minus')}</button><div><b>${pi.kind==='count'?FP.qty:FP.qty}</b><small>${pi.kind==='count'?esc(PLU(FP.qty,pi.unit)):'حصة'}</small></div><button type="button" data-fpq="1" aria-label="أكثر">${I('plus')}</button></div>
  ${pi.sizes?`<div class="seg fps">${pi.sizes.map((s,i)=>`<button type="button" data-fps="${i}" class="${i===FP.size?'on':''}">${s[0]}</button>`).join('')}</div>`:''}
  <div class="fpn"><span><b>${v.k}</b><small>سعرة</small></span><span><b>${v.p}</b><small>بروتين غ</small></span><span><b>${v.c}</b><small>كربوهيدرات غ</small></span><span><b>${v.f}</b><small>دهون غ</small></span></div>
  <button type="button" class="pill pri big fpgo" data-fplog>${I('check')}<span>${FP.to!=null?'أضف للوجبة':'سجّلها بأكل اليوم'}</span></button>
  ${p&&FP.to==null?`<h4 class="nth">${I('utensils')} أو أضفها لخطتك</h4><div class="qchips">${p.meals.map((m,i)=>`<button type="button" data-fpto="${i}">${I('plus')}${esc(m.n)}</button>`).join('')}</div>`:''}`}
function fpItem(){const f=FOOD[FP.idx],v=fpVals();return{n:f[0]+(v.label?' ('+v.label+')':''),k:v.k,p:v.p,c:v.c,f:v.f}}
document.addEventListener('click',e=>{if(SH!=='fport'||!FP)return;const t=e.target;
  const q=t.closest('[data-fpq]');if(q){const st=FP.pi.kind==='count'?1:0.5;FP.qty=Math.max(st,Math.round((FP.qty+st*(+q.dataset.fpq))*2)/2);drawSheet();return}
  const s=t.closest('[data-fps]');if(s){FP.size=+s.dataset.fps;drawSheet();return}
  if(t.closest('[data-fplog]')){const it=fpItem();if(FP.to!=null){const p=MPL();if(p&&p.meals[FP.to]){p.meals[FP.to].items.push(it);saveG()}closeSheet();if(typeof openSheet==='function')setTimeout(()=>openSheet('mplan'),80);return}
    addFood(Object.assign({q:1},it));closeSheet();return}
  const to=t.closest('[data-fpto]');if(to){const p=MPL();p.meals[+to.dataset.fpto].items.push(fpItem());saveG();closeSheet();toast('أضفناها لـ'+p.meals[+to.dataset.fpto].n);try{renderFood()}catch(_){}}},true);
{const ds=drawSheet;drawSheet=function(){if(SH==='fport'&&FP){drawPortion($('#shB'));return}ds()}}
/* لمسة على الأكلة = تحدّد الحصة؛ لمسة على «+» = إضافة سريعة */
document.addEventListener('click',e=>{const b=e.target.closest('#fList [data-fi]');if(!b)return;const v=b.dataset.fi;if(v[0]==='m')return;const r=b.getBoundingClientRect();const rtl=getComputedStyle(b).direction==='rtl';const x=rtl?e.clientX-r.left:r.right-e.clientX;if(x<56)return;
  e.stopImmediatePropagation();openPortion(+v)},true);
/* محرّر الخطة: لمسة على أكلة = حدّد حصتها */
document.addEventListener('click',e=>{if(SH!=='mplan')return;const a=e.target.closest('[data-mpadd]');if(!a)return;const idx=FOOD.findIndex(f=>f[0]===a.dataset.mpadd);if(idx<0)return;e.stopImmediatePropagation();const p=MPL();openPortion(idx,{to:typeof MPSEL==='number'?MPSEL:0})},true);

/* ---------- فلتر نوع الوجبة ---------- */
const MTYPES=[['all','الكل','list'],['bf','فطور','sun'],['sn','سناك','bulb'],['ln','غدا وعشا','utensils']];
function mealFilter(){const L=$('#fList');if(!L)return;const c=L.closest('.glass.card');let r=c&&c.querySelector('.mtype');const cur=UI().mtype||'all';
  if(c&&!r){r=document.createElement('div');r.className='seg mtype';const cu=$('#fCuis');(cu||L).before(r)}
  if(r)r.innerHTML=MTYPES.map(([k,n,ic])=>`<button type="button" data-mtype="${k}" class="${k===cur?'on':''}">${I(ic)}<span>${n}</span></button>`).join('');
  L.querySelectorAll('[data-fi]').forEach(b=>{const v=b.dataset.fi;if(v[0]==='m')return;const f=FOOD[+v];b.hidden=cur!=='all'&&!!f&&FMT[f[0]]!==cur})}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mtype]');if(!b)return;UI().mtype=b.dataset.mtype;saveG();mealFilter()});
{const rf=renderFood;renderFood=function(...a){const r=rf.apply(this,a);try{mealFilter()}catch(_){}return r}}
setTimeout(()=>{try{mealFilter()}catch(_){}},900);

/* ===== فتلة: «إذا احتجت» — معلومة على قدّ حاجتك ===== */
const NEEDS=[['sleep','نوم','bed',['نوم','أرق','السهر','النعاس','قيلولة','الاستيقاظ']],['focus','تركيز','brain',['تركيز','مذاكرة','دراسة','الذاكرة','حفظ','التشتت','تعلم']],
 ['calm','قلق وضيق','heart',['قلق','ضيق','حزن','هم','توتر','الصبر','الكرب','اكتئاب']],['fast','صيام','moon',['صيام','صوم','رمضان','الإفطار','السحور']],['eat','أكل صحي','salad',['بروتين','سعرات','الخضار','السكر','الألياف','وجبة','الماء']],
 ['move','حركة وظهر','activity',['الظهر','المشي','التمرين','الركبة','الرقبة','الجلوس','إطالة']],['money','مال وشغل','wallet',['المال','الدين','الادخار','العمل','الرزق','الإنفاق','الوظيفة']],
 ['family','الأهل','users',['الوالدين','الأهل','الزوج','الأبناء','صلة الرحم','الجار','الأصدقاء']],['prayer','خشوع','mosque',['الخشوع','الصلاة','الوضوء','السنن','المسجد']],['phone','الجوال','phone',['الجوال','الشاشة','الإدمان','وسائل التواصل','العادة']]];
let NEEDSEL=null,FQS='';
const NEEDPOOL={sleep:['health','med','dhikr'],focus:['mind','life'],calm:['dhikr','faith','mind'],fast:['faith','food','health'],eat:['food','health'],move:['fit','health','med'],money:['life','faith'],family:['life','faith'],prayer:['faith','dhikr'],phone:['mind','life']};
function fNeedResults(){const P=feedPools();const all=[];for(const k in P)for(const x of P[k])all.push([x,k]);const pref=NEEDSEL?NEEDPOOL[NEEDSEL]||[]:[];
  const n=s=>String(s||'').replace(/[ًٌٍَُِّْ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي');
  const words=NEEDSEL?NEEDS.find(x=>x[0]===NEEDSEL)[3].map(n):FQS.trim().split(/\s+/).filter(w=>w.length>1).map(n);if(!words.length)return[];
  const seen=new Set();return all.map(([x,k])=>{const h=n((x.b||'')+' '+(x.t||'')+' '+(x.lab||''));let sc=0;for(const w of words)if(h.includes(w))sc+=(n(x.t||'').includes(w)?3:1);if(sc&&pref.length){const i=pref.indexOf(k);sc+=i===0?6:i>0?3-i:0}return[x,sc]}).filter(z=>z[1]>0&&!seen.has(z[0].id)&&seen.add(z[0].id)).sort((a,b)=>b[1]-a[1]).slice(0,24).map(z=>z[0])}
function fNeedBox(){const v=$('#v-fatla'),fc=v&&v.querySelector('.fcats');if(!fc)return;let box=v.querySelector('.fneed');if(!box){box=document.createElement('section');box.className='fneed';fc.before(box)}
  const R=(NEEDSEL||FQS.trim())?fNeedResults():null;R&&R.forEach(x=>FCACHE[x.id]=x);
  box.innerHTML=`<div class="fnh">${I('aid')}<b>إذا احتجت</b><small>اختار شو بدك، أو ابحث</small></div>
   <div class="fnq"><span>${I('search')}</span><input id="fnQ" type="search" placeholder="ابحث بفتلة: نوم، قلق، بروتين…" value="${esc(FQS)}" autocomplete="off"></div>
   <div class="fngrid">${NEEDS.map(([k,t,ic])=>`<button type="button" data-need="${k}" class="${NEEDSEL===k?'on':''}">${I(ic)}<span>${t}</span></button>`).join('')}</div>
   ${R?`<div class="fnres"><div class="fnrh"><b>${R.length?R.length+' منشور يفيدك':'ما لقينا شي، جرّب كلمة تانية'}</b><button type="button" class="fmore" data-needx>${I('undo')}<span>رجوع للفتلة</span></button></div>${R.map(fCard).join('')}</div>`:''}`;
  v.classList.toggle('needon',!!R)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-need]');if(b){NEEDSEL=NEEDSEL===b.dataset.need?null:b.dataset.need;FQS='';fNeedBox();if(NEEDSEL)$('.fneed').scrollIntoView({behavior:'smooth',block:'start'});return}
  if(e.target.closest('[data-needx]')){NEEDSEL=null;FQS='';fNeedBox()}});
document.addEventListener('input',e=>{if(e.target.id!=='fnQ')return;FQS=e.target.value;NEEDSEL=null;clearTimeout(fNeedBox._t);fNeedBox._t=setTimeout(()=>{const c=e.target.selectionStart;fNeedBox();const n=$('#fnQ');if(n){n.focus();try{n.setSelectionRange(c,c)}catch(_){}}},300)});
{const rf=renderFatla;renderFatla=function(...a){const r=rf.apply(this,a);try{fNeedBox()}catch(_){}return r}}
