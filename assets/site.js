/* Tümerkan Çimen — Lightweight Progressive Enhancements */
document.addEventListener('DOMContentLoaded', function () {
  // 1. Floating Nav Scroll State & Mobile Drawer
  var nav = document.querySelector('.site-nav');
  if (nav) {
    var onScrollNav = function () {
      nav.classList.toggle('is-scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScrollNav, { passive: true });
    onScrollNav();
  }

  var toggle = document.querySelector('[data-nav-toggle]');
  var drawer = document.querySelector('[data-nav-drawer]');
  if (toggle && drawer) {
    var setOpen = function (open) {
      drawer.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.addEventListener('click', function () {
      setOpen(!drawer.classList.contains('is-open'));
    });
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setOpen(false);
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setOpen(false);
    });
  }

  // 2. Scroll Reveal (graceful & accessible)
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -32px 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  // 3. Recommended Tools Filter
  var filterBtns = document.querySelectorAll('[data-filter]');
  if (filterBtns.length && document.querySelector('[data-tool-cat]')) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        // Kartlar sonradan da eklenebilir (araclar-canli.js), o yüzden her tıklamada okunur.
        document.querySelectorAll('[data-tool-cat]').forEach(function (card) {
          var match = target === 'all' || card.getAttribute('data-tool-cat') === target;
          card.hidden = !match;
        });
      });
    });
  }

  // 4. Language Tabs (Academic Abstracts)
  var tabs = document.querySelectorAll('.tab');
  var panels = document.querySelectorAll('[data-p]');
  if (tabs.length && panels.length) {
    var activateTab = function (lang) {
      tabs.forEach(function (b) {
        b.setAttribute('aria-selected', b.dataset.l === lang ? 'true' : 'false');
      });
      panels.forEach(function (d) {
        d.hidden = d.dataset.p !== lang;
      });
    };
    tabs.forEach(function (b) {
      b.addEventListener('click', function () { activateTab(b.dataset.l); });
    });
    activateTab('tr');
  }

  // 5. Dynamic Access Date for İSNAD 2 Web Citations
  var dateSlots = document.querySelectorAll('[data-access-date]');
  if (dateSlots.length) {
    var months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
    var now = new Date();
    var formatted = now.getDate() + ' ' + months[now.getMonth()] + ' ' + now.getFullYear();
    dateSlots.forEach(function (el) { el.textContent = formatted; });
  }

  // 6. One-Click Copy Buttons (Email & İSNAD 2 Citation)
  document.querySelectorAll('[data-copy-target], [data-copy-text]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy-text');
      if (!text) {
        var targetEl = document.querySelector(btn.getAttribute('data-copy-target'));
        if (targetEl) text = targetEl.textContent.trim();
      }
      if (!text) return;
      var orig = btn.textContent;
      var done = function () {
        btn.textContent = btn.getAttribute('data-copied') || 'Kopyalandı ✓';
        btn.classList.add('is-copied');
        setTimeout(function () {
          btn.textContent = orig;
          btn.classList.remove('is-copied');
        }, 2000);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(done);
      } else {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); } catch (e) {}
        document.body.removeChild(ta);
        done();
      }
    });
  });

  // 6b. E-posta bağlantıları: cihazda posta uygulaması yoksa mailto hiçbir şey yapmaz.
  // Tıklanınca adres panoya kopyalanır ve Gmail'de yazma seçeneği sunan kısa bir bildirim çıkar.
  var mailLinks = document.querySelectorAll('a[href^="mailto:"]');
  if (mailLinks.length) {
    var lang = (document.documentElement.lang || 'tr').slice(0, 2);
    var msgs = {
      tr: { copied: 'Adres kopyalandı.', hint: 'Posta uygulaması açılmadıysa:', gmail: "Gmail'de yaz" },
      en: { copied: 'Address copied.', hint: "If your mail app didn't open:", gmail: 'Write in Gmail' },
      ar: { copied: 'نُسخ العنوان.', hint: 'إن لم يُفتح تطبيق البريد:', gmail: 'اكتب في Gmail' }
    };
    var m = msgs[lang] || msgs.tr;
    var toast = document.createElement('div');
    toast.className = 'mail-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
    var hideTimer;
    mailLinks.forEach(function (a) {
      a.addEventListener('click', function () {
        var addr = a.getAttribute('href').replace(/^mailto:/, '').split('?')[0];
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(addr).catch(function () {});
        }
        toast.innerHTML = '';
        var t1 = document.createElement('span');
        t1.textContent = m.copied + ' ' + m.hint + ' ';
        var g = document.createElement('a');
        g.href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(addr);
        g.target = '_blank';
        g.rel = 'noopener noreferrer';
        g.textContent = m.gmail + ' ↗';
        toast.appendChild(t1);
        toast.appendChild(g);
        toast.classList.add('is-visible');
        clearTimeout(hideTimer);
        hideTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 7000);
      });
    });
  }

  // 7. Reading Progress Bar (Subpages)
  var bar = document.querySelector('.read-progress');
  if (bar) {
    var updateBar = function () {
      var doc = document.documentElement;
      var scrollable = doc.scrollHeight - doc.clientHeight;
      var pct = scrollable > 0 ? Math.min(100, Math.max(0, (window.scrollY / scrollable) * 100)) : 0;
      bar.style.width = pct + '%';
    };
    window.addEventListener('scroll', updateBar, { passive: true });
    updateBar();
  }
  // 8. Writings Language Filter (homepage)
  var langBtns = document.querySelectorAll('[data-lang-filter]');
  if (langBtns.length) {
    langBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-lang-filter');
        langBtns.forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        document.querySelectorAll('[data-writing-panel]').forEach(function (panel) {
          var visibleInPanel = 0;
          panel.querySelectorAll('.article-link[data-lang]').forEach(function (link) {
            var match = target === 'all' || link.getAttribute('data-lang') === target;
            link.hidden = !match;
            if (match) visibleInPanel++;
          });
          panel.querySelectorAll('.panel-group').forEach(function (group) {
            var shown = group.querySelectorAll('.article-link:not([hidden])').length;
            group.hidden = target !== 'all' && shown === 0;
          });
          var empty = panel.querySelector('[data-filter-empty]');
          if (empty) empty.hidden = target === 'all' || visibleInPanel > 0;
        });
      });
    });
  }
});

