# DawaiCard: decoder test report

Ajay, 1 December 2026. HelloPM Buildathon, Cohort 53.

This report covers the prescription decoder in `parser.js`, which turns a typed line such as "Tab Telma 40 1-0-1 PC x 30 days" into a name, a dose for each time of day, food, duration and flags. The decoder uses fixed rules, no AI. Every decoded line is then checked by the caregiver on the check screen, so the decoder's job is to be right as often as possible and to say so clearly when it is not sure.

## How I tested

I wrote two sets of lines, ran them, compared each result with what I expected, fixed what was wrong, and ran them again.

- **Set A, 24 lines**, written to cover each rule at least once.
- **Set B, 20 lines**, written afterwards in a deliberately different and messier style: capitals, double dashes, em dashes, Hinglish, missing spaces ("tds x5days"), brackets.
- **A full prescription** with header lines (Name and Age, Dx, Rx, Adv, Review), to check that non-medicine lines are skipped.

A line passes when the medicine name, form, dose at each time of day, food instruction, duration, and as-needed, weekly and bedtime flags all match the expected value, and the right warning appears where one is expected.

**The honest limit.** Both sets were written by me, in the same session, with AI help. The person who wrote the rules also wrote the tests, so a pass mostly shows the rules do what I meant. It does not show they handle what real doctors write. The independent test is at the end.

## Results in one paragraph

Set A, first run: 23 of 24. Set B, first run: 18 of 20. The full prescription produced one empty medicine from a bare "Rx" line. After two code fixes and one deliberate change to an expected value, all 44 lines pass. While writing this report I re-ran the final code and looked at what the parent's chart actually shows, which found two problems the 44 of 44 does not capture (findings F1 and F2 below, both fixed on 1 December).

## Set A: 24 lines covering each rule

"Expected" is written as: name · when · food · duration · anything else. Morning, afternoon, evening and night are the four times of day on the chart.

| # | Line typed | Expected | First run | After fixes |
|---|---|---|---|---|
| A1 | Tab Telma 40  1-0-1  after food  x 30 days | Telma 40 · tablet, morning 1, night 1 · after food · 30 days | Pass | Pass |
| A2 | Glycomet 500  BD  PC | Glycomet 500 · morning 1, night 1 · after food | Pass | Pass |
| A3 | Atorva 10  HS | Atorva 10 · night 1 · bedtime badge | Pass | Pass |
| A4 | Pantop 40  OD  before breakfast | Pantop 40 · morning 1 · before food (breakfast gives the time, so no once-a-day warning) | Pass | Pass |
| A5 | Dolo 650  SOS for fever | Dolo 650 · only when needed, for fever (बुखार) | Pass | Pass, but see F1 |
| A6 | Augmentin 625 1 tab TDS x 5 days | Augmentin 625 · morning 1, afternoon 1, night 1 · 5 days | Pass | Pass |
| A7 | Syp. Cremaffin 15 ml HS | Cremaffin · syrup, 15 ml at night · bedtime | Pass | Pass |
| A8 | Thyronorm 50 mcg OD empty stomach morning | Thyronorm 50 mcg · morning 1 · empty stomach | Pass | Pass |
| A9 | Ecosprin 75 0-0-1 after dinner continue | Ecosprin 75 · night 1 · after food · ongoing | Pass | Pass |
| A10 | Vitamin D3 60k once a week x 8 weeks on Sunday | Vitamin D3 60k · once a week, Sunday · 56 days · kept out of the daily times | Pass | Pass |
| A11 | Inj Mixtard 30/70 20-0-10 units before food | Mixtard 30/70 · injection, 20 units morning, 10 units night · before food · injection warning | **Fail:** the name kept the word "units" | Pass |
| A12 | Pan D 1-0-0 AC x 2 weeks | Pan D · morning 1 · before food · 14 days | Pass | Pass |
| A13 | Cap. Omez 20 BD before meals x 15 days | Omez 20 · capsule, morning 1, night 1 · before food · 15 days | Pass | Pass |
| A14 | Tab Lasix 40 1/2-0-0 | Lasix 40 · morning ½ | Pass | Pass |
| A15 | Metformin 500mg 1 tab twice daily after meals | Metformin 500mg · morning 1, night 1 · after food | Pass | Pass |
| A16 | Amlodipine 5 mg once daily at night | Amlodipine 5 mg · night 1 (time given, so no once-a-day warning) | Pass | Pass |
| A17 | Shelcal 500 1 tab after lunch | Shelcal 500 · afternoon 1 · after food | Pass | Pass |
| A18 | Refresh Tears eye drops 1 drop QID | Refresh Tears · drops, 1 drop morning, afternoon, evening and night | Pass | Pass |
| A19 | Sorbitrate 5 mg SOS chest pain | Sorbitrate 5 mg · only when needed, for chest pain (सीने में दर्द) | Pass | Pass, but see F1 |
| A20 | 1. Tab Montair LC 0-0-1 | Montair LC · night 1 (the list number "1." is removed) | Pass | Pass |
| A21 | Telma 40 tab 1-0-1 | Telma 40 · morning 1, night 1 ("40 tab" is not read as 40 tablets) | Pass | Pass |
| A22 | Eye drop Moxicip 1 drop OD | Moxicip · drops, 1 drop morning · eye-drop OD warning | Pass | Pass |
| A23 | Tab Dolo-650 1-1-1 x 3 days after food | Dolo-650 · morning 1, afternoon 1, night 1 · after food · 3 days | Pass | Pass |
| A24 | Thyronorm 25 8 am empty stomach | Thyronorm 25 · morning 1 (8 am read as morning) · empty stomach | Pass | Pass |

