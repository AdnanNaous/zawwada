/* ===== الأحداث الدينية: رمضان والعيدين والحج وعاشوراء… بجو المصحف (ورق وزخرفة) =====
   · التواريخ من تقويم أم القرى (Intl islamic-umalqura)، وبدايات الشهور بتثبت رسمياً برؤية الهلال.
   · كل سنّة معها دليلها ومصدره؛ النص بلفظه إذا كان بين «»، وإلا بمعناه ومكتوب «بمعناه».
   · ما فيها احتفالات محدثة؛ بس المواسم الثابتة بالكتاب والسنة.
   · بطاقة التهنئة: معاينة حيّة، وتنرسم صورة 1080×1350 للمشاركة أو التنزيل. */
DSV.forEach(s=>{if(s[0]==='occ'){s[1]='الأحداث الدينية';s[2]='رمضان والعيدان والحج وعاشوراء، وبطاقات التهنئة';s[3]='moon'}});
/* [المفتاح، الاسم، الشهر، اليوم، المدة بالأيام، آية أو تعريف، مصدره، السنن [عنوان، نص، مصدر]، ذكر/دعاء [نص، مصدر]، أزرار، بطاقة] */
const EVT=[
  {k:'shaban',n:'شهر شعبان',m:8,d:1,len:29,in:'شهر يغفل عنه الناس بين رجب ورمضان، وكان النبي ﷺ يكثر فيه الصيام.',src:'رواه النسائي بمعناه',
    a:[['الإكثار من الصيام','كان رسول الله ﷺ يصوم حتى نقول لا يُفطر… وما رأيته أكثر صياماً منه في شعبان.','متفق عليه من حديث عائشة رضي الله عنها'],
       ['قضاء ما فات من رمضان','قالت عائشة رضي الله عنها: كان يكون عليّ الصوم من رمضان فما أستطيع أن أقضيه إلا في شعبان.','متفق عليه'],
       ['التهيّؤ لرمضان','ابدأ ختمة وعادة قيام خفيفة من الآن، حتى يدخل الشهر وأنت مستعد.','']]},
  {k:'ram',n:'شهر رمضان',m:9,d:1,len:30,ay:'شَهْرُ رَمَضَانَ ٱلَّذِىٓ أُنزِلَ فِيهِ ٱلْقُرْءَانُ',src:'البقرة 185',
    a:[['الصيام إيماناً واحتساباً','«من صام رمضان إيماناً واحتساباً غُفر له ما تقدّم من ذنبه»','متفق عليه'],
       ['القيام والتراويح','«من قام رمضان إيماناً واحتساباً غُفر له ما تقدّم من ذنبه»','متفق عليه'],
       ['السحور','«تسحّروا فإن في السحور بركة»','متفق عليه'],
       ['تعجيل الفطر','«لا يزال الناس بخير ما عجّلوا الفطر»','متفق عليه'],
       ['القرآن والجود','كان رسول الله ﷺ أجود الناس، وكان أجود ما يكون في رمضان حين يلقاه جبريل فيدارسه القرآن.','متفق عليه'],
       ['تفطير الصائم','«من فطّر صائماً كان له مثل أجره، غير أنه لا ينقص من أجر الصائم شيئاً»','رواه الترمذي وقال: حسن صحيح']],
    du:[['ذهب الظمأ، وابتلّت العروق، وثبت الأجر إن شاء الله','عند الفطر · رواه أبو داود']],b:['ramadan','khatma'],c:2},
  {k:'ashr',n:'العشر الأواخر',m:9,d:21,len:10,ay:'لَيْلَةُ ٱلْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ',src:'القدر 3',
    a:[['إحياء الليل','كان رسول الله ﷺ إذا دخل العشر شدّ مئزره، وأحيا ليله، وأيقظ أهله.','متفق عليه'],
       ['تحرّي ليلة القدر','«تحرّوا ليلة القدر في الوتر من العشر الأواخر من رمضان»','رواه البخاري'],
       ['قيام ليلة القدر','«من قام ليلة القدر إيماناً واحتساباً غُفر له ما تقدّم من ذنبه»','متفق عليه'],
       ['الاعتكاف','كان النبي ﷺ يعتكف العشر الأواخر من رمضان حتى توفّاه الله.','متفق عليه']],
    du:[['اللهم إنك عفوّ تحب العفو فاعفُ عني','دعاء ليلة القدر · رواه الترمذي وصحّحه، من حديث عائشة رضي الله عنها']]},
  {k:'fitr',n:'عيد الفطر',m:10,d:1,len:3,ay:'وَلِتُكْمِلُوا۟ ٱلْعِدَّةَ وَلِتُكَبِّرُوا۟ ٱللَّهَ عَلَىٰ مَا هَدَىٰكُمْ',src:'البقرة 185',
    a:[['زكاة الفطر قبل الصلاة','فرض رسول الله ﷺ زكاة الفطر صاعاً من تمر أو صاعاً من شعير، وأمر بها أن تؤدّى قبل خروج الناس إلى الصلاة.','متفق عليه'],
       ['التكبير','من غروب شمس آخر يوم من رمضان إلى صلاة العيد، يجهر به الرجال في البيوت والطرقات.','من فتاوى ابن باز'],
       ['الأكل قبل الخروج','كان رسول الله ﷺ لا يغدو يوم الفطر حتى يأكل تمرات، ويأكلهن وتراً.','رواه البخاري'],
       ['الصلاة ومخالفة الطريق','كان النبي ﷺ إذا كان يوم عيد خالف الطريق.','رواه البخاري'],
       ['التهنئة','كان أصحاب النبي ﷺ إذا التقوا يوم العيد يقول بعضهم لبعض: تقبّل الله منا ومنك.','ذكره ابن حجر في فتح الباري وحسّن إسناده']],
    du:[['الله أكبر، الله أكبر، لا إله إلا الله، والله أكبر، الله أكبر، ولله الحمد','صيغة التكبير · ثابتة عن ابن مسعود رضي الله عنه']],c:0},
  {k:'shawwal',n:'ست من شوال',m:10,d:2,len:29,in:'بعد العيد مباشرة أو متفرّقة على الشهر كله.',src:'من فتاوى ابن باز',
    a:[['صيام الست','«من صام رمضان ثم أتبعه ستاً من شوال كان كصيام الدهر»','رواه مسلم'],
       ['متتابعة أو متفرّقة','يجوز صيامها متتابعة أو متفرّقة خلال شوال، والمبادرة بها أفضل.','من فتاوى ابن باز بمعناه']]},
  {k:'dhul',n:'عشر ذي الحجة',m:12,d:1,len:10,ay:'وَٱلْفَجْرِ ۝ وَلَيَالٍ عَشْرٍ',src:'الفجر 1–2',
    a:[['العمل الصالح','«ما العمل في أيام أفضل منها في هذه»، قالوا: ولا الجهاد؟ قال: «ولا الجهاد، إلا رجل خرج يخاطر بنفسه وماله فلم يرجع بشيء»','رواه البخاري'],
       ['التكبير المطلق','كان ابن عمر وأبو هريرة يخرجان إلى السوق في أيام العشر يكبّران ويكبّر الناس بتكبيرهما.','ذكره البخاري معلّقاً'],
       ['لمن أراد أن يضحّي','«إذا دخلت العشر وأراد أحدكم أن يضحّي فلا يمسّ من شعره وبشره شيئاً»','رواه مسلم'],
       ['صيام يوم عرفة','لغير الحاج، وهو آكد أيام العشر صياماً.','رواه مسلم بمعناه']],
    du:[['الله أكبر، الله أكبر، لا إله إلا الله، والله أكبر، الله أكبر، ولله الحمد','صيغة التكبير · ثابتة عن ابن مسعود رضي الله عنه']]},
  {k:'hajj',n:'أيام الحج',m:12,d:8,len:6,ay:'وَأَذِّن فِى ٱلنَّاسِ بِٱلْحَجِّ يَأْتُوكَ رِجَالًا',src:'الحج 27',
    a:[['فضل الحج','«من حجّ لله فلم يرفث ولم يفسق رجع كيوم ولدته أمه»','متفق عليه'],
       ['الحج المبرور','«العمرة إلى العمرة كفارة لما بينهما، والحج المبرور ليس له جزاء إلا الجنة»','متفق عليه'],
       ['يوم التروية','الثامن: يُحرم الحاج من مكانه ويتوجّه إلى منى فيصلّي بها الظهر والعصر والمغرب والعشاء والفجر قصراً بلا جمع.','التحقيق والإيضاح لابن باز بمعناه']],
    b:['hajjp'],c:3},
  {k:'arafa',n:'يوم عرفة',m:12,d:9,len:1,in:'أعظم أيام الحج، ويوم إكمال الدين.',src:'',
    a:[['صيامه لغير الحاج','«صيام يوم عرفة أحتسب على الله أن يكفّر السنة التي قبله والسنة التي بعده»','رواه مسلم'],
       ['العتق من النار','«ما من يوم أكثر من أن يعتق الله فيه عبداً من النار من يوم عرفة»','رواه مسلم'],
       ['التكبير المقيّد','يبدأ من فجر يوم عرفة لغير الحاج، بعد الصلوات المفروضة، إلى عصر آخر أيام التشريق.','من فتاوى ابن باز']],
    du:[['لا إله إلا الله وحده لا شريك له، له الملك وله الحمد، وهو على كل شيء قدير','«خير الدعاء دعاء يوم عرفة، وخير ما قلت أنا والنبيون من قبلي» · رواه الترمذي وحسّنه الألباني']]},
  {k:'adha',n:'عيد الأضحى',m:12,d:10,len:4,ay:'فَصَلِّ لِرَبِّكَ وَٱنْحَرْ',src:'الكوثر 2',
    a:[['الأضحية','ضحّى النبي ﷺ بكبشين أملحين أقرنين، ذبحهما بيده، وسمّى وكبّر.','متفق عليه'],
       ['وقت الذبح','من بعد صلاة العيد، «من ذبح قبل الصلاة فإنما يذبح لنفسه»، ويمتد إلى غروب شمس آخر أيام التشريق.','متفق عليه، والوقت من فتاوى ابن باز'],
       ['الأكل بعد الصلاة','كان النبي ﷺ لا يخرج يوم الفطر حتى يطعم، ولا يطعم يوم الأضحى حتى يصلّي.','رواه الترمذي وابن ماجه'],
       ['التهنئة','تقبّل الله منا ومنك.','ذكره ابن حجر عن الصحابة وحسّن إسناده']],
    du:[['الله أكبر، الله أكبر، لا إله إلا الله، والله أكبر، الله أكبر، ولله الحمد','صيغة التكبير · ثابتة عن ابن مسعود رضي الله عنه']],c:4},
  {k:'tashreeq',n:'أيام التشريق',m:12,d:11,len:3,in:'الحادي عشر والثاني عشر والثالث عشر من ذي الحجة.',src:'',
    a:[['أيام ذكر','«أيام التشريق أيام أكل وشرب وذكر لله»','رواه مسلم'],
       ['لا تُصام','لم يُرخّص في أيام التشريق أن يُصمن إلا لمن لم يجد الهدي.','رواه البخاري عن عائشة وابن عمر رضي الله عنهم'],
       ['التكبير بعد الصلوات','يستمر إلى عصر اليوم الثالث عشر.','من فتاوى ابن باز']]},
  {k:'muharram',n:'شهر الله المحرّم',m:1,d:1,len:30,ay:'مِنْهَآ أَرْبَعَةٌ حُرُمٌ ۚ ذَٰلِكَ ٱلدِّينُ ٱلْقَيِّمُ',src:'التوبة 36',
    a:[['أفضل الصيام بعد رمضان','«أفضل الصيام بعد رمضان شهر الله المحرّم»','رواه مسلم'],
       ['الأشهر الحرم','ذو القعدة وذو الحجة والمحرّم ورجب، والظلم فيها أعظم، والعمل الصالح فيها أعظم أجراً.','تفسير ابن كثير بمعناه']]},
  {k:'ashura',n:'يوم عاشوراء',m:1,d:10,len:1,in:'العاشر من المحرّم، ويُستحب صيام التاسع معه.',src:'',
    a:[['صيامه','«صيام يوم عاشوراء أحتسب على الله أن يكفّر السنة التي قبله»','رواه مسلم'],
       ['صيام التاسع معه','«لئن بقيت إلى قابل لأصومنّ التاسع»','رواه مسلم'],
       ['سببه','قدم النبي ﷺ المدينة فرأى اليهود تصوم عاشوراء، فقالوا: هذا يوم نجّى الله فيه موسى، فصامه وأمر بصيامه.','رواه البخاري بمعناه']]}];
