/* Araç seçkisi: tanıtım gönderisi çıkan yeni araçlar panelden canlı gelir.
   Sayfadaki sabit kartlar değişmez; panel yanıt vermezse onlar kalır.
   Kalıcı listeye yazmak için: python3 aibic/uret.py --panelden */
(function () {
  'use strict';
  var script = document.currentScript;
  var KAYNAK = script && script.getAttribute('data-kaynak');
  var izgara = document.querySelector('.tools-grid');
  if (!KAYNAK || !izgara) return;

  var SAKLA = 'aibic-araclar';
  var BIRIM = { tr: 'araç', en: 'tools', ar: 'أداة' };
  var eklenen = [];

  function dil() {
    var d = (document.documentElement.lang || 'tr').slice(0, 2);
    return BIRIM[d] ? d : 'tr';
  }

  function adres(url) {
    try {
      var u = new URL(url.replace(/^https:\/\/tumerkancimen\.com(?=\/)/, location.origin), location.href);
      return (u.host.replace(/^www\./, '') + u.pathname.replace(/\/+$/, '')).toLowerCase() + u.hash;
    } catch (e) { return ''; }
  }

  function el(ad, sinif, metin) {
    var e = document.createElement(ad);
    if (sinif) e.className = sinif;
    if (metin) e.textContent = metin;
    return e;
  }

  function gecerli(a) {
    return a && /^https:\/\//.test(a.url) && document.querySelector('[data-filter="' + String(a.grup).replace(/\W/g, '') + '"]') &&
      ['tr', 'en', 'ar'].every(function (d) { return a[d] && a[d].ad && a[d].aciklama; });
  }

  function kart(a) {
    var d = dil();
    var m = a[d];
    var ic = /^https:\/\/tumerkancimen\.com\//.test(a.url);
    var k = el('a', 'tool-card');
    k.setAttribute('data-tool-cat', a.grup);
    k.href = ic ? a.url.replace('https://tumerkancimen.com', '') : a.url;
    if (!ic) { k.target = '_blank'; k.rel = 'noopener noreferrer'; }
    var ust = el('div');
    var bas = el('div', 'tool-head');
    bas.appendChild(el('span', 'tool-name', m.ad));
    var ok = el('span', 'tool-ext', ic ? (d === 'ar' ? '←' : '→') : (d === 'ar' ? '↖' : '↗'));
    ok.setAttribute('aria-hidden', 'true');
    bas.appendChild(ok);
    ust.appendChild(bas);
    var p = el('p', 'tool-desc', m.aciklama);
    p.style.margin = '8px 0 0';
    ust.appendChild(p);
    k.appendChild(ust);
    var alt = el('div', 'tool-foot');
    alt.appendChild(el('span', '', m.yapan));
    alt.appendChild(el('span', 'tool-cat', m.etiket));
    k.appendChild(alt);
    return k;
  }

  function kartlar() {
    return Array.prototype.slice.call(izgara.querySelectorAll('.tool-card'));
  }

  function sayaclar() {
    var hepsi = kartlar();
    document.querySelectorAll('[data-filter]').forEach(function (b) {
      var f = b.getAttribute('data-filter');
      var s = b.querySelector('.filter-count');
      if (s) s.textContent = hepsi.filter(function (k) { return f === 'all' || k.getAttribute('data-tool-cat') === f; }).length;
    });
    var cip = document.querySelector('.subpage-meta-chip');
    if (cip) cip.textContent = hepsi.length + ' ' + BIRIM[dil()];
  }

  function ekle(gonderiler) {
    var var_ = {};
    kartlar().forEach(function (k) { var_[adres(k.href)] = 1; });
    var secili = document.querySelector('[data-filter][aria-pressed="true"]');
    var suzgec = secili ? secili.getAttribute('data-filter') : 'all';
    // Uç nokta en yeniyi önce verir; eskiden yeniye eklenince en yeni araç grubunun başında durur.
    gonderiler.slice().reverse().forEach(function (g) {
      (g && Array.isArray(g.araclar) ? g.araclar : []).filter(gecerli).forEach(function (a) {
        if (var_[adres(a.url)]) return;
        var_[adres(a.url)] = 1;
        var k = kart(a);
        k.hidden = suzgec !== 'all' && suzgec !== a.grup;
        izgara.insertBefore(k, izgara.querySelector('[data-tool-cat="' + a.grup + '"]'));
        eklenen.push({ veri: a, kart: k });
      });
    });
    if (eklenen.length) sayaclar();
  }

  // Dil sayfada değişince eklenen kartlar o dilde yeniden yazılır.
  window.addEventListener('aibic:langchange', function () {
    if (!eklenen.length) return;
    eklenen.forEach(function (e) {
      var k = kart(e.veri);
      k.hidden = e.kart.hidden;
      e.kart.replaceWith(k);
      e.kart = k;
    });
    sayaclar();
  });

  if (!window.fetch) return;
  var kes = 'AbortController' in window ? new AbortController() : null;
  var sure = setTimeout(function () { if (kes) kes.abort(); }, 8000);
  fetch(KAYNAK, kes ? { signal: kes.signal } : {})
    .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
    .then(function (d) {
      if (!d || !Array.isArray(d.gonderiler)) return;
      var aracli = d.gonderiler.filter(function (g) { return g && Array.isArray(g.araclar) && g.araclar.length; });
      try { localStorage.setItem(SAKLA, JSON.stringify(aracli)); } catch (e) {}
      ekle(aracli);
    })
    .catch(function () {
      try { ekle(JSON.parse(localStorage.getItem(SAKLA) || '[]')); } catch (e) {}
    })
    .then(function () { clearTimeout(sure); });
})();
