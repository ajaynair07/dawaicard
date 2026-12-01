# DawaiCard: product requirements

HelloPM Buildathon, Cohort 53. Ajay. Written 1 December 2026.

Live: https://dawaicard.vercel.app (the address may change). Code: https://github.com/ajaynair07/dawaicard

**Status on 1 December:** DawaiCard is live. The decoder tests, the photo-reader check and the language check are done, with the numbers in section 9. The first round with real caregivers opens on 1 December, so nothing in this document is presented as a user finding. Simulated rehearsal interviews are kept in a separate file (`simulated-research.md`) and are labelled as simulated on every item.

**One line:** DawaiCard turns a doctor's prescription into a picture chart and a Hindi voice note that an elderly parent can follow, sent as a WhatsApp link. No app, no login for the parent.

---

## 1. The person and the moment

### Who I am building for

My user is the adult son or daughter, roughly 25 to 45, who manages a parent's 3 to 8 daily medicines. They are often working, and quite often living in another city from the parent. They read English and can make sense of the prescription, slowly. They are the one the family calls when the doctor changes something.

The parent is not my user in the sense of someone who signs up. The parent is the person the output has to work for. They often cannot read English prescription shorthand such as "Telma 40 1-0-1 PC". They use WhatsApp, mostly to watch videos and listen to voice notes from family. Many will not install a new app, and even fewer will learn one.

**From my own home:** "My parents take medicines for sugar, BP, cholesterol and pain." (Ajay)

I picked the caregiver as the user because the caregiver is the one with the problem of translating, and the one who can be reached on WhatsApp and asked to try something. If I designed for the parent as the person entering data, I would be designing for the person least able to do it.

### The moment

The moment that matters is the hour after a doctor's visit, when there is a new or changed prescription and someone has to explain it. After that, there is a smaller daily moment: the parent standing at the kitchen shelf in the morning, wondering which strip is for now and whether they already took it.

### Design persona

> **Design persona.** A composite I use to design DawaiCard, and the same one used in the pitch deck. Neha is not a real interviewee.
>
> Neha, 34, lives in Pune. Her mother, 67, lives in Indore and takes five medicines a day. Last month the doctor changed the timing of two of them. Neha explained the change on a phone call, but two nights later her mother was still taking the old one at night, so the changed dose had been missed for two nights. Today Neha writes the list by hand and calls every evening.

Real caregiver stories will come from round 1, which opens on 1 December. They will be added to the test log after the first sessions, with permission and first names only.

### Why this matters to me

> "I wanted my parents to stay independent, stay healthy and never feel like they're a burden. I wanted to know every dose was taken, even when I'm miles away. When no app felt simple enough for them, I stopped waiting and started building!!"
>
> — Ajay, Founder & Chief of Everything · Caregiver for my creators · AI Frontier Product Builder

---

## 2. What families do today, and why it falls short

I looked at five things families already use. The one I most need to beat is also the cheapest: the handwritten chart.

**ChatGPT or another chatbot.** A caregiver can paste the prescription and ask what "1-0-1 PC" means, and it will usually explain it well. The trouble starts after that. The answer is for the caregiver, in a chat; the caregiver still has to turn it into something the parent can follow, which is the hard part. A chatbot can also misread shorthand and still sound completely sure, and the same question can get a slightly different answer the next time. For medicines, "usually right and always confident" is not a good combination. Finally, the parent's medicine list ends up sitting in someone's chat history. I take two things from this: people already trust a quick explanation, and the explanation alone is not the product.

**Reminder apps such as Medisafe or MyTherapy.** These are built for the person taking the medicine: install the app, add each medicine, answer the alarm. That is exactly the step that fails for a parent who struggles with English screens and new apps. In practice, the caregiver would have to set it up on the parent's phone in person, then stay on call when the alarm says something the parent doesn't understand. They are good at alarms, which DawaiCard does not have. Whether caregivers have actually tried one for a parent, and why they stopped or kept going, is part of round 1: the interview form asks what they use today, and "A reminder app" is one of the options.

**Reminders inside pharmacy apps.** Where they exist, they are tied to the order: what was bought, and when to reorder. They are about refills, not "what do I take now", and they go to whoever placed the order, which is usually the caregiver, not the parent. I am treating these as a refill tool, not a schedule tool, until a real user tells me otherwise.

**A handwritten chart on the fridge or a calendar page.** This is the strongest alternative and I want to say so plainly. It costs nothing, it is in the parent's own language, and it is right where the medicines are. It fails in three situations: when the caregiver lives in another city and cannot write it; when the prescription changes and the old chart stays up; and when the parent cannot read even Hindi comfortably. DawaiCard should feel like a better version of this chart, not a replacement for the habit, which is why it has a print button.

**The daily phone call.** Many caregivers call every evening and ask, "Did you take the medicines?" This works, and it also keeps people connected, which no product should try to replace. But it costs the caregiver time every day, it happens after the dose rather than at it, and the parent can say yes without being sure. It also does not scale to a medicine taken three times a day.

What these have in common is that none of them does the translation step for the parent and delivers it where the parent already is. The gap I am going after is narrow: from doctor shorthand to a picture and a voice in the parent's language, inside WhatsApp.

---

## 3. The one journey, and the aha moment

There is one journey, and I kept it to three screens on purpose.

**Screen 1, photograph it or type it as written.** The caregiver picks who the chart is for (माँ, पापा, दादी, दादा, नानी, नाना, or a typed name) and the language: Hindi, Marathi, Bengali, Tamil, Telugu, Gujarati, Kannada, Malayalam or English. Then they either take a photo of the prescription, which is read on the phone and turned into lines in the text box, or type the medicines one per line, exactly as written, for example "Tab Telma 40 1-0-1 after food x 30 days". Either way the lines land in one box the caregiver can fix before anything is decoded. There is a sample prescription, and a sample photo, for people who just want to see it work.

