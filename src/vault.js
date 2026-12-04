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
  const M=new Map();for(const[a,b,w]of E){const k=Math.min(a,b)+'|'+Math.max(a,b);if(!M.has(k)||M.get(k)[2]<w)M.set(k,[a,b,w])}const E2=[...M.values()];
  const deg=N.map(()=>0),ld=N.map(()=>0);E2.forEach(([a,b,w])=>{deg[a]++;deg[b]++;if(w===1){ld[a]++;ld[b]++}});return{N,E:E2,deg,ld}}
function layout(g,W,H){const n=g.N.length,P=g.N.map((_,i)=>{const a=i/n*Math.PI*2;return{x:W/2+Math.cos(a)*W*.3,y:H/2+Math.sin(a)*H*.3,vx:0,vy:0}});
  for(let it=0;it<260;it++){for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){const a=P[i],b=P[j];let dx=a.x-b.x,dy=a.y-b.y,d2=dx*dx+dy*dy+.01,f=1800/d2;const d=Math.sqrt(d2);dx/=d;dy/=d;a.vx+=dx*f;a.vy+=dy*f;b.vx-=dx*f;b.vy-=dy*f}
    for(const[i,j,w]of g.E){const a=P[i],b=P[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.sqrt(dx*dx+dy*dy)+.01,f=(d-Math.max(70,W*.24))*.02*w;a.vx+=dx/d*f;a.vy+=dy/d*f;b.vx-=dx/d*f;b.vy-=dy/d*f}
    for(const p of P){p.vx+=(W/2-p.x)*.004;p.vy+=(H/2-p.y)*.004;p.x=Math.max(20,Math.min(W-20,p.x+p.vx*.5));p.y=Math.max(20,Math.min(H-20,p.y+p.vy*.5));p.vx*=.55;p.vy*=.55}}return P}
function ringLayout(g,W,H){const n=g.N.length,ord=g.N.map((_,i)=>i).sort((a,b)=>g.ld[b]-g.ld[a]||g.deg[b]-g.deg[a]||(g.N[b].u||0)-(g.N[a].u||0)),P=new Array(n),cx=W/2,cy=H/2,M=Math.min(W/2-64,H/2-36);
  const caps=[1,6,10,16,999],R=[0,M*.5,M*1.0,M*1.0,M*1.0];let k=0,ring=0,rings=[];
  while(k<n){const c=Math.min(caps[ring],n-k);rings.push({r:R[Math.min(ring,4)]*(n===1?0:1),idx:ord.slice(k,k+c)});k+=c;ring++}
  if(rings[0]&&n>1&&rings.length===1)rings[0].r=M*.5;
  rings.forEach((rg,ri)=>{const off=ri%2?Math.PI/rg.idx.length:0;rg.idx.forEach((i,j)=>{const a=-Math.PI/2+off+j/rg.idx.length*Math.PI*2;P[i]={x:cx+Math.cos(a)*rg.r,y:cy+Math.sin(a)*rg.r,ring:ri,a}})});
  return{P,rings:rings.map(r=>r.r),cx,cy}}
