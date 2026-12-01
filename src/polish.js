/* ===== صقل: صلاحيات حقيقية، وإصلاحات من تجارب المستخدمين ===== */
/* ----- الصلاحيات: الحالة الفعلية من المتصفح، مع تجربة حيّة لكل صلاحية ----- */
{const rp=refreshPerms;refreshPerms=async function(){P_ST.cam=await pState('camera');return rp()}}
{const os=openSheet;openSheet=function(n,...a){if(n==='perms'){P_ST._t=0}return os(n,...a)}}
drawPerms=function(B){$('#shT').textContent='صلاحيات زوّادة';const s=P_ST,mb=v=>(v/1048576).toFixed(1)+' ميغابايت';
  const st=(k,txt)=>`<em class="pst ${k}">${txt}</em>`;
  const row=(ic,t,d,state,act)=>`<div class="prm2"><span class="pic">${I(ic)}</span><div><b>${t}</b><small>${d}</small>${state}</div><span class="pact">${act||''}</span></div>`;
  const nst=s.notif==='granted'?st('ok','مسموحة'):s.notif==='denied'?st('bad','محظورة من المتصفح'):s.notif==='no'?st('off','غير مدعومة هنا'):st('off','لسا ما سمحت');
  const gst=s.geo==='granted'?st('ok','مسموح'):s.geo==='denied'?st('bad','محظور من المتصفح'):st('off',G.loc&&G.loc.lat!=null?'غير مسموح · نستخدم آخر موقع حفظته':'غير مسموح · نقدّره من مدينتك');
  const cst=s.cam==='granted'?st('ok','مسموحة'):s.cam==='denied'?st('bad','محظورة'):st('off','تنطلب أول مرة تصوّر');
  const pst=s.persist===true?st('ok','مفعّل'):s.persist===null?st('off','غير مدعوم'):st('off','غير مفعّل');
  B.innerHTML=`<p class="note" style="margin-top:0">هذي الحالة الفعلية من متصفحك هلّق. كل شيء يبقى على جهازك.</p>
  <h4 class="nth">${I('shield')} صلاحيات تحتاج موافقتك</h4><div class="prms">
  ${row('bell','الإشعارات','تنبيهات الصلاة والمنبّهات والتذكيرات',nst,s.notif==='granted'?'<button type="button" class="pill sm" id="pmNT">جرّب</button>':s.notif==='default'?'<button type="button" class="pill sm pri" id="pmN">اسمح</button>':'')}
  ${row('pin','الموقع','لأوقات صلاة دقيقة حسب مكانك: '+esc(locName()),gst,'<button type="button" class="pill sm'+(s.geo==='granted'?'':' pri')+'" id="oGeo">'+(s.geo==='granted'?'حدّث':'اسمح')+'</button>')}
  ${row('camera','الكاميرا','لتصوير وجباتك وتحليلها',cst,'')}
  ${row('save','الحفظ الدائم','يمنع المتصفح يمسح بياناتك لما تمتلئ الذاكرة'+(s.used!=null?' · مستخدم '+mb(s.used):''),pst,s.persist===false?'<button type="button" class="pill sm pri" id="pmS">فعّل</button>':'')}
  ${CANDIR?row('folder','مجلد الحفظ بالكمبيوتر','نسخة تلقائية يومياً بالمجلد اللي تختاره',G.dirName?st('ok',esc(G.dirName)):st('off','ما اخترت مجلد'),'<button type="button" class="pill sm" id="pickDir">'+(G.dirName?'غيّر':'اختر')+'</button>'):''}
  </div>
  <h4 class="nth">${I('settings')} ميزات الجهاز</h4><div class="prms">
  ${'wakeLock' in navigator?row('sun','إبقاء الشاشة مضاءة','ما تنطفي الشاشة أثناء التمرين المباشر',st(UI().wake!==false?'ok':'off',UI().wake!==false?'شغّالة':'مطفية'),`<button type="button" class="pill sm tgl${UI().wake!==false?' pri':''}" id="pmW2" aria-pressed="${UI().wake!==false}">${UI().wake!==false?'شغّالة':'مطفية'}</button>`):row('sun','إبقاء الشاشة مضاءة','',st('off','غير مدعومة بهذا المتصفح'),'')}
  ${navigator.setAppBadge?row('badge','عدّاد على الأيقونة','عدد الصلوات الباقية على أيقونة زوّادة',st(UI().badge?'ok':'off',UI().badge?'شغّال':'مطفي'),`<button type="button" class="pill sm tgl${UI().badge?' pri':''}" id="pmB2" aria-pressed="${!!UI().badge}">${UI().badge?'شغّال':'مطفي'}</button>`):row('badge','عدّاد على الأيقونة','',st('off','يشتغل بعد تثبيت زوّادة كتطبيق'),'')}
  ${row('vib','الاهتزاز','اهتزاز خفيف مع المؤقت والتنبيهات','vibrate' in navigator?st('ok','مدعوم'):st('off','غير مدعوم (مثل الآيفون)'),'vibrate' in navigator?'<button type="button" class="pill sm" id="pmV">جرّب</button>':'')}
  </div>
  ${s.notif==='denied'||s.geo==='denied'?'<p class="note pwarn">'+I('help')+' المحظور ما بينفتح من هون: افتح إعدادات المتصفح ← إعدادات المواقع ← زوّادة، وغيّره لـ«سماح»، وارجع.</p>':''}`};
