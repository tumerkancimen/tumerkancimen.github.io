/* aibic sayfası: yeni gönderiler panelden canlı gelir, videolar kartın içinde oynar.
   Sabit liste gonderiler.json'dan üretilir (uret.py); panel yanıt vermezse o liste kalır. */
(function () {
  'use strict';
  var script = document.currentScript;
  var KAYNAK = script && script.getAttribute('data-kaynak');
  var liste = document.querySelector('[data-ab-list]');
  var son = document.querySelector('.ab-latest');
  if (!liste) return;

  var KATEGORI = { arac: 1, yds: 1, edebiyat: 1 };
  var TUR = { Reels: 1, Karusel: 1, 'Görsel': 1 };
  var AYLAR = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
  var SAKLA = 'aibic-gonderiler';

  function el(ad, sinif, metin) {
    var e = document.createElement(ad);
    if (sinif) e.className = sinif;
    if (metin) e.textContent = metin;
    return e;
  }

  // Metin her zaman düz metin olarak yazılır; Arapça parçalar kendi yazı tipi ve yönüyle sarılır.
  var ARAPCA = /[\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff]+(?:\s+[\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff]+)*/g;
  function yaz(hedef, metin) {
    var i = 0;
    metin.replace(ARAPCA, function (parca, yer) {
      if (yer > i) hedef.appendChild(document.createTextNode(metin.slice(i, yer)));
      var s = el('span', 'ar', parca);
      s.lang = 'ar';
      s.dir = 'rtl';
      hedef.appendChild(s);
      i = yer + parca.length;
      return parca;
    });
    if (i < metin.length) hedef.appendChild(document.createTextNode(metin.slice(i)));
    return hedef;
  }

  function kod(url) {
    var m = /^https:\/\/www\.instagram\.com\/(?:p|reel)\/([\w-]+)/.exec(url || '');
    return m ? m[1] : null;
  }
  function kartKodu(li) {
    var a = li.querySelector('.ab-btn-ig');
    return a ? kod(a.href) : null;
  }
  function kartTarihi(li) {
    var t = li.querySelector('time');
    return t ? t.getAttribute('datetime') : '';
  }

  function gecerli(g) {
    return g && kod(g.instagram) && /^\d{4}-\d{2}-\d{2}$/.test(g.tarih) &&
      KATEGORI[g.kategori] && TUR[g.tur] && typeof g.baslik === 'string' && g.baslik;
  }

  function dugme(url, ad, sinif, ok) {
    var a = el('a', 'ab-btn ' + sinif, ad + ' ' + (ok || '↗'));
    a.href = url;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    return a;
  }

  function oynatDugmesi(g) {
    var yt = /^[\w-]{11}$/.test(g.youtube || '') ? g.youtube : '';
    var a = dugme(yt ? 'https://www.youtube.com/shorts/' + yt : g.instagram, 'Oynat', 'ab-btn-play', '▶');
    if (yt) a.setAttribute('data-yt', yt);
    else a.setAttribute('data-ig', kod(g.instagram));
    return a;
  }

  function kart(g) {
    var li = el('li', 'ab-post');
    li.setAttribute('data-ab-cat', g.kategori);
    var meta = el('div', 'ab-meta');
    var t = el('time');
    t.setAttribute('datetime', g.tarih);
    meta.appendChild(t);
    meta.appendChild(el('span', 'tool-cat', g.tur));
    li.appendChild(meta);
    li.appendChild(yaz(el('h3', 'ab-title'), g.baslik));
    if (g.aciklama) li.appendChild(yaz(el('p', 'ab-desc'), String(g.aciklama)));
    var b = el('div', 'ab-links');
    if (g.tur === 'Reels') b.appendChild(oynatDugmesi(g));
    (Array.isArray(g.baglantilar) ? g.baglantilar : []).forEach(function (x) {
      if (x && x.ad && /^https:\/\//.test(x.url)) b.appendChild(dugme(x.url, x.ad, 'ab-btn-main'));
    });
    b.appendChild(dugme(g.instagram, g.tur === 'Reels' ? 'Reels' : 'Gönderi', 'ab-btn-ig'));
    li.appendChild(b);
    return li;
  }

  function kartlar() {
    return Array.prototype.slice.call(liste.querySelectorAll('.ab-post'));
  }

  function tarihYaz(iso, yil) {
    var p = iso.split('-');
    return Number(p[2]) + ' ' + AYLAR[Number(p[1]) - 1] + (yil ? ' ' + p[0] : '');
  }

  function sayaclar() {
    var hepsi = kartlar();
    var say = { toplam: hepsi.length, arac: 0, yds: 0, edebiyat: 0 };
    var yillar = {};
    hepsi.forEach(function (li) {
      say[li.getAttribute('data-ab-cat')]++;
      yillar[kartTarihi(li).slice(0, 4)] = 1;
    });
    var yil = Object.keys(yillar).length > 1;
    var enYeni = kartTarihi(hepsi[0]);
    say['son-tarih'] = tarihYaz(enYeni, true);
    Object.keys(say).forEach(function (ad) {
      document.querySelectorAll('[data-sayac="' + ad + '"]').forEach(function (e) { e.textContent = say[ad]; });
    });
    if (son && !son.querySelector('.ab-player')) {
      son.textContent = '';
      hepsi.forEach(function (li) {
        if (kartTarihi(li) !== enYeni) return;
        var k = li.cloneNode(true);
        k.hidden = false;
        var acik = k.querySelector('.ab-player');
        if (acik) acik.remove();
        son.appendChild(k);
      });
    }
    document.querySelectorAll('.ab-post time').forEach(function (t) {
      t.textContent = tarihYaz(t.getAttribute('datetime'), yil);
    });
  }

  function birlestir(gelenler) {
    var var_ = {};
    kartlar().forEach(function (li) { var_[kartKodu(li)] = li; });
    var degisti = false;
    // Uç nokta en yeniyi önce verir; eskiden yeniye eklenince aynı günün sırası korunur.
    gelenler.filter(gecerli).reverse().forEach(function (g) {
      var eski = var_[kod(g.instagram)];
      if (eski) {
        // Video YouTube'a sonradan çıktıysa kartın oynatıcısı ona geçer.
        var ig = eski.querySelector('.ab-btn-play[data-ig]');
        if (ig && /^[\w-]{11}$/.test(g.youtube || '') && !eski.querySelector('.ab-player')) {
          ig.replaceWith(oynatDugmesi(g));
          degisti = true;
        }
        return;
      }
      var li = kart(g);
      var once = kartlar().filter(function (x) { return kartTarihi(x) <= g.tarih; })[0] || null;
      liste.insertBefore(li, once);
      if (once) liste.insertBefore(document.createTextNode('\n'), once);
      var_[kod(g.instagram)] = li;
      degisti = true;
    });
    if (degisti) {
      sayaclar();
      document.dispatchEvent(new CustomEvent('aibic:liste'));
    }
  }

  // "Araç Seçkisi" sayısı: araclar.html'deki kartlar + panelden gelip orada henüz olmayanlar.
  function aracSayisi(gelenler) {
    var adresler = [];
    gelenler.forEach(function (g) {
      (g && Array.isArray(g.araclar) ? g.araclar : []).forEach(function (a) {
        if (a && a.url && adresler.indexOf(a.url) === -1) adresler.push(a.url);
      });
    });
    if (!adresler.length) return;
    fetch('../araclar.html').then(function (r) { return r.ok ? r.text() : ''; }).then(function (m) {
      var sabit = m.split('class="tool-card"').length - 1;
      if (!sabit) return;
      var yeni = adresler.filter(function (u) {
        return m.indexOf('href="' + u.replace('https://tumerkancimen.com/', '') + '"') === -1;
      }).length;
      document.querySelectorAll('[data-sayac="araclar"]').forEach(function (e) { e.textContent = sabit + yeni; });
    }).catch(function () {});
  }

  function getir() {
    if (!KAYNAK || !window.fetch) return;
    var kes = 'AbortController' in window ? new AbortController() : null;
    var sure = setTimeout(function () { if (kes) kes.abort(); }, 8000);
    fetch(KAYNAK, kes ? { signal: kes.signal } : {})
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        if (!d || !Array.isArray(d.gonderiler)) return;
        try { localStorage.setItem(SAKLA, JSON.stringify(d.gonderiler)); } catch (e) {}
        birlestir(d.gonderiler);
        aracSayisi(d.gonderiler);
      })
      .catch(function () {
        // Panele ulaşılamadı: son alınan liste varsa o, yoksa sayfadaki sabit liste kalır.
        try { birlestir(JSON.parse(localStorage.getItem(SAKLA) || '[]')); } catch (e) {}
      })
      .then(function () { clearTimeout(sure); });
  }

  // Oynatıcı: iframe yalnız düğmeye basılınca yüklenir, aynı anda tek video açık kalır.
  function kapat(li) {
    var p = li.querySelector('.ab-player');
    var d = li.querySelector('.ab-btn-play');
    if (p) p.remove();
    if (d) { d.textContent = 'Oynat ▶'; d.setAttribute('aria-expanded', 'false'); }
  }
  document.addEventListener('click', function (e) {
    var d = e.target.closest && e.target.closest('.ab-btn-play');
    if (!d || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var li = d.closest('.ab-post');
    if (!li) return;
    e.preventDefault();
    var acik = li.querySelector('.ab-player');
    document.querySelectorAll('.ab-player').forEach(function (p) { kapat(p.closest('.ab-post')); });
    if (acik) return;
    var yt = d.getAttribute('data-yt');
    var kutu = el('div', 'ab-player' + (yt ? '' : ' ab-player-ig'));
    var f = el('iframe');
    f.title = (li.querySelector('.ab-title') || d).textContent;
    f.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    f.allowFullscreen = true;
    f.referrerPolicy = 'strict-origin-when-cross-origin';
    f.src = yt
      ? 'https://www.youtube-nocookie.com/embed/' + yt + '?autoplay=1&playsinline=1&rel=0'
      : 'https://www.instagram.com/reel/' + d.getAttribute('data-ig') + '/embed/';
    kutu.appendChild(f);
    li.insertBefore(kutu, li.querySelector('.ab-links'));
    d.textContent = 'Kapat ✕';
    d.setAttribute('aria-expanded', 'true');
  });

  getir();
})();
