/* ===== الدين (2): اللي بتلاقيه بأشهر التطبيقات الدينية، بمصادره =====
   · أسماء الله الحسنى: التسعة والتسعون كما ذكرها الشيخ ابن عثيمين في «القواعد المثلى» (81 من القرآن و18 من السنة)،
     ونقلها بنصّها مركز الفتوى في إسلام ويب (الفتوى 12383).
   · حاسبة الزكاة: من فتاوى ابن باز بموقعه الرسمي — نصاب الذهب 92 غراماً (عشرون مثقالاً)، والفضة 644 غراماً (140 مثقالاً)،
     والنقود «إذا بلغت قيمتها أدنى النصابين… أو كانت تكمل النصاب مع غيرها من الأثمان والعروض»، و«الدين لا يمنع الزكاة»،
     والدَّين اللي إلك على مليء بيزكّى كل حول.
   · صفة الوضوء والصلاة: مختصرة بالترتيب من جواب ابن باز «كيفية الوضوء والصلاة حتى التسليم» (binbaz.org.sa/mat/8473)،
     والأذكار بلفظها منه.
   · المساجد القريبة: بتفتح الخريطة على موقعك (بيانات الخرائط أدق وأحدث من أي قائمة منحطّها جوّا التطبيق).
   · بعبادات اليوم: صيام التطوع بكرة، والجمعة (الكهف وآخر ساعة بعد العصر)، والسنن الرواتب. */

DSV.splice(DSV.findIndex(s=>s[0]==='salah')+1,0,
  ['sifa','صفة الوضوء والصلاة','خطوة بخطوة من كلام ابن باز','listcheck','#262c45'],
  ['masajid','المساجد القريبة','على الخريطة من موقعك','mosque','#1f2c3a']);
DSV.splice(DSV.findIndex(s=>s[0]==='adhkar')+1,0,['asma','أسماء الله الحسنى','99 اسماً، واحفظها اسماً اسماً','star','#2f2547']);
DSV.splice(DSV.findIndex(s=>s[0]==='fatwa')+1,0,['zakat','حاسبة الزكاة','النصاب والمقدار من فتاوى ابن باز','wallet','#3a2b17']);
/* المستخدم القديم: الخدمة الجديدة بتنحط جنب اللي قبلها بالترتيب، مش بآخر القائمة */
{const g=DG;DG=function(){const d0=G.din;if(d0&&Array.isArray(d0.o)&&d0.o.length){const o=d0.o;
  DSV.forEach((s,i)=>{if(o.includes(s[0]))return;let j=-1;for(let k=i-1;k>=0&&j<0;k--)j=o.indexOf(DSV[k][0]);o.splice(j+1,0,s[0])})}return g()}}
{const op=dinOpen;dinOpen=function(k,...a){if(k==='masajid'){dinMaps();return}return op.call(this,k,...a)}}
function dinMaps(){const u=`https://www.google.com/maps/search/${encodeURIComponent('مسجد')}/@${(+LAT).toFixed(5)},${(+LNG).toFixed(5)},15z`;
  try{window.open(u,'_blank','noopener')}catch(_){location.href=u}}
const n2=x=>{const v=parseFloat(String(x||'').replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[,،\s]/g,'').replace('٫','.'));return isFinite(v)&&v>0?v:0};
const nf=(v,d=2)=>v.toLocaleString('en',{maximumFractionDigits:d});

