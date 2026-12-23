(function () {
  'use strict';
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const UI = window.AIBIC_UI;
  const ALAN = { B: ['Belâgat', 'البلاغة'], N: ['Nahiv', 'النحو'], S: ['Sarf', 'الصرف'], A: ['Aruz', 'العروض'], F: ['Fıkıh', 'الفقه'], U: ['Fıkıh usulü', 'أصول الفقه'], K: ['Kelâm', 'الكلام'], T: ['Tasavvuf', 'التصوف'], M: ['Mantık ve münazara', 'المنطق'], L: ['Felsefe ve tabiat', 'الحكمة'], H: ['Hadis', 'الحديث'], R: ['Fırkalar', 'الفرق'], Q: ["Kur'an ilimleri", 'القرآن'], D: ['Dil ve ahlâk', 'اللغة'] };
  const HARF = [...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'];
  const nf = (n) => n.toLocaleString('tr-TR');
  const norm = (s) => String(s).toLocaleLowerCase('tr').normalize('NFD')
    .replace(/[\u0300-\u036f\u0610-\u061a\u064B-\u065f\u0670\u0640]/g, '').replace(/['’‘`ʿʾ\-]/g, '').replace(/ı/g, 'i')
    .replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').replace(/\s+/g, ' ').trim();
  const store = {
    get(k, d) { try { const v = JSON.parse(localStorage.getItem('tarifat:' + k)); return v == null ? d : v; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('tarifat:' + k, JSON.stringify(v)); } catch (e) { /* depolama kapalı */ } }
  };
  // Kayıtlar sıra numarasıyla değil sayfa + terimle tutulur; metin düzeltilince kaymaz.
  let D = [], X = {}, byKey = new Map(), byW = new Map(), saved = new Set(store.get('saved', [])), known = new Set(store.get('known', []));
  let harf = '', shown = 0, hits = [], sel = null, bnav = null;
  const STEP = 60, genis = window.matchMedia('(min-width:900px)');
  const alanOpts = (all) => `<option value="">${all}</option>` + Object.keys(ALAN).map((k) => `<option value="${k}">${ALAN[k][0]} (${nf(D.filter((e) => e.k === k).length)})</option>`).join('');

  /* TDV İslâm Ansiklopedisi: karşılığı belli olan terim maddeye, olmayan aramaya gider */
  const TDV = 'https://islamansiklopedisi.org.tr/';
  function tdv(e) {
    const m = X.tdv[e.i], ad = e.t.replace(/\s*[\[(].*$/, '');
    return `<h3>TDV İslâm Ansiklopedisi'nde</h3><p>${m ? m.map((s) => `<a href="${TDV}${s}" target="_blank" rel="noopener">${esc(X.tdvAd[s])} maddesi ↗</a>`).join('')
      : `<a href="${TDV}arama/${norm(ad.replace(/^e[lnstzrd][szhd]?-/, '').replace(/-/g, ' ')).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}" target="_blank" rel="noopener nofollow">“${esc(ad)}” için arama yap ↗</a>`}</p>`;
  }

  /* Tek madde */
  function madde(e) {
    const on = saved.has(e.key), ayni = byW.get(e.nw).filter((x) => x !== e), fk = X.fark[e.i] || [], bl = X.belagat[e.i];
    const cumle = (e.w + ' ' + e.d).split(/[.؛،:]/)[0].split(/\s+/).slice(0, 18).join(' ');
    const ilg = [
      tdv(e),
      ayni.length ? `<h3>Aynı terimin öteki tarifleri</h3><p>${ayni.map((x) => `<a href="#m${x.i + 1}">${esc(x.t)}, s. ${x.p}</a>`).join('')}</p>` : '',
      fk.length ? `<h3>Mâ'l-fark'ta karşılaştırın</h3><p>${fk.slice(0, 6).map((id) => `<a href="../fark/#${encodeURIComponent(id)}">${esc(X.farkAd[id])}</a>`).join('')}${fk.length > 6 ? `<a href="../fark/?q=${encodeURIComponent(e.w)}">Hepsi (${fk.length})</a>` : ''}</p>` : '',
      bl ? `<h3>Belâgat Atölyesi'nde</h3><p><a href="../belagat/?q=${encodeURIComponent(bl)}">Bu kavramı açın</a></p>` : ''
    ].join('');
    return `<article class="mad" data-i="${e.i}"><span class="iz" aria-hidden="true">${e.h}</span>
      <p class="hat" lang="ar">${esc(e.w)}</p><h2>${esc(e.t)}</h2><p class="yer">${ALAN[e.k][0]} · et-Ta'rîfât, s. ${e.p}</p>
      <p class="mana">${esc(e.m)}</p><p class="asil" lang="ar">${esc(e.d)}</p>
      <div class="btns"><button type="button" class="btn" data-act="save" aria-pressed="${on}">${on ? 'Kaydedildi' : 'Kaydet'}</button><button type="button" class="btn" data-act="copy">Kopyala</button><button type="button" class="btn" data-act="link">Bağlantı</button>
      <a class="btn" href="https://tumerkancimen.com/irab-motoru/?q=${encodeURIComponent(cumle)}" target="_blank" rel="noopener">İ'râbı ↗</a><a class="btn" href="https://shamela.ws/book/7312/${e.s}" target="_blank" rel="noopener">Şâmile ↗</a></div>
      <div class="ilg">${ilg}</div></article>`;
  }
  const satir = (e) => `<button type="button" class="satir" id="m${e.i + 1}" data-i="${e.i}" aria-expanded="false"><i>${e.p}</i><span><b>${esc(e.t)}</b><small>${ALAN[e.k][0]}</small></span><span class="hat" lang="ar">${esc(e.w)}</span></button>`;

  /* Geniş ekranda sağ panel, telefonda satırın altı */
  function sec(e, yaz) {
    $$('#liste .mad').forEach((x) => x.remove()); $$('#liste [aria-expanded="true"]').forEach((x) => x.setAttribute('aria-expanded', 'false'));
    sel = e; if (!e) { $('#oku').innerHTML = ''; $('#oku').hidden = true; return; }
    const r = $('#liste #m' + (e.i + 1)); if (r) r.setAttribute('aria-expanded', 'true');
    $('#oku').hidden = false;
    if (genis.matches) { $('#oku').innerHTML = madde(e); $('#oku').scrollTop = 0; } else if (r) r.insertAdjacentHTML('afterend', madde(e));
    if (yaz) history.replaceState(null, '', '#m' + (e.i + 1));
  }
  function filter() {
    const q = norm($('#q').value), k = $('#alan').value, bare = q.replace(/^ال/, ''), words = q.split(' ').filter(Boolean);
    hits = D.filter((e) => (!k || e.k === k) && (!harf || e.h === harf) && words.every((w) => e.hay.includes(w)));
    if (q) {
      const score = (e) => (e.nw === q || e.nw === bare || e.nt === q ? 0 : e.nw.startsWith(bare) || e.nt.startsWith(q) ? 1 : e.nw.includes(bare) || e.nt.includes(q) ? 2 : 3);
      hits = hits.map((e) => [score(e), e]).sort((a, b) => a[0] - b[0] || a[1].i - b[1].i).map((x) => x[1]);
    }
    shown = 0; $('#liste').innerHTML = ''; more();
    $('#say').textContent = hits.length ? `${nf(hits.length)} madde${harf || k || q ? '' : '. Soldaki sayı kitabın sayfasıdır.'}` : '';
    if (!hits.length) $('#liste').innerHTML = '<p class="t-bos">Bu aramayla eşleşen madde yok. Daha kısa yazmayı veya harf ve ilim dalı seçimini kaldırmayı deneyin.</p>';
    sec(genis.matches ? hits[0] || null : null);
  }
  function more() {
    $('#liste').insertAdjacentHTML('beforeend', hits.slice(shown, shown + STEP).map(satir).join(''));
    shown = Math.min(shown + STEP, hits.length); $('#more').hidden = shown >= hits.length;
  }
  function setHarf(h) { harf = h; $$('#harf button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.h === h))); }
  function ac(o) { $('#q').value = o.q || ''; $('#alan').value = o.k || ''; setHarf(o.h || ''); setTab('maddeler'); filter(); window.scrollTo(0, 0); }
  function git(e) {
    setTab('maddeler');
    if (!hits.includes(e)) { $('#q').value = ''; $('#alan').value = ''; setHarf(e.h); filter(); }
    while (!$('#liste #m' + (e.i + 1)) && shown < hits.length) more();
    sec(e, true); const r = $('#liste #m' + (e.i + 1)); if (r) window.scrollTo(0, r.getBoundingClientRect().top + scrollY - 90);
  }

  /* Ana sayfa */
  let gunE = null;
  function gunun(e) {
    gunE = e; const uzun = e.w.length > 12;
    $('#gun').innerHTML = `<div><p class="ust">${e === gunBul() ? 'Günün tarifi' : 'Rastgele bir tarif'} · ${ALAN[e.k][0]}</p><h2>${esc(e.t)}</h2><p class="mana">${esc(e.m)}</p><div class="btns"><button type="button" class="btn dolu" id="gunAc">Maddeyi aç</button><button type="button" class="btn" id="gunYeni">Başka bir tarif</button></div></div><p class="hat${uzun ? ' uzun' : ''}" lang="ar" style="margin:0">${esc(e.w)}</p>`;
    $('#gunAc').onclick = () => git(gunE);
    $('#gunYeni').onclick = () => { const P = uygun(); gunun(P[Math.floor(Math.random() * P.length)]); $('#gunYeni').focus(); };
  }
  // Günün tarifi: dil, belâgat, usul, mantık, tasavvuf ve ahlâkın orta uzunluktaki notsuz tariflerinden, yerel tarihe göre
  const uygun = () => D.filter((e) => 'BNSUMTD'.includes(e.k) && e.m.length > 90 && e.m.length < 420 && !e.m.includes('[') && e.w.length < 18);
  function gunBul() { const P = uygun(), t = new Date(); return P[(Math.floor(Date.UTC(t.getFullYear(), t.getMonth(), t.getDate()) / 864e5) * 397) % P.length]; }
  function ilerle() {
    const b = D.filter((e) => known.has(e.key));
    $('#ilrSay').textContent = b.length ? `${nf(D.length)} tariften ${nf(b.length)} tanesini biliyorsunuz.` : 'Kartlarda "Biliyorum" dediğiniz tarifler burada sayılır.';
    $('#ilrBar').style.width = (b.length / D.length * 100) + '%';
    $('#dal').innerHTML = Object.keys(ALAN).map((k) => {
      const n = D.filter((e) => e.k === k).length, m = b.filter((e) => e.k === k).length;
      return `<button type="button" data-k="${k}"><span class="hat" lang="ar">${ALAN[k][1]}</span><b>${ALAN[k][0]}</b><small>${nf(n)} tarif${m ? `, ${nf(m)} biliniyor` : ''}</small>${m ? `<span class="cubuk"><i style="width:${m / n * 100}%"></i></span>` : ''}</button>`;
    }).join('');
  }

  function setTab(id) {
    $$('[data-tab]').forEach((b) => { const on = b.dataset.tab === id; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; $('#sec-' + b.dataset.tab).hidden = !on; });
    if (bnav) bnav.setActive(id);
    if (!D.length) return;
    if (id === 'ana') ilerle();
    if (id === 'defter') renderDefter();
    if (id === 'kartlar' && !$('#kartKutu')) initKart();
    if (id === 'test' && !$('#soruKutu')) initTest();
  }
  function renderDefter() {
    const L = [...saved].map((k) => byKey.get(k)).filter(Boolean).sort((a, b) => a.i - b.i);
    $('#sec-defter').innerHTML = L.length ? `<p class="t-say">${nf(L.length)} madde. Kayıtlar yalnız bu tarayıcıda durur.</p>${L.map((e) => `<div class="p" style="padding:0">${madde(e)}</div>`).join('')}`
      : '<div class="p"><h2>Henüz madde kaydetmediniz</h2><p class="t-bos" style="padding:8px 0 14px">Bir maddeyi açıp "Kaydet" dediğinizde burada toplanır.</p><button type="button" class="btn dolu" data-git="maddeler">Maddelere git</button></div>';
  }
  const syncSaved = () => { $('#savedCount').textContent = nf([...saved].filter((k) => byKey.has(k)).length); };
  function copy(text, ok) {
    const son = (iyi) => UI && UI.toast(iyi ? ok : 'Kopyalanamadı', !iyi);
    navigator.clipboard ? navigator.clipboard.writeText(text).then(() => son(true), () => son(false)) : son(false);
  }

  document.addEventListener('click', (ev) => {
    const g = ev.target.closest('[data-git]'); if (g) { setTab(g.dataset.git); window.scrollTo(0, 0); return; }
    const s = ev.target.closest('.satir'); if (s) { const e = D[+s.dataset.i]; sec(!genis.matches && sel === e ? null : e, true); return; }
    const b = ev.target.closest('[data-act]'); if (!b) return;
    const e = D[+b.closest('.mad').dataset.i];
    if (b.dataset.act === 'copy') copy(`${e.w}: ${e.d}\n\n${e.t}: ${e.m}\n\nSeyyid Şerîf el-Cürcânî, et-Ta'rîfât (Beyrut: Dârü'l-Kütübi'l-İlmiyye, 1403/1983), ${e.p}.`, 'Madde kopyalandı');
    if (b.dataset.act === 'link') copy(`${location.origin}${location.pathname}#m${e.i + 1}`, 'Bağlantı kopyalandı');
    if (b.dataset.act === 'save') {
      const on = !saved.has(e.key); on ? saved.add(e.key) : saved.delete(e.key);
      store.set('saved', [...saved]); syncSaved();
      $$(`.mad[data-i="${e.i}"] [data-act="save"]`).forEach((x) => { x.setAttribute('aria-pressed', String(on)); x.textContent = on ? 'Kaydedildi' : 'Kaydet'; });
    }
  });
  $('#liste').addEventListener('keydown', (ev) => {
    if (ev.key !== 'ArrowDown' && ev.key !== 'ArrowUp') return;
    const L = $$('#liste .satir'), n = L[L.indexOf(document.activeElement) + (ev.key === 'ArrowDown' ? 1 : -1)]; if (!n) return;
    ev.preventDefault(); n.focus(); if (genis.matches) sec(D[+n.dataset.i], true);
  });

  /* Kartlar */
  function shuffle(a) { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
  function initKart() {
    $('#sec-kartlar').innerHTML = `<div class="t-set"><select class="inp" id="kAlan" aria-label="İlim dalı">${alanOpts('Bütün ilim dalları')}</select><button type="button" class="pill-btn" id="kSaved" aria-pressed="false">Yalnız kaydettiklerim</button><span class="t-say" id="kSay" role="status"></span></div><div id="kartKutu"></div>`;
    let q = [], cur = null, open = false;
    const pool = () => D.filter((e) => (!$('#kAlan').value || e.k === $('#kAlan').value) && ($('#kSaved').getAttribute('aria-pressed') !== 'true' || saved.has(e.key)));
    const start = () => { q = shuffle(pool().filter((e) => !known.has(e.key))); next(); };
    function next() { cur = q.shift() || null; open = false; draw(); }
    function draw() {
      const p = pool(), b = p.filter((e) => known.has(e.key)).length, K = $('#kartKutu');
      $('#kSay').textContent = p.length ? `${nf(p.length)} tariften ${nf(b)} tanesi biliniyor` : '';
      if (!cur) {
        K.innerHTML = p.length ? '<p class="t-bos">Bu seçimdeki bütün tarifleri bildiniz.</p><button type="button" class="btn dolu" id="kReset">Baştan başla</button>' : '<p class="t-bos">Bu seçimde kaydedilmiş madde yok.</p>';
        if ($('#kReset')) $('#kReset').onclick = () => { p.forEach((e) => known.delete(e.key)); store.set('known', [...known]); start(); };
        return;
      }
      K.innerHTML = `<button type="button" class="t-kart" id="kCev" aria-expanded="${open}"><span class="hat" lang="ar">${esc(cur.w)}</span>${open ? `<b>${esc(cur.t)}</b><span class="mn">${esc(cur.m)}</span>` : '<small>Manayı görmek için karta dokunun</small>'}</button>
        <div class="t-act"><button type="button" class="btn" id="kNo">Tekrar sor</button><button type="button" class="btn dolu" id="kYes">Biliyorum</button></div>`;
      $('#kCev').onclick = () => { open = !open; draw(); $('#kCev').focus(); };
      $('#kNo').onclick = () => { q.splice(Math.min(6, q.length), 0, cur); next(); };
      $('#kYes').onclick = () => { known.add(cur.key); store.set('known', [...known]); next(); };
    }
    $('#kAlan').onchange = start;
    $('#kSaved').onclick = (ev) => { const b = ev.currentTarget; b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); start(); };
    start();
  }

  /* Test: tarif verilir, terim sorulur. Terimi ele veren tarifler sorulmaz. */
  function initTest() {
    $('#sec-test').innerHTML = `<div class="t-set"><select class="inp" id="tAlan" aria-label="İlim dalı">${alanOpts('Bütün ilim dalları')}</select></div><div class="p is-gold t-soru" id="soruKutu"></div>`;
    const stem = (s) => norm(s.replace(/[\[(].*$/, '')).split(' ').filter((w) => w.length > 3).map((w) => w.slice(0, 5));
    const usable = D.filter((e) => e.m.length > 35 && e.m.length < 330 && !/\[|aksidir|zıddıdır|karşıtıdır|gibidir\.$/.test(e.m) && !stem(e.t).some((w) => norm(e.m).includes(w)));
    let no = 0, ok = 0, prev = null; const LEN = 10;
    function ask() {
      const k = $('#tAlan').value, P = usable.filter((e) => !k || e.k === k); let e;
      do { e = P[Math.floor(Math.random() * P.length)]; } while (P.length > 1 && e === prev);
      prev = e; no++;
      const opts = [e], seen = new Set([e.nw]);
      for (const x of shuffle(D.filter((y) => y.k === e.k && y.w.length < 32))) { if (opts.length === 4) break; if (!seen.has(x.nw) && x.nt !== e.nt) { seen.add(x.nw); opts.push(x); } }
      const B = $('#soruKutu');
      B.innerHTML = `<div class="t-say" style="margin:0">Soru ${no} / ${LEN}</div><div class="cubuk"><i style="width:${no / LEN * 100}%"></i></div><p>${esc(e.m)}</p><div class="t-ops">${shuffle(opts).map((x) => `<button type="button" lang="ar" dir="rtl" data-o="${x.i}">${esc(x.w)}</button>`).join('')}</div><div id="tRes" role="status">Bu tarif hangi terimin?</div>`;
      $$('[data-o]', B).forEach((b) => { b.onclick = () => {
        const right = +b.dataset.o === e.i; if (right) ok++;
        $$('[data-o]', B).forEach((x) => { x.disabled = true; if (+x.dataset.o === e.i) x.classList.add('ok'); else if (x === b) x.classList.add('bad'); });
        $('#tRes').innerHTML = `<p>${right ? 'Doğru.' : 'Yanlış.'} Terim: <b>${esc(e.t)}</b> (${ALAN[e.k][0]}, s. ${e.p})</p><button type="button" class="btn dolu" id="tNext">${no < LEN ? 'Sonraki soru' : 'Sonucu gör'}</button>`;
        $('#tNext').onclick = no < LEN ? ask : end; $('#tNext').focus({ preventScroll: true });
      }; });
    }
    function end() { $('#soruKutu').innerHTML = `<h2>${LEN} sorudan ${ok} doğru</h2><div class="btns" style="margin-top:16px"><button type="button" class="btn dolu" id="tAgain">Yeni test</button><button type="button" class="btn" data-git="kartlar">Kartlarla çalış</button></div>`; $('#tAgain').onclick = begin; }
    const begin = () => { no = 0; ok = 0; ask(); };
    $('#tAlan').onchange = begin; begin();
  }

  if (UI && UI.initBottomNav) bnav = UI.initBottomNav([{ id: 'ana', label: 'Ana sayfa', icon: 'home' }, { id: 'maddeler', label: 'Maddeler', icon: 'book-open' }, { id: 'kartlar', label: 'Kartlar', icon: 'layers' }, { id: 'test', label: 'Test', icon: 'award' }, { id: 'defter', label: 'Kayıtlı', icon: 'book-marked' }], (id) => { setTab(id); window.scrollTo(0, 0); });
  $$('[data-tab]').forEach((b, i, L) => {
    b.addEventListener('click', () => { setTab(b.dataset.tab); window.scrollTo(0, 0); });
    b.addEventListener('keydown', (e) => { if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return; const n = L[(i + (e.key === 'ArrowRight' ? 1 : L.length - 1)) % L.length]; setTab(n.dataset.tab); n.focus(); });
  });
  const goHash = () => { const m = /^#m(\d+)$/.exec(location.hash), e = m && D[+m[1] - 1]; if (e) git(e); return !!e; };

  fetch('data.json?v=20261227').then((r) => { if (!r.ok) throw new Error(r.status); return r.json(); }).then((d) => {
    X = d; D = d.maddeler.map(([w, t, m, dd, k, h, p, s], i) => ({ i, w, t, m, d: dd, k, h, p, s, nw: norm(w).replace(/^ال/, ''), nt: norm(t.replace(/\s*[\[(].*$/, '')), hay: norm(w + ' ' + t + ' ' + m + ' ' + dd) }));
    const c = {}; D.forEach((e) => { const k = e.s + '|' + e.nw; c[k] = (c[k] || 0) + 1; e.key = k + (c[k] > 1 ? '|' + c[k] : ''); byKey.set(e.key, e); if (!byW.has(e.nw)) byW.set(e.nw, []); byW.get(e.nw).push(e); });
    const say = (h) => nf(D.filter((e) => e.h === h).length);
    $('#alan').innerHTML = alanOpts('Bütün ilim dalları');
    $('#harf').innerHTML = '<button type="button" data-h="" aria-pressed="true" lang="tr" style="font:600 .9rem var(--ui);padding-inline:10px">Tümü</button>' + HARF.map((h) => `<button type="button" data-h="${h}" aria-pressed="false" aria-label="${h}, ${say(h)} madde">${h}</button>`).join('');
    $('#harfler').innerHTML = HARF.map((h) => `<button type="button" data-h="${h}" aria-label="${h}, ${say(h)} madde"><b>${h}</b><small>${say(h)}</small></button>`).join('');
    $('#harf').onclick = (ev) => { const b = ev.target.closest('[data-h]'); if (b) { setHarf(b.dataset.h); filter(); } };
    $('#harfler').onclick = (ev) => { const b = ev.target.closest('[data-h]'); if (b) ac({ h: b.dataset.h }); };
    $('#dal').onclick = (ev) => { const b = ev.target.closest('[data-k]'); if (b) ac({ k: b.dataset.k }); };
    $('#araForm').onsubmit = (ev) => { ev.preventDefault(); ac({ q: $('#q0').value }); };
    $('#ornAra').onclick = (ev) => { const b = ev.target.closest('button'); if (b) ac({ q: b.textContent }); };
    let t; $('#q').oninput = () => { clearTimeout(t); t = setTimeout(() => { if ($('#q').value.trim()) setHarf(''); filter(); }, 120); };
    $('#alan').onchange = filter; $('#more').onclick = more; genis.addEventListener('change', () => { if (sel) sec(sel); else filter(); });
    syncSaved(); gunun(gunBul()); filter();
    const q = new URLSearchParams(location.search).get('q');
    if (!goHash()) { if (q) ac({ q }); else setTab($('[data-tab][aria-selected="true"]').dataset.tab); }
    window.addEventListener('hashchange', goHash);
  }).catch(() => { $('#say').textContent = $('#gun').textContent = 'Maddeler yüklenemedi. Bağlantınızı kontrol edip sayfayı yenileyin.'; });
})();