**Screen 2, check every line.** Each line becomes a card. The card shows the original line ("From: ..."), the decoded name, type, dose for each of the four times of day, food, bedtime, as-needed, weekly, duration and an optional pill colour, and then a read-back in English and in Hindi. The caregiver fixes anything that is wrong and taps "Matches the prescription" on each card. The button at the bottom says "Confirm 3 more to continue" until every card is ticked. Any edit removes the tick on that card.

**Screen 3, the chart.** The caregiver can Send on WhatsApp, Listen first, Print a fridge chart, Copy the link, or Edit medicines. There is also "See it as your parent will".

**The parent's view** opens from the WhatsApp link in the phone's browser. At the top is a big card for the current time of day, "अभी: सुबह की दवाई" (or the next time that has medicines, "अगली: रात की दवाई"). Each medicine is a large row with the count, the pill colour, a food badge such as "खाने के बाद", and a bedtime badge where it applies. Fixed courses show "दिन 2/5" and then "कोर्स पूरा". As-needed medicines sit in their own "ज़रूरत पड़ने पर ही" section and weekly ones in "हफ़्ते में एक बार", so neither can be mistaken for a daily tablet. Every time of day has a "▶ सुनिए" button and a "दवाई ले ली? यहाँ दबाइए" button, and there is "▶ पूरा दिन सुनिए" for the whole day. A switch between the chart's language and English sits at the top.

**The aha moment** is when the caregiver taps "Listen first" and hears their own typed shorthand come back as something their mother would understand. For the sample prescription, the real voice script the app produces is:

> नमस्ते माँ। यह आपकी दवाइयों का चार्ट है। सुबह की दवाई। Telma 40। एक सफ़ेद गोली, खाने के बाद। Glycomet 500। एक पीली गोली, खाने के बाद। Pantop 40। एक नारंगी गोली, खाने से पहले। रात की दवाई। ... ज़रूरत पड़ने पर ही: Dolo 650, बुखार होने पर। कोई भी शक हो, तो डॉक्टर से पूछिए।

The second aha, which I care about more, is on the parent's side: opening a link from their child and seeing only what to take right now, with a button that reads it aloud. I have not yet seen a parent open one. Round 1 opens on 1 December, and the feedback form asks the caregiver directly: "Did you send it to your parent or play the voice? What did they say or do?"

The home page and the deck say a chart takes about two minutes. That is a claim I have to check, not a result. Not yet measured: the feedback form asks this directly ("How long did it take?"), and in sessions I time it from opening the link to the finished chart. The photo reader itself took about 10 seconds on the printed sample prescription (section 9).

---

## 4. User stories

P0 means the pilot does not work without it. P1 means it is built and helps, but the pilot would survive without it. P2 means it was not planned for the pilot. Two P2 stories, photo reading and languages, were built on deadline day anyway, and the table marks them. The last column explains why each story sits above the one below it.

| # | Priority | Story | Built? | Why it sits above the next one |
|---|---|---|---|---|
| 1 | P0 | As a caregiver, I want to type the medicines exactly as the doctor wrote them, one per line, so that I don't have to translate "1-0-1 PC" myself. | Yes | Every other story uses the decoded lines, so without this there is nothing to check, show or speak. It comes first for that reason alone. |
| 2 | P0 | As a caregiver, I want every decoded line shown back to me in English and Hindi, and I want to confirm each one against the paper, so that a decoding mistake is caught by me before my parent sees it. | Yes | Fixed rules will still misread some real lines, and this step is what turns "usually right" into "checked by a person". It ranks above the warnings because the warnings only help if there is a confirmation step to act on them. |
| 3 | P0 | As a caregiver, I want DawaiCard to tell me in plain words when it is unsure (no name, no timing, once a day with no time, an injection, OD on eye drops, a dose that changes over time), and every chart to carry a safety line, so that I know exactly which line needs my attention. | Yes | A confirm screen where every card looks equally confident invites people to tap through it, and the warnings tell them where to look. It ranks above the parent's chart because a wrong chart is worse than no chart, so the stories that stop a wrong chart come before the ones that deliver one. |
| 4 | P0 | As a parent, I want to open one link and see what to take now, with big counts, pill colours, food and bedtime badges, and as-needed and weekly medicines kept apart, so that I can follow the schedule without reading English. | Yes | This is the value the parent actually receives. It ranks above the WhatsApp link because the same chart also works printed on the fridge, so the chart matters even when the link is not how it arrives. |
| 5 | P0 | As a caregiver, I want to send the chart as a WhatsApp link that opens without an app or login, so that my parent in another city gets it where they already are. | Yes | Sending ranks above the voice because the voice lives inside the link. If the link does not reach the parent's phone, there is nothing to play. |
| 6 | P0 | As a parent, I want to tap "▶ सुनिए" and hear my medicines in Hindi, for the whole day or just this time of day, so that I can follow it even if I cannot read. | Yes | It is the last P0 because the chart works on every phone, while the voice depends on the phone having a Hindi voice installed. It is still P0 because, for a parent who cannot read at all, the chart alone still needs someone to explain it. |
| 7 | P1 | As a parent, I want to tap "दवाई ले ली? यहाँ दबाइए" after each time of day, so that I can see later whether I already took the morning ones. | Yes | It is the top P1 because "did I already take it?" is the doubt I expect most often in the daily moment (to be checked in interviews). It is below every P0 because it only helps once the parent can read or hear the schedule. |
| 8 | P1 | As a caregiver, I want to edit the chart and send a new link when the doctor changes something, with an "Updated" date on every chart, so that the family knows which chart is current. | Yes | It ranks above printing because the moment of change is when confusion is highest, and an out-of-date chart is actively harmful. It ranks below the taken tick because it is needed once per change, not every day. |
| 9 | P1 | As a caregiver, I want to print a fridge chart, so that a parent who doesn't use the link, or a helper at home, still has the schedule. | Yes | It ranks above course badges because it serves a whole household, including people who never open WhatsApp links. It ranks below editing because a printed chart cannot be updated from another city. |
| 10 | P1 | As a parent, I want short courses to show "day 2 of 5" and then "course finished", so that I don't stop an antibiotic early or keep taking it after the course. | Yes | It ranks above pill colours because stopping or over-running a course is a real mistake the chart can prevent. It ranks below printing because it only applies to short courses, not the daily medicines. |
| 11 | P1 | As a caregiver, I want to set a pill colour for each medicine, so that my parent can match "the pink one at night" even without reading either script. | Yes | It ranks above the language switch because it helps the parent directly. It ranks below course badges because the caregiver has to know and set the colour by hand, so many charts will not have it. |
| 12 | P1 | As a family member, I want to switch the parent view between the chart's language and English, so that a relative who reads English can check the same chart. | Yes | It is last in P1 because the caregiver already picks the language when making the chart, so the switch mainly helps a second reader. |
| 13 | P2 | As a caregiver, I want to take a photo of the prescription instead of typing, so that making a chart takes less effort. | Yes, shipped on deadline day | I first ranked it P2 because typing is the biggest effort but a model can misread with confidence. I shipped it once I found a way to keep my safety rule: the photo is read on the phone with open-source OCR (Tesseract.js), only the text lines go into the same box, and they pass through the same fixed rules and the same check screen as typed lines. Nothing about the dose is decided by the reader. It sits above languages because typing effort hits every caregiver, while a language gap hits only some parents. |
| 14 | P2 | As a caregiver, I want the chart and voice in Marathi, Tamil, Telugu or Bengali, so that a parent who doesn't follow Hindi can use it. | Yes, 9 languages | It ranks above reminders because language is a hard blocker for a whole group of parents. I built Hindi, Marathi, Bengali, Tamil, Telugu, Gujarati, Kannada, Malayalam and English. None of the translations has had a native-speaker review yet, so every chart shows English beside each line and a caregiver can catch a bad translation. Native-speaker review of each language is a P0 before scaling. |
| 15 | P2 | As a parent, I want a reminder at the time of each dose, so that I don't have to remember to open the link. | No | It ranks above caregiver visibility because it helps the parent take the medicine, rather than helping the caregiver watch. It is below languages because reminders need an installed app or a server that knows the schedule, which breaks my "nothing stored" decision, so I want evidence first. |
| 16 | P2 | As a caregiver, I want to see whether my parent ticked "taken", so that I don't have to call every evening. | No | It ranks above tapering schedules because more families will ask for it. It is near the bottom because it needs a server copy of the parent's activity and probably a login, the two things I have avoided. |
| 17 | P2 | As a caregiver, I want tapering and alternate-day schedules ("6 times a day for a week, then 4 times"), so that eye-drop and steroid courses come out right. | No | It is last because the caregiver can work around it today by typing each phase as its own line. Since 1 December, any line with "then" shows a warning asking for exactly that (failure mode 8); decoding these schedules would remove the extra step. |

