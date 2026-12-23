#!/usr/bin/env node
// fark/ (Mâ'l-fark) ve aruz/ sayfalarını üretir. Kelime çiftleri fark/data.json dosyasındadır.
// Kullanım: node scripts/build-tools.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const person = { '@type': 'Person', '@id': 'https://tumerkancimen.com/#person', name: 'Cevdet Tümerkan Çimen', url: 'https://tumerkancimen.com/' };
const LINKS = [['../yds-yokdil-arapca/', 'YDS Arapça'], ['../irab-motoru/', "İ'râb Motoru"], ['../belagat/', 'Belâgat'], ['../lehce/', 'Lehçe'], ['../harita/', 'Harita'], ['../fark/', "Mâ'l-fark"], ['../aruz/', 'Aruz'], ['../kunnase/', 'Künnâşe'], ['../index.html', 'Site']];
const abs = (h) => (/yds-yokdil|irab-motoru/.test(h) ? h.replace('../', 'https://tumerkancimen.com/') : h);

function page({ slug, title, desc, name, sub, h1, lead, css, body, scripts, ld }) {
  const url = `https://tumerkancimen.com/${slug}/`;
  const links = LINKS.filter(([h]) => h !== `../${slug}/`);
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="https://tumerkancimen.com/img/col.jpg">
<meta property="og:url" content="${url}">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#090604">
<link rel="canonical" href="${url}">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="../assets/aibic-tool.css?v=20261235">
<link rel="stylesheet" href="../assets/tc-walnut.css?v=20261237">
<script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
</script>
<script>document.documentElement.dataset.theme='dark'</script>
<style>${css}</style>
</head>
<body>
<a class="skip-link" href="#icerik">İçeriğe geç</a>
<header>
  <div class="brandbar"><div class="in">
    <a class="brand" href="./"><img class="brandlogo" src="../img/aibic-logo.png" alt="Aibic" width="42" height="42"><span><b>${esc(name)}</b><small>${esc(sub)}</small></span></a>
    <nav class="eco-links" aria-label="Aibic araçları">${links.slice(0, 4).concat([links[links.length - 1]]).map(([h, t]) => `<a href="${abs(h)}">${esc(t)}</a>`).join('')}</nav>
  </div></div>
  <div class="tool-head"><h1>${esc(h1)}</h1><p>${esc(lead)}</p></div>
</header>
<main id="icerik" class="container" tabindex="-1">
${body}
  <footer class="site-footer">
    <span>© 2026 Tümerkan Çimen · Kaynak gösterilerek alıntı yapılabilir.</span>
    <div class="footer-right">${links.map(([h, t]) => `<a href="${abs(h)}">${esc(t)}</a>`).join('')}</div>
  </footer>
</main>
<script src="../assets/aibic-ui.js?v=20261230"></script>
<script>if(window.AIBIC_UI)AIBIC_UI.initHeaderMenu({current:${JSON.stringify(slug)},base:'..',links:${JSON.stringify(links.map(([h, t]) => ({ id: t, label: t, href: abs(h) })))}});</script>
${scripts}
<script data-goatcounter="https://tumerkancimen.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
</body>
</html>
`;
}
const appLd = (slug, name, desc) => ({ '@type': 'WebApplication', '@id': `https://tumerkancimen.com/${slug}/#app`, name, url: `https://tumerkancimen.com/${slug}/`, description: desc, inLanguage: ['tr', 'ar'], applicationCategory: 'EducationalApplication', operatingSystem: 'Web', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' }, author: person });

/* ---- Mâ'l-fark ---- */
const { bolumler: BOL, farklar: D } = JSON.parse(fs.readFileSync(path.join(ROOT, 'fark/data.json'), 'utf8'));
// Sayfaya yalnız seçme çiftler (o:1) yazılır; tamamını fark.js data.json'dan yükler.
const SECME = D.filter((x) => x.o);
const farkIds = new Set();
for (const x of D) {
  if (!BOL[x.k] || !x.a || !x.b || !x.at || !x.bt || !x.q || !x.s || !x.p || !x.tr || !x.id) throw new Error('Eksik kayıt: ' + JSON.stringify(x));
  if (farkIds.has(x.id)) throw new Error('Yinelenen id: ' + x.id); farkIds.add(x.id);
}
const farkDesc = `Yakın anlamlı Arapça kelimeler arasında ${D.length} fark: ilim ile ma'rifet, hamd ile şükür, havf ile haşyet. Her fark Ebû Hilâl el-Askerî'nin el-Furûku'l-luğaviyye'sinden sayfa numarasıyla.`;
fs.writeFileSync(path.join(ROOT, 'fark/index.html'), page({
  slug: 'fark', title: "Mâ'l-fark: Yakın Anlamlı Arapça Kelimeler Sözlüğü", desc: farkDesc,
  name: "Mâ'l-fark", sub: 'Yakın anlamlı kelimeler', h1: "Mâ'l-fark: yakın anlamlı kelimeler",
  lead: `Anlamı birbirine yakın Arapça kelimeler arasında ${D.length} fark. Kaynak: Ebû Hilâl el-Askerî (ö. 395/1005), el-Furûku'l-luğaviyye, thk. Muhammed Selîm.`,
  css: `.f-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;padding:6px 0 28px}@media(max-width:760px){.f-grid{grid-template-columns:1fr}}
.f-card{padding:18px 20px;border:1px solid var(--line);border-radius:var(--radius);background:var(--paper);display:flex;flex-direction:column;gap:8px;scroll-margin-top:20px}
.f-pair{margin:0;display:flex;align-items:baseline;gap:12px;direction:rtl;font:400 1.7rem/1.6 var(--ar);color:var(--ink)}.f-pair i{font:400 .85rem var(--ui);color:var(--muted)}
.f-lat{font-size:.9rem;color:var(--accent);font-weight:600}.f-card p{margin:0;color:var(--ink-soft)}
.f-card blockquote{margin:0;padding:8px 12px;border-radius:8px;background:var(--bg);font:400 1.12rem/1.9 var(--ar);direction:rtl;text-align:right}
.f-src{font-size:.82rem;color:var(--muted)}.f-quiz{margin:4px 0 20px;padding:18px 20px;border:1px solid var(--line);border-radius:var(--radius);background:var(--paper)}
.f-quiz p{margin:0 0 12px}.f-ops{display:flex;gap:10px;flex-wrap:wrap}.f-ops button{font:400 1.35rem/1.5 var(--ar);min-height:52px;padding:6px 20px}.f-ops .ok{border-color:var(--ok);color:var(--ok)}.f-ops .bad{border-color:var(--bad);color:var(--bad)}
.f-ara{flex:1 1 420px;flex-wrap:wrap}.f-ara .inp{flex:1 1 200px;min-width:0;max-width:100%}.f-pair{flex-wrap:wrap}.f-more{text-align:center;margin:0 0 24px}.f-note{font-size:.88rem;color:var(--muted);padding-bottom:24px}`,
  body: `  <div class="bar"><div class="row-g f-ara"><input type="search" class="inp" id="fq" placeholder="Arapça veya Türkçe ara" aria-label="Kelime ara"><select class="inp" id="fk" aria-label="Konu"><option value="">Bütün konular</option>${BOL.map((t, k) => `<option value="${k}">${esc(t)} (${D.filter((x) => x.k === k).length})</option>`).join('')}</select></div><span class="f-src" id="fn" role="status">${D.length} fark</span></div>
  <section class="f-quiz" aria-label="Kendini sına"><p id="qText"></p><div class="f-ops" id="qOps"></div><div style="margin-top:12px;display:flex;gap:12px;align-items:center"><button type="button" class="pill-btn" id="qNext">Yeni soru</button><span id="qRes" class="f-src" role="status"></span></div></section>
  <div class="f-grid" id="fg">
${SECME.map((x) => `    <article class="f-card" id="${esc(x.id)}">
      <h2 class="f-pair" lang="ar"><span>${x.a}</span><i lang="tr">ile</i><span>${x.b}</span></h2>
      <div class="f-lat">${esc(x.at)} ile ${esc(x.bt)}</div>
      <p>${esc(x.tr)}</p>
      <blockquote lang="ar">${x.q}</blockquote>
      <a class="f-src" href="https://shamela.ws/book/10414/${x.p}" target="_blank" rel="noopener">el-Askerî, el-Furûk, s. ${x.s} · Şâmile'de aç ↗</a>
    </article>`).join('\n')}
  </div>
  <p class="f-more"><button type="button" class="pill-btn" id="fm" hidden>Daha fazla göster</button></p>
  <p class="f-note">Türkçe açıklamalar özetle aktarımdır, birebir tercüme değildir. Arapça cümleler Şâmile'deki metinden harekesiz alındı; açık dizgi hataları eserin Şâmile'deki öteki baskısına bakılarak düzeltildi. Kelâm konularındaki ayrımlar müellifin kendi görüşüdür. el-Askerî'nin ayrımları her metinde aynen geçerli olmayabilir; kendisi de yakın kelimelerin birbirinin yerine kullanıldığını söyler. <a href="https://www.instagram.com/aibic.tr/" target="_blank" rel="noopener">Merak ettiğin çifti @aibic.tr'ye yaz ↗</a></p>`,
  scripts: `<script src="fark.js?v=2"></script>`,
  ld: { '@context': 'https://schema.org', '@graph': [appLd('fark', "Mâ'l-fark", farkDesc), { '@type': 'DefinedTermSet', name: "Mâ'l-fark: Yakın Anlamlı Arapça Kelimeler", url: 'https://tumerkancimen.com/fark/', hasDefinedTerm: SECME.map((x) => ({ '@type': 'DefinedTerm', name: `${x.a} / ${x.b}`, alternateName: `${x.at} ile ${x.bt}`, description: x.tr })) }] }
}));

/* ---- Aruz ---- */
const aruzDesc = 'Harekeli Arapça beytin takti‘ini çıkarır ve bahrini bulur. On altı bahir, kural tabanlı ve ücretsiz; metin tarayıcıdan çıkmaz.';
fs.writeFileSync(path.join(ROOT, 'aruz/index.html'), page({
  slug: 'aruz', title: 'Aruz: Arapça Beytin Bahrini Bul', desc: aruzDesc, name: 'Aibic Aruz', sub: 'Takti‘ ve bahir', h1: 'Beytin bahrini bul',
  lead: 'Harekeli bir beyit yaz; takti‘ini ve bahrini gör. Araç aruz kurallarıyla çalışır, yapay zekâ kullanmaz.',
  css: `.a-form{display:grid;gap:12px;padding:18px 20px;border:1px solid var(--line);border-radius:var(--radius);background:var(--paper)}.a-form label{font-size:.88rem;color:var(--muted)}
.a-form input{width:100%;font:400 1.5rem/1.8 var(--ar);direction:rtl;padding:8px 14px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink)}
.a-row{display:flex;flex-wrap:wrap;gap:8px}.a-out{padding:22px 0}.a-name{font:700 2rem/1.3 var(--serif);margin:0;display:flex;gap:14px;align-items:baseline;flex-wrap:wrap}.a-name span{font:400 1.9rem var(--ar);color:var(--accent)}
.a-feet{display:flex;flex-direction:row-reverse;justify-content:flex-start;flex-wrap:wrap;gap:8px;margin:12px 0}.a-foot{padding:8px 14px;border:1px solid var(--line);border-radius:10px;background:var(--paper);text-align:center}.a-foot b{display:block;font:400 1.3rem/1.7 var(--ar)}.a-foot small{font:600 .95rem ui-monospace,monospace;color:var(--accent);direction:rtl;unicode-bidi:bidi-override}
.a-warn{padding:12px 14px;border-radius:10px;border:1px solid var(--line);background:var(--bg);margin:12px 0}.a-help{color:var(--ink-soft);max-width:720px;padding-bottom:28px}.a-help h2{font:700 1.3rem var(--serif);color:var(--ink)}`,
  body: `  <form class="a-form" id="af">
    <div><label for="m1">Birinci mısra (sadr)</label><input id="m1" lang="ar" dir="rtl" autocomplete="off" value="قِفَا نَبْكِ مِنْ ذِكْرَى حَبِيبٍ وَمَنْزِلِ"></div>
    <div><label for="m2">İkinci mısra (acüz), isteğe bağlı</label><input id="m2" lang="ar" dir="rtl" autocomplete="off" value="بِسِقْطِ اللِّوَى بَيْنَ الدَّخُولِ فَحَوْمَلِ"></div>
    <div class="a-row"><button class="pill-btn" type="submit" aria-pressed="true">Bahrini bul</button><span class="a-row" id="ex"></span></div>
  </form>
  <section class="a-out" id="ao" aria-live="polite"></section>
  <section class="a-help">
    <h2>Nasıl okunur?</h2>
    <p>Harekeli harf <b>/</b>, sâkin harf <b>o</b> ile gösterilir. Şedde iki harf sayılır, tenvin nûn olarak okunur, vasıl hemzesi düşer.</p>
    <h2>Sınırları</h2>
    <p>Metin tam harekeli olmalı; eksik hareke sonucu bozar. Araç nazım zaruretlerini ve nadir zihafları bilmeyebilir. İki bahir aynı ölçüye denk gelirse ikisini de gösterir. Ödevde ya da tezde kullanmadan önce sonucu bir aruz kitabından kontrol et.</p>
  </section>`,
  scripts: '<script src="aruz.js?v=2"></script>\n<script src="sayfa.js?v=2"></script>',
  ld: { '@context': 'https://schema.org', ...appLd('aruz', 'Aibic Aruz', aruzDesc) }
}));
console.log(`Üretildi: fark/ (${D.length} fark), aruz/`);
