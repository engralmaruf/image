import React from 'react';
import {Card, Logo, PlaceTile, Tag, Bubble, typed, pop, grow, INK, BLUE, BLUE_D, GREY, GREEN, POP, MONO, SERIF, sx, sy, CK, Phrase, CtaCfg, LINE} from './kit';
import {ShellC, StepDef} from './shellC';
import {D, T, COPY} from './t28';

const H = (a: string, b?: string, hl?: boolean) => [[a, false], ['\n'], [b ?? '', true]] as any;
const Btn: React.FC<{x: number; y: number; w: number; h: number; text: string; at: number; t: number; done?: boolean; doneText?: string; color?: string}> = ({x, y, w, h, text, at, t, done, doneText, color = BLUE}) => {
  const p = pop(t, at, 0.3);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, borderRadius: h / 2.6, background: done ? GREEN : color, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: p.op, transform: `scale(${p.sc})`, boxShadow: '0 8px 20px rgba(46,155,255,0.35)'}}>
      {done ? doneText : text}
    </div>
  );
};
const NodeBox: React.FC<{x: number; y: number; w: number; h: number; at: number; t: number; logo: 'claude' | 'fp_whatsapp'; title: string; sub?: string; big?: boolean; subAt?: number; tag?: string}> = ({x, y, w, h, at, t, logo, title, sub, big, subAt, tag}) => {
  const p = pop(t, at, 0.4);
  const sp = subAt === undefined ? {op: 1} : pop(t, subAt, 0.3);
  return (
    <Card style={{left: x, top: y, width: w, height: h, borderRadius: 26, opacity: p.op, transform: `scale(${p.sc})`, display: 'flex', alignItems: 'center', gap: 22, padding: '0 28px', border: `3px solid ${LINE}`}}>
      <Logo name={logo} size={big ? 110 : 80} />
      <div>
        <div style={{fontFamily: POP, fontWeight: 800, fontSize: big ? 40 : 34, color: INK, lineHeight: 1.1}}>{title}</div>
        {sub && <div style={{fontFamily: POP, fontWeight: 600, fontSize: 28, color: BLUE_D, opacity: sp.op}}>{sub}</div>}
      </div>
      {tag && <div style={{position: 'absolute', top: -16, right: 24, fontFamily: MONO, fontWeight: 700, fontSize: 18, letterSpacing: 2, background: BLUE, color: '#fff', borderRadius: 999, padding: '4px 14px'}}>{tag}</div>}
    </Card>
  );
};

