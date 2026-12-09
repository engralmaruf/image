import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame} from 'remotion';
import {Bg, BODY, C, EndCard, HEAD, NodeCard, Pill, Words, clamp01, fade, prog} from '../shared/kit';
import {Pin, Sparkle} from '../shared/icons';

const HOOK = 75;
const STEP = 68;
const END_AT = HOOK + STEP * 6;
export const DURATION = END_AT + 52;

const STEPS = [
  {t: 'Find a business on Google Maps', s: "Search 'salon in your city'. Great reviews, but NO website."},
  {t: 'Copy their public info', s: 'Name, services, hours, reviews.'},
  {t: 'Paste it into Claude', s: 'Prompt + business info. Claude builds the whole site.'},
  {t: 'Your website is ready', s: 'Premium design in minutes. Looks great on mobile too.'},
  {t: 'Contact the owner and offer it', s: 'Show them their new website, honestly.'},
  {t: 'Buy a domain', s: 'Your client is live.'},
];

const Card: React.FC<{w?: number; h?: number; children: React.ReactNode; style?: React.CSSProperties}> = ({w = 900, h, children, style}) => (
  <NodeCard style={{width: w, height: h, padding: 36, boxSizing: 'border-box', ...style}}>{children}</NodeCard>
);

const Row: React.FC<{k: string; v: string; hi?: number}> = ({k, v, hi = 0}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '20px 24px', marginBottom: 14, borderRadius: 18, background: `rgba(46,155,255,${0.12 + hi * 0.5})`, border: `2px solid rgba(184,216,244,${0.15 + hi * 0.6})`}}>
    <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 28, color: C.sky, width: 190}}>{k}</div>
    <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 34, color: C.white}}>{v}</div>
  </div>
);

