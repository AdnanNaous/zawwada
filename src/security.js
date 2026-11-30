/* ---------- الأمان ---------- */
/* ١. تنظيف أي بيانات جاية من ملف أو مزامنة */
const BADK=new Set(['__proto__','constructor','prototype']);
function clean(v,d=0){if(d>12)return null;if(Array.isArray(v))return v.slice(0,5000).map(x=>clean(x,d+1));if(v&&typeof v==='object'){const o={};for(const k of Object.keys(v)){if(BADK.has(k)||k.length>200)continue;o[k]=clean(v[k],d+1)}return o}
  if(typeof v==='string')return v.length>2e6?v.slice(0,2e6):v;if(typeof v==='number')return isFinite(v)?v:0;return v}
const safeParse=t=>{if(typeof t!=='string'||t.length>30e6)throw new Error('big');return clean(JSON.parse(t))};
function cleanSettings(s){s=clean(s)||{};if(typeof s.name!=='string')s.name='';s.name=s.name.slice(0,60);if(s.about&&typeof s.about!=='string')s.about='';
  if(s.loc&&!(typeof s.loc.lat==='number'&&Math.abs(s.loc.lat)<=90&&typeof s.loc.lng==='number'&&Math.abs(s.loc.lng)<=180&&Math.abs(+s.loc.tz)<=14))s.loc=null;if(s.city&&!CITIES[s.city])s.city='';return s}
{const imp0=importBackup;importBackup=function(tx,fresh){let o;try{o=safeParse(tx)}catch(e){return -1}if(o&&o.data&&o.app==='zawwada')o=o.data;if(o&&o.settings)o.settings=cleanSettings(o.settings);
  if(o&&o.notes&&!Array.isArray(o.notes.items))o.notes.items=[];if(o&&o.notes)o.notes.items=(o.notes.items||[]).filter(n=>n&&typeof n.txt==='string'&&typeof n.id==='string');return imp0(JSON.stringify(o),fresh)}}

/* ٢. تشفير النسخة الاحتياطية بكلمة سر (AES-256-GCM + PBKDF2) */
const b64=u=>btoa(String.fromCharCode(...new Uint8Array(u))),ub64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
async function pkey(pass,salt,it=310000){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pass),'PBKDF2',false,['deriveKey']);return crypto.subtle.deriveKey({name:'PBKDF2',salt,iterations:it,hash:'SHA-256'},k,{name:'AES-GCM',length:256},false,['encrypt','decrypt'])}
async function encText(txt,pass){const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12)),k=await pkey(pass,salt);
  const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv},k,new TextEncoder().encode(txt));
  return JSON.stringify({'زوّادة':'نسخة احتياطية مشفّرة','كيف ترجعها':'افتح زوّادة ← استرجاع من ملف، ثم اكتب كلمة المرور التي اخترتها.','ملاحظة':'لا يمكن لأحد قراءة هذا الملف دون كلمة المرور، ولا حتى نحن.',app:'zawwada',v:3,enc:{alg:'AES-GCM-256/PBKDF2-SHA256',it:310000,salt:b64(salt),iv:b64(iv),data:b64(ct)}},null,1)}
async function decText(o,pass){const e=o.enc,k=await pkey(pass,ub64(e.salt),e.it||310000);return new TextDecoder().decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:ub64(e.iv)},k,ub64(e.data)))}
/* نافذة كلمة السر */
function askPass(title,confirm2,minL=8){return new Promise(res=>{const o=document.createElement('div');o.id='pwbox';o.innerHTML=`<div class="pw"><div class="pwi"><i class="ii ii-key"></i></div><h3>${title}</h3><input type="password" id="pw1" placeholder="كلمة المرور" autocomplete="new-password" maxlength="128"${minL<8?' inputmode="numeric"':''}>${confirm2?`<input type="password" id="pw2" placeholder="تأكيد كلمة المرور" autocomplete="new-password" maxlength="128"${minL<8?' inputmode="numeric"':''}>`:''}<p class="note" id="pwm">${confirm2?(minL>=8?'8 أحرف على الأقل. احفظها جيداً، فإذا نسيتها لن نتمكن من استرجاع النسخة.':''):''}</p><div class="chips" style="justify-content:center"><button class="pill" id="pwx">إلغاء</button><button class="pill pri" id="pwok">موافق</button></div></div>`;document.body.appendChild(o);
  const done=v=>{o.remove();res(v)};setTimeout(()=>$('#pw1').focus(),50);
  o.querySelector('#pwx').onclick=()=>done(null);const ok=()=>{const a=$('#pw1').value,b=confirm2?$('#pw2').value:a;if(confirm2&&a.length<minL){$('#pwm').textContent='يجب إدخال '+minL+' أحرف على الأقل';return}if(a!==b){$('#pwm').textContent='كلمتا المرور غير متطابقتين';return}if(!a)return;done(a)};
  o.querySelector('#pwok').onclick=ok;o.addEventListener('keydown',e=>{if(e.key==='Enter')ok();if(e.key==='Escape')done(null)})})}