const Intro = (t: number) => (
  <>
    <Card style={{left: 80, top: 130, width: 340, height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 60, opacity: pop(t, T.intro.wa).op, transform: `scale(${pop(t, T.intro.wa).sc})`}}><Logo name="fp_whatsapp" size={230} /></Card>
    <div style={{position: 'absolute', left: 430, top: 250, width: 90, textAlign: 'center', fontFamily: POP, fontWeight: 800, fontSize: 90, color: BLUE, opacity: pop(t, T.intro.claude).op}}>+</div>
    <Card style={{left: 520, top: 130, width: 340, height: 340, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 60, opacity: pop(t, T.intro.claude).op, transform: `scale(${pop(t, T.intro.claude).sc})`}}><Logo name="claude" size={230} /></Card>
    <div style={{position: 'absolute', left: 0, width: 940, top: 540, textAlign: 'center', opacity: pop(t, T.intro.five).op, transform: `scale(${pop(t, T.intro.five).sc})`}}>
      <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 110, color: BLUE, lineHeight: 1}}>5 steps. 5 minutes.</div>
      <div style={{display: 'flex', justifyContent: 'center', gap: 22, marginTop: 40}}>
        {[1, 2, 3, 4, 5].map((n) => <div key={n} style={{width: 90, height: 90, borderRadius: 45, background: BLUE, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 20px rgba(46,155,255,0.4)'}}>{n}</div>)}
      </div>
    </div>
  </>
);

const S1 = (t: number) => {
  const c = T.s1, clicked = t >= c.click2 + 0.02;
  return (
    <>
      <PlaceTile label="Meta for Developers" mark="META" x={40} y={20} w={320} h={140} at={c.head} t={t} />
      <Btn x={40} y={185} w={320} h={84} text="Create app" at={c.btn} t={t} />
      {t >= c.app && (
        <Card style={{left: 40, top: 285, width: 860, height: 120, borderRadius: 24, display: 'flex', alignItems: 'center', padding: '0 34px', gap: 20, opacity: pop(t, c.app).op, transform: `scale(${pop(t, c.app).sc})`}}>
          <div style={{width: 20, height: 20, borderRadius: 10, background: GREEN}} />
          <div style={{fontFamily: POP, fontWeight: 700, fontSize: 38, color: INK}}>{typed(COPY.s1, t, c.name, 18)}</div>
          <div style={{marginLeft: 'auto', fontFamily: MONO, fontWeight: 700, fontSize: 20, color: GREEN, letterSpacing: 2}}>APP CREATED</div>
        </Card>
      )}
      {t >= c.row && (
        <Card style={{left: 40, top: 430, width: 860, height: 130, borderRadius: 24, display: 'flex', alignItems: 'center', padding: '0 34px', gap: 24, opacity: pop(t, c.row).op, transform: `scale(${pop(t, c.row).sc})`}}>
          <Logo name="fp_whatsapp" size={84} />
          <div style={{fontFamily: POP, fontWeight: 800, fontSize: 42, color: INK}}>WhatsApp</div>
          <div style={{marginLeft: 'auto', width: 170, height: 70, borderRadius: 20, background: clicked ? GREEN : BLUE, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 32, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{clicked ? 'Added ✓' : 'Add'}</div>
        </Card>
      )}
      {t >= c.test && (
        <Card style={{left: 40, top: 590, width: 860, height: 160, borderRadius: 24, opacity: pop(t, c.test).op, transform: `scale(${pop(t, c.test).sc})`, padding: '22px 34px'}}>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: GREY}}>TEST NUMBER</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 56, color: INK, marginTop: 6}}>{typed(COPY.n1, t, c.num, 16)}</div>
          <Tag text="FREE" x={640} y={34} at={c.free} t={t} bg={GREEN} fg="#fff" size={34} />
        </Card>
      )}
    </>
  );
};

const S2 = (t: number) => {
  const c = T.s2, placed = t >= c.click;
  const bub = [['Hi, are you open?', c.m1], ['How much is it?', c.m2], ['Do you deliver?', c.m3]] as [string, number][];
  return (
    <>
      <PlaceTile label="n8n" mark="n8n" x={40} y={30} w={190} h={150} at={c.label} t={t} />
      {!placed && <div style={{position: 'absolute', left: 300, top: 230, width: 360, height: 180, borderRadius: 26, border: `4px dashed ${BLUE}`, background: 'rgba(255,255,255,0.7)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: POP, fontWeight: 800, fontSize: 80, color: BLUE, opacity: pop(t, c.plus).op, transform: `scale(${pop(t, c.plus).sc})`}}>+</div>}
      {placed && <NodeBox x={250} y={230} w={440} h={180} at={c.node} t={t} logo="fp_whatsapp" title="WhatsApp Trigger" sub="on new message" subAt={c.trig} big tag="TRIGGER" />}
      {bub.map(([s, at], i) => <Bubble key={i} text={s} x={60} y={470 + i * 100} w={420} at={at} t={t} />)}
      <Tag text="SAMPLE MESSAGES" x={560} y={500} at={c.m1} t={t} size={22} />
      <div style={{position: 'absolute', left: 560, top: 560, width: 320, fontFamily: POP, fontWeight: 700, fontSize: 30, color: GREY, opacity: pop(t, c.m2).op}}>every new message<br />starts the workflow</div>
    </>
  );
};

const S3 = (t: number) => {
  const c = T.s3;
  const rows: [string, string, number][] = [['Prices', 'paste your prices here', c.r1], ['Opening hours', 'paste your hours here', c.r2], ['Common questions', 'paste your FAQs here', c.r3]];
  const ok = pop(t, c.ok, 0.4);
  return (
    <>
      <NodeBox x={40} y={30} w={330} h={120} at={c.trig} t={t} logo="fp_whatsapp" title="Trigger" />
      <div style={{position: 'absolute', left: 370, top: 88, width: 60, height: 6, background: BLUE, opacity: pop(t, c.agent).op}} />
      <Card style={{left: 430, top: 20, width: 470, height: 140, borderRadius: 26, display: 'flex', alignItems: 'center', gap: 22, padding: '0 26px', opacity: pop(t, c.agent, 0.4).op, transform: `scale(${pop(t, c.agent, 0.4).sc})`, border: `3px solid ${LINE}`}}>
        <Logo name="claude" size={92} style={{opacity: pop(t, c.claude).op, transform: `scale(${pop(t, c.claude).sc})`}} />
        <div>
          <div style={{fontFamily: POP, fontWeight: 800, fontSize: 38, color: INK, lineHeight: 1.1}}>AI Agent</div>
          <div style={{fontFamily: POP, fontWeight: 600, fontSize: 27, color: BLUE_D, opacity: pop(t, c.text).op}}>powered by Claude</div>
        </div>
      </Card>
      <Card style={{left: 40, top: 215, width: 860, height: 530, borderRadius: 26, opacity: pop(t, c.agent + 0.6, 0.4).op}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: GREY, padding: '22px 34px'}}>AGENT KNOWLEDGE . SAMPLE TEXT</div>
        {rows.map(([label, txt, at], i) => {
          const p = pop(t, at - 0.1, 0.3);
          return (
            <div key={i} style={{position: 'absolute', left: 34, top: 80 + i * 118, width: 792, height: 98, borderRadius: 20, background: '#F3F9FF', border: `3px solid ${t >= at - 0.1 ? BLUE : LINE}`, display: 'flex', alignItems: 'center', padding: '0 26px', gap: 22, opacity: Math.max(0.35, p.op)}}>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 24, color: '#fff', background: BLUE, borderRadius: 12, padding: '8px 16px', whiteSpace: 'nowrap'}}>{label}</div>
              <div style={{fontFamily: POP, fontWeight: 600, fontSize: 30, color: INK, whiteSpace: 'nowrap'}}>{typed(txt, t, at, 26)}</div>
            </div>
          );
        })}
        <div style={{position: 'absolute', left: 34, top: 440, display: 'flex', alignItems: 'center', gap: 16, opacity: ok.op, transform: `scale(${ok.sc})`, transformOrigin: 'left center'}}>
          <div style={{width: 56, height: 56, borderRadius: 28, background: GREEN, color: '#fff', fontSize: 36, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
          <div style={{fontFamily: POP, fontWeight: 800, fontSize: 36, color: INK}}>It knows your business</div>
        </div>
      </Card>
    </>
  );
};

const S4 = (t: number) => {
  const c = T.s4;
  const dotP = grow(t, c.dot, 0.7);
  return (
    <>
      <NodeBox x={40} y={40} w={390} h={140} at={c.agent} t={t} logo="claude" title="AI Agent" sub="the answer" subAt={c.agent} />
      <div style={{position: 'absolute', left: 430, top: 107, width: 100 * grow(t, c.link, 0.4), height: 6, background: BLUE}} />
      <div style={{position: 'absolute', left: 430 + 94 * dotP, top: 98, width: 22, height: 22, borderRadius: 11, background: BLUE, opacity: t >= c.dot && dotP < 1 ? 1 : 0}} />
      <NodeBox x={530} y={40} w={390} h={140} at={c.wa} t={t} logo="fp_whatsapp" title="Send" sub="WhatsApp" subAt={c.wa} />
      <Card style={{left: 40, top: 270, width: 860, height: 480, borderRadius: 26, opacity: pop(t, c.cust - 0.2).op}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: GREY, padding: '22px 34px'}}>CUSTOMER CHAT . SAMPLE</div>
        <Bubble text="Hi, are you open?" x={34} y={90} w={420} at={c.cust} t={t} />
        <Bubble text="Yes! Here are our opening hours." x={380} y={210} w={440} at={c.reply} t={t} me />
        <Tag text="DELIVERED ✓" x={560} y={360} at={c.deliv} t={t} color={GREEN} />
        <div style={{position: 'absolute', left: 34, top: 360, fontFamily: POP, fontWeight: 800, fontSize: 36, color: INK, opacity: pop(t, c.deliv).op}}>to the customer</div>
      </Card>
    </>
  );
};

const S5 = (t: number) => {
  const c = T.s5, on = t >= c.click + 0.05;
  const k = grow(t, c.click, 0.25);
  return (
    <>
      <NodeBox x={30} y={30} w={270} h={110} at={c.nodes} t={t} logo="fp_whatsapp" title="Trigger" />
      <NodeBox x={335} y={30} w={270} h={110} at={c.nodes + 0.15} t={t} logo="claude" title="Agent" />
      <NodeBox x={640} y={30} w={270} h={110} at={c.nodes + 0.3} t={t} logo="fp_whatsapp" title="Send" />
      <Card style={{left: 40, top: 190, width: 860, height: 120, borderRadius: 60, display: 'flex', alignItems: 'center', padding: '0 40px', opacity: pop(t, c.tog).op, transform: `scale(${pop(t, c.tog).sc})`}}>
        <div style={{fontFamily: POP, fontWeight: 800, fontSize: 40, color: INK}}>Workflow</div>
        <div style={{marginLeft: 30, fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 2, color: on ? GREEN : GREY}}>{on ? 'ACTIVE' : 'INACTIVE'}</div>
        <div style={{marginLeft: 'auto', width: 190, height: 84, borderRadius: 42, background: on ? GREEN : '#C9D6E4', position: 'relative'}}>
          <div style={{position: 'absolute', top: 8, left: 8 + 106 * k, width: 68, height: 68, borderRadius: 34, background: '#fff', boxShadow: '0 4px 10px rgba(0,0,0,0.25)'}} />
        </div>
      </Card>
      <Card style={{left: 40, top: 350, width: 860, height: 400, borderRadius: 26, opacity: pop(t, c.msg - 0.3).op}}>
        <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, letterSpacing: 2, color: GREY, padding: '22px 34px'}}>TEST MESSAGE . SAMPLE</div>
        <Bubble text={COPY.k1} x={380} y={90} w={440} at={c.msg} t={t} me typeCps={18} />
        <Bubble text="Yes! Here are our opening hours." x={34} y={210} w={470} at={c.reply} t={t} />
        <Tag text="REPLY RECEIVED ✓" x={34} y={340} at={c.reply + 0.2} t={t} color={GREEN} />
      </Card>
    </>
  );
};

