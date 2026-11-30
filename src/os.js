/* ---------- الساعة والتاريخ من جهازك ---------- */
const DESK_OS=matchMedia('(min-width:1024px) and (pointer:fine)');
{const g=document.querySelector('.hero .gbar');if(g){const c=document.createElement('div');c.className='clk';c.id='clk';g.children[0]?g.children[0].after(c):g.prepend(c)}}
{const t=document.querySelector('.topin'),b=document.querySelector('.brand');
  const mb=document.createElement('nav');mb.className='mbar';mb.innerHTML=[['today','اليوم'],['gym','الرياضة'],['food','الأكل'],['stats','السجل'],['notes','ملاحظاتي'],['wiki','الموسوعة'],['more','المزيد']].map(x=>`<button data-mv="${x[0]}">${x[1]}</button>`).join('');b.after(mb);
  mb.addEventListener('click',e=>{const x=e.target.closest('[data-mv]');if(x)go(x.dataset.mv)});
  const mc=document.createElement('div');mc.className='mclk';mc.id='mclk';$('#cmdB').before(mc)}
function tickClock(){const d=new Date();let h,m;try{h=new Intl.DateTimeFormat('ar-u-nu-'+NUL(),{hour:'numeric',minute:'2-digit',hour12:true}).format(d);m=new Intl.DateTimeFormat('ar-u-nu-'+NUL(),{weekday:'long',day:'numeric',month:'long'}).format(d)}catch(e){h=d.toLocaleTimeString();m=d.toDateString()}
  const c=$('#clk');if(c)c.innerHTML=`<b>${h}</b><small>${m}</small>`;const mc=$('#mclk');if(mc)mc.innerHTML=`<small>${m}</small><span>${h}</span>`}
let _lastClk='';const _tk=tickClock;tickClock=function(){const d=new Date(),k=d.getHours()+':'+d.getMinutes();if(k===_lastClk)return;_lastClk=k;_tk()};tickClock();setInterval(tickClock,5000);

/* ---------- الدوك وشريط القوائم ---------- */
const TABC={today:'#c98a3c',gym:'#c2563a',food:'#5f8a3f',stats:'#3f6fb5',more:'#7a6a5a'};
document.querySelectorAll('.tabbar>button[data-tab]').forEach(b=>{b.dataset.tip=b.textContent.trim();b.style.setProperty('--dc',TABC[b.dataset.tab]||'')});
{const tb=$('.tabbar');tb.style.setProperty('--zi','url('+ICON+')');const sep=document.createElement('span');sep.className='dsep';tb.appendChild(sep);
  [['hisn','حصن المسلم','#8a5a2b','<circle cx="12" cy="10" r="6.5" stroke-dasharray=".1 3.3" stroke-width="2.6"/><path d="M12 16.5V21M10 21h4"/>'],['notes','ملاحظاتي','#a5781c','<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h5"/>'],['wiki','الموسوعة','#355f8c','<path d="M4 5c3-1.5 5.5-1.5 8 0v15c-2.5-1.5-5-1.5-8 0zM12 5c2.5-1.5 5-1.5 8 0v15c-3-1.5-5.5-1.5-8 0z"/>'],['guide','الدليل','#4e7a5a','<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>'],['links','روابط مهمة','#6b4fa0','<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>']]
  .forEach(([v,t,c,p])=>{const b=document.createElement('button');b.className='dockx';b.dataset.dv=v;b.dataset.tip=t;b.style.setProperty('--dc',c);b.setAttribute('aria-label',t);b.innerHTML=`<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round">${p}</svg><span>${t}</span>`;b.onclick=()=>go(v);tb.appendChild(b)})}
