/* ===== نظام التصميم النهائي: رمز واحد (النجمة الثمانية/الخاتم) وتخطيط كمبيوتر حقيقي ===== */
const STAR8=(c='')=>`<svg class="star8 ${c}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12.00 3.60 L14.46 6.06 L17.94 6.06 L17.94 9.54 L20.40 12.00 L17.94 14.46 L17.94 17.94 L14.46 17.94 L12.00 20.40 L9.54 17.94 L6.06 17.94 L6.06 14.46 L3.60 12.00 L6.06 9.54 L6.06 6.06 L9.54 6.06Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>`;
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
function ringSpot(){const h=document.querySelector('#v-today .glass.hero'),g=h&&h.querySelector('.gbar');if(!g)return;const t=g.offsetParent===h?g.offsetTop:(g.getBoundingClientRect().top-h.getBoundingClientRect().top);if(t>0)h.style.setProperty('--ringtop',Math.round(t-4)+'px')}
{const rt=renderToday;renderToday=function(){rt();try{ringSpot()}catch(_){}}}
addEventListener('resize',()=>{try{ringSpot()}catch(_){}});setTimeout(()=>{try{ringSpot()}catch(_){}},700);
/* الكمبيوتر: عنوان واضح لكل صفحة فوق شريط تبويباتها */
const PGT={gym:'الصحة',food:'الصحة',life:'الحياة',notes:'الحياة',stats:'الإنجازات',more:'المزيد',wiki:'الموسوعة',guide:'الدليل',links:'روابط مهمة',browse:'المتصفح'};
function pgTitles(){for(const[v,t]of Object.entries(PGT)){const el=$('#v-'+v);if(!el)continue;let h=el.querySelector(':scope>.pgt');if(!h){h=document.createElement('h1');h.className='pgt';h.textContent=t}if(el.firstElementChild!==h)el.prepend(h)}}
{const g0=go;go=function(...a){const r=g0.apply(this,a);try{pgTitles()}catch(_){}return r}}
pgTitles();setTimeout(pgTitles,900);
/* الصحة/اليوم: عمود جانبي حقيقي فيه الأدوات واختيار المكان */
function gymSide(){const v=$('#v-gym'),t=$('#spTools');if(!v||!t)return;let s=$('#gSide');
  if(!s){s=document.createElement('aside');s.id='gSide';s.className='gside';s.dataset.pane='today';s.setAttribute('aria-label','أدوات التمرين');const top=v.querySelector('.sptop');(top||v.querySelector('.grid2')).after(s)}
  if(t.parentElement!==s)s.appendChild(t);const pc=$('#gPlace');const card=pc&&pc.closest('.glass.card');if(card&&card.parentElement!==s){card.classList.add('gplc');s.appendChild(card)}}
{const g0=go;go=function(...a){const r=g0.apply(this,a);try{if(a[0]==='gym'||a[0]==='health')gymSide()}catch(_){}return r}}
setTimeout(()=>{try{gymSide()}catch(_){}},900);
/* الخريطة تنرسم من جديد كل ما تغيّر حجم بطاقة الصلاة (حجم الخط، الطيّ، تدوير الشاشة) */
{let ro=null,lastW=0,lastH=0;function watchHero(){const h=document.querySelector('#v-today .glass.hero');if(!h||!window.ResizeObserver)return;if(ro)ro.disconnect();
  ro=new ResizeObserver(es=>{const r=es[0].contentRect;if(Math.abs(r.width-lastW)<2&&Math.abs(r.height-lastH)<2)return;lastW=r.width;lastH=r.height;clearTimeout(watchHero._t);watchHero._t=setTimeout(()=>{try{drawMap();ringSpot()}catch(_){}},120)});ro.observe(h)}
  setTimeout(watchHero,800);{const rt=renderToday;renderToday=function(){rt();const h=document.querySelector('#v-today .glass.hero');if(h&&!h.__zwro){h.__zwro=1;watchHero()}}}}