const P = (...parts: [string, boolean?][]) => parts;
const phrases: Phrase[] = [
  {t: 0.0, parts: P(['WhatsApp', true], ['automation'])},
  {t: 1.0, parts: P(['no', false], ['coding', true])},
  {t: 2.05, parts: P(['in'], ['5', true], ['minutes'])},
  {t: 3.62, parts: P(['Open'], ['Meta', true], ['for Developers'])},
  {t: 4.94, parts: P(['Create', true], ['an app'])},
  {t: 5.93, parts: P(['Add'], ['WhatsApp', true])},
  {t: 7.03, parts: P(['Free', true], ['test number'])},
  {t: 9.62, parts: P(['Open'], ['n8n', true])},
  {t: 10.77, parts: P(['Add'], ['WhatsApp', true], ['trigger'])},
  {t: 12.31, parts: P(['Catches'], ['every', true], ['message'])},
  {t: 15.03, parts: P(['AI agent'], ['powered by'], ['Claude', true])},
  {t: 16.94, parts: P(['Paste'], ['your'], ['prices', true])},
  {t: 18.09, parts: P(['Opening', true], ['hours'])},
  {t: 19.03, parts: P(['Common'], ['questions', true])},
  {t: 20.24, parts: P(['It'], ['knows', true], ['your business'])},
  {t: 22.04, parts: P(['Connect'], ['WhatsApp', true], ['node'])},
  {t: 23.96, parts: P(['Send'], ['answer', true], ['back'])},
  {t: 26.31, parts: P(['Switch'], ['workflow'], ['on', true])},
  {t: 28.31, parts: P(['Send a'], ['test', true], ['message'])},
  {t: 30.36, parts: P(['Want the'], ['full', true], ['setup?'])},
  {t: 32.0, parts: P(['Follow', true], ['me first'])},
  {t: 32.87, parts: P(['Comment'], ['Agent', true])},
  {t: 33.86, parts: P(['Sent to your'], ['inbox', true])},
];

