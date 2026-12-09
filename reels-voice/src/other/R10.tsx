import React from 'react';
import {Img, staticFile} from 'remotion';
import {BLUE, Boss, Card, Check, clamp01, CtaProps, CtaScene, Cross, ease, Frame, GREEN, GREY, INK, MONO, Pill, POP, Pop, popAt, RED, SERIF, Skel, Step, StepScene, typed} from './lib';
import {sfx10} from './sfxdata';

const AgentCard: React.FC<{t: number; at: number; n: number; y: number}> = ({t, at, n, y}) => (
  <Pop t={t} at={at} x={50} y={y} w={860} h={150}>
    <Card style={{width: 860, height: 150, display: 'flex', alignItems: 'center', padding: '0 36px', gap: 30}}>
      <div style={{width: 84, height: 84, borderRadius: 84, background: BLUE, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 46, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{n}</div>
      <div><div style={{fontFamily: POP, fontWeight: 800, fontSize: 44, color: INK}}>AI Agent {n}</div><div style={{marginTop: 12, display: 'flex', flexDirection: 'column', gap: 10}}><Skel w={380} /><Skel w={260} /></div></div>
    </Card>
  </Pop>
);

export const steps: Step[] = [
  {start: 0, end: 4.6, parts: ['Build your first ', 'two', ' AI agents'], markAt: 0.7, win: 'agent-builder', 
   phrases: [{text: 'Build two AI agents', hi: 'two', s: 0.05, e: 2.0}, {text: 'Completely free', hi: 'free', s: 2.0, e: 3.3}, {text: 'In five minutes', hi: 'five', s: 3.3, e: 4.6}],
   cursor: [{t: 0.6, x: 150, y: 70, click: true}, {t: 1.15, x: 150, y: 70, click: true}, {t: 2.4, x: 760, y: 80}, {t: 3.7, x: 760, y: 560}],
   body: (t) => (
     <>
       <Pop t={t} at={0.25} x={50} y={30} w={300} h={80}><div style={{height: 80, borderRadius: 24, background: BLUE, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 36, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>+ New agent</div></Pop>
       <AgentCard t={t} at={0.75} n={1} y={150} />
       <AgentCard t={t} at={1.25} n={2} y={330} />
       <Pop t={t} at={2.1} x={600} y={42} w={300} h={56}><div style={{height: 56, borderRadius: 56, background: GREEN, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 30, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>100% FREE</div></Pop>
       <Pop t={t} at={3.6} x={50} y={530} w={860} h={130}>
         <Card style={{height: 130, padding: '24px 36px'}}>
           <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: MONO, fontWeight: 700, fontSize: 26, color: INK}}><span>BUILD TIME</span><span style={{color: BLUE}}>5 MIN</span></div>
           <div style={{marginTop: 20, height: 26, borderRadius: 26, background: '#DCE8F5', overflow: 'hidden'}}><div style={{height: 26, width: `${clamp01((t - 3.7) / 0.9) * 100}%`, background: BLUE}} /></div>
         </Card>
       </Pop>
     </>
   )},
  {start: 4.6, end: 6.1, parts: ['No ', 'API key', ' needed'], markAt: 5.0, win: 'settings',
   phrases: [{text: 'No API key needed', hi: 'API', s: 4.65, e: 6.1}],
   cursor: [{t: 5.2, x: 300, y: 300}, {t: 5.35, x: 300, y: 300, click: true}],
   body: (t) => (
     <>
       <div style={{position: 'absolute', left: 60, top: 150, fontFamily: MONO, fontWeight: 700, fontSize: 28, color: GREY, letterSpacing: 2}}>API KEY</div>
       <Pop t={t} at={4.8} x={60} y={200} w={840} h={110}>
         <div style={{height: 110, borderRadius: 24, border: '4px solid #C9D8E8', background: '#F7FAFD', display: 'flex', alignItems: 'center', padding: '0 34px', fontFamily: MONO, fontWeight: 700, fontSize: 38, color: '#9AA8BC', position: 'relative'}}>
           sk-••••••••••••••••
           <div style={{position: 'absolute', left: 20, top: 53, height: 6, width: `${clamp01((t - 5.35) / 0.3) * 800}px`, background: RED, borderRadius: 6}} />
         </div>
       </Pop>
       <Pop t={t} at={5.6} x={160} y={400} w={640} h={170}>
         <div style={{height: 170, borderRadius: 34, background: GREEN, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, fontFamily: POP, fontWeight: 800, fontSize: 54, boxShadow: '0 14px 0 #0f7a36'}}><Check d={80} color="#fff" fg={GREEN} />Not needed</div>
       </Pop>
     </>
   )},
  {start: 6.1, end: 7.8, parts: ['No ', 'coding', ' skills'], markAt: 6.4, win: 'visual-editor',
   phrases: [{text: 'No coding skills', hi: 'coding', s: 6.15, e: 7.8}],
   cursor: [{t: 6.9, x: 470, y: 330}, {t: 7.1, x: 470, y: 330, click: true}],
   body: (t) => (
     <>
       {[['Trigger', 6.2, 60], ['Agent', 6.5, 360], ['Reply', 6.8, 660]].map(([l, at, x]) => (
         <Pop key={l as string} t={t} at={at as number} x={x as number} y={240} w={240} h={150}><Card style={{height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: POP, fontWeight: 800, fontSize: 40, color: INK, border: `4px solid ${BLUE}`}}>{l}</Card></Pop>
       ))}
       <div style={{position: 'absolute', left: 300, top: 312, width: 60, height: 6, background: BLUE, opacity: popAt(t, 6.5).op}} />
       <div style={{position: 'absolute', left: 600, top: 312, width: 60, height: 6, background: BLUE, opacity: popAt(t, 6.8).op}} />
       <Pop t={t} at={6.6} x={230} y={470} w={500} h={120}>
         <div style={{height: 120, borderRadius: 30, background: '#fff', border: `4px solid ${RED}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, fontFamily: MONO, fontWeight: 700, fontSize: 54, color: RED}}><span style={{textDecoration: 'line-through'}}>{'</>'}</span><span style={{fontFamily: POP, fontSize: 40}}>No code</span></div>
       </Pop>
     </>
   )},
  {start: 7.8, end: 11.6, parts: ['Made for ', 'non-developers', ''], markAt: 10.5, win: 'the-platform',
   phrases: [{text: "Yes, it's possible", hi: 'possible', s: 7.85, e: 9.4}, {text: 'For non-developers', hi: 'non-developers', s: 9.4, e: 11.6}],
   cursor: [{t: 9.7, x: 280, y: 330}, {t: 10.0, x: 280, y: 330, click: true}],
   body: (t) => (
     <>
       <Pop t={t} at={7.9} x={290} y={30} w={380} h={130}><div style={{height: 120, borderRadius: 60, background: GREEN, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 60, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}><Check d={64} color="#fff" fg={GREEN} />YES</div></Pop>
       <Pop t={t} at={9.3} x={60} y={230} w={400} h={280}><div style={{width: 400, height: 280, borderRadius: 30, background: '#fff', border: `4px dashed ${INK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontFamily: POP, fontWeight: 800, fontSize: 52, color: INK}}>Platform<span style={{fontFamily: MONO, fontSize: 18, color: GREY, letterSpacing: 2, marginTop: 10}}>NAME NOT SHOWN</span></div></Pop>
       <Pop t={t} at={10.6} x={510} y={230} w={400} h={110}><Pill bg={BLUE} fs={36} style={{width: 400, textAlign: 'center', boxSizing: 'border-box'}}>Non-developer</Pill></Pop>
       <Boss h={330} t={t} at={10.75} style={{left: 585, top: 340}} />
       <Pop t={t} at={10.9} x={50} y={560} w={420} h={100}><div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, color: GREY, letterSpacing: 2}}>NO CODE · NO API KEY</div></Pop>
     </>
   )},
  {start: 11.6, end: 16.4, parts: ['Full ', 'step-by-step', ' video + PDF'], markAt: 12.4, win: 'video-and-guide',
   phrases: [{text: 'Full step-by-step video', hi: 'step-by-step', s: 11.65, e: 13.5}, {text: 'Detailed PDF guide', hi: 'PDF', s: 13.5, e: 14.8}, {text: 'Build it yourself', hi: 'yourself', s: 14.8, e: 16.4}],
   cursor: [{t: 12.9, x: 280, y: 240}, {t: 13.15, x: 280, y: 240, click: true}, {t: 14.2, x: 700, y: 250}, {t: 14.4, x: 700, y: 250, click: true}],
   body: (t) => {
     const prog = clamp01((t - 13.15) / 2.5);
     return (
       <>
         <Pop t={t} at={12.5} x={40} y={60} w={440} h={420}>
           <Card style={{height: 420, padding: 24}}>
             <div style={{height: 250, borderRadius: 20, background: '#0B1830', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
               <svg width="90" height="90" viewBox="0 0 90 90"><circle cx="45" cy="45" r="44" fill={BLUE} /><path d="M35 26 L66 45 L35 64 Z" fill="#fff" /></svg>
             </div>
             <div style={{marginTop: 26, height: 14, borderRadius: 14, background: '#DCE8F5'}}><div style={{height: 14, width: `${prog * 100}%`, background: BLUE, borderRadius: 14}} /></div>
             <div style={{marginTop: 22, fontFamily: POP, fontWeight: 800, fontSize: 36, color: INK}}>Step-by-step video</div>
           </Card>
         </Pop>
         <Pop t={t} at={14.1} x={520} y={60} w={400} h={420}>
           <Card style={{height: 420, padding: 28}}>
             <div style={{display: 'flex', alignItems: 'center', gap: 16}}><div style={{background: RED, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 24, padding: '6px 14px', borderRadius: 10}}>PDF</div><div style={{fontFamily: POP, fontWeight: 800, fontSize: 34, color: INK}}>Guide</div></div>
             <div style={{marginTop: 28, display: 'flex', flexDirection: 'column', gap: 18}}>
               {[300, 340, 260, 320, 220, 300].map((w, i) => <div key={i} style={{opacity: popAt(t, 14.4 + i * 0.12).op}}><Skel w={w} h={16} /></div>)}
             </div>
           </Card>
         </Pop>
         <Pop t={t} at={15.3} x={190} y={540} w={580} h={110}><div style={{height: 110, borderRadius: 55, background: GREEN, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}><Check d={56} color="#fff" fg={GREEN} />Build it yourself</div></Pop>
       </>
     );
   }},
];

export const cta: CtaProps = {start: 16.4, end: 24.209, lead: 'Need the details?', commentAt: 17.35, kwAt: 17.85, typeS: 17.9, typeE: 18.75, subAt: 19.0, sub: "I'll send them to your inbox", keyword: 'free agent',
  capPhrases: [{text: 'Check my bio', hi: 'bio', s: 23.2, e: 24.3}]};

export {sfx10};
export const R10: React.FC<{t: number}> = ({t}) => (
  <Frame>
    {t < cta.start + 0.05 ? <StepScene t={t} steps={steps} /> : <CtaScene t={t} c={cta} />}
  </Frame>
);
