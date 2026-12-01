/* Parent chart in any of the 9 languages: day arc, "now" card, blister-pack rows, listen and taken buttons.
   Replaces DC.chartHTML from chart.js (both caregiver and parent views call it). */
(function (DC) {
  'use strict';
  const esc = DC.esc;
  const t = DC.t;
  const dayStart = (x) => { const d = new Date(x); d.setHours(0, 0, 0, 0); return d.getTime(); };

  function course(m, chart, L) {
    if (m.ongoing) return t(L, 'ongoing');
    if (!m.days) return '';
    const day = Math.round((dayStart(Date.now()) - dayStart(chart.created || chart.updated || Date.now())) / 86400000) + 1;
    if (day > m.days) return t(L, 'done');
    if (day < 1) return t(L, 'days', { n: m.days });
    return t(L, 'day', { d: day, n: m.days });
  }

  // The day as an arc from sunrise to night, with the current time marked.
  function arcHTML(chart, L, nowI) {
    const pt = (u) => {
      const a = (1 - u) * (1 - u); const b = 2 * (1 - u) * u; const c = u * u;
      return [a * 22 + b * 200 + c * 378, a * 96 + b * -20 + c * 96];
    };
    const d = new Date();
    const hrs = d.getHours() + d.getMinutes() / 60;
    const cur = pt(Math.min(1, Math.max(0, (hrs - 5) / 18)));
    const marks = [8, 13, 17.5, 21].map((hr, i) => {
      const p = pt((hr - 5) / 18);
      const has = DC.dailyMeds(chart, i).length > 0;
      return '<g class="arc-m' + (has ? ' has' : '') + (i === nowI ? ' cur' : '') + '">' +
        '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (i === nowI ? 17 : 13) + '"/>' +
        '<text x="' + p[0].toFixed(1) + '" y="' + (p[1] + 5).toFixed(1) + '" text-anchor="middle" font-size="15">' + DC.SLOTS[i].icon + '</text>' +
        '<text class="arc-l" x="' + p[0].toFixed(1) + '" y="' + (p[1] + 36).toFixed(1) + '" text-anchor="middle">' + esc(t(L, 'slots')[i]) + '</text></g>';
    }).join('');
    return '<svg class="day-arc no-print" viewBox="0 0 400 140" aria-hidden="true"><path class="arc-path" d="M22 96 Q200 -20 378 96"/>' + marks +
      '<circle class="arc-now" cx="' + cur[0].toFixed(1) + '" cy="' + cur[1].toFixed(1) + '" r="7"/></svg>';
  }

  function row(m, i, L, chart, isSos) {
    const col = DC.COLORS.find((c) => c.k === m.color);
    const n = isSos ? (m.each || 1) : m.dose[i];
    let big;
    if (m.unitDose) big = String(m.dose[i]);
    else if (m.form === 'apply') big = '✋';
    else if (m.amount) big = m.amount;
    else big = DC.fmtNum(n);
    const unit = m.unitDose ? (L === 'hi' ? 'यूनिट' : 'units') : (m.form === 'apply' || m.amount) ? '' : DC.unitWord(m, n, L);
    const badges = [];
    if (m.food) badges.push('<span class="badge food">🍽️ ' + esc(t(L, 'food.' + m.food)) + '</span>');
    if (m.bedtime && i === 3) badges.push('<span class="badge bed">🛏️ ' + esc(t(L, 'bedtime')) + '</span>');
    if (isSos && m.sosNote) badges.push('<span class="badge">' + esc(L === 'hi' ? DC.sosNoteHi(m.sosNote) : m.sosNote) + '</span>');
    const cb = course(m, chart, L);
    if (cb) badges.push('<span class="badge days">' + esc(cb) + '</span>');
    const en = L === 'en' ? '' : '<div class="en-line">' + esc([DC.doseLabel(m, isSos ? 'each' : i, 'en'), m.food ? t('en', 'food.' + m.food) : '', m.bedtime && i === 3 ? 'at bedtime' : ''].filter(Boolean).join(' · ')) + '</div>';
    return '<div class="pill-row blister-row">' +
      '<span class="blister"><span class="pill3d' + (m.form === 'cap' ? ' cap' : '') + '" style="--pc:' + (col ? col.css : '#e2e8f0') + '"></span><b class="bcount' + (big.length > 3 ? ' long' : '') + '">' + esc(big) + '</b></span>' +
      '<div class="prow-body"><div class="pill-name">' + esc(m.name) + '</div>' +
      ((unit || col) ? '<div class="pill-sub">' + esc([unit, col ? DC.colorWord(m, L) : ''].filter(Boolean).join(' · ')) + '</div>' : '') +
      '<div>' + badges.join('') + '</div>' + en + '</div></div>';
  }

  function slot(chart, i, L, o) {
    const s = DC.SLOTS[i];
    const taken = o.taken ? DC.isTaken(o.key, s.k) : null;
    const prefix = o.now ? (o.next ? t(L, 'next') : t(L, 'now')) + ': ' : '';
    const enPrefix = o.now ? (o.next ? 'Next: ' : 'Now: ') : '';
    return '<section class="slot' + (o.now ? ' now' : '') + (taken ? ' done' : '') + (DC.justTaken === s.k ? ' popping' : '') + '">' +
      '<div class="slot-h"><span class="ico" aria-hidden="true">' + s.icon + '</span><div>' + esc(prefix + t(L, 'slotTitles')[i]) +
      (L === 'en' ? '' : '<div class="en">' + esc(enPrefix + s.en) + '</div>') + '</div>' + (taken ? '<span class="stamp" aria-hidden="true">✓</span>' : '') + '</div>' +
      DC.dailyMeds(chart, i).map((m) => row(m, i, L, chart, false)).join('') +
      '<div class="row no-print"><button type="button" class="btn btn-secondary" data-act="listen-slot" data-slot="' + s.k + '">▶ ' + esc(t(L, 'listen')) + '</button>' +
      (o.taken ? '<button type="button" class="btn btn-secondary taken" data-act="taken" data-slot="' + s.k + '" aria-pressed="' + !!taken + '">' +
        (taken ? '✓ ' + esc(t(L, 'taken')) + ' · ' + esc(taken) : esc(t(L, 'tookQ'))) + '</button>' : '') +
      '</div></section>';
  }

  function section(icon, L, key, enText, inner, cls) {
    return '<section class="slot ' + (cls || '') + '"><div class="slot-h"><span class="ico" aria-hidden="true">' + icon + '</span><div>' + esc(t(L, key)) +
      (L === 'en' ? '' : '<div class="en">' + esc(enText) + '</div>') + '</div></div>' + inner + '</section>';
  }

  DC.chartHTML = (chart, o) => {
    const L = DC.langOk(o.lang) ? o.lang : (DC.langOk(chart.lang) ? chart.lang : 'hi');
    const parent = o.mode === 'parent';
    const now = parent ? DC.currentSlot(chart) : null;
    const title = chart.who ? t(L, 'title', { w: chart.who }) : t(L, 'titleYou');
    let h = '<div class="print-only print-head">DawaiCard · ' + esc(DC.fmtDate(chart.updated)) + '</div>';
    h += '<div class="chart-title" lang="' + L + '">' + esc(title) + '</div>';
    h += '<div class="muted">' + esc(t(L, 'updated')) + ': ' + esc(DC.fmtDate(chart.updated)) + (L === 'en' ? '' : ' · ' + esc(DC.LANGS[L].en)) + '</div>';
    h += arcHTML(chart, L, now ? now.i : -1);
    if (now) h += slot(chart, now.i, L, { now: true, next: now.next, taken: true, key: o.key });
    h += '<button type="button" class="btn btn-primary listen btn-block no-print" data-act="listen-all">▶ ' + esc(t(L, 'listenAll')) + '</button>';
    DC.SLOTS.forEach((s, i) => {
      if (now && now.i === i) return;
      if (DC.dailyMeds(chart, i).length) h += slot(chart, i, L, { taken: parent, key: o.key });
    });
    const weekly = chart.meds.filter((m) => m.weekly && !m.sos);
    if (weekly.length) {
      h += section('📅', L, 'weekly', 'Once a week', weekly.map((m) => {
        const i = Math.max(0, m.dose.findIndex((x) => x > 0));
        return (m.weekDay ? '<div class="badge days">' + esc(t(L, 'weekdays.' + m.weekDay)) + '</div>' : '') + row(m, i, L, chart, false);
      }).join(''));
    }
    const sos = chart.meds.filter((m) => m.sos);
    if (sos.length) h += section('🆘', L, 'sos', 'Only when needed', sos.map((m) => row(m, 0, L, chart, true)).join(''), 'sos');
    h += '<p class="muted chart-foot" lang="' + L + '">' + esc(t(L, 'footer')) + '</p>';
    if (L !== 'en') h += '<p class="muted small">' + esc(t('en', 'footer')) + '</p>';
    return h;
  };
})(window.DC);
