---
name: "hizli-makale-okuma"
description: "Akademik metne (ödev, makale, tez bölümü) hızlı ilk okuma: katkı, yöntem ve delil gücü, iddia disiplini. Rapor üretir, kısa sürer. 'Hızlı oku', 'teslimden önce bir bak' denince kullan."
---

# Hızlı makale okuma

Kaynak ve lisans: Bu skill, Claes Bäckman'ın `review-paper-light` skill'inin (github.com/claesbackman/AI-research-feedback, MIT lisansı) Türkçe ve Arapça beşerî bilim metinlerine uyarlamasıdır. Orijinal ekonomi makaleleri, LaTeX ve ikinci bir ajan içindir; burada kimlik tespiti ve nedensellik soruları metin çözümlemesi ve delil gücü soruları olarak değiştirildi, ajanlar kaldırıldı.

Amaç: kısa bir sürede metnin teslime hazır olup olmadığını, katkısının ne olduğunu ve en zayıf noktalarını görmek. Yazım ve tutarlılık için `makale-yazim-tutarlilik-kontrolu`, tam hakem incelemesi için `hakem-incelemesi` kullanılır.

## Ortak kurallar

- Kullanıcının seçtiği eser, yazar, kaynak ve konuyu sormadan değiştirme. Kendinden kaynak, künye, sayfa numarası, âyet, hadis veya beyit ekleme. Eksik gördüğün literatür için yalnızca araştırılacak başlığı yaz ve 'doğrulanmamış öneri' diye etiketle.
- Arapça metne (âyet, hadis, şiir, klasik alıntı) dokunma. Şüpheni 'kaynağından doğrulanmalı' diye işaretle.
- Önceki yazım ve tutarlılık raporlarını, hoca yorumlarını ve eski taslakları incelemene karıştırma. Yalnızca canlı metne bak; yorum balonu, değişiklik izi ve üstü çizili metni yok say.
- Her bulgu metinden birebir alıntı ve konumla desteklenir. Alıntılayamadığını yazma.
- Çalışmanın literatürdeki özgünlüğünü kendi bilginle yargılama. Yalnızca metnin kendi kaynakçasında ve literatür taramasında bulduklarından konuş; kendi bilginden bir şey söylersen `[DOĞRULANMAMIŞ - yazar teyit etmeli]` yaz, künye uydurma.
- Ajan başlatma; iki merceği sırayla kendin uygula. Kullanıcı ayrı ajan isterse yalnızca Sonnet veya Haiku kullan ve başlamadan önce sor.
- Kullanıcının dosyası orijinaldir; üzerine yazma.

## Aşama 1: Metni bul

1. Kullanıcı dosya yolu verdiyse onu kullan; yoksa klasördeki `.docx`, `.pdf`, `.md`, `.txt` dosyalarını bul, eski taslakları ele; belirsizse sor. `.docx` için `pandoc dosya.docx -t markdown --wrap=none` veya docx skill'i; PDF için pdf-reading skill'i.
2. Başlık, yazar ve özeti not et. Metnin türünü sor veya anla (ders ödevi, tez bölümü, dergi makalesi, bildiri) ve varsa hedef dergi ya da hocanın verdiği ölçütleri kullanıcıdan al; kendi bildiğin bir derginin kurallarını varsayma.

## Aşama 2: Mercek A — Katkı, yöntem ve gerekli çalışmalar

Eleştirel bir editör gibi oku; çalışmanın değerlendirmeye veya teslime gönderilmeye değer olup olmadığına bak.

**Bölüm 1 — Merkezî katkı**
- Çalışmanın katkısını yazarın kendi çerçevesiyle tek cümleyle söyle.
- Katkı türünü sınıflandır (birden çok olabilir): yeni soru, yeni metin veya malzeme, yeni yöntem veya okuma, yeni bağlam, eski soruya yeni cevap, tahkik, çeviri.
- Metnin kendi kaynakçası ve literatür taramasından en yakın 2-3 çalışmayı seç; her biri için bu çalışmanın, sonuçlarının gösterdiği kadarıyla, ne eklediğini tek cümleyle yaz.
- Giriş, sonuçların verdiğinden fazlasını vaat ediyor mu?
- Katkıyı derecelendir: [Özgün | Önemli | Artımlı | Hedef için yetersiz]. 2-3 cümleyle gerekçelendir ve kaynakçada olmayan çalışmalara göre özgünlüğün doğrulanmadığını belirt.

