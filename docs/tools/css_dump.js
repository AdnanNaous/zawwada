/* Dump computed styles of every element for many app states. ROOT env selects build. Output JSON to argv[2]. */
const {open,chromium}=require('./shot.js');const fs=require('fs');
const VIEWS=['today','din','gym','food','stats','more','hisn','notes','guide','links','wiki','life','fatla','mushaf','yawm'];
const SHEETS=['notif','alarms','settings','water','khatma','year','morning','work','journal','apps','game','wird','dinord'];
const DUMP=([sel,detail])=>{const root=document.querySelector(sel);if(!root)return null;const names=[...getComputedStyle(document.body)].filter(n=>!/^(transition|animation)/.test(n)).sort();const out={};
  const h=str=>{let h1=0xdeadbeef,h2=0x41c6ce57;for(let i=0;i<str.length;i++){const c=str.charCodeAt(i);h1=Math.imul(h1^c,2654435761);h2=Math.imul(h2^c,1597334677)}h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);return (h2>>>0).toString(36)+(h1>>>0).toString(36)};
  const walk=(el,path)=>{const cs=getComputedStyle(el);const parts=[];for(const n of names)parts.push(n+':'+cs.getPropertyValue(n));
    for(const ps of ['::before','::after']){const c2=getComputedStyle(el,ps);if(c2.content&&c2.content!=='none')for(const n of names)parts.push(ps+n+':'+c2.getPropertyValue(n))}
    if(detail){if(detail.includes(path))out[path]=parts}else out[path]=h(parts.join(';'));
    if(cs.display==='none')return;let k=0;for(const c of el.children){walk(c,path+'>'+c.tagName.toLowerCase()+(c.id?'#'+c.id:'')+(c.classList[0]?'.'+c.classList[0]:'')+':'+(k++))}};
  walk(root,sel);return out};
const EV=async(p,f,a)=>{for(let t=0;t<3;t++){try{return await p.evaluate(f,a)}catch(e){console.log('retry',String(e.message).slice(0,80));await p.waitForTimeout(1500)}}return null};
(async()=>{const b=await chromium.launch();const R={};process.env.FAKE='2026-12-06T09:00:00+03:00';
for(const [W,H] of [[390,844],[1440,900]])for(const TH of ['dark','light']){process.env.TOUCH=W<1024?'1':'';
 const {p,ctx,errs}=await open(b,{width:W,height:H},{'yawmi:set':JSON.stringify({onb:1,setupDone:1,name:'x',plan:true,city:'ruh',ui:{th:TH,fx:'full'}})});
 await p.emulateMedia({reducedMotion:'reduce'});await p.addStyleTag({content:'*,*::before,*::after{animation-play-state:paused!important;caret-color:transparent!important}'});
 for(const v of VIEWS){await EV(p,v=>{try{closeSheet()}catch(_){}go(v)},v);await p.waitForTimeout(700);
   R[`${W}/${TH}/view:${v}`]=await EV(p,DUMP,['body']);console.log(W,TH,v,p.url())}
 await p.evaluate(()=>go('today'));await p.waitForTimeout(400);
 for(const s of SHEETS){await EV(p,s=>openSheet(s),s);await p.waitForTimeout(600);R[`${W}/${TH}/sheet:${s}`]=await EV(p,DUMP,['#sheet']);await EV(p,()=>closeSheet());await p.waitForTimeout(250)}
 await p.evaluate(()=>{go('mushaf');setTimeout(()=>qrOpen(355),50)});await p.waitForTimeout(2200);R[`${W}/${TH}/reader`]=await p.evaluate(DUMP,['#qr']);
 await ctx.close()}
await b.close();fs.writeFileSync(process.argv[2],JSON.stringify(R));console.log('states',Object.keys(R).length)})();