---

## 5. Scope

### In scope, and built

- The three screens above, plus the parent's view from the link.
- The decoder: 1-0-1, 1-1-1, 1-1-1-1, ½-0-½, 1/2, OD, BD/BID, TDS/TID, QID/QDS, HS, SOS/PRN, AC/PC, before/after food, breakfast, lunch or dinner, empty stomach, BBF, Hinglish (subah, raat, khane ke baad, khali pet, din), durations (x 5 days, 2 weeks, 1 month, 5/7), "continue", once a week on a named day, syrups in ml or tsp, drops, puffs, and insulin units (20-0-10 units). It skips header lines (Name, Age, Dx, Adv, Review, Rx) and tells the caregiver which lines it skipped.
- Parent view features: the "Now" card, voice per time of day and for the whole day, the taken tick, pill colours, food, bedtime and course badges, as-needed and weekly sections, and a switch between the chart's language and English.
- The photo reader: take or choose a photo, read in the phone's browser by Tesseract.js, an open-source text reader. The lines it finds go into the editable box; other text from the photo is listed separately and only added if the caregiver taps "+ Add".
- Chart and voice in nine languages: Hindi, Marathi, Bengali, Tamil, Telugu, Gujarati, Kannada, Malayalam and English.
- Print, copy link, edit and resend, delete from this phone.
- Light and dark mode, an FAQ and my founder note on the home page.
- Built-in research: a caregiver interview form (`/#/interview`), a feedback form (`/#/feedback`), a builder-only responses page (`/#/responses`) and an anonymous event counter. All four are live.

### Out of scope, on purpose

- **Suggesting, changing or checking doses.** DawaiCard re-formats what the doctor wrote. It will never say a dose is too high, or that two medicines clash.
- **Drug interaction checks and generic or brand substitution.** Both are clinical judgements that belong with the doctor or pharmacist.
- **Reading messy handwriting.** The photo reader works on printed and neat prescriptions. Handwritten scrawl usually comes out wrong, which is why every line still goes through the check screen.
- **Weight-based or child doses.** Children's prescriptions need dose maths I am not willing to automate.
- **Decoding tapering, alternate-day and "stat" schedules.** Lines with "then" get a warning asking for one line per period; alternate-day and "stat" lines get the timing warning.
- **Exact clock times per dose.** The chart uses four times of day, not "6:30 am".
- **Alarms, push notifications, SMS or WhatsApp bot messages.** The link and the fridge chart are the reminder for now.
- **Accounts, login, cloud sync across devices, and several caregivers editing one chart.**
- **A caregiver dashboard of the parent's taken ticks.** It needs a server copy of the parent's activity.
- **Refill reminders, ordering medicines, pharmacy or clinic integrations, ABHA or health-record links.**
- **Storing prescriptions on a server**, or any analytics that tie events to a person.
- **Any cloud AI service** for reading photos or decoding lines.
- **Native-speaker review of the languages.** All nine are built; none has had a native-speaker review yet, so English is shown beside every line meanwhile.
- **Native Android or iPhone apps.**
- **Teleconsultation, chat with a doctor, payments and ads.**

---

## 6. Key decisions, and what I rejected

### Fixed rules, not an AI model, for decoding

I chose plain rules for reading the shorthand, because the same line always gives the same answer, every rule can be listed on the "How it works" page, and when a rule is wrong I can find it and fix it. That is exactly what happened tonight with the Mixtard line (section 9). I rejected an LLM for the decoding step because it can misread shorthand and still sound sure, its answer can change between runs, it costs money per chart, and it would mean sending a parent's medicine list to a third-party server.

