// Synthesizes the reel sound effects (no recordings, no copyrighted audio).
// Soft sine pops / ticks / clicks only: no chimes, no noise whooshes.
import fs from "node:fs";
const SR = 44100;
function write(name, samples) {
  let peak = 0;
  for (const s of samples) peak = Math.max(peak, Math.abs(s));
  const g = peak > 0 ? 0.8 / peak : 1;
  const buf = Buffer.alloc(44 + samples.length * 2);
  buf.write("RIFF", 0); buf.writeUInt32LE(36 + samples.length * 2, 4); buf.write("WAVE", 8);
  buf.write("fmt ", 12); buf.writeUInt32LE(16, 16); buf.writeUInt16LE(1, 20); buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(SR, 24); buf.writeUInt32LE(SR * 2, 28); buf.writeUInt16LE(2, 32); buf.writeUInt16LE(16, 34);
  buf.write("data", 36); buf.writeUInt32LE(samples.length * 2, 40);
  samples.forEach((s, i) => buf.writeInt16LE(Math.round(Math.max(-1, Math.min(1, s * g)) * 32767), 44 + i * 2));
  fs.writeFileSync(`public/sfx/${name}.wav`, buf);
}
function sweep(dur, f0, f1, decay, atk = 0.004) {
  const n = Math.floor(dur * SR), out = new Float32Array(n);
  let ph = 0;
  for (let i = 0; i < n; i++) {
    const t = i / SR, f = f0 + (f1 - f0) * (t / dur);
    ph += (2 * Math.PI * f) / SR;
    const env = Math.min(1, t / atk) * Math.exp(-t * decay);
    out[i] = Math.sin(ph) * env;
  }
  return out;
}
// pop: node appears
write("pop", sweep(0.18, 380, 820, 18));
// tick: tool node / small blip
write("tick", sweep(0.07, 1500, 1500, 55, 0.001));
// click: button / cta
write("click", sweep(0.05, 1100, 700, 80, 0.0005));
// swish: soft sine sweep for scene changes (no noise)
{ const a = sweep(0.45, 250, 1100, 7, 0.08); write("swish", a.map((v, i) => v * 0.5)); }
// thump: soft low pulse
write("thump", sweep(0.3, 110, 60, 11, 0.006));
// bed: quiet looping pad 10 s (two soft sines + slow pulse)
{
  const n = SR * 10, out = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    const t = i / SR;
    const pulse = 0.65 + 0.35 * Math.sin(2 * Math.PI * 0.5 * t);
    out[i] = (Math.sin(2 * Math.PI * 110 * t) * 0.5 + Math.sin(2 * Math.PI * 164.8 * t) * 0.3 + Math.sin(2 * Math.PI * 220 * t) * 0.15) * pulse;
    // fade in/out so it can loop or end cleanly
    out[i] *= Math.min(1, t / 0.6) * Math.min(1, (10 - t) / 0.8);
  }
  write("bed", out);
}
console.log("sfx written");
