// Packs PNGs into one .ico, each image stored as an RGBA PNG (what browsers and Next.js's ICO reader expect).
// sips writes plain RGB PNGs, so those get an opaque alpha channel added first.
//   node make-ico.mjs out.ico 16.png 32.png 48.png
import fs from 'node:fs';
import zlib from 'node:zlib';

const [out, ...files] = process.argv.slice(2);
const pngs = files.map(f => rgba(fs.readFileSync(f)));
const head = Buffer.alloc(6 + 16 * pngs.length);
head.writeUInt16LE(0, 0); head.writeUInt16LE(1, 2); head.writeUInt16LE(pngs.length, 4);
let at = head.length;
pngs.forEach((p, i) => {
  const w = p.readUInt32BE(16), h = p.readUInt32BE(20), e = 6 + 16 * i;
  head.writeUInt8(w >= 256 ? 0 : w, e); head.writeUInt8(h >= 256 ? 0 : h, e + 1);
  head.writeUInt16LE(1, e + 4); head.writeUInt16LE(32, e + 6);
  head.writeUInt32LE(p.length, e + 8); head.writeUInt32LE(at, e + 12); at += p.length;
});
fs.writeFileSync(out, Buffer.concat([head, ...pngs]));
console.log(out, pngs.length, 'images');

// 8-bit RGB or RGBA, non-interlaced PNG in; 8-bit RGBA PNG out
function rgba(png) {
  const chunks = [];
  for (let o = 8; o < png.length;) {
    const len = png.readUInt32BE(o), type = png.toString('ascii', o + 4, o + 8);
    chunks.push({ type, data: png.subarray(o + 8, o + 8 + len) }); o += 12 + len;
  }
  const ihdr = chunks.find(c => c.type === 'IHDR').data;
  const w = ihdr.readUInt32BE(0), h = ihdr.readUInt32BE(4), depth = ihdr[8], color = ihdr[9], lace = ihdr[12];
  if (color === 6 && depth === 8) return png;
  if (color !== 2 || depth !== 8 || lace) throw new Error('make-ico: expected an 8-bit RGB, non-interlaced PNG');
  const raw = zlib.inflateSync(Buffer.concat(chunks.filter(c => c.type === 'IDAT').map(c => c.data)));
  const bpp = 3, stride = w * bpp, px = Buffer.alloc(h * stride);
  for (let y = 0; y < h; y++) {                      // undo the per-row filters
    const f = raw[y * (stride + 1)], src = raw.subarray(y * (stride + 1) + 1, (y + 1) * (stride + 1));
    const row = px.subarray(y * stride, (y + 1) * stride), up = y ? px.subarray((y - 1) * stride, y * stride) : null;
    for (let x = 0; x < stride; x++) {
      const a = x >= bpp ? row[x - bpp] : 0, b = up ? up[x] : 0, c = up && x >= bpp ? up[x - bpp] : 0;
      let v = src[x];
      if (f === 1) v += a; else if (f === 2) v += b; else if (f === 3) v += (a + b) >> 1;
      else if (f === 4) { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); v += pa <= pb && pa <= pc ? a : pb <= pc ? b : c; }
      row[x] = v & 255;
    }
  }
  const outRaw = Buffer.alloc(h * (w * 4 + 1));
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const s = y * stride + x * 3, d = y * (w * 4 + 1) + 1 + x * 4;
    outRaw[d] = px[s]; outRaw[d + 1] = px[s + 1]; outRaw[d + 2] = px[s + 2]; outRaw[d + 3] = 255;
  }
  const hdr = Buffer.from(ihdr); hdr[9] = 6;
  return Buffer.concat([png.subarray(0, 8), chunk('IHDR', hdr), chunk('IDAT', zlib.deflateSync(outRaw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

function chunk(type, data) {
  const b = Buffer.alloc(12 + data.length);
  b.writeUInt32BE(data.length, 0); b.write(type, 4, 'ascii'); data.copy(b, 8);
  b.writeUInt32BE(crc(b.subarray(4, 8 + data.length)), 8 + data.length);
  return b;
}
function crc(buf) {
  let c = ~0;
  for (const byte of buf) { c ^= byte; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xedb88320 : c >>> 1; }
  return ~c >>> 0;
}
