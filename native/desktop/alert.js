/* نافذة التنبيه: بتستقبل التنبيه من العملية الرئيسية، بتشغّل صوته، وبتسكّر حالها */
(function () {
  const N = window.zwNative, c = document.getElementById('c'), a = document.getElementById('a');
  const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
  const SV = p => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + p + '</svg>';
  const ICO = {
    mosque: SV('<path d="M12 3c2 2 4 3 4 6H8c0-3 2-4 4-6Z"/><path d="M5 21V12h14v9"/><path d="M3 21h18"/><path d="M10 21v-4a2 2 0 0 1 4 0v4"/>'),
    moon: SV('<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/>'),
    clock: SV('<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'),
    bell: SV('<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>')
  };
  const KIND = { adhan: ['mosque', 'الأذان'], iqama: ['mosque', 'الإقامة'], takbir: ['moon', 'تكبيرات العيد'], pre: ['clock', 'اقتربت الصلاة'], adhkar: ['bell', 'الأذكار'], wird: ['bell', 'الورد'], rem: ['bell', 'منبّه'], test: ['bell', 'تجربة'] };
  const LONG = ['adhan', 'iqama', 'takbir'];
  let E = null, mt = 0, ct = 0;
  const playing = () => !a.paused && !a.ended;
  function draw() {
    if (!E) return;
    const k = KIND[E.k] || KIND.rem, pl = playing();
    document.documentElement.classList.toggle('light', !E.dark);
    document.documentElement.classList.toggle('soft', !LONG.includes(E.k));
    c.innerHTML = '<span class="ic">' + ICO[k[0]] + '</span><div class="tx"><small>' + esc(k[1]) + (E.time ? ' · ' + esc(E.time) : '') + '</small><b>' + esc(E.t) + '</b>' + (E.b ? '<span>' + esc(E.b) + '</span>' : '') + '</div>' +
      '<div class="bt">' + (pl ? '<button class="pri" id="stop"><i class="eq"><i></i><i></i><i></i></i>أوقف الصوت</button>' : '') + '<button id="open">افتح زوّادة</button><button id="x">' + (pl ? 'سكّر' : 'تمام') + '</button></div>' +
      (pl ? '<p class="hint">أو اضغط زر الصوت بالكيبورد</p>' : '');
    const s = document.getElementById('stop'); if (s) s.onclick = stop;
    document.getElementById('open').onclick = () => { stop(); N.showMain(''); N.alertDone(); };
    document.getElementById('x').onclick = () => { stop(); N.alertDone(); };
  }
  /* إيقاف ناعم بربع ثانية */
  function stop() {
    clearTimeout(mt);
    if (!playing()) { N.alertPlaying(false); draw(); later(); return; }
    let k = 0; const v0 = a.volume, f = setInterval(() => { k++; a.volume = Math.max(0, v0 * (1 - k / 6)); if (k >= 6) { clearInterval(f); a.pause(); a.volume = 1; N.alertPlaying(false); draw(); later(); } }, 40);
  }
  /* بعد ما يخلص الصوت: التذكيرات العادية بتسكّر لحالها، والأذان بيضل لحد ما تشوفه (أقصى شي 10 دقايق) */
  function later() { clearTimeout(ct); ct = setTimeout(() => N.alertDone(), LONG.includes(E && E.k) ? 10 * 60e3 : 25e3); }
  a.onended = () => { N.alertPlaying(false); draw(); later(); };
  a.onplaying = () => { N.alertPlaying(true); draw(); };
  if (!N) return;
  N.alertData(e => {
    E = e; clearTimeout(ct); clearTimeout(mt); a.pause();
    if (e.src) { a.src = e.src; a.currentTime = 0; a.play().catch(() => { draw(); later(); }); if (e.max) mt = setTimeout(stop, e.max * 1000); }
    else later();
    draw();
  });
  N.alertStop(stop);
  addEventListener('keydown', ev => { if (ev.key === 'Escape') { stop(); N.alertDone(); } });
})();