What this costs me: the rules only cover what I have thought of. When a line has something unexpected, the leftover words stay in the medicine name, or the card says it could not tell the timing. That is safe, but it means more manual fixing for messy lines. Photo reading, added on 1 December, follows the same principle. Tesseract.js, an open-source text reader, runs in the phone's browser and only turns the photo into text lines in the box; the photo is never uploaded. The caregiver compares those lines with the paper, the same fixed rules work out the doses, and the same check screen applies, so nothing the text reader guesses can reach the chart unseen.

### The chart travels inside the link, not in a database

The whole chart is packed into the part of the link after "#". Browsers never send that part to a server, so I never receive anyone's medicine list. I rejected a database because it would make me the holder of health data about strangers' parents, which brings logins, security work and obligations under India's data protection law that a pilot should not take on.

The flip side is real and I say it in the product. Anyone the link is forwarded to can read it. I cannot take back an old link after the prescription changes, which is why every chart shows an "Updated" date and the delete prompt says "Links you already sent will keep working." Links also get longer with more medicines. I measured 630 characters for the 5-medicine sample and 881 characters for an 8-medicine chart. WhatsApp carries these without trouble; I have not checked SMS.

### No login

A login screen is a wall for the parent, and an extra step before any value for the caregiver. Charts are saved in the caregiver's browser instead. The cost is that if the caregiver clears the browser or changes phone, their saved charts are gone (links already sent keep working), and Edit only works on the phone that made the chart. For a pilot I think that is the right trade.

### A WhatsApp link, not an app

Parents already open WhatsApp many times a day. Getting an app onto a parent's phone usually needs the caregiver to be there in person, which is the exact situation I am trying to help with. I rejected an app for the pilot. The cost is that I get no alarms and no push notifications, and I depend on whatever browser opens the link, which can be WhatsApp's own in-app browser or Chrome. That matters because the taken ticks are saved per browser.

### The phone's own text-to-speech, not a cloud voice

The voice uses the text-to-speech built into the phone. It is free, works without sending anything anywhere, and is available on most Android phones and iPhones. I rejected a paid cloud voice because it would cost money on every play and send medicine names to a server. I also considered letting the caregiver record their own voice, which would be warmer and more trusted. I rejected it for now because it must be re-recorded after every change and cannot be split by time of day. The cost of my choice: voice quality varies by phone, some phones have no voice installed for Hindi or another of the nine languages, and English brand names read by an Indian-language voice may sound odd. I have not heard it on testers' phones yet; the usability script records, for each tester, whether the voice played, on which phone and browser, and whether the brand names were understandable.

### A person confirms every line

The chart cannot be created until every card is ticked, and any edit removes the tick. I rejected a "confirm all" button and I rejected auto-confirming lines the rules feel sure about, because both would quietly bring back the risk the step exists to remove. The cost is more taps, especially with 8 medicines. The risk I still carry is rubber-stamping, where someone taps every button without looking at the paper. I will watch for that in every session (see the research kit).

### No alarms yet

Alarms need either an installed app or a server that sends messages at the right times, and both break the decisions above. For the pilot, the WhatsApp link and the fridge chart are the reminder, and the "How it works" page says so: "It does not send alarms yet. The WhatsApp link and the fridge chart are the reminder." If testers tell me the problem is remembering the time rather than knowing the medicine, alarms move up the list.

---

## 7. Failure modes

These are specific to how Indian prescriptions are written and how families use them. For each one: what goes wrong, how DawaiCard notices, and what it does. Where I quote an output, it comes from running the real decoder.

**1. "OD" on eye drops.** On eye drops, OD can mean right eye, not "once a day". When a line is drops and the rules read OD, the card shows: "For eye drops, OD / OS / OU can mean right eye / left eye / both eyes, not 'once a day'. Check the prescription." It still fills in one morning drop so the card is not empty, and the caregiver decides. "OS" and "OU" are not decoded; "Moxicip eye drops 1 drop OS" leaves "OS" in the name and shows the timing warning, which is safe but clumsy.

**2. A bare number that is a strength, not a count.** "Amaryl 2 OD" means the 2 mg tablet, not two tablets. "Glycomet-GP 1" is a product name. DawaiCard never turns a bare number into a tablet count; it keeps it in the name ("Amaryl 2 · morning 1 tablet") and the caregiver fixes it if needed. Counts are only read when the line says so ("2 tabs", "1 tab"). This is a deliberate rule, explained in section 9.

**3. Once a day with no time.** "OD" alone does not say morning or night. DawaiCard puts it in the morning and says: "The prescription says once a day but not when. I've put it in the morning. Change it if the doctor said a different time."

**4. Insulin units mistaken for tablets.** "20-0-10" would be 20 tablets in the morning if read like a tablet schedule. Schedule numbers above 4 are only allowed when the line is an injection or names an insulin brand, and then they are read as units. Every injection card shows: "This is an injection. Check the units and the timing against the prescription very carefully."

**5. Brand suffixes that change the medicine.** Telma, Telma-H and Telma-AM are different medicines. DawaiCard keeps whatever suffix is typed ("Telma-H 40") but cannot know if the caregiver dropped one while typing from a hard-to-read prescription. Detection: none automatic. Each card shows the original line next to the decoded one, the check screen asks the caregiver to keep the paper next to them, and the voice reads the name exactly as typed.

**6. As-needed medicines shown with a count nobody confirmed. FIXED on 1 December.** An independent second test run found that the parent chart always showed "1" in the "Only when needed" section, even when the line said "2 tabs Combiflam SOS for pain", and that the check screen never showed that number, so the caregiver never confirmed it. That broke the promise that DawaiCard never guesses a dose. Now the count is read from the line ("2 tabs ... SOS" keeps 2), shown on the check screen with a stepper so the caregiver confirms or changes it, carried in the share link, and spoken by the voice.