const EVK=k=>EVT.find(e=>e.k===k);
/* بطاقات التهنئة: [الكلمة الكبيرة، السطر الثاني] */
CARDS.length=0;CARDS.push(['عيد مبارك','تقبّل الله منا ومنكم'],['كل عام وأنتم بخير','وأعاده الله علينا وعليكم بالخير'],['رمضان مبارك','أعاننا الله وإياكم على صيامه وقيامه'],
  ['حجّاً مبروراً','وسعياً مشكوراً وذنباً مغفوراً'],['عيد أضحى مبارك','تقبّل الله منا ومنكم صالح الأعمال'],['تقبّل الله منا ومنكم','وجعل أيامكم كلها أعياداً']);
const CSTY=[['paper','ورقي',['#f6edd7','#ead9b4'],'#2b241a','#8a5a1c','rgba(138,90,28,'],['ink','حبري',['#1f1a14','#120f0b'],'#f3e6c4','#e3c976','rgba(227,201,118,'],
  ['wine','عنّابي',['#4a1a22','#2a0d13'],'#f6e3d0','#e8b98a','rgba(232,185,138,'],['indigo','نيلي',['#1d2748','#0f1529'],'#e8ecf7','#d8c38c','rgba(216,195,140,']];

/* ---------- التقويم: 400 يوم قدّام و35 لورا، محسوبين مرة باليوم ---------- */
let EVCAL=null;
function evCal(){const t0=new Date();t0.setHours(12,0,0,0);const key=t0.toDateString();if(EVCAL&&EVCAL.key===key)return EVCAL;
  const D=864e5,H=[];for(let i=-35;i<=400;i++){const d=new Date(+t0+i*D);H.push({i,d,h:hijriDM(d)})}
  const today=H.find(x=>x.i===0).h,out=[];
  for(const e of EVT){let on=null,nx=null;
    if(today.m===e.m&&today.d>=e.d&&today.d<e.d+e.len){on={day:today.d-e.d+1};const st=H.find(x=>x.i<=0&&x.i>-e.len-2&&x.h.m===e.m&&x.h.d===e.d);if(st)on.d=st.d}
    for(const x of H)if(x.i>0&&x.h.m===e.m&&x.h.d===e.d){nx=x;break}
    out.push({e,on,nx})}
  /* المستمر أولاً (الأقصر أدق: العشر الأواخر قبل رمضان)، وبعده الأقرب */
  out.sort((a,b)=>(a.on?0:1)-(b.on?0:1)||(a.on&&b.on?a.e.len-b.e.len:0)||((a.nx?a.nx.i:9e3)-(b.nx?b.nx.i:9e3)));
  return EVCAL={key,today,out}}
