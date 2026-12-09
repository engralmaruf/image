import {Sfx, typeTicks} from './sfxutil';
export const D = 30.386;
export const T = {
  scenes: [0, 1.88, 8.0, 11.9, 17.3, 20.9], ctaStart: 24.55,
  hero: 0.0, hero2: 0.57,
  n8n: 2.04, k: [4.35, 5.29, 5.55], paid: [6.85, 7.0, 7.29],
  rows: [8.63, 9.53, 10.3], free: [10.59, 10.87, 11.15],
  mine: 12.07, tools: [13.83, 14.33, 15.01, 15.34, 15.70, 16.07], toolFree: [16.35, 16.5, 16.59],
  flow: [17.74, 18.77, 19.93], agent: 20.1,
  copyClick: 21.18, keyCard: 20.95, paste: 22.59, pasteClick: 22.5, wf: 22.0,
  cta: {pre: 24.63, follow: 26.47, comment: 27.30, type: 27.64, typeEnd: 28.8, photo: 27.99},
  chips: [[0.0, 'FREE API KEYS'], [2.04, 'n8n AI AGENTS'], [4.35, 'KEYS AGAIN + AGAIN'], [6.85, 'MOST ARE PAID'], [9.53, 'WEBSITE LIST'], [15.34, 'ALMOST ALL TOOLS'], [18.77, 'BUILD YOUR AGENTS'], [21.18, 'COPY + PASTE']] as [number, string][],
};
export const SFX23: Sfx = (() => {
  const t = T;
  const pops = [t.hero, t.hero2, t.n8n, ...t.k, ...t.paid, ...t.rows, ...t.free, t.mine, ...t.tools, ...t.toolFree, ...t.flow, t.agent, t.keyCard, t.wf,
    ...t.chips.map((c) => c[0]), t.cta.pre, t.cta.follow, t.cta.comment, t.cta.comment + 0.18];
  const ticks = [t.copyClick, t.pasteClick, ...typeTicks(t.paste, 12, 10, 2), ...typeTicks(t.cta.type, 12, 12 / 1.16, 2)];
  const swishes = [...t.scenes.slice(1), t.ctaStart].map((x) => x - 0.05);
  return {pops, ticks, swishes};
})();