let GSEL=-1,GVIEW='map',GAUTO=true;
const arC=(n,one,few,many)=>n===1?'1 '+one:n===2?'2 '+(one==='ملاحظة'?'ملاحظتان':one==='رابط'?'رابطان':'ارتباطان'):n%100>=3&&n%100<=10?n+' '+few:n+' '+many;
function drawGraph(B){$('#shT').textContent='خريطة ملاحظاتك';const g=graphData();
  if(!g.N.length){B.innerHTML='<p class="note">لسا ما عندك ملاحظات. اكتب ملاحظة واربطها بغيرها بـ [[اسم الملاحظة]].</p>';return}
  if(GAUTO&&GSEL<0&&g.N.length>1){let b=0;g.N.forEach((_,i)=>{if(g.ld[i]>g.ld[b]||(g.ld[i]===g.ld[b]&&g.deg[i]>g.deg[b]))b=i});if(g.deg[b])GSEL=b}GAUTO=false;
  const links=g.E.filter(e=>e[2]===1).length,nb=i=>{const o=new Map();g.E.forEach(([a,b,w])=>{if(a===i)o.set(b,Math.max(o.get(b)||0,w));if(b===i)o.set(a,Math.max(o.get(a)||0,w))});return o};
  B.innerHTML=`<div class="seg ngv"><button type="button" data-gv="map" class="${GVIEW==='map'?'on':''}">الخريطة</button><button type="button" data-gv="list" class="${GVIEW==='list'?'on':''}">قائمة</button></div>
  <div class="nglg">${GVIEW==='map'?`<span><i class="l1"></i>رابط مباشر</span><span><i class="l2"></i>وسم مشترك</span>`:''}<span>${arC(g.N.length,'ملاحظة','ملاحظات','ملاحظة')} · ${arC(links,'رابط','روابط','رابطاً')}</span></div>
  ${GVIEW==='list'?`<ul class="nglist">${g.N.map((n,i)=>[n,i]).sort((a,b)=>g.deg[b[1]]-g.deg[a[1]]).map(([n,i])=>{const m=nb(i);return`<li><button type="button" class="ngt" data-gopen="${i}"><b>${esc(nTitle(n))}</b><small>${m.size?arC(m.size,'ارتباط','ارتباطات','ارتباطاً'):'غير مرتبطة بعد'}</small></button>${m.size?`<div class="ngch">${[...m].map(([j,w])=>`<button type="button" class="pill sm${w===1?'':' tg'}" data-gopen="${j}">${esc(nTitle(g.N[j]))}</button>`).join('')}</div>`:''}</li>`}).join('')}</ul>`:
  `<canvas id="ngc" class="ngc" aria-label="خريطة الروابط بين ملاحظاتك"></canvas><div id="ngcard" class="ngcard">${GSEL>=0&&g.N[GSEL]?(()=>{const n=g.N[GSEL],m=nb(GSEL);return`<b>${esc(nTitle(n))}</b><small>${nTags(n).map(t=>'#'+esc(t)).join(' ')||'بدون وسوم'} · ${arC(m.size,'ارتباط','ارتباطات','ارتباطاً')}</small>${m.size?`<div class="ngch">${[...m].map(([j,w])=>`<button type="button" class="pill sm${w===1?'':' tg'}" data-gsel="${j}">${esc(nTitle(g.N[j]))}</button>`).join('')}</div>`:''}<button type="button" class="pill pri" data-gopen="${GSEL}">افتح الملاحظة</button>`})():'<small>اضغط أي نقطة لتشوف ارتباطاتها. الأكثر ارتباطاً بالمنتصف.</small>'}</div>`}`;
  if(GVIEW!=='map')return;
  const c=$('#ngc'),W=c.clientWidth||340,H=Math.round(Math.min(W-18,560)),dpr=devicePixelRatio||1;c.width=W*dpr;c.height=H*dpr;c.style.height=H+'px';const x=c.getContext('2d');x.scale(dpr,dpr);
  const L=ringLayout(g,W,H),P=L.P,cs=getComputedStyle(document.documentElement),v=k=>cs.getPropertyValue(k).trim(),brand=getComputedStyle(document.body).getPropertyValue('--sec').trim()||'#c9a36a',t1=v('--t1')||'#eee',t3=v('--t3')||'#999',s2=v('--s2')||'#333',panel=v('--s1')||'#2a2a2a',font=v('--font')||'sans-serif';
  const sel=GSEL>=0&&GSEL<g.N.length?GSEL:-1,near=sel>=0?nb(sel):null,on=i=>sel<0||i===sel||near.has(i);
  x.strokeStyle=t3;x.globalAlpha=.12;x.lineWidth=1;{const RR=Math.max(...L.rings);if(RR>0){x.beginPath();x.arc(L.cx,L.cy,RR,0,7);x.stroke()}}
  for(const[i,j,w]of g.E){const hi=sel>=0&&(i===sel||j===sel);x.globalAlpha=sel<0?(w===1?.85:.4):hi?1:.08;x.strokeStyle=w===1?brand:t3;x.lineWidth=hi?1.75:1;x.setLineDash(w===1?[]:[4,4]);x.beginPath();x.moveTo(P[i].x,P[i].y);x.lineTo(P[j].x,P[j].y);x.stroke()}
  x.setLineDash([]);x.font='600 12px '+font;x.textAlign='center';x.textBaseline='middle';
  const placed=[],hit=(r)=>placed.some(q=>!(r.x+r.w<q.x||q.x+q.w<r.x||r.y+r.h<q.y||q.y+q.h<r.y));
  g.N.forEach((_,i)=>{const rr=Math.min(7,3+1.2*Math.sqrt(g.deg[i]))+3;placed.push({x:P[i].x-rr,y:P[i].y-rr,w:rr*2,h:rr*2})});
  const order=g.N.map((_,i)=>i).sort((a,b)=>(b===sel)-(a===sel)||g.deg[b]-g.deg[a]);
  g.N.forEach((n,i)=>{const p=P[i],r=Math.min(7,3+1.2*Math.sqrt(g.deg[i]))+(i===sel?1:0);x.globalAlpha=on(i)?1:.25;x.fillStyle=panel;x.beginPath();x.arc(p.x,p.y,r+2.5,0,7);x.fill();x.fillStyle=i===sel?t1:g.deg[i]?brand:t3;x.beginPath();x.arc(p.x,p.y,r,0,7);x.fill()});
  for(const i of order){const n=g.N[i],p=P[i],lab=nTitle(n),full=x.measureText(lab).width;let txt=lab;if(full>110){while(txt.length>3&&x.measureText(txt+'…').width>104)txt=txt.slice(0,-1);txt+='…'}
    const tw=x.measureText(txt).width+14,ca=Math.cos(p.a||0),sa=Math.sin(p.a||0),ctr=Math.hypot(p.x-L.cx,p.y-L.cy)<2;
    const rr=Math.min(7,3+1.2*Math.sqrt(g.deg[i]))+8,side=Math.abs(ca)<.35?0:ca>0?1:-1;const cands=ctr?[[0,-(rr+10)],[0,rr+10]]:[side?[side*(rr+tw/2),sa*4]:[0,sa>=0?rr+10:-(rr+10)],[0,sa>=0?rr+10:-(rr+10)],[0,sa>=0?-(rr+10):rr+10],[-(side||1)*(rr+tw/2),0],[side*(rr+tw/2),sa>=0?18:-18]];let ok=null;
    for(const[dx,dy]of cands){let rx=Math.max(4,Math.min(W-tw-4,p.x+dx-tw/2)),ry=Math.max(4,Math.min(H-24,p.y+dy-10));const rc={x:rx,y:ry,w:tw,h:20};if(!hit(rc)){ok=rc;break}}
    if(!ok&&(i===sel||(near&&near.has(i)))){const d=cands[0];ok={x:Math.max(4,Math.min(W-tw-4,p.x+d[0]-tw/2)),y:Math.max(4,Math.min(H-24,p.y+d[1]-10)),w:tw,h:20}}
    if(!ok)continue;placed.push(ok);x.globalAlpha=on(i)?.96:.3;x.fillStyle=i===sel?brand:s2;x.beginPath();x.roundRect?x.roundRect(ok.x,ok.y,ok.w,ok.h,7):x.rect(ok.x,ok.y,ok.w,ok.h);x.fill();
    x.globalAlpha=on(i)?1:.35;x.fillStyle=i===sel?'#1d1c1a':g.deg[i]?t1:t3;x.fillText(txt,ok.x+ok.w/2,ok.y+11)}
  GR={P,N:g.N};c.onclick=e=>{const b=c.getBoundingClientRect(),mx=e.clientX-b.left,my=e.clientY-b.top;let best=-1,bd=1100;GR.P.forEach((p,i)=>{const d=(p.x-mx)**2+(p.y-my)**2;if(d<bd){bd=d;best=i}});GSEL=best===GSEL?-1:best;drawSheet()}}