/* ===== جولة الاختبار 4 ===== */
/* عنوان الصفحة يبقى أول شي حتى لو انضاف شريط التبويبات بعده */
{const mo=new MutationObserver(ms=>{for(const m of ms){const el=m.target,h=el.querySelector&&el.querySelector(':scope>.pgt');if(h&&el.firstElementChild!==h)el.prepend(h)}});
  setTimeout(()=>{for(const v of Object.keys(PGT)){const el=$('#v-'+v);if(el)mo.observe(el,{childList:true})}},1000)}
/* فتلة جزء من الرئيسية: تبويب «زوّادة» يبقى مضاء، وشريط الرئيسية الفرعي يبقى تحت */
try{TABOF.fatla='today'}catch(_){}
function fatlaPanes(){const v=$('#v-fatla'),hp=$('#hPanes');if(!v||!hp||v.querySelector(':scope>.fpanes'))return;const n=hp.cloneNode(true);n.removeAttribute('id');n.classList.add('fpanes');
  n.querySelectorAll('[data-hpn]').forEach(b=>{const on=b.dataset.hpn==='fatla';b.classList.toggle('on',on);b.setAttribute('aria-selected',on)});v.prepend(n)}
document.addEventListener('click',e=>{const b=e.target.closest('#v-fatla .fpanes [data-hpn]');if(!b)return;e.stopPropagation();const k=b.dataset.hpn;if(k==='fatla')return;go('today');setHomePane(k);window.scrollTo({top:0})},true);
setTimeout(()=>{try{fatlaPanes()}catch(_){}},1000);
/* العنوان بشريط المتصفح يطابق الصفحة الحالية دائماً (حتى بعد فتلة) */
{const g0=go;go=function(...a){const r=g0.apply(this,a);try{const now=curView();if(now&&location.hash.slice(1)!==now)history.replaceState(Object.assign({},history.state||{},{zw:1,v:now}),'','#'+now)}catch(_){}return r}}
/* البحث (Ctrl+K) يلاقي كل أقسام التطبيق الرئيسية */
{const c0=cmdIndex;cmdIndex=function(){const R=c0(),have=new Set(R.filter(x=>x.k==='صفحة').map(x=>x.t));const add=[];
  try{for(const[k,[n,ic,fn]]of Object.entries(SBALL)){if(have.has(n))continue;add.push({k:'صفحة',t:n,i:I(ic),f:fn})}}catch(_){}
  [['الإنجازات','trophy','stats'],['الحياة','moon','life'],['الصحة','activity','gym'],['فتلة','sparkles','fatla'],['المصحف','book','mushaf'],['الأكل','utensils','food'],['الملاحظات','pencil','notes']].forEach(([n,ic,v])=>{if(!have.has(n)&&!add.some(x=>x.t===n))add.push({k:'صفحة',t:n,i:I(ic),f:()=>go(v)})});
  return add.concat(R)}}
{const rf=renderFatla;renderFatla=function(...a){const r=rf.apply(this,a);try{fatlaPanes()}catch(_){}return r}}
{const g0=go;go=function(...a){const r=g0.apply(this,a);if(a[0]==='fatla')setTimeout(()=>{try{fatlaPanes()}catch(_){}},30);return r}}
/* رموز نصية (✓ ▶ ★) تتحول لأيقونات زوّادة الهندسية بنفس حجم السطر ومحاذاته */
const GLY={'✓':'check','✔':'check','▶':'play','►':'play'};const GLYR=/[✓✔▶►]/;
function deglyph(root){if(!root||!root.querySelectorAll)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>GLYR.test(n.nodeValue)&&!n.parentElement.closest('textarea,script,style,[contenteditable],.CodeMirror,input,svg,title')?1:3});const ns=[];let n;while(n=w.nextNode())ns.push(n);
  for(const t of ns){const f=document.createDocumentFragment();for(const part of t.nodeValue.split(/([✓✔▶►])/)){if(!part)continue;if(GLY[part]){const s=document.createElement('span');s.className='gly';s.innerHTML=I(GLY[part]);f.appendChild(s)}else f.appendChild(document.createTextNode(part.replace(/^\s+(?=\S)/,' ')))}t.replaceWith(f)}}
{let q=new Set(),tm=0;const mo=new MutationObserver(ms=>{for(const m of ms){if(m.type==='characterData'){m.target.parentElement&&q.add(m.target.parentElement)}else m.addedNodes.forEach(x=>q.add(x.nodeType===3?x.parentElement:x))}if(!tm)tm=requestAnimationFrame(()=>{tm=0;const a=[...q];q.clear();a.forEach(x=>{try{x&&x.isConnected&&deglyph(x)}catch(_){}})})});
  mo.observe(document.body,{subtree:true,childList:true,characterData:true});setTimeout(()=>deglyph(document.body),300)}
