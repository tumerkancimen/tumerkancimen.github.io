---
name: "makale-yazim-tutarlilik-kontrolu"
description: "Türkçe/Arapça akademik metinde (.docx, .pdf, .md) yazım, dil bilgisi, iç tutarlılık, dipnot-kaynakça eşleşmesi ve desteksiz iddia kontrolü yapar; düzeltilebilir hataları listeler, yargı vermez."
---

# Makale yazım ve tutarlılık kontrolü

Kaynak ve lisans: Bu skill, Claes Bäckman'ın `review-paper-checks` skill'inin (github.com/claesbackman/AI-research-feedback, MIT lisansı) Türkçe ve Arapça beşerî bilim metinlerine uyarlamasıdır. Orijinal LaTeX ve ekonomi makaleleri içindir; burada Word/PDF girdisi, dipnot ve kaynakça düzeni, Arapça metin ve transkripsiyon kontrolleri eklenmiştir.

**Ne yapar:** yanlış olanı bulur: yazım ve imlâ hataları, dil bilgisi, özet ile sonuç arasındaki çelişki, terim kayması, boşta kalan göndermeler, dipnot ile kaynakça uyuşmazlığı, kanıtın taşımadığı cümleler.

**Ne yapmaz:** katkıyı değerlendirmez, yöntemi yargılamaz, yayın tavsiyesi vermez. Bunlar `hizli-makale-okuma` ve `hakem-incelemesi` skill'lerinin işidir. Mercekler bu yargılara kaymasın; sen de birleştirirken ekleme.

## Ortak kurallar

- Kullanıcının seçtiği eser, yazar, kaynak ve konuyu sormadan değiştirme. Kendinden kaynak, künye, sayfa numarası, âyet, hadis veya beyit ekleme; yazarın kaynakçasında olmayan bir eseri var sayma. Eksik gördüğün literatür için yalnızca araştırılacak başlığı yaz ve 'doğrulanmamış öneri' diye etiketle.
- Arapça metne (âyet, hadis, şiir, klasik alıntı) dokunma. Hareke, imlâ veya metin hatasından şüphelenirsen düzeltmeyi uygulama; 'kaynağından doğrulanmalı' diye işaretle. Âyet, hadis, Şamile veya Turath gibi doğrulama araçların varsa metni onlarla karşılaştır; yoksa 'doğrulanamadı' yaz.
- Her bulgu metinden birebir alıntı ve konumla (bölüm, sayfa veya dipnot no) desteklenir. Alıntılayamadığın bulguyu yazma. Emin olduğun beş bulgu, emin olmadığın otuz bulgudan iyidir. Bir tablo veya şekil içeriğini okuyamıyorsan tahmin etme, atla.
- Tekrarlanan sorunu bir kez, bir örnek ve yaklaşık sayıyla bildir.
- Etiketler: [KRİTİK] okurun fark edeceği veya teslimden önce mutlaka düzeltilmesi gereken hata; [ÖNEMLİ] hocanın veya hakemin değineceği; [KÜÇÜK] cila.
- Ajan başlatma; mercekleri sırayla kendin uygula. Kullanıcı ayrı ajan isterse yalnızca Sonnet veya Haiku kullan, effort seviyesini görevin karmaşıklığına göre belirle ve başlamadan önce kullanıcıya sor.
- Kullanıcının dosyası orijinaldir; üzerine yazma. Düzeltmeleri kopyaya uygula.
- Kaynak ve atıf doğrulaması için kullanıcıda `kaynak-dogrulama-teslim-kontrolu` skill'i varsa onu öner; bu skill onun yerine geçmez, yalnızca iç eşleşmeleri kontrol eder.

## Aşama 1: Metni bul ve oku

1. Kullanıcı dosya yolu verdiyse onu kullan. Vermediyse çalışma klasöründeki `.docx`, `.pdf`, `.md`, `.txt` dosyalarını listele; eski taslak, hoca yorumlu veya 'kopya', 'eski' adlı sürümleri ele; hâlâ birden fazla aday varsa hangisi olduğunu sor.
2. `.docx` için `pandoc dosya.docx -t markdown --wrap=none` (dipnotları korur) veya docx skill'i; PDF için pdf-reading skill'i. Dönüşümün metnin sonuna kadar eksiksiz geldiğini ve iki sütunlu düzenin karışmadığını doğrula. Bozuksa ayrı bir biçim iste.
3. Başlığı, yazarı, özeti, bölüm başlıklarını, dipnotları ve kaynakçayı çıkar. Atıf sistemini (İSNAD 2, APA, dergiye özel vb.) metinden anla; anlaşılmıyorsa kullanıcıya sor. Hangi atıf ve transkripsiyon sisteminin esas alınacağını kullanıcı söylemediyse tahmin etme, tutarlılığa bak.
4. Yorum, değişiklik izi, yorum balonu ve üstü çizili metni yok say; yalnızca canlı metni incele.
5. Tablo, şema veya ek yoksa bunu raporda bir cümleyle belirt.