**7. Timing words the rules don't know.** "Calpol 650 1 tab if fever", "Ecosprin 75 alternate day" and "Xyz 1 stat" are not decoded. The leftover words stay in the name, dose stays empty, and the card says: "I couldn't tell when to take this. Set Morning / Afternoon / Evening / Night below, or tick 'Only when needed'." The chart cannot be made until the caregiver sets a time, so nothing wrong reaches the parent, but the name needs cleaning by hand.

**8. Tapering schedules partly misread. Warning added on 1 December.** The same independent second test run found that "Moxicip 1 drop 6 times a day x 1 week then 4 times x 1 week" came out as 1 drop four times a day for 7 days, with "6 times 1 week" left in the name and no warning. DawaiCard still shows one schedule per line, but any line containing "then", "taper", "reduce to" or "followed by" now shows: "This line changes the dose over time (it says 'then'). DawaiCard shows one schedule per line, so split it into one line for each period." Each period then becomes its own line and is checked like any other.

**9. Header lines read as medicines.** A bare "Rx" line used to create an empty medicine (fixed tonight). Lines starting with Name, Age, Dx, Adv, Review and similar are skipped, and the check screen says which ones: "I skipped 5 line(s) that don't look like medicines: ...", so the caregiver can see nothing real was dropped.

**10. The old chart stays in use after a change.** The parent may keep opening last month's link. Every chart shows "Updated: <date>", and the chart screen says: "Doctor changed something? Tap Edit medicines and send the new link. Every chart shows its "Updated" date, so the family can tell which one is current." I cannot switch off an old link; that is the price of storing nothing.

**11. No voice for the chosen language on the phone.** Some phones have no text-to-speech voice installed for Hindi or another of the nine languages. The app says, for Hindi: "Hindi voice is not installed on this phone. Android: Settings → Text-to-speech → Google → install it." If the browser has no speech at all: "इस ब्राउज़र में आवाज़ नहीं चल सकती। Chrome में खोलिए।" The chart still works without voice.

**12. A link that gets cut or edited.** If a long link is copied partly, or a forwarded message breaks it, the parent sees: "यह लिंक खुल नहीं रहा. This link seems broken or incomplete. Please ask your family to send it again." Because links can be edited by anyone, every field is checked and length-limited when the chart opens.

**13. Course days counted from the wrong day.** "Day 2 of 5" is counted from the day the chart was made, not the day the parent started. If the caregiver makes the chart three days after the visit, the badge runs three days late. Detection: none. A start-date field would fix it.

**14. The "Now" card at odd hours.** "Now" uses fixed windows: morning 4 am to 11 am, afternoon 11 am to 3 pm, evening 3 pm to 7 pm, night after that. A parent who has breakfast at 11:30 am will see the afternoon card. The full day is always visible below it.

**15. Taken ticks that don't follow the parent.** The tick is saved in the browser that opened the link. If the parent opens the link in WhatsApp's browser one day and Chrome the next, or the caregiver sends a new link after an edit, yesterday's ticks are not there. Ticks also reset every day by design.

**16. The photo reader misreads a line.** Shadows, folds and handwriting make text readers slip, for example reading "1-0-1" as "l-o-l". DawaiCard corrects the common slips in dose patterns, puts the lines it finds into the editable box rather than straight onto cards, lists other text from the photo separately, and says: "Compare them with the paper and fix anything the photo got wrong, then tap Read the prescription." The decoder and the check screen then run as usual. It has been verified on the built-in printed sample, not yet on real handwritten prescriptions.

---

## 8. Exact wording

I keep all user-facing words in the code in one place so they can be reviewed and tested. The tone rules are: speak as "I" on the caregiver side, say what is missing and what to do next, never say "error" or "invalid", never blame the user, and on the parent side use short, respectful Hindi (आप) and always point to the doctor or chemist when in doubt.

### Warnings on the check screen

| When | Exact words |
|---|---|
| No medicine name found | "I couldn't find the medicine name on this line. Type it exactly as it is on the prescription." |
| No timing found | "I couldn't tell when to take this. Set Morning / Afternoon / Evening / Night below, or tick 'Only when needed'." |
| OD with no time | "The prescription says once a day but not when. I've put it in the morning. Change it if the doctor said a different time." |
| Any injection | "This is an injection. Check the units and the timing against the prescription very carefully." |
| OD on eye drops | "For eye drops, OD / OS / OU can mean right eye / left eye / both eyes, not 'once a day'. Check the prescription." |
| A dose that changes over time ("then", "taper", "reduce to", "followed by") | "This line changes the dose over time (it says 'then'). DawaiCard shows one schedule per line, so split it into one line for each period." |
| Header lines skipped | "I skipped 2 line(s) that don't look like medicines: Name: ... · Dx: ..." |
| Nothing typed | "Type at least one medicine, one per line. Or tap "Use a sample prescription" to see how it works." |
| Confirming a card with no name | "Add the medicine name first." |
| Confirming a card with no timing | "Choose when to take it, or tick 'Only when needed', first." |
| Tapping Create with unchecked cards | "Check this one against the prescription, then tap the green button." |
| Create button while cards are unchecked | "Confirm 3 more to continue" |

### Photo reader

- While it loads: "Getting the photo reader ready. The first time takes about 10 seconds…"
- Lines found: "✅ Read 5 medicine line(s) from the photo and added them to the box below:", then "Compare them with the paper and fix anything the photo got wrong, then tap Read the prescription."
- Nothing found: "⚠️ I could not find lines that look like medicines. Try a sharper photo, flat on a table in good light, or add the lines yourself."
- Reader failed: "Could not read the photo: the photo reader could not load. Check the internet connection. You can still type the lines below."

### Safety lines

- On the home page: "DawaiCard only re-formats what the doctor wrote. It does not suggest medicines or doses. If anything is unclear, ask your doctor or pharmacist."
- Footer of every Hindi chart: "यह चार्ट डॉक्टर की पर्ची से बनाया गया है। कोई भी शक हो, तो डॉक्टर या केमिस्ट से पूछिए।"
- Footer of every English chart: "Made from the doctor's prescription. If anything is unclear, ask your doctor or pharmacist."
- Last line of every full voice note: "कोई भी शक हो, तो डॉक्टर से पूछिए।"

