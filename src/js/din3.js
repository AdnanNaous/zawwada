/* ===== الدين (3): اللي بتلاقيه بتطبيقات الأذكار المشهورة — بمحتوى من حصن المسلم الموجود بزوّادة ونص القرآن نفسه =====
   · السبحة: صفحة لحالها (نفس عدّاد «الصلاة والقبلة» وبنفس بياناته).
   · الرقية الشرعية: آيات من القرآن (الفاتحة، آية الكرسي، خواتيم البقرة، الإخلاص والمعوذتان) بنصّها من المصحف،
     وأدعية الرقية من أبواب حصن المسلم نفسها (الوجع، عيادة المريض، العين، تعويذ الأولاد).
   · الأذكار حسب حاجتك: أبواب حصن المسلم مجمّعة بحسب الحاجة (همّ، مرض، سفر، رزق…).
   · الفضائل: أبواب الفضائل من حصن المسلم بنصّها.
   · أذكاري: أذكار تضيفها بنفسك، بعدد مستهدف وعدّاد بيتصفّر كل يوم. */

DSV.splice(DSV.findIndex(s=>s[0]==='adhkar')+1,0,
  ['tasbih','السبحة','عدّاد بلمسة، بهدف أو بلا حد','beads','#2a2a40'],
  ['adcat','الأذكار حسب حاجتك','للهم، للمرض، للسفر، للرزق…','listcheck','#2b2638'],
  ['ruqya','الرقية الشرعية','من القرآن ومن حصن المسلم','shield','#22303a'],
  ['fadl','الفضائل','فضل الذكر والصلاة على النبي ﷺ','sparkles','#3a2a1c'],
  ['myadh','أذكاري','أذكار تضيفها بنفسك مع عدّاد','pencil','#2f2a24']);

/* عرض باب من حصن المسلم بنصّه، كل ذكر بعدده */
const hisnBox=(id,title)=>{const c=HC(id);if(!c)return'';return`<section class="dbox dhb"><h3>${esc(title||c[1])}</h3>${c[2].map(([t,n])=>`<p class="dtx">${esc(t)}${n>1?` <small class="dn">${n} مرات</small>`:''}</p>`).join('')}<small class="dsrc">من «حصن المسلم» · باب ${esc(c[1])}</small></section>`};

/* ----- السبحة ----- */
DPG.tasbih=()=>{const h=DPG.salah(),i=h.indexOf('<section class="dbox dtsb">');return(i>=0?h.slice(i):'')+hisnBox(131,'كيف كان النبي ﷺ يسبّح')};

/* ----- الأذكار حسب الحاجة: [العنوان، الأيقونة، أبواب حصن المسلم] ----- */
const ADCAT=[['الهم والحزن والكرب','heart',[34,35,46,106,53]],['المرض والوجع','shield',[124,49,51,83]],['التحصين والحفظ','shield',[27,28,48,45,128,88,125]],
  ['الرزق والدين','wallet',[41,90,91]],['السفر والتنقّل','globe',[95,96,97,98,100,101,102,105]],['البيت والطعام','home',[10,11,69,70,71,73]],
  ['الصلاة والمسجد','mosque',[12,13,14,15,16,25,26]],['النوم والليل','moon',[28,29,30,31,1]],['المطر والطقس','cloud',[61,62,63,64,65,66]],
  ['الأفراح والمناسبات','sparkles',[47,79,93,122,123]],['الوفاة والعزاء','book',[52,53,55,57,59,60]],['التوبة والاستغفار','undo',[129,44,85]]];
DPG.adcat=()=>`<p class="dnote">أبواب «حصن المسلم» مجمّعة بحسب حاجتك. لمسة على الباب بتفتح أذكاره مع العدّاد.</p>
  ${ADCAT.map(([t,ic,L])=>`<section class="dbox dac"><h3>${I(ic)} ${t}</h3><div class="dlist">${L.map(id=>{const c=HC(id);return c?`<button type="button" class="drow" data-sheet="h${id}"><span>${esc(c[1])}</span><small>${c[2].length}</small>${I('chev')}</button>`:''}).join('')}</div></section>`).join('')}`;

