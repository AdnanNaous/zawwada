/* ===== الدين: منظومة كاملة، وكل محتواها من مصادر رسمية وموثوقة بالسعودية =====
   · القرآن: مصحف المدينة (مجمع الملك فهد) — قارئ زوّادة
   · السنة: «موسوعة الأحاديث النبوية» HadeethEnc.com (كل حديث بدرجته وتخريجه وشرحه، وترجماته بأكثر من 70 لغة)
   · الفتاوى: موقع سماحة الشيخ ابن باز الرسمي
   · البث: قناتا القرآن الكريم والسنة النبوية (هيئة الإذاعة والتلفزيون السعودية)
   · المناسك: مختصرة من «التحقيق والإيضاح» لابن باز، والتصاريح عبر منصة نسك الرسمية
   · السيرة: محطات ثابتة مختصرة من «الرحيق المختوم» للمباركفوري (الجائزة الأولى برابطة العالم الإسلامي)
   النصوص المنقولة هنا بلفظها من مصادرها، وما لم نتأكد من لفظه ذكرناه بمعناه مع مصدره. */
VIEWS.push('din');TABOF.din='life';DM_SEC.din='faith';PGT.din='الدين';
SBALL.din=['الدين','mosque',()=>go('din')];SB_ORDER.splice(1,0,'din');CKQUICK.splice(5,0,'din');
try{const u=SBC();if(!u.sbPinDin){u.sbPinDin=1;const had=sbPins();if(!had.includes('din'))sbSetPins(['din',...had])}}catch(_){}

/* [المعرّف، الاسم، الوصف، الأيقونة، لون الأرضية] — بلا أخضر، ألوان ترابية ونيلية */
const DSV=[
  ['quran','القرآن الكريم','المصحف والختمة والتفسير','quran','#22304d'],
  ['nabi','نبينا محمد ﷺ','السيرة بمحطاتها والشمائل','star','#4a2e20'],
  ['sunnah','السنة النبوية','أحاديث بدرجتها وشرحها','book','#3b2a17'],
  ['haram','الحرمان الشريفان','البث المباشر من مكة والمدينة','mosque','#1d2a42'],
  ['salah','الصلاة والقبلة','المواقيت والقبلة والمسبحة','compass','#2d2442'],
  ['hajj','الحج والعمرة','الخطوات والمواقيت','globe','#3f2f1b'],
  ['adhkar','الأذكار والأدعية','حصن المسلم كاملاً','beads','#2c2636'],
  ['fatwa','فتاوى ابن باز','بنصّها من موقعه الرسمي','chat','#36261c'],
  ['ilm','العلم والمكتبة','المواقع الرسمية للعلماء والموسوعات','cap','#1f2b3b'],
  ['jaliyat','دعوة الجاليات','أحاديث مترجمة بأكثر من 70 لغة','users','#2c2442'],
  ['occ','مناسبات وبطاقات','الأيام الفاضلة القادمة وبطاقات التهنئة','cal','#42251f'],
  ['chal','التحديات','عادات إيمانية يومية','target','#30291a'],
  ['khatma','ختمتي','تقدّمك بختمة القرآن','medal','#2b2a33']];
const DS=k=>DSV.find(s=>s[0]===k);
function DG(){if(!G.din||typeof G.din!=='object')G.din={};const d=G.din;
  if(!Array.isArray(d.o))d.o=[];for(const s of DSV)if(!d.o.includes(s[0]))d.o.push(s[0]);d.o=d.o.filter(k=>DS(k));
  if(!Array.isArray(d.off))d.off=[];d.m=d.m==='s'?'s':'n';if(!d.c||typeof d.c!=='object')d.c={pr:1,rd:1,hd:1};
  if(!Array.isArray(d.fav))d.fav=[];if(!d.ch||typeof d.ch!=='object')d.ch={};if(!d.tb)d.tb={n:0,t:33,p:0};return d}
let DSUB='',DARG=null;

/* ---------- موسوعة الأحاديث: من الشبكة أول مرة، وبعدها من التخزين (بيشتغل بلا نت) ---------- */
const HE='https://hadeethenc.com/api/v1/',HEC='zw-keep-hadeeth';
async function heGet(path){const url=HE+path;let C=null;try{C=await caches.open(HEC)}catch(_){}
  if(C){try{const m=await C.match(url);if(m){const d=await m.json();return d}}catch(_){}}
  const r=await fetch(url);if(!r.ok)throw new Error('he '+r.status);const cp=r.clone();if(C)C.put(url,cp).catch(()=>{});return r.json()}
const heLang=()=>(DARG&&DARG.l)||'ar';
const heRTL=l=>['ar','ur','fa','ps','ug','ku','prs','sd','dv'].includes(l);
let HECATS={};
function heCats(l){if(HECATS[l])return Promise.resolve(HECATS[l]);return heGet('categories/list/?language='+l).then(d=>HECATS[l]=d)}

/* مواقيت الصلاة: الوقت بسطر، وص/م تحته صغيرة، والصلاة الجاية مميّزة — ما بيتزاحم حتى على 320 */
function dPT(P,line){const nx=PK.find(p=>line&&line.indexOf(PN[p])>=0);
  return PK.map(p=>{const f=String(fmt(P[p])),i=f.lastIndexOf(' '),t=i>0?f.slice(0,i):f,ap=i>0?f.slice(i+1):'';
    return`<span class="${p===nx?'nx':''}"><b>${PN[p]}</b><strong>${esc(t)}</strong>${ap?`<em>${esc(ap)}</em>`:''}</span>`}).join('')}
/* ---------- الصفحة الرئيسية للقسم ---------- */
function dinCards(d){let h='';
  if(d.c.pr){let line='';try{line=nextPrayerLine()}catch(_){}let tm='';try{tm=dPT(prayers(new Date()),line)}catch(_){}
    h+=`<button type="button" class="dcard dpr" data-dsv="salah"><span class="dch">${I('mosque')}<b>${esc(line||'مواقيت الصلاة')}</b></span><span class="dpt">${tm}</span></button>`}
  if(d.c.rd){let p=1,t='';try{p=MU().p;t=qrHead(p).t}catch(_){}
    h+=`<button type="button" class="dcard drd" data-dread><span class="dch">${I('quran')}<b>أكمل قراءتك</b></span><span class="dsm">${esc(t)} · صفحة ${p}</span><span class="dgo">${I('chev')}</span></button>`}
  if(d.c.hd)h+=`<div class="dcard dhd" id="dHd"><span class="dch">${I('book')}<b>حديث اليوم</b></span><p class="dload">نجهّز حديث اليوم…</p></div>`;
  return h?`<div class="dcards">${h}</div>`:''}
function renderDin(){const v=$('#v-din');if(!v)return;const d=DG();
  v.classList.remove('din-in');void v.offsetWidth;v.classList.add('din-in');
  if(DSUB){v.innerHTML=dinPage(DSUB);try{(DAFT[DSUB]||(()=>{}))()}catch(e){console.error(e)}return}
  const on=d.o.filter(k=>!d.off.includes(k));
  v.innerHTML=`<header class="dhead"><div><h2>الدين</h2><p>كل المحتوى من مصادر رسمية وموثوقة</p></div><button type="button" class="dset" data-dord>${I('settings')}<span>ترتيب الخدمات</span></button></header>
    ${dinCards(d)}
    <div class="dgrid${d.m==='s'?' simple':''}">${on.map(k=>{const s=DS(k);return`<button type="button" class="dtile" data-dsv="${k}" style="--t:${s[4]}"><span class="dti">${I(s[3])}</span><span class="dtt"><b>${s[1]}</b><small>${s[2]}</small></span></button>`}).join('')}</div>
    ${on.length?'':'<p class="dnote">كل الخدمات مخفية. افتح «ترتيب الخدمات» ورجّع اللي بدك ياه.</p>'}`;
  if(d.c.hd)dinHadeethDay()}
