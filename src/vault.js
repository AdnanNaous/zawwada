/* ===== ملاحظاتك كخزنة معرفة (مثل Obsidian): ملاحظة اليوم، خريطة الروابط، تصدير واستيراد ملفات Markdown ===== */
const dayTitle=k=>{const d=fromKey(k);return'يوميات '+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
function dailyNote(){const k=VK||todayKey(),t=dayTitle(k),ex=nByTitle(t);if(ex){NED=ex.id;openSheet('note');return}
  const prev=dayTitle(shift(k,-1)),pl=PK.filter(p=>S.done.includes(p)||S.done.includes('q-'+p)).length;
  const tpl=`# ${t}\n#يوميات\n\nأمس: [[${prev}]]\n\n## أهم 3 أشياء اليوم\n- [ ] \n- [ ] \n- [ ] \n\n## صار اليوم\n- صلوات: ${pl}/5\n- ماء: ${((S.c.waterMl||0)/1000).toFixed(2)} ل\n\n## تعلّمت\n\n## ممتن لـ\n`;
  newNote(tpl)}
/* خريطة الروابط: كل ملاحظة نقطة، والروابط [[...]] والوسوم المشتركة خطوط */
let GR=null;
function graphData(){const N=(NOTES.items||[]).filter(n=>n.txt.trim()),idx=new Map(N.map((n,i)=>[nTitle(n).trim(),i])),E=[];
  N.forEach((n,i)=>{nLinks(n).forEach(l=>{const j=idx.get(l);if(j!=null&&j!==i)E.push([i,j,1])})});
  const byTag={};N.forEach((n,i)=>nTags(n).forEach(t=>(byTag[t]=byTag[t]||[]).push(i)));Object.values(byTag).forEach(a=>{for(let x=1;x<a.length&&x<8;x++)E.push([a[0],a[x],.35])});
  const deg=N.map(()=>0);E.forEach(([a,b])=>{deg[a]++;deg[b]++});return{N,E,deg}}
function layout(g,W,H){const n=g.N.length,P=g.N.map((_,i)=>{const a=i/n*Math.PI*2;return{x:W/2+Math.cos(a)*W*.3,y:H/2+Math.sin(a)*H*.3,vx:0,vy:0}});
  for(let it=0;it<260;it++){for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=P[i],b=P[j];let dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy+.01,f=1800/d2;const d=Math.sqrt(d2);dx/=d;dy/=d;a.vx+=dx*f;a.vy+=dy*f;b.vx-=dx*f;b.vy-=dy*f}
    for(const[i,j,w]of g.E){const a=P[i],b=P[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.sqrt(dx*dx+dy*dy)+.01,f=(d-Math.max(70,W*.24))*.02*w;a.vx+=dx/d*f;a.vy+=dy/d*f;b.vx-=dx/d*f;b.vy-=dy/d*f}
    for(const p of P){p.vx+=(W/2-p.x)*.004;p.vy+=(H/2-p.y)*.004;p.x=Math.max(20,Math.min(W-20,p.x+p.vx*.5));p.y=Math.max(20,Math.min(H-20,p.y+p.vy*.5));p.vx*=.55;p.vy*=.55}}return P}
function drawGraph(B){$('#shT').textContent='خريطة ملاحظاتك';const g=graphData();
  if(!g.N.length){B.innerHTML='<p class="note">لسا ما عندك ملاحظات. اكتب ملاحظة واربطها بغيرها بـ [[اسم الملاحظة]].</p>';return}
  B.innerHTML=`<p class="note" style="margin-top:0">${g.N.length} ملاحظة · ${g.E.filter(e=>e[2]===1).length} رابط. اضغط أي نقطة لتفتحها.</p><canvas id="ngc" class="ngc"></canvas>`;
  const c=$('#ngc'),W=c.clientWidth||340,H=Math.max(320,Math.min(560,W*1.1)),dpr=devicePixelRatio||1;c.width=W*dpr;c.height=H*dpr;c.style.height=H+'px';const x=c.getContext('2d');x.scale(dpr,dpr);
  const P=layout(g,W,H),cs=getComputedStyle(document.documentElement),brand=cs.getPropertyValue('--brand').trim()||'#c9a36a',t1=cs.getPropertyValue('--t1').trim()||'#eee',hair=cs.getPropertyValue('--hair2').trim()||'#555';
  x.lineWidth=1;for(const[i,j,w]of g.E){x.globalAlpha=w===1?.55:.18;x.strokeStyle=w===1?brand:hair;x.beginPath();x.moveTo(P[i].x,P[i].y);x.lineTo(P[j].x,P[j].y);x.stroke()}
  x.globalAlpha=1;x.font='600 11px '+(cs.getPropertyValue('--font')||'sans-serif');x.textAlign='center';
  g.N.forEach((n,i)=>{const r=5+Math.min(9,g.deg[i]*1.5);x.fillStyle=n.pin?brand:t1;x.globalAlpha=g.deg[i]?1:.55;x.beginPath();x.arc(P[i].x,P[i].y,r,0,7);x.fill();x.globalAlpha=.85;x.fillStyle=t1;x.fillText(nTitle(n).slice(0,18),P[i].x,P[i].y+r+13)});
  GR={P,N:g.N,deg:g.deg};c.onclick=e=>{const b=c.getBoundingClientRect(),mx=e.clientX-b.left,my=e.clientY-b.top;let best=-1,bd=900;GR.P.forEach((p,i)=>{const d=(p.x-mx)**2+(p.y-my)**2;if(d<bd){bd=d;best=i}});if(best>=0){NED=GR.N[best].id;openSheet('note')}}}
/* تصدير كخزنة: ملف zip فيه كل ملاحظة كـ .md (يفتح مباشرة بـ Obsidian) */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=t[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}})();
function zipStore(files){const enc=new TextEncoder(),parts=[],cen=[];let off=0;
  for(const f of files){const nm=enc.encode(f.name),data=enc.encode(f.text),crc=CRC(data),h=new DataView(new ArrayBuffer(30));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint32(14,crc,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,nm.length,true);
    parts.push(new Uint8Array(h.buffer),nm,data);const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
    cen.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+data.length}
  const cs=cen.reduce((a,b)=>a+b.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
  return new Blob([...parts,...cen,new Uint8Array(e.buffer)],{type:'application/zip'})}
function exportVault(){const used=new Set(),files=(NOTES.items||[]).filter(n=>n.txt.trim()).map(n=>{let b=nTitle(n).replace(/[\\/:*?"<>|#^[\]]/g,'').trim()||'ملاحظة',nm=b,i=2;while(used.has(nm))nm=b+' '+i++;used.add(nm);return{name:'زوادة/'+nm+'.md',text:n.txt}});
  if(!files.length){toast('ما في ملاحظات للتصدير');return}saveFile('zawwada-vault.zip',zipStore(files));toast('صدّرنا '+files.length+' ملاحظة كخزنة Markdown')}
function importMd(list){let n=0;const go=[...list].filter(f=>/\.(md|txt)$/i.test(f.name)&&f.size<2e6);let left=go.length;if(!left){toast('اختر ملفات .md');return}
  go.forEach(f=>f.text().then(t=>{const title=f.name.replace(/\.(md|txt)$/i,'');const body=/^#\s/.test(t.trim())?t:'# '+title+'\n'+t;if(!nByTitle(title)){(NOTES.items=NOTES.items||[]).push({id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),t:Date.now(),u:Date.now(),txt:body});n++}
    if(--left===0){saveNotes();renderNotes();toast('استوردنا '+n+' ملاحظة')}}))}
/* شريط أدوات الخزنة فوق الملاحظات */
{const v=$('#v-notes');if(v&&!$('#vaultBar')){const d=document.createElement('div');d.id='vaultBar';d.className='vbar';
  d.innerHTML=`<button type="button" class="vb" data-vday>${I('cal')}<span>ملاحظة اليوم</span></button><button type="button" class="vb" data-sheet="ngraph">${I('compass')}<span>خريطة الروابط</span></button><button type="button" class="vb" data-vexp>${I('download')}<span>صدّر كخزنة</span></button><label class="vb">${I('upload')}<span>استورد .md</span><input type="file" id="vImp" accept=".md,.txt,text/markdown" multiple hidden></label>`;
  const first=v.querySelector('.glass.card');(first||v.firstChild)?v.insertBefore(d,first||v.firstChild):v.appendChild(d)}}
document.addEventListener('click',e=>{if(e.target.closest('[data-vday]'))dailyNote();else if(e.target.closest('[data-vexp]'))exportVault()});
document.addEventListener('change',e=>{if(e.target.id==='vImp'){importMd(e.target.files);e.target.value=''}});
{const ds=drawSheet;drawSheet=function(){if(SH==='ngraph'){drawGraph($('#shB'));return}ds()}}