**The A11 fix.** For insulin, the schedule is in units, so "20-0-10" is read as 20 units in the morning and 10 at night, never as tablets. The first run read the schedule correctly but left "units" in the name, so the parent would have seen "Mixtard 30/70 units". The fix: after an insulin schedule, always remove the word "units" (or "IU") from the line. The final output is "Mixtard 30/70 · morning 20 units, night 10 units · before food", with the warning "This is an injection. Check the units and the timing against the prescription very carefully."

## Set B: 20 messier lines in a different style

| # | Line typed | Expected | First run | After fixes |
|---|---|---|---|---|
| B1 | TAB. GLYCOMET-GP 1   1--0--1   (AFTER FOOD) | GLYCOMET-GP 1 · morning 1, night 1 · after food | **Fail:** the double-dash schedule was not read | Pass |
| B2 | T. Ecosprin AV 75/10  0-0-1 ×1 month | Ecosprin AV 75/10 · night 1 · 30 days | Pass | Pass |
| B3 | Tab Rosuvas 10mg - 0-0-1 - continue | Rosuvas 10mg · night 1 · ongoing | Pass | Pass |
| B4 | Cap Becosules 1 OD x 30d | Originally expected "Becosules". Changed to: Becosules 1 · capsule, morning 1 · 30 days · once-a-day warning | **Fail** against the original expected name | Pass, by the deliberate rule below (expected value changed, code not changed) |
| B5 | Tab. Azithral 500 — 1 tab once a day × 3 days | Azithral 500 · morning 1 · 3 days · once-a-day warning | Pass | Pass |
| B6 | Syrup Ascoril LS 5ml thrice daily | Ascoril LS · syrup, 5 ml morning, afternoon and night | Pass | Pass |
| B7 | Tab Telmikind-H 40 OD morning | Telmikind-H 40 · morning 1 | Pass | Pass |
| B8 | Ondem 4mg SOS (vomiting) | Ondem 4mg · only when needed, for vomiting (उल्टी) | Pass | Pass |
| B9 | Tab Calpol 650 1-1-1 khane ke baad 5 din | Calpol 650 · morning 1, afternoon 1, night 1 · after food · 5 days | Pass | Pass |
| B10 | Tab Nexpro 40 subah khali pet | Nexpro 40 · morning 1 · empty stomach | Pass | Pass |
| B11 | Inj Lantus 12 units at bedtime | Lantus · injection, 12 units at night · bedtime · injection warning | Pass | Pass |
| B12 | Tab Dytor 10 1/2 tab morning | Dytor 10 · morning ½ | Pass | Pass |
| B13 | Tab. Shelcal-HD 0-1-0 after lunch x 3 months | Shelcal-HD · afternoon 1 · after food · 90 days | Pass | Pass |
| B14 | Tab Pantocid DSR 1 tab BBF | Pantocid DSR · morning 1 · before food (BBF = before breakfast) | Pass | Pass |
| B15 | Budecort 200 inhaler 2 puffs BD | Budecort 200 · inhaler, 2 puffs morning and night | Pass | Pass |
| B16 | Tab Ativan 1mg HS SOS | Ativan 1mg · only when needed, at bedtime · kept out of the daily times | Pass | Pass |
| B17 | Tab Dolo 650 tds x5days | Dolo 650 · morning 1, afternoon 1, night 1 · 5 days | Pass | Pass |
| B18 | Tab Monocef-O 200 1-0-1 for 7 days | Monocef-O 200 · morning 1, night 1 · 7 days | Pass | Pass |
| B19 | Tab Ecosprin 75 after lunch daily | Ecosprin 75 · afternoon 1 · after food | Pass | Pass |
| B20 | 2 tabs Combiflam SOS for pain | Combiflam · only when needed, for pain (दर्द) | Pass | Pass on the decoded fields, but see F1 |

