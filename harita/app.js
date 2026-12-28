/* Arap Şiiri & Belâgat Coğrafyası — Harita, Silsileler, Hangi Eser Kimin & Literatür Dizini */
(function () {
  'use strict';

  const GEO = window.HARITA_GEO;
  const DATA = window.HARITA_DATA;
  if (!GEO || !DATA) return;

  function figDate(f) {
    if (!f) return '';
    const raw = (f.hijri && (f.hijri[lang] || f.hijri.tr)) || '';
    // Merkezî biçimleyici yalnız TR/AR/EN önekini bilir; diğer dillerde paketteki etiket kullanılır.
    if (window.AIBIC_DATA && ['tr', 'ar', 'en'].includes(lang)) {
      const sc = AIBIC_DATA.findScholar(f.id || (f.name && f.name.tr));
      if (sc) return AIBIC_DATA.formatDeathDate(sc.deathM, sc.deathH, f.id, lang);
      if (f.year >= 622 && raw && !raw.includes('/') && !/çağdaş|contemporary|معاصر|^d\.\s*19|^b\./i.test(raw)) {
        return AIBIC_DATA.formatDeathDate(f.year, null, f.id, lang);
      }
    }
    return raw;
  }

  const UI = {
    tr: {
      back: 'Site', backHref: '../index.html',
      eyebrow: 'Etkileşimli Tarihî Harita & Belâgat Atlası',
      title: 'Arap Şiiri &amp; Belâgat Coğrafyası',
      lead: 'Câhiliye’den modern döneme 105 şair ve belâgat âliminin şehirleri (10 Muallaka ve Nahda/Modern öncüleri dahil), 7 silsile rotası, 115 akademik tez/makale ve Hangi Eser Kimin oyunu.',
      figures: 'Şahsiyet', cities: 'Şehir', papers: 'Tez & Makale',
      tabMap: 'Harita', tabQuiz: 'Eser Oyunu', tabQuizBadge: 'Test', tabLit: 'Tez & Makaleler',
      all: 'Tümü', poets: 'Şairler', scholars: 'Belâgat & Dil Âlimleri',
      poetOne: 'Şair', scholarOne: 'Belâgat & Dil Âlimi',
      trailsLbl: 'Silsile Turları:', tagsLbl: 'Alt Alan:', clearTrail: 'Silsileyi kapat',
      routeLeg: '┅ Rota / Silsile',
      searchPh: 'Şair, âlim, şehir veya eser ara…',
      play: 'Asırları Oynat', pause: 'Duraklat', allEras: 'Tüm Dönemler',
      until: 'M. 500 — ',
      listTitle: 'Şahsiyetler', showAll: '← Tüm liste',
      cityFigures: 'şehrindeki şahsiyetler',
      bioLabel: 'Hayatı',
      routeLabel: 'Şehirler ve İlim Rotası',
      worksLabel: 'Temel Eserler',
      quoteLabel: 'Seçme Beyit / İbare',
      summaryLabel: 'Edebî & İlmî Katkı',
      papersLabel: 'Kütüphanedeki Tez & Makaleler',
      refsLabel: 'Birincil Kaynaklar',
      tdv: 'TDV İslâm Ansiklopedisi ↗', shamela: 'Şâmile’de ara ↗', arWiki: 'Arapça Vikipedi ↗',
      linksLabel: 'Silsile & Etkileşim',
      noMatch: 'Bu filtrede eşleşen şahsiyet bulunamadı.',
      seas: [
        { x: 255, y: 185, t: 'AKDENİZ' },
        { x: 562, y: 375, t: 'KIZILDENİZ' },
        { x: 752, y: 312, t: 'BASRA KÖRFEZİ' },
        { x: 760, y: 112, t: 'HAZAR' }
      ],
      note: '<strong>Kaynak Notu:</strong> Şahsiyet özetleri ve 115 tez/makale bağlantısı <em>Belâgat &amp; Edebiyat Atölyesi</em> derlemesiyle eşleştirilmiştir. Akademik atıflarda her karttaki TDV İslâm Ansiklopedisi ve Şâmile bağlantılarından birincil kaynakları esas alınız.',
      footHome: 'Ana sayfa', footUpdates: 'Yenilikler', updatesHref: '../yenilikler.html',
      quizDaily: 'Günün 10 Sorusu', quizFree: 'Serbest Alıştırma', quizPrompt: 'Bu eser kime aittir?',
      quizRight: 'Doğru!', quizWrong: 'Yanlış — Doğru cevap:', quizNext: 'Sonraki soru →', quizFinish: 'Sonucu gör',
      quizDoneTitle: 'Tur Tamamlandı!', quizShare: 'Skoru paylaş', quizCopied: 'Skor panoya kopyalandı!',
      quizAgain: 'Yeni serbest tur', quizSeeMap: 'Haritada gör →',
      litSearchPh: 'Tez, makale veya âlim adıyla ara…', litAll: 'Tümü', litTez: 'Tez', litMakale: 'Makale', litKitap: 'Kitap',
      litOpen: 'Çalışmayı aç ↗', litEmpty: 'Eşleşen çalışma bulunamadı.',
      sheetDown: 'Aşağı indir', sheetUp: 'Yukarı çek', sheetToggle: 'Paneli aç veya kapat', srcUnit: 'kaynak'
    },
    ar: {
      back: 'الموقع ↗', backHref: '../ar/index.html',
      eyebrow: 'خريطة تاريخية وأطلس للبلاغة العربية',
      title: 'جغرافية الشعر العربي <em>والبلاغة</em>',
      lead: 'حواضر 105 شاعر وعالم في البلاغة والأدب عبر 57 مدينة (من المعلّقات العشر إلى النهضة والشعر الحديث)، و7 مسارات فكرية، وفهرس لـ 115 بحثًا ورسالة جامعية، ولعبة «لمن هذا الكتاب؟».',
      figures: 'شخصية', cities: 'مدينة', papers: 'بحث ورسالة',
      tabMap: 'الخريطة والسلاسل', tabQuiz: 'لمن هذا الكتاب؟', tabQuizBadge: 'لعبة', tabLit: 'فهرس الدراسات',
      all: 'الكل', poets: 'الشعراء', scholars: 'علماء البلاغة واللغة',
      poetOne: 'شاعر', scholarOne: 'عالم بلاغة ولغة',
      trailsLbl: 'سلاسل علمية:', tagsLbl: 'التخصّص:', clearTrail: 'إغلاق السلسلة',
      routeLeg: '┅ المسار / السلسلة',
      searchPh: 'ابحث عن شاعر أو عالم أو مدينة أو كتاب...',
      play: 'تشغيل العصور', pause: 'إيقاف مؤقّت', allEras: 'جميع العصور',
      until: '500م — ',
      listTitle: 'الأعلام', showAll: '→ القائمة الكاملة',
      cityFigures: 'أعلام مدينة',
      bioLabel: 'السيرة المختصرة',
      routeLabel: 'الحواضر ومسار الرحلة',
      worksLabel: 'أبرز المؤلّفات',
      quoteLabel: 'مختار شعري / نصّي',
      summaryLabel: 'الإسهام الأدبي والعلمي',
      papersLabel: 'أبحاث ورسائل ذات صلة',
      refsLabel: 'المراجع والمصادر',
      tdv: 'موسوعة TDV ↗', shamela: 'بحث في الشاملة ↗', arWiki: 'ويكيبيديا العربية ↗',
      linksLabel: 'التأثّر والسلسلة العلمية',
      noMatch: 'لا توجد نتائج مطابقة لهذا التصفية.',
      seas: [
        { x: 255, y: 185, t: 'البحر المتوسط' },
        { x: 562, y: 375, t: 'البحر الأحمر' },
        { x: 752, y: 312, t: 'الخليج العربي' },
        { x: 760, y: 112, t: 'بحر قزوين' }
      ],
      note: '<strong>ملاحظة:</strong> استُقيت تراجم علماء البلاغة وروابط 115 دراسة من مكتبة اللغة العربية والبلاغة والأدب؛ يُرجى الاعتماد على المصادر الأولية في التوثيق الأكاديمي.',
      footHome: 'الرئيسية', footUpdates: 'المستجدّات', updatesHref: '../ar/yenilikler.html',
      quizDaily: 'تحدّي اليوم (10 أسئلة)', quizFree: 'تدريب حرّ', quizPrompt: 'لمن يُنسب هذا المؤلَّف؟',
      quizRight: 'إجابة صحيحة!', quizWrong: 'خطأ — الإجابة الصحيحة:', quizNext: 'السؤال التالي ←', quizFinish: 'عرض النتيجة',
      quizDoneTitle: 'اكتملت الجولة!', quizShare: 'مشاركة النتيجة', quizCopied: 'تم نسخ النتيجة!',
      quizAgain: 'جولة جديدة', quizSeeMap: 'عرض في الخريطة ←',
      litSearchPh: 'ابحث في الرسائل والأبحاث أو باسم العالم...', litAll: 'الكل', litTez: 'رسالة جامعية', litMakale: 'مقال محكّم', litKitap: 'كتاب',
      litOpen: 'فتح الدراسة ↗', litEmpty: 'لا توجد دراسات مطابقة.',
      sheetDown: 'اسحب للأسفل', sheetUp: 'اسحب للأعلى', sheetToggle: 'فتح اللوحة أو إغلاقها', srcUnit: 'مصدر'
    },
    en: {
      back: 'Site ↗', backHref: '../en/index.html',
      eyebrow: 'Interactive Historical Map & Balaghah Atlas',
      title: 'Geography of Arabic Poetry <em>&amp; Rhetoric</em>',
      lead: '105 poets and rhetoricians across 57 cities (from the Ten Mu‘allaqat to Nahda & Modern pioneers), 7 lineages, 115 theses & articles, and the "Who Wrote It?" game.',
      figures: 'Figures', cities: 'Cities', papers: 'Papers & Theses',
      tabMap: 'Map & Lineages', tabQuiz: 'Who Wrote It?', tabQuizBadge: 'Game', tabLit: 'Literature Index',
      all: 'All', poets: 'Poets', scholars: 'Rhetoricians & Linguists',
      poetOne: 'Poet', scholarOne: 'Rhetorician / Linguist',
      trailsLbl: 'Lineage Tours:', tagsLbl: 'Field:', clearTrail: 'Exit lineage',
      routeLeg: '┅ Route / Lineage',
      searchPh: 'Search poet, scholar, city, or work…',
      play: 'Play Centuries', pause: 'Pause', allEras: 'All Eras',
      until: '500 CE — ',
      listTitle: 'Figures', showAll: '← All figures',
      bioLabel: 'Biography',
      cityFigures: 'Figures linked to',
      routeLabel: 'Cities & Journey',
      worksLabel: 'Key Works',
      quoteLabel: 'Selected Verse / Passage',
      summaryLabel: 'Literary & Scholarly Legacy',
      papersLabel: 'Related Theses & Articles',
      refsLabel: 'Reference Links',
      tdv: 'TDV İslâm Ansiklopedisi ↗', shamela: 'Search Shamela ↗', arWiki: 'Arabic Wikipedia ↗',
      linksLabel: 'Lineage & Connections',
      noMatch: 'No figures match the current filter.',
      seas: [
        { x: 255, y: 185, t: 'MEDITERRANEAN' },
        { x: 562, y: 375, t: 'RED SEA' },
        { x: 752, y: 312, t: 'PERSIAN GULF' },
        { x: 760, y: 112, t: 'CASPIAN' }
      ],
      note: '<strong>Source note:</strong> Scholar summaries and 115 academic references are drawn from the Arabic Language, Rhetoric & Literature Library compilation. Consult primary entries via TDV and Shamela for citations.',
      footHome: 'Home', footUpdates: 'Updates', updatesHref: '../en/yenilikler.html',
      quizDaily: 'Daily 10 Questions', quizFree: 'Free Practice', quizPrompt: 'Who authored this work?',
      quizRight: 'Correct!', quizWrong: 'Incorrect — Answer:', quizNext: 'Next question →', quizFinish: 'See score',
      quizDoneTitle: 'Round Complete!', quizShare: 'Share score', quizCopied: 'Score copied!',
      quizAgain: 'Play another round', quizSeeMap: 'View on map →',
      litSearchPh: 'Search thesis, article, or scholar…', litAll: 'All', litTez: 'Thesis', litMakale: 'Article', litKitap: 'Book',
      litOpen: 'Open study ↗', litEmpty: 'No matching studies found.',
      sheetDown: 'Pull down', sheetUp: 'Pull up', sheetToggle: 'Open or close the panel', srcUnit: 'sources'
    }
  };

  const I18N = window.AIBIC_I18N;
  const loadHaritaPack = I18N ? I18N.createLoader('i18n', '20261231B') : () => Promise.resolve(null);
  const qs = new URLSearchParams(location.search);
  let lang = I18N ? I18N.getLang('tr') : (['tr', 'ar', 'en'].includes(qs.get('lang')) ? qs.get('lang') : 'tr');

  const NAV_EXTRA = {
    tr: { navBelagat: 'Belâgat Atölyesi ↗', navLehce: 'Lehçe Sözlüğü ↗', navYds: 'YDS Arapça ↗', navIrab: "İ'râb Motoru ↗" },
    ar: { navBelagat: 'مختبر البلاغة ↗', navLehce: 'معجم اللهجة ↗', navYds: 'مكتبة YDS ↗', navIrab: 'محرّك الإعراب ↗' },
    en: { navBelagat: 'Rhetoric Workshop ↗', navLehce: 'Dialect Dictionary ↗', navYds: 'YDS Arabic ↗', navIrab: "I'rab Engine ↗" }
  };

  async function ensureLangLoaded(code) {
    if (UI[code]) return true;
    const pack = await loadHaritaPack(code);
    if (!pack) return false;
    const baseUi = UI.en;
    const u = Object.assign({}, baseUi, pack.ui || {});
    u.backHref = '../index.html';
    u.updatesHref = '../yenilikler.html';
    if (pack.ui && Array.isArray(pack.ui.seas) && pack.ui.seas.length === 4) {
      u.seas = baseUi.seas.map((s, idx) => ({ x: s.x, y: s.y, t: pack.ui.seas[idx] || s.t }));
    }
    UI[code] = u;
    if (pack.ui) {
      NAV_EXTRA[code] = {
        navBelagat: pack.ui.navBelagat || NAV_EXTRA.en.navBelagat,
        navLehce: pack.ui.navLehce || NAV_EXTRA.en.navLehce,
        navYds: pack.ui.navYds || NAV_EXTRA.en.navYds,
        navIrab: pack.ui.navIrab || NAV_EXTRA.en.navIrab
      };
    }
    if (pack.eras) {
      DATA.eras.forEach((e) => { if (pack.eras[e.id]) e[code] = pack.eras[e.id]; });
    }
    if (pack.cities) {
      Object.keys(DATA.cities).forEach((cid) => { if (pack.cities[cid]) DATA.cities[cid][code] = pack.cities[cid]; });
    }
    if (pack.tagMeta && DATA.tagMeta) {
      Object.keys(DATA.tagMeta).forEach((tid) => { if (pack.tagMeta[tid]) DATA.tagMeta[tid][code] = pack.tagMeta[tid]; });
    }
    if (pack.trails && DATA.trails) {
      DATA.trails.forEach((tr) => {
        const pt = pack.trails[tr.id];
        if (pt) {
          if (pt.title || pt.name) tr[code] = pt.title || pt.name;
          if (pt.desc && tr.desc) tr.desc[code] = pt.desc;
        }
      });
    }
    // Pakette eksik kalan kayıtlar "undefined" yerine İngilizce görünsün
    DATA.eras.forEach((e) => { if (!e[code]) e[code] = e.en; });
    Object.values(DATA.cities).forEach((c) => { if (!c[code]) c[code] = c.en; });
    if (DATA.tagMeta) Object.values(DATA.tagMeta).forEach((m) => { if (!m[code]) m[code] = m.en; });
    if (DATA.trails) DATA.trails.forEach((tr) => { if (!tr[code]) tr[code] = tr.en; if (tr.desc && !tr.desc[code]) tr.desc[code] = tr.desc.en; });
    if (pack.figures) {
      DATA.figures.forEach((f) => {
        const pf = pack.figures[f.id] || {};
        ['hijri', 'name', 'epithet', 'works', 'quote'].forEach((k) => { if (f[k] && !pf[k] && !f[k][code]) f[k][code] = f[k].en; });
        if (pf.hijri && f.hijri) f.hijri[code] = pf.hijri;
        if (pf.name && f.name) f.name[code] = pf.name;
        if (pf.epithet && f.epithet) f.epithet[code] = pf.epithet;
        if (pf.works && f.works) f.works[code] = pf.works;
        if (pf.quote && f.quote) f.quote[code] = pf.quote;
      });
    }
    return true;
  }
  let activeMode = ['map', 'quiz', 'lit'].includes(qs.get('tab')) ? qs.get('tab') : 'map';
  let filterType = 'all';
  let filterEra = null;
  let filterTag = null;
  let activeTrailId = null;
  let maxYear = 2025;
  let query = '';
  let selectedCity = null;
  let selectedFigureId = null;
  let playTimer = null;

  // Literature directory state
  let litKind = 'all';
  let litScholar = 'all';
  let litQuery = '';

  const BASE = { x: 0, y: 0, w: GEO.w, h: GEO.h };
  let vb = { ...BASE };

  const $ = (s) => document.querySelector(s);
  const svg = $('#mapSvg');
  const sidePanel = $('#sidePanel');
  const yearSlider = $('#yearSlider');

  // Build flat literature list once
  const ALL_PAPERS = [];
  DATA.figures.forEach((f) => {
    (f.papers || []).forEach((p) => {
      const m = p.t.match(/·\s*(Tez|Makale|Kitap)\s*$/);
      const kind = m ? m[1] : 'Makale';
      const cleanTitle = p.t.replace(/\s*·\s*(Tez|Makale|Kitap)\s*$/, '').trim();
      ALL_PAPERS.push({ figId: f.id, fig: f, title: cleanTitle, kind, url: p.u });
    });
  });

  function proj(lon, lat) {
    const [lonMin, lonMax, latMin, latMax] = GEO.bounds;
    return [((lon - lonMin) / (lonMax - lonMin)) * GEO.w, ((latMax - lat) / (latMax - latMin)) * GEO.h];
  }
  function esc(s) {
    return String(s || '').replace(/[&<>"']/g, (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }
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

  function filteredFigures() {
    if (activeTrailId) {
      const tr = (DATA.trails || []).find((x) => x.id === activeTrailId);
      if (tr) return tr.ids.map((id) => DATA.figures.find((f) => f.id === id)).filter(Boolean);
    }
    const q = query.trim().toLowerCase();
    return DATA.figures.filter((f) => {
      if (filterType !== 'all' && f.type !== filterType) return false;
      if (filterEra && f.era !== filterEra) return false;
      if (filterTag && !(f.tags || []).includes(filterTag)) return false;
      if (f.year > maxYear) return false;
      if (q) {
        const hay = [
          f.name.tr, f.name.ar, f.name.en, f.name[lang] || '',
          f.works.tr, f.works.ar, f.works.en, f.works[lang] || '',
          f.epithet.tr, f.epithet.ar, f.epithet.en, f.epithet[lang] || '',
          f.bio || '', f.keyNote || '',
          ...f.cities.map((cid) => { const c = DATA.cities[cid]; return c ? `${c.tr} ${c.ar} ${c.en} ${c[lang] || ''}` : ''; })
        ].join(' ').toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function applyLangChrome() {
    const t = UI[lang] || UI.tr;
    if (I18N) I18N.applyHtmlAttrs(lang);
    else {
      document.documentElement.lang = lang;
      document.documentElement.dir = (lang === 'ar' || lang === 'fa') ? 'rtl' : 'ltr';
    }
    const navEx = NAV_EXTRA[lang] || NAV_EXTRA.en;
    if ($('#navBelagat')) $('#navBelagat').textContent = navEx.navBelagat;
    if ($('#navLehce')) $('#navLehce').textContent = navEx.navLehce;
    if ($('#navYds')) $('#navYds').textContent = navEx.navYds;
    if ($('#navIrab')) $('#navIrab').textContent = navEx.navIrab;
    if (t._title) document.title = t._title;
    $('#backHome').textContent = t.back;
    $('#backHome').href = t.backHref;
    if ($('#uiEyebrow')) $('#uiEyebrow').textContent = t.eyebrow;
    if ($('#uiTitle')) $('#uiTitle').innerHTML = t.title;
    if ($('#uiLead')) $('#uiLead').textContent = t.lead;
    if ($('#lblFigures')) $('#lblFigures').textContent = t.figures;
    if ($('#lblCities')) $('#lblCities').textContent = t.cities;
    if ($('#lblPapers')) $('#lblPapers').textContent = t.papers;
    if ($('#statPapers')) $('#statPapers').textContent = ALL_PAPERS.length;
    $('#tabMap').textContent = t.tabMap;
    $('#tabQuiz').innerHTML = `${esc(t.tabQuiz)} <span class="tab-count">${esc(t.tabQuizBadge)}</span>`;
    $('#tabLit').innerHTML = `${esc(t.tabLit)} <span class="tab-count">${ALL_PAPERS.length}</span>`;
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

  const TRAIL_COLORS = {
    'muallakat': 'var(--map-gold)',
    'icaz-nazm': '#60a5fa',
    'telhis-osmanli': '#52d1a0',
    'fesahat-tenafur': '#2dd4bf',
    'siir-tenkidi': '#c084fc',
    'nahda-modern': '#fb923c',
    'bedi-bediiyyat': '#f43f5e'
  };

  function renderFilterBars() {
    const t = UI[lang];
    // Trails bar
    $('#trailBar').innerHTML = `<span class="ctrl-label">${esc(t.trailsLbl)}</span>` +
      (DATA.trails || []).map((tr) => {
        const col = TRAIL_COLORS[tr.id] || 'var(--map-gold)';
        return `<button type="button" class="m-pill is-trail" data-trail="${tr.id}" aria-pressed="${activeTrailId === tr.id ? 'true' : 'false'}" style="border-color:color-mix(in srgb,${col} 40%,transparent)">
          <span style="width:8px;height:8px;border-radius:50%;background:${col};display:inline-block;flex-shrink:0"></span> ${esc(tr[lang])}
        </button>`;
      }).join('');

    $('#trailBar').querySelectorAll('[data-trail]').forEach((b) => {
      b.onclick = () => {
        const id = b.dataset.trail;
        activeTrailId = activeTrailId === id ? null : id;
        selectedFigureId = null; selectedCity = null;
        if (activeTrailId) {
          filterEra = null; filterTag = null; filterType = 'all'; maxYear = 2025; yearSlider.value = 2025;
          const tr = DATA.trails.find((x) => x.id === activeTrailId);
          const pts = [];
          (tr.ids || []).forEach((fid) => {
            const f = DATA.figures.find((x) => x.id === fid);
            if (f && f.cities[0] && DATA.cities[f.cities[0]]) {
              const c = DATA.cities[f.cities[0]]; pts.push(proj(c.lon, c.lat));
            }
          });
          focusOnCoords(pts);
        } else {
          vb = { ...BASE };
        }
        renderAll();
      };
    });

    // Tag bar
    const tm = DATA.tagMeta || {};
    $('#tagBar').innerHTML = `<span class="ctrl-label">${esc(t.tagsLbl)}</span>` +
      Object.entries(tm).map(([k, v]) => `
        <button type="button" class="m-pill" data-tag="${k}" aria-pressed="${filterTag === k ? 'true' : 'false'}">
          ${esc(v[lang])}
        </button>`).join('');

    $('#tagBar').querySelectorAll('[data-tag]').forEach((b) => {
      b.onclick = () => {
        activeTrailId = null;
        filterTag = filterTag === b.dataset.tag ? null : b.dataset.tag;
        selectedFigureId = null; selectedCity = null;
        renderAll();
      };
    });

    // Trail banner
    const ban = $('#trailBanner');
    if (activeTrailId) {
      const tr = DATA.trails.find((x) => x.id === activeTrailId);
      ban.hidden = false;
      ban.innerHTML = `<div><b>${esc(tr[lang])} (${tr.ids.length})</b><p>${esc(tr.desc[lang])}</p></div>
        <button type="button" class="side-back" id="clearTrailBtn">${esc(t.clearTrail)}</button>`;
      $('#clearTrailBtn').onclick = () => { activeTrailId = null; vb = { ...BASE }; renderAll(); };
    } else {
      ban.hidden = true;
    }
  }

  function updateViewBox() {
    svg.setAttribute('viewBox', `${vb.x.toFixed(1)} ${vb.y.toFixed(1)} ${vb.w.toFixed(1)} ${vb.h.toFixed(1)}`);
    layoutCityLabels();
  }

  function layoutCityLabels() {
    const labels = [...svg.querySelectorAll('.city-label')];
    if (!labels.length) return;
    const scale = Math.max(0.38, Math.min(1, vb.w / GEO.w));
    const fs = 9.2 * scale;
    const lh = 13 * scale;
    const pad = 4 * scale;
    const placed = [];

    // Also avoid placing labels right on top of major city circles
    const dotBoxes = [...svg.querySelectorAll('.city-node')].map((g) => {
      const c = g.querySelector('.city-core');
      if (!c) return null;
      const x = Number(c.getAttribute('cx')), y = Number(c.getAttribute('cy')), r = Number(c.getAttribute('r')) + 1.5 * scale;
      return { cid: g.dataset.city, x1: x - r, x2: x + r, y1: y - r, y2: y + r };
    }).filter(Boolean);

    // Sort priority: selected first, then higher count
    labels.sort((a, b) => {
      const sa = a.dataset.sel === '1' ? 1 : 0;
      const sb = b.dataset.sel === '1' ? 1 : 0;
      if (sa !== sb) return sb - sa;
      return Number(b.dataset.cnt || 0) - Number(a.dataset.cnt || 0);
    });

    const overlaps = (box, ownCid) =>
      placed.some((p) => !(box.x2 < p.x1 || box.x1 > p.x2 || box.y2 < p.y1 || box.y1 > p.y2)) ||
      dotBoxes.some((d) => d.cid !== ownCid && !(box.x2 < d.x1 || box.x1 > d.x2 || box.y2 < d.y1 || box.y1 > d.y2));

    labels.forEach((el) => {
      const cid = el.dataset.city;
      const cx = Number(el.dataset.cx);
      const cy = Number(el.dataset.cy);
      const rc = Number(el.dataset.rc);
      const mustShow = el.dataset.sel === '1';
      // Uzak görünümde şehir adları gizli; yakınlaştırınca (scale <= 0.62) görünür
      const allowDefault = scale <= 0.62;
      const textLen = (el.textContent || '').length;
      const lw = Math.max(26, textLen * 5.6 + 8) * scale;

      el.style.fontSize = `${fs.toFixed(2)}px`;
      el.style.strokeWidth = `${(3.4 * scale).toFixed(2)}px`;

      if (!mustShow && !allowDefault) {
        el.setAttribute('x', cx.toFixed(1));
        el.setAttribute('y', (cy - rc - 4 * scale).toFixed(1));
        el.setAttribute('text-anchor', 'middle');
        el.classList.add('is-collided');
        return;
      }

      const gap = (rc + 5 * scale);
      const candidates = [
        // Top centered
        { x: cx, y: cy - gap, anchor: 'middle', box: { x1: cx - lw / 2 - pad, x2: cx + lw / 2 + pad, y1: cy - gap - lh, y2: cy - gap + 2 } },
        // Right
        { x: cx + gap, y: cy + fs * 0.34, anchor: 'start', box: { x1: cx + gap - 2, x2: cx + gap + lw + pad, y1: cy - lh / 2, y2: cy + lh / 2 } },
        // Left
        { x: cx - gap, y: cy + fs * 0.34, anchor: 'end', box: { x1: cx - gap - lw - pad, x2: cx - gap + 2, y1: cy - lh / 2, y2: cy + lh / 2 } },
        // Bottom centered
        { x: cx, y: cy + gap + fs * 0.88, anchor: 'middle', box: { x1: cx - lw / 2 - pad, x2: cx + lw / 2 + pad, y1: cy + gap - 2, y2: cy + gap + lh } }
      ];

      let chosen = null;
      for (const c of candidates) {
        if (!overlaps(c.box, cid)) { chosen = c; break; }
      }

      if (chosen) {
        el.setAttribute('x', chosen.x.toFixed(1));
        el.setAttribute('y', chosen.y.toFixed(1));
        el.setAttribute('text-anchor', chosen.anchor);
        el.classList.remove('is-collided');
        placed.push(chosen.box);
      } else if (mustShow) {
        const c = candidates[0];
        el.setAttribute('x', c.x.toFixed(1));
        el.setAttribute('y', c.y.toFixed(1));
        el.setAttribute('text-anchor', c.anchor);
        el.classList.remove('is-collided');
        placed.push(c.box);
      } else {
        const c = candidates[0];
        el.setAttribute('x', c.x.toFixed(1));
        el.setAttribute('y', c.y.toFixed(1));
        el.setAttribute('text-anchor', c.anchor);
        el.classList.add('is-collided');
      }
    });
  }

  function focusOnCoords(points) {
    if (!points.length) return;
    let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
    points.forEach(([x, y]) => {
      if (x < minX) minX = x; if (x > maxX) maxX = x;
      if (y < minY) minY = y; if (y > maxY) maxY = y;
    });
    const padX = Math.max(110, (maxX - minX) * 0.35);
    const padY = Math.max(70, (maxY - minY) * 0.35);
    let w = Math.max(280, Math.min(GEO.w, (maxX - minX) + padX * 2));
    let h = w * (GEO.h / GEO.w);
    if (h < (maxY - minY) + padY * 2) {
      h = Math.min(GEO.h, (maxY - minY) + padY * 2);
      w = h * (GEO.w / GEO.h);
    }
    const cx = (minX + maxX) / 2, cy = (minY + maxY) / 2;
    vb = { x: Math.max(0, Math.min(GEO.w - w, cx - w / 2)), y: Math.max(0, Math.min(GEO.h - h, cy - h / 2)), w, h };
    updateViewBox();
  }

  function drawArc(x1, y1, x2, y2, cls, strokeColor) {
    const dist = Math.hypot(x2 - x1, y2 - y1);
    if (dist < 4) return '';
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2 - Math.min(48, dist * 0.22);
    const st = strokeColor ? ` style="stroke:${strokeColor}"` : '';
    return `<path class="route-arc ${cls}"${st} d="M${x1.toFixed(1)},${y1.toFixed(1)} Q${mx.toFixed(1)},${my.toFixed(1)} ${x2.toFixed(1)},${y2.toFixed(1)}"/>`;
  }

  function renderMap() {
    const figs = filteredFigures();
    const t = UI[lang];
    const cityCounts = {};
    figs.forEach((f) => {
      f.cities.forEach((cid) => {
        if (!cityCounts[cid]) cityCounts[cid] = { poets: 0, scholars: 0, list: [] };
        if (f.type === 'poet') cityCounts[cid].poets++; else cityCounts[cid].scholars++;
        cityCounts[cid].list.push(f);
      });
    });

    if ($('#statFigures')) $('#statFigures').textContent = figs.length;
    if ($('#statCities')) $('#statCities').textContent = Object.keys(cityCounts).length;
    $('#yearReadout').innerHTML = `${t.until}<em>${maxYear}</em>`;

    const selFig = selectedFigureId ? DATA.figures.find((f) => f.id === selectedFigureId) : null;
    const selRouteSet = new Set(selFig ? selFig.cities : []);

    let out = '<defs>';
    out += '<radialGradient id="gPoet"><stop offset="0%" style="stop-color:var(--map-dot-poet)" stop-opacity="0.85"/><stop offset="100%" style="stop-color:var(--map-dot-poet)" stop-opacity="0"/></radialGradient>';
    out += '<radialGradient id="gScholar"><stop offset="0%" style="stop-color:var(--map-dot-scholar)" stop-opacity="0.85"/><stop offset="100%" style="stop-color:var(--map-dot-scholar)" stop-opacity="0"/></radialGradient>';
    out += '</defs>';

    for (let lon = 0; lon <= 70; lon += 10) {
      const [x] = proj(lon, 20);
      out += `<line class="graticule" x1="${x.toFixed(1)}" y1="0" x2="${x.toFixed(1)}" y2="${GEO.h}"/>`;
    }
    for (let lat = 15; lat <= 45; lat += 10) {
      const [, y] = proj(0, lat);
      out += `<line class="graticule" x1="0" y1="${y.toFixed(1)}" x2="${GEO.w}" y2="${y.toFixed(1)}"/>`;
    }

    GEO.land.forEach((d) => { out += `<path class="land-poly" d="${d}"/>`; });
    GEO.rivers.forEach((d) => { out += `<path class="river-path" d="${d}"/>`; });
    t.seas.forEach((s) => { out += `<text class="sea-label" x="${s.x}" y="${s.y}" text-anchor="middle">${esc(s.t)}</text>`; });

    // Trail chain arcs when a lineage tour is active
    if (activeTrailId && !selFig) {
      const trCol = TRAIL_COLORS[activeTrailId] || 'var(--map-green)';
      for (let i = 0; i < figs.length - 1; i++) {
        const c1 = DATA.cities[figs[i].cities[figs[i].cities.length - 1] || figs[i].cities[0]];
        const c2 = DATA.cities[figs[i + 1].cities[0]];
        if (c1 && c2) {
          const [x1, y1] = proj(c1.lon, c1.lat);
          const [x2, y2] = proj(c2.lon, c2.lat);
          out += drawArc(x1, y1, x2, y2, 'is-scholar', trCol);
        }
      }
    }

    // Selected figure journey arcs
    if (selFig && selFig.cities.length > 1) {
      for (let i = 0; i < selFig.cities.length - 1; i++) {
        const c1 = DATA.cities[selFig.cities[i]], c2 = DATA.cities[selFig.cities[i + 1]];
        if (c1 && c2) {
          const [x1, y1] = proj(c1.lon, c1.lat);
          const [x2, y2] = proj(c2.lon, c2.lat);
          out += drawArc(x1, y1, x2, y2, selFig.type === 'scholar' ? 'is-scholar' : '');
        }
      }
    }

    // City nodes (dots first, labels in top layer so dots never cover labels)
    let labelOut = '<g class="city-labels-layer">';
    Object.entries(DATA.cities).forEach(([cid, c]) => {
      const info = cityCounts[cid];
      const count = info ? info.poets + info.scholars : 0;
      const [x, y] = proj(c.lon, c.lat);
      const isSelected = selectedCity === cid || selRouteSet.has(cid);
      const dim = count === 0 || (selFig && !selRouteSet.has(cid));
      const rCore = count === 0 ? 2.4 : Math.min(10, 3.6 + Math.sqrt(count) * 1.7);
      const rHalo = count === 0 ? 0 : rCore * 2.5;
      const isMostlyScholar = info && info.scholars >= info.poets;
      const color = isMostlyScholar ? 'var(--map-dot-scholar)' : 'var(--map-dot-poet)';
      const grad = isMostlyScholar ? 'url(#gScholar)' : 'url(#gPoet)';

      out += `<g class="city-node${dim ? ' is-dim' : ''}${isSelected ? ' is-selected' : ''}" data-city="${cid}" tabindex="0" role="button" aria-label="${esc(c[lang])} (${count})">`;
      if (rHalo > 0) out += `<circle class="city-halo" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rHalo.toFixed(1)}" fill="${grad}"/>`;
      if (info && info.poets > 0 && info.scholars > 0) {
        out += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(rCore + 2.1).toFixed(1)}" fill="none" style="stroke:${isMostlyScholar ? 'var(--map-dot-poet)' : 'var(--map-dot-scholar)'}" stroke-width="1.2" opacity="0.85"/>`;
      }
      out += `<circle class="city-core" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rCore.toFixed(1)}" style="fill:${count ? color : 'var(--map-dot-empty)'}"/>`;
      out += '</g>';

      const showDef = isSelected || count >= 2 || (count === 1 && (activeTrailId || filterEra || filterTag || query.trim()));
      if (count > 0 || isSelected) {
        labelOut += `<text class="city-label${dim ? ' is-dim' : ''}${isSelected ? ' is-sel-lbl' : ''}" data-city="${cid}" data-cx="${x.toFixed(1)}" data-cy="${y.toFixed(1)}" data-rc="${rCore.toFixed(1)}" data-cnt="${count}" data-sel="${isSelected ? '1' : '0'}" data-show="${showDef ? '1' : '0'}" x="${x.toFixed(1)}" y="${(y - rCore - 4).toFixed(1)}" text-anchor="middle">${esc(c[lang])}${count > 1 ? ' · ' + count : ''}</text>`;
      }
    });
    labelOut += '</g>';
    out += labelOut;

    svg.innerHTML = out;
    updateViewBox();

    svg.querySelectorAll('.city-node').forEach((g) => {
      const openCity = () => { selectedFigureId = null; selectedCity = g.dataset.city; renderAll(); };
      const lbl = svg.querySelector(`.city-label[data-city="${g.dataset.city}"]`);
      g.addEventListener('mouseenter', () => { if (lbl) lbl.classList.add('is-hover'); });
      g.addEventListener('mouseleave', () => { if (lbl) lbl.classList.remove('is-hover'); });
      g.addEventListener('focus', () => { if (lbl) lbl.classList.add('is-hover'); });
      g.addEventListener('blur', () => { if (lbl) lbl.classList.remove('is-hover'); });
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
      const active = filterEra === era.id;
      return `<button type="button" class="era-bar-btn${active ? ' is-active' : ''}" data-era="${era.id}">
        <span class="era-bar-name">${esc(era[lang])}</span>
        <span class="era-bar-track"><span class="era-seg-p" style="width:${(pCount / maxCount) * 100}%"></span><span class="era-seg-s" style="width:${(sCount / maxCount) * 100}%"></span></span>
        <span class="era-bar-meta">${era.from}–${era.to} · ${pCount + sCount}</span>
      </button>`;
    }).join('');

    el.querySelectorAll('[data-era]').forEach((b) => {
      b.onclick = () => {
        activeTrailId = null;
        filterEra = filterEra === b.dataset.era ? null : b.dataset.era;
        selectedFigureId = null; selectedCity = null;
        if (filterEra) {
          const eraObj = DATA.eras.find((e) => e.id === filterEra);
          if (eraObj && maxYear < eraObj.to) { maxYear = eraObj.to; yearSlider.value = maxYear; }
        }
        renderAll();
      };
    });
  }

  function refLinksHtml(f) {
    const t = UI[lang];
    const qTr = encodeURIComponent('site:islamansiklopedisi.org.tr ' + f.name.tr.replace(/\s*\([^)]*\)/g, ''));
    const qAr = encodeURIComponent(f.name.ar.replace(/\s*\([^)]*\)/g, ''));
    const qSh = encodeURIComponent('site:shamela.ws ' + f.name.ar.replace(/\s*\([^)]*\)/g, ''));
    return `<div class="route-chips">
      <a class="ext-ref-chip" href="https://www.google.com/search?q=${qTr}" target="_blank" rel="noopener noreferrer">${esc(t.tdv)}</a>
      <a class="ext-ref-chip" href="https://www.google.com/search?q=${qSh}" target="_blank" rel="noopener noreferrer">${esc(t.shamela)}</a>
      <a class="ext-ref-chip" href="https://ar.wikipedia.org/w/index.php?search=${qAr}" target="_blank" rel="noopener noreferrer">${esc(t.arWiki)}</a>
    </div>`;
  }

  function bindSheetDrag(labelTxt) {
    const bar = sidePanel.querySelector('.bs-drag-bar');
    if (!bar) return;
    const hint = bar.querySelector('.bs-bar-hint');
    const syncHint = () => {
      if (hint) hint.textContent = sidePanel.classList.contains('is-sheet-open') ? UI[lang].sheetDown : UI[lang].sheetUp;
    };
    syncHint();
    const setOpen = (on) => { sidePanel.classList.toggle('is-sheet-open', on); syncHint(); };
    bar.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); bar.click(); } };
    /* Panel parmağı izler; bırakınca hızına ve yerine göre açılır ya da kapanır */
    let s = null, moved = false;
    bar.onpointerdown = (e) => {
      moved = false;
      if (e.button) return;
      s = { id: e.pointerId, y: e.clientY, h: sidePanel.offsetHeight, ly: e.clientY, lt: e.timeStamp, v: 0 };
      bar.setPointerCapture(e.pointerId);
    };
    bar.onpointermove = (e) => {
      if (!s || e.pointerId !== s.id) return;
      if (!moved && Math.abs(e.clientY - s.y) < 6) return;
      moved = true;
      const dt = e.timeStamp - s.lt;
      if (dt > 0) { s.v = 0.6 * (e.clientY - s.ly) / dt + 0.4 * s.v; s.ly = e.clientY; s.lt = e.timeStamp; }
      sidePanel.style.transition = 'none';
      sidePanel.style.height = Math.max(64, Math.min(innerHeight * 0.66, s.h + s.y - e.clientY)) + 'px';
    };
    bar.onpointerup = bar.onpointercancel = (e) => {
      if (!s || e.pointerId !== s.id) return;
      const v = e.timeStamp - s.lt > 80 ? 0 : s.v, h = sidePanel.offsetHeight - v * 180;
      s = null;
      if (!moved) return;
      sidePanel.style.transition = '';
      sidePanel.offsetHeight; /* geçiş bırakılan yerden başlasın */
      sidePanel.style.height = '';
      setOpen(h > innerHeight * 0.32);
    };
    bar.onclick = () => {
      if (moved) { moved = false; return; }
      setOpen(!sidePanel.classList.contains('is-sheet-open'));
    };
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
        const papers = f.papers || [];

        sidePanel.innerHTML = `
          <div class="bs-drag-bar" role="button" tabindex="0" aria-label="${esc(t.sheetToggle)}">
            <span class="bs-grip"></span>
            <div class="bs-bar-row"><span>${esc(f.name[lang])}</span><span class="bs-bar-hint">${esc(t.sheetDown)}</span></div>
          </div>
          <div class="side-head">
            <span class="detail-badge ${f.type === 'scholar' ? 'is-scholar' : ''}">
              <i class="${f.type === 'scholar' ? 'dot-scholar' : 'dot-poet'}"></i> ${esc(typeLbl)} · ${esc(figDate(f))}
            </span>
            <button type="button" class="side-back" id="sideBackBtn">${esc(t.showAll)}</button>
          </div>
          <p class="detail-ar-name" lang="ar" dir="rtl">${esc(f.name.ar)}</p>
          ${lang !== 'ar' ? `<h2 class="detail-name">${esc(f.name[lang])}</h2>` : ''}
          <p class="detail-epithet">${esc(f.epithet[lang])}${eraObj ? ' · ' + esc(eraObj[lang]) : ''}</p>

          ${f.bio && lang === 'tr' ? `<div class="detail-block"><p class="detail-label">${esc(t.bioLabel)}</p><p class="detail-bio">${esc(f.bio)}</p></div>` : ''}

          <div class="detail-block">
            <p class="detail-label">${esc(t.routeLabel)}</p>
            <div class="route-chips">
              ${f.cities.map((cid, idx) => {
                const c = DATA.cities[cid];
                const arrow = idx < f.cities.length - 1 ? `<span style="color:var(--ink-muted)">${(lang === 'ar' || lang === 'fa') ? '←' : '→'}</span>` : '';
                return `<button type="button" class="route-chip" data-jump-city="${cid}">${esc(c ? c[lang] : cid)}</button>${arrow}`;
              }).join('')}
            </div>
          </div>

          <div class="detail-block">
            <p class="detail-label">${esc(t.worksLabel)}</p>
            <p style="margin:0;color:var(--ink-soft);font-size:0.9rem">${esc(f.works[lang])}</p>
          </div>

          <div class="detail-block">
            <p class="detail-label">${esc(quoteHeading)}</p>
            <div class="quote-box">
              <p class="quote-ar" lang="ar" dir="rtl">${esc(f.quote.ar)}</p>
              ${quoteTrans}
            </div>
          </div>

          ${papers.length ? `<div class="detail-block">
            <p class="detail-label">${esc(t.papersLabel)} (${papers.length})</p>
            <div class="paper-list">
              ${papers.map((p) => {
                const m = p.t.match(/·\s*(Tez|Makale|Kitap)\s*$/);
                const k = m ? m[1] : 'Makale';
                const clean = p.t.replace(/\s*·\s*(Tez|Makale|Kitap)\s*$/, '').trim();
                return `<a class="paper-link" href="${esc(p.u)}" target="_blank" rel="noopener noreferrer"><span>${esc(clean)}</span><span class="paper-kind">${esc(k)} ↗</span></a>`;
              }).join('')}
            </div>
          </div>` : ''}

          <div class="detail-block">
            <p class="detail-label">${esc(t.refsLabel)}</p>
            ${refLinksHtml(f)}
          </div>

          ${linkObjs.length ? `<div class="detail-block">
            <p class="detail-label">${esc(t.linksLabel)}</p>
            <div class="route-chips">
              ${linkObjs.map((lf) => `<button type="button" class="route-chip" data-jump-fig="${lf.id}">${esc(lf.name[lang])}</button>`).join('')}
            </div>
          </div>` : ''}
        `;

        $('#sideBackBtn').onclick = () => { selectedFigureId = null; if (!activeTrailId) vb = { ...BASE }; renderAll(); };
        sidePanel.querySelectorAll('[data-jump-city]').forEach((b) => {
          b.onclick = () => { selectedFigureId = null; selectedCity = b.dataset.jumpCity; renderAll(); };
        });
        sidePanel.querySelectorAll('[data-jump-fig]').forEach((b) => { b.onclick = () => selectFigure(b.dataset.jumpFig); });
        sidePanel.classList.add('is-sheet-open');
        bindSheetDrag(f.name[lang]);
        return;
      }
    }

    const list = selectedCity ? figs.filter((f) => f.cities.includes(selectedCity)) : figs;
    const cityObj = selectedCity ? DATA.cities[selectedCity] : null;
    const heading = cityObj
      ? (lang === 'ar' ? `${t.cityFigures} ${cityObj.ar}` : lang === 'tr' ? `${cityObj.tr} ${t.cityFigures}` : `${cityObj[lang] || cityObj.en || cityObj.tr} — ${t.cityFigures}`)
      : `${t.listTitle} (${list.length})`;

    sidePanel.innerHTML = `
      <div class="bs-drag-bar" role="button" tabindex="0" aria-label="${esc(t.sheetToggle)}">
        <span class="bs-grip"></span>
        <div class="bs-bar-row"><span>${esc(heading)}</span><span class="bs-bar-hint">${esc(t.sheetUp)}</span></div>
      </div>
      <div class="side-head">
        <h2 class="side-title">${esc(heading)}</h2>
        ${selectedCity ? `<button type="button" class="side-back" id="sideBackBtn">${esc(t.showAll)}</button>` : ''}
      </div>
      ${list.length ? `<div class="fig-list">${list.map((f, idx) => `
        <button type="button" class="fig-item" data-open-fig="${f.id}">
          <div>
            <div class="fig-item-name">
              <span class="${f.type === 'scholar' ? 'dot-scholar' : 'dot-poet'}"></span>
              ${activeTrailId ? `<span style="color:var(--gold);font-size:0.78rem">${idx + 1}.</span>` : ''}
              ${esc(f.name[lang])}
            </div>
            <div class="fig-item-sub">${esc(figDate(f))} · ${f.cities.map((cid) => DATA.cities[cid][lang]).join(' · ')}${(f.papers || []).length ? ` · ${f.papers.length} ${UI[lang].srcUnit}` : ''}</div>
          </div>
          ${lang !== 'ar' ? `<span class="fig-item-ar" lang="ar" dir="rtl">${esc(f.name.ar)}</span>` : ''}
        </button>
      `).join('')}</div>` : `<p style="color:var(--ink-muted);font-size:0.9rem">${esc(t.noMatch)}</p>`}
    `;

    const back = $('#sideBackBtn');
    if (back) back.onclick = () => { selectedCity = null; vb = { ...BASE }; renderAll(); };
    sidePanel.querySelectorAll('[data-open-fig]').forEach((b) => { b.onclick = () => selectFigure(b.dataset.openFig); });
    if (selectedCity) sidePanel.classList.add('is-sheet-open');
    bindSheetDrag(heading);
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
    if (activeMode !== 'map') switchMode('map');
    else renderAll();
  }

  /* ===================== HANGİ ESER KİMİN? OYUNU ===================== */
  const QUIZ_POOL = DATA.figures.map((f) => {
    const rawW = (f.worksList && f.worksList[0]) ? f.worksList[0] : (f.works.tr.split(/[·;]/)[0] || '').trim();
    const cleanW = rawW.replace(/\s*\([^)]*\)\s*/g, ' ').trim();
    return { fig: f, work: cleanW };
  }).filter((x) => x.work && x.work.length >= 4 && !/^Dîvân$/i.test(x.work));

  let quizState = null;

  function buildQuiz(mode) {
    const ymd = todayYmd();
    const rnd = mode === 'daily' ? mulberry32(hashSeed('aibic-works-quiz-' + ymd)) : Math.random;
    const pool = [...QUIZ_POOL];
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    const questions = pool.slice(0, 10).map((item) => {
      const sameType = QUIZ_POOL.filter((x) => x.fig.id !== item.fig.id && x.fig.type === item.fig.type);
      const others = (sameType.length >= 3 ? sameType : QUIZ_POOL.filter((x) => x.fig.id !== item.fig.id)).slice();
      for (let i = others.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [others[i], others[j]] = [others[j], others[i]];
      }
      const opts = [item.fig, ...others.slice(0, 3).map((x) => x.fig)];
      for (let i = opts.length - 1; i > 0; i--) {
        const j = Math.floor(rnd() * (i + 1));
        [opts[i], opts[j]] = [opts[j], opts[i]];
      }
      return { work: item.work, ans: item.fig, opts, picked: null };
    });
    quizState = { mode, ymd, idx: 0, questions, res: [], t0: Date.now(), sec: 0, done: false };
    renderQuiz();
  }

  function renderQuiz() {
    const host = $('#viewQuiz');
    const t = UI[lang];
    if (!quizState) buildQuiz('daily');
    const qsObj = quizState;

    const headerBar = `<div class="ctrl-row" style="justify-content:space-between;margin-bottom:14px">
      <div class="ctrl-row">
        <button type="button" class="m-pill" id="qModeDaily" aria-pressed="${qsObj.mode === 'daily'}">${esc(t.quizDaily)}</button>
        <button type="button" class="m-pill" id="qModeFree" aria-pressed="${qsObj.mode === 'free'}">${esc(t.quizFree)}</button>
      </div>
      <span class="detail-badge">${qsObj.done ? '10 / 10' : `${qsObj.idx + 1} / ${qsObj.questions.length}`}</span>
    </div>`;

    if (qsObj.done) {
      const okN = qsObj.res.filter(Boolean).length;
      const squares = qsObj.res.map((ok) => ok ? '🟩' : '🟥').join('');
      const shareTxt = `tumerkancimen.com/harita · Hangi Eser Kimin? (${qsObj.ymd})\n${squares}  ${okN}/${qsObj.questions.length} · ${qsObj.sec} sn\nhttps://tumerkancimen.com/harita/?tab=quiz`;
      host.innerHTML = `${headerBar}<div class="quiz-card" id="hQuizDone" style="text-align:center">
        <p class="eyebrow" style="justify-content:center">${esc(qsObj.mode === 'daily' ? t.quizDaily : t.quizFree)}</p>
        <h2 class="quiz-work-title">${esc(t.quizDoneTitle)} ${okN} / ${qsObj.questions.length}</h2>
        <div style="font-size:1.35rem;letter-spacing:3px;margin:12px 0">${squares}</div>
        <p style="color:var(--ink-muted);margin:0 0 18px">${window.AIBIC_UI ? AIBIC_UI.icon('clock', 14) : ''} ${qsObj.sec} sn</p>
        <div class="ctrl-row" style="justify-content:center;gap:10px">
          <button type="button" class="play-btn" id="qShareBtn">${esc(t.quizShare)}</button>
          <button type="button" class="m-pill" id="qRestartBtn">${esc(t.quizAgain)}</button>
        </div>
        <p id="qShareMsg" style="color:var(--scholar);font-size:0.84rem;margin:10px 0 0"></p>
      </div>`;
      if (okN >= 6) {
        const box = $('#hQuizDone');
        if (box) {
          const layer = document.createElement('div');
          layer.className = 'aibic-confetti';
          const colors = ['#e2be6c', '#72d9a8', '#f3d992', '#0f5c43', '#d97706', '#ffffff'];
          for (let ci = 0; ci < 36; ci++) {
            const p = document.createElement('i');
            p.style.left = (Math.random() * 96 + 2) + '%';
            p.style.background = colors[ci % colors.length];
            p.style.animationDelay = (Math.random() * 0.45) + 's';
            layer.appendChild(p);
          }
          box.appendChild(layer);
          setTimeout(() => { if (layer.parentNode) layer.remove(); }, 2200);
        }
      }
      $('#qShareBtn').onclick = async () => {
        try { await navigator.clipboard.writeText(shareTxt); $('#qShareMsg').textContent = t.quizCopied; } catch (_) {}
      };
      $('#qRestartBtn').onclick = () => buildQuiz('free');
    } else {
      const q = qsObj.questions[qsObj.idx];
      const answered = q.picked !== null;
      const isRight = answered && q.picked === q.ans.id;
      const qPct = Math.round(((qsObj.idx + (answered ? 1 : 0)) / qsObj.questions.length) * 100);
      host.innerHTML = `${headerBar}<div class="quiz-card">
        <div class="quiz-prog"><i style="width:${qPct}%"></i></div>
        <p class="detail-label" style="margin-bottom:4px">${esc(t.quizPrompt)}</p>
        <h2 class="quiz-work-title">«${esc(q.work)}»</h2>
        <div class="quiz-opts">
          ${q.opts.map((o, oi) => {
            let cls = '';
            if (answered) {
              if (o.id === q.ans.id) cls = ' is-right';
              else if (o.id === q.picked) cls = ' is-wrong';
            }
            return `<button type="button" class="quiz-opt${cls}" data-qopt="${o.id}" style="animation-delay:${oi * 45}ms" ${answered ? 'disabled' : ''}>
              <span>${esc(o.name[lang])}</span>
              ${lang !== 'ar' ? `<span class="quiz-opt-ar" lang="ar" dir="rtl">${esc(o.name.ar)}</span>` : ''}
            </button>`;
          }).join('')}
        </div>
        ${answered ? `<div class="quiz-explain">
          <b style="color:${isRight ? 'var(--ok)' : 'var(--bad)'}">${esc(isRight ? t.quizRight : t.quizWrong)} ${esc(q.ans.name[lang])}</b>
          <p style="margin:6px 0 10px">${esc(q.ans.epithet[lang])} · ${esc(figDate(q.ans))}</p>
          <div class="ctrl-row" style="justify-content:space-between">
            <button type="button" class="side-back" id="qSeeOnMap">${esc(t.quizSeeMap)}</button>
            <button type="button" class="play-btn" id="qNextBtn">${esc(qsObj.idx < qsObj.questions.length - 1 ? t.quizNext : t.quizFinish)}</button>
          </div>
        </div>` : ''}
      </div>`;

      host.querySelectorAll('[data-qopt]').forEach((b) => {
        b.onclick = () => {
          if (q.picked !== null) return;
          q.picked = b.dataset.qopt;
          qsObj.res[qsObj.idx] = (q.picked === q.ans.id);
          renderQuiz();
        };
      });
      const see = $('#qSeeOnMap');
      if (see) see.onclick = () => selectFigure(q.ans.id);
      const nx = $('#qNextBtn');
      if (nx) nx.onclick = () => {
        if (qsObj.idx < qsObj.questions.length - 1) { qsObj.idx++; renderQuiz(); }
        else { qsObj.done = true; qsObj.sec = Math.max(1, Math.round((Date.now() - qsObj.t0) / 1000)); renderQuiz(); }
      };
    }

    $('#qModeDaily').onclick = () => buildQuiz('daily');
    $('#qModeFree').onclick = () => buildQuiz('free');
  }

  /* ===================== BELÂGAT LİTERATÜR DİZİNİ ===================== */
  function renderLit() {
    const host = $('#viewLit');
    const t = UI[lang];
    const q = litQuery.trim().toLowerCase();
    const list = ALL_PAPERS.filter((p) => {
      if (litKind !== 'all' && p.kind !== litKind) return false;
      if (litScholar !== 'all' && p.figId !== litScholar) return false;
      if (q) {
        const hay = `${p.title} ${p.fig.name.tr} ${p.fig.name.ar} ${p.fig.name.en}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const scholarsWithPapers = DATA.figures.filter((f) => (f.papers || []).length > 0);
    const counts = {
      all: ALL_PAPERS.length,
      Tez: ALL_PAPERS.filter((p) => p.kind === 'Tez').length,
      Makale: ALL_PAPERS.filter((p) => p.kind === 'Makale').length,
      Kitap: ALL_PAPERS.filter((p) => p.kind === 'Kitap').length
    };

    host.innerHTML = `
      <div class="map-controls">
        <div class="ctrl-row">
          <button type="button" class="m-pill" data-lkind="all" aria-pressed="${litKind === 'all'}">${esc(t.litAll)} (${counts.all})</button>
          <button type="button" class="m-pill" data-lkind="Tez" aria-pressed="${litKind === 'Tez'}">${esc(t.litTez)} (${counts.Tez})</button>
          <button type="button" class="m-pill" data-lkind="Makale" aria-pressed="${litKind === 'Makale'}">${esc(t.litMakale)} (${counts.Makale})</button>
          <button type="button" class="m-pill" data-lkind="Kitap" aria-pressed="${litKind === 'Kitap'}">${esc(t.litKitap)} (${counts.Kitap})</button>
        </div>
        <div class="ctrl-row">
          <select id="litScholarSel" class="map-search" style="min-width:190px">
            <option value="all">${esc(t.all)} (${scholarsWithPapers.length})</option>
            ${scholarsWithPapers.map((f) => `<option value="${f.id}" ${litScholar === f.id ? 'selected' : ''}>${esc(f.name[lang])} (${f.papers.length})</option>`).join('')}
          </select>
          <input type="search" id="litSearch" class="map-search" value="${esc(litQuery)}" placeholder="${esc(t.litSearchPh)}">
        </div>
      </div>
      ${list.length ? `<div class="lit-grid">${list.map((p) => `
        <article class="lit-card">
          <a class="lit-title" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(p.title)}</a>
          <div class="lit-meta">
            <button type="button" class="route-chip" data-lit-fig="${p.figId}">${esc(p.fig.name[lang])}</button>
            <span class="ctrl-row" style="gap:8px">
              <span class="paper-kind">${esc(p.kind)}</span>
              <a style="color:var(--gold-bright)" href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${esc(t.litOpen)}</a>
            </span>
          </div>
        </article>
      `).join('')}</div>` : `<p style="color:var(--ink-muted);margin-top:24px">${esc(t.litEmpty)}</p>`}
    `;

    host.querySelectorAll('[data-lkind]').forEach((b) => { b.onclick = () => { litKind = b.dataset.lkind; renderLit(); }; });
    $('#litScholarSel').onchange = (e) => { litScholar = e.target.value; renderLit(); };
    const ls = $('#litSearch');
    ls.oninput = (e) => {
      litQuery = e.target.value;
      const pos = ls.selectionStart;
      renderLit();
      const again = $('#litSearch');
      if (again) { again.focus(); again.setSelectionRange(pos, pos); }
    };
    host.querySelectorAll('[data-lit-fig]').forEach((b) => { b.onclick = () => selectFigure(b.dataset.litFig); });
  }

  function switchMode(mode) {
    activeMode = mode;
    document.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-selected', b.dataset.mode === mode ? 'true' : 'false'));
    $('#viewMap').hidden = mode !== 'map';
    $('#viewQuiz').hidden = mode !== 'quiz';
    $('#viewLit').hidden = mode !== 'lit';
    if (mode === 'map') renderAll();
    else if (mode === 'quiz') { applyLangChrome(); renderQuiz(); }
    else if (mode === 'lit') { applyLangChrome(); renderLit(); }
  }

  function renderAll() {
    applyLangChrome();
    renderFilterBars();
    renderMap();
    renderEraChart();
    renderSidePanel();
  }

  async function activateLang(newLang) {
    const ok = await ensureLangLoaded(newLang);
    lang = ok ? newLang : 'tr';
    switchMode(activeMode);
  }

  // Bindings
  document.querySelectorAll('[data-mode]').forEach((b) => b.addEventListener('click', () => switchMode(b.dataset.mode)));
  if (I18N && $('#langSlot')) {
    I18N.mountPicker($('#langSlot'));
    I18N.onChange(activateLang);
  }
  document.querySelectorAll('[data-type]').forEach((b) => {
    b.addEventListener('click', () => {
      activeTrailId = null;
      filterType = b.dataset.type;
      document.querySelectorAll('[data-type]').forEach((x) => x.setAttribute('aria-pressed', x === b ? 'true' : 'false'));
      selectedFigureId = null;
      renderAll();
    });
  });
  $('#searchInput').addEventListener('input', (e) => {
    activeTrailId = null;
    query = e.target.value;
    selectedFigureId = null; selectedCity = null;
    renderAll();
  });
  yearSlider.addEventListener('input', () => {
    activeTrailId = null;
    maxYear = Number(yearSlider.value);
    filterEra = null;
    renderAll();
  });
  $('#eraAllBtn').addEventListener('click', () => {
    stopPlay();
    activeTrailId = null; filterEra = null; filterTag = null; filterType = 'all';
    document.querySelectorAll('[data-type]').forEach((x) => x.setAttribute('aria-pressed', x.dataset.type === 'all' ? 'true' : 'false'));
    maxYear = 2025; yearSlider.value = 2025;
    selectedFigureId = null; selectedCity = null; vb = { ...BASE };
    renderAll();
  });

  function stopPlay() {
    if (playTimer) { clearInterval(playTimer); playTimer = null; }
    $('#playLbl').textContent = UI[lang].play;
  }
  $('#playBtn').addEventListener('click', () => {
    if (playTimer) { stopPlay(); return; }
    activeTrailId = null; filterEra = null; selectedFigureId = null;
    if (maxYear >= 2020) maxYear = 540;
    $('#playLbl').textContent = UI[lang].pause;
    playTimer = setInterval(() => {
      maxYear = Math.min(2025, maxYear + 35);
      yearSlider.value = maxYear;
      renderAll();
      if (maxYear >= 2025) stopPlay();
    }, 240);
  });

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
  $('#zoomReset').onclick = () => { vb = { ...BASE }; selectedFigureId = null; selectedCity = null; activeTrailId = null; renderAll(); };

  const vp = $('#mapViewport');
  /* Sürükleme parmağı bire bir izler, bırakınca hızıyla süzülür; iki parmakla yakınlaşır. Şehrin yakınına dokunmak da yeter. */
  const parmak = new Map();
  let drag = null, glide = 0;
  const olcek = () => { const m = $('#mapSvg').getScreenCTM(); return m && m.a ? 1 / m.a : vb.w / vp.clientWidth; };
  const kaydir = (x, y) => {
    vb.x = Math.max(0, Math.min(GEO.w - vb.w, x));
    vb.y = Math.max(0, Math.min(GEO.h - vb.h, y));
    updateViewBox();
  };
  const orta = () => { const [a, b] = [...parmak.values()]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) || 1 }; };
  const basla = (p, moved) => { drag = { x: p.x, y: p.y, vx: vb.x, vy: vb.y, k: olcek(), moved, lx: p.x, ly: p.y, lt: performance.now(), sx: 0, sy: 0 }; };
  vp.addEventListener('pointerdown', (e) => {
    if (e.button || e.target.closest('button,a') || parmak.size > 1) return;
    cancelAnimationFrame(glide);
    parmak.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (parmak.size === 2) {
      const o = orta(), m = $('#mapSvg').getScreenCTM().inverse();
      drag = { pinch: true, d: o.d, w: vb.w, gx: m.a * o.x + m.e, gy: m.d * o.y + m.f, moved: true };
      parmak.forEach((_, id) => { try { vp.setPointerCapture(id); } catch (err) { /* parmak kalkmış */ } });
    } else basla({ x: e.clientX, y: e.clientY }, false);
  });
  vp.addEventListener('pointermove', (e) => {
    if (!parmak.has(e.pointerId) || !drag) return;
    parmak.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (drag.pinch) {
      const o = orta();
      vb.w = Math.max(220, Math.min(GEO.w, drag.w * drag.d / o.d));
      vb.h = vb.w * (GEO.h / GEO.w);
      updateViewBox();
      const m = $('#mapSvg').getScreenCTM().inverse(); /* tutulan nokta parmakların altında kalsın */
      kaydir(vb.x + drag.gx - (m.a * o.x + m.e), vb.y + drag.gy - (m.d * o.y + m.f));
      return;
    }
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < 8) return;
      drag.moved = true;
      drag.x = e.clientX; drag.y = e.clientY; drag.lx = e.clientX; drag.ly = e.clientY; drag.lt = performance.now();
      vp.setPointerCapture(e.pointerId);
      vp.classList.add('is-panning');
      return;
    }
    const n = performance.now(), dt = n - drag.lt;
    if (dt > 0) {
      drag.sx = 0.6 * (e.clientX - drag.lx) / dt + 0.4 * drag.sx; drag.sy = 0.6 * (e.clientY - drag.ly) / dt + 0.4 * drag.sy;
      drag.lx = e.clientX; drag.ly = e.clientY; drag.lt = n;
    }
    kaydir(drag.vx - dx * drag.k, drag.vy - dy * drag.k);
  });
  const birak = (e) => {
    if (!parmak.delete(e.pointerId) || !drag) return;
    if (parmak.size === 1) { basla([...parmak.values()][0], true); return; }
    const d = drag; drag = null;
    vp.classList.remove('is-panning');
    if (e.type === 'pointercancel') return;
    if (!d.moved) {
      if (e.target.closest('.city-node')) return;
      let yakin = null, en = 24;
      vp.querySelectorAll('.city-node').forEach((g) => {
        const r = g.getBoundingClientRect(), u = Math.hypot(r.x + r.width / 2 - e.clientX, r.y + r.height / 2 - e.clientY);
        if (u < en) { en = u; yakin = g; }
      });
      if (yakin) yakin.dispatchEvent(new MouseEvent('click', { bubbles: true }));
      return;
    }
    if (d.pinch || performance.now() - d.lt > 80 || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let { sx, sy } = d, t0 = performance.now();
    const adim = (n) => {
      const dt = Math.min(n - t0, 40); t0 = n;
      if (dt > 0) { kaydir(vb.x - sx * dt * d.k, vb.y - sy * dt * d.k); const f = Math.pow(0.996, dt); sx *= f; sy *= f; }
      if (Math.hypot(sx, sy) > 0.02) glide = requestAnimationFrame(adim);
    };
    glide = requestAnimationFrame(adim);
  };
  vp.addEventListener('pointerup', birak);
  vp.addEventListener('pointercancel', birak);
  vp.addEventListener('wheel', (e) => {
    if (!e.ctrlKey && !e.metaKey) return;
    e.preventDefault();
    zoom(e.deltaY > 0 ? 1.18 : 0.85);
  }, { passive: false });

  activateLang(lang);
})();
