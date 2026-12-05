/* ===== بنية التطبيق: الصحة | الحياة | الرئيسية | الإنجازات | المزيد ===== */
const SUBN={health:[['gym','الرياضة'],['food','الأكل']],life:[['life','العبادة'],['notes','الملاحظات'],['plan','التنظيم']]};
let LIFEP='worship';
function lastOf(t){const u=UI();return t==='health'?(u.lastH==='food'?'food':'gym'):'life'}
function subnav(grp,on){return`<div class="subnav seg" role="tablist">${SUBN[grp].map(([k,n])=>`<button type="button" data-sub="${k}" class="${k===on?'on':''}">${n}</button>`).join('')}</div>`}
function putSub(v){const el=$('#v-'+v);if(!el)return;const grp=TABOF[v];if(!SUBN[grp])return;let s=el.querySelector(':scope>.subnav');
  const on=v==='life'?(LIFEP==='plan'?'plan':'life'):v;const h=subnav(grp,on);
  if(s)s.outerHTML=h;else el.insertAdjacentHTML('afterbegin',h)}
{const g0=go;go=function(v){if(v==='health'||v==='lifeTab')v=lastOf(v==='health'?'health':'life');
  if(v==='gym'||v==='food'){UI().lastH=v;try{saveG()}catch(e){}}
  g0(v)}}
function afterGo(v){if(v==='life')renderLife();if(v==='stats')renderProg();if(['gym','food','life','notes'].includes(v))putSub(v)}
document.addEventListener('click',e=>{const t=e.target;
  const sb=t.closest('.subnav [data-sub]');if(sb){e.stopPropagation();const k=sb.dataset.sub;if(k==='plan'||k==='life'){LIFEP=k==='plan'?'plan':'worship';go('life')}else go(k);return}
  const tb=t.closest('.tabbar>button[data-tab]');if(tb&&tb.dataset.tab==='life'){e.stopPropagation();go('life');return}
  const wy=t.closest('#whyEd');if(wy){e.stopPropagation();editWhy();return}},true);