/* ----- الرقية الشرعية ----- */
const RQ_Q=[['سورة الفاتحة',1,1,7],['آية الكرسي',2,255,255],['خواتيم سورة البقرة',2,285,286],['سورة الإخلاص',112,1,4],['سورة الفلق',113,1,5],['سورة الناس',114,1,6]];
DPG.ruqya=()=>`<p class="dnote">الرقية بالقرآن وبالأدعية الثابتة عن النبي ﷺ. الآيات بنصّها من المصحف، والأدعية من أبوابها في «حصن المسلم».</p>
  <h3 class="dh3">${I('quran')} من القرآن الكريم</h3><div id="dRq"><p class="dload">نجهّز الآيات…</p></div>
  <h3 class="dh3">${I('beads')} من السنة</h3>${[124,49,125,48].map(id=>hisnBox(id)).join('')}`;
DAFT.ruqya=()=>{qrLoad().then(()=>{const b=$('#dRq');if(!b)return;
  b.innerHTML=RQ_Q.map(([t,s,a,z])=>{let x='';for(let k=a;k<=z;k++)x+=esc(qBody(s,k))+` <span class="dan">﴿${k}﴾</span> `;return`<section class="dbox dhb dqv"><h3>${t}</h3><p class="dtx dq">${x}</p></section>`}).join('')}).catch(()=>{const b=$('#dRq');if(b)b.innerHTML=dOff()})};

/* ----- الفضائل ----- */
DPG.fadl=()=>`<p class="dnote">أحاديث الفضائل بنصّها من «حصن المسلم».</p>${[130,107,129,50].map(id=>hisnBox(id)).join('')}`;

/* ----- أذكاري (مخصّصة) ----- */
function myA(){const d=DG();if(!Array.isArray(d.my))d.my=[];const k=dKey();if(!d.myc||d.myc.d!==k)d.myc={d:k,c:{}};return d}
DPG.myadh=()=>{const d=myA();return`<section class="dbox"><h3>${I('plus')} أضف ذكر</h3>
    <textarea class="in dmyt" id="dMyT" rows="3" placeholder="اكتب الذكر أو الدعاء بنصّه" maxlength="600"></textarea>
    <div class="dmyn" role="group" aria-label="العدد">${[1,3,7,10,33,100].map(n=>`<button type="button" data-dmyn="${n}" class="${n===3?'on':''}">${n}</button>`).join('')}</div>
    <button type="button" class="pill pri" data-dmyadd>${I('plus')}<span>أضف لأذكاري</span></button></section>
  ${d.my.length?`<div class="dmyl">${d.my.map(x=>{const c=d.myc.c[x.id]||0,ok=c>=x.n;return`<section class="dbox dmy${ok?' ok':''}">
    <p class="dtx">${esc(x.t)}</p><div class="dmyr"><button type="button" class="dmyc" data-dmyc="${x.id}" aria-label="عدّ، ${c} من ${x.n}"><b>${c}</b><small>من ${x.n}</small></button>
    <button type="button" class="dmyx" data-dmydel="${x.id}" aria-label="احذف">${I('minus')}</button></div></section>`}).join('')}</div>`:'<p class="dnote">لسا ما أضفت أذكار. اللي بتضيفه بيضل هون، والعدّاد بيرجع صفر كل يوم.</p>'}`};

document.addEventListener('click',e=>{const t=e.target;if(!t.closest||!t.closest('#v-din'))return;
  const n=t.closest('[data-dmyn]');if(n){n.parentElement.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b===n));return}
  if(t.closest('[data-dmyadd]')){const ta=$('#dMyT'),v=(ta&&ta.value||'').trim();if(!v){ta&&ta.focus();toast('اكتب الذكر أول');return}
    const sel=document.querySelector('#v-din [data-dmyn].on'),d=myA();d.my.push({id:Date.now().toString(36),t:v,n:sel?+sel.dataset.dmyn:3});saveG();ta.value='';ta.dispatchEvent(new Event('input',{bubbles:true}));renderDin();toast('أضفناه لأذكارك');return}
  const c=t.closest('[data-dmyc]');if(c){const d=myA(),x=d.my.find(y=>y.id===c.dataset.dmyc);if(!x)return;const v=(d.myc.c[x.id]||0)+1;d.myc.c[x.id]=v;saveG();
    c.querySelector('b').textContent=v;c.setAttribute('aria-label','عدّ، '+v+' من '+x.n);const done=v>=x.n;c.closest('.dmy').classList.toggle('ok',done);
    try{navigator.vibrate&&navigator.vibrate(v===x.n?[20,40,20]:8)}catch(_){}return}
  const dl=t.closest('[data-dmydel]');if(dl){if(!confirm('نحذف هالذكر من أذكارك؟'))return;const d=myA(),i=d.my.findIndex(y=>y.id===dl.dataset.dmydel);if(i<0)return;d.my.splice(i,1);saveG();renderDin();
    toast('حذفنا الذكر');return}});
