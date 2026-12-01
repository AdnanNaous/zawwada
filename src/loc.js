/* ===== الموقع وأوقات الصلاة: دقة رسمية، اختيار يدوي قوي، وتعديل يدوي لكل صلاة ===== */
/* دقائق احتياط تضيفها الجهات الرسمية (مطابقة لتقاويمها المنشورة) */
const MOFF={uae:{dhuhr:3,asr:1,maghrib:3},tur:{dhuhr:5,asr:4,maghrib:7},mar:{dhuhr:5,asr:1,maghrib:5},jor:{maghrib:5}};
const PADJ_K=['fajr','sunrise','dhuhr','asr','maghrib','isha'],PADJ_N={fajr:'الفجر',sunrise:'الشروق',dhuhr:'الظهر',asr:'العصر',maghrib:'المغرب',isha:'العشاء'};
{const p0=prayers;prayers=function(d){const o=p0(d),mo=MOFF[method()]||{},ua=(typeof G!=='undefined'&&G.padj)||{};for(const k of PADJ_K)o[k]+=(mo[k]||0)+(+ua[k]||0);return o}}
const locApprox=()=>!(G.loc&&G.loc.lat!=null)&&!(G.city&&CITIES[G.city]);
const locSrc=()=>G.loc&&G.loc.lat!=null?(G.loc.man?'إحداثيات أدخلتها':'موقع الجهاز (GPS)'):G.city&&CITIES[G.city]?'مدينة اخترتها':'تقدير من توقيت جهازك';
let LQ='';
function cityList(q){const n=s=>String(s||'').toLowerCase().replace(/[ً-ٰٟ]/g,'').replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي'),qq=n(q).trim();
  const all=Object.entries(CITIES);if(!qq){const cc=CC;return all.filter(([,c])=>c[4]===cc).slice(0,24)}
  return all.map(([k,c])=>{const a=n(c[0]),e=n(c[5]),ct=n((CTRY[c[4]]||[])[0]);const sc=a.startsWith(qq)||e.startsWith(qq)?3:a.includes(qq)||e.includes(qq)?2:ct.includes(qq)?1:0;return[k,c,sc]}).filter(x=>x[2]).sort((a,b)=>b[2]-a[2]).slice(0,40)}
function drawLoc(B){$('#shT').textContent='موقعك وأوقات الصلاة';const P0=prayers(new Date()),m=METHODS[method()],ap=locApprox(),ua=G.padj||{};
  B.innerHTML=`<div class="lchead${ap?' warn':''}"><span class="lpin">${I('pin')}</span><div><b>${esc(locName())}</b><small>${locSrc()} · ${LAT.toFixed(3)}°، ${LNG.toFixed(3)}° · ${esc(TZN||'')}</small>${ap?'<em>هذا تقدير فقط. حدد مدينتك أو موقعك لتكون الأوقات دقيقة.</em>':''}</div></div>
  <div class="lctimes">${['fajr','sunrise','dhuhr','asr','maghrib','isha'].map(k=>`<span><small>${PADJ_N[k]}</small><b>${fmt(P0[k])}</b></span>`).join('')}</div>
  <button type="button" class="pill pri big lgps" data-lgps>${I('pin')} حدد موقعي بدقة (GPS)</button>
  <h4 class="nth">${I('search')} أو اختر مدينتك</h4>
  <input class="in" id="lcQ" type="search" placeholder="اكتب اسم مدينتك أو دولتك… (عربي أو English)" value="${esc(LQ)}" autocomplete="off">
  <div class="lclist">${cityList(LQ).map(([k,c])=>`<button type="button" data-lcity="${k}" class="${G.city===k&&!(G.loc&&G.loc.lat!=null)?'on':''}"><b>${esc(c[0])}</b><small>${esc((CTRY[c[4]]||[])[0]||'')} · ${esc(c[5]||'')}</small></button>`).join('')||'<p class="note">ما لقينا مدينة بهالاسم. جرّب اسم أقرب مدينة كبيرة، أو أدخل الإحداثيات تحت.</p>'}</div>
  <details class="lcman"><summary>أدخل الإحداثيات يدوياً</summary><div class="lcxy"><label>خط العرض<input id="lcLat" type="number" step="0.0001" inputmode="decimal" value="${G.loc&&G.loc.man?G.loc.lat:''}" placeholder="21.4225"></label><label>خط الطول<input id="lcLng" type="number" step="0.0001" inputmode="decimal" value="${G.loc&&G.loc.man?G.loc.lng:''}" placeholder="39.8262"></label></div><button type="button" class="pill" data-lcxy>استخدم هالإحداثيات</button></details>
  <h4 class="nth">${I('settings')} طريقة الحساب</h4>
  <div class="row"><label for="lcM">الطريقة</label><select id="lcM"><option value="">تلقائي حسب الدولة (${esc((METHODS[(CTRY[CC]||[])[2]]||m).n)})</option>${Object.entries(METHODS).map(([k,v])=>`<option value="${k}"${G.method===k?' selected':''}>${esc(v.n)}</option>`).join('')}</select></div>
  <div class="row"><label>العصر</label><div class="seg"><button type="button" data-lasr="1" class="${G.asr!==2?'on':''}">الجمهور</button><button type="button" data-lasr="2" class="${G.asr===2?'on':''}">الحنفي</button></div></div>
  <h4 class="nth">${I('clock')} طابق مسجدك (تعديل بالدقائق)</h4>
  <div class="ladj">${PADJ_K.map(k=>`<div><span>${PADJ_N[k]}</span><button type="button" data-ladj="${k}" data-d="-1" aria-label="ناقص دقيقة">−</button><b>${(+ua[k]||0)>0?'+':''}${+ua[k]||0}</b><button type="button" data-ladj="${k}" data-d="1" aria-label="زائد دقيقة">+</button></div>`).join('')}</div>
  ${Object.values(ua).some(v=>+v)?'<button type="button" class="pill sm" data-ladj0>صفّر التعديلات</button>':''}
  <p class="note">الحساب فلكي حسب ${esc(m.n)}، ومطابق لتقاويم الجهات الرسمية. إذا مسجدك يأذّن بفرق دقائق، عدّلها هون وبتنطبق على كل الأيام والتنبيهات.</p>`}
