// Generates the grain tiles in public/textures/ used by the ground-leather,
// ground-concrete and ground-wall utilities in src/app/globals.css.
//
// Run it again only if you want to change a texture:
//   node scripts/generate-textures.mjs
// It overwrites the PNGs and prints the matching CSS colours to paste into
// globals.css (the base colours depend on the generated noise, see below).
//
// No dependencies: Node's zlib is enough to write a PNG.
//
// How it reproduces the old look
// ------------------------------
// The grounds used to be inline SVGs with <feTurbulence> noise blended onto
// the section with background-blend-mode (overlay or multiply). Browsers had
// to run that filter, and the blend, every time they painted a section tile.
//
// This script runs the same noise once (a port of the reference
// feTurbulence code from the SVG/Filter Effects spec, same baseFrequency,
// numOctaves, seed, opacity and greyscale step) and bakes the blend in:
//
// - On a dark backdrop (every channel <= 50%), `overlay` is just a multiply:
//   result = backdrop * (1 - a + 2a * noise). `multiply` is also a multiply:
//   result = backdrop * (1 - a + a * noise). So each texture layer only
//   scales the colour underneath by a per-pixel factor f.
// - A plain black pixel with alpha (1 - g), painted normally, also scales
//   what's underneath by g. So each layer becomes a black PNG whose alpha
//   is 1 - f / fMax, painted with no blend mode at all.
// - Because overlay can brighten (f > 1), the base colour is multiplied by
//   fMax up front. The PNG then darkens it back down pixel by pixel. The
//   result is the same as before, without any blending.

import { deflateSync } from "node:zlib";
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT_DIR = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "textures");

// ---------------------------------------------------------------------------
// feTurbulence (fractalNoise), ported from the spec's reference implementation.

const BSize = 0x100;
const BM = 0xff;
const PerlinN = 0x1000;
const RAND_m = 2147483647;
const RAND_a = 16807;
const RAND_q = 127773;
const RAND_r = 2836;

function makeTurbulence(seed) {
  const lattice = new Int32Array(BSize + BSize + 2);
  const gradient = [0, 1, 2, 3].map(() =>
    Array.from({ length: BSize + BSize + 2 }, () => [0, 0]),
  );

  let s = Math.trunc(seed);
  if (s <= 0) s = -(s % (RAND_m - 1)) + 1;
  if (s > RAND_m - 1) s = RAND_m - 1;
  const random = () => {
    let r = RAND_a * (s % RAND_q) - RAND_r * Math.trunc(s / RAND_q);
    if (r <= 0) r += RAND_m;
    s = r;
    return r;
  };

  let i;
  for (let k = 0; k < 4; k++) {
    for (i = 0; i < BSize; i++) {
      lattice[i] = i;
      for (let j = 0; j < 2; j++) {
        gradient[k][i][j] = ((random() % (BSize + BSize)) - BSize) / BSize;
      }
      const len = Math.hypot(gradient[k][i][0], gradient[k][i][1]) || 1;
      gradient[k][i][0] /= len;
      gradient[k][i][1] /= len;
    }
  }
  while (--i) {
    const k = lattice[i];
    const j = random() % BSize;
    lattice[i] = lattice[j];
    lattice[j] = k;
  }
  for (i = 0; i < BSize + 2; i++) {
    lattice[BSize + i] = lattice[i];
    for (let k = 0; k < 4; k++) {
      gradient[k][BSize + i] = [...gradient[k][i]];
    }
  }

  const sCurve = (t) => t * t * (3 - 2 * t);
  const lerp = (t, a, b) => a + t * (b - a);

  function noise2(channel, x, y, st) {
    let t = x + PerlinN;
    let bx0 = Math.trunc(t);
    let bx1 = bx0 + 1;
    const rx0 = t - Math.trunc(t);
    const rx1 = rx0 - 1;
    t = y + PerlinN;
    let by0 = Math.trunc(t);
    let by1 = by0 + 1;
    const ry0 = t - Math.trunc(t);
    const ry1 = ry0 - 1;

    if (bx0 >= st.wrapX) bx0 -= st.width;
    if (bx1 >= st.wrapX) bx1 -= st.width;
    if (by0 >= st.wrapY) by0 -= st.height;
    if (by1 >= st.wrapY) by1 -= st.height;
    bx0 &= BM;
    bx1 &= BM;
    by0 &= BM;
    by1 &= BM;

    const i0 = lattice[bx0];
    const j0 = lattice[bx1];
    const g = gradient[channel];
    const b00 = g[lattice[i0 + by0]];
    const b10 = g[lattice[j0 + by0]];
    const b01 = g[lattice[i0 + by1]];
    const b11 = g[lattice[j0 + by1]];
    const sx = sCurve(rx0);
    const sy = sCurve(ry0);
    const a = lerp(sx, rx0 * b00[0] + ry0 * b00[1], rx1 * b10[0] + ry0 * b10[1]);
    const b = lerp(sx, rx0 * b01[0] + ry1 * b01[1], rx1 * b11[0] + ry1 * b11[1]);
    return lerp(sy, a, b);
  }

  // Fractal noise for one channel at (x, y), stitched so a tile of
  // tileSize x tileSize repeats seamlessly.
  return function turbulence(channel, x, y, baseFreq, octaves, tileSize) {
    const lo = Math.floor(tileSize * baseFreq) / tileSize;
    const hi = Math.ceil(tileSize * baseFreq) / tileSize;
    const freq = lo > 0 && baseFreq / lo < hi / baseFreq ? lo : hi;

    const st = {};
    st.width = Math.trunc(tileSize * freq + 0.5);
    st.wrapX = PerlinN + st.width;
    st.height = st.width;
    st.wrapY = st.wrapX;

    let sum = 0;
    let vx = x * freq;
    let vy = y * freq;
    let ratio = 1;
    for (let o = 0; o < octaves; o++) {
      sum += noise2(channel, vx, vy, st) / ratio;
      vx *= 2;
      vy *= 2;
      ratio *= 2;
      st.width += st.width;
      st.wrapX = 2 * st.wrapX - PerlinN;
      st.height += st.height;
      st.wrapY = 2 * st.wrapY - PerlinN;
    }
    return sum;
  };
}

