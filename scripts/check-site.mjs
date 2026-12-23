#!/usr/bin/env node
// tumerkancimen.github.io — Otomatik site bütünlük denetimi
// - JS sözdizimi (assets/, belagat/, lehce/, harita/, scripts/)
// - i18n JSON geçerliliği
// - sitemap.xml yerel dosya eşleşmesi
// - HTML JSON-LD geçerliliği
// - HTML yerel göreli href/src kırık link kontrolü
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const EXTERNAL_PROJECT_PREFIXES = ['/yds-yokdil-arapca/', '/irab-motoru/'];
const errors = [];
const ok = (msg) => console.log('  OK:', msg);
const fail = (msg) => { errors.push(msg); console.error('  HATA:', msg); };

function walk(dir, filterFn, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const ent of fs.readdirSync(dir, { withFileTypes: true })) {
    if (ent.name === '.git' || ent.name === 'node_modules') continue;
    const p = path.join(dir, ent.name);
    if (ent.isDirectory()) walk(p, filterFn, out);
    else if (filterFn(p)) out.push(p);
  }
  return out;
}

// 1. JS sözdizimi
console.log('1) JS sözdizimi kontrolü');
const jsDirs = ['assets', 'belagat', 'lehce', 'harita', 'fark', 'aruz', 'tarifat', 'scripts'];
let jsCount = 0;
for (const d of jsDirs) {
  for (const f of walk(path.join(ROOT, d), (p) => /\.(js|mjs)$/.test(p))) {
    jsCount++;
    try {
      execFileSync(process.execPath, ['--check', f], { stdio: 'pipe' });
    } catch (e) {
      fail(`${path.relative(ROOT, f)}: ${e.stderr ? e.stderr.toString().trim() : e.message}`);
    }
  }
}
ok(`${jsCount} JS/MJS dosyası kontrol edildi`);

// 2. i18n JSON kontrolü
console.log('2) i18n JSON kontrolü');
let jsonCount = 0;
for (const relDir of ['assets/i18n', 'belagat/i18n', 'lehce/i18n', 'harita/i18n']) {
  for (const f of walk(path.join(ROOT, relDir), (p) => p.endsWith('.json'))) {
    jsonCount++;
    try {
      JSON.parse(fs.readFileSync(f, 'utf8'));
    } catch (e) {
      fail(`${path.relative(ROOT, f)} geçersiz JSON: ${e.message}`);
    }
  }
}
try {
  JSON.parse(fs.readFileSync(path.join(ROOT, 'assets/shared-manifest.json'), 'utf8'));
  jsonCount++;
} catch (e) {
  fail(`assets/shared-manifest.json geçersiz JSON: ${e.message}`);
}
ok(`${jsonCount} JSON dosyası doğrulandı`);

// 3. sitemap.xml doğrulama
console.log('3) sitemap.xml kontrolü');
const sitemap = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8');
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
let locOk = 0;
for (const loc of locs) {
  if (!loc.startsWith('https://tumerkancimen.com/')) {
    fail(`Beklenmeyen sitemap URL: ${loc}`);
    continue;
  }
  const urlPath = loc.replace('https://tumerkancimen.com', '');
  if (EXTERNAL_PROJECT_PREFIXES.some((px) => urlPath.startsWith(px))) {
    locOk++;
    continue;
  }
  const rel = urlPath.replace(/^\/+/, '');
  let target = path.join(ROOT, rel);
  if (!rel || urlPath.endsWith('/')) target = path.join(target, 'index.html');
  if (!fs.existsSync(target)) fail(`sitemap.xml kırık hedef: ${loc} -> ${path.relative(ROOT, target)}`);
  else locOk++;
}
ok(`${locOk}/${locs.length} sitemap URL doğrulandı`);

// 4. HTML JSON-LD ve göreli iç link kontrolü
console.log('4) HTML JSON-LD ve yerel bağlantı kontrolü');
const htmlFiles = walk(ROOT, (p) => p.endsWith('.html'));
let ldOk = 0;
let linkCount = 0;
for (const f of htmlFiles) {
  const relFile = path.relative(ROOT, f);
  const raw = fs.readFileSync(f, 'utf8');
  const dir = path.dirname(f);

  // JSON-LD
  const ldRe = /<script\b[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let lm;
  while ((lm = ldRe.exec(raw)) !== null) {
    try {
      JSON.parse(lm[1].trim());
      ldOk++;
    } catch (e) {
      fail(`${relFile} geçersiz JSON-LD: ${e.message}`);
    }
  }

  // Yerel href/src kontrolü (yorumları ve <script> gövdelerini temizleyerek)
  const stripped = raw
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, (tag) => {
      const srcM = tag.match(/<script\b[^>]*\bsrc\s*=\s*["']([^"']+)["']/i);
      return srcM ? `<script src="${srcM[1]}"></script>` : '';
    });
  const attrRe = /\b(?:href|src)\s*=\s*["']([^"']+)["']/gi;
  let am;
  while ((am = attrRe.exec(stripped)) !== null) {
    const val = am[1].trim();
    if (!val || /^(https?:|mailto:|tel:|data:|blob:|javascript:|#|\/\/)/i.test(val)) continue;
    const clean = val.split('#')[0].split('?')[0];
    if (!clean) continue;
    if (clean.startsWith('/')) {
      if (EXTERNAL_PROJECT_PREFIXES.some((px) => clean.startsWith(px))) continue;
      let t = path.join(ROOT, clean.replace(/^\/+/, ''));
      if (clean.endsWith('/')) t = path.join(t, 'index.html');
      linkCount++;
      if (!fs.existsSync(t)) fail(`${relFile} kırık kök link: ${val}`);
    } else {
      let t = path.resolve(dir, clean);
      if (clean.endsWith('/')) t = path.join(t, 'index.html');
      else if (fs.existsSync(t) && fs.statSync(t).isDirectory()) t = path.join(t, 'index.html');
      linkCount++;
      if (!fs.existsSync(t)) fail(`${relFile} kırık göreli link: ${val}`);
    }
  }
}
ok(`${htmlFiles.length} HTML dosyası, ${ldOk} JSON-LD bloğu ve ${linkCount} yerel link kontrol edildi`);

if (errors.length) {
  console.error(`\nToplam ${errors.length} hata bulundu.`);
  process.exit(1);
}
console.log('\nTüm site kontrolleri başarıyla geçti.');
