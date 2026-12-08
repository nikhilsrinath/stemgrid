/* Max's voice, shared by the browser (src/onboard/voice.ts) and the dev recorder (src/app/api/voice/route.ts).
   Every line he says is one recorded mp3, public/voice/<key>.mp3, where the key is a hash of the voice, the model and
   the words. Change the voice or the model and every key changes, so the lines are recorded again in the new voice. */

/** ElevenLabs voice "Goofy Cartoon Kid" (nasal, fast, energetic), with the expressive v3 model. */
export const VOICE = { id: 'BRruTxiLM2nszrcCIpz1', model: 'eleven_v3' } as const;

/** The words as they're recorded: trimmed, with runs of spaces made one. */
export const voiceText = (text: string) => text.trim().replace(/\s+/g, ' ');

/** A stable 16-hex-digit name for a line (two FNV-1a hashes), the same in the browser and on the server. */
export function voiceKey(text: string) {
  const s = `${VOICE.id}|${VOICE.model}|${voiceText(text)}`;
  let a = 0x811c9dc5, b = 0x01000193 ^ 0x5bd1e995;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 0x01000193);
    b = Math.imul(b ^ c, 0x5bd1e995) ^ (b >>> 13);
  }
  return (a >>> 0).toString(16).padStart(8, '0') + (b >>> 0).toString(16).padStart(8, '0');
}
