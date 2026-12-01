/* ---------- ملاحظات بأسلوب Notion و Obsidian ---------- */
let NTAG='',NED=null,nedT=0;
const nTitle=n=>((n.txt||'').split('\n').find(l=>l.trim())||'بدون عنوان').replace(/^#+\s*/,'').replace(/^- \[[ x]\]\s*/,'').slice(0,60);
const nTags=n=>[...new Set(((n.txt||'').match(/#[؀-ۿa-zA-Z0-9_]+/g)||[]).map(t=>t.slice(1)))];
const nLinks=n=>[...new Set(((n.txt||'').match(/\[\[([^\]]+)\]\]/g)||[]).map(x=>x.slice(2,-2).split('|')[0].split('#')[0].trim()))];
const nByTitle=t=>(NOTES.items||[]).find(n=>nTitle(n).trim()===t.trim());
function mdInline(s){return esc(s).replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\[\[([^\]]+)\]\]/g,(m,t)=>{const[tg,al]=t.split('|'),tt=tg.split('#')[0].trim();return`<a class="wl${nByTitle(tt)?'':' new'}" data-wl="${tt}">${al||tg}</a>`}).replace(/(^|\s)#([؀-ۿa-zA-Z0-9_]+)/g,'$1<span class="tg" data-tg="$2">#$2</span>')}
function md(txt,id,max){const L=(txt||'').split('\n').slice(0,max||9999);let h='',ul=0;const close=()=>{if(ul){h+='</ul>';ul=0}};
  L.forEach((l,i)=>{let m;if(m=l.match(/^- \[( |x)\]\s?(.*)/)){if(!ul){h+='<ul class="nck">';ul=1}h+=`<li><button class="cb${m[1]==='x'?' on':''}" data-ck="${id}:${i}" aria-label="علّم"></button><span${m[1]==='x'?' class="dn"':''}>${mdInline(m[2])}</span></li>`;return}
    if(m=l.match(/^[-•]\s+(.*)/)){if(!ul){h+='<ul>';ul=1}h+=`<li>${mdInline(m[1])}</li>`;return}close();
    if(m=l.match(/^(#{1,3})\s+(.*)/)){h+=`<h${m[1].length+2} class="mh">${mdInline(m[2])}</h${m[1].length+2}>`;return}
    if(m=l.match(/^>\s?(.*)/)){h+=`<blockquote>${mdInline(m[1])}</blockquote>`;return}
    if(l.trim()==='---'){h+='<hr>';return}h+=l.trim()?`<p>${mdInline(l)}</p>`:''});close();return h}
const NTPL=[['<i class="ii ii-cal"></i>','ملاحظة يومية',()=>`# ${dname(new Date(),{weekday:'long',day:'numeric',month:'long'})}\n## أهم 3 مهام\n- [ ] \n- [ ] \n- [ ] \n## ماذا تعلّمت اليوم\n\n#يومي`],['<i class="ii ii-listcheck"></i>','قائمة مهام',()=>'# مهام\n- [ ] \n- [ ] \n- [ ] \n#مهام'],['<i class="ii ii-bulb"></i>','فكرة مشروع',()=>'# فكرة: \n## المشكلة\n\n## الحل\n\n## الخطوة التالية\n- [ ] \n#أفكار'],['<i class="ii ii-cap"></i>','ملخص درس',()=>'# درس: \n## الأفكار الأساسية\n- \n## أسئلة لاختبار نفسي\n- [ ] \n#دراسة'],['<i class="ii ii-users"></i>','اجتماع أو مقابلة',()=>`# اجتماع ${dname(new Date(),{day:'numeric',month:'short'})}\n## الحضور\n\n## ما اتفقنا عليه\n- \n## المطلوب مني\n- [ ] \n#شغل`]];
function newNote(txt){const n={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),t:Date.now(),txt:txt||''};NOTES.items=NOTES.items||[];NOTES.items.push(n);saveNotes();NED=n.id;openSheet('note');return n}
renderNotes=function(){if(SH!=='note'&&(NOTES.items||[]).some(n=>!n.txt.trim())){NOTES.items=NOTES.items.filter(n=>n.txt.trim());saveNotes()}const words=norm(nq).split(/\s+/).filter(w=>w.length>1),all=NOTES.items||[];
  const tags={};all.forEach(n=>nTags(n).forEach(t=>tags[t]=(tags[t]||0)+1));
  const items=all.filter(n=>!NTAG||nTags(n).includes(NTAG)).map(n=>{const t=norm(n.txt);return[n,words.length?words.filter(w=>t.includes(w)).length:1]}).filter(x=>x[1]>0).sort((a,b)=>(!!b[0].pin-!!a[0].pin)||b[1]-a[1]||(b[0].u||b[0].t)-(a[0].u||a[0].t)).map(x=>x[0]);
  const tg=Object.keys(tags);const bar=$('#ntags');if(bar)bar.innerHTML=tg.length?`<button class="pill sm${!NTAG?' pri':''}" data-ntag="">الكل</button>`+tg.sort((a,b)=>tags[b]-tags[a]).map(t=>`<button class="pill sm${NTAG===t?' pri':''}" data-ntag="${esc(t)}">#${esc(t)} <small>${tags[t]}</small></button>`).join(''):'';
  $('#nlist').innerHTML=items.map(n=>{const ck=(n.txt.match(/^- \[( |x)\]/gm)||[]),dn=ck.filter(c=>c.includes('x')).length;
    return`<li class="nc${n.pin?' pin':''}" data-n="${esc(n.id)}"><div class="nh"><b>${n.pin?'<i class="ii ii-pushpin"></i> ':''}${esc(nTitle(n))}</b><span class="s">${dname(new Date(n.u||n.t),{day:'numeric',month:'short'})}</span></div><div class="nb">${md(n.txt.split('\n').slice(1).join('\n'),n.id,6)}</div>${ck.length?`<div class="nprog"><i style="width:${Math.round(dn/ck.length*100)}%"></i></div>`:''}</li>`}).join('')||`<li class="empty">${NTAG||nq?'لا توجد نتائج.':'لا توجد ملاحظات بعد. ابدأ بقالب من الأعلى'}</li>`}
function toggleCk(id,i){const n=(NOTES.items||[]).find(x=>x.id===id);if(!n)return;const L=n.txt.split('\n');L[i]=L[i].replace(/^- \[( |x)\]/,(m,c)=>c==='x'?'- [ ]':'- [x]');n.txt=L.join('\n');n.u=Date.now();saveNotes();if(navigator.vibrate)navigator.vibrate(8)}
function drawNote(B){const n=(NOTES.items||[]).find(x=>x.id===NED);if(!n){closeSheet();return}$('#shT').textContent=n.pin?'ملاحظة':'ملاحظة';
  const back=(NOTES.items||[]).filter(x=>x.id!==n.id&&nLinks(x).includes(nTitle(n).trim()));
  B.innerHTML=`<div class="ntool">${[['# ','عنوان'],['**','عريض'],['- ','نقطة'],['- [ ] ','مهمة'],['[[]]','رابط لملاحظة'],['#','وسم']].map((b,i)=>`<button class="pill sm" data-mi="${i}">${b[1]}</button>`).join('')}</div>
  <textarea id="ned" class="ned" placeholder="اكتب... السطر الأول هو العنوان. استخدم [[اسم ملاحظة]] للربط، و#وسم للتصنيف، و- [ ] للمهام.">${esc(n.txt)}</textarea>
  <div class="nprev" id="nprev">${md(n.txt,n.id)}</div>
  ${back.length?`<h4 style="margin:14px 0 6px"><i class="ii ii-link"></i> مذكورة بـ</h4><div class="chips">${back.map(x=>`<button class="pill sm" data-wl="${esc(nTitle(x))}">${esc(nTitle(x))}</button>`).join('')}</div>`:''}
  <div class="chips" style="margin-top:14px"><button class="pill sm" id="nPin">${n.pin?'إلغاء التثبيت':'<i class="ii ii-pushpin"></i> تثبيت في الأعلى'}</button><button class="pill sm" id="nMd"><i class="ii ii-download"></i> Markdown</button><button class="pill sm" id="nDel">حذف</button></div>
  <p class="note">يُحفظ تلقائياً أثناء الكتابة.</p>`}
function openWl(t){const n=nByTitle(t)||newNote('# '+t+'\n');NED=n.id;if(SH!=='note')openSheet('note');else drawSheet()}
function mdFile(name,txt){saveFile(name.replace(/[\\/:*?"<>|]/g,'')+'.md',new Blob([txt],{type:'text/markdown'}))}
$('#shB').addEventListener('input',e=>{if(e.target.id!=='ned')return;const n=(NOTES.items||[]).find(x=>x.id===NED);if(!n)return;n.txt=e.target.value;n.u=Date.now();clearTimeout(nedT);nedT=setTimeout(()=>{saveNotes();const p=$('#nprev');if(p)p.innerHTML=md(n.txt,n.id);renderNotes()},500)});
$('#shB').addEventListener('click',e=>{if(SH!=='note')return;const t=e.target,n=(NOTES.items||[]).find(x=>x.id===NED);if(!n)return;
  const mi=t.closest('[data-mi]');if(mi){const ta=$('#ned'),ins=['# ','****','\n- ','\n- [ ] ','[[]]','#'][+mi.dataset.mi],s=ta.selectionStart,v=ta.value,sel=v.slice(s,ta.selectionEnd);
    let out=ins,cur=s+ins.length;if(ins==='****'){out='**'+sel+'**';cur=s+2+sel.length}else if(ins==='[[]]'){out='[['+sel+']]';cur=s+2+sel.length}
    ta.value=v.slice(0,s)+out+v.slice(ta.selectionEnd);ta.focus();ta.setSelectionRange(cur,cur);ta.dispatchEvent(new Event('input',{bubbles:true}));return}
  const ck=t.closest('[data-ck]');if(ck){const[id,i]=ck.dataset.ck.split(':');toggleCk(id,+i);drawSheet();return}
  const wl=t.closest('[data-wl]');if(wl){saveNotes();openWl(wl.dataset.wl);return}
  const id=(t.closest('button[id]')||{}).id;if(id==='nPin'){n.pin=!n.pin;n.u=Date.now();saveNotes();drawSheet();renderNotes()}
  if(id==='nMd')mdFile(nTitle(n),n.txt);
  if(id==='nDel'){const b=$('#nDel');if(b.textContent!=='هل أنت متأكد؟'){b.textContent='هل أنت متأكد؟';return}NOTES.items=NOTES.items.filter(x=>x.id!==n.id);saveNotes();closeSheet();renderNotes()}});
/* واجهة الملاحظات: قوالب ووسوم وتصدير */
{const v=$('#v-notes');v.innerHTML=`<div class="glass card"><h3>ملاحظاتي <small>بأسلوب Notion و Obsidian</small></h3><div class="tpls">${NTPL.map((x,i)=>`<button data-tpl="${i}"><i>${x[0]}</i>${x[1]}</button>`).join('')}<button data-tpl="-1"><i><i class="ii ii-pencil"></i></i>فارغة</button></div>
  <input class="in" id="nsearch" placeholder="ابحث في كل ملاحظاتك..." style="width:100%;margin-top:12px"><div class="chips" id="ntags" style="margin-top:8px"></div></div>
  <ol class="lst nl" id="nlist"></ol><div class="chips" style="justify-content:center;margin:6px 0 20px"><button class="pill sm" id="nAll"><i class="ii ii-download"></i> صدّر الكل بصيغة Markdown (لـ Obsidian)</button></div>`;
  v.addEventListener('click',e=>{const tp=e.target.closest('[data-tpl]');if(tp){const i=+tp.dataset.tpl;newNote(i<0?'':NTPL[i][2]());return}const nt=e.target.closest('[data-ntag]');if(nt){NTAG=nt.dataset.ntag;renderNotes();return}
    if(e.target.closest('#nAll')){const all=(NOTES.items||[]).map(n=>n.txt).join('\n\n---\n\n');mdFile('ملاحظات زوّادة '+todayKey(),all||'')}});
  $('#nsearch').addEventListener('input',e=>{nq=e.target.value.trim();renderNotes()});renderNotes()}

$('#nlist').addEventListener('click',e=>{const t=e.target;const ck=t.closest('[data-ck]');if(ck){e.stopPropagation();const[id,i]=ck.dataset.ck.split(':');toggleCk(id,+i+1);renderNotes();return}
  const tg=t.closest('[data-tg]');if(tg){NTAG=tg.dataset.tg;renderNotes();return}const wl=t.closest('[data-wl]');if(wl){openWl(wl.dataset.wl);return}
  const li=t.closest('li[data-n]');if(li&&!t.closest('[data-del]')){NED=li.dataset.n;openSheet('note')}},true);
/* ---------- بحث شامل متل Spotlight (Ctrl+K) ---------- */
const PAGES=[['today','اليوم','<i class="ii ii-home"></i>'],['gym','الرياضة','<i class="ii ii-dumbbell"></i>'],['food','الأكل','<i class="ii ii-utensils"></i>'],['stats','السجل والإحصائيات','<i class="ii ii-chart"></i>'],['hisn','حصن المسلم','<i class="ii ii-beads"></i>'],['notes','ملاحظاتي','<i class="ii ii-note"></i>'],['guide','دليل الحياة','<i class="ii ii-compass"></i>'],['wiki','الموسوعة','<i class="ii ii-cap"></i>'],['links','روابط مهمة','<i class="ii ii-link"></i>'],['more','المزيد','⋯']];
const ACTS=[['settings','الإعدادات','<i class="ii ii-settings"></i>'],['water','سجّل الماء','<i class="ii ii-droplet"></i>'],['steps','سجّل خطوات','<i class="ii ii-steps"></i>'],['journal','دفتر اليوم','<i class="ii ii-journal"></i>'],['alarms','المنبّهات','<i class="ii ii-alarm"></i>'],['work','عملي','<i class="ii ii-brief"></i>'],['game','النار والإنجازات','<i class="ii ii-flame"></i>'],['perms','صلاحيات زوّادة','<i class="ii ii-key"></i>'],['fb','أرسل لنا ملاحظتك','<i class="ii ii-mail"></i>'],['news','الجديد في زوّادة','<i class="ii ii-sparkles"></i>']];
function cmdIndex(){const R=[];PAGES.forEach(p=>R.push({k:'صفحة',t:p[1],i:p[2],f:()=>go(p[0])}));ACTS.forEach(a=>R.push({k:'إجراء',t:a[1],i:a[2],f:()=>openSheet(a[0])}));
  R.push({k:'إجراء',t:'ملاحظة جديدة',i:'<i class="ii ii-plus"></i>',f:()=>{go('notes');newNote('')}});
  (NOTES.items||[]).forEach(n=>R.push({k:'ملاحظة',t:nTitle(n),s:n.txt.slice(0,80),x:n.txt,i:'<i class="ii ii-note"></i>',f:()=>{NED=n.id;openSheet('note')}}));
  WIKI.forEach(w=>R.push({k:'موسوعة',t:w[1],s:WCAT[w[0]][1],i:WCAT[w[0]][0],f:()=>{go('wiki');setTimeout(()=>{$('#wq').value=w[1];renderWiki();const d=$('#wlist details');if(d){d.open=true;d.scrollIntoView({behavior:'smooth',block:'center'})}},350)}}));
  document.querySelectorAll('#v-guide details.gs>summary').forEach(s=>R.push({k:'الدليل',t:s.textContent.replace(/^[\d٠-٩]+\.\s*/,''),i:'<i class="ii ii-compass"></i>',f:()=>{go('guide');setTimeout(()=>{const d=s.parentElement;d.open=true;d.scrollIntoView({behavior:'smooth',block:'start'})},350)}}));
  HISN.forEach(c=>R.push({k:'حصن المسلم',t:c[1],i:'<i class="ii ii-beads"></i>',f:()=>{go('hisn');setTimeout(()=>{$('#hSearch').value=c[1];$('#hSearch').dispatchEvent(new Event('input'))},300)}}));
  Object.values(EXL).forEach(e=>R.push({k:'تمرين',t:e.ar,s:e.en,i:'<i class="ii ii-dumbbell"></i>',f:()=>openSheet('ex:'+e.id)}));
  FOOD.forEach(f=>R.push({k:'أكل',t:f[0],s:f[2]+' سعرة',i:'<i class="ii ii-utensils"></i>',f:()=>{go('food');setTimeout(()=>{const i=$('#fSearch');if(i){i.value=f[0];i.dispatchEvent(new Event('input'))}},300)}}));return R}
let CMD=null,CI=0,CR=[];
function cmdOpen(){if(SH)closeSheet();let o=$('#cmdk');if(!o){o=document.createElement('div');o.id='cmdk';o.innerHTML=`<div class="ck-box"><div class="ck-in"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><input id="ckq" placeholder="ابحث في زوّادة: ملاحظة، تمرين، ذكر، وجبة، مقالة..." autocomplete="off"><kbd>Esc</kbd></div><ul id="ckr"></ul></div>`;document.body.appendChild(o);
  o.addEventListener('click',e=>{if(e.target===o){cmdClose();return}const li=e.target.closest('[data-ci]');if(li)cmdRun(+li.dataset.ci)});
  $('#ckq').addEventListener('input',cmdFilter);$('#ckq').addEventListener('keydown',e=>{if(e.key==='ArrowDown'){CI=Math.min(CR.length-1,CI+1);cmdDraw();e.preventDefault()}else if(e.key==='ArrowUp'){CI=Math.max(0,CI-1);cmdDraw();e.preventDefault()}else if(e.key==='Enter')cmdRun(CI);else if(e.key==='Escape')cmdClose()})}
  CMD=cmdIndex();$('#ckq').value='';o.classList.add('on');cmdFilter();setTimeout(()=>$('#ckq').focus(),60)}
function cmdClose(){const o=$('#cmdk');if(o)o.classList.remove('on')}
function cmdFilter(){const q=norm($('#ckq').value.trim()),W=q.split(/\s+/).filter(Boolean);CI=0;
  CR=!W.length?CMD.filter(r=>r.k==='صفحة'||r.k==='إجراء').slice(0,12):CMD.map(r=>{const h=norm(r.t+' '+(r.s||'')+' '+r.k+' '+(r.x||''));let sc=0;for(const w of W){if(!h.includes(w))return null;sc+=norm(r.t).startsWith(w)?3:norm(r.t).includes(w)?2:1}return[r,sc]}).filter(Boolean).sort((a,b)=>b[1]-a[1]).slice(0,30).map(x=>x[0]);cmdDraw()}
function cmdDraw(){$('#ckr').innerHTML=CR.map((r,i)=>`<li data-ci="${i}" class="${i===CI?'on':''}"><i>${r.i}</i><span><b>${esc(r.t)}</b>${r.s?`<small>${esc(r.s)}</small>`:''}</span><em>${r.k}</em></li>`).join('')||'<li class="empty">لا توجد نتائج</li>';const a=$('#ckr li.on');if(a)a.scrollIntoView({block:'nearest'})}
function cmdRun(i){const r=CR[i];if(!r)return;cmdClose();r.f()}
addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();cmdOpen()}if(e.key==='Escape')cmdClose()});
{const b=document.createElement('button');b.className='icon';b.id='cmdB';b.setAttribute('aria-label','بحث شامل');b.innerHTML='<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>';b.onclick=cmdOpen;$('#gear').before(b)}
