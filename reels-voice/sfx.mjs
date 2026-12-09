// usage: node sfx.mjs <rank>  -> out/sfx-<rank>.wav  (soft synthesized tonal pops, ticks and swishes only; no chimes, no noise whooshes)
import fs from 'fs';
const {REELS} = await import('./out/specs.mjs');
const r = REELS.find((x) => x.rank === +process.argv[2]);
const SR = 44100;
const buf = new Float32Array(Math.ceil((r.frames / r.fps + 0.5) * SR));
const add = (t, f) => { const i0 = Math.floor(t * SR); f((i, v) => { if (i0 + i >= 0 && i0 + i < buf.length) buf[i0 + i] += v; }); };
const pop = (t, g = 1) => add(t, (w) => { const n = 0.09 * SR; let ph = 0; for (let i = 0; i < n; i++) { const x = i / n, f = 520 - 260 * x; ph += 2 * Math.PI * f / SR; w(i, Math.sin(ph) * Math.exp(-x * 5) * 0.5 * g); } });
const tick = (t) => add(t, (w) => { const n = 0.025 * SR; let ph = 0; for (let i = 0; i < n; i++) { const x = i / n; ph += 2 * Math.PI * 1500 / SR; w(i, Math.sin(ph) * Math.exp(-x * 7) * 0.3); } });
const swish = (t) => add(t, (w) => { const n = 0.26 * SR; let ph = 0; for (let i = 0; i < n; i++) { const x = i / n; ph += 2 * Math.PI * (260 + 520 * x) / SR; w(i, Math.sin(ph) * Math.sin(Math.PI * x) ** 2 * 0.35); } });
r.scenes.forEach((s, i) => { if (i) swish(s.start - 0.05); });
r.mods.forEach((m) => { m.chips.forEach((c) => pop(c.at, 0.6)); m.cards.forEach((c) => { pop(c.at); (c.items || []).forEach((it) => pop(it.at, 0.5)); }); });
const cta = r.scenes.at(-1).start; pop(cta + 0.1); pop(cta + 0.4); pop(cta + 0.8, 0.6);
const rate = Math.min(0.22, 2.2 / r.keyword.length);
for (let k = 0; k < r.keyword.length; k++) tick(cta + 1.0 + k * rate);
const pcm = Buffer.alloc(buf.length * 2);
buf.forEach((v, i) => pcm.writeInt16LE(Math.max(-1, Math.min(1, v)) * 30000, i * 2));
const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
fs.writeFileSync(`out/sfx-${r.rank}.wav`, Buffer.concat([h, pcm]));