/* حديث اليوم: من «الفضائل» و«الآداب»، نفس الحديث طول اليوم */
/* حديث يوم معيّن (نفس الاختيار لكل الناس بنفس اليوم) — كل طلب بينحفظ بالكاش */
async function heDay(day){const cat=day%2?'265':'267';
  const m=await heGet('hadeeths/list/?language=ar&category_id='+cat+'&page=1&per_page=1'),n=+m.meta.total_items||1,pg=(Math.floor(day/2)*7)%n+1;
  const L=await heGet('hadeeths/list/?language=ar&category_id='+cat+'&page='+pg+'&per_page=1'),id=L.data[0].id,h=await heGet('hadeeths/one/?language=ar&id='+id);return{id,h}}
/* بدون نت: منجهّز أحاديث الـ30 يوم الجاية بالخلفية مرة بالأسبوع (إذا في نت، ومش وضع توفير البيانات) */
function heAhead(){try{const K='zw-he-ahead',last=+localStorage.getItem(K)||0;if(Date.now()-last<7*864e5||!navigator.onLine||(navigator.connection&&navigator.connection.saveData))return;
  const run=async()=>{const d0=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5);let ok=0;
    for(let i=0;i<30;i++){try{await heDay(d0+i);ok++}catch(_){break}await new Promise(r=>setTimeout(r,400))}
    if(ok>=30)localStorage.setItem(K,String(Date.now()))};
  (window.requestIdleCallback||(f=>setTimeout(f,4000)))(()=>run(),{timeout:15000})}catch(_){}}
setTimeout(heAhead,20000);
async function dinHadeethDay(){const box=$('#dHd');if(!box)return;try{
  const day=Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5),{id,h}=await heDay(day);
  if(!$('#dHd'))return;box.innerHTML=`<span class="dch">${I('book')}<b>حديث اليوم</b><em class="dgr">${esc(h.grade||'')}</em></span><p class="dtx">${esc(h.hadeeth)}</p><span class="dsm">${esc(h.attribution||'')}</span><button type="button" class="dlink" data-dh="${esc(id)}">الشرح والفوائد ${I('chev')}</button>`}
  catch(_){const b=$('#dHd');if(b)b.innerHTML=`<span class="dch">${I('book')}<b>حديث اليوم</b></span><p class="dload">بيظهر حديث اليوم لما تكون متصل بالإنترنت.</p>`}}

/* ---------- الصفحات الداخلية ---------- */
function dinPage(k){const s=DS(k)||{};const T={hadith:['الحديث','موسوعة الأحاديث النبوية'],cat:[(DARG&&DARG.t)||'السنة النبوية','موسوعة الأحاديث النبوية']}[k];
  const t=T?T[0]:s[1],sub=T?T[1]:s[2];
  return`<header class="dsub"><button type="button" class="dback" data-dback aria-label="رجوع">${I('chev')}</button><div><h2>${esc(t||'')}</h2><p>${esc(sub||'')}</p></div></header><div class="dbody" id="dBody">${(DPG[k]||(()=>''))()}</div>`}
function dinGo(k,arg){DSUB=k;DARG=arg||null;try{history.pushState({zw:1,v:'din',din:k,da:DARG},'','#din')}catch(_){}
  renderDin();scrollTo({top:0})}
function dinBack(){if(history.state&&history.state.din){history.back();return}DSUB='';DARG=null;renderDin()}
addEventListener('popstate',e=>{if(curView()!=='din')return;const st=e.state||{},k=st.din||'';DSUB=k;DARG=st.da||null;renderDin()});
function dinOpen(k){const d=DG();
  if(k==='quran'){go('mushaf');return}if(k==='adhkar'){go('hisn');return}
  if(k==='fatwa'){go('hisn');setTimeout(()=>{try{setFaith('fatwa')}catch(_){}},0);return}
  if(k==='khatma'){openSheet('khatma');return}
  dinGo(k)}
const DPG={},DAFT={};

/* ===== السنة النبوية ===== */
DPG.sunnah=()=>`<p class="dnote">كل حديث هون معه درجته وتخريجه وشرحه، من «موسوعة الأحاديث النبوية» (HadeethEnc)، وكل حديث فيها مراجَع علمياً قبل نشره.</p>
  <div id="dCats" class="dlist"><p class="dload">نجهّز الأبواب…</p></div>
  ${DG().fav.length?`<h3 class="dh3">${I('bookmark')} الأحاديث المحفوظة</h3><div class="dlist">${DG().fav.map(x=>`<button type="button" class="drow" data-dh="${esc(x[0])}"><span>${esc(x[1])}</span>${I('chev')}</button>`).join('')}</div>`:''}
  <p class="dsrc">المصدر: <a href="https://hadeethenc.com" data-dext>HadeethEnc.com · موسوعة الأحاديث النبوية</a></p>`;
DAFT.sunnah=()=>{heGet('categories/roots/?language='+heLang()).then(R=>{const b=$('#dCats');if(!b)return;
  b.innerHTML=R.map(c=>`<button type="button" class="drow" data-dcat="${c.id}" data-dct="${esc(c.title)}"><span>${esc(c.title)}</span><small>${c.hadeeths_count}</small>${I('chev')}</button>`).join('')}).catch(()=>{const b=$('#dCats');if(b)b.innerHTML=dOff()})};
const dOff=()=>'<p class="dload">ما قدرنا نوصل للموسوعة. افتحها مرة وإنت متصل، وبعدها اللي فتحته بيضل محفوظ بلا نت.</p>';
DPG.cat=()=>`<div id="dSubc" class="dchips"></div><div id="dHl" class="dlist"><p class="dload">نجهّز الأحاديث…</p></div><div class="dmore" id="dMore"></div>`;
DAFT.cat=()=>{const c=DARG.c,l=heLang();
  heCats(l).then(A=>{const s=A.filter(x=>x.parent_id===c);const b=$('#dSubc');if(b&&s.length)b.innerHTML=s.map(x=>`<button type="button" data-dcat="${x.id}" data-dct="${esc(x.title)}">${esc(x.title)}</button>`).join('')}).catch(()=>{});
  dinList(1)};
function dinList(pg){const c=DARG.c,l=heLang();heGet(`hadeeths/list/?language=${l}&category_id=${c}&page=${pg}&per_page=20`).then(d=>{const b=$('#dHl'),m=$('#dMore');if(!b)return;
  const h=d.data.map(x=>`<button type="button" class="drow" data-dh="${x.id}" dir="${heRTL(l)?'rtl':'ltr'}"><span>${esc(x.title)}</span>${I('chev')}</button>`).join('');
  if(pg===1)b.innerHTML=h||'<p class="dload">ما في أحاديث بهالباب.</p>';else b.insertAdjacentHTML('beforeend',h);
  const more=+d.meta.current_page<+d.meta.last_page;if(m)m.innerHTML=more?`<button type="button" class="pill" data-dmore="${pg+1}">أحاديث أكثر (${d.meta.total_items})</button>`:''}).catch(()=>{const b=$('#dHl');if(b&&pg===1)b.innerHTML=dOff()})}