document.addEventListener('click',async e=>{if(SH!=='perms')return;const id=(e.target.closest('button[id]')||{}).id;
  if(id==='pmNT'){try{sysNotify('تجربة إشعار من زوّادة ✓')}catch(_){}toast('أرسلنا إشعار تجربة')}
  if(id==='pmV'){try{navigator.vibrate([120,60,120])}catch(_){}}
  if(id==='pmW2'){UI().wake=UI().wake===false;saveG();drawSheet()}
  if(id==='pmB2'){UI().badge=!UI().badge;saveG();try{UI().badge?badgeTick():navigator.clearAppBadge&&navigator.clearAppBadge()}catch(_){}drawSheet()}},true);
/* ----- الرياضة ----- */
function spReps(id){let r='';try{const st=spToday();const x=st&&!st.rest&&st.day.ex.find(e=>e[0]===id);if(x)r=String(x[2])}catch(_){}
  const e=EXDB[id]||{},core=e.m==='core',sec=/ث|ثانية|sec/.test(r),n=sec?null:+((r.match(/\d+/)||[])[0])||null;
  const rest=sec||core?45:n==null?75:n<=5?180:n<=8?120:n<=12?90:60;return{n,rest}}
function spFinVis(){const b=$('#spFin');if(!b)return;const ss=SS(),any=Object.values(ss.ex||{}).some(a=>(a||[]).some(x=>x&&x.d))||(ss.free||[]).length>0;b.hidden=!any}
{const dt=drawToday;drawToday=function(){dt();spFinVis()}}
setTimeout(spFinVis,0);
/* ----- التغذية: أهداف أدق وأأمن ----- */
targets=function(){const p=G.prof;if(!p.w||!p.h)return null;const f=p.sex==='f',bmr=10*p.w+6.25*p.h-5*(p.a||23)+(f?-161:5),tdee=bmr*p.act,adj=[-450,0,250][p.g]??0;
  const floor=Math.max(f?1200:1500,Math.round(bmr/10)*10);let kcal=Math.round((tdee+adj)/10)*10;const low=kcal<floor;if(low)kcal=floor;
  const bmi=p.w/((p.h/100)**2),ideal=25*(p.h/100)**2,ref=bmi>30?ideal+0.4*(p.w-ideal):p.w;
  const prot=Math.round(ref*1.6),fat=Math.max(Math.round(ref*0.8),Math.round(kcal*0.22/9));
  const water=p.wt?+p.wt:Math.round(p.w*35/250)*250;
  return{kcal,tdee:Math.round(tdee),prot,fat,carb:Math.max(50,Math.round((kcal-prot*4-fat*9)/4)),water,bmi,floor:low,ref:Math.round(ref)}};
function profExtra(){const b=$('#fProf');if(!b||b.querySelector('.psex'))return;const p=G.prof,T0=targets();
  b.insertAdjacentHTML('afterbegin',`<div class="row psex"><label>الجنس</label><div class="seg">${[['m','ذكر'],['f','أنثى']].map(([k,n])=>`<button type="button" data-psex="${k}" class="${(p.sex||'m')===k?'on':''}">${n}</button>`).join('')}</div></div>`);
  b.insertAdjacentHTML('beforeend',`<div class="row"><label for="pwt">هدف الماء (مل)</label><input id="pwt" type="number" inputmode="numeric" min="500" max="6000" placeholder="تلقائي ${T0?T0.water:''}" value="${p.wt??''}" style="width:120px"></div>
  <p class="note pformula">المعادلة: Mifflin-St Jeor${T0?` · الحرق اليومي ${T0.tdee} سعرة`:''}${T0&&T0.floor?` · <b>رفعنا هدفك للحد الآمن (${T0.kcal})</b>، لا تنزل تحته بدون إشراف طبي`:''}${T0&&T0.ref!==G.prof.w?` · البروتين محسوب على وزن معدّل ${T0.ref} كغ`:''}. واستشر طبيبك إذا عندك مرض بالكلى أو القلب.</p>`)}
{const rf=renderFood;renderFood=function(){rf();profExtra()}}
document.addEventListener('click',e=>{const x=e.target.closest('[data-psex]');if(!x)return;G.prof.sex=x.dataset.psex;saveG();renderFood();try{renderToday()}catch(_){}});
document.addEventListener('change',e=>{if(e.target.id==='pwt'){const v=+e.target.value;G.prof.wt=v>=500&&v<=6000?v:null;saveG();renderFood();try{renderToday()}catch(_){}}});
/* ----- التنقّل والنوافذ ----- */
{const d=drawSheet;drawSheet=function(){const sh=$('#sheet');if(sh&&SH!=='settings'){sh.classList.remove('is-set');const bk=sh.querySelector('.sgbk');if(bk)bk.remove()}d()}}
/* نافذة اليوم: Esc وزر الرجوع يسكّروها */
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&dayPop.classList.contains('on')){closeDayPop();e.stopPropagation()}},true);
new MutationObserver(()=>{if(dayPop.classList.contains('on')&&!(window.history.state&&window.history.state.dp)){try{window.history.pushState({zw:1,dp:1,v:curView()},'')}catch(_){}}}).observe(dayPop,{attributes:true,attributeFilter:['class']});
addEventListener('popstate',()=>{if(dayPop.classList.contains('on'))closeDayPop()});
/* ضغطة على «زوّادة» وأنت بالرئيسية على يوم قديم: ترجع لليوم */
{const hb=document.querySelector('.tabbar>button[data-tab=today]');if(hb)hb.addEventListener('click',()=>{if(curView()==='today'&&VK!==todayKey()){setTimeout(()=>{if(curView()==='today'&&!(document.querySelector('#cmdk.on'))){VK=todayKey();load();renderAll();toast('رجعنا لليوم')}},360)}})}
/* مفاتيح للكمبيوتر: [ و ] لليوم السابق/التالي، W للماء */
document.addEventListener('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test((e.target||{}).tagName||'')||SH)return;
  if(e.code==='BracketLeft'||e.code==='BracketRight'){const b=$(e.code==='BracketLeft'?'#prev':'#next');if(b){b.click();e.preventDefault()}}
  else if(e.code==='KeyW'){openSheet('water');e.preventDefault()}});
