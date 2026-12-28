#!/usr/bin/env node
// Gerçek verilerden (belagat/data-core.js, yds-yokdil-arapca KD.js & G.js)
// Google'da indekslenebilir statik rehber sayfası üretir:
//   rehber/index.html
//   rehber/belagat-sanatlari.html
//   rehber/yds-arapca-edatlar-baglaclar.html
//   rehber/yds-arapca-dilbilgisi-ozeti.html
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT_DIR = path.join(ROOT, 'rehber');
const YDS_DIR = path.resolve(ROOT, '..', 'yds-yokdil-arapca');

const esc = (s) => String(s == null ? '' : s)
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const irabUrl = (ar) => {
  const clean = String(ar || '').replace(/\([^)]*\)/g, ' ').replace(/[-_–—.…]{2,}|…/g, ' ').replace(/\s+/g, ' ').trim();
  if (!/[\u0600-\u06FF]/.test(clean)) return '';
  return 'https://tumerkancimen.com/irab-motoru/?q=' + encodeURIComponent(clean.split(/\s+/).slice(0, 18).join(' '));
};

function loadVm(filePath) {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(fs.readFileSync(filePath, 'utf8'), ctx);
  return ctx.window;
}

const belWin = loadVm(path.join(ROOT, 'belagat', 'data-core.js'));
const GLOSSARY = (belWin.BELAGAT_CORE && belWin.BELAGAT_CORE.glossary) || [];

const ydsWin = loadVm(path.join(YDS_DIR, 'js', 'data', 'KD.js'));
const gWin = loadVm(path.join(YDS_DIR, 'js', 'data', 'G.js'));
const KD = (ydsWin.YDS_DATA && ydsWin.YDS_DATA.KD) || { fiil: [], edat: [], bag: [] };
const G = (gWin.YDS_DATA && gWin.YDS_DATA.G) || [];

const GUIDE_CSS = `
:root{--serif:var(--font-display);--line:rgba(var(--cream-rgb), .13)}
.guide-card h2,.guide-card h3{font-family:var(--serif);font-weight:600;line-height:1.2;margin-block:0;text-wrap:balance}
.guide-card strong,.guide-card b{line-height:1.25}
.site-footer .footer-right{display:flex;flex-wrap:wrap;gap:8px 16px}
.site-footer .footer-right a{display:inline-flex;align-items:center;min-height:32px;white-space:nowrap}
@media(max-width:760px){.site-footer{flex-wrap:wrap}}
.guide-body{color:var(--ink-soft);line-height:1.75;font-size:17px}
.guide-body h2{font-family:var(--serif);color:var(--ink);font-size:clamp(24px,3vw,32px);margin:44px 0 14px;padding-bottom:8px;border-bottom:1px solid var(--line)}
.guide-body h3{font-family:var(--serif);color:var(--gold-bright);font-size:21px;margin:26px 0 8px}
.guide-cta{margin:28px 0;padding:22px 24px;border-radius:16px;border:1px solid rgba(var(--gold-rgb), .35);background:rgba(var(--gold-rgb), .07);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:14px}
.guide-cta p{margin:4px 0 0;color:var(--ink-soft);font-size:15px}
.guide-cta-btn{display:inline-flex;align-items:center;gap:6px;padding:10px 18px;border-radius:999px;background:var(--gold);color:var(--on-gold);font:600 14px/1.2 var(--ui,system-ui,sans-serif);text-decoration:none;white-space:nowrap}
.guide-cta-btn:hover{background:var(--gold-bright)}
.guide-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin:18px 0 28px}
@media(max-width:760px){.guide-grid{grid-template-columns:1fr}}
.guide-card{padding:18px 20px;border-radius:14px;border:1px solid var(--line,rgba(var(--cream-rgb), .13));background:var(--paper);display:flex;flex-direction:column;gap:8px;text-decoration:none;color:inherit}
a.guide-card:hover{border-color:var(--gold)}
.guide-card-head{display:flex;justify-content:space-between;align-items:baseline;gap:10px;flex-wrap:wrap}
.guide-ar{font-family:'Amiri','Noto Naskh Arabic',serif;font-size:22px;color:var(--gold-bright);direction:rtl;line-height:1.8}
.guide-ex{padding:10px 12px;border-radius:10px;border:1px solid rgba(var(--cream-rgb), .12);background:rgba(var(--gold-rgb), .06);display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}
.guide-mini-link{display:inline-flex;align-items:center;padding:4px 10px;border-radius:7px;border:1px solid rgba(var(--gold-rgb), .35);color:var(--gold-bright);font:600 12px/1.2 var(--ui,system-ui,sans-serif);text-decoration:none;white-space:nowrap}
.guide-mini-link:hover{background:rgba(var(--gold-rgb), .16)}
.guide-tbl-wrap{overflow-x:auto;margin:14px 0 28px;border:1px solid var(--line,rgba(var(--cream-rgb), .13));border-radius:14px;background:var(--paper)}
.guide-tbl{width:100%;border-collapse:collapse;font-size:15px}
.guide-tbl th,.guide-tbl td{padding:10px 12px;border-bottom:1px solid rgba(var(--cream-rgb), .09);text-align:left;vertical-align:middle}
.guide-tbl th{font-size:12px;text-transform:uppercase;letter-spacing:.08em;color:var(--gold-bright);background:rgba(var(--gold-rgb), .06)}
.guide-tbl tr:last-child td{border-bottom:0}
.guide-toc{display:flex;flex-wrap:wrap;gap:8px;margin:18px 0 28px}
.guide-toc a{padding:6px 12px;border-radius:999px;border:1px solid rgba(var(--cream-rgb), .16);color:var(--ink-soft);text-decoration:none;font-size:13px}
.guide-toc a:hover{border-color:var(--gold);color:var(--gold-bright)}
.guide-faq details{border:1px solid rgba(var(--cream-rgb), .13);border-radius:12px;background:var(--paper);margin-bottom:10px;padding:12px 16px}
.guide-faq summary{cursor:pointer;font-weight:600;color:var(--ink)}
.guide-faq p{margin:8px 0 0;color:var(--ink-soft);font-size:15px}
.guide-tip{padding:10px 13px;border-radius:10px;border:1px solid rgba(127,203,149,.28);background:rgba(127,203,149,.07);font-size:14px;color:var(--ink-soft)}
`;

