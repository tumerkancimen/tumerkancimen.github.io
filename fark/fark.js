(function () {
  'use strict';
  const $ = (s) => document.querySelector(s), cards = [...document.querySelectorAll('.f-card')];
  const norm = (s) => String(s).toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f\u064B-\u0652\u0670']/g, '').replace(/ı/g, 'i').replace(/[أإآٱ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه');
  const hay = cards.map((c) => norm(c.textContent));
  let k = '';
  function filter() {
    const q = norm($('#fq').value.trim()); let n = 0;
    cards.forEach((c, i) => { const on = (!k || c.dataset.k === k) && hay[i].includes(q); c.hidden = !on; if (on) n++; });
    $('#fn').textContent = n ? n + ' çift' : 'Bu kelime henüz yok';
  }
  $('#fq').addEventListener('input', filter);
  document.querySelectorAll('[data-k].pill-btn').forEach((b) => b.addEventListener('click', () => {
    k = b.dataset.k; document.querySelectorAll('[data-k].pill-btn').forEach((x) => x.setAttribute('aria-pressed', String(x === b))); filter();
  }));

  // Sorular: cevabı tek olan, kısa ve kaynaktan kurulmuş ayırt edici cümleler
  const Q = [
    ['Yalnız nimet karşılığında olur.', 'الشكر', 'الحمد'], ['İki ihtimal eşittir.', 'الشك', 'الظن'], ['Uzun süren ve devam eden korkudur.', 'الرهبة', 'الخوف'],
    ['Muhatabın bilmediği şeyi bildirmektir.', 'النبأ', 'الخبر'], ['İstenmeden çok vermektir.', 'الجود', 'السخاء'], ['Sözü baştan az lafızla kurmaktır.', 'الإيجاز', 'الاختصار'],
    ['Sözü fayda artırmak için uzatmaktır.', 'الإطناب', 'الإسهاب'], ['Kalbin, işin sonuna bakmasıdır.', 'التدبر', 'التفكر'], ['Mülk edindirmeyi gerektirir.', 'الهبة', 'الإعطاء'],
    ['Başkasındaki hâli, onda da kalmak üzere istemektir.', 'الغبطة', 'الحسد'], ['Yalnız sözde olur.', 'اللحن', 'الخطأ'], ['Bir şeyde iz bırakmaktır.', 'العمل', 'الفعل'],
    ['Töhmetle birlikte olan şektir.', 'الارتياب', 'الشك'], ['Yalnız kişinin kendi yaptığı iş hakkındadır.', 'الندم', 'التأسف'], ['Bilerek ve üstlenerek yapılan ikrârdır.', 'الاعتراف', 'الإقرار']
  ];
  let last = -1, ok = 0, all = 0;
  function ask() {
    let i; do { i = Math.floor(Math.random() * Q.length); } while (i === last); last = i;
    const [t, a, b] = Q[i]; $('#qText').textContent = 'Hangisi? ' + t; $('#qRes').textContent = all ? ok + '/' + all + ' doğru' : '';
    const box = $('#qOps'); box.textContent = '';
    (Math.random() < 0.5 ? [a, b] : [b, a]).forEach((w) => {
      const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'pill-btn'; btn.lang = 'ar'; btn.textContent = w;
      btn.onclick = () => {
        all++; if (w === a) ok++;
        [...box.children].forEach((x) => { x.disabled = true; if (x.textContent === a) x.classList.add('ok'); else if (x === btn) x.classList.add('bad'); });
        $('#qRes').textContent = (w === a ? 'Doğru. ' : 'Doğrusu: ' + a + '. ') + ok + '/' + all + ' doğru';
      };
      box.appendChild(btn);
    });
  }
  $('#qNext').onclick = ask; ask();
})();