/* 9. Kaydırmalı sahneler: her sahne kaydırma ilerlemesini --p (0–1) olarak alır */
document.addEventListener('DOMContentLoaded', function () {
  var scenes = [].slice.call(document.querySelectorAll('[data-scene]'));
  if (!scenes.length) return;

  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var roomy = window.matchMedia('(min-width: 900px) and (min-height: 620px)');
  var progs = [].slice.call(document.querySelectorAll('[data-progress]'));
  var heroScene = document.querySelector('.scene-hero');
  var heroEl = heroScene ? heroScene.querySelector('.hero') : null;
  var sozScene = document.querySelector('.scene-soz');
  var words = [].slice.call(document.querySelectorAll('.soz-ar .w'));
  var works = document.querySelector('[data-works]');
  var rows = works ? [].slice.call(works.querySelectorAll('.work-row')) : [];
  var feature = works ? works.querySelector('.work-feature') : null;
  var current = -1;
  var ticking = false;

  if (works) works.style.setProperty('--n', rows.length);

  function clamp(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

  function showWork(i) {
    if (i === current || !rows[i]) return;
    current = i;
    rows.forEach(function (r, k) { r.classList.toggle('is-current', k === i); });
    if (!feature) return;
    var row = rows[i];
    var inner = document.createElement('div');
    inner.className = 'work-feature-in';
    [['p', 'work-feature-num', '.work-index'],
     ['h3', 'work-feature-title', '.work-title'],
     ['p', 'work-feature-desc', '.work-desc'],
     ['p', 'work-feature-tag', '.work-badge']].forEach(function (d) {
      var src = row.querySelector(d[2]);
      var el = document.createElement(d[0]);
      el.className = d[1];
      el.textContent = src ? src.textContent.trim() : '';
      inner.appendChild(el);
    });
    feature.textContent = '';
    feature.appendChild(inner);
  }

  function setMode() {
    var on = !reduce.matches;
    root.classList.toggle('scroll-fx', on);
    root.classList.toggle('works-fx', on && roomy.matches && rows.length > 0);
    root.classList.remove('hero-fx');
    // Açılış yalnızca içeriği ekrana sığıyorsa sabitlenir (küçük ekranda kesilmesin)
    if (on && heroEl && heroEl.offsetHeight <= window.innerHeight + 2) root.classList.add('hero-fx');
    if (!on) words.forEach(function (w) { w.classList.add('lit'); });
    if (!root.classList.contains('works-fx')) {
      rows.forEach(function (r) { r.classList.remove('is-current'); });
      current = -1;
    }
    drawStars();
    update();
  }

  // Yıldızlar (sabit tohumlu, her yüklemede aynı gökyüzü)
  var canvas = document.querySelector('.soz-stars');
  function drawStars() {
    if (!canvas || !canvas.getContext) return;
    var w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = w * dpr;
    canvas.height = h * dpr;
    var cx = canvas.getContext('2d');
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    cx.clearRect(0, 0, w, h);
    var seed = 7;
    var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
    var count = Math.round(w * h / 9000);
    for (var i = 0; i < count; i++) {
      cx.globalAlpha = 0.25 + rnd() * 0.75;
      cx.fillStyle = '#F3E9DB';
      cx.beginPath();
      cx.arc(rnd() * w, rnd() * h * 0.62, rnd() * 1.2 + 0.2, 0, Math.PI * 2);
      cx.fill();
    }
  }

  // Bölüm rayı: üst menüdeki bağlantılardan kurulur, dil fark etmez
  var targets = [];
  var rail = document.createElement('div');
  rail.className = 'scroll-rail';
  rail.setAttribute('aria-hidden', 'true');
  [].slice.call(document.querySelectorAll('.nav-links a')).forEach(function (a) {
    var href = a.getAttribute('href') || '';
    var id = href.charAt(0) === '#' ? href.slice(1) : (/araclar\.html$/.test(href) ? 'araclar' : '');
    var el = id && document.getElementById(id);
    if (!el) return;
    var link = document.createElement('a');
    link.href = '#' + id;
    link.tabIndex = -1;
    link.textContent = a.textContent.trim();
    rail.appendChild(link);
    targets.push({ el: el.closest('[data-scene]') || el, link: link });
  });
  if (targets.length) document.body.appendChild(rail);

  function update() {
    ticking = false;
    var vh = window.innerHeight;
    scenes.forEach(function (sc) {
      var r = sc.getBoundingClientRect();
      var span = r.height - vh;
      var p = span > 1 ? clamp(-r.top / span) : clamp((vh - r.top) / (vh + r.height));
      sc.style.setProperty('--p', p.toFixed(4));
      if (sc === sozScene && root.classList.contains('scroll-fx')) {
        words.forEach(function (w, i) { w.classList.toggle('lit', p > (i + 0.5) / (words.length + 1.5)); });
      }
      if (sc === works && root.classList.contains('works-fx')) {
        showWork(Math.min(rows.length - 1, Math.floor(p * rows.length)));
      }
    });
    progs.forEach(function (el) {
      var r = el.getBoundingClientRect();
      var p = el.getAttribute('data-progress') === 'pass'
        ? clamp((vh - r.top) / (vh + r.height))
        : clamp((vh - r.top) / (vh * 0.75));
      el.style.setProperty('--p', p.toFixed(4));
    });
    var on = -1;
    targets.forEach(function (t, i) { if (t.el.getBoundingClientRect().top < vh * 0.5) on = i; });
    targets.forEach(function (t, i) { t.link.classList.toggle('is-on', i === on); });
  }

  function onScroll() {
    if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
  }

  // Klavyeyle bir işe gelinince öne çıkan kart da ona geçer
  rows.forEach(function (r, i) {
    r.addEventListener('focus', function () { if (root.classList.contains('works-fx')) showWork(i); });
  });

  window.addEventListener('scroll', onScroll, { passive: true });
  // Mobilde adres çubuğu açılıp kapanınca yükseklik değişir; yalnızca genişlik değişince yeniden kur
  var lastW = window.innerWidth;
  window.addEventListener('resize', function () {
    if (window.innerWidth !== lastW) { lastW = window.innerWidth; setMode(); } else { update(); }
  });
  if (reduce.addEventListener) reduce.addEventListener('change', setMode);
  setMode();
});
