#!/usr/bin/env python3
"""aibic merkez sayfasını (aibic/index.html) gonderiler.json'dan günceller.

Kullanım (depo kökünden):
    python3 aibic/uret.py            # index.html'i yeniden yazar
    python3 aibic/uret.py --kontrol  # yalnız denetler; güncel değilse 1 ile çıkar

Yeni gönderi eklemek: gonderiler.json dizisinin EN ÜSTÜNE bir kayıt ekle,
sonra bu betiği çalıştır. Sayaçları elle değiştirme; betik hesaplar.

Kayıt alanları:
    tarih        "2026-12-13" (zorunlu)
    tur          "Karusel" | "Reels" (zorunlu)
    kategori     "arac" | "yds" | "edebiyat" (zorunlu)
    baslik       başlık; Arapça kısım <span class="ar" lang="ar" dir="rtl">…</span> (zorunlu)
    aciklama     bir iki cümle (isteğe bağlı)
    baglantilar  [{"ad": "...", "url": "https://..."}] (isteğe bağlı; site içi bağlantı ../ ile başlar)
    instagram    gönderinin Instagram adresi (zorunlu)
"""
import html
import json
import re
import sys
from pathlib import Path

KOK = Path(__file__).resolve().parent.parent
VERI = KOK / "aibic" / "gonderiler.json"
SAYFA = KOK / "aibic" / "index.html"
ARACLAR = [KOK / "araclar.html", KOK / "en" / "araclar.html", KOK / "ar" / "araclar.html"]

KATEGORILER = {"arac", "yds", "edebiyat"}
TURLER = {"Karusel", "Reels"}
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


def bolge_degistir(metin, ad, icerik):
    desen = re.compile(rf"(<!-- {ad}:BASLA -->).*?(\n[ \t]*<!-- {ad}:BITIR -->)", re.S)
    if not desen.search(metin):
        hata(f"index.html'de {ad} işaretleri bulunamadı")
    return desen.sub(lambda m: m.group(1) + "\n" + icerik + m.group(2), metin)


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
    yeni, sayac = uret()
    eski = SAYFA.read_text(encoding="utf-8")
    if "--kontrol" in sys.argv:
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