function pageShell({ slug, title, desc, eyebrow, h1, lead, jsonLd, bodyHtml, backHref = './', backLabel = '← Rehberler' }) {
  const canonical = `https://tumerkancimen.com/rehber/${slug === 'index.html' ? '' : slug}`;
  return `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="https://tumerkancimen.com/img/col.jpg">
<link rel="canonical" href="${esc(canonical)}">
<meta property="og:url" content="${esc(canonical)}">
<meta property="og:type" content="article">
<meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#0C0906">
<link rel="icon" href="../favicon.svg" type="image/svg+xml">
<script src="../assets/aibic-theme.js?v=20261250"></script>
<link rel="stylesheet" href="../assets/style.css?v=20261250">
<link rel="stylesheet" href="../assets/amiri.css?v=20261217">
<style>${GUIDE_CSS}</style>
<script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
</script>
</head>
<body>
<a class="skip-link" href="#icerik">İçeriğe geç</a>
<div class="read-progress" aria-hidden="true"></div>

<header class="subpage-header on-ph">
  <img class="subpage-header-bg" src="../img/hat.webp" alt="Arapça hat oymalarıyla kaplı tavan" style="filter:sepia(.55) saturate(1.05) brightness(.45)">
  <div class="subpage-header-scrim" aria-hidden="true"></div>
  <div class="container-article subpage-hero-content">
    <div class="subpage-topbar">
      <a class="back-pill" href="${esc(backHref)}">${esc(backLabel)}</a>
      <span class="subpage-meta-chip">Aibic Rehber · TR / AR</span>
    </div>
    <p class="eyebrow">${esc(eyebrow)}</p>
    <h1 class="display" style="margin:0 0 14px;font-size:clamp(28px,3.8vw,46px);line-height:1.15">${esc(h1)}</h1>
    <p style="margin:0;max-width:700px;font-size:17px;line-height:1.65;color:rgba(var(--cream-rgb), .88)">${esc(lead)}</p>
  </div>
</header>

<main id="icerik" class="container-article guide-body" style="padding:28px 20px 64px" tabindex="-1">
${bodyHtml}
  <footer class="site-footer" style="margin-top:48px">
    <span>© 2026 Tümerkan Çimen · Aibic Arapça Araçları ve Rehberleri</span>
    <div class="footer-right">
      <a href="../index.html">Ana sayfa</a>
      <a href="./">Rehberler</a>
      <a href="../belagat/">Belâgat</a>
      <a href="../harita/">Harita</a>
      <a href="../lehce/">Lehçe</a>
      <a href="https://tumerkancimen.com/yds-yokdil-arapca/">YDS Arapça</a>
      <a href="https://tumerkancimen.com/irab-motoru/">İ'râb Motoru</a>
    </div>
  </footer>
</main>
<script src="../assets/site.js?v=20261250" defer></script>
<script data-goatcounter="https://tumerkancimen.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>
<script async src="/assets/sayac.js"></script>
</body>
</html>
`;
}

function faqBlock(items) {
  return `<section class="guide-faq" id="sss">
  <h2>Sık Sorulan Sorular</h2>
  ${items.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n  ')}
</section>`;
}

function makeFaqLd(items) {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map(([q, a]) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a }
    }))
  };
}

const personRef = {
  '@type': 'Person',
  '@id': 'https://tumerkancimen.com/#person',
  name: 'Cevdet Tümerkan Çimen',
  url: 'https://tumerkancimen.com/'
};

fs.mkdirSync(OUT_DIR, { recursive: true });

