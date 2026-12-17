/* Resimli sahne filmi: kaydırdıkça tablodan tabloya, aradaki geçiş videosu kaydırmaya bağlı oynar.
   Akıcılık için: kaydırma doğrudan değil yumuşatılarak izlenir, video aramaları (seek) üst üste
   bindirilmez, video ile tablo arasında kısa çapraz geçiş yapılır, düzen (layout) okunmaz. */
(function () {
  'use strict';
  var film = document.querySelector('[data-film]');
  if (!film) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Ağır varlıklar ilk boyamadan sonra gelir (hareket azaltma açıkken de): Arapça yazı tipi (Amiri)
  // ve açılış tablosunun tam boyu. İlk anda küçük önizleme ve sistem yazı tipi görünür.
  var late = function () {
    var css = document.querySelector('link[rel="stylesheet"][href*="assets/style.css"]');
    if (css && !document.querySelector('link[href*="assets/amiri.css"]')) {
      var l = document.createElement('link');
      l.rel = 'stylesheet';
      l.href = css.getAttribute('href').replace(/style\.css/, 'amiri.css');
      document.head.appendChild(l);
    }
    var first = film.querySelector('img[data-full]');
    if (first) {
      var full = first.getAttribute('data-full');
      var big = new Image();
      big.onload = function () {
        var done = function () { first.src = full; first.removeAttribute('data-full'); };
        if (big.decode) big.decode().then(done, done); else done();
      };
      big.src = full;
    }
  };
  var lateDone = false;
  var lateOnce = function () { if (lateDone) return; lateDone = true; late(); };
  ['scroll', 'wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (ev) {
    window.addEventListener(ev, lateOnce, { passive: true, once: true });
  });
  if (document.readyState === 'complete') setTimeout(lateOnce, 1500);
  else window.addEventListener('load', function () { setTimeout(lateOnce, 1500); });

  if (reduce.matches) return;
  var layers = [].slice.call(film.querySelectorAll('.film-still'));
  var vls = [].slice.call(film.querySelectorAll('.film-vid'));
  var vids = vls.map(function (l) { return l.querySelector('video'); });
  var copies = [].slice.call(film.querySelectorAll('.film-copy'));
  var cur$ = film.querySelector('.film-count');
  var cue = film.querySelector('.film-cue');
  var N = layers.length;
  var SEG = 1.5;      // her sahneye düşen kaydırma (ekran yüksekliği cinsinden)
  var HOLD = 0.35;    // sahnenin durgun kısmı; kalanı geçiş
  var FADE_IN = 0.07, FADE_OUT = 0.14; // video ile tablo arasındaki çapraz geçiş payı
  var TAU = 0.085;    // yumuşatma süresi (sn)
  var conn = navigator.connection || {};
  // Telefonda (dar ekran), veri tasarrufunda ve yavaş bağlantıda geçiş videoları hiç indirilmez:
  // tablolar arası yakınlaştırma geçişi kullanılır (≈1,9 MB daha az veri). Masaüstünde video kalır.
  var narrow = window.matchMedia('(max-width: 768px)').matches;
  var useVideo = !narrow && !conn.saveData && !/(^|-)2g$/.test(conn.effectiveType || '');
  film.classList.add('film-on');
  film.style.height = (N * SEG * 100) + 'vh';
  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var smooth = function (t) { return t * t * (3 - 2 * t); };

  // tabloların odak noktaları (telefonda dikey kırpma için); video bunların arasında kayar
  var focus = layers.map(function (L) {
    var m = /(\d+(?:\.\d+)?)%/.exec(L.querySelector('img').style.objectPosition || '');
    return m ? parseFloat(m[1]) : 50;
  });

  // ölçüler yalnız boyut değişince okunur; kaydırırken düzen okunmaz
  var top0 = 0, span = 1, vh = window.innerHeight;
  var measure = function () {
    vh = window.innerHeight;
    var r = film.getBoundingClientRect();
    top0 = r.top + window.scrollY;
    span = Math.max(1, film.offsetHeight - vh);
  };
  var target = function () { return clamp((window.scrollY - top0) / span) * (N - 1); };

  // video yükleme ve arama
  var ready = function (v) { return v && v.dataset.ok === '1' && v.readyState >= 2; };
  vids.forEach(function (v) {
    v.addEventListener('loadeddata', function () { v.dataset.ok = '1'; kick(); });
    v.addEventListener('error', function () { v.dataset.ok = '0'; });
    // önceki arama bitmeden yenisi istenmez; bitince en son hedefe gidilir
    v.addEventListener('seeked', function () {
      if (v._want != null && Math.abs(v.currentTime - v._want) > 0.034) v.currentTime = v._want;
    });
  });
  // Ağır dosyalar (ilk sahne dışındaki tablolar ve geçiş videoları) ilk boyamadan sonra istenir:
  // ilk kaydırma/dokunuşta ya da sayfa yüklendikten 1,5 sn sonra. Böylece açılış hızlı gelir.
  var warmOK = false;
  var loadStills = function () {
    // tek seferde değil, aralıklı: ana iş parçacığı (main thread) uzun süre kilitlenmesin
    layers.forEach(function (L, n) {
      var im = L.querySelector('img[data-src]');
      if (im) setTimeout(function () { im.src = im.getAttribute('data-src'); im.removeAttribute('data-src'); }, n * 120);
    });
  };
  var allow = function () {
    if (warmOK) return;
    warmOK = true;
    loadStills();
    warm(Math.max(0, Math.min(Math.floor(pos < 0 ? 0 : pos), N - 1)));
  };
  ['scroll', 'wheel', 'touchstart', 'keydown', 'pointerdown'].forEach(function (ev) {
    window.addEventListener(ev, allow, { passive: true, once: true });
  });
  window.addEventListener('load', function () { setTimeout(allow, 1500); });
  var warm = function (i) {
    if (!useVideo || !warmOK) return;
    [i, i + 1].forEach(function (k, n) {
      var v = vids[k];
      if (!v || v.getAttribute('src') || v._warming) return;
      v._warming = true;
      setTimeout(function () {
        v.preload = 'auto';
        v.src = v.dataset.src;
        v.load();
        // iOS Safari oynatılmamış videonun karesini çoğu zaman yüklemez: bir an oynatıp durdur
        var p = v.play && v.play();
        if (p && p.then) p.then(function () { v.pause(); }, function () {});
      }, n * 400);
    });
  };
  var seek = function (v, t) {
    v._want = t;
    if (!v.paused) v.pause();
    if (!v.seeking && Math.abs(v.currentTime - t) > 0.034) v.currentTime = t;
  };

  var show = function (el, o, z) {
    var s = el.style, op = o > 0.001 ? o : 0;
    if (el._o !== op) { el._o = op; s.opacity = op; s.visibility = op ? 'visible' : 'hidden'; }
    if (z !== undefined && el._z !== z) { el._z = z; s.zIndex = z; }
  };
  var scale = function (el, sc) {
    if (el._s === sc) return;
    el._s = sc;
    el.style.transform = sc === 1 ? '' : 'scale(' + sc.toFixed(4) + ')';
  };

  var pos = -1, last = -1, mode = [], running = false, prevT = 0;
  var draw = function (p) {
    var i = Math.min(Math.floor(p), N - 1), f = p - i;
    var tr = i >= N - 1 ? 0 : clamp((f - HOLD) / (1 - HOLD));
    warm(i);
    for (var k = 0; k < N; k++) if (k !== i) mode[k] = null;
    // geçişin kipi geçiş başlarken seçilir ve geçiş boyunca değişmez (yarıda video belirip sıçramasın)
    if (tr <= 0) mode[i] = null;
    else if (mode[i] == null) mode[i] = (useVideo && ready(vids[i])) ? 'v' : 'z';
    var vid = tr > 0 && mode[i] === 'v';
    var V = vids[i];

    vls.forEach(function (L, j) {
      if (j !== i || !vid) { show(L, 0); return; }
      show(L, smooth(clamp(tr / FADE_IN)), 2);
    });
    if (vid) {
      seek(V, tr * (V.duration || 8));
      V.style.objectPosition = (focus[i] + (focus[i + 1] - focus[i]) * smooth(tr)).toFixed(2) + '% 50%';
    }

    layers.forEach(function (L, j) {
      if (vid) {
        // video tablonun üstünde; sonda sıradaki tablo videonun üstüne yumuşakça biner
        if (j === i) { show(L, 1, 1); scale(L, 1); }
        else if (j === i + 1) { show(L, smooth(clamp((tr - (1 - FADE_OUT)) / FADE_OUT)), 3); scale(L, 1); }
        else show(L, 0, 1);
      } else {
        var e = smooth(tr);
        if (j === i) { show(L, 1 - e, 1); scale(L, 1 + e * e * 0.9); }
        else if (j === i + 1 && tr > 0) { show(L, e, 3); scale(L, 1.12 - e * 0.12); }
        else { show(L, 0, 1); scale(L, 1); }
      }
    });

    var cur = tr > 0.5 ? Math.min(i + 1, N - 1) : i;
    var on = tr <= 0.02 || tr >= 0.98;
    copies.forEach(function (c, j) {
      var o = j === cur && on;
      if (c._on !== o) { c._on = o; c.classList.toggle('on', o); }
    });
    if (!film._ready) { film._ready = true; film.classList.add('film-ready'); }
    if (cur !== last) {
      last = cur;
      if (cur$) cur$.innerHTML = '<b>' + String(cur + 1).padStart(2, '0') + '</b> / ' + String(N).padStart(2, '0');
    }
    if (cue) { var co = p < 0.15 ? 1 : 0; if (cue._o !== co) { cue._o = co; cue.style.opacity = co; } }
  };

  // kaydırma hedefini zamana bağlı yumuşatarak izleyen döngü; durunca kendini kapatır
  var loop = function (now) {
    var dt = Math.min(0.05, (now - prevT) / 1000 || 0.016);
    prevT = now;
    var t = target();
    pos = pos < 0 ? t : pos + (t - pos) * (1 - Math.exp(-dt / TAU));
    if (Math.abs(t - pos) < 0.0004) pos = t;
    draw(pos);
    if (pos !== t) requestAnimationFrame(loop);
    else running = false;
  };
  var kick = function () {
    if (running) return;
    running = true;
    prevT = performance.now();
    requestAnimationFrame(loop);
  };

  // Telefonda geçişin ortasında parmak kalkarsa en yakın sahneye otur.
  // Fare/dokunmatik yüzeyde yapılmaz: kısa duraklamalarda sayfanın kendi kendine kayması takılma gibi hissettirir.
  var touching = false, touched = false, settleT = 0;
  var settle = function () {
    var p = target();
    var i = Math.min(Math.floor(p), N - 1), f = p - i;
    if (window.scrollY < top0 || window.scrollY > top0 + span || i >= N - 1 || f <= HOLD) return;
    var to = (f - HOLD) / (1 - HOLD) >= 0.5 ? i + 1 : i + HOLD;
    window.scrollTo({ top: top0 + (to / (N - 1)) * span, behavior: 'smooth' });
  };
  var later = function () { clearTimeout(settleT); if (touched && !touching) settleT = setTimeout(settle, 160); };
  window.addEventListener('touchstart', function () { touching = touched = true; clearTimeout(settleT); }, { passive: true });
  window.addEventListener('touchend', function () { touching = false; later(); }, { passive: true });
  window.addEventListener('touchcancel', function () { touching = false; later(); }, { passive: true });
  window.addEventListener('wheel', function () { touched = false; }, { passive: true });
  window.addEventListener('scroll', function () { kick(); later(); }, { passive: true });
  // telefonda adres çubuğu yalnız yüksekliği oynatır; her boyut değişiminde ölçüyü tazele
  window.addEventListener('resize', function () { measure(); kick(); });
  window.addEventListener('load', function () { measure(); kick(); });
  // ilk ölçüm bir sonraki karede yapılır: ayrıştırma sırasında zorunlu düzen (reflow) tetiklenmesin
  requestAnimationFrame(function () { measure(); kick(); });
  pos = target();
  draw(pos);
})();
