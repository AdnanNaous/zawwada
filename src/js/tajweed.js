/* ===== وضع التجويد: تلوين أحكام التجويد على نص المصحف نفسه (رواية حفص، الرسم العثماني من تنزيل) =====
   المحرّك بيقرأ علامات الضبط اللي بمصحف المدينة نفسها، فما في تخمين:
   · النون الساكنة المُظهرة عليها سكون، والمُخفاة أو المُدغمة بلا سكون، والإقلاب عليها ميم صغيرة (ۢ / ۭ).
   · الحرف اللي ما بيُلفظ عليه صفر مستدير (۟)، وهمزة الوصل (ٱ)، واللام الشمسية بلا حركة وبعدها حرف مشدّد.
   · المد الزائد على حركتين عليه علامة المد (ٓ): متصل إذا بعده همز بنفس الكلمة، منفصل إذا خلصت الكلمة، لازم إذا بعده سكون أو شدّة.
   الألوان على العرف المشهور بمصاحف التجويد (مصحف دار المعرفة): الرمادي لما لا يُلفظ، الأخضر للغنّة،
   الأزرق للقلقلة، ودرجات الأحمر والبرتقالي للمدود. (تفخيم الراء ما لوّناه لأن أحكامه بتحتاج سياق أوسع من علامات الضبط.) */
const TJ_RULES=[
  ['sil','لا يُلفظ','همزة الوصل، اللام الشمسية، والحروف اللي عليها صفر مستدير'],
  ['gh','غنّة وإخفاء وإدغام بغنّة وإقلاب','تُمدّ الغنّة بمقدار حركتين'],
  ['qq','قلقلة','ق ط ب ج د الساكنة، وعند الوقف'],
  ['ml','مد لازم','6 حركات'],
  ['mw','مد واجب متصل','4 أو 5 حركات'],
  ['mj','مد جائز','منفصل وعارض للسكون ومد اللين: 2 أو 4 أو 6']];
const TJ_MARK=/[ؐ-ًؚ-ٰٟۖ-ۭ]/;
const TJ_HARAKA=/[ً-ِٰ]/;   /* فتحة ضمة كسرة وتنوين وألف خنجرية */
const TJ_TANWEEN=/[ً-ٍ]/;
const TJ_HAMZA='ءأإؤئ';
const TJ_IKHFA='تثجدذزسشصضطظفقك';
const TJ_THROAT='ءأإؤئهعحغخا';
/* النص → مقاطع: كل حرف مع علاماته، والفراغات وعلامات الوقف لحالها */
function tjSplit(t){const C=[];let cur=null;
  for(const ch of t){if(TJ_MARK.test(ch)&&cur&&cur.b!==' '){cur.m+=ch;continue}
    cur={b:ch,m:''};C.push(cur)}
  return C}