const clamp01 = (v) => Math.min(1, Math.max(0, v));
const linearToSrgb = (c) =>
  c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(c, 1 / 2.4) - 0.055;

// The old SVG: <feTurbulence type="fractalNoise"> → <feColorMatrix
// type="saturate" values="0"> (both in linearRGB, the filter default) on a
// rect with opacity `opacity`. Returns, per pixel, the grey value (sRGB 0–1)
// and its alpha, which is what got blended onto the section.
function noiseLayer({ size, baseFrequency, numOctaves, seed = 0, opacity }) {
  const turbulence = makeTurbulence(seed);
  const grey = new Float64Array(size * size);
  const alpha = new Float64Array(size * size);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const c = [0, 1, 2, 3].map((ch) =>
        clamp01((turbulence(ch, x, y, baseFrequency, numOctaves, size) + 1) / 2),
      );
      const lum = 0.213 * c[0] + 0.715 * c[1] + 0.072 * c[2];
      grey[y * size + x] = linearToSrgb(clamp01(lum));
      alpha[y * size + x] = opacity * c[3];
    }
  }
  return { size, grey, alpha };
}

// Per-pixel factor by which a blended layer scales a dark backdrop.
function factors({ grey, alpha }, mode) {
  return grey.map((g, i) => {
    const a = alpha[i];
    return mode === "overlay" ? 1 - a + 2 * a * g : 1 - a + a * g;
  });
}