**Bölüm 2 — Yöntem ve delilin gücü**
- Ana sonuç hangi delile dayanıyor (metin çözümlemesi, karşılaştırma, tarihî kaynak, çeviri, korpus, görüşme vb.)?
- Malzeme seçimi gerekçeli mi (neden bu metinler, bu şair, bu dönem, bu baskı)? Seçim sonucu önceden belirliyor olabilir mi?
- Delil, iddiayı gerçekten taşıyor mu? Başka bir okuma, nüsha farkı, çeviri sorunu veya karşıt örnek ele alınmış mı?
- Ana bulgu betimsel, yorumsal veya karşılaştırmalı mı; metin doğru türden iddia ediyor mu?
- Bu alanda bir uzman, bir seminer veya jüride neyi sorardı?

**Bölüm 3 — İstenecek çalışmalar**
Teslim veya yayın için eksikliği engel olan en çok 5 çalışmayı yaz (örneğin karşıt örneklerin ele alınması, metnin başka bir nüshayla karşılaştırılması, daha geniş bir örneklem, vaat edilen ama yapılmamış bir analiz). Her biri için: ne olduğunu, eksikliğinin neden güveni zedelediğini ve olumlu sonucun görüşü nasıl değiştireceğini yaz. Hiçbiri eksik değilse 'Yok, çalışma ana kaygıları yeterince ele alıyor' yaz. Her birine [KRİTİK] etiketi koy.

**Bölüm 4 — Yazara sorular**
İncelemeyi yapan kişinin sorabileceği, en zayıf noktaları hedefleyen 3-5 somut, sivri soru yaz.

**Bölüm 5 — İlk karar**
Tam olarak birini seç: [Teslime hazır | Önce gözden geçirilmeli | Büyük revizyon gerekli]. Bir cümle gerekçe ekle.

## Aşama 3: Mercek B — İddia disiplini

Kanıtın taşıdığından fazlasını söyleyen her yeri bul. Yöntemin sağlamlığını yargılama (A'nın işi); yalnızca cümle düzeyindeki iddia fazlasına bak.

1. **Kesin nedensellik veya kesinlik dili:** ilişki gösterilmişken 'sebep oldu', 'kesinlikle', 'ispat eder', 'şüphesiz' denen cümleleri birebir alıntıla ve nedenini açıkla.
2. **Olgu gibi sunulan yorumlar:** bir niyet, gerekçe veya tarihî sebep gibi tahmin niteliğindeki açıklamalar ihtimal olarak değil olgu olarak yazılmış mı.
3. **Örneklemin ötesine genelleme:** tek metin, şair veya dönemden bir türe veya çağa genelleme.
4. **Eksik ihtiyatlar:** okurun 'peki şu ne olacak?' diyeceği ve metnin cevaplamadığı yerler (başka okuma ihtimali, nüsha ve çeviri farkı, kaynağın dönemi).
5. **Doğrulanmamış öncelik iddiaları:** 'ilk kez', 'daha önce çalışılmamıştır', 'literatürde boşluk vardır'. Hepsini yazarın teyit etmesi gereken iddia olarak listele; doğru olup olmadığına karar verme.
6. **Güç ve kanıt dengesi:** iddialar kanıtın gücüyle orantılı mı; güçlü bulgular aşırı çekinceyle mi gömülmüş.

Her sorunu [KRİTİK], [ÖNEMLİ] veya [KÜÇÜK] diye etiketle.

## Aşama 4: Birleştir ve kaydet

Raporu metnin klasöründe `reviews/` alt klasörüne `reviews/HIZLI_OKUMA_[YYYY-MM-DD].md` olarak kaydet (klasör yoksa oluştur; aynı gün varsa `-v2`, `-v3`). Dosya sistemi yoksa raporu sohbette ver.

Rapor yapısı:

```
# Hızlı Okuma Raporu
Metin: [başlık] | Yazar: [..] | Tarih: [..]

## Genel değerlendirme
[2-3 cümle: çalışma ne yapıyor; katkı derecesi; öncelikli maddelerden en acil olanı.]
İlk karar: [Mercek A Bölüm 5'ten aynen]

## 1. Katkı ve yöntem
[Mercek A çıktısı]

## 2. İddia disiplini
[Mercek B çıktısı]

## Öncelikli düzeltmeler
KRİTİK (teslimi veya itirazı tehlikeye sokar): ...
ÖNEMLİ (hoca veya hakem büyük ihtimalle değinir): ...
KÜÇÜK (cila): ...
[Sıra: yöntem ve delil ile iddia fazlası maddeleri önce; sonra diğer KRİTİKler; sonra ÖNEMLİ; sonra KÜÇÜK.]
```

Kaydettikten sonra kullanıcıya bildir: raporun yolu, ilk karar, ilk üç öncelikli madde, her etiketten kaç madde bulunduğu.