DPG.hadith=()=>'<div id="dHad"><p class="dload">نجهّز الحديث…</p></div>';
DAFT.hadith=()=>{const id=DARG.h,l=heLang();heGet(`hadeeths/one/?language=${l}&id=${id}`).then(h=>{const b=$('#dHad');if(!b)return;const fav=DG().fav.some(x=>x[0]===String(id)),dr=heRTL(l)?'rtl':'ltr';
  const W=Array.isArray(h.words_meanings)?h.words_meanings:[],H=Array.isArray(h.hints)?h.hints:[];
  b.innerHTML=`<article class="dhad" dir="${dr}"><h3>${esc(h.title||'')}</h3><p class="dtx">${esc(h.hadeeth||'')}</p>
    <div class="dmeta">${h.grade?`<em class="dgr">${esc(h.grade)}</em>`:''}${h.attribution?`<span>${esc(h.attribution)}</span>`:''}</div>
    ${h.explanation?`<section><h4>${l==='ar'?'الشرح':'Explanation'}</h4><p>${esc(h.explanation).replace(/\n/g,'<br>')}</p></section>`:''}
    ${H.length?`<section><h4>${l==='ar'?'من فوائد الحديث':'Benefits'}</h4><ul>${H.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></section>`:''}
    ${W.length?`<section><h4>معاني الكلمات</h4><dl>${W.map(x=>`<dt>${esc(x.word||'')}</dt><dd>${esc(x.meaning||'')}</dd>`).join('')}</dl></section>`:''}
    ${h.reference?`<details><summary>${l==='ar'?'التخريج والمراجع':'References'}</summary><p>${esc(h.reference).replace(/\n/g,'<br>')}</p></details>`:''}</article>
  <div class="dact"><button type="button" class="pill${fav?' on':''}" data-dfav="${esc(id)}" data-dft="${esc(h.title||'')}">${I('bookmark')}<span>${fav?'محفوظ':'احفظ'}</span></button>
    <button type="button" class="pill" data-dcopy>${I('copy')}<span>نسخ</span></button><button type="button" class="pill" data-dshare>${I('share')}<span>مشاركة</span></button>
    ${Array.isArray(h.translations)&&h.translations.length>1?`<label class="dlang">${I('globe')}<select data-dlang aria-label="لغة الحديث">${h.translations.map(c=>`<option value="${c}"${c===l?' selected':''}>${esc(LNAME[c]||c)}</option>`).join('')}</select></label>`:''}</div>
  <p class="dsrc">المصدر: <a href="https://hadeethenc.com/${l}/browse/hadith/${encodeURIComponent(id)}" data-dext>موسوعة الأحاديث النبوية · HadeethEnc.com</a></p>`;
  DHCUR=h}).catch(()=>{const b=$('#dHad');if(b)b.innerHTML=dOff()})};
let DHCUR=null;const dHTxt=h=>`${h.hadeeth}\n${h.grade?'['+h.grade+'] ':''}${h.attribution||''}\nمن موسوعة الأحاديث النبوية · زوّادة`;
const LNAME={ar:'العربية',en:'English',ur:'اردو',es:'Español',id:'Indonesia',ug:'ئۇيغۇرچە',bn:'বাংলা',fr:'Français',tr:'Türkçe',ru:'Русский',bs:'Bosanski',si:'සිංහල',hi:'हिन्दी',zh:'中文',fa:'فارسی',vi:'Tiếng Việt',tl:'Tagalog',ku:'Kurdî',ha:'Hausa',pt:'Português',ml:'മലയാളം',te:'తెలుగు',sw:'Kiswahili',ta:'தமிழ்',my:'မြန်မာ',th:'ไทย',de:'Deutsch',ja:'日本語',ps:'پښتو',as:'অসমীয়া',sq:'Shqip',sv:'Svenska',am:'አማርኛ',nl:'Nederlands',gu:'ગુજરાતી',ky:'Кыргызча',ne:'नेपाली',yo:'Yorùbá',lt:'Lietuvių',prs:'دری',sr:'Српски',so:'Soomaali',tg:'тоҷикӣ',rw:'Kinyarwanda',ro:'Română',hu:'Magyar',cs:'Čeština',mos:'Moore',mg:'Malagasy',ff:'Fulfulde',it:'Italiano',om:'Oromoo',kn:'ಕನ್ನಡ',wo:'Wolof',bg:'Български',az:'Azərbaycan',el:'Ελληνικά',ak:'Akan',uz:'O‘zbek',uk:'Українська',ka:'ქართული',ln:'Lingala',mk:'Македонски',km:'ភាសាខ្មែរ',bm:'Bambara',pa:'ਪੰਜਾਬੀ',mr:'मराठी',da:'Dansk',rn:'Kirundi',yao:'Yao',kmr:'Kurmancî',ms:'Bahasa Melayu',or:'ଓଡ଼ିଆ'};

/* ===== نبينا محمد ﷺ: محطات السيرة ===== */
const SIRA=[
  ['قبل البعثة',[
    ['عام الفيل · نحو 571م','مولده ﷺ','وُلد بمكة يوم الاثنين من شهر ربيع الأول، وتوفي أبوه عبدالله قبل ولادته.','390'],
    ['طفولته','في بادية بني سعد','أرضعته حليمة السعدية، ثم توفيت أمه آمنة وهو ابن ست سنين، فكفله جده عبدالمطلب ثم عمه أبو طالب.',''],
    ['25 سنة','زواجه من خديجة رضي الله عنها','تزوّج خديجة بنت خويلد، وكانت أول من آمن به.',''],
    ['35 سنة','بناء الكعبة','شارك قريشاً في بنائها، واحتكموا إليه في وضع الحجر الأسود فوضعه في ثوب رفعته القبائل، ثم وضعه بيده.','']]],
  ['العهد المكي',[
    ['40 سنة','البعثة','نزل عليه الوحي في غار حراء بأول سورة العلق: ﴿اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ﴾.','399'],
    ['السنوات الأولى','الدعوة سرّاً ثم جهراً','دعا أهله وأصحابه المقرّبين سرّاً ثلاث سنين، ثم أُمر بالجهر: ﴿فَاصْدَعْ بِمَا تُؤْمَرُ﴾.',''],
    ['5 من البعثة','الهجرة إلى الحبشة','هاجر عدد من الصحابة إلى النجاشي فراراً بدينهم من أذى قريش.',''],
    ['10 من البعثة','عام الحزن والطائف','توفي عمه أبو طالب وزوجه خديجة، وخرج إلى الطائف يدعو أهلها فردّوه.',''],
    ['قبل الهجرة','الإسراء والمعراج','أُسري به من المسجد الحرام إلى المسجد الأقصى، ثم عُرج به إلى السماء، وفُرضت الصلوات الخمس.',''],
    ['12 و13 من البعثة','بيعتا العقبة','بايعه الأنصار من أهل يثرب، فكانت تمهيداً للهجرة.','']]],
  ['العهد المدني',[
    ['1هـ · 622م','الهجرة إلى المدينة','هاجر مع أبي بكر الصديق رضي الله عنه، فبنى مسجد قباء ثم المسجد النبوي، وآخى بين المهاجرين والأنصار.','401'],
    ['2هـ','تحويل القبلة وبدر','تحوّلت القبلة إلى الكعبة، وفُرض صيام رمضان، ونصر الله المسلمين في بدر في رمضان.','403'],
    ['3هـ','غزوة أحد','في شوال، واستُشهد فيها عمه حمزة رضي الله عنه.','403'],
    ['5هـ','غزوة الأحزاب','حفر المسلمون الخندق حول المدينة، وردّ الله الأحزاب.','403'],
    ['6هـ','صلح الحديبية','صالح قريشاً، ونزلت بعده سورة الفتح: ﴿إِنَّا فَتَحْنَا لَكَ فَتْحًا مُبِينًا﴾.',''],
    ['7هـ','خيبر وعمرة القضاء','فُتحت خيبر، واعتمر النبي ﷺ وأصحابه عمرة القضاء.','403'],
    ['8هـ','فتح مكة','دخلها في رمضان فاتحاً وعفا عن أهلها، وطهّر الكعبة من الأصنام، ثم كانت غزوة حنين.','403'],
    ['9هـ','تبوك وعام الوفود','آخر غزواته، وتتابعت وفود العرب تدخل في الإسلام.','403'],
    ['10هـ','حجة الوداع','حجّ حجّته الوحيدة وخطب الناس، ونزل يوم عرفة: ﴿الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ﴾.',''],
    ['11هـ','وفاته ﷺ','توفي يوم الاثنين من ربيع الأول وله ثلاث وستون سنة، ودُفن في حجرة عائشة رضي الله عنها.','405']]]];
DPG.nabi=()=>`<div class="dchips"><button type="button" data-dcat="406" data-dct="الشمائل المحمدية">الشمائل المحمدية</button><button type="button" data-dcat="735" data-dct="الخصائص النبوية">الخصائص النبوية</button><button type="button" data-dcat="403" data-dct="غزواته وسراياه ﷺ">غزواته</button><button type="button" data-dcat="367" data-dct="السيرة النبوية">كل أحاديث السيرة</button></div>
  ${SIRA.map(([g,L])=>`<h3 class="dh3">${g}</h3><ol class="dtl">${L.map(([w,t,x,c])=>`<li><span class="dtw">${w}</span><b>${t}</b><p>${x}</p>${c?`<button type="button" class="dlink" data-dcat="${c}" data-dct="${esc(t)}">أحاديث عن هالمحطة ${I('chev')}</button>`:''}</li>`).join('')}</ol>`).join('')}
  <p class="dsrc">المحطات مختصرة من «الرحيق المختوم» للشيخ صفي الرحمن المباركفوري (الفائز بالجائزة الأولى في مسابقة رابطة العالم الإسلامي)، والأحاديث من موسوعة الأحاديث النبوية.</p>`;

/* ===== الحرمان الشريفان: البث الرسمي ===== */
const HARAM=[['مكة المكرمة · المسجد الحرام','قناة القرآن الكريم','UCos52azQNBgW63_9uDJoPDA','https://www.youtube.com/@SaudiQuranTv/live'],
  ['المدينة المنورة · المسجد النبوي','قناة السنة النبوية','UCROKYPep-UuODNwyipe6JMw','https://www.youtube.com/@SaudiSunnahTv/live']];
DPG.haram=()=>`${HARAM.map(([t,c,id,u],i)=>`<section class="dlive"><h3>${t}</h3><div class="dvid" id="dV${i}"><button type="button" class="dplay" data-dlive="${i}">${I('play')}<span>شغّل البث المباشر</span><small>${c}</small></button></div>
    <button type="button" class="dlink" data-dext-u="${u}">افتح البث على يوتيوب ${I('chev')}</button></section>`).join('')}
  <h3 class="dh3">من فضل المسجدين</h3>
  <blockquote class="dq">«صلاةٌ في مسجدي هذا خيرٌ من ألف صلاة فيما سواه إلا المسجد الحرام»<cite>متفق عليه</cite></blockquote>
  <blockquote class="dq">«لا تُشَدُّ الرحال إلا إلى ثلاثة مساجد: المسجد الحرام، ومسجد الرسول ﷺ، والمسجد الأقصى»<cite>متفق عليه</cite></blockquote>
  <p class="dsrc">البث الرسمي من هيئة الإذاعة والتلفزيون السعودية: قناة القرآن الكريم وقناة السنة النبوية.</p>`;

/* ===== الصلاة والقبلة والمسبحة ===== */
const KAABA=[21.422487,39.826206];
function qibla(){const r=x=>x*Math.PI/180,d=x=>x*180/Math.PI,f1=r(LAT),f2=r(KAABA[0]),dl=r(KAABA[1]-LNG);
  const b=(d(Math.atan2(Math.sin(dl)*Math.cos(f2),Math.cos(f1)*Math.sin(f2)-Math.sin(f1)*Math.cos(f2)*Math.cos(dl)))+360)%360;
  const a=Math.sin((f2-f1)/2)**2+Math.cos(f1)*Math.cos(f2)*Math.sin(dl/2)**2,km=6371*2*Math.atan2(Math.sqrt(a),Math.sqrt(1-a));return{b,km}}
const TSB=['سبحان الله','الحمد لله','الله أكبر','لا إله إلا الله','أستغفر الله','سبحان الله وبحمده'];
/* البوصلة: قرص بتدريجات وجهات ونجمة شامية بالنص، والإبرة بتدور لاتجاه الكعبة */
function compSVG(){let t='';for(let i=0;i<72;i++){const a=i*5,big=i%6===0,r1=93,r2=big?83:88;t+=`<line x1="100" y1="${100-r1}" x2="100" y2="${100-r2}" transform="rotate(${a} 100 100)" class="${big?'tk b':'tk'}"/>`}
  /* الحروف والأرقام واقفة دايماً (ما بتنقلب)، بس مكانها على الدائرة */
  const at=(a,r)=>[(100+r*Math.sin(a*Math.PI/180)).toFixed(1),(100-r*Math.cos(a*Math.PI/180)).toFixed(1)];
  const L=[['ش',0],['ق',90],['ج',180],['غ',270]].map(([c,a])=>{const[x,y]=at(a,73);return`<text x="${x}" y="${y}" class="${a?'cd':'cd n'}">${c}</text>`}).join('');
  const N=[30,60,120,150,210,240,300,330].map(a=>{const[x,y]=at(a,75);return`<text x="${x}" y="${y}" class="dg">${a}</text>`}).join('');
  const st=(r,c)=>{let p='';for(let k=0;k<16;k++){const rr=k%2?r*.7654:r,an=k*Math.PI/8;p+=(100+rr*Math.sin(an)).toFixed(2)+','+(100-rr*Math.cos(an)).toFixed(2)+' '}return`<polygon points="${p}" class="${c}"/>`};
  return`<svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="97" class="face"/>${t}${L}${N}<circle cx="100" cy="100" r="63" class="inr"/>${st(30,'st1')}${st(19,'st2')}
    <g class="dnd"><polygon points="100,58 107,100 100,110 93,100" class="nd"/><polygon points="93,100 100,128 107,100" class="ndt"/>
      <g class="kb"><rect x="92" y="40" width="16" height="16" rx="2.5" class="kb1"/><rect x="92" y="44.5" width="16" height="2.8" class="kb2"/></g></g>
    <circle cx="100" cy="100" r="6" class="cap"/><circle cx="100" cy="100" r="2.2" class="cap2"/></svg>`}
DPG.salah=()=>{let P=null,nx='';try{P=prayers(new Date());nx=nextPrayerLine()}catch(_){}const q=qibla(),tb=DG().tb,f=tb.t?(tb.n%tb.t||(tb.n?tb.t:0))/tb.t:0;
  return`<section class="dbox"><h3>${I('clock')} مواقيت اليوم</h3>${nx?`<p class="dsm">${esc(nx)}</p>`:''}${P?`<div class="dpt big">${dPT(P,nx)}</div>`:''}
    <button type="button" class="dlink" data-dprset>إعدادات الموقع وطريقة الحساب ${I('chev')}</button></section>
  <section class="dbox dqb"><h3>${I('compass')} اتجاه القبلة</h3>
    <div class="dcomp" id="dComp" style="--q:0deg" data-q="${q.b.toFixed(1)}"><div class="dbez"><i class="dlub" aria-hidden="true"></i><div class="ddial" id="dDial">${compSVG()}</div></div></div>
    <div class="dqst"><span><b>${Math.round(q.b)}°</b><small>من الشمال، مع عقارب الساعة</small></span><span><b>${Math.round(q.km).toLocaleString('en')} كم</b><small>المسافة إلى مكة المكرمة</small></span></div>
    <p class="dcs" id="dCompS" role="status">شغّل البوصلة وحط الجوال مسطّح، وبيدور القرص معك.</p><button type="button" class="pill pri" data-dcomp>${I('compass')}<span>شغّل البوصلة</span></button></section>
  <section class="dbox dtsb"><h3>${I('beads')} المسبحة</h3><div class="dchips">${TSB.map((t,i)=>`<button type="button" data-dtp="${i}" class="${tb.p===i?'on':''}">${t}</button>`).join('')}</div>
    <button type="button" class="dcount" data-dtap aria-label="سبّح، العدد ${tb.n}" style="--f:${f.toFixed(4)}"><svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="55" class="tr"/><circle cx="60" cy="60" r="55" class="pg" pathLength="100"/></svg>
      <span class="dcin"><b id="dTc">${tb.n}</b><small>${TSB[tb.p]||TSB[0]}</small><em>${tb.t?'من '+tb.t:'بلا حد'}</em></span></button>
    <div class="dchips"><button type="button" data-dtt="33" class="${tb.t===33?'on':''}">33</button><button type="button" data-dtt="100" class="${tb.t===100?'on':''}">100</button><button type="button" data-dtt="0" class="${!tb.t?'on':''}">بلا حد</button><button type="button" data-dtr>${I('undo')} صفّر</button></div></section>`};
/* الإبرة بتلفّ لاتجاه القبلة مرة وحدة لما تظهر الصفحة */
DAFT.salah=()=>{const c=$('#dComp');if(!c)return;requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.setProperty('--q',c.dataset.q+'deg');c.classList.add('in')}))};
let DCOMP=null;
function dinCompass(){const S0=$('#dCompS'),say=t=>{if(S0)S0.textContent=t};let acc=null,last=0,got=false,wasOk=false;
  const set=h=>{const c=$('#dComp'),d=$('#dDial');if(!c||!d){stopComp();return}got=true;
    /* أقصر طريق بين قراءتين حتى ما يلفّ القرص دورة كاملة من 359 لـ 0 */
    if(acc===null){acc=h;last=h}else{const dl=((h-last+540)%360)-180;acc+=dl;last=h}
    d.style.transform=`rotate(${(-acc).toFixed(1)}deg)`;d.style.setProperty('--hd',acc.toFixed(1)+'deg');const q=+c.dataset.q,df=Math.abs(((q-h+540)%360)-180),ok=df<4;
    c.classList.toggle('ok',ok);c.classList.add('live');
    if(ok&&!wasOk){try{navigator.vibrate&&navigator.vibrate(18)}catch(_){}}wasOk=ok;
    say(ok?'إنت باتجاه القبلة':(((q-h+540)%360)-180>0?'لفّ لليمين ':'لفّ لليسار ')+Math.round(df)+'°')};
  const on=e=>{let h=null;if(typeof e.webkitCompassHeading==='number')h=e.webkitCompassHeading;else if(e.absolute&&e.alpha!=null)h=360-e.alpha;if(h!=null)set((h+360)%360)};
  const start=()=>{stopComp();const ev='ondeviceorientationabsolute' in window?'deviceorientationabsolute':'deviceorientation';addEventListener(ev,on);DCOMP=()=>removeEventListener(ev,on);say('نقرأ البوصلة…');
    setTimeout(()=>{if(!got&&$('#dComp'))say('جهازك ما عطانا البوصلة. وجّه الجوال على '+Math.round(qibla().b)+'° من الشمال.')},2500)};
  try{if(typeof DeviceOrientationEvent!=='undefined'&&typeof DeviceOrientationEvent.requestPermission==='function'){DeviceOrientationEvent.requestPermission().then(r=>{if(r==='granted')start();else say('ما سمحت بالبوصلة.')}).catch(()=>{});return}}catch(_){}
  if(typeof DeviceOrientationEvent==='undefined'){say('جهازك ما فيه بوصلة. استعمل الرقم فوق.');return}start()}
