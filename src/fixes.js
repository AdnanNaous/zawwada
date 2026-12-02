/* ===== الغلاف: إغلاق الأوراق بالسحب أو زر الرجوع، وتنقّل يحترم زر رجوع الجوال ===== */
const SHEET=$('#sheet'),SHG=SHEET&&SHEET.querySelector('.glass');
/* إغلاق بحركة: تنزل الورقة ثم تُغلق فعلاً */
let SH_CLOSING=false;
function dismissSheet(v){if(!SH||SH_CLOSING)return;SH_CLOSING=true;const g=SHG;
  if(!g||matchMedia('(prefers-reduced-motion: reduce)').matches){SH_CLOSING=false;closeSheet();return}
  const cur=new DOMMatrix(getComputedStyle(g).transform).m42||0,h=g.offsetHeight||600,left=Math.max(0,h-cur),ms=Math.round(Math.min(320,Math.max(160,v?left/Math.max(v,.8):260)));
  g.style.animation='none';g.style.transform=`translate3d(0,${cur}px,0)`;void g.offsetHeight;
  g.style.transition=`transform ${ms}ms cubic-bezier(.32,.72,0,1)`;g.style.transform='translate3d(0,100%,0)';SHEET.style.transition=`background-color ${ms}ms linear`;SHEET.classList.add('closing2');SHEET.style.setProperty('--shk','0');
  setTimeout(()=>{closeSheet();g.style.transition='';g.style.transform='';g.style.animation='';SHEET.style.transition='';SHEET.classList.remove('closing2');SHEET.style.removeProperty('--shk');SH_CLOSING=false},ms)}

/* زر رجوع الجوال (وزر الرجوع بالمتصفح): يغلق الورقة المفتوحة، أو يرجع للصفحة السابقة */
let NAV_POP=false,BACK_PENDING=false,QUEUED=null;
const curView=()=>((document.querySelector('.view.on')||{}).id||'v-today').slice(2);
const pushV=st=>{if(BACK_PENDING){QUEUED=st;return}try{window.history.pushState(st,'','#'+st.v)}catch(e){}};
try{if(!window.history.state||!window.history.state.zw)window.history.replaceState({zw:1,v:curView()},'')}catch(e){}
{const os=openSheet;openSheet=function(k){const was=!!SH;os(k);if(SH&&!was)pushV({zw:1,sheet:1,v:curView()})}}
{const cs=closeSheet;closeSheet=function(){const was=!!SH;cs();if(was&&!NAV_POP&&window.history.state&&window.history.state.sheet){BACK_PENDING=true;window.history.back()}}}
const TOPV=new Set(['today','health','gym','food','life','stats','more','notes']);
{const g0=go;go=function(v){const before=curView();g0(v);const now=curView();if(NAV_POP||!v||now===before||(TABOF[before]&&TABOF[before]===v))return;
  if(TOPV.has(now)&&TOPV.has(before)){/* بين التبويبات الرئيسية: الرجوع يوديك للرئيسية ثم يطلع */
    if(before==='today'&&now!=='today')pushV({zw:1,v:now});else{try{window.history.replaceState({zw:1,v:now},'','#'+now)}catch(e){}}}
  else pushV({zw:1,v:now})}}
addEventListener('popstate',e=>{if(BACK_PENDING){BACK_PENDING=false;if(QUEUED){const q=QUEUED;QUEUED=null;try{window.history.pushState(q,'','#'+q.v)}catch(x){}}return}
  const st=e.state||{};NAV_POP=true;
  try{if(SH){dismissSheet();return}if(st.v&&st.v!==curView())go(st.v)}finally{setTimeout(()=>NAV_POP=false,300)}});

