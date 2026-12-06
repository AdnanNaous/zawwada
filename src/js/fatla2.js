/* ===== فتلة بنظام «حبر وورق» =====
   بطل: رقم منشورات اليوم كبير + سطور مواصفات (وين وصلت بالقرآن، محفوظاتك، وقتك اليوم، والتصنيف الحالي).
   المنشورات مطبوعة مثل مجلة: خط علوي بحبر التصنيف، نص كبير مقروء، بلا صناديق.
   كمبيوتر: عمودين — لوحة جانبية ثابتة (البطل + التصنيفات + «إذا احتجت») وعمود قراءة مريح. */
function fatlaDay(){const d=ls.get('yawmi:fday',{});return d.k===todayKey()?{n:d.n||0,q:d.q||0}:{n:0,q:0}}
function fatlaHero(){const v=$('#v-fatla'),fa=v&&v.querySelector('.fatla');if(!fa)return;let h=fa.querySelector('.fhero2');
  if(!h){h=document.createElement('section');h.className='fhero2';fa.prepend(h)}
  const d=fatlaDay(),sv=fSaved().size,m=FEED.t0?Math.max(0,Math.round((Date.now()-FEED.t0)/6e4)):0,cat=(FCATS.find(c=>c[0]===FEED.cat)||FCATS[0])[1];
  let qw='';try{qw=qWhere().replace('تتابع من ','')}catch(_){}
  h.innerHTML=`<div class="fh2-n"><small>اليوم</small><b>${d.n}</b><span>${d.n===1?'منشور':'منشور'} اليوم${d.q?` · ${d.q} آية`:''}</span></div>
   <div class="pspec fspec">
    <div class="psr"><span>القرآن بالترتيب</span><b>${esc(qw||'من البداية')}</b></div>
    <div class="psr"><span>تصفّحك الآن</span><b>${esc(cat)}</b><small>${m?`صار لك ${m} دقيقة، الاستراحة كل 40 منشور`:'معلومات موثّقة، ومصدر كل منشور تحته'}</small></div>
    <button type="button" class="psr" data-fcat="saved"><span>محفوظاتك</span><b>${sv}</b><small>اضغط القلب على أي منشور ليرجعلك هون</small></button>
   </div>`;
}
/* ترتيب الكمبيوتر: لوحة جانبية + عمود قراءة (نفس العناصر، بس بنحطها بمكانها) */
function fatlaLayout(){const fa=document.querySelector('#v-fatla .fatla');if(!fa)return;let side=fa.querySelector(':scope>.fside'),main=fa.querySelector(':scope>.fmain');
  if(!side){side=document.createElement('aside');side.className='fside';main=document.createElement('div');main.className='fmain';fa.append(side,main)}
  /* عمودين مستقلين (كل عمود بارتفاعه) بدل صفوف مشتركة كانت تترك فراغ تحت «إذا احتجت» */
  const col=k=>{let c=side.querySelector(':scope>.fcol'+k);if(!c){c=document.createElement('div');c.className='fcol fcol'+k;side.append(c)}return c};
  col('A').append(...['.fhero2','#fatlaQ'].map(q=>fa.querySelector(q)).filter(Boolean));
  col('B').append(...['.fneed','.fcats'].map(q=>fa.querySelector(q)).filter(Boolean));
  main.append(...['#fatlaL','#fatlaS'].map(q=>fa.querySelector(q)).filter(Boolean));
  const hd=fa.querySelector(':scope>.fhd');if(hd)fa.prepend(hd)}
{const rf=renderFatla;renderFatla=function(...a){const r=rf.apply(this,a);try{fatlaHero();fatlaLayout()}catch(_){}return r}}
/* الرقم يتحدّث مع كل دفعة منشورات */
{const fm=feedMore;feedMore=function(...a){const r=fm.apply(this,a);try{const b=document.querySelector('#v-fatla .fh2-n>b');if(b){const d=fatlaDay();if(b.textContent!==String(d.n)){b.textContent=d.n;b.classList.remove('tick');void b.offsetWidth;b.classList.add('tick')}}}catch(_){}return r}}
/* «إذا احتجت» ينرسم من جديد: نرجعه للوحة الجانبية */
{const nb=fNeedBox;fNeedBox=function(...a){const r=nb.apply(this,a);try{fatlaLayout()}catch(_){}return r}}
/* لوحة المفاتيح بالكمبيوتر: J/K تنقّل بين المنشورات، S تحفظ */
document.addEventListener('keydown',e=>{if(!document.querySelector('#v-fatla.on')||e.ctrlKey||e.metaKey||e.altKey)return;const t=e.target;if(t&&(t.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(t.tagName)))return;
  const k=e.key.toLowerCase();if(!['j','k','s'].includes(k))return;const P=[...document.querySelectorAll('#fatlaL>.fpost')];if(!P.length)return;
  const y=innerHeight*.28;let i=P.findIndex(p=>p.getBoundingClientRect().bottom>y);if(i<0)i=P.length-1;
  if(k==='s'){const b=P[i].querySelector('[data-fsave]');if(b)b.click();e.preventDefault();return}
  const n=P[Math.max(0,Math.min(P.length-1,i+(k==='j'?1:-1)))];n.scrollIntoView({behavior:'smooth',block:'start'});document.querySelectorAll('#fatlaL>.fpost.kf').forEach(x=>x.classList.remove('kf'));n.classList.add('kf');e.preventDefault()});
