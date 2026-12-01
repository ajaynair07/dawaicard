/* DawaiCard info pages (Mission, How it works, Safety, Privacy, Help) plus the shared
   contact block, footer and floating WhatsApp button. */
(function (DC) {
  'use strict';
  const esc = DC.esc;
  const cfg = () => DC.CONFIG;

  DC.ICON = {
    wa: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2C6.5 2 2 6.1 2 11.1c0 2.6 1.2 4.9 3.1 6.6L4.4 22l4.6-2.3c.9.2 1.9.4 3 .4 5.5 0 10-4.1 10-9.1S17.5 2 12 2zm4.9 12.6c-.2.6-1.2 1.1-1.7 1.2-.5.1-1 .1-3-.7-2.5-1-4.1-3.6-4.2-3.8-.1-.2-1-1.3-1-2.6s.6-1.9.9-2.1c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.4l.8 1.9c.1.2.1.4 0 .5l-.4.6-.3.4c-.1.1-.3.3-.1.5.2.3.7 1.2 1.5 1.9 1.1.9 1.9 1.2 2.2 1.3.3.1.4.1.6-.1l.8-1c.2-.2.4-.2.6-.1l1.8.8c.3.1.4.2.5.3.1.2.1.6-.1 1.1z"/></svg>',
    phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/></svg>',
    ig: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.5 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/></svg>',
    fb: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M14 8h3V4h-3c-2.8 0-4.5 1.8-4.5 4.6V11H7v4h2.5v7h4v-7H17l.8-4h-4.3V8.8c0-.5.3-.8.5-.8z"/></svg>'
  };

  // Contact channels, built from CONFIG so they can be changed in one place
  DC.contactLinks = () => {
    const c = cfg();
    const out = [];
    if (c.whatsapp) out.push({ k: 'wa', label: 'WhatsApp', tip: 'Chat on WhatsApp', ext: true, href: 'https://wa.me/' + c.whatsapp + '?text=' + encodeURIComponent('Hi DawaiCard team, I have a question.') });
    if (c.phone) out.push({ k: 'phone', label: 'Call', tip: 'Call ' + (c.phoneLabel || c.phone), ext: false, href: 'tel:' + c.phone });
    if (c.email) out.push({ k: 'mail', label: 'Email', tip: 'Email ' + c.email, ext: false, href: 'mailto:' + c.email + '?subject=' + encodeURIComponent('DawaiCard') });
    if (c.instagram) out.push({ k: 'ig', label: 'Instagram', tip: 'Instagram @' + c.instagram, ext: true, href: 'https://www.instagram.com/' + c.instagram + '/' });
    if (c.facebook) out.push({ k: 'fb', label: 'Facebook', tip: 'Facebook ' + c.facebook, ext: true, href: 'https://www.facebook.com/' + c.facebook });
    return out;
  };
  const linkAttrs = (l) => 'href="' + esc(l.href) + '"' + (l.ext ? ' target="_blank" rel="noopener"' : '') + ' aria-label="' + esc(l.tip) + '" title="' + esc(l.tip) + '"';

  DC.contactHTML = (withFaq) => `
    <section class="sec contact2 rise" id="contact">
      <div class="contact-left">
        <span class="eyebrow">Talk to us</span>
        <h2 class="display2">Questions? <span class="hl2">Talk to the DawaiCard team directly.</span></h2>
        <p class="muted">A real person replies, usually within a day. Tap whichever is easiest for you.</p>
        <div class="contact-icons">
          ${DC.contactLinks().map((l) => '<a class="ci-btn c-' + l.k + '" ' + linkAttrs(l) + ' data-tip="' + esc(l.label) + '">' + DC.ICON[l.k] + '</a>').join('')}
        </div>
      </div>
      ${withFaq ? '<div class="contact-right faq2"><h3>Families often ask</h3>' + (DC.FAQ || []).slice(0, 4).map((q) => '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>').join('') + '<a class="more-link" href="#/help">More questions families ask →</a></div>' : ''}
    </section>`;

  DC.renderFooter = () => {
    const el = document.getElementById('site-foot');
    if (!el) return;
    const c = cfg();
    el.innerHTML = `
      <div class="foot-top">
        <div><div class="foot-brand"><span class="logo-pill" aria-hidden="true"></span> DawaiCard<sup>™</sup></div>
          <p class="foot-tag">${esc(c.tagline || '')}</p></div>
        <nav class="foot-links" aria-label="Footer">
          <a href="#/how">How it works</a><a href="#/mission">Mission</a><a href="#/safety">Safety</a><a href="#/privacy">Privacy</a><a href="#/help">Help</a><a href="#/#contact" data-scroll="contact">Contact</a>
        </nav>
        <div class="foot-social">${DC.contactLinks().map((l) => '<a class="c-' + l.k + '" ' + linkAttrs(l) + '>' + DC.ICON[l.k] + '</a>').join('')}</div>
      </div>
      <div class="foot-bottom">© ${new Date().getFullYear()} DawaiCard™. All rights reserved. · <span lang="hi">${esc(c.taglineHi || '')}</span></div>`;
  };

  DC.renderFab = () => {
    const el = document.getElementById('wa-fab');
    const c = cfg();
    if (!el || !c.whatsapp) return;
    el.href = 'https://wa.me/' + c.whatsapp + '?text=' + encodeURIComponent('Hi DawaiCard team, I have a question.');
    el.innerHTML = DC.ICON.wa + '<span class="sr-only">Chat with us on WhatsApp</span>';
  };

  const pageHero = (icon, eyebrow, title, sub, tone, photo) => `
    <section class="page-hero tone-${tone || 'teal'}${photo ? ' has-photo' : ''} rise">
      <div class="ph-shapes" aria-hidden="true"><span></span><span></span><span></span></div>
      ${photo ? '<img class="ph-photo" src="' + esc(photo) + '" alt="" aria-hidden="true">' : ''}
      <div class="ph-icon" aria-hidden="true">${icon}</div>
      <span class="eyebrow">${esc(eyebrow)}</span>
      <h1 class="display">${title}</h1>
      <p class="lead">${sub}</p>
    </section>`;
  DC.pageHero = pageHero;

  const ctaStrip = () => `
    <section class="cta-panel rise">
      <p class="cta-tag" lang="hi">${esc(cfg().taglineHi || '')}</p>
      <h2 class="display2">Your parent's next dose, <span class="hl">in their language.</span></h2>
      <a class="btn btn-3d" href="#/new">Make my parent's chart · free</a>
      <div class="glow-pill">Free · no sign-up · works on any phone</div>
    </section>`;
  DC.ctaStrip = ctaStrip;

  DC.viewMission = function () {
    document.title = 'Mission · DawaiCard';
    const c = cfg();
    DC.render(`
      ${pageHero('🎯', 'Our mission', 'Every parent should be able to follow <span class="hl">their own prescription.</span>', 'In their own language, at their own pace, without waiting for a phone call from their children.', 'saffron', 'assets/elder-mother.jpg')}
      <section class="sec">
        <div class="grid-3">
          <div class="feature rise" style="--d:1"><div class="f-ico">🧓</div><h3>Independence, not another app</h3><p>Parents already know WhatsApp. DawaiCard meets them there, so nothing new has to be learnt at 70.</p></div>
          <div class="feature rise" style="--d:2"><div class="f-ico">🛡️</div><h3>Safety before cleverness</h3><p>Fixed rules decode the prescription and the family confirms every line. Nothing is guessed.</p></div>
          <div class="feature rise" style="--d:3"><div class="f-ico">🗣️</div><h3>Their language, their voice</h3><p>Charts and voice in nine Indian languages, with English shown alongside so the family can check.</p></div>
        </div>
      </section>
      ${DC.founderHTML ? DC.founderHTML() : ''}
      <section class="sec">
        <span class="eyebrow">What comes next</span>
        <h2 class="display2">The road ahead</h2>
        <ol class="timeline">
          <li><b>Now</b> Photograph or type the prescription, check every line, send it on WhatsApp. Voice in 9 languages.</li>
          <li><b>Next</b> Better reading of handwritten prescriptions, still confirmed by the family before anything reaches the chart.</li>
          <li><b>Then</b> Refill reminders before a course runs out, and printed charts at the chemist's counter.</li>
        </ol>
      </section>
      ${ctaStrip()}
      ${DC.contactHTML(false)}
    `);
  };

  DC.viewHow = function () {
    document.title = 'How DawaiCard works';
    DC.render(`
      ${pageHero('⚙️', 'How it works', 'From doctor\'s shorthand to <span class="hl">a chart your parent can follow.</span>', 'Three steps for you, one tap for your parent. Here is exactly what happens, with no magic.', 'teal', 'assets/elders-couple.jpg')}
      <section class="sec">
        <div class="grid-2">
          <div class="feature rise" style="--d:1"><div class="f-num">1</div><h3>Photo or typing, your choice</h3><p>Snap the prescription and it is read on your phone (the photo is never uploaded), or type the lines yourself. Either way, the lines land in one box you can fix.</p></div>
          <div class="feature rise" style="--d:2"><div class="f-num">2</div><h3>It reads shorthand with fixed rules</h3><p>"1-0-1" always means one in the morning and one at night. "HS" always means bedtime. The same line always gives the same answer.</p></div>
          <div class="feature rise" style="--d:3"><div class="f-num">3</div><h3>You confirm every medicine</h3><p>A chart cannot be created until each line is ticked as matching the paper. Unclear lines are flagged in plain words.</p></div>
          <div class="feature rise" style="--d:4"><div class="f-num">4</div><h3>The chart lives in the link</h3><p>The medicine list is packed into the part of the link after "#", which browsers never send to a server.</p></div>
          <div class="feature rise" style="--d:5"><div class="f-num">5</div><h3>The voice is your phone's own</h3><p>Phones read the chart aloud with their built-in voice, so nothing is uploaded. Some laptop browsers use an online voice instead, which sends the words being read to Google or Microsoft.</p></div>
        </div>
      </section>
      <section class="sec"><span class="eyebrow">What it understands</span><h2 class="display2">Prescription shorthand, decoded</h2><div class="card">${DC.shorthandTable()}</div></section>
      <section class="sec"><span class="eyebrow">What it will not do</span>
        <div class="grid-3">
          <div class="feature soft"><div class="f-ico">💊</div><p>Suggest a medicine, change a dose, or say whether two medicines are safe together.</p></div>
          <div class="feature soft"><div class="f-ico">✍️</div><p>Read very messy handwriting reliably. The photo reader works best on printed or neat prescriptions, and you still check every line.</p></div>
          <div class="feature soft"><div class="f-ico">⏰</div><p>Send alarms yet. The WhatsApp link and the fridge chart are the reminder for now.</p></div>
        </div>
      </section>
      ${ctaStrip()}
    `);
  };

  DC.viewSafety = function () {
    document.title = 'Safety · DawaiCard';
    DC.render(`
      ${pageHero('🛡️', 'Our safety promise', 'A medicine chart is only useful <span class="hl">if a family can trust it.</span>', 'These are the rules DawaiCard is built on. They are not settings; they cannot be turned off.', 'green', 'assets/pill-organizer.jpg')}
      <section class="sec">
        <div class="grid-2">
          <div class="feature rise" style="--d:1"><div class="f-ico">📝</div><h3>We only re-format what the doctor wrote</h3><p>DawaiCard never suggests a medicine, a dose, or whether two medicines are safe together.</p></div>
          <div class="feature rise" style="--d:2"><div class="f-ico">✅</div><h3>You check every line first</h3><p>A chart cannot be created until you tap "Matches the prescription" on every medicine.</p></div>
          <div class="feature rise" style="--d:3"><div class="f-ico">💬</div><h3>When something is unclear, we say so</h3><p><i>"The prescription says once a day but not when. I've put it in the morning. Change it if the doctor said a different time."</i></p></div>
          <div class="feature rise" style="--d:4"><div class="f-ico">🔢</div><h3>Numbers are never guessed</h3><p>"Amaryl 2 OD" means the 2 mg tablet, not two tablets, so a bare number always stays part of the name.</p></div>
          <div class="feature rise" style="--d:5"><div class="f-ico">📅</div><h3>Old charts are easy to spot</h3><p>Every chart shows when it was last updated, and courses show "day 2 of 5" or "course finished".</p></div>
          <div class="feature rise" style="--d:6"><div class="f-ico">💉</div><h3>Risky lines get extra warnings</h3><p>Injections, insulin units and eye drops written with OD/OS/OU are flagged for a careful second look.</p></div>
        </div>
        <div class="note">See a decoding mistake? <a href="#/feedback">Tell us</a> and we will fix the rule for everyone.</div>
      </section>
      ${ctaStrip()}
    `);
  };

  DC.viewPrivacy = function () {
    document.title = 'Privacy · DawaiCard';
    DC.render(`
      ${pageHero('🔒', 'Privacy', 'Your parent\'s medicine list <span class="hl">never reaches our servers.</span>', 'Here is everything DawaiCard stores, where, and why. It fits on one screen.', 'navy', 'assets/elder-father.jpg')}
      <section class="sec">
        <div class="grid-2">
          <div class="feature rise" style="--d:1"><div class="f-ico">📱</div><h3>On your phone</h3><p>Charts you make are saved in this browser so you can edit them later. Clearing the browser removes them.</p></div>
          <div class="feature rise" style="--d:2"><div class="f-ico">🔗</div><h3>Inside the link</h3><p>The list travels after the "#" in the link, which browsers never send to a server. Anyone you forward it to can read it, so share it with family only.</p></div>
          <div class="feature rise" style="--d:3"><div class="f-ico">🔊</div><h3>Voice</h3><p>Read aloud by the voice built into your phone, so nothing is recorded or uploaded. If a laptop browser has no built-in voice for the language, it may use its own online voice, which sends the words being read out to Google or Microsoft to make the sound.</p></div>
          <div class="feature rise" style="--d:4"><div class="f-ico">📊</div><h3>Anonymous counts</h3><p>We count events like "a chart was made" with the channel the link came from. Never medicine names, never personal details.</p></div>
          <div class="feature rise" style="--d:5"><div class="f-ico">📝</div><h3>Forms</h3><p>Interview and feedback answers are stored only if you choose to send them. Your name is optional.</p></div>
          <div class="feature rise" style="--d:6"><div class="f-ico">🚫</div><h3>Never</h3><p>No AI service, no ads, no login, no selling of data. Fonts load from Google Fonts and the photo reader's engine from a public code library (jsDelivr); neither receives your medicine list or photo.</p></div>
        </div>
      </section>
      ${DC.contactHTML(false)}
    `);
  };

  DC.viewHelp = function () {
    document.title = 'Help · DawaiCard';
    DC.render(`
      ${pageHero('💬', 'Help', 'Stuck somewhere? <span class="hl">Most answers are here.</span>', 'And if not, a real person is one message away.', 'violet', 'assets/elder-smile.jpg')}
      <section class="sec faq2 faq-page">
        ${(DC.FAQ || []).map((q) => '<details><summary>' + esc(q[0]) + '</summary><p>' + esc(q[1]) + '</p></details>').join('')}
        <details><summary>How do I install a voice on Android?</summary><p>Settings → System (or Accessibility) → Text-to-speech output → Google → the settings gear → Install voice data → choose the language.</p></details>
        <details><summary>The doctor changed a dose. What now?</summary><p>Open your chart, tap Edit medicines, change the line, confirm it and send the new link. The chart shows its updated date, so the family can tell which one is current.</p></details>
      </section>
      ${DC.contactHTML(false)}
    `);
  };
})(window.DC);
