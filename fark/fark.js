(function () {
  'use strict';
  const $ = (s) => document.querySelector(s), grid = $('#fg'), more = $('#fm'), sel = $('#fk'), ADIM = 40, UI = window.AIBIC_UI, GRUP = window.FARK_GRUP || [];
  const norm = (s) => String(s).toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f\u064B-\u0652\u0670'’]/g, '').replace(/ı/g, 'i').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
  let D = [], B = [], T = {}, V = {}, VA = {}, found = [], shown = 0, grup = '';
  const el = (tag, cls, text, lang) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text) e.textContent = text; if (lang) e.lang = lang; return e; };
  const btn = (cls, text, fn) => { const b = el('button', cls, text); b.type = 'button'; b.addEventListener('click', fn); return b; };

  function pair(cls, x) { const p = el('div', cls, '', 'ar'), s = el('i', '', '❖'); s.setAttribute('aria-hidden', 'true'); p.append(el('span', '', x.a), s, el('span', '', x.b)); return p; }
  // TDV İslâm Ansiklopedisi: karşılığı belli olan kelime maddeye, olmayan aramaya gider
  function tdv(x) {
    const p = el('div', 'f-tdv'), m = V[x.id] || [], U = 'https://islamansiklopedisi.org.tr/', seen = new Set(); p.append(el('span', '', 'TDV İslâm Ansiklopedisi:'));
    const link = (href, text, rel) => { if (seen.has(href)) return; seen.add(href); const a = el('a', '', text + ' ↗'); a.href = href; a.target = '_blank'; a.rel = rel; p.append(a); };
    [x.at, x.bt].forEach((t, i) => {
      const ad = t.replace(/\s*[\[(].*$/, '');
      if (m[i]) m[i].forEach((s) => link(U + s, VA[s], 'noopener'));
      else link(U + 'arama/' + norm(ad).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''), '“' + ad + '” ara', 'noopener nofollow');
    });
    return p;
  }
  // İki kelimenin kitaptaki tarifi; kitapta ayrı tarifi olmayan kelime için kayıt 0
  function tarifler(x) {
    const d = el('div', 'f-tar');
    [[x.at, x.a], [x.bt, x.b]].forEach(([t, a], i) => {
      const s = el('section'), h = el('h3', '', t + ' '), m = x.t[i]; h.append(el('span', '', a, 'ar')); s.append(h);
      if (m) { s.append(el('blockquote', '', m[0], 'ar'), el('p', '', m[1])); if (m[2]) s.append(el('small', '', 'Aynı kitap, s. ' + m[2])); }
      else s.append(el('p', 'f-yok', 'Kitap bu kelimeyi ayrıca tarif etmiyor.'));
      d.append(s);
    });
    return d;
  }
  async function copy(x) {
    const text = x.a + ' / ' + x.b + '\n' + x.at + ' ile ' + x.bt + '\n\n' + [x.at, x.bt].map((t, i) => (x.t[i] ? t + ': ' + x.t[i][0] + '\n' + x.t[i][1] + (x.t[i][2] ? ' (s. ' + x.t[i][2] + ')' : '') + '\n\n' : '')).join('') + 'Fark: ' + x.tr + '\n\nel-Askerî, el-Furûk, s. ' + x.s + '\nhttps://tumerkancimen.com/fark/#' + x.id;
    let ok = true; try { await navigator.clipboard.writeText(text); } catch (e) { ok = false; }
    if (UI) UI.toast(ok ? 'Kopyalandı' : 'Kopyalanamadı', !ok);
  }
  function card(x) {
    const c = el('article', 'f-card'); c.id = x.id;
    const h = el('h2', '', x.at + ' '); h.append(el('i', '', 'ile'), ' ' + x.bt);
    const bas = el('div', 'f-bas'); bas.append(h, pair('f-pair', x));
    const a = el('a', 'f-btn', 'Şâmile ↗'); a.href = 'https://shamela.ws/book/10414/' + x.p; a.target = '_blank'; a.rel = 'noopener';
    const foot = el('div', 'f-foot'), ops = el('div'); ops.append(btn('f-btn', 'Kopyala', () => copy(x)), a);
    // Cürcânî'nin aynı kelimeye verdiği tarif
    (T[x.id] || []).forEach((m, i) => { if (!m) return; const t = el('a', 'f-btn', "Ta'rîfât: " + (i ? x.bt : x.at)); t.href = '../tarifat/#m' + m; ops.append(t); }); foot.append(el('span', 'f-src', 'el-Furûk, s. ' + x.s), ops);
    const oz = el('p', 'f-ozet'); oz.append(el('b', '', 'Fark:'), ' ' + x.tr);
    c.append(el('span', 'f-cat', B[x.k]), bas, tarifler(x), oz, tdv(x), foot);
    return c;
  }
  function show(n) {
    const f = document.createDocumentFragment(); found.slice(shown, shown + n).forEach((x) => f.appendChild(card(x)));
    grid.appendChild(f); shown = Math.min(found.length, shown + n);
    more.hidden = shown >= found.length; more.textContent = 'Daha fazla göster (' + (found.length - shown) + ')';
  }
  function filter() {
    const q = norm($('#fq').value.trim()), k = sel.value, ks = grup === '' ? null : GRUP[grup];
    // Önce kelimenin kendisinde, sonra açıklamada geçenler
    const pool = D.filter((x) => (k !== '' ? x.k === Number(k) : !ks || ks.includes(x.k))), inPair = pool.filter((x) => x.w.includes(q));
    found = q ? inPair.concat(pool.filter((x) => !x.w.includes(q) && x.h.includes(q))) : pool;
    grid.textContent = ''; shown = 0; show(ADIM);
    const n = $('#fn'); n.textContent = ''; if (found.length) n.append(el('b', '', String(found.length)), ' fark'); else n.textContent = 'Bu kelime bulunamadı';
  }
  function setGrup(g) {
    grup = g; sel.value = '';
    document.querySelectorAll('.f-kon [data-g]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.g === g)));
    const ks = g === '' ? null : GRUP[g];
    sel.textContent = ''; sel.append(new Option('Bütün alt konular', ''));
    B.forEach((t, k) => { if (!ks || ks.includes(k)) sel.append(new Option(t + ' (' + D.filter((x) => x.k === k).length + ')', String(k))); });
    sel.disabled = !!ks && ks.length < 2;
  }
  function open(id) {
    const x = D.find((y) => y.id === id); if (!x) return;
    tab('sozluk');
    if (!document.getElementById(id)) { $('#fq').value = ''; setGrup(''); sel.value = String(x.k); filter(); while (!document.getElementById(id) && shown < found.length) show(ADIM); }
    const c = document.getElementById(id); document.querySelectorAll('.is-hedef').forEach((y) => y.classList.remove('is-hedef')); c.classList.add('is-hedef'); c.scrollIntoView();
  }
  const fromHash = () => { let id = ''; try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { return; } if (id) open(id); };

  // Sekmeler ve telefonda alt gezinme
  const tabs = [...document.querySelectorAll('[data-tab]')]; let bnav = null;
  function tab(id) {
    tabs.forEach((t) => { const on = t.dataset.tab === id; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
    $('#secSozluk').hidden = id !== 'sozluk'; $('#secSina').hidden = id !== 'sina'; if (bnav) bnav.setActive(id);
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => tab(t.dataset.tab));
    t.addEventListener('keydown', (e) => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; const n = tabs[(i + 1) % tabs.length]; tab(n.dataset.tab); n.focus(); });
  });
  if (UI) {
    bnav = UI.initBottomNav([{ id: 'sozluk', label: 'Sözlük', icon: 'book-open' }, { id: 'sina', label: 'Kendini Sına', icon: 'help-circle' }], (id) => { tab(id); window.scrollTo(0, 0); });
    UI.initFilterSheet({ triggerMount: '#fBar', nodes: ['#fSuz'], label: 'Konular' });
  }
  tab('sozluk');

  // Günün farkı: seçme çiftler arasından, yerel tarihe göre
  function gunun() {
    const S = D.filter((x) => x.o), t = new Date(), x = S[Math.floor(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5) % S.length], v = $('#fv');
    const l = el('div'), m = el('div', 'tool-spotlight-meta'), r = el('div', 'row-g');
    m.append(el('b', '', x.at + ' ile ' + x.bt), ' · ' + x.tr);
    l.append(el('div', 'tool-spotlight-label', 'Günün farkı · ' + B[x.k]), pair('tool-spotlight-ar', x), m);
    r.append(btn('pill-btn', 'Kopyala', () => copy(x)), btn('pill-btn', 'Sözlükte aç', () => open(x.id)));
    v.append(l, r); v.hidden = false;
  }
  const baglar = fetch('../tarifat/baglar.json?v=2').then((r) => (r.ok ? r.json() : {})).catch(() => ({}));
  Promise.all([fetch('data.json?v=3').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }), baglar]).then(([d, b]) => {
    T = b.fark || {}; V = b.tdv || {}; VA = b.tdvAd || {};
    B = d.bolumler; D = d.farklar.map((x) => ({ ...x, w: norm([x.a, x.b, x.at, x.bt].join(' ')), h: norm(x.tr + ' ' + x.t.map((m) => (m ? m[0] + ' ' + m[1] : '')).join(' ')) }));
    gunun(); setGrup(''); $('#fq').value = new URLSearchParams(location.search).get('q') || ''; filter(); fromHash();
    $('#fq').addEventListener('input', filter); sel.addEventListener('change', filter);
    document.querySelectorAll('.f-kon [data-g]').forEach((b) => b.addEventListener('click', () => { setGrup(b.dataset.g); filter(); }));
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
    const [t, a, b] = Q[i], box = $('#qOps'), res = $('#qRes'); $('#qText').textContent = t; res.textContent = ''; box.textContent = '';
    (Math.random() < 0.5 ? [a, b] : [b, a]).forEach((w) => {
      const o = btn('', w, () => {
        all++; if (w === a) ok++;
        [...box.children].forEach((x) => { x.disabled = true; if (x.textContent === a) x.classList.add('ok'); else if (x === o) x.classList.add('bad'); });
        $('#qPuan').textContent = ok + '/' + all;
        const x = D.find((y) => (y.a === a && y.b === b) || (y.a === b && y.b === a));
        res.append(el('b', '', w === a ? 'Doğru. ' : 'Bu kez değil. ')); if (x) { res.append(x.tr + ' '); const l = el('a', '', 'Sözlükte aç'); l.href = '#' + x.id; l.addEventListener('click', () => open(x.id)); res.append(l); }
      });
      o.lang = 'ar'; box.appendChild(o);
    });
  }
  $('#qNext').onclick = ask; ask();
})();
