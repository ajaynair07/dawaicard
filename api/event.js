// Anonymous usage counter. Receives only an event name and a traffic source; never medicine data.
// POST /api/event { e: 'chart_created', src: 'whatsapp' }
import { put } from '@vercel/blob';

const EVENTS = new Set([
  'home_view', 'chart_created', 'chart_edited', 'share_whatsapp', 'link_copied', 'printed',
  'parent_open', 'sample_open', 'voice_play', 'dose_taken', 'interview_sent', 'feedback_sent', 'story_play', 'photo_read'
]);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) return res.status(204).end();
  let body = req.body;
  if (typeof body === 'string') { try { body = JSON.parse(body); } catch { body = {}; } }
  const e = String((body && body.e) || '');
  if (!EVENTS.has(e)) return res.status(400).json({ error: 'bad_event' });
  const src = String((body && body.src) || 'direct').toLowerCase().replace(/[^a-z0-9_-]/g, '').slice(0, 40) || 'direct';
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  try {
    await put(`events/${e}/${src}/${stamp}.txt`, '1', { access: 'public', contentType: 'text/plain', addRandomSuffix: true });
  } catch (err) {
    console.error(err);
  }
  return res.status(204).end();
}
