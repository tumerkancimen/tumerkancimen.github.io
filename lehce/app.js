/* Ürdün & Şam Günlük Arapçası Sözlüğü — Arama, Çalışma Kartları ve Günlük 6'lı Eşleştirme */
(function () {
  'use strict';
  const DATA = window.LEHCE_DATA || [];
  if (!DATA.length) return;

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  const CATS = {
    all: 'Tümü',
    mutfak: 'Mutfak & Yiyecek',
    ev: 'Ev & Eşya',
    sehir: 'Şehir & Teknoloji',
    ifade: 'Günlük İfadeler',
    fiil: 'Fiiller',
    duygu: 'İnsan, Duygu & Genel'
  };

  const KNOWN_KEY = 'lehce_known_v1';
  function getKnown() {
    try { return new Set(JSON.parse(localStorage.getItem(KNOWN_KEY) || '[]')); } catch (_) { return new Set(); }
  }
  function saveKnown(s) { try { localStorage.setItem(KNOWN_KEY, JSON.stringify([...s])); } catch (_) {} updateStats(); }
  function updateStats() {
    $('#stTotal').textContent = DATA.length;
    $('#stKnown').textContent = getKnown().size;
  }

  function speakAr(text) {
    if (!('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.split('/')[0].trim());
      u.lang = 'ar-JO';
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  let activeTab = new URLSearchParams(location.search).get('tab') || 'sozluk';
  if (!['sozluk', 'kart', 'oyun'].includes(activeTab)) activeTab = 'sozluk';

  const SPK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg>';

  // Interleave categories for a rich, varied default view instead of grouped synonym runs
  const INTERLEAVED = (() => {
    const order = ['ifade', 'mutfak', 'fiil', 'ev', 'sehir', 'duygu'];
    const buckets = order.map((c) => DATA.filter((w) => w.c === c));
    const out = [];
    let added = true;
    let idx = 0;
    while (added) {
      added = false;
      for (const b of buckets) {
        if (idx < b.length) { out.push(b[idx]); added = true; }
      }
      idx++;
    }
    return out;
  })();

  /* =================== 1. SÖZLÜK =================== */
  let dCat = 'all', dQuery = '', dPage = 1;
  function renderDict() {
    const host = $('#lSozluk');
    const q = dQuery.trim().toLowerCase();
    const base = (dCat === 'all' && !q) ? INTERLEAVED : DATA;
    const list = base.filter((w) => {
      if (dCat !== 'all' && w.c !== dCat) return false;
      if (q && !`${w.ar} ${w.tr} ${w.p}`.toLowerCase().includes(q)) return false;
      return true;
    });
    const perPage = 60;
    const totalPages = Math.max(1, Math.ceil(list.length / perPage));
    if (dPage > totalPages) dPage = 1;
    const slice = list.slice((dPage - 1) * perPage, dPage * perPage);
    const known = getKnown();

    host.innerHTML = `
      <div class="bar">
        <div class="row-g">
          ${Object.entries(CATS).map(([k, v]) => `<button type="button" class="pill-btn" data-dcat="${k}" aria-pressed="${dCat === k}">${esc(v)}</button>`).join('')}
        </div>
        <div class="row-g">
          <input type="search" id="dSearch" class="inp" value="${esc(dQuery)}" placeholder="Arapça veya Türkçe ara...">
          <span style="font-size:0.83rem;color:var(--ink-muted)"><b>${list.length}</b> kelime</span>
        </div>
      </div>

      <div class="w-grid">
        ${slice.map((w, i) => `<article class="w-card">
          <div class="w-ar" lang="ar" dir="rtl">${esc(w.ar)}</div>
          <div class="w-tr">${esc(w.tr)}</div>
          <div class="w-foot">
            <span class="w-pron">${w.p ? esc(w.p) : esc(CATS[w.c] || '')}</span>
            <div class="row-g" style="gap:4px">
              <button type="button" class="w-mini-btn" data-spk="${i}" title="Dinle" aria-label="Dinle">${SPK_SVG}</button>
              <button type="button" class="w-mini-btn" data-cp="${i}" title="Kopyala">Kopyala</button>
              <button type="button" class="w-mini-btn" data-kn="${esc(w.ar)}" style="${known.has(w.ar) ? 'border-color:var(--emerald);color:var(--emerald)' : ''}">${known.has(w.ar) ? '✓' : '+'}</button>
            </div>
          </div>
        </article>`).join('')}
      </div>

      ${totalPages > 1 ? `<div class="row-g" style="justify-content:center;padding-bottom:32px;gap:12px">
        <button type="button" class="pill-btn" id="dPrev" ${dPage <= 1 ? 'disabled' : ''}>← Önceki</button>
        <span style="font-size:0.86rem;color:var(--ink-muted)">Sayfa ${dPage} / ${totalPages}</span>
        <button type="button" class="pill-btn" id="dNext" ${dPage >= totalPages ? 'disabled' : ''}>Sonraki →</button>
      </div>` : ''}
    `;

    host.querySelectorAll('[data-dcat]').forEach((b) => { b.onclick = () => { dCat = b.dataset.dcat; dPage = 1; renderDict(); }; });
    const ds = $('#dSearch');
    ds.oninput = (e) => {
      dQuery = e.target.value; dPage = 1;
      const pos = ds.selectionStart;
      renderDict();
      const el = $('#dSearch'); if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
    host.querySelectorAll('[data-spk]').forEach((b) => { b.onclick = () => speakAr(slice[Number(b.dataset.spk)].ar); });
    host.querySelectorAll('[data-cp]').forEach((b) => {
      b.onclick = async () => {
        const w = slice[Number(b.dataset.cp)];
        try { await navigator.clipboard.writeText(`${w.ar} — ${w.tr}`); b.textContent = '✓'; setTimeout(() => { b.textContent = 'Kopyala'; }, 1200); } catch (_) {}
      };
    });
    host.querySelectorAll('[data-kn]').forEach((b) => {
      b.onclick = () => {
        const k = getKnown(); const key = b.dataset.kn;
        if (k.has(key)) k.delete(key); else k.add(key);
        saveKnown(k); renderDict();
      };
    });
    if ($('#dPrev')) $('#dPrev').onclick = () => { dPage--; renderDict(); scrollTo({ top: 0, behavior: 'smooth' }); };
    if ($('#dNext')) $('#dNext').onclick = () => { dPage++; renderDict(); scrollTo({ top: 0, behavior: 'smooth' }); };
  }

  /* =================== 2. ÇALIŞMA KARTLARI =================== */
  let fcCat = 'all', fcDeck = [], fcIdx = 0, fcFlipped = false;
  function buildDeck() {
    const known = getKnown();
    let pool = DATA.filter((w) => fcCat === 'all' || w.c === fcCat);
    const unknown = pool.filter((w) => !known.has(w.ar));
    if (unknown.length >= 5) pool = unknown;
    fcDeck = [...pool].sort(() => Math.random() - 0.5);
    fcIdx = 0; fcFlipped = false;
    renderCards();
  }

  function renderCards() {
    const host = $('#lKart');
    if (!fcDeck.length) buildDeck();
    const w = fcDeck[fcIdx % fcDeck.length];
    const known = getKnown();
    const isKnown = known.has(w.ar);

    host.innerHTML = `
      <div class="bar" style="justify-content:center">
        ${Object.entries(CATS).map(([k, v]) => `<button type="button" class="pill-btn" data-fcat="${k}" aria-pressed="${fcCat === k}">${esc(v)}</button>`).join('')}
      </div>
      <div class="fc-wrap">
        <div class="fc-card" id="fcBox" role="button" tabindex="0">
          <span style="font-size:0.74rem;letter-spacing:0.14em;text-transform:uppercase;color:var(--ink-muted)">${esc(CATS[w.c])} · Kart ${(fcIdx % fcDeck.length) + 1} / ${fcDeck.length}</span>
          <div class="fc-ar" lang="ar" dir="rtl">${esc(w.ar)}</div>
          ${w.p ? `<div class="w-pron" style="font-size:0.9rem">${esc(w.p)}</div>` : ''}
          ${fcFlipped
            ? `<div class="fc-tr" style="margin-top:8px">${esc(w.tr)}</div>`
            : `<div style="font-size:0.86rem;color:var(--ink-muted);margin-top:10px">Türkçe anlamını görmek için karta dokun</div>`}
        </div>
        <div class="row-g" style="justify-content:center;margin-top:14px;gap:10px">
          <button type="button" class="pill-btn" id="fcSpk" style="display:inline-flex;align-items:center;gap:6px">${SPK_SVG} Dinle</button>
          <button type="button" class="pill-btn is-emerald" id="fcKnow">${isKnown ? 'Öğrenildi ✓' : 'Öğrendim ✓'}</button>
          <button type="button" class="pill-btn is-accent" id="fcNext">Sonraki kart →</button>
        </div>
      </div>
    `;

    host.querySelectorAll('[data-fcat]').forEach((b) => { b.onclick = () => { fcCat = b.dataset.fcat; buildDeck(); }; });
    const flip = () => { fcFlipped = !fcFlipped; renderCards(); };
    $('#fcBox').onclick = flip;
    $('#fcBox').onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } };
    $('#fcSpk').onclick = () => speakAr(w.ar);
    $('#fcKnow').onclick = () => { const k = getKnown(); k.add(w.ar); saveKnown(k); fcIdx++; fcFlipped = false; renderCards(); };
    $('#fcNext').onclick = () => { fcIdx++; fcFlipped = false; renderCards(); };
  }

  /* =================== 3. GÜNÜN 6'LI LEHÇE EŞLEŞTİRMESİ =================== */
  function todayYmd() {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }
  function hashSeed(str) {
    let h = 2166136261 >>> 0;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return h >>> 0;
  }
  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  let mTimer = null;
  function stopMTimer() { if (mTimer) { clearInterval(mTimer); mTimer = null; } }

  function startMatch(mode) {
    stopMTimer();
    const host = $('#lOyun');
    const ymd = todayYmd();
    const rnd = mode === 'daily' ? mulberry32(hashSeed('lehce-daily-' + ymd)) : Math.random;
    const pool = DATA.filter((w) => w.tr.length <= 32);
    const chosen = [], usedAr = new Set(), usedTr = new Set();
    let guard = 0;
    while (chosen.length < 6 && guard < 300) {
      guard++;
      const w = pool[Math.floor(rnd() * pool.length)];
      if (!usedAr.has(w.ar) && !usedTr.has(w.tr)) { usedAr.add(w.ar); usedTr.add(w.tr); chosen.push(w); }
    }
    const left = [...chosen].sort(() => rnd() - 0.5);
    const right = [...chosen].sort(() => rnd() - 0.5);
    let sel = null, done = 0, errs = 0;
    const t0 = Date.now();

    host.innerHTML = `<div class="m-wrap">
      <div class="row-g" style="justify-content:space-between;margin-bottom:12px">
        <div class="row-g">
          <button type="button" class="pill-btn" id="mDailyBtn" aria-pressed="${mode === 'daily'}">✦ Günün 6 Kelimesi</button>
          <button type="button" class="pill-btn" id="mFreeBtn" aria-pressed="${mode === 'free'}">Serbest Tur</button>
        </div>
        <span style="font-size:0.86rem;color:var(--gold-bright)" id="mClock">⏱ 0 sn</span>
      </div>
      <div class="m-box" id="mBox">
        <div class="row-g" style="justify-content:space-between">
          <span style="font-size:0.86rem;color:var(--ink-muted)">Arapça ifadeyi Türkçe karşılığıyla eşleştir</span>
          <span style="font-size:0.84rem;color:var(--ink-muted)">Hata: <b id="mErrs">0</b></span>
        </div>
        <div class="m-cols">
          <div>${left.map((w) => `<button type="button" class="m-btn" data-side="L" data-key="${esc(w.ar)}"><span class="ar" style="font-size:1.3rem">${esc(w.ar)}</span></button>`).join('')}</div>
          <div>${right.map((w) => `<button type="button" class="m-btn" data-side="R" data-key="${esc(w.ar)}"><span>${esc(w.tr)}</span></button>`).join('')}</div>
        </div>
      </div>
    </div>`;

    $('#mDailyBtn').onclick = () => startMatch('daily');
    $('#mFreeBtn').onclick = () => startMatch('free');
    mTimer = setInterval(() => {
      const c = $('#mClock'); if (!c) { stopMTimer(); return; }
      c.textContent = '⏱ ' + Math.round((Date.now() - t0) / 1000) + ' sn';
    }, 500);

    host.querySelectorAll('.m-btn').forEach((b) => {
      b.onclick = () => {
        if (b.disabled) return;
        if (!sel || sel.dataset.side === b.dataset.side) {
          if (sel) sel.classList.remove('is-sel');
          sel = b; b.classList.add('is-sel'); return;
        }
        if (sel.dataset.key === b.dataset.key) {
          [sel, b].forEach((x) => { x.disabled = true; x.classList.remove('is-sel'); x.classList.add('is-ok'); });
          done++; sel = null;
          if (done === 6) {
            stopMTimer();
            const sec = Math.max(1, Math.round((Date.now() - t0) / 1000) + errs * 5);
            const stars = errs === 0 ? '⭐⭐⭐' : errs <= 2 ? '⭐⭐' : '⭐';
            const shareTxt = `tumerkancimen.com/lehce · Günün Lehçe Eşleştirmesi (${ymd})\n${stars}  ⏱ ${sec} sn · ${errs} hata\nhttps://tumerkancimen.com/lehce/?tab=oyun`;
            setTimeout(() => {
              $('#mBox').innerHTML = `<div style="text-align:center;padding:12px 0">
                <p class="eyebrow" style="justify-content:center">Tamamlandı!</p>
                <h2 style="font-family:var(--font-display);font-size:1.8rem;margin:6px 0">${sec} sn · ${errs} hata</h2>
                <div style="font-size:1.3rem;margin-bottom:16px">${stars}</div>
                <div class="row-g" style="justify-content:center;gap:10px">
                  <button type="button" class="pill-btn is-accent" id="mShare">Skoru paylaş</button>
                  <button type="button" class="pill-btn" id="mAgain">Yeni serbest tur</button>
                </div>
                <p id="mMsg" style="font-size:0.84rem;color:var(--emerald);margin:10px 0 0"></p>
              </div>`;
              $('#mShare').onclick = async () => { try { await navigator.clipboard.writeText(shareTxt); $('#mMsg').textContent = 'Skor panoya kopyalandı!'; } catch (_) {} };
              $('#mAgain').onclick = () => startMatch('free');
            }, 350);
          }
        } else {
          errs++; $('#mErrs').textContent = errs;
          const prev = sel;
          [prev, b].forEach((x) => { x.classList.remove('is-sel'); x.classList.add('is-bad'); });
          setTimeout(() => { [prev, b].forEach((x) => x.classList.remove('is-bad')); }, 420);
          sel = null;
        }
      };
    });
  }

  function switchTab(tab) {
    stopMTimer();
    activeTab = tab;
    document.querySelectorAll('[data-ltab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.ltab === tab ? 'true' : 'false'));
    $('#lSozluk').hidden = tab !== 'sozluk';
    $('#lKart').hidden = tab !== 'kart';
    $('#lOyun').hidden = tab !== 'oyun';
    if (tab === 'sozluk') renderDict();
    else if (tab === 'kart') renderCards();
    else if (tab === 'oyun') startMatch('daily');
  }

  document.querySelectorAll('[data-ltab]').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.ltab)));
  updateStats();
  switchTab(activeTab);
})();
