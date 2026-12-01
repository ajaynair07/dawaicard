/* Parent-facing words for each chart language.
   Every non-English chart also shows English under each heading, so the caregiver can check the meaning. */
window.DC = window.DC || {};
(function (DC) {
  'use strict';

  const L = {
    hi: {
      name: 'हिंदी', en: 'Hindi', tts: 'hi-IN',
      slotTitles: ['सुबह की दवाई', 'दोपहर की दवाई', 'शाम की दवाई', 'रात की दवाई'], slots: ['सुबह', 'दोपहर', 'शाम', 'रात'],
      title: '{w} की दवाई', titleYou: 'आपकी दवाई', now: 'अभी', next: 'अगली', listen: 'सुनिए', stop: 'रोकिए', listenAll: 'पूरा दिन सुनिए',
      tookQ: 'दवाई ले ली? यहाँ दबाइए', taken: 'ले ली', sos: 'ज़रूरत पड़ने पर ही', weekly: 'हफ़्ते में एक बार', ongoing: 'लगातार',
      day: 'दिन {d}/{n}', done: 'कोर्स पूरा', days: '{n} दिन', updated: 'अपडेट', bedtime: 'सोने से पहले', half: 'आधी',
      food: { before: 'खाने से पहले', after: 'खाने के बाद', empty: 'खाली पेट', with: 'खाने के साथ' },
      units: { tab: 'गोली', cap: 'कैप्सूल', syrup: 'चम्मच', drops: 'बूंद', inhaler: 'पफ़', inj: 'इंजेक्शन', apply: 'लगाना है', other: 'खुराक' },
      hello: 'नमस्ते {w}। यह आपकी दवाइयों का चार्ट है।', close: 'कोई भी शक हो, तो डॉक्टर से पूछिए।',
      footer: 'यह चार्ट डॉक्टर की पर्ची से बनाया गया है। कोई भी शक हो, तो डॉक्टर या केमिस्ट से पूछिए।',
      sample: 'सुबह की दवाई। Telma 40। एक गोली, खाने के बाद।',
      weekdays: { mon: 'सोमवार', tue: 'मंगलवार', wed: 'बुधवार', thu: 'गुरुवार', fri: 'शुक्रवार', sat: 'शनिवार', sun: 'रविवार' }
    },
    mr: {
      name: 'मराठी', en: 'Marathi', tts: 'mr-IN',
      slotTitles: ['सकाळची औषधे', 'दुपारची औषधे', 'संध्याकाळची औषधे', 'रात्रीची औषधे'], slots: ['सकाळ', 'दुपार', 'संध्याकाळ', 'रात्र'],
      title: '{w} · औषधांचा तक्ता', titleYou: 'तुमच्या औषधांचा तक्ता', now: 'आता', next: 'पुढची', listen: 'ऐका', stop: 'थांबवा', listenAll: 'पूर्ण दिवस ऐका',
      tookQ: 'औषध घेतलं? इथे दाबा', taken: 'घेतलं', sos: 'गरज असेल तेव्हाच', weekly: 'आठवड्यातून एकदा', ongoing: 'चालू ठेवा',
      day: 'दिवस {d}/{n}', done: 'कोर्स पूर्ण', days: '{n} दिवस', updated: 'अपडेट', bedtime: 'झोपण्यापूर्वी', half: 'अर्धी',
      food: { before: 'जेवणाआधी', after: 'जेवणानंतर', empty: 'उपाशीपोटी', with: 'जेवणासोबत' },
      units: { tab: 'गोळी', cap: 'कॅप्सूल', syrup: 'चमचा', drops: 'थेंब', inhaler: 'पफ', inj: 'इंजेक्शन', apply: 'लावायचे', other: 'डोस' },
      hello: 'नमस्कार {w}. हा तुमच्या औषधांचा तक्ता आहे.', close: 'काही शंका असल्यास डॉक्टरांना विचारा.',
      footer: 'हा तक्ता डॉक्टरांच्या चिठ्ठीवरून बनवला आहे. काही शंका असल्यास डॉक्टर किंवा केमिस्टला विचारा.',
      sample: 'सकाळची औषधे. Telma 40. एक गोळी, जेवणानंतर.',
      weekdays: { mon: 'सोमवार', tue: 'मंगळवार', wed: 'बुधवार', thu: 'गुरुवार', fri: 'शुक्रवार', sat: 'शनिवार', sun: 'रविवार' }
    },
    bn: {
      name: 'বাংলা', en: 'Bengali', tts: 'bn-IN',
      slotTitles: ['সকালের ওষুধ', 'দুপুরের ওষুধ', 'সন্ধ্যার ওষুধ', 'রাতের ওষুধ'], slots: ['সকাল', 'দুপুর', 'সন্ধ্যা', 'রাত'],
      title: '{w}-এর ওষুধ', titleYou: 'আপনার ওষুধ', now: 'এখন', next: 'পরের', listen: 'শুনুন', stop: 'থামান', listenAll: 'সারা দিনের ওষুধ শুনুন',
      tookQ: 'ওষুধ খেয়েছেন? এখানে চাপুন', taken: 'খাওয়া হয়েছে', sos: 'শুধু প্রয়োজন হলে', weekly: 'সপ্তাহে একবার', ongoing: 'চালিয়ে যান',
      day: 'দিন {d}/{n}', done: 'কোর্স শেষ', days: '{n} দিন', updated: 'আপডেট', bedtime: 'ঘুমানোর আগে', half: 'আধখানা',
      food: { before: 'খাওয়ার আগে', after: 'খাওয়ার পরে', empty: 'খালি পেটে', with: 'খাবারের সাথে' },
      units: { tab: 'ট্যাবলেট', cap: 'ক্যাপসুল', syrup: 'চামচ', drops: 'ফোঁটা', inhaler: 'পাফ', inj: 'ইনজেকশন', apply: 'লাগাতে হবে', other: 'ডোজ' },
      hello: 'নমস্কার {w}। এটা আপনার ওষুধের তালিকা।', close: 'কোনো সন্দেহ হলে ডাক্তারকে জিজ্ঞেস করুন।',
      footer: 'এই তালিকা ডাক্তারের প্রেসক্রিপশন থেকে তৈরি। কোনো সন্দেহ হলে ডাক্তার বা কেমিস্টকে জিজ্ঞেস করুন।',
      sample: 'সকালের ওষুধ। Telma 40। একটা ট্যাবলেট, খাওয়ার পরে।',
      weekdays: { mon: 'সোমবার', tue: 'মঙ্গলবার', wed: 'বুধবার', thu: 'বৃহস্পতিবার', fri: 'শুক্রবার', sat: 'শনিবার', sun: 'রবিবার' }
    },
    ta: {
      name: 'தமிழ்', en: 'Tamil', tts: 'ta-IN',
      slotTitles: ['காலை மருந்துகள்', 'மதிய மருந்துகள்', 'மாலை மருந்துகள்', 'இரவு மருந்துகள்'], slots: ['காலை', 'மதியம்', 'மாலை', 'இரவு'],
      title: '{w} · மருந்து அட்டவணை', titleYou: 'உங்கள் மருந்து அட்டவணை', now: 'இப்போது', next: 'அடுத்து', listen: 'கேளுங்கள்', stop: 'நிறுத்து', listenAll: 'முழு நாளையும் கேளுங்கள்',
      tookQ: 'மருந்து எடுத்தீர்களா? இங்கே அழுத்தவும்', taken: 'எடுத்தாச்சு', sos: 'தேவைப்படும்போது மட்டும்', weekly: 'வாரத்திற்கு ஒருமுறை', ongoing: 'தொடர்ந்து',
      day: 'நாள் {d}/{n}', done: 'கோர்ஸ் முடிந்தது', days: '{n} நாட்கள்', updated: 'புதுப்பிப்பு', bedtime: 'தூங்கும் முன்', half: 'அரை',
      food: { before: 'சாப்பாட்டுக்கு முன்', after: 'சாப்பாட்டுக்குப் பின்', empty: 'வெறும் வயிற்றில்', with: 'சாப்பாட்டுடன்' },
      units: { tab: 'மாத்திரை', cap: 'கேப்சூல்', syrup: 'ஸ்பூன்', drops: 'சொட்டு', inhaler: 'பஃப்', inj: 'ஊசி', apply: 'தடவவும்', other: 'டோஸ்' },
      hello: 'வணக்கம் {w}. இது உங்கள் மருந்து அட்டவணை.', close: 'சந்தேகம் இருந்தால் மருத்துவரிடம் கேளுங்கள்.',
      footer: 'இந்த அட்டவணை மருத்துவரின் மருந்துச் சீட்டிலிருந்து தயாரிக்கப்பட்டது. சந்தேகம் இருந்தால் மருத்துவர் அல்லது மருந்தாளரிடம் கேளுங்கள்.',
      sample: 'காலை மருந்துகள். Telma 40. ஒரு மாத்திரை, சாப்பாட்டுக்குப் பின்.',
      weekdays: { mon: 'திங்கள்', tue: 'செவ்வாய்', wed: 'புதன்', thu: 'வியாழன்', fri: 'வெள்ளி', sat: 'சனி', sun: 'ஞாயிறு' }
    },
    te: {
      name: 'తెలుగు', en: 'Telugu', tts: 'te-IN',
      slotTitles: ['ఉదయం మందులు', 'మధ్యాహ్నం మందులు', 'సాయంత్రం మందులు', 'రాత్రి మందులు'], slots: ['ఉదయం', 'మధ్యాహ్నం', 'సాయంత్రం', 'రాత్రి'],
      title: '{w} · మందుల చార్ట్', titleYou: 'మీ మందుల చార్ట్', now: 'ఇప్పుడు', next: 'తర్వాత', listen: 'వినండి', stop: 'ఆపండి', listenAll: 'రోజంతా వినండి',
      tookQ: 'మందులు వేసుకున్నారా? ఇక్కడ నొక్కండి', taken: 'వేసుకున్నాను', sos: 'అవసరమైనప్పుడు మాత్రమే', weekly: 'వారానికి ఒకసారి', ongoing: 'కొనసాగించండి',
      day: 'రోజు {d}/{n}', done: 'కోర్సు పూర్తయింది', days: '{n} రోజులు', updated: 'అప్‌డేట్', bedtime: 'నిద్రపోయే ముందు', half: 'సగం',
      food: { before: 'భోజనానికి ముందు', after: 'భోజనం తర్వాత', empty: 'ఖాళీ కడుపుతో', with: 'భోజనంతో' },
      units: { tab: 'మాత్ర', cap: 'క్యాప్సూల్', syrup: 'చెంచా', drops: 'చుక్క', inhaler: 'పఫ్', inj: 'ఇంజెక్షన్', apply: 'రాయాలి', other: 'డోస్' },
      hello: 'నమస్కారం {w}. ఇది మీ మందుల చార్ట్.', close: 'ఏదైనా సందేహం ఉంటే డాక్టర్‌ని అడగండి.',
      footer: 'ఈ చార్ట్ డాక్టర్ ప్రిస్క్రిప్షన్ నుండి తయారు చేయబడింది. సందేహం ఉంటే డాక్టర్ లేదా ఫార్మసిస్ట్‌ని అడగండి.',
      sample: 'ఉదయం మందులు. Telma 40. ఒక మాత్ర, భోజనం తర్వాత.',
      weekdays: { mon: 'సోమవారం', tue: 'మంగళవారం', wed: 'బుధవారం', thu: 'గురువారం', fri: 'శుక్రవారం', sat: 'శనివారం', sun: 'ఆదివారం' }
    },
    gu: {
      name: 'ગુજરાતી', en: 'Gujarati', tts: 'gu-IN',
      slotTitles: ['સવારની દવા', 'બપોરની દવા', 'સાંજની દવા', 'રાતની દવા'], slots: ['સવાર', 'બપોર', 'સાંજ', 'રાત'],
      title: '{w} · દવાનો ચાર્ટ', titleYou: 'તમારી દવાનો ચાર્ટ', now: 'હમણાં', next: 'પછીની', listen: 'સાંભળો', stop: 'રોકો', listenAll: 'આખો દિવસ સાંભળો',
      tookQ: 'દવા લીધી? અહીં દબાવો', taken: 'લીધી', sos: 'જરૂર પડે ત્યારે જ', weekly: 'અઠવાડિયામાં એક વાર', ongoing: 'ચાલુ રાખો',
      day: 'દિવસ {d}/{n}', done: 'કોર્સ પૂરો', days: '{n} દિવસ', updated: 'અપડેટ', bedtime: 'સૂતા પહેલાં', half: 'અડધી',
      food: { before: 'જમ્યા પહેલાં', after: 'જમ્યા પછી', empty: 'ખાલી પેટે', with: 'જમવા સાથે' },
      units: { tab: 'ગોળી', cap: 'કેપ્સ્યુલ', syrup: 'ચમચી', drops: 'ટીપાં', inhaler: 'પફ', inj: 'ઇન્જેક્શન', apply: 'લગાવવાનું', other: 'ડોઝ' },
      hello: 'નમસ્તે {w}. આ તમારી દવાનો ચાર્ટ છે.', close: 'કોઈ શંકા હોય તો ડૉક્ટરને પૂછો.',
      footer: 'આ ચાર્ટ ડૉક્ટરની ચિઠ્ઠી પરથી બનાવ્યો છે. કોઈ શંકા હોય તો ડૉક્ટર કે કેમિસ્ટને પૂછો.',
      sample: 'સવારની દવા. Telma 40. એક ગોળી, જમ્યા પછી.',
      weekdays: { mon: 'સોમવાર', tue: 'મંગળવાર', wed: 'બુધવાર', thu: 'ગુરુવાર', fri: 'શુક્રવાર', sat: 'શનિવાર', sun: 'રવિવાર' }
    },
    kn: {
      name: 'ಕನ್ನಡ', en: 'Kannada', tts: 'kn-IN',
      slotTitles: ['ಬೆಳಿಗ್ಗೆಯ ಔಷಧಿ', 'ಮಧ್ಯಾಹ್ನದ ಔಷಧಿ', 'ಸಂಜೆಯ ಔಷಧಿ', 'ರಾತ್ರಿಯ ಔಷಧಿ'], slots: ['ಬೆಳಿಗ್ಗೆ', 'ಮಧ್ಯಾಹ್ನ', 'ಸಂಜೆ', 'ರಾತ್ರಿ'],
      title: '{w} · ಔಷಧಿ ಚಾರ್ಟ್', titleYou: 'ನಿಮ್ಮ ಔಷಧಿ ಚಾರ್ಟ್', now: 'ಈಗ', next: 'ಮುಂದಿನದು', listen: 'ಕೇಳಿ', stop: 'ನಿಲ್ಲಿಸಿ', listenAll: 'ಇಡೀ ದಿನ ಕೇಳಿ',
      tookQ: 'ಔಷಧಿ ತೆಗೆದುಕೊಂಡಿರಾ? ಇಲ್ಲಿ ಒತ್ತಿ', taken: 'ತೆಗೆದುಕೊಂಡೆ', sos: 'ಅಗತ್ಯವಿದ್ದಾಗ ಮಾತ್ರ', weekly: 'ವಾರಕ್ಕೊಮ್ಮೆ', ongoing: 'ಮುಂದುವರಿಸಿ',
      day: 'ದಿನ {d}/{n}', done: 'ಕೋರ್ಸ್ ಮುಗಿದಿದೆ', days: '{n} ದಿನ', updated: 'ಅಪ್‌ಡೇಟ್', bedtime: 'ಮಲಗುವ ಮುನ್ನ', half: 'ಅರ್ಧ',
      food: { before: 'ಊಟಕ್ಕೆ ಮುಂಚೆ', after: 'ಊಟದ ನಂತರ', empty: 'ಖಾಲಿ ಹೊಟ್ಟೆಯಲ್ಲಿ', with: 'ಊಟದ ಜೊತೆ' },
      units: { tab: 'ಮಾತ್ರೆ', cap: 'ಕ್ಯಾಪ್ಸೂಲ್', syrup: 'ಚಮಚ', drops: 'ಹನಿ', inhaler: 'ಪಫ್', inj: 'ಇಂಜೆಕ್ಷನ್', apply: 'ಹಚ್ಚಬೇಕು', other: 'ಡೋಸ್' },
      hello: 'ನಮಸ್ಕಾರ {w}. ಇದು ನಿಮ್ಮ ಔಷಧಿ ಚಾರ್ಟ್.', close: 'ಏನಾದರೂ ಸಂದೇಹವಿದ್ದರೆ ವೈದ್ಯರನ್ನು ಕೇಳಿ.',
      footer: 'ಈ ಚಾರ್ಟ್ ಅನ್ನು ವೈದ್ಯರ ಚೀಟಿಯಿಂದ ಮಾಡಲಾಗಿದೆ. ಸಂದೇಹವಿದ್ದರೆ ವೈದ್ಯರು ಅಥವಾ ಕೆಮಿಸ್ಟ್ ಅವರನ್ನು ಕೇಳಿ.',
      sample: 'ಬೆಳಿಗ್ಗೆಯ ಔಷಧಿ. Telma 40. ಒಂದು ಮಾತ್ರೆ, ಊಟದ ನಂತರ.',
      weekdays: { mon: 'ಸೋಮವಾರ', tue: 'ಮಂಗಳವಾರ', wed: 'ಬುಧವಾರ', thu: 'ಗುರುವಾರ', fri: 'ಶುಕ್ರವಾರ', sat: 'ಶನಿವಾರ', sun: 'ಭಾನುವಾರ' }
    },
    ml: {
      name: 'മലയാളം', en: 'Malayalam', tts: 'ml-IN',
      slotTitles: ['രാവിലത്തെ മരുന്ന്', 'ഉച്ചയ്ക്കുള്ള മരുന്ന്', 'വൈകുന്നേരത്തെ മരുന്ന്', 'രാത്രിയിലെ മരുന്ന്'], slots: ['രാവിലെ', 'ഉച്ചയ്ക്ക്', 'വൈകുന്നേരം', 'രാത്രി'],
      title: '{w} · മരുന്ന് ചാർട്ട്', titleYou: 'നിങ്ങളുടെ മരുന്ന് ചാർട്ട്', now: 'ഇപ്പോൾ', next: 'അടുത്തത്', listen: 'കേൾക്കുക', stop: 'നിർത്തുക', listenAll: 'ദിവസം മുഴുവൻ കേൾക്കുക',
      tookQ: 'മരുന്ന് കഴിച്ചോ? ഇവിടെ അമർത്തുക', taken: 'കഴിച്ചു', sos: 'ആവശ്യമുള്ളപ്പോൾ മാത്രം', weekly: 'ആഴ്ചയിൽ ഒരിക്കൽ', ongoing: 'തുടരുക',
      day: 'ദിവസം {d}/{n}', done: 'കോഴ്സ് പൂർത്തിയായി', days: '{n} ദിവസം', updated: 'അപ്ഡേറ്റ്', bedtime: 'ഉറങ്ങുന്നതിന് മുമ്പ്', half: 'പകുതി',
      food: { before: 'ഭക്ഷണത്തിന് മുമ്പ്', after: 'ഭക്ഷണത്തിന് ശേഷം', empty: 'വെറുംവയറ്റിൽ', with: 'ഭക്ഷണത്തോടൊപ്പം' },
      units: { tab: 'ഗുളിക', cap: 'ക്യാപ്സ്യൂൾ', syrup: 'സ്പൂൺ', drops: 'തുള്ളി', inhaler: 'പഫ്', inj: 'ഇഞ്ചക്ഷൻ', apply: 'പുരട്ടുക', other: 'ഡോസ്' },
      hello: 'നമസ്കാരം {w}. ഇത് നിങ്ങളുടെ മരുന്ന് ചാർട്ടാണ്.', close: 'സംശയമുണ്ടെങ്കിൽ ഡോക്ടറോട് ചോദിക്കുക.',
      footer: 'ഈ ചാർട്ട് ഡോക്ടറുടെ കുറിപ്പടിയിൽ നിന്ന് തയ്യാറാക്കിയതാണ്. സംശയമുണ്ടെങ്കിൽ ഡോക്ടറോടോ ഫാർമസിസ്റ്റിനോടോ ചോദിക്കുക.',
      sample: 'രാവിലത്തെ മരുന്ന്. Telma 40. ഒരു ഗുളിക, ഭക്ഷണത്തിന് ശേഷം.',
      weekdays: { mon: 'തിങ്കൾ', tue: 'ചൊവ്വ', wed: 'ബുധൻ', thu: 'വ്യാഴം', fri: 'വെള്ളി', sat: 'ശനി', sun: 'ഞായർ' }
    },
    en: {
      name: 'English', en: 'English', tts: 'en-IN',
      slotTitles: ['Morning', 'Afternoon', 'Evening', 'Night'], slots: ['Morning', 'Afternoon', 'Evening', 'Night'],
      title: "{w}'s medicines", titleYou: 'Your medicines', now: 'Now', next: 'Next', listen: 'Listen', stop: 'Stop', listenAll: 'Listen to the whole day',
      tookQ: 'Took them? Tap here', taken: 'Taken', sos: 'Only when needed', weekly: 'Once a week', ongoing: 'ongoing',
      day: 'day {d} of {n}', done: 'course finished', days: '{n} days', updated: 'Updated', bedtime: 'at bedtime', half: 'half a',
      food: { before: 'before food', after: 'after food', empty: 'on an empty stomach', with: 'with food' },
      units: { tab: 'tablet', cap: 'capsule', syrup: 'spoon', drops: 'drop', inhaler: 'puff', inj: 'injection', apply: 'apply', other: 'dose' },
      hello: 'Hello {w}. Here are your medicines.', close: 'If you are unsure about anything, please ask your doctor.',
      footer: "Made from the doctor's prescription. If anything is unclear, ask your doctor or pharmacist.",
      sample: 'Morning. Telma 40: one tablet, after food.',
      weekdays: { mon: 'Monday', tue: 'Tuesday', wed: 'Wednesday', thu: 'Thursday', fri: 'Friday', sat: 'Saturday', sun: 'Sunday' }
    }
  };

  DC.LANGS = L;
  DC.LANG_ORDER = ['hi', 'mr', 'bn', 'ta', 'te', 'gu', 'kn', 'ml', 'en'];
  DC.langOk = (k) => Object.prototype.hasOwnProperty.call(L, k);

  // DC.t('mr', 'food.after') -> 'जेवणानंतर';  DC.t('hi', 'day', {d: 2, n: 5}) -> 'दिन 2/5'
  DC.t = (lang, key, vars) => {
    const get = (pack) => key.split('.').reduce((o, k) => (o == null ? undefined : o[k]), pack);
    let s = get(L[lang] || L.en);
    if (s == null) s = get(L.en);
    s = s == null ? '' : s;
    if (typeof s === 'string' && vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? vars[k] : ''));
    return s;
  };
})(window.DC);
