/* Multi-language readback and voice script (replaces the Hindi/English-only versions in speech.js). */
(function (DC) {
  'use strict';
  const t = DC.t;
  const stopMark = (L) => (L === 'hi' || L === 'bn' ? '।' : '.');

  DC.colorWord = (m, L) => {
    const c = DC.COLORS.find((x) => x.k === m.color);
    if (!c) return '';
    if (L === 'hi') return (DC.FORMS[m.form] || DC.FORMS.other).g === 'm' ? c.m : c.f;
    return L === 'en' ? c.en : ''; // other languages show the colour as a swatch only
  };

  DC.unitWord = (m, n, L) => {
    if (L === 'en') { const f = DC.FORMS[m.form] || DC.FORMS.other; return n <= 1 ? f.one : f.many; }
    return t(L, 'units.' + (DC.has(DC.FORMS, m.form) ? m.form : 'other'));
  };

  function amountIn(a, L) {
    if (L === 'en') return a;
    const u = (DC.LANGS[L] || DC.LANGS.en).units;
    return a.replace(/\b(tsp|tbsp|spoons?)\b/i, u.syrup).replace(/\bdrops?\b/i, u.drops).replace(/\bpuffs?\b/i, u.inhaler)
      .replace(/\bunits\b/i, L === 'hi' ? 'यूनिट' : 'units');
  }

  const countOf = (m, i) => (i === 'each' ? (m.each || 1) : m.dose[i]);

  // Display label for one dose: "1 tablet", "½ गोली", "10 ml", "20 units"
  DC.doseLabel = (m, i, L) => {
    const n = countOf(m, i);
    if (m.unitDose) return n + (L === 'hi' ? ' यूनिट' : ' units');
    if (m.form === 'apply') return t(L, 'units.apply');
    if (m.amount) return amountIn(m.amount, L);
    return DC.fmtNum(n) + ' ' + DC.unitWord(m, n, L);
  };

  function doseSpeech(m, i, L) {
    const n = countOf(m, i);
    const col = DC.colorWord(m, L);
    if (m.unitDose || m.form === 'apply' || m.amount) return DC.doseLabel(m, i, L) + (col ? ', ' + col : '');
    if (L === 'hi') { const f = DC.FORMS[m.form] || DC.FORMS.other; return [DC.hiNum(n, f.g), col, f.hi].filter(Boolean).join(' '); }
    if (L === 'en') {
      const en = n === 0.5 ? 'half a' : n === 0.25 ? 'a quarter' : DC.fmtNum(n).replace('½', ' and a half');
      return [en, col, DC.unitWord(m, n, L)].filter(Boolean).join(' ');
    }
    return (n === 0.5 ? t(L, 'half') : String(n)) + ' ' + DC.unitWord(m, n, L);
  }

  const sosNoteIn = (m, L) => (L === 'hi' ? DC.sosNoteHi(m.sosNote) : m.sosNote);

  DC.summary = (m, L) => {
    const parts = [];
    const times = [];
    if (!m.sos) DC.SLOTS.forEach((s, i) => { if (m.dose[i] > 0) times.push(t(L, 'slots')[i] + ' ' + DC.doseLabel(m, i, L)); });
    if (m.sos) parts.push(t(L, 'sos') + ': ' + DC.doseLabel(m, 'each', L) + (m.sosNote ? ' (' + sosNoteIn(m, L) + ')' : ''));
    if (times.length) parts.push(times.join(', '));
    if (m.weekly) { const d = m.weekDay ? t(L, 'weekdays.' + m.weekDay) : ''; parts.push(t(L, 'weekly') + (d ? ' (' + d + ')' : '')); }
    if (m.food) parts.push(t(L, 'food.' + m.food));
    if (m.bedtime) parts.push(t(L, 'bedtime'));
    if (m.ongoing) parts.push(t(L, 'ongoing'));
    else if (m.days) parts.push(t(L, 'days', { n: m.days }));
    if (!DC.hasTiming(m)) parts.push(L === 'en' ? 'no time chosen' : '?');
    return (m.name || '(?)') + ' — ' + parts.join(' · ');
  };

  function medSentence(m, i, L) {
    const extra = [];
    if (m.food) extra.push(t(L, 'food.' + m.food));
    if (i === 3 && m.bedtime) extra.push(t(L, 'bedtime'));
    const s = stopMark(L);
    return m.name + (L === 'en' ? ': ' : s + ' ') + doseSpeech(m, i, L) + (extra.length ? ', ' + extra.join(', ') : '') + s;
  }

  DC.speechLines = (chart, L, onlySlot) => {
    const out = [];
    const s = stopMark(L);
    if (!onlySlot) out.push(t(L, 'hello', { w: chart.who || '' }));
    DC.SLOTS.forEach((slot, i) => {
      if (onlySlot && onlySlot !== slot.k) return;
      const meds = DC.dailyMeds(chart, i);
      if (!meds.length) return;
      out.push(t(L, 'slotTitles')[i] + s);
      meds.forEach((m) => out.push(medSentence(m, i, L)));
    });
    if (!onlySlot) {
      chart.meds.filter((m) => m.weekly && !m.sos).forEach((m) => {
        const d = m.weekDay ? t(L, 'weekdays.' + m.weekDay) : '';
        out.push(t(L, 'weekly') + (d ? ', ' + d : '') + ': ' + medSentence(m, Math.max(0, m.dose.findIndex((x) => x > 0)), L));
      });
      chart.meds.filter((m) => m.sos).forEach((m) => {
        out.push(t(L, 'sos') + ': ' + m.name + ', ' + doseSpeech(m, 'each', L) + (m.sosNote ? ', ' + (L === 'en' ? 'for ' : '') + sosNoteIn(m, L) + (L === 'hi' ? ' होने पर' : '') : '') + s);
      });
      out.push(t(L, 'close'));
    }
    return out;
  };

  // Voices: always prefer an Indian voice, and the most natural-sounding one available.
  DC.TTS.voiceFor = function (L) {
    const norm = (v) => String(v.lang || '').toLowerCase().replace('_', '-');
    // Privacy first: voices built into the device beat online ones (online voices send the text to the browser maker).
    const quality = (v) => (v.localService ? 2 : 0) + (/natural|neural|enhanced|premium/i.test(v.name) ? 1 : 0);
    const best = (list) => list.slice().sort((a, b) => quality(b) - quality(a))[0] || null;
    const tag = ((DC.LANGS[L] || DC.LANGS.en).tts || 'en-IN').toLowerCase();
    const exact = this.voices.filter((v) => norm(v) === tag);
    if (exact.length) return best(exact);
    if (L === 'en') {
      // No Indian-English voice: a Hindi voice reads English with a natural Indian accent.
      const hindi = this.voices.filter((v) => norm(v) === 'hi-in');
      if (hindi.length) return best(hindi);
      return best(this.voices.filter((v) => norm(v).indexOf('en') === 0));
    }
    return best(this.voices.filter((v) => norm(v).indexOf(tag.split('-')[0]) === 0));
  };
})(window.DC);
