#!/usr/bin/env node
// Ortak Aibic varlıklarını (JS + tc-walnut.css) kardeş repolar arasında eşitler veya sapma kontrolü yapar.
// Kullanım:
//   node scripts/sync-shared.mjs --check -> kardeş repolar mevcutsa sapma denetler
//   node scripts/sync-shared.mjs --sync  -> kanonik dosyaları kardeş repolara kopyalar
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PARENT = path.resolve(ROOT, '..');
const MANIFEST_PATH = path.join(ROOT, 'assets', 'shared-manifest.json');
const DO_SYNC = process.argv.includes('--sync');

const manifest = JSON.parse(fs.readFileSync(MANIFEST_PATH, 'utf8'));

function applyTransform(content, transform) {
  if (transform === 'css-parent-fonts') {
    return content.replace(/url\(fonts\//g, 'url(../fonts/');
  }
  return content;
}

let checked = 0;
let drifted = 0;
let synced = 0;

for (const entry of manifest.files) {
  const srcPath = path.join(ROOT, entry.canonical);
  if (!fs.existsSync(srcPath)) {
    console.error(`HATA: Kanonik dosya eksik: ${entry.canonical}`);
    process.exit(1);
  }
  const srcRaw = fs.readFileSync(srcPath, 'utf8');
  const expected = applyTransform(srcRaw, entry.transform);

  for (const [repo, relTarget] of Object.entries(entry.targets)) {
    const repoDir = path.join(PARENT, repo);
    if (!fs.existsSync(repoDir)) {
      console.log(`ATLA: Kardeş repo bulunamadı: ${repo} (${entry.canonical})`);
      continue;
    }
    const dstPath = path.join(repoDir, relTarget);
    const dstExists = fs.existsSync(dstPath);
    const dstRaw = dstExists ? fs.readFileSync(dstPath, 'utf8') : null;
    checked++;
    if (dstRaw === expected) {
      console.log(`  OK: ${entry.canonical} == ${repo}/${relTarget}`);
    } else if (DO_SYNC) {
      fs.mkdirSync(path.dirname(dstPath), { recursive: true });
      fs.writeFileSync(dstPath, expected, 'utf8');
      synced++;
      console.log(`  EŞİTLENDİ: ${entry.canonical} -> ${repo}/${relTarget}`);
    } else {
      drifted++;
      console.error(`  SAPMA: ${entry.canonical} != ${repo}/${relTarget}`);
    }
  }
}

if (DO_SYNC) {
  console.log(`\nEşitleme tamamlandı: ${synced} dosya güncellendi (${checked} kontrol).`);
  process.exit(0);
}
if (drifted > 0) {
  console.error(`\nToplam ${drifted} ortak dosyada sapma var! Düzeltmek için: node scripts/sync-shared.mjs --sync`);
  process.exit(1);
}
console.log(`\nOrtak varlık kontrolü OK (${checked} eşleşme, 0 sapma).`);