**The B1 fix.** Some prescriptions and some typists write "1--0--1". The schedule pattern now accepts one or more dashes (or plus signs) between the numbers, with or without spaces.

### The deliberate rule (B4)

"Cap Becosules 1 OD x 30d" gives the name "Becosules 1", with one capsule in the morning. I first marked this as a failure, because I expected the name "Becosules". I then decided to keep the behaviour and change the expected value instead.

The reason: on Indian prescriptions, a bare number after a brand name is very often a strength or part of the product name, not a count. "Amaryl 2 OD" means the 2 mg tablet, once a day, not two tablets. "Glycomet-GP 1" is a product. If the decoder learned to treat a bare number as a count, it would get Becosules right and put "2 tablets" on the chart for Amaryl, which is a dose the doctor never wrote. So DawaiCard never turns a bare number into a tablet count. It only reads a count when the line says so ("2 tabs", "1 tab", "½ tab"). When it guesses wrong in the safe direction, the caregiver sees "Becosules 1 · morning 1 capsule" on the check screen and can delete the "1" in two seconds.

## Full prescription with header lines

I typed a complete prescription with a name and age line, a diagnosis line, a bare "Rx" line, three numbered medicines, an advice line and a review line.

- **First run:** the header lines were skipped, but the bare "Rx" line was treated as a medicine and created an empty card.
- **Fix:** lines that are only "Rx" (or "℞") are now skipped. Separately, "Rx:" at the start of a medicine line, as in "Rx: Tab Telma 40 1-0-1", is removed before decoding.
- **Re-run on the final code while writing this report:** 3 medicines found (Telma 40, Glycomet 500, Atorva 10) and 5 lines skipped. The check screen lists the skipped lines ("I skipped 5 line(s) that don't look like medicines: ..."), so the caregiver can see nothing real was dropped.

## After fixes

44 of 44 lines pass, one of them (B4) by the deliberate rule above.

## Re-check while writing this report

I ran the unchanged `core.js`, `parser.js` and `speech.js` through a JavaScript engine on my laptop, without changing any app file, and printed the decoded fields, the English and Hindi read-backs and the parent chart's as-needed section. All 44 lines matched the "after fixes" column. Looking at the parent's chart, not just the decoded fields, found two real problems.

**F1. As-needed rows always showed "1". Fixed on 1 December.** In the "ज़रूरत पड़ने पर ही" section of the parent chart, every as-needed medicine showed a count of 1. For B20, "2 tabs Combiflam SOS for pain", the chart showed "1 Combiflam गोली, दर्द होने पर", although the prescription says 2. For A5 and A19, no count was written at all, but the chart still showed 1. The check-screen read-back ("Combiflam · only when needed (pain)") showed no count, so the caregiver never confirmed that number. This broke the promise that DawaiCard never guesses a dose. **What changed:** "2 tabs Combiflam SOS" now keeps the count of 2, which is shown with a stepper on the check screen, carried in the share link and spoken by the voice.