const evGreg=d=>{try{return zwDF('ar-u-nu-latn',{weekday:'long',day:'numeric',month:'long'}).format(d)}catch(_){return d.toDateString()}};
const evHij=d=>{try{const h=hijriDM(d);return h.d+' '+HMN[h.m-1]}catch(_){return''}};
const evHy=d=>{try{return zwDF('en-u-ca-islamic-umalqura-nu-latn',{year:'numeric'}).format(d).replace(/\D/g,'')}catch(_){return''}};
const evLeft=i=>i===1?'بكرة':i===2?'بعد يومين':'بعد '+i+' يوم';
/* اليوم ضمن أي حدث؟ (للرئيسية وللتكبير بالعيد) */
function evToday(){try{return evCal().out.filter(x=>x.on).map(x=>({k:x.e.k,n:x.e.n,day:x.on.day}))}catch(_){return[]}}
/* نجمة ثمانية (الزخرفة نفسها بالتطبيق) */
const evStar=(c='currentColor')=>`<svg class="evst" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 2l4.6 6.9 8.1-1.6-1.6 8.1L38 20l-6.9 4.6 1.6 8.1-8.1-1.6L20 38l-4.6-6.9-8.1 1.6 1.6-8.1L2 20l6.9-4.6-1.6-8.1 8.1 1.6z" fill="none" stroke="${c}" stroke-width="1.6" stroke-linejoin="round"/><circle cx="20" cy="20" r="10" fill="var(--ev-pp,none)" stroke="${c}" stroke-width="1.1"/></svg>`;

