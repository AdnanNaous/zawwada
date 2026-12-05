/* ===== زوّادة تتكوّن حولك: بدون افتراضات. الجدول والسعرات والماء والتمرين من بياناتك أنت ===== */
const SETUP_DONE=()=>!!G.setupDone;
const WDN2=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
{const d0=defaults;defaults=function(d,p){const b=d0(d,p);if(G.wakeU!=null)b.wake=G.wakeU;if(Array.isArray(G.trainDays)){b.gym=G.trainDays.includes(d.getDay())?1:0}return b}}
let SU={};
function suInit(){const p=G.prof||{},J=G.job||{};SU={wake:G.wakeU??null,sleep:G.sleep??null,role:G.role||'',js:J.on?J.s:null,je:J.on?J.e:null,jd:J.on?(J.days||[0,1,2,3,4]):[0,1,2,3,4],
  sex:p.sex||'',a:p.a??'',w:p.w??'',h:p.h??'',act:p.act||'',g:p.g??'',train:Array.isArray(G.trainDays)?G.trainDays.slice():null,place:G.place||''}}
const tV=m=>m==null?'':String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
function drawSetup(B){$('#shT').textContent='خلّينا نبني يومك';const s=SU,works=['emp','both','school'].includes(s.role),studies=['stu','both','school'].includes(s.role);
  const miss=[];if(s.wake==null||s.sleep==null)miss.push('النوم');if(!s.sex||!s.w||!s.h||!s.a)miss.push('جسمك');if(s.train==null)miss.push('التمرين');
  B.innerHTML=`<p class="note" style="margin-top:0">زوّادة ما بتفترض شي عنك. جاوب على هدول، وبنبني جدولك وأكلك ومايك وتمرينك على قدّك. كل شي بيتعدل بعدين.</p>
  <section class="sust"><h4><span>1</span>نومك</h4><div class="sug2"><label>بتصحى عادةً<input type="time" id="suW" value="${tV(s.wake)}"></label><label>بتنام عادةً<input type="time" id="suS" value="${tV(s.sleep)}"></label></div></section>
  <section class="sust"><h4><span>2</span>${works?(s.role==='school'?'المدرسة':'الدوام'):'دوامك أو دراستك'}</h4>
    ${s.role?'':'<p class="note">اختر وضعك من الإعدادات (طالب، موظف…) وبنضيف دوامك هون.</p>'}
    ${works?`<div class="sug2"><label>من<input type="time" id="suJs" value="${tV(s.js)}"></label><label>إلى<input type="time" id="suJe" value="${tV(s.je)}"></label></div><div class="sudays">${WDN2.map((n,i)=>`<button type="button" data-sujd="${i}" class="${s.jd.includes(i)?'on':''}">${n}</button>`).join('')}</div>`:studies?'<p class="note">مواعيد محاضراتك وموادك تضيفها من «جلسة تركيز» و«جدولي».</p>':s.role?'<p class="note">ما عندك دوام ثابت؟ تمام، يومك بيتنظّم حول الصلاة ونومك.</p>':''}</section>
  <section class="sust"><h4><span>3</span>جسمك (للأكل والماء)</h4>
    <div class="seg suseg">${[['m','ذكر'],['f','أنثى']].map(([k,n])=>`<button type="button" data-susex="${k}" class="${s.sex===k?'on':''}">${n}</button>`).join('')}</div>
    <div class="sug3"><label>العمر<input type="number" id="suA" inputmode="numeric" min="10" max="100" value="${s.a}"></label><label>الوزن (كغ)<input type="number" id="suKg" inputmode="decimal" min="25" max="300" value="${s.w}"></label><label>الطول (سم)<input type="number" id="suH" inputmode="numeric" min="100" max="230" value="${s.h}"></label></div>
    <label class="sul">نشاطك اليومي<select id="suAct"><option value="">اختر</option>${[[1.2,'قاعد أغلب اليوم'],[1.375,'حركة خفيفة'],[1.55,'متوسط (تمرين 3–5 أيام)'],[1.725,'عالي (تمرين يومي أو شغل بدني)']].map(([v,n])=>`<option value="${v}"${+s.act===v?' selected':''}>${n}</option>`).join('')}</select></label>
    <div class="seg suseg">${[[0,'نزول وزن'],[1,'ثبات'],[2,'زيادة عضل']].map(([k,n])=>`<button type="button" data-sug="${k}" class="${s.g!==''&&+s.g===k?'on':''}">${n}</button>`).join('')}</div></section>
  <section class="sust"><h4><span>4</span>التمرين</h4>
    <div class="seg suseg"><button type="button" data-sutr="none" class="${Array.isArray(s.train)&&!s.train.length?'on':''}">ما بتمرن حالياً</button><button type="button" data-sutr="yes" class="${s.train&&s.train.length?'on':''}">بتمرن</button></div>
    ${s.train&&s.train.length?`<div class="sudays">${WDN2.map((n,i)=>`<button type="button" data-sutd="${i}" class="${s.train.includes(i)?'on':''}">${n}</button>`).join('')}</div><div class="seg suseg">${[['home','بالبيت'],['gym','بالجيم']].map(([k,n])=>`<button type="button" data-supl="${k}" class="${s.place===k?'on':''}">${n}</button>`).join('')}</div>`:''}</section>
  <button type="button" class="pill pri big" data-susave style="width:100%">${miss.length?'احفظ (ناقص: '+miss.join('، ')+')':'ابنِ يومي'}</button>`}
