const fs=require('fs');const A=JSON.parse(fs.readFileSync(process.argv[2])),B=JSON.parse(fs.readFileSync(process.argv[3]));
let tot=0,bad=0;const rep=[];
for(const st of Object.keys(A)){const a=A[st]||{},b=B[st]||{};const ks=new Set([...Object.keys(a),...Object.keys(b)]);const diffs=[];
  for(const k of ks){tot++;if(a[k]!==b[k]){bad++;diffs.push(k)}}if(diffs.length)rep.push([st,diffs.length,diffs.slice(0,4)])}
console.log('elements',tot,'differ',bad);for(const r of rep)console.log(r[0],r[1],r[2].map(x=>x.slice(-90)).join('\n   '));