/* ---------- الصفحة الرئيسية للأحداث ---------- */
DPG.occ=()=>{let C;try{C=evCal()}catch(_){return'<p class="dnote">التقويم الهجري مو مدعوم على هالجهاز.</p>'}
  const top=C.out[0],e=top.e,d=top.on?top.on.d||new Date():top.nx&&top.nx.d;
  const big=top.on?`<span class="evnow">${e.len>1?'اليوم '+top.on.day+' من '+e.len:'اليوم'}</span>`:top.nx?`<span class="evcd"><b>${top.nx.i}</b><small>${top.nx.i===1?'يوم واحد':'يوم'}</small></span>`:'';
  const rest=C.out.slice(1);
  return`<button type="button" class="evhero evp" data-evk="${e.k}">${evStar()}<small>${top.on?'نحن الآن في':'الحدث الجاي'}</small><b class="evt">${e.n}</b>${big}
      ${top.on?(e.len>1?`<span class="evbar" style="--f:${(top.on.day/e.len).toFixed(3)}"><i></i></span>`:''):d?`<span class="evdt">${evHij(d)} ${evHy(d)} هـ · ${evGreg(d)}</span>`:''}
      <span class="evgo">السنن والأعمال ${I('chev')}</span></button>
    <h3 class="dh3">${I('cal')} مواسم السنة</h3>
    <div class="evlist">${rest.map(({e,on,nx})=>{const dd=on?(on.d||new Date()):nx&&nx.d;return`<button type="button" class="evrow evp" data-evk="${e.k}"><span class="evmd">${evStar()}<b>${dd?hijriDM(dd).d:''}</b></span>
      <span class="evtx"><b>${e.n}</b><small>${dd?evHij(dd)+' · '+evGreg(dd):''}</small></span><em class="${on?'on':''}">${on?'الآن':nx?evLeft(nx.i):''}</em></button>`}).join('')}</div>
    <h3 class="dh3">${I('check')} كل أسبوع وكل شهر</h3>
    <div class="evlist evwk">
      <div class="evrow evp"><span class="evtx"><b>صيام الاثنين والخميس</b><small>تُعرض الأعمال يوم الاثنين والخميس، وكان النبي ﷺ يحب أن يُعرض عمله وهو صائم · رواه الترمذي بمعناه</small></span></div>
      <div class="evrow evp"><span class="evtx"><b>الأيام البيض</b><small>13 و14 و15 من كل شهر هجري، وصيام ثلاثة أيام من كل شهر كصيام الدهر · متفق عليه بمعناه</small></span></div>
      <div class="evrow evp"><span class="evtx"><b>سنن الجمعة</b><small>الاغتسال والتبكير، وسورة الكهف، والإكثار من الصلاة على النبي ﷺ</small></span></div></div>
    <h3 class="dh3">${I('image')} بطاقات التهنئة</h3>
    <div class="dcardsel">${CARDS.map(([a,b],i)=>`<button type="button" data-evcard="${i}"><b>${a}</b><small>${b}</small></button>`).join('')}</div>
    <p class="dnote evsrc">التواريخ حسب تقويم أم القرى، وبدايات الشهور بتثبت رسمياً برؤية الهلال.</p>`};