document.addEventListener('click',e=>{if(SH!=='setup')return;const t=e.target,s=SU;
  const d=t.closest('[data-sujd]');if(d){const i=+d.dataset.sujd;s.jd=s.jd.includes(i)?s.jd.filter(x=>x!==i):s.jd.concat(i);drawSheet();return}
  const x=t.closest('[data-susex]');if(x){s.sex=x.dataset.susex;drawSheet();return}
  const g=t.closest('[data-sug]');if(g){s.g=+g.dataset.sug;drawSheet();return}
  const tr=t.closest('[data-sutr]');if(tr){s.train=tr.dataset.sutr==='none'?[]:(s.train&&s.train.length?s.train:[0,2,4]);drawSheet();return}
  const td=t.closest('[data-sutd]');if(td){const i=+td.dataset.sutd;s.train=s.train.includes(i)?s.train.filter(y=>y!==i):s.train.concat(i).sort();drawSheet();return}
  const pl=t.closest('[data-supl]');if(pl){s.place=pl.dataset.supl;drawSheet();return}
  if(t.closest('[data-susave]')){if(s.wake!=null)G.wakeU=s.wake;if(s.sleep!=null)G.sleep=s.sleep;
    if(['emp','both','school'].includes(s.role)&&s.js!=null&&s.je!=null){G.job=Object.assign({},G.job||{},{on:true,s:s.js,e:s.je,days:s.jd.slice().sort(),c:(G.job&&G.job.c)||20})}
    G.prof=Object.assign({},G.prof,{sex:s.sex||G.prof.sex,a:s.a!==''?+s.a:G.prof.a,w:s.w!==''?+s.w:G.prof.w,h:s.h!==''?+s.h:G.prof.h,act:s.act?+s.act:G.prof.act,g:s.g!==''?+s.g:G.prof.g});
    if(s.train!=null)G.trainDays=s.train.slice();if(s.place)G.place=s.place;G.plan=true;
    G.setupDone=!!(G.wakeU!=null&&G.sleep!=null&&G.prof.w&&G.prof.h&&Array.isArray(G.trainDays));saveG();try{load();renderAll()}catch(_){}
    closeSheet();toast(G.setupDone?'جاهز. يومك صار مبني عليك':'حفظنا اللي عبّيته. كمّل الباقي وقت ما بدك')}},true);
document.addEventListener('change',e=>{if(SH!=='setup')return;const id=e.target.id,v=e.target.value,s=SU;
  if(id==='suW')s.wake=toM(v);else if(id==='suS')s.sleep=toM(v);else if(id==='suJs')s.js=toM(v);else if(id==='suJe')s.je=toM(v);
  else if(id==='suA')s.a=v;else if(id==='suKg')s.w=v;else if(id==='suH')s.h=v;else if(id==='suAct')s.act=v;else return;drawSheet()});
{const ds=drawSheet;drawSheet=function(){if(SH==='setup'){drawSetup($('#shB'));return}ds()}}
{const os=openSheet;openSheet=function(k,...a){if(k==='setup')suInit();return os(k,...a)}}
/* الرئيسية: بطاقة إعداد لحد ما يكتمل، وما نعرض أرقام مفترضة */
function setupCard(){const v=$('#v-today');if(!v)return;let c=$('#suCard');
  if(SETUP_DONE()){if(c)c.remove();return}
  if(!c){c=document.createElement('button');c.type='button';c.id='suCard';c.className='sucard';c.dataset.sheet='setup';const ref=$('#hPanes')||$('#greet');if(ref)ref.after(c);else v.prepend(c)}
  const need=[G.wakeU==null||G.sleep==null?'نومك':'',!(G.prof&&G.prof.w&&G.prof.h)?'جسمك':'',!Array.isArray(G.trainDays)?'تمرينك':''].filter(Boolean);
  c.innerHTML=`<span class="suic">${I('sparkles')}</span><span><b>زوّادة لسا ما بتعرفك</b><small>${need.length?'ناقص: '+need.join('، ')+'. دقيقة وحدة وبنبني يومك عليك.':'كمّل الإعداد'}</small></span>${I('chev')}`}
function noAssume(){const T0=targets();
  const f=document.querySelector('[data-hub=food] small');if(f&&!T0)f.textContent='حدد بياناتك';
  const w=document.querySelector('[data-hub=water] small');if(w&&!(G.prof&&G.prof.w)&&!(S.c&&S.c.waterMl))w.textContent='حدد هدفك';
  const pl=document.querySelector('#v-today #tl');const card=pl&&pl.closest('.glass.card');if(card){card.classList.toggle('su-lock',!SETUP_DONE()&&!G.wakeU)}}
{const rt=renderToday;renderToday=function(){rt();try{setupCard();noAssume()}catch(_){}}}
setTimeout(()=>{try{setupCard();noAssume()}catch(_){}},400);
