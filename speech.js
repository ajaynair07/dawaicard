/* DawaiCard words: readable summaries, the voice script, and the speech player.
   The voice uses the phone's own text-to-speech, so it is free, works offline
   once the page has loaded, and nothing is sent to a speech server. */
(function (DC) {
  'use strict';

  const SOS_HI = [
    [/chest pain/i, 'सीने में दर्द'], [/head ?ache/i, 'सिरदर्द'], [/fever|temp/i, 'बुखार'], [/pain|ache/i, 'दर्द'],
    [/acidity|gas|heartburn/i, 'एसिडिटी'], [/vomit|nausea/i, 'उल्टी'], [/loose|diarr/i, 'दस्त'],
    [/constipation/i, 'कब्ज़'], [/cough/i, 'खांसी'], [/cold|sneez/i, 'ज़ुकाम'], [/sleep|insomnia/i, 'नींद न आने'],
    [/giddi|dizz/i, 'चक्कर'], [/allerg|itch/i, 'एलर्जी या खुजली'], [/breath|wheez/i, 'साँस फूलने'],
    [/high bp/i, 'बीपी बढ़ने'], [/low sugar/i, 'शुगर कम होने'], [/high sugar/i, 'शुगर बढ़ने'], [/swelling/i, 'सूजन']
  ];
  DC.sosNoteHi = (n) => {
    for (let i = 0; i < SOS_HI.length; i++) if (SOS_HI[i][0].test(n)) return SOS_HI[i][1];
    return n;
  };

  const colorOf = (m) => DC.COLORS.find((c) => c.k === m.color) || null;
  DC.colorWord = (m, L) => {
    const c = colorOf(m);
    if (!c) return '';
    if (L !== 'hi') return c.en;
    return (DC.FORMS[m.form] || DC.FORMS.other).g === 'm' ? c.m : c.f;
  };

  function amountHi(a) {
    return a.replace(/\btsp\b/i, 'छोटा चम्मच').replace(/\btbsp\b/i, 'बड़ा चम्मच').replace(/\bspoons?\b/i, 'चम्मच')
      .replace(/\bdrops?\b/i, 'बूंद').replace(/\bunits\b/i, 'यूनिट').replace(/\bpuffs?\b/i, 'पफ़').replace(/\bml\b/i, 'एम एल');
  }

  // Short label for one time of day, e.g. "1 tablet", "½ गोली", "10 ml", "20 units"
  DC.doseLabel = (m, i, L) => {
    const n = m.dose[i];
    const f = DC.FORMS[m.form] || DC.FORMS.other;
    if (m.unitDose) return n + (L === 'hi' ? ' यूनिट' : ' units');
    if (m.form === 'apply') return L === 'hi' ? 'लगाना है' : 'apply';
    if (m.amount) return L === 'hi' ? amountHi(m.amount) : m.amount;
    return DC.fmtNum(n) + ' ' + (L === 'hi' ? f.hi : (n <= 1 ? f.one : f.many));
  };

  // What the voice says for one time of day: "एक सफ़ेद गोली"
  function doseSpeech(m, i, L) {
    const n = m.dose[i];
    const f = DC.FORMS[m.form] || DC.FORMS.other;
    const col = DC.colorWord(m, L);
    if (m.unitDose || m.form === 'apply' || m.amount) return DC.doseLabel(m, i, L) + (col ? ', ' + col : '');
    if (L === 'hi') return [DC.hiNum(n, f.g), col, f.hi].filter(Boolean).join(' ');
    const enNum = n === 0.5 ? 'half a' : n === 0.25 ? 'a quarter' : DC.fmtNum(n).replace('½', ' and a half');
    return [enNum, col, n <= 1 ? f.one : f.many].filter(Boolean).join(' ');
  }

  // One-line readback used on the check screen
  DC.summary = (m, L) => {
    const hi = L === 'hi';
    const parts = [];
    const times = [];
    DC.SLOTS.forEach((s, i) => {
      if (m.dose[i] > 0) times.push((hi ? s.hi : s.en.toLowerCase()) + ' ' + DC.doseLabel(m, i, L));
    });
    if (m.sos) parts.push((hi ? 'सिर्फ़ ज़रूरत पड़ने पर' : 'only when needed') + (m.sosNote ? ' (' + (hi ? DC.sosNoteHi(m.sosNote) : m.sosNote) + ')' : ''));
    if (times.length) parts.push(times.join(', '));
    if (m.weekly) {
      const d = m.weekDay && DC.DAYS[m.weekDay];
      parts.push(hi ? 'हफ़्ते में एक बार' + (d ? ' (' + d.hi + ')' : '') : 'once a week' + (d ? ' on ' + d.en : ''));
    }
    if (m.food) parts.push(DC.FOOD[m.food][hi ? 'hi' : 'en']);
    if (m.bedtime) parts.push(hi ? 'सोने से पहले' : 'at bedtime');
    if (m.ongoing) parts.push(hi ? 'लगातार' : 'ongoing');
    else if (m.days) parts.push(m.days + (hi ? ' दिन' : ' days'));
    if (!DC.hasTiming(m)) parts.push(hi ? 'समय नहीं चुना' : 'no time chosen');
    return (m.name || (hi ? '(नाम नहीं)' : '(no name)')) + ' — ' + parts.join(' · ');
  };

  function medSentence(m, i, L) {
    const extra = [];
    if (m.food) extra.push(DC.FOOD[m.food][L === 'hi' ? 'hi' : 'en']);
    if (i === 3 && m.bedtime) extra.push(L === 'hi' ? 'सोने से पहले' : 'at bedtime');
    const tail = extra.length ? ', ' + extra.join(', ') : '';
    return L === 'hi' ? m.name + '। ' + doseSpeech(m, i, L) + tail + '।' : m.name + ': ' + doseSpeech(m, i, L) + tail + '.';
  }

  // Full voice script, or only one time of day when onlySlot is given ('m','a','e','n')
  DC.speechLines = (chart, L, onlySlot) => {
    const hi = L === 'hi';
    const out = [];
    const who = chart.who || '';
    if (!onlySlot) out.push(hi ? 'नमस्ते ' + who + '। यह आपकी दवाइयों का चार्ट है।' : 'Hello ' + who + '. Here are your medicines.');
    DC.SLOTS.forEach((s, i) => {
      if (onlySlot && onlySlot !== s.k) return;
      const meds = DC.dailyMeds(chart, i);
      if (!meds.length) return;
      out.push(hi ? s.hi + ' की दवाई।' : s.en + '.');
      meds.forEach((m) => out.push(medSentence(m, i, L)));
    });
    if (!onlySlot) {
      chart.meds.filter((m) => m.weekly && !m.sos).forEach((m) => {
        const d = m.weekDay && DC.DAYS[m.weekDay];
        const i = Math.max(0, m.dose.findIndex((x) => x > 0));
        out.push(hi ? 'हफ़्ते में एक बार' + (d ? ', ' + d.hi + ' को' : '') + ': ' + medSentence(m, i, L)
          : 'Once a week' + (d ? ', on ' + d.en : '') + ': ' + medSentence(m, i, L));
      });
      chart.meds.filter((m) => m.sos).forEach((m) => {
        out.push(hi ? 'ज़रूरत पड़ने पर ही: ' + m.name + (m.sosNote ? ', ' + DC.sosNoteHi(m.sosNote) + ' होने पर' : '') + '।'
          : 'Only when needed: ' + m.name + (m.sosNote ? ', for ' + m.sosNote : '') + '.');
      });
      out.push(hi ? 'कोई भी शक हो, तो डॉक्टर से पूछिए।' : 'If you are unsure about anything, please ask your doctor.');
    }
    return out;
  };

  // ---------- speech player ----------
  const TTS = {
    supported: typeof window !== 'undefined' && 'speechSynthesis' in window,
    voices: [],
    run: 0,
    init() {
      if (!this.supported) return;
      const load = () => { this.voices = window.speechSynthesis.getVoices() || []; };
      load();
      window.speechSynthesis.onvoiceschanged = load;
    },
    voiceFor(L) {
      const prefs = L === 'hi' ? ['hi-in', 'hi'] : ['en-in', 'en-gb', 'en-us', 'en'];
      for (let p = 0; p < prefs.length; p++) {
        const v = this.voices.find((x) => String(x.lang || '').toLowerCase().replace('_', '-').indexOf(prefs[p]) === 0);
        if (v) return v;
      }
      return null;
    },
    hasVoice(L) { return !!this.voiceFor(L); },
    speak(lines, L, onDone) {
      if (!this.supported) {
        DC.toast(L === 'hi' ? 'इस ब्राउज़र में आवाज़ नहीं चल सकती। Chrome में खोलिए।' : 'This browser cannot play the voice. Try Chrome.');
        if (onDone) onDone();
        return;
      }
      const synth = window.speechSynthesis;
      const id = ++this.run;
      synth.cancel();
      const voice = this.voiceFor(L);
      const pack = (DC.LANGS && DC.LANGS[L]) || null;
      if (L !== 'en' && !voice && this.voices.length) {
        DC.toast((pack ? pack.en : 'This') + ' voice is not installed on this phone. Android: Settings → Text-to-speech → Google → install it.');
      }
      let i = 0;
      const next = () => {
        if (id !== this.run) return;
        if (i >= lines.length) { if (onDone) onDone(); return; }
        const u = new SpeechSynthesisUtterance(lines[i++]);
        u.lang = voice ? voice.lang : (pack ? pack.tts : (L === 'hi' ? 'hi-IN' : 'en-IN'));
        if (voice) u.voice = voice;
        u.rate = 0.9;
        u.onend = next;
        u.onerror = () => { if (id === this.run && onDone) onDone(); };
        synth.speak(u);
      };
      next(); // first utterance must start inside the tap, or iPhones block it
    },
    stop() {
      this.run++;
      if (this.supported) window.speechSynthesis.cancel();
    }
  };
  DC.TTS = TTS;
})(window.DC);
