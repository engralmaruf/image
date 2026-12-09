import {Sfx, typeTicks} from './sfxutil';
export const D = 16.588;
export const T = {
  scenes: [0, 2.5, 5.95, 9.98], ctaStart: 13.9,
  bot: 0.26, agents: 1.29, badge: 1.6, free: 2.21,
  nt: [2.99, 4.59], yt: 6.5, vids: [7.67, 7.91, 8.54], tag: 9.06,
  cover: 10.04, rows: [10.82, 11.88, 12.70],
  chips: [[0.0, 'LEARN AI AUTOMATION'], [1.08, 'AI AGENTS'], [1.6, '100% FREE'], [2.99, 'NO TECH EXPERT'], [6.5, 'MY YOUTUBE CHANNEL'], [7.91, 'BEGINNER FRIENDLY'], [10.82, 'SOCIAL MEDIA'], [11.88, 'EMAIL'], [12.7, 'COLD CALLING']] as [number, string][],
  cta: {pre: 14.0, comment: 15.11, type: 15.84, typeEnd: 16.42, photo: 14.19},
};
export const SFX42: Sfx = (() => {
  const t = T;
  const pops = [t.bot, t.agents, t.badge, t.free, ...t.nt, t.yt, ...t.vids, t.tag, t.cover, ...t.rows, ...t.chips.map((c) => c[0]), t.cta.pre, t.cta.comment, t.cta.comment + 0.18];
  const ticks = typeTicks(t.cta.type, 7, 7 / 0.58, 1);
  const swishes = [...t.scenes.slice(1), t.ctaStart].map((x) => x - 0.05);
  return {pops, ticks, swishes};
})();
