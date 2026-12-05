/* ===== الشريط السفلي: سطح واحد حقيقي عائم =====
   الشريط نفسه هو السطح (ضبابية + ظل + حافة ضوء)، والصف الفرعي جوّاه بمقاسات ثابتة من CSS.
   ما في خلفية مزيّفة تنحسب بالجافاسكربت، وما في مراقب على كل الصفحة:
   بس نحدد إذا القسم الحالي إله صف فرعي، وقت تتغير الصفحة. */
{const root=document.documentElement;
  const mobile=()=>innerWidth<1024&&!matchMedia('(orientation:landscape) and (max-height:560px)').matches;
  const hasSub=()=>[...document.querySelectorAll('.view.on>:is(.subnav,.gpanes,.hpanes)')].some(x=>x.offsetHeight>0&&getComputedStyle(x).display!=='none');
  function dkSync(){const m=mobile();root.classList.toggle('dk',m);root.classList.toggle('dk-sub',m&&hasSub())}
  /* ضباب متدرّج فوق الشريط: طبقات كل وحدة أقوى من اللي فوقها، فالمحتوى يغيب بنعومة بدل ما ينقص بخط */
  const bf=document.getElementById('bfade');if(bf&&!bf.children.length)bf.innerHTML='<i></i><i></i><i></i><i></i>';
  let r=0;const q=()=>{cancelAnimationFrame(r);r=requestAnimationFrame(dkSync)};
  /* نراقب بس كلاس الأقسام نفسها (مين ظاهر)، مو كل عنصر بالصفحة */
  const mo=new MutationObserver(q);document.querySelectorAll('main>.view,main .view').forEach(v=>mo.observe(v,{attributes:true,attributeFilter:['class']}));
  /* بنفس مهمة التبديل (بلا قياس) حتى الشريط ياخد ارتفاعه الجديد مع الصفحة، مو بعدها بإطار؛ الفحص الدقيق بعدين */
  {const g0=go;go=function(...a){const x=g0.apply(this,a);const m=mobile();if(m)root.classList.toggle('dk-sub',!!document.querySelector('.view.on>:is(.subnav,.gpanes,.hpanes)'));q();return x}}
  addEventListener('resize',q);addEventListener('orientationchange',q);dkSync();setTimeout(dkSync,300)}