// 1) rehber/belagat-sanatlari.html
const belCats = ['Meânî', 'Beyân', 'Bedî‘: ma‘nevî sanatlar', 'Bedî‘: lafzî sanatlar', 'Fesâhat ve kusurları', 'Temel kavramlar'];
const belFaq = [
  ['Arapça belâgatın üç ana bölümü nedir?', 'Klasik belâgat sistemi Meânî (sözün duruma ve bağlama uygunluğu), Beyân (teşbîh, mecâz ve kinâye) ve Bedî‘ (anlam ve lafız güzellikleri) olmak üzere üç ana ilimden oluşur.'],
  ['Teşbîh ile istiâre arasındaki temel fark nedir?', 'Teşbîhte müşebbeh (benzeyen) ve müşebbehün bih (kendisine benzetilen) birlikte zikredilir; istiârede ise bu iki temel öğeden biri düşürülüp diğeriyle dolaylı benzetme kurulur.'],
  ['Belâgat şâhidlerini nasıl çözümleyebilirim?', 'Bu sayfadaki örneklerin yanındaki "İ\'râb Motoru\'nda çözümle" bağlantısına tıklayarak sarf, nahiv ve belâgat katmanlı ön çözümlemeye anında ulaşabilirsiniz.']
];
const belToc = belCats.map((c, i) => `<a href="#kat-${i}">${esc(c)}</a>`).join('');
const belSections = belCats.map((cat, i) => {
  const items = GLOSSARY.filter((x) => x.cat === cat);
  return `<section id="kat-${i}">
  <h2>${esc(cat)} (${items.length} kavram)</h2>
  <div class="guide-grid">
    ${items.map((x) => {
      const iu = x.ex ? irabUrl(x.ex) : '';
      return `<article class="guide-card">
      <div class="guide-card-head">
        <strong style="font-family:var(--serif);font-size:20px;color:var(--ink)">${esc(x.tr)}</strong>
        <span class="guide-ar" lang="ar" dir="rtl">${esc(x.ar)}</span>
      </div>
      ${x.en ? `<span style="font-size:13px;color:var(--ink-muted,rgba(var(--ink-rgb), .72));font-style:italic">${esc(x.en)}</span>` : ''}
      <p style="margin:0;font-size:15px">${esc(x.desc)}</p>
      ${x.ex ? `<div class="guide-ex"><span class="guide-ar" style="font-size:19px" lang="ar" dir="rtl">${esc(x.ex)}</span>${iu ? `<a class="guide-mini-link" href="${esc(iu)}" target="_blank" rel="noopener">İ'râb Motoru ↗</a>` : ''}</div>` : ''}
    </article>`;
    }).join('\n    ')}
  </div>
</section>`;
}).join('\n');

const belHtml = pageShell({
  slug: 'belagat-sanatlari.html',
  title: 'Arapça Belâgat Sanatları Rehberi — Meânî, Beyân ve Bedî‘',
  desc: 'Teşbîh, istiâre, kinâye, mecâz-ı mürsel, tıbâk, cinâs, tevriye ve fesâhat dahil Arapça belâgat sanatları özeti, Arapça karşılıkları ve klasik şâhid örnekleri.',
  eyebrow: 'Arap Dili & Belâgat Rehberi',
  h1: 'Arapça Belâgat Sanatları (Meânî, Beyân ve Bedî‘)',
  lead: 'Klasik belâgat sistemindeki temel kavramlar, fesâhat kusurları ve sanatlar; kısa tanımları, Arapça karşılıkları, harekeli şâhid örnekleri ve tek tıkla İ\'râb Motoru bağlantılarıyla.',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'Arapça Belâgat Sanatları Rehberi (Meânî, Beyân ve Bedî‘)',
        description: 'Teşbîh, istiâre, kinâye, tıbâk, cinâs ve daha fazlasını içeren kapsamlı Arapça belâgat sanatları özeti.',
        inLanguage: ['tr', 'ar'],
        datePublished: '2026-12-21',
        dateModified: '2026-12-21',
        mainEntityOfPage: 'https://tumerkancimen.com/rehber/belagat-sanatlari.html',
        author: personRef,
        publisher: personRef
      },
      makeFaqLd(belFaq)
    ]
  },
  bodyHtml: `  <nav class="guide-toc" aria-label="Bölümler">${belToc}<a href="#sss">SSS</a></nav>
  <div class="guide-cta">
    <div>
      <strong>Etkileşimli Kavram Testi ve Yeterlilik Sınavı</strong>
      <p>104 kavram, 2.140 kaynakça kaydı ve 4 aşamalı okuma yolu ile pratik yapın.</p>
    </div>
    <a class="guide-cta-btn" href="../belagat/">Belâgat Atölyesini Aç →</a>
  </div>
  ${belSections}
  <div class="guide-cta">
    <div>
      <strong>Kendi beyit veya cümlenizi çözümleyin</strong>
      <p>Arapça bir cümleyi i'râb, sarf, semantik ve belâgat katmanlarıyla analiz edin.</p>
    </div>
    <a class="guide-cta-btn" href="https://tumerkancimen.com/irab-motoru/">İ'râb Motoru →</a>
  </div>
  ${faqBlock(belFaq)}`
});
fs.writeFileSync(path.join(OUT_DIR, 'belagat-sanatlari.html'), belHtml, 'utf8');

// 2) rehber/yds-arapca-edatlar-baglaclar.html
const topFiil = [...(KD.fiil || [])].sort((a, b) => (b.s - a.s) || (b.t - a.t)).slice(0, 35);
const topEdat = [...(KD.edat || [])].sort((a, b) => (b.s - a.s) || (b.t - a.t)).slice(0, 35);
const topBag = [...(KD.bag || [])].sort((a, b) => (b.s - a.s) || (b.t - a.t)).slice(0, 30);

const kdFaq = [
  ['YDS ve YÖKDİL Arapçada en çok hangi yapılar puan getirir?', 'Çıkmış sınav taramalarında harf-i cerli fiiller (örn. أدّى إلى, تمكّن من, عانى من), temel harf-i cerler ve sebep-sonuç/zıtlık bağlaçları soru köklerinde ve cloze testlerde en sık tekrarlanan yapılardır.'],
  ['Bu tablodaki sıklık sayıları neyi gösterir?', 'Sınav sütunu ifadenin kaç farklı çıkmış sınavda yer aldığını, Geçiş sütunu ise bu sınavlarda toplam kaç kez kullanıldığını gösterir.'],
  ['Bu kalıplarla etkileşimli nasıl çalışabilirim?', 'Aibic YDS Arapça uygulamasındaki Kalıp Avcısı bölümünde kart ve eşleştirme modlarıyla aynı listeyi aralıklı tekrar (SRS) ile çalışabilirsiniz.']
];

