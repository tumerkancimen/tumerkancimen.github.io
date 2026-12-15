/* Aibic Araçları — Ortak Açık/Koyu Tema Değiştirici (YDS Arapça & İ'râb Motoru ile aynı 'aibic-theme' anahtarı) */
(function(){
  'use strict';
  var SUN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0V5a1 1 0 0 1 1-1zm0 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm0 2a1 1 0 0 1 1 1v2a1 1 0 1 1-2 0v-2a1 1 0 0 1 1-1zM4 12a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2H5a1 1 0 0 1-1-1zm13 0a1 1 0 0 1 1-1h2a1 1 0 1 1 0 2h-2a1 1 0 0 1-1-1zM6.3 6.3a1 1 0 0 1 1.4 0l1.4 1.4a1 1 0 0 1-1.4 1.4L6.3 7.7a1 1 0 0 1 0-1.4zm9.9 9.9a1 1 0 0 1 1.4 0l1.4 1.4a1 1 0 0 1-1.4 1.4l-1.4-1.4a1 1 0 0 1 0-1.4zm2.8-9.9a1 1 0 0 1 0 1.4l-1.4 1.4a1 1 0 1 1-1.4-1.4l1.4-1.4a1 1 0 0 1 1.4 0zM9.1 16.2a1 1 0 0 1 0 1.4l-1.4 1.4a1 1 0 1 1-1.4-1.4l1.4-1.4a1 1 0 0 1 1.4 0z"/></svg>';
  var MOON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';

  function getSaved(){
    try { return localStorage.getItem('aibic-theme'); } catch(e){ return null; }
  }
  function save(v){
    try { localStorage.setItem('aibic-theme', v); } catch(e){}
  }
  function isDark(){
    var t = document.documentElement.dataset.theme || getSaved();
    if (t === 'dark') return true;
    if (t === 'light') return false;
    return !!(window.matchMedia && window.matchMedia('(prefers-color-scheme:dark)').matches);
  }
  function syncBtn(){
    var b = document.getElementById('themeBtn');
    if (!b) return;
    var dark = isDark();
    b.innerHTML = dark ? SUN : MOON;
    b.setAttribute('aria-label', dark ? 'Aydınlık moda geç' : 'Karanlık moda geç');
    b.title = dark ? 'Aydınlık mod' : 'Karanlık mod';
  }
  function init(){
    var btn = document.getElementById('themeBtn');
    if (btn){
      btn.addEventListener('click', function(){
        var next = isDark() ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        save(next);
        syncBtn();
      });
    }
    syncBtn();
    if (window.matchMedia){
      var mq = window.matchMedia('(prefers-color-scheme:dark)');
      if (mq.addEventListener) mq.addEventListener('change', syncBtn);
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
