# DawaiCard

**The doctor's prescription, as a picture chart and a Hindi voice note your parent can follow.**

Live: https://dawaicard.vercel.app

## Who it is for

The son or daughter who looks after a parent's daily medicines. Prescriptions in India are written in English shorthand ("Tab Telma 40 1-0-1 PC x 30 days", "Atorva 10 HS"), and many parents cannot read them. DawaiCard turns those lines into a chart the parent can actually use. It opens on what to take right now, shows the pill colours, and reads everything out in their language. The parent needs no app and no login. They just tap a WhatsApp link.

## How it works

1. **Snap or type it.** Take a photo of the prescription (read on the phone with Tesseract.js, never uploaded) or type one medicine per line. DawaiCard reads 1-0-1, OD, BD, TDS, QID, HS, SOS, AC/PC, Hinglish ("khane ke baad", "subah", "5 din"), durations, weekly doses, syrups, drops, inhalers and insulin units.
2. **Check every line.** Each line is shown back in plain words. Nothing reaches the chart until the caregiver taps "Matches the prescription" on it. Unclear lines are flagged in plain language instead of being guessed.
3. **Send on WhatsApp.** The parent sees a "Now" card for the current time of day, taps ▶ to hear it, and ticks doses as taken. There is also a printable fridge chart.

Decoding uses fixed rules, not AI, so the same line always gives the same answer. A bare number is never turned into a tablet count ("Amaryl 2 OD" is the 2 mg tablet).

## Privacy

- The chart travels inside the link after `#`. Browsers never send that part to a server, so medicine lists are not stored anywhere but the family's phones.
- The voice is the phone's own text-to-speech.
- Anonymous counters (`/api/event`) record only an event name and the traffic source, never medicine data.

## Run it

It is a static site with no build step. Open `index.html` in a browser, or deploy the folder to Vercel.

Optional, for the in-app interview and feedback forms and usage counts:

1. In Vercel, go to **Storage → Create → Blob**, choose public access, and connect it to the project. This adds `BLOB_READ_WRITE_TOKEN`.
2. Add an environment variable `ADMIN_KEY` with any long secret.
3. Redeploy. Answers and counts then appear at `/#/responses`.

Without a Blob store, the forms fall back to sending answers on WhatsApp.

Settings in `core.js` (`DC.CONFIG`): `feedbackWhatsApp` (number for contact buttons), `demoVideoId` (YouTube demo shown on the home page) and `founderNote`.

## Files

| File | What it does |
|---|---|
| `parser.js` | Prescription decoder (rules) |
| `views.js`, `chart.js`, `forms.js`, `main.js` | Screens, chart, research forms, router |
| `speech.js` | Readback text, voice script, text-to-speech player |
| `core.js` | Shared data, storage, share-link encoding, anonymous counters |
| `app.css`, `theme.js` | Styles, light and dark mode |
| `api/responses.js`, `api/event.js` | Vercel functions for form answers and usage counts |
| `deck.html` | Pitch deck |
| `docs/` | PRD, research kit, test report, launch kit |

Photos in `assets/` of elderly parents are from Wikimedia Commons under CC0 (public domain dedication): "An Indian elderly couple in front of the Indian Museum in Kolkata" by Billjones94, and "Old Indian woman with a sari" by Yolanda; "Pill Organizer With Vitamins And Medicines" by Stevepb; "Indian man standing in doorway" by Abhas Mishra and "Woman with bindi smiles" by Oriol Casas (both via Unsplash). The founder photo is Ajay's own.