const steps: StepDef[] = [
  {s: 0, e: T.steps[0], pill: '5 STEPS . 5 MIN', n: 1, heading: [['WhatsApp bot', false], ['\n'], ['no coding', true]], label: 'WhatsApp + Claude', body: Intro},
  ...[
    {n: 1, heading: [['Create your', false], ['\n'], ['Meta app', true]], label: 'Meta for Developers', body: S1},
    {n: 2, heading: [['Add the', false], ['\n'], ['trigger', true]], label: 'n8n . new workflow', body: S2},
    {n: 3, heading: [['Add an', false], ['\n'], ['AI agent', true]], label: 'n8n . AI Agent', body: S3},
    {n: 4, heading: [['Send the', false], ['\n'], ['answer back', true]], label: 'n8n . WhatsApp node', body: S4},
    {n: 5, heading: [['Switch it', false], ['\n'], ['on', true], ['& test']], label: 'n8n . workflow', body: S5},
  ].map((x, i) => ({...x, s: T.steps[i], e: T.end[i]}) as StepDef),
];
steps[0].e = T.steps[0];

const cta: CtaCfg = {start: T.ctaStart, end: D, keyword: 'Agent', tComment: T.cta.comment, tType: T.cta.type, tTypeEnd: T.cta.typeEnd, tPhoto: T.cta.photo,
  pre: ['Want the', 'full setup?'], preAt: T.cta.pre, followAt: T.cta.follow, note: 'Sent to your inbox', noteAt: 99};
