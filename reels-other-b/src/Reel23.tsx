import React from 'react';
import {Card, PlaceTile, Tag, pop, grow, typed, INK, BLUE, BLUE_D, GREY, GREEN, RED, POP, MONO, SERIF, LINE, Phrase, CtaCfg, CK} from './kit';
import {ShellB, ScB} from './shellB';
import {D, T} from './t23';
import {words23} from './words';

const KeyIcon: React.FC<{size?: number; color?: string}> = ({size = 60, color = BLUE}) => (
  <svg width={size} height={size} viewBox="0 0 64 64"><circle cx={20} cy={32} r={13} fill="none" stroke={color} strokeWidth={6} /><path d="M33 32H58M50 32v10M42 32v8" fill="none" stroke={color} strokeWidth={6} strokeLinecap="round" /></svg>
);
const KeyCard: React.FC<{x: number; y: number; w: number; h: number; at: number; t: number; label?: string; sub?: string; paid?: number; free?: number}> = ({x, y, w, h, at, t, label = 'API KEY', sub = '•••• •••• ••••', paid, free}) => {
  const p = pop(t, at, 0.36);
  return (
    <Card style={{left: x, top: y, width: w, height: h, borderRadius: 28, opacity: p.op, transform: `scale(${p.sc})`, display: 'flex', alignItems: 'center', gap: 24, padding: '0 30px', border: `3px solid ${LINE}`}}>
      <div style={{width: 84, height: 84, borderRadius: 24, background: '#EAF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><KeyIcon /></div>
      <div>
        <div style={{fontFamily: POP, fontWeight: 800, fontSize: 38, color: INK, lineHeight: 1.1}}>{label}</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: GREY, letterSpacing: 2}}>{sub}</div>
      </div>
      {paid !== undefined && t >= paid && <PaidFreeTag text="PAID" color={RED} at={paid} t={t} />}
      {free !== undefined && t >= free && <PaidFreeTag text="FREE" color={GREEN} at={free} t={t} />}
    </Card>
  );
};
const PaidFreeTag: React.FC<{text: string; color: string; at: number; t: number}> = ({text, color, at, t}) => {
  const p = pop(t, at, 0.3);
  return <div style={{marginLeft: 'auto', fontFamily: MONO, fontWeight: 700, fontSize: 30, letterSpacing: 3, color: '#fff', background: color, borderRadius: 12, padding: '8px 18px', opacity: p.op, transform: `scale(${p.sc}) rotate(-4deg)`}}>{text}</div>;
};
const Flag: React.FC<{text: string; y: number; at: number; t: number}> = ({text, y, at, t}) => (
  <div style={{position: 'absolute', left: 0, width: 1080, top: y, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: GREY, opacity: pop(t, at).op}}>{text}</div>
);