/* ===== أسماء الله الحسنى ===== */
const ASMA_Q='الله الأحد الأعلى الأكرم الإله الأول الآخر الظاهر الباطن البارئ البر البصير التواب الجبار الحافظ الحسيب الحفيظ الحفي الحق المبين الحكيم الحليم الحميد الحي القيوم الخبير الخالق الخلاق الرءوف الرحمن الرحيم الرزاق الرقيب السلام السميع الشاكر الشكور الشهيد الصمد العالم العزيز العظيم العفو العليم العلي الغفار الغفور الغني الفتاح القادر القاهر القدوس القدير القريب القوي القهار الكبير الكريم اللطيف المؤمن المتعالي المتكبر المتين المجيب المجيد المحيط المصور المقتدر المقيت الملك المليك المولى المهيمن النصير الواحد الوارث الواسع الودود الوكيل الولي الوهاب'.split(' ');
const ASMA_S='الجميل الجواد الحكم الحيي الرب الرفيق السبوح السيد الشافي الطيب القابض الباسط المقدم المؤخر المحسن المعطي المنان الوتر'.split(' ');
const ASMA=[...ASMA_Q,...ASMA_S];
const asmaDay=()=>ASMA[Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)%ASMA.length];
DPG.asma=()=>{const d=DG(),hz=Array.isArray(d.hz)?d.hz:[],n=hz.length,nm=asmaDay();
  const cell=x=>`<button type="button" class="dasm${hz.includes(x)?' ok':''}" data-dasm="${x}" aria-pressed="${hz.includes(x)}"><b>${x}</b></button>`;
  return`<blockquote class="dq">وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا<cite>الأعراف: 180</cite></blockquote>
  <section class="dbox dasd"><small>اسم اليوم</small><b>${nm}</b><p>ادعُ الله اليوم بهالاسم، وتأمّل معناه بالآيات اللي ورد فيها.</p></section>
  <div class="dasp"><span>حفظت <b id="dAsN">${n}</b> من 99</span><i style="--f:${(n/99).toFixed(3)}"></i></div>
  <p class="dnote">«إنّ لله تسعةً وتسعين اسماً، مئةً إلا واحداً، مَن أحصاها دخل الجنة» متفق عليه. اضغط على الاسم لما تحفظه.</p>
  <h3 class="dh3">من القرآن الكريم <small>${ASMA_Q.length}</small></h3><div class="dasg">${ASMA_Q.map(cell).join('')}</div>
  <h3 class="dh3">من السنة النبوية <small>${ASMA_S.length}</small></h3><div class="dasg">${ASMA_S.map(cell).join('')}</div>
  <p class="dsrc">كما جمعها الشيخ محمد بن صالح العثيمين رحمه الله في «القواعد المثلى في صفات الله وأسمائه الحسنى». وهي من أسماء الله وليست كلها، لقوله ﷺ: «أسألك بكل اسم هو لك…».</p>`};

/* ===== حاسبة الزكاة ===== */
const ZF=[['cash','النقود والأرصدة','بالبيت والبنك والمحافظ'],['g24','ذهب عيار 24','بالغرام، والحُلي داخل فيه'],['g21','ذهب عيار 21','بالغرام'],['g18','ذهب عيار 18','بالغرام'],
  ['sil','فضة','بالغرام'],['trade','بضاعة التجارة','قيمتها اليوم بسعر البيع'],['recv','ديون إلك على ناس قادرين','اللي بترجع إذا طلبتها']];
const ZK=()=>{const d=DG();if(!d.zk||typeof d.zk!=='object')d.zk={};return d.zk};
function zCalc(){const z=ZK(),gp=n2(z.gp),sp=n2(z.sp),g=n2(z.g24)+n2(z.g21)*21/24+n2(z.g18)*18/24;
  const tot=n2(z.cash)+g*gp+n2(z.sil)*sp+n2(z.trade)+n2(z.recv);
  const nG=gp?92*gp:0,nS=sp?644*sp:0,nis=nG&&nS?Math.min(nG,nS):nG||nS;return{gp,sp,tot,nG,nS,nis,due:nis>0&&tot>=nis,zak:tot*0.025}}
function zHawl(){const s=ZK().hawl;if(!s)return null;const a=new Date(s+'T12:00:00');if(isNaN(a))return null;const h=hijriDM(a);let end=null;
  for(let i=350;i<=360;i++){const d=new Date(a.getTime()+i*864e5),x=hijriDM(d);if(x.d===h.d&&x.m===h.m){end=d;break}}
  if(!end)end=new Date(a.getTime()+354*864e5);const t=new Date();t.setHours(12,0,0,0);return{end,left:Math.round((end-t)/864e5)}}
