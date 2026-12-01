/* ===== مركز الإشعارات: كل التنبيهات بمكان واحد داخل «المزيد» ===== */
function NT(){G.nt=Object.assign({adhan:true,pk:PK.slice(),adhM:false,adhE:false,wird:null,water:false,gym:null},G.nt||{});return G.nt}
/* احترام اختيارات الصلاة: نعلّم الصلوات المطفأة كأنها نُبّهت */
{const pa=prayerAlert;prayerAlert=function(){const n=NT(),tk=todayKey();for(const p of PK){if(!n.adhan||!n.pk.includes(p))ALERTED.add(tk+p);if(!n.pk.includes(p))ALERTED.add('pre'+p+tk)}pa()}}
function ntCheck(){if(typeof VK==='undefined'||VK!==todayKey())return;const n=NT(),nm=nowM(),tk=todayKey();
  const fire=(key,at,t,s)=>{if(at==null||isNaN(at))return;const k='nt'+key+tk;if(nm>=at&&nm<at+3&&!ALERTED.has(k)){ALERTED.add(k);showAlert(t,s);try{navigator.vibrate&&navigator.vibrate([200,100,200])}catch(_){}}};
  if(n.adhM)fire('am',P.fajr+30,'أذكار الصباح','دقيقتين تحصّن فيهن يومك.');
  if(n.adhE)fire('pm',P.asr+30,'أذكار المساء','خذ نفَس واقرأ أذكار المساء.');
  if(n.wird!=null&&!(S.c&&S.c.pages))fire('wd',n.wird,'وردك من القرآن','ولو صفحة، المهم ما ينقطع.');
  if(n.water){const T1=targets()||{water:2500},ml=(S.c&&S.c.waterMl)||0;for(const h of[10,12,14,16,18,20])if(ml<T1.water*Math.min(1,(h-8)/13))fire('w'+h,h*60,'اشرب ماء','سجّلت '+(ml/1000).toFixed(1)+' لتر من '+(T1.water/1000).toFixed(1))}
  if(n.gym!=null){let td=null;try{td=spToday()}catch(_){}const done=S.sp&&S.sp.done;if(td&&!td.rest&&!done)fire('gy',n.gym,'وقت التمرين',(td.day&&td.day.n?td.day.n+' · ':'')+'جهّز نفسك، أول خمس دقايق أصعب شي.')}}