const A = (t: number) => {
  const p = pop(t, T.hero, 0.45), q = pop(t, T.hero2, 0.4);
  return (
    <>
      <Card style={{left: 190, top: 560, width: 700, height: 420, borderRadius: 48, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 14, opacity: p.op, transform: `scale(${p.sc})`}}>
        <KeyIcon size={170} />
        <div style={{fontFamily: POP, fontWeight: 800, fontSize: 80, color: INK}}>API KEY</div>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, color: GREY, letterSpacing: 3}}>GENERIC CARD</div>
      </Card>
      <div style={{position: 'absolute', left: 640, top: 520, transform: `rotate(8deg) scale(${q.sc})`, opacity: q.op, background: GREEN, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 52, letterSpacing: 4, borderRadius: 18, padding: '10px 30px', boxShadow: '0 10px 24px rgba(34,197,94,0.45)'}}>FREE</div>
    </>
  );
};
const B = (t: number) => (
  <>
    <PlaceTile label="n8n AI agent" mark="n8n" x={60} y={600} w={300} h={300} at={T.n8n} t={t} />
    {T.k.map((a, i) => <KeyCard key={i} x={430} y={490 + i * 215} w={580} h={170} at={a} t={t} paid={T.paid[i]} />)}
    {t >= T.k[0] && <div style={{position: 'absolute', left: 362, top: 735, width: 66, fontFamily: POP, fontWeight: 800, fontSize: 56, color: BLUE, opacity: pop(t, T.k[0]).op}}>→</div>}
  </>
);
const rowsTxt = ['WEBSITE A', 'WEBSITE B', 'WEBSITE C'];
const C = (t: number) => {
  const p = pop(t, T.rows[0] - 0.4, 0.4);
  return (
    <Card style={{left: 60, top: 470, width: 960, height: 700, borderRadius: 36, opacity: p.op, transform: `scale(${0.95 + 0.05 * p.sc})`}}>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: BLUE_D, padding: '28px 40px'}}>WEBSITES WITH FREE API KEYS</div>
      {rowsTxt.map((r, i) => (
        <KeyCard key={i} x={36} y={100 + i * 190} w={888} h={160} at={T.rows[i]} t={t} label={r} sub="API KEY . GENERIC" free={T.free[i]} />
      ))}
      <div style={{position: 'absolute', left: 0, width: 960, top: 655, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 21, letterSpacing: 2, color: GREY}}>LABELLED EXAMPLES . NOT REAL SITE NAMES</div>
    </Card>
  );
};
const toolNames = ['TOOL A', 'TOOL B', 'TOOL C', 'TOOL D', 'TOOL E', 'TOOL F'];
const D_ = (t: number) => {
  const m = pop(t, T.mine, 0.4);
  return (
    <>
      <div style={{position: 'absolute', left: 0, width: 1080, top: 470, textAlign: 'center', opacity: m.op, transform: `scale(${m.sc})`}}>
        <span style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 72, color: BLUE}}>I use these myself</span>
      </div>
      {toolNames.map((n, i) => {
        const col = i % 2, row = Math.floor(i / 2), fa = T.toolFree[row];
        return <KeyCard key={i} x={50 + col * 490} y={580 + row * 195} w={470} h={165} at={T.tools[i]} t={t} label={n} sub="API KEY" free={t >= fa ? fa : undefined} />;
      })}
    </>
  );
};
const BotIcon = () => (
  <svg width={120} height={120} viewBox="0 0 64 64"><rect x={10} y={18} width={44} height={34} rx={10} fill="#EAF6FF" stroke={BLUE} strokeWidth={4} /><circle cx={24} cy={34} r={5} fill={BLUE} /><circle cx={40} cy={34} r={5} fill={BLUE} /><path d="M32 18V8" stroke={BLUE} strokeWidth={4} /><circle cx={32} cy={7} r={4} fill={BLUE} /></svg>
);
const E = (t: number) => {
  const [a, b, c] = T.flow;
  return (
    <>
      <KeyCard x={40} y={620} w={290} h={200} at={a} t={t} label="KEY" sub="••••" />
      <PlaceTile label="n8n" mark="n8n" x={400} y={600} w={260} h={240} at={b} t={t} />
      <Card style={{left: 740, top: 600, width: 300, height: 240, borderRadius: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', opacity: pop(t, c).op, transform: `scale(${pop(t, c).sc})`}}>
        <BotIcon /><div style={{fontFamily: POP, fontWeight: 800, fontSize: 32, color: INK}}>YOUR AI AGENT</div>
      </Card>
      {[[330, a + 0.3], [668, c - 0.3]].map(([x, at], i) => <div key={i} style={{position: 'absolute', left: x, top: 690, width: 70, fontFamily: POP, fontWeight: 800, fontSize: 54, color: BLUE, opacity: pop(t, at).op}}>→</div>)}
      <div style={{position: 'absolute', left: 0, width: 1080, top: 940, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 70, color: BLUE, opacity: pop(t, T.agent).op}}>build your own</div>
    </>
  );
};
const F = (t: number) => {
  const kc = pop(t, T.keyCard, 0.35), wf = pop(t, T.wf, 0.35), clicked = t >= T.copyClick + 0.02;
  const dots = '•'.repeat(Math.max(0, Math.min(14, Math.floor((t - T.paste) * 12))));
  return (
    <>
      <Card style={{left: 50, top: 560, width: 440, height: 300, borderRadius: 30, opacity: kc.op, transform: `scale(${kc.sc})`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 16, padding: '30px 30px 0'}}><KeyIcon /><div style={{fontFamily: POP, fontWeight: 800, fontSize: 40, color: INK}}>API KEY</div></div>
        <div style={{margin: '22px 30px', fontFamily: MONO, fontWeight: 700, fontSize: 32, color: GREY, letterSpacing: 2}}>•••• •••• ••••</div>
        <div style={{margin: '0 30px', height: 74, borderRadius: 18, background: clicked ? GREEN : BLUE, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 34, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{clicked ? 'Copied ✓' : 'Copy'}</div>
      </Card>
      <div style={{position: 'absolute', left: 495, top: 670, width: 80, fontFamily: POP, fontWeight: 800, fontSize: 60, color: BLUE, opacity: pop(t, T.wf).op}}>→</div>
      <Card style={{left: 570, top: 520, width: 460, height: 380, borderRadius: 30, opacity: wf.op, transform: `scale(${wf.sc})`}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 2, color: BLUE_D, padding: '28px 30px 0'}}>n8n WORKFLOW</div>
        <div style={{fontFamily: POP, fontWeight: 800, fontSize: 38, color: INK, padding: '10px 30px 0'}}>Credential</div>
        <div style={{margin: '18px 30px', height: 84, borderRadius: 18, border: `4px solid ${t >= T.pasteClick ? BLUE : LINE}`, background: '#F3F9FF', display: 'flex', alignItems: 'center', padding: '0 20px', fontFamily: MONO, fontWeight: 700, fontSize: 34, color: INK, letterSpacing: 2}}>{dots}</div>
        <div style={{margin: '0 30px', fontFamily: MONO, fontWeight: 700, fontSize: 22, color: GREY, letterSpacing: 2}}>PASTE HERE . SAMPLE</div>
      </Card>
      <Flag text="SAMPLE MOCK-UP . NO REAL KEY SHOWN" y={950} at={T.keyCard} t={t} />
    </>
  );
};

const scenes: ScB[] = [A, B, C, D_, E, F].map((body, i) => ({s: T.scenes[i], e: i < 5 ? T.scenes[i + 1] : T.ctaStart, body}));
const cta: CtaCfg = {start: T.ctaStart, end: D, keyword: 'free API key', tComment: T.cta.comment, tType: T.cta.type, tTypeEnd: T.cta.typeEnd, tPhoto: T.cta.photo,
  pre: ['Want the', 'website URLs?'], preAt: T.cta.pre, followAt: T.cta.follow, note: '', noteAt: 99};
const Fill = (t: number) => (
  <div style={{position: 'absolute', left: 140, top: 990, width: 800, opacity: pop(t, T.cta.pre + 0.3).op}}>
    {rowsTxt.map((r, i) => <KeyCard key={i} x={0} y={i * 118} w={800} h={100} at={T.cta.pre + 0.4 + i * 0.25} t={t} label={r} sub="" free={T.cta.pre + 0.7 + i * 0.25} />)}
  </div>
);
const P = (...parts: [string, boolean?][]) => parts;
const ctaPhrases: Phrase[] = [
  {t: 24.63, parts: P(['Want the'], ['website', true], ['URLs?'])},
  {t: 26.47, parts: P(['Follow', true], ['me first'])},
  {t: 27.3, parts: P(['Comment'], ['free API key', true])},
  {t: 29.11, parts: P(['Sent to your'], ['inbox', true])},
];
const path: CK[] = [
  {t: 20.9, x: 700, y: 980}, {t: 21.1, x: 260, y: 815}, {t: 22.4, x: 800, y: 700}, {t: 23.2, x: 850, y: 800},
];
export const Reel23: React.FC = () => (
  <ShellB fps={30} dur={D} words={words23} title={['FREE API KEYS', 'FOR n8n AGENTS']} accent="no payment needed" pill="AI AGENT TIP" chips={T.chips.map(([t, text]) => ({t, text}))}
    scenes={scenes} keyword="free API key" sub="I'LL SEND THE LIST TO YOUR INBOX" cta={cta} ctaFill={Fill} ctaPhrases={ctaPhrases} path={path} clicks={[T.copyClick, T.pasteClick]} />
);
