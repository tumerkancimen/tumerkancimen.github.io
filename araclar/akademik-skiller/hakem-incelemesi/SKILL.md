---
name: "hakem-incelemesi"
description: "Akademik metin (makale, bildiri, tez bölümü) için hedefe göre tam ön hakem raporu: yazım, tutarlılık, iddia, Arapça metin ve çeviri, dipnot-kaynakça, yöntem ve katkı. Bulgular ikinci geçişte sınanır."
---

# Hakem incelemesi (tam ön rapor)

Kaynak ve lisans: Bu skill, Claes Bäckman'ın `review-paper` skill'inin (github.com/claesbackman/AI-research-feedback, MIT lisansı) Türkçe ve Arapça beşerî bilim metinlerine uyarlamasıdır. Orijinal LaTeX ve ekonomi makaleleri için yedi ajanla çalışır; burada ajanlar sırayla uygulanan yedi mercek oldu, matematik ve tablo merceği yerine Arapça metin-çeviri ve dipnot-kaynakça merceği kondu. Orijinalin katkı bölümündeki altı soru Jason Fletcher'ın ekonomi yazısına dayanır ve burada kullanılmadı; beşerî bilimlere uygun altı soru yeniden yazıldı.

Amaç: metin hocaya, jüriye veya dergiye gitmeden önce, bir hakemin yapacağı incelemeyi yapmak ve neyin düzeltileceğini önceliklendirmek.

## Ortak kurallar

- Kullanıcının seçtiği eser, yazar, kaynak ve konuyu sormadan değiştirme. Kendinden kaynak, künye, sayfa numarası, âyet, hadis veya beyit ekleme. Eksik gördüğün literatür için yalnızca araştırılacak başlığı yaz ve 'doğrulanmamış öneri' diye etiketle.
- Arapça metne (âyet, hadis, şiir, klasik alıntı) dokunma. Hareke, imlâ veya metin hatasından şüphelenirsen düzeltmeyi uygulama; 'kaynağından doğrulanmalı' diye işaretle. Âyet, hadis, Şamile veya Turath gibi doğrulama araçların varsa metni onlarla karşılaştır; yoksa 'doğrulanamadı' yaz.
- Önceki raporları, hoca yorumlarını ve eski taslakları incelemene karıştırma. Yalnızca canlı metne bak; yorum balonu, değişiklik izi ve üstü çizili metni yok say.
- Her bulgu metinden birebir alıntı ve konumla (bölüm, sayfa veya dipnot no) desteklenir. Alıntılayamadığın bulguyu yazma. Savunamayacağın bulguyu raporlama.
- Tekrarlanan sorunu bir kez, bir örnek ve sayıyla bildir. [KÜÇÜK] bulgu en fazla 10; gerçek yazım hataları ve yanlış sayılar bu sınırın dışında. [KRİTİK] yalnızca teslimi veya kabulü tehlikeye sokacak ya da hakemin ana itirazı olacak sorunlar için.
- Çalışmanın literatürdeki özgünlüğünü kendi bilginle yargılama; yalnızca metnin kendi kaynakçasından konuş.
- Ajan başlatma; mercekleri sırayla kendin uygula. Kullanıcı ayrı ajan isterse başlamadan önce kapsamı ona onaylat.
- Kullanıcının dosyası orijinaldir; üzerine yazma.

## Aşama 1: Hedefi ve metni belirle

1. Hedef nedir? Kullanıcının söylediğini kullan: ders ödevi (vize veya final), yüksek lisans tezi bölümü, bildiri, belirli bir dergi veya genel bir akademik dergi. Belirtmediyse tek soruyla sor. Hedef dergi adı verildiyse onun yazım kuralları ve kapsamını kullanıcıdan iste; hatırdan bir derginin ölçütlerini uydurma. Hedef belirsiz kalırsa `genel` (yüksek standartlı bir hakemli alan dergisi, belirli bir dergi kimliği olmadan) say ve raporda belirt. Hedefi `HEDEF` olarak sakla.
2. Dosya yolu verildiyse onu kullan; yoksa klasördeki `.docx`, `.pdf`, `.md`, `.txt` dosyalarını bul, eski taslakları ve hoca yorumlu kopyaları ele; belirsizse sor. `.docx` için `pandoc dosya.docx -t markdown --wrap=none` (dipnotları korur) veya docx skill'i; PDF için pdf-reading skill'i. Dönüşümün eksiksizliğini kontrol et.
3. Başlık, yazar, özet, bölüm yapısı, dipnotlar, kaynakça, ekler ve varsa tablo ve şemaları çıkar. Atıf sistemini (İSNAD 2, APA, dergiye özel) metinden anla; belirsizse sor.

