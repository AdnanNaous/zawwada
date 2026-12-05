/* ===== راحة الحركة =====
   الزخارف المتحركة (الهاف‌تون، كرة الحبر، الشعلة) بتوقف على آخر إطار إذا ما في لمس ولا تمرير ولا كتابة 10 ثواني،
   أو التطبيق بالخلفية، وبترجع فوراً مع أول حركة. هيك ما بتضل تاكل المعالج والبطارية وانت عم تقرأ. */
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