/* كل طرق الحفظ بتمر من هون */
async function backupText(){const t=JSON.stringify(backupDoc(),null,1);if(!UI().enc)return t;const p=await askPass('شفّر نسختك بكلمة مرور',true);if(!p)throw new Error('cancel');return encText(t,p)}
shareBackup=async function(){let txt;try{txt=await backupText()}catch(e){return}const name=bkName(),f=new File([txt],name,{type:'application/json'});
  if(CANDIR&&G.dirName){const h=await idb('get');try{if(h&&(await h.requestPermission({mode:'readwrite'}))==='granted'){const fh=await h.getFileHandle(name,{create:true}),w=await fh.createWritable();await w.write(txt);await w.close();G.lastOut=Date.now();saveG();toast('تم الحفظ في «'+G.dirName+'» ✓');return}}catch(e){}}
  try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:'نسخة زوّادة الاحتياطية'});G.lastOut=Date.now();saveG();toast('تمت المشاركة ✓');return}}catch(e){if(e&&e.name==='AbortError')return}
  if(await saveFile(name,new Blob([txt],{type:'application/json'}))){G.lastOut=Date.now();saveG()}};
{const st0=saveTo;saveTo=async function(k){if(k==='dl'||k==='copy'){let txt;try{txt=await backupText()}catch(e){return}G.dest=k;saveG();
  if(k==='copy'){try{await navigator.clipboard.writeText(txt);toast('تم النسخ ✓');G.lastOut=Date.now();saveG()}catch(e){toast('تعذّر النسخ')}return}
  if(await saveFile(bkName(),new Blob([txt],{type:'application/json'}))){G.lastOut=Date.now();saveG()}return}return st0(k)}}
/* الاسترجاع: بيفهم النسخ المشفرة */
async function importAny(tx,fresh){let o;try{o=safeParse(tx)}catch(e){return -1}if(o&&o.app==='zawwada'&&o.enc){for(let i=0;i<3;i++){const p=await askPass(i?'كلمة المرور غير صحيحة، حاول مرة أخرى':'هذه النسخة مشفّرة. أدخل كلمة المرور');if(!p)return -2;try{return importBackup(await decText(o,p),fresh)}catch(e){}}return -3}return importBackup(tx,fresh)}
document.addEventListener('change',async e=>{const t=e.target;if(!(t.id==='restore'||t.id==='onbRestore')||!t.files||!t.files[0])return;e.stopImmediatePropagation();const fresh=t.id==='onbRestore',f=t.files[0];t.value='';
  if(f.size>30e6){toast('حجم الملف كبير جداً');return}const n=await importAny(await f.text(),fresh);if(n===-2)return;if(n<0){toast(n===-3?'كلمة المرور غير صحيحة':'هذا الملف ليس نسخة من زوّادة');return}
  if(fresh){G.onb=1;saveG();closeSheet();applyLoc();load();renderAll();celebrate('تم استرجاع بياناتك'+(G.name?' يا '+G.name:'')+' ('+n+' يوم)')}else{toast('تم استرجاع '+n+' يوم ✓');load();renderAll()}},true);

