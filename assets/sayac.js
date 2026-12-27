// Kendi ziyaret sayacımız: çerez yok. Yalnız sayfanın yolunu ve gelinen adresi panele yollar.
// GoatCounter'daki "beni sayma" ayarına (#toggle-goatcounter) bu sayaç da uyar.
(() => {
  if (!/^(www\.)?tumerkancimen\.com$/.test(location.hostname) || navigator.webdriver) return;
  try { if (localStorage.getItem('skipgc') === 't') return; } catch {}
  const say = () => fetch('https://panel.tumerkancimen.com/api/public/ziyaret', {
    method: 'POST', keepalive: true, credentials: 'omit',
    body: JSON.stringify({ y: location.pathname, k: document.referrer.slice(0, 500) }),
  }).catch(() => {});
  if (document.visibilityState === 'visible') return say();
  const bekle = () => { if (document.visibilityState === 'visible') { document.removeEventListener('visibilitychange', bekle); say(); } };
  document.addEventListener('visibilitychange', bekle);
})();