/* ---------- صفحة الحدث ---------- */
DPG.ev=()=>{const e=EVK(DARG&&DARG.k)||EVT[1];let row=null;try{row=evCal().out.find(x=>x.e===e)}catch(_){}
  const d=row&&(row.on?(row.on.d||new Date()):row.nx&&row.nx.d);
  const when=row&&row.on?(e.len>1?'نحن الآن باليوم '+row.on.day+' من '+e.len:'اليوم'):row&&row.nx?evLeft(row.nx.i):'';
  const bt=[];for(const b of e.b||[]){if(b==='ramadan')bt.push(`<button type="button" class="pill pri" data-sheet="ramadan">${I('moon')}<span>جدول يومك برمضان</span></button>`);
    if(b==='khatma')bt.push(`<button type="button" class="pill" data-sheet="khatma">${I('book')}<span>ختمتي</span></button>`);
    if(b==='hajjp')bt.push(`<button type="button" class="pill pri" data-evhajj>${I('globe')}<span>المناسك يوماً بيوم</span></button>`)}
  if(e.c!=null)bt.push(`<button type="button" class="pill${bt.length?'':' pri'}" data-evcard="${e.c}">${I('image')}<span>بطاقة تهنئة</span></button>`);
  return`<article class="evsheet evp"><header class="evh">${evStar()}<h3>${e.n}</h3>${when?`<span class="evwhen">${when}</span>`:''}
      ${d?`<small class="evdt">${evHij(d)} ${evHy(d)} هـ · ${evGreg(d)}</small>`:''}</header>
    ${e.ay?`<p class="evay">﴿${e.ay}﴾<cite>${e.src}</cite></p>`:`<p class="evin">${e.in}${e.src?`<cite>${e.src}</cite>`:''}</p>`}
    ${bt.length?`<div class="evbt">${bt.join('')}</div>`:''}
    <h4 class="evh4">السنن والأعمال</h4>
    <ol class="evacts">${e.a.map(([t,x,s])=>`<li><span class="evno">${evStar()}</span><div><b>${t}</b><p>${x}</p>${s?`<cite>${s}</cite>`:''}</div></li>`).join('')}</ol>
    ${e.du?e.du.map(([x,s])=>`<div class="evdu"><p>${x}</p><cite>${s}</cite><button type="button" class="dlink" data-evcopy="${esc(x)}">${I('copy')} انسخ</button></div>`).join(''):''}
  </article>`};

