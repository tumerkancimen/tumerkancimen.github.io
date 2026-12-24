#!/usr/bin/env python3
"""aibic merkez sayfasını (aibic/index.html) gonderiler.json'dan günceller.

Kullanım (depo kökünden):
    python3 aibic/uret.py            # index.html'i yeniden yazar
    python3 aibic/uret.py --kontrol  # yalnız denetler; güncel değilse 1 ile çıkar
    python3 aibic/uret.py --panelden # panelde yayımlanan yeni gönderileri JSON'a da ekler

Yeni gönderiler sayfaya canli.js ile, tanıttıkları araçlar araclar.html'e
assets/araclar-canli.js ile panelden canlı gelir. --panelden onları kalıcı
listelere de yazar (arama motorları ve panelin kapalı olduğu anlar için).
Sayaçları elle değiştirme; betik üç dildeki araclar.html'inkini de hesaplar.

Kayıt alanları:
    tarih        "2026-12-13" (zorunlu)
    tur          "Karusel" | "Reels" | "Görsel" (zorunlu)
    kategori     "arac" | "yds" | "edebiyat" (zorunlu)
    baslik       başlık; Arapça kısım <span class="ar" lang="ar" dir="rtl">…</span> (zorunlu)
    aciklama     bir iki cümle (isteğe bağlı)
    baglantilar  [{"ad": "...", "url": "https://..."}] (isteğe bağlı; site içi bağlantı ../ ile başlar)
    instagram    gönderinin Instagram adresi (zorunlu)
    youtube      aynı videonun YouTube kimliği (isteğe bağlı; yoksa Instagram oynatıcısı açılır)
"""
import html
import json
import re
import sys
import urllib.request
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
VERI = KOK / "aibic" / "gonderiler.json"
SAYFA = KOK / "aibic" / "index.html"
ARACLAR = [KOK / "araclar.html", KOK / "en" / "araclar.html", KOK / "ar" / "araclar.html"]

KATEGORILER = {"arac", "yds", "edebiyat"}
TURLER = {"Karusel", "Reels", "Görsel"}
PANEL = "https://panel.tumerkancimen.com/api/public/gonderiler"
ARAPCA = re.compile(r"[\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff]+"
                    r"(?:\s+[\u0600-\u06ff\u0750-\u077f\ufb50-\ufdff\ufe70-\ufeff]+)*")
AYLAR = ["Ocak", "Şubat", "Mart", "Nisan", "Mayıs", "Haziran", "Temmuz",
         "Ağustos", "Eylül", "Ekim", "Kasım", "Aralık"]


def hata(mesaj):
    sys.exit(f"HATA: {mesaj}")


def tarih_yazi(iso, yil_goster):
    y, a, g = (int(x) for x in iso.split("-"))
    s = f"{g} {AYLAR[a - 1]}"
    return f"{s} {y}" if yil_goster else s


def denetle(kayitlar):
    for i, k in enumerate(kayitlar, 1):
        yer = f"{i}. kayıt ({k.get('baslik', '?')[:40]})"
        for alan in ("tarih", "tur", "kategori", "baslik", "instagram"):
            if not k.get(alan):
                hata(f"{yer}: '{alan}' alanı eksik")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", k["tarih"]):
            hata(f"{yer}: tarih YYYY-AA-GG olmalı")
        if k["kategori"] not in KATEGORILER:
            hata(f"{yer}: kategori {sorted(KATEGORILER)} içinden biri olmalı")
        if k["tur"] not in TURLER:
            hata(f"{yer}: tur {sorted(TURLER)} içinden biri olmalı")
        if not k["instagram"].startswith("https://www.instagram.com/"):
            hata(f"{yer}: instagram adresi https://www.instagram.com/ ile başlamalı")
        if k.get("youtube") and not re.fullmatch(r"[\w-]{11}", k["youtube"]):
            hata(f"{yer}: youtube 11 karakterlik video kimliği olmalı")
        for b in k.get("baglantilar", []):
            if not b.get("ad") or not b.get("url"):
                hata(f"{yer}: her bağlantının 'ad' ve 'url' alanı olmalı")
    adresler = [k["instagram"] for k in kayitlar]
    tekrar = {a for a in adresler if adresler.count(a) > 1}
    if tekrar:
        hata(f"aynı Instagram gönderisi iki kez var: {', '.join(sorted(tekrar))}")


def baglanti(url, ad, sinif):
    ad = html.escape(ad, quote=False)
    url = html.escape(url)
    if url.startswith("http"):
        return (f'<a class="ab-btn {sinif}" href="{url}" target="_blank" '
                f'rel="noopener noreferrer">{ad} ↗</a>')
    return f'<a class="ab-btn {sinif}" href="{url}">{ad} →</a>'


