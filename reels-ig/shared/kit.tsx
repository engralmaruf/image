import React from 'react';
import {AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import '@fontsource/anton/index.css';
import '@fontsource/inter/600.css';
import '@fontsource/inter/800.css';

export const C = {
  navy: '#0B1830',
  navy2: '#1B3A66',
  sky: '#B8D8F4',
  blue: '#2E9BFF',
  orange: '#FF8A1F',
  lime: '#C6F432',
  white: '#FFFFFF',
  green: '#3DDC84',
};
export const HEAD = "'Anton', 'Impact', sans-serif";
export const BODY = "'Inter', 'Liberation Sans', sans-serif";

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const ease = Easing.bezier(0.2, 0.8, 0.2, 1);
/** eased 0..1 progress of a window starting at `start` lasting `dur` frames */
export const prog = (frame: number, start: number, dur: number) =>
  ease(clamp01((frame - start) / dur));

export const Bg: React.FC<{tint?: number}> = ({tint = 0}) => {
  const f = useCurrentFrame();
  const t = f / 30;
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(1200px 1000px at ${30 + 20 * Math.sin(t / 3 + tint)}% ${
          25 + 8 * Math.cos(t / 4)
        }%, ${C.navy2} 0%, ${C.navy} 62%)`,
      }}
    >
      <AbsoluteFill
        style={{
          opacity: 0.18,
          backgroundImage: `radial-gradient(${C.sky} 2px, transparent 2.5px)`,
          backgroundSize: '64px 64px',
          backgroundPosition: `${-(f * 0.4) % 64}px ${-(f * 0.25) % 64}px`,
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 700,
          height: 700,
          borderRadius: 700,
          left: 600 + 60 * Math.sin(t / 2),
          top: 1150 + 50 * Math.cos(t / 2.5),
          background: `radial-gradient(${C.blue}55, transparent 65%)`,
        }}
      />
    </AbsoluteFill>
  );
};

/** kinetic headline: words rise + fade in with stagger. `hl` words index set get color */
export const Words: React.FC<{
  text: string;
  start?: number;
  size?: number;
  hl?: number[];
  hlColor?: string;
  color?: string;
  stagger?: number;
  align?: 'center' | 'left';
  font?: string;
  lineHeight?: number;
}> = ({text, start = 0, size = 96, hl = [], hlColor = C.blue, color = C.white, stagger = 4, align = 'center', font = HEAD, lineHeight = 1.05}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  return (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        gap: `0 ${size * 0.26}px`,
        fontFamily: font,
        fontSize: size,
        lineHeight,
        color,
        textTransform: font === HEAD ? 'uppercase' : undefined,
        letterSpacing: font === HEAD ? 1 : 0,
        textAlign: align,
      }}
    >
      {text.split(' ').map((w, i) => {
        const s = spring({frame: f - start - i * stagger, fps, config: {damping: 16, stiffness: 140}});
        return (
          <span
            key={i}
            style={{
              display: 'inline-block',
              opacity: clamp01(s * 1.4),
              transform: `translateY(${(1 - s) * 50}px) scale(${0.9 + 0.1 * s})`,
              color: hl.includes(i) ? hlColor : color,
            }}
          >
            {w}
          </span>
        );
      })}
    </div>
  );
};

export const Pill: React.FC<{
  children: React.ReactNode;
  bg: string;
  color?: string;
  size?: number;
  style?: React.CSSProperties;
}> = ({children, bg, color = C.navy, size = 38, style}) => (
  <div
    style={{
      display: 'inline-block',
      background: bg,
      color,
      fontFamily: BODY,
      fontWeight: 800,
      fontSize: size,
      padding: `${size * 0.3}px ${size * 0.8}px`,
      borderRadius: 999,
      letterSpacing: 1.5,
      ...style,
    }}
  >
    {children}
  </div>
);

/** n8n-style node card */
export const NodeCard: React.FC<{style?: React.CSSProperties; children: React.ReactNode}> = ({style, children}) => (
  <div
    style={{
      background: 'linear-gradient(160deg, #16305a, #10244a)',
      border: `3px solid ${C.blue}66`,
      borderRadius: 36,
      boxShadow: '0 20px 60px #0008',
      ...style,
    }}
  >
    {children}
  </div>
);

export const EndCard: React.FC<{keyword: string; sub: string; start: number}> = ({keyword, sub, start}) => {
  const f = useCurrentFrame();
  const {fps} = useVideoConfig();
  const s = spring({frame: f - start, fps, config: {damping: 12, stiffness: 120}});
  const pulse = 1 + 0.03 * Math.sin((f - start) / 4);
  const o = clamp01((f - start) / 8);
  return (
    <AbsoluteFill style={{opacity: o, background: `radial-gradient(900px 900px at 50% 45%, ${C.navy2}, ${C.navy})`, alignItems: 'center', justifyContent: 'center'}}>
      <div style={{fontFamily: BODY, fontWeight: 800, color: C.sky, fontSize: 34, letterSpacing: 8, marginBottom: 40, transform: `translateY(${(1 - s) * 30}px)`}}>
        LEADGENSPOT
      </div>
      <div style={{transform: `scale(${s * pulse})`}}>
        <div
          style={{
            background: C.orange,
            color: C.navy,
            fontFamily: HEAD,
            fontSize: 112,
            textTransform: 'uppercase',
            padding: '28px 64px',
            borderRadius: 999,
            boxShadow: `0 0 80px ${C.orange}88`,
            whiteSpace: 'nowrap',
          }}
        >
          Comment {keyword}
        </div>
      </div>
      <div
        style={{
          marginTop: 56,
          width: 860,
          textAlign: 'center',
          fontFamily: BODY,
          fontWeight: 800,
          fontSize: 50,
          lineHeight: 1.25,
          textWrap: 'balance' as any,
          color: C.white,
          opacity: clamp01((f - start - 8) / 10),
          transform: `translateY(${(1 - clamp01((f - start - 8) / 10)) * 24}px)`,
        }}
      >
        {sub}
      </div>
    </AbsoluteFill>
  );
};

export const fade = (f: number, a: number, b: number, d = 8) =>
  interpolate(f, [a, a + d, b - d, b], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