// ---------------------------------------------------------------------------
// Minimal PNG writer: indexed colour, every palette entry black with its own
// alpha (tRNS chunk). One byte per pixel, which keeps the files small.

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
function crc32(buf) {
  let c = 0xffffffff;
  for (const b of buf) c = crcTable[(c ^ b) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length);
  const body = Buffer.concat([Buffer.from(type, "ascii"), data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(body));
  return Buffer.concat([len, body, crc]);
}

// Picks the PNG row filter (None/Sub/Up/Average/Paeth) that compresses best.
function filterRows(pixels, size) {
  const out = [];
  let prev = new Uint8Array(size);
  for (let y = 0; y < size; y++) {
    const row = pixels.subarray(y * size, (y + 1) * size);
    let best = null;
    let bestScore = Infinity;
    for (let f = 0; f < 5; f++) {
      const line = new Uint8Array(size + 1);
      line[0] = f;
      for (let x = 0; x < size; x++) {
        const a = x > 0 ? row[x - 1] : 0;
        const b = prev[x];
        const c = x > 0 ? prev[x - 1] : 0;
        let pred = 0;
        if (f === 1) pred = a;
        else if (f === 2) pred = b;
        else if (f === 3) pred = (a + b) >> 1;
        else if (f === 4) {
          const p = a + b - c;
          const pa = Math.abs(p - a);
          const pb = Math.abs(p - b);
          const pc = Math.abs(p - c);
          pred = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
        }
        line[x + 1] = (row[x] - pred) & 0xff;
      }
      const score = line.reduce((s, v, i) => (i === 0 ? s : s + (v < 128 ? v : 256 - v)), 0);
      if (score < bestScore) {
        bestScore = score;
        best = line;
      }
    }
    out.push(best);
    prev = row;
  }
  return Buffer.concat(out);
}

function writeAlphaPng(file, alphaBytes, size) {
  // Palette sorted by alpha so neighbouring pixels get neighbouring indexes.
  const levels = [...new Set(alphaBytes)].sort((a, b) => a - b);
  const index = new Map(levels.map((v, i) => [v, i]));
  const pixels = Uint8Array.from(alphaBytes, (v) => index.get(v));

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 3; // indexed colour
  const png = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk("IHDR", ihdr),
    chunk("PLTE", Buffer.alloc(levels.length * 3)), // all black
    chunk("tRNS", Buffer.from(levels)),
    chunk("IDAT", deflateSync(filterRows(pixels, size), { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
  writeFileSync(join(OUT_DIR, file), png);
  return png.length;
}

// One texture layer: black with alpha 1 - f / fMax. Returns fMax, the gain
// the base colour has to carry. `step` rounds alpha to multiples of
// step/255 to shrink the file: on these dark grounds a step of 3 moves the
// final colour by under one 8-bit level, so it's invisible.
function bake(file, layer, mode, step = 1) {
  const f = factors(layer, mode);
  const fMax = f.reduce((m, v) => Math.max(m, v), 0);
  const alphaBytes = Uint8Array.from(f, (v) =>
    Math.min(255, Math.round(((1 - v / fMax) * 255) / step) * step),
  );
  const bytes = writeAlphaPng(file, alphaBytes, layer.size);
  console.log(`${file}: ${layer.size}x${layer.size}, ${(bytes / 1024).toFixed(1)} KB`);
  return fMax;
}

const hex = (rgb, gain) =>
  "#" +
  rgb
    .map((c) => Math.min(255, Math.round(c * gain)).toString(16).padStart(2, "0"))
    .join("");
const rgbOf = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));

// ---------------------------------------------------------------------------
// The grounds. Parameters are exactly those of the old inline SVGs.

mkdirSync(OUT_DIR, { recursive: true });

// Leather: fine grain (overlay, 35%) over a radial gradient.
const leatherGain = bake(
  "leather-grain.png",
  noiseLayer({ size: 200, baseFrequency: 0.85, numOctaves: 3, opacity: 0.35 }),
  "overlay",
);

// Concrete: large mottling (overlay, 70%) + fine grain (overlay, 30%).
const concreteGain =
  bake(
    "concrete-mottle.png",
    noiseLayer({ size: 400, baseFrequency: 0.035, numOctaves: 5, seed: 3, opacity: 0.7 }),
    "overlay",
    3,
  ) *
  bake(
    "concrete-grain.png",
    noiseLayer({ size: 200, baseFrequency: 0.9, numOctaves: 2, opacity: 0.3 }),
    "overlay",
  );

// Wall: large mottling (multiply, 35%) + fine grain (multiply, 25%). Multiply
// never brightens, so its gain is ~1.
const wallGain =
  bake(
    "wall-mottle.png",
    noiseLayer({ size: 400, baseFrequency: 0.02, numOctaves: 5, seed: 11, opacity: 0.35 }),
    "multiply",
  ) *
  bake(
    "wall-grain.png",
    noiseLayer({ size: 200, baseFrequency: 0.9, numOctaves: 2, opacity: 0.25 }),
    "multiply",
  );

const leatherStops = ["#3a2c25", "#241b17", "#140f0d"].map((h) => hex(rgbOf(h), leatherGain));

console.log(`
Base colours for globals.css (the original colour times the layer gain):
  ground-leather  gradient stops ${leatherStops.join(", ")} (gain ${leatherGain.toFixed(4)})
  ground-concrete background-color ${hex(rgbOf("#3b3a38"), concreteGain)} (gain ${concreteGain.toFixed(4)})
  ground-wall     background-color ${hex(rgbOf("#b9b3aa"), wallGain)} (gain ${wallGain.toFixed(4)})`);