function stopComp(){if(DCOMP){DCOMP();DCOMP=null}}

/* ===== الحج والعمرة ===== */
const TALB='لبيك اللهم لبيك، لبيك لا شريك لك لبيك، إن الحمد والنعمة لك والملك، لا شريك لك';
const UMRA=[['الإحرام من الميقات','يغتسل ويتطيّب في بدنه، ويلبس الرجل إزاراً ورداءً أبيضين، وتلبس المرأة ما شاءت من الثياب الساترة بلا نقاب ولا قفازين، ثم ينوي العمرة ويقول: لبيك عمرة.'],
  ['التلبية','يكثر منها من الميقات حتى يبدأ الطواف.'],
  ['الطواف','سبعة أشواط حول الكعبة يبدأ كل شوط من الحجر الأسود وينتهي إليه، والكعبة عن يساره، ويُسنّ للرجل الاضطباع والرَّمَل في الأشواط الثلاثة الأولى.'],
  ['ركعتا الطواف','يصلّيهما خلف مقام إبراهيم إن تيسّر، ويقرأ فيهما بـ«الكافرون» و«الإخلاص».'],
  ['السعي','سبعة أشواط بين الصفا والمروة، يبدأ بالصفا وينتهي بالمروة.'],
  ['الحلق أو التقصير','والحلق أفضل للرجل، وتقصّر المرأة من أطراف شعرها قدر أنملة، وبهذا تمّت العمرة.']];
