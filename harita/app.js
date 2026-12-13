/* Klasik Arap Şiiri & Belâgat Coğrafyası — Etkileşimli Harita Motoru */
(function () {
  'use strict';

  const GEO = window.HARITA_GEO;
  const DATA = window.HARITA_DATA;
  if (!GEO || !DATA) return;

  const UI = {
    tr: {
      back: '← Tümerkan Çimen', backHref: '../index.html',
      eyebrow: 'Etkileşimli Tarihî Harita',
      title: 'Arap Şiiri <em>&amp; Belâgat Coğrafyası</em>',
      lead: 'Câhiliye’den modern döneme Arap şiirinin ve belâgat geleneğinin başkentleri, şair ve âlimlerin ilim yolculukları ile harekeli seçme beyitler.',
      figures: 'Şahsiyet', cities: 'Şehir', span: 'Zaman Aralığı', spanVal: '15 Asır',
      all: 'Tümü', poets: 'Şairler', scholars: 'Belâgat & Dil Âlimleri',
      poetOne: 'Şair', scholarOne: 'Belâgat & Dil Âlimi',
      routeLeg: '┅ İlim / Göç Rotası',
      searchPh: 'Şair, âlim, şehir veya eser ara...',
      play: 'Asırları Oynat', pause: 'Duraklat', allEras: 'Tüm Dönemler',
      until: 'M. 500 — ',
      listTitle: 'Şahsiyetler', showAll: '← Tüm liste',
      cityFigures: 'şehrindeki şahsiyetler',
      routeLabel: 'Şehirler ve İlim Rotası',
      worksLabel: 'Temel Eserler',
      quoteLabel: 'Seçme Beyit / İbare',
      summaryLabel: 'Edebî & İlmî Katkı',
      linksLabel: 'Silsile & Etkileşim',
      noMatch: 'Bu filtrede eşleşen şahsiyet bulunamadı.',
      seas: [
        { x: 255, y: 185, t: 'AKDENİZ' },
        { x: 562, y: 375, t: 'KIZILDENİZ' },
        { x: 752, y: 312, t: 'BASRA KÖRFEZİ' },
        { x: 760, y: 112, t: 'HAZAR' }
      ],
      note: '<strong>Not:</strong> Şehir koordinatları tarihî merkezlere göre yerleştirilmiş, vefat yılları klasik tabakât ve edebiyat tarihi kaynaklarından derlenmiştir. Harita yeni şair ve belâgat âlimleriyle büyümeye devam edecektir.',
      footHome: 'Ana sayfa', footUpdates: 'Yenilikler', updatesHref: '../yenilikler.html'
    },
    ar: {
      back: '→ تمركان تشيمن', backHref: '../ar/index.html',
      eyebrow: 'خريطة تاريخية تفاعلية',
      title: 'جغرافية الشعر العربي <em>والبلاغة</em>',
      lead: 'حواضر الشعر العربي وعلم البلاغة من العصر الجاهلي إلى العصر الحديث، ومسارات الرحلات العلمية، مع مختاراتٍ مضبوطةٍ بالشكل.',
      figures: 'شخصية', cities: 'مدينة', span: 'المدى الزمني', spanVal: '15 قرنًا',
      all: 'الكل', poets: 'الشعراء', scholars: 'علماء البلاغة واللغة',
      poetOne: 'شاعر', scholarOne: 'عالم بلاغة ولغة',
      routeLeg: '┅ مسار الرحلة العلمية',
      searchPh: 'ابحث عن شاعر أو عالم أو مدينة أو كتاب...',
      play: 'تشغيل العصور', pause: 'إيقاف مؤقّت', allEras: 'جميع العصور',
      until: '500م — ',
      listTitle: 'الأعلام', showAll: '→ القائمة الكاملة',
      cityFigures: 'أعلام مدينة',
      routeLabel: 'الحواضر ومسار الرحلة',
      worksLabel: 'أبرز المؤلّفات',
      quoteLabel: 'مختار شعري / نصّي',
      summaryLabel: 'الإسهام الأدبي والعلمي',
      linksLabel: 'التأثّر والسلسلة العلمية',
      noMatch: 'لا توجد نتائج مطابقة لهذا التصفية.',
      seas: [
        { x: 255, y: 185, t: 'البحر المتوسط' },
        { x: 562, y: 375, t: 'البحر الأحمر' },
        { x: 752, y: 312, t: 'الخليج العربي' },
        { x: 760, y: 112, t: 'بحر قزوين' }
      ],
      note: '<strong>ملاحظة:</strong> وُضعت إحداثيات المدن وفق حواضرها التاريخية، واستُقيت تواريخ الوفيات من مصادر الطبقات وتاريخ الأدب، وتُحدَّث الخريطة دوريًّا بإضافة أعلامٍ جدد.',
      footHome: 'الرئيسية', footUpdates: 'المستجدّات', updatesHref: '../ar/yenilikler.html'
    },
    en: {
      back: '← Tümerkan Çimen', backHref: '../en/index.html',
      eyebrow: 'Interactive Historical Map',
      title: 'Geography of Arabic Poetry <em>&amp; Rhetoric</em>',
      lead: 'From pre-Islamic Arabia to modern times: the great centres of Arabic poetry and balaghah, scholarly journeys, and vocalised sample verses.',
      figures: 'Figures', cities: 'Cities', span: 'Time Span', spanVal: '15 Centuries',
      all: 'All', poets: 'Poets', scholars: 'Rhetoricians & Linguists',
      poetOne: 'Poet', scholarOne: 'Rhetorician / Linguist',
      routeLeg: '┅ Scholarly / Travel Route',
      searchPh: 'Search poet, scholar, city, or work...',
      play: 'Play Centuries', pause: 'Pause', allEras: 'All Eras',
      until: '500 CE — ',
      listTitle: 'Figures', showAll: '← All figures',
      cityFigures: 'Figures linked to',
      routeLabel: 'Cities & Journey',
      worksLabel: 'Key Works',
      quoteLabel: 'Selected Verse / Passage',
      summaryLabel: 'Literary & Scholarly Legacy',
      linksLabel: 'Lineage & Connections',
      noMatch: 'No figures match the current filter.',
      seas: [
        { x: 255, y: 185, t: 'MEDITERRANEAN' },
        { x: 562, y: 375, t: 'RED SEA' },
        { x: 752, y: 312, t: 'PERSIAN GULF' },
        { x: 760, y: 112, t: 'CASPIAN' }
      ],
      note: '<strong>Note:</strong> City coordinates reflect historical literary centres and death dates follow classical biographical dictionaries. New poets and rhetoricians are added over time.',
      footHome: 'Home', footUpdates: 'Updates', updatesHref: '../en/yenilikler.html'
    }
  };

  const qs = new URLSearchParams(location.search);
  let lang = ['tr', 'ar', 'en'].includes(qs.get('lang')) ? qs.get('lang') : 'tr';
  let filterType = 'all';
  let filterEra = null;
  let maxYear = 2025;
  let query = '';
  let selectedCity = null;
  let selectedFigureId = null;
  let playTimer = null;

  // Pan & zoom state (SVG viewBox)
  const BASE = { x: 0, y: 0, w: GEO.w, h: GEO.h };
  let vb = { ...BASE };

  const $ = (s) => document.querySelector(s);
  const svg = $('#mapSvg');
  const sidePanel = $('#sidePanel');
  const yearSlider = $('#yearSlider');

  function proj(lon, lat) {
    const [lonMin, lonMax, latMin, latMax] = GEO.bounds;
    const x = ((lon - lonMin) / (lonMax - lonMin)) * GEO.w;
    const y = ((latMax - lat) / (latMax - latMin)) * GEO.h;
    return [x, y];
  }

  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function filteredFigures() {
    const q = query.trim().toLowerCase();
    return DATA.figures.filter((f) => {
      if (filterType !== 'all' && f.type !== filterType) return false;
      if (filterEra && f.era !== filterEra) return false;
      if (f.year > maxYear) return false;
      if (q) {
        const hay = [
          f.name.tr, f.name.ar, f.name.en,
          f.works.tr, f.works.ar, f.works.en,
          f.epithet.tr, f.epithet.ar, f.epithet.en,
          ...f.cities.map((cid) => {
            const c = DATA.cities[cid];
            return c ? `${c.tr} ${c.ar} ${c.en}` : '';
          })
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function applyLangChrome() {
    const t = UI[lang];
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    $('#backHome').textContent = t.back;
    $('#backHome').href = t.backHref;
    $('#uiEyebrow').textContent = t.eyebrow;
    $('#uiTitle').innerHTML = t.title;
    $('#uiLead').textContent = t.lead;
    $('#lblFigures').textContent = t.figures;
    $('#lblCities').textContent = t.cities;
    $('#lblSpan').textContent = t.span;
    $('#statSpan').textContent = t.spanVal;
    $('#btnTypeAll').textContent = t.all;
    $('#lblTypePoet').textContent = t.poets;
    $('#lblTypeScholar').textContent = t.scholars;
    $('#legPoet').textContent = t.poetOne;
    $('#legScholar').textContent = t.scholarOne;
    $('#legRoute').textContent = t.routeLeg;
    $('#searchInput').placeholder = t.searchPh;
    $('#playLbl').textContent = playTimer ? t.pause : t.play;
    $('#eraAllBtn').textContent = t.allEras;
    $('#methodNote').innerHTML = t.note;
    $('#footHome').textContent = t.footHome;
    $('#footHome').href = t.backHref;
    $('#footUpdates').textContent = t.footUpdates;
    $('#footUpdates').href = t.updatesHref;
    document.querySelectorAll('[data-lang-btn]').forEach((b) => {
      const on = b.dataset.langBtn === lang;
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.style.color = on ? 'var(--gold-bright)' : 'var(--ink-muted)';
    });
  }

  function updateViewBox() {
    svg.setAttribute('viewBox', `${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`);
  }

  function focusOnCoords(points) {
    if (!points.length) return;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    points.forEach(([x, y]) => {
      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
    });
    const padX = Math.max(110, (maxX - minX) * 0.45);
    const padY = Math.max(70, (maxY - minY) * 0.45);
    let w = Math.max(280, Math.min(GEO.w, (maxX - minX) + padX * 2));
    let h = w * (GEO.h / GEO.w);
    if (h < (maxY - minY) + padY * 2) {
      h = Math.min(GEO.h, (maxY - minY) + padY * 2);
      w = h * (GEO.w / GEO.h);
    }
    const cx = (minX + maxX) / 2;
    const cy = (minY + maxY) / 2;
    vb.w = w;
    vb.h = h;
    vb.x = Math.max(0, Math.min(GEO.w - w, cx - w / 2));
    vb.y = Math.max(0, Math.min(GEO.h - h, cy - h / 2));
    updateViewBox();
  }

  function renderMap() {
    const figs = filteredFigures();
    const t = UI[lang];
    const cityCounts = {};
    figs.forEach((f) => {
      f.cities.forEach((cid) => {
        if (!cityCounts[cid]) cityCounts[cid] = { poets: 0, scholars: 0, list: [] };
        if (f.type === 'poet') cityCounts[cid].poets++;
        else cityCounts[cid].scholars++;
        cityCounts[cid].list.push(f);
      });
    });

    const activeCities = Object.keys(cityCounts).length;
    $('#statFigures').textContent = figs.length;
    $('#statCities').textContent = activeCities;
    $('#yearReadout').innerHTML = `${t.until}<em>${maxYear}</em>`;

    const selFig = selectedFigureId ? DATA.figures.find((f) => f.id === selectedFigureId) : null;
    const selRouteSet = new Set(selFig ? selFig.cities : []);

    let out = '<defs>';
    out += '<radialGradient id="gPoet"><stop offset="0%" stop-color="#E3A15B" stop-opacity="0.85"/><stop offset="100%" stop-color="#E3A15B" stop-opacity="0"/></radialGradient>';
    out += '<radialGradient id="gScholar"><stop offset="0%" stop-color="#5CC4A1" stop-opacity="0.85"/><stop offset="100%" stop-color="#5CC4A1" stop-opacity="0"/></radialGradient>';
    out += '</defs>';

    // Graticule lines
    for (let lon = 0; lon <= 70; lon += 10) {
      const [x] = proj(lon, 20);
      out += `<line class="graticule" x1="${x.toFixed(1)}" y1="0" x2="${x.toFixed(1)}" y2="${GEO.h}"/>`;
    }
    for (let lat = 15; lat <= 45; lat += 10) {
      const [, y] = proj(0, lat);
      out += `<line class="graticule" x1="0" y1="${y.toFixed(1)}" x2="${GEO.w}" y2="${y.toFixed(1)}"/>`;
    }

    // Land & rivers
    GEO.land.forEach((d) => { out += `<path class="land-poly" d="${d}"/>`; });
    GEO.rivers.forEach((d) => { out += `<path class="river-path" d="${d}"/>`; });

    // Sea labels
    t.seas.forEach((s) => {
      out += `<text class="sea-label" x="${s.x}" y="${s.y}" text-anchor="middle">${esc(s.t)}</text>`;
    });

    // Journey arcs for selected figure
    if (selFig && selFig.cities.length > 1) {
      for (let i = 0; i < selFig.cities.length - 1; i++) {
        const c1 = DATA.cities[selFig.cities[i]];
        const c2 = DATA.cities[selFig.cities[i + 1]];
        if (!c1 || !c2) continue;
        const [x1, y1] = proj(c1.lon, c1.lat);
        const [x2, y2] = proj(c2.lon, c2.lat);
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2 - Math.min(44, Math.hypot(x2 - x1, y2 - y1) * 0.22);
        out += `<path class="route-arc ${selFig.type === 'scholar' ? 'is-scholar' : ''}" d="M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}"/>`;
      }
    }

    // City nodes
    Object.entries(DATA.cities).forEach(([cid, c]) => {
      const info = cityCounts[cid];
      const count = info ? info.poets + info.scholars : 0;
      const [x, y] = proj(c.lon, c.lat);
      const isSelected = selectedCity === cid || selRouteSet.has(cid);
      const dim = count === 0 || (selFig && !selRouteSet.has(cid));
      const rCore = count === 0 ? 2.6 : Math.min(9.5, 3.8 + Math.sqrt(count) * 1.9);
      const rHalo = count === 0 ? 0 : rCore * 2.7;
      const isMostlyScholar = info && info.scholars > info.poets;
      const color = isMostlyScholar ? '#5CC4A1' : '#E3A15B';
      const grad = isMostlyScholar ? 'url(#gScholar)' : 'url(#gPoet)';

      out += `<g class="city-node${dim ? ' is-dim' : ''}${isSelected ? ' is-selected' : ''}" data-city="${cid}" tabindex="0" role="button" aria-label="${esc(c[lang])} (${count})">`;
      if (rHalo > 0) out += `<circle class="city-halo" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rHalo.toFixed(1)}" fill="${grad}"/>`;
      if (info && info.poets > 0 && info.scholars > 0) {
        out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(rCore + 2.2).toFixed(1)}" fill="none" stroke="${isMostlyScholar ? '#E3A15B' : '#5CC4A1'}" stroke-width="1.2" opacity="0.85"/>`;
      }
      out += `<circle class="city-core" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rCore.toFixed(1)}" fill="${count ? color : 'rgba(243,233,219,0.25)'}"/>`;
      if (count > 0 || isSelected) {
        out += `<text class="city-label" x="${x.toFixed(1)}" y="${(y - rCore - 4.5).toFixed(1)}" text-anchor="middle">${esc(c[lang])}${count > 1 ? ' · ' + count : ''}</text>`;
      }
      out += '</g>';
    });

    svg.innerHTML = out;
    updateViewBox();

    svg.querySelectorAll('.city-node').forEach((g) => {
      const openCity = () => {
        selectedFigureId = null;
        selectedCity = g.dataset.city;
        renderAll();
      };
      g.addEventListener('click', openCity);
      g.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openCity(); } });
    });
  }

  function renderEraChart() {
    const el = $('#eraChart');
    const maxCount = Math.max(...DATA.eras.map((era) => DATA.figures.filter((f) => f.era === era.id).length), 1);
    el.innerHTML = DATA.eras.map((era) => {
      const inEra = DATA.figures.filter((f) => f.era === era.id && f.year <= maxYear);
      const pCount = inEra.filter((f) => f.type === 'poet').length;
      const sCount = inEra.filter((f) => f.type === 'scholar').length;
      const pW = (pCount / maxCount) * 100;
      const sW = (sCount / maxCount) * 100;
      const active = filterEra === era.id;
      return `<button type="button" class="era-bar-btn${active ? ' is-active' : ''}" data-era="${era.id}">
        <span class="era-bar-name">${esc(era[lang])}</span>
        <span class="era-bar-track"><span class="era-seg-p" style="width:${pW}%"></span><span class="era-seg-s" style="width:${sW}%"></span></span>
        <span class="era-bar-meta">${era.from}–${era.to} · ${pCount + sCount}</span>
      </button>`;
    }).join('');

    el.querySelectorAll('[data-era]').forEach((b) => {
      b.addEventListener('click', () => {
        filterEra = filterEra === b.dataset.era ? null : b.dataset.era;
        selectedFigureId = null;
        selectedCity = null;
        if (filterEra) {
          const eraObj = DATA.eras.find((e) => e.id === filterEra);
          if (eraObj && maxYear < eraObj.to) { maxYear = eraObj.to; yearSlider.value = maxYear; }
        }
        renderAll();
      });
    });
  }

  function renderSidePanel() {
    const t = UI[lang];
    const figs = filteredFigures();

    if (selectedFigureId) {
      const f = DATA.figures.find((x) => x.id === selectedFigureId);
      if (f) {
        const eraObj = DATA.eras.find((e) => e.id === f.era);
        const typeLbl = f.type === 'poet' ? t.poetOne : t.scholarOne;
        const linkObjs = (f.links || []).map((lid) => DATA.figures.find((x) => x.id === lid)).filter(Boolean);
        const quoteHeading = f.isSummary ? t.summaryLabel : t.quoteLabel;
        const quoteTrans = lang === 'ar' ? '' : `<p class="quote-tr">${esc(f.quote[lang])}</p>`;

        sidePanel.innerHTML = `
          <div class="side-head">
            <span class="detail-badge ${f.type === 'scholar' ? 'is-scholar' : ''}">
              <i class="${f.type === 'scholar' ? 'dot-scholar' : 'dot-poet'}"></i> ${esc(typeLbl)} · ${esc(f.hijri[lang])}
            </span>
            <button type="button" class="side-back" id="sideBackBtn">${esc(t.showAll)}</button>
          </div>
          <p class="detail-ar-name" lang="ar" dir="rtl">${esc(f.name.ar)}</p>
          ${lang !== 'ar' ? `<h2 class="detail-name">${esc(f.name[lang])}</h2>` : ''}
          <p class="detail-epithet">${esc(f.epithet[lang])}${eraObj ? ' · ' + esc(eraObj[lang]) : ''}</p>

          <div class="detail-block">
            <p class="detail-label">${esc(t.routeLabel)}</p>
            <div class="route-chips">
              ${f.cities.map((cid, idx) => {
                const c = DATA.cities[cid];
                const arrow = idx < f.cities.length - 1 ? `<span style="color:var(--ink-muted)">${lang === 'ar' ? '←' : '→'}</span>` : '';
                return `<button type="button" class="route-chip" data-jump-city="${cid}">${esc(c ? c[lang] : cid)}</button>${arrow}`;
              }).join('')}
            </div>
          </div>

          <div class="detail-block">
            <p class="detail-label">${esc(t.worksLabel)}</p>
            <p style="margin:0;color:var(--ink-soft);font-size:0.92rem">${esc(f.works[lang])}</p>
          </div>

          <div class="detail-block">
            <p class="detail-label">${esc(quoteHeading)}</p>
            <div class="quote-box">
              <p class="quote-ar" lang="ar" dir="rtl">${esc(f.quote.ar)}</p>
              ${quoteTrans}
            </div>
          </div>

          ${linkObjs.length ? `<div class="detail-block">
            <p class="detail-label">${esc(t.linksLabel)}</p>
            <div class="route-chips">
              ${linkObjs.map((lf) => `<button type="button" class="route-chip" data-jump-fig="${lf.id}">${esc(lf.name[lang])}</button>`).join('')}
            </div>
          </div>` : ''}
        `;

        $('#sideBackBtn').onclick = () => { selectedFigureId = null; vb = { ...BASE }; renderAll(); };
        sidePanel.querySelectorAll('[data-jump-city]').forEach((b) => {
          b.onclick = () => { selectedFigureId = null; selectedCity = b.dataset.jumpCity; renderAll(); };
        });
        sidePanel.querySelectorAll('[data-jump-fig]').forEach((b) => {
          b.onclick = () => selectFigure(b.dataset.jumpFig);
        });
        return;
      }
    }

    const list = selectedCity ? figs.filter((f) => f.cities.includes(selectedCity)) : figs;
    const cityObj = selectedCity ? DATA.cities[selectedCity] : null;
    const heading = cityObj
      ? (lang === 'ar' ? `${t.cityFigures} ${cityObj.ar}` : lang === 'en' ? `${t.cityFigures} ${cityObj.en}` : `${cityObj.tr} ${t.cityFigures}`)
      : `${t.listTitle} (${list.length})`;

    sidePanel.innerHTML = `
      <div class="side-head">
        <h2 class="side-title">${esc(heading)}</h2>
        ${selectedCity ? `<button type="button" class="side-back" id="sideBackBtn">${esc(t.showAll)}</button>` : ''}
      </div>
      ${list.length ? `<div class="fig-list">${list.map((f) => `
        <button type="button" class="fig-item" data-open-fig="${f.id}">
          <div>
            <div class="fig-item-name">
              <span class="${f.type === 'scholar' ? 'dot-scholar' : 'dot-poet'}" style="margin-inline-end:6px"></span>
              ${esc(f.name[lang])}
            </div>
            <div class="fig-item-sub">${esc(f.hijri[lang])} · ${f.cities.map((cid) => DATA.cities[cid][lang]).join(' · ')}</div>
          </div>
          ${lang !== 'ar' ? `<span class="fig-item-ar" lang="ar" dir="rtl">${esc(f.name.ar)}</span>` : ''}
        </button>
      `).join('')}</div>` : `<p style="color:var(--ink-muted);font-size:0.9rem">${esc(t.noMatch)}</p>`}
    `;

    const back = $('#sideBackBtn');
    if (back) back.onclick = () => { selectedCity = null; vb = { ...BASE }; renderAll(); };
    sidePanel.querySelectorAll('[data-open-fig]').forEach((b) => {
      b.onclick = () => selectFigure(b.dataset.openFig);
    });
  }

  function selectFigure(id) {
    selectedFigureId = id;
    selectedCity = null;
    const f = DATA.figures.find((x) => x.id === id);
    if (f) {
      if (f.year > maxYear) { maxYear = Math.max(f.year, 2025); yearSlider.value = maxYear; }
      const pts = f.cities.map((cid) => DATA.cities[cid]).filter(Boolean).map((c) => proj(c.lon, c.lat));
      focusOnCoords(pts);
    }
    renderAll();
  }

  function renderAll() {
    applyLangChrome();
    renderMap();
    renderEraChart();
    renderSidePanel();
  }

  // Event bindings
  document.querySelectorAll('[data-lang-btn]').forEach((b) => {
    b.addEventListener('click', () => { lang = b.dataset.langBtn; renderAll(); });
  });
  document.querySelectorAll('[data-type]').forEach((b) => {
    b.addEventListener('click', () => {
      filterType = b.dataset.type;
      document.querySelectorAll('[data-type]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      selectedFigureId = null;
      renderAll();
    });
  });
  $('#searchInput').addEventListener('input', (e) => {
    query = e.target.value;
    selectedFigureId = null;
    selectedCity = null;
    renderAll();
  });
  yearSlider.addEventListener('input', () => {
    maxYear = Number(yearSlider.value);
    filterEra = null;
    renderAll();
  });
  $('#eraAllBtn').addEventListener('click', () => {
    stopPlay();
    filterEra = null;
    maxYear = 2025;
    yearSlider.value = 2025;
    selectedFigureId = null;
    selectedCity = null;
    vb = { ...BASE };
    renderAll();
  });

  function stopPlay() {
    if (playTimer) { clearInterval(playTimer); playTimer = null; }
    $('#playLbl').textContent = UI[lang].play;
  }
  $('#playBtn').addEventListener('click', () => {
    if (playTimer) { stopPlay(); return; }
    filterEra = null;
    selectedFigureId = null;
    if (maxYear >= 2020) maxYear = 540;
    $('#playLbl').textContent = UI[lang].pause;
    playTimer = setInterval(() => {
      maxYear = Math.min(2025, maxYear + 35);
      yearSlider.value = maxYear;
      renderAll();
      if (maxYear >= 2025) stopPlay();
    }, 240);
  });

  // Zoom & pan
  function zoom(factor) {
    const nw = Math.max(220, Math.min(GEO.w, vb.w * factor));
    const nh = nw * (GEO.h / GEO.w);
    vb.x = Math.max(0, Math.min(GEO.w - nw, vb.x + (vb.w - nw) / 2));
    vb.y = Math.max(0, Math.min(GEO.h - nh, vb.y + (vb.h - nh) / 2));
    vb.w = nw; vb.h = nh;
    updateViewBox();
  }
  $('#zoomIn').onclick = () => zoom(0.75);
  $('#zoomOut').onclick = () => zoom(1.33);
  $('#zoomReset').onclick = () => { vb = { ...BASE }; selectedFigureId = null; selectedCity = null; renderAll(); };

  const vp = $('#mapViewport');
  let drag = null;
  vp.addEventListener('pointerdown', (e) => {
    if (e.target.closest('.city-node') || e.target.closest('button')) return;
    drag = { x: e.clientX, y: e.clientY, vx: vb.x, vy: vb.y };
    vp.classList.add('is-panning');
    vp.setPointerCapture(e.pointerId);
  });
  vp.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const rect = vp.getBoundingClientRect();
    const dx = (e.clientX - drag.x) * (vb.w / rect.width);
    const dy = (e.clientY - drag.y) * (vb.h / rect.height);
    vb.x = Math.max(0, Math.min(GEO.w - vb.w, drag.vx - dx));
    vb.y = Math.max(0, Math.min(GEO.h - vb.h, drag.vy - dy));
    updateViewBox();
  });
  vp.addEventListener('pointerup', () => { drag = null; vp.classList.remove('is-panning'); });
  vp.addEventListener('wheel', (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    zoom(e.deltaY > 0 ? 1.18 : 0.85);
  }, { passive: false });

  renderAll();
})();
