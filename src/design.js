/* ===== نظام التصميم النهائي: رمز واحد (النجمة الثمانية/الخاتم) وتخطيط كمبيوتر حقيقي ===== */
const STAR8=(c='')=>`<svg class="star8 ${c}" viewBox="0 0 24 24" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="miter"><rect x="6.2" y="6.2" width="11.6" height="11.6"/><rect x="6.2" y="6.2" width="11.6" height="11.6" transform="rotate(45 12 12)"/><circle cx="12" cy="12" r="1.6"/></g></svg>`;
/* زر الرئيسية: نفس بنية باقي التبويبات (رمز + اسم)، والرمز هو نجمة زوّادة */
{const hb=document.querySelector('.tabbar>button[data-tab=today]');if(hb){hb.querySelectorAll('.hbtn,.hlogo,.hicon').forEach(x=>x.remove());const sv=hb.querySelector(':scope>svg');if(sv)sv.outerHTML=STAR8('tabstar');else hb.insertAdjacentHTML('afterbegin',STAR8('tabstar'));const l=hb.querySelector('.tlab');if(l){l.textContent='زوّادة';l.classList.add('brandlab')}hb.setAttribute('aria-label','الرئيسية')}}
/* القائمة الجانبية تتبع الصفحة الحالية مهما كانت طريقة التنقل */
{const g0=go;go=function(...a){const r=g0.apply(this,a);try{clearTimeout(go._sb);go._sb=setTimeout(()=>{try{renderSb()}catch(_){}},40)}catch(_){}return r}}
/* الجدول المقفول: الضغط يفتح الإعداد بدل ما يكون ميت */
document.addEventListener('click',e=>{const c=e.target.closest('#v-today .su-lock');if(c&&!e.target.closest('button:not(.ck),a,input')&&!SETUP_DONE()&&!G.wakeU){e.preventDefault();e.stopPropagation();openSheet('setup')}},true);
function lockHint(){const c=document.querySelector('#v-today .glass.card.su-lock');if(!c)return;if(!c.querySelector('.sulk')){const b=document.createElement('button');b.type='button';b.className='sulk';b.dataset.sheet='setup';b.innerHTML=I('clock')+'<span>جدولك بيتبنى على مواعيد نومك. حددها</span>';const tl=c.querySelector('#tl');(tl||c).before(b)}}
{const rt=renderToday;renderToday=function(){rt();try{lockHint()}catch(_){}}}
setTimeout(()=>{try{lockHint()}catch(_){}},500);
/* سطر النوم بالجدول يفتح إعداد النوم */
document.addEventListener('click',e=>{const s=e.target.closest('#tl li[data-item=sleep]');if(s&&!e.target.closest('button')){openSheet('setup')}});
/* المشاركة: لو ما في مشاركة ولا نسخ، نعرض النص بورقة لتنسخه بنفسك */
function shareFallback(txt){openSheet('sharetxt');const B=$('#shB');$('#shT').textContent='انسخ وشارك';B.innerHTML=`<textarea class="in" readonly style="width:100%;min-height:200px;font:inherit" id="shTxt">${esc(txt)}</textarea><p class="note">حدد النص وانسخه، ثم الصقه وين ما بدك.</p>`;setTimeout(()=>{const t=$('#shTxt');t&&t.select()},80)}
{const ds=drawSheet;drawSheet=function(){if(SH==='sharetxt')return;ds()}}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-fshare],.gshare');if(!b)return;
  /* المعالجات الأصلية تعمل أولاً؛ إذا ما ظهر شي خلال لحظة نعرض البديل */
  window.__zwShared=0;setTimeout(()=>{if(window.__zwShared||SH)return;if(navigator.share&&window.isSecureContext)return;const card=b.closest('.fcard,.fc,article,.glass');const txt=b.closest('.gshare')?($('#gHero .ghtx h2')||{}).textContent+' · من زوّادة':((card&&card.innerText)||'').split('\n').slice(0,6).join('\n')+'\n\nمن زوّادة';shareFallback(txt.trim())},700)});
{const t0=toast;toast=function(...a){window.__zwShared=1;return t0.apply(this,a)}}
/* الاحتفال ما يحجب الضغطات: البسيط يمرّر الضغط، والكبير يتسكّر بلمسة */
document.addEventListener('click',e=>{const c=e.target.closest('#cele.on');if(c){c.classList.remove('on','epic')}},true);
/* زر تثبيت الكمبيوتر بالويب: إذا المتصفح ما بيدعم، يفتح شرح التثبيت */
document.addEventListener('click',e=>{if(e.target.closest('#deskInst')&&!(typeof DESK!=='undefined'&&DESK)){e.stopPropagation();openSheet('install')}},true);
/* مكان الحلقة بالجوال: بنفس سطر شارات المستوى */
function ringSpot(){const h=document.querySelector('#v-today .glass.hero'),g=h&&h.querySelector('.gbar');if(!g)return;const t=g.getBoundingClientRect().top-h.getBoundingClientRect().top;if(t>0)h.style.setProperty('--ringtop',Math.round(t-4)+'px')}
{const rt=renderToday;renderToday=function(){rt();try{ringSpot()}catch(_){}}}
addEventListener('resize',()=>{try{ringSpot()}catch(_){}});setTimeout(()=>{try{ringSpot()}catch(_){}},700);