/* ---------- صانع البطاقة ---------- */
function evCd(){const d=DG();if(!d.cd||typeof d.cd!=='object')d.cd={i:0,s:'paper',to:'',fr:'',sub:''};return d.cd}
DPG.card=()=>{const c=evCd();if(DARG&&DARG.i!=null&&DARG.i!==c.i){c.i=DARG.i;c.sub=''}const[a,b]=CARDS[c.i]||CARDS[0];
  return`<div class="evmk"><div class="evpv"><canvas id="evCv" width="540" height="675" role="img" aria-label="معاينة البطاقة: ${esc(a)}"></canvas></div>
    <div class="evctl">
      <h4 class="evh4">العبارة</h4><div class="evph">${CARDS.map(([x],i)=>`<button type="button" data-evph="${i}" class="${i===c.i?'on':''}" aria-pressed="${i===c.i}">${x}</button>`).join('')}</div>
      <label class="evf"><span>السطر الثاني</span><input id="evSub" maxlength="60" value="${esc(c.sub||b)}" autocomplete="off"></label>
      <div class="evf2"><label class="evf"><span>إلى (اختياري)</span><input id="evTo" maxlength="30" value="${esc(c.to||'')}" placeholder="مثلاً: أهلي الكرام" autocomplete="off"></label>
        <label class="evf"><span>من (اختياري)</span><input id="evFr" maxlength="30" value="${esc(c.fr||'')}" placeholder="اسمك" autocomplete="off"></label></div>
      <h4 class="evh4">الطراز</h4><div class="evsty">${CSTY.map(([k,t,g])=>`<button type="button" data-evsty="${k}" class="${k===c.s?'on':''}" aria-pressed="${k===c.s}"><i style="background:linear-gradient(160deg,${g[0]},${g[1]})"></i><small>${t}</small></button>`).join('')}</div>
      <div class="evbt"><button type="button" class="pill pri" data-evshare>${I('share')}<span>أرسل البطاقة</span></button><button type="button" class="pill" data-evdl>${I('image')}<span>نزّلها صورة</span></button></div>
    </div></div>`};
