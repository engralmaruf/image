import React from 'react';
import {BLUE, Boss, Card, Check, clamp01, CtaProps, CtaScene, Cross, Frame, GREEN, GREY, INK, Logo, MONO, Pill, POP, Pop, popAt, RED, Skel, Step, StepScene, Tile} from './lib';

const Strike: React.FC<{t: number; at: number; w: number; y: number; x?: number}> = ({t, at, w, y, x = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, height: 8, width: clamp01((t - at) / 0.3) * w, background: RED, borderRadius: 8}} />
);
const Node: React.FC<{t: number; at: number; x: number; label: string; sub: string}> = ({t, at, x, label, sub}) => (
  <Pop t={t} at={at} x={x} y={150} w={250} h={170}>
    <Card style={{height: 170, border: `4px solid ${BLUE}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: POP, fontWeight: 800, fontSize: 42, color: INK}}>{label}</div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, color: GREY, letterSpacing: 1, marginTop: 6}}>{sub}</div>
    </Card>
  </Pop>
);

export const steps: Step[] = [
  {start: 0, end: 3.2, parts: ["Don't use ", 'n8n', ''], markAt: 0.6, win: 'n8n',
   phrases: [{text: "Don't use n8n", hi: 'n8n', s: 0.05, e: 1.4}, {text: 'To build AI agents', hi: 'agents', s: 1.4, e: 3.2}],
   cursor: [{t: 2.2, x: 400, y: 330}, {t: 2.45, x: 400, y: 330, click: true}],
   body: (t) => {
     const dead = t > 2.45;
     return (
       <>
         <Pop t={t} at={0.6} x={240} y={170} w={480} h={300}><Tile label="n8n" w={480} h={300} fs={110} muted={dead} sub="PLACEHOLDER TILE · NOT A LOGO" /></Pop>
         <Pop t={t} at={1.5} x={120} y={520} w={720} h={90}><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 30, color: GREY, letterSpacing: 2, textAlign: 'center'}}>AI AGENT · AUTOMATION</div></Pop>
         {dead && <Pop t={t} at={2.45} x={340} y={230} w={280} h={180}><Cross d={180} /></Pop>}
       </>
     );
   }},
  {start: 3.2, end: 5.2, parts: ['It is for ', 'developers', ''], markAt: 3.6, win: 'code-view',
   phrases: [{text: 'For developers', hi: 'developers', s: 3.25, e: 4.3}, {text: 'Not for you', hi: 'you', s: 4.3, e: 5.2}],
   cursor: [{t: 4.0, x: 600, y: 300}],
   body: (t) => (
     <>
       <Pop t={t} at={3.4} x={60} y={60} w={840} h={400}>
         <div style={{height: 400, borderRadius: 24, background: '#0B1830', padding: 36, boxSizing: 'border-box', fontFamily: MONO, fontWeight: 700, fontSize: 34, color: '#7FC4FF', lineHeight: '54px'}}>
           {'{'}<br />&nbsp;&nbsp;"nodes": [ ... ],<br />&nbsp;&nbsp;"connections": {'{ ... }'}<br />{'}'}
         </div>
       </Pop>
       <Pop t={t} at={3.65} x={560} y={20} w={340} h={80}><Pill bg={INK} fs={32}>DEVELOPERS</Pill></Pop>
       <Pop t={t} at={4.4} x={250} y={520} w={460} h={110}><div style={{height: 110, borderRadius: 55, background: RED, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 50, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}><Cross d={58} color="#fff" />Not for you</div></Pop>
     </>
   )},
  {start: 5.2, end: 9.0, parts: ['Use ', 'Make.com', ' instead'], markAt: 6.1, win: 'the-alternative',
   phrases: [{text: 'Use Make.com instead', hi: 'Make.com', s: 5.25, e: 7.3}, {text: 'An alternative to n8n', hi: 'alternative', s: 7.3, e: 9.0}],
   cursor: [{t: 6.3, x: 700, y: 250}, {t: 6.55, x: 700, y: 250, click: true}],
   body: (t) => (
     <>
       <Pop t={t} at={5.25} x={40} y={170} w={290} h={200}><Tile label="n8n" w={290} h={200} fs={64} muted /></Pop>
       <Strike t={t} at={5.5} w={290} y={265} x={40} />
       <Pop t={t} at={5.9} x={345} y={225} w={90} h={90}><svg width="90" height="90" viewBox="0 0 90 90"><path d="M10 45 H70 M48 22 L72 45 L48 68" stroke={BLUE} strokeWidth="10" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg></Pop>
       <Pop t={t} at={6.1} x={450} y={140} w={470} h={260}><Tile label="Make.com" w={470} h={260} fs={64} sub="PLACEHOLDER TILE · NOT A LOGO" /></Pop>
       <Pop t={t} at={7.6} x={150} y={480} w={660} h={110}><div style={{height: 110, borderRadius: 55, background: '#fff', border: `4px solid ${BLUE}`, color: INK, fontFamily: POP, fontWeight: 800, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Alternative to n8n</div></Pop>
     </>
   )},
  {start: 9.0, end: 14.7, parts: ['Very ', 'beginner friendly', ''], markAt: 9.3, win: 'first-agent',
   phrases: [{text: 'Beginner friendly', hi: 'Beginner', s: 9.05, e: 11.2}, {text: 'Build your first agent', hi: 'first', s: 11.2, e: 12.4}, {text: 'No coding knowledge', hi: 'coding', s: 12.4, e: 13.5}, {text: 'No technical knowledge', hi: 'technical', s: 13.5, e: 14.7}],
   cursor: [{t: 11.6, x: 120, y: 240}, {t: 11.85, x: 440, y: 240, click: true}, {t: 12.9, x: 330, y: 470}, {t: 13.9, x: 330, y: 580}],
   body: (t) => (
     <>
       <Pop t={t} at={9.5} out={11.2} x={250} y={170} w={460} h={260}><Tile label="Make.com" w={460} h={260} fs={60} sub="PLACEHOLDER TILE · NOT A LOGO" /></Pop>
       <Node t={t} at={11.3} x={30} label="Trigger" sub="STEP 1" />
       <Node t={t} at={11.6} x={355} label="Agent" sub="STEP 2" />
       <Node t={t} at={11.9} x={680} label="Reply" sub="STEP 3" />
       <div style={{position: 'absolute', left: 280, top: 232, width: 75, height: 6, background: BLUE, opacity: popAt(t, 11.6).op}} />
       <div style={{position: 'absolute', left: 605, top: 232, width: 75, height: 6, background: BLUE, opacity: popAt(t, 11.9).op}} />
       <Pop t={t} at={12.4} x={30} y={400} w={560} h={100}><div style={{height: 100, borderRadius: 50, background: GREEN, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}><Check d={52} color="#fff" fg={GREEN} />No coding knowledge</div></Pop>
       <Pop t={t} at={13.5} x={30} y={520} w={620} h={100}><div style={{height: 100, borderRadius: 50, background: GREEN, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 42, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 14}}><Check d={52} color="#fff" fg={GREEN} />No technical knowledge</div></Pop>
       <Pop t={t} at={9.4} x={200} y={60} w={560} h={70}><div style={{textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: GREY, letterSpacing: 3}}>DRAG · DROP · DONE</div></Pop>
     </>
   )},
  {start: 14.7, end: 17.8, parts: ['Connect your ', 'Facebook', ' page'], markAt: 15.5, win: 'connect-page',
   phrases: [{text: 'Connect Facebook page', hi: 'Facebook', s: 14.75, e: 16.3}, {text: 'With one click', hi: 'one', s: 16.3, e: 17.8}],
   cursor: [{t: 16.3, x: 640, y: 470}, {t: 16.7, x: 690, y: 480, click: true}],
   body: (t) => {
     const done = t >= 16.7;
     return (
       <>
         <Pop t={t} at={15.5} x={60} y={80} w={840} h={260}>
           <Card style={{height: 260, display: 'flex', alignItems: 'center', gap: 36, padding: '0 40px'}}>
             <Logo file="fp_facebook.png" d={150} />
             <div><div style={{fontFamily: POP, fontWeight: 800, fontSize: 48, color: INK}}>Facebook Page</div><div style={{marginTop: 14, fontFamily: MONO, fontWeight: 700, fontSize: 22, color: GREY, letterSpacing: 1}}>YOUR PAGE NAME (SAMPLE)</div></div>
           </Card>
         </Pop>
         <Pop t={t} at={16.4} x={60} y={400} w={840} h={150}>
           <div style={{height: 120, borderRadius: 60, background: done ? GREEN : BLUE, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 54, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, boxShadow: `0 12px 0 ${done ? '#0f7a36' : '#1a74c4'}`}}>
             {done ? <><Check d={64} color="#fff" fg={GREEN} />Connected</> : 'Connect'}
           </div>
         </Pop>
         <Pop t={t} at={16.5} x={620} y={580} w={280} h={70}><Pill bg={INK} fs={30}>1 CLICK</Pill></Pop>
       </>
     );
   }},
];
export const cta: CtaProps = {start: 17.8, end: 22.455, lead: 'Need the template list?', commentAt: 19.25, kwAt: 19.55, typeS: 19.7, typeE: 20.9, subAt: 21.0, sub: "I'll send it to your inbox", keyword: 'Make Library'};
export const R19: React.FC<{t: number}> = ({t}) => (
  <Frame>{t < cta.start + 0.05 ? <StepScene t={t} steps={steps} shift={50} /> : <CtaScene t={t} c={cta} />}</Frame>
);
