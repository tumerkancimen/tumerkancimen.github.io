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
  var toolCards = document.querySelectorAll('[data-tool-cat]');
  if (filterBtns.length && toolCards.length) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = btn.getAttribute('data-filter');
        filterBtns.forEach(function (b) {
          b.setAttribute('aria-pressed', b === btn ? 'true' : 'false');
        });
        toolCards.forEach(function (card) {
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
