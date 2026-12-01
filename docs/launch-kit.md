# DawaiCard: launch kit

Ajay, 1 December 2026. Everything here is ready to copy. Replace anything in `[brackets]` before sending.

Two rules for every message: it is a personal ask, not an ad, and it never asks anyone to send me a photo of a prescription. Testers type the lines themselves and keep the paper with them.

---

## 1. Channel links

Each channel gets its own link, so I can see which one actually produces charts. The app counts only `utm_source`; I keep `utm_medium=whatsapp` on all of them so the format never varies and I don't make mistakes while pasting.

| Channel | Home page (to try it) | Interview form | Feedback form |
|---|---|---|---|
| Housing society group | https://dawaicard.vercel.app/?utm_source=society_group&utm_medium=whatsapp | https://dawaicard.vercel.app/?utm_source=society_group&utm_medium=whatsapp#/interview | https://dawaicard.vercel.app/?utm_source=society_group&utm_medium=whatsapp#/feedback |
| Office friends | https://dawaicard.vercel.app/?utm_source=office_friends&utm_medium=whatsapp | https://dawaicard.vercel.app/?utm_source=office_friends&utm_medium=whatsapp#/interview | https://dawaicard.vercel.app/?utm_source=office_friends&utm_medium=whatsapp#/feedback |
| College group | https://dawaicard.vercel.app/?utm_source=college_group&utm_medium=whatsapp | https://dawaicard.vercel.app/?utm_source=college_group&utm_medium=whatsapp#/interview | https://dawaicard.vercel.app/?utm_source=college_group&utm_medium=whatsapp#/feedback |
| Family group | https://dawaicard.vercel.app/?utm_source=family_group&utm_medium=whatsapp | https://dawaicard.vercel.app/?utm_source=family_group&utm_medium=whatsapp#/interview | https://dawaicard.vercel.app/?utm_source=family_group&utm_medium=whatsapp#/feedback |
| Local chemist QR | https://dawaicard.vercel.app/?utm_source=chemist_qr&utm_medium=whatsapp | (not used at the counter) | https://dawaicard.vercel.app/?utm_source=chemist_qr&utm_medium=whatsapp#/feedback |

Notes:

- If the live address changes, replace `https://dawaicard.vercel.app` everywhere and re-make the QR.
- Source names must be lowercase letters, numbers, `_` or `-`. The app strips anything else.
- For the chemist QR, make the QR from the home page link above with any free QR maker, print it with one line under it: "डॉक्टर की पर्ची को माँ-पापा के लिए तस्वीर और आवाज़ में बदलिए। मुफ़्त।" Ask the chemist first; do not leave it without permission.
- Usage counts by source appear on `/#/responses` (needs the ADMIN_KEY).

---

## 2. Recruit messages for interviews

### English

> Hi [name], quick favour. I'm doing a product course (HelloPM) and building a small project for families who look after a parent's daily medicines.
>
> Do you help manage your mother's or father's medicines? If yes, could I ask you about 10 minutes of questions today or tomorrow, on a call? I'm not selling anything. I just want to understand how you handle it today, for example what you did the last time the doctor changed something.
>
> If a call is hard, this 5-minute form works too: [interview link for this channel]
>
> Thank you 🙏 Ajay

### Hindi

> नमस्ते [name] 🙏 एक छोटी-सी मदद चाहिए। मैं HelloPM में एक प्रोडक्ट कोर्स कर रहा हूँ और उन परिवारों के लिए एक छोटा प्रोजेक्ट बना रहा हूँ जो माता-पिता की रोज़ की दवाइयाँ सँभालते हैं।
>
> क्या आप अपने माँ या पापा की दवाइयाँ सँभालने में मदद करते हैं? अगर हाँ, तो क्या आज या कल 10 मिनट फ़ोन पर बात हो सकती है? मैं कुछ बेच नहीं रहा। बस यह समझना है कि आप अभी यह कैसे करते हैं, जैसे पिछली बार जब डॉक्टर ने दवाई बदली, तब आपने क्या किया।
>
> फ़ोन पर बात मुश्किल हो तो यह 5 मिनट का फ़ॉर्म भर दीजिए: [interview link for this channel]
>
> धन्यवाद, Ajay