document.addEventListener('click',e=>{if(SH!=='ngraph')return;const t=e.target;const gv=t.closest('[data-gv]');if(gv){GVIEW=gv.dataset.gv;drawSheet();return}
  const gs=t.closest('[data-gsel]');if(gs){GSEL=+gs.dataset.gsel;drawSheet();return}
  const go=t.closest('[data-gopen]');if(go){const g=graphData(),n=g.N[+go.dataset.gopen];if(n){GSEL=-1;NED=n.id;openSheet('note')}}},true);
/* تصدير كخزنة: ملف zip فيه كل ملاحظة كـ .md (يفتح مباشرة بـ Obsidian) */
const CRC=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xEDB88320^(c>>>1):c>>>1;t[n]=c>>>0}return b=>{let c=0xFFFFFFFF;for(let i=0;i<b.length;i++)c=t[(c^b[i])&255]^(c>>>8);return(c^0xFFFFFFFF)>>>0}})();
function zipStore(files){const enc=new TextEncoder(),parts=[],cen=[];let off=0;
  for(const f of files){const nm=enc.encode(f.name),data=enc.encode(f.text),crc=CRC(data),h=new DataView(new ArrayBuffer(30));
    h.setUint32(0,0x04034b50,true);h.setUint16(4,20,true);h.setUint16(6,0x0800,true);h.setUint16(8,0,true);h.setUint32(14,crc,true);h.setUint32(18,data.length,true);h.setUint32(22,data.length,true);h.setUint16(26,nm.length,true);
    parts.push(new Uint8Array(h.buffer),nm,data);const c=new DataView(new ArrayBuffer(46));c.setUint32(0,0x02014b50,true);c.setUint16(4,20,true);c.setUint16(6,20,true);c.setUint16(8,0x0800,true);c.setUint32(16,crc,true);c.setUint32(20,data.length,true);c.setUint32(24,data.length,true);c.setUint16(28,nm.length,true);c.setUint32(42,off,true);
    cen.push(new Uint8Array(c.buffer),nm);off+=30+nm.length+data.length}
  const cs=cen.reduce((a,b)=>a+b.length,0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,files.length,true);e.setUint16(10,files.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);
  return new Blob([...parts,...cen,new Uint8Array(e.buffer)],{type:'application/zip'})}
