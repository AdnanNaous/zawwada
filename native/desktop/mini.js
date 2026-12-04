/* نافذة الصلاة المصغّرة: تستقبل الحالة من التطبيق وتعدّ تنازلياً كل ثانية */
(function () {
  const N = window.zwNative, c = document.getElementById('c');
  let S = null;
  const esc = s => String(s).replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));
  const fmt = ms => { const t = Math.max(0, Math.floor(ms / 1000)), h = Math.floor(t / 3600), m = Math.floor(t / 60) % 60, s = t % 60; return (h ? h + ':' : '') + String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0'); };
  function draw() {
    if (!S || !S.next) return;
    document.documentElement.classList.toggle('light', !S.dark);
    const left = S.at ? S.at - Date.now() : 0;
    c.classList.toggle('soon', left > 0 && left < 10 * 60000);
    c.innerHTML = '<div class="top"><div class="nm">' + esc(S.next) + '<small>' + esc(S.hijri || 'الصلاة الجاية') + '</small></div><div class="cd" id="cd">' + (left > 0 ? fmt(left) : 'الآن') + '</div></div>' +
      '<div class="row">' + (S.list || []).map(p => '<span class="' + (p.next ? 'on' : '') + '">' + esc(p.n) + '<b>' + esc(p.t) + '</b></span>').join('') + '</div>';
  }
  setInterval(() => { if (!S || !S.at) return; const el = document.getElementById('cd'), l = S.at - Date.now(); if (el) el.textContent = l > 0 ? fmt(l) : 'الآن'; }, 1000);
  if (N) {
    N.onMini(s => { S = s; draw(); });
    document.getElementById('x').onclick = () => N.miniClose();
    document.getElementById('open').onclick = () => N.showMain('');
    c.addEventListener('dblclick', () => N.showMain(''));
  }
})();