const VT={today:'اليوم',gym:'الرياضة',food:'الأكل',stats:'السجل',more:'المزيد',hisn:'حصن المسلم',notes:'ملاحظاتي',guide:'الدليل',links:'روابط مهمة',wiki:'الموسوعة'};
function osSync(v){const m=$('main');if(m)m.dataset.title='زوّادة — '+(VT[v]||'');document.querySelectorAll('.mbar [data-mv]').forEach(b=>b.classList.toggle('on',b.dataset.mv===v));document.querySelectorAll('.dockx').forEach(b=>b.classList.toggle('on',b.dataset.dv===v))}
{const go1=go;go=function(v){if(!DESK_OS.matches){go1(v);osSync(v);return}const prev=(document.querySelector('.view.on')||{}).id;go1(v);osSync(v);if(DESK_OS.matches&&prev!=='v-'+v){const m=$('main');m.classList.remove('winIn');void m.offsetWidth;m.classList.add('winIn');const d=document.querySelector(`.tabbar>button[data-tab="${v}"],.dockx[data-dv="${v}"]`);if(d){d.classList.remove('bounce');void d.offsetWidth;d.classList.add('bounce')}}}}
osSync((document.querySelector('.view.on')||{id:'v-today'}).id.slice(2));

/* ---------- سما فيها نجوم ومذنّبات ---------- */
if(DESK_OS.matches&&!RM){const sky=document.createElement('div');sky.id='sky';document.body.prepend(sky);
  for(let i=0;i<70;i++){const s=document.createElement('i');s.className='twk';s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;--t:${3+Math.random()*5}s;--dl:${-Math.random()*6}s;--o:${.3+Math.random()*.6}`;if(Math.random()<.15){s.style.width=s.style.height='3px'}sky.appendChild(s)}
  const comet=()=>{if(document.hidden||RM)return;const c=document.createElement('i');c.className='comet';const big=innerWidth>900;
    c.style.cssText=`top:${Math.random()*45}%;left:${30+Math.random()*80}%;--a:${140+Math.random()*30}deg;--len:${(big?160:90)+Math.random()*(big?200:90)}px;--dist:${(big?700:380)+Math.random()*500}px;--d:${1.6+Math.random()*1.6}s`;sky.appendChild(c);setTimeout(()=>c.remove(),3500)};
  setTimeout(comet,2500);setInterval(()=>{if(Math.random()<.75)comet()},5200)}

/* ---------- ميلان البطاقات وضو الماوس (كمبيوتر) ---------- */
if(DESK_OS.matches&&!RM){
  document.addEventListener('pointermove',e=>{const el=e.target.closest&&e.target.closest('.glass.card,.hubt,.nc');document.querySelectorAll('.tilt').forEach(x=>{if(x!==el){x.style.removeProperty('--rx');x.style.removeProperty('--ry')}});if(!el)return;
    if(!el.classList.contains('tilt')){el.classList.add('tilt');if(el.matches('.glass.card')&&!el.querySelector(':scope>.spot')){const s=document.createElement('span');s.className='spot';el.appendChild(s)}}
    const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width,py=(e.clientY-r.top)/r.height,k=el.matches('.hubt')?8:2.2;
    el.style.setProperty('--rx',((.5-py)*k).toFixed(2)+'deg');el.style.setProperty('--ry',((px-.5)*k).toFixed(2)+'deg');el.style.setProperty('--mx',(px*100)+'%');el.style.setProperty('--my',(py*100)+'%')},{passive:true})}

/* شريط اسأل متل Perplexity */
{const h=document.querySelector('#v-today .hero');if(h){const a=document.createElement('button');a.className='askbar';a.innerHTML='<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg><span>ابحث في زوّادة...</span><kbd>Ctrl K</kbd>';a.onclick=cmdOpen;h.after(a)}}

/* ---------- سما ثلاثية الأبعاد (three.js) ---------- */
const THREE_SRC='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
let SKY3=null;
async function sky3d(){if(!DESK_OS.matches||UI().fx===false||RM||SKY3||!document.documentElement.classList.contains('dark'))return;const t=document.createElement('canvas');if(!(t.getContext('webgl')||t.getContext('experimental-webgl')))return;
  try{await loadLib(THREE_SRC)}catch(e){return}if(!window.THREE)return;
  const mob=innerWidth<900||matchMedia('(pointer:coarse)').matches,R=new THREE.WebGLRenderer({canvas:t,alpha:true,antialias:!mob,powerPreference:'low-power'});
  R.setPixelRatio(Math.min(devicePixelRatio,mob?1.25:1.5));t.id='sky3';document.body.prepend(t);
  const S=new THREE.Scene(),C=new THREE.PerspectiveCamera(60,1,.1,2000);C.position.z=1;
  const css=k=>new THREE.Color(getComputedStyle(document.documentElement).getPropertyValue(k).trim()||'#ffffff');
  const N=mob?700:1600,g=new THREE.BufferGeometry(),pos=new Float32Array(N*3),col=new Float32Array(N*3),c1=css('--pri2'),c2=new THREE.Color('#ffffff');
  for(let i=0;i<N;i++){const r=300+Math.random()*700,th=Math.random()*Math.PI*2,ph=Math.acos(2*Math.random()-1);pos.set([r*Math.sin(ph)*Math.cos(th),r*Math.sin(ph)*Math.sin(th),r*Math.cos(ph)],i*3);const c=c2.clone().lerp(c1,Math.random()*.6);col.set([c.r,c.g,c.b],i*3)}
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));
  const stars=new THREE.Points(g,new THREE.PointsMaterial({size:mob?2.2:1.8,sizeAttenuation:false,vertexColors:true,transparent:true,opacity:.85,depthWrite:false}));S.add(stars);
  /* مذنّبات: راس مضوي وذيل بيتلاشى */
  const comets=[],TL=40;
  function spawn(){const tail=new THREE.BufferGeometry(),p=new Float32Array(TL*3),cl=new Float32Array(TL*3);tail.setAttribute('position',new THREE.BufferAttribute(p,3));tail.setAttribute('color',new THREE.BufferAttribute(cl,3));
    const line=new THREE.Line(tail,new THREE.LineBasicMaterial({vertexColors:true,transparent:true,opacity:.95,blending:THREE.AdditiveBlending,depthWrite:false}));
    const head=new THREE.Points(new THREE.BufferGeometry().setAttribute('position',new THREE.BufferAttribute(new Float32Array(3),3)),new THREE.PointsMaterial({size:mob?5:6,sizeAttenuation:false,color:0xffffff,transparent:true,blending:THREE.AdditiveBlending}));
    const z=-200-Math.random()*200,o={line,head,x:-160+Math.random()*320,y:60+Math.random()*80,z,vx:-(1.2+Math.random()*1.4),vy:-(.5+Math.random()*.7),life:0,max:140+Math.random()*80,hist:[],col:css('--pri2')};
    S.add(line);S.add(head);comets.push(o)}
  let w=0,h=0;const size=()=>{w=innerWidth;h=innerHeight;R.setSize(w,h,false);t.style.width=w+'px';t.style.height=h+'px';C.aspect=w/h;C.updateProjectionMatrix()};size();addEventListener('resize',size);
  let mx=0,my=0;addEventListener('pointermove',e=>{mx=e.clientX/w-.5;my=e.clientY/h-.5},{passive:true});
  let last=0,nextC=performance.now()+1500,run=true;
  function frame(now){if(!run)return;requestAnimationFrame(frame);if(document.hidden)return;if(mob&&now-last<32)return;last=now;
    stars.rotation.y+=.00035;stars.rotation.x+=.00012;C.position.x+=(mx*30-C.position.x)*.03;C.position.y+=(-my*30-C.position.y)*.03;C.lookAt(0,0,-500);
    if(now>nextC&&comets.length<3){spawn();nextC=now+3500+Math.random()*5000}
    for(let i=comets.length-1;i>=0;i--){const o=comets[i];o.life++;o.x+=o.vx;o.y+=o.vy;o.hist.unshift([o.x,o.y,o.z]);if(o.hist.length>TL)o.hist.pop();
      const p=o.line.geometry.attributes.position,cl=o.line.geometry.attributes.color,fade=o.life>o.max-30?(o.max-o.life)/30:Math.min(1,o.life/10);
      for(let j=0;j<TL;j++){const q=o.hist[Math.min(j,o.hist.length-1)];p.setXYZ(j,q[0],q[1],q[2]);const a=(1-j/TL)**1.6*fade;cl.setXYZ(j,o.col.r*a+a*.4,o.col.g*a+a*.35,o.col.b*a+a*.3)}p.needsUpdate=cl.needsUpdate=true;
      o.head.geometry.attributes.position.setXYZ(0,o.x,o.y,o.z);o.head.geometry.attributes.position.needsUpdate=true;o.head.material.opacity=fade;
      if(o.life>o.max){S.remove(o.line);S.remove(o.head);o.line.geometry.dispose();o.head.geometry.dispose();comets.splice(i,1)}}
    R.render(S,C)}
  requestAnimationFrame(frame);SKY3={stop(){run=false;t.remove();R.dispose();SKY3=null}};document.documentElement.classList.add('sky3')}
new MutationObserver(()=>{const d=document.documentElement.classList.contains('dark');if(d&&!SKY3)setTimeout(sky3d,300);if(!d&&SKY3)SKY3.stop()}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
setTimeout(sky3d,1400);

/* ---------- نقل البيانات بين الجوال والكمبيوتر ---------- */
function drawMove(B){$('#shT').textContent='النقل بين أجهزتك';
  B.innerHTML=`<div class="mv-hero"><span>📱</span><i></i><span>💻</span></div>
  <p class="note" style="text-align:center;margin-top:0">زوّادة نفسها على الجوال والكمبيوتر. انقل ملفاً واحداً وتُدمج كل بياناتك: يُعتمد الأحدث لكل يوم، ولا يُحذف شيء.</p>
  <button class="hubt wide" id="mvSend"><i>📤</i><b>أرسل من هذا الجهاز</b><small>اختر «واتساب ← مراسلة نفسك» أو «تيليجرام ← الرسائل المحفوظة» أو AirDrop أو Nearby Share أو Drive</small></button>
  <label class="hubt wide" style="cursor:pointer"><i>📥</i><b>استقبل على هذا الجهاز</b><small>افتح الملف الذي أرسلته واختره من هنا. وعلى الكمبيوتر يمكنك أيضاً سحبه وإفلاته فوق زوّادة</small><input type="file" id="mvIn" accept="application/json,.json" class="hide"></label>
  <ol class="mv-steps"><li>على الجهاز الأول: «أرسل من هذا الجهاز».</li><li>على الجهاز الثاني: نزّل الملف من واتساب أو تيليجرام.</li><li>في زوّادة على الجهاز الثاني: «استقبل على هذا الجهاز». تم ✓</li></ol>`}
async function mergeFile(f){if(!f)return;if(f.size>30e6){toast('حجم الملف كبير جداً');return}const n=await importAny(await f.text(),!G.onb);if(n===-2)return;if(n<0){toast(n===-3?'كلمة المرور غير صحيحة':'هذا الملف ليس نسخة من زوّادة');return}
  if(!G.onb){G.onb=1;saveG()}closeSheet();applyLoc();load();renderAll();celebrate('تم دمج بياناتك ✓ ('+n+' يوم)')}
$('#shB').addEventListener('click',e=>{if(SH!=='move')return;if(e.target.closest('#mvSend'))shareBackup()});
$('#shB').addEventListener('change',e=>{if(e.target.id==='mvIn'&&e.target.files[0]){const f=e.target.files[0];e.target.value='';mergeFile(f)}});
/* سحب وإفلات الملف على الكمبيوتر */
addEventListener('dragover',e=>{if([...(e.dataTransfer.items||[])].some(i=>i.kind==='file')){e.preventDefault();document.body.classList.add('drop')}});
addEventListener('dragleave',e=>{if(!e.relatedTarget)document.body.classList.remove('drop')});
addEventListener('drop',e=>{const f=e.dataTransfer&&e.dataTransfer.files[0];document.body.classList.remove('drop');if(f&&/json$/i.test(f.name)){e.preventDefault();mergeFile(f)}});