const HAJJ=[['8 ذو الحجة · يوم التروية','يُحرم بالحج من مكانه، ويذهب إلى منى، فيصلّي فيها الظهر والعصر والمغرب والعشاء والفجر، كل صلاة في وقتها، والرباعية ركعتين.'],
  ['9 ذو الحجة · يوم عرفة','بعد طلوع الشمس يسير إلى عرفة، فيصلّي الظهر والعصر جمعاً وقصراً، ويتفرّغ للدعاء حتى غروب الشمس، ثم ينصرف إلى مزدلفة فيصلّي المغرب والعشاء جمعاً ويبيت فيها.'],
  ['10 ذو الحجة · يوم النحر','يصلّي الفجر بمزدلفة ويذكر الله، ثم يدفع إلى منى قبل طلوع الشمس، فيرمي جمرة العقبة بسبع حصيات، ثم ينحر هديه، ثم يحلق أو يقصّر، ثم يطوف طواف الإفاضة ويسعى إن كان عليه سعي.'],
  ['11 – 13 · أيام التشريق','يبيت بمنى، ويرمي الجمرات الثلاث كل يوم بعد الزوال: الصغرى ثم الوسطى ثم العقبة، كل واحدة بسبع حصيات. ومن تعجّل خرج يوم 12 قبل غروب الشمس.'],
  ['قبل السفر','طواف الوداع، إلا الحائض والنفساء فلا وداع عليهما.']];
const MIQ=[['ذو الحليفة (أبيار علي)','لأهل المدينة ومن مرّ بها'],['الجحفة (ويُحرم الناس من رابغ)','لأهل الشام ومصر والمغرب'],['قرن المنازل (السيل الكبير)','لأهل نجد والطائف'],['يلملم (السعدية)','لأهل اليمن'],['ذات عرق (الضريبة)','لأهل العراق'],['ومن كان دونها','فمن حيث أنشأ، حتى أهل مكة يُحرمون للحج من مكة']];
DPG.hajj=()=>{const t=(DARG&&DARG.t)||'umra';const step=(L)=>`<ol class="dsteps">${L.map(([a,b],i)=>`<li><span class="dno">${i+1}</span><div><b>${a}</b><p>${b}</p></div></li>`).join('')}</ol>`;
  return`<div class="seg dseg" role="tablist"><button type="button" role="tab" data-dhj="umra" class="${t==='umra'?'on':''}">العمرة</button><button type="button" role="tab" data-dhj="hajj" class="${t==='hajj'?'on':''}">الحج</button><button type="button" role="tab" data-dhj="miq" class="${t==='miq'?'on':''}">المواقيت</button></div>
  ${t==='umra'?step(UMRA):t==='hajj'?`<p class="dnote">الحج يوماً بيوم، على صفة حج التمتّع، وهو الأفضل لمن لم يسق الهدي.</p>`+step(HAJJ):`<p class="dnote">وقّتها النبي ﷺ (متفق عليه من حديث ابن عباس، وذات عرق من حديث عائشة عند أبي داود والنسائي)، ولا يتجاوزها مريد الحج أو العمرة إلا محرماً.</p><div class="dlist">${MIQ.map(([a,b])=>`<div class="drow st"><span><b>${a}</b><small>${b}</small></span></div>`).join('')}</div>`}
  <blockquote class="dq">${TALB}<cite>التلبية</cite></blockquote>
  <div class="dact"><button type="button" class="pill pri" data-dext-u="https://www.nusuk.sa">${I('globe')}<span>منصة نسك الرسمية للتصاريح</span></button><button type="button" class="pill" data-dcat="138" data-dct="الحج والعمرة">${I('book')}<span>أحاديث الحج والعمرة</span></button></div>
  <p class="dsrc">مختصر من كتاب «التحقيق والإيضاح لكثير من مسائل الحج والعمرة والزيارة» لسماحة الشيخ عبدالعزيز بن باز رحمه الله. للتفصيل ارجع للكتاب على <a href="https://binbaz.org.sa" data-dext>موقعه الرسمي</a>.</p>`};

