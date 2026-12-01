/* ===== زوّادة على مقاس صاحبها: طالب، موظف، عمل حر، يبحث عن عمل، بيت، متقاعد، أو بس بدّه يحسّن حياته ===== */
ROLES.length=0;ROLES.push(['stu','طالب جامعة'],['school','طالب مدرسة'],['emp','موظف'],['both','طالب وموظف'],['free','عمل حر / مشروع'],['seek','أبحث عن عمل'],['home','بالبيت / أهتم بالعيلة'],['ret','متقاعد'],['self','بس بدي أحسّن حياتي'],['sch','غير ذلك']);
const RDESC={stu:'دراسة مركّزة، محاضرات، ومهارة جانبية',school:'مذاكرة يومية بجلسات قصيرة وراحة',emp:'دوامك ثابت بيومك، والباقي لنفسك وأهلك',both:'دوام ودراسة بدون ما يضيع وقتك',free:'وقت عميق لمشروعك ومهارتك',seek:'تقديم يومي ومهارة تقوّي سيرتك',home:'بيتك وأهلك، ووقت صغير لنفسك',ret:'صحة، عبادة، وقت للأهل وهوايات',self:'عادات صغيرة تتراكم: صلاة، حركة، قراءة',sch:'نظّم الأساسيات وخلّي الباقي عليك'};
const STUDENT=r=>['stu','school','both'].includes(r||'stu');
roleMode=function(m){const r=G.role||'stu';const o=Object.assign({},m);
  if(r==='emp')return Object.assign(o,{study:Math.min(m.study,45),job:0});
  if(r==='both')return o;
  if(r==='school')return Object.assign(o,{study:Math.min(m.study,180),skill:Math.min(m.skill,30),job:0});
  if(r==='seek')return Object.assign(o,{job:Math.max(m.job,90),study:Math.min(m.study,90)});
  if(r==='free')return Object.assign(o,{study:Math.min(m.study,30),skill:Math.max(m.skill,150),job:0});
  if(r==='home'||r==='ret'||r==='self')return Object.assign(o,{study:Math.min(m.study,30),skill:Math.min(Math.max(m.skill,45),60),job:0});
  if(r==='sch')return Object.assign(o,{study:Math.min(m.study,120),job:Math.max(m.job,45)});return o};
const T0={study:T.study.slice(),lec:T.lec.slice(),skill:T.skill.slice()},MN0={study:MODE.study.n,lec:MODE.lec.n};
function applyRole(){const r=G.role||'stu',st=STUDENT(r);
  T.study[0]=st?T0.study[0]:'تعلّم شي جديد';T.study[1]=st?'دراسة':'تعلّم';T.study[2]=st?T0.study[2]:'كتاب، دورة، أو فيديو مفيد';
  T.lec[0]=st?T0.lec[0]:'موعد أو التزام';T.lec[1]=st?'دراسة':'التزام';
  T.skill[0]=(G.skillN||'').trim()||(r==='free'?'مشروعك':r==='seek'?'مهارة تقوّي سيرتك':st?'مهارة أو مشروع جانبي':r==='ret'||r==='home'?'هواية أو مهارة':'تطوير نفسك');
  MODE.study.n=st?MN0.study:'يوم عادي';MODE.lec.n=st?MN0.lec:'يوم فيه موعد';
  try{HUBN.study=st?'الدراسة':'التعلّم'}catch(_){}
  T.work[0]=r==='school'?'المدرسة':'الدوام';T.work[1]=r==='school'?'مدرسة':'شغل';T.work[2]=r==='school'?'ركّز بالحصص واكتب ملاحظاتك':'بالتوفيق، وصلِّ في الوقت أثناء العمل'}
applyRole();setTimeout(()=>{applyRole();try{renderAll()}catch(_){}},0);
{const sr=setRole;setRole=function(r){sr(r);if(G.plan!==true)G.plan=true;
  if(r==='school'){G.job=Object.assign({on:true,t:'المدرسة',s:420,e:840,c:20,days:[0,1,2,3,4],school:1},G.job&&G.job.school?G.job:{});G.job.on=true}
  else if(G.job&&G.job.school&&r!=='emp'&&r!=='both')G.job.on=false;saveG();applyRole()}}
/* اختيار الوضع ببطاقات واضحة (بالإعدادات وبداية الاستخدام) */
const roleCards=()=>`<div class="rolec">${ROLES.map(([k,n])=>`<button type="button" class="${G.role===k?'on':''}" data-role="${k}"><b>${n}</b><small>${RDESC[k]||''}</small></button>`).join('')}</div>
  <label class="note" for="skillN" style="display:block;margin:12px 0 6px">${G.role==='free'?'شو مشروعك؟':'مهارة أو هدف شخصي تشتغل عليه (اختياري)'}</label><input id="skillN" class="in" value="${esc(G.skillN||'')}" placeholder="مثلاً: البرمجة، التصميم، اللغة الإنجليزية، حفظ القرآن" style="width:100%">`;
{const ds=drawSheet;drawSheet=function(){ds();const B=$('#shB');
  if(SH==='onb'&&ONB===5){const o=B.querySelector('.onbs');if(o&&!o.querySelector('.rolec'))o.insertAdjacentHTML('beforeend','<h4 style="margin:18px 0 4px">ما وضعك هالفترة؟</h4><p class="note" style="margin:0 0 8px">زوّادة ترتّب يومك على حسبه، وتقدر تغيّره بأي وقت من الإعدادات.</p>'+roleCards())}
  if(SH==='settings'){const c=[...B.querySelectorAll('[data-role]')];if(c.length&&!B.querySelector('.rolec')){const box=c[0].closest('.chips');if(box)box.outerHTML=roleCards()}}}}
document.addEventListener('change',e=>{if(e.target&&e.target.id==='skillN'){G.skillN=e.target.value.trim().slice(0,60);saveG();applyRole();try{renderToday()}catch(_){}}});
