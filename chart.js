/* DawaiCard step 3 and the parent's view: the picture chart, "what to take now",
   voice buttons, WhatsApp sharing and the printable fridge chart. */
(function (DC) {
  'use strict';
  const esc = DC.esc;

  // Which time of day is "now" (or the next one that has medicines)
  DC.currentSlot = (chart) => {
    const h = new Date().getHours();
    const cur = h >= 4 && h < 11 ? 0 : h >= 11 && h < 15 ? 1 : h >= 15 && h < 19 ? 2 : 3;
    for (let k = 0; k < 4; k++) {
      const i = (cur + k) % 4;
      if (DC.dailyMeds(chart, i).length) return { i, next: k > 0 };
    }
    return null;
  };

  // "Taken" ticks are kept on the parent's phone only, per day and time of day.
  const today = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  const takenKey = (key, slot) => 'taken.' + DC.hash(String(key)) + '.' + today() + '.' + slot;
  DC.isTaken = (key, slot) => DC.store.get(takenKey(key, slot), null);
  DC.setTaken = (key, slot, on) => {
    if (on) DC.store.set(takenKey(key, slot), new Date().toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }));
    else DC.store.del(takenKey(key, slot));
  };

  const dayStart = (t) => { const d = new Date(t); d.setHours(0, 0, 0, 0); return d.getTime(); };
  // "day 2 of 5" for fixed courses, counted from the day the chart was first made
  function courseBadge(m, chart, hi) {
    if (m.ongoing) return hi ? 'लगातार' : 'ongoing';
    if (!m.days) return '';
    const day = Math.round((dayStart(Date.now()) - dayStart(chart.created || chart.updated || Date.now())) / 86400000) + 1;
    if (day > m.days) return hi ? 'कोर्स पूरा' : 'course finished';
    if (day < 1) return m.days + (hi ? ' दिन' : ' days');
    return hi ? 'दिन ' + day + '/' + m.days : 'day ' + day + ' of ' + m.days;
  }

  function pillRow(m, i, L, isSos, chart) {
    const hi = L === 'hi';
    const f = DC.FORMS[m.form] || DC.FORMS.other;
    const col = DC.COLORS.find((c) => c.k === m.color);
    const n = m.dose[i] || 1;
    let big;
    let unit = '';
    if (m.unitDose) { big = String(m.dose[i]); unit = hi ? 'यूनिट' : 'units'; }
    else if (m.form === 'apply') big = '✋';
    else if (m.amount) big = m.amount;
    else { big = DC.fmtNum(n); unit = hi ? f.hi : (n <= 1 ? f.one : f.many); }
    const badges = [];
    if (m.food) badges.push('<span class="badge food">🍽️ ' + esc(DC.FOOD[m.food][hi ? 'hi' : 'en']) + '</span>');
    if (m.bedtime && i === 3) badges.push('<span class="badge bed">🛏️ ' + (hi ? 'सोने से पहले' : 'at bedtime') + '</span>');
    if (isSos && m.sosNote) badges.push('<span class="badge">' + esc(hi ? DC.sosNoteHi(m.sosNote) + ' होने पर' : 'for ' + m.sosNote) + '</span>');
    const course = courseBadge(m, chart || {}, hi);
    if (course) badges.push('<span class="badge days">' + esc(course) + '</span>');
    const sub = [unit, col ? DC.colorWord(m, L) : ''].filter(Boolean).join(' · ');
    return '<div class="pill-row">' +
      '<span class="count' + (big.length > 3 ? ' long' : '') + '">' + esc(big) + '</span>' +
      (col ? '<span class="pill' + (m.form === 'cap' ? ' cap' : '') + '" style="background:' + col.css + '" aria-hidden="true"></span>' : '') +
      '<div><div class="pill-name">' + esc(m.name) + '</div>' + (sub ? '<div class="pill-sub">' + esc(sub) + '</div>' : '') +
      '<div>' + badges.join('') + '</div></div></div>';
  }

  function slotHTML(chart, i, L, o) {
    const hi = L === 'hi';
    const s = DC.SLOTS[i];
    const prefix = o.now ? (o.next ? (hi ? 'अगली: ' : 'Next: ') : (hi ? 'अभी: ' : 'Now: ')) : '';
    const taken = o.taken ? DC.isTaken(o.key, s.k) : null;
    return '<section class="slot' + (o.now ? ' now' : '') + '">' +
      '<div class="slot-h"><span class="ico" aria-hidden="true">' + s.icon + '</span><div>' + esc(prefix) + (hi ? s.hi + ' की दवाई' : s.en) +
      '<div class="en">' + (hi ? s.en : s.hi) + '</div></div></div>' +
      DC.dailyMeds(chart, i).map((m) => pillRow(m, i, L, false, chart)).join('') +
      '<div class="row no-print">' +
      '<button type="button" class="btn btn-secondary" data-act="listen-slot" data-slot="' + s.k + '">▶ ' + (hi ? 'सुनिए' : 'Listen') + '</button>' +
      (o.taken ? '<button type="button" class="btn btn-secondary taken" data-act="taken" data-slot="' + s.k + '" aria-pressed="' + !!taken + '">' +
        (taken ? '✓ ' + (hi ? 'ले ली' : 'Taken') + ' · ' + esc(taken) : (hi ? 'दवाई ले ली? यहाँ दबाइए' : 'Took them? Tap here')) + '</button>' : '') +
      '</div></section>';
  }

  DC.chartHTML = (chart, o) => {
    const L = o.lang || chart.lang;
    const hi = L === 'hi';
    const parent = o.mode === 'parent';
    const now = parent ? DC.currentSlot(chart) : null;
    let h = '<div class="print-only print-head">DawaiCard · ' + esc(DC.fmtDate(chart.updated)) + '</div>';
    h += '<div class="chart-title" lang="' + L + '">' + esc(hi ? (chart.who || 'आप') + ' की दवाई' : (chart.who ? chart.who + "'s" : 'Your') + ' medicines') + '</div>';
    h += '<div class="muted">' + (hi ? 'अपडेट' : 'Updated') + ': ' + esc(DC.fmtDate(chart.updated)) + '</div>';
    if (now) h += slotHTML(chart, now.i, L, { now: true, next: now.next, taken: true, key: o.key });
    h += '<button type="button" class="btn btn-primary listen btn-block no-print" data-act="listen-all">▶ ' + (hi ? 'पूरा दिन सुनिए' : 'Listen to the whole day') + '</button>';
    DC.SLOTS.forEach((s, i) => {
      if (now && now.i === i) return;
      if (DC.dailyMeds(chart, i).length) h += slotHTML(chart, i, L, { taken: parent, key: o.key });
    });
    const weekly = chart.meds.filter((m) => m.weekly && !m.sos);
    if (weekly.length) {
      h += '<section class="slot"><div class="slot-h"><span class="ico" aria-hidden="true">📅</span><div>' + (hi ? 'हफ़्ते में एक बार' : 'Once a week') + '<div class="en">' + (hi ? 'Once a week' : 'हफ़्ते में एक बार') + '</div></div></div>' +
        weekly.map((m) => {
          const i = Math.max(0, m.dose.findIndex((x) => x > 0));
          const d = m.weekDay && DC.DAYS[m.weekDay];
          return (d ? '<div class="badge days">' + esc(hi ? d.hi : d.en) + '</div>' : '') + pillRow(m, i, L, false, chart);
        }).join('') + '</section>';
    }
    const sos = chart.meds.filter((m) => m.sos);
    if (sos.length) {
      h += '<section class="slot sos"><div class="slot-h"><span class="ico" aria-hidden="true">🆘</span><div>' + (hi ? 'ज़रूरत पड़ने पर ही' : 'Only when needed') + '<div class="en">' + (hi ? 'Only when needed' : 'ज़रूरत पड़ने पर ही') + '</div></div></div>' +
        sos.map((m) => pillRow(m, Math.max(0, m.dose.findIndex((x) => x > 0)), L, true, chart)).join('') + '</section>';
    }
    h += '<p class="muted" lang="' + L + '">' + (hi ? 'यह चार्ट डॉक्टर की पर्ची से बनाया गया है। कोई भी शक हो, तो डॉक्टर या केमिस्ट से पूछिए।'
      : "Made from the doctor's prescription. If anything is unclear, ask your doctor or pharmacist.") + '</p>';
    return h;
  };

  async function copyText(t) {
    try { await navigator.clipboard.writeText(t); DC.toast('Link copied'); } catch (e) { window.prompt('Copy this link:', t); }
  }

  DC.viewChart = function (id) {
    const chart = DC.getCharts().find((c) => c.id === id);
    if (!chart) {
      DC.render('<h1>Chart not found</h1><p>It may have been made on another phone or deleted. <a href="#/new">Make a new chart</a></p>');
      return;
    }
    document.title = 'Chart for ' + (chart.who || 'your parent') + ' · DawaiCard';
    const link = DC.shareLink(chart, 'whatsapp');
    DC.render(`
      <div class="no-print">${DC.steps(3)}</div>
      <h1 class="no-print">Chart ready for ${esc(chart.who || 'your parent')} ✅</h1>
      <p class="lead no-print">Send it on WhatsApp. When they open the link they see what to take now, and can tap ▶ to hear it.</p>
      <div class="share-grid no-print">
        <a class="btn btn-wa btn-block" id="wa-share" href="${esc(DC.waLink(chart, link))}" target="_blank" rel="noopener">Send on WhatsApp</a>
        <button type="button" class="btn btn-secondary btn-block" data-act="listen-all">▶ Listen first</button>
        <button type="button" class="btn btn-secondary btn-block" id="print-chart">🖨️ Print fridge chart</button>
        <button type="button" class="btn btn-secondary btn-block" id="copy-link">🔗 Copy link</button>
      </div>
      <div class="row no-print">
        <button type="button" class="btn btn-ghost" id="edit-chart">✏️ Edit medicines</button>
        <a class="btn btn-ghost" href="${esc(link)}" target="_blank" rel="noopener">See it as your parent will</a>
        <button type="button" class="btn btn-ghost" id="delete-chart">Delete</button>
      </div>
      <div class="note no-print">Doctor changed something? Tap <b>Edit medicines</b> and send the new link. Every chart shows its "Updated" date, so the family can tell which one is current.</div>
      <div id="chart">${DC.chartHTML(chart, { mode: 'caregiver' })}</div>
      <div class="card no-print"><b>Did this help?</b> <a href="#/feedback">Give 1-minute feedback</a></div>
    `);
    DC.CURRENT = { chart, lang: chart.lang, key: 'caregiver.' + chart.id };
    document.getElementById('wa-share').addEventListener('click', () => DC.track('share_whatsapp'));
    document.getElementById('print-chart').addEventListener('click', () => { DC.track('printed'); window.print(); });
    document.getElementById('copy-link').addEventListener('click', () => { DC.track('link_copied'); copyText(DC.shareLink(chart, 'link')); });
    document.getElementById('edit-chart').addEventListener('click', () => {
      DC.store.set('draft', { who: chart.who, lang: chart.lang, text: chart.text || '', editingId: chart.id, skipped: [],
        meds: chart.meds.map((m) => Object.assign(DC.newMed(), m, { confirmed: true, flags: [] })) });
      location.hash = '#/confirm';
    });
    document.getElementById('delete-chart').addEventListener('click', () => {
      if (!window.confirm('Delete this chart from this phone? Links you already sent will keep working.')) return;
      DC.saveCharts(DC.getCharts().filter((c) => c.id !== chart.id));
      location.hash = '#/';
    });
  };

  DC.sampleChart = () => {
    const meds = DC.parsePrescription(DC.SAMPLE_TEXT).meds;
    const colors = ['white', 'yellow', 'pink', 'orange', 'white'];
    meds.forEach((m, i) => { m.confirmed = true; m.flags = []; m.color = colors[i] || ''; });
    return { who: 'माँ', lang: 'hi', updated: Date.now(), meds };
  };

  DC.viewShared = function (data, isSample) {
    let chart;
    try {
      chart = isSample ? DC.sampleChart() : DC.decodeChart(data);
      if (!chart.meds.length) throw new Error('empty');
    } catch (e) {
      DC.render('<h1 lang="hi">यह लिंक खुल नहीं रहा</h1><p>This link seems broken or incomplete. Please ask your family to send it again.</p><p><a href="#/">Go to DawaiCard</a></p>');
      return;
    }
    const key = isSample ? 'sample' : data;
    let L = chart.lang;
    const draw = () => {
      document.title = (L === 'hi' ? (chart.who || 'आप') + ' की दवाई' : 'Medicines') + ' · DawaiCard';
      DC.render(
        (isSample ? '<div class="note no-print">This is a sample chart for "माँ". <a href="#/new">Make one for your parent →</a></div>' : '') +
        '<div class="seg no-print lang-toggle" id="view-lang">' + [chart.lang === 'en' ? 'hi' : chart.lang, 'en'].map((k) => '<button type="button" data-lang="' + k + '" aria-pressed="' + (L === k) + '" lang="' + k + '">' + DC.esc(DC.LANGS && DC.LANGS[k] ? DC.LANGS[k].name : k) + '</button>').join('') + '</div>' +
        DC.chartHTML(chart, { mode: 'parent', lang: L, key }) +
        '<p class="muted no-print">Made with DawaiCard. <a href="#/">Make a chart for your parents</a></p>');
      document.getElementById('view-lang').addEventListener('click', (e) => {
        const b = e.target.closest('[data-lang]');
        if (!b || b.dataset.lang === L) return;
        DC.TTS.stop();
        L = b.dataset.lang;
        DC.CURRENT.lang = L;
        draw();
      });
    };
    DC.CURRENT = { chart, lang: L, key, redraw: () => draw() };
    DC.track(isSample ? 'sample_open' : 'parent_open');
    draw();
  };

  DC.viewHow = function () {
    document.title = 'How DawaiCard works';
    DC.render(`
      <h1>How DawaiCard works</h1>
      <div class="card stack">
        <p><b>1. It reads prescription shorthand with fixed rules, not AI.</b> "1-0-1" always means one in the morning and one at night. "HS" always means bedtime. Because the rules are fixed, the same line always gives the same answer, and every rule is listed below.</p>
        <p><b>2. You confirm every medicine.</b> The chart cannot be created until each line is ticked as matching the paper. If a line is unclear (no name, no timing, "OD" on eye drops, an injection), DawaiCard says so in plain words instead of guessing.</p>
        <p><b>3. The chart lives in the link.</b> When you share, the medicine list is packed into the part of the link after "#". Browsers do not send that part to any server, so we never receive your parent's medicines. The flip side: anyone you forward the link to can read it.</p>
        <p><b>4. The voice is your phone's own.</b> DawaiCard uses the text-to-speech built into Android, iPhone and Chrome. No recording or text is sent to us. If Hindi does not play, install the Hindi voice in your phone's text-to-speech settings.</p>
      </div>
      <h2>What it understands</h2>
      ${DC.shorthandTable()}
      <h2>What it will not do</h2>
      <ul>
        <li>It will not suggest a medicine, change a dose, or say whether two medicines are safe together. Ask your doctor or pharmacist.</li>
        <li>It does not read photos of prescriptions yet. You type the lines, which is also how you check them.</li>
        <li>It does not send alarms yet. The WhatsApp link and the fridge chart are the reminder.</li>
      </ul>
      <p><a class="btn btn-primary" href="#/new">Make a chart</a></p>
    `);
  };

  DC.viewSafety = function () {
    document.title = 'Safety · DawaiCard';
    DC.render(`
      <h1>🛡️ Our safety promise</h1>
      <p class="lead">A medicine chart is only useful if a family can trust it. These are the rules DawaiCard is built on.</p>
      <div class="card stack">
        <p><b>1. We only re-format what the doctor wrote.</b> DawaiCard never suggests a medicine, a dose, or whether two medicines are safe together.</p>
        <p><b>2. You check every line first.</b> A chart cannot be created until you tap "Matches the prescription" on every medicine.</p>
        <p><b>3. When something is unclear, we say so.</b> For example: <i>"The prescription says once a day but not when. I've put it in the morning. Change it if the doctor said a different time."</i></p>
        <p><b>4. Numbers are never guessed.</b> "Amaryl 2 OD" means the 2 mg tablet, not two tablets, so a bare number always stays part of the name.</p>
        <p><b>5. Old charts are easy to spot.</b> Every chart shows the date it was last updated.</p>
      </div>
      <div class="note">See a decoding mistake? <a href="#/feedback">Tell us</a> and we will fix the rule for everyone.</div>
    `);
  };

  DC.viewPrivacy = function () {
    document.title = 'Privacy · DawaiCard';
    DC.render(`
      <h1>Privacy</h1>
      <p class="lead">Short version: your parent's medicine list never reaches our servers.</p>
      <div class="card stack">
        <p><b>On your phone:</b> the charts you make are saved in this browser so you can edit them later.</p>
        <p><b>Inside the link:</b> when you share a chart, the list travels in the part of the link after "#". Browsers never send that part to any server. Anyone you forward the link to can read it, so share it with family only.</p>
        <p><b>Voice:</b> spoken by your phone's own text-to-speech. Nothing is recorded or uploaded.</p>
        <p><b>Anonymous counts:</b> to know if DawaiCard helps, we count events such as "a chart was made" or "a parent opened a chart", with the channel the link came from. Never medicine names, never personal details.</p>
        <p><b>Forms:</b> interview and feedback answers are stored only if you choose to send them. Your name is optional.</p>
        <p><b>No</b> ads, no login, no selling of data.</p>
      </div>
    `);
  };

  DC.viewHelp = function () {
    document.title = 'Help · DawaiCard';
    const wa = String(DC.CONFIG.feedbackWhatsApp || '').replace(/\D/g, '');
    DC.render(`
      <h1>Help</h1>
      <section class="card faq">${DC.FAQ.map((q) => '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>').join('')}</section>
      <section class="card">
        <h2>Still stuck? Talk to a real person.</h2>
        <p class="muted">We usually reply the same day.</p>
        <div class="row">${wa ? '<a class="btn btn-wa" href="https://wa.me/' + wa + '?text=' + encodeURIComponent('Hi, I need help with DawaiCard.') + '" target="_blank" rel="noopener">Message us on WhatsApp</a>' : ''}<a class="btn btn-secondary" href="#/feedback">Send feedback</a></div>
      </section>
    `);
  };
})(window.DC);
