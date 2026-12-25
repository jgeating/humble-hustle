// Study files (.cvs, MODULES.md): the data a module draws, a file of its own beside the model. The same container as .cvz:
// gzip of "CVS1", the header's length, a JSON header, one binary block. An array is named in the header by a reference
// [offset, bytes, dtype, shape] or [offset, bytes, dtype, shape, [lo, hi]] (whole numbers standing for lo to hi).
// Written by cadview/cvs.py.
import { bytesOf, gunzip } from './format.js';

const TYPES = { f4: Float32Array, f8: Float64Array, i1: Int8Array, u1: Uint8Array, i2: Int16Array, u2: Uint16Array, i4: Int32Array, u4: Uint32Array };

export function parseStudy(buf, name = 'study') {
  const u8 = new Uint8Array(buf), td = new TextDecoder();
  if (td.decode(u8.subarray(0, 4)) !== 'CVS1') throw new Error(`${name}: not a study file (.cvs)`);
  const n = new DataView(buf).getUint32(4, true), header = JSON.parse(td.decode(u8.subarray(8, 8 + n))), base = 8 + n + ((4 - (n % 4)) % 4), seen = new Map();
  return {
    header,
    // the numbers behind a reference, as a typed array with its `shape` on it; the same array each time it is asked for
    array(ref) {
      if (!Array.isArray(ref) || !TYPES[ref[2]]) throw new Error(`${name}: ${JSON.stringify(ref)} is not a reference to an array`);
      const key = ref.slice(0, 3).join(); if (seen.has(key)) return seen.get(key);
      const [o, bytes, type, shape, range] = ref, T = TYPES[type];
      let a = new T(buf.slice(base + o, base + o + bytes));
      if (range) { const full = { u1: 255, u2: 65535 }[type], k = (range[1] - range[0]) / full; a = Float32Array.from(a, (q) => range[0] + q * k); }
      a.shape = shape || [a.length]; seen.set(key, a); return a;
    },
  };
}

export async function readStudy(src, onProgress) {
  let buf = await bytesOf(src, onProgress); const u8 = new Uint8Array(buf, 0, Math.min(2, buf.byteLength));
  if (u8[0] === 0x1f && u8[1] === 0x8b) buf = await gunzip(buf);
  return parseStudy(buf, typeof src === 'string' ? src.split('/').pop() : 'study');
}