def oynat(k):
    yt = k.get("youtube")
    if yt:
        adres, veri = f"https://www.youtube.com/shorts/{yt}", f'data-yt="{yt}"'
    else:
        kod = re.search(r"/(?:p|reel)/([\w-]+)", k["instagram"]).group(1)
        adres, veri = html.escape(k["instagram"]), f'data-ig="{kod}"'
    return (f'<a class="ab-btn ab-btn-play" href="{adres}" {veri} target="_blank" '
            f'rel="noopener noreferrer">Oynat ▶</a>')


def kart(k, yil_goster, girinti):
    p = " " * girinti
    ig_ad = "Reels" if k["tur"] == "Reels" else "Gönderi"
    satirlar = [
        f'{p}<li class="ab-post" data-ab-cat="{k["kategori"]}">',
        f'{p}  <div class="ab-meta"><time datetime="{k["tarih"]}">'
        f'{tarih_yazi(k["tarih"], yil_goster)}</time><span class="tool-cat">{k["tur"]}</span></div>',
        f'{p}  <h3 class="ab-title">{k["baslik"]}</h3>',
    ]
    if k.get("aciklama"):
        satirlar.append(f'{p}  <p class="ab-desc">{k["aciklama"]}</p>')
    satirlar.append(f'{p}  <div class="ab-links">')
    if k["tur"] == "Reels":
        satirlar.append(f"{p}    {oynat(k)}")
    for b in k.get("baglantilar", []):
        satirlar.append(f'{p}    {baglanti(b["url"], b["ad"], "ab-btn-main")}')
    satirlar.append(f'{p}    {baglanti(k["instagram"], ig_ad, "ab-btn-ig")}')
    satirlar.append(f"{p}  </div>")
    satirlar.append(f"{p}</li>")
    return "\n".join(satirlar)


def arac_sayisi():
    sayilar = []
    for yol in ARACLAR:
        if yol.exists():
            sayilar.append(len(re.findall(r'class="tool-card', yol.read_text(encoding="utf-8"))))
    if len(set(sayilar)) > 1:
        print(f"UYARI: araç seçkisi dilleri eşit değil (TR/EN/AR: {sayilar}). "
              "Yeni aracı en/araclar.html ve ar/araclar.html'e de ekle.", file=sys.stderr)
    return sayilar[0] if sayilar else 0


def arac_sayaclari(metin):
    """araclar.html'deki süzgeç sayaçlarını ve üstteki toplamı kartlardan hesaplar."""
    gruplar = re.findall(r'class="tool-card" data-tool-cat="(\w+)"', metin)

    def say(m):
        n = len(gruplar) if m.group(2) == "all" else gruplar.count(m.group(2))
        return f"{m.group(1)}{n}{m.group(3)}"

    metin = re.sub(r'(data-filter="(\w+)"[^>]*>[^<]*<span class="filter-count">)\d+(<)', say, metin)
    return re.sub(r'(class="subpage-meta-chip">)\d+', lambda m: f"{m.group(1)}{len(gruplar)}", metin)


def arac_karti(a, dil):
    ic = a["url"].startswith("https://tumerkancimen.com/")
    adres = a["url"]
    if ic:
        adres = ("" if dil == "tr" else "../") + adres.removeprefix("https://tumerkancimen.com/")
    ok = {(True, True): "←", (True, False): "→", (False, True): "↖", (False, False): "↗"}[ic, dil == "ar"]
    hedef = "" if ic else ' target="_blank" rel="noopener noreferrer"'
    m = {k: html.escape(v, quote=False) for k, v in a[dil].items()}
    return f'''        <a class="tool-card" data-tool-cat="{a["grup"]}" href="{html.escape(adres)}"{hedef}>
          <div>
            <div class="tool-head"><span class="tool-name">{m["ad"]}</span><span class="tool-ext" aria-hidden="true">{ok}</span></div>
            <p class="tool-desc" style="margin: 8px 0 0">{m["aciklama"]}</p>
          </div>
          <div class="tool-foot"><span>{m["yapan"]}</span><span class="tool-cat">{m["etiket"]}</span></div>
        </a>

'''


def araclari_ekle(gelen):
    """Panelden gelen araç kartlarını üç dildeki araclar.html'e, grubunun başına yazar."""
    eklenen = 0
    for yol, dil in zip(ARACLAR, ("tr", "en", "ar")):
        metin = yol.read_text(encoding="utf-8")
        for g in reversed(gelen):
            for a in g.get("araclar", []):
                yerel = a["url"].removeprefix("https://tumerkancimen.com/")
                if re.search(rf'href="(?:\.\./)?{re.escape(html.escape(yerel))}"', metin):
                    continue
                yer = metin.find(f'        <a class="tool-card" data-tool-cat="{a["grup"]}"')
                if yer < 0:
                    hata(f"{yol.name}: '{a['grup']}' grubu yok")
                metin = metin[:yer] + arac_karti(a, dil) + metin[yer:]
                eklenen += dil == "tr"
        yol.write_text(arac_sayaclari(metin), encoding="utf-8")
    print(f"Araç seçkisine {eklenen} yeni araç eklendi.")


