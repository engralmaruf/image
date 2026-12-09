import React from 'react';
import raw from '../../public/rank18.json';
import {BLUE, Boss, Card, Check, cleanWords, CtaProps, CtaScene, Cross, Frame, GREEN, GREY, INK, Logo, LookB, MONO, POP, Pop, popAt, RED, Row, SERIF, Tile, Pill, Skel, clamp01} from './lib';

export const words = cleanWords(raw.words);
export const CTA: CtaProps = {start: 23.5, end: 27.455, lead: 'Want the link?', commentAt: 24.15, kwAt: 24.9, typeS: 25.0, typeE: 25.8, subAt: 26.3, sub: "I'll share the link with you", keyword: 'n8n'};

export const R18: React.FC<{t: number}> = ({t}) => {
  return (
    <Frame>
      <LookB t={t} words={words} title={['STOP BUILDING n8n', 'from scratch']} keyword="n8n" subline="I'LL SHARE THE LINK" ctaStart={CTA.start}
        chips={[{label: 'Hidden GitHub collection', at: 5.4}, {label: 'Copy the JSON', at: 14.5}, {label: 'Every node explained', at: 20.2}]}>
        {/* A: 0 - 3.95 */}
        <Pop t={t} at={0.2} out={3.9} x={0} y={30} w={960} h={300}>
          <Card style={{height: 300, display: 'flex', alignItems: 'center', gap: 36, padding: '0 40px', border: `4px solid ${RED}`}}>
            <Cross d={110} />
            <div style={{fontFamily: POP, fontWeight: 800, fontSize: 62, color: INK, lineHeight: 1.1, position: 'relative'}}>Building n8n from scratch<div style={{position: 'absolute', left: 0, top: 44, height: 8, width: clamp01((t - 1.7) / 0.5) * 100 + '%', background: RED, borderRadius: 8}} /></div>
          </Card>
        </Pop>
        <Pop t={t} at={2.9} out={3.9} x={0} y={370} w={960} h={240}>
          <Card style={{height: 240, display: 'flex', alignItems: 'center', gap: 36, padding: '0 40px'}}>
            <svg width="120" height="120" viewBox="0 0 120 120"><circle cx="60" cy="60" r="54" fill="none" stroke={BLUE} strokeWidth="10" /><path d={`M60 60 L60 24`} stroke={INK} strokeWidth="9" strokeLinecap="round" /><path d={`M60 60 L${60 + 28 * Math.cos(t * 3)} ${60 + 28 * Math.sin(t * 3)}`} stroke={INK} strokeWidth="9" strokeLinecap="round" /></svg>
            <div style={{fontFamily: POP, fontWeight: 800, fontSize: 64, color: INK}}>A huge time drain</div>
          </Card>
        </Pop>
        {/* B: 4.0 - 12.8 */}
        <Pop t={t} at={4.3} out={12.85} x={0} y={0} w={960} h={240}>
          <Card style={{height: 240, display: 'flex', alignItems: 'center', gap: 36, padding: '0 36px'}}>
            <Tile label="GitHub" w={260} h={170} fs={46} sub="PLACEHOLDER TILE" />
            <div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 80, color: BLUE, lineHeight: '84px'}}>Instead:</div><div style={{fontFamily: POP, fontWeight: 800, fontSize: 46, color: INK, lineHeight: '52px'}}>a hidden collection<br />of ready templates</div></div>
          </Card>
        </Pop>
        {[6.1, 6.6, 7.8].map((at, i) => <Row key={i} t={t} at={at} out={12.85} y={290 + i * 155} h={130} fs={38} n={i + 1} label="Workflow template" right={<><Skel w={150} h={14} /><Skel w={90} h={14} /></>} />)}
        <Row t={t} at={9.0} out={12.85} y={290} n={1} label="WhatsApp bots" left={<Logo file="fp_whatsapp.png" d={70} />} h={130} />
        <Row t={t} at={10.0} out={12.85} y={445} n={2} label="Email automation systems" h={130} fs={38} />
        <Row t={t} at={11.3} out={12.85} y={600} n={3} label="AI calling agents" h={130} />
        <Pop t={t} at={12.0} out={12.85} x={330} y={745} w={300} h={50}><Pill bg={INK} fs={30}>+ and more</Pill></Pop>
        {/* C: 12.9 - 17.5 */}
        <Row t={t} at={13.0} out={17.6} y={20} n={1} h={190} fs={50} label="Pick the workflow" />
        <Row t={t} at={14.4} out={17.6} y={250} n={2} h={190} fs={50} label="Copy the JSON file" left={<Tile label=".json" w={120} h={110} fs={32} />} />
        <Row t={t} at={15.7} out={17.6} y={480} n={3} h={190} fs={50} label="Import into your setup" right={<Check d={70} />} />
        <Pop t={t} at={16.2} out={17.6} x={200} y={700} w={560} h={80}><div style={{textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: GREY, letterSpacing: 2}}>DIRECTLY INTO YOUR SETUP</div></Pop>
        {/* D: 17.6 - 23.4 */}
        <Pop t={t} at={17.7} x={0} y={0} w={960} h={110}><div style={{height: 110, borderRadius: 30, background: INK, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 42, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Step-by-step guide for every node</div></Pop>
        {[19.9, 20.3, 20.6, 20.9].map((at, i) => {
          const done = t >= 22.0 + i * 0.35;
          return <Row key={i} t={t} at={at} y={140 + i * 156} h={136} n={i + 1} label={`Node ${i + 1}`} tone={done ? 'good' : 'plain'}
            right={<>{[150, 110].map((w, k) => <Skel key={k} w={w} h={14} />)}{done ? <Check d={60} /> : <div style={{width: 60}} />}</>} />;
        })}
        <Pop t={t} at={23.0} out={23.5} x={180} y={740} w={600} h={60}><Pill bg={GREEN} fs={32}>NO CONFUSION</Pill></Pop>
      </LookB>
      {t >= CTA.start && <CtaScene t={t} c={CTA} />}
    </Frame>
  );
};
