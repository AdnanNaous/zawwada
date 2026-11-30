/* ===== الغلاف: إغلاق الأوراق بالسحب أو زر الرجوع، وتنقّل يحترم زر رجوع الجوال ===== */
const SHEET=$('#sheet'),SHG=SHEET&&SHEET.querySelector('.glass');
/* إغلاق بحركة: تنزل الورقة ثم تُغلق فعلاً */
let SH_CLOSING=false;
function dismissSheet(){if(!SH||SH_CLOSING)return;SH_CLOSING=true;const g=SHG;
  if(!g||matchMedia('(prefers-reduced-motion: reduce)').matches){SH_CLOSING=false;closeSheet();return}
  g.style.transition='transform .26s cubic-bezier(.3,0,.8,.15),opacity .26s';g.style.transform='translateY(105%)';SHEET.classList.add('closing');
  setTimeout(()=>{closeSheet();g.style.transition='';g.style.transform='';SHEET.classList.remove('closing');SH_CLOSING=false},250)}

/* زر رجوع الجوال (وزر الرجوع بالمتصفح): يغلق الورقة المفتوحة، أو يرجع للصفحة السابقة */
let NAV_POP=false,BACK_PENDING=false,QUEUED=null;
const curView=()=>((document.querySelector('.view.on')||{}).id||'v-today').slice(2);
const pushV=st=>{if(BACK_PENDING){QUEUED=st;return}try{window.history.pushState(st,'','#'+st.v)}catch(e){}};
try{if(!window.history.state||!window.history.state.zw)window.history.replaceState({zw:1,v:curView()},'')}catch(e){}
{const os=openSheet;openSheet=function(k){const was=!!SH;os(k);if(SH&&!was)pushV({zw:1,sheet:1,v:curView()})}}
{const cs=closeSheet;closeSheet=function(){const was=!!SH;cs();if(was&&!NAV_POP&&window.history.state&&window.history.state.sheet){BACK_PENDING=true;window.history.back()}}}
{const g0=go;go=function(v){const before=curView();g0(v);if(!NAV_POP&&v&&v!==before&&!(TABOF[before]&&TABOF[before]===v))pushV({zw:1,v})}}
addEventListener('popstate',e=>{if(BACK_PENDING){BACK_PENDING=false;if(QUEUED){const q=QUEUED;QUEUED=null;try{window.history.pushState(q,'','#'+q.v)}catch(x){}}return}
  const st=e.state||{};NAV_POP=true;
  try{if(SH){dismissSheet();return}if(st.v&&st.v!==curView())go(st.v)}finally{setTimeout(()=>NAV_POP=false,300)}});

/* السحب للأسفل من الشريط الرمادي أو من أعلى المحتوى */
if(SHG){let y0=0,dy=0,drag=false,fromTop=false,t0=0;
  const start=(y,onHandle)=>{y0=y;dy=0;t0=Date.now();fromTop=onHandle||SHG.scrollTop<=0;drag=false};
  const move=(y,ev)=>{dy=y-y0;if(!fromTop)return;if(!drag&&dy>6){drag=true;SHG.style.transition='none'}
    if(drag){if(ev&&ev.cancelable)ev.preventDefault();SHG.style.transform=`translateY(${Math.max(0,dy)}px)`}};
  const end=()=>{if(!drag)return;drag=false;const v=dy/Math.max(1,Date.now()-t0);
    if(dy>110||v>.6){dismissSheet()}else{SHG.style.transition='transform .32s cubic-bezier(.2,1.2,.4,1)';SHG.style.transform='';setTimeout(()=>SHG.style.transition='',330)}};
  SHG.addEventListener('touchstart',e=>{const onH=!!e.target.closest('.grab,.shd');start(e.touches[0].clientY,onH)},{passive:true});
  SHG.addEventListener('touchmove',e=>move(e.touches[0].clientY,e),{passive:false});
  SHG.addEventListener('touchend',end);SHG.addEventListener('touchcancel',end);
  /* بالفأرة على الكمبيوتر: من الشريط الرمادي فقط */
  SHG.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||!e.target.closest('.grab'))return;start(e.clientY,true);
    const mm=ev=>move(ev.clientY,ev),mu=()=>{removeEventListener('pointermove',mm);removeEventListener('pointerup',mu);end()};
    addEventListener('pointermove',mm);addEventListener('pointerup',mu)})}
/* الضغط خارج الورقة يغلقها بحركة، وEsc على الكمبيوتر */
if(SHEET)SHEET.addEventListener('click',e=>{if(e.target===SHEET){e.stopImmediatePropagation();dismissSheet()}},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&SH&&!document.querySelector('#cmdk.on,#ck.on')){e.preventDefault();dismissSheet()}});
/* التركيز عند الفتح يذهب للورقة نفسها بدل زر الإغلاق المخفي */
{const os=openSheet;openSheet=function(k){os(k);setTimeout(()=>{if(SH&&SHG){SHG.setAttribute('tabindex','-1');SHG.focus({preventScroll:true})}},40)}}

/* بطاقة الذكر: بلا زر ×، تُغلق بالضغط أو بالسحب جانباً */
{const fix=()=>{const el=$('#edge');if(!el)return false;
  let x0=0,dx=0;el.addEventListener('touchstart',e=>{x0=e.touches[0].clientX;dx=0;el.style.transition='none'},{passive:true});
  el.addEventListener('touchmove',e=>{dx=e.touches[0].clientX-x0;el.style.transform=`translate(calc(-50% + ${dx}px),0)`;el.style.opacity=String(1-Math.min(1,Math.abs(dx)/200))},{passive:true});
  el.addEventListener('touchend',()=>{el.style.transition='';if(Math.abs(dx)>80){el.classList.remove('on')}el.style.transform='';el.style.opacity=''});return true};
 if(!fix()){const t=setInterval(()=>{if(fix())clearInterval(t)},3000)}}

/* المساحة السورية وجَرد: بطاقتان بارزتان في أعلى «المزيد» (للجوال والكمبيوتر) */
{const mv=$('#v-more');if(mv&&!mv.querySelector('.msites')){const w=document.createElement('div');w.className='msites';
  w.innerHTML=[['https://syrian.zone/','المساحة السورية','syrian.zone','س','خدمات يومية، معابر، عملات، ودليل الدولة'],['https://jard.chat/','جَرد','jard.chat','ج','ابحث بالعربية في القرارات والمراسيم الرسمية']]
    .map(([u,n,d,m,t])=>`<a class="msite" href="${u}" target="_blank" rel="noopener"><i>${m}</i><span><b>${n}</b><small>${t}</small><em>${d}</em></span>${I('upload','dsx')}</a>`).join('');
  mv.prepend(w);
  const f=document.createElement('button');f.type='button';f.className='mfatla';f.dataset.go='fatla';
  f.innerHTML=`<span class="mfi">${I('sparkles')}</span><span><b>فتلة</b><small>تصفّح مفيد لا ينتهي: قرآن بالترتيب، وذكر، وعلم للصحة والحياة</small></span>${I('chev','mfc')}`;w.after(f)}}
/* البدء: زر «تخطّى» يصبح «التالي» عند كتابة الاسم */
document.addEventListener('input',e=>{if(e.target.id==='oName'){const b=$('#oNext');if(b)b.textContent=e.target.value.trim()?'التالي':'تخطّى'}});
