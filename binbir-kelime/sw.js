// Binbir Kelime: internetsiz çalışma. Sürüm, sayfa değişince yayin betiğiyle değişir.
const SURUM='binbir-06cafb7a',DOSYA=["./", "manifest.webmanifest", "simge-192.png", "img/aibic-emblem.svg", "img/cadir.webp", "img/kalem.webp", "img/kervan.webp", "img/kumul.webp", "img/minare.webp", "img/petra.webp", "../assets/fonts/hanken-grotesk-latin-wght-normal.woff2", "../assets/fonts/hanken-grotesk-latin-ext-wght-normal.woff2", "../assets/fonts/eb-garamond-latin-wght-normal.woff2", "../assets/fonts/eb-garamond-latin-ext-wght-normal.woff2", "../assets/fonts/amiri-arabic-400-normal.woff2", "../assets/fonts/amiri-arabic-700-normal.woff2"];
self.addEventListener('install',e=>e.waitUntil(caches.open(SURUM).then(c=>c.addAll(DOSYA)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('binbir-')&&x!=SURUM).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET'||new URL(r.url).origin!=location.origin)return;
 if(r.mode=='navigate')return e.respondWith(fetch(r).then(y=>{if(y.ok){const k=y.clone();caches.open(SURUM).then(c=>c.put('./',k))}return y}).catch(()=>caches.match('./')));
 e.respondWith(caches.match(r,{ignoreSearch:true}).then(y=>y||fetch(r)))});