const Visual: React.FC<{i: number; f: number}> = ({i, f}) => {
  const a = prog(f, 6, 16);
  if (i === 0)
    return (
      <Card>
        <div style={{display: 'flex', alignItems: 'center', gap: 18, background: '#fff', borderRadius: 60, padding: '18px 30px', marginBottom: 28}}>
          <svg width="40" height="40" viewBox="0 0 40 40"><circle cx="17" cy="17" r="11" fill="none" stroke="#5B7391" strokeWidth="4" /><line x1="26" y1="26" x2="36" y2="36" stroke="#5B7391" strokeWidth="4" strokeLinecap="round" /></svg>
          <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 36, color: C.navy}}>
            {'salon in your city'.slice(0, Math.floor(f / 1.6))}
            <span style={{opacity: f % 10 < 5 ? 1 : 0}}>|</span>
          </div>
        </div>
        <div style={{position: 'relative', height: 280, borderRadius: 24, overflow: 'hidden', background: '#CFE3F5', marginBottom: 24}}>
          {[40, 130, 220].map((y) => <div key={y} style={{position: 'absolute', left: -20, right: -20, top: y, height: 26, background: '#fff', transform: `rotate(${y / 30 - 3}deg)`}} />)}
          {[180, 460, 700].map((x) => <div key={x} style={{position: 'absolute', top: -20, bottom: -20, left: x, width: 22, background: '#fff'}} />)}
          <div style={{position: 'absolute', left: 380, top: 20 + (1 - prog(f, 18, 14)) * -140, opacity: prog(f, 18, 8)}}><Pin size={90} /></div>
        </div>
        <div style={{opacity: prog(f, 30, 14), transform: `translateY(${(1 - prog(f, 30, 14)) * 30}px)`, display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div>
            <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 44, color: C.white}}>Glow Salon</div>
            <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 32, color: C.sky}}>
              <span style={{color: '#FFC857'}}>{'★★★★★'}</span> 4.9 · 212 reviews
            </div>
          </div>
          <Pill bg="#FF5C5C" color="#fff" size={30}>NO WEBSITE</Pill>
        </div>
      </Card>
    );
  if (i === 1) {
    const hs = [0, 1, 2, 3].map((k) => clamp01(Math.sin(((f - 8 - k * 9) / 16) * Math.PI)));
    return (
      <Card>
        <div style={{fontFamily: HEAD, fontSize: 52, color: C.white, letterSpacing: 2, marginBottom: 24}}>GLOW SALON · PUBLIC INFO</div>
        <Row k="Name" v="Glow Salon" hi={hs[0]} />
        <Row k="Services" v="Cut · Colour · Styling" hi={hs[1]} />
        <Row k="Hours" v="Mon–Sat, 9:00–18:00" hi={hs[2]} />
        <Row k="Reviews" v={'“Best salon in town!”'} hi={hs[3]} />
        <div style={{textAlign: 'right'}}><Pill bg={C.blue} color="#fff" size={30}>COPY</Pill></div>
      </Card>
    );
  }
  if (i === 2) {
    const prompt = 'Build a one-page website for Glow Salon. Use this info:';
    const n = Math.floor(f * 1.15);
    return (
      <Card>
        <div style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 24}}>
          <div style={{transform: `rotate(${f * 3}deg)`}}><Sparkle size={90} /></div>
          <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 42, color: C.white}}>Claude</div>
        </div>
        <div style={{background: '#0B1830', borderRadius: 24, padding: 28, border: `2px solid ${C.blue}77`, minHeight: 250}}>
          <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 36, lineHeight: 1.35, color: C.white}}>
            {prompt.slice(0, n)}
          </div>
          <div style={{marginTop: 18, fontFamily: BODY, fontWeight: 600, fontSize: 30, color: C.sky, opacity: prog(f, 38, 10)}}>
            Glow Salon · Cut, Colour, Styling · Mon–Sat 9–18
          </div>
        </div>
        <div style={{marginTop: 26, height: 22, borderRadius: 22, background: '#ffffff22', overflow: 'hidden'}}>
          <div style={{height: '100%', width: `${prog(f, 40, 24) * 100}%`, background: `linear-gradient(90deg, ${C.blue}, ${C.lime})`}} />
        </div>
        <div style={{marginTop: 14, fontFamily: BODY, fontWeight: 800, fontSize: 30, color: C.lime}}>Building the whole site…</div>
      </Card>
    );
  }
  if (i === 3)
    return (
      <div style={{position: "relative", width: 900, height: 600, marginLeft: 50}}>
        <div style={{position: 'absolute', left: 0, top: 40, width: 600, height: 420, borderRadius: 24, background: '#FFF6F1', boxShadow: '0 30px 80px #000a', overflow: 'hidden', transform: `translateY(${(1 - a) * 60}px)`, opacity: a}}>
          <div style={{height: 44, background: '#F2DDD2'}} />
          <div style={{padding: 34}}>
            <div style={{fontFamily: HEAD, fontSize: 66, color: '#5A2E2E'}}>GLOW SALON</div>
            <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 26, color: '#8A5A4A', marginBottom: 20}}>Cut · Colour · Styling</div>
            <div style={{display: 'flex', gap: 14}}>
              {['#E8B4A0', '#D98E73', '#F2CFC0'].map((c) => <div key={c} style={{flex: 1, height: 120, borderRadius: 14, background: c}} />)}
            </div>
            <div style={{marginTop: 20, display: 'inline-block', background: '#5A2E2E', color: '#fff', fontFamily: BODY, fontWeight: 800, fontSize: 26, padding: '12px 28px', borderRadius: 40}}>Book now</div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 580, top: 120, width: 250, height: 460, borderRadius: 40, background: '#FFF6F1', border: '10px solid #0B1830', boxShadow: '0 30px 80px #000a', overflow: 'hidden', transform: `translateY(${(1 - prog(f, 12, 16)) * 80}px)`, opacity: prog(f, 12, 10)}}>
          <div style={{padding: 22, fontFamily: HEAD, fontSize: 44, color: '#5A2E2E'}}>GLOW SALON</div>
          <div style={{margin: '0 22px', height: 130, borderRadius: 14, background: '#E8B4A0'}} />
          <div style={{margin: '16px 22px', height: 20, borderRadius: 10, background: '#F2CFC0'}} />
          <div style={{margin: '0 22px', height: 20, width: 120, borderRadius: 10, background: '#F2CFC0'}} />
        </div>
        <div style={{position: 'absolute', left: 80, top: 500, opacity: prog(f, 30, 12)}}><Pill bg={C.lime} size={36}>READY IN MINUTES</Pill></div>
      </div>
    );
  if (i === 4)
    return (
      <Card>
        <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 28, color: C.sky, marginBottom: 20}}>MESSAGE TO THE OWNER</div>
        <div style={{background: C.sky, color: C.navy, borderRadius: 30, borderBottomLeftRadius: 6, padding: '30px 34px', fontFamily: BODY, fontWeight: 600, fontSize: 38, lineHeight: 1.35, opacity: prog(f, 8, 12), transform: `translateY(${(1 - prog(f, 8, 12)) * 30}px)`}}>
          Hi! I noticed Glow Salon has great reviews but no website. I made a free preview for you. Want to see it?
        </div>
        <div style={{marginTop: 22, display: 'flex', justifyContent: 'flex-end', opacity: prog(f, 36, 10)}}>
          <Pill bg={C.lime} size={32}>Yes, show me! {'→'}</Pill>
        </div>
      </Card>
    );
  const dom = prog(f, 10, 18);
  return (
    <Card>
      <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 28, color: C.sky, marginBottom: 20}}>YOUR DOMAIN</div>
      <div style={{background: '#fff', borderRadius: 24, padding: '26px 30px', fontFamily: BODY, fontWeight: 800, fontSize: 46, color: C.navy, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
        <span>glowsalon.example</span>
        <span style={{background: C.orange, borderRadius: 40, padding: '10px 26px', fontSize: 30}}>Buy</span>
      </div>
      <div style={{marginTop: 30, display: 'flex', alignItems: 'center', gap: 20, opacity: prog(f, 32, 12), transform: `scale(${0.8 + 0.2 * prog(f, 32, 12)})`, transformOrigin: 'left'}}>
        <div style={{width: 70, height: 70, borderRadius: 70, background: C.green, color: C.navy, fontSize: 44, fontWeight: 800, textAlign: 'center', lineHeight: '70px', fontFamily: BODY}}>{'✓'}</div>
        <div style={{fontFamily: HEAD, fontSize: 64, color: C.white, letterSpacing: 2}}>CLIENT IS LIVE</div>
      </div>
      <div style={{marginTop: 20, width: `${dom * 100}%`, height: 8, borderRadius: 8, background: C.lime}} />
    </Card>
  );
};

