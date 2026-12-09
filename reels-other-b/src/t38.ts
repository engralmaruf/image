import {Sfx, typeTicks} from './sfxutil';
export const D = 37.741;
export const T = {
  steps: [0, 3.95, 10.1, 16.3, 21.5], ctaStart: 27.3,
  s1: {clock: 0.28, hours: 0.59, n8n: 1.48, chip: 2.56, bar: 0.9},
  s2: {owner: 4.33, coach: 5.10, time: 5.81, clients: 6.78, content: 7.46, mess: 8.49, x: 9.27},
  s3: {n8n: 10.2, dim: 10.94, make: 11.79, tiles: [13.76, 14.38, 14.92, 15.37], clicks: [14.0, 14.6, 15.1, 15.55]},
  s4: {post: 16.36, make: 16.6, logos: [17.11, 17.36, 17.65, 17.76], timer: 17.95, timerEnd: 18.85, checks: [19.43, 19.95, 20.78]},
  s5: {rec: 21.65, title: 22.45, player: 21.7, chips: [22.23, 22.45, 26.52], play: 23.0, logos: [23.4, 23.7, 24.0, 24.3], clicks: [24.78, 25.04, 26.52, 26.66]},
  cta: {comment: 27.36, type: 27.81, typeEnd: 28.5, photo: 35.34, fill: 28.0, free: 30.43, extra: 31.11, hireType: 35.70, hireEnd: 36.3},
};
export const SFX38: Sfx = (() => {
  const t = T;
  const pops = [t.s1.clock, t.s1.hours, t.s1.n8n, t.s1.chip, t.s2.owner, t.s2.coach, t.s2.time, t.s2.clients, t.s2.content, t.s2.mess, t.s2.x,
    t.s3.n8n, t.s3.make, ...t.s3.tiles, t.s4.post, t.s4.make, ...t.s4.logos, t.s4.timer, ...t.s4.checks,
    t.s5.rec, t.s5.title, t.s5.player, ...t.s5.chips, ...t.s5.logos, t.cta.comment, t.cta.comment + 0.18, t.cta.fill, t.cta.free, t.cta.extra];
  const ticks = [...t.s3.clicks, t.s5.play, ...t.s5.clicks, ...typeTicks(t.cta.type, 7, 7 / 0.69, 2), ...typeTicks(t.cta.hireType, 4, 4 / 0.6, 1)];
  const swishes = [...t.steps.slice(1), t.ctaStart].map((x) => x - 0.05);
  return {pops, ticks, swishes};
})();
