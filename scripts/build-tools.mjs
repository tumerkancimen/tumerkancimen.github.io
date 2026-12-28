#!/usr/bin/env node
// fark/ (Mâ'l-fark) sayfasını üretir. Kelime çiftleri fark/data.json dosyasındadır.
// Kullanım: node scripts/build-tools.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const person = { '@type': 'Person', '@id': 'https://tumerkancimen.com/#person', name: 'Cevdet Tümerkan Çimen', url: 'https://tumerkancimen.com/' };
const LINKS = [['../yds-yokdil-arapca/', 'YDS Arapça'], ['../irab-motoru/', "İ'râb Motoru"], ['../belagat/', 'Belâgat'], ['../fark/', "Mâ'l-fark"], ['../tarifat/', "Ta'rîfât"], ['../lehce/', 'Lehçe'], ['../harita/', 'Harita'], ['../index.html', 'Site']];
const abs = (h) => (/yds-yokdil|irab-motoru/.test(h) ? h.replace('../', 'https://tumerkancimen.com/') : h);

function page({ slug, title, desc, name, sub, h1, lead, css, tabs = '', body, scripts, ld }) {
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
<script src="../assets/aibic-theme.js?v=20261250"></script>
<link rel="stylesheet" href="../assets/aibic-tool.css?v=20261240">
<link rel="stylesheet" href="../assets/tc-walnut.css?v=20261250">
<script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
</script>
<style>${css}</style>
</head>
<body>
<a class="skip-link" href="#icerik">İçeriğe geç</a>
<header>
  <div class="brandbar"><div class="in">
    <a class="brand" href="./"><img class="brandlogo" src="../img/aibic-logo.png" alt="Aibic" width="42" height="42"><span><b>${esc(name)}</b><small>${esc(sub)}</small></span></a>
    <nav class="eco-links" aria-label="Aibic araçları"><button type="button" id="themeBtn" class="theme-btn" aria-label="Aydınlık moda geç" title="Aydınlık moda geç"></button>${links.map(([h, t]) => `<a href="${abs(h)}">${esc(t)}</a>`).join('')}</nav>
  </div></div>
  <div class="tool-head"><h1>${esc(h1)}</h1><p>${esc(lead)}</p></div>
</header>
${tabs}
<main id="icerik" class="container" tabindex="-1">
${body}
  <footer class="site-footer">
    <span>© 2026 Tümerkan Çimen · Kaynak gösterilerek alıntı yapılabilir.</span>
    <div class="footer-right">${links.map(([h, t]) => `<a href="${abs(h)}">${esc(t)}</a>`).join('')}</div>
  </footer>
</main>
<script src="../assets/aibic-ui.js?v=20261250"></script>
<script>if(window.AIBIC_UI)AIBIC_UI.initHeaderMenu({current:${JSON.stringify(slug)},base:'..',links:${JSON.stringify(links.map(([h, t]) => ({ id: t, label: t, href: abs(h) })))}});</script>
${scripts}
<script data-goatcounter="https://tumerkancimen.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<script async src="/assets/sayac.js"></script>
</body>
</html>
`;
}
const appLd = (slug, name, desc) => ({ '@type': 'WebApplication', '@id': `https://tumerkancimen.com/${slug}/#app`, name, url: `https://tumerkancimen.com/${slug}/`, description: desc, inLanguage: ['tr', 'ar'], applicationCategory: 'EducationalApplication', operatingSystem: 'Web', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' }, author: person });

/* ---- Mâ'l-fark ---- */
const { bolumler: BOL, farklar: D } = JSON.parse(fs.readFileSync(path.join(ROOT, 'fark/data.json'), 'utf8'));
// Sayfaya yalnız seçme çiftler (o:1) yazılır; tamamını fark.js data.json'dan yükler.
const SECME = D.filter((x) => x.o);
// Sekiz ana konu: kitabın bölümlerini (BOL sırası) düğmelerde toplar
const GRUP = [['Dil ve yazı', [0, 27]], ['Bilgi ve düşünme', [1, 2]], ['Duygu ve irade', [5, 17, 18, 20, 21, 22]], ['Din ve ahlâk', [12, 14, 15, 16]], ['Güç ve yönetim', [3, 11, 13]], ['İnsan ve toplum', [10, 24, 25, 26]], ['Varlık ve zaman', [4, 6, 7, 8, 9, 19, 23, 28]], ['Çeşitli', [29]]];
if (GRUP.flatMap((g) => g[1]).sort((a, b) => a - b).join() !== BOL.map((_, k) => k).join()) throw new Error('Konu grupları bölümlerle uyuşmuyor');
// x.t: iki kelimenin kitaptaki tarifi, sırayla [Arapça ibare, Türkçesi, başka babdan alındıysa sayfası]; 0 = kitapta ayrı tarifi yok
const tarifler = (x) => `<div class="f-tar">${[[x.at, x.a], [x.bt, x.b]].map(([t, a], i) => { const m = x.t[i]; return `<section><h3>${esc(t)} <span lang="ar">${a}</span></h3>${m ? `<blockquote lang="ar">${m[0]}</blockquote><p>${esc(m[1])}</p>${m[2] ? `<small>Aynı kitap, s. ${m[2]}</small>` : ''}` : '<p class="f-yok">Kitap bu kelimeyi ayrıca tarif etmiyor.</p>'}</section>`; }).join('')}</div>`;
const farkIds = new Set();
for (const x of D) {
  if (!BOL[x.k] || !x.a || !x.b || !x.at || !x.bt || !(x.t?.length === 2 && x.t.some(Boolean) && x.t.every((t) => t === 0 || (t[0] && t[1]))) || !x.s || !x.p || !x.tr || !x.id) throw new Error('Eksik kayıt: ' + JSON.stringify(x));
  if (farkIds.has(x.id)) throw new Error('Yinelenen id: ' + x.id); farkIds.add(x.id);
}
const farkDesc = `Yakın anlamlı Arapça kelimeler arasında ${D.length} fark: ilim ile ma'rifet, hamd ile şükür, havf ile haşyet. Her fark Ebû Hilâl el-Askerî'nin el-Furûku'l-luğaviyye'sinden sayfa numarasıyla.`;
fs.writeFileSync(path.join(ROOT, 'fark/index.html'), page({
  slug: 'fark', title: "Mâ'l-fark: Yakın Anlamlı Arapça Kelimeler Sözlüğü", desc: farkDesc,
  name: "Aibic Mâ'l-fark", sub: 'Fark · Şâhid · Kaynak', h1: "Mâ'l-fark: Yakın Anlamlı Kelimeler",
  lead: `Anlamı birbirine yakın Arapça kelimeler arasında ${D.length} fark. Kaynak: Ebû Hilâl el-Askerî (ö. 395/1005), el-Furûku'l-luğaviyye, thk. Muhammed Selîm.`,
  css: `.f-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding-bottom:24px}@media(max-width:860px){.f-grid{grid-template-columns:minmax(0,1fr)}}
.f-card{padding:16px 18px;border:1px solid var(--line);border-radius:var(--radius);background:var(--paper);box-shadow:var(--shadow);display:flex;flex-direction:column;gap:8px;scroll-margin-top:72px;transition:border-color .18s ease}
.f-card:hover,.f-card.is-hedef{border-color:var(--accent)}
.f-cat{display:inline-flex;width:fit-content;font-size:.72rem;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);background:var(--bg);border:1px solid var(--line);padding:2px 8px;border-radius:7px}
.f-bas{display:flex;align-items:baseline;justify-content:space-between;gap:4px 18px;flex-wrap:wrap}
.f-bas h2{margin:0;font:700 1.18rem/1.35 var(--serif);color:var(--ink)}.f-bas h2 i{font-weight:400;font-style:italic;color:var(--muted)}
.f-pair{display:flex;align-items:baseline;flex-wrap:wrap;gap:0 10px;margin-left:auto;direction:rtl;font:400 1.5rem/1.7 var(--ar);color:var(--accent)}.f-pair i{font-style:normal;font-size:.8rem;color:var(--muted)}
.f-card p{margin:0;font-size:.98rem;color:var(--ink-soft)}
.f-card blockquote{margin:0;padding:7px 12px;border-radius:8px;background:var(--gold-soft);font:400 1.12rem/1.9 var(--ar);color:var(--ink);direction:rtl;text-align:right}
.f-tar{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}@media(max-width:1100px){.f-tar{grid-template-columns:minmax(0,1fr)}}
.f-tar section{display:flex;flex-direction:column;gap:6px;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:var(--bg)}
.f-tar h3{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0;font:700 1rem/1.35 var(--serif);color:var(--ink)}.f-tar h3 span{font:400 1.25rem/1.5 var(--ar);color:var(--accent);direction:rtl}
.f-tar blockquote{padding:0 10px 0 0;border-radius:0;background:none;line-height:1.85}.f-tar small{font-size:.78rem;color:var(--muted)}.f-tar .f-yok{font-style:italic;color:var(--muted)}.f-ozet b{color:var(--ink)}
.f-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:auto;padding-top:10px;border-top:1px solid var(--line)}.f-foot div{display:flex;gap:6px;flex-wrap:wrap}
.f-src{font-size:.82rem;color:var(--muted)}
.f-tdv{display:flex;flex-wrap:wrap;align-items:center;gap:0 14px;font-size:.86rem;color:var(--muted)}.f-tdv a{display:inline-flex;align-items:center;min-height:32px;color:var(--accent);text-decoration:underline;text-underline-offset:4px;text-decoration-color:var(--border-gold)}@media(pointer:coarse){.f-tdv a{min-height:40px}}
.f-btn{cursor:pointer;border:1px solid var(--line);background:var(--bg);color:var(--ink-soft);border-radius:7px;padding:4px 10px;min-height:32px;font:600 .78rem var(--ui);display:inline-flex;align-items:center;gap:4px;transition:border-color .15s ease,color .15s ease,background .15s ease}.f-btn:hover{border-color:var(--accent);color:var(--accent);background:var(--accent-soft)}@media(pointer:coarse){.f-btn{min-height:40px}}
.f-ara{flex:1 1 100%}.f-ara .inp{flex:0 1 280px}.f-ara b{color:var(--ink)}@media(max-width:768px){.f-ara .inp{flex:1 1 100%}.f-kon .pill-btn{min-height:40px}}
.tool-spotlight>div:first-child{flex:1 1 420px;min-width:0}.tool-spotlight-ar{display:flex;flex-wrap:wrap;align-items:center;gap:0 14px;width:fit-content}.tool-spotlight-ar i{font-style:normal;color:var(--accent);font-size:.7em}.tool-spotlight-meta b{color:var(--ink)}
.f-more{text-align:center;margin:0 0 24px}.f-note{font-size:.86rem;color:var(--muted);padding-bottom:8px;max-width:90ch}
.f-quiz{max-width:640px;margin:14px auto 40px;padding:28px 26px;text-align:center;border:1px solid var(--border-gold);border-radius:var(--radius-lg);background:linear-gradient(160deg,var(--paper) 0%,color-mix(in srgb,var(--gold) 6%,var(--paper)) 100%);box-shadow:var(--shadow)}
.f-ust{display:flex;align-items:center;justify-content:space-between;gap:10px}.f-puan{padding:4px 10px;border-radius:7px;border:1px solid var(--border-gold);background:var(--gold-soft);color:var(--gold);font-weight:700;font-size:.86rem;font-variant-numeric:tabular-nums}
#qText{margin:26px 0 20px;font:600 1.45rem/1.4 var(--serif);color:var(--ink);text-wrap:balance}
.f-ops{display:grid;grid-template-columns:1fr 1fr;gap:12px}.f-ops button{cursor:pointer;min-height:84px;padding:8px 14px;border:1px solid var(--line);border-radius:var(--radius);background:var(--bg);color:var(--ink);font:400 1.75rem/1.5 var(--ar);transition:border-color .15s ease,background .15s ease}.f-ops button:not(:disabled):hover{border-color:var(--accent);background:var(--accent-soft)}.f-ops button:disabled{cursor:default}
.f-ops .ok{border-color:var(--ok);background:var(--ok-soft);color:var(--ok)}.f-ops .bad{border-color:var(--bad);background:var(--bad-soft);color:var(--bad)}
.f-cevap{min-height:92px;margin:16px 0 14px;color:var(--ink-soft)}.f-cevap b{color:var(--ink)}`,
  tabs: `<nav class="tabs-bar" aria-label="Mâ'l-fark bölümleri"><div class="tabs-inner" role="tablist">
    <button type="button" class="tool-tab" role="tab" id="tab-sozluk" data-tab="sozluk" aria-controls="secSozluk" aria-selected="true">Sözlük <span class="cnt">${D.length}</span></button>
    <button type="button" class="tool-tab" role="tab" id="tab-sina" data-tab="sina" aria-controls="secSina" aria-selected="false">Kendini Sına</button>
  </div></nav>`,
  body: `  <div id="secSozluk" role="tabpanel" aria-labelledby="tab-sozluk">
  <section class="tool-spotlight" id="fv" aria-label="Günün farkı" hidden></section>
  <div class="aibic-filter-bar" id="fBar"></div>
  <div id="fSuz"><div class="row-g f-kon" role="group" aria-label="Konu"><button type="button" class="pill-btn" data-g="" aria-pressed="true">Tümü (${D.length})</button>${GRUP.map(([t, ks], g) => `<button type="button" class="pill-btn" data-g="${g}" aria-pressed="false">${esc(t)} (${D.filter((x) => ks.includes(x.k)).length})</button>`).join('')}</div></div>
  <div class="bar"><div class="row-g f-ara"><input type="search" class="inp" id="fq" placeholder="Arapça veya Türkçe ara" aria-label="Kelime ara"><select class="inp" id="fk" aria-label="Alt konu"><option value="">Bütün alt konular</option>${BOL.map((t, k) => `<option value="${k}">${esc(t)} (${D.filter((x) => x.k === k).length})</option>`).join('')}</select><span class="f-src" id="fn" role="status"><b>${D.length}</b> fark</span></div></div>
  <div class="f-grid" id="fg">
${SECME.map((x) => `    <article class="f-card" id="${esc(x.id)}">
      <span class="f-cat">${esc(BOL[x.k])}</span>
      <div class="f-bas"><h2>${esc(x.at)} <i>ile</i> ${esc(x.bt)}</h2><div class="f-pair" lang="ar"><span>${x.a}</span><i aria-hidden="true">❖</i><span>${x.b}</span></div></div>
      ${tarifler(x)}
      <p class="f-ozet"><b>Fark:</b> ${esc(x.tr)}</p>
      <div class="f-foot"><span class="f-src">el-Furûk, s. ${x.s}</span><div><a class="f-btn" href="https://shamela.ws/book/10414/${x.p}" target="_blank" rel="noopener">Şâmile ↗</a></div></div>
    </article>`).join('\n')}
  </div>
  <p class="f-more"><button type="button" class="pill-btn is-accent" id="fm" hidden>Daha fazla göster</button></p>
  <p class="f-note">Her kartta iki kelimenin tarifi kitaptaki ibaresiyle verilir. Kitap bir kelimeyi o babda tarif etmeyip başka babda tarif ediyorsa oradan alındı ve sayfası yazıldı; “…” atlanan yeri gösterir. Tariflerin Türkçesi ve “Fark” satırı özetle aktarımdır, birebir tercüme değildir. Arapça cümleler Şâmile'deki metinden harekesiz alındı; açık dizgi hataları eserin Şâmile'deki öteki baskısına bakılarak düzeltildi. Kelâm konularındaki ayrımlar müellifin kendi görüşüdür. el-Askerî'nin ayrımları her metinde aynen geçerli olmayabilir; kendisi de yakın kelimelerin birbirinin yerine kullanıldığını söyler. <a href="https://www.instagram.com/aibic.tr/" target="_blank" rel="noopener">Merak ettiğin çifti @aibic.tr'ye yaz ↗</a></p>
  </div>
  <div id="secSina" role="tabpanel" aria-labelledby="tab-sina" hidden>
    <section class="f-quiz" aria-label="Kendini sına"><div class="f-ust"><span class="f-cat">Hangi kelime?</span><span class="f-puan" id="qPuan">0/0</span></div><p id="qText"></p><div class="f-ops" id="qOps"></div><div class="f-cevap" id="qRes" role="status"></div><button type="button" class="pill-btn is-accent" id="qNext">Sonraki soru</button></section>
  </div>`,
  scripts: `<script>window.FARK_GRUP=${JSON.stringify(GRUP.map((g) => g[1]))}</script>
<script src="fark.js?v=6"></script>`,
  ld: { '@context': 'https://schema.org', '@graph': [appLd('fark', "Mâ'l-fark", farkDesc), { '@type': 'DefinedTermSet', name: "Mâ'l-fark: Yakın Anlamlı Arapça Kelimeler", url: 'https://tumerkancimen.com/fark/', hasDefinedTerm: SECME.map((x) => ({ '@type': 'DefinedTerm', name: `${x.a} / ${x.b}`, alternateName: `${x.at} ile ${x.bt}`, description: x.tr })) }] }
}));
console.log(`Üretildi: fark/ (${D.length} fark)`);