/* الصوت الثانوي: محاذاة الصفوف */
document.querySelectorAll('#prev,#next').forEach(b=>{b.innerHTML=I('chev');b.classList.add('dnav')});
/* ===== تنقّل سلس: كل صفحة تتذكر مكان التمرير، والرجوع يرجّعك لنفس المكان ===== */
{const SCR={};let lastV=null;const g0=go;go=function(...a){const before=curView();SCR[before]=window.scrollY;const back=typeof NAV_POP!=='undefined'&&NAV_POP;
  const r=g0.apply(this,a);const now=curView();if(now!==before){const v=document.getElementById('v-'+now);if(v){v.classList.toggle('back',!!back)}
    const y=back?(SCR[now]||0):0;requestAnimationFrame(()=>{try{window.scrollTo({top:y,behavior:'instant'})}catch(_){window.scrollTo(0,y)}})}return r}}
/* ===== طبقة الحياة (تفاعل) ===== */
{const RMQ=matchMedia('(prefers-reduced-motion: reduce)');const fxOn=()=>!RMQ.matches&&!document.documentElement.classList.contains('fx-off');
/* وهج اللمسة */
const fx=document.createElement('div');fx.id='tapfx';fx.innerHTML='<i></i>';document.body.appendChild(fx);
const TFX='button,.pill,a.pill,label.pill,.hubt,.hubx,.lrow,.ycard,.sucard,.spcard,[data-item],[data-sheet],[data-go]';
document.addEventListener('pointerdown',e=>{if(!fxOn()||e.button>0)return;const t=e.target.closest(TFX);if(!t||t.disabled||t.closest('.tabbar')||t.matches('.tgl'))return;const r=t.getBoundingClientRect();if(r.width<24||r.height<20||r.width>innerWidth*1.2)return;
  const cs=getComputedStyle(t);fx.className='';fx.style.cssText=`left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;border-radius:${cs.borderRadius};--x:${e.clientX-r.left}px;--y:${e.clientY-r.top}px;--d:${Math.max(r.width,r.height)*2.2}px`;void fx.offsetWidth;fx.className='go';
  if(t.matches('.pill.pri,.gogo,.lgps,[data-susave]')){t.classList.remove('shine');void t.offsetWidth;t.classList.add('shine');setTimeout(()=>t.classList.remove('shine'),900)}},{passive:true});
addEventListener('scroll',()=>{if(fx.className)fx.className=''},{passive:true,capture:true});
/* مؤشّر منزلق للتبويبات (الشريط السفلي + التبويبات الفرعية) */
function slideInd(bar,btn,pad){if(!bar||!btn)return;let ind=bar.querySelector(':scope>.tabind');if(!ind){ind=document.createElement('i');ind.className='tabind';ind.setAttribute('aria-hidden','true');bar.prepend(ind);if(getComputedStyle(bar).position==='static')bar.style.position='relative'}
  const tgt=pad==='svg'?btn.querySelector(':scope>svg')||btn:btn;const br=bar.getBoundingClientRect(),r=tgt.getBoundingClientRect();if(!r.width){ind.style.opacity='0';return}
  const zx=br.width/(bar.offsetWidth||br.width)||1;const x=(r.left-br.left)/zx+bar.scrollLeft-bar.clientLeft,y=(r.top-br.top)/zx-bar.clientTop,w=r.width/zx,h=r.height/zx;
  const first=!ind._s;ind._s=1;if(first)ind.style.transition='none';ind.style.width=w+'px';ind.style.height=h+'px';ind.style.top='0';ind.style.left='0';ind.style.transform=`translate3d(${x}px,${y}px,0)`;ind.style.opacity='1';if(first){void ind.offsetWidth;ind.style.transition=''}}
window.zwSlideInd=slideInd;function syncInd(){try{if(innerWidth<1024){const tb=document.querySelector('.tabbar'),sel=tb&&tb.querySelector('button[data-tab][aria-selected=true]');if(sel){slideInd(tb,sel,'svg');document.documentElement.classList.add('has-tabind')}}
  const sb=[...document.querySelectorAll('.view.on>:is(.gpanes,.subnav,.hpanes)')].find(x=>getComputedStyle(x).display!=='none'&&x.offsetWidth);const on=sb&&sb.querySelector(':scope>button.on');if(sb&&on&&innerWidth<1024){slideInd(sb,on,'btn');document.documentElement.classList.add('has-subind')}else document.documentElement.classList.remove('has-subind')}catch(_){}}
const mo=new MutationObserver(()=>{cancelAnimationFrame(syncInd._r);syncInd._r=requestAnimationFrame(syncInd)});
mo.observe(document.body,{subtree:true,attributes:true,attributeFilter:['aria-selected','class']});
addEventListener('resize',()=>{document.querySelectorAll('.tabind').forEach(i=>i._s=0);syncInd()});setTimeout(syncInd,600);
/* الظهور مع التمرير */
const RVSEL='.view.on .glass.card,.view.on .hubt,.view.on .ycard,.view.on .fpost,.view.on .lgrp,.view.on .mgw,.view.on .spcard,.view.on .quests,.view.on .pnear,.view.on .xrow,.view.on .nc';
const io=new IntersectionObserver(es=>{let k=0;for(const en of es){if(en.isIntersecting){const el=en.target;el.style.setProperty('--rvd',String(Math.min(k++,6)));el.classList.add('rv-in');io.unobserve(el)}}},{rootMargin:'0px 0px -6% 0px',threshold:.06});
const SEEN=new WeakSet();function armRv(){if(!fxOn())return;document.documentElement.classList.add('rv-armed');document.querySelectorAll(RVSEL).forEach(el=>{if(SEEN.has(el))return;SEEN.add(el);if(el.closest('.sheet'))return;const r=el.getBoundingClientRect();if(r.top>innerHeight*.92&&r.height>0){el.classList.add('rv');io.observe(el)}})}
const mo2=new MutationObserver(()=>{clearTimeout(armRv._t);armRv._t=setTimeout(armRv,60)});mo2.observe(document.querySelector('main')||document.body,{subtree:true,childList:true});
addEventListener('scroll',()=>{clearTimeout(armRv._s);armRv._s=setTimeout(armRv,120)},{passive:true});setTimeout(armRv,700);
/* نبضة عند التعليم */
document.addEventListener('click',e=>{const c=e.target.closest('.ck,.hubt');if(c&&fxOn()){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');setTimeout(()=>c.classList.remove('pop'),520)}});}
/* ===== التمرير الأفقي بالفأرة: سحب، عجلة، وأسهم (للأجهزة بدون لمس) ===== */
{const FINE=matchMedia('(hover:hover) and (pointer:fine)');const SET=new Set();
function scan(){if(!FINE.matches)return;document.querySelectorAll('main *,.sheet *').forEach(e=>{if(SET.has(e)||e.closest('.CodeMirror,textarea'))return;const c=getComputedStyle(e);if(!/(auto|scroll)/.test(c.overflowX)||c.display==='none')return;if(e.scrollWidth<=e.clientWidth+4||e.clientWidth<80)return;if(e.matches('#sbar,#sbar *,canvas'))return;enh(e)})}
function enh(el){SET.add(el);el.classList.add('hsc');const par=el.parentElement;if(getComputedStyle(par).position==='static')par.style.position='relative';
  const mk=cls=>{const b=document.createElement('button');b.type='button';b.className='hsc-btn '+cls;b.setAttribute('aria-label',cls==='nx'?'التالي':'السابق');b.innerHTML=I('chev');b.tabIndex=-1;par.appendChild(b);return b};
  const pv=mk('pv'),nx=mk('nx');const rtl=getComputedStyle(el).direction==='rtl';
  const pos=()=>{if(!el.isConnected){pv.remove();nx.remove();SET.delete(el);return}const max=el.scrollWidth-el.clientWidth;if(max<=4||!el.offsetWidth){pv.classList.remove('on');nx.classList.remove('on');return}
    const s=Math.abs(el.scrollLeft);const top=el.offsetTop+el.offsetHeight/2,l=el.offsetLeft,r=l+el.offsetWidth;
    /* RTL: البداية يمين، "التالي" يسار */
    const startX=rtl?r-30:l-4,endX=rtl?l-4:r-30;pv.style.top=nx.style.top=top+'px';pv.style.left=startX+'px';nx.style.left=endX+'px';
    pv.classList.toggle('on',s>6);nx.classList.toggle('on',s<max-6)};
  const step=d=>{const k=el.clientWidth*.75*d*(rtl?-1:1);el.scrollBy({left:k,behavior:'smooth'})};
  pv.addEventListener('click',e=>{e.stopPropagation();step(-1)});nx.addEventListener('click',e=>{e.stopPropagation();step(1)});
  el.addEventListener('scroll',()=>requestAnimationFrame(pos),{passive:true});new ResizeObserver(()=>pos()).observe(el);pos();
  /* العجلة: عمودي يتحول لأفقي فقط إذا في مجال للتمرير بهالاتجاه */
  el.addEventListener('wheel',e=>{if(Math.abs(e.deltaX)>Math.abs(e.deltaY)||e.ctrlKey)return;const max=el.scrollWidth-el.clientWidth,s=Math.abs(el.scrollLeft),d=e.deltaY*(rtl?-1:1);
    if((d>0&&s<max-1&&!rtl)||(d<0&&s>1&&!rtl)||(rtl&&((e.deltaY>0&&s<max-1)||(e.deltaY<0&&s>1)))){e.preventDefault();el.style.scrollBehavior='auto';el.scrollLeft+=d;el.style.scrollBehavior=''}},{passive:false});
  /* السحب بالفأرة */
  let x0=0,s0=0,down=false,moved=false;
  el.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse'||e.button!==0)return;down=true;moved=false;x0=e.clientX;s0=el.scrollLeft});
  addEventListener('pointermove',e=>{if(!down)return;const dx=e.clientX-x0;if(!moved&&Math.abs(dx)>5){moved=true;el.classList.add('hsc-drag')}if(moved){el.scrollLeft=s0-dx}});
  addEventListener('pointerup',()=>{if(!down)return;down=false;if(moved){el.classList.remove('hsc-drag');const stop=ev=>{ev.stopPropagation();ev.preventDefault()};el.addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>el.removeEventListener('click',stop,{capture:true}),50)}})}
const mo=new MutationObserver(()=>{clearTimeout(scan._t);scan._t=setTimeout(scan,150)});mo.observe(document.body,{subtree:true,childList:true});
addEventListener('resize',()=>{clearTimeout(scan._r);scan._r=setTimeout(scan,200)});setTimeout(scan,800);}
