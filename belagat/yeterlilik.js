/* Belâgat & Edebiyat Atölyesi — Yüksek Lisans & Doktora Yeterlilik Modülü + Süslü SVG Madalya & Rozet Sistemi */
(function () {
  'use strict';

  const STORAGE_KEY = 'aibic_yeterlilik_v1';

  const RANKS = [
    { minXp: 0,   id: 'talebe',   tr: 'Talebe-i İlim',          ar: 'طالب العلم',        en: 'Student of Rhetoric',       fa: 'طالب علم' },
    { minXp: 100, id: 'yl',       tr: 'Yüksek Lisans Adayı',    ar: 'مرشّح الماجستير',   en: 'Master’s Candidate',        fa: 'نامزد کارشناسی ارشد' },
    { minXp: 250, id: 'muderris', tr: 'Müderris Namzedi',       ar: 'مرشّح التدريس',     en: 'Junior Lecturer',           fa: 'نامزد تدریس' },
    { minXp: 450, id: 'doktora',  tr: 'Doktora Yeterlilik',     ar: 'أهلية الدكتوراه',   en: 'Doctoral Qualifier',        fa: 'شایستگی دکتری' },
    { minXp: 700, id: 'allame',   tr: 'Allâme-i Belâgat',       ar: 'علّامة البلاغة',    en: 'Master of Balāghah',        fa: 'علامه بلاغت' }
  ];

  /* 8 Süslü Çizimli SVG Madalya, Rozet ve Ödül */
  const MEDALS = [
    {
      id: 'kalem_ibtida',
      tier: 'bronze',
      title: { tr: 'Kalem-i İbtidâ Rozeti', ar: 'وسام قلم الابتداء', en: 'First Quill Badge', fa: 'نشان قلم ابتدا' },
      desc:  { tr: 'İlk yeterlilik antrenmanını tamamla', ar: 'أتمّ أول تدريب تأهيلي', en: 'Complete your first proficiency training', fa: 'اولین تمرین صلاحیت را کامل کنید' },
      svg: `<svg viewBox="0 0 120 120" class="medal-svg" aria-hidden="true">
        <defs>
          <linearGradient id="mG1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f7e2a4"/><stop offset="50%" stop-color="#d4a446"/><stop offset="100%" stop-color="#8c5e18"/></linearGradient>
          <radialGradient id="mR1" cx="50%" cy="45%" r="55%"><stop offset="0%" stop-color="#174a37"/><stop offset="100%" stop-color="#071a13"/></radialGradient>
        </defs>
        <path d="M40 78 L30 112 L48 102 L58 112 L58 80 Z" fill="#0f5c43" stroke="#d4a446" stroke-width="1.5"/>
        <path d="M80 78 L90 112 L72 102 L62 112 L62 80 Z" fill="#0b3f2e" stroke="#d4a446" stroke-width="1.5"/>
        <polygon points="60,8 73,20 90,18 92,35 106,46 98,62 104,78 88,84 82,100 66,96 60,104 54,96 38,100 32,84 16,78 22,62 14,46 28,35 30,18 47,20" fill="url(#mG1)" stroke="#fff3c4" stroke-width="1.2"/>
        <circle cx="60" cy="54" r="34" fill="url(#mR1)" stroke="url(#mG1)" stroke-width="3"/>
        <circle cx="60" cy="54" r="28" fill="none" stroke="#f3d992" stroke-width="1" stroke-dasharray="3 3" opacity=".7"/>
        <path d="M74 34 C62 36 52 46 47 61 L44 71 L54 68 C68 63 77 50 78 36 Z" fill="url(#mG1)"/>
        <path d="M47 68 L69 44" stroke="#071a13" stroke-width="1.8" stroke-linecap="round"/>
        <circle cx="60" cy="24" r="2.2" fill="#f7e2a4"/><circle cx="60" cy="84" r="2.2" fill="#f7e2a4"/>
      </svg>`
    },
    {
      id: 'meani_madalya',
      tier: 'emerald',
      title: { tr: 'Meânî & Fesâhat Madalyası', ar: 'ميدالية المعاني والفصاحة', en: 'Ma‘ānī & Faṣāḥah Medal', fa: 'مدال معانی و فصاحت' },
      desc:  { tr: 'Meânî & Fesâhat sınavından %70+ al', ar: 'احصل على 70%+ في اختبار المعاني والفصاحة', en: 'Score 70%+ in Ma‘ānī & Faṣāḥah', fa: 'در آزمون معانی و فصاحت بالای ۷۰٪ بگیرید' },
      svg: `<svg viewBox="0 0 120 120" class="medal-svg" aria-hidden="true">
        <defs>
          <linearGradient id="mG2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f9e6b0"/><stop offset="50%" stop-color="#c99738"/><stop offset="100%" stop-color="#7c5212"/></linearGradient>
          <radialGradient id="mR2" cx="50%" cy="40%" r="55%"><stop offset="0%" stop-color="#1d6b50"/><stop offset="100%" stop-color="#072219"/></radialGradient>
        </defs>
        <path d="M44 76 L35 114 L52 104 L60 114 L60 78 Z" fill="#146c4e" stroke="#f3d992" stroke-width="1.4"/>
        <path d="M76 76 L85 114 L68 104 L60 114 L60 78 Z" fill="#0d4c36" stroke="#f3d992" stroke-width="1.4"/>
        <rect x="24" y="18" width="72" height="72" rx="8" transform="rotate(45 60 54)" fill="url(#mG2)" stroke="#fff4cc" stroke-width="1.3"/>
        <rect x="24" y="18" width="72" height="72" rx="8" fill="url(#mG2)" stroke="#fff4cc" stroke-width="1.3"/>
        <circle cx="60" cy="54" r="32" fill="url(#mR2)" stroke="#f9e6b0" stroke-width="2.4"/>
        <path d="M40 44 Q50 38 60 44 Q70 38 80 44 L80 68 Q70 62 60 68 Q50 62 40 68 Z" fill="url(#mG2)"/>
        <line x1="60" y1="44" x2="60" y2="68" stroke="#072219" stroke-width="2"/>
        <circle cx="60" cy="32" r="3" fill="#72d9a8"/>
      </svg>`
    },
    {
      id: 'beyan_madalya',
      tier: 'gold',
      title: { tr: 'Beyân & İstiâre Kandili', ar: 'وسام قنديل البيان والاستعارة', en: 'Lantern of Bayān Medal', fa: 'مدال قندیل بیان و استعاره' },
      desc:  { tr: 'Beyân & İstiâre sınavından %70+ al', ar: 'احصل على 70%+ في اختبار البيان والاستعارة', en: 'Score 70%+ in Bayān & Metaphor', fa: 'در آزمون بیان و استعاره بالای ۷۰٪ بگیرید' },
      svg: `<svg viewBox="0 0 120 120" class="medal-svg" aria-hidden="true">
        <defs>
          <linearGradient id="mG3" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff0bc"/><stop offset="50%" stop-color="#dfb14e"/><stop offset="100%" stop-color="#8b5d14"/></linearGradient>
          <radialGradient id="mR3" cx="50%" cy="45%" r="55%"><stop offset="0%" stop-color="#2a2448"/><stop offset="100%" stop-color="#0b0d1e"/></radialGradient>
        </defs>
        <circle cx="60" cy="56" r="44" fill="url(#mG3)" stroke="#fff5d0" stroke-width="1.6"/>
        <circle cx="60" cy="56" r="37" fill="url(#mR3)" stroke="#f3d992" stroke-width="2"/>
        <path d="M60 22 L63 29 L70 29 L64 33 L66 40 L60 36 L54 40 L56 33 L50 29 L57 29 Z" fill="#fff0bc"/>
        <path d="M51 44 L69 44 L73 56 L66 74 L54 74 L47 56 Z" fill="url(#mG3)" opacity=".92"/>
        <ellipse cx="60" cy="58" rx="6" ry="9" fill="#fff8dc"/>
        <path d="M46 78 Q60 85 74 78" fill="none" stroke="#f3d992" stroke-width="2" stroke-linecap="round"/>
      </svg>`
    },
    {
      id: 'bedi_nisan',
      tier: 'ruby',
      title: { tr: 'Bedî‘ Sanatkârı Nişanı', ar: 'نيشان صانع البديع', en: 'Artisan of Badī‘ Crest', fa: 'نشان هنرمند بدیع' },
      desc:  { tr: 'Bedî‘ & Tenkit sınavından %70+ al', ar: 'احصل على 70%+ في اختبار البديع والنقد', en: 'Score 70%+ in Badī‘ & Criticism', fa: 'در آزمون بدیع و نقد بالای ۷۰٪ بگیرید' },
      svg: `<svg viewBox="0 0 120 120" class="medal-svg" aria-hidden="true">
        <defs>
          <linearGradient id="mG4" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#ffe7a8"/><stop offset="50%" stop-color="#d49c3d"/><stop offset="100%" stop-color="#7e4f12"/></linearGradient>
          <radialGradient id="mR4" cx="50%" cy="42%" r="55%"><stop offset="0%" stop-color="#7c1d2b"/><stop offset="100%" stop-color="#2b0710"/></radialGradient>
        </defs>
        <g transform="translate(60,56)">
          <ellipse rx="46" ry="18" fill="url(#mG4)" opacity=".88"/>
          <ellipse rx="46" ry="18" transform="rotate(45)" fill="url(#mG4)" opacity=".88"/>
          <ellipse rx="46" ry="18" transform="rotate(90)" fill="url(#mG4)" opacity=".88"/>
          <ellipse rx="46" ry="18" transform="rotate(135)" fill="url(#mG4)" opacity=".88"/>
        </g>
        <circle cx="60" cy="56" r="32" fill="url(#mR4)" stroke="#ffe7a8" stroke-width="2.5"/>
        <polygon points="60,31 67,46 83,48 71,59 74,75 60,67 46,75 49,59 37,48 53,46" fill="url(#mG4)" stroke="#fff6d6" stroke-width="1"/>
        <circle cx="60" cy="56" r="7" fill="#a82438" stroke="#fff0c0" stroke-width="1.5"/>
      </svg>`
    },
    {
      id: 'miftah_odul',
      tier: 'gold',
      title: { tr: 'Miftâh & Şerh Hâfızı Ödülü', ar: 'جائزة حافظ المفتاح والشروح', en: 'Keeper of Miftāḥ Award', fa: 'جایزه حافظ مفتاح و شروح' },
      desc:  { tr: 'Klasik Eser & Müellif sınavından %70+ al', ar: 'احصل على 70%+ في اختبار المصادر والمؤلفين', en: 'Score 70%+ in Classical Works & Authors', fa: 'در آزمون آثار و مؤلفان کلاسیک بالای ۷۰٪ بگیرید' },
      svg: `<svg viewBox="0 0 120 120" class="medal-svg" aria-hidden="true">
        <defs>
          <linearGradient id="mG5" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff0be"/><stop offset="50%" stop-color="#cfa044"/><stop offset="100%" stop-color="#785012"/></linearGradient>
          <radialGradient id="mR5" cx="50%" cy="45%" r="55%"><stop offset="0%" stop-color="#173e4d"/><stop offset="100%" stop-color="#071820"/></radialGradient>
        </defs>
        <path d="M60 10 L98 26 L94 74 C92 92 77 104 60 110 C43 104 28 92 26 74 L22 26 Z" fill="url(#mG5)" stroke="#fff4cc" stroke-width="1.8"/>
        <path d="M60 18 L90 31 L87 72 C85 86 73 96 60 101 C47 96 35 86 33 72 L30 31 Z" fill="url(#mR5)" stroke="#f3d992" stroke-width="1.4"/>
        <circle cx="60" cy="43" r="11" fill="none" stroke="url(#mG5)" stroke-width="4.5"/>
        <rect x="57.5" y="53" width="5" height="30" rx="2" fill="url(#mG5)"/>
        <rect x="62" y="67" width="9" height="4" rx="1.5" fill="url(#mG5)"/>
        <rect x="62" y="75" width="7" height="4" rx="1.5" fill="url(#mG5)"/>
      </svg>`
    },
    {
      id: 'icaz_madalya',
      tier: 'sapphire',
      title: { tr: 'İ‘câz & Usûl Madalyası', ar: 'ميدالية الإعجاز والأصول', en: 'I‘jāz & Grammar Medal', fa: 'مدال اعجاز و اصول' },
      desc:  { tr: 'Nahiv, Sarf & İ‘câz sınavından %70+ al', ar: 'احصل على 70%+ في النحو والصرف والإعجاز', en: 'Score 70%+ in Syntax, Morphology & I‘jāz', fa: 'در آزمون نحو، صرف و اعجاز بالای ۷۰٪ بگیرید' },
      svg: `<svg viewBox="0 0 120 120" class="medal-svg" aria-hidden="true">
        <defs>
          <linearGradient id="mG6" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#f8e6b4"/><stop offset="50%" stop-color="#d2a246"/><stop offset="100%" stop-color="#845714"/></linearGradient>
          <radialGradient id="mR6" cx="50%" cy="40%" r="55%"><stop offset="0%" stop-color="#194a7a"/><stop offset="100%" stop-color="#07192e"/></radialGradient>
        </defs>
        <circle cx="60" cy="58" r="44" fill="url(#mG6)" stroke="#fff4d0" stroke-width="1.6"/>
        <circle cx="60" cy="58" r="37" fill="url(#mR6)" stroke="#f3d992" stroke-width="2"/>
        <line x1="60" y1="30" x2="60" y2="78" stroke="url(#mG6)" stroke-width="3" stroke-linecap="round"/>
        <line x1="36" y1="42" x2="84" y2="42" stroke="url(#mG6)" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M36 42 L29 60 Q36 66 43 60 Z" fill="url(#mG6)"/>
        <path d="M84 42 L77 60 Q84 66 91 60 Z" fill="url(#mG6)"/>
        <rect x="46" y="77" width="28" height="5" rx="2.5" fill="url(#mG6)"/>
      </svg>`
    },
    {
      id: 'yl_berati',
      tier: 'royal',
      title: { tr: 'Yüksek Lisans Yeterlilik Beratı', ar: 'براءة أهلية الماجستير', en: 'Master’s Proficiency Diploma', fa: 'گواهینامه صلاحیت کارشناسی ارشد' },
      desc:  { tr: 'En az 3 farklı yeterlilik modülünü %70+ ile geç', ar: 'اجتز 3 وحدات تأهيلية على الأقل بنسبة 70%+', en: 'Pass at least 3 proficiency modules with 70%+', fa: 'حداقل ۳ بخش صلاحیت را با نمره ۷۰٪+ بگذرانید' },
      svg: `<svg viewBox="0 0 120 120" class="medal-svg" aria-hidden="true">
        <defs>
          <linearGradient id="mG7" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff4c8"/><stop offset="45%" stop-color="#e2b452"/><stop offset="100%" stop-color="#8b5e16"/></linearGradient>
          <radialGradient id="mR7" cx="50%" cy="45%" r="55%"><stop offset="0%" stop-color="#0f5c43"/><stop offset="100%" stop-color="#051c14"/></radialGradient>
        </defs>
        <path d="M24 38 C16 56 22 82 44 94" fill="none" stroke="url(#mG7)" stroke-width="4" stroke-linecap="round"/>
        <path d="M96 38 C104 56 98 82 76 94" fill="none" stroke="url(#mG7)" stroke-width="4" stroke-linecap="round"/>
        <circle cx="60" cy="54" r="36" fill="url(#mG7)" stroke="#fff7d8" stroke-width="1.8"/>
        <circle cx="60" cy="54" r="30" fill="url(#mR7)" stroke="#f5dd98" stroke-width="1.8"/>
        <path d="M60 31 L84 42 L60 53 L36 42 Z" fill="url(#mG7)"/>
        <path d="M44 48 L44 62 C44 67 52 71 60 71 C68 71 76 67 76 62 L76 48 L60 55 Z" fill="#f3d992" opacity=".9"/>
        <path d="M46 92 L60 84 L74 92 L70 108 L60 102 L50 108 Z" fill="#0f5c43" stroke="#f3d992" stroke-width="1.4"/>
      </svg>`
    },
    {
      id: 'doktora_nisani',
      tier: 'imperial',
      title: { tr: 'Doktora Yeterlilik Büyük Nişanı', ar: 'الوسام الأكبر لأهلية الدكتوراه', en: 'Grand Doctoral Qualifier Order', fa: 'نشان عالی صلاحیت دکتری' },
      desc:  { tr: 'Doktora Büyük Simülasyonunu %70+ ile başar', ar: 'اجتز محاكاة الدكتوراه الكبرى بنسبة 70%+', en: 'Pass the Grand Doctoral Simulation with 70%+', fa: 'شبیه‌سازی جامع دکتری را با ۷۰٪+ بگذرانید' },
      svg: `<svg viewBox="0 0 120 120" class="medal-svg" aria-hidden="true">
        <defs>
          <linearGradient id="mG8" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff8d6"/><stop offset="40%" stop-color="#f0c45d"/><stop offset="75%" stop-color="#c28926"/><stop offset="100%" stop-color="#74490d"/></linearGradient>
          <radialGradient id="mR8" cx="50%" cy="42%" r="55%"><stop offset="0%" stop-color="#17523d"/><stop offset="65%" stop-color="#08241b"/><stop offset="100%" stop-color="#03100c"/></radialGradient>
        </defs>
        <g transform="translate(60,58)">
          <polygon points="0,-52 10,-22 40,-34 22,-8 52,0 22,8 40,34 10,22 0,52 -10,22 -40,34 -22,8 -52,0 -22,-8 -40,-34 -10,-22" fill="url(#mG8)" stroke="#fff9de" stroke-width="1.2"/>
        </g>
        <circle cx="60" cy="58" r="33" fill="url(#mR8)" stroke="url(#mG8)" stroke-width="3.2"/>
        <circle cx="60" cy="58" r="27" fill="none" stroke="#f7e2a4" stroke-width="1" stroke-dasharray="2.5 2.5"/>
        <path d="M40 66 L44 44 L54 54 L60 37 L66 54 L76 44 L80 66 Z" fill="url(#mG8)" stroke="#fff8d6" stroke-width="1"/>
        <rect x="42" y="68" width="36" height="5" rx="2.5" fill="url(#mG8)"/>
        <circle cx="60" cy="34" r="3" fill="#72d9a8"/><circle cx="44" cy="41" r="2.2" fill="#fff4c4"/><circle cx="76" cy="41" r="2.2" fill="#fff4c4"/>
      </svg>`
    }
  ];

  /* Akademik Yeterlilik Soruları (Miftâh, Şerh, Nazm, İ'câz, Kuramlar — Doktora & YL düzeyi) */
  const GRAD_EXTRA_QS = [
    {
      track: 'meani',
      prompt: 'Abdülkāhir el-Cürcânî’ye göre sözün belâgat ve üstünlüğünün asıl kaynağı hangisidir?',
      ar: 'مَصْدَرُ المَزِيَّةِ وَالفَضْلِ فِي الكَلَامِ عِنْدَ الجُرْجَانِيّ',
      opts: ['Nazm (kelimelerin meâni’n-nahve göre dizimi)', 'Yalnızca lafızların ses güzelliği', 'Sadece bedî‘ sanatlarının çokluğu', 'Kafiye ve seci uyumu'],
      ans: 0,
      note: 'Cürcânî, Delâilü’l-İ‘câz’da üstünlüğü tek başına lafızda veya manada değil, kelimelerin nahiv anlamlarına göre örülmesinde (nazm) görür.'
    },
    {
      track: 'meani',
      prompt: 'Muhatap haberi inkâr ettiğinde birden fazla te’kîd edatıyla kurulan haber cümlesi türü hangisidir?',
      ar: 'إِنَّ زَيْدًا لَقَائِمٌ',
      opts: ['İbtidâî haber', 'Talebî haber', 'İnkârî haber', 'İnşâ-i gayr-ı talebî'],
      ans: 2,
      note: 'Haberin üç derecesi vardır: hâli’z-zihn için ibtidâî, mütereddit için talebî, münkir için inkârî.'
    },
    {
      track: 'meani',
      prompt: 'Fâtiha 1/5’teki «إِيَّاكَ نَعْبُدُ» ifadesinde mef‘ûlün fiilden önce zikredilmesinin (takdim) temel belâgî işlevi nedir?',
      ar: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
      opts: ['Kasr / İhtisas (yalnızca Sana ibadet ederiz)', 'Tenâfür-i kelimâtı önlemek', 'Tevriye oluşturmak', 'Mübalağa-i guluv'],
      ans: 0,
      note: 'Ma‘mûlün âmilinden önce getirilmesi (takdîmü mâ hakkuhu’t-te’hîr) meânî ilminde kasr/tahsis bildirir.'
    },
    {
      track: 'beyan',
      prompt: '«وَاخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ مِنَ الرَّحْمَةِ» âyetinde zilletin kanatlı bir kuşa benzetilip müşebbehün bihin gizlenmesi hangi istiâredir?',
      ar: 'جَنَاحَ الذُّلِّ',
      opts: ['İstiâre-i mekniyye (ve tahyîliyye)', 'İstiâre-i tasrîhiyye-i asliyye', 'Mecâz-ı mürsel (mahalliyye)', 'Kinâye-i nispet'],
      ans: 0,
      note: 'Müşebbehün bih (kuş) hazfedilip lâzımı olan "kanat" (cenâh) zikredildiği için istiâre-i mekniyyedir.'
    },
    {
      track: 'beyan',
      prompt: '«فُلَانٌ كَثِيرُ الرَّمَادِ» (Falanın külü çoktur) sözünde cömertliğin kastedilmesi hangi beyân sanatıdır?',
      ar: 'فُلَانٌ كَثِيرُ الرَّمَادِ',
      opts: ['Kinâye (sıfattan kinâye)', 'İstiâre-i temsîliyye', 'Mecâz-ı aklî', 'Teşbîh-i zımnî'],
      ans: 0,
      note: 'Külün çokluğu ateşin çok yanmasına, o da misafir ağırlamaya ve cömertliğe delâlet eder; hakiki anlamın kastı da caiz olduğu için kinâyedir.'
    },
    {
      track: 'bedi',
      prompt: 'İlm-i Bedî‘i ilk kez müstakil bir kitapta («Kitâbü’l-Bedî‘») beş temel sanat etrafında sistemleştiren müellif kimdir?',
      ar: 'كِتَابُ البَدِيع',
      opts: ['İbnü’l-Mu‘tez (ö. 296/908)', 'Sekkâkî (ö. 626/1229)', 'Hatîb el-Kazvînî (ö. 739/1338)', 'İbn Hicce el-Hamevî (ö. 837/1434)'],
      ans: 0,
      note: 'İbnü’l-Mu‘tez, muhdes şairlerin bedî‘i sıfırdan icat etmediğini, Kur’ân ve eski Arap şiirinde de bulunduğunu ispat için Kitâbü’l-Bedî‘i yazdı.'
    },
    {
      track: 'bedi',
      prompt: 'Her beytinde bir bedî‘ sanatını Hz. Peygamber’in medhiyle işleyen «el-Hulletü’s-siyerâ» (Bedîiyyetü’l-A‘mâ) kime aittir?',
      ar: 'الحُلَّةُ السِّيَرَا فِي مَدْحِ خَيْرِ الوَرَى',
      opts: ['İbn Câbir el-Endelüsî (ö. 780/1378)', 'Ebû Temmâm (ö. 231/846)', 'Kudâme b. Ca‘fer (ö. 337/948)', 'Reşîdüddîn Vatvât (ö. 573/1177)'],
      ans: 0,
      note: 'İbn Câbir el-Endelüsî, Safiyyüddîn el-Hillî ile birlikte bedîiyyât geleneğinin kurucu isimlerindendir.'
    },
    {
      track: 'miftah',
      prompt: 'Miftâh–Telhîs geleneğinde «Telhîsü’l-Miftâh» üzerine yazdığı «el-Mutavvel» ve «el-Muhtasar» şerhleriyle Osmanlı medreselerini şekillendiren âlim kimdir?',
      ar: 'المُطَوَّل وَمُخْتَصَرُ المَعَانِي',
      opts: ['Sa‘düddîn et-Teftâzânî (ö. 792/1390)', 'Fahreddîn er-Râzî (ö. 606/1210)', 'Ebû Hilâl el-Askerî (ö. 400/1009)', 'İbn Reşîk el-Kayrevânî (ö. 456/1063)'],
      ans: 0,
      note: 'Teftâzânî’nin el-Mutavvel’i üzerine Seyyid Şerîf el-Cürcânî ve Hasan Çelebi başta olmak üzere pek çok hâşiye kaleme alınmıştır.'
    },
    {
      track: 'miftah',
      prompt: 'Arapça belâgatı Meânî, Beyân ve (ek olarak) Bedî‘ üçlü tasnifine oturtan «Miftâhu’l-Ulûm»un müellifi kimdir?',
      ar: 'مِفْتَاحُ العُلُوم',
      opts: ['Ebû Ya‘kūb es-Sekkâkî (ö. 626/1229)', 'Zemahşerî (ö. 538/1144)', 'Bâkıllânî (ö. 403/1013)', 'İbn Sinân el-Hafâcî (ö. 466/1073)'],
      ans: 0,
      note: 'Sekkâkî, Miftâhu’l-Ulûm’un üçüncü kısmında belâgatı sistematik ders yapısına kavuşturmuş, Kazvînî bunu Telhîs ile özetlemiştir.'
    },
    {
      track: 'icaz',
      prompt: 'Kur’ân’ın benzerinin getirilemeyişini Allah’ın Arapları bundan alıkoymasına bağlayan görüşe ne ad verilir?',
      ar: 'مَذْهَبُ الصَّرْفَة',
      opts: ['Sarfe teorisi (Nazzâm)', 'Nazm teorisi (Cürcânî)', 'Tahyîl teorisi (Kartâcennî)', 'Amûdü’ş-şi‘r (Merzûkî)'],
      ans: 0,
      note: 'Mu‘tezilî kelâmcı Nazzâm’a nispet edilen sarfe görüşü, Cürcânî ve Bâkıllânî başta olmak üzere cumhur tarafından tenkit edilmiştir.'
    },
    {
      track: 'icaz',
      prompt: 'Nahivde bir kuralın gerekçelerini ta‘lîmî, kıyâsî ve cedelî şeklinde üçlü tasnife tabi tutan âlim kimdir?',
      ar: 'العِلَلُ التَّعْلِيمِيَّةُ وَالقِيَاسِيَّةُ وَالجَدَلِيَّة',
      opts: ['Ebü’l-Kāsım ez-Zeccâcî (el-Îzâh)', 'Sîbeveyhi (el-Kitâb)', 'İbn Mâlik (el-Elfiyye)', 'Cevherî (es-Sıhâh)'],
      ans: 0,
      note: 'Zeccâcî, «el-Îzâh fî ileli’n-nahv» eserinde nahiv illetlerini üç epistemolojik düzeye ayırır.'
    },
    {
      track: 'icaz',
      prompt: 'Fesâhatin ses ve kelime düzeyindeki şartlarını mahreç uzaklığı ekseninde inceleyen «Sırrü’l-Fesâha» kime aittir?',
      ar: 'سِرُّ الفَصَاحَة',
      opts: ['İbn Sinân el-Hafâcî (ö. 466/1073)', 'Rummânî (ö. 384/994)', 'Hattâbî (ö. 388/998)', 'Âmidî (ö. 370/981)'],
      ans: 0,
      note: 'Hafâcî, Halîl b. Ahmed’in mahreç sistemini geliştirerek kelimenin fesâhati için sekiz şart ortaya koymuştur.'
    },
    {
      track: 'meani',
      prompt: 'Cürcânî’nin «Delâilü’l-İ‘câz»ı ile Sekkâkî’nin «Miftâhu’l-Ulûm»u arasındaki temel yöntem farkı nedir?',
      ar: 'المُقَارَنَةُ بَيْنَ الجُرْجَانِيّ وَالسَّكَّاكِيّ',
      opts: ['Cürcânî tahlîlî/zevkî bir nazm kuramı sunar; Sekkâkî mantıkî-pedagojik tasnif kurar', 'Sekkâkî yalnızca şiirle ilgilenir; Cürcânî yalnız nesirle', 'Cürcânî bedî‘i reddeder; Sekkâkî sadece bedî‘ yazar', 'Her ikisi de sarfe teorisini savunur'],
      ans: 0,
      note: 'Belâgat tarihinde Cürcânî “edebî/tahlîlî mektep”, Sekkâkî-Kazvînî ise “kelâmî/mantıkî ders mektebi” olarak ayrılır.'
    },
    {
      track: 'meani',
      prompt: 'İki cümle arasında tam anlam birliği (bedel, atf-ı beyân, te’kîd) bulunduğunda «vâv» harfinin terk edilmesine ne ad verilir?',
      ar: 'كَمَالُ الِاتِّصَال',
      opts: ['Kemâl-i ittisâl (fasl vaciptir)', 'Kemâl-i inkıtâ (vasl vaciptir)', 'Tevassut beyne’l-kemâleyn', 'İsti’nâf-ı lafzî'],
      ans: 0,
      note: 'Fasl ve vasl bahsi belâgatın en ince konusudur; kemâl-i ittisâlde iki cümle tek cümle hükmünde olduğundan vâv getirilmez.'
    },
    {
      track: 'beyan',
      prompt: 'Teşbîh-i temsîlî ile istiâre-i temsîliyye arasındaki kesin fark nedir?',
      ar: 'الفَرْقُ بَيْنَ التَّشْبِيهِ التَّمْثِيلِيِّ وَالِاسْتِعَارَةِ التَّمْثِيلِيَّة',
      opts: ['Teşbîh-i temsîlîde iki tablo da zikredilir; istiâre-i temsîliyyede yalnız müşebbehün bih tablosu anılır', 'İstiâre-i temsîliyyede teşbih edatı zorunludur', 'Teşbîh-i temsîlî yalnız atasözlerinde olur', 'Aralarında fark yoktur'],
      ans: 0,
      note: '«أَرَاكَ تُقَدِّمُ رِجْلًا وَتُؤَخِّرُ أُخْرَى» tereddüt eden kişi için kullanıldığında istiâre-i temsîliyyedir.'
    },
    {
      track: 'beyan',
      prompt: 'İstiârede müşebbehün bihe uygun bir vasıf eklenmesine (terşîh) karşılık müşebbehe uygun vasıf eklenmesine ne denir?',
      ar: 'التَّرْشِيحُ وَالتَّجْرِيد',
      opts: ['Tecrîd (istiâre-i mücerrede)', 'Itlâk (istiâre-i mutlaka)', 'Tahyîl (istiâre-i tahyîliyye)', 'Tebe‘iyye'],
      ans: 0,
      note: 'Terşîh istiâreyi güçlendirdiği için belâgat açısından tecrîd ve ıtlâktan daha belîğ kabul edilir.'
    },
    {
      track: 'bedi',
      prompt: 'Bûsîrî’nin Kaside-i Bürde’sine nazîre olarak 145 beyitte 151 bedî‘ sanatını toplayan «el-Kâfiyetü’l-bedî‘iyye»nin müellifi kimdir?',
      ar: 'الكَافِيَةُ البَدِيعِيَّة',
      opts: ['Safiyyüddîn el-Hillî (ö. 750/1349)', 'İbn Hicce el-Hamevî (ö. 837/1434)', 'İbnü’l-Mu‘tez (ö. 296/908)', 'İbn Ma‘sûm (ö. 1119/1707)'],
      ans: 0,
      note: 'Safiyyüddîn el-Hillî bedîiyyât türünün resmî kurucusudur; ardından İbn Câbir el-Endelüsî ve İbn Hicce bu geleneği büyütmüştür.'
    },
    {
      track: 'bedi',
      prompt: 'Ebû Temmâm ile Buhtürî’nin şiirlerini «tab‘» (doğallık) ve «san‘at» (tasannu‘) ekseninde karşılaştıran «el-Muvâzene» kime aittir?',
      ar: 'المُوَازَنَةُ بَيْنَ شِعْرِ أَبِي تَمَّامٍ وَالبُحْتُرِيّ',
      opts: ['Ebü’l-Kāsım el-Âmidî (ö. 370/981)', 'Kādî Ali b. Abdülazîz el-Cürcânî', 'İbn Reşîk el-Kayrevânî', 'Kudâme b. Ca‘fer'],
      ans: 0,
      note: 'Âmidî, «el-Muvâzene»de Buhtürî’yi klasik amûdü’ş-şi‘re daha yakın bulur; Kādî el-Cürcânî ise Mütenebbî için «el-Vesâta»yı yazmıştır.'
    },
    {
      track: 'miftah',
      prompt: 'Teftâzânî’nin «el-Mutavvel»i üzerine yazdığı hâşiye ile Osmanlı medreselerinde yüzyıllarca süren «Teftâzânî–Seyyid Şerîf» tartışmasını başlatan âlim kimdir?',
      ar: 'حَاشِيَةُ السَّيِّدِ الشَّرِيفِ عَلَى المُطَوَّل',
      opts: ['Seyyid Şerîf el-Cürcânî (ö. 816/1413)', 'Bahâüddîn es-Sübkî (ö. 773/1372)', 'İsâmüddîn el-İsferâyînî (ö. 945/1538)', 'Ahmed Cevdet Paşa (ö. 1895)'],
      ans: 0,
      note: 'Molla Hüsrev ve Hasan Çelebi’nin hâşiyeleri de büyük ölçüde Teftâzânî ile Seyyid Şerîf arasındaki bu ince belâgat tartışmalarını hakemlik ederek sürdürür.'
    },
    {
      track: 'miftah',
      prompt: 'Felsefî poetika (tahyîl ve muhâkât) yaklaşımını Arap belâgatıyla birleştiren «Minhâcü’l-Bülegâ ve Sirâcü’l-Üdebâ» kime aittir?',
      ar: 'مِنْهَاجُ البُلَغَاءِ وَسِرَاجُ الأُدَبَاء',
      opts: ['Hâzim el-Kartâcennî (ö. 684/1285)', 'Ziyâüddîn İbnü’l-Esîr (ö. 637/1239)', 'Yahya b. Hamza el-Alevî (ö. 749/1348)', 'Celâleddîn es-Suyûtî (ö. 911/1505)'],
      ans: 0,
      note: 'Kartâcennî, İbn Sînâ’nın Poetik şerhindeki tahyîl kavramını Arap şiir tenkidine özgün biçimde uyarlamıştır.'
    },
    {
      track: 'icaz',
      prompt: 'Belâgatı «îcâz, teşbîh, istiâre, telâüm, fevâsıl, tecânüs, tasrîf, tazmîn, mübalağa, hüsn-i beyân» şeklinde on başlıkta inceleyen i‘câz risâlesi hangisidir?',
      ar: 'النُّكَتُ فِي إِعْجَازِ القُرْآن',
      opts: ['Rummânî — en-Nüket fî İ‘câzi’l-Kur’ân', 'Hattâbî — Beyânu İ‘câzi’l-Kur’ân', 'Bâkıllânî — İ‘câzü’l-Kur’ân', 'Zemahşerî — el-Keşşâf'],
      ans: 0,
      note: 'Rummânî, Hattâbî ve Abdülkāhir el-Cürcânî’nin risâleleri «Selâsü resâil fî i‘câzi’l-Kur’ân» adıyla birlikte neşredilmiştir.'
    },
    /* Uygulamalı Şâhid Tahlili Soruları (Doktora Yeterlilik) */
    {
      track: 'sahid',
      prompt: '«وَلَكُمْ فِي القِصَاصِ حَيَاةٌ يَا أُولِي الأَلْبَابِ» (Bakara 2/179) âyeti belâgatta hangi sanatın en meşhur Kur’ân şâhididir?',
      ar: 'وَلَكُمْ فِي القِصَاصِ حَيَاةٌ ﴿البقرة: ١٧٩﴾',
      opts: ['Îcâz-ı kasr (ve aynı zamanda tıbâk-ı hafî)', 'Itnâb bi’t-tekrîr', 'Ta‘kîd-i ma‘nevî', 'İstiâre-i temsîliyye'],
      ans: 0,
      note: 'Câhiliye’deki «القتلُ أنفى للقتل» sözüne kıyasla daha az harfle daha derin ve olumlu bir anlam (“hayat”) verdiği için îcâz-ı kasrın zirve örneğidir.'
    },
    {
      track: 'sahid',
      prompt: '«وَيَوْمَ تَقُومُ السَّاعَةُ يُقْسِمُ المُجْرِمُونَ مَا لَبِثُوا غَيْرَ سَاعَةٍ» (Rûm 30/55) âyetinde «السَّاعَةُ» ve «سَاعَةٍ» kelimeleri arasındaki sanat nedir?',
      ar: 'وَيَوْمَ تَقُومُ السَّاعَةُ ... غَيْرَ سَاعَةٍ ﴿الروم: ٥٥﴾',
      opts: ['Cinâs-ı tâm (mümâsil)', 'Cinâs-ı nâkıs', 'Tevriye-i mücerrede', 'Müşâkele'],
      ans: 0,
      note: 'İlk “es-sâ‘a” kıyamet vakti, ikinci “sâ‘a” kısa bir zaman dilimi anlamındadır; harf sayısı, türü, harekesi ve sırası aynı olduğundan cinâs-ı tâmdır.'
    },
    {
      track: 'sahid',
      prompt: '«وَاشْتَعَلَ الرَّأْسُ شَيْبًا» (Meryem 19/4) âyetinde beyazlığın başta yayılışının ateşin tutuşmasına benzetilmesi ve isnadın başa çevrilmesi hangi belâgî derinliği taşır?',
      ar: 'وَاشْتَعَلَ الرَّأْسُ شَيْبًا ﴿مريم: ٤﴾',
      opts: ['İstiâre-i tebe‘iyye + isnadın başa çevrilmesiyle şümûl (her yanı kaplama)', 'Mecâz-ı mürsel (cüz’iyye)', 'Hüsn-i ta‘lîl', 'Üslûb-i hakîm'],
      ans: 0,
      note: 'Abdülkāhir el-Cürcânî, Delâilü’l-İ‘câz’da «اشتعل شيبُ الرأس» yerine «اشتعل الرأس شيبًا» denmesinin tüm başı kapsama (şümûl) anlamı kattığını tahlil eder.'
    },
    {
      track: 'sahid',
      prompt: '«فَلْيَضْحَكُوا قَلِيلًا وَلْيَبْكُوا كَثِيرًا» (Tevbe 9/82) âyetinde iki anlamın ardından karşıtlarının sırayla getirilmesi hangi bedî‘ sanatıdır?',
      ar: 'فَلْيَضْحَكُوا قَلِيلًا وَلْيَبْكُوا كَثِيرًا ﴿التوبة: ٨٢﴾',
      opts: ['Mukâbele (ikiye iki mukâbele)', 'Leff ü neşr-i müşevveş', 'Reddü’l-acüz ale’s-sadr', 'Tecâhül-i ârif'],
      ans: 0,
      note: 'Gülmek–az karşısında ağlamak–çok sırayla getirildiği için ma‘nevî bedî‘ sanatlarından mukâbeledir.'
    },
    {
      track: 'sahid',
      prompt: '«يَسْأَلُونَكَ عَنِ الأَهِلَّةِ قُلْ هِيَ مَوَاقِيتُ لِلنَّاسِ وَالحَجِّ» (Bakara 2/189) âyeti meânîde hangi üslubun klasik örneğidir?',
      ar: 'يَسْأَلُونَكَ عَنِ الأَهِلَّةِ قُلْ هِيَ مَوَاقِيتُ لِلنَّاسِ ﴿البقرة: ١٨٩﴾',
      opts: ['Üslûb-i hakîm (hilâf-ı muktezâ-yı zâhir)', 'İltifât (muhataptan gaibe)', 'Kasr-ı izâfî', 'Fasl bi-kemâli’l-inkıtâ'],
      ans: 0,
      note: 'Hilâlin astronomik sebebini soranlara, kendileri için daha faydalı olan “vakit ölçüsü” hikmetiyle cevap verilmesi üslûb-i hakîmdir.'
    },
    {
      track: 'sahid',
      prompt: 'Ebû Züeyb el-Hüzelî’nin «وَإِذَا المَنِيَّةُ أَنْشَبَتْ أَظْفَارَهَا ۞ أَلْفَيْتَ كُلَّ تَمِيمَةٍ لَا تَنْفَعُ» (Kâmil bahri) beytindeki temel beyân sanatı nedir?',
      ar: 'وَإِذَا المَنِيَّةُ أَنْشَبَتْ أَظْفَارَهَا ۞ أَلْفَيْتَ كُلَّ تَمِيمَةٍ لَا تَنْفَعُ',
      opts: ['İstiâre-i mekniyye (ölüm yırtıcı hayvana benzetilip “pençe” lâzımıyla anılmış)', 'Teşbîh-i belîğ', 'Kinâye-i mevsûf', 'Mecâz-ı mürsel'],
      ans: 0,
      note: 'Müşebbehün bih (yırtıcı hayvan) hazfedilmiş, ona ait olan «أَظْفَار» (pençeler) zikredilerek tahyîlî istiâre ile pekiştirilmiştir.'
    },
    {
      track: 'sahid',
      prompt: '«وَلَيْسَ قُرْبَ قَبْرِ حَرْبٍ قَبْرُ» beyti fesâhat bahsinde hangi kusurun klasik şâhididir?',
      ar: 'وَلَيْسَ قُرْبَ قَبْرِ حَرْبٍ قَبْرُ',
      opts: ['Tenâfür-i kelimât (kelimelerin ardışık telaffuz ağırlığı)', 'Za‘f-ı te’lîf', 'Muhâlefetü’l-kıyâs', 'Ta‘kîd-i ma‘nevî'],
      ans: 0,
      note: 'Her kelime tek başına fasih olmakla birlikte «قرب قبر حرب قبر» dizimi art arda üç kez okunduğunda dile ağır geldiği için kelâmın fesâhatini bozar.'
    },
    {
      track: 'sahid',
      prompt: '«تَعْلَمُ مَا فِي نَفْسِي وَلَا أَعْلَمُ مَا فِي نَفْسِكَ» (Mâide 5/116) âyetinde ikinci «نَفْسِكَ» kelimesinin ilkine eşlik ettiği için aynı lafızla zikredilmesi hangi sanattır?',
      ar: 'تَعْلَمُ مَا فِي نَفْسِي وَلَا أَعْلَمُ مَا فِي نَفْسِكَ ﴿المائدة: ١١٦﴾',
      opts: ['Müşâkele', 'Tevriye', 'İstihdâm', 'Tarsî‘'],
      ans: 0,
      note: 'Bir anlamı gerçek lafzı yerine, sözde ona eşlik eden başka bir kelimenin lafzıyla ifade etmeye müşâkele denir.'
    },
    {
      track: 'sahid',
      prompt: '«إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُمْ بِغَيْرِ حِسَابٍ» (Zümer 39/10) âyetinde «إِنَّمَا» edatının meânîdeki temel görevi nedir?',
      ar: 'إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُمْ ﴿الزمر: ١٠﴾',
      opts: ['Kasr (hükmü sabredenlere özgüleme)', 'İstifhâm-ı inkârî', 'Temennî', 'Fasl-ı mutlak'],
      ans: 0,
      note: 'Kasrın dört meşhur yolundan biri olan «إِنَّمَا» muhatabın bildiği veya biliyor sayıldığı bir hükümde tahsis ifade eder.'
    },
    {
      track: 'sahid',
      prompt: '«وَمِنْ رَحْمَتِهِ جَعَلَ لَكُمُ اللَّيْلَ وَالنَّهَارَ لِتَسْكُنُوا فِيهِ وَلِتَبْتَغُوا مِنْ فَضْلِهِ» (Kasas 28/73) âyetinde gece ve gündüzü anıp ardından her birine ait hikmeti sırayla zikretmek hangi bedî‘ sanatıdır?',
      ar: 'جَعَلَ لَكُمُ اللَّيْلَ وَالنَّهَارَ لِتَسْكُنُوا فِيهِ وَلِتَبْتَغُوا مِنْ فَضْلِهِ ﴿القصص: ٧٣﴾',
      opts: ['Leff ü neşr-i müretteb', 'Cem‘ maa’t-tefrîk', 'Teksîm', 'Tecdîd-i istiare'],
      ans: 0,
      note: 'Gece → sükûnet, gündüz → fazl-ı ilâhîyi arama şeklinde aynı sırayla açıldığı için leff ü neşr-i mürettebtir.'
    }
  ];

  const TRACKS = [
    {
      id: 'meani',
      level: 'YL',
      qCount: 10,
      medalId: 'meani_madalya',
      cats: ['Temel kavramlar', 'Fesâhat ve kusurları', 'Meânî'],
      title: { tr: 'Meânî & Fesâhat Yeterlilik', ar: 'أهلية المعاني والفصاحة', en: 'Ma‘ānī & Faṣāḥah Proficiency', fa: 'صلاحیت معانی و فصاحت' },
      sub:   { tr: 'İsnad, haber-inşâ, takdim-tehir, kasr, fasl-vasl ve fesâhat kusurları', ar: 'الإسناد، الخبر والإنشاء، التقديم والتأخير، القصر، الفصل والوصل والفصاحة', en: 'Predication, assertion, fronting, restriction, and euphony', fa: 'اسناد، خبر و انشا، تقدیم و تأخیر، قصر، فصل و وصل و فصاحت' }
    },
    {
      id: 'beyan',
      level: 'YL',
      qCount: 10,
      medalId: 'beyan_madalya',
      cats: ['Beyân'],
      title: { tr: 'Beyân & İstiâre Yeterlilik', ar: 'أهلية البيان والاستعارة', en: 'Bayān & Metaphor Proficiency', fa: 'صلاحیت بیان و استعاره' },
      sub:   { tr: 'Teşbih, mecâz-ı mürsel, mecâz-ı aklî, istiâre türleri ve kinâye', ar: 'التشبيه، المجاز المرسل والعقلي، أنواع الاستعارة والكناية', en: 'Simile, metonymy, cognitive trope, metaphor types, and kināyah', fa: 'تشبیه، مجاز مرسل و عقلی، انواع استعاره و کنایه' }
    },
    {
      id: 'bedi',
      level: 'YL+',
      qCount: 10,
      medalId: 'bedi_nisan',
      cats: ['Bedî‘: ma‘nevî sanatlar', 'Bedî‘: lafzî sanatlar', 'Edebî tenkit ve şiir'],
      title: { tr: 'Bedî‘ & Edebî Tenkit Yeterlilik', ar: 'أهلية البديع والنقد الأدبي', en: 'Badī‘ & Poetic Criticism', fa: 'صلاحیت بدیع و نقد ادبی' },
      sub:   { tr: 'Ma‘nevî ve lafzî bedî‘ sanatları, bedîiyyât ve klasik şiir tenkidi', ar: 'المحسنات المعنوية واللفظية، البديعيات والنقد الشعري القديم', en: 'Semantic & verbal figures, badī‘iyyāt, and classical criticism', fa: 'محسنات معنوی و لفظی، بدیعیات و نقد شعر کلاسیک' }
    },
    {
      id: 'miftah',
      level: 'YL / DR',
      qCount: 10,
      medalId: 'miftah_odul',
      useBooks: true,
      title: { tr: 'Klasik Eser & Miftâh Geleneği', ar: 'المصادر الكلاسيكية ومدرسة المفتاح', en: 'Classical Works & Miftāḥ Tradition', fa: 'آثار کلاسیک و سنت مفتاح' },
      sub:   { tr: 'Belâgat, nakd ve lügat klasikleri; Metin → Telhîs → Şerh → Hâşiye zinciri', ar: 'أمهات كتب البلاغة والنقد واللغة وسلسلة المتن والتلخيص والشرح والحاشية', en: 'Foundational treatises and the Miftāḥ–Talkhīṣ commentary chain', fa: 'امهات کتب بلاغت، نقد و لغت و زنجیره متن، تلخیص، شرح و حاشیه' }
    },
    {
      id: 'icaz',
      level: 'DR',
      qCount: 10,
      medalId: 'icaz_madalya',
      cats: ['Nahiv ve sarf (temel)', 'Temel kavramlar'],
      title: { tr: 'Nahiv, Sarf & İ‘câz Yeterlilik', ar: 'أهلية النحو والصرف والإعجاز', en: 'Syntax, Morphology & I‘jāz', fa: 'صلاحیت نحو، صرف و اعجاز' },
      sub:   { tr: 'Âmil, illet, i‘lâl-ibdâl, nazm teorisi, sarfe ve ihticâc dönemi', ar: 'العامل والعلة والإعلال ونظرية النظم والصرفة وعصر الاحتجاج', en: 'Governance, causes, weak-letter shifts, naẓm, and i‘jāz debates', fa: 'عامل، علت، اعلال، نظریه نظم، صرفه و عصر احتجاج' }
    },
    {
      id: 'sahid',
      level: 'DR UYGULAMA',
      qCount: 10,
      medalId: 'icaz_madalya',
      onlyTrackExtra: true,
      title: { tr: 'Şâhid Tahlili Atölyesi (Âyet & Beyit)', ar: 'ورشة تحليل الشواهد القرآنية والشعرية', en: 'Proof-Text (Shāhid) Analysis Lab', fa: 'کارگاه تحلیل شواهد قرآنی و شعری' },
      sub:   { tr: 'Tam harekeli 10 klasik âyet ve beyitte adım adım belâgat tahlili (Doktora yeterlilik)', ar: 'تحليل بلاغي تطبيقي لعشرة شواهد قرآنية وشعرية مشكولة', en: 'Applied rhetorical analysis on 10 vocalized verses & poetic couplets', fa: 'تحلیل بلاغی کاربردی ده شاهد قرآنی و شعری با اعراب کامل' }
    },
    {
      id: 'doktora',
      level: 'DR SİMÜLASYON',
      qCount: 15,
      medalId: 'doktora_nisani',
      allMixed: true,
      title: { tr: 'Doktora Yeterlilik Büyük Simülasyonu', ar: 'المحاكاة الكبرى لأهلية الدكتوراه', en: 'Grand Doctoral Qualifier Exam', fa: 'شبیه‌سازی جامع صلاحیت دکتری' },
      sub:   { tr: 'Tüm alanlardan 15 ileri düzey soru · %70 başarı barajı · Büyük Nişan ödülü', ar: '15 سؤالًا متقدمًا من جميع الفروع · حدّ النجاح 70% · الوسام الأكبر', en: '15 advanced mixed questions · 70% pass threshold · Grand Order', fa: '۱۵ پرسش پیشرفته از همه حوزه‌ها · حد نصاب ۷۰٪ · نشان عالی' }
    }
  ];

  /* Web Audio API — Hafif ve Kapatılabilir Sesli Geri Bildirim */
  const SOUND_KEY = 'aibic_sfx_muted';
  let audioCtx = null;
  function isMuted() { try { return localStorage.getItem(SOUND_KEY) === '1'; } catch (_) { return false; } }
  function setMuted(v) { try { localStorage.setItem(SOUND_KEY, v ? '1' : '0'); } catch (_) {} }
  function playTone(kind) {
    if (isMuted()) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const playNote = (freq, start, dur, vol) => {
        const osc = audioCtx.createOscillator();
        const g = audioCtx.createGain();
        osc.type = kind === 'bad' ? 'triangle' : 'sine';
        osc.frequency.setValueAtTime(freq, now + start);
        g.gain.setValueAtTime(0.001, now + start);
        g.gain.exponentialRampToValueAtTime(vol, now + start + 0.02);
        g.gain.exponentialRampToValueAtTime(0.0001, now + start + dur);
        osc.connect(g); g.connect(audioCtx.destination);
        osc.start(now + start); osc.stop(now + start + dur + 0.02);
      };
      if (kind === 'ok') { playNote(587.3, 0, 0.14, 0.09); playNote(880, 0.08, 0.22, 0.08); }
      else if (kind === 'bad') { playNote(220, 0, 0.16, 0.07); playNote(185, 0.09, 0.18, 0.06); }
      else if (kind === 'win') { [523.2, 659.2, 783.9, 1046.5].forEach((f, i) => playNote(f, i * 0.08, 0.32, 0.09)); }
    } catch (_) {}
  }

  /* Madalya / Berat Kartını 1080x1080 PNG olarak indir */
  function downloadMedalPng(medal, rankName, xp, lang) {
    const W = 1080, H = 1080;
    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const grad = ctx.createRadialGradient(W / 2, H * 0.38, 60, W / 2, H / 2, 760);
    grad.addColorStop(0, '#12382b');
    grad.addColorStop(0.65, '#071b14');
    grad.addColorStop(1, '#040e0a');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#d6b05e'; ctx.lineWidth = 5;
    ctx.strokeRect(42, 42, W - 84, H - 84);
    ctx.strokeStyle = 'rgba(243,217,146,0.38)'; ctx.lineWidth = 1.5;
    ctx.strokeRect(58, 58, W - 116, H - 116);

    ctx.textAlign = 'center';
    ctx.fillStyle = '#d6b05e';
    ctx.font = '600 24px Georgia, serif';
    ctx.fillText('AIBIC BELÂGAT & EDEBİYAT ATÖLYESİ · YETERLİLİK BERATI', W / 2, 128);

    const svgBlob = new Blob([medal.svg.replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="420" height="420" ')], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();
    img.onload = () => {
      ctx.drawImage(img, (W - 420) / 2, 175, 420, 420);
      URL.revokeObjectURL(url);
      ctx.fillStyle = '#f8f2e2';
      ctx.font = 'bold 46px Georgia, serif';
      ctx.fillText(pickLoc(medal.title, lang), W / 2, 680);
      ctx.fillStyle = '#e2be6c';
      ctx.font = '600 28px Georgia, serif';
      ctx.fillText(`${rankName} · ${xp} XP`, W / 2, 745);
      ctx.fillStyle = 'rgba(243,239,228,0.78)';
      ctx.font = '400 24px system-ui, sans-serif';
      ctx.fillText(pickLoc(medal.desc, lang), W / 2, 808);
      ctx.fillStyle = '#72d9a8';
      ctx.font = '600 22px system-ui, sans-serif';
      ctx.fillText('Tümerkan Çimen · tumerkancimen.com/belagat · @aibic.tr', W / 2, 975);
      const a = document.createElement('a');
      a.download = `aibic-berat-${medal.id}.png`;
      a.href = canvas.toDataURL('image/png');
      a.click();
    };
    img.src = url;
  }

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return {
        xp: Number(s.xp) || 0,
        passed: Array.isArray(s.passed) ? s.passed : [],
        bestScores: s.bestScores && typeof s.bestScores === 'object' ? s.bestScores : {},
        medals: Array.isArray(s.medals) ? s.medals : [],
        totalExams: Number(s.totalExams) || 0
      };
    } catch (_) {
      return { xp: 0, passed: [], bestScores: {}, medals: [], totalExams: 0 };
    }
  }

  function readEcoBelagat() {
    let done = [], glossary = [];
    try { done = JSON.parse(localStorage.getItem('belagat_reading_done_v1') || '[]'); } catch (_) {}
    try { glossary = JSON.parse(localStorage.getItem('belagat_glossary_known_v1') || '[]'); } catch (_) {}
    return {
      done: Array.isArray(done) ? done : [],
      glossary: Array.isArray(glossary) ? glossary : [],
      yeterlilik: loadState()
    };
  }

  function mergeEcoBelagat(localVal, remoteVal) {
    const l = localVal && typeof localVal === 'object' ? localVal : {};
    const r = remoteVal && typeof remoteVal === 'object' ? remoteVal : {};
    const uStr = (a, b) => [...new Set([...(Array.isArray(a) ? a : []), ...(Array.isArray(b) ? b : [])])];
    const yl = l.yeterlilik && typeof l.yeterlilik === 'object' ? l.yeterlilik : {};
    const yr = r.yeterlilik && typeof r.yeterlilik === 'object' ? r.yeterlilik : {};
    const bestScores = {};
    [yl.bestScores, yr.bestScores].forEach((bs) => {
      if (!bs || typeof bs !== 'object') return;
      Object.keys(bs).forEach((k) => { bestScores[k] = Math.max(Number(bestScores[k]) || 0, Number(bs[k]) || 0); });
    });
    return {
      done: uStr(l.done, r.done),
      glossary: uStr(l.glossary, r.glossary),
      yeterlilik: {
        xp: Math.max(Number(yl.xp) || 0, Number(yr.xp) || 0),
        passed: uStr(yl.passed, yr.passed),
        bestScores,
        medals: uStr(yl.medals, yr.medals),
        totalExams: Math.max(Number(yl.totalExams) || 0, Number(yr.totalExams) || 0)
      }
    };
  }

  function writeEcoBelagat(merged) {
    if (!merged || typeof merged !== 'object') return;
    try {
      if (Array.isArray(merged.done)) localStorage.setItem('belagat_reading_done_v1', JSON.stringify(merged.done));
      if (Array.isArray(merged.glossary)) localStorage.setItem('belagat_glossary_known_v1', JSON.stringify(merged.glossary));
      if (merged.yeterlilik) localStorage.setItem(STORAGE_KEY, JSON.stringify(merged.yeterlilik));
    } catch (_) {}
  }

  function scheduleEcoSync() {
    if (window.AIBIC_SYNC) {
      window.AIBIC_SYNC.scheduleSync('eco_belagat', readEcoBelagat, mergeEcoBelagat, writeEcoBelagat, 1500);
    }
  }

  function syncEcoNow() {
    if (!window.AIBIC_SYNC) return Promise.resolve({ status: 'unavailable' });
    return window.AIBIC_SYNC.syncNamespace('eco_belagat', readEcoBelagat, mergeEcoBelagat, writeEcoBelagat);
  }

  function saveState(st) {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (_) {}
    scheduleEcoSync();
  }

  function getRank(xp) {
    let cur = RANKS[0];
    for (const r of RANKS) { if (xp >= r.minXp) cur = r; }
    const idx = RANKS.indexOf(cur);
    const next = RANKS[idx + 1] || null;
    return { cur, next };
  }

  function pickLoc(obj, lang) {
    if (!obj) return '';
    return obj[lang] || obj.tr || obj.en || '';
  }

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function buildTrackQuestions(track, CORE, gEntry) {
    const qs = [];
    const extras = track.allMixed
      ? shuffle(GRAD_EXTRA_QS).slice(0, 6)
      : shuffle(GRAD_EXTRA_QS.filter((q) => q.track === track.id));

    for (const ex of extras) {
      const indexed = ex.opts.map((text, idx) => ({ text, isAns: idx === ex.ans }));
      const shuffled = shuffle(indexed);
      qs.push({
        prompt: ex.prompt,
        ar: ex.ar,
        opts: shuffled.map((o) => ({ label: o.text, ar: '' })),
        ansIdx: shuffled.findIndex((o) => o.isAns),
        note: ex.note,
        picked: null
      });
    }

    if (track.useBooks || track.allMixed) {
      const validBooks = CORE.books.filter((b) => b.author && b.title && b.author.length > 2 && b.author.length < 48);
      const uniqueAuthors = [...new Set(validBooks.map((b) => b.author))];
      const needBooks = track.allMixed ? 4 : Math.max(0, track.qCount - qs.length);
      const pickedBooks = shuffle(validBooks).slice(0, needBooks);
      for (const b of pickedBooks) {
        const others = shuffle(uniqueAuthors.filter((a) => a !== b.author)).slice(0, 3);
        const opts = shuffle([b.author, ...others]);
        qs.push({
          prompt: `«${b.title}» adlı eserin müellifi kimdir?`,
          ar: b.ar || '',
          opts: opts.map((a) => ({ label: a, ar: '' })),
          ansIdx: opts.indexOf(b.author),
          note: `${b.title} — ${b.author}${b.date ? ' (' + b.date + ')' : ''}${b.desc ? ' · ' + b.desc : ''}`,
          picked: null
        });
      }
    }

    if (track.onlyTrackExtra) {
      return shuffle(qs).slice(0, track.qCount);
    }

    const needGlossary = Math.max(0, track.qCount - qs.length);
    if (needGlossary > 0) {
      const indexedAll = CORE.glossary.map((item, idx) => ({ item, idx }));
      const pool = track.cats && track.cats.length
        ? indexedAll.filter((x) => track.cats.includes(x.item.cat))
        : indexedAll;
      const chosen = shuffle(pool).slice(0, needGlossary);
      for (const ans of chosen) {
        const others = shuffle(indexedAll.filter((x) => x.idx !== ans.idx)).slice(0, 3);
        const opts = shuffle([ans, ...others]);
        const ansLoc = gEntry(ans.item, ans.idx);
        qs.push({
          prompt: ansLoc.desc,
          ar: ans.item.ex || '',
          opts: opts.map((o) => ({ label: gEntry(o.item, o.idx).term, ar: o.item.ar })),
          ansIdx: opts.findIndex((o) => o.idx === ans.idx),
          note: `${ansLoc.term} (${ans.item.ar}) — ${ansLoc.cat}`,
          picked: null
        });
      }
    }

    return shuffle(qs).slice(0, track.qCount);
  }

  function spawnConfetti(container) {
    if (!container) return;
    const layer = document.createElement('div');
    layer.className = 'aibic-confetti';
    const colors = ['#f3d992', '#72d9a8', '#d4a446', '#0f5c43', '#e6a23c', '#ffffff'];
    for (let i = 0; i < 42; i++) {
      const p = document.createElement('i');
      p.style.left = (Math.random() * 96 + 2) + '%';
      p.style.background = colors[i % colors.length];
      p.style.animationDelay = (Math.random() * 0.5) + 's';
      p.style.animationDuration = (1.1 + Math.random() * 0.8) + 's';
      layer.appendChild(p);
    }
    container.appendChild(layer);
    setTimeout(() => { if (layer.parentNode) layer.remove(); }, 2400);
  }

  let activeExam = null;

  window.BELAGAT_YETERLILIK = {
    spawnConfetti,
    playTone,
    syncEcoNow,
    scheduleEcoSync,
    render: function (host, ctx) {
      const { CORE, lang, esc, T, gEntry } = ctx;
      const st = loadState();
      const { cur: rankCur, next: rankNext } = getRank(st.xp);
      const rankPct = rankNext
        ? Math.min(100, Math.round(((st.xp - rankCur.minXp) / (rankNext.minXp - rankCur.minXp)) * 100))
        : 100;

      if (activeExam) {
        const ex = activeExam;
        if (ex.done) {
          const pct = Math.round((ex.ok / ex.qs.length) * 100);
          const passed = pct >= 70;
          const newlyUnlocked = (ex.newMedals || []).map((id) => MEDALS.find((m) => m.id === id)).filter(Boolean);
          host.innerHTML = `<div class="yet-exam-box" id="yetDoneBox" style="text-align:center;animation:aibicPopIn .4s ease">
            <span class="g-cat-tag" style="margin:0 auto">${esc(pickLoc(ex.track.title, lang))}</span>
            <h2 style="font-family:var(--serif);font-size:1.75rem;margin:10px 0 6px">${passed ? '' + esc(T('yetPassed')) : esc(T('yetKeepGoing'))}</h2>
            <div class="yet-score-big">${ex.ok} / ${ex.qs.length} <span>(%${pct})</span></div>
            <p style="color:var(--muted);margin:0 0 14px">+${ex.earnedXp} XP · ${esc(T('yetPassRule'))}</p>
            ${newlyUnlocked.length ? `<div class="yet-unlock-banner">
              <p class="eyebrow" style="justify-content:center;margin:0 0 10px">${esc(T('yetNewMedal'))}</p>
              <div class="yet-unlock-row">
                ${newlyUnlocked.map((m) => `<div class="yet-unlock-item">${m.svg}<b>${esc(pickLoc(m.title, lang))}</b></div>`).join('')}
              </div>
            </div>` : ''}
            <div class="row-g" style="justify-content:center;gap:10px;margin-top:18px">
              <button type="button" class="pill-btn is-accent" id="yetRetry">${esc(T('tryAgain'))}</button>
              <button type="button" class="pill-btn" id="yetBack">${esc(T('yetBackHub'))}</button>
            </div>
          </div>`;
          if (passed || newlyUnlocked.length) { spawnConfetti($('#yetDoneBox')); playTone('win'); }
          host.querySelector('#yetRetry').onclick = () => {
            activeExam = { track: ex.track, qs: buildTrackQuestions(ex.track, CORE, gEntry), idx: 0, ok: 0, streak: 0, done: false, earnedXp: 0, newMedals: [] };
            window.BELAGAT_YETERLILIK.render(host, ctx);
          };
          host.querySelector('#yetBack').onclick = () => { activeExam = null; window.BELAGAT_YETERLILIK.render(host, ctx); };
          return;
        }

        const q = ex.qs[ex.idx];
        const answered = q.picked !== null;
        const progressPct = Math.round(((ex.idx + (answered ? 1 : 0)) / ex.qs.length) * 100);
        host.innerHTML = `<div class="yet-exam-box" style="animation:aibicFadeUp .32s ease">
          <div class="row-g" style="justify-content:space-between;align-items:center;margin-bottom:10px">
            <span class="g-cat-tag">${esc(pickLoc(ex.track.title, lang))} · ${ex.idx + 1} / ${ex.qs.length}</span>
            <div class="row-g" style="gap:8px">
              ${ex.streak >= 2 ? `<span class="yet-streak">${esc(T('yetStreak'))} ×${ex.streak}</span>` : ''}
              <button type="button" class="pill-btn" id="yetQuit">${esc(T('close'))}</button>
            </div>
          </div>
          <div class="yet-prog"><i style="width:${progressPct}%"></i></div>
          <p class="yet-q-prompt">${esc(q.prompt)}</p>
          ${q.ar ? `<div class="yet-q-ar" lang="ar" dir="rtl">${esc(q.ar)}</div>` : ''}
          <div class="q-opts">
            ${q.opts.map((o, oi) => {
              let cls = '';
              if (answered) {
                if (oi === q.ansIdx) cls = ' ok';
                else if (oi === q.picked) cls = ' bad';
              }
              return `<button type="button" class="q-opt${cls}" data-yopt="${oi}" style="animation-delay:${oi * 45}ms" ${answered ? 'disabled' : ''}>
                <div>${esc(o.label)}</div>
                ${o.ar ? `<div class="ar" style="font-size:1rem;color:var(--gold-bright)">${esc(o.ar)}</div>` : ''}
              </button>`;
            }).join('')}
          </div>
          ${answered ? `<div class="yet-explain">
            <div><b style="color:${q.picked === q.ansIdx ? 'var(--ok)' : 'var(--bad)'}">${q.picked === q.ansIdx ? '' + esc(T('yetRight')) : '' + esc(T('yetWrong'))}</b> ${esc(q.note)}</div>
            <button type="button" class="pill-btn is-accent" id="yetNext">${esc(ex.idx < ex.qs.length - 1 ? T('nextQ') : T('seeResult'))}</button>
          </div>` : ''}
        </div>`;

        host.querySelector('#yetQuit').onclick = () => { activeExam = null; window.BELAGAT_YETERLILIK.render(host, ctx); };
        host.querySelectorAll('[data-yopt]').forEach((btn) => {
          btn.onclick = () => {
            if (q.picked !== null) return;
            const pick = Number(btn.dataset.yopt);
            q.picked = pick;
            if (pick === q.ansIdx) { ex.ok++; ex.streak++; playTone('ok'); } else { ex.streak = 0; playTone('bad'); }
            window.BELAGAT_YETERLILIK.render(host, ctx);
          };
        });
        const nextBtn = host.querySelector('#yetNext');
        if (nextBtn) {
          nextBtn.onclick = () => {
            if (ex.idx < ex.qs.length - 1) {
              ex.idx++;
            } else {
              ex.done = true;
              const pct = Math.round((ex.ok / ex.qs.length) * 100);
              const passed = pct >= 70;
              const earnedXp = ex.ok * 12 + (passed ? 30 : 10);
              ex.earnedXp = earnedXp;
              const curSt = loadState();
              curSt.xp += earnedXp;
              curSt.totalExams += 1;
              curSt.bestScores[ex.track.id] = Math.max(curSt.bestScores[ex.track.id] || 0, pct);
              if (passed && !curSt.passed.includes(ex.track.id)) curSt.passed.push(ex.track.id);
              const before = new Set(curSt.medals);
              const unlock = (id) => { if (!curSt.medals.includes(id)) curSt.medals.push(id); };
              unlock('kalem_ibtida');
              if (passed && ex.track.medalId) unlock(ex.track.medalId);
              if (curSt.passed.length >= 3) unlock('yl_berati');
              if (curSt.xp >= 450) unlock('doktora_nisani');
              ex.newMedals = curSt.medals.filter((id) => !before.has(id));
              saveState(curSt);
            }
            window.BELAGAT_YETERLILIK.render(host, ctx);
          };
        }
        return;
      }

      /* Ana Yeterlilik Merkezi + Madalya & Rozet Galerisi */
      const earnedSet = new Set(st.medals);
      host.innerHTML = `
        <div class="yet-hero-card">
          <div class="yet-rank-crest">${MEDALS[earnedSet.has('doktora_nisani') ? 7 : earnedSet.has('yl_berati') ? 6 : 0].svg}</div>
          <div class="yet-rank-info">
            <span class="g-cat-tag">${esc(T('yetTitle'))}</span>
            <h2 style="font-family:var(--serif);margin:6px 0 4px;font-size:1.45rem">${esc(pickLoc(rankCur, lang))}</h2>
            <p style="margin:0 0 10px;font-size:.9rem;color:var(--ink-soft)">${esc(T('yetSub'))}</p>
            <div class="yet-xp-row">
              <b>${st.xp} XP</b>
              <div class="prog-track" style="flex:1;min-width:140px;max-width:280px"><div class="prog-fill" style="width:${rankPct}%"></div></div>
              <span>${rankNext ? `${rankNext.minXp} XP → ${esc(pickLoc(rankNext, lang))}` : '' + esc(T('yetMaxRank'))}</span>
            </div>
          </div>
          <div class="yet-kpis">
            <div class="yet-kpi"><b>${earnedSet.size}/${MEDALS.length}</b><span>${esc(T('yetMedalsLbl'))}</span></div>
            <div class="yet-kpi"><b>${st.passed.length}/${TRACKS.length}</b><span>${esc(T('yetPassedLbl'))}</span></div>
          </div>
        </div>
        <div class="row-g" style="justify-content:flex-end;gap:8px;margin:-8px 0 14px;flex-wrap:wrap;align-items:center">
          <span id="yetSyncBadge"></span>
          <button type="button" class="pill-btn" id="yetMuteBtn" style="font-size:.8rem;min-height:32px">${isMuted() ? '🔇 Ses Kapalı' : ' Ses Efektleri Açık'}</button>
          <button type="button" class="pill-btn" id="yetExportBtn" style="font-size:.8rem;min-height:32px">⬇ İlerlemeyi Yedekle (JSON)</button>
          <label class="pill-btn" style="font-size:.8rem;min-height:32px;cursor:pointer">⬆ Yedeği Yükle<input type="file" id="yetImportInp" accept=".json" hidden></label>
        </div>

        <div class="mod-heading">
          <h2>${esc(T('yetTracksTitle'))}</h2>
          <span>${esc(T('yetPassRule'))}</span>
        </div>
        <div class="yet-track-grid">
          ${TRACKS.map((tr, i) => {
            const best = st.bestScores[tr.id];
            const isPass = st.passed.includes(tr.id);
            const medal = MEDALS.find((m) => m.id === tr.medalId);
            return `<article class="yet-track-card${isPass ? ' is-pass' : ''}" style="animation-delay:${i * 55}ms">
              <div class="yet-track-top">
                <span class="mini-tag is-gold">${esc(tr.level)}</span>
                <span class="mini-tag">${tr.qCount} ${esc(T('yetQWord'))}</span>
              </div>
              <h3>${esc(pickLoc(tr.title, lang))}</h3>
              <p>${esc(pickLoc(tr.sub, lang))}</p>
              <div class="yet-track-foot">
                <span class="yet-best">${best != null ? `${esc(T('yetBestLbl'))}: %${best}` : esc(T('yetNotTried'))}</span>
                <button type="button" class="pill-btn is-accent" data-ytrack="${tr.id}">${esc(T('yetStartBtn'))}</button>
              </div>
              ${medal ? `<div class="yet-track-medal-mini${earnedSet.has(medal.id) ? ' is-earned' : ''}" title="${esc(pickLoc(medal.title, lang))}">${medal.svg}</div>` : ''}
            </article>`;
          }).join('')}
        </div>

        <div class="mod-heading">
          <h2>${esc(T('yetGalleryTitle'))}</h2>
          <span>${earnedSet.size} / ${MEDALS.length} ${esc(T('yetUnlocked'))}</span>
        </div>
        <div class="medal-grid">
          ${MEDALS.map((m, i) => {
            const unlocked = earnedSet.has(m.id);
            return `<article class="medal-card tier-${m.tier}${unlocked ? ' is-unlocked' : ' is-locked'}" style="animation-delay:${i * 50}ms">
              <div class="medal-art-wrap">
                ${m.svg}
                ${unlocked ? '<span class="medal-shine" aria-hidden="true"></span>' : '<span class="medal-lock-badge" aria-hidden="true"></span>'}
              </div>
              <h3>${esc(pickLoc(m.title, lang))}</h3>
              <p>${esc(pickLoc(m.desc, lang))}</p>
              <span class="medal-state">${unlocked ? '' + esc(T('yetEarned')) : esc(T('yetLocked'))}</span>
              ${unlocked ? `<button type="button" class="pill-btn" data-medal-png="${m.id}" style="margin-top:6px;font-size:.74rem;min-height:28px;padding:3px 10px">PNG Berat İndir ↓</button>` : ''}
            </article>`;
          }).join('')}
        </div>
      `;

      const yetSyncEl = host.querySelector('#yetSyncBadge');
      if (yetSyncEl && window.AIBIC_SYNC) {
        window.AIBIC_SYNC.mountBadge(yetSyncEl, {
          onSync: () => syncEcoNow().then((r) => { if (r && r.localChanged) window.BELAGAT_YETERLILIK.render(host, ctx); return r; })
        });
      }
      const muteBtn = host.querySelector('#yetMuteBtn');
      if (muteBtn) muteBtn.onclick = () => { setMuted(!isMuted()); muteBtn.textContent = isMuted() ? '🔇 Ses Kapalı' : ' Ses Efektleri Açık'; if (!isMuted()) playTone('ok'); };
      const expBtn = host.querySelector('#yetExportBtn');
      if (expBtn) expBtn.onclick = () => {
        const payload = {
          yeterlilik: loadState(),
          belagatRead: JSON.parse(localStorage.getItem('belagat_reading_done_v1') || '[]'),
          belagatGlossary: JSON.parse(localStorage.getItem('belagat_glossary_known_v1') || '[]'),
          lehceKnown: JSON.parse(localStorage.getItem('lehce_known_v1') || '[]'),
          exportedAt: new Date().toISOString()
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'aibic-ilerleme-yedek.json'; a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1500);
      };
      const impInp = host.querySelector('#yetImportInp');
      if (impInp) impInp.onchange = (e) => {
        const file = e.target.files && e.target.files[0]; if (!file) return;
        const fr = new FileReader();
        fr.onload = () => {
          try {
            const p = JSON.parse(fr.result);
            if (p.yeterlilik) saveState(p.yeterlilik);
            if (Array.isArray(p.belagatRead)) localStorage.setItem('belagat_reading_done_v1', JSON.stringify(p.belagatRead));
            if (Array.isArray(p.belagatGlossary)) localStorage.setItem('belagat_glossary_known_v1', JSON.stringify(p.belagatGlossary));
            if (Array.isArray(p.lehceKnown)) localStorage.setItem('lehce_known_v1', JSON.stringify(p.lehceKnown));
            window.BELAGAT_YETERLILIK.render(host, ctx);
          } catch (_) {}
        };
        fr.readAsText(file);
      };
      host.querySelectorAll('[data-medal-png]').forEach((btn) => {
        btn.onclick = () => {
          const m = MEDALS.find((x) => x.id === btn.dataset.medalPng);
          if (m) downloadMedalPng(m, pickLoc(rankCur, lang), st.xp, lang);
        };
      });

      host.querySelectorAll('[data-ytrack]').forEach((btn) => {
        btn.onclick = () => {
          const track = TRACKS.find((t) => t.id === btn.dataset.ytrack);
          if (!track) return;
          activeExam = { track, qs: buildTrackQuestions(track, CORE, gEntry), idx: 0, ok: 0, streak: 0, done: false, earnedXp: 0, newMedals: [] };
          window.BELAGAT_YETERLILIK.render(host, ctx);
          host.scrollIntoView({ behavior: 'smooth', block: 'start' });
        };
      });
    }
  };
  if (window.AIBIC_SYNC && window.AIBIC_SYNC.getSession()) {
    syncEcoNow();
  }
})();