def bolge_degistir(metin, ad, icerik):
    desen = re.compile(rf"(<!-- {ad}:BASLA -->).*?(\n[ \t]*<!-- {ad}:BITIR -->)", re.S)
    if not desen.search(metin):
        hata(f"index.html'de {ad} işaretleri bulunamadı")
    return desen.sub(lambda m: m.group(1) + "\n" + icerik + m.group(2), metin)


def panelden_ekle():
    """Panelin yayımladığı, listede olmayan gönderileri gonderiler.json'un üstüne ekler."""
    istek = urllib.request.Request(PANEL, headers={"User-Agent": "aibic-uret"})
    with urllib.request.urlopen(istek, timeout=20) as yanit:
        gelen = json.load(yanit)["gonderiler"]
    kayitlar = json.loads(VERI.read_text(encoding="utf-8"))
    mevcut = {k["instagram"] for k in kayitlar}

    def metin(s):
        return ARAPCA.sub(lambda m: f'<span class="ar" lang="ar" dir="rtl">{m.group(0)}</span>',
                          html.escape(s, quote=False))

    yeni = []
    for g in gelen:
        if g["instagram"] in mevcut:
            continue
        k = {"tarih": g["tarih"], "tur": g["tur"], "kategori": g["kategori"], "baslik": metin(g["baslik"])}
        if g.get("aciklama"):
            k["aciklama"] = metin(g["aciklama"])
        if g.get("baglantilar"):
            k["baglantilar"] = g["baglantilar"]
        k["instagram"] = g["instagram"]
        if g.get("youtube"):
            k["youtube"] = g["youtube"]
        yeni.append(k)
    if yeni:
        kayitlar = yeni + kayitlar
        denetle(kayitlar)
        VERI.write_text(json.dumps(kayitlar, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    print(f"Panelden {len(yeni)} yeni gönderi eklendi.")
    araclari_ekle(gelen)


def uret():
    kayitlar = json.loads(VERI.read_text(encoding="utf-8"))
    denetle(kayitlar)
    # En yeni en üstte; aynı gündekiler dosyadaki sırasını korur.
    kayitlar = sorted(kayitlar, key=lambda k: k["tarih"], reverse=True)
    yil_goster = len({k["tarih"][:4] for k in kayitlar}) > 1

    son_tarih = kayitlar[0]["tarih"]
    sonlar = [k for k in kayitlar if k["tarih"] == son_tarih]

    sayac = {
        "toplam": len(kayitlar),
        "arac": sum(k["kategori"] == "arac" for k in kayitlar),
        "yds": sum(k["kategori"] == "yds" for k in kayitlar),
        "edebiyat": sum(k["kategori"] == "edebiyat" for k in kayitlar),
        "araclar": arac_sayisi(),
        "son-tarih": tarih_yazi(son_tarih, True),
    }

    metin = SAYFA.read_text(encoding="utf-8")
    metin = bolge_degistir(metin, "SON", "\n\n".join(kart(k, yil_goster, 6) for k in sonlar))
    metin = bolge_degistir(metin, "GONDERILER", "\n\n".join(kart(k, yil_goster, 6) for k in kayitlar))
    for ad, deger in sayac.items():
        desen = re.compile(rf'(data-sayac="{ad}">)[^<]*(<)')
        if not desen.search(metin):
            hata(f'index.html\'de data-sayac="{ad}" bulunamadı')
        metin = desen.sub(lambda m: f"{m.group(1)}{deger}{m.group(2)}", metin)
    return metin, sayac


def main():
    if "--panelden" in sys.argv:
        panelden_ekle()
    kontrol = "--kontrol" in sys.argv
    for yol in ARACLAR:
        once = yol.read_text(encoding="utf-8")
        sonra = arac_sayaclari(once)
        if sonra != once:
            if kontrol:
                sys.exit(f"{yol.relative_to(KOK)} sayaçları kartlarla uyuşmuyor. Çalıştır: python3 aibic/uret.py")
            yol.write_text(sonra, encoding="utf-8")
    yeni, sayac = uret()
    eski = SAYFA.read_text(encoding="utf-8")
    if kontrol:
        if yeni != eski:
            sys.exit("aibic/index.html, gonderiler.json ile uyuşmuyor. "
                     "Çalıştır: python3 aibic/uret.py")
        print(f"Tamam: {sayac['toplam']} gönderi, sayfa güncel.")
        return
    SAYFA.write_text(yeni, encoding="utf-8")
    print(f"aibic/index.html yazıldı: {sayac['toplam']} gönderi "
          f"(araç {sayac['arac']}, YDS {sayac['yds']}, edebiyat {sayac['edebiyat']}), "
          f"araç seçkisi {sayac['araclar']}, son gönderi {sayac['son-tarih']}.")


if __name__ == "__main__":
    main()