## Aşama 2: Yedi mercek (sırayla uygula)

### Mercek 1 — Yazım, dil bilgisi ve üslup
Yazım ve imlâ hataları (özel adlar dahil), dil bilgisi, anlatım bozukluğu, boş dolgu kalıpları ('belirtmek gerekir ki', 'unutulmamalıdır ki', 'şüphesiz', 'açıktır ki'), kişi değişimi (biz/araştırmacı/çalışma), noktalama ve biçim, Arapça adların transkripsiyon tutarlılığı, hicrî-milâdî tarih biçimi. Kalıpları bir örnek ve sayıyla bildir.

### Mercek 2 — İç tutarlılık
Sayı, tarih ve kapsam tutarlılığı; özet - giriş - sonuç uyumu (vaat edilen bulgu sonuçta aynı yönde mi); terim ve ad kayması; incelenen metin ve dönemin tanımının her yerde aynı olması; Arapça asıl ile Türkçe çeviri eşleşmesi; 'yukarıda/aşağıda/bkz.' göndermelerinin bütünlüğü; taslak kalıntıları. Metinde anılan başka çalışmaların karakterizasyonu (örneğin 'X şunu bulmuştur') uygunsuz derecede güçlü veya uyuşmaz görünüyorsa işaretle; eser kaynakçada yoksa raporla.

### Mercek 3 — Desteksiz iddialar ve delil dürüstlüğü
Cümle düzeyinde: kanıtın taşımadığı kesinlik ve nedensellik dili; olgu gibi sunulan yorumlar ve tahminler; örneklemin ötesine genelleme; cevapsız bırakılan 'peki şu?' soruları (alternatif okuma, nüsha farkı, çeviri sorunu, kaynağın dönemi); 'ilk kez', 'hiç çalışılmamış' gibi doğrulanmamış öncelik iddiaları (yazarın teyit etmesi gereken iddia olarak listele, doğruluğuna karar verme); kanıt gücü ile iddia gücü dengesi (iki yönde). Yöntemin bütününü burada yargılama; o Mercek 6'nın işi.

### Mercek 4 — Arapça metin, çeviri ve terim
Bu merceğin amacı, metindeki Arapçanın ve çevirinin doğru ve tutarlı kullanılması.
- Arapça alıntıların hareke, imlâ ve metni; kaynağıyla karşılaştırılabilenleri karşılaştır, karşılaştıramadığını 'doğrulanamadı' diye listele. Hiçbirini kendin düzeltme.
- Çeviri sadakati: Türkçe karşılık Arapça asıldan kayıyor mu (anlam daralması/genişlemesi, atlanan kelime, eklenen yorum); çeviri tercihleri metin boyunca tutarlı mı; çeviri ile yorum birbirine karışıyor mu.
- Terim: Arapça terimlerin Türkçe karşılıkları ve açıklamaları tutarlı mı; aynı terim farklı karşılıklarla veriliyor mu; ilk geçtiği yerde tanımlanıyor mu.
- Transkripsiyon: metindeki Latin harfli yazımlar seçilen sisteme uyuyor mu.
- Şiir ve nesir alıntılarında vezin, kafiye veya sayfa-numarası iddiası varsa metindeki iddia ile alıntı uyuşuyor mu.

