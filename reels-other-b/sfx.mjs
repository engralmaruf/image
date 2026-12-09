import {build} from 'esbuild';
import fs from 'fs';
await build({entryPoints: ['src/sfxdata.ts'], bundle: true, format: 'esm', outfile: 'out/sfxdata.mjs', logLevel: 'error'});
const {ALL} = await import('./out/sfxdata.mjs');
const SR = 44100;
for (const [rank, {dur, sfx}] of Object.entries(ALL)) {
  const buf = new Float32Array(Math.ceil((dur + 0.5) * SR));
  const add = (t, n, f) => { const i0 = Math.max(0, Math.floor(t * SR)); for (let i = 0; i < n && i0 + i < buf.length; i++) buf[i0 + i] += f(i / n, i); };
  const pop = (t) => { let ph = 0; add(t, 0.09 * SR, (x) => { ph += 2 * Math.PI * (520 - 260 * x) / SR; return Math.sin(ph) * Math.exp(-x * 5) * 0.5; }); };
  const tick = (t) => { let ph = 0; add(t, 0.025 * SR, (x) => { ph += 2 * Math.PI * 1500 / SR; return Math.sin(ph) * Math.exp(-x * 7) * 0.35; }); };
  const swish = (t) => { let ph = 0; add(t, 0.26 * SR, (x) => { ph += 2 * Math.PI * (280 + 520 * x) / SR; return Math.sin(ph) * Math.sin(Math.PI * x) * 0.3; }); };
  sfx.pops.forEach(pop); sfx.ticks.forEach(tick); sfx.swishes.forEach(swish);
  const pcm = Buffer.alloc(buf.length * 2);
  buf.forEach((v, i) => pcm.writeInt16LE(Math.round(Math.max(-1, Math.min(1, v)) * 30000), i * 2));
  const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + pcm.length, 4); h.write('WAVEfmt ', 8); h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(SR, 24); h.writeUInt32LE(SR * 2, 28); h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(pcm.length, 40);
  fs.writeFileSync(`out/sfx-${rank}.wav`, Buffer.concat([h, pcm]));
}
