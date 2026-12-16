/* Belâgat & Edebiyat Atölyesi — Sözlük, 2.140 Kaynakça, Okuma Yolu, Kitaplar & Miftâh (17 Dil) */
(function () {
  'use strict';
  const CORE = window.BELAGAT_CORE;
  if (!CORE) return;

  const I18N = window.AIBIC_I18N;
  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

  const UI_TR = {
    _title: 'Belâgat & Edebiyat Atölyesi — Kavram Sözlüğü, 2.140 Kaynakça & Okuma Yolu · Tümerkan Çimen',
    _desc: 'Arap dili, belâgatı ve edebiyatı üzerine 104 temel kavram sözlüğü, 2.140 akademik makale/tez kaynakçası, 4 aşamalı okuma yolu, tez önerileri ve 281 temel kitap rehberi.',
    back: '← Tümerkan Çimen',
    navHarita: 'Harita & Silsileler ↗',
    navLehce: 'Lehçe Sözlüğü ↗',
    navYds: 'YDS Arapça ↗',
    navIrab: "İ'râb Motoru ↗",
    navSite: 'Site ↗',
    eyebrow: 'Açık Araştırma Merkezi',
    title: 'Belâgat &amp; Edebiyat <em>Atölyesi</em>',
    lead: 'Arap dili, belâgatı ve edebiyatı üzerine 104 temel kavram, 2.140 akademik makale/tez taraması, 4 aşamalı okuma yolu, tez önerileri ve 281 klasik–modern eser rehberi.',
    statConcept: 'Kavram',
    statSource: 'Kaynak',
    statReading: 'Okuma & Tez',
    statBooks: 'Temel Kitap',
    tabsAria: 'Atölye bölümleri',
    tabGlossary: 'Kavram Sözlüğü',
    tabBib: 'Akademik Kaynakça',
    tabReading: 'Okuma Yolu & Tez',
    tabBooks: 'Temel Kitaplar & Miftâh',
    tabYeterlilik: 'YL & Doktora Yeterlilik',
    yetTitle: 'Yüksek Lisans & Doktora Yeterlilik Merkezi',
    yetSub: 'Belâgat, meânî, beyân, bedî‘, klasik şerh geleneği ve i‘câz alanında akademik yeterlilik sınavları; başardıkça süslü madalya ve nişanlar kazan.',
    yetMedalsLbl: 'Madalya & Rozet',
    yetPassedLbl: 'Geçilen Modül',
    yetTracksTitle: 'Yeterlilik Sınav & Antrenman Modülleri',
    yetPassRule: 'Başarı barajı: %70 · İlerleme tarayıcıda saklanır',
    yetQWord: 'soru',
    yetBestLbl: 'En iyi',
    yetNotTried: 'Henüz çözülmedi',
    yetStartBtn: 'Sınava başla →',
    yetGalleryTitle: 'Madalyalar, Rozetler & Akademik Nişanlar',
    yetUnlocked: 'kazanıldı',
    yetEarned: 'Kazanıldı',
    yetLocked: 'Kilitli',
    yetPassed: 'Yeterlilik Başarıldı!',
    yetKeepGoing: 'Antrenman Tamamlandı',
    yetNewMedal: 'Yeni Madalya / Nişan Kazandın!',
    yetBackHub: 'Yeterlilik Merkezine Dön',
    yetStreak: 'Seri',
    yetRight: 'Doğru!',
    yetWrong: 'Yanlış.',
    yetMaxRank: 'En Yüksek Rütbe',
    footCopy: '© 2026 Tümerkan Çimen · Belâgat & Edebiyat Atölyesi',
    footHome: 'Ana sayfa ↗',
    footHarita: 'Harita ↗',
    footLehce: 'Lehçe ↗',
    footUpdates: 'Yenilikler ↗',
    all: 'Tümü',
    quizDoneTitle: 'Kavram Testi Tamamlandı',
    quizCorrect: 'doğru',
    tryAgain: 'Tekrar dene',
    close: 'Kapat',
    quizTitle: 'Kavram Testi',
    nextQ: 'Sonraki →',
    seeResult: 'Sonucu gör',
    glossarySearchPh: 'Terim, Arapça veya tanım ara...',
    startQuiz: '✦ Kavram Testi',
    startCards: '▤ Fasikül Kartları',
    backToList: '← Sözlük Listesi',
    starter20: '✦ Başlangıç (20 Temel)',
    fasikulWord: 'Fasikül',
    backToFasikuls: '← Fasiküller',
    allYears: 'Tüm Yıllar',
    yr2020: '2020–2026 (Güncel)',
    yr2010: '2010–2019',
    yr2000: '2000–2009',
    yrPre: '1999 ve Öncesi',
    copyIsnad: 'İSNAD 2 Kopyala',
    exportBib: 'BibTeX (.bib) İndir',
    exampleLbl: 'Şâhid · ',
    loadingBib: 'Kaynakça arşivi yükleniyor…',
    bibSearchPh: 'Yazar, başlık, eser veya dergi ara (2.140 kayıt)...',
    allTopics: 'Tüm Konular',
    allKinds: 'Tüm Türler',
    allLangs: 'Tüm Diller',
    onlyLinks: 'Yalnızca Linkli',
    recordsFound: 'kayıt bulundu',
    pageWord: 'Sayfa',
    copyCite: 'Künyeyi kopyala',
    copiedCite: 'Kopyalandı ✓',
    openSource: 'Kaynağa git ↗',
    prev: '← Önceki',
    next: 'Sonraki →',
    loadingReading: 'Okuma programı yükleniyor…',
    suggestedThesis: 'Önerilen Tez Fikri',
    problemLbl: 'Problem:',
    questionLbl: 'Araştırma Sorusu:',
    corpusLbl: 'İnceleme Alanı:',
    methodLbl: 'Yöntem:',
    readingProgress: 'Okuma İlerlemesi:',
    readingHint: 'Tamamladığın okumaları işaretle; ilerlemen bu tarayıcıda saklanır.',
    randThesis: '✦ Rastgele Tez Fikri Öner',
    readingNum: 'Okuma',
    doneBadge: 'Okundu ✓',
    markDone: 'Okundu işaretle',
    openText: 'Metni aç ↗',
    whyRead: 'Neden Bu Okuma?',
    recSection: 'Önerilen Okuma Bölümü',
    summaryLbl: 'Özet',
    evalLbl: 'Değerlendirme & Sınırlılıklar',
    keyConcepts: 'Anahtar Kavramlar',
    critQuestions: 'Eleştirel Okuma Soruları',
    thesisFromRead: 'Bu Okumadan Doğan Tez Önerisi',
    shortQ: 'Soru:',
    miftahTitle: 'Miftâh Geleneği: Metin → Telhîs → Şerh → Hâşiye',
    miftahSub: 'Klasik medrese belâgatının 5 katmanlı aktarım zinciri',
    layerLbl: 'Katman',
    booksTitle: 'Temel Kitaplar Rehberi',
    booksSub: 'Belâgat, lügat, şiir/nesir klasikleri ve Arap romanı',
    allSections: 'Tüm Bölümler',
    booksSearchPh: 'Kitap, yazar veya Arapça ad ara...',
    openAccess: 'Açık Erişim ↗',
    searchShamela: 'Şâmile’de ara ↗',
    kind_makale: 'makale',
    kind_tez: 'tez',
    kind_kitap: 'kitap',
    kind_bolum: 'kitap bölümü',
    kind_birincil: 'birincil',
    topic_tarih: 'Belâgat Tarihi',
    topic_fesahat: 'Fesâhat',
    topic_meani: 'Meânî',
    topic_beyan: 'Beyân',
    topic_badi: 'Bedî‘',
    topic_icaz: 'İ‘câzü’l-Kur’ân',
    topic_osmanli: 'Osmanlı & Şerh',
    topic_nahiv: 'Nahiv',
    topic_sarf: 'Sarf',
    topic_nakd: 'Şiir Tenkidi',
    topic_sahsiyet: 'Şahsiyetler',
    topic_terim: 'Terminoloji',
    topic_ekol: 'Ekoller',
    topic_modern: 'Çağdaş & Dilbilim',
    topic_ogretim: 'Öğretim'
  };

  const TOPIC_KEYS = ['tarih','fesahat','meani','beyan','badi','icaz','osmanli','nahiv','sarf','nakd','sahsiyet','terim','ekol','modern','ogretim'];
  const KIND_KEY_MAP = { 'makale': 'kind_makale', 'tez': 'kind_tez', 'kitap': 'kind_kitap', 'kitap bölümü': 'kind_bolum', 'birincil': 'kind_birincil' };

  let pack = null;
  let lang = I18N ? I18N.getLang('tr') : 'tr';
  const loadPack = I18N ? I18N.createLoader('i18n', '20261228') : () => Promise.resolve(null);

  function T(k) {
    return (pack && pack.ui && pack.ui[k]) || UI_TR[k] || k;
  }
  function gCatLabel(c) {
    return (pack && pack.glossaryCats && pack.glossaryCats[c]) || c;
  }
  function gEntry(x, idx) {
    const trItem = pack && pack.glossary && pack.glossary[idx];
    return {
      cat: gCatLabel(x.cat),
      term: (trItem && trItem.term) || (lang === 'en' && x.en ? x.en : x.tr),
      desc: (trItem && trItem.desc) || x.desc
    };
  }
  function bCatLabel(c) {
    return (pack && pack.bookCats && pack.bookCats[c]) || c;
  }

  const loadedScripts = {};
  function loadScript(src) {
    if (loadedScripts[src]) return loadedScripts[src];
    loadedScripts[src] = new Promise((res, rej) => {
      const s = document.createElement('script');
      s.src = src; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
    return loadedScripts[src];
  }

  let activeTab = new URLSearchParams(location.search).get('tab') || 'sozluk';
  if (!['sozluk', 'kaynakca', 'okuma', 'kitaplar', 'yeterlilik'].includes(activeTab)) activeTab = 'sozluk';

  /* =================== 1. KAVRAM SÖZLÜĞÜ, FASİKÜL KARTLARI & HIZLI TEST =================== */
  let gCat = 'all', gQuery = '', gQuiz = null, gCardMode = false;
  let gFasIdx = null, gCardPos = 0, gCardFlip = false, gCardTimer = null, gCardMs = 10000, gCardPaused = false;
  const gCats = [...new Set(CORE.glossary.map((x) => x.cat))];
  const G_KNOWN_KEY = 'belagat_glossary_known_v1';
  function getGKnown() { try { return new Set(JSON.parse(localStorage.getItem(G_KNOWN_KEY) || '[]')); } catch (_) { return new Set(); } }
  function saveGKnown(s) { try { localStorage.setItem(G_KNOWN_KEY, JSON.stringify([...s])); } catch (_) {} }
  function stopGCardTimer() { if (gCardTimer) { clearInterval(gCardTimer); gCardTimer = null; } }
  const STARTER_TERMS = new Set(['belâgat','fesâhat','beyân','muktezâ-yı hâl','nazm','i‘câz','ilm-i meânî','haber','inşâ','haberin kısımları','takdim ve tehir','kasr','îcâz','ilm-i beyân','teşbih','mecâz-ı mürsel','istiâre','kinâye','ilm-i bedî‘','tıbâk (mutâbaka)','cinas (tecnîs)','tevriye']);

  function startTermQuiz() {
    const indexed = CORE.glossary.map((item, idx) => ({ item, idx }));
    const pool = [...indexed].sort(() => Math.random() - 0.5).slice(0, 8);
    const qs = pool.map((ans) => {
      const others = indexed.filter((x) => x.idx !== ans.idx).sort(() => Math.random() - 0.5).slice(0, 3);
      const opts = [ans, ...others].sort(() => Math.random() - 0.5);
      return { ans, opts, picked: null };
    });
    gQuiz = { idx: 0, qs, ok: 0, done: false };
    renderGlossary();
  }

  function renderGlossary() {
    stopGCardTimer();
    const host = $('#secSozluk');
    const q = gQuery.trim().toLowerCase();
    const list = CORE.glossary.map((x, idx) => ({ x, idx, loc: gEntry(x, idx) })).filter(({ x, loc }) => {
      if (gCat === 'starter20') { if (!STARTER_TERMS.has(x.tr)) return false; }
      else if (gCat !== 'all' && x.cat !== gCat) return false;
      if (q && !`${x.ar} ${x.tr} ${x.en} ${loc.term} ${loc.desc} ${x.desc} ${x.ex}`.toLowerCase().includes(q)) return false;
      return true;
    });

    if (gCardMode) {
      const known = getGKnown();
      const FAS_SIZE = 20;
      const fasikuls = [];
      for (let i = 0; i < list.length; i += FAS_SIZE) fasikuls.push(list.slice(i, i + FAS_SIZE));

      if (gFasIdx === null || !fasikuls[gFasIdx]) {
        gFasIdx = null;
        host.innerHTML = `<div class="bar">
          <div class="row-g">
            <button type="button" class="pill-btn" id="gExitCards">${esc(T('backToList'))}</button>
            <button type="button" class="pill-btn" data-gcat="all" aria-pressed="${gCat === 'all'}">${esc(T('all'))} (${CORE.glossary.length})</button>
            <button type="button" class="pill-btn" data-gcat="starter20" aria-pressed="${gCat === 'starter20'}">${esc(T('starter20'))}</button>
          </div>
          <span class="mini-tag is-gold">${fasikuls.length} ${esc(T('fasikulWord'))} · 10 sn</span>
        </div>
        <div class="fas-grid">
          ${fasikuls.map((deck, fi) => {
            const dn = deck.filter((it) => known.has(it.x.ar)).length;
            const pct = Math.round((dn / deck.length) * 100);
            return `<button type="button" class="fas-book${dn === deck.length ? ' is-done' : ''}" data-gfas="${fi}">
              <span class="fas-num">${esc(T('fasikulWord'))} ${fi + 1}</span>
              <span class="fas-title">${fi * FAS_SIZE + 1}–${fi * FAS_SIZE + deck.length}</span>
              <span class="fas-meta"><span>${deck.length} ${esc(T('statConcept'))}</span><b>${dn}/${deck.length}</b></span>
              <span class="fas-bar"><i style="width:${pct}%"></i></span>
            </button>`;
          }).join('')}
        </div>`;
        $('#gExitCards').onclick = () => { gCardMode = false; gFasIdx = null; renderGlossary(); };
        host.querySelectorAll('[data-gcat]').forEach((b) => { b.onclick = () => { gCat = b.dataset.gcat; gFasIdx = null; renderGlossary(); }; });
        host.querySelectorAll('[data-gfas]').forEach((b) => { b.onclick = () => { gFasIdx = Number(b.dataset.gfas); gCardPos = 0; gCardFlip = false; gCardPaused = false; gCardMs = 10000; renderGlossary(); }; });
        return;
      }

      const deck = fasikuls[gFasIdx];
      if (gCardPos >= deck.length) {
        host.innerHTML = `<div class="fc-wrap"><div class="quiz-box" id="gFasDone" style="text-align:center">
          <div style="font-size:2.2rem">🏆</div>
          <h2 style="font-family:var(--serif);margin:6px 0">${esc(T('fasikulWord'))} ${gFasIdx + 1} Tamamlandı!</h2>
          <div class="row-g" style="justify-content:center;gap:10px;margin-top:14px">
            <button type="button" class="pill-btn" id="gfBack">${esc(T('backToFasikuls'))}</button>
            ${gFasIdx + 1 < fasikuls.length ? `<button type="button" class="pill-btn is-accent" id="gfNextFas">Sonraki Fasikül →</button>` : ''}
          </div>
        </div></div>`;
        if (window.BELAGAT_YETERLILIK) window.BELAGAT_YETERLILIK.spawnConfetti($('#gFasDone'));
        $('#gfBack').onclick = () => { gFasIdx = null; renderGlossary(); };
        if ($('#gfNextFas')) $('#gfNextFas').onclick = () => { gFasIdx++; gCardPos = 0; gCardFlip = false; gCardMs = 10000; renderGlossary(); };
        return;
      }

      const item = deck[gCardPos];
      const secNow = Math.max(0, Math.ceil(gCardMs / 1000));
      host.innerHTML = `<div class="fc-wrap">
        <div class="fc-topbar">
          <button type="button" class="pill-btn" id="gfBack">${esc(T('backToFasikuls'))}</button>
          <span style="font-weight:700;color:var(--gold)">${esc(T('fasikulWord'))} ${gFasIdx + 1} · ${gCardPos + 1}/${deck.length}</span>
          <div class="row-g" style="gap:6px">
            <span class="fc-timer-pill${secNow <= 2 ? ' is-low' : ''}" id="gfTPill">⏱ ${secNow} sn</span>
            <button type="button" class="pill-btn" style="padding:4px 10px;min-height:30px;font-size:.78rem" id="gfPause">${gCardPaused ? 'Devam' : 'Duraklat'}</button>
          </div>
        </div>
        <div class="fc-timer-bar"><div class="fc-timer-fill" id="gfTFill" style="width:${(gCardMs / 100)}%"></div></div>
        <div class="fc-stage">
          <div class="fc-card${gCardFlip ? ' is-flipped' : ''}" id="gfBox" role="button" tabindex="0">
            <div class="fc-face">
              <span class="g-cat-tag">${esc(item.loc.cat)}</span>
              <div class="g-term-ar" style="font-size:2.1rem" lang="ar" dir="rtl">${esc(item.x.ar)}</div>
              <div style="font-family:var(--serif);font-size:1.35rem;font-weight:700">${esc(item.loc.term)}</div>
              <div style="font-size:.82rem;color:var(--muted)">Tanımı görmek için dokun (Boşluk)</div>
            </div>
            <div class="fc-face fc-back">
              <div style="font-family:var(--serif);font-size:1.15rem;font-weight:700;color:var(--accent)">${esc(item.loc.term)} · <span class="ar" lang="ar" dir="rtl">${esc(item.x.ar)}</span></div>
              <p style="margin:4px 0;font-size:.95rem;line-height:1.6;color:var(--ink)">${esc(item.loc.desc)}</p>
              ${item.x.ex ? `<div class="g-ex" style="width:100%;font-size:.86rem">${esc(item.x.ex)}</div>` : ''}
            </div>
          </div>
        </div>
        <div class="fc-dots">${deck.map((it, di) => `<span class="fc-dot${di === gCardPos ? ' is-cur' : known.has(it.x.ar) ? ' is-ok' : ''}"></span>`).join('')}</div>
        <div class="row-g" style="justify-content:center;gap:10px;margin-top:14px">
          <button type="button" class="pill-btn is-emerald" id="gfKnow">${known.has(item.x.ar) ? 'Öğrenildi ✓' : 'Öğrendim ✓'}</button>
          <button type="button" class="pill-btn is-accent" id="gfNext">Sonraki →</button>
        </div>
      </div>`;

      const flip = () => { gCardFlip = !gCardFlip; $('#gfBox').classList.toggle('is-flipped', gCardFlip); if (gCardFlip) stopGCardTimer(); else startGCardTimer(); };
      const startGCardTimer = () => {
        stopGCardTimer();
        if (gCardFlip || gCardPaused) return;
        let last = Date.now();
        gCardTimer = setInterval(() => {
          if (gCardFlip || gCardPaused || !gCardMode || activeTab !== 'sozluk') { stopGCardTimer(); return; }
          const now = Date.now(); gCardMs = Math.max(0, gCardMs - (now - last)); last = now;
          const s = Math.max(0, Math.ceil(gCardMs / 1000));
          if ($('#gfTFill')) { $('#gfTFill').style.width = (gCardMs / 100) + '%'; $('#gfTFill').classList.toggle('is-low', s <= 2); $('#gfTFill').classList.toggle('is-warn', s <= 5 && s > 2); }
          if ($('#gfTPill')) { $('#gfTPill').textContent = `⏱ ${s} sn`; $('#gfTPill').classList.toggle('is-low', s <= 2); }
          if (gCardMs <= 0) { stopGCardTimer(); gCardFlip = true; if ($('#gfBox')) $('#gfBox').classList.add('is-flipped'); }
        }, 100);
      };
      $('#gfBack').onclick = () => { stopGCardTimer(); gFasIdx = null; renderGlossary(); };
      $('#gfPause').onclick = () => { gCardPaused = !gCardPaused; $('#gfPause').textContent = gCardPaused ? 'Devam' : 'Duraklat'; if (gCardPaused) stopGCardTimer(); else startGCardTimer(); };
      $('#gfBox').onclick = flip;
      $('#gfKnow').onclick = () => { const k = getGKnown(); k.add(item.x.ar); saveGKnown(k); gCardPos++; gCardFlip = false; gCardMs = 10000; renderGlossary(); };
      $('#gfNext').onclick = () => { gCardPos++; gCardFlip = false; gCardMs = 10000; renderGlossary(); };
      let tx = 0;
      $('#gfBox').ontouchstart = (e) => { tx = e.touches[0].clientX; };
      $('#gfBox').ontouchend = (e) => { const dx = e.changedTouches[0].clientX - tx; if (dx < -55) $('#gfNext').click(); else if (dx > 55) $('#gfKnow').click(); };
      startGCardTimer();
      return;
    }

    let quizHtml = '';
    if (gQuiz) {
      if (gQuiz.done) {
        quizHtml = `<div class="quiz-box" id="gQuizDoneBox" style="text-align:center;animation:aibicPopIn .4s ease">
          <p class="eyebrow" style="justify-content:center">${esc(T('quizDoneTitle'))}</p>
          <h2 style="font-family:var(--font-display);margin:4px 0 12px">${gQuiz.ok} / ${gQuiz.qs.length} ${esc(T('quizCorrect'))}</h2>
          <div class="row-g" style="justify-content:center">
            <button type="button" class="pill-btn is-accent" id="gqAgain">${esc(T('tryAgain'))}</button>
            <button type="button" class="pill-btn" id="gqClose">${esc(T('close'))}</button>
          </div>
        </div>`;
      } else {
        const cur = gQuiz.qs[gQuiz.idx];
        const answered = cur.picked !== null;
        const ansLoc = gEntry(cur.ans.item, cur.ans.idx);
        quizHtml = `<div class="quiz-box">
          <div class="row-g" style="justify-content:space-between">
            <span class="g-cat-tag">${esc(T('quizTitle'))} · ${gQuiz.idx + 1} / ${gQuiz.qs.length}</span>
            <button type="button" class="pill-btn" id="gqClose">${esc(T('close'))}</button>
          </div>
          <p style="margin:12px 0 4px;color:var(--ink-soft);font-size:0.98rem">${esc(ansLoc.desc)}</p>
          <div class="q-opts">
            ${cur.opts.map((o) => {
              const oLoc = gEntry(o.item, o.idx);
              let cls = '';
              if (answered) {
                if (o.idx === cur.ans.idx) cls = ' ok';
                else if (o.idx === cur.picked) cls = ' bad';
              }
              return `<button type="button" class="q-opt${cls}" data-gq="${o.idx}" ${answered ? 'disabled' : ''}>
                <div>${esc(oLoc.term)}</div>
                <div class="ar" style="font-size:1rem;color:var(--gold-bright)">${esc(o.item.ar)}</div>
              </button>`;
            }).join('')}
          </div>
          ${answered ? `<div style="margin-top:12px;text-align:end"><button type="button" class="pill-btn is-accent" id="gqNext">${esc(gQuiz.idx < gQuiz.qs.length - 1 ? T('nextQ') : T('seeResult'))}</button></div>` : ''}
        </div>`;
      }
    }

    host.innerHTML = `
      <div class="bar">
        <div class="row-g">
          <button type="button" class="pill-btn" data-gcat="all" aria-pressed="${gCat === 'all'}">${esc(T('all'))} (${CORE.glossary.length})</button>
          <button type="button" class="pill-btn" data-gcat="starter20" aria-pressed="${gCat === 'starter20'}">${esc(T('starter20'))}</button>
          ${gCats.map((c) => `<button type="button" class="pill-btn" data-gcat="${esc(c)}" aria-pressed="${gCat === c}">${esc(gCatLabel(c))}</button>`).join('')}
        </div>
        <div class="row-g">
          <input type="search" id="gSearch" class="inp" value="${esc(gQuery)}" placeholder="${esc(T('glossarySearchPh'))}">
          <button type="button" class="pill-btn" id="gStartCards">${esc(T('startCards'))}</button>
          <button type="button" class="pill-btn is-accent" id="gStartQuiz">${esc(T('startQuiz'))}</button>
        </div>
      </div>
      ${quizHtml}
      <div class="g-grid">
        ${list.map(({ x, loc }) => `<article class="g-card">
          <span class="g-cat-tag">${esc(loc.cat)}</span>
          <div class="g-card-top">
            <h3 class="g-term-tr">${esc(loc.term)}</h3>
            <span class="g-term-ar" lang="ar" dir="rtl">${esc(x.ar)}</span>
          </div>
          ${lang !== 'en' && x.en ? `<span class="g-term-en">${esc(x.en)}</span>` : ''}
          <p class="g-desc">${esc(loc.desc)}</p>
          ${x.ex ? `<div class="g-ex"><span style="color:var(--gold);font-size:0.74rem;letter-spacing:0.1em;text-transform:uppercase">${esc(T('exampleLbl'))}</span>${esc(x.ex)}</div>` : ''}
        </article>`).join('')}
      </div>
    `;

    host.querySelectorAll('[data-gcat]').forEach((b) => { b.onclick = () => { gCat = b.dataset.gcat; renderGlossary(); }; });
    $('#gStartCards').onclick = () => { gCardMode = true; gFasIdx = null; renderGlossary(); };
    $('#gStartQuiz').onclick = startTermQuiz;
    const gs = $('#gSearch');
    gs.oninput = (e) => {
      gQuery = e.target.value;
      const pos = gs.selectionStart;
      renderGlossary();
      const el = $('#gSearch'); if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
    if ($('#gqClose')) $('#gqClose').onclick = () => { gQuiz = null; renderGlossary(); };
    if ($('#gqAgain')) $('#gqAgain').onclick = startTermQuiz;
    if (gQuiz && gQuiz.done && gQuiz.ok >= 6 && window.BELAGAT_YETERLILIK) {
      window.BELAGAT_YETERLILIK.spawnConfetti($('#gQuizDoneBox'));
    }
    host.querySelectorAll('[data-gq]').forEach((b) => {
      b.onclick = () => {
        const cur = gQuiz.qs[gQuiz.idx];
        cur.picked = Number(b.dataset.gq);
        if (cur.picked === cur.ans.idx) gQuiz.ok++;
        renderGlossary();
      };
    });
    if ($('#gqNext')) $('#gqNext').onclick = () => {
      if (gQuiz.idx < gQuiz.qs.length - 1) gQuiz.idx++;
      else gQuiz.done = true;
      renderGlossary();
    };
  }

  /* =================== 2. AKADEMİK KAYNAKÇA (2.140 ÇALIŞMA + YIL FİLTRESİ + İSNAD 2 / BIBTEX) =================== */
  let cKind = 'all', cTopic = 'all', cLang = 'all', cYear = 'all', cOnlyUrl = false, cQuery = '', cPage = 1;

  function extractYear(cite) {
    const m = String(cite || '').match(/\b(19\d\d|20[0-2]\d)\b/);
    return m ? Number(m[1]) : 0;
  }

  function toBibtex(r, idx) {
    const yr = extractYear(r[3]) || 2020;
    const type = r[0] === 'makale' ? 'article' : r[0] === 'tez' ? 'phdthesis' : 'book';
    const key = `aibic_${yr}_${idx + 1}`;
    const clean = String(r[3] || '').replace(/[{}]/g, '');
    return `@${type}{${key},\n  title = {${clean}},\n  year = {${yr}},\n  language = {${r[2] || 'tr'}}${r[4] ? `,\n  url = {${r[4]}}` : ''}\n}`;
  }

  async function renderCatalog() {
    const host = $('#secKaynakca');
    if (!window.BELAGAT_CATALOG) {
      host.innerHTML = `<p style="padding:36px 0;color:var(--ink-muted)">${esc(T('loadingBib'))}</p>`;
      await loadScript('data-catalog.js');
    }
    const ALL = window.BELAGAT_CATALOG || [];
    const q = cQuery.trim().toLowerCase();
    const filtered = ALL.filter((r) => {
      if (cKind !== 'all' && r[0] !== cKind) return false;
      if (cTopic !== 'all' && r[1] !== cTopic) return false;
      if (cLang !== 'all' && r[2] !== cLang) return false;
      if (cYear !== 'all') {
        const y = extractYear(r[3]);
        if (cYear === '2020' && (y < 2020 || y > 2026)) return false;
        if (cYear === '2010' && (y < 2010 || y > 2019)) return false;
        if (cYear === '2000' && (y < 2000 || y > 2009)) return false;
        if (cYear === 'pre' && (!y || y >= 2000)) return false;
      }
      if (cOnlyUrl && !r[4]) return false;
      if (q && !r[3].toLowerCase().includes(q) && !r[1].includes(q)) return false;
      return true;
    });

    const perPage = 40;
    const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
    if (cPage > totalPages) cPage = 1;
    const slice = filtered.slice((cPage - 1) * perPage, cPage * perPage);

    const kinds = ['makale', 'tez', 'kitap', 'kitap bölümü', 'birincil'];
    const langs = ['tr', 'ar', 'en', 'de', 'fr'];

    host.innerHTML = `
      <div class="bar">
        <div class="row-g">
          <input type="search" id="cSearch" class="inp" style="min-width:250px" value="${esc(cQuery)}" placeholder="${esc(T('bibSearchPh'))}">
          <select id="cTopicSel" class="inp">
            <option value="all">${esc(T('allTopics'))}</option>
            ${TOPIC_KEYS.map((k) => `<option value="${k}" ${cTopic === k ? 'selected' : ''}>${esc(T('topic_' + k))}</option>`).join('')}
          </select>
          <select id="cKindSel" class="inp">
            <option value="all">${esc(T('allKinds'))}</option>
            ${kinds.map((k) => `<option value="${k}" ${cKind === k ? 'selected' : ''}>${esc(T(KIND_KEY_MAP[k] || k))}</option>`).join('')}
          </select>
          <select id="cLangSel" class="inp" style="min-width:105px">
            <option value="all">${esc(T('allLangs'))}</option>
            ${langs.map((l) => `<option value="${l}" ${cLang === l ? 'selected' : ''}>${l.toUpperCase()}</option>`).join('')}
          </select>
          <select id="cYearSel" class="inp">
            <option value="all" ${cYear === 'all' ? 'selected' : ''}>${esc(T('allYears'))}</option>
            <option value="2020" ${cYear === '2020' ? 'selected' : ''}>${esc(T('yr2020'))}</option>
            <option value="2010" ${cYear === '2010' ? 'selected' : ''}>${esc(T('yr2010'))}</option>
            <option value="2000" ${cYear === '2000' ? 'selected' : ''}>${esc(T('yr2000'))}</option>
            <option value="pre" ${cYear === 'pre' ? 'selected' : ''}>${esc(T('yrPre'))}</option>
          </select>
          <button type="button" class="pill-btn" id="cUrlToggle" aria-pressed="${cOnlyUrl}">${esc(T('onlyLinks'))}</button>
          <button type="button" class="pill-btn is-accent" id="cExportBib">${esc(T('exportBib'))}</button>
        </div>
        <span style="font-size:0.84rem;color:var(--ink-muted)"><b>${filtered.length}</b> ${esc(T('recordsFound'))} · ${esc(T('pageWord'))} ${cPage}/${totalPages}</span>
      </div>

      <div class="cat-list">
        ${slice.map((r, i) => `<article class="cat-row">
          <div class="cat-cite">${esc(r[3])}</div>
          <div class="cat-foot">
            <div class="row-g">
              <span class="mini-tag is-gold">${esc(T(KIND_KEY_MAP[r[0]] || r[0]))}</span>
              <span class="mini-tag">${esc(T('topic_' + r[1]) || r[1])}</span>
              <span class="mini-tag">${esc(r[2])}</span>
            </div>
            <div class="row-g">
              <button type="button" class="pill-btn" data-copy-cite="${i}">${esc(T('copyIsnad'))}</button>
              ${r[4] ? `<a class="pill-btn is-accent" href="${esc(r[4])}" target="_blank" rel="noopener noreferrer">${esc(T('openSource'))}</a>` : ''}
            </div>
          </div>
        </article>`).join('')}
      </div>

      ${totalPages > 1 ? `<div class="row-g" style="justify-content:center;padding-bottom:32px;gap:12px">
        <button type="button" class="pill-btn" id="cPrev" ${cPage <= 1 ? 'disabled' : ''}>${esc(T('prev'))}</button>
        <span style="font-size:0.86rem;color:var(--ink-muted)">${esc(T('pageWord'))} ${cPage} / ${totalPages}</span>
        <button type="button" class="pill-btn" id="cNext" ${cPage >= totalPages ? 'disabled' : ''}>${esc(T('next'))}</button>
      </div>` : ''}
    `;

    const cs = $('#cSearch');
    cs.oninput = (e) => {
      cQuery = e.target.value; cPage = 1;
      const pos = cs.selectionStart;
      renderCatalog();
      const el = $('#cSearch'); if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
    $('#cTopicSel').onchange = (e) => { cTopic = e.target.value; cPage = 1; renderCatalog(); };
    $('#cKindSel').onchange = (e) => { cKind = e.target.value; cPage = 1; renderCatalog(); };
    $('#cLangSel').onchange = (e) => { cLang = e.target.value; cPage = 1; renderCatalog(); };
    $('#cYearSel').onchange = (e) => { cYear = e.target.value; cPage = 1; renderCatalog(); };
    $('#cUrlToggle').onclick = () => { cOnlyUrl = !cOnlyUrl; cPage = 1; renderCatalog(); };
    $('#cExportBib').onclick = () => {
      const bib = filtered.slice(0, 200).map((r, idx) => toBibtex(r, idx)).join('\n\n');
      const blob = new Blob([bib], { type: 'application/x-bibtex;charset=utf-8' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob);
      a.download = `aibic-belagat-kaynakca-${filtered.length}.bib`;
      a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 1500);
    };
    host.querySelectorAll('[data-copy-cite]').forEach((b) => {
      b.onclick = async () => {
        const item = slice[Number(b.dataset.copyCite)];
        if (!item) return;
        const isnad = item[3].replace(/\.?\s*$/, '') + (item[4] ? ` (Erişim: ${item[4]}).` : '.');
        try { await navigator.clipboard.writeText(isnad); b.textContent = T('copiedCite'); setTimeout(() => { b.textContent = T('copyIsnad'); }, 1500); } catch (_) {}
      };
    });
    if ($('#cPrev')) $('#cPrev').onclick = () => { cPage--; renderCatalog(); scrollTo({ top: 0, behavior: 'smooth' }); };
    if ($('#cNext')) $('#cNext').onclick = () => { cPage++; renderCatalog(); scrollTo({ top: 0, behavior: 'smooth' }); };
  }

  /* =================== 3. AKADEMİK OKUMA YOLU & TEZ FİKİRLERİ =================== */
  const DONE_KEY = 'belagat_reading_done_v1';
  function getDoneSet() {
    try { return new Set(JSON.parse(localStorage.getItem(DONE_KEY) || '[]')); } catch (_) { return new Set(); }
  }
  function saveDoneSet(s) { try { localStorage.setItem(DONE_KEY, JSON.stringify([...s])); } catch (_) {} }
  let pickedThesis = null;

  async function renderReading() {
    const host = $('#secOkuma');
    if (!window.BELAGAT_READING) {
      host.innerHTML = `<p style="padding:36px 0;color:var(--ink-muted)">${esc(T('loadingReading'))}</p>`;
      await loadScript('data-reading.js');
    }
    const R = window.BELAGAT_READING;
    const doneSet = getDoneSet();
    const pct = Math.round((doneSet.size / R.items.length) * 100);

    const thesisPickHtml = pickedThesis ? `<div class="thesis-box" style="margin-bottom:18px">
      <div class="row-g" style="justify-content:space-between">
        <span class="g-cat-tag">${esc(T('suggestedThesis'))}</span>
        <button type="button" class="pill-btn" id="closeThesis">${esc(T('close'))}</button>
      </div>
      <h3 style="font-family:var(--font-display);font-size:1.3rem;margin:8px 0 6px;color:var(--gold-bright)">${esc(pickedThesis.title)}</h3>
      <p style="margin:0 0 6px;font-size:0.9rem;color:var(--ink-soft)"><b>${esc(T('problemLbl'))}</b> ${esc(pickedThesis.problem)}</p>
      <p style="margin:0 0 6px;font-size:0.9rem;color:var(--ink-soft)"><b>${esc(T('questionLbl'))}</b> ${esc(pickedThesis.question)}</p>
      <p style="margin:0;font-size:0.86rem;color:var(--ink-muted)"><b>${esc(T('corpusLbl'))}</b> ${esc(pickedThesis.corpus)} · <b>${esc(T('methodLbl'))}</b> ${esc(pickedThesis.method)}</p>
    </div>` : '';

    host.innerHTML = `
      <div class="prog-bar-wrap">
        <div>
          <b style="color:var(--gold-bright)">${esc(T('readingProgress'))} ${doneSet.size} / ${R.items.length} (${pct}%)</b>
          <div style="font-size:0.83rem;color:var(--ink-muted);margin-top:2px">${esc(T('readingHint'))}</div>
        </div>
        <div class="row-g" style="gap:12px">
          <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
          <button type="button" class="pill-btn is-emerald" id="randThesisBtn">${esc(T('randThesis'))}</button>
        </div>
      </div>
      ${thesisPickHtml}
      ${R.modules.map((m) => {
        const mLoc = (pack && pack.readingMods && pack.readingMods[m.id]) || {};
        const items = R.items.filter((x) => x.mod === m.id);
        return `<div class="mod-heading"><h2>${esc(m.num)}. ${esc(mLoc.title || m.title)}</h2><span>${esc(mLoc.desc || m.desc)}</span></div>` +
          items.map((r) => {
            const rLoc = (pack && pack.readingItems && pack.readingItems[r.id]) || {};
            const isDone = doneSet.has(r.id);
            return `<details class="read-card${isDone ? ' is-done' : ''}">
              <summary>
                <div style="min-width:0">
                  <div class="row-g" style="gap:8px;margin-bottom:4px">
                    <span class="mini-tag is-gold">${esc(T('readingNum'))} ${r.order}</span>
                    <span class="mini-tag">${esc(r.lang)}</span>
                    ${isDone ? `<span class="g-cat-tag">${esc(T('doneBadge'))}</span>` : ''}
                  </div>
                  <div style="font-size:1rem;color:var(--ink);font-weight:500">${esc(rLoc.topic || r.topic)}</div>
                  <div style="font-size:0.83rem;color:var(--ink-muted);margin-top:2px">${esc(r.citation)}</div>
                </div>
                <div class="row-g">
                  <button type="button" class="pill-btn${isDone ? ' is-emerald' : ''}" data-toggle-done="${r.id}">${esc(isDone ? T('doneBadge') : T('markDone'))}</button>
                  ${r.url ? `<a class="pill-btn is-accent" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">${esc(T('openText'))}</a>` : ''}
                </div>
              </summary>
              <div class="read-body">
                ${(rLoc.why || r.why) ? `<p class="read-sub">${esc(T('whyRead'))}</p><p style="margin:0">${esc(rLoc.why || r.why)}</p>` : ''}
                ${r.readSection ? `<p class="read-sub">${esc(T('recSection'))}</p><p style="margin:0">${esc(r.readSection)}</p>` : ''}
                ${r.summary ? `<p class="read-sub">${esc(T('summaryLbl'))}</p><p style="margin:0">${esc(r.summary)}</p>` : ''}
                ${r.conclusion ? `<p class="read-sub">${esc(T('evalLbl'))}</p><p style="margin:0">${esc(r.conclusion)}</p>` : ''}
                ${r.concepts.length ? `<p class="read-sub">${esc(T('keyConcepts'))}</p><div class="row-g">${r.concepts.map((c) => `<span class="mini-tag is-gold" title="${esc(c.desc)}">${esc(c.tr)} · ${esc(c.ar)}</span>`).join('')}</div>` : ''}
                ${r.critical ? `<p class="read-sub">${esc(T('critQuestions'))}</p><p style="margin:0">${esc(r.critical)}</p>` : ''}
                ${r.thesis ? `<div class="thesis-box">
                  <p class="read-sub" style="margin-top:0;color:var(--emerald)">${esc(T('thesisFromRead'))}</p>
                  <b style="color:var(--ink)">${esc(r.thesis.title)}</b>
                  <p style="margin:6px 0 4px">${esc(r.thesis.problem)}</p>
                  <p style="margin:0;font-size:0.84rem;color:var(--ink-muted)"><b>${esc(T('shortQ'))}</b> ${esc(r.thesis.question)} · <b>${esc(T('methodLbl'))}</b> ${esc(r.thesis.method)}</p>
                </div>` : ''}
              </div>
            </details>`;
          }).join('');
      }).join('')}
    `;

    $('#randThesisBtn').onclick = () => {
      const withT = R.items.filter((x) => x.thesis).map((x) => x.thesis);
      pickedThesis = withT[Math.floor(Math.random() * withT.length)];
      renderReading();
    };
    if ($('#closeThesis')) $('#closeThesis').onclick = () => { pickedThesis = null; renderReading(); };
    host.querySelectorAll('[data-toggle-done]').forEach((b) => {
      b.onclick = (e) => {
        e.preventDefault(); e.stopPropagation();
        const id = b.dataset.toggleDone;
        const s = getDoneSet();
        if (s.has(id)) s.delete(id); else s.add(id);
        saveDoneSet(s);
        renderReading();
      };
    });
  }

  /* =================== 4. TEMEL KİTAPLAR & MİFTÂH AĞACI =================== */
  let bCat = 'all', bQuery = '';
  const bCats = [...new Set(CORE.books.map((x) => x.cat))];

  function renderBooks() {
    const host = $('#secKitaplar');
    const q = bQuery.trim().toLowerCase();
    const list = CORE.books.filter((b) => {
      if (bCat !== 'all' && b.cat !== bCat) return false;
      if (q && !`${b.ar} ${b.title} ${b.author} ${b.desc} ${b.cat} ${bCatLabel(b.cat)}`.toLowerCase().includes(q)) return false;
      return true;
    });

    host.innerHTML = `
      <div class="mod-heading" style="margin-top:18px">
        <h2>${esc(T('miftahTitle'))}</h2>
        <span>${esc(T('miftahSub'))}</span>
      </div>
      <div class="miftah-stack">
        ${CORE.miftah.map((m, i) => {
          const ml = (pack && pack.miftah && pack.miftah[i]) || {};
          return `<div class="miftah-step" style="margin-inline-start:${(m.level - 1) * 14}px">
            <span class="mini-tag is-gold">${esc(T('layerLbl'))} ${m.level} · ${esc(ml.role || m.role)}</span>
            <h3>${esc(m.title)}</h3>
            <div style="font-size:0.86rem;color:var(--gold-bright);margin-bottom:4px">${esc(m.author)}</div>
            <p style="margin:0;font-size:0.88rem;color:var(--ink-soft)">${esc(ml.note || m.note)}</p>
          </div>`;
        }).join('')}
      </div>

      <div class="mod-heading"><h2>${esc(T('booksTitle'))} (${list.length})</h2><span>${esc(T('booksSub'))}</span></div>
      <div class="bar" style="padding-top:6px">
        <select id="bCatSel" class="inp" style="min-width:240px">
          <option value="all">${esc(T('allSections'))} (${CORE.books.length})</option>
          ${bCats.map((c) => `<option value="${esc(c)}" ${bCat === c ? 'selected' : ''}>${esc(bCatLabel(c))}</option>`).join('')}
        </select>
        <input type="search" id="bSearch" class="inp" value="${esc(bQuery)}" placeholder="${esc(T('booksSearchPh'))}">
      </div>

      <div class="g-grid">
        ${list.map((b) => {
          const shamelaQ = encodeURIComponent('site:shamela.ws ' + (b.ar || b.title));
          return `<article class="g-card">
            <span class="g-cat-tag">${esc(bCatLabel(b.cat))}</span>
            <div class="g-card-top">
              <h3 class="g-term-tr" style="font-size:1.12rem">${esc(b.title)}</h3>
              ${b.ar ? `<span class="g-term-ar" lang="ar" dir="rtl" style="font-size:1.15rem">${esc(b.ar)}</span>` : ''}
            </div>
            <div style="font-size:0.84rem;color:var(--gold-bright)">${esc(b.author)}${b.date ? ' · ' + esc(b.date) : ''}</div>
            ${b.desc ? `<p class="g-desc">${esc(b.desc)}</p>` : ''}
            <div class="row-g" style="margin-top:auto;padding-top:4px">
              ${b.url ? `<a class="pill-btn is-accent" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">${esc(T('openAccess'))}</a>` : ''}
              ${b.lang === 'ar' ? `<a class="pill-btn" href="https://www.google.com/search?q=${shamelaQ}" target="_blank" rel="noopener noreferrer">${esc(T('searchShamela'))}</a>` : ''}
            </div>
          </article>`;
        }).join('')}
      </div>
    `;

    $('#bCatSel').onchange = (e) => { bCat = e.target.value; renderBooks(); };
    const bs = $('#bSearch');
    bs.oninput = (e) => {
      bQuery = e.target.value;
      const pos = bs.selectionStart;
      renderBooks();
      const el = $('#bSearch'); if (el) { el.focus(); el.setSelectionRange(pos, pos); }
    };
  }

  function renderYeterlilik() {
    if (window.BELAGAT_YETERLILIK) {
      window.BELAGAT_YETERLILIK.render($('#secYeterlilik'), { CORE, lang, esc, T, gEntry });
    }
  }

  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === tab ? 'true' : 'false'));
    $('#secSozluk').hidden = tab !== 'sozluk';
    $('#secKaynakca').hidden = tab !== 'kaynakca';
    $('#secOkuma').hidden = tab !== 'okuma';
    $('#secKitaplar').hidden = tab !== 'kitaplar';
    $('#secYeterlilik').hidden = tab !== 'yeterlilik';
    if (tab === 'sozluk') renderGlossary();
    else if (tab === 'kaynakca') renderCatalog();
    else if (tab === 'okuma') renderReading();
    else if (tab === 'kitaplar') renderBooks();
    else if (tab === 'yeterlilik') renderYeterlilik();
  }

  async function applyLanguage(newLang) {
    lang = newLang;
    pack = lang === 'tr' ? null : await loadPack(lang);
    if (I18N) {
      I18N.applyHtmlAttrs(lang);
      I18N.applyDom(pack ? pack.ui : null);
    }
    switchTab(activeTab);
  }

  if (I18N) {
    I18N.mountPicker($('#langSlot'));
    I18N.onChange(applyLanguage);
  }

  document.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  applyLanguage(lang);
})();