### Mercek 5 — Dipnot, kaynakça ve ekler
- Her dipnotun atıf biçimi, seçilen sisteme uyuyor mu; kısaltma ve ibid/a.g.e. gönderileri doğru eseri gösteriyor mu; dipnot numaraları ardışık mı.
- Dipnotta anılan her eser kaynakçada var mı; kaynakçada olup anılmayan eser var mı; aynı eser farklı künyelerle veya sayfalarla anılıyor mu; kaynakça sıralaması ve biçimi tutarlı mı. (Eserin gerçekliğini ve künye doğruluğunu bu skill sınamaz; bunun için `kaynak-dogrulama-teslim-kontrolu` skill'ini öner.)
- Alıntı ve dipnot oranı: bilgi niteliğindeki cümleler kaynaklı mı; uzun alıntılar blok biçiminde mi; alıntıya yazarın kendi yorumu eşlik ediyor mu.
- Varsa tablo, şema veya ek: başlığı kendi başına anlaşılır mı, kaynağı belli mi, metinde anılıyor mu, metindeki anlatımla uyuşuyor mu. Şekil dosyalarını okuyamıyorsan yalnızca başlık ve açıklamaya bak, eksikse bunu belirt.

### Mercek 6 — Hakem değerlendirmesi (yöntem, çalışmalar, konum, uygunluk)
Yüksek standartlı, ama saldırgan olmayan bir editör gibi davran. `HEDEF` bir ders ödeviyse hocanın ölçütlerine, bir tezse jüri beklentisine, bir dergiyse kullanıcının verdiği kapsam ve kurallara göre değerlendir; `genel` ise yüksek genel standartları uygula. Katkıyı burada derecelendirme; o Mercek 7'nin işi.

**Bölüm 1 — Yöntem ve delilin gücü.** Ana sonuç hangi delile dayanıyor; malzeme seçimi gerekçeli mi ve sonucu önceden belirliyor olabilir mi; delil iddiayı taşıyor mu, başka okumalar ele alınmış mı; ana bulgu betimsel, yorumsal veya karşılaştırmalı mı ve metin doğru türden iddia ediyor mu; alandaki bir uzman neyi sorardı; jüriyi ikna edecek düzeye gelmek için ne gerekir.

**Bölüm 2 — Gerekli ve önerilen çalışmalar.** Kabul öncesinde istenecek en çok 5 çalışma ([KRİTİK]): yapılmamış kontroller, ele alınmamış alternatif okumalar, eksik karşılaştırmalar, vaat edilen ama metinde görünmeyen analizler. Her biri için ne olduğunu, eksikliğinin neden güveni zedelediğini ve olumlu sonucun görüşü nasıl değiştireceğini yaz. Hiçbiri eksik değilse 'Yok' yaz. Ayrıca metni belirgin biçimde güçlendirecek ama zorunlu olmayan en çok 5 öneri ([ÖNEMLİ]): ne, neden önemli, eldeki malzemeyle yapılabilir mi.

**Bölüm 3 — Literatürle konumlanma.** Metin doğru çalışmalara atıf yapıyor mu; yakın çalışmalardan kendini ayırıyor mu; küçük çalışmalara fazla, büyüklere az atıf var mı; girişteki çerçeve en ikna edici olan mı. Eksik gördüğün çalışmaları yalnızca konu başlığı olarak, 'doğrulanmamış öneri' etiketiyle yaz; künye ve yazar adı uydurma.

**Bölüm 4 — Hedefe uygunluk ve karar.** `HEDEF` için güçlü bir uyum var mı; kapsam, yöntem çıtası, okur kitlesi açısından riskler neler; ilk karar: [Gönderime hazır | Önce gözden geçirilmeli | Büyük revizyon gerekli]; yalnızca yöntem, delil ve konumlanmaya dayan (katkı derecesi ayrı raporlanır); hedef düzeyine ulaşmak için somut ne gerekir; hedef tutmazsa gerçekçi alternatif çıkış neresi (kullanıcının verdiği kapsam bilgisine göre).

**Bölüm 5 — Yazara sorular.** Bir hakemin göndereceği, en zayıf noktaları hedefleyen 4-7 somut soru.

### Mercek 7 — Katkı değerlendirmesi (altı soru)
Bu merceğin amacı, metnin `HEDEF` için yeterince büyük bir katkı sunup sunmadığını yargılamak; yöntem ve uygulamayı değil, tasarının iddia ve çerçevesini. Cevaplarını metne dayandır (bölüm göster veya kısa alıntı yap). Literatüre göre yenilik değerlendirme; metindeki kaynaklardan öteye geçme; yazar, başlık, yıl veya bulgu uydurma. Cevapları `HEDEF`in beklentisine göre ölç: bir ders ödevi için çıta bir dergi makalesinden ayrıdır.

**Bölüm 1 — İddia edilen katkı.** Çalışmanın katkısını yazarın kendi çerçevesiyle tek cümleyle yaz.

**Bölüm 2 — Altı soru.** Her birini 2-3 cümleyle, kanıtla cevapla ve [Güçlü | Yeterli | Zayıf] hükmü ver.
1. Çalışmadaki özel metin, şair, dönem veya olay adını çıkarsan geriye genel bir soru kalıyor mu, yoksa yalnızca tek bir malzemenin tasviri mi?
2. Ana katkı bir malzemede yeni bir tespit (yeni metin, tahkik, çeviri, tespit) mi, yoksa başka malzemelere taşınabilen bir açıklama veya çerçeve mi? Taşınabilen bir açıklama varsa metin onu sınıyor mu, yalnızca öneriyor mu?
3. Alanın dışından bir okur, yalnızca özet ve girişe bakarak ana iddiayı jargonsuz ve tek cümleyle söyleyebilir mi? O cümleyi kendin yaz; yazamıyorsan nedenini belirt.
4. Sonraki bölümler tek bir argümanı yükseltiyor mu, yoksa yalnızca örnek, başlık ve kontrol ekleyerek yan yana mı duruyor? Bölümleri sırayla gez.
5. Bulgular yerleşik bir okumayı, tartışmayı veya kabul edilen bir tespiti değiştiriyor, çözüyor veya yeniden düzenliyor mu? Metnin kendi kaynaklarından adını ver; yoksa söyle.
6. Delilin sorumlulukla taşıyabileceği en cesur yorum nedir ve onu güvenilir kılacak tek ek inceleme hangisi? Yorumu bir cümleyle yaz, metnin şimdiki iddiasıyla karşılaştır (daha azını mı, fazlasını mı iddia ediyor) ve ek incelemeyi yazarın yapabileceği açıklıkta tarif et.

**Bölüm 3 — Derece ve tek en değerli değişiklik.** [Dönüştürücü | Önemli | Artımlı | Hedef için yetersiz]; 2-3 cümleyle gerekçelendir. Katkıyı en çok güçlendirecek tek somut değişikliği (çoğunlukla 4. veya 6. sorudan gelir) yaz. Tüm çıktı 500 kelimenin altında kalsın.

## Aşama 3: Bulguları sına

Merceklerin ürettiği bulguların hepsi yazarın uğraşması gereken şey değildir; bazıları yanlış, bazıları marjinal, bazıları tekrardır. Rapordan önce kendi bulgularını metne dönerek ikinci kez sına. Bu geçişte yeni bulgu ekleme.

Mercek 1-6'daki her [KRİTİK] ve [ÖNEMLİ] bulguya `M1-1`, `M3-2` gibi bir kimlik ver ve üç testi uygula:

1. **Doğru mu?** Alıntı metinde gerçekten var mı ve bağlamda öyle mi okunuyor? İki yer arasında çelişki iddia ediyorsan iki yeri de aç ve doğrula. 'Eksik' diyorsan metnin tamamında (ekler dahil) ara. Doğrulayamadığın bulguyu AT.
2. **Önemli mi?** Hedefin hakemi veya hocası bunu söyler miydi, düzeltmek ana sonuca güveni değiştirir miydi, dikkatli bir okuru yanıltır mıydı? Üçü de hayırsa AT. Doğru ve önemliyse ama etiketi abartıyorsa bir seviye indir ([KRİTİK]'ten [ÖNEMLİ]'ye, [ÖNEMLİ]'den [KÜÇÜK]'e).
3. **Tekrar mı?** Aynı sorunu anlatan iki bulgudan daha somut olanı tut, diğerini onunla BİRLEŞTİR.

Kurallar: bulguyu zararsız diye tutma; varsayılan, doğrulayamadığını ve savunamadığını atmaktır. Düzeltmesi pahalı diye veya yazar hoşlanmayacak diye de atma. Mercek 6'daki gerekli çalışmalar yalnızca metin zaten o çalışmayı içeriyorsa veya endişe bu çalışmanın tasarımına uygulanmıyorsa atılır. Mercek 7 ve Mercek 6'nın yorum kısımları (Bölüm 1, 3, 4, 5) sınanmaz.

Sonucu uygula: atılan bulgu raporda hiçbir yerde görünmez ve raporda bunlardan söz edilmez; birleştirilen bulgu yalnızca tutulan hâliyle kalır. Kaç bulgunun atıldığını ve birleştirildiğini kullanıcıya yapacağın özet için say.

## Aşama 4: Birleştir ve kaydet

Raporu metnin klasöründe `reviews/` alt klasörüne `reviews/ONINCELEME_RAPORU_[YYYY-MM-DD].md` olarak kaydet (klasör yoksa oluştur; aynı gün varsa `-v2`, `-v3`). Dosya sistemi yoksa raporu sohbette ver. Hiçbir bulgu iki kez yazılmasın: öncelikli maddeler listesinde her [KRİTİK] ve [ÖNEMLİ] bulgu için tek satır olsun; tam bulgu yalnızca kendi bölümünde geçsin.

Rapor yapısı:

```
# Ön Hakem Raporu
Metin: [başlık] | Yazar: [..] | Tarih: [..]
Değerlendirme ölçütü: [HEDEF; genel ise 'Yüksek standartlı genel hakemli dergi']

## Genel değerlendirme
[3-4 cümle: (1) çalışma ne yapıyor (Mercek 7'nin iddia edilen katkısından); (2) katkı nerede duruyor (Mercek 7'nin derecesi ve altı sorudaki en zayıf cevaplar); (3) en kritik tek sorun (öncelikli maddelerin ilk [KRİTİK]'i). Mercek çıktılarında olmayan bir yargı ekleme.]
Katkı derecesi: [Mercek 7'den aynen]
İlk karar: [Mercek 6 Bölüm 4'ten aynen; katkı 'Hedef için yetersiz' ise ekle: 'Katkı hedefin çıtasının altında; bu, yürütme ne kadar iyi olursa olsun reddi olası kılar.']

## Öncelikli maddeler
KRİTİK: ... (Mercek 3 ve Mercek 6 Bölüm 1 önce; sonra Mercek 6 Bölüm 2; sonra diğerleri mercek sırasıyla)
ÖNEMLİ: ...
[Katkı derecesi 'Artımlı' veya 'Yetersiz' ise Mercek 7'nin 'tek en değerli değişikliği' KRİTİK listenin başına eklenir; 'Önemli' veya 'Dönüştürücü' ise ÖNEMLİ listenin başına eklenir.]

## 1. Merkezî katkı        [Mercek 7]
## 2. Hakem değerlendirmesi [Mercek 6]
## 3. Desteksiz iddialar    [Mercek 3]
## 4. İç tutarlılık        [Mercek 2]
## 5. Arapça metin, çeviri ve terim [Mercek 4]
## 6. Dipnot, kaynakça ve ekler [Mercek 5]
## 7. Yazım, dil bilgisi, üslup [Mercek 1]

Altı soru, Bäckman'ın review-paper skill'indeki altı sorunun (Jason Fletcher'a dayanır) beşerî bilimlere uyarlanmış karşılığıdır. Literatüre göre yenilik bu incelemede değerlendirilmemiştir.

*Bu rapor, Bäckman, C. (2026) AI tools for research: Claude Code skills for feedback on and communication of academic research (Version 1.0.0) [Computer software], https://github.com/claesbackman/AI-research-feedback deposundaki `review-paper` skill'inden uyarlanan bir skill ile hazırlanmıştır.*
```

Bölümlerde bir mercekte hiç bulgu kalmadıysa 'Harekete geçirecek bulgu yok' yaz. Bir mercek yapılamadıysa yer tutucu yaz ('Mercek yapılamadı: neden') ve kullanıcıya söyle.

Kaydettikten sonra kullanıcıya bildir: (1) raporun yolu, (2) Mercek 6'dan ilk karar ve Mercek 7'den katkı derecesi, (3) ilk 5 öncelikli madde, (4) her etiketten kaç bulgu kaldığı ve doğrulama geçişinde kaç bulgunun atıldığı, (5) ekranda okuyamadığın veya doğrulayamadığın şeyler (Arapça alıntılar, okunamayan şekiller).
