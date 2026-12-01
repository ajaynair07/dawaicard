/* DawaiCard landing page. */
(function (DC) {
  'use strict';
  const esc = DC.esc;

  // Hand-drawn style illustration of an elderly couple; the mother holds a phone that is speaking.
  DC.ELDERS_SVG = `
  <svg class="elders" viewBox="0 0 340 280" role="img" aria-label="Illustration: an elderly couple, the mother listening to her phone">
    <defs>
      <linearGradient id="eg-sun" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fde68a"/><stop offset="1" stop-color="#fb923c"/></linearGradient>
      <linearGradient id="eg-saree" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#0f766e"/><stop offset="1" stop-color="#115e59"/></linearGradient>
    </defs>
    <circle cx="170" cy="150" r="128" fill="url(#eg-sun)" opacity=".5"/>
    <g transform="translate(58 46)">
      <path d="M6 230 C6 160 36 132 72 132 C108 132 138 160 138 230 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
      <path d="M72 140 L72 200" stroke="#cbd5e1" stroke-width="2"/><circle cx="72" cy="160" r="3" fill="#94a3b8"/><circle cx="72" cy="178" r="3" fill="#94a3b8"/>
      <rect x="61" y="108" width="22" height="28" rx="9" fill="#b9773f"/>
      <circle cx="72" cy="80" r="38" fill="#c68642"/>
      <path d="M34 74 C34 36 110 36 110 74 C104 52 40 52 34 74 Z" fill="#e5e7eb"/>
      <rect x="47" y="73" width="19" height="13" rx="5" fill="rgba(255,255,255,.25)" stroke="#1f2937" stroke-width="3"/>
      <rect x="78" y="73" width="19" height="13" rx="5" fill="rgba(255,255,255,.25)" stroke="#1f2937" stroke-width="3"/>
      <path d="M66 79 L78 79" stroke="#1f2937" stroke-width="3"/>
      <path d="M57 99 Q72 92 87 99" stroke="#e5e7eb" stroke-width="6" fill="none" stroke-linecap="round"/>
      <path d="M62 107 Q72 114 82 107" stroke="#7c2d12" stroke-width="3" fill="none" stroke-linecap="round"/>
    </g>
    <g transform="translate(168 62)">
      <path d="M0 214 C0 146 30 120 64 120 C98 120 128 146 128 214 Z" fill="url(#eg-saree)"/>
      <path d="M26 126 C58 166 92 182 128 188 L128 214 L100 214 C72 176 46 156 26 126 Z" fill="#f59e0b"/>
      <path d="M26 126 C58 166 92 182 128 188" stroke="#b45309" stroke-width="4" fill="none" stroke-dasharray="2 6"/>
      <rect x="53" y="98" width="22" height="26" rx="9" fill="#a8693f"/>
      <circle cx="64" cy="70" r="35" fill="#b07a4f"/>
      <path d="M28 70 C28 30 100 30 100 70 C93 48 35 48 28 70 Z" fill="#d1d5db"/>
      <circle cx="64" cy="31" r="12" fill="#d1d5db"/>
      <circle cx="64" cy="56" r="4" fill="#dc2626"/>
      <circle cx="51" cy="73" r="3.2" fill="#1f2937"/><circle cx="77" cy="73" r="3.2" fill="#1f2937"/>
      <path d="M53 88 Q64 96 75 88" stroke="#7c2d12" stroke-width="3" fill="none" stroke-linecap="round"/>
      <rect x="86" y="146" width="28" height="48" rx="6" fill="#111827"/>
      <rect x="89" y="151" width="22" height="35" rx="3" fill="#99f6e4"/>
      <path d="M93 162 h14 M93 168 h10 M93 174 h12" stroke="#0f766e" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M80 160 C70 170 70 182 84 190" stroke="#a8693f" stroke-width="12" fill="none" stroke-linecap="round"/>
    </g>
    <g class="sound" stroke="#0f766e" stroke-width="4" fill="none" stroke-linecap="round">
      <path d="M292 214 q10 -12 0 -24"/><path d="M304 222 q18 -20 0 -40" opacity=".65"/><path d="M316 230 q26 -28 0 -56" opacity=".35"/>
    </g>
    <g font-size="22"><text x="34" y="64">☀️</text><text x="290" y="70">🌙</text></g>
  </svg>`;

  const phoneCaregiver = `
    <div class="phone phone-a" aria-hidden="true"><div class="ph-notch"></div><div class="ph-screen">
      <div class="ph-step"><span class="on"></span><span class="on"></span><span></span></div>
      <div class="ph-h">Check each medicine</div>
      <div class="ph-med ok"><div><b>Telma 40</b><small>Morning 1 · Night 1 · after food</small></div><span class="ph-tick">✓</span></div>
      <div class="ph-med ok"><div><b>Atorva 10</b><small>Night 1 · at bedtime</small></div><span class="ph-tick">✓</span></div>
      <div class="ph-med"><div><b>Dolo 650</b><small>Only when needed · fever</small></div><span class="ph-tick wait">?</span></div>
      <div class="ph-cta">Confirm 1 more</div>
    </div></div>`;

  const phoneParent = `
    <div class="phone phone-b" aria-hidden="true"><div class="ph-notch"></div><div class="ph-screen">
      <div class="ph-title" lang="hi">माँ की दवाई</div>
      <svg class="ph-arc" viewBox="0 0 200 54"><path d="M10 48 Q100 -14 190 48" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="3 5" opacity=".45"/><circle cx="168" cy="34" r="7" fill="#f59e0b"/><text x="20" y="40" font-size="13">☀️</text><text x="172" y="30" font-size="13">🌙</text></svg>
      <div class="ph-now"><div class="ph-now-h">🌙 <span lang="hi">अभी: रात की दवाई</span></div>
        <div class="ph-row"><span class="ph-count">1</span><span class="ph-pill" style="--pc:#fde047"></span><div><b>Glycomet 500</b><small lang="hi">खाने के बाद</small></div></div>
        <div class="ph-row"><span class="ph-count">1</span><span class="ph-pill cap" style="--pc:#f9a8d4"></span><div><b>Atorva 10</b><small lang="hi">सोने से पहले</small></div></div>
        <div class="ph-listen"><span class="wave"><i></i><i></i><i></i><i></i></span> <span lang="hi">सुनिए</span></div>
      </div>
      <div class="ph-taken" lang="hi">✓ दवाई ले ली</div>
    </div></div>`;

  const STEPS = [
    ['1', 'Snap or type it', 'Take a photo of the prescription, or type the lines. Shorthand, Hinglish and insulin units all work.', 'teal'],
    ['2', 'Check every line', 'Each line is read back in plain words. Nothing reaches the chart until you tick it.', 'saffron'],
    ['3', 'Send on WhatsApp', 'One tap. Your parent opens a link, with nothing to install and no login.', 'green'],
    ['4', 'They listen', 'The chart opens on what to take now and reads it aloud in their language.', 'violet']
  ];

  const COMPARE = [
    ['Your parent has to use it', ['Yes, and type in English', false], ['Yes, on English screens', false], ['Only reads it', true], ['Just taps a link and listens', true]],
    ["Works if they can't read English", ['No', false], ['Rarely', false], ['Only if you write it in Hindi', null], ['Voice in 9 languages', true]],
    ['Reads "1-0-1 PC" correctly', ['Usually, but can sound sure when wrong', null], ['You type it all', null], ['Depends on your handwriting', null], ['Fixed rules plus your confirmation', true]],
    ['Shows what to take right now', ['No', false], ['Yes, with alarms', true], ['No', false], ['Opens on the current time of day', true]],
    ['Stays current when the dose changes', ['Lost in chat history', false], ['If you update it', null], ['Needs rewriting', false], ['Edit once, resend the link', true]],
    ['Medicine list on someone\'s server', ['Yes, in your chats', false], ['Yes, in an account', false], ['No', true], ['Never', true]]
  ];
  const mark = (v) => (v === true ? '<i class="yes">✓</i>' : v === false ? '<i class="no">✕</i>' : '<i class="meh">~</i>');

  DC.founderHTML = () => {
    const c = DC.CONFIG;
    if (!c.founderNote) return '';
    return `
      <section class="sec founder2 rise">
        <div class="founder-photo">${c.founderPhoto ? '<img src="' + esc(c.founderPhoto) + '" alt="' + esc(c.founderName) + ', founder of DawaiCard" width="300" height="400" loading="lazy">' : ''}<span class="photo-tag">${esc(c.founderName)} · Founder</span></div>
        <div class="rx-pad">
          <div class="rx-head"><span class="logo-pill" aria-hidden="true"></span><div><b>DawaiCard</b><small>A note from the founder</small></div><span class="rx-when">Take daily</span></div>
          <div class="rx-symbol" aria-hidden="true">℞</div>
          <blockquote>"${esc(c.founderNote)}"</blockquote>
          <div class="rx-sign"><span class="sig" aria-hidden="true">${esc(c.founderName)}</span><p><b>${esc(c.founderName)}:</b> ${esc(c.founderRole || '')}</p></div>
          <div class="rx-foot"><button type="button" class="btn btn-ghost hear-note" data-act="hear-note">▶ Hear this note</button><span class="rx-stamp" aria-hidden="true">${esc(c.tagline || '')}</span></div>
        </div>
      </section>`;
  };

  // "Hear this note": the founder's words in the same phone voice a parent hears
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act="hear-note"]');
    if (!b) return;
    if (b.classList.contains('speaking')) { DC.TTS.stop(); b.classList.remove('speaking'); b.textContent = '▶ Hear this note'; return; }
    b.classList.add('speaking');
    b.innerHTML = '<span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span> Stop';
    DC.TTS.speak([DC.CONFIG.founderNote], 'en', () => { b.classList.remove('speaking'); b.textContent = '▶ Hear this note'; });
  });

  function langCards() {
    return DC.LANG_ORDER.map((k, i) => {
      const p = DC.LANGS[k];
      return '<button type="button" class="lang-card rise" style="--d:' + i + '" data-say="' + k + '"><span class="lc-name" lang="' + k + '">' + esc(p.name) + '</span><span class="lc-en">' + esc(p.en) + '</span><span class="lc-line" lang="' + k + '">' + esc(p.sample) + '</span><span class="lc-play">▶ ' + esc(p.listen) + '</span></button>';
    }).join('');
  }

  DC.viewHome = function () {
    document.title = 'DawaiCard · the prescription, in your parent\'s language';
    DC.track('home_view');
    const charts = DC.getCharts();
    const c = DC.CONFIG;
    const vid = String(c.demoVideoId || '').replace(/[^\w-]/g, '').slice(0, 20);
    DC.render(`
      <section class="hero2">
        <div class="hero2-text rise">
          <span class="eyebrow">For families who look after a parent's medicines</span>
          <h1 class="display">The doctor's prescription, <span class="hl">in your parent's language.</span></h1>
          <p class="lead">Snap a photo of the prescription, or type lines like <span class="rx">Telma 40 1-0-1 PC</span>. DawaiCard turns it into a picture chart and a voice note your parent can follow on WhatsApp. No app. No login. No guessing.</p>
          <div class="cta-row"><a class="btn btn-3d" href="#/new">Make my parent's chart · free</a><a class="btn btn-soft" href="#/#story">▶ Watch the story</a></div>
          <div class="trust"><span>✓ Free</span><span>✓ Reads photos</span><span>✓ No sign-up</span><span>✓ 9 languages</span></div>
        </div>
        <div class="hero2-art">
          <div class="art-blob" aria-hidden="true"></div>
          <figure class="hero-photo"><img id="hero-photo" src="assets/elders-couple.jpg" alt="An elderly Indian couple outside the Indian Museum in Kolkata" width="600" height="804"></figure>
          <div class="elders-fallback">${DC.ELDERS_SVG}</div>
          ${phoneCaregiver}
          ${phoneParent}
          <span class="sticker">Live preview of the real app</span>
        </div>
      </section>

      <div class="marquee" aria-label="Languages DawaiCard speaks"><div class="marquee-track">${(DC.LANG_ORDER.map((k) => '<span lang="' + k + '">' + esc(DC.LANGS[k].name) + '</span>').join('')).repeat(2)}</div></div>

      ${charts.length ? '<section class="sec saved2"><span class="eyebrow">Welcome back</span><div class="saved-grid">' + charts.slice(0, 6).map((ch) =>
        '<a class="saved-card" href="#/chart/' + esc(ch.id) + '"><b>' + esc(ch.who || 'Chart') + '</b><span>' + ch.meds.length + ' medicines · ' + esc(DC.fmtDate(ch.updated)) + '</span></a>').join('') + '<a class="saved-card add" href="#/new"><b>+ New chart</b><span>2 minutes</span></a></div></section>' : ''}

      <section class="sec" id="story">
        <span class="eyebrow">Watch · 40 seconds</span>
        <h2 class="display2">Meet Neha and <span class="hl2">her mother in Indore.</span></h2>
        ${vid ? '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + vid + '?rel=0" title="DawaiCard demo video" loading="lazy" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe></div>' : ''}
        <div class="story-player" id="story-player"></div>
        <p class="muted small">An illustrative story. The narration uses your phone's own voice, the same one your parent will hear.</p>
      </section>

      <section class="sec">
        <span class="eyebrow">How every chart works</span>
        <h2 class="display2">Most apps hand your parent another app. <span class="hl2">DawaiCard hands them their own language.</span></h2>
        <div class="steps4">${STEPS.map((s, i) => '<div class="step4 tone-' + s[3] + ' rise" style="--d:' + i + '"><span class="n">' + s[0] + '</span><h3>' + esc(s[1]) + '</h3><p>' + esc(s[2]) + '</p></div>').join('')}</div>
        <div class="card demo rise" id="demo" aria-label="Animated example: one prescription line becomes a chart">
          <div class="demo-head"><span class="dot"></span><span class="dot"></span><span class="dot"></span><span class="muted">See one line become a chart</span><button type="button" class="btn btn-ghost" id="demo-toggle">Pause</button></div>
          <div class="demo-rx"><span id="demo-type"></span><span class="caret" aria-hidden="true"></span></div>
          <div class="demo-chips"><span class="dchip" data-k="1">1-0-1 → ☀️ 1 · 🌙 1</span><span class="dchip" data-k="2">PC → after food</span><span class="dchip" data-k="3">x 30 days → day 1 of 30</span></div>
          <div class="demo-chart">
            <div class="dslot"><span>☀️</span><b lang="hi">सुबह</b> · Telma 40 · 1 गोली · खाने के बाद</div>
            <div class="dslot"><span>🌙</span><b lang="hi">रात</b> · Telma 40 · 1 गोली · खाने के बाद</div>
            <div class="dvoice"><span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span lang="hi">"सुबह की दवाई। Telma 40। एक गोली, खाने के बाद।"</span></div>
          </div>
        </div>
      </section>

      <section class="sec">
        <span class="eyebrow">Why not just ChatGPT, Claude or any AI tool?</span>
        <h2 class="display2">AI chatbots can read a prescription for you. <span class="hl2">They can't sit with your mother at 9 PM.</span></h2>
        <div class="compare2 rise" role="table">
          <div class="c-row c-head" role="row"><span role="columnheader"></span><span role="columnheader">AI chatbots<small class="c-sub">ChatGPT · Claude · Gemini</small></span><span role="columnheader">Reminder apps</span><span role="columnheader">Paper chart</span><span role="columnheader" class="us">DawaiCard</span></div>
          ${COMPARE.map((r) => '<div class="c-row" role="row"><span role="rowheader">' + esc(r[0]) + '</span>' + r.slice(1).map((cell, j) => '<span role="cell" class="' + (j === 3 ? 'us' : '') + '">' + mark(cell[1]) + esc(cell[0]) + '</span>').join('') + '</div>').join('')}
        </div>
      </section>

      <section class="sec">
        <div class="sec-head-photo">
          <div>
            <span class="eyebrow">Speaks 9 Indian languages</span>
            <h2 class="display2">Tap a language. <span class="hl2">Hear what your parent will hear.</span></h2>
          </div>
          <figure class="sec-photo"><img src="assets/elder-mother.jpg" alt="An elderly Indian woman in a sari, smiling" width="600" height="823" loading="lazy"></figure>
        </div>
        <div class="lang-grid" id="lang-grid">${langCards()}</div>
        <p class="muted small">Every chart also shows English beside each line, so you can double-check the meaning. Voices come from your phone; if one is missing, install it in your phone's text-to-speech settings.</p>
      </section>

      <section class="sec">
        <span class="eyebrow">Our safety promise</span>
        <h2 class="display2">Built so that <span class="hl2">nothing is ever guessed.</span></h2>
        <div class="grid-4">
          <div class="feature rise" style="--d:1"><div class="f-ico">📝</div><h3>Only what the doctor wrote</h3><p>No medicine or dose suggestions, ever.</p></div>
          <div class="feature rise" style="--d:2"><div class="f-ico">✅</div><h3>You confirm every line</h3><p>No chart until each medicine is ticked.</p></div>
          <div class="feature rise" style="--d:3"><div class="f-ico">🔒</div><h3>Nothing on our servers</h3><p>The list lives inside the link you send.</p></div>
          <div class="feature rise" style="--d:4"><div class="f-ico">📅</div><h3>Always dated</h3><p>Old charts are easy to spot.</p></div>
        </div>
        <a class="more-link" href="#/safety">Read the full safety promise →</a>
      </section>

      ${DC.founderHTML()}
      ${DC.ctaStrip()}
      ${DC.contactHTML(true)}
    `);
    if (DC.mountStory) DC.mountStory(document.getElementById('story-player'));
    // Real photo when the network allows it; the illustration otherwise (no broken image)
    const art = document.querySelector('.hero2-art');
    const photo = document.getElementById('hero-photo');
    const showPhoto = () => art.classList.add('has-photo');
    const noPhoto = () => art.classList.remove('has-photo');
    if (photo.complete && photo.naturalWidth) showPhoto(); else { photo.addEventListener('load', showPhoto); photo.addEventListener('error', noPhoto); }
    document.getElementById('lang-grid').addEventListener('click', (e) => {
      const b = e.target.closest('[data-say]');
      if (!b) return;
      const k = b.dataset.say;
      DC.TTS.stop();
      document.querySelectorAll('.lang-card.speaking').forEach((x) => x.classList.remove('speaking'));
      b.classList.add('speaking');
      DC.TTS.speak([DC.LANGS[k].sample], k, () => b.classList.remove('speaking'));
    });
    if (DC.runDemo) DC.runDemo();
  };
})(window.DC);
