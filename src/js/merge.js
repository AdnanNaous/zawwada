/* ===== «الدين» و«العبادة» صاروا قسم واحد =====
   زر القمر بالشريط بيفتح «الدين»، وأول شي فيه «عبادات اليوم» (الأذكار والورد والختمة ورمضان) بخانات متساوية تحت العنوان مباشرة، وبعدها الصلاة والحديث والخدمات.
   «الحياة» بقي منها «نظّم يومك» (الدفتر والتركيز والمنبّهات والعمل)، وأدواتها بالرئيسية («أقسامك») وبـ«المزيد». */
TABOF.life='today';TABOF.notes='more';delete SUBN.life;LIFEP='plan';
SBALL.life=['الدين','moon',()=>go('din')];delete SBALL.din;
{const i=SB_ORDER.indexOf('din');if(i>=0)SB_ORDER.splice(i,1)}
{const i=CKQUICK.indexOf('din');if(i>=0)CKQUICK.splice(i,1)}
{const k=KEYS.find(x=>x[0]==='Alt+3');if(k){k[1]='الدين';k[2]=()=>go('din')}}
function dinToday(){const A=k=>{try{return adhkarDone(S,k)}catch(_){return false}},nm=nowM(),pg=(S.c&&S.c.pages)||0,goal=(G.ppp||2)*5;
  let P=null;try{P=prayers(new Date())}catch(_){}
  /* الأذكار اللي وقتها هلق بتطلع أول */
  const morn=P?nm<P.asr:true;
  const L=[[morn?'morning':'evening',morn?'sun':'moon',morn?'أذكار الصباح':'أذكار المساء',morn?'من الفجر حتى الشروق':'من العصر حتى المغرب'],
    [morn?'evening':'morning',morn?'moon':'sun',morn?'أذكار المساء':'أذكار الصباح',morn?'من العصر حتى المغرب':'من الفجر حتى الشروق'],
    ['after','spark','بعد الصلاة','بعد كل فريضة',1],['sleep','moon','أذكار النوم','قبل أن تنام']];
  let h=L.map(([k,ic,t,s,na])=>{const d=!na&&A(k);return`<button type="button" class="dwor${d?' ok':''}" data-open="${k}"><span class="dwi">${svgI(ic)}</span><span class="dwt"><b>${t}</b><small>${d?'تمّت ✓':s}</small></span></button>`}).join('');
  h+=`<button type="button" class="dwor${pg>=goal?' ok':''}" data-open="wird"><span class="dwi">${svgI('book')}</span><span class="dwt"><b>وردي اليوم</b><small>${pg>=goal?'تمّ ✓':pg+' من '+goal+' صفحات'}</small></span></button>`;
  try{const o=kInfo();h+=`<button type="button" class="dwor" data-sheet="khatma"><span class="dwi">${svgI('medal')}</span><span class="dwt"><b>ختمتي</b><small>${o.plan?'ورد اليوم '+o.target+' صفحة':Math.round(o.pct*100)+'% من الختمة'}</small></span></button>`}catch(_){}
  try{const r=ramInfo();if(r.on||r.until<=40)h+=`<button type="button" class="dwor" data-sheet="ramadan"><span class="dwi">${svgI('moon')}</span><span class="dwt"><b>رمضان</b><small>${r.on?'اليوم '+r.day+' من رمضان':'بعد '+r.until+' يوماً'}</small></span></button>`}catch(_){}
  return`<section class="dwork" aria-label="عبادات اليوم"><h3 class="dwh">عبادات اليوم</h3><div class="dwg">${h}</div></section>`}
{const rd=renderDin;renderDin=function(...a){const r=rd.apply(this,a);try{if(!DSUB){const v=$('#v-din'),c=v&&v.querySelector('.dhead');if(c&&!v.querySelector('.dwork'))c.insertAdjacentHTML('afterend',dinToday())}}catch(e){console.error(e)}return r}}
/* ترجع من الأذكار أو الورد؟ منحدّث علامات «تمّت» */
{const cs=closeSheet;closeSheet=function(...a){const r=cs.apply(this,a);try{if(curView()==='din'&&!DSUB){const w=document.querySelector('#v-din .dwork');if(w)w.outerHTML=dinToday()}}catch(_){}return r}}
try{const a=document.getElementById('sbar');if(a)a.dataset.sig='';renderSb()}catch(_){}
