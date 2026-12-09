import {Sfx, typeTicks} from './sfxutil';
export const D = 35.18;
export const T = {
  steps: [2.85, 8.70, 13.95, 21.43, 26.25],
  end: [8.70, 13.95, 21.43, 26.25, 30.25],
  ctaStart: 30.25,
  intro: {wa: 0.31, claude: 0.9, five: 2.05},
  s1: {head: 3.7, btn: 4.3, click1: 4.94, app: 5.0, name: 5.1, row: 5.93, click2: 6.17, test: 7.03, free: 7.76, num: 7.9},
  s2: {label: 9.62, plus: 10.4, click: 11.11, node: 11.2, trig: 11.34, m1: 12.47, m2: 12.73, m3: 13.13},
  s3: {trig: 14.1, agent: 15.03, text: 15.76, claude: 16.24, r1: 17.41, r2: 18.09, r3: 19.29, ok: 20.45},
  s4: {agent: 21.6, link: 22.04, wa: 22.80, cust: 23.5, dot: 23.96, reply: 24.9, deliv: 25.72},
  s5: {nodes: 26.4, tog: 27.0, click: 27.40, msg: 28.52, reply: 29.72},
  cta: {pre: 30.36, follow: 32.0, comment: 32.87, type: 33.13, typeEnd: 33.85, photo: 32.78, inbox: 33.86},
};
const phrase = {
  s1: 'My WhatsApp bot', n1: '+•• ••• ••••••', k1: 'Hi, are you open?',
};
export const COPY = phrase;
export const SFX28: Sfx = (() => {
  const t = T;
  const pops = [t.intro.wa, t.intro.claude, t.intro.five, t.s1.head, t.s1.btn, t.s1.app, t.s1.row, t.s1.test, t.s1.free,
    t.s2.label, t.s2.plus, t.s2.node, t.s2.m1, t.s2.m2, t.s2.m3, t.s3.trig, t.s3.agent, t.s3.claude, t.s3.ok,
    t.s4.agent, t.s4.wa, t.s4.cust, t.s4.reply, t.s4.deliv, t.s5.nodes, t.s5.tog, t.s5.reply, t.cta.pre, t.cta.comment, t.cta.comment + 0.18];
  const ticks = [t.s1.click1, t.s1.click2, t.s2.click, t.s3.r1 - 0.05, t.s3.r2 - 0.05, t.s3.r3 - 0.05, 22.85, t.s5.click,
    ...typeTicks(t.s1.name, phrase.s1.length, 18), ...typeTicks(t.s3.r1, 30, 30, 4), ...typeTicks(t.s3.r2, 30, 30, 4), ...typeTicks(t.s3.r3, 30, 30, 4),
    ...typeTicks(t.s5.msg, phrase.k1.length, 18), ...typeTicks(t.cta.type, 5, 7)];
  const swishes = [...t.steps, t.ctaStart].map((x) => x - 0.05);
  return {pops, ticks, swishes};
})();
