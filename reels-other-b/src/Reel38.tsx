import React from 'react';
import {Card, Logo, LogoName, LogoTile, PlaceTile, Tag, pop, grow, ease, clamp01, INK, BLUE, BLUE_D, GREY, GREEN, RED, POP, MONO, SERIF, LINE, sx, sy, CK, Phrase, CtaCfg} from './kit';
import {ShellC, StepDef} from './shellC';
import {D, T} from './t38';

const Clock: React.FC<{t: number}> = ({t}) => (
  <svg width={300} height={300} viewBox="0 0 100 100"><circle cx={50} cy={50} r={44} fill="#fff" stroke={BLUE} strokeWidth={5} />
    <line x1={50} y1={50} x2={50} y2={22} stroke={INK} strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 220} 50 50)`} />
    <line x1={50} y1={50} x2={50} y2={32} stroke={BLUE} strokeWidth={5} strokeLinecap="round" transform={`rotate(${t * 40} 50 50)`} /></svg>
);
const S1 = (t: number) => {
  const c = T.s1, a = pop(t, c.clock, 0.45), bar = clamp01((t - c.bar) / 3.0);
  return (
    <>
      <div style={{position: 'absolute', left: 60, top: 80, opacity: a.op, transform: `scale(${a.sc})`}}><Clock t={t} /></div>
      <Tag text="HOURS" x={140} y={410} at={c.hours} t={t} bg={RED} fg="#fff" size={34} />
      <PlaceTile label="n8n" mark="n8n" x={500} y={110} w={340} h={300} at={c.n8n} t={t} />
      <Tag text="SOCIAL MEDIA AUTOMATION" x={90} y={530} at={c.chip} t={t} size={30} />
      <Card style={{left: 60, top: 640, width: 820, height: 100, borderRadius: 30, opacity: pop(t, c.bar - 0.1).op}}>
        <div style={{position: 'absolute', left: 24, top: 36, width: 772, height: 28, borderRadius: 14, background: '#E3EEF9'}}>
          <div style={{width: `${bar * 78}%`, height: 28, borderRadius: 14, background: `linear-gradient(90deg,${BLUE},${BLUE_D})`}} />
        </div>
      </Card>
    </>
  );
};
const Person: React.FC<{x: number; y: number; at: number; t: number; label: string}> = ({x, y, at, t, label}) => {
  const p = pop(t, at, 0.36);
  return (
    <Card style={{left: x, top: y, width: 420, height: 150, borderRadius: 28, display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', opacity: p.op, transform: `scale(${p.sc})`}}>
      <svg width={80} height={80} viewBox="0 0 64 64"><circle cx={32} cy={22} r={13} fill={BLUE} /><path d="M8 58c2-16 14-22 24-22s22 6 24 22z" fill={BLUE} /></svg>
      <div style={{fontFamily: POP, fontWeight: 800, fontSize: 40, color: INK}}>{label}</div>
    </Card>
  );
};
const S2 = (t: number) => {
  const c = T.s2, tp = pop(t, c.time, 0.4), ms = pop(t, c.mess, 0.4), x = pop(t, c.x, 0.3);
  const nodes = [[60, 60], [250, 20], [440, 90], [640, 30], [120, 130], [350, 150], [560, 160]];
  return (
    <>
      <Person x={30} y={20} at={c.owner} t={t} label="Business owner" />
      <Person x={490} y={20} at={c.coach} t={t} label="Coach" />
      <div style={{position: 'absolute', left: 0, width: 940, top: 200, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 70, color: BLUE, opacity: tp.op, transform: `scale(${tp.sc})`}}>your time goes into</div>
      {[['Your clients', c.clients, 30], ['Your content', c.content, 490]].map(([s, at, xx]) => {
        const p = pop(t, at as number, 0.36);
        return <Card key={s as string} style={{left: xx as number, top: 300, width: 420, height: 130, borderRadius: 28, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: POP, fontWeight: 800, fontSize: 40, color: '#fff', background: `linear-gradient(135deg,${BLUE},${BLUE_D})`, opacity: p.op, transform: `scale(${p.sc})`}}>{s}</Card>;
      })}
      <Card style={{left: 30, top: 490, width: 880, height: 260, borderRadius: 28, opacity: ms.op, transform: `scale(${ms.sc})`}}>
        <svg width={880} height={260}>
          {[[0, 3], [3, 5], [5, 2], [1, 4], [4, 6], [2, 6], [0, 5]].map(([a, b], i) => <line key={i} x1={nodes[a][0] + 80} y1={nodes[a][1] + 40} x2={nodes[b][0] + 80} y2={nodes[b][1] + 40} stroke="#9DB7D3" strokeWidth={4} />)}
          {nodes.map(([nx, ny], i) => <rect key={i} x={nx + 20} y={ny + 20} width={120} height={46} rx={12} fill="#fff" stroke="#9DB7D3" strokeWidth={4} />)}
        </svg>
        <div style={{position: 'absolute', left: 24, top: 8, fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: GREY}}>COMPLICATED WORKFLOWS . SAMPLE</div>
        <div style={{position: 'absolute', left: 340, top: 70, width: 200, height: 130, borderRadius: 65, background: RED, color: '#fff', fontSize: 110, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: x.op, transform: `scale(${x.sc})`}}>✕</div>
      </Card>
    </>
  );
};
const acct: {n: LogoName | null; l: string; x: number; y: number}[] = [
  {n: 'fp_facebook', l: 'Facebook', x: 40, y: 150}, {n: 'fp_instagram', l: 'Instagram', x: 700, y: 150},
  {n: 'fp_linkedin', l: 'LinkedIn', x: 40, y: 540}, {n: null, l: 'Pinterest', x: 700, y: 540},
];
const S3 = (t: number) => {
  const c = T.s3, mk = pop(t, c.make, 0.45);
  return (
    <>
      <PlaceTile label="n8n" mark="n8n" x={385} y={10} w={170} h={140} at={c.n8n} t={t} dim={t >= c.dim ? 0.4 : 1} tag={false} />
      {t >= c.dim && <div style={{position: 'absolute', left: 372, top: 78, width: 196, height: 8, background: RED, borderRadius: 4, transform: 'rotate(-12deg)', opacity: pop(t, c.dim).op}} />}
      <svg width={940} height={790} style={{position: 'absolute', left: 0, top: 0}}>
        {acct.map((a, i) => {
          const g = grow(t, c.tiles[i] + 0.2, 0.5);
          const x1 = a.x + 100, y1 = a.y + 100, x2 = 470, y2 = 410;
          return <line key={i} x1={x1} y1={y1} x2={x1 + (x2 - x1) * g} y2={y1 + (y2 - y1) * g} stroke={BLUE} strokeWidth={6} strokeDasharray="4 12" strokeLinecap="round" />;
        })}
      </svg>
      <PlaceTile label="Make.com" mark="Make" x={330} y={285} w={280} h={250} at={c.make} t={t} />
      {acct.map((a, i) => a.n
        ? <LogoTile key={i} name={a.n} label={a.l} x={a.x} y={a.y} at={c.tiles[i]} t={t} />
        : <PlaceTile key={i} label={a.l} mark="Pin" x={a.x} y={a.y} w={200} h={200} at={c.tiles[i]} t={t} />)}
      {acct.map((a, i) => <Tag key={i} text="CONNECTED ✓" x={a.x + (i % 2 ? 6 : 12)} y={a.y + (i < 2 ? 214 : -52)} at={c.clicks[i] + 0.08} t={t} color={GREEN} size={20} />)}
    </>
  );
};
const S4 = (t: number) => {
  const c = T.s4, post = pop(t, c.post, 0.4), tm = grow(t, c.timer, c.timerEnd - c.timer), tp = pop(t, c.timer, 0.4);
  return (
    <>
      <Card style={{left: 40, top: 30, width: 380, height: 190, borderRadius: 26, opacity: post.op, transform: `scale(${post.sc})`, padding: '22px 26px'}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: BLUE_D}}>NEW POST . SAMPLE</div>
        <div style={{marginTop: 14, height: 18, borderRadius: 9, background: '#DCE9F7'}} /><div style={{marginTop: 12, height: 18, width: '70%', borderRadius: 9, background: '#DCE9F7'}} /><div style={{marginTop: 12, height: 18, width: '45%', borderRadius: 9, background: '#DCE9F7'}} />
      </Card>
      <div style={{position: 'absolute', left: 430, top: 90, fontFamily: POP, fontWeight: 800, fontSize: 60, color: BLUE, opacity: pop(t, c.make).op}}>→</div>
      <PlaceTile label="Make.com" mark="Make" x={520} y={30} w={380} h={190} at={c.make} t={t} />
      {acct.map((a, i) => {
        const x = 40 + i * 225;
        return a.n
          ? <LogoTile key={i} name={a.n} label={a.l} x={x} y={285} w={205} h={200} at={c.logos[i]} t={t} logo={84} />
          : <PlaceTile key={i} label={a.l} mark="Pin" x={x} y={285} w={205} h={200} at={c.logos[i]} t={t} />;
      })}
      <Card style={{left: 40, top: 540, width: 420, height: 210, borderRadius: 30, opacity: tp.op, transform: `scale(${tp.sc})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
        <svg width={110} height={110} viewBox="0 0 40 40"><circle cx={20} cy={20} r={16} fill="none" stroke="#E3EEF9" strokeWidth={5} /><circle cx={20} cy={20} r={16} fill="none" stroke={BLUE} strokeWidth={5} strokeLinecap="round" strokeDasharray={`${tm * 100} 100`} transform="rotate(-90 20 20)" /></svg>
        <div style={{fontFamily: POP, fontWeight: 800, fontSize: 34, color: INK}}>under 5 minutes</div>
      </Card>
      {['No coding', 'No complex setup', 'No wasted time'].map((s, i) => {
        const p = pop(t, c.checks[i], 0.34);
        return (
          <div key={s} style={{position: 'absolute', left: 480, top: 540 + i * 74, display: 'flex', alignItems: 'center', gap: 16, opacity: p.op, transform: `scale(${p.sc})`, transformOrigin: 'left center'}}>
            <div style={{width: 56, height: 56, borderRadius: 28, background: GREEN, color: '#fff', fontSize: 38, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
            <div style={{fontFamily: POP, fontWeight: 800, fontSize: 36, color: INK, whiteSpace: 'nowrap'}}>{s}</div>
          </div>
        );
      })}
    </>
  );
};
const S5 = (t: number) => {
  const c = T.s5, pl = pop(t, c.player, 0.45), prog = clamp01((t - c.play) / (27.0 - c.play)), playing = t >= c.play + 0.05;
  return (
    <>
      <Card style={{left: 40, top: 30, width: 860, height: 480, borderRadius: 30, overflow: 'hidden', opacity: pl.op, transform: `scale(${pl.sc})`}}>
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(160deg,#EAF6FF,#BFE3FF)'}} />
        <div style={{position: 'absolute', left: 24, top: 20, display: 'flex', alignItems: 'center', gap: 10, opacity: pop(t, c.rec).op}}>
          <div style={{width: 20, height: 20, borderRadius: 10, background: RED}} /><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: INK}}>RECORDED</div>
        </div>
        {!playing && <div style={{position: 'absolute', left: 360, top: 150, width: 140, height: 140, borderRadius: 70, background: '#fff', boxShadow: '0 10px 30px rgba(30,90,160,0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}><svg width={70} height={70} viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill={BLUE} /></svg></div>}
        {playing && (
          <>
            <PlaceTile label="Make.com" mark="Make" x={330} y={120} w={200} h={150} at={c.logos[0] - 0.4} t={t} tag={false} />
            {acct.map((a, i) => {
              const pos = [[60, 100], [640, 100], [60, 290], [640, 290]][i];
              return a.n ? <Logo key={i} name={a.n} size={110} style={{position: 'absolute', left: pos[0], top: pos[1], opacity: pop(t, c.logos[i]).op, transform: `scale(${pop(t, c.logos[i]).sc})`}} />
                : <div key={i} style={{position: 'absolute', left: pos[0], top: pos[1], width: 110, height: 110, borderRadius: 24, border: `4px dashed ${BLUE}`, background: 'rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: POP, fontWeight: 800, fontSize: 26, color: BLUE_D, opacity: pop(t, c.logos[i]).op}}>Pin</div>;
            })}
          </>
        )}
        <div style={{position: 'absolute', left: 24, right: 24, bottom: 24, height: 14, borderRadius: 7, background: 'rgba(11,15,26,0.15)'}}><div style={{width: `${prog * 100}%`, height: 14, borderRadius: 7, background: BLUE}} /></div>
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 52, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 20, letterSpacing: 3, color: BLUE_D}}>SAMPLE MOCK-UP . NOT THE REAL VIDEO</div>
      </Card>
      {[['COMPLETE', c.chips[0]], ['STEP BY STEP', c.chips[1]], ['A FEW CLICKS', c.chips[2]]].map(([s, at], i) => {
        const p = pop(t, at as number, 0.36);
        return <div key={i} style={{position: 'absolute', left: 40 + i * 300, top: 580, width: 280, height: 110, borderRadius: 26, background: i === 2 ? BLUE : '#fff', color: i === 2 ? '#fff' : INK, border: `3px solid ${BLUE}`, fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: p.op, transform: `scale(${p.sc})`}}>{s as string}</div>;
      })}
    </>
  );
};

const P = (...parts: [string, boolean?][]) => parts;
const phrases: Phrase[] = [
  {t: 0.0, parts: P(['Stop wasting'], ['hours', true])}, {t: 1.48, parts: P(['Setting up'], ['n8n', true])}, {t: 2.45, parts: P(['Social', true], ['media automation'])},
  {t: 4.02, parts: P(['Business', true], ['owner or coach'])}, {t: 5.81, parts: P(['Your'], ['time', true], ['is for'])}, {t: 6.78, parts: P(['Clients', true], ['+ content'])}, {t: 8.26, parts: P(['Not'], ['complicated', true], ['workflows'])},
  {t: 10.21, parts: P(["Here's"], ['what', true], ['I use'])}, {t: 11.79, parts: P(['Make.com', true])}, {t: 12.68, parts: P(['Connect', true], ['your accounts'])},
  {t: 13.76, parts: P(['Facebook', true])}, {t: 14.38, parts: P(['Instagram', true])}, {t: 14.92, parts: P(['LinkedIn', true])}, {t: 15.37, parts: P(['Pinterest', true])},
  {t: 16.36, parts: P(['Post to'], ['all', true], ['of them'])}, {t: 17.95, parts: P(['Under'], ['5', true], ['minutes'])},
  {t: 19.32, parts: P(['No'], ['coding', true])}, {t: 19.86, parts: P(['No'], ['complex', true], ['setup'])}, {t: 20.78, parts: P(['No'], ['wasted', true], ['time'])},
  {t: 21.55, parts: P(['Recorded', true], ['tutorial'])}, {t: 22.45, parts: P(['Step', true], ['by step'])}, {t: 24.61, parts: P(['I'], ['connect', true], ['everything'])}, {t: 26.07, parts: P(['Just a'], ['few', true], ['clicks'])},
  {t: 27.36, parts: P(['Comment'], ['connect', true])}, {t: 29.93, parts: P(['Full tutorial,'], ['free', true])},
  {t: 31.11, parts: P(['Want it'], ['done', true], ['for you?'])}, {t: 34.78, parts: P(['Comment'], ['hire', true])}, {t: 36.77, parts: P(["Let's"], ['talk', true])},
];
const steps: StepDef[] = [
  {n: 1, heading: [['Stop wasting', false], ['\n'], ['hours', true]], label: 'n8n . too slow', body: S1},
  {n: 2, heading: [['Time for your', false], ['\n'], ['clients', true]], label: 'your time', body: S2},
  {n: 3, heading: [['Use', false], ['\n'], ['Make.com', true]], label: 'Make.com . connect', body: S3},
  {n: 4, heading: [['Post to', false], ['\n'], ['all', true], ['of them']], label: 'Make.com . one scenario', body: S4},
  {n: 5, heading: [['Watch the', false], ['\n'], ['tutorial', true]], label: 'tutorial . SAMPLE', body: S5},
].map((x, i) => ({...x, s: T.steps[i], e: i < 4 ? T.steps[i + 1] : T.ctaStart}) as StepDef);

const cta: CtaCfg = {start: T.ctaStart, end: D, keyword: 'connect', tComment: T.cta.comment, tType: T.cta.type, tTypeEnd: T.cta.typeEnd, tPhoto: T.cta.photo,
  pre: ['', ''], preAt: 99, note: '', noteAt: 99,
  extra: {keyword: 'hire', tShow: T.cta.extra, tType: T.cta.hireType, tTypeEnd: T.cta.hireEnd, label: 'OR: DONE FOR YOU'}};
const Fill = (t: number) => {
  const p = pop(t, T.cta.fill, 0.4), f = pop(t, T.cta.free, 0.3);
  return (
    <div style={{position: 'absolute', left: 90, top: 1110, width: 900, height: 290, opacity: p.op, transform: `scale(${p.sc})`}}>
      <Card style={{left: 0, top: 0, width: 900, height: 290, borderRadius: 36, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 22}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 3, color: BLUE_D}}>FULL STEP-BY-STEP TUTORIAL</div>
        <div style={{display: 'flex', gap: 22, alignItems: 'center'}}>
          {(['fp_facebook', 'fp_instagram', 'fp_linkedin'] as LogoName[]).map((n) => <Logo key={n} name={n} size={96} />)}
          <div style={{width: 96, height: 96, borderRadius: 22, border: `4px dashed ${BLUE}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: POP, fontWeight: 800, fontSize: 28, color: BLUE_D}}>Pin</div>
        </div>
        <div style={{position: 'absolute', right: 24, top: 18, transform: `rotate(6deg) scale(${f.sc})`, opacity: f.op, background: GREEN, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 38, letterSpacing: 3, borderRadius: 14, padding: '6px 22px'}}>FREE</div>
      </Card>
    </div>
  );
};
const path: CK[] = [
  {t: 12.8, x: sx(470), y: sy(420)}, {t: 13.9, x: sx(150), y: sy(300)}, {t: 14.5, x: sx(800), y: sy(300)}, {t: 15.0, x: sx(150), y: sy(680)}, {t: 15.45, x: sx(800), y: sy(680)}, {t: 16.0, x: sx(470), y: sy(450)},
  {t: 22.4, x: sx(700), y: sy(600)}, {t: 22.95, x: sx(430), y: sy(220)}, {t: 24.7, x: sx(430), y: sy(200)}, {t: 25.1, x: sx(250), y: sy(330)}, {t: 26.5, x: sx(700), y: sy(630)}, {t: 26.7, x: sx(760), y: sy(640)},
];
const clicks = [...T.s3.clicks, T.s5.play, 24.78, 25.04, 26.52, 26.66];
export const Reel38: React.FC = () => <ShellC fps={30} dur={D} total={5} steps={steps} phrases={phrases} cta={cta} ctaFill={Fill} path={path} clicks={clicks} hide={[[16.2, 22.3]]} />;
