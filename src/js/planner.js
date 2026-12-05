const RPH={stu:'أنا طالب جامعي.',school:'أنا طالب مدرسة.',emp:'أنا موظف.',both:'أنا طالب وموظف.',free:'أعمل عملاً حراً على مشروعي.',seek:'أبحث عن عمل.',home:'أهتم بالبيت والعائلة.',ret:'أنا متقاعد.',self:'أريد أحسّن حياتي بعادات صغيرة.',sch:''};
/* ===== خطط يومك مع ذكاء اصطناعي خارجي =====
   نجهّز لك طلباً فيه أوقات صلاتك ونومك وظروفك، تنسخه للذكاء الاصطناعي الذي تفضّله، تتحاور معه، ثم تلصق الجدول هنا فيُطبَّق.
   أوقات الصلاة والنوم والوجبات تبقى ثابتة من زوّادة، والذكاء الاصطناعي يرتّب الأوقات الحرة فقط. */
const FLEX=['study','skill','job','fam','game','gym','walk','nap'];
function aiPlanActive(){const a=G.aiPlan;return a&&a.items&&a.items.length&&(a.every||a.k===VK)}
function planPrompt(){const pp=PK.map(p=>PN[p]+' '+fmt(P[p])).join('، ');const role=(typeof ROLES!=='undefined'&&(ROLES.find(r=>r[0]===(G.role||'stu'))||[])[1])||'طالب';
  const J=G.job&&G.job.on?`دوامي من ${fmt(G.job.s)} إلى ${fmt(G.job.e)}.`:'ما عندي دوام ثابت.';
  return `أنت مساعد تخطيط. ساعدني أرتّب يومي ${dname(D,{weekday:'long',day:'numeric',month:'long'})} بشكل واقعي.
معلوماتي: ${RPH[G.role||'stu']||''}${G.skillN?` وأشتغل على: ${G.skillN}.`:''}. أستيقظ ${fmt(S.wake)} وأنام ${fmt(S.sleepT)}. ${J}
أوقات الصلاة اليوم (ثابتة، لا تضع شيئاً فوقها، واترك 20 دقيقة لكل صلاة): ${pp}.
اسألني أولاً 3 أسئلة قصيرة عن أهدافي اليوم وطاقتي ومهامي، ثم اقترح الجدول.
عند الاتفاق، أعطني الجدول النهائي فقط بهذه الصيغة (JSON) دون أي كلام آخر، ولا تضع فيه الصلوات ولا الوجبات ولا النوم:
{"items":[{"start":"HH:MM","min":50,"title":"اسم المهمة"}]}`}
function parsePlan(txt){const m=String(txt||'').match(/\{[\s\S]*"items"[\s\S]*\}/);if(!m)return null;let j;try{j=JSON.parse(m[0])}catch(e){return null}
  if(!j||!Array.isArray(j.items))return null;const out=[];for(const x of j.items.slice(0,30)){const t=toM(String(x.start||x.s||'').trim()),d=Math.max(5,Math.min(600,+x.min||+x.d||0)),n=String(x.title||x.n||'').trim().slice(0,60);if(t==null||!n||!d)continue;out.push({s:t,d,n})}return out.length?out:null}
/* دمج الخطة مع جدول زوّادة */
{const b0=build;build=function(){const r=b0();if(!aiPlanActive())return r;const W=S.wake;
  const it=r.it.filter(x=>!FLEX.includes(x.ty));const fixed=it.filter(y=>y.d>0).map(y=>[y.s,y.s+y.d]);G.aiPlan.items.forEach((x,i)=>{const ty='ai'+i;T[ty]=[x.n,'خطة','من خطتك مع الذكاء الاصطناعي',['بدأت في الوقت','ركّزت دون مقاطعات','أنهيت ما خططت له']];let s0=x.s<W?x.s+1440:x.s,e0=s0+x.d;for(const[a,b]of fixed){if(a<e0&&b>s0){if(a>s0)e0=a;else s0=b}}if(e0-s0>=10)it.push({id:'ai-'+i+'-'+x.s,ty,s:s0,d:e0-s0})});
  it.sort((a,b)=>a.s-b.s);return Object.assign({},r,{it})}}