DAFT.card=()=>evDraw($('#evCv'));
/* الرسم: نفس الدالة للمعاينة (540) وللصورة (1080) */
async function evDraw(cv,scale){if(!cv)return;const c=evCd(),[a,b0]=CARDS[c.i]||CARDS[0],b=(c.sub||b0).trim(),S=CSTY.find(x=>x[0]===c.s)||CSTY[0];
  try{await document.fonts.load('60px zwq')}catch(_){}
  const k=scale||cv.width/1080,W=1080,H=1350,x=cv.getContext('2d');x.setTransform(k,0,0,k,0,0);
  const g=x.createLinearGradient(0,0,W*.3,H);g.addColorStop(0,S[2][0]);g.addColorStop(1,S[2][1]);x.fillStyle=g;x.fillRect(0,0,W,H);
  const star=(cx,cy,R,lw,col,fill)=>{x.beginPath();for(let i=0;i<16;i++){const r=i%2?R*.7654:R,an=i*Math.PI/8;x.lineTo(cx+r*Math.sin(an),cy-r*Math.cos(an))}x.closePath();if(fill){x.fillStyle=fill;x.fill()}x.strokeStyle=col;x.lineWidth=lw;x.stroke()};
  /* شبكة النجوم الخفيفة، والإطار المزدوج بزوايا مزخرفة */
  for(let yy=0;yy<H+120;yy+=120)for(let xx=(yy/120%2)*60;xx<W+120;xx+=120)star(xx,yy,30,1.4,S[5]+'.08)');
  x.strokeStyle=S[5]+'.75)';x.lineWidth=4;x.strokeRect(54,54,W-108,H-108);x.strokeStyle=S[5]+'.35)';x.lineWidth=1.5;x.strokeRect(74,74,W-148,H-148);
  for(const[cx,cy]of[[54,54],[W-54,54],[54,H-54],[W-54,H-54]])star(cx,cy,26,3,S[4],S[2][0]);
  /* الرأس: نجمة كبيرة وهلال صغير */
  const hy=H*.25;star(W/2,hy,86,4,S[4]);star(W/2,hy,56,2,S[5]+'.6)');
  x.beginPath();x.arc(W/2,hy,30,0,Math.PI*2);x.fillStyle=S[4];x.fill();x.beginPath();x.arc(W/2+13,hy-8,26,0,Math.PI*2);x.fillStyle=g;x.fill();
  x.direction='rtl';x.textAlign='center';x.textBaseline='middle';
  const fit=(t,max,sz,font)=>{let s=sz;x.font=s+'px '+font;while(s>40&&x.measureText(t).width>max){s-=4;x.font=s+'px '+font}return s};
  const wrap=(t,max)=>{const w=t.split(' '),L=[];let cur='';for(const v of w){const n=cur?cur+' '+v:v;if(x.measureText(n).width>max&&cur){L.push(cur);cur=v}else cur=n}if(cur)L.push(cur);return L.slice(0,3)};
  const QF='zwq, Amiri, serif',UF='Alx, Alexandria, sans-serif';
  if(c.to){x.fillStyle=S[5]+'.85)';x.font='600 34px '+UF;x.fillText('إلى '+c.to,W/2,H*.4)}
  x.fillStyle=S[3];fit(a,W-240,132,QF);x.fillText(a,W/2,H*.5);
  x.fillStyle=S[4];x.font='54px '+QF;const L=wrap(b,W-260);L.forEach((l,i)=>x.fillText(l,W/2,H*.62+i*78));
  if(c.fr){x.fillStyle=S[5]+'.85)';x.font='600 34px '+UF;x.fillText('من '+c.fr,W/2,H*.62+L.length*78+40)}
  x.fillStyle=S[5]+'.55)';x.font='600 26px '+UF;x.fillText('زوّادة',W/2,H-118)}