function exportVault(){const used=new Set(),files=(NOTES.items||[]).filter(n=>n.txt.trim()).map(n=>{let b=nTitle(n).replace(/[\\/:*?"<>|#^[\]]/g,'').trim()||'ملاحظة',nm=b,i=2;while(used.has(nm))nm=b+' '+i++;used.add(nm);return{name:'زوادة/'+nm+'.md',text:(n.fm||'')+n.txt}});
  if(!files.length){toast('ما في ملاحظات للتصدير');return}saveFile('zawwada-vault.zip',zipStore(files));toast('صدّرنا '+files.length+' ملاحظة كخزنة Markdown')}
function importMd(list){let n=0;const go=[...list].filter(f=>/\.(md|txt)$/i.test(f.name)&&f.size<2e6);let left=go.length;if(!left){toast('اختر ملفات .md');return}
  go.forEach(f=>f.text().then(t0=>{let t=t0.replace(/^\uFEFF/,''),fm='',tags=[];const fmm=t.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);if(fmm){fm=fmm[0];t=t.slice(fm.length);const tl=fmm[1].match(/^tags:\s*\[?([^\]\n]*)\]?/m);if(tl)tags=tl[1].split(/[,\s]+/).map(x=>x.replace(/^#|["']/g,'')).filter(Boolean);
    const tli=fmm[1].match(/^tags:\s*\n((?:\s*-\s*.+\n?)+)/m);if(tli)tags=tags.concat(tli[1].split('\n').map(x=>x.replace(/^\s*-\s*/,'').trim()).filter(Boolean))}
    const h1=(t.match(/^#\s+(.+)$/m)||[])[1],title=(h1||f.name.replace(/\.(md|txt)$/i,'')).trim();let body=/^#\s/.test(t.trim())?t.trim():'# '+title+'\n'+t;if(tags.length)body=body.replace(/^(#\s.*)$/m,'$1\n'+tags.map(x=>'#'+x.replace(/\s+/g,'_')).join(' '));
    if(!nByTitle(title)){const nn={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),t:Date.now(),u:Date.now(),txt:body};if(fm)nn.fm=fm;(NOTES.items=NOTES.items||[]).push(nn);n++}
    if(--left===0){saveNotes();renderNotes();toast('استوردنا '+n+' ملاحظة')}}))}
/* شريط أدوات الخزنة فوق الملاحظات */
{const v=$('#v-notes');if(v&&!$('#vaultBar')){const d=document.createElement('div');d.id='vaultBar';d.className='vbar';
  d.innerHTML=`<button type="button" class="vb" data-vday>${I('cal')}<span>ملاحظة اليوم</span></button><button type="button" class="vb" data-sheet="ngraph">${I('compass')}<span>خريطة الروابط</span></button><button type="button" class="vb" data-vexp>${I('download')}<span>صدّر كخزنة</span></button><label class="vb">${I('upload')}<span>استورد ملفات</span><input type="file" id="vImp" accept=".md,.txt,text/markdown" multiple hidden></label>`;
  const first=v.querySelector('.glass.card');(first||v.firstChild)?v.insertBefore(d,first||v.firstChild):v.appendChild(d)}}
document.addEventListener('click',e=>{if(e.target.closest('[data-vday]'))dailyNote();else if(e.target.closest('[data-vexp]'))exportVault()});
document.addEventListener('change',e=>{if(e.target.id==='vImp'){importMd(e.target.files);e.target.value=''}});
{const ds=drawSheet;drawSheet=function(){if(SH==='ngraph'){drawGraph($('#shB'));return}ds()}}
document.addEventListener('click',e=>{if(e.target.closest('[data-sheet=ngraph]')){GSEL=-1;GAUTO=true}},true);
