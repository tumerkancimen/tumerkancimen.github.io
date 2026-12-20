/* Tümerkan Çimen Ana Site & Alt Sayfalar — 17 Dilli Çeviri Motoru (site-i18n.js) */
(function (global) {
  'use strict';

  var CORE = global.AIBIC_I18N;
  if (!CORE) return;

  // Resolve assets/ base URL from this script's src so it works from /, /en/, /ar/, /aibic/, /yazilar/, /araclar/kitap-ceviri/
  var scriptSrc = (document.currentScript && document.currentScript.src) || '';
  var assetsBase = scriptSrc ? scriptSrc.replace(/site-i18n\.js(?:\?.*)?$/, '') : 'assets/';
  var i18nBase = assetsBase + 'i18n';
  var loadDict = CORE.createLoader(i18nBase, '20261232');

  var staticLang = document.documentElement.getAttribute('data-static-lang') || '';
  var pageId = document.documentElement.getAttribute('data-i18n-page') || detectPageId();

  function detectPageId() {
    var p = (global.location.pathname || '/').replace(/\/index\.html$/, '/');
    if (p.indexOf('/yazilar/') !== -1) return 'yazilar';
    if (p.indexOf('/araclar/kitap-ceviri') !== -1) return 'kitap';
    if (p.indexOf('/aibic') !== -1) return 'aibic';
    if (p.indexOf('/araclar.html') !== -1) return 'araclar';
    if (p.indexOf('/cv.html') !== -1) return 'cv';
    if (p.indexOf('/yenilikler.html') !== -1) return 'yenilikler';
    if (p.indexOf('/404.html') !== -1) return '404';
    return 'index';
  }

  function norm(s) {
    return String(s || '').replace(/\s+/g, ' ').trim();
  }

  // Track modified nodes so switching back to 'tr' restores exact original DOM
  var origHtmlMap = new Map();
  var origTextMap = new Map();
  var origAttrMap = new Map();
  var origTimeMap = new Map();
  var origTitle = null;
  var origDesc = null;

  function captureMeta() {
    if (origTitle === null) origTitle = document.title || '';
    if (origDesc === null) {
      var m = document.querySelector('meta[name="description"]');
      origDesc = m ? (m.getAttribute('content') || '') : '';
    }
  }

  function restoreAll() {
    if (origTitle !== null) document.title = origTitle;
    var md = document.querySelector('meta[name="description"]');
    if (md && origDesc !== null) md.setAttribute('content', origDesc);

    origHtmlMap.forEach(function (val, el) { el.innerHTML = val; });
    origTextMap.forEach(function (val, node) { node.nodeValue = val; });
    origAttrMap.forEach(function (attrs, el) {
      for (var k in attrs) {
        if (Object.prototype.hasOwnProperty.call(attrs, k)) el.setAttribute(k, attrs[k]);
      }
    });
    origTimeMap.forEach(function (val, el) { el.textContent = val; });
  }

  function isSkippedEl(el) {
    if (!el || el.nodeType !== 1) return true;
    var tag = el.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT' || tag === 'SVG' || tag === 'CODE' || tag === 'PRE') return true;
    if (el.closest && el.closest('.aibic-lp, .aibic-lp-grid')) return true;
    if (pageId === 'yazilar' && el.closest && el.closest('article.prose-body, .prose-body, .paper-body')) return true;
    return false;
  }

  function formatLocalizedDate(iso, lang, withYear) {
    try {
      var parts = iso.split('-').map(Number);
      if (parts.length !== 3) return null;
      var d = new Date(Date.UTC(parts[0], parts[1] - 1, parts[2], 12, 0, 0));
      var opts = withYear
        ? { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }
        : { day: 'numeric', month: 'long', timeZone: 'UTC' };
      return new Intl.DateTimeFormat(lang, opts).format(d);
    } catch (_) {
      return null;
    }
  }

  function applyDict(dict, lang) {
    captureMeta();
    restoreAll();
    if (!dict || lang === 'tr') return;

    // 1. Title & meta description
    var pg = dict.pages && dict.pages[pageId];
    if (pg) {
      if (pg.title) document.title = pg.title;
      var md = document.querySelector('meta[name="description"]');
      if (md && pg.desc) md.setAttribute('content', pg.desc);
    }

    // 2. Rich HTML elements (preserving <em>, <br>, <strong>, <code>, <a>)
    var hMap = dict.h || {};
    var richApplied = new WeakSet();
    if (Object.keys(hMap).length) {
      var candidates = document.querySelectorAll('h1,h2,h3,h4,p,li,a,span,div');
      for (var i = 0; i < candidates.length; i++) {
        var el = candidates[i];
        if (isSkippedEl(el)) continue;
        if (el.children.length === 0) continue;
        // Skip large container divs
        if ((el.tagName === 'DIV' || el.tagName === 'SPAN') && el.querySelector('h1,h2,h3,p,ul,ol,section,article,div')) continue;
        var key = norm(el.innerHTML);
        if (Object.prototype.hasOwnProperty.call(hMap, key)) {
          if (!origHtmlMap.has(el)) origHtmlMap.set(el, el.innerHTML);
          el.innerHTML = hMap[key];
          richApplied.add(el);
        }
      }
    }

    // 3. Leaf text nodes
    var tMap = dict.t || {};
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null);
    var node;
    var textNodes = [];
    while ((node = walker.nextNode())) textNodes.push(node);

    for (var j = 0; j < textNodes.length; j++) {
      node = textNodes[j];
      var parent = node.parentElement;
      if (!parent || isSkippedEl(parent)) continue;
      // Skip if inside an element already replaced via rich HTML
      var cur = parent;
      var insideRich = false;
      while (cur && cur !== document.body) {
        if (richApplied.has(cur)) { insideRich = true; break; }
        cur = cur.parentElement;
      }
      if (insideRich) continue;

      var raw = node.nodeValue;
      var k = norm(raw);
      if (!k) continue;
      if (Object.prototype.hasOwnProperty.call(tMap, k)) {
        if (!origTextMap.has(node)) origTextMap.set(node, raw);
        var lead = (raw.match(/^\s*/) || [''])[0];
        var trail = (raw.match(/\s*$/) || [''])[0];
        node.nodeValue = lead + tMap[k] + trail;
      }
    }

    // 4. Attributes (placeholder, aria-label, title, data-copied)
    var attrNames = ['placeholder', 'aria-label', 'title', 'data-copied'];
    var allEls = document.querySelectorAll('[placeholder],[aria-label],[title],[data-copied]');
    for (var a = 0; a < allEls.length; a++) {
      var ael = allEls[a];
      if (isSkippedEl(ael)) continue;
      for (var n = 0; n < attrNames.length; n++) {
        var an = attrNames[n];
        if (!ael.hasAttribute(an)) continue;
        var av = norm(ael.getAttribute(an));
        if (Object.prototype.hasOwnProperty.call(tMap, av)) {
          if (!origAttrMap.has(ael)) origAttrMap.set(ael, {});
          var rec = origAttrMap.get(ael);
          if (!(an in rec)) rec[an] = ael.getAttribute(an);
          ael.setAttribute(an, tMap[av]);
        }
      }
    }

    // 5. Localized <time datetime="YYYY-MM-DD">
    var times = document.querySelectorAll('time[datetime]');
    for (var ti = 0; ti < times.length; ti++) {
      var tel = times[ti];
      if (isSkippedEl(tel)) continue;
      var iso = tel.getAttribute('datetime') || '';
      if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) continue;
      var withYear = /\d{4}/.test(tel.textContent || '');
      var fmt = formatLocalizedDate(iso, lang, withYear);
      if (fmt) {
        if (!origTimeMap.has(tel)) origTimeMap.set(tel, tel.textContent);
        tel.textContent = fmt;
      }
    }
  }

  function handleStaticPageSelect(targetLang) {
    CORE.setLang(targetLang, { persist: true, updateUrl: false });
    var file = (global.location.pathname.split('/').pop() || 'index.html');
    if (file === '' || file === 'en' || file === 'ar') file = 'index.html';
    if (targetLang === staticLang) return;
    if (targetLang === 'en' || targetLang === 'ar') {
      if (file === 'index.html' || file === 'araclar.html' || file === 'yenilikler.html') {
        global.location.href = '../' + targetLang + '/' + (file === 'index.html' ? '' : file);
        return;
      }
    }
    global.location.href = '../' + (file === 'index.html' ? '' : file) + '?lang=' + targetLang;
  }

  function mountPickers() {
    var onSelect = staticLang ? handleStaticPageSelect : null;
    var defaultLang = staticLang || 'tr';

    // Desktop nav .lang-switch (index.html, yenilikler.html, en/*, ar/*)
    var switches = document.querySelectorAll('.lang-switch');
    for (var i = 0; i < switches.length; i++) {
      switches[i].style.borderInlineStart = 'none';
      switches[i].style.paddingInlineStart = '4px';
      CORE.mountPicker(switches[i], { defaultLang: defaultLang, onSelect: onSelect });
    }

    // Mobile header picker right next to hamburger button (.nav-toggle) so languages are ALWAYS 1-tap visible on phones
    var navShell = document.querySelector('.nav-shell');
    var navToggle = navShell && navShell.querySelector('.nav-toggle');
    if (navShell && navToggle && !navShell.querySelector('.nav-mobile-right')) {
      var mobRight = document.createElement('div');
      mobRight.className = 'nav-mobile-right';
      var mobSlot = document.createElement('span');
      mobRight.appendChild(mobSlot);
      navShell.insertBefore(mobRight, navToggle);
      mobRight.appendChild(navToggle);
      CORE.mountPicker(mobSlot, { defaultLang: defaultLang, onSelect: onSelect });
    }

    // Mobile drawer .drawer-langs
    var drawers = document.querySelectorAll('.drawer-langs');
    for (var d = 0; d < drawers.length; d++) {
      CORE.mountPicker(drawers[d], { mode: 'grid', defaultLang: defaultLang, onSelect: onSelect });
    }

    // Subpages without .lang-switch (araclar.html, cv.html, 404.html, aibic, kitap-ceviri, yazilar)
    if (!switches.length) {
      var topbar = document.querySelector('.subpage-topbar');
      if (topbar) {
        var rightWrap = document.createElement('div');
        rightWrap.className = 'subpage-topbar-right';
        rightWrap.style.cssText = 'display:inline-flex;align-items:center;gap:10px;flex-wrap:wrap;justify-content:flex-end';
        var chip = topbar.querySelector('.subpage-meta-chip');
        if (chip) {
          topbar.appendChild(rightWrap);
          rightWrap.appendChild(chip);
        } else {
          topbar.appendChild(rightWrap);
        }
        var slot = document.createElement('span');
        rightWrap.appendChild(slot);
        CORE.mountPicker(slot, { defaultLang: defaultLang, onSelect: onSelect });
      }
    }
  }

  function activateLang(lang) {
    if (staticLang) return; // Static /en/ or /ar/ pages redirect on change
    if (lang === 'tr') {
      applyDict(null, 'tr');
      return;
    }
    loadDict(lang).then(function (dict) {
      if (CORE.getLang() !== lang) return;
      if (dict) applyDict(dict, lang);
    });
  }

  function init() {
    if (staticLang) {
      // Respect static /en/ or /ar/ URL unless explicit ?lang= requests another
      var urlLang = null;
      try {
        var p = new URLSearchParams(global.location.search).get('lang');
        if (p && CORE.isValid(p.toLowerCase().slice(0, 2))) urlLang = p.toLowerCase().slice(0, 2);
      } catch (_) {}
      if (urlLang && urlLang !== staticLang) {
        handleStaticPageSelect(urlLang);
        return;
      }
      CORE.setLang(staticLang, { persist: false, updateUrl: false });
      mountPickers();
      return;
    }

    var lang = CORE.getLang('tr');
    CORE.applyHtmlAttrs(lang);
    mountPickers();
    CORE.onChange(activateLang);
    if (lang !== 'tr') activateLang(lang);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})(window);