## Aşama 2: Üç mercek (sırayla uygula)

### Mercek A — Yazım, dil bilgisi ve akademik üslup

Titiz bir redaktör gibi oku. Arapça ve alıntı metinleri hariç düzyazıya bak.

1. **Yazım hataları:** yanlış yazılmış her kelime; özel adlar (müellif, eser, yer adları); bitişik/ayrı yazım; de/da, ki, mi; büyük harf; Türkçe karakterler.
2. **Dil bilgisi:** özne-yüklem uyumu, zaman tutarlılığı, belirtme ve ek hataları, yarım kalan veya aşırı uzun cümleler, anlam kayması yaratan yapılar.
3. **Anlatım bozukluğu:** iki kez okutan cümleler; açık bir alternatif öner.
4. **Üslup kalıpları (desen olarak, bir örnek ve sayıyla bildir):** boş vurgu ve dolgu ('belirtmek gerekir ki', 'unutulmamalıdır ki', 'dikkat çekicidir', 'şüphesiz', 'açıktır ki', 'bilindiği üzere' gibi, gerçek bir bilgi taşımayanlar); tekrar eden çifte anlatım; 'bu çalışma literatüre katkı sağlayacaktır' gibi gösterme yerine söyleme; kişi değişimi (biz / araştırmacı / çalışma karışması); 'önemli' kelimesinin kanıtsız kullanımı.
5. **Noktalama ve biçim:** tire, kısa çizgi, tırnak türleri, boşluklar; Arapça kelimeler çevresindeki noktalama ve ayraç düzeni.
6. **Transkripsiyon tutarlılığı:** Arapça adlar ve terimlerin Latin harfli yazımı tüm metinde aynı sisteme uyuyor mu? (ayn, hemze, uzatmalar, şedde, tâ marbûta, ta'rîf edatı). Metin hangi sistemi kullanıyorsa ona göre kontrol et; sistemi kendin dayatma. Aynı kelimenin farklı yazımlarını desen olarak bildir.
7. **Sayı ve tarih biçimi:** yüzde ve sayı yazımı tutarlı mı; hicrî ve milâdî tarihler aynı kalıpla mı veriliyor.

### Mercek B — İç tutarlılık ve çapraz göndermeler

Metnin kendi içinde çelişmediğini doğrula.

1. **Sayısal ve olgusal tutarlılık:** metinde geçen her sayı, tarih, doğum-ölüm yılı, sayfa sayısı ve vaka sayısı ilgili başka yerle aynı mı.
2. **Özet - giriş - bölümler - sonuç tutarlılığı:** özet ve girişte vaat edilen bulgu sonuç bölümünde aynı yönde ve aynı sayıda geliyor mu; sonuçta ortaya çıkan, gövdede olmayan bir bulgu var mı.
3. **Terim ve ad tutarlılığı:** bir terim (örneğin bir belâgat terimi, Arapça bir kavram) iki farklı anlamda veya iki farklı Türkçe karşılıkla kullanılıyor mu; müellif ve eser adları her geçtiği yerde aynı mı; kısaltmalar ilk geçtiği yerde açıklanmış mı.
4. **Örneklem ve kapsam tutarlılığı:** incelenen metin, dönem, şair, eser veya korpus giriş, yöntem ve sonuçta aynı biçimde tanımlanıyor mu.
5. **Çeviri ve asıl metin eşleşmesi:** varsa Arapça asıl ile Türkçe karşılığı aynı pasajı mı veriyor; numaralandırma ve sıra aynı mı.
6. **Gönderme bütünlüğü:** 'yukarıda', 'aşağıda', 'bkz.', 'bu bölümde' ile verilen göndermeler gerçekten var olan yere varıyor mu; bölüm ve başlık numaraları tutarlı mı.
7. **Dipnot ve kaynakça eşleşmesi:** dipnotta kısaltmayla anılan her eser kaynakçada var mı; kaynakçada olup hiç anılmayan eser var mı; aynı eser farklı künyelerle veya farklı sayfa numaralarıyla anılıyor mu; ibid/a.g.e. gibi gönderilerin atıf yaptığı eser doğru mu; dipnot numaraları ardışık mı. (Eserin gerçekten var olup olmadığını veya künyesinin doğruluğunu bu skill sınamaz.)
8. **Taslak kalıntıları:** XX, ???, [bkz.], boş dipnot, çift paragraf, artık kalmamış bir bölüme gönderme.

### Mercek C — Desteksiz iddialar

Her cümlenin kanıtın taşıyabileceğinden fazlasını söyleyip söylemediğine bak. Yöntemin sağlam olup olmadığını yargılama; tasarımı verili al ve yalnızca her iddianın ona uyup uymadığına bak.

1. **Kesin nedensellik veya kesinlik dili:** metinde yalnızca bir ilişki, benzerlik veya olasılık gösterilmişken 'neden oldu', 'kesinlikle', 'şüphesiz', 'ispat eder' denen yerler.
2. **Sanılan, olgu gibi sunulan yorumlar:** bir şairin niyeti, bir ifadenin gerekçesi veya tarihî bir sebep; kaynak göstermeden kesin gibi anlatılmış mı.
3. **Örneklemin ötesine genelleme:** tek şair, tek metin veya tek dönemden bir türe, edebiyata veya çağa genelleme.
4. **Eksik ihtiyatlar:** okurun doğal olarak 'peki şu ne olacak?' diyeceği yerler (örneğin başka bir okuma ihtimali, nüsha farkı, çeviri sorunu).
5. **Doğrulanmamış öncelik iddiaları:** 'ilk kez', 'daha önce hiç çalışılmamıştır', 'literatürde eksiklik vardır'. Hepsini 'yazar doğrulamalı' diye işaretle. Doğru olup olmadığına karar verme; kendi bilginle bir çalışmanın var olduğunu söylersen `[DOĞRULANMAMIŞ - yazar teyit etmeli]` yaz ve künye uydurma.
6. **Kaynaksız iddia:** bilgi niteliğindeki cümle için hiç dipnot veya atıf yok.
7. **İki yönlü ihtiyat hatası:** kanıtın taşımadığı kadar güçlü söylenenler ve kanıtın güçlü olduğu halde aşırı çekinceyle gömülenler.

Her işaretlenen cümle için somut düzeltme ver: kanıtın taşıdığı daha zayıf ifade veya eklenecek ihtiyat cümlesi.

## Aşama 3: Birleştir ve kaydet

1. Bir mercek eksik veya anlamsız kaldıysa raporda ilgili bölüme 'incelenemedi' yaz ve nedenini söyle; sessizce atlama.
2. Aynı cümle birden fazla mercekte çıktıysa bir kez, en isabetli merceğin altında yaz; diğer açıyı tek cümleyle ekle.
3. Raporu çalışma klasöründe `reviews/` alt klasörüne `reviews/MAKALE_KONTROL_[YYYY-MM-DD].md` olarak kaydet (klasör yoksa oluştur; aynı gün varsa `-v2`, `-v3`). Dosya sistemi yoksa raporu sohbette ver. `reviews/` klasörü sonraki taramalara girmesin diye metnin kendi klasörüne konmaz.

Rapor yapısı:

```
# Makale Kontrolü
Metin: [başlık] | Yazar: [..] | Tarih: [..]
Kapsam: yazım ve dil bilgisi, iç tutarlılık, desteksiz iddialar. Katkı ve yöntem değerlendirilmedi.

## Özet
[2-3 cümle: her kategoride kaç hata bulundu, en sonuçlu olan hangisi. Metne not verme.]
Sayılar: [N] KRİTİK, [N] ÖNEMLİ, [N] KÜÇÜK

## 1. Desteksiz iddialar
## 2. İç tutarlılık ve göndermeler
## 3. Yazım, dil bilgisi, üslup, transkripsiyon

## Düzeltme listesi
[KRİTİK, sonra ÖNEMLİ, sonra KÜÇÜK; her satırda konum, sorun ve düzeltme. Sayı çelişkileri ve iddia fazlalığı, yazım hatalarından önce gelir.]
```

Bitince kullanıcıya şunları söyle: raporun yolu, kategori bazında sayılar, düzeltme listesinin ilk beş maddesi, yapılamayan kontroller (okunamayan ek, kaynakça olmaması, doğrulama aracının olmaması). Sonra, otomatik yapmadan, kesin olan mekanik düzeltmeleri (yazım, noktalama, gönderme numaraları) metnin bir kopyasına uygulamayı teklif et; iddia düzeyindeki maddeleri yazara bırak.