const ctaDone = {...cta, start: T.ctaStart};

const path: CK[] = [
  {t: 3.9, x: sx(700), y: sy(150)}, {t: 4.85, x: sx(200), y: sy(212)}, {t: 5.7, x: sx(560), y: sy(340)}, {t: 6.12, x: sx(780), y: sy(495)}, {t: 7.0, x: sx(600), y: sy(560)},
  {t: 9.7, x: sx(700), y: sy(150)}, {t: 11.05, x: sx(480), y: sy(320)}, {t: 12.2, x: sx(720), y: sy(430)},
  {t: 17.3, x: sx(600), y: sy(325)}, {t: 18.0, x: sx(600), y: sy(445)}, {t: 19.2, x: sx(600), y: sy(560)}, {t: 20.3, x: sx(800), y: sy(690)},
  {t: 21.9, x: sx(430), y: sy(110)}, {t: 22.8, x: sx(560), y: sy(110)}, {t: 24.0, x: sx(760), y: sy(260)},
  {t: 27.1, x: sx(700), y: sy(330)}, {t: 27.4, x: sx(760), y: sy(250)}, {t: 28.4, x: sx(700), y: sy(420)},
];
const clicks = [T.s1.click1, T.s1.click2, T.s2.click, T.s3.r1 - 0.05, T.s3.r2 - 0.05, T.s3.r3 - 0.05, 22.85, T.s5.click];

const Fill = (t: number) => (
  <div style={{position: 'absolute', left: 90, top: 1000, width: 900, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26, opacity: pop(t, T.cta.pre + 0.4).op}}>
    <div style={{display: 'flex', gap: 24, alignItems: 'center'}}>
      <Logo name="fp_whatsapp" size={150} /><div style={{fontFamily: POP, fontWeight: 800, fontSize: 80, color: BLUE}}>+</div><Logo name="claude" size={150} />
    </div>
    <div style={{display: 'flex', gap: 16}}>
      {[1, 2, 3, 4, 5].map((n, i) => {
        const p = pop(t, T.cta.pre + 0.6 + i * 0.25);
        return <div key={n} style={{width: 86, height: 86, borderRadius: 43, background: GREEN, color: '#fff', fontSize: 46, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: p.op, transform: `scale(${p.sc})`}}>✓</div>;
      })}
    </div>
  </div>
);

export const Reel28: React.FC = () => <ShellC fps={30} dur={D} total={5} steps={steps} phrases={phrases} cta={ctaDone} ctaFill={Fill} path={path} clicks={clicks} />;
