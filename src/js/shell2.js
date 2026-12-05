/* ===== الغلاف 2: بلا شريط علوي. الجوال: زر الرئيسية هو الشعار (ضغطتان = بحث، ضغطة مطوّلة = اختيار اليوم).
   الكمبيوتر: شريط جانبي كنظام تشغيل، فيه الشعار واليوم، ويخصّصه المستخدم أو يصغّره أو يخفيه. ===== */
const DESKQ=matchMedia('(min-width:1024px)');
/* زر الرئيسية = شعار زوّادة */
{const hb=document.querySelector('.tabbar>button[data-tab=today]');if(hb&&!hb.querySelector('.hlogo')){hb.insertAdjacentHTML('beforeend','<b class="hlogo" aria-hidden="true">زوّادة</b>');hb.setAttribute('aria-label','الرئيسية · اضغط مرتين للبحث، واضغط مطوّلاً لاختيار اليوم')}}
/* شريط اليوم: نافذة صغيرة فوق زر الرئيسية (جوال) أو داخل الشريط الجانبي (كمبيوتر) */
const DAYNAV=document.querySelector('.top .daynav');
const dayPop=document.createElement('div');dayPop.className='daypop';dayPop.id='dayPop';dayPop.setAttribute('role','dialog');dayPop.setAttribute('aria-label','اختر اليوم');
dayPop.innerHTML='<div class="dpin"></div><button type="button" class="dpx" data-dpt>اليوم</button>';document.body.appendChild(dayPop);
function placeDayNav(){if(!DAYNAV)return;const tgt=DESKQ.matches?$('#sbDay'):dayPop.querySelector('.dpin');if(tgt&&DAYNAV.parentElement!==tgt)tgt.appendChild(DAYNAV)}
const closeDayPop=()=>dayPop.classList.remove('on');
document.addEventListener('click',e=>{if(e.target.closest('[data-dpt]')){try{VK=todayKey();load();renderAll()}catch(_){}closeDayPop();return}if(dayPop.classList.contains('on')&&!e.target.closest('#dayPop,.tabbar>button[data-tab=today]'))closeDayPop()});
/* مؤشّر على زر الرئيسية لما تكون على يوم غير اليوم */
function dayMark(){const hb=document.querySelector('.tabbar>button[data-tab=today]');if(!hb)return;const off=typeof VK!=='undefined'&&VK!==todayKey();hb.classList.toggle('offday',off);let t=hb.querySelector('.hday');if(off){if(!t){t=document.createElement('i');t.className='hday';hb.appendChild(t)}t.textContent=dname(fromKey(VK),{day:'numeric',month:'short'})}else if(t)t.remove()}
setInterval(dayMark,1500);
/* ضغطتان = بحث، ضغطة مطوّلة = اليوم */
{const hb=document.querySelector('.tabbar>button[data-tab=today]');if(hb){let last=0,lpT=0,lp=false;
  hb.addEventListener('pointerdown',()=>{lp=false;clearTimeout(lpT);lpT=setTimeout(()=>{lp=true;placeDayNav();dayPop.classList.add('on');try{navigator.vibrate&&navigator.vibrate(20)}catch(_){}},480)});
  ['pointerup','pointerleave','pointercancel'].forEach(ev=>hb.addEventListener(ev,()=>clearTimeout(lpT)));
  hb.addEventListener('click',e=>{if(lp){e.preventDefault();e.stopImmediatePropagation();lp=false;return}const n=Date.now();if(n-last<320){e.preventDefault();e.stopImmediatePropagation();last=0;try{cmdOpen()}catch(_){}return}last=n},true);
  hb.addEventListener('contextmenu',e=>e.preventDefault())}}

/* ===== الشريط الجانبي للكمبيوتر ===== */
const SBALL={today:['الرئيسية','home',()=>go('today')],health:['الصحة','activity',()=>go('health')],life:['الحياة','moon',()=>go('life')],stats:['الإنجازات','trophy',()=>go('stats')],more:['المزيد','more',()=>go('more')],
  fatla:['فتلة','sparkles',()=>go('fatla')],mushaf:['المصحف','quran',()=>go('mushaf')],hisn:['حصن المسلم','beads',()=>go('hisn')],notes:['ملاحظاتي','note',()=>go('notes')],wiki:['الموسوعة','book',()=>go('wiki')],guide:['الدليل','compass',()=>go('guide')],links:['روابط مهمة','link',()=>go('links')],
  search:['البحث','search',()=>{try{cmdOpen()}catch(_){}}],settings:['الإعدادات','settings',()=>openSheet('settings')],notif:['الإشعارات','bell',()=>openSheet('notif')],apps:['حمّل التطبيق','download',()=>openSheet('apps')]};
const SBDEF=[['today',1],['health',1],['life',1],['stats',1],['fatla',1],['mushaf',1],['more',1],['hisn',0],['notes',0],['wiki',0],['guide',0],['links',0],['search',1],['notif',0],['apps',0],['settings',1]];
function SBC(){const u=UI();let c=u.sbi;if(!Array.isArray(c))c=SBDEF.map(x=>x.slice());for(const[k]of SBDEF)if(!c.some(x=>x[0]===k))c.push([k,0]);c=c.filter(x=>SBALL[x[0]]);u.sbi=c;if(!['full','mini','hidden'].includes(u.sbm))u.sbm='full';return u}
/* تصغير القائمة: الصفحة بتنقل بتحويل واحد على المركّب (FLIP) بدل ما يتحرّك هامشها ويعيد تخطيط الصفحة كل إطار */
function applySbMode(){const u=SBC(),r=document.documentElement,was=r.classList.contains('sb-mini')?'mini':r.classList.contains('sb-hidden')?'hidden':'full';
  const m=document.querySelector('main.wrap'),anim=applySbMode._ok&&m&&innerWidth>=1024&&was!==u.sbm&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  const x0=anim?m.getBoundingClientRect().left:0;
  r.classList.toggle('sb-mini',u.sbm==='mini');r.classList.toggle('sb-hidden',u.sbm==='hidden');applySbMode._ok=1;
  if(anim){const dx=x0-m.getBoundingClientRect().left;if(Math.abs(dx)>1)try{if(applySbMode._a)applySbMode._a.cancel();applySbMode._a=m.animate([{transform:`translateX(${dx}px)`},{transform:'none'}],{duration:320,easing:'cubic-bezier(.2,.8,.2,1)'})}catch(_){}}}
