/* The name a spoken line is stored under: a short hash of the voice, its settings and the words, so changing any of
   them makes a new file and an old one is never played for new words. Same on the server and in the browser. */
export const VOICE_VERSION = 'v1';

export function voiceKey(text: string, voice = 'max') {
  const s = `${VOICE_VERSION}|${voice}|${text.trim().replace(/\s+/g, ' ')}`;
  // two 32-bit FNV-1a hashes (different seeds) make a 64-bit name: plenty for a few thousand lines
  let a = 0x811c9dc5, b = 0x01000193 ^ 0x9e3779b9;
  for (let i = 0; i < s.length; i++) {
    const c = s.charCodeAt(i);
    a = Math.imul(a ^ c, 0x01000193); b = Math.imul(b ^ c, 0x01000193) ^ (b >>> 15);
  }
  return (a >>> 0).toString(36).padStart(7, '0') + (b >>> 0).toString(36).padStart(7, '0');
}