/* السحب للأسفل من الشريط الرمادي أو من أعلى المحتوى */
if(SHG){let y0=0,dy=0,drag=false,armed=false,raf=0,samples=[],h=1;
  const RM2=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
  const paint=()=>{raf=0;const d=dy>0?dy:-Math.pow(-dy,.7);SHG.style.transform=`translate3d(0,${d}px,0)`;SHEET.style.setProperty('--shk',String(Math.max(0,1-Math.max(0,dy)/h)))};
  const begin=y=>{y0=y;dy=0;samples=[{y,t:performance.now()}];armed=true;drag=false};
  const startDrag=()=>{drag=true;h=SHG.offsetHeight||600;SHG.style.animation='none';SHG.style.transition='none';SHEET.classList.add('dragging');try{navigator.vibrate&&navigator.vibrate(4)}catch(_){}};
  const move=(y,ev,force)=>{if(!armed)return;dy=y-y0;const now=performance.now();samples.push({y,t:now});while(samples.length>2&&now-samples[0].t>90)samples.shift();
    if(!drag){if(Math.abs(dy)<4)return;if(dy>0&&(force||SHG.scrollTop<=0))startDrag();else{armed=false;return}}
    if(ev&&ev.cancelable)ev.preventDefault();if(!raf)raf=requestAnimationFrame(paint)};
  const end=()=>{if(!armed)return;armed=false;if(!drag)return;drag=false;SHEET.classList.remove('dragging');if(raf){cancelAnimationFrame(raf);raf=0}paint();
    const a=samples[0],z=samples[samples.length-1],v=(z.y-a.y)/Math.max(1,z.t-a.t);
    if(dy>h*.28||(v>.45&&dy>24)){dismissSheet(Math.max(v,.8))}
    else{SHG.style.transition=RM2()?'none':'transform .42s cubic-bezier(.2,.9,.25,1.12)';SHG.style.transform='translate3d(0,0,0)';SHEET.style.transition='background-color .3s';SHEET.style.setProperty('--shk','1');
      setTimeout(()=>{if(!drag){SHG.style.transition='';SHG.style.transform='';SHEET.style.transition=''}},440)}};
  SHG.addEventListener('touchstart',e=>{if(e.touches.length>1){armed=false;return}const onH=!!e.target.closest('.grab,.shd');if(e.target.closest('input,textarea,select,[contenteditable],.lclist,.hscroll'))return;begin(e.touches[0].clientY);SHG._force=onH},{passive:true});
  SHG.addEventListener('touchmove',e=>move(e.touches[0].clientY,e,SHG._force),{passive:false});
  SHG.addEventListener('touchend',end);SHG.addEventListener('touchcancel',end);
  /* بالفأرة: من الشريط أو العنوان */
  SHG.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||!e.target.closest('.grab,.shd')||e.target.closest('button'))return;begin(e.clientY);
    const mm=ev=>move(ev.clientY,ev,true),mu=()=>{removeEventListener('pointermove',mm);removeEventListener('pointerup',mu);end()};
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

/* «فتلة» أول شيء في «المزيد» (المساحة السورية وجَرد صارت داخل «روابط مهمة» فقط) */
{const mv=$('#v-more');if(mv&&!mv.querySelector('.mfatla')){
  const f=document.createElement('button');f.type='button';f.className='mfatla';f.dataset.go='fatla';
  f.innerHTML=`<span class="mfi">${I('sparkles')}</span><span><b>فتلة</b><small>تصفّح مفيد لا ينتهي: قرآن بالترتيب، وذكر، وعلم للصحة والحياة</small></span>${I('chev','mfc')}`;mv.prepend(f)}}
/* البدء: زر «تخطّى» يصبح «التالي» عند كتابة الاسم */
document.addEventListener('input',e=>{if(e.target.id==='oName'){const b=$('#oNext');if(b)b.textContent=e.target.value.trim()?'التالي':'تخطّى'}});

/* ===== حفظ تلقائي قوي: لا يضيع شيء عند الخروج أو الرجوع أو إطفاء الجهاز ===== */
function flushAll(){try{const a=document.activeElement;if(a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName))a.dispatchEvent(new Event('change',{bubbles:true}))}catch(e){}
  try{clearTimeout(jt)}catch(e){}try{save()}catch(e){}try{saveG()}catch(e){}try{saveNotes()}catch(e){}}
addEventListener('pagehide',flushAll);addEventListener('beforeunload',flushAll);document.addEventListener('freeze',flushAll);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flushAll()});
setInterval(()=>{if(!document.hidden)try{saveG()}catch(e){}},30000);
/* اطلب تخزيناً دائماً حتى لا يحذف المتصفح بياناتك عند امتلاء الذاكرة */
try{navigator.storage&&navigator.storage.persisted&&navigator.storage.persisted().then(p=>{if(!p&&navigator.storage.persist)navigator.storage.persist()})}catch(e){}
/* المسودات: أي نص تكتبه يُحفظ لحظياً ويرجع لو أُغلقت الورقة أو التطبيق قبل الحفظ */
const DRK='yawmi:drafts';
const drafts=()=>{try{return JSON.parse(localStorage.getItem(DRK)||'{}')}catch(e){return{}}};
const setDrafts=d=>{try{localStorage.setItem(DRK,JSON.stringify(d))}catch(e){}};
const draftable=el=>el&&el.id&&(el.tagName==='TEXTAREA'||(el.tagName==='INPUT'&&/^(text|search|)$/.test(el.type||'')))&&!/^(mQ|libQ|fSearch|nsearch|cmdq|ckq|foN|wCus)$/i.test(el.id)&&!el.closest('#pwbox');
document.addEventListener('input',e=>{const el=e.target;if(!draftable(el))return;const d=drafts();if(el.value)d[el.id]={v:el.value,t:Date.now()};else delete d[el.id];setDrafts(d)},true);
/* بعد الضغط على زر حفظ أو إرسال، نحذف مسودات ذلك القسم */
document.addEventListener('click',e=>{const b=e.target.closest('button.pri,button[type=submit],#nAdd,#aiGo,#fAdd,#fbGo');if(!b)return;const box=b.closest('.sheet,.glass,.view,form')||document.body;
  setTimeout(()=>{const d=drafts();let ch=0;box.querySelectorAll('textarea[id],input[id]').forEach(el=>{if(d[el.id]&&el.value!==d[el.id].v){delete d[el.id];ch=1}});if(ch)setDrafts(d)},120)},true);
