// Copies a built site into docs/ and strips photo metadata (GPS, camera, trailers).
// Only orientation and the colour profile are kept. Pixels are untouched.
// Usage: node scripts/publish.mjs <path-to-dist>
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const DOMAIN = 'portfolio.agentic-engineering.work';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const docs = path.join(root, 'docs');
const dist = process.argv[2] && path.resolve(process.argv[2]);
if (!dist || !fs.existsSync(path.join(dist, 'index.html'))) {
  console.error('usage: node scripts/publish.mjs <path-to-dist>');
  process.exit(1);
}

function orientationOf(seg) {
  const t = seg.subarray(10);
  const le = t.toString('latin1', 0, 2) === 'II';
  const u16 = (o) => (le ? t.readUInt16LE(o) : t.readUInt16BE(o));
  const ifd = le ? t.readUInt32LE(4) : t.readUInt32BE(4);
  for (let k = 0, n = u16(ifd); k < n; k++) {
    const e = ifd + 2 + k * 12;
    if (u16(e) === 0x0112) return u16(e + 8);
  }
  return 1;
}

function orientationSegment(o) {
  const b = Buffer.alloc(36);
  b.writeUInt16BE(0xffe1, 0);
  b.writeUInt16BE(34, 2);
  b.write('Exif\0\0MM\0*', 4, 'latin1');
  b.writeUInt32BE(8, 14);
  b.writeUInt16BE(1, 18);
  b.writeUInt16BE(0x0112, 20);
  b.writeUInt16BE(3, 22);
  b.writeUInt32BE(1, 24);
  b.writeUInt16BE(o, 28);
  return b;
}

function clean(b, name) {
  if (b.readUInt16BE(0) !== 0xffd8) throw new Error(`not a JPEG: ${name}`);
  const out = [];
  let p = 2, orientation = 1;
  while (p < b.length) {
    if (b[p] !== 0xff) throw new Error(`bad marker at ${p}: ${name}`);
    const m = b[p + 1];
    if (m === 0xff) { p++; continue; }
    if (m === 0xd9) { // end of image: anything after this is a trailer, drop it
      const parts = [b.subarray(0, 2)];
      if (orientation !== 1) parts.push(orientationSegment(orientation));
      return Buffer.concat([...parts, ...out, b.subarray(p, p + 2)]);
    }
    let end = p + 2 + b.readUInt16BE(p + 2);
    const seg = b.subarray(p, end);
    if (m === 0xe1 && seg.toString('latin1', 4, 8) === 'Exif') orientation = orientationOf(seg);
    if (m === 0xda) { // scan data runs until a real marker
      while (end < b.length && !(b[end] === 0xff && b[end + 1] !== 0 && !(b[end + 1] >= 0xd0 && b[end + 1] <= 0xd7))) end++;
      out.push(b.subarray(p, end));
    } else {
      const icc = m === 0xe2 && seg.toString('latin1', 4, 15) === 'ICC_PROFILE';
      const isMeta = (m >= 0xe1 && m <= 0xef && m !== 0xee && !icc) || m === 0xfe;
      if (!isMeta) out.push(seg);
    }
    p = end;
  }
  throw new Error(`no end of image: ${name}`);
}

fs.rmSync(docs, { recursive: true, force: true });
fs.cpSync(dist, docs, { recursive: true });
let n = 0;
for (const rel of fs.readdirSync(docs, { recursive: true })) {
  const f = path.join(docs, rel);
  if (!fs.statSync(f).isFile()) continue;
  if (/\.jpe?g$/i.test(f)) {
    fs.writeFileSync(f, clean(fs.readFileSync(f), rel));
    n++;
  } else if (/\.(png|webp|heic|avif|tiff?|gif|mp4|mov)$/i.test(f)) {
    throw new Error(`no metadata stripper for this format, refusing to publish: ${rel}`);
  }
}
fs.writeFileSync(path.join(docs, 'CNAME'), DOMAIN + '\n');
fs.writeFileSync(path.join(docs, '.nojekyll'), '');
console.log(`docs/ ready: ${n} photos cleaned`);
