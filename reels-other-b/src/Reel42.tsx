import React from 'react';
import {Card, Logo, Tag, pop, INK, BLUE, BLUE_D, GREY, GREEN, POP, MONO, SERIF, LINE, Phrase, CtaCfg} from './kit';
import {ShellB, ScB} from './shellB';
import {D, T} from './t42';
import {words42} from './words';

const BotIcon: React.FC<{s?: number}> = ({s = 150}) => (
  <svg width={s} height={s} viewBox="0 0 64 64"><rect x={10} y={18} width={44} height={34} rx={10} fill="#EAF6FF" stroke={BLUE} strokeWidth={4} /><circle cx={24} cy={34} r={5} fill={BLUE} /><circle cx={40} cy={34} r={5} fill={BLUE} /><path d="M32 18V8" stroke={BLUE} strokeWidth={4} /><circle cx={32} cy={7} r={4} fill={BLUE} /></svg>
);
const A = (t: number) => {
  const b = pop(t, T.bot, 0.45), g = pop(t, T.badge, 0.4), f = pop(t, T.free, 0.3);
  return (
    <>
      <Card style={{left: 190, top: 540, width: 700, height: 440, borderRadius: 48, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6, opacity: b.op, transform: `scale(${b.sc})`}}>
        <BotIcon s={200} />
        <div style={{fontFamily: POP, fontWeight: 800, fontSize: 64, color: INK, opacity: pop(t, T.agents).op}}>AI AGENTS</div>
      </Card>
      <div style={{position: 'absolute', left: 580, top: 480, transform: `rotate(8deg) scale(${g.sc})`, opacity: g.op, background: GREEN, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 50, letterSpacing: 3, borderRadius: 18, padding: '10px 28px', boxShadow: '0 10px 24px rgba(34,197,94,0.45)'}}>100% FREE</div>
    </>
  );
};
const B = (t: number) => (
  <>
    {[['NO TECH EXPERT', 'needed', T.nt[0]], ['YES, IT IS', 'really possible', T.nt[1]]].map(([a, b, at], i) => {
      const p = pop(t, at as number, 0.4);
      return (
        <Card key={i} style={{left: 90, top: 520 + i * 330, width: 900, height: 280, borderRadius: 40, display: 'flex', alignItems: 'center', gap: 36, padding: '0 50px', opacity: p.op, transform: `scale(${p.sc})`}}>
          <div style={{width: 120, height: 120, borderRadius: 60, background: GREEN, color: '#fff', fontSize: 80, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
          <div>
            <div style={{fontFamily: POP, fontWeight: 800, fontSize: 60, color: INK, lineHeight: 1.1}}>{a}</div>
            <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 78, color: BLUE, lineHeight: 1}}>{b}</div>
          </div>
        </Card>
      );
    })}
  </>
);
const Thumb: React.FC<{x: number; y: number; at: number; t: number}> = ({x, y, at, t}) => {
  const p = pop(t, at, 0.36);
  return (
    <Card style={{left: x, top: y, width: 290, height: 250, borderRadius: 26, opacity: p.op, transform: `scale(${p.sc})`, overflow: 'hidden'}}>
      <div style={{height: 150, background: 'linear-gradient(135deg,#BFE3FF,#8CCBFF)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <svg width={70} height={70} viewBox="0 0 24 24"><circle cx={12} cy={12} r={11} fill="#fff" /><path d="M9.5 7.5v9l7-4.5z" fill={BLUE} /></svg>
      </div>
      <div style={{padding: '12px 16px', fontFamily: POP, fontWeight: 700, fontSize: 24, color: INK, lineHeight: 1.2}}>Beginner tutorial<div style={{fontFamily: MONO, fontSize: 17, color: GREY, letterSpacing: 2}}>SAMPLE</div></div>
    </Card>
  );
};
const C = (t: number) => {
  const y = pop(t, T.yt, 0.45);
  return (
    <>
      <Card style={{left: 60, top: 500, width: 960, height: 210, borderRadius: 40, display: 'flex', alignItems: 'center', gap: 34, padding: '0 40px', opacity: y.op, transform: `scale(${y.sc})`}}>
        <Logo name="fp_youtube" size={140} />
        <div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: BLUE_D}}>MY OWN CHANNEL</div>
          <div style={{fontFamily: POP, fontWeight: 800, fontSize: 68, color: INK, lineHeight: 1.1}}>YouTube</div>
        </div>
      </Card>
      {[0, 1, 2].map((i) => <Thumb key={i} x={50 + i * 330} y={760} at={T.vids[i]} t={t} />)}
      <Tag text="BEGINNER FRIENDLY AI AUTOMATION TUTORIALS" x={60} y={1040} at={T.tag} t={t} size={22} />
    </>
  );
};
const Icon: React.FC<{k: number}> = ({k}) => (
  <svg width={80} height={80} viewBox="0 0 64 64" fill="none" stroke={BLUE} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    {k === 0 && <path d="M8 12h40v28H26l-10 10v-10H8z" />}
    {k === 1 && <><rect x={6} y={14} width={52} height={36} rx={6} /><path d="M8 18 32 36 56 18" /></>}
    {k === 2 && <path d="M14 8h12l4 14-7 4c4 8 8 12 16 16l4-7 14 4v12c0 4-4 6-8 6C26 56 8 38 8 16c0-4 2-8 6-8z" />}
  </svg>
);
const rowsT = ['Social media', 'Email', 'Cold calling'];
const D_ = (t: number) => {
  const c = pop(t, T.cover, 0.4);
  return (
    <>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 470, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 4, color: BLUE_D, opacity: c.op}}>WE COVER</div>
      {rowsT.map((r, i) => {
        const p = pop(t, T.rows[i], 0.4);
        return (
          <Card key={i} style={{left: 70, top: 540 + i * 200, width: 940, height: 165, borderRadius: 36, display: 'flex', alignItems: 'center', gap: 34, padding: '0 44px', opacity: p.op, transform: `scale(${p.sc})`}}>
            <div style={{width: 112, height: 112, borderRadius: 30, background: '#EAF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon k={i} /></div>
            <div style={{fontFamily: POP, fontWeight: 800, fontSize: 56, color: INK}}>{r} <span style={{color: BLUE}}>automation</span></div>
          </Card>
        );
      })}
    </>
  );
};
const scenes: ScB[] = [A, B, C, D_].map((body, i) => ({s: T.scenes[i], e: i < 3 ? T.scenes[i + 1] : T.ctaStart, body}));
const cta: CtaCfg = {start: T.ctaStart, end: D, keyword: 'YouTube', tComment: T.cta.comment, tType: T.cta.type, tTypeEnd: T.cta.typeEnd, tPhoto: T.cta.photo,
  pre: ['Want the', 'link?'], preAt: T.cta.pre, note: '', noteAt: 99};
const P = (...parts: [string, boolean?][]) => parts;
const ctaPhrases: Phrase[] = [
  {t: 13.95, parts: P(['Want the'], ['link?', true])},
  {t: 15.11, parts: P(['Comment'], ['YouTube', true])},
];
export const Reel42: React.FC = () => (
  <ShellB fps={30} dur={D} words={words42} title={['LEARN AI', 'AUTOMATION FREE']} accent="with AI agents" pill="FREE TRAINING" chips={T.chips.map(([t, text]) => ({t, text}))}
    scenes={scenes} keyword="YouTube" sub="I'LL SEND YOU THE LINK" cta={cta} ctaPhrases={ctaPhrases} />
);