const tjLetter=c=>c&&c.b!==' '&&!TJ_MARK.test(c.b)&&c.b!==' ';
function tjClassify(C){const n=C.length,cls=new Array(n).fill('');
  /* الحرف اللي بعده: بنفس الكلمة، أو أول حرف بالكلمة الجاية */
  const nextIn=i=>{const j=i+1;return j<n&&tjLetter(C[j])?j:-1};
  const nextAny=i=>{for(let j=i+1;j<n;j++){if(tjLetter(C[j]))return j}return -1};
  const nextWord=i=>{let j=i+1;while(j<n&&tjLetter(C[j]))j++;for(;j<n;j++)if(tjLetter(C[j]))return j;return -1};
  const prevIn=i=>{const j=i-1;return j>=0&&tjLetter(C[j])?j:-1};
  const has=(c,re)=>c&&re.test(c.m);
  const bare=c=>c&&!c.m.replace(/[ۖ-ۜ]/g,'');      /* بلا أي حركة ولا سكون */
  let lastL=-1;for(let i=n-1;i>=0;i--)if(tjLetter(C[i])){lastL=i;break}
  for(let i=0;i<n;i++){const c=C[i];if(!tjLetter(c))continue;const L=c.b,M=c.m;
    /* 1. ما لا يُلفظ */
    if(L==='ٱ'||/[۟۠]/.test(M)){cls[i]='sil';continue}
    if(L==='ل'&&bare(c)){const p=prevIn(i),q=nextIn(i);if(p>=0&&C[p].b==='ٱ'&&q>=0&&has(C[q],/ّ/)){cls[i]='sil';continue}}
    /* 2. المدود بعلامة المد */
    if(M.includes('ٓ')){
      const q=nextIn(i);
      if(!'اويى'.includes(L)&&!/[َ-ِٰ]/.test(M)){cls[i]='ml';continue}   /* حروف فواتح السور: الٓمٓ */
      if(q<0){cls[i]='mj';continue}
      if(TJ_HAMZA.includes(C[q].b)||C[q].m.includes('ٔ')){cls[i]='mw';continue}
      if(/[ّْ]/.test(C[q].m)||bare(C[q])){cls[i]='ml';continue}
      cls[i]='mw';continue}
    /* آخر حرف بالآية: الحكم حكم الوقف (قلقلة كبرى إذا من قطب جد، وما في إخفاء ولا إقلاب للتنوين) */
    if(i===lastL){if('قطبجد'.includes(L))cls[i]='qq';else if((L==='ن'||L==='م')&&M.includes('\u0651'))cls[i]='gh';continue}
    /* 3. الغنّة: النون والميم المشدّدتان */
    if((L==='ن'||L==='م')&&M.includes('ّ')){cls[i]='gh';continue}
    /* 4. النون الساكنة بلا سكون مكتوب = إخفاء أو إدغام أو إقلاب */
    if(L==='ن'&&!/[َ-ًْ-ٍٰ]/.test(M)){
      if(/[ۭۢ]/.test(M)){cls[i]='gh';continue}
      const q=nextAny(i);if(q>=0){const N=C[q].b;
        if('يونم'.includes(N)){cls[i]='gh';continue}
        if('لر'.includes(N)){cls[i]='sil';continue}
        if(TJ_IKHFA.includes(N)){cls[i]='gh';continue}}}
    /* 5. التنوين قبل حروف الإخفاء والإدغام بغنّة والإقلاب */
    if(TJ_TANWEEN.test(M)){
      if(/[ۭۢ]/.test(M)){cls[i]='gh';continue}
      const q=nextWord(i);if(q>=0){const N=C[q].b;if('يونم'.includes(N)||TJ_IKHFA.includes(N)){cls[i]='gh';continue}}}
    /* 6. الميم الساكنة: إخفاء شفوي قبل الباء */
    if(L==='م'&&!/[ً-ْٰ]/.test(M)){const q=nextAny(i);if(q>=0&&C[q].b==='ب'){cls[i]='gh';continue}}
    /* 7. القلقلة: الساكنة وسط الآية (آخر الآية فوق) */
    if('قطبجد'.includes(L)&&M.includes('ْ')){cls[i]='qq';continue}
  }
  /* 8. آخر الآية: مد عارض للسكون أو مد لين قبل الحرف الأخير */
  if(lastL>0){let p=lastL-1;while(p>=0&&!tjLetter(C[p]))p--;
    if(p>0&&!cls[p]){const P=C[p],pp=prevIn(p),pv=pp>=0?C[pp].m:'';
      const madd=(P.b==='ا'&&bare(P)&&/َ/.test(pv))||(P.b==='و'&&bare(P)&&/ُ/.test(pv))||(P.b==='ي'&&bare(P)&&/ِ/.test(pv))||(P.m.includes('ٰ')&&!/[ّْ]/.test(C[lastL].m));
      const leen=('وي'.includes(P.b)&&P.m.includes('ْ')&&/َ/.test(pv));
      if(madd||leen)cls[P.m.includes('ٰ')?p:p]='mj'}}
  return cls}
/* المقاطع → HTML ملوّن (نفس النص حرفياً؛ بس كل حكم بـ span) */
function tjHtml(t){const C=tjSplit(t),K=tjClassify(C);let h='',open='';
  for(let i=0;i<C.length;i++){const k=K[i],s=esc(C[i].b+C[i].m);
    if(k!==open){if(open)h+='</b>';if(k)h+=`<b class="tj-${k}">`;open=k}h+=s}
  return h+(open?'</b>':'')}