/* ===== العلم والمكتبة: المواقع الرسمية ===== */
const ILM=[['binbaz.org.sa','موقع سماحة الشيخ عبدالعزيز بن باز','فتاواه ودروسه وكتبه — الموقع الرسمي'],['binothaimeen.net','موقع الشيخ محمد بن صالح العثيمين','مؤلفاته وشروحه وفتاواه — الموقع الرسمي'],
  ['alifta.gov.sa','الرئاسة العامة للبحوث العلمية والإفتاء','فتاوى اللجنة الدائمة وهيئة كبار العلماء'],['dorar.net','الدرر السنية','الموسوعة الحديثية والعقدية والفقهية والتاريخية'],
  ['hadeethenc.com','موسوعة الأحاديث النبوية','الأحاديث بشروحها وترجماتها'],['qurancomplex.gov.sa','مجمع الملك فهد لطباعة المصحف الشريف','المصحف والتفاسير والترجمات المعتمدة'],
  ['quran.ksu.edu.sa','مصحف جامعة الملك سعود','تفاسير وتلاوات وترجمات'],['islamhouse.com','دار الإسلام (IslamHouse)','كتب ومواد دعوية بأكثر من مئة لغة'],['moia.gov.sa','وزارة الشؤون الإسلامية والدعوة والإرشاد','الجهة الرسمية للدعوة والمساجد']];
DPG.ilm=()=>`<p class="dnote">مواقع رسمية لعلماء ومؤسسات سعودية معتمدة. بتنفتح جوّا زوّادة.</p><div class="dlist">${ILM.map(([u,t,s])=>`<button type="button" class="drow" data-dext-u="https://${u}"><span><b>${t}</b><small>${s} · ${u}</small></span>${I('chev')}</button>`).join('')}</div>`;

/* ===== دعوة الجاليات ===== */
DPG.jaliyat=()=>`<p class="dnote">اختر لغة صاحبك: بتطلعلك أبواب الأحاديث مترجمة بلغته مع شرحها، وفيك تشاركه الحديث مباشرة. ومن دار الإسلام كتب تعريفية بلغته.</p><div id="dLangs" class="dlangs"><p class="dload">نجهّز اللغات…</p></div>`;
DAFT.jaliyat=()=>{heGet('languages').then(L=>{const b=$('#dLangs');if(!b)return;b.innerHTML=L.filter(x=>x.code!=='ar').map(x=>`<button type="button" data-djl="${esc(x.code)}"><b dir="auto">${esc(x.native)}</b><small>${esc(LNAME[x.code]&&LNAME[x.code]!==x.native?LNAME[x.code]:x.code)}</small></button>`).join('')}).catch(()=>{const b=$('#dLangs');if(b)b.innerHTML=dOff()})};
DPG.jl=()=>{const l=DARG.l;return`<div class="dact"><button type="button" class="pill pri" data-dext-u="https://islamhouse.com/${encodeURIComponent(l)}/">${I('globe')}<span>كتب ومواد بهي اللغة من دار الإسلام</span></button></div><div id="dCats" class="dlist" dir="${heRTL(l)?'rtl':'ltr'}"><p class="dload">…</p></div>`};
DAFT.jl=DAFT.sunnah;

/* ===== المناسبات والبطاقات ===== */
const OCC=[[9,1,'رمضان','«من صام رمضان إيماناً واحتساباً غُفر له ما تقدّم من ذنبه»','متفق عليه'],
  [9,21,'العشر الأواخر من رمضان','«من قام ليلة القدر إيماناً واحتساباً غُفر له ما تقدّم من ذنبه»','متفق عليه'],
  [10,1,'عيد الفطر','كان أصحاب النبي ﷺ إذا التقوا يوم العيد يقول بعضهم لبعض: تقبّل الله منا ومنك.','ذكره ابن حجر في فتح الباري وحسّن إسناده'],
  [10,2,'ست من شوال','«من صام رمضان ثم أتبعه ستاً من شوال كان كصيام الدهر»','رواه مسلم'],
  [12,1,'عشر ذي الحجة','أخبر النبي ﷺ أنه ما من أيام العمل الصالح فيها أحب إلى الله من هذه الأيام العشر.','رواه البخاري بمعناه'],
  [12,9,'يوم عرفة','«صيام يوم عرفة أحتسب على الله أن يكفّر السنة التي قبله والسنة التي بعده»','رواه مسلم'],
  [12,10,'عيد الأضحى','يوم النحر، ويبدأ ذبح الأضاحي بعد صلاة العيد إلى غروب شمس آخر أيام التشريق.','من فتاوى ابن باز'],
  [12,11,'أيام التشريق','«أيام التشريق أيام أكل وشرب وذكر لله»','رواه مسلم'],
  [1,1,'شهر الله المحرّم','«أفضل الصيام بعد رمضان شهر الله المحرّم»','رواه مسلم'],
  [1,10,'يوم عاشوراء','«صيام يوم عاشوراء أحتسب على الله أن يكفّر السنة التي قبله»، ويُستحب صيام التاسع معه.','رواه مسلم']];
const HMN=['محرم','صفر','ربيع الأول','ربيع الآخر','جمادى الأولى','جمادى الآخرة','رجب','شعبان','رمضان','شوال','ذو القعدة','ذو الحجة'];
function occNext(){const out=[],D=864e5,t0=new Date();t0.setHours(12,0,0,0);const seen=new Set();let bid=null,mon=null,thu=null,fri=null;
  for(let i=0;i<390&&out.length<OCC.length+1;i++){const d=new Date(+t0+i*D);let h;try{h=hijriDM(d)}catch(_){break}
    for(const o of OCC)if(!seen.has(o[2])&&o[0]===h.m&&o[1]===h.d){seen.add(o[2]);out.push({d,i,o})}
    if(!bid&&h.d===13)bid={d,i};const w=d.getDay();if(mon==null&&w===1)mon=i;if(thu==null&&w===4)thu=i;if(fri==null&&w===5)fri=i}
  return{out:out.sort((a,b)=>a.i-b.i),bid,mon,thu,fri}}
const dIn=i=>i===0?'اليوم':i===1?'بكرة':'بعد '+i+' يوم';
const CARDS=[['عيد مبارك','تقبّل الله منا ومنكم'],['رمضان مبارك','أعاننا الله وإياكم على صيامه وقيامه'],['حجّاً مبروراً','وسعياً مشكوراً وذنباً مغفوراً'],['كل عام وأنتم بخير','وأعاده الله علينا وعليكم بالخير']];
DPG.occ=()=>{let o={out:[]};try{o=occNext()}catch(_){}const dm=d=>{try{const h=hijriDM(d);return h.d+' '+HMN[h.m-1]}catch(_){return''}};
  return`<p class="dnote">التواريخ حسب تقويم أم القرى، وبدايات الشهور بتثبت رسمياً برؤية الهلال.</p>
  <div class="dlist">${o.out.map(({d,i,o:x})=>`<div class="docc"><span class="dwhen"><b>${dIn(i)}</b><small>${dm(d)}</small></span><div><b>${x[2]}</b><p>${x[3]}</p><cite>${x[4]}</cite></div></div>`).join('')}
    ${o.bid?`<div class="docc"><span class="dwhen"><b>${dIn(o.bid.i)}</b><small>13 – 15 من الشهر</small></span><div><b>الأيام البيض</b><p>صيام ثلاثة أيام من كل شهر كصيام الدهر، ويُستحب أن تكون في 13 و14 و15.</p><cite>متفق عليه بمعناه، وتعيين الأيام البيض عند الترمذي والنسائي</cite></div></div>`:''}
    <div class="docc"><span class="dwhen"><b>كل أسبوع</b><small>الاثنين والخميس</small></span><div><b>صيام الاثنين والخميس</b><p>تُعرض الأعمال يوم الاثنين والخميس، وكان النبي ﷺ يحب أن يُعرض عمله وهو صائم.</p><cite>رواه الترمذي بمعناه</cite></div></div>
    <div class="docc"><span class="dwhen"><b>${o.fri!=null?dIn(o.fri):'الجمعة'}</b><small>يوم الجمعة</small></span><div><b>سنن الجمعة</b><p>الاغتسال والتبكير إلى الجمعة، وقراءة سورة الكهف، والإكثار من الصلاة على النبي ﷺ.</p><cite>ثابتة في السنة، وانظر فتاوى ابن باز</cite></div></div></div>
  <h3 class="dh3">${I('image')} بطاقات تهنئة</h3><div class="dcardsel">${CARDS.map(([a,b],i)=>`<button type="button" data-dcard="${i}"><b>${a}</b><small>${b}</small></button>`).join('')}</div>`};