function zOut(){const r=zCalc(),cur=esc(ZK().cur||''),m=v=>`${nf(v)}${cur?' '+cur:''}`,h=zHawl();
  if(!r.nis)return`<p class="dzm">اكتب سعر غرام الذهب (عيار 24) أو الفضة بعملتك اليوم، لنحسب النصاب.</p>`;
  return`<div class="dzr"><span><small>مجموع مالك الزكوي</small><b>${m(r.tot)}</b></span><span><small>النصاب اليوم</small><b>${m(r.nis)}</b></span></div>
    <p class="dzn">${r.nG?`بالذهب (92 غ): ${m(r.nG)}`:''}${r.nG&&r.nS?' · ':''}${r.nS?`بالفضة (644 غ): ${m(r.nS)}`:''}${r.nG&&r.nS?' — والعبرة بالأدنى منهما':''}</p>
    ${r.due?`<div class="dzz"><small>الزكاة الواجبة (ربع العُشر، 2.5%)</small><b>${m(r.zak)}</b></div>`:`<p class="dzm">${r.tot?'مالك ما بلغ النصاب، فما عليك زكاة فيه.':'اكتب أموالك تحت لنحسب.'}</p>`}
    ${h?`<p class="dzm">${h.left>0?`يحول الحول ${dname(h.end,{day:'numeric',month:'long',year:'numeric'})} (بعد ${h.left} يوم)`:'حال الحول على مالك، فأخرج زكاته إذا بقي فوق النصاب.'}</p>`:''}`}
DPG.zakat=()=>{const z=ZK(),inp=(k,ph)=>`<input class="in" data-zk="${k}" inputmode="decimal" autocomplete="off" dir="ltr" placeholder="${ph||'0'}" value="${esc(z[k]||'')}">`;
  return`<section class="dbox dzk"><h3>${I('scale')} الأسعار اليوم</h3>
    <div class="dzg"><label><span>سعر غرام الذهب عيار 24</span>${inp('gp')}</label><label><span>سعر غرام الفضة</span>${inp('sp')}</label><label><span>العملة</span><input class="in" data-zk="cur" maxlength="8" placeholder="مثلاً: ريال" value="${esc(z.cur||'')}"></label></div>
    <p class="dsm">الأسعار بتتغيّر كل يوم، خدها من محل الذهب أو موقع موثوق.</p></section>
  <section class="dbox dzk"><h3>${I('wallet')} أموالك</h3><div class="dzg">${ZF.map(([k,t,s])=>`<label><span>${t}<small>${s}</small></span>${inp(k)}</label>`).join('')}</div></section>
  <section class="dbox dzk"><h3>${I('cal')} الحول</h3><label class="dzh"><span>تاريخ ما بلغ مالك النصاب</span><input class="in" type="date" data-zk="hawl" value="${esc(z.hawl||'')}"></label>
    <p class="dsm">الزكاة بتجب لما يمرّ على المال سنة هجرية كاملة وهو فوق النصاب.</p></section>
  <section class="dbox dzout" id="dZo" aria-live="polite">${zOut()}</section>
  <details class="dbox dzq"><summary>من فتاوى ابن باز</summary>
    <p>«الزكاة تجب فيها [الأوراق النقدية] إذا بلغت قيمتها أدنى النصابين من ذهب أو فضة، أو كانت تكمل النصاب مع غيرها من الأثمان والعروض المعدة للتجارة».</p>
    <p>«الأقرب اثنان وتسعون غرامًا هذا هو نصاب الذهب… سواء كان الذهب حليًا أو غير حلي، تجب فيه الزكاة على الراجح»، و«نصاب الفضة ستمائة غرام وأربعة وأربعون غرامًا».</p>
    <p>«والصحيح من أقوال العلماء أن الدين لا يمنع الزكاة»، ولهيك ما منطرح الديون اللي عليك.</p>
    <p>والدين اللي إلك: «الواجب إخراج زكاتها بعد أن يحول عليها الحول إذا كانت الديون المذكورة على مليء، أما إن كانت على غير مليء فإنها لا تجب فيها الزكاة».</p>
    <p class="dsm">بعض أهل العلم بيقدّر نصاب الذهب بـ85 غراماً والفضة بـ595. وللحالات الخاصة (الأسهم، العقار المعدّ للبيع، المال المرهون) اسأل أهل العلم.</p></details>
  <div class="dact"><button type="button" class="pill" data-dext-u="https://binbaz.org.sa/fatwas/12410">${I('book')}<span>فتوى النصاب بالغرامات</span></button><button type="button" class="pill" data-dext-u="https://binbaz.org.sa/fatwas/5774">${I('book')}<span>نصاب العملة الورقية</span></button></div>
  <p class="dsrc">الحساب تقريبي للمساعدة، والمرجع فتاوى سماحة الشيخ عبدالعزيز بن باز رحمه الله على <a href="https://binbaz.org.sa" data-dext>موقعه الرسمي</a>.</p>`};
