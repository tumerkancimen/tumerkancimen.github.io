#!/usr/bin/env node
// tarifat/ (Ta'rîfât Kütüphanesi) sayfasını ve verisini üretir.
// Kaynak: scripts/tarifat/maddeler.json (metin + çeviri). Çeviriler scripts/tarifat/NN.txt içinde düzeltilir,
// sonra: python3 scripts/tarifat/denetle.py && node scripts/build-tarifat.mjs
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const E = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/tarifat/maddeler.json'), 'utf8'));
const OUT = path.join(ROOT, 'tarifat');
const SIGN = { '\uFD40': 'رحمه الله', '\uFD41': 'رضي الله عنه', '\uFD42': 'رضي الله عنها', '\uFD43': 'رضي الله عنهم', '\uFD44': 'رضي الله عنهما', '\uFD47': 'عليه السلام', '\uFD49': 'عليهما السلام', '\uFD4A': 'عليه الصلاة والسلام', '\uFDFE': 'سبحانه وتعالى' };
const NOCOLON = { 'المضمر المتصل ما لا يستقل بنفسه في التلفظ.': 'المضمر المتصل' };
const rows = E.map((e) => {
  const a = e.a.replace(/[\uFD40-\uFD4F\uFDFE]/g, (c) => { if (!SIGN[c]) throw new Error('işaret ' + c.codePointAt(0).toString(16)); return SIGN[c]; });
  let w, d;
  if (NOCOLON[a]) { w = NOCOLON[a]; d = a.slice(w.length); } else { const i = a.indexOf(':'); w = a.slice(0, i); d = a.slice(i + 1); }
  w = w.replace(/^"?\s*/, '').trim(); d = d.trim();
  if (!w || !d || !e.t || !e.m || w.length > 70) throw new Error(`Bozuk madde s.${e.p}: ${a.slice(0, 80)}`);
  return [w, e.t, e.m, d, e.k, e.h, +e.p, e.s];
});
// Çapraz bağlantılar: aynı yazılışlı terim yetmez (العلم hem ilim hem alem), Türkçe okunuşu da tutmalı.
const nz = (x) => x.replace(/[\u064b-\u065f\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي').trim().replace(/^ال/, '');
const nt = (x) => x.replace(/\s*[\[(].*$/, '').toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i').replace(/^e[lnstzrd]z?-/, '').replace(/[^a-z ]/g, '');
const AYNI = new Set(['sebep=sebeb', 'am=amm', 'mukafee=mukafat', 'diya=ziya', 'cidd=cid', 'had=hadd', 'redd=red', 'akd=akid', 'lub=lubb', 'lab=laib', 'cism=cisim', 'huzn=huzun', 'hukm=hukum', 'rizk=rizik', 'sekl=sekil', 'zulm=zulum', 'gayet=gaye', 'fasl=fasil', 'nahv=nahiv', 'nesh=nesih', 'vakit=vakt', 'safvet=safve', 'hayevan=hayvan', 'sekinet=sekine', 'kasamet=kasame', 'haml=hamil']);
const idx = new Map(); rows.forEach((r, i) => { const k = nz(r[0]); if (!idx.has(k)) idx.set(k, []); idx.get(k).push(i); });
const bul = (ar, tr) => (idx.get(nz(ar)) || []).filter((i) => { const x = nt(tr), y = nt(rows[i][1]); return x === y || AYNI.has(x + '=' + y); });
const FARK = JSON.parse(fs.readFileSync(path.join(ROOT, 'fark/data.json'), 'utf8')).farklar;
const farkAd = {}, farkM = {}, farkGit = {};
for (const f of FARK) {
  const git = [[f.a, f.at], [f.b, f.bt]].map(([ar, tr]) => { const h = bul(ar, tr); h.forEach((i) => { (farkM[i] ||= []).includes(f.id) || farkM[i].push(f.id); farkAd[f.id] = `${f.at} ile ${f.bt}`; }); return h.length ? h[0] + 1 : 0; });
  if (git[0] || git[1]) farkGit[f.id] = git;
}
const belCtx = { window: {} }; new Function('window', fs.readFileSync(path.join(ROOT, 'belagat/data-core.js'), 'utf8'))(belCtx.window);
const belGit = {}, belM = {};
for (const g of belCtx.window.BELAGAT_CORE.glossary) { const h = (idx.get(nz(g.ar)) || []).filter((i) => 'BNUSD'.includes(rows[i][4]) && !/^Künye/.test(rows[i][1])); if (h.length) { belGit[g.ar] = h[0] + 1; h.forEach((i) => { belM[i] = g.ar; }); } }
// TDV İslâm Ansiklopedisi: elle seçilmiş eşleşmeler (scripts/tdv/eslesme.json). Eşleşmesi olmayan terimde sayfa arama bağlantısı verir.
const TDV = JSON.parse(fs.readFileSync(path.join(ROOT, 'scripts/tdv/eslesme.json'), 'utf8'));
const tdvBul = (w, t, k) => { const x = TDV.terim[w + '|' + t]; if (!x || (k && x.k && !x.k.includes(k))) return null; for (const s of x.m) if (!TDV.ad[s] || !/^[a-z0-9-]+$/.test(s)) throw new Error('TDV maddesi bozuk: ' + s); return x.m; };
const tdvM = {}, tdvF = {}, tdvVar = new Set();
rows.forEach((r, i) => { const m = tdvBul(r[0], r[1], r[4]); if (m) { tdvM[i] = m; tdvVar.add(r[0] + '|' + r[1]); } });
for (const f of FARK) { const m = [[f.a, f.at], [f.b, f.bt]].map(([w, t]) => { const x = tdvBul(w, t); if (x) tdvVar.add(w + '|' + t); return x || 0; }); if (m[0] || m[1]) tdvF[f.id] = m; }
for (const k of Object.keys(TDV.terim)) if (!tdvVar.has(k)) throw new Error('TDV eşleşmesinin terimi kalmamış: ' + k);
const tdvAd = (o) => { const s = new Set(Object.values(o).flat(2).filter(Boolean)); return Object.fromEntries(Object.entries(TDV.ad).filter(([x]) => s.has(x))); };
fs.mkdirSync(OUT, { recursive: true });
fs.writeFileSync(path.join(OUT, 'data.json'), JSON.stringify({ maddeler: rows, fark: farkM, farkAd, belagat: belM, tdv: tdvM, tdvAd: tdvAd(tdvM) }));
fs.writeFileSync(path.join(OUT, 'baglar.json'), JSON.stringify({ fark: farkGit, belagat: belGit, tdv: tdvF, tdvAd: tdvAd(tdvF) }));
console.log(`TDV: ${Object.keys(tdvM).length}/${rows.length} tarif, ${Object.keys(tdvF).length}/${FARK.length} fark doğrudan maddeye bağlı`);
console.log(`Bağlantı: ${Object.keys(farkM).length} madde <-> ${Object.keys(farkGit).length} fark, ${Object.keys(belM).length} madde <-> ${Object.keys(belGit).length} belâgat kavramı`);
const n = rows.length, nf = n.toLocaleString('tr-TR');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const title = "Ta'rîfât Kütüphanesi: Cürcânî'nin Terimler Sözlüğü, Türkçe ve Arapça";
const desc = `Seyyid Şerîf el-Cürcânî'nin et-Ta'rîfât'ındaki ${nf} tarifin tamamı: Arapça metin, Türkçe mana ve sayfa numarası. Harfe ve ilim dalına göre arama, çalışma kartları, test.`;
const url = 'https://tumerkancimen.com/tarifat/';
const ld = { '@context': 'https://schema.org', '@graph': [
  { '@type': 'WebApplication', '@id': url + '#app', name: "Ta'rîfât Kütüphanesi", url, description: desc, inLanguage: ['tr', 'ar'], applicationCategory: 'EducationalApplication', operatingSystem: 'Web', isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'TRY' }, author: { '@type': 'Person', '@id': 'https://tumerkancimen.com/#person', name: 'Cevdet Tümerkan Çimen', url: 'https://tumerkancimen.com/' } },
  { '@type': 'DefinedTermSet', name: "et-Ta'rîfât", url, inLanguage: ['ar', 'tr'], isBasedOn: { '@type': 'Book', name: 'التعريفات', author: { '@type': 'Person', name: 'الشريف الجرجاني' } } }] };
const LINKS = [['https://tumerkancimen.com/yds-yokdil-arapca/', 'YDS Arapça'], ['https://tumerkancimen.com/irab-motoru/', "İ'râb Motoru"], ['../belagat/', 'Belâgat'], ['../fark/', "Mâ'l-fark"], ['../lehce/', 'Lehçe'], ['../harita/', 'Harita'], ['../index.html', 'Site']];
const ARAC = [['../fark/', "Mâ'l-fark", 'Yakın anlamlı kelimeler arasında 928 fark'], ['../belagat/', 'Belâgat Atölyesi', 'Kavramlar, kaynakça ve okuma yolu'], ['https://tumerkancimen.com/irab-motoru/', "İ'râb Motoru", 'Kelime ve cümle çözümlemesi'], ['https://tumerkancimen.com/yds-yokdil-arapca/', 'YDS Arapça', 'Soru bankası, deneme ve kelime'], ['../harita/', 'Şiir ve Belâgat Haritası', 'Şairler, âlimler ve şehirler'], ['../lehce/', 'Lehçe Sözlüğü', 'Ürdün ve Şam konuşma dili']];
const a = ([h, t]) => `<a href="${h}">${esc(t)}</a>`;
const TABS = [['ana', 'Ana sayfa'], ['maddeler', 'Maddeler'], ['kartlar', 'Kartlar'], ['test', 'Test'], ['defter', 'Kaydettiklerim'], ['kitap', 'Kitap']];
fs.writeFileSync(path.join(OUT, 'index.html'), `<!doctype html>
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
<link rel="stylesheet" href="tarifat.css?v=20261240">
<script type="application/ld+json">
${JSON.stringify(ld, null, 2)}
</script>
</head>
<body>
<a class="skip-link" href="#icerik">İçeriğe geç</a>
<header>
  <div class="brandbar"><div class="in">
    <a class="brand" href="./"><img class="brandlogo" src="../img/aibic-logo.png" alt="Aibic" width="42" height="42"><span><b>Aibic Ta&#39;rîfât</b><small>Terim · Tarif · Kaynak</small></span></a>
    <nav class="eco-links" aria-label="Aibic araçları"><button type="button" id="themeBtn" class="theme-btn" aria-label="Aydınlık moda geç" title="Aydınlık moda geç"></button>${LINKS.map(a).join('')}</nav>
  </div></div>
  <div class="tool-head"><h1>Ta&#39;rîfât Kütüphanesi</h1><p>Seyyid Şerîf el-Cürcânî&#39;nin (ö. 816/1413) et-Ta&#39;rîfât&#39;ındaki ${nf} tarifin tamamı, Arapça metni ve Türkçe manasıyla.</p></div>
</header>
<nav class="tabs-bar" aria-label="Kütüphane bölümleri"><div class="tabs-inner" role="tablist">
${TABS.map(([id, l], i) => `  <button type="button" class="tool-tab" role="tab" id="tab-${id}" data-tab="${id}" aria-controls="sec-${id}" aria-selected="${!i}">${l}${i === 1 ? ` <span class="cnt">${nf}</span>` : i === 4 ? ' <span class="cnt" id="savedCount">0</span>' : ''}</button>`).join('\n')}
</div></nav>
<main id="icerik" class="container" tabindex="-1">
  <section id="sec-ana" role="tabpanel" aria-labelledby="tab-ana">
    <form class="p" id="araForm" role="search">
      <h2>Hangi terimi arıyorsunuz?</h2>
      <div class="ara"><input type="search" class="inp" id="q0" placeholder="istiâre, kıyas, tevekkül, الاستعارة" aria-label="Terim ara" autocomplete="off"><button class="btn dolu">Ara</button></div>
      <div class="orn-ara" id="ornAra"><span>Örnek:</span>${['istiâre', "i'râb", 'burhân', 'tevekkül', 'ictihâd', 'hikmet'].map((x) => `<button type="button">${esc(x)}</button>`).join('')}</div>
    </form>
    <section class="p is-gold gun" id="gun" aria-label="Günün tarifi"><p class="t-bos">Maddeler yükleniyor…</p></section>
    <section class="p ilr" aria-label="İlerleme">
      <div><h2>Terimleri öğren</h2><p id="ilrSay">Kartlarda bildiğiniz terimler burada sayılır.</p><div class="cubuk"><i id="ilrBar" style="width:0"></i></div></div>
      <div class="btns"><button type="button" class="btn dolu" data-git="kartlar">Kartlarla çalış</button><button type="button" class="btn" data-git="test">10 soruluk test</button></div>
    </section>
    <div class="bas"><h2>İlim dalları</h2></div>
    <div class="dal" id="dal"></div>
    <div class="bas"><h2>Harfler</h2><div class="orn-ara"><button type="button" data-git="kitap">Kitap ve çeviri hakkında</button></div></div>
    <div class="harfler" id="harfler" lang="ar"></div>
    <div class="bas"><h2>Öteki Aibic araçları</h2></div>
    <nav class="arac" aria-label="Öteki Aibic araçları">${ARAC.map(([h, t, d]) => `<a href="${h}"><b>${esc(t)}</b><small>${esc(d)}</small></a>`).join('')}</nav>
  </section>
  <section id="sec-maddeler" role="tabpanel" aria-labelledby="tab-maddeler" hidden>
    <div class="t-find">
      <input type="search" class="inp" id="q" placeholder="Terim veya mana ara: istiâre, الاستعارة" aria-label="Terim ara" autocomplete="off">
      <select class="inp" id="alan" aria-label="İlim dalı"></select>
    </div>
    <div class="t-harf" id="harf" dir="rtl" lang="ar" role="group" aria-label="Harf"></div>
    <p class="t-say" id="say" role="status">Maddeler yükleniyor…</p>
    <div class="iki"><div><div class="lst" id="liste"></div><button type="button" class="btn t-more" id="more" hidden>Devamını göster</button></div><aside class="oku" id="oku" aria-label="Seçili madde" aria-live="polite"></aside></div>
    <noscript><p>Maddeleri görmek için JavaScript gerekir.</p></noscript>
  </section>
  <section id="sec-kartlar" role="tabpanel" aria-labelledby="tab-kartlar" hidden></section>
  <section id="sec-test" role="tabpanel" aria-labelledby="tab-test" hidden></section>
  <section id="sec-defter" role="tabpanel" aria-labelledby="tab-defter" hidden></section>
  <section id="sec-kitap" class="t-kitap" role="tabpanel" aria-labelledby="tab-kitap" hidden>
    <h2>Kitap</h2>
    <p>et-Ta&#39;rîfât, Seyyid Şerîf Ali b. Muhammed el-Cürcânî&#39;nin ilimlerin terimlerini alfabe sırasıyla tarif ettiği sözlüğüdür. Mukaddimesi şöyledir:</p>
    <blockquote lang="ar" dir="rtl">الحمد لله حق حمده والصلاة والسلام على خير خلقه محمد وآله. وبعد: فهذه تعريفات جمعتها، واصطلاحات أخذتها من كتب القوم، ورتبتها على حروف الهجاء من الألف والباء إلى الياء؛ تسهيلا تناولها للطالبين وتيسيرا تعاطيها للراغبين، والله الهادي وعليه اعتمادي في مبدئي ومعادي.</blockquote>
    <p>Allah&#39;a hakkıyla hamd, yarattıklarının en hayırlısı Muhammed&#39;e ve âline salât ve selâm olsun. Bunlar, topladığım tarifler ve bu ilimlerin ehlinin kitaplarından aldığım terimlerdir. İsteyenlerin ulaşması ve ilgi duyanların yararlanması kolay olsun diye onları eliften yâya kadar alfabe sırasıyla dizdim. Hidayete erdiren Allah&#39;tır; başlangıcımda da dönüşümde de dayanağım O&#39;dur.</p>
    <h2>Metin ve sayfa numaraları</h2>
    <p>Sayfa numaraları şu baskıya aittir: Beyrut, Dârü&#39;l-Kütübi&#39;l-İlmiyye, 1403/1983. Arapça metin Mektebetü&#39;ş-Şâmile&#39;den alındı; her maddede aynı sayfanın bağlantısı var. Kitapta aynı terim birkaç kez tarif edilir; bu tarifler ayrı ayrı sayıldı.</p>
    <h2>TDV İslâm Ansiklopedisi bağlantıları</h2>
    <p>Her maddede TDV İslâm Ansiklopedisi&#39;ne bağlantı var. Karşılığı belirlenen terimler doğrudan ansiklopedi maddesine, ötekiler ansiklopedinin arama sayfasına gider. Eşleştirme bu kütüphane için yapıldı; ansiklopedi maddesi terimi Cürcânî&#39;den daha geniş veya başka yönüyle ele alabilir.</p>
    <h2>Türkçe manalar</h2>
    <p>Çeviriler yapay zekâ yardımıyla bu kütüphane için hazırlandı ve henüz uzman kontrolünden geçmedi. Akademik çalışmada Arapça metni esas alın. Köşeli parantez içindeki notlar kitaba ait değildir; çoğu, baskıdaki dizgi hatalarını gösterir. İlim dalları da kitapta ayrılmamıştır, aramayı kolaylaştırmak için sonradan belirlendi.</p>
    <p>Tarifler müellifin dönemini ve mezhebini yansıtır; fırkalar ve inkâr hükümleri hakkındaki ifadeler ona aittir.</p>
  </section>
  <footer class="site-footer">
    <span>© 2026 Tümerkan Çimen · Kaynak gösterilerek alıntı yapılabilir.</span>
    <div class="footer-right">${LINKS.map(a).join('')}</div>
  </footer>
</main>
<script src="../assets/aibic-ui.js?v=20261250"></script>
<script>if(window.AIBIC_UI)AIBIC_UI.initHeaderMenu({current:"tarifat",base:'..',links:${JSON.stringify(LINKS.map(([h, t]) => ({ id: t, label: t, href: h })))}});</script>
<script src="tarifat.js?v=20261227"></script>
<script data-goatcounter="https://tumerkancimen.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<script async src="/assets/sayac.js"></script>
</body>
</html>
`);
console.log(`Üretildi: tarifat/ (${n} madde, data.json ${(fs.statSync(path.join(OUT, 'data.json')).size / 1024).toFixed(0)} KB)`);
