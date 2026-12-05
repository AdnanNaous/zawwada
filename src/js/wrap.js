/* ===== زوّادة «لفّة السنة»: أرضية غامقة واحدة + لون مفتاح لكل قسم + حبيبات =====
   ما في فن مضيء على الأطراف ولا وهج (انشال بطلب: إضاءات كتير ومزعجة وقت التنقّل، وتقيلة على الجهاز).
   الأرضية نفسها (اللون + الحبيبات) هي الخلفية. */
/* الحبيبات: طبقة وحدة ثابتة */
function zwrGrain(){if(document.getElementById('zgrain'))return;const g=document.createElement('div');g.id='zgrain';g.setAttribute('aria-hidden','true');document.body.prepend(g)}
/* لون القسم على <html> كمان (الزجاج والشريط بيقروه من هون) */
function zwrSec(){const s=document.body.dataset.sec||'today';if(document.documentElement.dataset.sec!==s)document.documentElement.dataset.sec=s}
new MutationObserver(zwrSec).observe(document.body,{attributes:true,attributeFilter:['data-sec']});zwrSec();
setTimeout(zwrGrain,250);
