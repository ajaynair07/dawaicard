/* DawaiCard research forms: caregiver interview, product feedback, and a
   password-protected responses page. Answers go to /api/responses. If that
   store is not set up, the answers can be sent on WhatsApp instead. */
(function (DC) {
  'use strict';
  const esc = DC.esc;

  const CONSENT = 'I agree that my answers (without my name) can be used to improve DawaiCard.';

  DC.FORM_DEFS = {
    interview: {
      title: 'Caregiver interview',
      intro: 'We are learning how families really manage a parent\'s daily medicines, so DawaiCard fits real life. Please describe what actually happened, not what should happen. There are no right answers. About 5 minutes.',
      questions: [
        { id: 'name', type: 'text', label: 'Your first name or initials (optional)' },
        { id: 'city', type: 'text', label: 'Your city (optional)' },
        { id: 'relation', type: 'single', required: true, label: 'Whose medicines do you help with?', options: ['Mother', 'Father', 'Both parents', 'Grandparent', 'In-law', 'Other'] },
        { id: 'livesWith', type: 'single', required: true, label: 'Where do they live?', options: ['With me', 'Same city, different home', 'Different city'] },
        { id: 'count', type: 'single', required: true, label: 'How many different medicines do they take every day?', options: ['1–2', '3–4', '5–7', '8 or more', 'Not sure'] },
        { id: 'read', type: 'single', required: true, label: 'Can they read the prescription on their own?', options: ['Yes, easily', 'Only with help', 'No, it is in English or hard to read', 'Not sure'] },
        { id: 'lastChange', type: 'textarea', required: true, label: 'Think of the last time the doctor changed their medicines. How did you explain the new schedule to them?', help: 'What did you actually do, and who did what?' },
        { id: 'lastMiss', type: 'textarea', label: 'In the last month, was a dose missed or taken wrong? What happened, and how did you find out?' },
        { id: 'tools', type: 'multi', required: true, label: 'What do you use today to keep track?', options: ['Memory', 'Handwritten chart or list', 'Pill organiser box', 'Phone alarms', 'Daily phone call', 'A reminder app', 'The chemist explains', 'Nothing', 'Other'] },
        { id: 'checkins', type: 'single', label: 'How often do you check with them about medicines?', options: ['Every day', 'A few times a week', 'Once a week', 'Rarely'] },
        { id: 'pain', type: 'textarea', label: 'What is the most annoying part of managing their medicines?' },
        { id: 'lang', type: 'single', label: 'Which language would they prefer for a voice note?', options: ['Hindi', 'English', 'Marathi', 'Tamil', 'Telugu', 'Bengali', 'Gujarati', 'Kannada', 'Malayalam', 'Other'] },
        { id: 'whatsapp', type: 'single', label: 'Do they listen to WhatsApp voice notes?', options: ['Yes, often', 'Sometimes', 'No', "They don't use WhatsApp"] }
      ]
    },
    feedback: {
      title: 'Tried DawaiCard? 1-minute feedback',
      intro: 'Honest answers help most, especially where you got stuck.',
      questions: [
        { id: 'name', type: 'text', label: 'Your first name or initials (optional)' },
        { id: 'finished', type: 'single', required: true, label: 'Did you finish making a chart?', options: ['Yes', 'Partly', 'No'] },
        { id: 'time', type: 'single', label: 'How long did it take?', options: ['Under 2 min', '2–5 min', '5–10 min', 'More than 10 min'] },
        { id: 'realRx', type: 'single', required: true, label: 'Did you use a real prescription?', options: ['Yes', 'No, I used the sample'] },
        { id: 'accuracy', type: 'single', label: 'Was the decoded schedule right?', options: ['All correct', 'Mostly, I fixed a few', 'Many were wrong', 'I did not check'] },
        { id: 'stuck', type: 'textarea', required: true, label: 'Where did you hesitate or get stuck?' },
        { id: 'parent', type: 'textarea', label: 'Did you send it to your parent or play the voice? What did they say or do?' },
        { id: 'nps', type: 'scale', min: 0, max: 10, required: true, label: 'How likely are you to use this the next time a prescription changes?', help: '0 = not at all, 10 = definitely' },
        { id: 'change', type: 'textarea', label: 'One thing we should change or add?' },
        { id: 'device', type: 'single', label: 'Device', options: ['Android phone', 'iPhone', 'Laptop or desktop'] }
      ]
    }
  };

  function questionHTML(q) {
    const req = q.required ? ' <span class="req" aria-label="required">*</span>' : '';
    const help = q.help ? '<div class="help">' + esc(q.help) + '</div>' : '';
    const id = 'q-' + q.id;
    if (q.type === 'text') return '<div class="q"><label for="' + id + '">' + esc(q.label) + req + '</label>' + help + '<input type="text" id="' + id + '" name="' + q.id + '" maxlength="200" autocomplete="off"></div>';
    if (q.type === 'textarea') return '<div class="q"><label for="' + id + '">' + esc(q.label) + req + '</label>' + help + '<textarea class="prose" id="' + id + '" name="' + q.id + '" maxlength="2000"></textarea></div>';
    if (q.type === 'scale') {
      let opts = '';
      for (let n = q.min; n <= q.max; n++) opts += '<label class="scale-opt"><input type="radio" name="' + q.id + '" value="' + n + '"><span>' + n + '</span></label>';
      return '<fieldset class="q"><legend>' + esc(q.label) + req + '</legend>' + help + '<div class="scale">' + opts + '</div></fieldset>';
    }
    const type = q.type === 'multi' ? 'checkbox' : 'radio';
    return '<fieldset class="q"><legend>' + esc(q.label) + req + '</legend>' + help + '<div class="opts">' +
      q.options.map((o) => '<label class="check"><input type="' + type + '" name="' + q.id + '" value="' + esc(o) + '"> ' + esc(o) + '</label>').join('') + '</div></fieldset>';
  }

  function answersText(def, answers) {
    return def.title + '\n' + def.questions.map((q) => {
      const v = answers[q.id];
      const t = Array.isArray(v) ? v.join(', ') : v;
      return t ? '• ' + q.label + '\n  ' + t : '';
    }).filter(Boolean).join('\n');
  }

  DC.viewForm = function (type) {
    const def = DC.FORM_DEFS[type];
    document.title = def.title + ' · DawaiCard';
    DC.render(`
      <h1>${esc(def.title)}</h1>
      <p class="lead">${esc(def.intro)}</p>
      <form id="research-form" novalidate>
        ${def.questions.map(questionHTML).join('')}
        <label class="check consent"><input type="checkbox" id="consent"> ${esc(CONSENT)}</label>
        <p id="form-err" class="err" role="alert"></p>
        <button type="submit" class="btn btn-primary btn-block" id="form-send">Send answers</button>
      </form>
    `);
    const form = document.getElementById('research-form');
    form.addEventListener('submit', async (ev) => {
      ev.preventDefault();
      const err = document.getElementById('form-err');
      const fd = new FormData(form);
      const answers = {};
      let missing = null;
      def.questions.forEach((q) => {
        const v = q.type === 'multi' ? fd.getAll(q.id).map(String) : String(fd.get(q.id) || '').trim();
        if (q.required && !missing && (Array.isArray(v) ? !v.length : !v)) missing = q;
        answers[q.id] = v;
      });
      if (missing) {
        err.textContent = 'Please answer: ' + missing.label;
        const el = form.querySelector('[name="' + missing.id + '"]');
        if (el) el.closest('.q').scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      if (!document.getElementById('consent').checked) { err.textContent = 'Please tick the consent box to send your answers.'; return; }
      const btn = document.getElementById('form-send');
      btn.disabled = true;
      btn.textContent = 'Sending…';
      try {
        const r = await fetch('/api/responses', {
          method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ type, answers, consent: true })
        });
        if (!r.ok) throw new Error('HTTP ' + r.status);
        DC.track(type + '_sent');
        viewThanks(type);
      } catch (e) {
        viewFallback(def, answers);
      }
    });
  };

  function viewThanks(type) {
    DC.render(`
      <h1>Thank you 🙏</h1>
      <p class="lead">${type === 'interview' ? 'This helps a lot. Want to try DawaiCard with your parent\'s prescription? It takes about 2 minutes.' : 'Your answers help us fix what is confusing.'}</p>
      <div class="row"><a class="btn btn-primary" href="${type === 'interview' ? '#/new' : '#/'}">${type === 'interview' ? 'Try DawaiCard' : 'Back to DawaiCard'}</a></div>
    `);
  }

  function viewFallback(def, answers) {
    const text = answersText(def, answers);
    const num = String(DC.CONFIG.feedbackWhatsApp || '').replace(/\D/g, '');
    const wa = 'https://wa.me/' + num + '?text=' + encodeURIComponent(text);
    DC.render(`
      <h1>Almost done</h1>
      <p class="lead">We couldn't save your answers online just now. Please send them on WhatsApp instead, it is one tap.</p>
      <div class="row"><a class="btn btn-wa" href="${esc(wa)}" target="_blank" rel="noopener">Send answers on WhatsApp</a><button type="button" class="btn btn-secondary" id="copy-answers">Copy answers</button></div>
      <pre class="answers">${esc(text)}</pre>
    `);
    document.getElementById('copy-answers').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(text); DC.toast('Copied'); } catch (e) { window.prompt('Copy your answers:', text); }
    });
  }

  // ---------- responses page (for the builder) ----------
  function toCSV(items) {
    const keys = ['type', 'submittedAt'];
    items.forEach((it) => Object.keys(it.answers || {}).forEach((k) => { if (keys.indexOf(k) < 0) keys.push(k); }));
    const cell = (v) => '"' + String(Array.isArray(v) ? v.join('; ') : v == null ? '' : v).replace(/"/g, '""') + '"';
    return [keys.join(',')].concat(items.map((it) => keys.map((k) => cell(k === 'type' || k === 'submittedAt' ? it[k] : (it.answers || {})[k])).join(','))).join('\n');
  }

  DC.viewResponses = function () {
    document.title = 'Responses · DawaiCard';
    DC.render(`
      <h1>Responses</h1>
      <p class="muted">For the DawaiCard builder. Enter the ADMIN_KEY set in Vercel.</p>
      <form id="key-form" class="row"><input type="password" id="admin-key" placeholder="Admin key" autocomplete="off" style="flex:1"><button class="btn btn-primary" type="submit">Load</button></form>
      <div id="resp-out"></div>
    `);
    const out = document.getElementById('resp-out');
    const keyEl = document.getElementById('admin-key');
    try { keyEl.value = sessionStorage.getItem('dawaicard.adminKey') || ''; } catch (e) { /* ignore */ }
    document.getElementById('key-form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      out.innerHTML = '<p class="muted">Loading…</p>';
      try {
        const r = await fetch('/api/responses?key=' + encodeURIComponent(keyEl.value), { cache: 'no-store' });
        const j = await r.json();
        if (!r.ok) throw new Error(j.error || ('HTTP ' + r.status));
        try { sessionStorage.setItem('dawaicard.adminKey', keyEl.value); } catch (e) { /* ignore */ }
        const items = j.items || [];
        const fb = items.filter((x) => x.type === 'feedback');
        const iv = items.filter((x) => x.type === 'interview');
        const scores = fb.map((x) => Number(x.answers && x.answers.nps)).filter((n) => !isNaN(n));
        const avg = scores.length ? (scores.reduce((a, b) => a + b, 0) / scores.length).toFixed(1) : '–';
        const done = fb.filter((x) => x.answers && x.answers.finished === 'Yes').length;
        const ev = (j.events && j.events.byType) || {};
        const srcs = (j.events && j.events.bySource) || {};
        const usage = '<div class="card"><b>Usage (anonymous counts)</b><table class="resp">' +
          ['home_view', 'sample_open', 'chart_created', 'chart_edited', 'share_whatsapp', 'link_copied', 'printed', 'parent_open', 'voice_play', 'dose_taken', 'interview_sent', 'feedback_sent']
            .map((k) => '<tr><td>' + k + '</td><td><b>' + (ev[k] || 0) + '</b></td></tr>').join('') +
          '</table><div class="muted">By source: ' + (Object.keys(srcs).map((k) => esc(k) + ' ' + srcs[k]).join(' · ') || 'none yet') + '</div></div>';
        out.innerHTML = usage + '<div class="card"><b>' + iv.length + '</b> interviews · <b>' + fb.length + '</b> feedback · finished a chart: <b>' + done + '/' + fb.length +
          '</b> · likely to use again (0–10): <b>' + avg + '</b></div><button type="button" class="btn btn-secondary" id="csv">Download CSV</button>' +
          items.map((it) => '<div class="card"><div class="muted">' + esc(it.type) + ' · ' + esc(new Date(it.submittedAt).toLocaleString()) + '</div>' +
            Object.keys(it.answers || {}).map((k) => { const v = it.answers[k]; const t = Array.isArray(v) ? v.join(', ') : v; return t ? '<div><b>' + esc(k) + ':</b> ' + esc(t) + '</div>' : ''; }).join('') + '</div>').join('');
        document.getElementById('csv').addEventListener('click', () => {
          const blob = new Blob([toCSV(items)], { type: 'text/csv' });
          const a = document.createElement('a');
          a.href = URL.createObjectURL(blob);
          a.download = 'dawaicard-responses.csv';
          a.click();
        });
      } catch (e) {
        out.innerHTML = '<p class="err">Could not load responses (' + esc(e.message) + '). Check the key, and that a Blob store is connected in Vercel.</p>';
      }
    });
  };
})(window.DC);
