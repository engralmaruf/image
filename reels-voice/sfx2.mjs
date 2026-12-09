// Synthesised soft pops / ticks / swishes only (no chimes, no noise whooshes). Writes out/sfx-<rank>.wav
import {build} from 'esbuild';
import fs from 'fs';
await build({entryPoints: ['src/reels.ts'], bundle: true, format: 'esm', outfile: 'out/reels.mjs', logLevel: 'error', loader: {'.json': 'json'}});
const {REELS} = await import('./out/reels.mjs');
const SR = 44100;
for (const r of REELS) {
  const dur = r.dur + 0.5;
  const buf = new Float32Array(Math.ceil(dur * SR));
  const add = (t, f) => { const i0 = Math.floor(t * SR); f((i, v) => { if (i0 + i >= 0 && i0 + i < buf.length) buf[i0 + i] += v; }); };
  const pop = (t, g = 1) => add(t, (w) => { const n = 0.09 * SR; let ph = 0; for (let i = 0; i < n; i++) { const x = i / n, f = 520 - 260 * x; ph += 2 * Math.PI * f / SR; w(i, Math.sin(ph) * Math.exp(-x * 5) * 0.5 * g); } });
  const tick = (t) => add(t, (w) => { const n = 0.035 * SR; for (let i = 0; i < n; i++) { const x = i / n; w(i, Math.sin(2 * Math.PI * 1700 * i / SR) * Math.exp(-x * 7) * 0.3); } });
  // soft pitched swipe: sine glide with smooth envelope (not noise)
  const swish = (t) => add(t, (w) => { const n = 0.26 * SR; let ph = 0; for (let i = 0; i < n; i++) { const x = i / n, f = 260 + 520 * x * x; ph += 2 * Math.PI * f / SR; w(i, Math.sin(ph) * Math.sin(Math.PI * x) ** 2 * 0.35); } });
  r.scenes.forEach((s, i) => { if (i) swish(s.start - 0.05); });
  r.mods.forEach((m) => { m.chips.forEach((c) => pop(c.at, 0.6)); m.cards.forEach((c) => { pop(c.at); (c.items || []).forEach((it) => pop(it.at, 0.5)); }); });
  const c = r.cta; pop(c.comment - 0.1); pop(c.kw - 0.1); pop(c.line - 0.2, 0.6);
  for (let k = 0; k < r.keyword.length; k++) tick(c.typeFrom + k * (c.typeTo - c.typeFrom) / r.keyword.length);
  const pcm = Buffer.alloc(buf.length * 2);
  buf.forEach((v, i) => pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 30000), i * 2));
  const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  fs.writeFileSync(`out/sfx-${r.rank}.wav`, Buffer.concat([h, pcm]));
}
console.log('sfx ok');