### Group version (shorter, for society, college or family groups)

> Hi all 🙏 For my HelloPM project I'm talking to people who look after a parent's or grandparent's daily medicines. If that's you, could you fill this 5-minute form? It asks what you actually do today, nothing to buy. [interview link for this channel] Thank you! Ajay

> सभी को नमस्ते 🙏 अपने HelloPM प्रोजेक्ट के लिए मैं उन लोगों से बात कर रहा हूँ जो माता-पिता या दादा-दादी की रोज़ की दवाइयाँ सँभालते हैं। अगर आप ऐसा करते हैं, तो यह 5 मिनट का फ़ॉर्म भर दीजिए। कुछ ख़रीदना नहीं है, बस यह बताना है कि आप अभी क्या करते हैं। [interview link for this channel] धन्यवाद! Ajay

---

## 3. Recruit messages for testing

### English

> Hi [name], I've built a small free tool called DawaiCard. You type the medicines from your parent's prescription, exactly as the doctor wrote them ("Telma 40 1-0-1 PC"), check each line, and it makes a picture chart and a Hindi voice note you can send them on WhatsApp. No app or login for them.
>
> Could you try it with your parent's current prescription? It should take a few minutes. Keep the paper next to you and check every line. The medicine list is not stored on my server, it stays inside the link you send.
>
> [home link for this channel]
>
> After that, a 1-minute feedback form would help me a lot, especially where you got stuck. Thank you 🙏 Ajay

### Hindi

> नमस्ते [name] 🙏 मैंने DawaiCard नाम का एक छोटा, मुफ़्त टूल बनाया है। आप पर्ची की दवाइयाँ वैसे ही टाइप करते हैं जैसे डॉक्टर ने लिखी हैं ("Telma 40 1-0-1 PC"), हर लाइन जाँचते हैं, और यह माँ-पापा के लिए तस्वीर वाला चार्ट और हिंदी आवाज़ बना देता है, जो आप WhatsApp पर भेज सकते हैं। उन्हें कोई ऐप या लॉगिन नहीं चाहिए।
>
> क्या आप इसे अपने माँ या पापा की अभी वाली पर्ची से आज़मा सकते हैं? कुछ ही मिनट लगेंगे। पर्ची अपने पास रखिए और हर लाइन मिलाइए। दवाइयों की लिस्ट मेरे सर्वर पर नहीं जाती, वह आपके भेजे हुए लिंक के अंदर ही रहती है।
>
> [home link for this channel]
>
> उसके बाद 1 मिनट का फ़ीडबैक फ़ॉर्म भर दें तो बहुत मदद होगी, ख़ासकर यह कि आप कहाँ अटके। धन्यवाद, Ajay

---

## 4. Follow-up asking for the 1-minute feedback form

Send this a few hours after someone says they tried it, or the next morning.

> Thank you for trying DawaiCard 🙏 Could you spare 1 minute for this form? The most useful answer for me is where you hesitated or got stuck, even if it was small. [feedback link for this channel]

> DawaiCard आज़माने के लिए धन्यवाद 🙏 क्या 1 मिनट में यह फ़ॉर्म भर देंगे? मेरे लिए सबसे काम का जवाब यह है कि आप कहाँ रुके या अटके, चाहे बात छोटी ही हो। [feedback link for this channel]

### Day-7 check-in (for retention and referral)

> Hi [name], one week since you made the chart for [माँ / पापा]. Two quick questions: did they open the link or use the printed chart this week? And did you show DawaiCard to anyone else? A one-word answer is fine 🙏

> नमस्ते [name], चार्ट बनाए एक हफ़्ता हो गया। दो छोटे सवाल: क्या [माँ / पापा] ने इस हफ़्ते लिंक खोला या छपा हुआ चार्ट देखा? और क्या आपने DawaiCard किसी और को दिखाया? एक शब्द में जवाब भी चलेगा 🙏

---

## 5. 60-second demo video script