### Parent-side errors

- Broken link: "यह लिंक खुल नहीं रहा. This link seems broken or incomplete. Please ask your family to send it again."
- No voice for the chosen language (Hindi shown): "Hindi voice is not installed on this phone. Android: Settings → Text-to-speech → Google → install it."
- No speech in the browser: "इस ब्राउज़र में आवाज़ नहीं चल सकती। Chrome में खोलिए।" (English chart: "This browser cannot play the voice. Try Chrome.")

### The WhatsApp message the caregiver sends

Hindi chart: "माँ 🙏 / आपकी दवाइयों का चार्ट 👇 / लिंक खोलिए और ▶ सुनिए दबाइए। / <link>"

English chart: "Hi Papa, / Here is your medicine chart 👇 / Open the link and tap ▶ Listen. / <link>"

### Other caregiver messages

- Delete: "Delete this chart from this phone? Links you already sent will keep working."
- Chart missing on this phone: "Chart not found. It may have been made on another phone or deleted."
- Form could not be saved: "I couldn't save your answers online just now. Please send them on WhatsApp instead, it is one tap."

No tester has seen this wording yet; round 1 opens on 1 December. In each session I ask testers what they think each warning means. Any wording that is misunderstood gets rewritten, and the old and new text go into the test log.

---

## 9. Evaluation

Full line-by-line results are in `test-report.md`. The short version, with the reasoning:

**Set A, 24 lines written to cover each rule.** First run: 23 of 24. The failure was "Inj Mixtard 30/70 20-0-10 units before food", which kept the word "units" in the medicine name. I fixed it by always removing the units word after an insulin schedule.

**Set B, 20 messier lines written afterwards in a different style** (capitals, double dashes, em dashes, Hinglish, no spaces as in "tds x5days", brackets). First run: 18 of 20. "TAB. GLYCOMET-GP 1   1--0--1   (AFTER FOOD)" was not read because of the double dashes; I fixed it by accepting repeated dashes. "Cap Becosules 1 OD x 30d" gave the name "Becosules 1". I kept this on purpose. A bare number before OD is often a strength ("Amaryl 2 OD" means the 2 mg tablet, not two tablets), so DawaiCard never turns a bare number into a tablet count, and the caregiver fixes it on the check screen. I changed the expected value, with that reasoning, rather than the code. Getting this wrong the other way would put "2 tablets" on a parent's chart.

**A full prescription with header lines** (Name and Age, Dx, Rx, Adv, Review). Headers were skipped, but a bare "Rx" line created an empty medicine. I fixed it by skipping "Rx" lines. A re-run on the final code found the 3 medicines and listed the 5 skipped header lines.

**After fixes: 44 of 44**, one of them by the deliberate rule above.

**What this does not prove.** Both sets were written in the same session, by me, with AI help. The same mind wrote the rules and the tests, so the tests mostly check that the rules do what I meant, not that they handle what real doctors write.

**Independent second test run.** A separate review session, which had not written the rules or the first tests, re-ran the final code on all 44 lines plus extra probe lines, and checked what the parent's chart shows, not only the decoded fields. All 44 matched. It found two problems the 44 of 44 did not show: as-needed rows always displayed "1" (failure mode 6), and a tapering line was partly misread without a warning (failure mode 8). Both were fixed on 1 December. The run was independent of the build, but it used test lines, not real prescriptions.

**Photo reader.** On the live site it read all 5 medicine lines of a printed sample prescription in about 10 seconds, on the device, with Tesseract.js. It has not yet been tried on real or handwritten prescriptions.

**Languages.** Charts in all nine languages (hi, mr, bn, ta, te, gu, kn, ml, en) passed an automated render check with zero errors. That shows every screen draws correctly in each language. It does not show that the wording reads naturally or that every phone has a voice for it; native speakers are the next check.

**The real-prescription test, next.** I need at least 20 lines from testers' real prescriptions, typed or photographed, through the feedback form and live sessions, by people who have never seen my rules. For each line I will record whether the caregiver confirmed it without changing anything, what they changed, and whether anything wrong reached the final chart.

| Test | Status on 1 Dec |
|---|---|
| Decoder, my own 44 lines | Done: 44 of 44 after fixes, one by the deliberate rule |
| Independent second test run | Done: 2 problems found, both fixed on 1 Dec |
| Photo reader, printed sample | Done: 5 of 5 lines in about 10 seconds, on the device |
| Nine languages, automated render check | Done: zero errors |
| Usage counter and research forms | Live, with counts on `/#/responses` |
| Real caregivers and real prescriptions | Round 1 opens 1 Dec |
| Lines confirmed with no edits | Measured per line in sessions, and from the feedback form ("Was the decoded schedule right?") |
| Wrong lines reaching a final chart | Checked in every observed session; the gate is zero |

---

## 10. Metrics

Every target below is a target, not a result. Each has a stated basis and a way to measure it. One honest limit applies to all of them: the event counter is anonymous and has no user IDs, so it counts events, not people. For the first 10 users I will also track things by hand in the worksheet in `launch-kit.md`.

### Activation: does someone who arrives make a chart, and send it?

- **Measure:** `chart_created` divided by `home_view`, split by `utm_source`; then `share_whatsapp` divided by `chart_created`.
- **Basis:** these visitors are not random. They arrive from a personal message from me asking them to try it, so most come intending to make a chart. If a large share still does not finish, the typing or the check screen is too heavy. Sending is the real point; a chart that is made but never sent means the caregiver did not trust it, or the parent did not need it.
- **Target:** 40% of recruit-link visitors create a chart, and 60% of created charts are sent on WhatsApp. In moderated sessions, 7 of 10 testers finish without help. Below 25% creation, I stop recruiting and fix the flow first.
- **Gap:** `home_view` fires on every home page visit, so it overcounts people.

### Decode accuracy: does the decoder read real prescriptions correctly?

