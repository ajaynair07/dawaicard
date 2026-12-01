/* Prescription photo → text, done on the phone with Tesseract.js (loaded only when needed).
   The photo is never uploaded; only the reader's own files are downloaded the first time. */
(function (DC) {
  'use strict';
  const TESS = 'https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';
  let loading = null;

  function loadReader() {
    if (window.Tesseract) return Promise.resolve(window.Tesseract);
    if (loading) return loading;
    loading = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = TESS;
      s.async = true;
      s.crossOrigin = 'anonymous';
      s.onload = () => resolve(window.Tesseract);
      s.onerror = () => { loading = null; reject(new Error('the photo reader could not load. Check the internet connection.')); };
      document.head.appendChild(s);
    });
    return loading;
  }

  // Greyscale, more contrast and a bigger size help with phone photos of paper.
  DC.prepareForOcr = (img) => {
    const scale = Math.min(2.5, 1800 / img.width);
    const w = Math.round(img.width * scale);
    const h = Math.round(img.height * scale);
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    const x = c.getContext('2d');
    x.drawImage(img, 0, 0, w, h);
    const d = x.getImageData(0, 0, w, h);
    const p = d.data;
    for (let i = 0; i < p.length; i += 4) {
      let g = 0.299 * p[i] + 0.587 * p[i + 1] + 0.114 * p[i + 2];
      g = (g - 128) * 1.5 + 128;
      g = g < 0 ? 0 : g > 255 ? 255 : g;
      p[i] = p[i + 1] = p[i + 2] = g;
    }
    x.putImageData(d, 0, 0);
    return c;
  };

  DC.fileToImage = (file) => new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('that file does not look like a photo.'));
    img.src = URL.createObjectURL(file);
  });

  DC.ocrImage = async (source, onProgress) => {
    const T = await loadReader();
    const worker = await T.createWorker('eng', 1, {
      logger: (m) => { if (onProgress && m && typeof m.progress === 'number') onProgress(m.status, m.progress); }
    });
    try {
      const { data } = await worker.recognize(source);
      return (data && data.text) || '';
    } finally {
      await worker.terminate();
    }
  };

  // Typical OCR slips in dose patterns: "l-o-l" or "1-O-1" for 1-0-1, "~" for a dash.
  const fixOcr = (l) => l.replace(/([0-9oOlI|½])\s*[-–—~]+\s*([0-9oOlI|½])\s*[-–—~]+\s*([0-9oOlI|½])(?:\s*[-–—~]+\s*([0-9oOlI|½]))?/g, function () {
    const parts = Array.prototype.slice.call(arguments, 1, 5).filter((x) => x != null && x !== '');
    return parts.map((c) => (/[oO]/.test(c) ? '0' : /[lI|]/.test(c) ? '1' : c)).join('-');
  });
  // Keep lines that look like medicines; the rest (clinic name, address) is shown separately.
  const MED_LIKE = /\b(tab|tabs|tablet|cap|caps|capsule|syp|syr|syrup|susp|inj|injection|drops?|oint|ointment|cream|gel|inhaler)\b|\d\s*[-–—]+\s*\d\s*[-–—]+\s*\d|\b(od|bd|bid|tds|tid|qid|qds|hs|sos|prn)\b|\b\d+\s*(mg|mcg|ml)\b/i;
  DC.splitOcrText = (text) => {
    const lines = String(text || '').split(/\r?\n/).map((l) => fixOcr(l.replace(/[|¦_]{2,}/g, ' ').replace(/\s+/g, ' ').trim())).filter((l) => l.length > 2);
    return { meds: lines.filter((l) => MED_LIKE.test(l)), other: lines.filter((l) => !MED_LIKE.test(l)) };
  };

  // A printed sample prescription drawn on a canvas, so anyone can try the photo reader.
  DC.samplePrescriptionCanvas = () => {
    const c = document.createElement('canvas');
    c.width = 1200;
    c.height = 900;
    const x = c.getContext('2d');
    x.fillStyle = '#fffdf7';
    x.fillRect(0, 0, 1200, 900);
    x.fillStyle = '#1e3a8a';
    x.font = 'bold 44px Arial';
    x.fillText('City Care Clinic', 60, 90);
    x.fillStyle = '#334155';
    x.font = '28px Arial';
    x.fillText('Dr. A. Sharma, MD   Reg. No. 12345', 60, 135);
    x.fillText('Patient: Kamla Devi   Age: 67   Date: 01-12-2026', 60, 185);
    x.strokeStyle = '#94a3b8';
    x.lineWidth = 2;
    x.beginPath(); x.moveTo(60, 215); x.lineTo(1140, 215); x.stroke();
    x.fillStyle = '#b91c1c';
    x.font = 'bold 56px Georgia';
    x.fillText('Rx', 60, 300);
    x.fillStyle = '#111827';
    x.font = '38px Arial';
    ['1. Tab Telma 40   1-0-1   after food   x 30 days', '2. Tab Glycomet 500   BD   PC', '3. Tab Atorva 10   HS',
      '4. Tab Pantop 40   OD   before breakfast', '5. Tab Dolo 650   SOS for fever'].forEach((l, i) => x.fillText(l, 90, 380 + i * 80));
    x.fillStyle = '#334155';
    x.font = 'italic 28px Georgia';
    x.fillText('Review after 1 month', 60, 820);
    return c;
  };
})(window.DC);
