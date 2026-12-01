/* DawaiCard router and shared click handling for voice and "taken" buttons. */
(function (DC) {
  'use strict';

  DC.CURRENT = null; // { chart, lang, key, redraw } for the chart on screen

  function resetSpeaking() {
    document.querySelectorAll('.speaking').forEach((b) => {
      b.classList.remove('speaking');
      if (b.dataset.label) b.textContent = b.dataset.label;
    });
  }

  document.addEventListener('click', (ev) => {
    const b = ev.target.closest('[data-act="listen-all"], [data-act="listen-slot"], [data-act="taken"]');
    if (!b || !DC.CURRENT) return;
    const act = b.dataset.act;
    const L = DC.CURRENT.lang || DC.CURRENT.chart.lang;
    if (act === 'taken') {
      const slot = b.dataset.slot;
      const on = !DC.isTaken(DC.CURRENT.key, slot);
      DC.setTaken(DC.CURRENT.key, slot, on);
      if (on) DC.track('dose_taken');
      DC.justTaken = on ? slot : null;
      if (DC.CURRENT.redraw) DC.CURRENT.redraw();
      DC.justTaken = null;
      return;
    }
    if (b.classList.contains('speaking')) { DC.TTS.stop(); resetSpeaking(); return; }
    DC.TTS.stop();
    resetSpeaking();
    DC.track('voice_play');
    const lines = DC.speechLines(DC.CURRENT.chart, L, act === 'listen-slot' ? b.dataset.slot : null);
    b.dataset.label = b.textContent;
    b.classList.add('speaking');
    b.innerHTML = '<span class="wave" aria-hidden="true"><i></i><i></i><i></i><i></i></span> ' + DC.esc(DC.t ? DC.t(L, 'stop') : (L === 'hi' ? 'रोकिए' : 'Stop'));
    DC.TTS.speak(lines, L, resetSpeaking);
  });

  // Light / dark switch (the saved choice is applied in <head> by theme.js)
  function syncThemeBtn() {
    const btn = document.getElementById('theme-toggle');
    if (!btn) return;
    const dark = document.documentElement.getAttribute('data-theme') === 'dark';
    btn.textContent = dark ? '☀️' : '🌙';
    btn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', dark ? '#0b1220' : '#0f766e');
  }
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    DC.store.set('theme', next);
    syncThemeBtn();
  });
  syncThemeBtn();

  function route() {
    DC.TTS.stop();
    DC.CURRENT = null;
      (DC.demoTimers || []).forEach(clearTimeout);
      DC.demoTimers = [];
      if (DC.storyStop) { DC.storyStop(); DC.storyStop = null; }
      const raw = (location.hash || '#/').slice(1);
      const anchor = (raw.match(/#([\w-]+)$/) || [])[1] || '';
      const parts = raw.replace(/#[\w-]+$/, '').split('/');
    const page = parts[1] || '';
    const arg = parts.slice(2).join('/');
    document.body.setAttribute('data-page', page || 'home');
    switch (page) {
      case '': DC.viewHome(); break;
      case 'new': DC.viewNew(); break;
      case 'confirm': DC.viewConfirm(); break;
      case 'chart': DC.viewChart(arg); break;
      case 'c': DC.viewShared(arg, false); break;
      case 'sample': DC.viewShared('', true); break;
      case 'how': DC.viewHow(); break;
        case 'mission': DC.viewMission(); break;
      case 'safety': DC.viewSafety(); break;
      case 'privacy': DC.viewPrivacy(); break;
      case 'help': DC.viewHelp(); break;
      case 'interview': case 'feedback': DC.viewForm(page); break;
      case 'responses': DC.viewResponses(); break;
      default: DC.viewHome();
    }
      const target = anchor && document.getElementById(anchor);
      if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      else window.scrollTo(0, 0);
  }

  window.addEventListener('hashchange', route);
  DC.TTS.init();
  if (DC.renderFooter) DC.renderFooter();
  if (DC.renderFab) DC.renderFab();
  route();
})(window.DC);
