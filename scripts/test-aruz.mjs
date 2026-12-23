#!/usr/bin/env node
// Aruz aracının bilinen beyitlerle sınanması. Kullanım: node scripts/test-aruz.mjs
import fs from 'node:fs'; import path from 'node:path'; import vm from 'node:vm'; import { fileURLToPath } from 'node:url';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(root, 'aruz/aruz.js'), 'utf8'), ctx);
const T = [
['tavil','قِفَا نَبْكِ مِنْ ذِكْرَى حَبِيبٍ وَمَنْزِلِ','بِسِقْطِ اللِّوَى بَيْنَ الدَّخُولِ فَحَوْمَلِ'],
['tavil','عَلَى قَدْرِ أَهْلِ الْعَزْمِ تَأْتِي الْعَزَائِمُ','وَتَأْتِي عَلَى قَدْرِ الْكِرَامِ الْمَكَارِمُ'],
['tavil','سَتُبْدِي لَكَ الْأَيَّامُ مَا كُنْتَ جَاهِلًا','وَيَأْتِيكَ بِالْأَخْبَارِ مَنْ لَمْ تُزَوِّدِ'],
['kamil','هَلْ غَادَرَ الشُّعَرَاءُ مِنْ مُتَرَدَّمِ','أَمْ هَلْ عَرَفْتَ الدَّارَ بَعْدَ تَوَهُّمِ'],
['kamil','قُمْ لِلْمُعَلِّمِ وَفِّهِ التَّبْجِيلَا','كَادَ الْمُعَلِّمُ أَنْ يَكُونَ رَسُولَا'],
['vafir','أَلَا هُبِّي بِصَحْنِكِ فَاصْبَحِينَا','وَلَا تُبْقِي خُمُورَ الْأَنْدَرِينَا'],
['vafir','دَعِ الْأَيَّامَ تَفْعَلُ مَا تَشَاءُ','وَطِبْ نَفْسًا إِذَا حَكَمَ الْقَضَاءُ'],
['basit','السَّيْفُ أَصْدَقُ أَنْبَاءً مِنَ الْكُتُبِ','فِي حَدِّهِ الْحَدُّ بَيْنَ الْجِدِّ وَاللَّعِبِ'],
['basit','أَمِنْ تَذَكُّرِ جِيرَانٍ بِذِي سَلَمِ','مَزَجْتَ دَمْعًا جَرَى مِنْ مُقْلَةٍ بِدَمِ'],
['hafif','آذَنَتْنَا بِبَيْنِهَا أَسْمَاءُ','رُبَّ ثَاوٍ يُمَلُّ مِنْهُ الثَّوَاءُ'],
['mutekarib','إِذَا الشَّعْبُ يَوْمًا أَرَادَ الْحَيَاةَ','فَلَا بُدَّ أَنْ يَسْتَجِيبَ الْقَدَرْ'],
['remel','اِعْتَزِلْ ذِكْرَ الْأَغَانِي وَالْغَزَلْ','وَقُلِ الْفَصْلَ وَجَانِبْ مَنْ هَزَلْ'],
['recez','قَالَ مُحَمَّدٌ هُوَ ابْنُ مَالِكِ','أَحْمَدُ رَبِّي اللهَ خَيْرَ مَالِكِ'],
['hezec','صَفَحْنَا عَنْ بَنِي ذُهْلٍ','وَقُلْنَا الْقَوْمُ إِخْوَانُ'],
['mutedarik','يَا لَيْلُ الصَّبُّ مَتَى غَدُهُ','أَقِيَامُ السَّاعَةِ مَوْعِدُهُ']
];
let bad = 0;
for (const [id, a, b] of T) {
  const r = ctx.window.ARUZ.analyze([a, b]), t = r.results[0], ok = t.id === id;
  if (!ok) bad++;
  console.log(ok ? 'OK  ' : 'HATA', id, '->', t.id, 'fark', t.d, '| ikinci:', r.results[1].id, r.results[1].d, r.unmarked.length ? 'işaretsiz: ' + r.unmarked.join(' ') : '', ok && !t.d ? '' : t.fits.map((f) => f.scan + ' ~ ' + f.form.join(' ')).join(' || '));
}
console.log(`${T.length - bad}/${T.length} doğru`); process.exit(bad ? 1 : 0);
