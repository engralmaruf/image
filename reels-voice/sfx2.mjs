// usage: node sfx2.mjs <rank> <duration>  -> out/sfx-<rank>.wav  (soft tonal pops/ticks/swishes only: no chimes, no noise)
import {build} from 'esbuild';
import fs from 'fs';
await build({entryPoints: ['src/other/sfxdata.ts'], bundle: true, format: 'esm', outfile: 'out/sfxdata.mjs', logLevel: 'error'});
const {SFX} = await import('./out/sfxdata.mjs?' + Date.now());
const rank = +process.argv[2], dur = +process.argv[3] + 0.5, ev = SFX[rank];
const SR = 44100, buf = new Float32Array(Math.ceil(dur * SR));
const add = (t, n, f) => { const i0 = Math.floor(t * SR); for (let i = 0; i < n * SR; i++) if (i0 + i < buf.length && i0 + i >= 0) buf[i0 + i] += f(i / (n * SR), i); };
const sweep = (t, n, f0, f1, g, decay) => { let ph = 0; add(t, n, (x) => { ph += 2 * Math.PI * (f0 + (f1 - f0) * x) / SR; return Math.sin(ph) * Math.exp(-x * decay) * g * Math.min(1, x * 40); }); };
ev.pop.forEach((t) => sweep(t, 0.09, 520, 260, 0.5, 5));
ev.tick.forEach((t) => sweep(t, 0.035, 1700, 1500, 0.3, 6));
ev.swish.forEach((t) => { let ph = 0; add(t, 0.22, (x) => { ph += 2 * Math.PI * (280 + 440 * x) / SR; return Math.sin(ph) * Math.sin(Math.PI * x) * 0.3; }); });
const pcm = Buffer.alloc(buf.length * 2);
buf.forEach((v, i) => pcm.writeInt16LE(Math.max(-1, Math.min(1, v)) * 30000, i * 2));
const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
fs.writeFileSync(`out/sfx-${rank}.wav`, Buffer.concat([h, pcm]));