function renderSb(){let a=$('#sbar');if(!a){a=document.createElement('aside');a.id='sbar';a.setAttribute('aria-label','القائمة');document.body.appendChild(a);
    const op=document.createElement('button');op.type='button';op.id='sbOpen';op.setAttribute('aria-label','أظهر القائمة');op.innerHTML=I('list');document.body.appendChild(op)}
  const u=SBC(),cur=((document.querySelector('.view.on')||{}).id||'v-today').slice(2),tab=TABOF[cur]||cur;
  const items=u.sbi.filter(x=>x[1]).map(([k])=>{const[n,ic]=SBALL[k],on=k===cur||(!u.sbi.some(x=>x[1]&&x[0]===cur)&&(k===tab||(k==='health'&&(cur==='gym'||cur==='food'))));return`<button type="button" class="sbi${on?' on':''}" data-sbk="${k}" title="${n}">${I(ic)}<span>${n}</span></button>`});
  a.innerHTML=`<div class="sbtop"><span class="zlogo sbl" role="img" aria-label="زوّادة"><b>زوّادة</b></span><button type="button" class="sbm" data-sbmode aria-label="صغّر أو كبّر القائمة" title="صغّر القائمة">${I('chev')}</button></div>
  <div id="sbDay" class="sbday"></div><nav class="sbnav">${items.join('')}</nav>
  <div class="sbfoot"><button type="button" class="sbi" data-sheet="sbcfg" title="خصّص القائمة">${I('pencil')}<span>خصّص القائمة</span></button><button type="button" class="sbi" data-sbhide title="أخفِ القائمة">${I('phoneoff')}<span>أخفِ القائمة</span></button></div>`;
  placeDayNav()}
document.addEventListener('click',e=>{const t=e.target;
  const k=t.closest('#sbar [data-sbk]');if(k){SBALL[k.dataset.sbk][2]();setTimeout(renderSb,60);return}
  if(t.closest('[data-sbmode]')){const u=SBC();u.sbm=u.sbm==='mini'?'full':'mini';saveG();applySbMode();return}
  if(t.closest('[data-sbhide]')){SBC().sbm='hidden';saveG();applySbMode();toast('أظهرها من الزر الصغير في الزاوية');return}
  if(t.closest('#sbOpen')){SBC().sbm='full';saveG();applySbMode();return}});
/* تخصيص القائمة */
function drawSbCfg(B){$('#shT').textContent='خصّص القائمة الجانبية';const u=SBC();
  B.innerHTML=`<p class="note">اختر ما يظهر في القائمة ورتّبه كما تحب. التغيير فوري.</p><div class="seg sbmodes">${[['full','كاملة'],['mini','أيقونات فقط'],['hidden','مخفية']].map(([m,n])=>`<button type="button" data-sbm="${m}" class="${u.sbm===m?'on':''}">${n}</button>`).join('')}</div>
  <ol class="sbcfg">${u.sbi.map(([k,v],i)=>`<li class="${v?'':'off'}"><span class="sbci">${I(SBALL[k][1])}</span><b>${SBALL[k][0]}</b><button type="button" data-sbu="${i}" aria-label="لفوق" ${i?'':'disabled'}>${I('arrowup')}</button><button type="button" class="sbdn" data-sbd="${i}" aria-label="لتحت" ${i<u.sbi.length-1?'':'disabled'}>${I('arrowup')}</button><button type="button" class="pill sm tgl${v?' pri':''}" data-sbt="${i}" aria-pressed="${!!v}">${v?'ظاهر':'مخفي'}</button></li>`).join('')}</ol>
  <button type="button" class="pill" data-sbreset>ارجع للترتيب الأصلي</button>`}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest('#shB')||SH!=='sbcfg')return;const u=SBC();
  const m=t.closest('[data-sbm]');if(m){u.sbm=m.dataset.sbm;saveG();applySbMode();drawSheet();return}
  const up=t.closest('[data-sbu]'),dn=t.closest('[data-sbd]'),tg=t.closest('[data-sbt]');
  if(up){const i=+up.dataset.sbu;[u.sbi[i-1],u.sbi[i]]=[u.sbi[i],u.sbi[i-1]]}else if(dn){const i=+dn.dataset.sbd;[u.sbi[i+1],u.sbi[i]]=[u.sbi[i],u.sbi[i+1]]}else if(tg){const i=+tg.dataset.sbt;u.sbi[i][1]=u.sbi[i][1]?0:1}else if(t.closest('[data-sbreset]')){u.sbi=SBDEF.map(x=>x.slice());u.sbm='full'}else return;
  saveG();applySbMode();renderSb();drawSheet()},true);
{const ds=drawSheet;drawSheet=function(){if(SH==='sbcfg'){drawSbCfg($('#shB'));return}ds()}}
{const g0=go;go=function(v){g0(v);if(DESKQ.matches)renderSb()}}
DESKQ.addEventListener('change',()=>{renderSb();placeDayNav()});
applySbMode();renderSb();placeDayNav();
