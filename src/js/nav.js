/* ===== تنقّل ناعم =====
   المشكلة: الضغط على الشريط كان يبدّل الصفحة ويرسمها ويحرّك كل بطاقة بنفس الإطار → تقطيع وتأخير.
   الحل: الزر يتحدد فوراً (رد فعل لحظي)، المحتوى يتلاشى بسرعة، وبعد ~100ms يصير التبديل الثقيل
   والمحتوى مخفي، ثم يظهر مرة وحدة بحركة هادية. إذا طوّل التبديل بتطلع نجمة تحميل صغيرة.
   وكمان: الفن الخلفي يوقف رسمه وقت التمرير والتبديل (الزجاج ما يضطر يعيد الضبابية كل إطار). */
{const root=document.documentElement;let pass=false,busy=0;
  const SUB=':is(.subnav,.gpanes,.hpanes)';
  const ld=document.createElement('i');ld.id='zwload';ld.setAttribute('aria-hidden','true');document.body.appendChild(ld);
  window.ZWNAV={pause:0};
  function hold(ms){ZWNAV.pause=Math.max(ZWNAV.pause,performance.now()+ms)}
  function finish(){document.querySelectorAll('.zw-pick').forEach(x=>x.classList.remove('zw-pick'));/* بنفس الإطار: zw-nav (animation:none) بيروح و zw-in بيجي → الحركة بتبدأ من جديد بلا إجبار إعادة حساب */
    root.classList.remove('zw-nav');root.classList.add('zw-in');clearTimeout(finish._t);finish._t=setTimeout(()=>root.classList.remove('zw-in'),320)}
  window.addEventListener('click',e=>{
    if(pass||!root.classList.contains('dk')||e.defaultPrevented)return;
    const b=e.target.closest('nav.tabbar>button[data-tab],.view.on>'+SUB+'>button');if(!b||b.disabled)return;
    const main=b.closest('nav.tabbar');
    /* نفس الزر المحدد: خليه يشتغل عادي (مثلاً رجوع لليوم أو بحث بالضغط المزدوج) */
    if(main?b.getAttribute('aria-selected')==='true':b.classList.contains('on'))return;
    e.preventDefault();e.stopImmediatePropagation();
    if(busy)return;busy=1;
    /* رد فعل فوري على الزر نفسه */
    /* (كلاس شكلي بس — ما منلمس aria-selected ولا .on لأن معالجات الأقسام بتقراهم) */
    document.querySelectorAll('.zw-pick').forEach(x=>x.classList.remove('zw-pick'));b.classList.add('zw-pick');
    try{navigator.vibrate&&navigator.vibrate(6)}catch(_){}
    hold(600);zwBusy(650);clearTimeout(finish._t);root.classList.remove('zw-in');root.classList.add('zw-nav');
    setTimeout(()=>{pass=true;try{b.click()}finally{pass=false}
      requestAnimationFrame(()=>requestAnimationFrame(()=>{finish();busy=0}))},100)},true);
  /* إيقاف الفن وقت التمرير */
  addEventListener('scroll',()=>hold(220),{passive:true,capture:true});
  addEventListener('touchmove',()=>hold(220),{passive:true});
  /* حماية: ما يضل المحتوى مخفي لو صار خطأ */
  setInterval(()=>{if(root.classList.contains('zw-nav')&&!busy)root.classList.remove('zw-nav')},1500)}
/* الفن الخلفي: ما يرسم وقت الإيقاف، وعلى الجوال 24 إطار كفاية لحركة بطيئة */
{const d1=zshDraw;zshDraw=function(S,ts){if(S.o&&S.o.wr&&performance.now()<ZWNAV.pause)return;return d1(S,ts)}
  if(innerWidth<1024)try{zshFps=24}catch(_){}}
/* صفوف الأيقونات: أيقونة بس (الاسم بيضل للقارئ الصوتي وكتلميح بالكمبيوتر) */
{const SEL='.hubs>.hubx,.fngrid>button,.ttabs>button,#vaultBar>button,#vaultBar>label,.tpls>button';
  function icoOnly(){document.querySelectorAll(SEL).forEach(b=>{if(b.classList.contains('zw-ico'))return;
    const l=b.querySelector(':scope>span:not(.hi)>b,:scope>span:not(.hi),:scope>b');const t=((l&&l.textContent)||b.textContent).replace(/\s+/g,' ').trim();
    if(t){b.setAttribute('aria-label',t);b.title=t}b.classList.add('zw-ico')})}
  /* علامات بدل :has (body:has(...) كان أغلى محدد بكل إعادة حساب تنسيق وقت التنقّل) */
  function marks(){const b=document.body,s=!!document.querySelector('.view.on>:is(.subnav,.gpanes,.hpanes)');if(b.classList.contains('zw-sub')!==s)b.classList.toggle('zw-sub',s);
    const f=document.getElementById('spFin');if(f){const n=!!document.querySelector('#spToday .pempty');if(f.classList.contains('zw-noplan')!==n)f.classList.toggle('zw-noplan',n)}}
  {const g0=go;go=function(...a){zwBusy(420);const x=g0.apply(this,a);marks();return x}}
  {const d0=drawToday;drawToday=function(...a){const x=d0.apply(this,a);marks();return x}}
  let r=0;const q=()=>{cancelAnimationFrame(r);r=requestAnimationFrame(()=>{icoOnly();marks()})};
  const m=document.querySelector('main');if(m)new MutationObserver(q).observe(m,{childList:true,subtree:true});icoOnly();marks()}