function locChanged(){applyLoc();saveG();try{load();renderAll()}catch(_){}try{natSchedule&&natSchedule()}catch(_){}drawSheet()}
document.addEventListener('click',e=>{const t=e.target;
  if(t.closest('#v-today .ploc,[data-locsheet]')){e.preventDefault();e.stopPropagation();openSheet('loc');return}
  if(SH!=='loc'||!t.closest('#shB'))return;
  const c=t.closest('[data-lcity]');if(c){G.city=c.dataset.lcity;G.loc=null;LQ='';locChanged();toast('تم: '+CITIES[G.city][0]);return}
  if(t.closest('[data-lgps]')){geoLocate();setTimeout(()=>{if(SH==='loc')drawSheet()},3500);return}
  if(t.closest('[data-lcxy]')){const la=+$('#lcLat').value,ln=+$('#lcLng').value;if(!(la>=-90&&la<=90&&ln>=-180&&ln<=180)||(!la&&!ln)){toast('اكتب إحداثيات صحيحة');return}
    G.loc={lat:+la.toFixed(4),lng:+ln.toFixed(4),tz:-new Date().getTimezoneOffset()/60,tzn:devTZ(),man:1};G.city='';locChanged();toast('تم اعتماد الإحداثيات');return}
  const a=t.closest('[data-lasr]');if(a){G.asr=+a.dataset.lasr;locChanged();return}
  const j=t.closest('[data-ladj]');if(j){const k=j.dataset.ladj;G.padj=G.padj||{};G.padj[k]=Math.max(-30,Math.min(30,(+G.padj[k]||0)+(+j.dataset.d)));locChanged();return}
  if(t.closest('[data-ladj0]')){G.padj={};locChanged()}},true);
document.addEventListener('input',e=>{if(e.target.id==='lcQ'){LQ=e.target.value;clearTimeout(drawLoc._t);drawLoc._t=setTimeout(()=>{const c=e.target.selectionStart;drawSheet();const n=$('#lcQ');if(n){n.focus();try{n.setSelectionRange(c,c)}catch(_){}}},180)}});
document.addEventListener('change',e=>{if(e.target.id==='lcM'){G.method=e.target.value||'';locChanged()}});
{const ds=drawSheet;drawSheet=function(){if(SH==='loc'){drawLoc($('#shB'));return}ds()}}
/* لما يكون الموقع تقديري: تنبيه واضح على بطاقة الصلاة بدل ما نفترض */
function locNudge(){const h=document.querySelector('#v-today .glass.hero');if(!h)return;let n=h.querySelector('.lnudge');
  if(locApprox()){if(!n){n=document.createElement('button');n.type='button';n.className='lnudge';n.dataset.locsheet='1';h.appendChild(n)}n.innerHTML=I('pin')+'<span>الأوقات تقديرية. حدد مدينتك</span>'}else if(n)n.remove()}
{const rt=renderToday;renderToday=function(){rt();try{locNudge()}catch(_){}}}
setTimeout(locNudge,600);
try{if(typeof D!=='undefined'&&D)P=prayers(D)}catch(_){}
