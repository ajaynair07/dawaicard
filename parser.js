/* DawaiCard prescription decoder.
   Plain rules, no AI: a line such as "Tab Telma 40 1-0-1 PC x 30 days" becomes
   name + dose per time of day + food + duration. The caregiver then checks every
   line on the next screen, so a wrong guess never reaches the parent unseen. */
(function (DC) {
  'use strict';

  const NUM = '(?:\\d+(?:\\.\\d+)?|½|¼|¾|1/2|1/4|3/4)';
  const SCHED = new RegExp(' (' + NUM + '(?: ?[-+]+ ?' + NUM + '){2,3})(?= )');
  const SCHED_SPLIT = / ?[-+]+ ?/;
  const COUNT = new RegExp(' (' + NUM + ') ?(tabs?|tablets?|caps?|capsules?|goli|golis)\\.?(?= )', 'i');
  const AMOUNT = new RegExp(' (' + NUM + ') ?(ml|mls|tsp|tbsp|teaspoons?|spoons?|chammach|drops?|boond|puffs?)\\.?(?= )', 'i');
  const UNITS = new RegExp(' (' + NUM + ') ?(units?|iu)(?= )', 'i');
  const UNIT_WORD = / (units?|iu)(?= )/i;
  const INSULIN = /\b(insulin|mixtard|lantus|huminsulin|humulin|novomix|novorapid|actrapid|basalog|glargine|tresiba|ryzodeg|humalog)\b/i;

  const FORM_RE = / (eye drops?|ear drops?|nasal drops?|nasal spray|tablets?|tabs?|t\.|capsules?|caps?|c\.|syp|syr|syrup|susp|suspension|injection|inj|drops?|gtt|ointment|oint|cream|gel|lotion|inhaler|inh|rotacaps?|respules?|sachet|powder)\.?(?= )/i;

  function formOf(word) {
    const w = word.toLowerCase().replace(/\.$/, '');
    if (/drop|gtt/.test(w)) return 'drops';
    if (/spray|inhaler|^inh$|rotacap|respule/.test(w)) return 'inhaler';
    if (/^(t|tabs?|tablets?)$/.test(w)) return 'tab';
    if (/^(c|caps?|capsules?)$/.test(w)) return 'cap';
    if (/^(syp|syr|syrup|susp|suspension)$/.test(w)) return 'syrup';
    if (/^(inj|injection)$/.test(w)) return 'inj';
    if (/oint|cream|gel|lotion/.test(w)) return 'apply';
    return 'other';
  }

  const DUR = [
    [/ (?:x|×|for) ?(\d+) ?\/ ?7(?= )/i, 1], // "x 5/7" = 5 days
    [/ (?:x|×|for) ?(\d+) ?(?:days?|d|din)\.?(?= )/i, 1],
    [/ (\d+) ?(?:days?|din)(?= )/i, 1],
    [/ (?:x|×|for) ?(\d+) ?(?:weeks?|wks?|wk|w|hafte|hafta)\.?(?= )/i, 7],
    [/ (\d+) ?(?:weeks?|wks?|hafte|hafta)(?= )/i, 7],
    [/ (?:x|×|for) ?(\d+) ?(?:months?|mths?|mth|m|mahine|mahina)\.?(?= )/i, 30],
    [/ (\d+) ?(?:months?|mahine|mahina)(?= )/i, 30],
    [/ (?:x|×) ?(\d+)(?= )/i, 1]
  ];
  const ONGOING = / (to continue|continue|cont\.?|ongoing|long ?term|life ?long|lifelong|chalu rakhein|chalu rakhe|chalu)(?= )/i;

  const SOS = / (s\.?o\.?s\.?|p\.?r\.?n\.?|only when needed|only if needed|as needed|when needed|if needed|if required|as required|when required|jab zarurat ho|zarurat ho to|zarurat par)(?= )/i;
  const CONDITIONS = '(chest pain|breathlessness|high fever|fever|headache|body ache|tooth ?ache|pain|acidity|gas|vomiting|nausea|loose motions?|diarrh?o?ea|constipation|cough|cold|sneezing|sleeplessness|insomnia|giddiness|dizziness|allergy|itching|wheezing|anxiety|high bp|high sugar|low sugar|swelling)';
  const SOS_NOTE = new RegExp(' (?:for|if|in case of|incase of|when)? ?' + CONDITIONS + '(?= )', 'i');

  const WEEKLY = / (once a week|once weekly|once in a week|weekly|every week|1 ?\/ ?week|per week|hafte mein ek baar|hafte me ek baar|hafte mein ek bar)(?= )/i;
  const WEEKDAY = / (?:on |every )?(monday|mon|tuesday|tues|tue|wednesday|wed|thursday|thurs|thur|thu|friday|fri|saturday|sat|sunday|sun)(?= )/i;

  const MEAL = '(breakfast|lunch|dinner|meals?|food|eating|khana|khane|khaana|khaane|nashta|nashte)';
  const BEFORE_MEAL = new RegExp(' (?:before|bef\\.?|pre) ' + MEAL + '(?= )', 'i');
  const AFTER_MEAL = new RegExp(' (?:after|aft\\.?|post) ' + MEAL + '(?= )', 'i');
  const WITH_MEAL = / with (breakfast|lunch|dinner|meals?|food|milk|khana|khane)(?= )/i;
  const BEFORE = / (a\.?c\.?|khane se pehle|khane se pahle|khaane se pehle|bbf)(?= )/i;
  const AFTER = / (p\.?c\.?|khane ke baad|khane ke bad|khaane ke baad)(?= )/i;
  const EMPTY = / (on an empty stomach|on empty stomach|empty stomach|khali pet|khaali pet|empty)(?= )/i;
  const mealSlot = (w) => (/breakfast|nashta|nashte/i.test(w) ? 0 : /lunch/i.test(w) ? 1 : /dinner/i.test(w) ? 3 : -1);

  const BEDTIME = / (h\.?s\.?|at bed ?time|bed ?time|before sleeping|before sleep|before bed|sone se pehle|sone se pahle|sote samay)(?= )/i;

  const FREQ = [
    ['qid', / (q\.?i\.?d\.?|q\.?d\.?s\.?|4 times(?: a day| daily)?|four times(?: a day| daily)?|char baar)(?= )/i],
    ['tds', / (t\.?d\.?s\.?|t\.?i\.?d\.?|thrice(?: a day| daily)?|3 times(?: a day| daily)?|three times(?: a day| daily)?|teen baar)(?= )/i],
    ['bd', / (b\.?d\.?|b\.?i\.?d\.?|twice(?: a day| daily)?|2 times(?: a day| daily)?|two times(?: a day| daily)?|do baar)(?= )/i],
    ['od', / (o\.?d\.?|q\.?d\.?|once(?: a day| daily)?|1 time(?: a day)?|one time(?: a day)?|daily|ek baar|roz)(?= )/i]
  ];

  const SLOT_WORDS = [
    [0, / (morning|morn|subah|subha|savere|sawere|breakfast|nashta|nashte|a\.?m\.?)(?= )/i],
    [1, / (afternoon|noon|lunch|dopahar|dopehar|dupahar)(?= )/i],
    [2, / (evening|eve|shaam|sham|snacks?)(?= )/i],
    [3, / (night|nite|raat|rat|dinner|p\.?m\.?)(?= )/i]
  ];
  const CLOCK = / (\d{1,2})(?::(\d{2}))? ?(am|pm|a\.m\.?|p\.m\.?)(?= )/i;
  function clockSlot(h, ap) {
    let hh = h % 12;
    if (/p/i.test(ap)) hh += 12;
    if (hh >= 4 && hh < 11) return 0;
    if (hh >= 11 && hh < 15) return 1;
    if (hh >= 15 && hh < 19) return 2;
    return 3;
  }

  const FILLER = / (to be taken|take|and|&|aur|then|at|a day|per day|in the|daily|each|every)(?= )/i;

  // Header lines on a prescription that are not medicines
  const NOT_MED = /^(date|name|patient|age|sex|gender|wt|weight|bp|pulse|diagnosis|dx|c\/o|complaints?|history|adv(ice)?|follow ?up|review|next visit|dr\.?|doctor|signature|sign|reg(istration)?\.? ?no|hospital|clinic|ph(one)?|mob(ile)?|uhid|ip ?no|op ?no)\b/i;

  function toNum(t) {
    t = String(t).trim();
    if (t === '½' || t === '1/2') return 0.5;
    if (t === '¼' || t === '1/4') return 0.25;
    if (t === '¾' || t === '3/4') return 0.75;
    const n = parseFloat(t);
    return isNaN(n) ? 0 : n;
  }

  function normAmount(n, u) {
    const x = toNum(n);
    const num = DC.fmtNum(x);
    u = u.toLowerCase();
    if (/^mls?$/.test(u)) return num + ' ml';
    if (/tsp|teaspoon/.test(u)) return num + ' tsp';
    if (/tbsp/.test(u)) return num + ' tbsp';
    if (/spoon|chammach/.test(u)) return num + (x === 1 ? ' spoon' : ' spoons');
    if (/drop|boond/.test(u)) return num + (x === 1 ? ' drop' : ' drops');
    if (/puff/.test(u)) return num + (x === 1 ? ' puff' : ' puffs');
    return num + ' ' + u;
  }

  function parseLine(raw) {
    const med = DC.newMed();
    med.raw = String(raw).trim().slice(0, 160);
    let s = med.raw
      .replace(/^\s*(?:\d{1,2}[.)]|[-*•])\s+/, '')
      .replace(/^\s*(?:rx|℞)(?:[\s.:-]+|$)/i, '')
      .replace(/[–—−]/g, '-')
      .replace(/[,;()[\]{}|]/g, ' ')
      .replace(/:(?=\s|$)/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    s = ' ' + s + ' ';

    // Find a pattern, optionally check it, and cut it out of the line.
    const take = (re, ok) => {
      const m = s.match(re);
      if (!m || (ok && !ok(m))) return null;
      s = s.slice(0, m.index) + ' ' + s.slice(m.index + m[0].length);
      return m;
    };
    const takeAll = (re, fn) => { let m; for (let g = 0; g < 6 && (m = take(re)); g++) fn(m); };

    const slots = new Set();
    const addMeal = (w) => { const i = mealSlot(w); if (i >= 0) slots.add(i); };
    let count = 0;
    let sched = null;
    let freq = '';
    let m;

    const insulin = INSULIN.test(s);
    const injLike = insulin || / inj(ection)?\.? /i.test(s);

    // Amounts and counts first, so "1 drop" or "2 tabs" are not mistaken for a form word.
    if ((m = take(AMOUNT))) {
      med.amount = normAmount(m[1], m[2]);
      med.form = /drop|boond/i.test(m[2]) ? 'drops' : /puff/i.test(m[2]) ? 'inhaler' : 'syrup';
    }
    if (injLike && (m = take(UNITS))) med.amount = DC.fmtNum(toNum(m[1])) + ' units';
    // A strength followed by "tab" ("Telma 40 tab") is not a count, hence the <= 4 check.
    if ((m = take(COUNT, (x) => toNum(x[1]) <= 4))) { count = toNum(m[1]); med.form = /cap/i.test(m[2]) ? 'cap' : 'tab'; }
    if ((m = take(FORM_RE))) med.form = formOf(m[1]);
    if (injLike) med.form = 'inj';

    // "1-0-1" style. Parts above 4 are only allowed for injections (insulin units, e.g. 20-0-10).
    m = take(SCHED, (x) => x[1].split(SCHED_SPLIT).every((p) => toNum(p) <= (injLike ? 100 : 4)));
    if (m) {
      const p = m[1].split(SCHED_SPLIT).map(toNum);
      sched = p.length === 3 ? [p[0], p[1], 0, p[2]] : [p[0], p[1], p[2], p[3]];
      if (injLike) {
        const saidUnits = !!take(UNIT_WORD);
        if (saidUnits || p.some((x) => x > 4)) { med.unitDose = true; med.amount = ''; }
      }
    }

    if (take(ONGOING)) med.ongoing = true;
    for (let k = 0; k < DUR.length; k++) {
      const d = take(DUR[k][0]);
      if (d) { med.days = Math.min(365, parseInt(d[1], 10) * DUR[k][1]) || null; break; }
    }

    if (take(SOS)) med.sos = true;
    if (take(WEEKLY)) {
      med.weekly = true;
      const w = take(WEEKDAY);
      if (w) med.weekDay = w[1].slice(0, 3).toLowerCase();
    }

    takeAll(BEFORE_MEAL, (x) => { med.food = 'before'; addMeal(x[1]); });
    takeAll(AFTER_MEAL, (x) => { med.food = 'after'; addMeal(x[1]); });
    takeAll(WITH_MEAL, (x) => { med.food = 'with'; addMeal(x[1]); });
    if (take(EMPTY)) med.food = 'empty';
    if ((m = take(BEFORE))) { med.food = 'before'; if (/bbf/i.test(m[1])) slots.add(0); }
    if (take(AFTER)) med.food = 'after';

    if (take(BEDTIME)) med.bedtime = true;
    for (let k = 0; k < FREQ.length; k++) { if (take(FREQ[k][1])) { freq = FREQ[k][0]; break; } }
    takeAll(CLOCK, (x) => slots.add(clockSlot(parseInt(x[1], 10), x[3])));
    SLOT_WORDS.forEach(([i, re]) => takeAll(re, () => slots.add(i)));
    if (med.sos && (m = take(SOS_NOTE))) med.sosNote = m[1].toLowerCase();
    for (let g = 0; g < 8 && take(FILLER); g++) { /* strip filler words */ }

    // Whatever is left is the medicine name and strength.
    med.name = s.replace(/ (?:x|×|-|\.|\/|\+)(?= )/g, ' ').replace(/\s+/g, ' ').trim()
      .replace(/^[-./]+|[-./]+$/g, '').trim().slice(0, 80);

    const c = count || 1;
    const fromSlots = () => { const d = [0, 0, 0, 0]; slots.forEach((i) => { d[i] = c; }); return d; };
    if (sched) med.dose = sched;
    else if (freq === 'qid') med.dose = [c, c, c, c];
    else if (freq === 'tds') med.dose = [c, c, 0, c];
    else if (freq === 'bd') med.dose = slots.size >= 2 ? fromSlots() : [c, 0, 0, c];
    else if (freq === 'od') {
      if (slots.size) med.dose = fromSlots();
      else if (med.bedtime) med.dose = [0, 0, 0, c];
      else { med.dose = [c, 0, 0, 0]; med.flags.push('od'); }
    } else if (slots.size) med.dose = fromSlots();
    else if (med.bedtime) med.dose = [0, 0, 0, c];
    else if (med.weekly) med.dose = [c, 0, 0, 0];
    if (med.bedtime && !sched && med.dose[3] === 0) med.dose[3] = c;

    if (med.form === 'inj') med.flags.push('inj');
    if (med.sos) med.each = count || 1;
    if (/\b(then|taper|tapering|reduce to|followed by)\b/i.test(med.raw)) med.flags.push('taper');
    if (med.form === 'drops' && freq === 'od') {
      med.flags = med.flags.filter((f) => f !== 'od');
      med.flags.push('eye');
    }
    return med;
  }

  DC.parseLine = parseLine;
  DC.parsePrescription = function (text) {
    const meds = [];
    const skipped = [];
    String(text || '').split(/\r?\n/).forEach((line) => {
      const t = line.trim();
      if (!t) return;
      const bare = t.replace(/^\s*(?:\d{1,2}[.)]|[-*•])\s+/, '');
      if (bare.length < 2 || /^(rx|℞)\.?:?$/i.test(bare) || NOT_MED.test(bare)) { skipped.push(t.slice(0, 60)); return; }
      meds.push(parseLine(t));
    });
    return { meds: meds.slice(0, 30), skipped };
  };
})(window.DC);
