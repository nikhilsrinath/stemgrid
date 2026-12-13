/* Max's voice, from ElevenLabs. Dormant until ELEVENLABS_API_KEY is set (the owner will add it); until then it
   answers 204 and Say falls back to its typing blips.

   GET /api/voice?text=… → the line as mp3. Each line is made once and kept:
   - in Supabase Storage (public bucket "voice", <voiceKey>.mp3), when SUPABASE_SECRET_KEY is set: later requests
     are redirected straight to the stored file, so a line costs credits only the first time anyone hears it;
   - and by any CDN in front of the app (the response is immutable: the same words always give the same sound).
   Guards against someone spending the credits: at most 400 characters a line and a few new lines a minute per visitor. */
import { createClient } from '@supabase/supabase-js';
import { voiceKey } from '@/lib/voice-key';

const KEY = process.env.ELEVENLABS_API_KEY;
const VOICE_ID = process.env.ELEVENLABS_VOICE_ID ?? '';
const MODEL = process.env.ELEVENLABS_MODEL ?? 'eleven_multilingual_v2';
const SB_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SB_SECRET = process.env.SUPABASE_SECRET_KEY;
const BUCKET = 'voice';
const MAX_CHARS = 400, PER_MINUTE = 12;

const IMMUTABLE = 'public, max-age=31536000, s-maxage=31536000, immutable';
const recent = new Map<string, number[]>();     // visitor -> times of their recent new lines (per server instance)

function allowed(who: string) {
  const now = Date.now(), list = (recent.get(who) ?? []).filter(t => now - t < 60_000);
  if (list.length >= PER_MINUTE) return false;
  list.push(now); recent.set(who, list);
  if (recent.size > 5000) recent.clear();
  return true;
}

export async function GET(req: Request) {
  if (!KEY || !VOICE_ID) return new Response(null, { status: 204 });
  const text = new URL(req.url).searchParams.get('text')?.trim().replace(/\s+/g, ' ') ?? '';
  if (!text || text.length > MAX_CHARS) return new Response('Bad line', { status: 400 });
  const name = `${voiceKey(text)}.mp3`;
  const store = SB_URL && SB_SECRET ? createClient(SB_URL, SB_SECRET, { auth: { persistSession: false } }).storage.from(BUCKET) : null;

  // made before: send them to the stored file
  if (store) {
    const { data } = await store.list('', { search: name, limit: 1 });
    if (data?.some(f => f.name === name)) {
      return new Response(null, { status: 302, headers: { location: store.getPublicUrl(name).data.publicUrl, 'cache-control': IMMUTABLE } });
    }
  }

  const who = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'anon';
  if (!allowed(who)) return new Response('Too many new lines', { status: 429 });

  const r = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(VOICE_ID)}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: { 'xi-api-key': KEY, 'content-type': 'application/json', accept: 'audio/mpeg' },
    body: JSON.stringify({ text, model_id: MODEL, voice_settings: { stability: 0.45, similarity_boost: 0.8, style: 0.35, use_speaker_boost: true } }),
  });
  if (!r.ok) {
    console.error('[voice] ElevenLabs', r.status, (await r.text()).slice(0, 300));
    return new Response('Voice unavailable', { status: 502 });
  }
  const mp3 = new Uint8Array(await r.arrayBuffer());
  if (store) {
    const { error } = await store.upload(name, mp3, { contentType: 'audio/mpeg', upsert: true, cacheControl: '31536000' });
    if (error) console.error('[voice] storing', name, error.message);
  }
  return new Response(mp3, { headers: { 'content-type': 'audio/mpeg', 'cache-control': IMMUTABLE } });
}
