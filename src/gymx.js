/* ===== الرياضة: تنوع البرامج + فيديو مخصص لكل تمرين من مدربين رجال ===== */
/* مقاطع تم التحقق منها: كل مقطع من قناة مدرب رجل معروف، وعنوانه يطابق اسم التمرين */
const YTV=/*YTV*/{}/*YTV*/;
{const ev=exVideo;exVideo=function(id){const v=YTV[id];if(v)return['https://www.youtube.com/watch?v='+v.v,v.c];return ev(id)}}
/* شرح الفيديو بتمارين البرنامج الأساسي كمان */
{const yt=ytUrl;window.__zwYt=1;}
function ytFor(e){const v=YTV[e.id];return v?['https://www.youtube.com/watch?v='+v.v,v.c,v.t]:null}

/* ---------- تنوع: اقتراحات برامج على قدّك تحت اسم برنامجك ---------- */
function progSuggest(){try{const s=SPST(),place=G.place==='gym'?'gym':'home',nd=Array.isArray(G.trainDays)&&G.trainDays.length?G.trainDays.length:3;
  const pool=SPROGS.filter(p=>p.pl===place&&p.id!==s.pid);const near=pool.filter(p=>Math.abs(p.days.length-nd)<=1);const L=(near.length>=4?near:pool);
  const day=Math.floor(Date.now()/864e5);const pick=[];const types=new Set();for(let i=0;i<L.length&&pick.length<4;i++){const p=L[(i*7+day)%L.length];if(!pick.includes(p)&&(!types.has(p.ty)||pick.length>=3)){pick.push(p);types.add(p.ty)}}
  return pick}catch(_){return[]}}
const TYMAP={'أرجل':'steps','أرداف':'steps','أكتاف':'target','إطالة':'leaf','بار':'dumbbell','بطن':'target','حرق':'flame','خفيف':'moon','دمبل':'dumbbell','ذراعان':'dumbbell','رياضي':'zap','ضخامة':'trophy','عام':'activity','قوة':'zap','قوة وضخامة':'trophy','كارديو':'flame','كيتل بيل':'dumbbell','مبتدئ':'sparkles','متقدم':'medal','مطاط':'activity','وزن الجسم':'user'};
const TYIC=t=>TYMAP[t]||'target';
{const dt=drawToday;drawToday=function(...a){const r=dt.apply(this,a);try{const box=$('#spToday');if(!box||box.querySelector('.psug'))return r;const L=progSuggest();if(!L.length)return r;
  const act=box.querySelector('.spact');const h=`<div class="psug"><div class="psh">${I('sparkles')}<b>برامج على قدّك</b><button type="button" class="fmore" data-gp2="prog">الكل</button></div><div class="psl">${L.map(p=>`<button type="button" class="psc" data-sheet="spp:${p.id}"><span class="psi">${I(TYIC(p.ty))}</span><b>${esc(p.n)}</b><small>${p.days.length} أيام · ${esc(LVN[p.lv]||'')}</small></button>`).join('')}</div></div>`;
  if(act)act.insertAdjacentHTML('afterend',h);else box.insertAdjacentHTML('afterbegin',h)}catch(_){}return r}}
setTimeout(()=>{try{drawToday()}catch(_){}},900);