Record on a phone with screen recording, in portrait. Use the built-in sample prescription only. Never show a real prescription, a real parent's name or a real phone number. Speak slowly; the voice note in the middle should be heard clearly, so turn the volume up for that part.

| Time | On screen | Voice-over (Ajay) |
|---|---|---|
| 0 to 5 s | The sample line "Tab Telma 40 1-0-1 after food x 30 days" typed on screen | "If your parents can't read 'Telma 40, 1-0-1, PC', this is for you." `[AJAY, in your words: one optional line on who you made this for]` |
| 5 to 15 s | Home page, tap "Make a chart". Pick माँ and हिंदी. Tap "Use a sample prescription". | "You type the medicines exactly as the doctor wrote them. Or try the sample." |
| 15 to 30 s | Check screen. Before recording, add one extra line "Tab Amaryl 2 OD" under the sample so a warning appears (the sample alone shows none). Scroll through the cards, show the Hindi read-back, show the once-a-day warning on the Amaryl card, tap "Matches the prescription" on each, then "Create the chart". | "DawaiCard decodes every line with fixed rules, shows it back in English and Hindi, and nothing reaches the chart until you confirm each line against the paper." |
| 30 to 42 s | Chart screen. Tap "Listen first" and let the Hindi voice play for about 5 seconds. | (Let the app's voice play: "सुबह की दवाई। Telma 40। एक गोली, खाने के बाद।" If you set a pill colour on the check screen, it says the colour too, for example "एक सफ़ेद गोली".) |
| 42 to 52 s | Tap "Send on WhatsApp", show the message. Then open the parent view: the "अभी" card, tap "▶ सुनिए", tap "दवाई ले ली? यहाँ दबाइए". | "Your parent gets one WhatsApp link. It opens on what to take now, reads it out in Hindi, and they can tick it off." |
| 52 to 60 s | Home page with the safety line visible, then the address. | "No app, no login, and the medicine list is never stored on a server. It only re-formats what the doctor wrote. dawaicard.vercel.app" |

**To put it on the home page:** upload to YouTube as Unlisted, copy the ID after `v=` in the video address (for example, the part `abc123XYZ` in `youtube.com/watch?v=abc123XYZ`), and set `demoVideoId: 'abc123XYZ'` in `CONFIG` at the top of `core.js`. The home page then shows "Watch the 60-second demo" above the animated example. Optionally set `founderNote` in the same place to two lines in your own words.

---

## 6. First 10 users worksheet

Fill one row per person. Use initials only. "Lines clean" means lines confirmed without any edit. This sheet is where retention and referral are tracked by hand, because the event counter has no user IDs.

| # | Initials | Channel (utm) | Parent and city | Lives with them? | Medicines | Interview done? | Tested? | Chart made? | Sent to parent? | Parent opened / played voice? | Lines typed / lines clean | Where they got stuck | Reuse score (0 to 10) | Day-7: still used? | Day-7: told anyone? |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | [ADD REAL] | | | | | | | | | | | | | | |
| 2 | [ADD REAL] | | | | | | | | | | | | | | |
| 3 | [ADD REAL] | | | | | | | | | | | | | | |
| 4 | [ADD REAL] | | | | | | | | | | | | | | |
| 5 | [ADD REAL] | | | | | | | | | | | | | | |
| 6 | [ADD REAL] | | | | | | | | | | | | | | |
| 7 | [ADD REAL] | | | | | | | | | | | | | | |
| 8 | [ADD REAL] | | | | | | | | | | | | | | |
| 9 | [ADD REAL] | | | | | | | | | | | | | | |
| 10 | [ADD REAL] | | | | | | | | | | | | | | |

**Totals to copy into the PRD (section 10) when done:**

- Charts made: `[ADD REAL: n of 10]`
- Sent to a parent: `[ADD REAL: n of charts made]`
- Real lines typed, and lines clean: `[ADD REAL: clean / typed]`
- Wrong lines that reached a final chart: `[ADD REAL]`
- Still used on day 7: `[ADD REAL: n of 10]`
- Passed it on without being asked: `[ADD REAL: n of 10]`
- Best channel by charts made, not clicks: `[ADD REAL]`