const kdHtml = pageShell({
  slug: 'yds-arapca-edatlar-baglaclar.html',
  title: 'YDS ve YÖKDİL Arapça En Sık Çıkan Edatlar, Bağlaçlar ve Harf-i Cerli Fiiller',
  desc: 'Gerçek sınav sıklık verilerine göre YDS ve YÖKDİL Arapçada en çok çıkan 35 harf-i cerli fiil, 35 edat/harf-i cer ve 30 bağlaç tablosu.',
  eyebrow: 'YDS & YÖKDİL Arapça Rehberi',
  h1: 'YDS ve YÖKDİL Arapça En Sık Çıkan Edatlar, Bağlaçlar ve Harf-i Cerli Fiiller',
  lead: 'Çıkmış sınav taramalarından çıkarılan sıklık sıralamasına göre en kritik 35 harf-i cerli fiil, 35 edat ve 30 bağlaç — Türkçe anlamları, kullanım sıklıkları ve İ\'râb Motoru bağlantılarıyla.',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'YDS ve YÖKDİL Arapça En Sık Çıkan Edatlar, Bağlaçlar ve Harf-i Cerli Fiiller',
        description: 'Gerçek sınav verilerine dayalı harf-i cerli fiil, edat ve bağlaç frekans tabloları.',
        inLanguage: ['tr', 'ar'],
        datePublished: '2026-12-21',
        dateModified: '2026-12-21',
        mainEntityOfPage: 'https://tumerkancimen.com/rehber/yds-arapca-edatlar-baglaclar.html',
        author: personRef,
        publisher: personRef
      },
      makeFaqLd(kdFaq)
    ]
  },
  bodyHtml: `  <nav class="guide-toc" aria-label="Bölümler">
    <a href="#fiiller">Harf-i Cerli Fiiller (35)</a>
    <a href="#edatlar">Edatlar / Harf-i Cerler (35)</a>
    <a href="#baglaclar">Bağlaçlar (30)</a>
    <a href="#sss">SSS</a>
  </nav>
  <div class="guide-cta">
    <div>
      <strong>Kalıp Avcısı ile Etkileşimli Çalışın</strong>
      <p>Bu listedeki fiil ve edatları kartlar, refleks oyunları ve soru bankasıyla pekiştirin.</p>
    </div>
    <a class="guide-cta-btn" href="https://tumerkancimen.com/yds-yokdil-arapca/#kalip">Kalıp Avcısını Aç →</a>
  </div>

  <section id="fiiller">
    <h2>1. En Sık Çıkan Harf-i Cerli Fiiller (İlk 35)</h2>
    <div class="guide-tbl-wrap"><table class="guide-tbl">
      <thead><tr><th>#</th><th>Fiil + Harf-i Cer</th><th>Mâzî</th><th>Türkçe Anlamı</th><th>Sınav</th><th>Geçiş</th><th>Analiz</th></tr></thead>
      <tbody>
        ${topFiil.map((x, idx) => {
          const phrase = `${x.v} ${x.p}`;
          return `<tr><td>${idx + 1}</td><td class="guide-ar" lang="ar" dir="rtl">${esc(phrase)}</td><td class="guide-ar" style="font-size:19px" lang="ar" dir="rtl">${esc(x.m || '')}</td><td>${esc(x.tr)}</td><td>${esc(x.s)}</td><td>${esc(x.t)}</td><td><a class="guide-mini-link" href="${esc(irabUrl(phrase))}" target="_blank" rel="noopener">İ'râb ↗</a></td></tr>`;
        }).join('\n        ')}
      </tbody>
    </table></div>
  </section>

  <section id="edatlar">
    <h2>2. En Sık Çıkan Edatlar ve Harf-i Cerler (İlk 35)</h2>
    <div class="guide-tbl-wrap"><table class="guide-tbl">
      <thead><tr><th>#</th><th>Edat</th><th>Tür</th><th>Türkçe Anlamı</th><th>Sınav</th><th>Geçiş</th><th>Analiz</th></tr></thead>
      <tbody>
        ${topEdat.map((x, idx) => `<tr><td>${idx + 1}</td><td class="guide-ar" lang="ar" dir="rtl">${esc(x.ar)}</td><td>${esc(x.tur || '')}</td><td>${esc(x.tr)}</td><td>${esc(x.s)}</td><td>${esc(x.t)}</td><td><a class="guide-mini-link" href="${esc(irabUrl(x.ar))}" target="_blank" rel="noopener">İ'râb ↗</a></td></tr>`).join('\n        ')}
      </tbody>
    </table></div>
  </section>

  <section id="baglaclar">
    <h2>3. En Sık Çıkan Bağlaçlar (İlk 30)</h2>
    <div class="guide-tbl-wrap"><table class="guide-tbl">
      <thead><tr><th>#</th><th>Bağlaç</th><th>İşlev</th><th>Türkçe Anlamı</th><th>Sınav</th><th>Geçiş</th><th>Analiz</th></tr></thead>
      <tbody>
        ${topBag.map((x, idx) => `<tr><td>${idx + 1}</td><td class="guide-ar" lang="ar" dir="rtl">${esc(x.ar)}</td><td>${esc(x.tur || '')}</td><td>${esc(x.tr)}</td><td>${esc(x.s)}</td><td>${esc(x.t)}</td><td><a class="guide-mini-link" href="${esc(irabUrl(x.ar))}" target="_blank" rel="noopener">İ'râb ↗</a></td></tr>`).join('\n        ')}
      </tbody>
    </table></div>
  </section>

  ${faqBlock(kdFaq)}`
});
fs.writeFileSync(path.join(OUT_DIR, 'yds-arapca-edatlar-baglaclar.html'), kdHtml, 'utf8');

// 3) rehber/yds-arapca-dilbilgisi-ozeti.html
const gFaq = [
  ['YDS Arapça için kaç temel dil bilgisi konusuna odaklanmalıyım?', 'İnne ve kâne kardeşleri, muzâri nasb/cezm, şart üslubu, ism-i mevsûl, hâl, temyîz, sayılar, gayr-i munsarif, meçhul çatı ve mezîd bablar dahil 17 çekirdek konu sınavın nahiv ve cümle tamamlama sorularının büyük bölümünü kapsar.'],
  ['Sınav ipuçlarını sorular üzerinde nasıl test edebilirim?', 'Aibic YDS Arapça uygulamasının Dil Bilgisi ve Soru Bankası sekmelerinde her konu etiketi doğrudan ilgili sorulara bağlanır.']
];
const gHtml = pageShell({
  slug: 'yds-arapca-dilbilgisi-ozeti.html',
  title: 'YDS / YÖKDİL Arapça 17 Temel Dil Bilgisi Konusu Özeti',
  desc: 'İnne ve kâne kardeşlerinden şart üslubuna, sayılardan meçhul çatıya YDS ve YÖKDİL Arapça için 17 temel nahiv ve sarf konusunun hızlı özeti ve sınav ipuçları.',
  eyebrow: 'YDS & YÖKDİL Dil Bilgisi Rehberi',
  h1: 'YDS / YÖKDİL Arapça 17 Temel Dil Bilgisi Konusu Özeti',
  lead: 'Sınavda en sık ölçülen 17 Arapça nahiv ve sarf başlığının özlü kuralı, harekeli örnekleri, pratik çözüm ipucu ve tek tıkla İ\'râb Motoru çözümleme bağlantıları.',
  jsonLd: {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: 'YDS / YÖKDİL Arapça 17 Temel Dil Bilgisi Konusu Özeti',
        description: 'YDS ve YÖKDİL Arapça hazırlığı için 17 çekirdek gramer konusunun örnekli özeti ve sınav ipuçları.',
        inLanguage: ['tr', 'ar'],
        datePublished: '2026-12-21',
        dateModified: '2026-12-21',
        mainEntityOfPage: 'https://tumerkancimen.com/rehber/yds-arapca-dilbilgisi-ozeti.html',
        author: personRef,
        publisher: personRef
      },
      makeFaqLd(gFaq)
    ]
  },
  bodyHtml: `  <nav class="guide-toc" aria-label="Konular">
    ${G.map((g, i) => `<a href="#g-${i + 1}">${i + 1}. ${esc(g.tr)}</a>`).join('\n    ')}
  </nav>
  <div class="guide-cta">
    <div>
      <strong>17 Konuyu Soru Bankası Üzerinde Pekiştirin</strong>
      <p>Her konuya ait etkileşimli açıklamalar ve A1–C1 seviyeli sorular ücretsiz Aibic YDS Arapça uygulamasında.</p>
    </div>
    <a class="guide-cta-btn" href="https://tumerkancimen.com/yds-yokdil-arapca/#dilbilgisi">Dil Bilgisi Modülünü Aç →</a>
  </div>
  ${G.map((g, i) => `<section id="g-${i + 1}" style="margin-bottom:28px;padding:20px 22px;border-radius:14px;border:1px solid var(--line,rgba(var(--cream-rgb), .13));background:var(--paper)">
    <div class="guide-card-head">
      <h2 style="margin:0;border:0;padding:0;font-size:22px">${i + 1}. ${esc(g.tr)}</h2>
      <span class="guide-ar" lang="ar" dir="rtl">${esc(g.t)}</span>
    </div>
    <p style="margin:10px 0 12px">${esc(g.rule)}</p>
    ${Array.isArray(g.ex) && g.ex.length ? `<div style="display:flex;flex-direction:column;gap:8px;margin-bottom:12px">
      ${g.ex.map((ex) => `<div class="guide-ex"><span class="guide-ar" style="font-size:19px" lang="ar" dir="rtl">${esc(ex)}</span><a class="guide-mini-link" href="${esc(irabUrl(ex))}" target="_blank" rel="noopener">İ'râb Motoru ↗</a></div>`).join('\n      ')}
    </div>` : ''}
    ${g.tip ? `<div class="guide-tip"><strong>Sınav ipucu:</strong> ${esc(g.tip)}</div>` : ''}
  </section>`).join('\n  ')}
  ${faqBlock(gFaq)}`
});
fs.writeFileSync(path.join(OUT_DIR, 'yds-arapca-dilbilgisi-ozeti.html'), gHtml, 'utf8');

// 4) rehber/ucretsiz-yds-arapca-deneme.html
const B = loadVm(path.join(YDS_DIR, 'js', 'data', 'META.js')).YDS_META;
const TOTAL_Q = (B.Q_LEN + B.B_LEN).toLocaleString('tr-TR');
const YDS = 'https://tumerkancimen.com/yds-yokdil-arapca/';
const guideLd = (slug, headline, description, faq, extra = []) => ({
  '@context': 'https://schema.org',
  '@graph': [{ '@type': 'Article', headline, description, inLanguage: ['tr', 'ar'], datePublished: '2026-12-23', dateModified: '2026-12-23', mainEntityOfPage: `https://tumerkancimen.com/rehber/${slug}`, author: personRef, publisher: personRef }, makeFaqLd(faq), ...extra]
});
const dnFaq = [
  ['Ücretsiz YDS Arapça denemesi nerede çözülür?', `Aibic YDS Arapça'da 80 soruluk, 180 dakikalık süreli deneme ve ${TOTAL_Q} açıklamalı soru ücretsizdir. Tarayıcıda açılır, üyelik istemez.`],
  ['Aibic YDS Arapça ÖSYM ile bağlantılı mı?', "Hayır, bağımsız bir çalışma aracıdır. Resmî çıkmış sorular ve sınav bilgisi için ÖSYM'nin sitesine bakılmalıdır."],
  ['YÖKDİL Arapçaya da uygun mu?', 'Kelime, bağlaç, dil bilgisi ve paragraf çalışmaları YÖKDİL için de işe yarar. Süreli deneme YDS düzenindedir.'],
  ['İnternetsiz çalışır mı?', 'Site bir kez açıldıktan sonra çevrimdışı da kullanılabilir. Android için ayrıca APK vardır.']
];
const dnDesc = `Ücretsiz YDS Arapça deneme: 80 soru, 180 dakika, ${TOTAL_Q} açıklamalı soru. Üyeliksiz, tarayıcıda. Deneme nasıl çözülür, yanlışlar nasıl çalışılır?`;
fs.writeFileSync(path.join(OUT_DIR, 'ucretsiz-yds-arapca-deneme.html'), pageShell({
  slug: 'ucretsiz-yds-arapca-deneme.html', title: 'Ücretsiz YDS Arapça Deneme Sınavı ve Soru Bankası', desc: dnDesc,
  eyebrow: 'YDS & YÖKDİL Arapça', h1: 'Ücretsiz YDS Arapça deneme sınavı',
  lead: `Aibic YDS Arapça'da 80 soruluk süreli deneme ve ${TOTAL_Q} açıklamalı soru var. Ücretsiz, üyelik istemez.`,
  jsonLd: guideLd('ucretsiz-yds-arapca-deneme.html', 'Ücretsiz YDS Arapça Deneme Sınavı ve Soru Bankası', dnDesc, dnFaq),
  bodyHtml: `  <div class="guide-cta"><div><strong>80 soru, 180 dakika</strong><p>Süreyi başlat, bitince yanlışlarının açıklamasını oku.</p></div><a class="guide-cta-btn" href="${YDS}#deneme">Denemeyi aç →</a></div>
  <h2>Neler var?</h2>
  <div class="guide-tbl-wrap"><table class="guide-tbl"><tbody>
    <tr><th scope="row">Süreli deneme</th><td>YDS düzeninde 80 soru, 180 dakika</td></tr>
    <tr><th scope="row">Soru bankası</th><td>A1'den C1'e ${TOTAL_Q} soru; her soruda doğru şıkkın açıklaması</td></tr>
    <tr><th scope="row">Kalıp Avcısı</th><td>${KD.fiil.length} harf-i cerli fiil, ${KD.edat.length} edat ve ${KD.bag.length} bağlaç, sınavlardaki sıklığıyla</td></tr>
    <tr><th scope="row">Yanlış defteri</th><td>Yanlışların aralıklı tekrarla yeniden önüne gelir</td></tr>
  </tbody></table></div>
  <h2>Denemeden en çok nasıl yararlanılır?</h2>
  <ol>
    <li><strong>İlk denemeyi eksiklerini görmek için çöz.</strong> Puana değil, hangi soru türünde zaman kaybettiğine bak.</li>
    <li><strong>Süreyi durdurma.</strong> 80 soruya 180 dakika, soru başına ortalama 2 dakika 15 saniye demektir. Kelime sorularında kazandığın süreyi paragraflara bırak.</li>
    <li><strong>Yanlışları türüne göre ayır.</strong> Kelime mi, bağlaç mı, yoksa paragrafı mı anlamadın? Her birinin çalışması farklıdır.</li>
    <li><strong>Yeni denemeden önce yanlışları tekrar çöz.</strong> Aynı hatayı yapıyorsan sorun konudadır, sürede değil.</li>
  </ol>
  <h2>Önce neye çalışmalı?</h2>
  <p>Başlangıç için <a href="yds-arapca-edatlar-baglaclar.html">en sık çıkan edatlar, bağlaçlar ve fiiller</a> ile <a href="yds-arapca-dilbilgisi-ozeti.html">17 dil bilgisi konusu</a> yeterlidir. Sonra soru bankasında seviyeni bul.</p>
  ${faqBlock(dnFaq)}`
}), 'utf8');