document.addEventListener('input',e=>{const t=e.target;if(!t.matches||!t.matches('#v-din [data-zk]'))return;ZK()[t.dataset.zk]=t.value.trim();clearTimeout(zIn._t);zIn._t=setTimeout(saveG,400);zIn()});
function zIn(){const o=$('#dZo');if(o)o.innerHTML=zOut()}

/* ===== صفة الوضوء والصلاة (مختصر جواب ابن باز بترتيبه) ===== */
const WUDU=[['النية والتسمية','يقول: «بسم الله» عند بدء الوضوء.'],['غسل الكفين','ثلاث مرات، وهذا هو الأفضل.'],['المضمضة والاستنشاق','ثلاث مرات بثلاث غرفات.'],
  ['غسل الوجه','ثلاثاً، من منابت الشعر إلى الذقن طولاً، وإلى فروع الأذنين عرضاً.'],['غسل اليدين','من أطراف الأصابع إلى المرفقين، والمرفق مغسول، اليمنى ثم اليسرى.'],
  ['مسح الرأس والأذنين','مسحة واحدة للرأس مع الأذنين، للرجل والمرأة.'],['غسل الرجلين','اليمنى ثلاثاً مع الكعبين، ثم اليسرى ثلاثاً مع الكعبين.'],
  ['الواجب والأفضل','الواجب أن يعمّ كل عضو بالماء مرة، والأفضل ثلاثاً ثلاثاً، وثبت عنه ﷺ مرة مرة ومرتين مرتين.']];
const SALAT=[['تكبيرة الإحرام','يقول: «الله أكبر»، ويضع كفه اليمنى على كفه اليسرى على صدره.'],
  ['دعاء الاستفتاح','«سبحانك اللهم وبحمدك، وتبارك اسمك، وتعالى جدك، ولا إله غيرك»، أو «اللهم باعد بيني وبين خطاياي…»، وهو مستحب.'],
  ['الفاتحة وما تيسّر','يتعوّذ ويبسمل ويقرأ الفاتحة ثم «آمين»، ثم سورة أو آيات في الأولى والثانية، والفجر أطول.'],
  ['الركوع','يكبّر ويضع يديه على ركبتيه مفرّجتي الأصابع، ويسوّي رأسه بظهره، ويطمئن ويقول: «سبحان ربي العظيم»، والواجب مرة، والثلاث أفضل.'],
  ['الرفع من الركوع','يقول الإمام والمنفرد: «سمع الله لمن حمده» رافعاً يديه، ثم «ربنا ولك الحمد…» ويعتدل ويطمئن، والمأموم يقول: «ربنا ولك الحمد».'],
  ['السجود','يكبّر بلا رفع لليدين، ويسجد على سبعة أعظم: الجبهة مع الأنف، واليدين، والركبتين، وأطراف القدمين، والأفضل الركبتان قبل اليدين، ويقول: «سبحان ربي الأعلى» ويكثر من الدعاء.'],
  ['بين السجدتين','يجلس مفترشاً يسراه ناصباً يمناه، ويقول: «رب اغفر لي، رب اغفر لي»، ثم يسجد الثانية مثل الأولى.'],
  ['الركعة الثانية','ينهض مكبّراً، ويفعل كما فعل في الأولى، وتكون القراءة أقصر.'],
  ['التشهد الأول','في الرباعية والمغرب: «التحيات لله والصلوات والطيبات، السلام عليك أيها النبي ورحمة الله وبركاته، السلام علينا وعلى عباد الله الصالحين، أشهد أن لا إله إلا الله وأشهد أن محمداً عبده ورسوله»، ثم ينهض مكبّراً رافعاً يديه.'],
  ['الثالثة والرابعة','يقرأ فيهما الفاتحة فقط، ويركع ويسجد كما تقدّم.'],
  ['التشهد الأخير','يقرأ التحيات، ثم: «اللهم صلِّ على محمد وعلى آل محمد كما صليت على إبراهيم وعلى آل إبراهيم إنك حميد مجيد، اللهم بارك على محمد وعلى آل محمد كما باركت على إبراهيم وعلى آل إبراهيم إنك حميد مجيد».'],
  ['قبل السلام','«اللهم إني أعوذ بك من عذاب جهنم، ومن عذاب القبر، ومن فتنة المحيا والممات، ومن فتنة المسيح الدجال»، ثم يدعو بما شاء.'],
  ['التسليم','«السلام عليكم ورحمة الله» عن يمينه، ثم عن يساره. والمرأة كالرجل في هذا كله.']];
