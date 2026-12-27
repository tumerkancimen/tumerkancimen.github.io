#!/usr/bin/env node
// Binbir Kelime değişince çalıştır: node scripts/binbir-surum.mjs   (CI: --kontrol)
// varlik: resim, ses ve yazı tiplerinin özeti. Android uygulaması yalnız varlıkları aynıysa yeni oyunu kendi indirir.
// SURUM : sayfanın özeti; değişince internetsiz kopya yenilenir.
import { createHash } from 'node:crypto';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
const K = fileURLToPath(new URL('../binbir-kelime/', import.meta.url)), P = K + 'index.html', S = K + 'sw.js';
const eski = readFileSync(P, 'utf8'), sw = readFileSync(S, 'utf8');
const dosya = [...['img', 'ses'].flatMap(d => readdirSync(K + d).filter(f => !f.startsWith('.')).map(f => `${d}/${f}`)),
  ...new Set([...eski.matchAll(/url\((\.\.\/assets\/fonts\/[\w-]+\.woff2)\)/g)].map(m => m[1]))].sort();
const h = createHash('sha256');
for (const f of dosya) h.update(f + '\0').update(createHash('sha256').update(readFileSync(K + f)).digest());
const META = /<meta name="varlik" content="[^"]*">/, SUR = /const SURUM='binbir-[^']*'/;
if (!META.test(eski) || !SUR.test(sw)) throw new Error('varlik ya da SURUM satırı bulunamadı');
const yeni = eski.replace(META, `<meta name="varlik" content="${h.digest('hex').slice(0, 12)}">`);
const yeniSw = sw.replace(SUR, `const SURUM='binbir-${createHash('sha256').update(yeni).digest('hex').slice(0, 8)}'`);
if (process.argv.includes('--kontrol')) {
  if (yeni !== eski || yeniSw !== sw) { console.error('Sürüm bilgisi eski. Çalıştır: node scripts/binbir-surum.mjs'); process.exit(1); }
  console.log('Binbir Kelime sürüm bilgisi güncel.');
} else { writeFileSync(P, yeni); writeFileSync(S, yeniSw); console.log(yeni.match(META)[0], yeniSw.match(SUR)[0]); }