function restoreDrafts(root){const d=drafts();let n=0;(root||document).querySelectorAll('textarea[id],input[id]').forEach(el=>{const x=d[el.id];if(x&&!el.value&&draftable(el)&&Date.now()-x.t<7*864e5){el.value=x.v;n++}});return n}
new MutationObserver(ms=>{for(const m of ms)for(const n of m.addedNodes)if(n.nodeType===1&&(n.matches('textarea,input')||n.querySelector&&n.querySelector('textarea,input'))){restoreDrafts(n.parentElement||n);return}}).observe(document.body,{childList:true,subtree:true});
setTimeout(()=>restoreDrafts(),800);

/* ===== اختصارات لوحة المفاتيح (الكمبيوتر) ===== */
const KEYS=[['Alt+1','الرئيسية',()=>go('today')],['Alt+2','الصحة',()=>go('health')],['Alt+3','الحياة',()=>go('life')],['Alt+4','الإنجازات',()=>go('stats')],['Alt+5','المزيد',()=>go('more')],
  ['F','فتلة',()=>go('fatla')],['M','المصحف',()=>go('mushaf')],['N','ملاحظة جديدة',()=>{go('notes');try{newNote('')}catch(e){}}],['S','الإعدادات',()=>openSheet('settings')],['Ctrl+K أو /','البحث',()=>{try{cmdOpen()}catch(e){}}],['?','قائمة الاختصارات',()=>openSheet('keys')],['Esc','إغلاق الورقة',()=>{}]];
addEventListener('keydown',e=>{const t=e.target;if(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)||t.isContentEditable))return;if(e.ctrlKey||e.metaKey)return;
  const dg=/^Digit([1-5])$/.exec(e.code||'');if(e.altKey&&dg){e.preventDefault();if(SH)closeSheet();KEYS[+dg[1]-1][2]();return}
  if(e.altKey)return;const c=e.code||'';
  if(c==='Slash'&&e.shiftKey||e.key==='?'||e.key==='؟'){e.preventDefault();openSheet('keys');return}
  if(c==='Slash'||e.key==='/'){e.preventDefault();try{cmdOpen()}catch(_){}return}
  if(SH)return;const m={KeyF:'F',KeyM:'M',KeyN:'N',KeyS:'S'}[c]||{f:'F',m:'M',n:'N',s:'S'}[(e.key||'').toLowerCase()];if(m){const x=KEYS.find(z=>z[0]===m);if(x){e.preventDefault();x[2]()}}});
/* Ctrl+K بأي تخطيط لوحة مفاتيح */
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'&&e.key!=='k'&&e.key!=='K'){e.preventDefault();try{cmdOpen()}catch(_){}}});
function drawKeys(B){$('#shT').textContent='اختصارات لوحة المفاتيح';B.innerHTML=`<div class="keys">${KEYS.map(([k,t])=>`<div><kbd>${k}</kbd><span>${t}</span></div>`).join('')}</div><p class="note">تعمل الاختصارات على الكمبيوتر حين لا تكتب في حقل نصي.</p>`}

/* فتلة في الشريط الجانبي للكمبيوتر بعد الأقسام الخمسة */
{const tb=$('.tabbar');if(tb&&!tb.querySelector('.dfatla')){const b=document.createElement('button');b.type='button';b.className='dfatla';b.dataset.go='fatla';b.innerHTML=I('sparkles')+'<span>فتلة</span>';const more=tb.querySelector('[data-tab=more]');(more||tb.lastChild).after(b)}}
/* لا تُسجَّل صلاة قبل دخول وقتها (الضغط على الوقت للقراءة فقط) */
document.addEventListener('click',e=>{const b=e.target.closest('#prs [data-p]');if(!b)return;const p=b.dataset.p;
  if(typeof VK!=='undefined'&&VK===todayKey()&&P[p]!=null&&nowM()<P[p]&&!(S.done||[]).includes(p)){e.preventDefault();e.stopImmediatePropagation();
    const d=P[p]-nowM();toast('ما دخل وقت '+PN[p]+' بعد · باقي '+(d>=60?Math.floor(d/60)+' س '+(d%60?d%60+' د':''):d+' د'))}},true);
