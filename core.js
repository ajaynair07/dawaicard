/* DawaiCard core: shared constants, helpers, storage and share-link encoding.
   Charts live in this device's localStorage. A shared chart travels inside the
   link after the "#", which browsers never send to a server. */
window.DC = window.DC || {};
(function (DC) {
  'use strict';

  DC.CONFIG = {
    // Contact channels shown in the Contact section, footer and the floating WhatsApp button
    whatsapp: '918892348892',
    phone: '+918892348892',
    phoneLabel: '+91 88923 48892',
    email: 'ajaynair1897@gmail.com',
    instagram: 'ajaynair001',
    facebook: 'ajaynair001',
    // WhatsApp number that receives form answers when the online response store is not set up
    feedbackWhatsApp: '918892348892',
    // Optional: YouTube video ID of a recorded demo (the part after "v="); embedded above the story player
    demoVideoId: '',
    founderName: 'Ajay',
    founderRole: 'Founder & Chief of Everything · Caregiver for my creators · AI Frontier Product Builder',
    founderPhoto: 'assets/ajay.jpg',
    founderNote: "I wanted my parents to stay independent, stay healthy and never feel like they're a burden. I wanted to know every dose was taken, even when I'm miles away. When no app felt simple enough for them, I stopped waiting and started building!!",
    tagline: 'Dawai ka time, hamesha sahi time.',
    taglineHi: 'दवाई का टाइम, हमेशा सही टाइम।'
  };

  DC.SLOTS = [
    { k: 'm', icon: '☀️', hi: 'सुबह', en: 'Morning' },
    { k: 'a', icon: '🌤️', hi: 'दोपहर', en: 'Afternoon' },
    { k: 'e', icon: '🌇', hi: 'शाम', en: 'Evening' },
    { k: 'n', icon: '🌙', hi: 'रात', en: 'Night' }
  ];

  DC.FOOD = {
    before: { hi: 'खाने से पहले', en: 'before food' },
    after: { hi: 'खाने के बाद', en: 'after food' },
    empty: { hi: 'खाली पेट', en: 'on an empty stomach' },
    with: { hi: 'खाने के साथ', en: 'with food' }
  };

  // g = grammatical gender of the Hindi unit word (changes "आधी/आधा", colour words)
  DC.FORMS = {
    tab: { en: 'Tablet', one: 'tablet', many: 'tablets', hi: 'गोली', g: 'f' },
    cap: { en: 'Capsule', one: 'capsule', many: 'capsules', hi: 'कैप्सूल', g: 'm' },
    syrup: { en: 'Syrup', one: 'spoon', many: 'spoons', hi: 'चम्मच', g: 'm' },
    drops: { en: 'Drops', one: 'drop', many: 'drops', hi: 'बूंद', g: 'f' },
    inhaler: { en: 'Inhaler / spray', one: 'puff', many: 'puffs', hi: 'पफ़', g: 'm' },
    inj: { en: 'Injection', one: 'injection', many: 'injections', hi: 'इंजेक्शन', g: 'm' },
    apply: { en: 'Cream / gel (apply)', one: 'application', many: 'applications', hi: 'लगाना है', g: 'm' },
    other: { en: 'Other', one: 'dose', many: 'doses', hi: 'खुराक', g: 'f' }
  };

  DC.COLORS = [
    { k: 'white', en: 'white', f: 'सफ़ेद', m: 'सफ़ेद', css: '#ffffff' },
    { k: 'yellow', en: 'yellow', f: 'पीली', m: 'पीला', css: '#fde047' },
    { k: 'orange', en: 'orange', f: 'नारंगी', m: 'नारंगी', css: '#fb923c' },
    { k: 'pink', en: 'pink', f: 'गुलाबी', m: 'गुलाबी', css: '#f9a8d4' },
    { k: 'red', en: 'red', f: 'लाल', m: 'लाल', css: '#ef4444' },
    { k: 'blue', en: 'blue', f: 'नीली', m: 'नीला', css: '#60a5fa' },
    { k: 'green', en: 'green', f: 'हरी', m: 'हरा', css: '#4ade80' },
    { k: 'brown', en: 'brown', f: 'भूरी', m: 'भूरा', css: '#a16207' }
  ];

  DC.DAYS = {
    mon: { en: 'Monday', hi: 'सोमवार' }, tue: { en: 'Tuesday', hi: 'मंगलवार' },
    wed: { en: 'Wednesday', hi: 'बुधवार' }, thu: { en: 'Thursday', hi: 'गुरुवार' },
    fri: { en: 'Friday', hi: 'शुक्रवार' }, sat: { en: 'Saturday', hi: 'शनिवार' },
    sun: { en: 'Sunday', hi: 'रविवार' }
  };

  DC.WHO = ['माँ', 'पापा', 'दादी', 'दादा', 'नानी', 'नाना'];

  DC.SAMPLE_TEXT = [
    'Tab Telma 40  1-0-1  after food  x 30 days',
    'Glycomet 500  BD  PC',
    'Atorva 10  HS',
    'Pantop 40  OD  before breakfast',
    'Dolo 650  SOS for fever'
  ].join('\n');

  // Exact wording shown to caregivers. Kept here so it can be reviewed and tested.
  DC.WARN = {
    name: "I couldn't find the medicine name on this line. Type it exactly as it is on the prescription.",
    timing: "I couldn't tell when to take this. Set Morning / Afternoon / Evening / Night below, or tick 'Only when needed'.",
    od: "The prescription says once a day but not when. I've put it in the morning. Change it if the doctor said a different time.",
    inj: 'This is an injection. Check the units and the timing against the prescription very carefully.',
    eye: "For eye drops, OD / OS / OU can mean right eye / left eye / both eyes, not 'once a day'. Check the prescription.",
    taper: "This line changes the dose over time (it says 'then'). DawaiCard shows one schedule per line, so split it into one line for each period."
  };

  const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
  DC.has = has;

  DC.esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => (
    { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  DC.fmtNum = (x) => {
    if (x === 0.25) return '¼';
    if (x === 0.5) return '½';
    if (x === 0.75) return '¾';
    if (x > 1 && x % 1 === 0.5) return Math.floor(x) + '½';
    return String(x);
  };

  DC.hiNum = (x, g) => {
    if (x === 0.25) return 'पाव';
    if (x === 0.5) return g === 'm' ? 'आधा' : 'आधी';
    if (x === 0.75) return 'पौना';
    if (x === 1.5) return 'डेढ़';
    if (x === 2.5) return 'ढाई';
    const words = ['शून्य', 'एक', 'दो', 'तीन', 'चार', 'पाँच', 'छह', 'सात', 'आठ', 'नौ', 'दस'];
    return Number.isInteger(x) && x >= 0 && x <= 10 ? words[x] : String(x);
  };

  DC.fmtDate = (ts) => {
    try { return new Date(ts).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); } catch (e) { return ''; }
  };

  DC.uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);

  DC.hash = (s) => {
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  };

  DC.toast = (msg) => {
    const t = document.createElement('div');
    t.className = 'toast';
    t.setAttribute('role', 'status');
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 3800);
  };

  const PREFIX = 'dawaicard.v1.';
  DC.store = {
    get(k, d) { try { const v = localStorage.getItem(PREFIX + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem(PREFIX + k, JSON.stringify(v)); } catch (e) { /* storage blocked or full */ } },
    del(k) { try { localStorage.removeItem(PREFIX + k); } catch (e) { /* ignore */ } }
  };
  DC.getCharts = () => DC.store.get('charts', []);
  DC.saveCharts = (list) => DC.store.set('charts', list);

  DC.newMed = () => ({
    raw: '', name: '', form: 'tab', dose: [0, 0, 0, 0], unitDose: false, food: '', days: null, ongoing: false,
    sos: false, each: 1, sosNote: '', bedtime: false, weekly: false, weekDay: '', color: '', amount: '', flags: [], confirmed: false
  });

  DC.hasTiming = (m) => m.sos || m.dose.some((x) => x > 0);

  // Medicines taken every day in slot i (as-needed and weekly ones are listed separately)
  DC.dailyMeds = (chart, i) => chart.meds.filter((m) => !m.sos && !m.weekly && m.dose[i] > 0);

  DC.warningsFor = (m) => {
    const w = [];
    if (!String(m.name || '').trim()) w.push(DC.WARN.name);
    if (!DC.hasTiming(m)) w.push(DC.WARN.timing);
    (m.flags || []).forEach((f) => { if (has(DC.WARN, f)) w.push(DC.WARN[f]); });
    return w;
  };

  // ---------- share links ----------
  function b64urlEncode(str) {
    const bytes = new TextEncoder().encode(str);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function b64urlDecode(s) {
    let b = String(s).replace(/-/g, '+').replace(/_/g, '/');
    while (b.length % 4) b += '=';
    const bin = atob(b);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    return new TextDecoder().decode(bytes);
  }

  function pack(c) {
    return {
      v: 1, w: c.who, l: c.lang, u: c.updated, c: c.created,
      m: c.meds.map((m) => [m.name, m.form, m.dose, m.food, m.days, m.ongoing ? 1 : 0, m.sos ? 1 : 0, m.sosNote,
        m.bedtime ? 1 : 0, m.color, m.amount, m.weekly ? 1 : 0, m.weekDay, m.unitDose ? 1 : 0, m.each || 1])
    };
  }

  // Links can be edited by anyone, so every field is validated and length-limited here.
  function unpack(p) {
    if (!p || p.v !== 1 || !Array.isArray(p.m)) throw new Error('Not a DawaiCard link');
    const str = (x, n) => String(x == null ? '' : x).slice(0, n);
    return {
      who: str(p.w, 40),
      lang: p.l === 'en' ? 'en' : 'hi',
      updated: Number(p.u) || Date.now(),
      created: Number(p.c) || Number(p.u) || Date.now(),
      meds: p.m.slice(0, 30).map((a) => {
        a = Array.isArray(a) ? a : [];
        const unitDose = !!a[13];
        const max = unitDose ? 100 : 10;
        const dose = (Array.isArray(a[2]) ? a[2] : []).concat([0, 0, 0, 0]).slice(0, 4)
          .map((x) => { const n = Number(x); return n > 0 && n <= max ? n : 0; });
        return {
          raw: '', name: str(a[0], 80), form: has(DC.FORMS, a[1]) ? a[1] : 'other', dose, unitDose,
          food: has(DC.FOOD, a[3]) ? a[3] : '',
          days: Number(a[4]) > 0 ? Math.min(365, Math.round(Number(a[4]))) : null,
          ongoing: !!a[5], sos: !!a[6], each: Number(a[14]) > 0 && Number(a[14]) <= 10 ? Number(a[14]) : 1, sosNote: str(a[7], 60), bedtime: !!a[8],
          color: DC.COLORS.some((c) => c.k === a[9]) ? a[9] : '',
          amount: str(a[10], 20), weekly: !!a[11], weekDay: has(DC.DAYS, a[12]) ? a[12] : '',
          flags: [], confirmed: true
        };
      })
    };
  }

  DC.encodeChart = (c) => b64urlEncode(JSON.stringify(pack(c)));
  DC.decodeChart = (s) => unpack(JSON.parse(b64urlDecode(s)));

  // src tags where the link was shared (utm_source), so usage can be counted per channel.
  DC.shareLink = (chart, src) => {
    const base = location.protocol === 'file:' ? location.href.split('#')[0].split('?')[0] : location.origin + '/';
    return base + '?utm_source=' + (src || 'whatsapp') + '&utm_medium=share#/c/' + DC.encodeChart(chart);
  };

  // First-touch traffic source for this visit, e.g. ?utm_source=society_group
  DC.source = () => {
    let s = '';
    try {
      s = new URLSearchParams(location.search).get('utm_source') || sessionStorage.getItem('dawaicard.src') || '';
      if (s) sessionStorage.setItem('dawaicard.src', s);
    } catch (e) { /* ignore */ }
    return String(s || 'direct').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40) || 'direct';
  };

  // Anonymous usage counter: only the event name and traffic source are sent. Never medicine data.
  DC.track = (e) => {
    try {
      if (location.protocol === 'file:') return;
      const body = JSON.stringify({ e, src: DC.source() });
      if (navigator.sendBeacon) navigator.sendBeacon('/api/event', new Blob([body], { type: 'application/json' }));
      else fetch('/api/event', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body, keepalive: true });
    } catch (err) { /* tracking must never get in the way */ }
  };

  DC.waLink = (chart, link) => {
    const who = chart.who || '';
    const msg = chart.lang === 'en'
      ? 'Hi ' + who + ',\nHere is your medicine chart 👇\nOpen the link and tap ▶ Listen.\n' + link
      : who + ' 🙏\nआपकी दवाइयों का चार्ट 👇\nलिंक खोलिए और ▶ सुनिए दबाइए।\n' + link;
    return 'https://wa.me/?text=' + encodeURIComponent(msg);
  };
})(window.DC);