/* ٣. قفل التطبيق: رمز سري و/أو بصمة */
let LOCKED=false,hidAt=0,fails=0,waitTill=0,pinBuf='';
async function pinHash(pin,salt){const k=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);return b64(await crypto.subtle.deriveBits({name:'PBKDF2',salt:ub64(salt),iterations:210000,hash:'SHA-256'},k,256))}
function lockUI(){if(!G.lock||LOCKED)return;LOCKED=true;pinBuf='';let o=$('#lock');if(!o){o=document.createElement('div');o.id='lock';document.body.appendChild(o)}
  o.innerHTML=`<div class="lk-in"><img src="${ICON}" alt=""><h3>زوّادة مقفلة</h3><div class="dots" id="lkD">${'<i></i>'.repeat(G.lock.len||4)}</div><p class="note" id="lkM"></p>
  <div class="pad">${[1,2,3,4,5,6,7,8,9,'bio',0,'del'].map(k=>k==='bio'?(G.lock.bio?'<button data-k="bio" aria-label="بصمة"><i class="ii ii-finger"></i></button>':'<span></span>'):k==='del'?'<button data-k="del" aria-label="حذف">⌫</button>':`<button data-k="${k}">${k}</button>`).join('')}</div>
  <button class="lk-forgot" id="lkF">نسيت الرمز؟</button></div>`;o.classList.add('on');document.body.classList.add('locked');
  o.onclick=async e=>{const b=e.target.closest('[data-k]');if(b){const k=b.dataset.k;if(k==='bio'){bioUnlock();return}if(k==='del'){pinBuf=pinBuf.slice(0,-1)}else if(pinBuf.length<(G.lock.len||4))pinBuf+=k;drawDots();if(pinBuf.length===(G.lock.len||4))tryPin();return}
    if(e.target.id==='lkF'){const m=$('#lkM');if(!m.dataset.f){m.dataset.f=1;m.innerHTML='الحل الوحيد: حذف كل بيانات زوّادة على هذا الجهاز، ثم استرجاع نسخة احتياطية. <button class="pill sm" id="lkWipe">حذف كل البيانات</button>';return}}
    if(e.target.id==='lkWipe'){if(e.target.textContent!=='هل أنت متأكد؟ اضغط مرة أخرى'){e.target.textContent='هل أنت متأكد؟ اضغط مرة أخرى';return}try{Object.keys(localStorage).filter(k=>k.startsWith('yawmi:')).forEach(k=>localStorage.removeItem(k))}catch(x){}location.reload()}};
  addEventListener('keydown',lockKeys);if(G.lock.bio)setTimeout(bioUnlock,350)}
function lockKeys(e){if(!LOCKED)return;if(/^\d$/.test(e.key)&&pinBuf.length<(G.lock.len||4)){pinBuf+=e.key;drawDots();if(pinBuf.length===(G.lock.len||4))tryPin()}else if(e.key==='Backspace'){pinBuf=pinBuf.slice(0,-1);drawDots()}}
function drawDots(){const d=$('#lkD');if(d)[...d.children].forEach((i,n)=>i.classList.toggle('f',n<pinBuf.length))}
async function tryPin(){if(Date.now()<waitTill){$('#lkM').textContent='انتظر '+Math.ceil((waitTill-Date.now())/1000)+' ثانية';pinBuf='';drawDots();return}
  if(await pinHash(pinBuf,G.lock.salt)===G.lock.hash){unlock();return}fails++;pinBuf='';const d=$('#lkD');d.classList.remove('shake');void d.offsetWidth;d.classList.add('shake');if(navigator.vibrate)navigator.vibrate([40,40,40]);
  if(fails>=5){waitTill=Date.now()+Math.min(300,30*2**(fails-5))*1000;$('#lkM').textContent='محاولات خاطئة كثيرة. انتظر قليلاً ثم حاول مجدداً'}else $('#lkM').textContent='الرمز غير صحيح';setTimeout(drawDots,350)}
