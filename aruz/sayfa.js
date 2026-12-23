(function () {
  'use strict';
  const $ = (s) => document.querySelector(s);
  const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
  const EX = [
    ['Antere', 'هَلْ غَادَرَ الشُّعَرَاءُ مِنْ مُتَرَدَّمِ', 'أَمْ هَلْ عَرَفْتَ الدَّارَ بَعْدَ تَوَهُّمِ'],
    ['Ebû Temmâm', 'السَّيْفُ أَصْدَقُ أَنْبَاءً مِنَ الْكُتُبِ', 'فِي حَدِّهِ الْحَدُّ بَيْنَ الْجِدِّ وَاللَّعِبِ'],
    ['İbnü’l-Verdî', 'اِعْتَزِلْ ذِكْرَ الْأَغَانِي وَالْغَزَلْ', 'وَقُلِ الْفَصْلَ وَجَانِبْ مَنْ هَزَلْ']
  ];
  const sign = (s) => s.replace(/1/g, '/').replace(/0/g, 'o');
  function run() {
    const parts = [$('#m1').value, $('#m2').value].map((x) => x.trim()).filter((x) => /[\u0621-\u064A]/.test(x)), out = $('#ao');
    out.textContent = '';
    if (!parts.length) { out.append(el('p', 'a-warn', 'Önce harekeli bir mısra yaz.')); return; }
    if (parts.some((p) => (p.match(/[\u064B-\u0652]/g) || []).length < (p.match(/[\u0621-\u064A]/g) || []).length * 0.4)) {
      out.append(el('p', 'a-warn', 'Bu metinde hareke az. Bahri bulmak için bütün harflerin harekesi gerekli.')); return;
    }
    const r = ARUZ.analyze(parts), t = r.results[0], n = t.fits.length;
    if (t.d > 3 * n || t.d > 4) {
      out.append(el('p', 'a-warn', 'Bu metin on altı bahirden hiçbirine yeterince uymadı. Harekeleri ve mısraların bölünüşünü kontrol et.'));
      if (r.unmarked.length) out.append(el('p', 'a-warn', 'Harekesi eksik olabilir: ' + r.unmarked.join('، ')));
      return;
    }
    const h = el('h2', 'a-name', t.tr); const ar = el('span', '', t.ar); ar.lang = 'ar'; h.append(ar); out.append(h);
    if (!r.exact) out.append(el('p', 'a-warn', 'Ölçü tam oturmadı (' + t.d + ' yerde fark var). En yakın bahir bu; harekeleri kontrol et.'));
    const same = r.results.slice(1).filter((x) => x.d === t.d && x.id !== t.id);
    if (same.length) out.append(el('p', 'a-warn', 'Bu ölçü şuna da uyuyor: ' + [...new Set(same.map((x) => x.tr))].join(', ') + '. Kasidenin öteki beyitleri ayırt eder.'));
    if (r.unmarked.length) out.append(el('p', 'a-warn', 'Harekesi eksik olabilir: ' + r.unmarked.join('، ')));
    t.fits.forEach((f, i) => {
      const p = el('p', '', parts[i]); p.lang = 'ar'; p.dir = 'rtl'; p.style.cssText = 'font:400 1.5rem/1.8 var(--ar);margin:18px 0 0;text-align:right'; out.append(p);
      const row = el('div', 'a-feet');
      f.form.forEach((x) => { const c = el('div', 'a-foot'), b = el('b', '', ARUZ.footName(x)); b.lang = 'ar'; c.append(b, el('small', '', sign(x))); row.append(c); });
      out.append(row);
    });
  }
  EX.forEach(([n, a, b]) => { const x = el('button', 'pill-btn', n); x.type = 'button'; x.onclick = () => { $('#m1').value = a; $('#m2').value = b; run(); }; $('#ex').append(x); });
  $('#af').addEventListener('submit', (e) => { e.preventDefault(); run(); });
  const P = new URLSearchParams(location.search);
  if (P.get('m1')) { $('#m1').value = P.get('m1').slice(0, 300); $('#m2').value = (P.get('m2') || '').slice(0, 300); }
  run();
})();
