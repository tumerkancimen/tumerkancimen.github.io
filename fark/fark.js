(function () {
  'use strict';
  const $ = (s) => document.querySelector(s), grid = $('#fg'), more = $('#fm'), ADIM = 40;
  const norm = (s) => String(s).toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f\u064B-\u0652\u0670'’]/g, '').replace(/ı/g, 'i').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
  let D = [], found = [], shown = 0;
  const el = (tag, cls, text, lang) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; if (lang) e.lang = lang; return e; };
  function card(x) {
    const c = el('article', 'f-card'); c.id = x.id;
    const h = el('h2', 'f-pair', '', 'ar'); h.append(el('span', '', x.a), el('i', '', 'ile', 'tr'), el('span', '', x.b));
    const a = el('a', 'f-src', 'el-Askerî, el-Furûk, s. ' + x.s + ' · Şâmile\'de aç ↗'); a.href = 'https://shamela.ws/book/10414/' + x.p; a.target = '_blank'; a.rel = 'noopener';
    c.append(h, el('div', 'f-lat', x.at + ' ile ' + x.bt), el('p', '', x.tr), el('blockquote', '', x.q, 'ar'), a);
    return c;
  }
  function show(n) {
    const f = document.createDocumentFragment(); found.slice(shown, shown + n).forEach((x) => f.appendChild(card(x)));
    grid.appendChild(f); shown = Math.min(found.length, shown + n);
    more.hidden = shown >= found.length; more.textContent = 'Daha fazla göster (' + (found.length - shown) + ')';
  }
  function filter() {
    const q = norm($('#fq').value.trim()), k = $('#fk').value;
    // Önce kelimenin kendisinde, sonra açıklamada geçenler
    const pool = D.filter((x) => k === '' || x.k === Number(k)), inPair = pool.filter((x) => x.w.includes(q));
    found = q ? inPair.concat(pool.filter((x) => !x.w.includes(q) && x.h.includes(q))) : pool;
    grid.textContent = ''; shown = 0; show(ADIM);
    $('#fn').textContent = found.length ? found.length + ' fark' : 'Bu kelime kitapta bulunamadı';
  }
  function fromHash() {
    let id = ''; try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; }
    const x = id && D.find((y) => y.id === id); if (!x) return;
    if (!document.getElementById(id)) { $('#fq').value = ''; $('#fk').value = String(x.k); filter(); while (!document.getElementById(id) && shown < found.length) show(ADIM); }
    document.getElementById(id)?.scrollIntoView();
  }
  fetch('data.json?v=2').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((d) => {
    D = d.farklar.map((x) => ({ ...x, w: norm([x.a, x.b, x.at, x.bt].join(' ')), h: norm(x.tr + ' ' + x.q) }));
    filter(); fromHash();
    $('#fq').addEventListener('input', filter); $('#fk').addEventListener('change', filter);
    more.addEventListener('click', () => { const first = shown; show(ADIM); const c = grid.children[first]; if (c) { c.tabIndex = -1; c.focus({ preventScroll: true }); } });
    window.addEventListener('hashchange', fromHash);
  }).catch(() => { $('#fn').textContent = 'Sözlüğün tamamı yüklenemedi; seçme çiftler gösteriliyor.'; });

  // Sorular: cevabı tek olan, kısa ve kaynaktan kurulmuş ayırt edici cümleler
  const Q = [
    ['Yalnız nimet karşılığında olur.', 'الشكر', 'الحمد'], ['İki ihtimal eşittir.', 'الشك', 'الظن'], ['Uzun süren ve devam eden korkudur.', 'الرهبة', 'الخوف'],
    ['Muhatabın bilmediği şeyi bildirmektir.', 'النبأ', 'الخبر'], ['İstenmeden çok vermektir.', 'الجود', 'السخاء'], ['Sözü baştan az lafızla kurmaktır.', 'الإيجاز', 'الاختصار'],
    ['Sözü fayda artırmak için uzatmaktır.', 'الإطناب', 'الإسهاب'], ['Kalbin, işin sonuna bakmasıdır.', 'التدبر', 'التفكر'], ['Mülk edindirmeyi gerektirir.', 'الهبة', 'الإعطاء'],
    ['Başkasındaki hâli, onda da kalmak üzere istemektir.', 'الغبطة', 'الحسد'], ['Yalnız sözde olur.', 'اللحن', 'الخطأ'], ['Bir şeyde iz bırakmaktır.', 'العمل', 'الفعل'],
    ['Töhmetle birlikte olan şektir.', 'الارتياب', 'الشك'], ['Yalnız kişinin kendi yaptığı iş hakkındadır.', 'الندم', 'التأسف'], ['Bilerek ve üstlenerek yapılan ikrârdır.', 'الاعتراف', 'الإقرار']
  ];
  let last = -1, ok = 0, all = 0;
  function ask() {
    let i; do { i = Math.floor(Math.random() * Q.length); } while (i === last); last = i;
    const [t, a, b] = Q[i]; $('#qText').textContent = 'Hangisi? ' + t; $('#qRes').textContent = all ? ok + '/' + all + ' doğru' : '';
    const box = $('#qOps'); box.textContent = '';
    (Math.random() < 0.5 ? [a, b] : [b, a]).forEach((w) => {
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'pill-btn'; btn.lang = 'ar'; btn.textContent = w;
      btn.onclick = () => {
        all++; if (w === a) ok++;
        [...box.children].forEach((x) => { x.disabled = true; if (x.textContent === a) x.classList.add('ok'); else if (x === btn) x.classList.add('bad'); });
        $('#qRes').textContent = (w === a ? 'Doğru. ' : 'Doğrusu: ' + a + '. ') + ok + '/' + all + ' doğru';
      };
      box.appendChild(btn);
    });
  }
  $('#qNext').onclick = ask; ask();
})();
