import React from 'react';
import raw from '../../public/rank20.json';
import {BLUE, Boss, Card, Check, cleanWords, CtaProps, CtaScene, Frame, GREEN, GREY, INK, LookB, MONO, POP, Pop, popAt, Row, SERIF, Tile, Pill, clamp01} from './lib';

export const words = cleanWords(raw.words);
export const CTA: CtaProps = {start: 19.3, end: 22.212, lead: 'Want access?', commentAt: 19.6, kwAt: 20.5, typeS: 20.6, typeE: 21.3, subAt: 21.35, sub: "I'll send you the link", keyword: 'drive'};

export const R20: React.FC<{t: number}> = ({t}) => (
  <Frame>
    <LookB t={t} words={words} title={['N8N WORKFLOWS WORTH', '$10,000+']} keyword="drive" subline="I'LL SEND YOU THE LINK" ctaStart={CTA.start}
      chips={[{label: 'Valued over $10,000', at: 4.6}, {label: 'Shared free', at: 6.4}, {label: 'Charge $500–$10,000', at: 12.6}]}>
      {/* A 0 - 7.1 */}
      <Pop t={t} at={0.8} out={7.15} x={0} y={0} w={960} h={250}>
        <Card style={{height: 250, display: 'flex', alignItems: 'center', gap: 40, padding: '0 40px'}}>
          <Tile label="Google Drive" w={400} h={170} fs={44} sub="PLACEHOLDER TILE · NOT A LOGO" />
          <div style={{fontFamily: POP, fontWeight: 800, fontSize: 50, color: INK, lineHeight: '58px', opacity: popAt(t, 1.3).op}}>filled with n8n<br />workflows</div>
        </Card>
      </Pop>
      {[1.8, 2.3, 2.8, 3.2].map((at, i) => <Row key={i} t={t} at={at} out={7.15} y={280 + i * 98} h={86} fs={32} left={<Tile label=".json" w={80} h={58} fs={22} />} label={`n8n workflow ${String(i + 1).padStart(2, '0')}`} />)}
      <Pop t={t} at={4.2} out={7.15} x={0} y={690} w={960} h={100}>
        <div style={{height: 100, borderRadius: 30, background: INK, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 48, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16}}>Valued at over <span style={{color: '#7FC4FF'}}>{t >= 4.6 ? '$10,000' : '$10'}</span></div>
      </Pop>
      <Pop t={t} at={6.4} out={7.15} x={300} y={180} w={360} h={130}><div style={{height: 120, borderRadius: 60, background: GREEN, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 64, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: 'rotate(-6deg)', boxShadow: '0 12px 0 #0f7a36'}}>FREE</div></Pop>
      {/* B 7.3 - 13.6 */}
      <Row t={t} at={7.3} out={13.7} y={10} n={1} h={170} fs={50} label="Offer automation services" right={<span style={{fontFamily: MONO, fontWeight: 700, fontSize: 22, color: GREY, letterSpacing: 2}}>TO BUSINESSES</span>} />
      <Boss h={300} t={t} at={9.5} style={{left: 700, top: 190, opacity: t > 13.45 ? 0 : undefined}} />
      <Pop t={t} at={10.4} out={13.7} x={0} y={260} w={640} h={110}><Pill bg={INK} fs={52} style={{padding: '14px 44px'}}>Charge anywhere</Pill></Pop>
      <Pop t={t} at={11.4} out={13.7} x={0} y={440} w={960} h={300}>
        <Card style={{height: 300, padding: '36px 40px'}}>
          <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: POP, fontWeight: 800, fontSize: 96, color: INK}}>
            <span style={{opacity: popAt(t, 11.5).op}}>$500</span><span style={{color: GREY, fontSize: 60, alignSelf: 'center'}}>to</span><span style={{opacity: popAt(t, 12.6).op, color: BLUE}}>$10,000</span>
          </div>
          <div style={{marginTop: 40, height: 34, borderRadius: 34, background: '#DCE8F5', overflow: 'hidden'}}><div style={{height: 34, width: `${clamp01((t - 11.5) / 1.6) * 100}%`, background: BLUE}} /></div>
          <div style={{marginTop: 18, fontFamily: MONO, fontWeight: 700, fontSize: 24, color: GREY, letterSpacing: 2}}>PRICE RANGE AS SAID IN THE VOICE</div>
        </Card>
      </Pop>
      {/* C 13.8 - 19.2 */}
      <Row t={t} at={14.2} y={20} n={1} h={190} fs={50} label="Copy the JSON file" left={<Tile label=".json" w={120} h={110} fs={32} />} />
      <Row t={t} at={15.6} y={250} n={2} h={190} fs={50} label="Import into n8n" right={<Tile label="n8n" w={150} h={110} fs={38} />} />
      <Row t={t} at={17.8} y={480} n={3} h={190} fs={50} label="Tailor to your client" right={<Check d={70} />} />
      <Pop t={t} at={18.5} x={200} y={700} w={560} h={70}><div style={{textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 28, color: GREY, letterSpacing: 2}}>YOUR CLIENT'S NEEDS</div></Pop>
    </LookB>
    {t >= CTA.start && <CtaScene t={t} c={CTA} />}
  </Frame>
);