**F2. A tapering line was partly misread with no warning. Fixed on 1 December.** "Moxicip 1 drop 6 times a day x 1 week then 4 times x 1 week" came out as 1 drop four times a day for 7 days, with "6 times 1 week" left in the name. No warning appeared, and the leftover words in the name were the only clue. **What changed:** a tapering "... then ..." line now shows the warning asking to split it into one line per period: "This line changes the dose over time (it says 'then'). DawaiCard shows one schedule per line, so split it into one line for each period." Tapering itself is still not decoded, so each period is typed as its own line and checked like any other.

### Extra lines I probed while writing this report

These are not part of the 44. I ran them to see how the decoder behaves outside the rules I wrote for.

| Line typed | What DawaiCard produced | Verdict |
|---|---|---|
| Tab Amaryl 2 OD | Amaryl 2 · morning 1 tablet · once-a-day warning | Right, by the deliberate rule |
| Rx: Tab Telma 40 1-0-1 | Telma 40 · morning 1, night 1 | Right |
| Tab Thyronorm 50 | Thyronorm 50 · no time · timing warning | Safe: cannot be confirmed until a time is set |
| Tab Xyz 2-0-2 | Xyz · 2 tablets morning, 2 tablets night | Right |
| Tab Calpol 650 1 tab if fever | Name "Calpol 650 if fever" · no time · timing warning | Safe but clumsy: "if fever" is not read as as-needed |
| Inj Mixtard 30/70 20-0-10 | Mixtard 30/70 · 20 units morning, 10 units night · injection warning | Right, even without the word "units" |
| Moxicip eye drops 1 drop OS | Name "Moxicip OS" · no time · timing warning | Safe but clumsy: OS (left eye) is not decoded |
| Tab Crocin 1-1-1 x 3/7 | Crocin · morning, afternoon, night · 3 days | Right |
| Tab Xyz 1 stat | Name "Xyz 1 stat" · no time · timing warning | Safe: "stat" is not decoded |
| Tab Telma-H 40 1-0-0 | Telma-H 40 · morning 1 | Right: the "-H" suffix is kept |
| Tab Pan 40 1-0-0 30 min before breakfast | Name "Pan 40 30 min" · morning 1 · before food | Partly: "30 min" stays in the name |
| Tab Thyronorm 50 6 am | Thyronorm 50 · morning 1 | Right |
| Tab Ecosprin 75 alternate day | Name "Ecosprin 75 alternate day" · no time · timing warning | Safe: alternate days not supported |
| Tab Glycomet 500 1-0-1 half hour after food | Name "Glycomet 500 half hour" · morning 1, night 1 · after food | Partly: "half hour" stays in the name |
| Tab Shelcal 500 1 tab 2 pm | Shelcal 500 · afternoon 1 | Right |

The pattern is useful. When the decoder meets something it doesn't know, it usually fails safely: the unknown words stay in the name and, if no timing is left, the card blocks the chart until a person sets one. The dangerous case is F2, where a known word ("4 times") is found inside a line that means something more complicated, and the rest is quietly left in the name. Since the fix on 1 December, a line like this shows a warning.

## The independent test (next)

What I need: at least 20 lines typed from testers' real prescriptions, by people who have not seen my rules, through the feedback form and live sessions. For each line I will record whether the caregiver confirmed it without any change, what they changed, which rule caused it, and whether anything wrong reached the final chart.

| Measure | Status on 1 Dec |
|---|---|
| Testers, and what they did | Round 1 opens on 1 Dec. Testers use the live app and the in-app feedback form. |
| Real lines typed | Not run yet. Counted from the feedback form and the live sessions. |
| Lines confirmed with no edits | Not run yet. The target is below. |
| Lines needing a fix, and why | Logged per line once sessions start: the line, what was wrong, which rule. |
| Wrong lines that reached a final chart | Not run yet. The target is 0. |
| What broke that I did not predict | Not run yet. |

**Target, and its basis.** At least 85% of real lines confirmed with no edits, and zero wrong lines on a final chart. The basis: Set B, my own messier set, got 18 of 20 (90%) on its first run before fixes. Real lines, typed by a caregiver from a hard-to-read prescription, will be messier than lines I wrote myself, so I set the bar a little below that. With 20 lines each line is worth 5 percentage points, so 85% means no more than 3 lines needing a fix. It is a rough check, not a precise accuracy figure, and I will report the raw count next to the percentage.