// 5) rehber/arapca-irab-nasil-yapilir.html
const irFaq = [
  ["İ'râb nedir?", "İ'râb, kelimenin cümledeki görevine göre sonunun değişmesi ve bu değişimin gösterilmesidir. İ'râb yapmak, kelimenin görevini, hâlini ve alametini söylemektir."],
  ["Harekesiz metnin i'râbı yapılabilir mi?", "Yapılabilir, ama önce cümleyi anlamak gerekir. Aynı yazılış birden çok okunuşa açıksa her okunuşun i'râbı ayrı olur."],
  ["İ'râbı otomatik yapan ücretsiz araç var mı?", "Aibic İ'râb Motoru cümleyi öge öge çözümler ve ücretsizdir. Yapay zekâ ile çalıştığı için sonucu bir nahiv kaynağından kontrol etmek gerekir."]
];
const irEx = [
  ['ذَهَبَ الطَّالِبُ إِلَى الْمَدْرَسَةِ', 'Öğrenci okula gitti.', [['ذَهَبَ', 'فعل ماضٍ مبني على الفتح', 'Fetha üzere mebnî mâzî fiil'], ['الطَّالِبُ', 'فاعل مرفوع وعلامة رفعه الضمة الظاهرة', 'Fâil; merfû, alameti görünen damme'], ['إِلَى', 'حرف جر مبني على السكون', 'Harf-i cer'], ['الْمَدْرَسَةِ', 'اسم مجرور بإلى وعلامة جره الكسرة الظاهرة', 'İlâ ile mecrûr, alameti kesre']]],
  ['إِنَّ الْعِلْمَ نُورٌ', 'Şüphesiz ilim nurdur.', [['إِنَّ', 'حرف توكيد ونصب مبني على الفتح', 'Te\'kîd ve nasb harfi'], ['الْعِلْمَ', 'اسم إنّ منصوب وعلامة نصبه الفتحة الظاهرة', 'İnne\'nin ismi; mansûb, alameti fetha'], ['نُورٌ', 'خبر إنّ مرفوع وعلامة رفعه الضمة الظاهرة', 'İnne\'nin haberi; merfû, alameti damme']]],
  ['كَانَ الْجَوُّ بَارِدًا', 'Hava soğuktu.', [['كَانَ', 'فعل ماضٍ ناقص مبني على الفتح', 'Nâkıs mâzî fiil'], ['الْجَوُّ', 'اسم كان مرفوع وعلامة رفعه الضمة الظاهرة', 'Kâne\'nin ismi; merfû, alameti damme'], ['بَارِدًا', 'خبر كان منصوب وعلامة نصبه الفتحة الظاهرة', 'Kâne\'nin haberi; mansûb, alameti fetha']]]
];
const irDesc = "Arapça i'râb nasıl yapılır? Dört adımda yöntem, i'râb alametleri tablosu ve kelime kelime çözülmüş üç örnek cümle. Ücretsiz İ'râb Motoru ile dene.";
fs.writeFileSync(path.join(OUT_DIR, 'arapca-irab-nasil-yapilir.html'), pageShell({
  slug: 'arapca-irab-nasil-yapilir.html', title: "Arapça İ'râb Nasıl Yapılır? Adım Adım, Örneklerle", desc: irDesc,
  eyebrow: 'Nahiv', h1: "Arapça i'râb nasıl yapılır?",
  lead: "Her kelimede dört soru sor: Türü ne, görevi ne, hâli ne, alameti ne?",
  jsonLd: guideLd('arapca-irab-nasil-yapilir.html', "Arapça İ'râb Nasıl Yapılır?", irDesc, irFaq),
  bodyHtml: `  <h2>Dört adım</h2>
  <ol>
    <li><strong>Türünü bul.</strong> Kelime isim mi, fiil mi, harf mi? Harflerin hepsi mebnîdir, sonları değişmez.</li>
    <li><strong>Görevini bul.</strong> Fâil mi, mef'ûl mü, mübtedâ mı, haber mi? Bunun için önce cümlenin anlamını kur.</li>
    <li><strong>Hâlini söyle.</strong> Görev hâli belirler: fâil merfû, mef'ûlün bih mansûb, muzâfun ileyh mecrûrdur.</li>
    <li><strong>Alametini göster.</strong> Hâl hangi işaretle belli oluyor? Damme, fetha, kesre ya da onların yerine geçen bir harf.</li>
  </ol>
  <h2>İ'râb alametleri</h2>
  <div class="guide-tbl-wrap"><table class="guide-tbl"><thead><tr><th>Kelime türü</th><th>Ref'</th><th>Nasb</th><th>Cer</th></tr></thead><tbody>
    <tr><td>Müfred isim</td><td>Damme</td><td>Fetha</td><td>Kesre</td></tr>
    <tr><td>Müsennâ</td><td>Elif</td><td>Yâ</td><td>Yâ</td></tr>
    <tr><td>Cem'-i müzekker sâlim</td><td>Vâv</td><td>Yâ</td><td>Yâ</td></tr>
    <tr><td>Cem'-i müennes sâlim</td><td>Damme</td><td>Kesre</td><td>Kesre</td></tr>
    <tr><td>Beş isim (muzâf iken)</td><td>Vâv</td><td>Elif</td><td>Yâ</td></tr>
    <tr><td>Gayr-i munsarif</td><td>Damme</td><td>Fetha</td><td>Fetha (el takısı almamış ve muzâf değilse)</td></tr>
  </tbody></table></div>
  <h2>Çözülmüş örnekler</h2>
  ${irEx.map(([ar, tr, rows]) => `<h3 class="guide-ar" lang="ar" dir="rtl">${ar}</h3>
  <p>${esc(tr)}</p>
  <div class="guide-tbl-wrap"><table class="guide-tbl"><thead><tr><th>Kelime</th><th>İ'râbı</th><th>Türkçesi</th></tr></thead><tbody>
    ${rows.map(([w, i, t]) => `<tr><td class="guide-ar" lang="ar" dir="rtl">${w}</td><td class="guide-ar" style="font-size:18px" lang="ar" dir="rtl">${i}</td><td>${esc(t)}</td></tr>`).join('\n    ')}
  </tbody></table></div>`).join('\n  ')}
  <div class="guide-cta"><div><strong>Kendi cümleni dene</strong><p>İ'râb Motoru ücretsizdir. Yapay zekâ ile çalışır; sonucu bir nahiv kaynağından kontrol et.</p></div><a class="guide-cta-btn" href="https://tumerkancimen.com/irab-motoru/">İ'râb Motoru'nu aç →</a></div>
  <h2>Sık yapılan hatalar</h2>
  <ul>
    <li><strong>Cümleyi anlamadan i'râba başlamak.</strong> Görev anlamdan çıkar.</li>
    <li><strong>Cem'-i müennes sâlime nasbda fetha vermek.</strong> Alameti kesredir: <span class="guide-ar" lang="ar" dir="rtl">رَأَيْتُ الطَّالِبَاتِ</span></li>
    <li><strong>Mebnî kelimeye görünen alamet aramak.</strong> Zamirler ve işaret isimlerinin çoğu mahallen i'râb alır.</li>
  </ul>
  ${faqBlock(irFaq)}`
}), 'utf8');

