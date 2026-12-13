/* Belâgat & Edebiyat Atölyesi — Sözlük, 2.140 Kaynakça, Okuma Yolu, Kitaplar & Miftâh */
(function () {
  'use strict';
  const CORE = window.BELAGAT_CORE;
  if (!CORE) return;

  const $ = (s) => document.querySelector(s);
  const esc = (s) => String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));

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
  if (!['sozluk', 'kaynakca', 'okuma', 'kitaplar'].includes(activeTab)) activeTab = 'sozluk';

  /* =================== 1. KAVRAM SÖZLÜĞÜ & HIZLI TEST =================== */
  let gCat = 'all', gQuery = '', gQuiz = null;
  const gCats = [...new Set(CORE.glossary.map((x) => x.cat))];

  function startTermQuiz() {
    const pool = [...CORE.glossary].sort(() => Math.random() - 0.5).slice(0, 8);
    const qs = pool.map((ans) => {
      const others = CORE.glossary.filter((x) => x.tr !== ans.tr).sort(() => Math.random() - 0.5).slice(0, 3);
      const opts = [ans, ...others].sort(() => Math.random() - 0.5);
      return { ans, opts, picked: null };
    });
    gQuiz = { idx: 0, qs, ok: 0, done: false };
    renderGlossary();
  }

  function renderGlossary() {
    const host = $('#secSozluk');
    const q = gQuery.trim().toLowerCase();
    const list = CORE.glossary.filter((x) => {
      if (gCat !== 'all' && x.cat !== gCat) return false;
      if (q && !`${x.ar} ${x.tr} ${x.en} ${x.desc} ${x.ex}`.toLowerCase().includes(q)) return false;
      return true;
    });

    let quizHtml = '';
    if (gQuiz) {
      if (gQuiz.done) {
        quizHtml = `<div class="quiz-box" style="text-align:center">
          <p class="eyebrow" style="justify-content:center">Kavram Testi Tamamlandı</p>
          <h2 style="font-family:var(--font-display);margin:4px 0 12px">${gQuiz.ok} / ${gQuiz.qs.length} doğru</h2>
          <div class="row-g" style="justify-content:center">
            <button type="button" class="pill-btn is-accent" id="gqAgain">Tekrar dene</button>
            <button type="button" class="pill-btn" id="gqClose">Kapat</button>
          </div>
        </div>`;
      } else {
        const cur = gQuiz.qs[gQuiz.idx];
        const answered = cur.picked !== null;
        quizHtml = `<div class="quiz-box">
          <div class="row-g" style="justify-content:space-between">
            <span class="g-cat-tag">Kavram Testi · ${gQuiz.idx + 1} / ${gQuiz.qs.length}</span>
            <button type="button" class="pill-btn" id="gqClose">Kapat</button>
          </div>
          <p style="margin:12px 0 4px;color:var(--ink-soft);font-size:0.98rem">${esc(cur.ans.desc)}</p>
          <div class="q-opts">
            ${cur.opts.map((o) => {
              let cls = '';
              if (answered) {
                if (o.tr === cur.ans.tr) cls = ' ok';
                else if (o.tr === cur.picked) cls = ' bad';
              }
              return `<button type="button" class="q-opt${cls}" data-gq="${esc(o.tr)}" ${answered ? 'disabled' : ''}>
                <div>${esc(o.tr)}</div>
                <div class="ar" style="font-size:1rem;color:var(--gold-bright)">${esc(o.ar)}</div>
              </button>`;
            }).join('')}
          </div>
          ${answered ? `<div style="margin-top:12px;text-align:end"><button type="button" class="pill-btn is-accent" id="gqNext">${gQuiz.idx < gQuiz.qs.length - 1 ? 'Sonraki →' : 'Sonucu gör'}</button></div>` : ''}
        </div>`;
      }
    }

    host.innerHTML = `
      <div class="bar">
        <div class="row-g">
          <button type="button" class="pill-btn" data-gcat="all" aria-pressed="${gCat === 'all'}">Tümü (${CORE.glossary.length})</button>
          ${gCats.map((c) => `<button type="button" class="pill-btn" data-gcat="${esc(c)}" aria-pressed="${gCat === c}">${esc(c)}</button>`).join('')}
        </div>
        <div class="row-g">
          <input type="search" id="gSearch" class="inp" value="${esc(gQuery)}" placeholder="Terim, Arapça veya tanım ara...">
          <button type="button" class="pill-btn is-accent" id="gStartQuiz">✦ Kavram Testi</button>
        </div>
      </div>
      ${quizHtml}
      <div class="g-grid">
        ${list.map((x) => `<article class="g-card">
          <span class="g-cat-tag">${esc(x.cat)}</span>
          <div class="g-card-top">
            <h3 class="g-term-tr">${esc(x.tr)}</h3>
            <span class="g-term-ar" lang="ar" dir="rtl">${esc(x.ar)}</span>
          </div>
          <span class="g-term-en">${esc(x.en)}</span>
          <p class="g-desc">${esc(x.desc)}</p>
          ${x.ex ? `<div class="g-ex"><span style="color:var(--gold);font-size:0.74rem;letter-spacing:0.1em;text-transform:uppercase">Şâhid · </span>${esc(x.ex)}</div>` : ''}
        </article>`).join('')}
      </div>
    `;

    host.querySelectorAll('[data-gcat]').forEach((b) => { b.onclick = () => { gCat = b.dataset.gcat; renderGlossary(); }; });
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
    host.querySelectorAll('[data-gq]').forEach((b) => {
      b.onclick = () => {
        const cur = gQuiz.qs[gQuiz.idx];
        cur.picked = b.dataset.gq;
        if (cur.picked === cur.ans.tr) gQuiz.ok++;
        renderGlossary();
      };
    });
    if ($('#gqNext')) $('#gqNext').onclick = () => {
      if (gQuiz.idx < gQuiz.qs.length - 1) gQuiz.idx++;
      else gQuiz.done = true;
      renderGlossary();
    };
  }

  /* =================== 2. AKADEMİK KAYNAKÇA (2.140 ÇALIŞMA) =================== */
  let cKind = 'all', cTopic = 'all', cLang = 'all', cOnlyUrl = false, cQuery = '', cPage = 1;
  const TOPIC_LABELS = {
    tarih: 'Belâgat Tarihi', fesahat: 'Fesâhat', meani: 'Meânî', beyan: 'Beyân', badi: 'Bedî‘',
    icaz: 'İ‘câzü’l-Kur’ân', osmanli: 'Osmanlı & Şerh', nahiv: 'Nahiv', sarf: 'Sarf',
    nakd: 'Şiir Tenkidi', sahsiyet: 'Şahsiyetler', terim: 'Terminoloji', ekol: 'Ekoller',
    modern: 'Çağdaş & Dilbilim', ogretim: 'Öğretim'
  };

  async function renderCatalog() {
    const host = $('#secKaynakca');
    if (!window.BELAGAT_CATALOG) {
      host.innerHTML = `<p style="padding:36px 0;color:var(--ink-muted)">Kaynakça arşivi yükleniyor…</p>`;
      await loadScript('data-catalog.js');
    }
    const ALL = window.BELAGAT_CATALOG || [];
    const q = cQuery.trim().toLowerCase();
    const filtered = ALL.filter((r) => {
      if (cKind !== 'all' && r[0] !== cKind) return false;
      if (cTopic !== 'all' && r[1] !== cTopic) return false;
      if (cLang !== 'all' && r[2] !== cLang) return false;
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
          <input type="search" id="cSearch" class="inp" style="min-width:270px" value="${esc(cQuery)}" placeholder="Yazar, başlık, eser veya dergi ara (2.140 kayıt)...">
          <select id="cTopicSel" class="inp">
            <option value="all">Tüm Konular</option>
            ${Object.entries(TOPIC_LABELS).map(([k, v]) => `<option value="${k}" ${cTopic === k ? 'selected' : ''}>${esc(v)}</option>`).join('')}
          </select>
          <select id="cKindSel" class="inp">
            <option value="all">Tüm Türler</option>
            ${kinds.map((k) => `<option value="${k}" ${cKind === k ? 'selected' : ''}>${esc(k)}</option>`).join('')}
          </select>
          <select id="cLangSel" class="inp" style="min-width:110px">
            <option value="all">Tüm Diller</option>
            ${langs.map((l) => `<option value="${l}" ${cLang === l ? 'selected' : ''}>${l.toUpperCase()}</option>`).join('')}
          </select>
          <button type="button" class="pill-btn" id="cUrlToggle" aria-pressed="${cOnlyUrl}">Yalnızca Linkli</button>
        </div>
        <span style="font-size:0.84rem;color:var(--ink-muted)"><b>${filtered.length}</b> kayıt bulundu · Sayfa ${cPage}/${totalPages}</span>
      </div>

      <div class="cat-list">
        ${slice.map((r, i) => `<article class="cat-row">
          <div class="cat-cite">${esc(r[3])}</div>
          <div class="cat-foot">
            <div class="row-g">
              <span class="mini-tag is-gold">${esc(r[0])}</span>
              <span class="mini-tag">${esc(TOPIC_LABELS[r[1]] || r[1])}</span>
              <span class="mini-tag">${esc(r[2])}</span>
            </div>
            <div class="row-g">
              <button type="button" class="pill-btn" data-copy-cite="${i}">Künyeyi kopyala</button>
              ${r[4] ? `<a class="pill-btn is-accent" href="${esc(r[4])}" target="_blank" rel="noopener noreferrer">Kaynağa git ↗</a>` : ''}
            </div>
          </div>
        </article>`).join('')}
      </div>

      ${totalPages > 1 ? `<div class="row-g" style="justify-content:center;padding-bottom:32px;gap:12px">
        <button type="button" class="pill-btn" id="cPrev" ${cPage <= 1 ? 'disabled' : ''}>← Önceki</button>
        <span style="font-size:0.86rem;color:var(--ink-muted)">Sayfa ${cPage} / ${totalPages}</span>
        <button type="button" class="pill-btn" id="cNext" ${cPage >= totalPages ? 'disabled' : ''}>Sonraki →</button>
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
    $('#cUrlToggle').onclick = () => { cOnlyUrl = !cOnlyUrl; cPage = 1; renderCatalog(); };
    host.querySelectorAll('[data-copy-cite]').forEach((b) => {
      b.onclick = async () => {
        const item = slice[Number(b.dataset.copyCite)];
        if (!item) return;
        try { await navigator.clipboard.writeText(item[3] + (item[4] ? ' ' + item[4] : '')); b.textContent = 'Kopyalandı ✓'; setTimeout(() => { b.textContent = 'Künyeyi kopyala'; }, 1500); } catch (_) {}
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
      host.innerHTML = `<p style="padding:36px 0;color:var(--ink-muted)">Okuma programı yükleniyor…</p>`;
      await loadScript('data-reading.js');
    }
    const R = window.BELAGAT_READING;
    const doneSet = getDoneSet();
    const pct = Math.round((doneSet.size / R.items.length) * 100);

    const thesisPickHtml = pickedThesis ? `<div class="thesis-box" style="margin-bottom:18px">
      <div class="row-g" style="justify-content:space-between">
        <span class="g-cat-tag">Önerilen Tez Fikri</span>
        <button type="button" class="pill-btn" id="closeThesis">Kapat</button>
      </div>
      <h3 style="font-family:var(--font-display);font-size:1.3rem;margin:8px 0 6px;color:var(--gold-bright)">${esc(pickedThesis.title)}</h3>
      <p style="margin:0 0 6px;font-size:0.9rem;color:var(--ink-soft)"><b>Problem:</b> ${esc(pickedThesis.problem)}</p>
      <p style="margin:0 0 6px;font-size:0.9rem;color:var(--ink-soft)"><b>Araştırma Sorusu:</b> ${esc(pickedThesis.question)}</p>
      <p style="margin:0;font-size:0.86rem;color:var(--ink-muted)"><b>İnceleme Alanı:</b> ${esc(pickedThesis.corpus)} · <b>Yöntem:</b> ${esc(pickedThesis.method)}</p>
    </div>` : '';

    host.innerHTML = `
      <div class="prog-bar-wrap">
        <div>
          <b style="color:var(--gold-bright)">Okuma İlerlemesi: ${doneSet.size} / ${R.items.length} (%${pct})</b>
          <div style="font-size:0.83rem;color:var(--ink-muted);margin-top:2px">Tamamladığın okumaları işaretle; ilerlemen bu tarayıcıda saklanır.</div>
        </div>
        <div class="row-g" style="gap:12px">
          <div class="prog-track"><div class="prog-fill" style="width:${pct}%"></div></div>
          <button type="button" class="pill-btn is-emerald" id="randThesisBtn">✦ Rastgele Tez Fikri Öner</button>
        </div>
      </div>
      ${thesisPickHtml}
      ${R.modules.map((m) => {
        const items = R.items.filter((x) => x.mod === m.id);
        return `<div class="mod-heading"><h2>${esc(m.num)}. ${esc(m.title)}</h2><span>${esc(m.desc)}</span></div>` +
          items.map((r) => {
            const isDone = doneSet.has(r.id);
            return `<details class="read-card${isDone ? ' is-done' : ''}">
              <summary>
                <div style="min-width:0">
                  <div class="row-g" style="gap:8px;margin-bottom:4px">
                    <span class="mini-tag is-gold">Okuma ${r.order}</span>
                    <span class="mini-tag">${esc(r.lang)}</span>
                    ${isDone ? '<span class="g-cat-tag">Okundu ✓</span>' : ''}
                  </div>
                  <div style="font-size:1rem;color:var(--ink);font-weight:500">${esc(r.topic)}</div>
                  <div style="font-size:0.83rem;color:var(--ink-muted);margin-top:2px">${esc(r.citation)}</div>
                </div>
                <div class="row-g">
                  <button type="button" class="pill-btn${isDone ? ' is-emerald' : ''}" data-toggle-done="${r.id}">${isDone ? 'Okundu ✓' : 'Okundu işaretle'}</button>
                  ${r.url ? `<a class="pill-btn is-accent" href="${esc(r.url)}" target="_blank" rel="noopener noreferrer">Metni aç ↗</a>` : ''}
                </div>
              </summary>
              <div class="read-body">
                ${r.why ? `<p class="read-sub">Neden Bu Okuma?</p><p style="margin:0">${esc(r.why)}</p>` : ''}
                ${r.readSection ? `<p class="read-sub">Önerilen Okuma Bölümü</p><p style="margin:0">${esc(r.readSection)}</p>` : ''}
                ${r.summary ? `<p class="read-sub">Özet</p><p style="margin:0">${esc(r.summary)}</p>` : ''}
                ${r.conclusion ? `<p class="read-sub">Değerlendirme &amp; Sınırlılıklar</p><p style="margin:0">${esc(r.conclusion)}</p>` : ''}
                ${r.concepts.length ? `<p class="read-sub">Anahtar Kavramlar</p><div class="row-g">${r.concepts.map((c) => `<span class="mini-tag is-gold" title="${esc(c.desc)}">${esc(c.tr)} · ${esc(c.ar)}</span>`).join('')}</div>` : ''}
                ${r.critical ? `<p class="read-sub">Eleştirel Okuma Soruları</p><p style="margin:0">${esc(r.critical)}</p>` : ''}
                ${r.thesis ? `<div class="thesis-box">
                  <p class="read-sub" style="margin-top:0;color:var(--emerald)">Bu Okumadan Doğan Tez Önerisi</p>
                  <b style="color:var(--ink)">${esc(r.thesis.title)}</b>
                  <p style="margin:6px 0 4px">${esc(r.thesis.problem)}</p>
                  <p style="margin:0;font-size:0.84rem;color:var(--ink-muted)"><b>Soru:</b> ${esc(r.thesis.question)} · <b>Yöntem:</b> ${esc(r.thesis.method)}</p>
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
      if (q && !`${b.ar} ${b.title} ${b.author} ${b.desc} ${b.cat}`.toLowerCase().includes(q)) return false;
      return true;
    });

    host.innerHTML = `
      <div class="mod-heading" style="margin-top:18px">
        <h2>Miftâh Geleneği: Metin → Telhîs → Şerh → Hâşiye</h2>
        <span>Klasik medrese belâgatının 5 katmanlı aktarım zinciri</span>
      </div>
      <div class="miftah-stack">
        ${CORE.miftah.map((m) => `<div class="miftah-step" style="margin-inline-start:${(m.level - 1) * 14}px">
          <span class="mini-tag is-gold">Katman ${m.level} · ${esc(m.role)}</span>
          <h3>${esc(m.title)}</h3>
          <div style="font-size:0.86rem;color:var(--gold-bright);margin-bottom:4px">${esc(m.author)}</div>
          <p style="margin:0;font-size:0.88rem;color:var(--ink-soft)">${esc(m.note)}</p>
        </div>`).join('')}
      </div>

      <div class="mod-heading"><h2>Temel Kitaplar Rehberi (${list.length})</h2><span>Belâgat, lügat, şiir/nesir klasikleri ve Arap romanı</span></div>
      <div class="bar" style="padding-top:6px">
        <select id="bCatSel" class="inp" style="min-width:240px">
          <option value="all">Tüm Bölümler (${CORE.books.length})</option>
          ${bCats.map((c) => `<option value="${esc(c)}" ${bCat === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
        </select>
        <input type="search" id="bSearch" class="inp" value="${esc(bQuery)}" placeholder="Kitap, yazar veya Arapça ad ara...">
      </div>

      <div class="g-grid">
        ${list.map((b) => {
          const shamelaQ = encodeURIComponent('site:shamela.ws ' + (b.ar || b.title));
          return `<article class="g-card">
            <span class="g-cat-tag">${esc(b.cat)}</span>
            <div class="g-card-top">
              <h3 class="g-term-tr" style="font-size:1.12rem">${esc(b.title)}</h3>
              ${b.ar ? `<span class="g-term-ar" lang="ar" dir="rtl" style="font-size:1.15rem">${esc(b.ar)}</span>` : ''}
            </div>
            <div style="font-size:0.84rem;color:var(--gold-bright)">${esc(b.author)}${b.date ? ' · ' + esc(b.date) : ''}</div>
            ${b.desc ? `<p class="g-desc">${esc(b.desc)}</p>` : ''}
            <div class="row-g" style="margin-top:auto;padding-top:4px">
              ${b.url ? `<a class="pill-btn is-accent" href="${esc(b.url)}" target="_blank" rel="noopener noreferrer">Açık Erişim ↗</a>` : ''}
              ${b.lang === 'ar' ? `<a class="pill-btn" href="https://www.google.com/search?q=${shamelaQ}" target="_blank" rel="noopener noreferrer">Şâmile’de ara ↗</a>` : ''}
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

  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll('[data-tab]').forEach((b) => b.setAttribute('aria-selected', b.dataset.tab === tab ? 'true' : 'false'));
    $('#secSozluk').hidden = tab !== 'sozluk';
    $('#secKaynakca').hidden = tab !== 'kaynakca';
    $('#secOkuma').hidden = tab !== 'okuma';
    $('#secKitaplar').hidden = tab !== 'kitaplar';
    if (tab === 'sozluk') renderGlossary();
    else if (tab === 'kaynakca') renderCatalog();
    else if (tab === 'okuma') renderReading();
    else if (tab === 'kitaplar') renderBooks();
  }

  document.querySelectorAll('[data-tab]').forEach((b) => b.addEventListener('click', () => switchTab(b.dataset.tab)));
  switchTab(activeTab);
})();