/* ----- الكمبيوتر: ودجت حالة مثل أنظمة التشغيل أسفل القائمة ----- */
function sbStatus(){const a=$('#sbar');if(!a||!DESKQ.matches)return;let w=a.querySelector('.sbst');if(!w){w=document.createElement('div');w.className='sbst';w.setAttribute('role','status');const f=a.querySelector('.sbfoot');if(f)f.before(w);else a.appendChild(w)}
  const k=ksa(),t=String(k.h%12||12)+':'+String(k.mi).padStart(2,'0'),ap=k.h<12?'ص':'م',hd=(($('#hdate')||{}).textContent||'').split(' · ');let np='';try{np=nextPrayerLine()}catch(_){}
  w.innerHTML=`<b class="sbclk">${t}<small>${ap}</small></b><span class="sbdt">${esc(hd[1]||hd[0]||'')}</span>${np?`<span class="sbnp">${I('mosque')}${esc(np)}</span>`:''}`}
{const r=renderSb;renderSb=function(){r();sbStatus()}}
setInterval(sbStatus,20000);setTimeout(sbStatus,500);
/* ----- أذكار الصباح والمساء: كل وقت بنصه الصحيح ----- */
{const HR=/[\u064B-\u0652\u0670\u0640]/g,pl=t=>t.replace(HR,''),dz=w=>new RegExp([...w].map(c=>c===' '?'\\s+':c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'[\\u064B-\\u0652\\u0670\\u0640]*').join(''),'g');
  const SUB=[['أصبحنا','أَمْسَيْنَا'],['وأصبح الملك','وَأَمْسَى الْمُلْكُ'],['أصبحت','أَمْسَيْتُ'],['ما أصبح بي','مَا أَمْسَى بِي'],['هذا اليوم','هَذِهِ اللَّيْلَةِ'],['ما بعده','مَا بَعْدَهَا'],['ما فيه','مَا فِيهَا']];
  const base=HC(27);if(base){const L=base[2],M=[],E=[];
    for(const d of L){const t=String(d[0]),p=pl(t),onlyM=/إذا أصبح\)/.test(p)&&!/أمسى/.test(p),onlyE=/إذا أمسى\)/.test(p)&&!/أصبح/.test(p);
      const segs=[...t.matchAll(/\[[^\]]*\]/g)],eSeg=segs.find(m=>/أمسى/.test(pl(m[0]))),core=t.replace(/\[[^\]]*\]/g,'').trim();
      if(!onlyE)M.push([core,d[1]]);
      if(onlyM)continue;
      if(onlyE){E.push([core,d[1]]);continue}
      let ev=core;if(eSeg){const inner=eSeg[0].slice(1,-1),c=inner.indexOf(':'),txt=(c>=0?inner.slice(c+1):inner).trim();if(txt&&!/(\.\.\.|…)\s*$/.test(txt)&&pl(txt).length>20){ev='(('+txt.replace(/^\(+|\)+\.?$/g,'').trim()+'))'+(core.match(/\)\)\s*(\(.*\))\s*$/)||['',''])[1]}}
      if(ev===core){for(const[a,b]of SUB)ev=ev.replace(dz(a),b)}
      E.push([ev,d[1]])}
    HISN.push([9027,'أذكار الصباح',M],[9028,'أذكار المساء',E]);ADHKAR.morning.c=9027;ADHKAR.evening.c=9028;ADHKAR.evening.w='من بعد العصر حتى المغرب'}}