// 6) rehber/index.html
const idxHtml = pageShell({
  slug: 'index.html',
  title: 'Arapça Belâgat ve YDS/YÖKDİL Rehberleri — Tümerkan Çimen',
  desc: 'Arapça belâgat sanatları, YDS/YÖKDİL en sık çıkan edat ve bağlaçlar ile 17 temel dil bilgisi konusunun ücretsiz, örnekli ve İ\'râb Motoru bağlantılı özet rehberleri.',
  eyebrow: 'Aibic Bilgi Merkezi',
  h1: 'Arapça Belâgat ve YDS/YÖKDİL Rehberleri',
  lead: 'Doğrudan etkileşimli Aibic araçlarının gerçek veri tabanlarından üretilen, hızlı taranabilir ve arama motorları için yapılandırılmış çalışma rehberleri.',
  backHref: '../index.html',
  backLabel: '← Tümerkan Çimen',
  jsonLd: {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Arapça Belâgat ve YDS/YÖKDİL Rehberleri',
    url: 'https://tumerkancimen.com/rehber/',
    inLanguage: ['tr', 'ar'],
    author: personRef
  },
  bodyHtml: `  <div class="guide-grid" style="margin-top:8px">
    <a class="guide-card" href="belagat-sanatlari.html">
      <span style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-bright)">Meânî · Beyân · Bedî‘</span>
      <strong style="font-family:var(--serif);font-size:24px;color:var(--ink)">Arapça Belâgat Sanatları Rehberi</strong>
      <p style="margin:0;font-size:15px">Teşbîh, istiâre, kinâye, mecâz-ı mürsel, tıbâk, cinâs, fesâhat ve diğer temel kavramların örnekli özeti.</p>
      <span class="guide-mini-link" style="width:fit-content;margin-top:4px">Rehberi aç →</span>
    </a>
    <a class="guide-card" href="yds-arapca-edatlar-baglaclar.html">
      <span style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-bright)">Gerçek Sınav Frekansları</span>
      <strong style="font-family:var(--serif);font-size:24px;color:var(--ink)">YDS / YÖKDİL Edatlar, Bağlaçlar ve Fiiller</strong>
      <p style="margin:0;font-size:15px">En sık çıkan 35 harf-i cerli fiil, 35 edat/harf-i cer ve 30 bağlacın sıklık sıralamalı tablosu.</p>
      <span class="guide-mini-link" style="width:fit-content;margin-top:4px">Rehberi aç →</span>
    </a>
    <a class="guide-card" href="yds-arapca-dilbilgisi-ozeti.html">
      <span style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-bright)">Nahiv &amp; Sarf</span>
      <strong style="font-family:var(--serif);font-size:24px;color:var(--ink)">YDS / YÖKDİL 17 Dil Bilgisi Konusu Özeti</strong>
      <p style="margin:0;font-size:15px">İnne ve kâne kardeşlerinden sayılara, şart üslubundan meçhul çatıya 17 çekirdek gramer konusu ve ipuçları.</p>
      <span class="guide-mini-link" style="width:fit-content;margin-top:4px">Rehberi aç →</span>
    </a>
    <a class="guide-card" href="ucretsiz-yds-arapca-deneme.html">
      <span style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-bright)">Deneme</span>
      <strong style="font-family:var(--serif);font-size:24px;color:var(--ink)">Ücretsiz YDS Arapça Deneme</strong>
      <p style="margin:0;font-size:15px">80 soruluk süreli deneme, açıklamalı soru bankası ve denemeden yararlanma yolu.</p>
      <span class="guide-mini-link" style="width:fit-content;margin-top:4px">Rehberi aç →</span>
    </a>
    <a class="guide-card" href="arapca-irab-nasil-yapilir.html">
      <span style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-bright)">Nahiv</span>
      <strong style="font-family:var(--serif);font-size:24px;color:var(--ink)">Arapça İ'râb Nasıl Yapılır?</strong>
      <p style="margin:0;font-size:15px">Dört adımda yöntem, i'râb alametleri tablosu ve çözülmüş üç cümle.</p>
      <span class="guide-mini-link" style="width:fit-content;margin-top:4px">Rehberi aç →</span>
    </a>
    <div class="guide-card" style="border-color:rgba(var(--gold-rgb), .28);background:rgba(var(--gold-rgb), .06)">
      <span style="font-size:12px;letter-spacing:.1em;text-transform:uppercase;color:var(--gold-bright)">Etkileşimli Ekosistem</span>
      <strong style="font-family:var(--serif);font-size:24px;color:var(--ink)">8 Aibic Web Aracı</strong>
      <p style="margin:0;font-size:15px">Rehberlerdeki her Arapça örneği tek tıkla İ'râb Motoru'nda çözümleyin veya ilgili çalışma aracına geçin.</p>
      <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:4px">
        <a class="guide-mini-link" href="https://tumerkancimen.com/yds-yokdil-arapca/">YDS Arapça</a>
        <a class="guide-mini-link" href="https://tumerkancimen.com/irab-motoru/">İ'râb Motoru</a>
        <a class="guide-mini-link" href="../belagat/">Belâgat</a>
        <a class="guide-mini-link" href="../lehce/">Lehçe</a>
        <a class="guide-mini-link" href="../harita/">Harita</a>
        <a class="guide-mini-link" href="../fark/">Mâ'l-fark</a>
        <a class="guide-mini-link" href="../tarifat/">Ta'rîfât</a>
      </div>
    </div>
  </div>`
});
fs.writeFileSync(path.join(OUT_DIR, 'index.html'), idxHtml, 'utf8');

console.log('Rehber sayfaları üretildi:', {
  belagatTerms: GLOSSARY.filter((x) => belCats.includes(x.cat)).length,
  fiil: topFiil.length,
  edat: topEdat.length,
  bag: topBag.length,
  grammarTopics: G.length
});
