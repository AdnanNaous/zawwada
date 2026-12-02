/* ===== متصفح مدمج: بالكمبيوتر متصفح حقيقي بتبويبات وكوكيز محفوظة، وبأندرويد تبويب كروم داخل التطبيق ===== */
const BH_KEY='yawmi:bhist';
const bHist=()=>{try{return JSON.parse(localStorage.getItem(BH_KEY)||'[]')}catch(_){return[]}};
const bSave=h=>{try{localStorage.setItem(BH_KEY,JSON.stringify(h.slice(0,300)))}catch(_){}};
function bAdd(url,title){if(!/^https?:/.test(url))return;const h=bHist().filter(x=>x.u!==url);h.unshift({u:url,t:(title||url).slice(0,120),at:Date.now()});bSave(h)}
const toURL=q=>{q=String(q||'').trim();if(!q)return'';if(/^https?:\/\//i.test(q))return q;if(/^[\w-]+(\.[\w-]+)+(\/|$)/.test(q)&&!/\s/.test(q))return'https://'+q;return'https://www.google.com/search?q='+encodeURIComponent(q)};
function bOpen(q){const u=toURL(q);if(!u)return;
  if(NAT==='desktop'){go('browse');bTabNew(u);return}
  bAdd(u);if(NAT==='android'&&Capacitor.Plugins.Browser){Capacitor.Plugins.Browser.open({url:u,toolbarColor:'#2a2927',presentationStyle:'popover'}).catch(()=>window.open(u,'_blank'));return}
  window.open(u,'_blank','noopener')}
/* واجهة المتصفح (صفحة كاملة بالكمبيوتر، وصفحة بداية بالجوال والويب) */
let BT=[],BA=0;
function ensureBrowseView(){if($('#v-browse'))return;const s=document.createElement('section');s.className='view';s.id='v-browse';
  s.innerHTML=`<div class="bwrap"><div class="btabs" id="bTabs"></div><div class="bbar"><button type="button" class="bbtn" data-bnav="back" aria-label="رجوع">${I('chev')}</button><button type="button" class="bbtn fwd" data-bnav="fwd" aria-label="للأمام">${I('chev')}</button><button type="button" class="bbtn" data-bnav="reload" aria-label="تحديث">${I('swap')}</button><form id="bForm" class="bform"><input id="bUrl" type="text" dir="auto" autocomplete="off" spellcheck="false" placeholder="ابحث بقوقل أو اكتب رابط"></form><button type="button" class="bbtn" data-bnav="new" aria-label="تبويب جديد">${I('plus')}</button></div><div class="bstage" id="bStage"></div></div>`;
  (document.querySelector('main.wrap')||document.body).appendChild(s)}
function bStart(){const h=bHist().slice(0,12);return`<div class="bhome"><div class="bmark">${I('globe')}</div><h2>تصفّح من زوّادة</h2><form class="bform big" data-bstart><input id="bQ" type="search" dir="auto" placeholder="ابحث بقوقل أو اكتب رابط" autocomplete="off"></form>
  <div class="bquick">${[['قوقل','https://www.google.com'],['يوتيوب','https://www.youtube.com'],['ويكيبيديا','https://ar.wikipedia.org'],['المساحة السورية','https://syrian.zone'],['جَرد','https://jard.chat'],['الدرر السنية','https://dorar.net']].map(([n,u])=>`<button type="button" data-bgo="${u}">${n}</button>`).join('')}</div>
  ${h.length?`<h4 class="nth">${I('clock')} آخر ما تصفحته</h4><ul class="bhist">${h.map(x=>`<li><button type="button" data-bgo="${esc(x.u)}"><b>${esc(x.t)}</b><small dir="ltr">${esc(x.u.replace(/^https?:\/\/(www\.)?/,'').slice(0,60))}</small></button></li>`).join('')}</ul><button type="button" class="pill sm" data-bclr>امسح السجل</button>`:''}</div>`}
function bRender(){ensureBrowseView();const tabs=$('#bTabs'),st=$('#bStage');if(!tabs)return;
  if(NAT!=='desktop'){tabs.hidden=true;$('.bbar').hidden=true;st.innerHTML=bStart();return}
  if(!BT.length){st.innerHTML=bStart();tabs.innerHTML='';$('#bUrl').value='';return}
  tabs.innerHTML=BT.map((t,i)=>`<button type="button" class="btab${i===BA?' on':''}" data-btab="${i}"><span>${esc(t.title||'تبويب')}</span><i data-bclose="${i}" aria-label="سكّر">×</i></button>`).join('')+`<button type="button" class="btab add" data-bnav="new">${I('plus')}</button>`;
  BT.forEach((t,i)=>{t.wv.style.display=i===BA?'flex':'none'});const a=BT[BA];if(a&&document.activeElement!==$('#bUrl'))$('#bUrl').value=a.url||''}
function bTabNew(u){ensureBrowseView();const st=$('#bStage');if(!BT.length)st.innerHTML='';
  const wv=document.createElement('webview');wv.setAttribute('partition','persist:zw-browser');wv.setAttribute('allowpopups','');wv.className='bwv';wv.src=u||'https://www.google.com';st.appendChild(wv);
  const t={wv,url:u,title:'جارٍ التحميل…'};BT.push(t);BA=BT.length-1;
  wv.addEventListener('page-title-updated',e=>{t.title=e.title;bRender();bAdd(t.url,t.title)});
  wv.addEventListener('did-navigate',e=>{t.url=e.url;bRender();bAdd(e.url,t.title)});wv.addEventListener('did-navigate-in-page',e=>{if(e.isMainFrame){t.url=e.url;bRender()}});
  wv.addEventListener('new-window',e=>{bTabNew(e.url)});bRender()}
document.addEventListener('submit',e=>{const f=e.target;if(f.id==='bForm'){e.preventDefault();const u=toURL($('#bUrl').value);if(!u)return;if(NAT==='desktop'&&BT[BA]){BT[BA].wv.src=u}else bOpen(u)}
  else if(f.matches('[data-bstart]')){e.preventDefault();bOpen($('#bQ').value)}});
document.addEventListener('click',e=>{const t=e.target;if(!t.closest('#v-browse'))return;
  const g=t.closest('[data-bgo]');if(g){bOpen(g.dataset.bgo);return}
  const cl=t.closest('[data-bclose]');if(cl){const i=+cl.dataset.bclose;BT[i].wv.remove();BT.splice(i,1);BA=Math.max(0,Math.min(BA,BT.length-1));bRender();e.stopPropagation();return}
  const tb=t.closest('[data-btab]');if(tb){BA=+tb.dataset.btab;bRender();return}
  const n=t.closest('[data-bnav]');if(n){const a=BT[BA],k=n.dataset.bnav;if(k==='new'){bTabNew('https://www.google.com');return}if(!a)return;try{if(k==='back'&&a.wv.canGoBack())a.wv.goBack();if(k==='fwd'&&a.wv.canGoForward())a.wv.goForward();if(k==='reload')a.wv.reload()}catch(_){}}
  if(t.closest('[data-bclr]')){bSave([]);bRender();toast('مسحنا السجل')}});
/* التسجيل بالتنقل والقائمة الجانبية و«المزيد» */
ensureBrowseView();
try{VIEWS.push&&!VIEWS.includes('browse')&&VIEWS.push('browse');TABOF.browse='more'}catch(_){}
{const g0=go;go=function(v){if(v==='browse'){ensureBrowseView();bRender()}return g0(v)}}
try{SBALL.browse=['المتصفح','globe',()=>go('browse')];const u=SBC();if(!u.sbi.some(x=>x[0]==='browse'))u.sbi.splice(Math.min(6,u.sbi.length),0,['browse',NAT==='desktop'?1:0]);renderSb()}catch(_){}
{const m=document.querySelector('#v-more .menu .mgb');if(m&&!document.querySelector('#v-more [data-go=browse]')){const b=document.createElement('button');b.dataset.go='browse';b.innerHTML=`${svgI?svgI('globe'):''}<span class="mt">المتصفح<small>${NAT==='desktop'?'تبويبات وسجل وحفظ تسجيل الدخول':'ابحث بقوقل وافتح المواقع، مع سجل'}</small></span>${svgI?svgI('chev'):''}`;m.prepend(b)}}
