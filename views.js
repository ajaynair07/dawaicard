/* DawaiCard screens: home, step 1 (type the prescription), step 2 (check each medicine). */
(function (DC) {
  'use strict';
  const esc = DC.esc;

  DC.render = (h) => { document.getElementById('app').innerHTML = h; };
  DC.steps = (n) => '<div class="steps" aria-hidden="true">' + [1, 2, 3].map((k) => '<span class="' + (k <= n ? 'on' : '') + '"></span>').join('') +
    '</div><div class="muted">Step ' + n + ' of 3</div>';

  DC.shorthandTable = () => {
    const rows = [
      ['1-0-1', '1 in the morning, 1 at night'], ['1-1-1', 'morning, afternoon, night'], ['1-1-1-1', 'morning, afternoon, evening, night'],
      ['½-0-½', 'half a tablet morning and night'], ['OD', 'once a day (you choose the time)'], ['BD / BID', 'twice a day: morning and night'],
      ['TDS / TID', 'three times: morning, afternoon, night'], ['QID / QDS', 'four times a day'], ['HS', 'at bedtime'],
      ['SOS / PRN', 'only when needed'], ['AC / before food', 'before food'], ['PC / after food', 'after food'],
      ['x 5 days, 2 weeks, 1 month', 'how long'], ['continue', 'ongoing'], ['once a week on Sunday', 'weekly medicine']
    ];
    return '<table class="resp"><tr><th>You type</th><th>DawaiCard reads</th></tr>' +
      rows.map((r) => '<tr><td><code>' + esc(r[0]) + '</code></td><td>' + esc(r[1]) + '</td></tr>').join('') + '</table>';
  };

  const COMPARE = [
    ['Who has to use it', 'You, in a chat', 'Your parent, on English screens', 'You, once. Your parent just taps a WhatsApp link'],
    ["A parent who can't read English", 'Only if they use ChatGPT themselves', 'Hard', 'Pictures, pill colours and a Hindi voice'],
    ['Doses', 'Can misread shorthand and still sound sure', 'You type everything by hand', 'Fixed rules, and you confirm every line'],
    ['What to take right now', 'No', 'Yes, with alarms', 'Yes, it opens on the current time of day'],
    ["Your parent's medicine list", 'Saved in your chat history', 'Saved in an account', 'Not stored on any server']
  ];
  const FAQ = [
    ['Does my parent need to install anything?', "No. They tap the link you send on WhatsApp. It opens in the phone's browser and can read the chart out in their language."],
    ['Can it read a photo of the prescription?', "Yes. On the first screen tap \"Take a photo\" or \"Choose a photo\". It works best with printed or neat prescriptions. The photo is read on your phone and never uploaded, and you check every line before the chart is made."],
    ['Is it safe to rely on?', 'DawaiCard only re-formats what the doctor wrote, using fixed rules, and you confirm every line before the chart is made. It never suggests a medicine or a dose. When a line is unclear, it says so instead of guessing.'],
    ['Where is the medicine list stored?', 'On your phone, and inside the link you send. It is not uploaded to our server. Anyone you forward the link to can read it, so share it only with family.'],
    ['The voice is not speaking Hindi.', 'Open the link in Chrome on Android or Safari on iPhone. On Android, go to Settings → Text-to-speech → Google and install the Hindi voice.'],
    ['Which languages work?', 'Hindi, Marathi, Bengali, Tamil, Telugu, Gujarati, Kannada, Malayalam and English. Every chart also shows English beside each line so you can check it.'],
    ['Does it cost anything?', 'No. It is free during the pilot.']
  ];

  // The looping home-page animation: a typed line, the decoded pieces, then the chart.
  function runDemo() {
    const box = document.getElementById('demo');
    const typeEl = document.getElementById('demo-type');
    if (!box || !typeEl) return;
    const line = 'Tab Telma 40  1-0-1  PC  x 30 days';
    const stage = (n) => { box.classList.remove('st1', 'st2', 'st3', 'st4'); for (let k = 1; k <= n; k++) box.classList.add('st' + k); };
    if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) { typeEl.textContent = line; stage(4); return; }
    const timers = DC.demoTimers = [];
    const later = (fn, ms) => timers.push(setTimeout(fn, ms));
    let paused = false;
    const cycle = () => {
      if (!document.body.contains(box)) return;
      stage(0);
      let i = 0;
      const typeNext = () => {
        if (paused) { later(typeNext, 300); return; }
        if (i <= line.length) { typeEl.textContent = line.slice(0, i++); later(typeNext, 55); return; }
        later(() => stage(1), 300); later(() => stage(2), 900); later(() => stage(3), 1500); later(() => stage(4), 2300);
        later(cycle, 8000);
      };
      typeNext();
    };
    document.getElementById('demo-toggle').addEventListener('click', (e) => {
      paused = !paused;
      e.target.textContent = paused ? 'Play' : 'Pause';
      box.classList.toggle('paused', paused);
    });
    cycle();
  }
  DC.runDemo = runDemo;

  DC.viewHome = function () {
    document.title = 'DawaiCard · medicine chart and Hindi voice note for your parents';
    DC.track('home_view');
    const charts = DC.getCharts();
    const cfg = DC.CONFIG;
    const vid = String(cfg.demoVideoId || '').replace(/[^\w-]/g, '').slice(0, 20);
    const wa = String(cfg.feedbackWhatsApp || '').replace(/\D/g, '');
    DC.render(`
      <section class="hero rise">
        <span class="tag">For families looking after a parent's medicines</span>
        <h1>Turn the doctor's prescription into a picture chart and a Hindi voice note for your parent.</h1>
        <p class="lead" lang="hi">पर्ची की दवाई, तस्वीर और आवाज़ में। माँ-पापा को कोई नया ऐप सीखने की ज़रूरत नहीं।</p>
        <div class="row"><a class="btn btn-primary pulse" href="#/new">Make a chart · 2 min</a><a class="btn btn-secondary" href="#/sample">See a sample</a></div>
        <p class="muted">Free. No login. No app for your parent. Their medicine list is not stored on our servers.</p>
      </section>
      ${vid ? '<section class="card rise" style="--d:1"><h2>Watch the 60-second demo</h2><div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + vid + '?rel=0" title="DawaiCard demo video" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div></section>' : ''}
      <section class="card demo rise" id="demo" style="--d:1" aria-label="Animated example: one prescription line becomes a chart">
        <div class="demo-head"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="muted">Watch one line become a chart</span><button type="button" class="btn btn-ghost" id="demo-toggle">Pause</button></div>
        <div class="demo-rx"><span id="demo-type"></span><span class="caret" aria-hidden="true"></span></div>
        <div class="demo-chips"><span class="dchip" data-k="1">1-0-1 → ☀️ 1 · 🌙 1</span><span class="dchip" data-k="2">PC → after food</span><span class="dchip" data-k="3">x 30 days → day 1 of 30</span></div>
        <div class="demo-chart">
          <div class="dslot"><span>☀️</span><b lang="hi">सुबह</b> · Telma 40 · 1 गोली · खाने के बाद</div>
          <div class="dslot"><span>🌙</span><b lang="hi">रात</b> · Telma 40 · 1 गोली · खाने के बाद</div>
          <div class="dvoice"><span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span lang="hi">"सुबह की दवाई। Telma 40। एक गोली, खाने के बाद।"</span></div>
        </div>
      </section>
      <section class="how">
        <div class="card rise" style="--d:2"><b>1 · Type it as written</b>"Telma 40 1-0-1 PC", "Atorva 10 HS". DawaiCard reads 1-0-1, OD, BD, TDS, HS, SOS and AC/PC.</div>
        <div class="card rise" style="--d:3"><b>2 · You check every line</b>Nothing goes on the chart until you tick it against the paper. DawaiCard never guesses a dose for you.</div>
        <div class="card rise" style="--d:4"><b>3 · Send it on WhatsApp</b>Your parent taps the link, sees what to take now, and hears it in Hindi. Nothing to install.</div>
      </section>
      <section class="card rise" style="--d:5">
        <h2>Why not just ChatGPT or a reminder app?</h2>
        <div class="scroll-x"><table class="compare"><thead><tr><th></th><th>ChatGPT</th><th>Reminder apps</th><th>DawaiCard</th></tr></thead><tbody>
          ${COMPARE.map((r) => '<tr><th scope="row">' + esc(r[0]) + '</th><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td><td>' + esc(r[3]) + '</td></tr>').join('')}
        </tbody></table></div>
      </section>
      ${cfg.founderNote ? '<section class="card founder rise"><p class="lead">"' + esc(cfg.founderNote) + '"</p><div class="muted">' + esc(cfg.founderName || '') + ', builder of DawaiCard</div></section>' : ''}
      ${charts.length ? '<section class="card saved"><h2>Your charts</h2>' + charts.map((c) =>
        '<a href="#/chart/' + esc(c.id) + '"><span><b>' + esc(c.who || 'Chart') + '</b> · ' + c.meds.length + ' medicines</span><span class="muted">' + esc(DC.fmtDate(c.updated)) + '</span></a>').join('') + '</section>' : ''}
      <section class="card faq">
        <h2>Common questions</h2>
        ${FAQ.map((q) => '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>').join('')}
      </section>
      <section class="card">
        <h2>Help us get this right</h2>
        <p class="muted">Do you look after a parent's medicines? Tell us how you manage it today. It takes 5 minutes.</p>
        <div class="row"><a class="btn btn-secondary" href="#/interview">Caregiver interview</a><a class="btn btn-ghost" href="#/feedback">Tried it? Give feedback</a>
          ${wa ? '<a class="btn btn-ghost" href="https://wa.me/' + wa + '?text=' + encodeURIComponent('Hi, I have a question about DawaiCard.') + '" target="_blank" rel="noopener">Message us on WhatsApp</a>' : ''}</div>
      </section>
      <section class="card promise rise">
        <h2>🛡️ Our safety promise</h2>
        <p>DawaiCard only re-formats what the doctor wrote. You check every line before a chart exists, and when a line is unclear we say so instead of guessing. We never suggest a medicine or a dose.</p>
        <a href="#/safety">Read the full promise →</a>
      </section>
    `);
    runDemo();
  };
  DC.FAQ = FAQ;

  DC.viewNew = function () {
    document.title = 'Make a chart · DawaiCard';
    const d = DC.store.get('draft', null) || {};
    let lang = DC.langOk(d.lang) ? d.lang : 'hi';
    DC.render(`
      ${DC.steps(1)}
      <h1>Who is this chart for?</h1>
      <div class="chips" id="who-chips">${DC.WHO.map((w) => '<button type="button" class="chip" lang="hi" data-who="' + esc(w) + '" aria-pressed="' + (d.who === w) + '">' + esc(w) + '</button>').join('')}</div>
      <label for="who">Or type a name</label>
      <input id="who" type="text" maxlength="40" autocomplete="off" placeholder="e.g. Maa, Papa, Nani" value="${esc(d.who || '')}">
      <label>Chart and voice language</label>
      <div class="lang-tiles" id="lang">${DC.LANG_ORDER.map((k) => '<button type="button" data-lang="' + k + '" aria-pressed="' + (lang === k) + '"><b lang="' + k + '">' + esc(DC.LANGS[k].name) + '</b><small>' + esc(DC.LANGS[k].en) + '</small></button>').join('')}</div>
      <p class="muted small">Every chart also shows English beside each line, so you can double-check the meaning.</p>
      <div class="card ocr-card">
        <div class="ocr-head"><span class="ocr-ico" aria-hidden="true">📷</span><div><b>Have the paper? Read it from a photo.</b><div class="muted small">Works best with printed or neat prescriptions. The photo is read on your phone and never uploaded.</div></div></div>
        <div class="row">
          <label class="btn btn-secondary file-btn">📷 Take a photo<input type="file" accept="image/*" capture="environment" id="ocr-cam" class="sr-only"></label>
          <label class="btn btn-secondary file-btn">🖼️ Choose a photo<input type="file" accept="image/*" id="ocr-file" class="sr-only"></label>
          <button type="button" class="btn btn-ghost" id="ocr-sample">Try a sample photo</button>
        </div>
        <div class="ocr-status" id="ocr-status" hidden>
          <img id="ocr-preview" alt="Your prescription photo" hidden>
          <div class="ocr-prog" aria-hidden="true"><i id="ocr-bar"></i></div>
          <div id="ocr-msg" role="status"></div>
        </div>
      </div>
      <label for="rx">Medicines, one per line: read from the photo above, or type them as written</label>
      <textarea id="rx" spellcheck="false" autocapitalize="off" autocomplete="off" placeholder="${esc(DC.SAMPLE_TEXT)}">${esc(d.text || '')}</textarea>
      <div class="row">
        <button type="button" class="btn btn-ghost" id="use-sample">Use a sample prescription</button>
        <button type="button" class="btn btn-ghost" id="clear-rx">Clear</button>
      </div>
      <details><summary>What can I type?</summary>${DC.shorthandTable()}</details>
      <p id="new-err" class="err" role="alert"></p>
      <div class="sticky-cta"><div class="inner"><button type="button" class="btn btn-primary btn-block" id="read-rx">Read the prescription →</button></div></div>
    `);
    const whoEl = document.getElementById('who');
    const rx = document.getElementById('rx');
    const syncChips = () => document.querySelectorAll('#who-chips .chip').forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.who === whoEl.value.trim())));
    const saveDraft = () => DC.store.set('draft', Object.assign({}, DC.store.get('draft', {}) || {}, { who: whoEl.value.trim(), lang, text: rx.value }));

    document.getElementById('who-chips').addEventListener('click', (e) => {
      const b = e.target.closest('[data-who]');
      if (!b) return;
      whoEl.value = b.dataset.who;
      syncChips();
      saveDraft();
    });
    whoEl.addEventListener('input', () => { syncChips(); saveDraft(); });
    document.getElementById('lang').addEventListener('click', (e) => {
      const b = e.target.closest('[data-lang]');
      if (!b) return;
      lang = b.dataset.lang;
      document.querySelectorAll('#lang button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      saveDraft();
    });
    rx.addEventListener('input', saveDraft);
    document.getElementById('use-sample').addEventListener('click', () => {
      rx.value = DC.SAMPLE_TEXT;
      if (!whoEl.value.trim()) whoEl.value = 'माँ';
      syncChips();
      saveDraft();
    });
    document.getElementById('clear-rx').addEventListener('click', () => { rx.value = ''; rx.focus(); saveDraft(); });

    // Photo of the prescription → lines in the box above (read on the phone with Tesseract.js)
    const ocrStatus = document.getElementById('ocr-status');
    const ocrMsg = document.getElementById('ocr-msg');
    const ocrBar = document.getElementById('ocr-bar');
    const ocrPreview = document.getElementById('ocr-preview');
    let ocrBusy = false;
    const runOcr = async (source, previewUrl) => {
      if (ocrBusy) return;
      ocrBusy = true;
      ocrStatus.hidden = false;
      ocrPreview.hidden = !previewUrl;
      if (previewUrl) ocrPreview.src = previewUrl;
      ocrBar.style.width = '4%';
      ocrMsg.textContent = 'Getting the photo reader ready. The first time takes about 10 seconds…';
      try {
        const text = await DC.ocrImage(source, (status, p) => {
          const reading = /recogniz/i.test(status);
          ocrBar.style.width = (reading ? 30 + Math.round(p * 70) : Math.max(4, Math.round(p * 30))) + '%';
          ocrMsg.textContent = reading ? 'Reading the prescription… ' + Math.round(p * 100) + '%' : 'Getting the photo reader ready…';
        });
        const parts = DC.splitOcrText(text);
        ocrBar.style.width = '100%';
        const otherHTML = parts.other.length
          ? '<div class="ocr-other"><b>Other text in the photo</b> <span class="muted small">(not added; tap + if a line is actually a medicine)</span><ul>' +
            parts.other.map((l, k) => '<li><span>' + esc(l) + '</span><button type="button" class="btn btn-ghost ocr-add" data-k="' + k + '">+ Add</button></li>').join('') + '</ul></div>'
          : '';
        const rawHTML = '<details><summary>Show everything the photo reader saw</summary><pre class="answers">' + esc(text.trim() || '(no text found)') + '</pre></details>';
        if (parts.meds.length) {
          rx.value = (rx.value.trim() ? rx.value.trim() + '\n' : '') + parts.meds.join('\n');
          saveDraft();
          rx.classList.remove('flash');
          void rx.offsetWidth;
          rx.classList.add('flash');
          DC.track('photo_read');
        }
        ocrMsg.innerHTML = (parts.meds.length
          ? '<p>✅ Read <b>' + parts.meds.length + '</b> medicine line(s) from the photo and added them to the box below:</p><ol class="ocr-lines">' + parts.meds.map((l) => '<li>' + esc(l) + '</li>').join('') + '</ol><p class="muted small">Compare them with the paper and fix anything the photo got wrong, then tap <b>Read the prescription</b>.</p>'
          : '<p>⚠️ I could not find lines that look like medicines. Try a sharper photo, flat on a table in good light, or add the lines yourself.</p>') + otherHTML + rawHTML;
        ocrMsg.querySelectorAll('.ocr-add').forEach((b) => b.addEventListener('click', () => {
          const line = parts.other[Number(b.dataset.k)];
          rx.value = (rx.value.trim() ? rx.value.trim() + '\n' : '') + line;
          saveDraft();
          b.closest('li').classList.add('added');
          b.textContent = '✓ Added';
          b.disabled = true;
        }));
      } catch (e) {
        ocrMsg.textContent = 'Could not read the photo: ' + (e && e.message ? e.message : 'unknown error') + ' You can still type the lines below.';
      } finally {
        ocrBusy = false;
      }
    };
    const onFile = async (input) => {
      const f = input.files && input.files[0];
      if (!f) return;
      try {
        const img = await DC.fileToImage(f);
        runOcr(DC.prepareForOcr(img), img.src);
      } catch (e) { ocrStatus.hidden = false; ocrMsg.textContent = 'Could not open the photo: ' + e.message; }
      input.value = '';
    };
    document.getElementById('ocr-cam').addEventListener('change', (e) => onFile(e.target));
    document.getElementById('ocr-file').addEventListener('change', (e) => onFile(e.target));
    document.getElementById('ocr-sample').addEventListener('click', () => {
      const c = DC.samplePrescriptionCanvas();
      if (!whoEl.value.trim()) { whoEl.value = 'माँ'; syncChips(); }
      runOcr(c, c.toDataURL('image/jpeg', 0.85));
    });
    document.getElementById('read-rx').addEventListener('click', () => {
      const parsed = DC.parsePrescription(rx.value);
      if (!parsed.meds.length) {
        document.getElementById('new-err').textContent = 'Type at least one medicine, one per line. Or tap "Use a sample prescription" to see how it works.';
        rx.focus();
        return;
      }
      const prev = DC.store.get('draft', {}) || {};
      DC.store.set('draft', { who: whoEl.value.trim(), lang, text: rx.value, meds: parsed.meds, skipped: parsed.skipped, editingId: prev.editingId || null });
      location.hash = '#/confirm';
    });
  };

  // ---------- step 2: check each medicine ----------
  const FOOD_OPTS = [['before', 'Before food'], ['after', 'After food'], ['empty', 'Empty stomach'], ['with', 'With food'], ['', 'Not mentioned']];
  let readLang = 'hi';
  const confirmLabel = (m) => (m.confirmed ? '✓ Matches the prescription' : 'Tap when this matches the prescription');
  const readbackHTML = (m) => '<div>' + esc(DC.summary(m, 'en')) + '</div>' + (readLang !== 'en' ? '<div lang="' + readLang + '">' + esc(DC.summary(m, readLang)) + '</div>' : '');
  const warnsHTML = (m) => DC.warningsFor(m).map((w) => '<div class="warn">⚠️ ' + esc(w) + '</div>').join('');

  function medCard(m, i) {
    const showAmount = ['syrup', 'drops', 'inhaler', 'inj', 'other'].indexOf(m.form) >= 0 && !m.unitDose;
    return `
    <div class="card med" data-i="${i}">
      ${m.raw ? '<div class="muted">From: "' + esc(m.raw) + '"</div>' : ''}
      <label for="name-${i}">Medicine name and strength</label>
      <input id="name-${i}" type="text" data-f="name" maxlength="80" autocomplete="off" value="${esc(m.name)}" placeholder="e.g. Telma 40">
      <label for="form-${i}">Type</label>
      <select id="form-${i}" data-f="form">${Object.keys(DC.FORMS).map((k) => '<option value="' + k + '"' + (m.form === k ? ' selected' : '') + '>' + esc(DC.FORMS[k].en) + '</option>').join('')}</select>
      <label>${m.unitDose ? 'Units, and when?' : 'How many, and when?'}</label>
      <div class="dose-grid">${DC.SLOTS.map((s, j) => `
        <div class="dose"><div class="ico">${s.icon}</div><div class="lbl">${s.en}</div>
          <div class="stepper"><button type="button" data-act="dec" data-j="${j}" aria-label="Less in the ${s.en.toLowerCase()}">−</button><output>${esc(m.unitDose ? m.dose[j] : DC.fmtNum(m.dose[j]))}</output><button type="button" data-act="inc" data-j="${j}" aria-label="More in the ${s.en.toLowerCase()}">+</button></div>
        </div>`).join('')}</div>
      ${showAmount ? '<label for="amt-' + i + '">Amount each time (optional)</label><input id="amt-' + i + '" type="text" data-f="amount" maxlength="20" autocomplete="off" placeholder="e.g. 10 ml, 2 drops, 2 puffs" value="' + esc(m.amount) + '">' : ''}
      <label>Food</label>
      <div class="seg">${FOOD_OPTS.map((o) => '<button type="button" data-act="food" data-v="' + o[0] + '" aria-pressed="' + (m.food === o[0]) + '">' + o[1] + '</button>').join('')}</div>
      <details class="more"${m.sos || m.weekly || m.color ? ' open' : ''}><summary>More options: bedtime, only when needed, weekly, days, pill colour</summary>
      <div class="checks">
        <label class="check"><input type="checkbox" data-f="bedtime"${m.bedtime ? ' checked' : ''}> At bedtime (HS)</label>
        <label class="check"><input type="checkbox" data-f="sos"${m.sos ? ' checked' : ''}> Only when needed (SOS)</label>
        <label class="check"><input type="checkbox" data-f="weekly"${m.weekly ? ' checked' : ''}> Once a week</label>
      </div>
      ${m.sos ? '<label>How many each time?</label><div class="stepper solo"><button type="button" data-act="each-dec" aria-label="Fewer each time">−</button><output>' + esc(DC.fmtNum(m.each || 1)) + '</output><button type="button" data-act="each-inc" aria-label="More each time">+</button></div>' : ''}
      ${m.sos ? '<label for="sos-' + i + '">When should it be taken?</label><input id="sos-' + i + '" type="text" data-f="sosNote" maxlength="60" autocomplete="off" placeholder="e.g. fever, pain" value="' + esc(m.sosNote) + '">' : ''}
      ${m.weekly ? '<label for="day-' + i + '">Which day?</label><select id="day-' + i + '" data-f="weekDay"><option value="">Not mentioned</option>' + Object.keys(DC.DAYS).map((k) => '<option value="' + k + '"' + (m.weekDay === k ? ' selected' : '') + '>' + DC.DAYS[k].en + '</option>').join('') + '</select>' : ''}
      <label for="days-${i}">For how many days?</label>
      <div class="row"><input id="days-${i}" class="days" type="number" inputmode="numeric" min="1" max="365" data-f="days" value="${m.days || ''}" placeholder="days"${m.ongoing ? ' disabled' : ''}>
        <label class="check"><input type="checkbox" data-f="ongoing"${m.ongoing ? ' checked' : ''}> Ongoing / continue</label></div>
      <details${m.color ? ' open' : ''}><summary>Pill colour (helps your parent recognise it)</summary>
        <div class="swatches">${[''].concat(DC.COLORS.map((c) => c.k)).map((k) => {
          const c = DC.COLORS.find((x) => x.k === k);
          return '<button type="button" class="swatch' + (k ? '' : ' none') + '" data-act="color" data-v="' + k + '" aria-pressed="' + (m.color === k) + '" aria-label="' + (k || 'No colour') + '"' + (c ? ' style="background:' + c.css + '"' : '') + '></button>';
        }).join('')}</div>
      </details>
      </details>
      <div class="warns">${warnsHTML(m)}</div>
      <div class="readback">${readbackHTML(m)}</div>
      <div class="row">
        <button type="button" class="btn btn-secondary confirm-btn" data-act="confirm" aria-pressed="${m.confirmed}">${confirmLabel(m)}</button>
        <button type="button" class="btn btn-ghost" data-act="remove">Remove</button>
      </div>
    </div>`;
  }

  const stepUp = (n, unit) => (unit ? Math.min(100, n + 1) : Math.min(10, n < 1 ? n + 0.5 : n + 1));
  const stepDown = (n, unit) => (unit ? Math.max(0, n - 1) : Math.max(0, n <= 1 ? n - 0.5 : n - 1));

  const cleanMed = (m) => ({
    raw: m.raw || '', name: String(m.name || '').trim(), form: m.form, dose: m.dose.slice(0, 4), unitDose: !!m.unitDose,
    food: m.food || '', days: m.ongoing ? null : (m.days || null), ongoing: !!m.ongoing, sos: !!m.sos, each: m.each || 1,
    sosNote: String(m.sosNote || '').trim(), bedtime: !!m.bedtime, weekly: !!m.weekly, weekDay: m.weekDay || '',
    color: m.color || '', amount: String(m.amount || '').trim(), flags: [], confirmed: true
  });

  DC.viewConfirm = function () {
    const d = DC.store.get('draft', null);
    if (!d || !Array.isArray(d.meds)) { location.hash = '#/new'; return; }
    readLang = DC.langOk(d.lang) ? d.lang : 'hi';
    document.title = 'Check medicines · DawaiCard';
    DC.render(`
      ${DC.steps(2)}
      <h1>Check each medicine</h1>
      <p class="lead">Keep the prescription next to you. Fix anything that is wrong, then tap <b>Matches the prescription</b> on each card. Nothing reaches the chart until you do.</p>
      ${d.skipped && d.skipped.length ? '<div class="note">I skipped ' + d.skipped.length + ' line(s) that don\'t look like medicines: ' + d.skipped.map(esc).join(' · ') + '</div>' : ''}
      <div id="meds">${d.meds.map((m, i) => medCard(m, i)).join('')}</div>
      <button type="button" class="btn btn-secondary btn-block" id="add-med">+ Add another medicine</button>
      <p><a href="#/new">← Back to the typed prescription</a></p>
      <div class="sticky-cta"><div class="inner"><button type="button" class="btn btn-primary btn-block" id="create"></button></div></div>
    `);

    const $meds = document.getElementById('meds');
    const createBtn = document.getElementById('create');
    const left = () => d.meds.filter((m) => !m.confirmed).length;
    const updateCreate = () => {
      const n = left();
      createBtn.textContent = !d.meds.length ? 'Add at least one medicine' : n ? 'Confirm ' + n + ' more to continue' : 'Create the chart →';
      createBtn.classList.toggle('btn-wait', !d.meds.length || n > 0);
    };
    const save = () => { DC.store.set('draft', d); updateCreate(); };
    const cardOf = (el) => el.closest('.med');
    const rerender = (i) => {
      const el = $meds.querySelector('.med[data-i="' + i + '"]');
      if (el) el.outerHTML = medCard(d.meds[i], i);
    };
    const refresh = (card, m) => {
      card.querySelector('.readback').innerHTML = readbackHTML(m);
      card.querySelector('.warns').innerHTML = warnsHTML(m);
      const cb = card.querySelector('[data-act="confirm"]');
      cb.setAttribute('aria-pressed', String(m.confirmed));
      cb.textContent = confirmLabel(m);
    };

    $meds.addEventListener('click', (ev) => {
      const b = ev.target.closest('button[data-act]');
      if (!b) return;
      const i = Number(cardOf(b).dataset.i);
      const m = d.meds[i];
      const act = b.dataset.act;
      if (act === 'remove') { d.meds.splice(i, 1); save(); DC.viewConfirm(); DC.toast('Removed'); return; }
      if (act === 'confirm') {
        if (!m.confirmed) {
          if (!String(m.name || '').trim()) { DC.toast('Add the medicine name first.'); return; }
          if (!DC.hasTiming(m)) { DC.toast("Choose when to take it, or tick 'Only when needed', first."); return; }
        }
        m.confirmed = !m.confirmed;
      } else {
        if (act === 'inc' || act === 'dec') {
          const j = Number(b.dataset.j);
          m.dose[j] = act === 'inc' ? stepUp(m.dose[j], m.unitDose) : stepDown(m.dose[j], m.unitDose);
          m.flags = (m.flags || []).filter((f) => f !== 'od');
        }
        if (act === 'each-inc' || act === 'each-dec') m.each = Math.max(0.5, act === 'each-inc' ? stepUp(m.each || 1, false) : stepDown(m.each || 1, false));
        if (act === 'food') m.food = b.dataset.v;
        if (act === 'color') m.color = b.dataset.v;
        m.confirmed = false;
      }
      save();
      rerender(i);
    });

    $meds.addEventListener('input', (ev) => {
      const el = ev.target;
      const f = el.dataset.f;
      if (!f || el.type === 'checkbox' || el.tagName === 'SELECT') return;
      const card = cardOf(el);
      const m = d.meds[Number(card.dataset.i)];
      if (f === 'days') { const n = parseInt(el.value, 10); m.days = n > 0 ? Math.min(365, n) : null; } else m[f] = el.value;
      m.confirmed = false;
      save();
      refresh(card, m);
    });

    $meds.addEventListener('change', (ev) => {
      const el = ev.target;
      const f = el.dataset.f;
      if (!f || !(el.type === 'checkbox' || el.tagName === 'SELECT')) return;
      const i = Number(cardOf(el).dataset.i);
      const m = d.meds[i];
      m[f] = el.type === 'checkbox' ? el.checked : el.value;
      if (f === 'ongoing' && m.ongoing) m.days = null;
      if (f === 'form') {
        if (m.form === 'tab' || m.form === 'cap') m.amount = '';
        if (m.form !== 'inj') m.unitDose = false;
      }
      m.confirmed = false;
      save();
      rerender(i);
    });

    document.getElementById('add-med').addEventListener('click', () => {
      d.meds.push(DC.newMed());
      save();
      DC.viewConfirm();
      const cards = document.querySelectorAll('.med');
      const last = cards[cards.length - 1];
      if (last) { last.scrollIntoView({ behavior: 'smooth', block: 'center' }); const n = last.querySelector('[data-f="name"]'); if (n) n.focus(); }
    });

    createBtn.addEventListener('click', () => {
      if (!d.meds.length) { DC.toast('Add at least one medicine.'); return; }
      const first = d.meds.findIndex((m) => !m.confirmed);
      if (first >= 0) {
        const el = $meds.querySelector('.med[data-i="' + first + '"]');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        DC.toast('Check this one against the prescription, then tap the green button.');
        return;
      }
      const charts = DC.getCharts();
      const now = Date.now();
      const id = d.editingId || DC.uid();
      const old = charts.find((c) => c.id === id);
      const chart = { id, who: d.who || '', lang: d.lang === 'en' ? 'en' : 'hi', created: old ? old.created : now, updated: now, text: d.text || '', meds: d.meds.map(cleanMed) };
      const idx = charts.findIndex((c) => c.id === id);
      if (idx >= 0) charts[idx] = chart; else charts.unshift(chart);
      DC.saveCharts(charts.slice(0, 20));
      DC.store.del('draft');
      DC.track(old ? 'chart_edited' : 'chart_created');
      DC.justCreated = id;
      location.hash = '#/chart/' + id;
    });

    updateCreate();
  };
})(window.DC);