if(typeof module!=='undefined')module.exports={tjSplit,tjClassify,tjHtml};
else{
/* ===== الربط مع المصحف ===== */
if(typeof ICONS!=='undefined'&&!ICONS.qrep)ICONS.qrep='<path d="M17 2.5l3 3-3 3"/><path d="M4 11.5v-1a5 5 0 0 1 5-5h11"/><path d="M7 21.5l-3-3 3-3"/><path d="M20 12.5v1a5 5 0 0 1-5 5H4"/>';
const TJ_EX={sil:'ٱلشَّمْسِ',gh:'إِنَّ',qq:'أَحَدٌ',ml:'الٓمٓ',mw:'السَّمَآءِ',mj:'بِمَآ أُنزِلَ'};
/* لوحة الخط والألوان: مفتاح الوضع، ومفتاح الألوان لما يكون شغّال */
function tjPanel(){const on=!!G.qtj;
  return `<div class="qrs-c qtj-c"><div class="qtj-row"><span>وضع التجويد</span><button type="button" class="qtj-sw${on?' on':''}" data-qtj role="switch" aria-checked="${on}" aria-label="وضع التجويد"><i></i></button></div>
    <p class="qrs-tip">بيلوّن أحكام التجويد على نفس الصفحة، والضغط على آية بيورجيك أحكامها.</p>
    ${on?`<ul class="qtj-key">${TJ_RULES.map(([k,n,d])=>`<li><b class="tj-${k}">${TJ_EX[k]}</b><span><strong>${n}</strong><small>${d}</small></span></li>`).join('')}</ul>
    <p class="qrs-tip">التلوين آلي من علامات الضبط بمصحف المدينة، على عرف مصاحف التجويد الملوّنة. للتعلّم والمراجعة، والعمدة على التلقّي من شيخ متقن.</p>`:''}</div>`}
function tjRefill(){if(typeof QR==='undefined'||!QR.sl)return;for(const u of[...QR.fill])qFill(u,true);const sel=document.querySelector('#qr .qa.sel');if(sel)qrPick(null)}
/* شريط الآية: أحكام هالآية كشرائح، والضغط على وحدة بيبرزها بالآية ويشرحها */
{const p0=qrPick;qrPick=function(sp){const r=p0.apply(this,arguments);const el=document.querySelector('#qr');if(el)delete el.dataset.tjf;
  const b=document.querySelector('#qrMk');if(!sp||!b||!G.qtj)return r;
  const C=tjSplit(qBody(+sp.dataset.qs,+sp.dataset.qa)),K=tjClassify(C),n={};for(const k of K)if(k)n[k]=(n[k]||0)+1;
  const have=TJ_RULES.filter(([k])=>n[k]);if(!have.length)return r;
  (b.querySelector(':scope>.qrmk-h')||b).insertAdjacentHTML(b.querySelector(':scope>.qrmk-h')?'afterend':'afterbegin',`<div class="qtj-ay" role="group" aria-label="أحكام الآية">${have.map(([k,nm])=>`<button type="button" data-tjk="${k}" aria-pressed="false"><i class="tj-dot tj-${k}"></i>${k==='gh'?'غنّة':nm}</button>`).join('')}</div><p class="qtj-d" hidden></p>`);
  return r}}
document.addEventListener('click',e=>{const t=e.target;if(!t.closest||!t.closest('#qr'))return;
  if(t.closest('[data-qtj]')){G.qtj=!G.qtj;saveG();tjRefill();const b=document.querySelector('#qrS');if(b)qrSetDraw(b);toast(G.qtj?'وضع التجويد شغّال':'رجعنا للنص بلا ألوان');e.stopPropagation();return}
  const k=t.closest('[data-tjk]');if(k){e.stopPropagation();const el=document.querySelector('#qr'),on=k.getAttribute('aria-pressed')!=='true';
    k.parentNode.querySelectorAll('[data-tjk]').forEach(x=>x.setAttribute('aria-pressed','false'));const d=k.parentNode.nextElementSibling;
    if(on){k.setAttribute('aria-pressed','true');el.dataset.tjf=k.dataset.tjk;const R=TJ_RULES.find(x=>x[0]===k.dataset.tjk);if(d){d.hidden=false;d.innerHTML=`<b>${R[1]}</b> · ${R[2]}`}}
    else{delete el.dataset.tjf;if(d)d.hidden=true}return}
  if(t.closest('[data-qaurp]')){e.stopPropagation();const L=[1,2,3,5,0],i=(L.indexOf(G.qrep==null?1:G.qrep)+1)%L.length;G.qrep=L[i];saveG();QAU.rc=0;qauBar();
    toast(G.qrep===1?'بلا تكرار':G.qrep===0?'تكرار الآية بلا توقف':'كل آية '+G.qrep+' مرات');return}},true);
/* التكرار للحفظ والترتيل: الآية بتنعاد العدد المختار قبل ما ننتقل */
{const n0=qauNext;qauNext=function(){const R=G.qrep==null?1:G.qrep;
  if(QAU.on&&!QAU.bs&&QAU.el&&(R===0||R>1)){QAU.rc=(QAU.rc||0)+1;if(R===0||QAU.rc<R){QAU.el.currentTime=0;QAU.el.play().catch(()=>{});qauBar();return}}
  QAU.rc=0;return n0.apply(this,arguments)};
 const p0=qauPlay;qauPlay=function(s,a){if(s!==QAU.s||a!==QAU.a)QAU.rc=0;return p0.apply(this,arguments)};
 const b0=qauBar;qauBar=function(){const r=b0.apply(this,arguments);const b=document.querySelector('#qrAu');if(!b||b.querySelector('[data-qaurp]'))return r;
  const R=G.qrep==null?1:G.qrep,lab=R===1?'تكرار الآية':R===0?'تكرار بلا توقف':'تكرار '+R+' مرات';
  b.querySelector('[data-qaux]').insertAdjacentHTML('beforebegin',`<button type="button" class="qau-b rp${R!==1?' on':''}" data-qaurp aria-label="${lab}" title="${lab}">${I('qrep')}${R!==1?`<em>${R===0?'∞':R}</em>`:''}</button>`);return r}}
}