/* ----- الحياة: العبادة والتنظيم ----- */
const ROW=(attr,ic,t,s,done)=>`<button type="button" class="lrow${done?' done':''}" ${attr}><span class="lic">${svgI(ic)}</span><span class="lt"><b>${t}</b>${s?`<small>${s}</small>`:''}</span>${done?'<span class="lok" aria-label="تم">✓</span>':svgI('chev')}</button>`;
function renderLife(){const B=$('#lifeB');if(!B)return;const nm=nowM(),A=k=>{try{return adhkarDone(S,k)}catch(e){return false}};
  const pg=S.c.pages||0,goal=(G.ppp||2)*5;
  if(LIFEP==='plan'){const rs=(typeof reminders==='function'?reminders():[]).filter(r=>r.on).length,it=build().it,st=it.filter(x=>x.ty==='study'),sd=st.filter(x=>S.done.includes(x.id)).length;
    B.innerHTML=`<h3 class="sttl">نظّم يومك</h3><div class="lgrp">
    ${ROW('data-sheet="journal"','note','دفتر اليوم',S.j&&S.j.rate?'مكتوب اليوم':'خطتك وما أنجزته وتقييم يومك',!!(S.j&&S.j.rate))}
    ${ROW('data-hub="study"','timer','جلسة تركيز',((S.focus||[]).reduce((a,x)=>a+x.m,0)||0)+' دقيقة اليوم'+(st.length?' · '+sd+' من '+st.length+' بجدولك':''),false)}
    ${ROW('data-sheet="alarms"','bell','المنبّهات والتنبيهات',rs+' منبّه مفعّل',false)}
    ${ROW('data-sheet="work"','user','عملي',G.job&&G.job.on?'دوامك مرتّب في يومك':'أضف دوامك عندما تتوظّف',false)}
    </div>`;return}
  B.innerHTML=`<h3 class="sttl">الأذكار</h3><div class="lgrp">
    ${ROW('data-open="morning"','sun','أذكار الصباح','من الفجر حتى طلوع الشمس',A('morning'))}
    ${ROW('data-open="evening"','moon','أذكار المساء','من العصر حتى المغرب',A('evening'))}
    ${ROW('data-open="after"','spark','أذكار بعد الصلاة','بعد كل فريضة',false)}
    ${ROW('data-open="sleep"','moon','أذكار النوم','قبل أن تنام',A('sleep'))}
    ${ROW('data-open="wake"','sun','أذكار الاستيقاظ','عند الاستيقاظ',A('wake'))}
  </div>
  <h3 class="sttl">القرآن والكتب</h3><div class="lgrp">
    ${ROW('data-go="mushaf"','book','المصحف الشريف','فهرس السور والأجزاء، وعلاماتك، وختمتك',false)}
    ${ROW('data-open="wird"','book','وردي اليوم',pg+' من '+goal+' صفحات',pg>=goal)}
    ${ROW('data-go="hisn"','book','حصن المسلم','الكتاب كاملاً مع عدّاد',false)}
  </div>`}
{const ic={sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',spark:'<path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/>',book:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM5 17a3 3 0 0 1 3-3h11"/>',note:'<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 13h6M9 17h4"/>',bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1.5A3.5 3.5 0 0 0 7.5 11M17 6h3v1.5a3.5 3.5 0 0 1-3.5 3.5"/>'};
 for(const k in ic)if(!LI[k])LI[k]=ic[k]}

/* ----- الإنجازات: السلسلة + المستوى + مهام اليوم + دافعك ----- */
function quests(){const it=build().it,sm=summ(it),T1=targets()||{water:2500},A=k=>{try{return adhkarDone(S,k)}catch(e){return false}},pg=S.c.pages||0,goal=(G.ppp||2)*5;
  const q=[['الصلوات الخمس',Math.min(1,sm.pray/5),sm.pray+'/5','\u2066+50\u2069'],['أذكار الصباح والمساء',(A('morning')+A('evening'))/2,(A('morning')+A('evening'))+'/2','\u2066+10\u2069'],['وردي اليوم',Math.min(1,pg/goal),pg+'/'+goal+' صفحة','\u2066+'+goal*2+'\u2069'],['الماء',Math.min(1,(S.c.waterMl||0)/T1.water),((S.c.waterMl||0)/1000).toFixed(2)+' ل','\u2066+5\u2069']];
  const gi=it.find(x=>x.ty==='gym');if(gi)q.push(['تمرين اليوم',S.done.includes(gi.id)?1:0,S.done.includes(gi.id)?'تم':'لم يبدأ','\u2066+20\u2069']);return q}
function editWhy(){const box=$('#whyBox');if(!box)return;box.innerHTML=`<textarea id="whyIn" rows="2" maxlength="160" placeholder="مثلاً: أريد أن أحافظ على صلاتي وأتخرّج بتقدير ممتاز">${esc(G.why||'')}</textarea><div class="row" style="justify-content:flex-end;gap:8px"><button type="button" class="pill sm" id="whyCancel">إلغاء</button><button type="button" class="pill sm pri" id="whySave">حفظ</button></div>`;
  const i=$('#whyIn');i.focus();$('#whySave').onclick=()=>{G.why=clean(i.value).slice(0,160);saveG();renderProg();renderGreet()};$('#whyCancel').onclick=renderProg}
function renderProg(){const P0=$('#prog');if(!P0)return;let si,xi,A;try{si=streakInfo();xi=xpInfo();A=achList()}catch(e){return}
  const t=tierOf(si.n),nx=TIERS.find(x=>x[0]>si.n),ok=A.filter(a=>a.ok).length,near=A.filter(a=>!a.ok&&a.max).sort((a,b)=>b.v/b.max-a.v/a.max)[0],Q=quests(),qd=Q.filter(x=>x[1]>=1).length;
  P0.innerHTML=`<div class="phero">
    <div class="pfire">${flame(si.n,64)}<div><b>${si.n}</b><small>${si.n===1?'يوم':'يوماً'} متتالياً · ${t[3]}</small></div></div>
    <div class="plvl"><div class="plt"><b>المستوى ${xi.lv}</b><small>${xi.name}</small></div><div class="xpbar"><i style="width:${Math.round(xi.p*100)}%"></i></div><small>${xi.xp} نقطة · باقي ${xi.need} للمستوى التالي</small></div>
    <p class="pnote">${si.todayLit?'أكملت يومك، وزادت سلسلتك يوماً.':'أكمل الصلوات الخمس و40% من يومك لتزيد سلسلتك اليوم.'}${nx?` ${nx[0]-si.n===1?'بعد يوم واحد':'بعد '+(nx[0]-si.n)+' أيام'} تصبح «${nx[3]}».`:''}</p>
  </div>
  <div class="pwhy" id="whyBox">${G.why?`<blockquote>${esc(G.why)}</blockquote><button type="button" class="pill sm" id="whyEd">عدّل</button>`:`<div><b>لماذا بدأت؟</b><small>اكتب سببك بجملة، وستراه كل يوم في الرئيسية.</small></div><button type="button" class="pill sm pri" id="whyEd">اكتب سببك</button>`}</div>
  <h3 class="sttl">مهام اليوم <small>${qd} من ${Q.length}</small></h3>
  <div class="quests">${Q.map(q=>`<div class="qrow${q[1]>=1?' done':''}"><span class="qck">${q[1]>=1?'✓':''}</span><span class="qt"><b>${q[0]}</b><span class="qbar"><i style="width:${Math.round(q[1]*100)}%"></i></span></span><span class="qv"><small>${q[2]}</small><em>${q[3]}</em></span></div>`).join('')}</div>
  <h3 class="sttl">الأوسمة <small>${ok} من ${A.length}</small></h3>
  ${near?`<button type="button" class="pnear" data-sheet="game"><span class="pm">${medal(near)}</span><span><small>أقرب وسام</small><b>${esc(near.n)}</b><span class="qbar"><i style="width:${Math.round(near.v/near.max*100)}%"></i></span><small>${near.v} من ${near.max} · ${esc(near.d)}</small></span></button>`:''}
  <button type="button" class="pill pall" data-sheet="game">كل الأوسمة والسلسلة</button>`}

/* ----- الرئيسية: دافعك تحت التحية، وروابط مهمة ----- */
const FEAT=[['https://syrian.zone/','المساحة السورية','خدمات وروابط للسوريين'],['https://jard.chat/','جَرد','القرارات السورية الرسمية'],['https://quran.ksu.edu.sa/','المصحف الإلكتروني','جامعة الملك سعود'],['https://dorar.net/','الدرر السنية','موسوعة حديثية وعقدية']];
{const rg=renderGreet;renderGreet=function(){rg();const g=$('#greet');if(!g)return;let w=g.querySelector('.gwhy');
  if(G.why){if(!w){w=document.createElement('p');w.className='gwhy';g.querySelector('#grS').after(w)}w.textContent='«'+G.why+'»'}else if(w)w.remove();
  const v=$('#v-today');if(v&&!$('#hLinks')){const s=document.createElement('section');s.id='hLinks';s.className='hlinks';
    s.innerHTML=`<h3 class="sttl">روابط مهمة <button type="button" class="lnkall" data-go="links">الكل</button></h3><div class="hl">${FEAT.map(f=>`<a href="${f[0]}" target="_blank" rel="noopener"><b>${f[1]}</b><small>${f[2]}</small><span>${new URL(f[0]).host.replace('www.','')}</span></a>`).join('')}</div>`;v.appendChild(s)}}}

/* ----- النار في نافذة الإنجازات بالفصحى ----- */
{const dg=drawGame;drawGame=function(){dg();const b=$('#shB');if(!b)return;b.innerHTML=b.innerHTML.replace(/يوم مولّع/g,'يوماً متتالياً').replace('اليوم مولّع ✓ زاد على الستريك.','أكملت يومك ✓ وزادت سلسلتك.').replace('اليوم لسا مو مولّع. خلّص الخمس صلوات (بوقتها أو قضاء) و40% من يومك لحتى يزيد الستريك.','لم يكتمل يومك بعد. أكمل الصلوات الخمس (في وقتها أو قضاءً) و40% من يومك لتزيد السلسلة.').replace(/باقي (\d+) يوم وبتصير النار/,'بعد $1 أيام تصبح النار').replace(/ليفل/g,'المستوى').replace(/لليفل الجاي/g,'للمستوى التالي');$('#shT').textContent='السلسلة والأوسمة'}}

try{const v0=cur();putSub(v0);$$('.tabbar>button[data-tab]').forEach(b=>b.setAttribute('aria-selected',b.dataset.tab===(TABOF[v0]||'today')));renderGreet();if(v0==='stats')renderProg()}catch(e){}
