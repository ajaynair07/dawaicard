/* The home-page "video": an animated, narrated story. Captions are always on; the narration
   uses the phone's own voice, the same one a parent will hear. */
(function (DC) {
  'use strict';

  const SCENES = [
    {
      art: '<div class="sc-map"><div class="sc-city"><span class="big">👩🏽‍💻</span><b>Neha · Pune</b></div><div class="sc-line"><span>700 km</span></div><div class="sc-city"><span class="big">👵🏽</span><b>Maa · Indore</b></div></div>',
      en: 'Neha lives in Pune. Her mother, 67, lives on her own in Indore and takes five medicines a day.',
      hi: 'नेहा पुणे में रहती है। उसकी सड़सठ साल की माँ इंदौर में अकेली रहती हैं और रोज़ पाँच दवाइयाँ लेती हैं।'
    },
    {
      art: '<div class="sc-rx"><div class="paper"><div class="hand rxmark">℞</div><div class="hand">Tab Telma 40 &nbsp;1-0-1 PC</div><div class="hand">Glycomet 500 &nbsp;BD</div><div class="hand">Atorva 10 &nbsp;HS</div></div><span class="big q">👵🏽<em>?</em></span></div>',
      en: 'The doctor writes in English shorthand. Her mother cannot read it.',
      hi: 'डॉक्टर अंग्रेज़ी के छोटे निशानों में लिखते हैं। माँ उसे पढ़ नहीं पातीं।'
    },
    {
      art: '<div class="sc-call"><span class="big ring">📞</span><div class="clock">9:00 PM 🌙</div><div class="miss">✕ old dose, two nights</div></div>',
      en: 'So Neha calls every night. Last month a changed dose was missed for two days.',
      hi: 'इसलिए नेहा हर रात फ़ोन करती है। पिछले महीने बदली हुई दवाई दो दिन छूट गई।'
    },
    {
      art: '<div class="sc-check"><div class="mini-phone"><div class="ln">Telma 40 <i>✓</i></div><div class="ln">Glycomet 500 <i>✓</i></div><div class="ln">Atorva 10 <i>✓</i></div></div></div>',
      en: 'Now she snaps the prescription in DawaiCard and checks every line it read.',
      hi: 'अब नेहा पर्ची की फ़ोटो DawaiCard में लेती है और हर लाइन जाँचती है।'
    },
    {
      art: '<div class="sc-wa"><div class="bubble" lang="hi">माँ 🙏 आपकी दवाइयों का चार्ट 👇<u>dawaicard.vercel.app</u></div><div class="mini-phone parent"><div class="now" lang="hi">🌙 अभी: रात की दवाई</div><div class="listen"><span class="wave"><i></i><i></i><i></i><i></i></span> <span lang="hi">सुनिए</span></div></div></div>',
      en: 'Her mother taps the WhatsApp link and hears it in Hindi.',
      hi: 'माँ WhatsApp लिंक दबाती हैं और हिंदी में सुन लेती हैं।'
    },
    {
      art: '<div class="sc-done"><span class="big pop">✅</span><div class="taken" lang="hi">दवाई ले ली</div><div class="tag">Dawai ka time, hamesha sahi time.</div></div>',
      en: "She taps 'taken'. No app, no login, no guessing.",
      hi: 'वो "ले ली" दबाती हैं। न कोई ऐप, न लॉगिन, न अंदाज़ा।'
    }
  ];
  const lengthOf = (text) => Math.min(10000, Math.max(4500, text.length * 75));

  DC.mountStory = function (root) {
    if (!root) return;
    let lang = 'en';
    let i = 0;
    let playing = false;
    let sound = true;
    let timer = null;
    root.innerHTML = `
      <div class="sp-stage">
        ${SCENES.map((s, k) => '<div class="sp-scene" data-k="' + k + '">' + s.art + '</div>').join('')}
        <button type="button" class="sp-big" aria-label="Play the story"><span>▶</span></button>
      </div>
      <div class="sp-cap" aria-live="polite"></div>
      <div class="sp-note" hidden></div>
      <div class="sp-bar" aria-hidden="true">${SCENES.map(() => '<span><i></i></span>').join('')}</div>
      <div class="sp-ctrl">
        <button type="button" class="sp-btn sp-play" aria-label="Play">▶</button>
        <button type="button" class="sp-btn sp-sound" aria-pressed="true">🔊 Voice on</button>
        <div class="seg sp-lang"><button type="button" data-l="en" aria-pressed="true">English</button><button type="button" data-l="hi" aria-pressed="false">हिंदी</button></div>
      </div>`;
    const scenes = root.querySelectorAll('.sp-scene');
    const bars = root.querySelectorAll('.sp-bar i');
    const cap = root.querySelector('.sp-cap');
    const note = root.querySelector('.sp-note');
    const playBtn = root.querySelector('.sp-play');
    // Some devices (many office laptops) ship without Indian voices. Say so instead of staying silent.
    const checkVoice = () => {
      const missing = sound && DC.TTS.supported && DC.TTS.voices.length > 0 && !DC.TTS.voiceFor(lang);
      note.hidden = !missing;
      if (missing) note.textContent = (lang === 'hi' ? 'This device has no Hindi voice installed, so the narration is silent here. Captions keep playing. On Android phones, iPhones and Chrome the Hindi voice plays.' : 'This device has no English voice installed, so the narration is silent. Captions keep playing.');
    };

    const show = (k) => {
      i = k;
      scenes.forEach((s, j) => s.classList.toggle('on', j === k));
      bars.forEach((b, j) => { b.style.transition = 'none'; b.style.width = j < k ? '100%' : '0%'; });
      cap.textContent = SCENES[k][lang];
      cap.setAttribute('lang', lang);
    };
    const runScene = () => {
      const ms = lengthOf(SCENES[i][lang]);
      const b = bars[i];
      b.style.transition = 'none';
      b.style.width = '0%';
      void b.offsetWidth;
      b.style.transition = 'width ' + ms + 'ms linear';
      b.style.width = '100%';
      if (sound) DC.TTS.speak([SCENES[i][lang]], lang);
      checkVoice();
      clearTimeout(timer);
      timer = setTimeout(() => {
        if (i + 1 >= SCENES.length) { stop(true); return; }
        show(i + 1);
        runScene();
      }, ms);
    };
    const play = () => {
      if (playing) return;
      playing = true;
      if (root.classList.contains('ended')) { root.classList.remove('ended'); show(0); }
      root.classList.add('playing');
      playBtn.textContent = '❚❚';
      playBtn.setAttribute('aria-label', 'Pause');
      runScene();
      DC.track('story_play');
    };
    function stop(ended) {
      playing = false;
      clearTimeout(timer);
      DC.TTS.stop();
      root.classList.remove('playing');
      playBtn.textContent = ended ? '↻' : '▶';
      playBtn.setAttribute('aria-label', ended ? 'Replay' : 'Play');
      const b = bars[i];
      b.style.transition = 'none';
      b.style.width = ended ? '100%' : '0%';
      if (ended) root.classList.add('ended');
    }

    root.querySelector('.sp-big').addEventListener('click', play);
    playBtn.addEventListener('click', () => (playing ? stop(false) : play()));
    root.querySelector('.sp-sound').addEventListener('click', (e) => {
      sound = !sound;
      e.currentTarget.setAttribute('aria-pressed', String(sound));
      e.currentTarget.textContent = sound ? '🔊 Voice on' : '🔇 Voice off';
      if (!sound) DC.TTS.stop();
    });
    root.querySelector('.sp-lang').addEventListener('click', (e) => {
      const b = e.target.closest('[data-l]');
      if (!b) return;
      lang = b.dataset.l;
      root.querySelectorAll('.sp-lang button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      cap.textContent = SCENES[i][lang];
      cap.setAttribute('lang', lang);
      checkVoice();
      if (playing) runScene();
    });
    show(0);
    DC.storyStop = () => { if (playing) stop(false); };
  };
})(window.DC);
