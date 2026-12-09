import {build} from 'esbuild';
import fs from 'fs';
await build({entryPoints: ['src/data.ts'], bundle: true, format: 'esm', outfile: 'out/data.mjs', logLevel: 'error'});
const {REELS} = await import('./out/data.mjs');
const SR = 44100;
for (const r of REELS) {
  const dur = r.frames / r.fps + 0.5;
  const buf = new Float32Array(Math.ceil(dur * SR));
  const add = (t, f) => { let i0 = Math.floor(t * SR); f((i, v) => { if (i0 + i < buf.length) buf[i0 + i] += v; }); };
  const pop = (t, g = 1) => add(t, (w) => { const n = 0.09 * SR; let ph = 0; for (let i = 0; i < n; i++) { const x = i / n, f = 520 - 260 * x; ph += 2 * Math.PI * f / SR; w(i, Math.sin(ph) * Math.exp(-x * 5) * 0.5 * g); } });
  const tick = (t) => add(t, (w) => { const n = 0.03 * SR; for (let i = 0; i < n; i++) w(i, (Math.random() * 2 - 1) * Math.exp(-i / n * 8) * 0.35); });
  const swish = (t) => add(t, (w) => { const n = 0.28 * SR; let lp = 0; for (let i = 0; i < n; i++) { const x = i / n, a = 0.05 + 0.5 * x; lp += a * ((Math.random() * 2 - 1) - lp); w(i, lp * Math.sin(Math.PI * x) * 0.7); } });
  r.scenes.forEach((s, i) => { if (i) swish(s.start - 0.05); });
  r.mods.forEach((m) => { m.chips.forEach((c) => pop(c.at, 0.6)); m.cards.forEach((c) => { pop(c.at); (c.items || []).forEach((it) => pop(it.at, 0.5)); if (c.approve) tick(c.approve.click); }); });
  const cta = r.scenes.at(-1).start; pop(cta + 0.1); pop(cta + 0.4); pop(cta + 0.8, 0.6); for (let k = 0; k < r.keyword.length; k++) tick(cta + 1.25 + k * 0.25);
  const pcm = Buffer.alloc(buf.length * 2);
  buf.forEach((v, i) => pcm.writeInt16LE(Math.max(-1, Math.min(1, v)) * 30000, i * 2));
  const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  fs.writeFileSync(`out/sfx-${r.id}.wav`, Buffer.concat([h, pcm]));
}