async function evExport(share){const c=evCd(),cv=document.createElement('canvas');cv.width=1080;cv.height=1350;await evDraw(cv,1);
  const blob=await new Promise(r=>cv.toBlob(r,'image/png'));if(!blob){toast('ما قدرنا نجهّز البطاقة');return}
  const[a,b]=CARDS[c.i]||CARDS[0],f=new File([blob],'zawwada-card.png',{type:'image/png'});
  if(share){try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],text:a+' — '+(c.sub||b)});return}}catch(e){if(e&&e.name==='AbortError')return}}
  const u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download='zawwada-card.png';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),4000);
  toast(share?'المشاركة مو مدعومة هون، نزّلنا البطاقة لترسلها':'نزّلنا البطاقة')}
/* عنوان الصفحات الداخلية الجديدة */
{const p0=dinPage;dinPage=function(k){if(k==='ev'||k==='card'){const e=k==='ev'?EVK(DARG&&DARG.k):null,t=k==='ev'?(e?e.n:'الحدث'):'بطاقة تهنئة',sub=k==='ev'?'الأحداث الدينية':'صمّمها وأرسلها';
  return`<header class="dsub"><button type="button" class="dback" data-dback aria-label="رجوع">${I('chev')}</button><div><h2>${esc(t)}</h2><p>${esc(sub)}</p></div></header><div class="dbody evbody" id="dBody">${DPG[k]()}</div>`}
  return p0.apply(this,arguments)}}
/* الأحداث */
{let tm=0;const redraw=()=>{clearTimeout(tm);tm=setTimeout(()=>evDraw($('#evCv')),90)};
document.addEventListener('click',e=>{const t=e.target;if(!t.closest||!t.closest('#v-din'))return;
  const k=t.closest('[data-evk]');if(k){dinGo('ev',{k:k.dataset.evk});e.stopPropagation();return}
  const cd=t.closest('[data-evcard]');if(cd){const c=evCd();c.i=+cd.dataset.evcard;c.sub='';saveG();dinGo('card',{i:c.i});e.stopPropagation();return}
  if(t.closest('[data-evhajj]')){dinGo('hajj',{t:'hajj'});e.stopPropagation();return}
  const cp=t.closest('[data-evcopy]');if(cp){navigator.clipboard.writeText(cp.dataset.evcopy).then(()=>toast('نسخناه'),()=>toast('ما قدرنا ننسخ'));e.stopPropagation();return}
  const ph=t.closest('[data-evph]');if(ph){const c=evCd();c.i=+ph.dataset.evph;c.sub='';saveG();
    document.querySelectorAll('#v-din [data-evph]').forEach(b=>{const on=b===ph;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});
    const s=$('#evSub');if(s)s.value=CARDS[c.i][1];redraw();e.stopPropagation();return}
  const st=t.closest('[data-evsty]');if(st){const c=evCd();c.s=st.dataset.evsty;saveG();
    document.querySelectorAll('#v-din [data-evsty]').forEach(b=>{const on=b===st;b.classList.toggle('on',on);b.setAttribute('aria-pressed',on)});redraw();e.stopPropagation();return}
  if(t.closest('[data-evshare]')){evExport(true);e.stopPropagation();return}
  if(t.closest('[data-evdl]')){evExport(false);e.stopPropagation();return}},true);
document.addEventListener('input',e=>{const t=e.target;if(!t.closest||!t.closest('#v-din .evmk'))return;const c=evCd();
  if(t.id==='evSub')c.sub=t.value;else if(t.id==='evTo')c.to=t.value;else if(t.id==='evFr')c.fr=t.value;else return;saveG();redraw()})}
