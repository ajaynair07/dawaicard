// Stores interview / feedback answers in Vercel Blob, and lets the builder read them back.
// POST /api/responses            { type: 'interview' | 'feedback', answers: {...}, consent: true }
// GET  /api/responses?key=ADMIN  -> all answers + anonymous usage counts
import { put, list } from '@vercel/blob';
import { timingSafeEqual } from 'node:crypto';

const TYPES = new Set(['interview', 'feedback']);

function clean(answers) {
  const out = {};
  let n = 0;
  for (const [k, v] of Object.entries(answers || {})) {
    if (++n > 40) break;
    const key = String(k).slice(0, 60);
    if (Array.isArray(v)) out[key] = v.slice(0, 20).map((x) => String(x).slice(0, 200));
    else if (typeof v === 'number' || typeof v === 'boolean') out[key] = v;
    else out[key] = String(v ?? '').slice(0, 2000);
  }
  return out;
}

function sameKey(a, b) {
  const A = Buffer.from(String(a || ''));
  const B = Buffer.from(String(b || ''));
  return A.length === B.length && A.length > 0 && timingSafeEqual(A, B);
}

async function listAll(prefix) {
  const blobs = [];
  let cursor;
  do {
    const page = await list({ prefix, cursor, limit: 1000 });
    blobs.push(...page.blobs);
    cursor = page.hasMore ? page.cursor : undefined;
  } while (cursor);
  return blobs;
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  const configured = Boolean(process.env.BLOB_READ_WRITE_TOKEN);
  try {
    if (req.method === 'POST') {
      if (!configured) return res.status(503).json({ error: 'storage_not_configured' });
      let body = req.body;
      if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = null; } }
      if (!body || !TYPES.has(body.type)) return res.status(400).json({ error: 'bad_type' });
      if (body.consent !== true) return res.status(400).json({ error: 'consent_required' });
      const record = { type: body.type, answers: clean(body.answers), submittedAt: new Date().toISOString() };
      const json = JSON.stringify(record);
      if (json.length > 20000) return res.status(413).json({ error: 'too_long' });
      const stamp = record.submittedAt.replace(/[:.]/g, '-');
      await put(`responses/${record.type}/${stamp}.json`, json, { access: 'public', contentType: 'application/json', addRandomSuffix: true });
      return res.status(201).json({ ok: true });
    }

    if (req.method === 'GET') {
      if (!process.env.ADMIN_KEY) return res.status(503).json({ error: 'admin_key_not_set' });
      if (!sameKey(req.query && req.query.key, process.env.ADMIN_KEY)) return res.status(401).json({ error: 'wrong_key' });
      if (!configured) return res.status(503).json({ error: 'storage_not_configured' });

      const answerBlobs = await listAll('responses/');
      const items = (await Promise.all(answerBlobs.map(async (b) => {
        try { const r = await fetch(b.url, { cache: 'no-store' }); return r.ok ? await r.json() : null; } catch { return null; }
      }))).filter(Boolean).sort((a, b) => String(b.submittedAt).localeCompare(String(a.submittedAt)));

      // events/<name>/<source>/<time>-<random>.txt : counted from the path, no reads needed
      const byType = {};
      const bySource = {};
      for (const b of await listAll('events/')) {
        const [, name, src] = String(b.pathname).split('/');
        if (!name) continue;
        byType[name] = (byType[name] || 0) + 1;
        bySource[src || 'direct'] = (bySource[src || 'direct'] || 0) + 1;
      }
      return res.status(200).json({ count: items.length, items, events: { byType, bySource } });
    }

    res.setHeader('Allow', 'GET, POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'server_error' });
  }
}
