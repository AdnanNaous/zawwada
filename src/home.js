/* ===== الرئيسية: ترحيب، شريط بحث، اقتراحات حسب الوقت ===== */
function greetWord(h){return h<4?'طابت ليلتك':h<12?'صباح الخير':'مساء الخير'}
function renderGreet(){const v=$('#v-today');if(!v)return;let g=$('#greet');
  if(!g){g=document.createElement('header');g.className='greet';g.id='greet';
    g.innerHTML='<h1 id="grH"></h1><p id="grS"></p><div class="gask"></div><div class="gsug" id="grSug"></div>';v.prepend(g)}
  const a=v.querySelector('.askbar');if(a&&a.parentElement!==g.querySelector('.gask')){a.querySelector('span').textContent='ابحث أو افتح أي شيء…';g.querySelector('.gask').appendChild(a)}
  const nm=String(G.name||'').trim().split(/\s+/)[0];
  $('#grH').textContent=greetWord(new Date().getHours())+(nm?'، '+nm:'');
  $('#grS').textContent=($('#hdate')||{}).textContent||'';
  const q=$('#quick'),ch=q?[...q.querySelectorAll('button')].map(b=>b.outerHTML):[];
  ch.push('<button class="pill sm" data-sheet="water">كوب ماء</button>');
  if(S.gym)ch.splice(1,0,'<button class="pill sm" data-go="gym">ابدأ التمرين</button>');
  $('#grSug').innerHTML=ch.slice(0,5).join('');
  /* خيط اليوم: يمتد من الفجر إلى العشاء حسب الوقت الآن */
  const pr=$('#prs');if(pr){let d=0;if(VK===todayKey()){const nm=nowM(),T=PK.map(p=>P[p]);if(nm>=T[4])d=80;else for(let k=0;k<4;k++)if(nm>=T[k]&&nm<T[k+1]){d=20*k+20*(nm-T[k])/(T[k+1]-T[k]);break}}pr.style.setProperty('--dp',d.toFixed(2))}}
{const rt1=renderToday;setInterval(()=>{try{if(!document.hidden&&$('#v-today.on'))renderGreet()}catch(e){}},60000);renderToday=function(){rt1();try{renderGreet()}catch(e){}}}
try{renderGreet()}catch(e){}

/* ===== إحساس اللمس: اهتزاز خفيف عند الإنجاز وتبديل الصفحات (أندرويد) ===== */
const buzz=ms=>{try{if(typeof fxLevel==='function'&&fxLevel()==='off')return;navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
document.addEventListener('click',e=>{const t=e.target;
  const ck=t.closest('.ck,[data-main]');if(ck){buzz(12);const li=ck.closest('li');if(li){li.classList.remove('flash');void li.offsetWidth;li.classList.add('flash')}return}
  if(t.closest('.tabbar>button'))buzz(6)},true);

/* ===== الرموز التعبيرية بلون واحد لتناسب الأبيض والرمادي ===== */
const EMO=/(\p{Extended_Pictographic}(?:️|‍\p{Extended_Pictographic})*)/u,EMOG=new RegExp(EMO.source,'gu');
function monoEmoji(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>{const p=n.parentElement;if(!p||p.closest('.em,textarea,input,script,style,svg,[contenteditable]'))return NodeFilter.FILTER_REJECT;return EMO.test(n.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}});
  const L=[];while(w.nextNode())L.push(w.currentNode);
  for(const n of L){const f=document.createDocumentFragment();n.nodeValue.split(EMOG).forEach((s,i)=>{if(!s)return;if(i%2){const e=document.createElement('span');e.className='em';e.textContent=s;f.appendChild(e)}else f.appendChild(document.createTextNode(s))});n.replaceWith(f)}}
{let q=0;const run=()=>{q=0;monoEmoji(document.querySelector('main'));monoEmoji($('#shB'));monoEmoji($('#toast'))};
 const mo=new MutationObserver(()=>{if(!q)q=requestAnimationFrame(run)});
 ['main','#shB','#toast'].forEach(s=>{const el=document.querySelector(s);if(el)mo.observe(el,{childList:true,subtree:true,characterData:true})});run()}
