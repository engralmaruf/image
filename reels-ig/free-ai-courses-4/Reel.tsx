import React from 'react';
import {AbsoluteFill, Sequence, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Bg, BODY, C, EndCard, HEAD, Pill, Words, clamp01, prog} from '../shared/kit';

const HOOK = 80;
const GAP = 88;
const END_AT = HOOK + GAP * 4 + 20;
export const DURATION = END_AT + 52;

const CARDS = [
  {t: "Harvard's CS50 AI course", s: "CS50's AI with Python · about 12 hrs", tag: 'FREE'},
  {t: 'Build and sell AI agents', s: 'Learn to build agents for clients', tag: 'CHECK LINKS'},
  {t: 'Start AI from zero', s: 'Beginner course + roadmap', tag: 'CHECK LINKS'},
  {t: 'Build apps with Claude Code', s: 'Learn by building real apps', tag: 'CHECK LINKS'},
];

export const Reel: React.FC = () => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <AbsoluteFill style={{background: C.navy}}>
      <Bg tint={2} />
      {f < END_AT && (
        <>
          <div style={{position: 'absolute', top: 250, left: 60, right: 60}}>
            <Words text="STOP PAYING" size={150} start={2} hl={[0]} hlColor={C.orange} />
            <Words text="FOR AI COURSES" size={110} start={12} color={C.sky} hl={[2]} hlColor={C.white} />
          </div>
          {CARDS.map((c, i) => {
            const start = HOOK + i * GAP;
            const s = spring({frame: f - start, fps, config: {damping: 15, stiffness: 120}});
            const active = f >= start && f < start + GAP;
            const glow = active ? 0.5 + 0.5 * Math.sin((f - start) / 5) : 0;
            const num = Math.min(1, s);
            return (
              <div
                key={i}
                style={{
                  position: 'absolute',
                  left: 60,
                  width: 960,
                  top: 640 + i * 218,
                  height: 190,
                  transform: `translateX(${(1 - s) * 1100}px)`,
                  opacity: clamp01(s * 2),
                  background: 'linear-gradient(160deg,#16305a,#10244a)',
                  border: `3px solid ${active ? C.blue : C.blue + '55'}`,
                  borderRadius: 36,
                  boxShadow: active ? `0 0 ${40 * glow}px ${C.blue}aa` : '0 16px 40px #0007',
                  display: 'flex',
                  alignItems: 'center',
                  padding: '0 36px',
                  boxSizing: 'border-box',
                  gap: 32,
                }}
              >
                <div style={{width: 112, height: 112, borderRadius: 28, background: C.blue, color: C.white, fontFamily: HEAD, fontSize: 84, textAlign: 'center', lineHeight: '118px', flex: 'none', transform: `scale(${0.6 + 0.4 * num})`}}>
                  {i + 1}
                </div>
                <div style={{flex: 1, minWidth: 0}}>
                  <div style={{fontFamily: HEAD, fontSize: 56, color: C.white, textTransform: 'uppercase', letterSpacing: 1, lineHeight: 1.1}}>{c.t}</div>
                  <div style={{fontFamily: BODY, fontWeight: 600, fontSize: 30, color: C.sky, marginTop: 8}}>{c.s}</div>
                </div>
                <div style={{flex: 'none'}}>
                  {c.tag === 'FREE' ? (
                    <Pill bg={C.lime} size={32}>FREE</Pill>
                  ) : (
                    <div style={{fontFamily: BODY, fontWeight: 800, fontSize: 24, color: C.sky, border: `3px solid ${C.sky}88`, borderRadius: 999, padding: '10px 18px', letterSpacing: 1}}>
                      {c.tag}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </>
      )}
      <Sequence from={END_AT}>
        <EndCard keyword="COURSES" sub="I'll DM all 4 links. Save this for later." start={0} />
      </Sequence>
    </AbsoluteFill>
  );
};