async function dinCard(i){const[a,b]=CARDS[i]||CARDS[0],W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  try{await document.fonts.load('80px zwq')}catch(_){}
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#1f1a14');g.addColorStop(1,'#14110d');x.fillStyle=g;x.fillRect(0,0,W,H);
  const star=(cx,cy,R,lw,col)=>{x.beginPath();for(let k=0;k<16;k++){const r=k%2?R*.7654:R,an=k*Math.PI/8;x.lineTo(cx+r*Math.sin(an),cy-r*Math.cos(an))}x.closePath();x.strokeStyle=col;x.lineWidth=lw;x.stroke()};
  for(let yy=0;yy<H+120;yy+=120)for(let xx=(yy/120%2)*60;xx<W+120;xx+=120)star(xx,yy,34,1.5,'rgba(227,201,118,.07)');
  x.strokeStyle='rgba(227,201,118,.55)';x.lineWidth=3;x.strokeRect(56,56,W-112,H-112);x.strokeStyle='rgba(227,201,118,.22)';x.lineWidth=1.5;x.strokeRect(72,72,W-144,H-144);
  star(W/2,H*.3,70,4,'#e3c976');star(W/2,H*.3,44,2,'rgba(227,201,118,.6)');
  x.direction='rtl';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#f3e6c4';x.font='120px zwq, Amiri, serif';x.fillText(a,W/2,H*.5);
  x.fillStyle='#e3c976';x.font='52px zwq, Amiri, serif';x.fillText(b,W/2,H*.62);x.font='600 28px Alx, Alexandria, sans-serif';x.fillStyle='rgba(243,230,196,.55)';x.fillText('زوّادة',W/2,H-130);
  const blob=await new Promise(r=>c.toBlob(r,'image/png'));if(!blob){toast('ما قدرنا نجهّز البطاقة');return}const f=new File([blob],'zawwada-card.png',{type:'image/png'});
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:a+' — '+b});return}}catch(_){return}
  const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download='zawwada-card.png';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);toast('نزّلنا البطاقة')}

/* ===== التحديات ===== */
const CHAL=[['salah','الصلاة على وقتها',40,'الصلوات الخمس في أول وقتها'],['adhkar','أذكار الصباح والمساء',30,'كل يوم بلا انقطاع'],['wird','ورد يومي من القرآن',30,'ولو صفحتين'],
  ['istighfar','الاستغفار مئة مرة',30,'كان النبي ﷺ يستغفر الله في اليوم مئة مرة (رواه مسلم)'],['duha','صلاة الضحى',30,'ركعتان على الأقل'],['qiyam','قيام الليل',10,'ولو ركعتين قبل الوتر'],['sadaqa','صدقة يومية',30,'ولو بالقليل']];
const dKey=(d=new Date())=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
function chStreak(L){let n=0;const D=864e5;for(let i=0;;i++){const k=dKey(new Date(Date.now()-i*D));if(L.includes(k))n++;else if(i>0||!L.length)break;else continue}return n}
DPG.chal=()=>{const C=DG().ch,tk=dKey();return`<p class="dnote">اختار تحدّي وسجّل كل يوم. الاستمرار القليل أحب إلى الله من الكثير المنقطع.</p><div class="dch2">${CHAL.map(([id,t,n,s])=>{const c=C[id],L=c?c.d:[],dn=L.length,f=Math.min(1,dn/n),today=L.includes(tk);
    return`<div class="dchal${c?' on':''}"><div class="dcr" style="--f:${f.toFixed(3)}"><b>${c?dn:n}</b><small>${c?'من '+n:'يوم'}</small></div><div class="dct"><b>${t}</b><small>${s}</small>${c?`<small>السلسلة: ${chStreak(L)} يوم</small>`:''}</div>
    ${c?(dn>=n?`<span class="ddone">${I('check')} تمّ التحدّي</span>`:`<button type="button" class="pill${today?' on':' pri'}" data-dchk="${id}"${today?' aria-pressed="true"':''}>${I('check')}<span>${today?'سجّلت اليوم':'تمّ اليوم'}</span></button>`)+`<button type="button" class="dx" data-dchx="${id}" aria-label="أوقف التحدّي">${I('plus')}</button>`:`<button type="button" class="pill" data-dchs="${id}">ابدأ</button>`}</div>`}).join('')}</div>`};

/* ---------- ترتيب الخدمات (ورقة) ---------- */
function drawDinOrd(B){$('#shT').textContent='ترتيب الخدمات';const d=DG();
  B.innerHTML=`<div class="dord"><section class="dbox"><h3>طريقة عرض الخدمات</h3><div class="seg dseg"><button type="button" data-dmode="n" class="${d.m==='n'?'on':''}">عادي</button><button type="button" data-dmode="s" class="${d.m==='s'?'on':''}">بسيط</button></div>
    ${[['pr','بطاقة مواقيت الصلاة'],['rd','بطاقة أكمل قراءتك'],['hd','بطاقة حديث اليوم']].map(([k,t])=>`<label class="dtg"><span>${t}</span><input type="checkbox" class="dsw" data-dcard-t="${k}"${d.c[k]?' checked':''}></label>`).join('')}</section>
    <p class="dnote">اسحب الخدمة من ${I('list')} للمكان اللي بدك ياه، ويتبعها ترتيبها بصفحة الدين فوراً.</p>
    <ol class="dolist" id="dOl">${d.o.map(k=>{const s=DS(k);return`<li data-k="${k}" style="--t:${s[4]}"><span class="dti">${I(s[3])}</span><b>${s[1]}</b><input type="checkbox" class="dsw" data-doff="${k}" aria-label="أظهر ${s[1]}"${d.off.includes(k)?'':' checked'}><button type="button" class="dgrip" data-dgrip aria-label="اسحب لترتيب ${s[1]}، أو استعمل الأسهم">${I('list')}</button></li>`}).join('')}</ol>
    <button type="button" class="pill" data-dreset>${I('undo')}<span>رجّع الترتيب الأصلي</span></button></div>`;
  dinDrag($('#dOl'))}
