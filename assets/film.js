/* Resimli sahne filmi: kaydırdıkça tablodan tabloya, aradaki geçiş videosu kaydırmaya bağlı oynar */
(function () {
  'use strict';
  var film = document.querySelector('[data-film]');
  if (!film) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduce.matches) return;
  var stage = film.querySelector('.film-stage');
  var layers = [].slice.call(film.querySelectorAll('.film-still'));
  var vls = [].slice.call(film.querySelectorAll('.film-vid'));
  var vids = vls.map(function (l) { return l.querySelector('video'); });
  var copies = [].slice.call(film.querySelectorAll('.film-copy'));
  var cur$ = film.querySelector('.film-count');
  var cue = film.querySelector('.film-cue');
  var N = layers.length, SEG = 1.2;
  var conn = navigator.connection || {};
  var useVideo = !conn.saveData;
  film.classList.add('film-on');
  film.style.height = (N * SEG * 100) + 'vh';
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var ticking = false, last = -1;

  vids.forEach(function (v) {
    v.addEventListener('loadeddata', function () { v.dataset.ok = '1'; req(); });
    v.addEventListener('error', function () { v.dataset.ok = '0'; req(); });
  });
  // videolar yaklaşılınca yüklenir: şimdiki ve sonraki geçiş
  var warm = function (i) {
    [i, i + 1].forEach(function (k) {
      var v = vids[k];
      if (v && !v.getAttribute('src') && useVideo) { v.preload = 'auto'; v.src = v.dataset.src; v.load(); }
    });
  };

  var draw = function () {
    ticking = false;
    var span = film.offsetHeight - window.innerHeight;
    var rect = film.getBoundingClientRect();
    var pos = clamp(-rect.top / span) * (N - 1);
    var i = Math.min(Math.floor(pos), N - 1), f = pos - i;
    var tr = clamp((f - 0.55) / 0.45);
    var ease = tr * tr * (3 - 2 * tr);
    warm(i);
    var V = vids[i], useV = useVideo && V && V.dataset.ok === '1' && V.readyState >= 2;
    vls.forEach(function (L, j) {
      var on = useV && j === i && tr > 0;
      L.style.opacity = on ? 1 : 0;
      L.style.visibility = on ? 'visible' : 'hidden';
    });
    if (useV && tr > 0) {
      var t = tr * (V.duration || 8);
      if (Math.abs(V.currentTime - t) > 0.02) V.currentTime = t;
    }
    layers.forEach(function (L, j) {
      var o = 0, sc = 1, bl = 0;
      if (useV) { o = (j === i) ? 1 : 0; }
      else if (j === i) { o = 1 - ease; sc = 1 + f * 0.06 + ease * ease * 1.8; }
      else if (j === i + 1) { o = ease; sc = 1.18 - ease * 0.18; bl = (1 - ease) * 6; }
      L.style.opacity = o;
      L.style.transform = sc === 1 ? '' : 'scale(' + sc + ')';
      L.style.filter = bl ? 'blur(' + bl.toFixed(1) + 'px)' : '';
      L.style.visibility = o > 0 ? 'visible' : 'hidden';
    });
    var cur = (!useV && tr > 0.5) ? Math.min(i + 1, N - 1) : i;
    var show = useV ? tr <= 0 : (tr < 0.15 || tr > 0.85);
    copies.forEach(function (c, j) { c.classList.toggle('on', j === cur && show); });
    if (cur !== last) {
      last = cur;
      if (cur$) cur$.innerHTML = '<b>' + String(cur + 1).padStart(2, '0') + '</b> / ' + String(N).padStart(2, '0');
    }
    if (cue) cue.style.opacity = pos < 0.15 ? 1 : 0;
  };
  // Geçişin ortasında durulursa (özellikle telefonda) en yakın sahneye otur
  var touching = false, settleT = 0;
  var settle = function () {
    var rect = film.getBoundingClientRect();
    if (rect.top > 0 || rect.bottom < window.innerHeight) return;
    var span = film.offsetHeight - window.innerHeight;
    var pos = clamp(-rect.top / span) * (N - 1);
    var i = Math.min(Math.floor(pos), N - 1), f = pos - i;
    if (i >= N - 1 || f <= 0.55) return;
    var to = (f - 0.55) / 0.45 >= 0.5 ? i + 1 : i + 0.5;
    var top = window.scrollY + rect.top + (to / (N - 1)) * span;
    window.scrollTo({ top: top, behavior: 'smooth' });
  };
  var later = function () { clearTimeout(settleT); if (!touching) settleT = setTimeout(settle, 140); };
  window.addEventListener('touchstart', function () { touching = true; clearTimeout(settleT); }, { passive: true });
  window.addEventListener('touchend', function () { touching = false; later(); }, { passive: true });
  window.addEventListener('touchcancel', function () { touching = false; later(); }, { passive: true });
  var req = function () { if (!ticking) { ticking = true; requestAnimationFrame(draw); } };
  window.addEventListener('scroll', function () { req(); later(); }, { passive: true });
  window.addEventListener('resize', req);
  draw();
})();
