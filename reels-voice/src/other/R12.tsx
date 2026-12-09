import React from 'react';
import raw from '../../public/rank12.json';
import {BLUE, Boss, Card, Check, cleanWords, CtaProps, CtaScene, Frame, GREEN, GREY, INK, Logo, LookB, MONO, POP, Pop, popAt, Row, SERIF, Tile} from './lib';

export const words = cleanWords(raw.words);
export const CTA: CtaProps = {start: 18.0, end: 23.863, lead: 'Need the templates?', commentAt: 18.95, kwAt: 19.3, typeS: 19.4, typeE: 20.5, subAt: 20.6, sub: "I'll send them to you", keyword: '7000',
  capPhrases: [{text: 'Check my bio', hi: 'bio', s: 21.5, e: 22.4}, {text: 'AI automation services', hi: 'automation', s: 22.4, e: 23.9}]};

export const R12: React.FC<{t: number}> = ({t}) => {
  const O1 = 9.5;
  return (
    <Frame>
      <LookB t={t} words={words} title={['7,000+ n8n WORKFLOWS', 'free for you']} keyword="7000" subline="I'LL SEND THEM TO YOU" ctaStart={CTA.start}
        chips={[{label: '7,000+ workflows', at: 1.5}, {label: 'Business owners', at: 4.4}, {label: '100% free', at: 7.7}]}>
        {/* phase 1 */}
        <Pop t={t} at={0.8} out={O1} x={0} y={0} w={960} h={460}>
          <Card style={{height: 460, padding: '30px 40px'}}>
            <div style={{fontFamily: POP, fontWeight: 800, fontSize: 168, lineHeight: '180px', color: BLUE}}>7,000+</div>
            {t >= 1.8 && <div style={{fontFamily: POP, fontWeight: 800, fontSize: 48, color: INK, marginTop: 8, opacity: popAt(t, 1.8).op}}>automation workflows</div>}
            {t >= 4.0 && <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 64, color: BLUE, marginTop: 10, opacity: popAt(t, 4.0).op}}>for business owners</div>}
          </Card>
        </Pop>
        <Pop t={t} at={1.8} out={O1} x={660} y={36} w={250} h={150}><Tile label="n8n" w={250} h={150} fs={60} sub="PLACEHOLDER TILE" /></Pop>
        {t < O1 + 0.25 && <Boss h={250} t={t} at={4.4} style={{left: 740, top: 190, opacity: t > O1 ? 0 : undefined}} />}
        <Pop t={t} at={7.1} out={O1} x={0} y={490} w={960} h={280}>
          <Card style={{height: 280, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 36, border: `4px solid ${GREEN}`}}>
            <div style={{fontFamily: POP, fontWeight: 800, fontSize: 150, color: GREEN}}>{t >= 7.7 ? '100%' : '100'}</div>
            <div style={{opacity: popAt(t, 8.0).op}}><div style={{fontFamily: POP, fontWeight: 800, fontSize: 100, color: INK, lineHeight: '100px'}}>FREE</div><div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 70, color: GREEN, opacity: popAt(t, 8.4).op}}>forever</div></div>
          </Card>
        </Pop>
        {/* phase 2 */}
        <Pop t={t} at={9.8} x={0} y={0} w={960} h={130}>
          <div style={{height: 130, borderRadius: 30, background: INK, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 46, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>Automate your entire business</div>
        </Pop>
        <Row t={t} at={12.2} y={150} n={1} label="Social media" right={['fp_facebook.png', 'fp_instagram.png', 'fp_linkedin.png', 'fp_youtube.png'].map((f) => <Logo key={f} file={f} d={58} />)} />
        <Row t={t} at={13.4} y={278} n={2} label="Business operations" />
        <Row t={t} at={14.4} y={406} n={3} label="Lead generation" />
        <Row t={t} at={15.4} y={534} n={4} label="Chatbots" />
        <Row t={t} at={16.1} y={662} n="+" label="Repetitive manual tasks" accent={GREEN} right={<Check d={52} />} />
      </LookB>
      {t >= CTA.start && <CtaScene t={t} c={CTA} />}
    </Frame>
  );
};