- **Measure:** lines confirmed with no edits, divided by lines typed, on real prescriptions. In live sessions I record this per line. In the feedback form, "Was the decoded schedule right?" gives a rougher signal. The app does not yet count edits made before confirming; a count-only event (no medicine data) is the next thing to add.
- **Basis:** on my own messier set, the first run got 18 of 20 lines (90%) before fixes. Real lines, typed by a tired caregiver from a hard-to-read prescription, will be messier than lines I wrote, so I set the bar a little below what I saw. With 20 lines, each line is 5 percentage points, so this is a rough signal, not a precise rate.
- **Target:** at least 85% of real lines confirmed with no edits (at most 3 of 20 needing a fix), and zero wrong lines reaching a final chart in observed sessions. The second number matters more than the first.

### Retention: does it get used after the first day?

- **Measure:** `dose_taken` events on days 2 to 7 compared with `parent_open`; `chart_edited` when a prescription changes; and a WhatsApp message to each caregiver on day 7 asking whether the parent still opens the link or uses the printed chart. The feedback form's 0 to 10 "How likely are you to use this the next time a prescription changes?" is a stated intent, which usually runs higher than real behaviour, so I read each answer and follow up on anything below 8.
- **Basis:** the chart is meant to be opened every day, so a week is long enough to see whether it is more than a novelty, and short enough for a pilot.
- **Target:** on day 7, at least 3 of the first 10 caregivers say the parent used the chart or link that week, and at least half of feedback answers are 8 or above.

### Referral: does it spread without me?

- **Measure:** `home_view` events with `utm_source=whatsapp` (people who opened a shared chart and then tapped "Make a chart for your parents"), and the day-7 question "Did you show or send DawaiCard to anyone else?".
- **Basis:** siblings and cousins usually share the work of a parent's medicines, so the natural spread is inside the family. If nobody passes it on, the problem may not feel shared, or the product may not feel safe to recommend.
- **Target:** 2 of the first 10 caregivers pass it on without being asked.
- **Gap:** the caregiver's own "See it as your parent will" preview uses the same link, so it also counts as `parent_open` and can lead to a `home_view` from `whatsapp`. Live sessions are the cleaner measure.

### Parent use

- **Measure:** `parent_open` divided by `share_whatsapp`, and `voice_play` divided by `parent_open`.
- **Basis:** a link from your own child is very likely to be opened at least once; whether the voice gets played tells me if the voice is the reason it works.
- **Target:** 70% of sent charts opened at least once, and half of opens play the voice.

The usage counter and both research forms are live, and their counts show on the builder-only `/#/responses` page. Round 1 opens on 1 December, so there are no user numbers yet; the first figures will be read from that page after the first sessions and recorded with the date.

---

## 11. Privacy and safety

**What is stored where.** The medicine list lives in two places only: in the caregiver's own browser (so they can edit later), and inside the link they send, after the "#". Browsers do not send that part of a link to any server, so DawaiCard's server never receives it. The taken ticks are stored only in the browser that opened the parent's link. The voice is the phone's own text-to-speech, so no text or audio is sent anywhere. A prescription photo is read inside the phone's browser and never uploaded. The first time, the photo reader downloads its own engine and English language files from a public code library (jsDelivr), and the site's fonts come from Google Fonts; neither receives the photo or the medicine list.

**What I do collect.** The event counter receives an event name and a traffic source such as `society_group`, and nothing else. It never receives medicine names, doses, the parent's name or the chart. The research forms are separate and opt-in. They ask for a first name or initials only as an optional field, require a consent tick with the words "I agree that my answers (without my name) can be used in a HelloPM Buildathon student project.", and are stored in a Vercel Blob store that only I can read through the responses page, with a key. If the store is not connected, answers go to me on WhatsApp instead, with one tap.

**What the user must know.** Anyone the link is forwarded to can read the chart. The FAQ says this directly: "Anyone you forward the link to can read it, so share it only with family." In sessions, testers should cover the patient's name on the paper, and I never photograph a prescription.

**Safety.** DawaiCard does not give medical advice. It does not suggest medicines, change doses or check interactions, and it says so on the home page, in the "How it works" page, at the bottom of every chart and at the end of every voice note. The real safety mechanism is not the disclaimer, it is the check screen: nothing reaches the chart until a person has matched every line to the paper. The open risk is a person who taps through without looking, which I will watch for in every session. The as-needed count problem found in testing (failure mode 6) was fixed on 1 December.

No doctor or pharmacist has reviewed the chart or the warning wording yet. I want that review before Phase 2 widens the pilot.

---

## 12. Cost

Today the cost per chart is zero. The site is static files on Vercel's free Hobby plan, decoding runs in the browser with no AI or API calls, the voice is the phone's own, and the forms and event counter fit within the free Blob tier for a pilot. Each event is one small serverless call. Vercel's Hobby plan is meant for non-commercial use, which fits a pilot; if DawaiCard ever charged money it would need a paid plan.

Photo reading follows the same rule. The photo is turned into text on the phone by open-source OCR (Tesseract.js, loaded only when someone taps "Take a photo"), so the cost stays zero and the image is never uploaded. The OCR only produces text lines; those lines go through the same decoder and the same check screen as typed lines.

If I later switch to a cloud AI model for handwriting, the cost per chart would be:

> cost per chart = (input tokens for the image and prompt × input price per token + output tokens × output price per token) × (1 + share of photos that need a retry)
>
> monthly cost = charts per month × cost per chart

I will fill in the prices from the provider's pricing page on the day I choose a model, and measure the token counts on real prescription photos rather than guessing them.

---

## 13. Go-to-market, and AARRR

**Who first.** People I can reach personally: my housing society's WhatsApp group, office friends, my college group and my family group, plus one local chemist who agrees to keep a QR code at the counter. Each channel gets its own link (`?utm_source=society_group` and so on, listed in `launch-kit.md`), so I can see which one actually produces charts, not just clicks.

**Why WhatsApp groups.** The product itself is shared on WhatsApp, so recruiting there tests the exact channel the chart travels in. The message is a personal ask, not an ad, because I need real prescriptions and honest feedback more than reach.