const AFTW='أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمدًا عبده ورسوله، اللهم اجعلني من التوابين واجعلني من المتطهرين';
DPG.sifa=()=>{const t=(DARG&&DARG.t)||'wudu',step=L=>`<ol class="dsteps">${L.map(([a,b],i)=>`<li><span class="dno">${i+1}</span><div><b>${a}</b><p>${b}</p></div></li>`).join('')}</ol>`;
  return`<div class="seg dseg" role="tablist"><button type="button" role="tab" data-dsf="wudu" class="${t==='wudu'?'on':''}">الوضوء</button><button type="button" role="tab" data-dsf="salat" class="${t==='salat'?'on':''}">الصلاة</button></div>
  ${t==='wudu'?step(WUDU)+`<blockquote class="dq">${AFTW}<cite>بعد الوضوء · رواه مسلم، وزيادة الترمذي بإسناد حسن</cite></blockquote>`
    :`<p class="dnote">«صلّوا كما رأيتموني أصلّي». الصفة هنا لصلاة رباعية، والفجر ركعتان، والمغرب ثلاث.</p>`+step(SALAT)+`<div class="dact"><button type="button" class="pill" data-open="after">${I('beads')}<span>أذكار بعد الصلاة</span></button></div>`}
  <p class="dsrc">مختصر بالترتيب من جواب سماحة الشيخ عبدالعزيز بن باز رحمه الله «كيفية الوضوء والصلاة حتى التسليم»، والأذكار بلفظها منه. <a href="https://binbaz.org.sa/mat/8473" data-dext>اقرأ الجواب كاملاً</a>.</p>`};

/* ===== السنن الرواتب (ورقة) ===== */
const RWT=[['f2','ركعتان قبل الفجر',2],['d4','أربع قبل الظهر',4],['d2','ركعتان بعد الظهر',2],['m2','ركعتان بعد المغرب',2],['i2','ركعتان بعد العشاء',2]];
const RWX=[['duha','صلاة الضحى'],['witr','الوتر']];
const rwDay=()=>{const d=DG();if(!d.rw||typeof d.rw!=='object')d.rw={};const k=dKey();if(!Array.isArray(d.rw[k]))d.rw[k]=[];
  const ks=Object.keys(d.rw).sort();while(ks.length>60)delete d.rw[ks.shift()];return d.rw[k]};
const rwN=L=>RWT.reduce((s,[k,,n])=>s+(L.includes(k)?n:0),0);
function drawRaw(B){$('#shT').textContent='السنن الرواتب';const L=rwDay(),row=(k,t,s)=>`<button type="button" class="drw${L.includes(k)?' ok':''}" data-drw="${k}" aria-pressed="${L.includes(k)}"><span class="drc">${I('check')}</span><span><b>${t}</b>${s?`<small>${s}</small>`:''}</span></button>`;
  B.innerHTML=`<div class="drwh"><b>${rwN(L)}</b><small>من 12 ركعة اليوم</small></div>
  <div class="drwl">${RWT.map(([k,t])=>row(k,t)).join('')}</div><h3 class="sttl">ومعها</h3><div class="drwl">${RWX.map(([k,t])=>row(k,t)).join('')}</div>
  <p class="note">«من صلّى في يوم وليلة ثنتي عشرة ركعة بُني له بيت في الجنة: أربعاً قبل الظهر، وركعتين بعدها، وركعتين بعد المغرب، وركعتين بعد العشاء، وركعتين قبل صلاة الفجر» رواه الترمذي، وأصله في صحيح مسلم.</p>`}
{const ds=drawSheet;drawSheet=function(...a){if(SH==='rawatib'){drawRaw($('#shB'));return}return ds.apply(this,a)}}

