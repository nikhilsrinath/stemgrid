-- Max's voice lines from ElevenLabs (/api/voice): one public mp3 per line, named by voiceKey(). Anyone can read
-- them; only the server (secret key, which bypasses RLS) writes, so no write policies.
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('voice', 'voice', true, 2097152, array['audio/mpeg'])
on conflict (id) do nothing;
