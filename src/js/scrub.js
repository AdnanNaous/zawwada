/* ===== الشريط السفلي: ضغطة مطوّلة ثم اسحب — تتنقل بين الأقسام بإصبعك، وعدسة ضوء تلحقك بنعومة ===== */
(function(){let T=0,st=null,BLK=0;addEventListener('click',e=>{if(e.isTrusted&&performance.now()<BLK){e.preventDefault();e.stopImmediatePropagation()}},true);const rowSel='.tabbar,.view.on>.gpanes,.view.on>.hpanes,.view.on>.subnav';
  const btns=row=>[...row.children].filter(b=>b.tagName==='BUTTON'&&b.offsetWidth&&!b.disabled);
  function lens(){let l=document.getElementById('zScrub');if(!l){l=document.createElement('div');l.id='zScrub';l.setAttribute('aria-hidden','true');l.innerHTML='<i class="zs-glow"></i><b class="zs-lab"></b>';document.body.appendChild(l)}return l}
  function place(b){const l=lens(),r=b.getBoundingClientRect();l.style.setProperty('--x',(r.left+r.width/2)+'px');l.style.setProperty('--y',(r.top+r.height/2)+'px');l.style.setProperty('--w',Math.max(54,r.width)+'px');
    const lab=b.getAttribute('aria-label')||b.title||b.textContent.trim()||'';l.querySelector('.zs-lab').textContent=lab.slice(0,22)}
  function pick(x){const L=btns(st.row);let best=null,bd=1e9;for(const b of L){const r=b.getBoundingClientRect(),d=Math.abs(x-(r.left+r.width/2));if(d<bd){bd=d;best=b}}return best}
  function setCur(b){if(!b||b===st.cur)return;if(st.cur){st.cur.classList.remove('zs-on');if(st.cur.dataset.tab==='today')st.cur.dispatchEvent(new PointerEvent('pointercancel'))}
    st.cur=b;b.classList.add('zs-on');place(b);try{navigator.vibrate&&navigator.vibrate(6)}catch(_){}}
  function start(){st.on=true;document.documentElement.classList.add('zscrub');lens().classList.add('on');st.cur=null;setCur(st.b0);
    try{navigator.vibrate&&navigator.vibrate(14)}catch(_){}}
  function stop(commit){clearTimeout(T);if(!st)return;const s=st;st=null;document.documentElement.classList.remove('zscrub');const l=document.getElementById('zScrub');if(l)l.classList.remove('on');
    if(!s.on)return;btns(s.row).forEach(b=>b.classList.remove('zs-on'));
    /* نمنع الضغطة الأصلية، ونفتح اللي وقف عليه الإصبع */
    /* الجوال ما يبعت ضغطة بعد الضغط المطوّل، فبدل ما نستنى ضغطة نمنعها، نسكّر الضغطات الحقيقية لفترة قصيرة بس، وضغطتنا البرمجية تمر */
    BLK=performance.now()+450;
    if(commit&&s.cur&&!(s.cur===s.b0&&s.cur.dataset.tab==='today'&&document.querySelector('#dayPop.on')))setTimeout(()=>s.cur.click(),0)}
  addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest(rowSel.split(',').map(s=>s+'>button').join(','));if(!b||e.button>0)return;
    const row=b.parentElement;st={row,b0:b,x0:e.clientX,y0:e.clientY,on:false,cur:null,id:e.pointerId};clearTimeout(T);T=setTimeout(()=>{if(st&&!st.on)start()},300)},{passive:true,capture:true});
  addEventListener('pointermove',e=>{if(!st||e.pointerId!==st.id)return;if(!st.on){if(Math.hypot(e.clientX-st.x0,e.clientY-st.y0)>10){clearTimeout(T);st=null}return}
    setCur(pick(e.clientX));const l=document.getElementById('zScrub');if(l)l.style.setProperty('--px',e.clientX+'px')},{passive:true,capture:true});
  addEventListener('pointerup',e=>{if(st&&e.pointerId===st.id)stop(true)},{capture:true});
  addEventListener('pointercancel',e=>{if(st&&e.pointerId===st.id&&e.isTrusted)stop(st.on)},{capture:true});
  /* اللمس: لما يبدأ السحب ما نخلي الصفحة تتمرر */
  addEventListener('touchmove',e=>{if(st&&st.on)e.preventDefault()},{passive:false,capture:true});
  addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest(rowSel))e.preventDefault()},true)})();
