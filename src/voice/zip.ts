// A small zip writer and reader for the file with the parent's recordings: files are stored as they are (sound hardly
// gets smaller), and what another program packed again (deflate) can be read too.

export interface ZipFile { name: string; data: Uint8Array }

let table: Uint32Array | null = null;
export function crc32(data: Uint8Array): number {
  if (!table) {
    table = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      table[n] = c >>> 0;
    }
  }
  let c = 0xffffffff;
  for (const b of data) c = table[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

export function makeZip(files: ZipFile[]): Uint8Array {
  const enc = new TextEncoder();
  const parts: Uint8Array[] = [];
  const index: Uint8Array[] = [];
  let at = 0;
  for (const f of files) {
    const name = enc.encode(f.name);
    const crc = crc32(f.data);
    const head = (sig: number, extra: number) => {
      const b = new Uint8Array(30 + extra);
      new DataView(b.buffer).setUint32(0, sig, true);
      return b;
    };
    const fill = (v: DataView, o: number) => {
      v.setUint16(o, 20, true); v.setUint16(o + 2, 0x0800, true); v.setUint16(o + 4, 0, true); v.setUint16(o + 6, 0, true); v.setUint16(o + 8, 0x0021, true);
      v.setUint32(o + 10, crc, true); v.setUint32(o + 14, f.data.length, true); v.setUint32(o + 18, f.data.length, true); v.setUint16(o + 22, name.length, true);
    };
    const local = head(0x04034b50, 0);
    fill(new DataView(local.buffer), 4);
    const central = head(0x02014b50, 16);
    const cv = new DataView(central.buffer);
    cv.setUint16(4, 20, true);
    fill(cv, 6);
    cv.setUint32(42, at, true);
    parts.push(local, name, f.data);
    index.push(central, name);
    at += local.length + name.length + f.data.length;
  }
  const size = index.reduce((n, p) => n + p.length, 0);
  const end = new Uint8Array(22);
  const ev = new DataView(end.buffer);
  ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, files.length, true); ev.setUint16(10, files.length, true); ev.setUint32(12, size, true); ev.setUint32(16, at, true);
  const out = new Uint8Array(at + size + 22);
  let o = 0;
  for (const p of [...parts, ...index, end]) { out.set(p, o); o += p.length; }
  return out;
}

const MAX_ONE = 2_000_000;

/** The files in a zip that `want` asks for. Throws when it is not a zip or it is damaged. */
export async function readZip(zip: Uint8Array, want: (name: string) => boolean): Promise<ZipFile[]> {
  const v = new DataView(zip.buffer, zip.byteOffset, zip.byteLength);
  let end = zip.length - 22;
  while (end >= 0 && v.getUint32(end, true) !== 0x06054b50) end--;
  if (end < 0) throw new Error('not a zip');
  const count = v.getUint16(end + 10, true);
  let at = v.getUint32(end + 16, true);
  const out: ZipFile[] = [];
  const dec = new TextDecoder();
  for (let i = 0; i < count; i++) {
    if (v.getUint32(at, true) !== 0x02014b50) throw new Error('damaged zip');
    const method = v.getUint16(at + 10, true);
    const crc = v.getUint32(at + 16, true);
    const packed = v.getUint32(at + 20, true);
    const size = v.getUint32(at + 24, true);
    const nameLength = v.getUint16(at + 28, true);
    const local = v.getUint32(at + 42, true);
    const name = dec.decode(zip.subarray(at + 46, at + 46 + nameLength));
    at += 46 + nameLength + v.getUint16(at + 30, true) + v.getUint16(at + 32, true);
    if (!want(name) || size > MAX_ONE) continue;
    const from = local + 30 + v.getUint16(local + 26, true) + v.getUint16(local + 28, true);
    let data = zip.slice(from, from + packed);
    if (method === 8) {
      const plain = new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
      data = new Uint8Array(await new Response(plain).arrayBuffer());
    } else if (method !== 0) throw new Error('unknown packing');
    if (data.length !== size || crc32(data) !== crc) throw new Error('damaged zip');
    out.push({ name, data });
  }
  return out;
}
