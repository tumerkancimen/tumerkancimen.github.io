/* Ürdün & Şam Günlük Arapçası Sözlüğü — Arama, Çalışma Kartları ve Günlük 6'lı Eşleştirme (17 Dil) */
(function () {
  'use strict';
  const DATA = window.LEHCE_DATA || [];
  if (!DATA.length) return;

  const I18N = window.AIBIC_I18N;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  const UI_TR = {
    _title: 'Günlük Arapça Lehçe Sözlüğü (Ürdün & Şam) — Tümerkan Çimen',
    _desc: 'Ürdün ve Şam günlük konuşma Arapçasından 737 kelime ve ifade: anlık arama, telaffuz dinleme, çalışma kartları ve günlük 6\'lı eşleştirme.',
    back: '← Tümerkan Çimen',
    navBelagat: 'Belâgat',
    navHarita: 'Harita',
    navYds: 'YDS Arapça',
    navIrab: "İ'râb Motoru",
    navSite: 'Site',
    eyebrow: 'Günlük Konuşma Arapçası · Ürdün & Şam',
    title: 'Günlük Arapça Lehçe Sözlüğü',
    lead: 'Ürdün’de geçen beş yılın saha notlarından derlenen 800 günlük kelime, deyim ve sokak ifadesi — anlık arama, çalışma kartları ve günlük eşleştirme oyunuyla.',
    statWord: 'Kelime',
    statKnown: 'Öğrenilen',
    tabsAria: 'Sözlük modları',
    tabDict: 'Sözlük & Arama',
    tabCards: 'Çalışma Kartları',
    tabMatch: 'Günün Eşleştirmesi',
    footCopy: '© 2026 Tümerkan Çimen · Ürdün & Şam Lehçesi',
    footHome: 'Ana sayfa',
    footBelagat: 'Belâgat',
    footHarita: 'Harita',
    footUpdates: 'Yenilikler',
    cat_all: 'Tümü',
    cat_mutfak: 'Mutfak & Yiyecek',
    cat_ev: 'Ev & Eşya',
    cat_sehir: 'Şehir & Teknoloji',
    cat_ifade: 'Günlük İfadeler',
    cat_fiil: 'Fiiller',
    cat_duygu: 'İnsan, Duygu & Genel',
    searchPh: 'Arapça veya anlam ara...',
    wordsUnit: 'kelime',
    listen: 'Dinle',
    copy: 'Kopyala',
    prev: '← Önceki',
    next: 'Sonraki →',
    pageOf: 'Sayfa',
    cardLabel: 'Kart',
    tapToReveal: 'Anlamını görmek için karta dokun',
    knownDone: 'Öğrenildi',
    markKnown: 'Öğrendim',
    nextCard: 'Sonraki kart →',
    daily6: 'Günün 6 Kelimesi',
    freeRound: 'Serbest Tur',
    secUnit: 'sn',
    matchHint: 'Arapça ifadeyi karşılığıyla eşleştir',
    errorsLabel: 'Hata:',
    completed: 'Tamamlandı!',
    errWord: 'hata',
    shareScore: 'Skoru paylaş',
    copiedScore: 'Skor panoya kopyalandı!',
    newFreeRound: 'Yeni serbest tur',
    shareTitle: 'Günün Lehçe Eşleştirmesi',
    fasikulWord: 'Fasikül',
    backToFasikuls: '← Fasiküller',
    fasikulHint: 'Her fasikül 20 karttan oluşur · Kart başına 10 saniye süre',
    fasikulDone: 'Fasikül Tamamlandı!',
    nextFasikul: 'Sonraki fasikül →',
    replayFasikul: 'Bu fasikülü tekrarla',
    timeUp: 'Süre doldu!',
    pauseTimer: 'Duraklat',
    resumeTimer: 'Devam et',
    streakLbl: 'Seri',
    pronLbl: "Okunuş:",
    sortAria: "Sıralama",
    sortDefault: "Önerilen sıralama",
    sortAlpha: "Alfabetik (A–Z)",
    sortCat: "Kategoriye göre",
    sortAr: "Arapça alfabetik",
    synsLbl: "Eş anlamlılar",
    learned: "Öğrenildi",
    copied: "Kopyalandı",
    audioFail: "Ses çalınamadı",
    spotLbl: "Günün Lehçe Kelimesi",
    irabShort: "İ'râb ↗",
    irabTitle: "İ'râb Motoru'nda çözümle"
  };

  const CAT_KEYS = ['all', 'mutfak', 'ev', 'sehir', 'ifade', 'fiil', 'duygu'];
  let pack = null;
  let lang = I18N ? I18N.getLang('tr') : 'tr';
  const loadPack = I18N ? I18N.createLoader('i18n', '20261231B') : () => Promise.resolve(null);

  // Paketlerde henüz çevrilmemiş arayüz dizeleri için Türkçe yerine İngilizce yedek
  const UI_EN_FALLBACK = {
    fasikulWord: "Set",
    backToFasikuls: "← Sets",
    fasikulHint: "Each set has 20 cards · 10 seconds per card",
    fasikulDone: "Set Complete!",
    nextFasikul: "Next set →",
    replayFasikul: "Replay this set",
    timeUp: "Time’s up!",
    pauseTimer: "Pause",
    resumeTimer: "Resume",
    streakLbl: "Streak",
    pronLbl: "Pronunciation:",
    sortAria: "Sorting",
    sortDefault: "Suggested order",
    sortAlpha: "Alphabetical (A–Z)",
    sortCat: "By category",
    sortAr: "Arabic alphabetical",
    synsLbl: "Synonyms",
    learned: "Learned",
    copied: "Copied",
    audioFail: "Audio could not be played",
    spotLbl: "Dialect Word of the Day",
    irabShort: "I‘rāb ↗",
    irabTitle: "Analyze in I‘rāb Engine"
  };
  function T(k) {
    return (pack && pack.ui && pack.ui[k]) || (lang !== 'tr' && UI_EN_FALLBACK[k]) || UI_TR[k] || k;
  }
  function catName(c) {
    return T('cat_' + c);
  }
  function meaning(w) {
    if (lang === 'tr' || !pack || !pack.w) return w.tr;
    return pack.w[w.tr] || w.tr;
  }
  function irabUrl(arText) {
    const clean = String(arText || '').replace(/\([^)]*\)/g, ' ').replace(/\s+/g, ' ').trim();
    if (!/[\u0600-\u06FF]/.test(clean)) return '';
    return 'https://tumerkancimen.com/irab-motoru/?q=' + encodeURIComponent(clean.split(/\s+/).slice(0, 18).join(' '));
  }

  const KNOWN_KEY = 'lehce_known_v1';
  function getKnown() {
    try { return new Set(JSON.parse(localStorage.getItem(KNOWN_KEY) || '[]')); } catch (_) { return new Set(); }
  }
  function mergeEcoLehce(localVal, remoteVal) {
    const l = localVal && Array.isArray(localVal.known) ? localVal.known : [];
    const r = remoteVal && Array.isArray(remoteVal.known) ? remoteVal.known : [];
    return { known: [...new Set([...l, ...r])] };
  }
  function writeEcoLehce(merged) {
    if (!merged || !Array.isArray(merged.known)) return;
    try { localStorage.setItem(KNOWN_KEY, JSON.stringify(merged.known)); } catch (_) {}
    updateStats();
  }
  function syncEcoLehce() {
    if (!window.AIBIC_SYNC) return Promise.resolve({ status: 'unavailable' });
    return window.AIBIC_SYNC.syncNamespace('eco_lehce', () => ({ known: [...getKnown()] }), mergeEcoLehce, writeEcoLehce);
  }
  function saveKnown(s) {
    try { localStorage.setItem(KNOWN_KEY, JSON.stringify([...s])); } catch (_) {}
    updateStats();
    if (window.AIBIC_SYNC) {
      window.AIBIC_SYNC.scheduleSync('eco_lehce', () => ({ known: [...getKnown()] }), mergeEcoLehce, writeEcoLehce, 1500);
    }
  }
  function updateStats() {
    if ($('#stTotal')) $('#stTotal').textContent = DATA.length;
    if ($('#stKnown')) $('#stKnown').textContent = getKnown().size;
  }

  function speakAr(text, btn) {
    if (window.AIBIC_TTS) {
      window.AIBIC_TTS.speak(text, { dialect: true, profile: 'levantine', firstOnly: true, button: btn || null });
      return;
    }
    if (window.AIBIC_UI) window.AIBIC_UI.toast(T('audioFail'), true);
  }
  function playSfx(kind) { if (window.AIBIC_TTS) window.AIBIC_TTS.sfx(kind); }

  let activeTab = new URLSearchParams(location.search).get('tab') || 'sozluk';
  if (!['sozluk', 'kart', 'oyun'].includes(activeTab)) activeTab = 'sozluk';

  const SPK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a9 9 0 0 1 0 14"/></svg>';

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

  /* =================== 1. SÖZLÜK (ALFABETİK / KATEGORİYE GÖRE SIRALAMA + EŞ ANLAMLILAR) =================== */
  let dCat = 'all', dQuery = '', dPage = 1, dSort = 'default';
  const CAT_ORDER = ['ifade', 'mutfak', 'fiil', 'ev', 'sehir', 'duygu'];

  function renderDict() {
    const host = $('#lSozluk');
    const q = dQuery.trim().toLowerCase();
    const base = (dCat === 'all' && !q && dSort === 'default') ? INTERLEAVED : DATA;
    let list = base.filter((w) => {
      if (dCat !== 'all' && w.c !== dCat) return false;
      if (q) {
        const synTxt = (w.syns || []).map((s) => `${s.ar} ${s.p}`).join(' ');
        const altTxt = (w.altTr || []).join(' ');
        const hay = `${w.ar} ${meaning(w)} ${w.tr} ${w.p} ${w.meta || ''} ${altTxt} ${synTxt}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (dSort === 'alpha') {
      list = [...list].sort((a, b) => meaning(a).localeCompare(meaning(b), 'tr'));
    } else if (dSort === 'ar') {
      list = [...list].sort((a, b) => a.ar.localeCompare(b.ar, 'ar'));
    } else if (dSort === 'cat') {
      list = [...list].sort((a, b) => {
        const ca = CAT_ORDER.indexOf(a.c), cb = CAT_ORDER.indexOf(b.c);
        if (ca !== cb) return (ca < 0 ? 99 : ca) - (cb < 0 ? 99 : cb);
        return meaning(a).localeCompare(meaning(b), 'tr');
      });
    }

    const perPage = 60;
    const totalPages = Math.max(1, Math.ceil(list.length / perPage));
    if (dPage > totalPages) dPage = 1;
    const slice = list.slice((dPage - 1) * perPage, dPage * perPage);
    const known = getKnown();

    host.innerHTML = `
      <div class="aibic-filter-bar" id="lFilterBar"></div>
      <div class="bar">
        <div class="row-g" id="lCatFilters">
          ${CAT_KEYS.map((k) => `<button type="button" class="pill-btn" data-dcat="${k}" aria-pressed="${dCat === k}">${esc(catName(k))}</button>`).join('')}
        </div>
        <div class="row-g" id="lSearchSort">
          <input type="search" id="dSearch" class="inp" value="${esc(dQuery)}" placeholder="${esc(T('searchPh'))}">
          <select id="dSort" class="inp" aria-label="${esc(T('sortAria'))}">
            <option value="default"${dSort === 'default' ? ' selected' : ''}>${esc(T('sortDefault'))}</option>
            <option value="alpha"${dSort === 'alpha' ? ' selected' : ''}>${esc(T('sortAlpha'))}</option>
            <option value="cat"${dSort === 'cat' ? ' selected' : ''}>${esc(T('sortCat'))}</option>
            <option value="ar"${dSort === 'ar' ? ' selected' : ''}>${esc(T('sortAr'))}</option>
          </select>
          <span style="font-size:0.83rem;color:var(--ink-muted);white-space:nowrap"><b>${list.length}</b> ${esc(T('wordsUnit'))}</span>
        </div>
      </div>

      <div class="w-grid">
        ${slice.map((w, i) => `<article class="w-card">
          <span class="w-cat-line">${esc(catName(w.c) || '')}</span>
          <div class="w-ar" lang="ar" dir="rtl">${esc(w.ar)}</div>
          <div class="w-pron-line">${esc(T('pronLbl'))} ${esc(w.p || '')}</div>
          <div class="w-tr">${esc(meaning(w))}</div>
          ${lang === 'tr' && Array.isArray(w.altTr) ? w.altTr.map((am) => `<div class="w-alt-line">${esc(am)}</div>`).join('') : ''}
          ${lang === 'tr' && w.meta ? `<div class="w-meta-line">${esc(w.meta)}</div>` : ''}
          ${lang === 'tr' && w.note ? `<div class="w-meta-line">${esc(w.note)}</div>` : ''}
          ${Array.isArray(w.syns) && w.syns.length ? `<div class="w-syns">
            <span class="w-syns-lbl">${esc(T('synsLbl'))}</span>
            <div class="w-syns-list">
              ${w.syns.map((s) => `<button type="button" class="w-syn-chip" data-syn-spk="${esc(s.ar)}" title="${esc(T('listen'))}"><span class="ar" lang="ar" dir="rtl">${esc(s.ar)}</span><small>${esc(s.p || '')}</small></button>`).join('')}
            </div>
          </div>` : ''}
          <div class="w-foot">
            <button type="button" class="w-mini-btn" data-spk="${i}" title="${esc(T('listen'))}" aria-label="${esc(T('listen'))}">${SPK_SVG}<span>${esc(T('listen'))}</span></button>
            <button type="button" class="w-mini-btn" data-cp="${i}" title="${esc(T('copy'))}">${esc(T('copy'))}</button>
            ${irabUrl(w.ar) ? `<a class="w-mini-btn" href="${esc(irabUrl(w.ar))}" target="_blank" rel="noopener" title="${esc(T('irabTitle'))}" style="text-decoration:none">${esc(T('irabShort'))}</a>` : ''}
            <button type="button" class="w-mini-btn" data-kn="${esc(w.ar)}" style="${known.has(w.ar) ? 'border-color:var(--emerald);color:var(--emerald)' : ''}">${known.has(w.ar) ? esc(T('learned')) : '+'}</button>
          </div>
        </article>`).join('')}
      </div>

      ${totalPages > 1 ? `<div class="row-g" style="justify-content:center;padding-bottom:32px;gap:12px">
        <button type="button" class="pill-btn" id="dPrev" ${dPage <= 1 ? 'disabled' : ''}>${esc(T('prev'))}</button>
        <span style="font-size:0.86rem;color:var(--ink-muted)">${esc(T('pageOf'))} ${dPage} / ${totalPages}</span>
        <button type="button" class="pill-btn" id="dNext" ${dPage >= totalPages ? 'disabled' : ''}>${esc(T('next'))}</button>
      </div>` : ''}
    `;

    host.querySelectorAll('[data-dcat]').forEach((b) => { b.onclick = () => { dCat = b.dataset.dcat; dPage = 1; renderDict(); }; });
    const dSortEl = $('#dSort');
    if (dSortEl) dSortEl.onchange = () => { dSort = dSortEl.value; dPage = 1; renderDict(); };
    if (window.AIBIC_UI) {
      document.querySelectorAll('.aibic-filter-sheet[data-lehce-fs]').forEach((el) => el.remove());
      const fs = AIBIC_UI.initFilterSheet({ triggerMount: '#lFilterBar', nodes: ['#lCatFilters'], label: 'Filtreler' });
      if (fs && fs.sheet) fs.sheet.setAttribute('data-lehce-fs', '1');
    }
    const ds = $('#dSearch');
    ds.oninput = (e) => {
      dQuery = e.target.value; dPage = 1;
      const pos = ds.selectionStart;
      renderDict();
      const el = $('#dSearch'); if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
    host.querySelectorAll('[data-spk]').forEach((b) => { b.onclick = () => speakAr(slice[Number(b.dataset.spk)].ar, b); });
    host.querySelectorAll('[data-syn-spk]').forEach((b) => { b.onclick = () => speakAr(b.dataset.synSpk, b); });
    host.querySelectorAll('[data-cp]').forEach((b) => {
      b.onclick = async () => {
        const w = slice[Number(b.dataset.cp)];
        try { await navigator.clipboard.writeText(`${w.ar} (${w.p}) — ${meaning(w)}`); b.textContent = T('copied'); setTimeout(() => { b.textContent = T('copy'); }, 1200); } catch (_) {}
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

  /* =================== 2. ÇALIŞMA KARTLARI (FASİKÜLSÜZ, SADE 10 SN KART DESTESİ) =================== */
  const CARD_SECONDS = 10;
  let fcCat = 'all';
  let fcDeck = [];
  let fcIdx = 0;
  let fcFlipped = false;
  let fcTimedOut = false;
  let fcPaused = false;
  let fcRemainMs = CARD_SECONDS * 1000;
  let fcTimerId = null;

  function stopFcTimer() {
    if (fcTimerId) { clearInterval(fcTimerId); fcTimerId = null; }
  }

  function spawnConfetti(container) {
    if (!container) return;
    const layer = document.createElement('div');
    layer.className = 'aibic-confetti';
    const colors = ['#4ea884', '#0f4c3a', '#e2be6c', '#72cfa0', '#fcfcf9'];
    for (let i = 0; i < 30; i++) {
      const piece = document.createElement('i');
      piece.style.left = (Math.random() * 96 + 2) + '%';
      piece.style.background = colors[i % colors.length];
      piece.style.animationDelay = (Math.random() * 0.45) + 's';
      piece.style.animationDuration = (1.05 + Math.random() * 0.7) + 's';
      layer.appendChild(piece);
    }
    container.appendChild(layer);
    setTimeout(() => { if (layer.parentNode) layer.remove(); }, 2200);
  }

  function buildDeck(shuffleIt) {
    const pool = fcCat === 'all' ? [...INTERLEAVED] : DATA.filter((w) => w.c === fcCat);
    if (shuffleIt) {
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pool[i], pool[j]] = [pool[j], pool[i]];
      }
    }
    fcDeck = pool;
    fcIdx = 0;
    fcFlipped = false;
    fcTimedOut = false;
    fcPaused = false;
    fcRemainMs = CARD_SECONDS * 1000;
  }

  function updateFcTimerDom() {
    const sec = Math.max(0, Math.ceil(fcRemainMs / 1000));
    const pct = Math.max(0, Math.min(100, (fcRemainMs / (CARD_SECONDS * 1000)) * 100));
    const fill = $('#fcTimerFill');
    const pill = $('#fcTimerPill');
    if (fill) {
      fill.style.width = pct + '%';
      fill.classList.toggle('is-warn', sec <= 5 && sec > 2);
      fill.classList.toggle('is-low', sec <= 2);
    }
    if (pill) {
      pill.textContent = `${sec} ${T('secUnit')}`;
      pill.classList.toggle('is-low', sec <= 2);
    }
  }

  function startFcTimer() {
    stopFcTimer();
    if (fcFlipped || fcPaused) return;
    let last = Date.now();
    fcTimerId = setInterval(() => {
      if (fcFlipped || fcPaused || activeTab !== 'kart') {
        stopFcTimer();
        return;
      }
      const now = Date.now();
      fcRemainMs = Math.max(0, fcRemainMs - (now - last));
      last = now;
      updateFcTimerDom();
      if (fcRemainMs <= 0) {
        stopFcTimer();
        fcTimedOut = true;
        fcFlipped = true;
        const card = $('#fcBox');
        if (card) {
          card.classList.add('is-flipped');
          const backTag = $('#fcTimeoutSlot');
          if (backTag) backTag.innerHTML = `<span class="fc-timeout-tag">${esc(T('timeUp'))}</span>`;
        }
      }
    }, 100);
  }

  function nextFcCard(markCurrentKnown) {
    stopFcTimer();
    if (markCurrentKnown && fcDeck[fcIdx]) {
      const k = getKnown();
      k.add(fcDeck[fcIdx].ar);
      saveKnown(k);
    }
    fcIdx = (fcIdx + 1) % Math.max(1, fcDeck.length);
    fcFlipped = false;
    fcTimedOut = false;
    fcPaused = false;
    fcRemainMs = CARD_SECONDS * 1000;
    renderCards();
  }

  function renderCards() {
    stopFcTimer();
    const host = $('#lKart');
    if (!fcDeck.length) buildDeck(false);
    const known = getKnown();

    const catBar = `<div class="bar" style="justify-content:center">
      ${CAT_KEYS.map((k) => `<button type="button" class="pill-btn" data-fcat="${k}" aria-pressed="${fcCat === k}">${esc(catName(k))}</button>`).join('')}
      <button type="button" class="pill-btn" id="fcShuffle">${window.AIBIC_UI ? AIBIC_UI.icon('shuffle', 14) : ''} Karıştır</button>
    </div>`;

    const w = fcDeck[fcIdx] || fcDeck[0];
    if (!w) { host.innerHTML = catBar; return; }
    const isKnown = known.has(w.ar);
    const secNow = Math.max(0, Math.ceil(fcRemainMs / 1000));
    const pctNow = Math.max(0, Math.min(100, (fcRemainMs / (CARD_SECONDS * 1000)) * 100));

    host.innerHTML = `${catBar}
      <div class="fc-wrap">
        <div class="fc-topbar">
          <span style="font-weight:700;color:var(--muted);font-size:.88rem">${esc(catName(w.c))} · ${fcIdx + 1} / ${fcDeck.length}</span>
          <div class="row-g" style="gap:6px">
            <span class="fc-timer-pill${secNow <= 2 ? ' is-low' : ''}" id="fcTimerPill">${secNow} ${esc(T('secUnit'))}</span>
            <button type="button" class="w-mini-btn" id="fcPauseBtn">${esc(fcPaused ? T('resumeTimer') : T('pauseTimer'))}</button>
          </div>
        </div>
        <div class="fc-timer-bar"><div class="fc-timer-fill${secNow <= 2 ? ' is-low' : secNow <= 5 ? ' is-warn' : ''}" id="fcTimerFill" style="width:${pctNow}%"></div></div>
        <div class="fc-stage">
          <div class="fc-card${fcFlipped ? ' is-flipped' : ''}" id="fcBox" role="button" tabindex="0">
            <div class="fc-face fc-front">
              <span class="w-cat-line">${esc(catName(w.c))}</span>
              <div class="fc-ar" lang="ar" dir="rtl">${esc(w.ar)}</div>
              <div class="w-pron-line">${esc(w.p || '')}</div>
              <div style="font-size:0.84rem;color:var(--muted);margin-top:8px">${esc(T('tapToReveal'))}</div>
            </div>
            <div class="fc-face fc-back">
              <div id="fcTimeoutSlot">${fcTimedOut ? `<span class="fc-timeout-tag">${esc(T('timeUp'))}</span>` : ''}</div>
              <div class="fc-ar" lang="ar" dir="rtl" style="font-size:1.7rem;opacity:.88">${esc(w.ar)}</div>
              <div class="fc-tr">${esc(meaning(w))}</div>
              ${lang === 'tr' && Array.isArray(w.altTr) ? w.altTr.map((am) => `<div class="w-alt-line">${esc(am)}</div>`).join('') : ''}
              ${lang === 'tr' && w.meta ? `<div style="font-size:.84rem;color:var(--muted)">${esc(w.meta)}</div>` : ''}
              <div class="w-pron-line">${esc(w.p || '')}</div>
            </div>
          </div>
        </div>
        <div class="row-g" style="justify-content:center;margin-top:16px;gap:10px;flex-wrap:wrap">
          <button type="button" class="pill-btn" id="fcSpk">${SPK_SVG}<span>${esc(T('listen'))}</span></button>
          ${irabUrl(w.ar) ? `<a class="pill-btn" href="${esc(irabUrl(w.ar))}" target="_blank" rel="noopener" title="${esc(T('irabTitle'))}" style="text-decoration:none">${esc(T('irabShort'))}</a>` : ''}
          <button type="button" class="pill-btn is-emerald" id="fcKnow">${esc(isKnown ? T('knownDone') : T('markKnown'))}</button>
          <button type="button" class="pill-btn is-accent" id="fcNext">${esc(T('nextCard'))}</button>
        </div>
      </div>
    `;

    host.querySelectorAll('[data-fcat]').forEach((b) => { b.onclick = () => { fcCat = b.dataset.fcat; buildDeck(false); renderCards(); }; });
    if ($('#fcShuffle')) $('#fcShuffle').onclick = () => { buildDeck(true); renderCards(); };
    $('#fcPauseBtn').onclick = () => {
      fcPaused = !fcPaused;
      $('#fcPauseBtn').textContent = fcPaused ? T('resumeTimer') : T('pauseTimer');
      if (fcPaused) stopFcTimer(); else startFcTimer();
    };
    const flip = () => {
      fcFlipped = !fcFlipped;
      const box = $('#fcBox');
      if (box) box.classList.toggle('is-flipped', fcFlipped);
      if (fcFlipped) stopFcTimer(); else startFcTimer();
    };
    $('#fcBox').onclick = flip;
    $('#fcBox').onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(); } };
    let fcTouchX = 0;
    $('#fcBox').ontouchstart = (e) => { fcTouchX = e.touches[0].clientX; };
    $('#fcBox').ontouchend = (e) => {
      const dx = e.changedTouches[0].clientX - fcTouchX;
      if (dx < -55) nextFcCard(false);
      else if (dx > 55) { playSfx('ok'); nextFcCard(true); }
    };
    $('#fcSpk').onclick = () => speakAr(w.ar, $('#fcSpk'));
    $('#fcKnow').onclick = () => { playSfx('ok'); nextFcCard(true); };
    $('#fcNext').onclick = () => nextFcCard(false);

    startFcTimer();
  }

  document.addEventListener('keydown', (e) => {
    if (activeTab !== 'kart' || e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
    if (e.key === ' ') { e.preventDefault(); const b = $('#fcBox'); if (b) b.click(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); const n = $('#fcNext'); if (n) n.click(); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); const k = $('#fcKnow'); if (k) k.click(); }
  });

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
  let mMode = 'daily';
  function stopMTimer() { if (mTimer) { clearInterval(mTimer); mTimer = null; } }

  function startMatch(mode) {
    mMode = mode;
    stopMTimer();
    const host = $('#lOyun');
    const ymd = todayYmd();
    const rnd = mode === 'daily' ? mulberry32(hashSeed('lehce-daily-' + ymd)) : Math.random;
    const pool = DATA.filter((w) => w.tr.length <= 32);
    const chosen = [], usedAr = new Set(), usedMean = new Set();
    let guard = 0;
    while (chosen.length < 6 && guard < 300) {
      guard++;
      const w = pool[Math.floor(rnd() * pool.length)];
      const mn = meaning(w);
      if (!usedAr.has(w.ar) && !usedMean.has(mn)) { usedAr.add(w.ar); usedMean.add(mn); chosen.push(w); }
    }
    const left = [...chosen].sort(() => rnd() - 0.5);
    const right = [...chosen].sort(() => rnd() - 0.5);
    let sel = null, done = 0, errs = 0, streak = 0;
    const t0 = Date.now();

    host.innerHTML = `<div class="m-wrap">
      <div class="row-g" style="justify-content:space-between;margin-bottom:12px">
        <div class="row-g">
          <button type="button" class="pill-btn" id="mDailyBtn" aria-pressed="${mode === 'daily'}">${esc(T('daily6'))}</button>
          <button type="button" class="pill-btn" id="mFreeBtn" aria-pressed="${mode === 'free'}">${esc(T('freeRound'))}</button>
        </div>
        <div class="row-g" style="gap:8px">
          <span id="mStreakSlot"></span>
          <span style="font-size:0.86rem;color:var(--gold-bright)" id="mClock">0 ${esc(T('secUnit'))}</span>
        </div>
      </div>
      <div class="m-box" id="mBox">
        <div class="row-g" style="justify-content:space-between">
          <span style="font-size:0.86rem;color:var(--ink-muted)">${esc(T('matchHint'))}</span>
          <span style="font-size:0.84rem;color:var(--ink-muted)">${esc(T('errorsLabel'))} <b id="mErrs">0</b></span>
        </div>
        <div class="m-cols">
          <div>${left.map((w, idx) => `<button type="button" class="m-btn" style="animation-delay:${idx * 45}ms" data-side="L" data-key="${esc(w.ar)}"><span class="ar" style="font-size:1.3rem">${esc(w.ar)}</span></button>`).join('')}</div>
          <div>${right.map((w, idx) => `<button type="button" class="m-btn" style="animation-delay:${idx * 45 + 30}ms" data-side="R" data-key="${esc(w.ar)}"><span>${esc(meaning(w))}</span></button>`).join('')}</div>
        </div>
      </div>
    </div>`;

    $('#mDailyBtn').onclick = () => startMatch('daily');
    $('#mFreeBtn').onclick = () => startMatch('free');
    mTimer = setInterval(() => {
      const c = $('#mClock'); if (!c) { stopMTimer(); return; }
      c.textContent = '' + Math.round((Date.now() - t0) / 1000) + ' ' + T('secUnit');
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
          done++; streak++; sel = null; playSfx('ok');
          if ($('#mStreakSlot') && streak >= 2) {
            $('#mStreakSlot').innerHTML = `<span class="m-streak">${esc(T('streakLbl'))} ×${streak}</span>`;
          }
          if (done === 6) {
            stopMTimer();
            const sec = Math.max(1, Math.round((Date.now() - t0) / 1000) + errs * 5);
            const stars = errs === 0 ? '⭐⭐⭐' : errs <= 2 ? '⭐⭐' : '⭐';
            const shareTxt = `tumerkancimen.com/lehce · ${T('shareTitle')} (${ymd})\n${stars}  ${sec} ${T('secUnit')} · ${errs} ${T('errWord')}\nhttps://tumerkancimen.com/lehce/?tab=oyun`;
            setTimeout(() => {
              $('#mBox').innerHTML = `<div style="text-align:center;padding:18px 0;animation:aibicPopIn .4s ease">
                <p class="eyebrow" style="justify-content:center">${esc(T('completed'))}</p>
                <h2 style="font-family:var(--font-display);font-size:1.8rem;margin:6px 0">${sec} ${esc(T('secUnit'))} · ${errs} ${esc(T('errWord'))}</h2>
                <div style="font-size:1.45rem;margin-bottom:16px">${stars}</div>
                <div class="row-g" style="justify-content:center;gap:10px">
                  <button type="button" class="pill-btn is-accent" id="mShare">${esc(T('shareScore'))}</button>
                  <button type="button" class="pill-btn" id="mAgain">${esc(T('newFreeRound'))}</button>
                </div>
                <p id="mMsg" style="font-size:0.84rem;color:var(--emerald);margin:10px 0 0"></p>
              </div>`;
              spawnConfetti($('#mBox'));
              playSfx('win');
              $('#mShare').onclick = async () => { try { await navigator.clipboard.writeText(shareTxt); $('#mMsg').textContent = T('copiedScore'); } catch (_) {} };
              $('#mAgain').onclick = () => startMatch('free');
            }, 350);
          }
        } else {
          errs++; streak = 0; $('#mErrs').textContent = errs; playSfx('bad');
          if ($('#mStreakSlot')) $('#mStreakSlot').innerHTML = '';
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
    stopFcTimer();
    activeTab = tab;
    document.querySelectorAll('[data-ltab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.ltab === tab ? 'true' : 'false'));
    $('#lSozluk').hidden = tab !== 'sozluk';
    $('#lKart').hidden = tab !== 'kart';
    $('#lOyun').hidden = tab !== 'oyun';
    if (tab === 'sozluk') renderDict();
    else if (tab === 'kart') renderCards();
    else if (tab === 'oyun') startMatch(mMode);
  }

  async function applyLanguage(newLang) {
    lang = newLang;
    pack = lang === 'tr' ? null : await loadPack(lang);
    if (I18N) {
      I18N.applyHtmlAttrs(lang);
      I18N.applyDom(pack ? pack.ui : null);
    }
    switchTab(activeTab);
    renderSpotlight();
  }

  if (I18N) {
    I18N.mountPicker($('#langSlot'));
    I18N.onChange(applyLanguage);
  }

  if (window.AIBIC_TTS) {
    if (window.LEHCE_AUDIO_MAP) window.AIBIC_TTS.setAudioPack('audio/', window.LEHCE_AUDIO_MAP, 'levantine');
    else window.AIBIC_TTS.setProfile('levantine');
    if ($('#ttsVoiceBar')) window.AIBIC_TTS.mountVoiceBar($('#ttsVoiceBar'));
  }
  function renderSpotlight(){
    const box = $('#lehceSpotlight');
    if (!box || !DATA.length) return;
    const dayIdx = Math.floor(Date.now() / 86400000) % DATA.length;
    const w = INTERLEAVED[dayIdx] || DATA[0];
    box.innerHTML =
      '<div>' +
        '<div class="tool-spotlight-label">' + esc(T('spotLbl')) + ' · ' + esc(catName(w.c) || '') + '</div>' +
        '<div class="tool-spotlight-ar" lang="ar" dir="rtl">' + esc(w.ar) + '</div>' +
        '<div class="tool-spotlight-meta"><strong>' + esc(meaning(w)) + '</strong>' + (w.p ? ' · ' + esc(w.p) : '') + '</div>' +
      '</div>' +
      '<div class="row-g" style="gap:8px;flex-wrap:wrap">' +
        '<button type="button" class="pill-btn" id="lehceSpotSpeak">' + (window.AIBIC_UI ? AIBIC_UI.icon('volume-2', 16) : '') + '<span>' + esc(T('listen')) + '</span></button>' +
        (irabUrl(w.ar) ? '<a class="pill-btn" href="' + esc(irabUrl(w.ar)) + '" target="_blank" rel="noopener" style="text-decoration:none">' + esc(T('irabShort')) + '</a>' : '') +
      '</div>';
    const sp = $('#lehceSpotSpeak');
    if (sp) sp.onclick = () => speakAr(w.ar, sp);
  }
  renderSpotlight();
  if (window.AIBIC_SYNC && $('#lehceSyncBadge')) {
    const syncCtrl = window.AIBIC_SYNC.mountBadge($('#lehceSyncBadge'), {
      onSync: () => syncEcoLehce().then((r) => { if (r && r.localChanged && activeTab === 'sozluk') renderDict(); return r; })
    });
    if (window.AIBIC_SYNC.getSession()) {
      syncEcoLehce().then((r) => {
        if (syncCtrl) syncCtrl.update(r && r.status === 'error' ? 'error' : 'synced');
        if (r && r.localChanged && activeTab === 'sozluk') renderDict();
      });
    }
  }
  document.querySelectorAll('[data-ltab]').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.ltab)));
  updateStats();
  applyLanguage(lang);
})();