function plannerCard(){const box=$('#aiDay');if(!box||$('#aiPlanC'))return;const c=document.createElement('div');c.className='glass card aiplan';c.id='aiPlanC';c.dataset.hpane='ai';box.before(c);drawPlanner()}
function drawPlanner(){const c=$('#aiPlanC');if(!c)return;const on=aiPlanActive();
  c.innerHTML=`<h3>خطّط يومك مع الذكاء الاصطناعي</h3>
  <ol class="aisteps"><li><b>انسخ الطلب وافتح الذكاء الاصطناعي</b><span>فيه أوقات صلاتك ونومك، فيسألك عن يومك ويقترح جدولاً.</span></li><li><b>تحاور معه</b><span>عدّل حتى يعجبك، ثم اطلب «الجدول النهائي».</span></li><li><b>الصق الرد هنا</b><span>نرتّب جدولك تلقائياً، والصلوات تبقى في وقتها.</span></li></ol>
  <div class="chips aiext">${Object.entries(EXT).map(([k,v])=>`<button type="button" class="pill${(G.extAI||'chatgpt')===k?' pri':''}" data-aiext="${k}">${I('copy')} ${v[0]}</button>`).join('')}</div>
  <details class="aiprm"><summary>شوف الطلب وانسخه يدوياً</summary><textarea readonly rows="6" class="aiprmt">${esc(planPrompt())}</textarea></details>
  <textarea id="aiPaste" placeholder="الصق هنا رد الذكاء الاصطناعي (الجدول النهائي)…" rows="4"></textarea>
  <label class="aievery"><input type="checkbox" id="aiEvery" ${G.aiPlan&&G.aiPlan.every?'checked':''}> طبّقه كل يوم (وليس اليوم فقط)</label>
  <div class="chips"><button type="button" class="pill pri" id="aiApply">${I('check')} طبّق الجدول</button>${on?`<button type="button" class="pill" id="aiReset">ارجع لجدول زوّادة</button>`:''}</div>
  ${on?`<p class="note aion">${I('checkc')} خطتك مفعّلة${G.aiPlan.every?' كل يوم':' لليوم'}: ${G.aiPlan.items.length} مهمة. شوفها في «جدولي».</p>`:''}`}
document.addEventListener('click',async e=>{const t=e.target;
  const x=t.closest('[data-aiext]');if(x){const k=x.dataset.aiext;G.extAI=k;saveG();const txt=planPrompt();try{await navigator.clipboard.writeText(txt);toast('نسخنا الطلب، الصقه هناك')}catch(_){toast('انسخ الطلب يدوياً')}window.open(EXT[k][1],'_blank','noopener');drawPlanner();return}
  if(t.closest('#aiApply')){const items=parsePlan(($('#aiPaste')||{}).value);if(!items){toast('ما لقينا جدولاً بصيغة صحيحة. اطلب منه «الجدول النهائي بصيغة JSON»');return}
    G.aiPlan={k:VK,every:!!($('#aiEvery')||{}).checked,items,at:Date.now()};saveG();try{load();renderAll()}catch(_){}drawPlanner();celebrate('رتّبنا يومك حسب خطتك');try{setHomePane('plan')}catch(_){}return}
  if(t.closest('#aiReset')){G.aiPlan=null;saveG();try{load();renderAll()}catch(_){}drawPlanner();toast('رجعنا لجدول زوّادة');return}});
{const rt=renderToday;renderToday=function(){rt();try{plannerCard()}catch(e){}}}
setTimeout(()=>{try{plannerCard()}catch(e){}},800);

document.addEventListener('focusin',e=>{if(e.target.classList&&e.target.classList.contains('aiprmt'))e.target.select()});