/* ===== صيام التطوع: شو بكرة؟ ===== */
function sunnahFast(d){const h=hijriDM(d),w=d.getDay();if(!h.m)return'';
  if(h.m===9||(h.m===10&&h.d===1)||(h.m===12&&h.d>=10&&h.d<=13))return'';
  if(h.m===12&&h.d===9)return'يوم عرفة';if(h.m===1&&h.d===10)return'عاشوراء';if(h.m===1&&h.d===9)return'تاسوعاء';
  if(h.m===10)return'من ستّ شوال';if(h.m===12&&h.d<9)return'من عشر ذي الحجة';
  if(h.d>=13&&h.d<=15)return'من الأيام البيض';if(w===1)return'الاثنين';if(w===4)return'الخميس';return''}

/* ===== خانات ذكية بـ«عبادات اليوم» ===== */
function dinSmart(){let h='',P=null;try{P=prayers(new Date())}catch(_){}const nm=nowM(),now=new Date(),tm=new Date(now.getTime()+864e5);
  const tile=(attr,ic,t,s,ok)=>`<button type="button" class="dwor${ok?' ok':''}" ${attr}><span class="dwi">${I(ic,'li')}</span><span class="dwt"><b>${t}</b><small>${s}</small></span></button>`;
  const L=rwDay(),n=rwN(L),ex=RWX.filter(([k])=>L.includes(k)).map(x=>x[1].replace('صلاة ',''));
  h+=tile('data-sheet="rawatib"','listcheck','السنن الرواتب',`${n} من 12${ex.length?' · '+ex.join(' و'):''}`,n>=12);
  if(now.getDay()===5){h+=tile('data-dkahf','quran','سورة الكهف','سنّة يوم الجمعة');
    if(P&&nm>=P.asr&&nm<P.maghrib)h+=tile('data-go="hisn"','clock','آخر ساعة بعد العصر','ساعة إجابة · حتى '+fmt(P.maghrib))}
  const f=sunnahFast(tm);if(f)h+=tile('data-dsv="occ"','moon','صيام بكرة',f);
  return h}
{const dt=dinToday;dinToday=function(){const h=dt();let x='';try{x=dinSmart()}catch(e){console.error(e)}return x?h.replace(/<\/div><\/section>$/,x+'</div></section>'):h}}

document.addEventListener('click',e=>{const t=e.target;if(!t.closest)return;
  const rw=t.closest('#sheet [data-drw]');if(rw){const L=rwDay(),k=rw.dataset.drw,i=L.indexOf(k);if(i>=0)L.splice(i,1);else{L.push(k);try{navigator.vibrate&&navigator.vibrate(12)}catch(_){}}saveG();drawRaw($('#shB'));return}
  if(!t.closest('#v-din'))return;
  if(t.closest('[data-dkahf]')){try{MQ='الكهف';MTAB='sura'}catch(_){}go('mushaf');return}
  const sf=t.closest('[data-dsf]');if(sf){DARG={t:sf.dataset.dsf};try{history.replaceState({zw:1,v:'din',din:'sifa',da:DARG},'','#din')}catch(_){}renderDin();return}
  const as=t.closest('[data-dasm]');if(as){const d=DG();if(!Array.isArray(d.hz))d.hz=[];const k=as.dataset.dasm,i=d.hz.indexOf(k);if(i>=0)d.hz.splice(i,1);else d.hz.push(k);saveG();
    const on=i<0;as.classList.toggle('ok',on);as.setAttribute('aria-pressed',on);const c=$('#dAsN');if(c)c.textContent=d.hz.length;const bar=document.querySelector('#v-din .dasp i');if(bar)bar.style.setProperty('--f',(d.hz.length/99).toFixed(3));
    if(on&&d.hz.length===99)toast('ما شاء الله، حفظت الأسماء التسعة والتسعين');return}});