setInterval(ntCheck,30000);
const permTxt=()=>!('Notification' in window)?['غير مدعومة في هذا المتصفح','off']:Notification.permission==='granted'?['مفعّلة','ok']:Notification.permission==='denied'?['محظورة من المتصفح','bad']:['غير مفعّلة بعد','off'];
const ntT=(on,attr,lab)=>`<button type="button" class="pill sm tgl${on?' pri':''}" ${attr} aria-pressed="${!!on}" aria-label="${lab}">${on?'مفعّل':'متوقف'}</button>`;
const toV2=m=>m==null?'':String(Math.floor(m/60)%24).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
function drawNotif(B){$('#shT').textContent='الإشعارات والتنبيهات';const n=NT(),[pt,pc]=permTxt(),R=reminders(),on=R.filter(r=>r.on).length;
  B.innerHTML=`<div class="ntst ${pc}"><span class="ntic">${I('bell')}</span><div><b>إشعارات النظام: ${pt}</b><small>${pc==='bad'?'فعّلها من إعدادات المتصفح ← الموقع ← الإشعارات':'تحتاجها ليوصلك التنبيه والتطبيق بالخلفية'}</small></div>
    ${pc==='off'&&'Notification' in window?'<button type="button" class="pill pri sm" data-ntperm>فعّل</button>':''}</div>
  ${pc!=='ok'?`<p class="note ntwarn">${I('help')} بدون السماح، التنبيهات تطلع بس وزوّادة مفتوحة قدامك (صوت ونافذة داخل التطبيق)، وما يوصلك إشعار على الشاشة المقفولة.</p>`:''}
  <div class="ntrow"><button type="button" class="pill sm" data-nttest>${I('send')} جرّب تنبيه</button><button type="button" class="pill sm" data-ntsnd>${I('bell')} اسمع الصوت</button></div>
  <div class="ntit"><div><b>صوت التنبيه</b><small>نغمة هادئة مع كل تنبيه</small></div>${ntT(G.snd!==false,'data-nt="snd"','صوت التنبيه')}</div>
  <h4 class="nth">${I('mosque')} الصلاة</h4>
  <div class="ntit"><div><b>تنبيه عند الأذان</b><small>مع صوت هادئ واهتزاز</small></div>${ntT(n.adhan,'data-nt="adhan"','تنبيه عند الأذان')}</div>
  <div class="ntit"><div><b>تنبيه قبل الصلاة</b><small>عشان تلحق تتوضأ</small></div><div class="seg ntseg">${[0,5,10,15,20].map(v=>`<button type="button" data-ntpre="${v}" class="${(G.preP||0)===v?'on':''}">${v?v+' د':'لا'}</button>`).join('')}</div></div>
  <p class="ntpkh">التنبيه يشمل هالصلوات (اضغط لتشيل أو ترجّع):</p><div class="ntpk">${PK.map(p=>`<button type="button" class="pill sm${n.pk.includes(p)?' pri':''}" data-ntpk="${p}">${PN[p]} <small>${fmt(P[p])}</small></button>`).join('')}</div>
  <h4 class="nth">${I('beads')} الأذكار والقرآن</h4>
  <div class="ntit"><div><b>أذكار الصباح</b><small>بعد الفجر بنص ساعة · ${fmt(P.fajr+30)}</small></div>${ntT(n.adhM,'data-nt="adhM"','أذكار الصباح')}</div>
  <div class="ntit"><div><b>أذكار المساء</b><small>بعد العصر بنص ساعة · ${fmt(P.asr+30)}</small></div>${ntT(n.adhE,'data-nt="adhE"','أذكار المساء')}</div>
  <div class="ntit"><div><b>الورد اليومي</b><small>${n.wird!=null?'يذكّرك إذا ما قرأت بعد':'اختر الوقت وفعّله'}</small></div><span class="nttm"><input type="time" id="ntWird" value="${toV2(n.wird??(P.isha+30)%1440)}" aria-label="وقت تذكير الورد">${ntT(n.wird!=null,'data-nt="wird"','تذكير الورد')}</span></div>
  <div class="ntit"><div><b>ذكر خفيف كل ساعتين</b><small>على الكمبيوتر لما يكون التطبيق مصغّر</small></div>${ntT(UI().edgeN,'data-nt="edgeN"','ذكر كل ساعتين')}</div>
  <h4 class="nth">${I('activity')} الصحة</h4>
  <div class="ntit"><div><b>الماء</b><small>كل ساعتين من 10 الصبح، بس إذا كنت متأخر عن هدفك</small></div>${ntT(n.water,'data-nt="water"','تذكير الماء')}</div>
  <div class="ntit"><div><b>التمرين</b><small>بأيام التمرين فقط، وإذا ما خلّصت</small></div><span class="nttm"><input type="time" id="ntGym" value="${toV2(n.gym??1020)}" aria-label="وقت تذكير التمرين">${ntT(n.gym!=null,'data-nt="gym"','تذكير التمرين')}</span></div>
  <h4 class="nth">${I('alarm')} منبّهاتي</h4>
  <button type="button" class="ntlink" data-sheet="alarms"><span><b>منبّهاتك الخاصة</b><small>${R.length?on+' مفعّل من '+R.length:'أضف منبّه للدواء، المذاكرة، قيام الليل…'}</small></span>${I('chev')}</button>
  <button type="button" class="ntlink" data-sheet="ics"><span><b>أضف الصلوات لتقويم جوالك</b><small>تنبيهات تشتغل حتى لو زوّادة مسكّرة</small></span>${I('chev')}</button>
  <p class="note">على الجوال، المتصفح ما يرسل إشعار إذا زوّادة مسكّرة تماماً. للتنبيهات المهمة جداً استخدم «أضف الصلوات لتقويم جوالك» أو منبّه الجوال.</p>`}
document.addEventListener('click',e=>{const t=e.target;if(SH!=='notif'||!t.closest('#shB'))return;const n=NT();
  const x=t.closest('[data-nt]');if(x){const k=x.dataset.nt;
    if(k==='snd')G.snd=G.snd===false?true:false;
    else if(k==='edgeN'){const u=UI();u.edgeN=!u.edgeN;if(u.edgeN&&'Notification' in window&&Notification.permission==='default')Notification.requestPermission()}
    else if(k==='wird')n.wird=n.wird!=null?null:(toM($('#ntWird').value)??(P.isha+30)%1440);
    else if(k==='gym')n.gym=n.gym!=null?null:(toM($('#ntGym').value)??17*60);
    else n[k]=!n[k];
    if(['adhan','adhM','adhE','water','wird','gym'].includes(k)&&'Notification' in window&&Notification.permission==='default')try{Notification.requestPermission()}catch(_){}
    saveG();drawSheet();return}
  const pr=t.closest('[data-ntpre]');if(pr){G.preP=+pr.dataset.ntpre;saveG();drawSheet();return}
  const pk=t.closest('[data-ntpk]');if(pk){const p=pk.dataset.ntpk;n.pk=n.pk.includes(p)?n.pk.filter(z=>z!==p):n.pk.concat(p);saveG();drawSheet();return}
  if(t.closest('[data-ntperm]')){try{Notification.requestPermission().then(()=>drawSheet())}catch(_){}return}
  if(t.closest('[data-nttest]')){showAlert('تجربة من زوّادة','هيك بيوصلك التنبيه');return}
  if(t.closest('[data-ntsnd]')){const s=G.snd;G.snd=true;try{chime('')}catch(_){}G.snd=s;return}},true);
document.addEventListener('change',e=>{if(SH!=='notif')return;const n=NT(),id=e.target.id;
  if(id==='ntWird'){n.wird=toM(e.target.value);saveG();drawSheet()}else if(id==='ntGym'){n.gym=toM(e.target.value);saveG();drawSheet()}});
{const ds=drawSheet;drawSheet=function(){if(SH==='notif'){drawNotif($('#shB'));return}ds()}}
