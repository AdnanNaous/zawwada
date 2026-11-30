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
  $('#grSug').innerHTML=ch.slice(0,5).join('')}
{const rt1=renderToday;renderToday=function(){rt1();try{renderGreet()}catch(e){}}}
try{renderGreet()}catch(e){}
