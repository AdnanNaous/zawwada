/* ===== راحة الحركة =====
   الزخارف المتحركة (الهاف‌تون، كرة الحبر، الشعلة) بتوقف على آخر إطار إذا ما في لمس ولا تمرير ولا كتابة 10 ثواني،
   أو التطبيق بالخلفية، وبترجع فوراً مع أول حركة. هيك ما بتضل تاكل المعالج والبطارية وانت عم تقرأ. */
/* «كمبيوتر ولا جوال» من استعلام محفوظ: innerWidth و matchMedia جديد بكل مرة كانوا يجبروا إعادة حساب التنسيق نص التنقّل */
const ZW_DESK=matchMedia('(min-width:1024px)'),ZW_LAND=matchMedia('(orientation:landscape) and (max-height:560px)');
let ZW_ACT=performance.now();const ZW_WAIT=new Set();
function zwRest(){return document.hidden||performance.now()-ZW_ACT>10000}
/* بدل requestAnimationFrame للحلقات الزخرفية: بالراحة بتستنى أول حركة */
function zwFrame(fn){if(zwRest())ZW_WAIT.add(fn);else requestAnimationFrame(fn)}
function zwWake(){const n=performance.now();if(n-ZW_ACT<150)return;ZW_ACT=n;const de=document.documentElement;if(de.classList.contains('zw-rest'))de.classList.remove('zw-rest');if(!ZW_WAIT.size||document.hidden)return;
  const a=[...ZW_WAIT];ZW_WAIT.clear();requestAnimationFrame(t=>{for(const f of a){try{f(t)}catch(_){}}})}
['pointerdown','pointermove','keydown','wheel','touchstart','scroll','focusin'].forEach(e=>addEventListener(e,zwWake,{passive:true,capture:true}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)zwWake()});
/* جهاز ضعيف (ذاكرة أقل من 4 غيغا أو 4 أنوية أو أقل): الحركة الخفيفة افتراضياً، إلا إذا المستخدم اختار غير هيك */
function zwLow(){try{const m=navigator.deviceMemory,c=navigator.hardwareConcurrency;return(m&&m<4)||(c&&c<=4)}catch(_){return false}}
/* صنف zw-rest على الجذر حتى توقف حركات الـCSS الدائمة (الحبيبات، النبض) وقت الراحة */
function zwRestMark(){const de=document.documentElement,r=zwRest();if(de.classList.contains('zw-rest')!==r)de.classList.toggle('zw-rest',r)}
setInterval(zwRestMark,2500);
/* شغل خلفي (فحوصات بعد تغيير الصفحة): بيستنى لتخلص حركة التنقّل، ما يقطّعها */
/* الشاشة مغطاة (ورقة مفتوحة بضبابية فوق كل شي، أو المصحف): الفن الخلفي ما إله داعي يرسم */
function zwCovered(){try{if(SH)return true}catch(_){}const q=document.getElementById('qr');return!!(q&&q.classList.contains('on'))}
/* منسّق التواريخ غالي الإنشاء (بيتنادى بالحلقات: الهجري لكل يوم، مواقيت الصلاة، الساعة): واحد لكل لغة+خيارات */
const ZW_DF=new Map();function zwDF(loc,o){const k=loc+'|'+JSON.stringify(o||0);let f=ZW_DF.get(k);if(!f){f=new Intl.DateTimeFormat(loc,o);ZW_DF.set(k,f)}return f}
let ZW_BUSY=0;function zwBusy(ms){ZW_BUSY=Math.max(ZW_BUSY,performance.now()+ms)}
function zwCalm(fn,ms){clearTimeout(fn._c);fn._c=setTimeout(function t(){const w=ZW_BUSY-performance.now();if(w>0){fn._c=setTimeout(t,w+30);return}try{fn()}catch(_){}},ms||0)}
/* هل العنصر ظاهر على الشاشة؟ بدل offsetParent اللي بيجبر المتصفح يعيد حساب التخطيط كل إطار.
   IntersectionObserver بيخبّر لحاله بعد الرسم، فالقراءة ببلاش. أول مرة منفترض إنه ظاهر. */
const ZW_VIS=new WeakMap();let ZW_IO=null;
/* المصحف مفتوح فوق كل شي: الرسوم المتحركة اللي وراه ما حدا شايفها، فبتوقف (كانت ترسم 25 مرة بالثانية تحت الورقة) */
const ZW_QRON=()=>document.documentElement.classList.contains('qr-on');
function zwVis(el){if(ZW_QRON()&&!el.closest('#qr'))return false;const v=ZW_VIS.get(el);if(v!==undefined)return v;
  try{ZW_IO=ZW_IO||new IntersectionObserver(es=>{for(const e of es)ZW_VIS.set(e.target,e.isIntersecting)});ZW_IO.observe(el)}catch(_){return!!el.offsetParent}
  ZW_VIS.set(el,true);return true}
/* مقاس العنصر من ResizeObserver (بدل getBoundingClientRect كل إطار) */
const ZW_SZ=new WeakMap();let ZW_RO=null;
function zwSize(el){let v=ZW_SZ.get(el);if(v)return v;const r=el.getBoundingClientRect();v={w:r.width,h:r.height};ZW_SZ.set(el,v);
  try{ZW_RO=ZW_RO||new ResizeObserver(es=>{for(const e of es){const b=e.borderBoxSize&&e.borderBoxSize[0];ZW_SZ.set(e.target,b?{w:b.inlineSize,h:b.blockSize}:{w:e.contentRect.width,h:e.contentRect.height})}});ZW_RO.observe(el)}catch(_){}
  return v}