function unlock(){LOCKED=false;fails=0;const o=$('#lock');if(o){o.classList.add('out');setTimeout(()=>{o.classList.remove('on','out')},500)}document.body.classList.remove('locked');removeEventListener('keydown',lockKeys)}
async function bioUnlock(){try{const c=await navigator.credentials.get({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),allowCredentials:[{type:'public-key',id:ub64(G.lock.bio)}],userVerification:'required',timeout:60000}});if(c)unlock()}catch(e){}}
async function bioSetup(){try{const c=await navigator.credentials.create({publicKey:{challenge:crypto.getRandomValues(new Uint8Array(32)),rp:{name:'زوّادة'},user:{id:crypto.getRandomValues(new Uint8Array(16)),name:'zawwada',displayName:G.name||'زوّادة'},pubKeyCredParams:[{type:'public-key',alg:-7},{type:'public-key',alg:-257}],authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'discouraged'},timeout:60000}});
  if(c){G.lock.bio=b64(c.rawId);saveG();toast('تم تفعيل البصمة');return true}}catch(e){toast('جهازك لا يدعم البصمة هنا')}return false}
async function setPin(){const p=await askPass('اختر رمزاً من 4 أو 6 أرقام',true,4).catch(()=>null);if(p==null)return;if(!/^\d{4}$|^\d{6}$/.test(p)){toast('يجب أن يتكون الرمز من 4 أو 6 أرقام');return}
  const salt=b64(crypto.getRandomValues(new Uint8Array(16)));G.lock={salt,hash:await pinHash(p,salt),len:p.length,after:3,bio:null};saveG();toast('تم تفعيل القفل');if(SH)drawSheet()}
document.addEventListener('visibilitychange',()=>{if(document.hidden)hidAt=Date.now();else if(G.lock&&hidAt&&Date.now()-hidAt>(G.lock.after??3)*60e3)lockUI()});
if(G.lock&&G.onb)lockUI();
/* بالإعدادات: صفحة الصلاحيات فيها الأمان */
{const dp=drawPerms;drawPerms=function(B){dp(B);const L=G.lock;B.insertAdjacentHTML('afterbegin',`<h4 style="margin:0 0 6px"><i class="ii ii-shield"></i> الأمان</h4>
  <div class="prm"><i><i class="ii ii-lock"></i></i><div><b>قفل التطبيق</b><small>رمز سري عند فتح زوّادة أو العودة إليها بعد ${L?L.after??3:3} دقائق</small></div><span>${L?'<button class="pill sm" id="lkOff">إيقاف</button>':'<button class="pill sm pri" id="lkOn">تفعيل</button>'}</span></div>
  ${L&&window.PublicKeyCredential?`<div class="prm"><i><i class="ii ii-finger"></i></i><div><b>فتح بالبصمة أو الوجه</b><small>Face ID، بصمة الإصبع، Windows Hello</small></div><span>${L.bio?'<b style="color:var(--ok)">مفعّل ✓</b>':'<button class="pill sm" id="bioOn">تفعيل</button>'}</span></div>`:''}
  <div class="prm"><i><i class="ii ii-key"></i></i><div><b>شفّر النسخ الاحتياطية</b><small>بكلمة مرور (AES-256)، فلا يستطيع أحد قراءة الملف</small></div><span><button class="pill sm${UI().enc?' pri':''}" id="encT">${UI().enc?'مفعّل ✓':'تفعيل'}</button></span></div>
  <p class="note" style="margin:6px 0 14px">بياناتك لا تغادر جهازك أبداً إلا إذا أرسلتها بنفسك. لا خوادم، ولا إعلانات، ولا تتبّع.</p>`)}}
$('#shB').addEventListener('click',async e=>{if(SH!=='perms')return;const id=(e.target.closest('button[id]')||{}).id;
  if(id==='lkOn')setPin();if(id==='lkOff'){const b=$('#lkOff');if(b.textContent!=='هل أنت متأكد؟'){b.textContent='هل أنت متأكد؟';return}G.lock=null;saveG();drawSheet();toast('تم إيقاف القفل')}
  if(id==='bioOn'){if(await bioSetup())drawSheet()}if(id==='encT'){UI().enc=!UI().enc;saveG();drawSheet()}});
/* الروابط الخارجية بدون ما نكشف شي */
document.addEventListener('click',e=>{const a=e.target.closest('a[target=_blank]');if(a)a.rel='noopener noreferrer'},true);