**Why a chemist.** The chemist counter is where many families get the prescription explained today ("yeh subah, yeh raat"). A QR there catches the moment right after a change. The risk is that a chemist sees it as a liability or a competitor, so I will ask, not assume. I have not asked one yet; the counter QR is planned for Phase 2, after round 1.

**AARRR, defined for this product**

| Stage | What it means here | How I see it |
|---|---|---|
| Acquisition | A caregiver opens DawaiCard from a channel link | `home_view` by `utm_source` |
| Activation | They create a chart and send it to the parent | `chart_created`, `share_whatsapp` |
| Retention | The parent keeps using it; the caregiver comes back when the prescription changes | `dose_taken` over days, `chart_edited`, day-7 message |
| Referral | Someone else in the family or friends starts making charts | `home_view` from `whatsapp`, day-7 question |
| Revenue | None in the pilot | Not measured |

On revenue, I am deliberately not guessing. Possible paths later include a chemist or clinic version that prints charts at the counter, or a paid family plan if reminders are added. I have no evidence anyone would pay, and I will not claim it.

---

## 14. Rollout

These are plans with numbers, not results.

**Phase 0, round 1 (opens 1 December).** 3 to 5 moderated sessions with people I know who manage a parent's medicines, using their real prescription with the name covered, plus 5 interview responses. Gate to move on: no wrong dose reaches a final chart in any observed session. Results will be added to the test log after the first sessions.

**Phase 1, week 1 (2 to 8 December).** 20 caregivers through the five channel links. Collect at least 20 real lines for the real-prescription decode test, typed and photographed. The as-needed count and the "then" warning were fixed on deadline day; next is a count-only event for edits made before confirming, and a photo-read accuracy measure (lines kept unchanged after OCR). Gate: at least 85% of real lines confirmed without edits, and at least half of the testers send a chart to a parent.

**Phase 2, weeks 2 to 4.** Up to 100 caregivers. QR codes at 2 chemists. Native-speaker review of the regional languages that testers actually pick. Day-7 follow-ups for everyone. Gate: at least 3 in 10 caregivers report the parent still using it on day 7.

**Phase 3, after a month.** Decide whether handwriting needs a cloud model, based on how often photo lines need fixing. Decide on reminders, based on whether testers say the problem is knowing the medicine or remembering the time.

---

## 15. Why not just ChatGPT?

ChatGPT can explain what "1-0-1 PC" means, and for a messy photo it may read more than my rules can. But it explains to the caregiver, not the parent; the caregiver still has to turn the answer into something their mother can follow. It can misread shorthand and still sound sure, and it may answer differently when asked again, which is a poor fit for doses. The parent's medicine list stays in a chat history. And it does not give the parent a "what to take now" card, a voice in their own language for each time of day or a taken tick on their own phone. DawaiCard is narrower on purpose: fixed rules that always give the same answer, a person who checks every line, and an output built for the parent rather than for the person asking.

---

## 16. AI build brief

DawaiCard was built with an AI coding agent (GitHub Copilot) that I directed. This is the brief I would give a coding agent to rebuild the core from scratch. It is under 250 words on purpose. The photo reader and the seven extra languages came later, on deadline day, and are not part of this core brief.

```text
Build "DawaiCard", a mobile-first web app in plain HTML, CSS and JavaScript
(no framework, no build step) for free Vercel hosting.

User: an adult child managing a parent's 3 to 8 daily medicines. The parent
can't read English shorthand but uses WhatsApp voice notes.

1. Choose who it is for (माँ, पापा, or a typed name) and Hindi or English.
   Type medicines one per line, exactly as written.
2. Decode each line with fixed rules, never an AI model: 1-0-1, OD, BD, TDS,
   QID, HS, SOS, AC/PC, food and Hinglish words, durations, weekly, syrups,
   drops, puffs, insulin units. Skip header lines. Show every line back in
   English and Hindi with editable fields. Block the chart until the caregiver
   taps "Matches the prescription" on every card; any edit removes the tick.
   Warn in plain words for: no name, no timing, OD without a time,
   injections, OD on eye drops.
3. Chart screen: Send on WhatsApp, Listen first, Print, Copy link, Edit.

Parent view: a "Now" card for the current time of day, big pill rows, food
and bedtime badges, course day count, separate as-needed and weekly
sections, Hindi voice via the phone's speechSynthesis, and a "taken" tick
saved only on that phone.

Privacy: pack the chart into the link after "#". No database, no login.
Count anonymous events (event name and utm_source only).

Never suggest a medicine or dose. Keep the decoder in one testable file.
```

**What the AI did, and what I decided.**

- The agent wrote the code: the screens, the CSS, the decoder's patterns, the voice script, the photo reader, the language files and the serverless functions. It also helped write the test lines and drafted these documents from my notes and test results. I reviewed what it produced.
- I chose the problem; the safety rules (no AI in the dose path, a person confirms every line, nothing stored on servers); the languages; the founder note; and the design direction. I also decided that the Becosules result is a deliberate rule rather than a bug (section 9).

---

## 17. Open questions

1. Will caregivers use the photo reader or type, and does the reader cope with real, partly handwritten prescriptions? The feedback question "Where did you hesitate or get stuck?" is where I expect to learn this.
2. Do caregivers actually check each line against the paper, or tap through? If they tap through, the check screen is not the safety step I think it is.
3. Who gives the medicine at home: the parent, the other parent, or a helper? If it is a helper, whose language should the chart use?
4. Does the Hindi voice work inside WhatsApp's own browser on common Android phones, and do brand names sound understandable?
5. Are four times of day enough, or do families need clock times, for example a thyroid tablet at 6 am, well before tea?
6. How should I handle old links after a prescription changes, given that I cannot switch them off?
7. Would a chemist be comfortable keeping a QR at the counter?
8. Do the eight non-English languages read naturally to native speakers, and do parents' phones have a voice for them? The interview form's language question tells me which to check first.
9. Does anyone read the safety line, and does it change what they do?

None of these is answered yet. Round 1 opens on 1 December, and each question maps to a question in the interview, the feedback form or the usability script.