/* السحب بالإصبع أو الماوس من المقبض، والأسهم من الكيبورد */
function dinDrag(ol){if(!ol)return;let it=null,y0=0,h=0,i0=0,ix=0,R=[];
  const move=y=>{const dy=y-y0;it.style.transform=`translateY(${dy}px)`;ix=Math.max(0,Math.min(R.length-1,i0+Math.round(dy/h)));
    R.forEach((r,i)=>{if(r===it)return;let s=0;if(i0<ix&&i>i0&&i<=ix)s=-h;else if(i0>ix&&i<i0&&i>=ix)s=h;r.style.transform=s?`translateY(${s}px)`:''})};
  ol.addEventListener('pointerdown',e=>{const g=e.target.closest('[data-dgrip]');if(!g)return;it=g.closest('li');R=[...ol.children];i0=ix=R.indexOf(it);
    h=it.getBoundingClientRect().height+parseFloat(getComputedStyle(ol).rowGap||0);y0=e.clientY;it.classList.add('drag');ol.classList.add('sorting');try{g.setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()});
  ol.addEventListener('pointermove',e=>{if(it)move(e.clientY)});
  const end=()=>{if(!it)return;R.forEach(r=>r.style.transform='');it.classList.remove('drag');ol.classList.remove('sorting');const d=DG(),k=it.dataset.k;it=null;
    if(ix!==i0){d.o.splice(d.o.indexOf(k),1);d.o.splice(ix,0,k);saveG();drawDinOrd($('#shB'));if(curView()==='din'&&!DSUB)renderDin();try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}}};
  ol.addEventListener('pointerup',end);ol.addEventListener('pointercancel',end);
  ol.addEventListener('keydown',e=>{const g=e.target.closest('[data-dgrip]');if(!g||!/^Arrow(Up|Down)$/.test(e.key))return;e.preventDefault();const d=DG(),k=g.closest('li').dataset.k,i=d.o.indexOf(k),j=i+(e.key==='ArrowUp'?-1:1);
    if(j<0||j>=d.o.length)return;d.o.splice(i,1);d.o.splice(j,0,k);saveG();drawDinOrd($('#shB'));const ng=$(`#dOl li[data-k="${k}"] [data-dgrip]`);if(ng)ng.focus();if(curView()==='din'&&!DSUB)renderDin()})}
{const ds=drawSheet;drawSheet=function(...a){if(SH==='dinord'){drawDinOrd($('#shB'));return}return ds.apply(this,a)}}

/* ---------- التنقّل والأحداث ---------- */
{const a0=afterGo;afterGo=function(v){a0(v);if(v==='din')renderDin();else{stopComp();if(!NAV_POP){DSUB='';DARG=null}}}}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
  if(t.closest('#sheet')){
    const m=t.closest('[data-dmode]');if(m){DG().m=m.dataset.dmode;saveG();drawDinOrd($('#shB'));if(curView()==='din')renderDin();return}
    if(t.closest('[data-dreset]')){const d=DG();d.o=DSV.map(s=>s[0]);d.off=[];saveG();drawDinOrd($('#shB'));if(curView()==='din')renderDin();toast('رجّعنا الترتيب الأصلي');return}
    return}
  if(!t.closest('#v-din'))return;
  if(t.closest('[data-dord]')){openSheet('dinord');return}
  if(t.closest('[data-dback]')){dinBack();return}
  if(t.closest('[data-dread]')){try{qrOpen()}catch(_){go('mushaf')}return}
  const sv=t.closest('[data-dsv]');if(sv){dinOpen(sv.dataset.dsv);return}
  const ct=t.closest('[data-dcat]');if(ct){dinGo('cat',{c:ct.dataset.dcat,t:ct.dataset.dct||'',l:(DARG&&DARG.l)||'ar'});return}
  const hd=t.closest('[data-dh]');if(hd){dinGo('hadith',{h:hd.dataset.dh,l:(DARG&&DARG.l)||'ar'});return}
  const mo=t.closest('[data-dmore]');if(mo){mo.disabled=true;dinList(+mo.dataset.dmore);return}
  const ex=t.closest('[data-dext-u],[data-dext]');if(ex){e.preventDefault();const u=ex.dataset.dextU||ex.getAttribute('href');try{bOpen(u)}catch(_){window.open(u,'_blank','noopener')}return}
  const fv=t.closest('[data-dfav]');if(fv){const d=DG(),id=fv.dataset.dfav,i=d.fav.findIndex(x=>x[0]===id);if(i>=0){d.fav.splice(i,1);toast('شلناه من المحفوظة')}else{d.fav.unshift([id,fv.dataset.dft||'حديث']);d.fav=d.fav.slice(0,200);toast('حفظناه')}saveG();const on=i<0;fv.classList.toggle('on',on);fv.querySelector('span').textContent=on?'محفوظ':'احفظ';return}
  if(t.closest('[data-dcopy]')&&DHCUR){navigator.clipboard.writeText(dHTxt(DHCUR)).then(()=>toast('نسخنا الحديث'),()=>toast('ما قدرنا ننسخ'));return}
  if(t.closest('[data-dshare]')&&DHCUR){const tx=dHTxt(DHCUR);if(navigator.share)navigator.share({text:tx}).catch(()=>{});else navigator.clipboard.writeText(tx).then(()=>toast('نسخنا الحديث للمشاركة'),()=>{});return}
  const lv=t.closest('[data-dlive]');if(lv){const i=+lv.dataset.dlive,b=$('#dV'+i);if(b)b.innerHTML=`<iframe src="https://www.youtube-nocookie.com/embed/live_stream?channel=${HARAM[i][2]}&autoplay=1&playsinline=1" title="${HARAM[i][1]}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`;return}
  if(t.closest('[data-dprset]')){openSheet('prayers');return}
  if(t.closest('[data-dcomp]')){dinCompass();return}
  const tp=t.closest('[data-dtp]');if(tp){const b=DG().tb;b.p=+tp.dataset.dtp;b.n=0;saveG();renderDin();return}
  const tt=t.closest('[data-dtt]');if(tt){const b=DG().tb;b.t=+tt.dataset.dtt;saveG();renderDin();return}
  if(t.closest('[data-dtr]')){DG().tb.n=0;saveG();renderDin();return}
  if(t.closest('[data-dtap]')){const b=DG().tb;b.n++;saveG();const c=$('#dTc');if(c){c.textContent=b.n;c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop')}const bt=t.closest('[data-dtap]');bt.setAttribute('aria-label','سبّح، العدد '+b.n);bt.style.setProperty('--f',b.t?((b.n%b.t||b.t)/b.t).toFixed(4):'0');const hit=b.t&&b.n%b.t===0;try{navigator.vibrate&&navigator.vibrate(hit?[20,60,20]:6)}catch(_){}if(hit)toast('أتممت '+b.t+' · تقبّل الله');return}
  const hj=t.closest('[data-dhj]');if(hj){DARG={t:hj.dataset.dhj};try{history.replaceState({zw:1,v:'din',din:'hajj',da:DARG},'','#din')}catch(_){}renderDin();return}
  const jl=t.closest('[data-djl]');if(jl){DSUB='jl';dinGo('jl',{l:jl.dataset.djl});return}
  const cd=t.closest('[data-dcard]');if(cd){dinCard(+cd.dataset.dcard);return}
  const cs=t.closest('[data-dchs]');if(cs){DG().ch[cs.dataset.dchs]={s:dKey(),d:[]};saveG();renderDin();toast('بلّشنا التحدّي، الله يعينك');return}
  const ck=t.closest('[data-dchk]');if(ck){const c=DG().ch[ck.dataset.dchk];if(!c)return;const k=dKey();if(c.d.includes(k))c.d=c.d.filter(x=>x!==k);else c.d.push(k);saveG();renderDin();return}
  const cx=t.closest('[data-dchx]');if(cx){if(!confirm('توقف هالتحدّي وتمسح تقدّمه؟'))return;delete DG().ch[cx.dataset.dchx];saveG();renderDin();return}});
document.addEventListener('change',e=>{const t=e.target;
  if(t.matches('[data-dcard-t]')){DG().c[t.dataset.dcardT]=t.checked?1:0;saveG();if(curView()==='din')renderDin();return}
  if(t.matches('[data-doff]')){const d=DG(),k=t.dataset.doff;d.off=d.off.filter(x=>x!==k);if(!t.checked)d.off.push(k);saveG();if(curView()==='din')renderDin();return}
  if(t.matches('[data-dlang]')){dinGo('hadith',{h:DARG.h,l:t.value});return}});
/* الرئيسية والحياة: مدخل واضح للدين */
{const rl=renderLife;renderLife=function(...a){const r=rl.apply(this,a);try{const B=$('#lifeB');if(B&&!B.querySelector('[data-go="din"]')){const h=B.querySelector('h3.sttl');if(h&&/الأذكار|القرآن/.test(B.textContent)){h.insertAdjacentHTML('beforebegin',`<div class="lgrp ldin">${ROW('data-go="din"','mosque','الدين — كل الخدمات','القرآن، السنة، الحرمين، القبلة، الحج والعمرة…',false)}</div>`)}}}catch(_){}return r}}