export const Reel: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: C.navy}}>
      <Bg />
      {f < END_AT && (
        <>
          {f < HOOK + 6 && (
            <AbsoluteFill style={{opacity: fade(f, -10, HOOK + 6, 6)}}>
              <div style={{position: 'absolute', top: 330, left: 0, right: 0, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 50}}>
                <div style={{transform: `translateY(${(1 - prog(f, 0, 18)) * -80}px) scale(${prog(f, 0, 18)})`}}><Pin size={190} /></div>
                <div style={{fontFamily: HEAD, fontSize: 150, color: C.sky, opacity: prog(f, 12, 10)}}>+</div>
                <div style={{transform: `scale(${prog(f, 20, 18)}) rotate(${(1 - prog(f, 20, 18)) * 90}deg)`}}><Sparkle size={200} /></div>
              </div>
              <div style={{position: 'absolute', top: 760, left: 60, right: 60}}>
                <Words text="Maps + Claude =" size={128} start={30} hl={[1]} hlColor={C.orange} />
                <div style={{height: 14}} />
                <Words text="Website Business" size={150} start={44} hl={[0, 1]} hlColor={C.lime} />
              </div>
            </AbsoluteFill>
          )}
          {STEPS.map((st, i) => {
            const from = HOOK + i * STEP;
            if (f < from - 2 || f >= from + STEP + 4) return null;
            const lf = f - from;
            const bg = i % 2 === 0 ? C.lime : C.blue;
            return (
              <AbsoluteFill key={i} style={{opacity: fade(f, from - 2, from + STEP + 4, 6)}}>
                <div style={{position: 'absolute', top: 250, left: 70, right: 70}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 20, marginBottom: 30, transform: `translateY(${(1 - prog(lf, 0, 12)) * -30}px)`}}>
                    <Pill bg={bg} color={i % 2 === 0 ? C.navy : '#fff'} size={44}>STEP {i + 1} / 6</Pill>
                    <div style={{flex: 1}} />
                    <div style={{display: 'flex', gap: 10, alignItems: 'center', opacity: 0.9}}><Pin size={46} /><Sparkle size={56} /></div>
                  </div>
                  <Words text={st.t} size={104} start={3} hl={[]} align="left" stagger={3} />
                  <div style={{marginTop: 20, fontFamily: BODY, fontWeight: 600, fontSize: 40, lineHeight: 1.3, color: C.sky, opacity: prog(lf, 14, 12)}}>{st.s}</div>
                </div>
                <div style={{position: 'absolute', top: 810, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - prog(lf, 8, 16)) * 60}px)`, opacity: prog(lf, 8, 12)}}>
                  <Visual i={i} f={lf} />
                </div>
              </AbsoluteFill>
            );
          })}
          <div style={{position: 'absolute', left: 70, right: 70, top: 1500, height: 8, borderRadius: 8, background: '#ffffff22', opacity: f >= HOOK ? 1 : 0}}>
            <div style={{height: '100%', borderRadius: 8, width: `${clamp01((f - HOOK) / (STEP * 6)) * 100}%`, background: C.lime}} />
          </div>
        </>
      )}
      <Sequence from={END_AT}>
        <EndCard keyword="WEB" sub="for the free step-by-step guide + prompt" start={0} />
      </Sequence>
    </AbsoluteFill>
  );
};
