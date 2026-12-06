/* ===== الإيمان: حصن المسلم أساسي، وفتاوى ابن باز من موقعه الرسمي، وتنبيه الصلاة بصوت ===== */
let BZ=null,BZL=null,BZC='all',BZQ='',FTAB='hisn';
function loadBZ(){if(BZ)return Promise.resolve(BZ);if(BZL)return BZL;BZL=fetch('data/binbaz.json').then(r=>r.json()).then(j=>BZ=j).catch(()=>{BZL=null;return null});return BZL}
function faithTabs(){const v=$('#v-hisn');if(!v||$('#fTabs'))return;const n=document.createElement('div');n.className='gpanes ftabs';n.id='fTabs';n.setAttribute('role','tablist');
  n.innerHTML=[['hisn','حصن المسلم','beads'],['fatwa','فتاوى ابن باز','book'],['mushaf','المصحف','quran']].map(([k,t,i])=>`<button type="button" role="tab" data-ft="${k}" class="${k===FTAB?'on':''}">${I(i)}<span>${t}</span></button>`).join('');
  v.prepend(n);const box=document.createElement('div');box.id='bzBox';box.className='bzbox';n.after(box);setFaith(FTAB)}
function setFaith(k){if(k==='mushaf'){go('mushaf');return}FTAB=k;const v=$('#v-hisn');if(!v)return;v.dataset.ft=k;document.querySelectorAll('#fTabs [data-ft]').forEach(b=>b.classList.toggle('on',b.dataset.ft===k));if(k==='fatwa')renderBZ()}
function renderBZ(){const box=$('#bzBox');if(!box)return;box.innerHTML='<p class="note">جارٍ التحميل…</p>';loadBZ().then(d=>{if(!d){box.innerHTML='<p class="note">تعذّر تحميل الفتاوى. تأكد من الاتصال مرة واحدة، وبعدها تعمل دون إنترنت.</p>';return}
  const cats=['all',...new Set(d.map(x=>x.c))],q=BZQ.trim(),L=d.filter(x=>(BZC==='all'||x.c===BZC)&&(!q||(x.t+' '+x.q+' '+x.a).includes(q)));
  box.innerHTML=`<p class="bzh">فتاوى سماحة الشيخ عبدالعزيز بن باز رحمه الله، منقولة بنصّها من موقعه الرسمي <a href="https://binbaz.org.sa" target="_blank" rel="noopener">binbaz.org.sa</a>.</p>
  <input class="in" id="bzQ" placeholder="ابحث في الفتاوى: السهو، الجمعة، الوضوء…" value="${esc(BZQ)}">
  <div class="fcats">${cats.map(c=>`<button type="button" data-bzc="${esc(c)}" class="${BZC===c?'on':''}"><span>${c==='all'?'الكل':esc(c)}</span></button>`).join('')}</div>
  <div class="bzl">${L.map(x=>`<details class="bzi"><summary><b>${esc(x.t)}</b><small>${esc(x.c)}</small></summary><div class="bzb"><p class="bzq"><b>السؤال:</b> ${esc(x.q)}</p><p class="bza"><b>الجواب:</b> ${esc(x.a).replace(/\n/g,'<br>')}</p><a class="pill sm" href="${x.u}" target="_blank" rel="noopener">${I('link')} اقرأها واسمعها في الموقع الرسمي</a></div></details>`).join('')||'<p class="note">لا نتائج.</p>'}</div>`})}
document.addEventListener('click',e=>{const t=e.target;const ft=t.closest('#fTabs [data-ft]');if(ft){setFaith(ft.dataset.ft);return}
  const c=t.closest('[data-bzc]');if(c){BZC=c.dataset.bzc;renderBZ();return}});
document.addEventListener('input',e=>{if(e.target.id==='bzQ'){BZQ=e.target.value;clearTimeout(renderBZ._t);renderBZ._t=setTimeout(()=>{const pos=e.target.selectionStart;renderBZ();setTimeout(()=>{const n=$('#bzQ');if(n){n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}}},20)},250)}});
{const g0=go;go=function(v){g0(v);if(v==='hisn')faithTabs()}}
/* ===== صوت التنبيه: نغمة هادئة تُولَّد على الجهاز (تعمل والتطبيق مفتوح) ===== */
let ACX=null;const actx=()=>{try{if(!ACX)ACX=new (window.AudioContext||window.webkitAudioContext)();if(ACX.state==='suspended')ACX.resume();return ACX}catch(e){return null}};
/* إنشاء سياق الصوت غالي (~50ms): بننشئه وقت الفراغ بعد التحميل (بيضل موقوف)، وأول لمسة بس بتشغّله */
setTimeout(()=>{const f=()=>{if(!ACX&&G.snd!==false)actx()};window.requestIdleCallback?requestIdleCallback(f,{timeout:4000}):f()},2500);
addEventListener('pointerdown',()=>{if(G.snd!==false)actx()},{once:true,capture:true});
/* تنبيه داخل التطبيق: نفس ضربة sounds/*.mp3 (src/tones.py) — ضربة وحدة واضحة، أو تكرار لنفس النغمة. بلا ألحان. */
function zStrike(c,t0,f,tau,amp){const P=[[1,1,tau],[2,.42,tau*.55],[3,.15,tau*.38],[4.16,.06,tau*.22],[.5,.22,tau*.7]],end=t0+tau*5;
  for(const[r,a,d]of P){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f*r;g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(a*amp,t0+.003);g.gain.setTargetAtTime(0,t0+.003,d);o.connect(g).connect(c.destination);o.start(t0);o.stop(end)}}
function chime(kind){if(G.snd===false)return;const c=actx();if(!c)return;const t=c.currentTime+.01;
  if(kind==='pre')zStrike(c,t,440,.36,.2);else{zStrike(c,t,493.88,.2,.18);zStrike(c,t+.34,493.88,.2,.18)}}
{const sa=showAlert;showAlert=function(t,s){sa(t,s);try{chime(/بعد|قبل/.test(t+(s||''))?'pre':'')}catch(e){}}}
/* الإشعار يعمل في المتصفح أيضاً، لا في التطبيق المثبّت فقط */
sysNotify=function(body){try{if('Notification' in window&&Notification.permission==='granted'){const o={body,icon:'icons/icon-192.png',badge:'icons/icon-192.png',vibrate:[200,100,200],silent:false,requireInteraction:true,tag:'zw-prayer'};
  if(navigator.serviceWorker&&navigator.serviceWorker.controller)navigator.serviceWorker.ready.then(r=>r.showNotification('زوّادة',o));else new Notification('زوّادة',o)}}catch(e){}};
