/* Klasik Arap Şiiri & Belâgat Coğrafyası — Veri Seti (TR / AR / EN)
 * 26 tarihî şehir · 34 şahsiyet (18 şair, 16 belâgat ve dil âlimi) · 6 dönem
 */
window.HARITA_DATA = {
  eras: [
    { id: 'cahiliye',  from: 500,  to: 622,  tr: 'Câhiliye',              ar: 'العصر الجاهلي',          en: 'Pre-Islamic' },
    { id: 'emevi',     from: 622,  to: 750,  tr: 'Sadru’l-İslâm & Emevî', ar: 'صدر الإسلام والأموي',    en: 'Early Islam & Umayyad' },
    { id: 'abbasi',    from: 750,  to: 1055, tr: 'Abbâsî Altın Çağı',     ar: 'العصر العباسي',          en: 'Abbasid Golden Age' },
    { id: 'endulus',   from: 1055, to: 1258, tr: 'Endülüs & Klasik Zirve',ar: 'الأندلس وذروة البلاغة',  en: 'Andalus & Rhetorical Peak' },
    { id: 'memluk',    from: 1258, to: 1800, tr: 'Memlük & Şerh Dönemi',  ar: 'عصر الشروح والمماليك',   en: 'Mamluk & Commentary Era' },
    { id: 'modern',    from: 1800, to: 2025, tr: 'Nahda & Modern',        ar: 'النهضة والعصر الحديث',   en: 'Nahda & Modern' }
  ],

  cities: {
    kurtuba:  { lat: 37.88, lon: -4.78, tr: 'Kurtuba',          ar: 'قرطبة',          en: 'Córdoba' },
    isbiliye: { lat: 37.39, lon: -5.98, tr: 'İşbîliye',         ar: 'إشبيلية',        en: 'Seville' },
    kayrevan: { lat: 35.68, lon: 10.10, tr: 'Kayrevân',         ar: 'القيروان',       en: 'Kairouan' },
    kahire:   { lat: 30.04, lon: 31.24, tr: 'Kahire',           ar: 'القاهرة',        en: 'Cairo' },
    mekke:    { lat: 21.42, lon: 39.83, tr: 'Mekke',            ar: 'مكة المكرمة',    en: 'Mecca' },
    medine:   { lat: 24.47, lon: 39.61, tr: 'Medine',           ar: 'المدينة المنورة',en: 'Medina' },
    necid:    { lat: 25.00, lon: 44.50, tr: 'Necid',            ar: 'نجد',            en: 'Najd' },
    sam:      { lat: 33.51, lon: 36.29, tr: 'Şam (Dımaşk)',     ar: 'دمشق',           en: 'Damascus' },
    halep:    { lat: 36.20, lon: 37.16, tr: 'Halep',            ar: 'حلب',            en: 'Aleppo' },
    maarra:   { lat: 35.65, lon: 36.68, tr: 'Maarratünnu‘mân',  ar: 'معرّة النعمان',  en: 'Ma‘arrat al-Nu‘man' },
    beyrut:   { lat: 33.89, lon: 35.50, tr: 'Beyrut',           ar: 'بيروت',          en: 'Beirut' },
    lazkiye:  { lat: 35.52, lon: 35.79, tr: 'Lazkiye',          ar: 'اللاذقية',       en: 'Latakia' },
    ankara:   { lat: 39.93, lon: 32.86, tr: 'Ankara',           ar: 'أنقرة',          en: 'Ankara' },
    istanbul: { lat: 41.01, lon: 28.98, tr: 'İstanbul',         ar: 'إسطنبول',        en: 'Istanbul' },
    cizre:    { lat: 37.33, lon: 42.19, tr: 'Cizre',            ar: 'جزيرة ابن عمر',  en: 'Jazirat Ibn Umar' },
    musul:    { lat: 36.34, lon: 43.13, tr: 'Musul',            ar: 'الموصل',         en: 'Mosul' },
    hire:     { lat: 31.88, lon: 44.49, tr: 'Hîre',             ar: 'الحيرة',         en: 'Al-Hirah' },
    kufe:     { lat: 32.03, lon: 44.40, tr: 'Kûfe',             ar: 'الكوفة',         en: 'Kufa' },
    bagdat:   { lat: 33.31, lon: 44.37, tr: 'Bağdat',           ar: 'بغداد',          en: 'Baghdad' },
    samerra:  { lat: 34.20, lon: 43.87, tr: 'Sâmerrâ',          ar: 'سامراء',         en: 'Samarra' },
    basra:    { lat: 30.51, lon: 47.78, tr: 'Basra',            ar: 'البصرة',         en: 'Basra' },
    ahvaz:    { lat: 31.32, lon: 48.67, tr: 'Ahvaz',            ar: 'الأهواز',        en: 'Ahvaz' },
    siraz:    { lat: 29.59, lon: 52.58, tr: 'Şîraz',            ar: 'شيراز',          en: 'Shiraz' },
    kazvin:   { lat: 36.27, lon: 50.00, tr: 'Kazvin',           ar: 'قزوين',          en: 'Qazvin' },
    curcan:   { lat: 36.84, lon: 54.44, tr: 'Cürcân',           ar: 'جرجان',          en: 'Jurjan' },
    nisabur:  { lat: 36.21, lon: 58.80, tr: 'Nîşâbur',          ar: 'نيسابور',        en: 'Nishapur' },
    harizm:   { lat: 41.55, lon: 60.63, tr: 'Hârizm',           ar: 'خوارزم',         en: 'Khwarazm' },
    semerkant:{ lat: 39.65, lon: 66.96, tr: 'Semerkant',        ar: 'سمرقند',         en: 'Samarkand' }
  },

  figures: [
    /* ===================== CÂHİLİYE ===================== */
    {
      id: 'imruulkays', type: 'poet', era: 'cahiliye', year: 540,
      hijri: { tr: 'ö. ~540 m.', ar: 'ت. نحو 540م', en: 'd. c. 540 CE' },
      name:  { tr: 'İmruülkays', ar: 'امرؤ القيس', en: 'Imru’ al-Qays' },
      epithet:{ tr: 'Muallaka şairi · Kinde melikinin oğlu', ar: 'أمير شعراء الجاهلية · صاحب المعلّقة', en: 'Pre-Islamic Mu‘allaqah poet' },
      cities: ['necid', 'sam', 'ankara'],
      works:  { tr: 'Muallaka (Kıfâ nebki) · Dîvân', ar: 'المعلّقة (قِفَا نَبْكِ) · الديوان', en: 'The Mu‘allaqah · Diwan' },
      quote:  {
        ar: 'قِفَا نَبْكِ مِنْ ذِكْرَى حَبِيبٍ وَمَنْزِلِ  *  بِسِقْطِ اللِّوَى بَيْنَ الدَّخُولِ فَحَوْمَلِ',
        tr: 'Durun (ey iki dost), bir sevgilinin ve yurdun hatırasıyla ağlayalım; Dahûl ile Havmel arasındaki kum tepesinin kıvrımında.',
        en: 'Halt, you two, let us weep at the memory of a beloved and a dwelling, at the edge of the winding sands between al-Dakhul and Hawmal.'
      },
      links: ['nabiga']
    },
    {
      id: 'nabiga', type: 'poet', era: 'cahiliye', year: 604,
      hijri: { tr: 'ö. ~604 m.', ar: 'ت. نحو 604م', en: 'd. c. 604 CE' },
      name:  { tr: 'en-Nâbiga ez-Zübyânî', ar: 'النابغة الذبياني', en: 'Al-Nabighah al-Dhubyani' },
      epithet:{ tr: 'Ukâz panayırının şiir hakemi · İ‘tizâriyyât ustası', ar: 'حَكَم سوق عكاظ · صاحب الاعتذاريات', en: 'Arbiter of the Ukaz poetry fair' },
      cities: ['medine', 'hire', 'sam'],
      works:  { tr: 'Dîvân · Nu‘mân b. Münzir’e İ‘tizâriyyât', ar: 'الديوان · الاعتذاريات للنعمان بن المنذر', en: 'Diwan · Apologetic Odes (I‘tizariyyat)' },
      quote:  {
        ar: 'فَإِنَّكَ شَمْسٌ وَالْمُلُوكُ كَوَاكِبُ  *  إِذَا طَلَعَتْ لَمْ يَبْدُ مِنْهُنَّ كَوْكَبُ',
        tr: 'Sen bir güneşsin, diğer hükümdarlar ise yıldızlar; güneş doğduğunda onlardan tek bir yıldız bile görünmez.',
        en: 'For you are a sun and other kings are stars; when the sun rises, not a single star remains visible.'
      },
      links: ['hassan']
    },
    {
      id: 'antere', type: 'poet', era: 'cahiliye', year: 608,
      hijri: { tr: 'ö. ~608 m.', ar: 'ت. نحو 608م', en: 'd. c. 608 CE' },
      name:  { tr: 'Antere b. Şeddâd', ar: 'عنترة بن شدّاد', en: 'Antarah ibn Shaddad' },
      epithet:{ tr: 'Muallaka şairi · Hamâset ve fütüvvet timsali', ar: 'صاحب المعلّقة · فارس عبس وشاعرها', en: 'Warrior-poet of the Mu‘allaqat' },
      cities: ['necid', 'mekke'],
      works:  { tr: 'Muallaka (Hel gâdere’ş-şuarâ) · Dîvân', ar: 'المعلّقة (هَلْ غَادَرَ الشُّعَرَاءُ) · الديوان', en: 'The Mu‘allaqah · Diwan' },
      quote:  {
        ar: 'هَلْ غَادَرَ الشُّعَرَاءُ مِنْ مُتَرَدَّمِ  *  أَمْ هَلْ عَرَفْتَ الدَّارَ بَعْدَ تَوَهُّمِ',
        tr: 'Şairler söylenmedik, yamalanacak bir yer mi bıraktı? Yoksa bunca kuşku ve hayalden sonra sevgilinin yurdunu tanıyabildin mi?',
        en: 'Have the poets left any patch unmended? Or did you recognise the campsite after all your doubt?'
      },
      links: ['imruulkays']
    },

    /* ===================== SADRU'L-İSLÂM & EMEVÎ ===================== */
    {
      id: 'hutaya', type: 'poet', era: 'emevi', year: 665,
      hijri: { tr: 'ö. ~45/665', ar: 'ت. نحو 45هـ / 665م', en: 'd. c. 45/665' },
      name:  { tr: 'el-Hutay’a', ar: 'الحطيئة', en: 'Al-Hutay’ah' },
      epithet:{ tr: 'Muhadram şair · Hiciv ve üslup ustası', ar: 'شاعر مخضرم · من فحول الهجاء', en: 'Mukhadram master of satire' },
      cities: ['necid', 'medine'],
      works:  { tr: 'Dîvânü’l-Hutay’a (Züheyr mektebinin devamcısı)', ar: 'ديوان الحطيئة (مدرسة زهير بن أبي سلمى)', en: 'Diwan al-Hutay’ah' },
      quote:  {
        ar: 'مَنْ يَفْعَلِ الْخَيْرَ لَا يَعْدَمْ جَوَازِيَهُ  *  لَا يَذْهَبُ الْعُرْفُ بَيْنَ اللَّهِ وَالنَّاسِ',
        tr: 'İyilik yapan, karşılığından mahrum kalmaz; iyilik Allah katında da insanlar arasında da zayi olmaz.',
        en: 'Whoever does good shall never lack its reward; kindness is never lost between God and humanity.'
      },
      links: ['hassan']
    },
    {
      id: 'hassan', type: 'poet', era: 'emevi', year: 674,
      hijri: { tr: 'ö. 54/674', ar: 'ت. 54هـ / 674م', en: 'd. 54/674' },
      name:  { tr: 'Hassân b. Sâbit', ar: 'حسّان بن ثابت', en: 'Hassan ibn Thabit' },
      epithet:{ tr: 'Şâirü’r-Resûl · Medine’nin sözcüsü', ar: 'شاعر الرسول ﷺ · شاعر الأنصار', en: 'Poet of the Prophet' },
      cities: ['medine', 'sam'],
      works:  { tr: 'Dîvânü Hassân b. Sâbit', ar: 'ديوان حسّان بن ثابت', en: 'Diwan Hassan ibn Thabit' },
      quote:  {
        ar: 'وَأَحْسَنُ مِنْكَ لَمْ تَرَ قَطُّ عَيْنِي  *  وَأَجْمَلُ مِنْكَ لَمْ تَلِدِ النِّسَاءُ',
        tr: 'Gözüm senden daha güzelini asla görmedi; anneler senden daha yakışıklısını doğurmadı.',
        en: 'My eyes have never beheld anyone fairer than you, nor has any woman borne one more noble.'
      },
      links: ['nabiga']
    },
    {
      id: 'cerir', type: 'poet', era: 'emevi', year: 728,
      hijri: { tr: 'ö. 110/728', ar: 'ت. 110هـ / 728م', en: 'd. 110/728' },
      name:  { tr: 'Cerîr b. Atıyye', ar: 'جرير بن عطية', en: 'Jarir ibn Atiyyah' },
      epithet:{ tr: 'Emevî dönemi nakâiz ve gazel ustası', ar: 'أحد فرسان النقائض والغزل العفيف', en: 'Umayyad master of naqa’id & ghazal' },
      cities: ['necid', 'basra', 'sam'],
      works:  { tr: 'Dîvânü Cerîr · en-Nakâiz', ar: 'ديوان جرير · النقائض بين جرير والفرزدق', en: 'Diwan · The Naqa’id' },
      quote:  {
        ar: 'إِنَّ الْعُيُونَ الَّتِي فِي طَرْفِهَا حَوَرٌ  *  قَتَلْنَنَا ثُمَّ لَمْ يُحْيِينَ قَتْلَانَا',
        tr: 'Bakışında âhu cazibesi taşıyan o gözler bizi öldürdü, sonra ölülerimizi bir daha diriltmedi.',
        en: 'Those eyes with deep dark contrast in their gaze slew us, and never brought their slain back to life.'
      },
      links: ['ferezdak']
    },
    {
      id: 'ferezdak', type: 'poet', era: 'emevi', year: 732,
      hijri: { tr: 'ö. 114/732', ar: 'ت. 114هـ / 732م', en: 'd. 114/732' },
      name:  { tr: 'el-Ferezdak', ar: 'الفرزدق', en: 'Al-Farazdaq' },
      epithet:{ tr: 'Emevî fahriye ve nakâiz şairi', ar: 'شاعر الفخر والنقائض في العصر الأموي', en: 'Umayyad poet of fakhr and flyting' },
      cities: ['basra', 'medine', 'sam'],
      works:  { tr: 'Dîvânü’l-Ferezdak · Zeynelâbidîn Methiyesi', ar: 'ديوان الفرزدق · الميمية في زين العابدين', en: 'Diwan · Ode to Zayn al-Abidin' },
      quote:  {
        ar: 'هَذَا الَّذِي تَعْرِفُ الْبَطْحَاءُ وَطْأَتَهُ  *  وَالْبَيْتُ يَعْرِفُهُ وَالْحِلُّ وَالْحَرَمُ',
        tr: 'Bu, Mekke vadisinin ayak izini tanıdığı, Kâbe’nin, Hıll ve Harem’in bildiği kimsedir.',
        en: 'This is he whose footsteps the valley of Mecca knows, known to the Sacred House, both inside and beyond the sanctuary.'
      },
      links: ['cerir']
    },

    /* ===================== ABBÂSÎ ALTIN ÇAĞI ===================== */
    {
      id: 'halil', type: 'scholar', era: 'abbasi', year: 791,
      hijri: { tr: 'ö. 175/791', ar: 'ت. 175هـ / 791م', en: 'd. 175/791' },
      name:  { tr: 'el-Halîl b. Ahmed el-Ferâhîdî', ar: 'الخليل بن أحمد الفراهيدي', en: 'Al-Khalil ibn Ahmad' },
      epithet:{ tr: 'Arûz ilminin ve Arap sözlükçülüğünün kurucusu', ar: 'واضع علم العروض ومؤلّف أوّل معجم عربي', en: 'Founder of Arabic prosody & lexicography' },
      cities: ['basra', 'mekke'],
      works:  { tr: 'Kitâbü’l-Ayn · Arûz Daireleri', ar: 'كتاب العين · دوائر العروض', en: 'Kitab al-Ayn · Circles of Prosody' },
      quote:  {
        ar: 'الرِّجَالُ أَرْبَعَةٌ: رَجُلٌ يَدْرِي وَيَدْرِي أَنَّهُ يَدْرِي، فَذَاكَ عَالِمٌ فَاتَّبِعُوهُ',
        tr: 'İnsanlar dörttür: Bilen ve bildiğini bilen kişi âlimdir; ona tâbi olun.',
        en: 'People are of four kinds: the one who knows and knows that he knows is a scholar—follow him.'
      },
      links: ['sibeveyhi']
    },
    {
      id: 'sibeveyhi', type: 'scholar', era: 'abbasi', year: 796,
      hijri: { tr: 'ö. 180/796', ar: 'ت. 180هـ / 796م', en: 'd. 180/796' },
      name:  { tr: 'Sîbeveyhi', ar: 'سيبويه', en: 'Sibawayh' },
      epithet:{ tr: 'Nahiv imamı · Basra dil ekolünün zirvesi', ar: 'إمام النحاة · صاحب «الكتاب»', en: 'Imam of Arabic grammar' },
      cities: ['siraz', 'basra', 'bagdat'],
      works:  { tr: 'el-Kitâb (Kur’ân-ı Nahiv)', ar: 'الكتاب في النحو', en: 'Al-Kitab (The Book of Grammar)' },
      quote:  {
        ar: 'هَذَا بَابُ عِلْمِ مَا الْكَلِمُ مِنَ الْعَرَبِيَّةِ: فَالْكَلِمُ اسْمٌ وَفِعْلٌ وَحَرْفٌ جَاءَ لِمَعْنًى',
        tr: 'Bu, Arapçadaki kelimelerin ne olduğunu bilme bâbıdır: Kelime isim, fiil ve bir mana için gelen harftir.',
        en: 'This is the chapter on what words are in Arabic: a word is a noun, a verb, or a particle carrying meaning.'
      },
      links: ['halil', 'cahiz']
    },
    {
      id: 'ebu-nuvas', type: 'poet', era: 'abbasi', year: 813,
      hijri: { tr: 'ö. 198/813', ar: 'ت. 198هـ / 813م', en: 'd. 198/813' },
      name:  { tr: 'Ebû Nüvâs', ar: 'أبو نوّاس', en: 'Abu Nuwas' },
      epithet:{ tr: 'Abbâsî yenilikçi (muhdes) şiirinin öncüsü', ar: 'رائد التجديد الشعري في العصر العباسي', en: 'Pioneer of Abbasid modernist poetry' },
      cities: ['ahvaz', 'basra', 'bagdat'],
      works:  { tr: 'Dîvânü Ebî Nüvâs · Zühdiyyât', ar: 'ديوان أبي نوّاس · الزهديات', en: 'Diwan · Zuhdiyyat' },
      quote:  {
        ar: 'يَا رَبِّ إِنْ عَظُمَتْ ذُنُوبِي كَثْرَةً  *  فَلَقَدْ عَلِمْتُ بِأَنَّ عَفْوَكَ أَعْظَمُ',
        tr: 'Ey Rabbim! Günahlarım çoklukla büyümüş olsa da şüphesiz biliyorum ki Senin affın daha büyüktür.',
        en: 'O Lord, though my sins be vast in number, I know well that Your forgiveness is vaster still.'
      },
      links: ['ebul-atahiye']
    },
    {
      id: 'ebul-atahiye', type: 'poet', era: 'abbasi', year: 826,
      hijri: { tr: 'ö. 211/826', ar: 'ت. 211هـ / 826م', en: 'd. 211/826' },
      name:  { tr: 'Ebü’l-Atâhiye', ar: 'أبو العتاهية', en: 'Abu al-Atahiyah' },
      epithet:{ tr: 'Hikemî ve zühdî şiirin pîri', ar: 'شاعر الزهد والحكمة والمثل السائر', en: 'Master of ascetic & gnomic poetry' },
      cities: ['kufe', 'bagdat'],
      works:  { tr: 'Dîvânü Ebî’l-Atâhiye · Zâtü’l-emsâl', ar: 'ديوان أبي العتاهية · ذات الأمثال', en: 'Diwan · Dhat al-Amthal' },
      quote:  {
        ar: 'أَلَا لَيْتَ الشَّبَابَ يَعُودُ يَوْمًا  *  فَأُخْبِرَهُ بِمَا فَعَلَ الْمَشِيبُ',
        tr: 'Ah, keşke gençlik bir gün geri dönse de ihtiyarlığın bana neler ettiğini ona bir haber versem!',
        en: 'Would that youth might return for a single day, so I could tell it what grey hair has done to me.'
      },
      links: ['ibnul-verdi', 'mutenebbi']
    },
    {
      id: 'ebu-temmam', type: 'poet', era: 'abbasi', year: 846,
      hijri: { tr: 'ö. 231/846', ar: 'ت. 231هـ / 846م', en: 'd. 231/846' },
      name:  { tr: 'Ebû Temmâm', ar: 'أبو تمّام', en: 'Abu Tammam' },
      epithet:{ tr: 'Bedî‘ üslubunun ve Hamâse seçkisinin ustası', ar: 'إمام مذهب البديع وصاحب «الحماسة»', en: 'Master of badi‘ style & compiler of al-Hamasah' },
      cities: ['sam', 'kahire', 'bagdat', 'musul'],
      works:  { tr: 'Dîvân · Dîvânü’l-Hamâse', ar: 'الديوان · ديوان الحماسة', en: 'Diwan · Anthology of al-Hamasah' },
      quote:  {
        ar: 'السَّيْفُ أَصْدَقُ أَنْبَاءً مِنَ الْكُتُبِ  *  فِي حَدِّهِ الْحَدُّ بَيْنَ الْجِدِّ وَاللَّعِبِ',
        tr: 'Kılıç, (müneccimlerin) kitaplarından daha doğru haber verir; ciddiyet ile oyun arasındaki sınır onun keskin ağzındadır.',
        en: 'The sword gives truer tidings than the astrologers’ books; in its edge lies the boundary between earnestness and play.'
      },
      links: ['buhturi', 'ibnul-mutez']
    },
    {
      id: 'cahiz', type: 'scholar', era: 'abbasi', year: 869,
      hijri: { tr: 'ö. 255/869', ar: 'ت. 255هـ / 869م', en: 'd. 255/869' },
      name:  { tr: 'el-Câhiz', ar: 'الجاحظ', en: 'Al-Jahiz' },
      epithet:{ tr: 'Arap nesrinin ve beyân düşüncesinin kurucu üstadı', ar: 'عميد النثر العربي ومؤسّس البيان', en: 'Master of Arabic prose & foundational rhetoric' },
      cities: ['basra', 'bagdat', 'samerra'],
      works:  { tr: 'el-Beyân ve’t-tebyîn · el-Hayevân · el-Buhalâ', ar: 'البيان والتبيين · الحيوان · البخلاء', en: 'Al-Bayan wa’l-Tabyin · Book of Animals' },
      quote:  {
        ar: 'الْمَعَانِي مَطْرُوحَةٌ فِي الطَّرِيقِ يَعْرِفُهَا الْعَجَمِيُّ وَالْعَرَبِيُّ، وَإِنَّمَا الشَّأْنُ فِي إِقَامَةِ الْوَزْنِ وَتَخَيُّرِ اللَّفْظِ',
        tr: 'Manalar yolun ortasında atılı durur; Arap da acem de onları bilir. Asıl hüner vezni kurmak, lafzı seçmek ve güzel dokumaktır.',
        en: 'Meanings lie scattered along the road, known to Arab and non-Arab alike; mastery lies in choosing words and crafting form.'
      },
      links: ['curcani', 'askeri']
    },
    {
      id: 'buhturi', type: 'poet', era: 'abbasi', year: 897,
      hijri: { tr: 'ö. 284/897', ar: 'ت. 284هـ / 897م', en: 'd. 284/897' },
      name:  { tr: 'el-Buhtürî', ar: 'البحتري', en: 'Al-Buhturi' },
      epithet:{ tr: 'Tabiî akıcılığın (Amûdü’ş-şi‘r) temsilcisi', ar: 'شاعر الطبع والديباجة · صاحب «سينية الإيوان»', en: 'Champion of natural lyricism (amud al-shi‘r)' },
      cities: ['halep', 'bagdat', 'samerra'],
      works:  { tr: 'Dîvân · Sîniyyetü’l-Buhtürî · el-Hamâse', ar: 'الديوان · سينية إيوان كسرى · الحماسة', en: 'Diwan · The Siniyyah Ode' },
      quote:  {
        ar: 'صُنْتُ نَفْسِي عَمَّا يُدَنِّسُ نَفْسِي  *  وَتَرَفَّعْتُ عَنْ جَدَا كُلِّ جِبْسِ',
        tr: 'Nefsimi onu kirletecek her şeyden korudum; her bayağı kimsenin ihsanından yüce tuttum kendimi.',
        en: 'I guarded my soul from whatever would stain it, and rose above the favours of every ignoble man.'
      },
      links: ['ebu-temmam', 'mutenebbi']
    },
    {
      id: 'ibnul-mutez', type: 'scholar', era: 'abbasi', year: 908,
      hijri: { tr: 'ö. 296/908', ar: 'ت. 296هـ / 908م', en: 'd. 296/908' },
      name:  { tr: 'İbnü’l-Mu‘tez', ar: 'ابن المعتزّ', en: 'Ibn al-Mu‘tazz' },
      epithet:{ tr: 'İlm-i Bedî‘i müstakil kitapla sistematize eden âlim-şair', ar: 'مؤلّف «كتاب البديع» والشاعر الخليفة', en: 'Author of the first treatise on Badi‘' },
      cities: ['samerra', 'bagdat'],
      works:  { tr: 'Kitâbü’l-Bedî‘ · Tabakâtü’ş-şuarâ', ar: 'كتاب البديع · طبقات الشعراء', en: 'Kitab al-Badi‘ · Tabaqat al-Shu‘ara’' },
      quote:  {
        ar: 'وَمَا جَمَعَ قَبْلِي فُنُونَ الْبَدِيعِ وَلَا سَبَقَنِي إِلَى تَأْلِيفِهِ مُؤَلِّفٌ',
        tr: 'Kitâbü’l-Bedî‘de istiare, tecnîs, mutâbaka gibi sanatları Kur’ân, hadis ve eski Arap şiirinden örneklerle ilk kez müstakil bir eserde topladı.',
        en: 'In Kitab al-Badi‘, he first gathered metaphor, paronomasia, and antithesis in a standalone treatise grounded in the Qur’an and early Arabic verse.'
      },
      isSummary: true,
      links: ['ebu-temmam', 'kudame']
    },
    {
      id: 'kudame', type: 'scholar', era: 'abbasi', year: 948,
      hijri: { tr: 'ö. 337/948', ar: 'ت. 337هـ / 948م', en: 'd. 337/948' },
      name:  { tr: 'Kudâme b. Ca‘fer', ar: 'قدامة بن جعفر', en: 'Qudamah ibn Ja‘far' },
      epithet:{ tr: 'Sistematik şiir tenkidinin öncüsü', ar: 'رائد النقد الشعري المنهجي', en: 'Pioneer of systematic poetic criticism' },
      cities: ['bagdat'],
      works:  { tr: 'Nakdü’ş-şi‘r · Cevâhirü’l-elfâz', ar: 'نقد الشعر · جواهر الألفاظ', en: 'Naqd al-Shi‘r (Criticism of Poetry)' },
      quote:  {
        ar: 'الشِّعْرُ قَوْلٌ مَوْزُونٌ مُقَفًّى يَدُلُّ عَلَى مَعْنًى',
        tr: 'Şiir; bir manaya delâlet eden, vezinli ve kafiyeli sözdür.',
        en: 'Poetry is metred, rhymed speech that signifies a meaning.'
      },
      links: ['ibnul-mutez', 'askeri']
    },
    {
      id: 'mutenebbi', type: 'poet', era: 'abbasi', year: 965,
      hijri: { tr: 'ö. 354/965', ar: 'ت. 354هـ / 965م', en: 'd. 354/965' },
      name:  { tr: 'el-Mütenebbî', ar: 'أبو الطيّب المتنبّي', en: 'Al-Mutanabbi' },
      epithet:{ tr: 'Klasik Arap şiirinin zirvesi · Hikmet ve hamâset', ar: 'مالئ الدنيا وشاغل الناس', en: 'Pinnacle of classical Arabic poetry' },
      cities: ['kufe', 'halep', 'kahire', 'siraz', 'bagdat'],
      works:  { tr: 'Dîvânü’l-Mütenebbî · Seyfiyyât', ar: 'ديوان المتنبّي · السيفيات', en: 'Diwan · The Sayfiyyat' },
      quote:  {
        ar: 'عَلَى قَدْرِ أَهْلِ الْعَزْمِ تَأْتِي الْعَزَائِمُ  *  وَتَأْتِي عَلَى قَدْرِ الْكِرَامِ الْمَكَارِمُ',
        tr: 'Büyük azimler, azim sahiplerinin çapına göre gelir; yüce erdemler de kerem sahiplerinin kadri ölçüsünce tecellî eder.',
        en: 'Great resolves come in measure to the resolute, and noble deeds in measure to the noble.'
      },
      links: ['buhturi', 'maarri', 'ibnul-verdi']
    },
    {
      id: 'askeri', type: 'scholar', era: 'abbasi', year: 1009,
      hijri: { tr: 'ö. ~400/1009', ar: 'ت. نحو 400هـ / 1009م', en: 'd. c. 400/1009' },
      name:  { tr: 'Ebû Hilâl el-Askerî', ar: 'أبو هلال العسكري', en: 'Abu Hilal al-Askari' },
      epithet:{ tr: 'Belâgat ve yakın anlamlılar (furûk) üstadı', ar: 'صاحب «الصناعتين» و«الفروق اللغوية»', en: 'Master of rhetoric & semantic distinctions' },
      cities: ['ahvaz', 'basra'],
      works:  { tr: 'Kitâbü’s-Sınâateyn · el-Furûku’l-lugaviyye', ar: 'كتاب الصناعتين · الفروق اللغوية', en: 'Kitab al-Sina‘atayn · Al-Furuq al-Lughawiyyah' },
      quote:  {
        ar: 'إِنَّ أَحَقَّ الْعُلُومِ بِالتَّعَلُّمِ وَأَوْلَاهَا بِالتَّحَفُّظِ بَعْدَ الْمَعْرِفَةِ بِاللَّهِ عِلْمُ الْبَلَاغَةِ وَمَعْرِفَةُ الْفَصَاحَةِ',
        tr: 'Allah’ı bilmekten sonra öğrenilmeye ve korunmaya en lâyık ilim, belâgat ilmi ve fesâhat bilgisidir.',
        en: 'After the knowledge of God, the discipline most worthy of study and mastery is the science of eloquence and rhetoric.'
      },
      links: ['cahiz', 'curcani']
    },
    {
      id: 'sealibi', type: 'scholar', era: 'abbasi', year: 1038,
      hijri: { tr: 'ö. 429/1038', ar: 'ت. 429هـ / 1038م', en: 'd. 429/1038' },
      name:  { tr: 'es-Se‘âlibî', ar: 'أبو منصور الثعالبي', en: 'Al-Tha‘alibi' },
      epithet:{ tr: 'Fıkhü’l-luga ve edebiyat tarihçisi', ar: 'صاحب «فقه اللغة» و«يتيمة الدهر»', en: 'Philologist & literary anthologist' },
      cities: ['nisabur', 'curcan', 'harizm'],
      works:  { tr: 'Fıkhü’l-luga · Yetîmetü’d-dehr · Lübâbü’l-âdâb', ar: 'فقه اللغة · يتيمة الدهر · لباب الآداب', en: 'Fiqh al-Lughah · Yatimat al-Dahr' },
      quote:  {
        ar: 'مَنْ أَحَبَّ اللَّهَ تَعَالَى أَحَبَّ رَسُولَهُ، وَمَنْ أَحَبَّ الرَّسُولَ أَحَبَّ الْعَرَبَ، وَمَنْ أَحَبَّ الْعَرَبَ أَحَبَّ الْعَرَبِيَّةَ',
        tr: 'Allah’ı seven Resûlü’nü sever; Resûlü’nü seven Arapları, Arapları seven de Arapçayı sever.',
        en: 'Whoever loves God loves His Messenger, and whoever loves the Messenger loves the Arabic tongue in which the Book was revealed.'
      },
      links: ['curcani']
    },

    /* ===================== ENDÜLÜS & KLASİK ZİRVE ===================== */
    {
      id: 'maarri', type: 'poet', era: 'endulus', year: 1057,
      hijri: { tr: 'ö. 449/1057', ar: 'ت. 449هـ / 1057م', en: 'd. 449/1057' },
      name:  { tr: 'Ebü’l-Alâ el-Maarrî', ar: 'أبو العلاء المعرّي', en: 'Abu al-Ala’ al-Ma‘arri' },
      epithet:{ tr: 'Rehînü’l-mahbeseyn · Felsefî şiir ve edebî tenkit', ar: 'رهين المحبسين · شاعر الفلسفة واللزوميات', en: 'Philosopher-poet of Ma‘arra' },
      cities: ['maarra', 'halep', 'bagdat'],
      works:  { tr: 'Lüzûmiyyât · Saktü’z-zend · Risâletü’l-Gufrân', ar: 'اللزوميات · سقط الزند · رسالة الغفران', en: 'Luzumiyyat · Epistle of Forgiveness' },
      quote:  {
        ar: 'خَفِّفِ الْوَطْءَ مَا أَظُنُّ أَدِيمَ  *  الْأَرْضِ إِلَّا مِنْ هَذِهِ الْأَجْسَادِ',
        tr: 'Adımını hafif bas; zira yeryüzünün toprağı, zannımca ancak bu bedenlerden ibarettir.',
        en: 'Tread lightly, for I believe the very crust of the earth is made of nothing but these bodies.'
      },
      links: ['mutenebbi', 'ibnul-verdi']
    },
    {
      id: 'ibn-resik', type: 'scholar', era: 'endulus', year: 1064,
      hijri: { tr: 'ö. 456/1064', ar: 'ت. 456هـ / 1064م', en: 'd. 456/1064' },
      name:  { tr: 'İbn Reşîk el-Kayrevânî', ar: 'ابن رشيق القيرواني', en: 'Ibn Rashiq al-Qayrawani' },
      epithet:{ tr: 'Mağrib’in en büyük şiir nazariyatçısı', ar: 'صاحب «العمدة في محاسن الشعر وآدابه ونقده»', en: 'Maghribi theorist of poetics' },
      cities: ['kayrevan'],
      works:  { tr: 'el-Umde fî mehâsini’ş-şi‘r ve âdâbihî ve nakdih', ar: 'العمدة في محاسن الشعر وآدابه ونقده', en: 'Al-Umdah (The Pillar of Poetics)' },
      quote:  {
        ar: 'اللَّفْظُ جِسْمٌ وَرُوحُهُ الْمَعْنَى، وَارْتِبَاطُهُ بِهِ كَارْتِبَاطِ الرُّوحِ بِالْجِسْمِ',
        tr: 'Lafız bir bedendir, ruhu ise manadır; ikisinin birbirine bağlılığı ruhun bedene bağlılığı gibidir.',
        en: 'Expression is a body and meaning is its spirit; their bond is like the bond of spirit to body.'
      },
      links: ['kudame', 'ibn-zeydun']
    },
    {
      id: 'ibn-zeydun', type: 'poet', era: 'endulus', year: 1071,
      hijri: { tr: 'ö. 463/1071', ar: 'ت. 463هـ / 1071م', en: 'd. 463/1071' },
      name:  { tr: 'İbn Zeydûn', ar: 'ابن زيدون', en: 'Ibn Zaydun' },
      epithet:{ tr: 'Endülüs’ün Buhtürî’si · Meşhur Nûniyye şairi', ar: 'بحتريّ المغرب · صاحب النونية الشهيرة', en: 'Andalusian lyric master of the Nuniyyah' },
      cities: ['kurtuba', 'isbiliye'],
      works:  { tr: 'Dîvân · en-Nûniyye (Edha’t-tenâî) · er-Risâletü’l-Ciddiyye', ar: 'الديوان · النونية (أضْحَى التَّنَائِي) · الرسالة الجدية', en: 'Diwan · The Nuniyyah Ode' },
      quote:  {
        ar: 'أَضْحَى التَّنَائِي بَدِيلًا مِنْ تَدَانِينَا  *  وَنَابَ عَنْ طِيبِ لُقْيَانَا تَجَافِينَا',
        tr: 'Uzaklaşma, yakınlığımızın yerini aldı; hoş buluşmalarımızın yerine ise ayrılığımız geçti.',
        en: 'Distance has come to replace our nearness, and estrangement stands in place of our sweet meetings.'
      },
      links: ['buhturi', 'ibn-resik']
    },
    {
      id: 'curcani', type: 'scholar', era: 'endulus', year: 1078,
      hijri: { tr: 'ö. 471/1078', ar: 'ت. 471هـ / 1078م', en: 'd. 471/1078' },
      name:  { tr: 'Abdülkâhir el-Cürcânî', ar: 'عبد القاهر الجرجاني', en: 'Abd al-Qahir al-Jurjani' },
      epithet:{ tr: 'Belâgat ilminin ve Nazım kuramının gerçek kurucusu', ar: 'مؤسّس علم البلاغة ونظرية النظم', en: 'Founder of classical Arabic rhetoric & Nazm theory' },
      cities: ['curcan'],
      works:  { tr: 'Delâilü’l-i‘câz · Esrârü’l-belâga', ar: 'دلائل الإعجاز · أسرار البلاغة', en: 'Dala’il al-I‘jaz · Asrar al-Balaghah' },
      quote:  {
        ar: 'لَيْسَ النَّظْمُ إِلَّا أَنْ تَضَعَ كَلَامَكَ الْوَضْعَ الَّذِي يَقْتَضِيهِ عِلْمُ النَّحْوِ',
        tr: 'Nazım, sözünü yalnızca nahiv ilminin (sözdizimsel anlam ilişkilerinin) gerektirdiği yere koymandır.',
        en: 'Literary composition (nazm) is nothing other than placing your speech in the order demanded by the semantic relations of grammar.'
      },
      links: ['cahiz', 'zemahseri', 'sekkaki']
    },
    {
      id: 'zemahseri', type: 'scholar', era: 'endulus', year: 1144,
      hijri: { tr: 'ö. 538/1144', ar: 'ت. 538هـ / 1144م', en: 'd. 538/1144' },
      name:  { tr: 'ez-Zemahşerî', ar: 'جار الله الزمخشري', en: 'Al-Zamakhshari' },
      epithet:{ tr: 'Cârullah · Belâgat odaklı Kur’ân tefsiri ve sözlükçülük', ar: 'جار الله · صاحب «الكشّاف» و«أساس البلاغة»', en: 'Rhetorical exegete & lexicographer' },
      cities: ['harizm', 'bagdat', 'mekke'],
      works:  { tr: 'el-Keşşâf · Esâsü’l-belâga · el-Mufassal', ar: 'الكشّاف · أساس البلاغة · المفصّل', en: 'Al-Kashshaf · Asas al-Balaghah' },
      quote:  {
        ar: 'طَبَّقَ نَظَرِيَّةَ النَّظْمِ وَعِلْمَيِ الْمَعَانِي وَالْبَيَانِ تَطْبِيقًا عَمَلِيًّا فِي تَفْسِيرِ «الْكَشَّافِ»، وَفَرَّقَ بَيْنَ الْحَقِيقَةِ وَالْمَجَازِ فِي «أَسَاسِ الْبَلَاغَةِ».',
        tr: 'Nazım kuramını ve meânî–beyân inceliklerini el-Keşşâf tefsirinde uygulamalı olarak işledi; Esâsü’l-belâga’da kelimelerin hakikat ve mecaz anlamlarını ayırdı.',
        en: 'Applied ma‘ani and bayan systematically in al-Kashshaf, and distinguished literal from figurative usage across the lexicon in Asas al-Balaghah.'
      },
      isSummary: true,
      links: ['curcani', 'sekkaki']
    },
    {
      id: 'sekkaki', type: 'scholar', era: 'endulus', year: 1229,
      hijri: { tr: 'ö. 626/1229', ar: 'ت. 626هـ / 1229م', en: 'd. 626/1229' },
      name:  { tr: 'es-Sekkâkî', ar: 'أبو يعقوب السكّاكي', en: 'Al-Sakkaki' },
      epithet:{ tr: 'Belâgatı Meânî–Beyân–Bedî‘ üçlü sistemine kavuşturan âlim', ar: 'صاحب «مفتاح العلوم» ومنظّم علوم البلاغة الثلاثة', en: 'Systematiser of the tripartite rhetoric' },
      cities: ['harizm', 'semerkant'],
      works:  { tr: 'Miftâhü’l-ulûm', ar: 'مفتاح العلوم', en: 'Miftah al-Ulum (Key of the Sciences)' },
      quote:  {
        ar: 'جَمَعَ فِي «مِفْتَاحِ الْعُلُومِ» الصَّرْفَ وَالنَّحْوَ وَالْبَلَاغَةَ، وَأَرْسَى التَّقْسِيمَ الثُّلَاثِيَّ الْمَشْهُورَ: الْمَعَانِي وَالْبَيَانُ وَالْبَدِيعُ.',
        tr: 'Miftâhü’l-ulûm’da sarf, nahiv ve belâgatı tek çatıda birleştirerek belâgatın klasik üçlü tasnifini (Meânî, Beyân, Bedî‘) yerleştirdi.',
        en: 'United morphology, syntax, and rhetoric in Miftah al-Ulum, establishing the enduring tripartite division: Ma‘ani, Bayan, and Badi‘.'
      },
      isSummary: true,
      links: ['curcani', 'kazvini']
    },
    {
      id: 'ibnul-esir', type: 'scholar', era: 'endulus', year: 1239,
      hijri: { tr: 'ö. 637/1239', ar: 'ت. 637هـ / 1239م', en: 'd. 637/1239' },
      name:  { tr: 'Ziyâüddin İbnü’l-Esîr', ar: 'ضياء الدين ابن الأثير', en: 'Diya’ al-Din Ibn al-Athir' },
      epithet:{ tr: 'Edebî belâgat ve kâtip/şair tenkitçisi', ar: 'صاحب «المثل السائر في أدب الكاتب والشاعر»', en: 'Literary critic of prose & poetry' },
      cities: ['cizre', 'musul', 'sam', 'bagdat'],
      works:  { tr: 'el-Meselü’s-sâir · el-Câmiu’l-kebîr', ar: 'المثل السائر · الجامع الكبير في صناعة المنظوم والمنثور', en: 'Al-Mathal al-Sa’ir' },
      quote:  {
        ar: 'عِلْمُ الْبَيَانِ لِتَأْلِيفِ النَّظْمِ وَالنَّثْرِ بِمَنْزِلَةِ أُصُولِ الْفِقْهِ لِلْأَحْكَامِ وَأَدِلَّتِهَا',
        tr: 'Beyân ilmi, nazım ve nesir telifi için; fıkıh usûlünün hükümler ve delilleri karşısındaki konumu gibidir.',
        en: 'The science of eloquence stands to prose and verse as legal theory stands to jurisprudence.'
      },
      links: ['curcani', 'kazvini']
    },

    /* ===================== MEMLÜK & ŞERH DÖNEMİ ===================== */
    {
      id: 'kazvini', type: 'scholar', era: 'memluk', year: 1338,
      hijri: { tr: 'ö. 739/1338', ar: 'ت. 739هـ / 1338م', en: 'd. 739/1338' },
      name:  { tr: 'Hatîb el-Kazvînî', ar: 'الخطيب القزويني', en: 'Al-Khatib al-Qazwini' },
      epithet:{ tr: 'Medrese belâgat müfredatının mimarı', ar: 'صاحب «تلخيص المفتاح» و«الإيضاح في علوم البلاغة»', en: 'Architect of the standard rhetoric curriculum' },
      cities: ['kazvin', 'sam', 'kahire'],
      works:  { tr: 'Telhîsü’l-Miftâh · el-Îzâh fî ulûmi’l-belâga', ar: 'تلخيص المفتاح · الإيضاح في علوم البلاغة', en: 'Talkhis al-Miftah · Al-Idah' },
      quote:  {
        ar: 'الْبَلَاغَةُ فِي الْكَلَامِ مُطَابَقَتُهُ لِمُقْتَضَى الْحَالِ مَعَ فَصَاحَتِهِ',
        tr: 'Sözde belâgat, fasih olmakla birlikte sözün hâlin gereğine (muktezâ-yı hâle) tam uygun düşmesidir.',
        en: 'Eloquence in speech is its conformity to the exigencies of the situation, together with linguistic clarity.'
      },
      links: ['sekkaki', 'teftazani']
    },
    {
      id: 'ibnul-verdi', type: 'poet', era: 'memluk', year: 1349,
      hijri: { tr: 'ö. 749/1349', ar: 'ت. 749هـ / 1349م', en: 'd. 749/1349' },
      name:  { tr: 'İbnü’l-Verdî', ar: 'زين الدين ابن الوردي', en: 'Ibn al-Wardi' },
      epithet:{ tr: 'Meşhur Lâmiyye (Nasîhatü’l-ihvân) şairi ve edip', ar: 'صاحب اللامية الشهيرة (نصيحة الإخوان)', en: 'Poet of the famed Lamiyyah didactic ode' },
      cities: ['maarra', 'halep', 'sam'],
      works:  { tr: 'Lâmiyyetü İbni’l-Verdî (Nasîhatü’l-ihvân) · Dîvân', ar: 'لامية ابن الوردي (نصيحة الإخوان ومرشدة الخلّان) · الديوان', en: 'Lamiyyat Ibn al-Wardi · Diwan' },
      quote:  {
        ar: 'اعْتَزِلْ ذِكْرَ الْأَغَانِي وَالْغَزَلْ  *  وَقُلِ الْفَصْلَ وَجَانِبْ مَنْ هَزَلْ',
        tr: 'Şarkı ve gazel anmaktan uzaklaş; hak olan kesin sözü söyle ve ciddiyetsizlikten sakın.',
        en: 'Turn aside from idle songs and trifling verse; speak what is decisive and keep clear of levity.'
      },
      links: ['ebul-atahiye', 'maarri', 'mutenebbi']
    },
    {
      id: 'teftazani', type: 'scholar', era: 'memluk', year: 1390,
      hijri: { tr: 'ö. 792/1390', ar: 'ت. 792هـ / 1390م', en: 'd. 792/1390' },
      name:  { tr: 'Sa‘deddin et-Teftâzânî', ar: 'سعد الدين التفتازاني', en: 'Sa‘d al-Din al-Taftazani' },
      epithet:{ tr: 'Telhîs şârihi · Osmanlı ve İslâm medreselerinin belâgat üstadı', ar: 'شارح التلخيص · صاحب «المطوّل» و«المختصر»', en: 'Master commentator on al-Qazwini’s Talkhis' },
      cities: ['nisabur', 'harizm', 'semerkant'],
      works:  { tr: 'el-Mutavvel · Muhtasaru’l-meânî', ar: 'المطوّل · مختصر المعاني', en: 'Al-Mutawwal · Mukhtasar al-Ma‘ani' },
      quote:  {
        ar: 'شَرَحَ «تَلْخِيصَ الْمِفْتَاحِ» فِي «الْمُطَوَّلِ» وَ«مُخْتَصَرِ الْمَعَانِي»، فَصَارَ شَرْحَاهُ الْمَرْجِعَ الْأَسَاسَ لِتَدْرِيسِ الْبَلَاغَةِ قُرُونًا طَوِيلَةً.',
        tr: 'Hatîb el-Kazvînî’nin Telhîs’i üzerine yazdığı el-Mutavvel ve Muhtasaru’l-meânî şerhleri yüzyıllar boyunca medreselerin temel belâgat ders kitabı oldu.',
        en: 'His two commentaries on al-Qazwini’s Talkhis—al-Mutawwal and Mukhtasar al-Ma‘ani—served as the core rhetoric textbooks across madrasas for centuries.'
      },
      isSummary: true,
      links: ['kazvini']
    },

    /* ===================== NAHDA & MODERN ===================== */
    {
      id: 'yazici', type: 'scholar', era: 'modern', year: 1871,
      hijri: { tr: '1800–1871', ar: '1800–1871م', en: '1800–1871' },
      name:  { tr: 'Nâsıf el-Yâzıcî', ar: 'ناصيف اليازجي', en: 'Nasif al-Yaziji' },
      epithet:{ tr: 'Nahda dil ve nahiv öncüsü · Makâme ve belâgat müellifi', ar: 'رائد النهضة اللغوية · صاحب «فصل الخطاب»', en: 'Nahda grammarian & rhetoric reviver' },
      cities: ['beyrut'],
      works:  { tr: 'Faslül-hitâb fî usûli lugati’l-A‘râb · Mecmau’l-bahreyn', ar: 'فصل الخطاب في أصول لغة الأعراب · مجمع البحرين', en: 'Fasl al-Khitab · Majma‘ al-Bahrayn' },
      quote:  {
        ar: 'أَسْهَمَ فِي إِحْيَاءِ النَّحْوِ وَالْبَلَاغَةِ وَفَنِّ الْمَقَامَاتِ فِي عَصْرِ النَّهْضَةِ بِمُؤَلَّفَاتِهِ التَّعْلِيمِيَّةِ وَالْأَدَبِيَّةِ فِي بَيْرُوتَ.',
        tr: '19. yüzyıl Beyrut’unda kaleme aldığı Faslül-hitâb ve Mecmau’l-bahreyn eserleriyle klasik nahiv, belâgat ve makâme geleneğinin modern çağda canlanmasına öncülük etti.',
        en: 'In 19th-century Beirut, his Fasl al-Khitab and Majma‘ al-Bahrayn revitalised classical Arabic grammar, rhetoric, and the maqamah tradition.'
      },
      isSummary: true,
      links: ['sidyak']
    },
    {
      id: 'sidyak', type: 'scholar', era: 'modern', year: 1887,
      hijri: { tr: '1804–1887', ar: '1804–1887م', en: '1804–1887' },
      name:  { tr: 'Ahmed Fâris eş-Şidyâk', ar: 'أحمد فارس الشدياق', en: 'Ahmad Faris al-Shidyaq' },
      epithet:{ tr: 'Nahda sözlükçüsü, edip ve el-Cevâib kurucusu', ar: 'أديب النهضة ولغويّها · مؤسّس «الجوائب»', en: 'Nahda lexicographer, satirist & publisher' },
      cities: ['beyrut', 'kahire', 'istanbul'],
      works:  { tr: 'Gunyetü’t-tâlib · es-Sâk ale’s-sâk · el-Câsûs ale’l-Kâmûs', ar: 'غنية الطالب · الساق على الساق · الجاسوس على القاموس', en: 'Ghunyat al-Talib · Leg over Leg' },
      quote:  {
        ar: 'جَمَعَ بَيْنَ التَّحْقِيقِ الْمُعْجَمِيِّ وَالنَّقْدِ اللُّغَوِيِّ وَالصِّحَافَةِ الْعَرَبِيَّةِ، وَأَسَّسَ جَرِيدَةَ «الْجَوَائِبِ» فِي إِسْطَنْبُولَ.',
        tr: 'Lübnan’dan Kahire ve İstanbul’a uzanan hayatında sözlük tenkidi (el-Câsûs ale’l-Kâmûs), nahiv (Gunyetü’t-tâlib) ve el-Cevâib gazetesiyle Arap dilinin modernleşmesine yön verdi.',
        en: 'Across Lebanon, Cairo, and Istanbul, he shaped modern Arabic prose through lexicographical critique, grammar (Ghunyat al-Talib), and the newspaper al-Jawa’ib.'
      },
      isSummary: true,
      links: ['yazici']
    },
    {
      id: 'sevki', type: 'poet', era: 'modern', year: 1932,
      hijri: { tr: '1868–1932', ar: '1868–1932م', en: '1868–1932' },
      name:  { tr: 'Ahmed Şevkî', ar: 'أحمد شوقي', en: 'Ahmad Shawqi' },
      epithet:{ tr: 'Emîrü’ş-şuarâ · Modern klasikçi şiirin zirvesi', ar: 'أمير الشعراء · رائد الكلاسيكية الحديثة', en: 'Prince of Poets (Amir al-Shu‘ara’)' },
      cities: ['kahire', 'sam', 'istanbul'],
      works:  { tr: 'eş-Şevkiyyât · Nehcü’l-Bürde · Mecnûn Leylâ', ar: 'الشوقيات · نهج البردة · مجنون ليلى', en: 'Al-Shawqiyyat · Nahj al-Burdah' },
      quote:  {
        ar: 'قُمْ لِلْمُعَلِّمِ وَفِّهِ التَّبْجِيلَا  *  كَادَ الْمُعَلِّمُ أَنْ يَكُونَ رَسُولَا',
        tr: 'Öğretmen için ayağa kalk ve ona hakkı olan saygıyı göster; öğretmen neredeyse bir elçi mertebesindedir.',
        en: 'Rise for the teacher and render full reverence; the teacher is almost a messenger.'
      },
      links: ['mutenebbi']
    },
    {
      id: 'suleyman-isa', type: 'poet', era: 'modern', year: 2013,
      hijri: { tr: '1921–2013', ar: '1921–2013م', en: '1921–2013' },
      name:  { tr: 'Süleyman el-Îsâ', ar: 'سليمان العيسى', en: 'Sulayman al-Isa' },
      epithet:{ tr: 'Modern Suriye şiiri ve çocuk edebiyatının öncüsü', ar: 'شاعر الطفولة والعروبة في الأدب السوري الحديث', en: 'Syrian poet & pioneer of Arabic children’s poetry' },
      cities: ['halep', 'bagdat', 'sam'],
      works:  { tr: 'Dîvânü’l-etfâl · Külliyyât', ar: 'ديوان الأطفال · الأعمال الشعرية الكاملة', en: 'Diwan al-Atfal (Children’s Diwan)' },
      quote:  {
        ar: 'كَرَّسَ جُزْءًا وَاسِعًا مِنْ شِعْرِهِ لِأَدَبِ الطِّفْلِ الْعَرَبِيِّ فِي «دِيوَانِ الْأَطْفَالِ»، مَعَ عِنَايَةٍ بَالِغَةٍ بِالْإِيقَاعِ وَالْفَصَاحَةِ.',
        tr: 'Modern Suriye şiirinin önde gelen isimlerinden olup, özellikle Dîvânü’l-etfâl eseriyle fasih Arapçada çocuk şiiri geleneğini kurumsallaştırdı.',
        en: 'A leading voice of modern Syrian poetry who helped establish a rich, rhythmic tradition of Arabic children’s poetry through Diwan al-Atfal.'
      },
      isSummary: true,
      links: ['adonis']
    },
    {
      id: 'adonis', type: 'poet', era: 'modern', year: 2024,
      hijri: { tr: 'd. 1930', ar: 'و. 1930م', en: 'b. 1930' },
      name:  { tr: 'Adonis (Ali Ahmed Saîd)', ar: 'أدونيس (علي أحمد سعيد)', en: 'Adonis (Ali Ahmad Sa‘id)' },
      epithet:{ tr: 'Modern Arap şiiri ve poetika kuramcısı', ar: 'من أبرز روّاد الحداثة الشعرية والنقد العربي المعاصر', en: 'Leading voice of modern Arabic poetry & poetics' },
      cities: ['lazkiye', 'sam', 'beyrut'],
      works:  { tr: 'el-Müfred bi-sîgati’l-cem‘ · es-Sâbit ve’l-mütehavvil', ar: 'المفرد بصيغة الجمع · الثابت والمتحوّل', en: 'Singular in Plural Form · The Static and the Dynamic' },
      quote:  {
        ar: 'أَعَادَ قِرَاءَةَ التُّرَاثِ الشِّعْرِيِّ الْعَرَبِيِّ فِي «الثَّابِتِ وَالْمُتَحَوِّلِ»، وَقَدَّمَ تَجْرِبَةً حَدَاثِيَّةً تَجْرِيبِيَّةً فِي «الْمُفْرَدِ بِصِيغَةِ الْجَمْعِ».',
        tr: 'es-Sâbit ve’l-mütehavvil ile klasik Arap şiir mirasını yeniden okudu; el-Müfred bi-sîgati’l-cem‘ başta olmak üzere modern Arap poetikasında yeni biçimler denedi.',
        en: 'Re-read the Arabic literary canon in The Static and the Dynamic while pioneering experimental modern poetics in works such as Singular in Plural Form.'
      },
      isSummary: true,
      links: ['suleyman-isa', 'maarri']
    }
  ]
};
