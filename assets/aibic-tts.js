/* Aibic Natural Arabic TTS Engine & Web Audio Feedback (aibic-tts.js)
 * Hata giderilmiş, doğal ses öncelikli (Natural/Neural/Enhanced/Premium/Google) Arapça seslendirme + ses/hız seçici
 */
(function (global) {
  'use strict';

  const SS = global.speechSynthesis;
  const UT = global.SpeechSynthesisUtterance;
  const VOICE_KEY = 'aibic_tts_voice_v1';
  const RATE_KEY = 'aibic_tts_rate_v1';
  const MUTE_KEY = 'aibic_sfx_muted';

  let voices = [];
  let speakToken = 0;
  let audioCtx = null;
  let activeAudio = null;
  let audioBase = '';
  let audioMap = null;

  function setAudioPack(baseUrl, mapObj) {
    audioBase = baseUrl || '';
    audioMap = mapObj || null;
  }

  function loadVoices() {
    try { voices = SS ? (SS.getVoices() || []) : []; } catch (_) { voices = []; }
    return voices;
  }
  if (SS) {
    loadVoices();
    try { SS.addEventListener('voiceschanged', loadVoices); } catch (_) {}
  }

  function rankVoice(v, preferDialect) {
    if (!v || !/^ar([-_]|$)/i.test(v.lang || '')) return -1;
    let score = 10;
    const name = (v.name || '').toLowerCase();
    const lang = (v.lang || '').toLowerCase();
    if (/natural|neural|online|premium|enhanced|wavenet|siri/i.test(name)) score += 120;
    if (/google/i.test(name)) score += 90;
    if (/hamed|salma|shakir|zariyah|maged|majed|laila|tarik|mariam|naayf|fatima|hamdan/i.test(name)) score += 45;
    if (/compact|espeak/i.test(name)) score -= 40;
    if (preferDialect && /ar[-_](jo|lb|sy|ps|eg)/i.test(lang)) score += 30;
    else if (/ar[-_]sa/i.test(lang)) score += 25;
    else if (/ar[-_](eg|ae|001)/i.test(lang)) score += 15;
    if (!v.localService) score += 15; // Online neural voices usually sound much more natural
    return score;
  }

  function getArabicVoices(preferDialect) {
    loadVoices();
    return voices
      .filter((v) => /^ar([-_]|$)/i.test(v.lang || ''))
      .sort((a, b) => rankVoice(b, preferDialect) - rankVoice(a, preferDialect));
  }

  function getSavedVoiceName() {
    try { return localStorage.getItem(VOICE_KEY) || ''; } catch (_) { return ''; }
  }
  function setSavedVoiceName(name) {
    try { localStorage.setItem(VOICE_KEY, name || ''); } catch (_) {}
  }
  function getRate() {
    try {
      const r = parseFloat(localStorage.getItem(RATE_KEY) || '0.86');
      return isFinite(r) && r >= 0.6 && r <= 1.25 ? r : 0.86;
    } catch (_) { return 0.86; }
  }
  function setRate(r) {
    try { localStorage.setItem(RATE_KEY, String(r)); } catch (_) {}
  }

  function pickBestVoice(preferDialect) {
    const arList = getArabicVoices(preferDialect);
    if (!arList.length) return null;
    const saved = getSavedVoiceName();
    if (saved) {
      const found = arList.find((v) => v.name === saved);
      if (found) return found;
    }
    return arList[0];
  }

  /* Derin Arapça Metin Temizleyici — TTS'in takıldığı / yanlış okuduğu tüm karakterleri ayıklar */
  function cleanArabic(raw, readFirstOnly) {
    let t = String(raw || '');
    if (readFirstOnly && t.includes('/')) {
      t = t.split('/')[0];
    } else {
      t = t.replace(/\s*\/\s*/g, ' ، ');
    }
    t = t
      .replace(/\([^)]*\)/g, ' ')
      .replace(/\[[^\]]*\]/g, ' ')
      .replace(/[«»""''""]/g, ' ')
      .replace(/[A-Za-zçğıöşüÇĞİÖŞÜ0-9]+/g, ' ')
      .replace(/[_–—-]{2,}|…/g, ' ، ')
      .replace(/ـ+/g, '') // Tatweel / kashida temizliği (بـ -> ب)
      .replace(/[*•·۞﴿﴾]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return t;
  }

  function splitChunks(text) {
    if (text.length <= 160) return [text];
    const parts = text.split(/([،؛.!?؟]+)/).reduce((acc, cur) => {
      if (!cur.trim()) return acc;
      if (/^[،؛.!?؟]+$/.test(cur) && acc.length) {
        acc[acc.length - 1] += cur;
      } else if (acc.length && (acc[acc.length - 1].length + cur.length) < 150) {
        acc[acc.length - 1] += ' ' + cur.trim();
      } else {
        acc.push(cur.trim());
      }
      return acc;
    }, []);
    return parts.length ? parts : [text];
  }

  function stop() {
    speakToken++;
    if (activeAudio) {
      try { activeAudio.pause(); activeAudio.currentTime = 0; } catch (_) {}
      activeAudio = null;
    }
    if (SS) {
      try { SS.cancel(); } catch (_) {}
    }
  }

  function speak(rawText, opts) {
    opts = opts || {};
    const text = cleanArabic(rawText, opts.firstOnly !== false);
    if (!text) return;
    stop();
    const myToken = speakToken;
    const rate = opts.rate || getRate();

    // 1. Öncelik: Stüdyo kalitesinde önceden üretilmiş ar-SA-HamedNeural MP3 sesi!
    if (audioMap && audioBase) {
      const altText = cleanArabic(rawText, false);
      const fn = audioMap[text] || audioMap[altText];
      if (fn) {
        try {
          const a = new Audio(audioBase + fn);
          a.playbackRate = Math.max(0.7, Math.min(1.25, rate / 0.86));
          activeAudio = a;
          a.onplay = () => { if (myToken === speakToken && opts.onStart) opts.onStart({ name: 'Hamed Neural (MP3)' }); };
          a.onended = () => { if (myToken === speakToken) { activeAudio = null; if (opts.onEnd) opts.onEnd(); } };
          a.onerror = () => { if (myToken === speakToken) { activeAudio = null; speakFallback(text, myToken, rate, opts); } };
          a.play().catch(() => { if (myToken === speakToken) { activeAudio = null; speakFallback(text, myToken, rate, opts); } });
          return;
        } catch (_) {}
      }
    }

    speakFallback(text, myToken, rate, opts);
  }

  function speakFallback(text, myToken, rate, opts) {
    if (!SS || !UT) {
      if (opts.onError) opts.onError('Bu tarayıcı sesli okumayı desteklemiyor.');
      return;
    }
    const voice = pickBestVoice(!!opts.dialect);
    const chunks = splitChunks(text);

    // Chrome/Safari cancel-sonrası takılma hatasını önlemek için kısa bekleme
    setTimeout(() => {
      if (myToken !== speakToken) return;
      try { if (SS.paused) SS.resume(); } catch (_) {}
      let idx = 0;
      const nextChunk = () => {
        if (myToken !== speakToken) return;
        if (idx >= chunks.length) {
          if (opts.onEnd) opts.onEnd();
          return;
        }
        const u = new UT(chunks[idx++]);
        u.lang = voice ? voice.lang : (opts.dialect ? 'ar-SA' : 'ar-SA');
        if (voice) u.voice = voice;
        u.rate = rate;
        u.pitch = 1.0;
        u.onstart = () => { if (idx === 1 && opts.onStart) opts.onStart(voice); };
        u.onend = () => { if (myToken === speakToken) nextChunk(); };
        u.onerror = (ev) => {
          if (myToken !== speakToken) return;
          if (ev && (ev.error === 'canceled' || ev.error === 'interrupted')) return;
          if (opts.onError) opts.onError('Arapça ses paketi bulunamadı veya başlatılamadı.');
        };
        try { SS.speak(u); } catch (_) {
          if (opts.onError) opts.onError('Seslendirme başlatılamadı.');
        }
      };
      nextChunk();
    }, 60);
  }

  /* Kompakt Ses & Hız Seçici Çubuğu (İsteğe bağlı slot içine yerleşir) */
  function mountVoiceBar(el, preferDialect) {
    if (!el) return;
    const render = () => {
      const rate = getRate();
      const hasMp3 = !!(audioMap && Object.keys(audioMap).length);
      if (hasMp3) {
        el.innerHTML = `<div class="aibic-tts-bar" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;font-size:.82rem;color:var(--muted);margin:6px 0">
          <span style="color:var(--ok);font-weight:600">🔊 Hamed Neural (ar-SA) · Doğal Stüdyo Sesi</span>
          <select class="inp" data-tts-rate style="min-height:30px;padding:3px 8px;font-size:.8rem">
            <option value="0.72" ${rate <= 0.76 ? 'selected' : ''}>0.85× Yavaş</option>
            <option value="0.86" ${rate > 0.76 && rate <= 0.92 ? 'selected' : ''}>1.0× Doğal</option>
            <option value="1.0" ${rate > 0.92 ? 'selected' : ''}>1.15× Hızlı</option>
          </select>
        </div>`;
        const rs = el.querySelector('[data-tts-rate]');
        if (rs) rs.onchange = () => { setRate(parseFloat(rs.value)); };
        return;
      }
      if (!SS) return;
      const list = getArabicVoices(preferDialect);
      const cur = pickBestVoice(preferDialect);
      const hasNatural = list.some((v) => /natural|neural|online|premium|enhanced|google/i.test(v.name || ''));
      el.innerHTML = `<div class="aibic-tts-bar" style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;justify-content:center;font-size:.8rem;color:var(--muted);margin:6px 0">
        <span>🔊 Ses:</span>
        ${list.length ? `<select class="inp" data-tts-voice style="min-height:30px;padding:3px 10px;font-size:.8rem;max-width:240px">
          ${list.map((v) => `<option value="${v.name.replace(/"/g, '&quot;')}" ${cur && cur.name === v.name ? 'selected' : ''}>${v.name} (${v.lang})</option>`).join('')}
        </select>` : '<span style="color:var(--gold)">Cihazda Arapça ses paketi bulunamadı</span>'}
        <select class="inp" data-tts-rate style="min-height:30px;padding:3px 8px;font-size:.8rem">
          <option value="0.72" ${rate <= 0.76 ? 'selected' : ''}>0.75× Yavaş</option>
          <option value="0.86" ${rate > 0.76 && rate <= 0.92 ? 'selected' : ''}>0.85× Doğal</option>
          <option value="1.0" ${rate > 0.92 ? 'selected' : ''}>1.0× Normal</option>
        </select>
        ${!hasNatural ? '<span title="macOS/iOS: Ayarlar → Erişilebilirlik → Sesli İçerik → Arapça → Maged/Laila (Gelişmiş). Windows/Mac: Microsoft Edge tarayıcısında Doğal (Natural) Arapça sesler ücretsiz gelir." style="cursor:help;border-bottom:1px dashed var(--gold);color:var(--gold)">Daha doğal ses ipucu ⓘ</span>' : ''}
      </div>`;
      const vs = el.querySelector('[data-tts-voice]');
      if (vs) vs.onchange = () => { setSavedVoiceName(vs.value); speak('مَرْحَبًا بِكُمْ', { dialect: preferDialect }); };
      const rs = el.querySelector('[data-tts-rate]');
      if (rs) rs.onchange = () => { setRate(parseFloat(rs.value)); };
    };
    render();
    try { SS.addEventListener('voiceschanged', render); } catch (_) {}
  }

  /* Hafif Web Audio Geri Bildirim Sesleri */
  function isMuted() { try { return localStorage.getItem(MUTE_KEY) === '1'; } catch (_) { return false; } }
  function sfx(kind) {
    if (isMuted()) return;
    try {
      const AC = global.AudioContext || global.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === 'suspended') audioCtx.resume();
      const now = audioCtx.currentTime;
      const note = (freq, start, dur, vol) => {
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
      if (kind === 'ok') { note(587.3, 0, 0.14, 0.08); note(880, 0.07, 0.2, 0.07); }
      else if (kind === 'bad') { note(220, 0, 0.15, 0.06); note(185, 0.08, 0.16, 0.05); }
      else if (kind === 'win') { [523.2, 659.2, 783.9, 1046.5].forEach((f, i) => note(f, i * 0.08, 0.3, 0.08)); }
    } catch (_) {}
  }

  global.AIBIC_TTS = { speak, stop, cleanArabic, getArabicVoices, pickBestVoice, mountVoiceBar, setAudioPack, sfx };
})(window);
