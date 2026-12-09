import React from 'react';
import {AbsoluteFill, Sequence, interpolate, useCurrentFrame} from 'remotion';
import {Bg, BODY, C, EndCard, HEAD, Pill, Words, clamp01, ease, fade, prog} from '../shared/kit';

export const DURATION = 525;

const LAYERS = [
  {name: 'Layer 1', top: '#FFFFFF', side: '#DCE9F7', h: 22, rx: 150},
  {name: 'Layer 2', top: '#9FD0FF', side: '#4FA6F5', h: 18, rx: 210},
  {name: 'Layer 3', top: '#F4F9FF', side: '#BCD3EC', h: 30, rx: 240},
  {name: 'Layer 4', top: '#2E9BFF', side: '#1C6FC0', h: 20, rx: 255},
  {name: 'Layer 5', top: '#27456F', side: '#162B4D', h: 34, rx: 250},
  {name: 'Layer 6', top: '#FF8A1F', side: '#C8650E', h: 22, rx: 265},
];

const Disc: React.FC<{cy: number; l: (typeof LAYERS)[0]; detail?: boolean}> = ({cy, l, detail}) => {
  const ry = l.rx * 0.32;
  return (
    <g>
      <rect x={-l.rx} y={cy} width={l.rx * 2} height={l.h} fill={l.side} />
      <ellipse cx={0} cy={cy + l.h} rx={l.rx} ry={ry} fill={l.side} />
      <ellipse cx={0} cy={cy} rx={l.rx} ry={ry} fill={l.top} />
      <ellipse cx={0} cy={cy} rx={l.rx * 0.78} ry={ry * 0.78} fill="none" stroke="#00000018" strokeWidth={3} />
      {detail &&
        Array.from({length: 24}).map((_, i) => {
          const a = (i / 24) * Math.PI * 2;
          return (
            <line key={i} x1={Math.cos(a) * l.rx * 0.84} y1={cy + Math.sin(a) * ry * 0.84} x2={Math.cos(a) * l.rx * 0.93} y2={cy + Math.sin(a) * ry * 0.93} stroke="#0B183055" strokeWidth={2.5} />
          );
        })}
    </g>
  );
};

/** explode: 0 = assembled puck, 1 = fully exploded */
const Product: React.FC<{explode: number; showLabels: number; zoom: number}> = ({explode, showLabels, zoom}) => {
  const gapClosed = 20;
  const gapOpen = 112;
  const gap = gapClosed + (gapOpen - gapClosed) * explode;
  const n = LAYERS.length;
  const total = gap * (n - 1);
  const baseY = total / 2;
  // zoom focuses on layer 2 ring detail
  const focusY = -total / 2 + gap * 1;
  const s = 1 + zoom * 1.9;
  return (
    <svg width={960} height={880} viewBox="-480 -440 960 880" style={{overflow: 'visible'}}>
      <g transform={`scale(${s}) translate(${-zoom * 40}, ${-zoom * (focusY + 30)})`}>
        {/* soft shadow */}
        <ellipse cx={0} cy={baseY + 70} rx={260 - explode * 40} ry={46} fill="#0B183022" />
        {[...LAYERS].reverse().map((l, ri) => {
          const i = n - 1 - ri;
          const cy = -total / 2 + gap * i;
          return <Disc key={i} cy={cy} l={l} detail={i === 1} />;
        })}
        {LAYERS.map((l, i) => {
          const cy = -total / 2 + gap * i;
          const o = clamp01(showLabels * 1.6 - i * 0.12) * (1 - zoom);
          return (
            <g key={i} opacity={o}>
              <line x1={l.rx * 0.9} y1={cy + 8} x2={330} y2={cy + 8} stroke={C.navy2} strokeWidth={3} strokeDasharray="8 8" />
              <circle cx={l.rx * 0.9} cy={cy + 8} r={8} fill={C.orange} />
              <text x={345} y={cy + 24} fontFamily={BODY} fontWeight={800} fontSize={42} fill={C.navy}>
                {l.name}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
};

const Frame: React.FC<{scroll: number; children: React.ReactNode; dim?: number}> = ({scroll, children, dim = 0}) => (
  <div
    style={{
      position: 'absolute',
      left: 60,
      top: 560,
      width: 960,
      height: 920,
      borderRadius: 36,
      overflow: 'hidden',
      background: 'linear-gradient(170deg,#F1F7FE,#D9E9F9)',
      boxShadow: '0 40px 100px #000a',
      opacity: 1 - dim,
    }}
  >
    <div style={{height: 76, background: '#E4EEF9', display: 'flex', alignItems: 'center', padding: '0 28px', gap: 14, borderBottom: '2px solid #C4D6EA'}}>
      {['#FF6B6B', '#FFC857', '#3DDC84'].map((c) => (
        <div key={c} style={{width: 20, height: 20, borderRadius: 20, background: c}} />
      ))}
      <div style={{marginLeft: 24, flex: 1, height: 44, borderRadius: 22, background: '#fff', fontFamily: BODY, fontWeight: 600, fontSize: 26, color: '#5B7391', display: 'flex', alignItems: 'center', paddingLeft: 22}}>
        your-product.site
      </div>
    </div>
    {/* scrollbar */}
    <div style={{position: 'absolute', right: 10, top: 96, bottom: 20, width: 10, borderRadius: 10, background: '#C4D6EA'}}>
      <div style={{position: 'absolute', left: 0, width: 10, height: 120, borderRadius: 10, background: C.blue, top: scroll * 660}} />
    </div>
    <div style={{position: 'absolute', left: 0, right: 0, top: 76, bottom: 0, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{children}</div>
  </div>
);

const ScrollCue: React.FC<{o: number}> = ({o}) => {
  const f = useCurrentFrame();
  const b = Math.sin(f / 5) * 10;
  return (
    <div style={{position: 'absolute', left: 0, right: 0, top: 1318, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: o, transform: `translateY(${b}px)`}}>
      <div style={{width: 50, height: 80, borderRadius: 30, border: `5px solid ${C.navy}`, position: 'relative'}}>
        <div style={{position: 'absolute', left: 19, top: 14 + (f % 30) * 0.9, width: 8, height: 14, borderRadius: 6, background: C.orange}} />
      </div>
      <div style={{fontFamily: HEAD, fontSize: 44, color: C.navy, letterSpacing: 4, marginTop: 6}}>SCROLL</div>
    </div>
  );
};

const Strap: React.FC<{f: number}> = ({f}) => {
  const rows = [
    {t: 'LAYERED PRODUCT', bg: C.orange, fg: C.navy, dir: 1, rot: -6},
    {t: 'EXPLODED VIEW', bg: C.blue, fg: C.white, dir: -1, rot: -6},
    {t: 'SMOOTH ZOOM', bg: C.sky, fg: C.navy, dir: 1, rot: -6},
    {t: 'ONE PROMPT', bg: C.white, fg: C.navy, dir: -1, rot: -6},
  ];
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: -300, width: 1680, top: 640, transform: 'rotate(-6deg)'}}>
        {rows.map((r, i) => {
          const enter = prog(f, i * 5, 18);
          const unit = `${r.t} ● `;
          const txt = unit.repeat(10);
          const shift = r.dir * f * 7 - 700;
          return (
            <div
              key={i}
              style={{
                height: 130,
                marginBottom: 18,
                background: r.bg,
                color: r.fg,
                fontFamily: HEAD,
                fontSize: 96,
                lineHeight: '130px',
                whiteSpace: 'nowrap',
                overflow: 'hidden',
                letterSpacing: 3,
                transform: `translateX(${(1 - enter) * 1400 * (i % 2 ? 1 : -1)}px)`,
                boxShadow: '0 12px 40px #0006',
              }}
            >
              <div style={{transform: `translateX(${shift % 1100}px)`}}>{txt}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

export const Reel: React.FC = () => {
  const f = useCurrentFrame();
  const intro = prog(f, 0, 25);
  // explode timeline
  const explode = f < 435 ? prog(f, 110, 40) * (1 - prog(f, 300, 20) * 0) : 1 - prog(f, 436, 30);
  const reassembled = f >= 436 ? 1 - prog(f, 436, 30) : explode;
  const labels = f < 440 ? prog(f, 135, 40) * (1 - prog(f, 300, 12)) : 0;
  const zoom = prog(f, 305, 30) * (1 - prog(f, 365, 14));
  const hero = f < 110 || f >= 436;
  const heroFloat = Math.sin(f / 12) * 8;
  const scroll = clamp01((f - 100) / 360);
  const strapIn = f >= 375 && f < 438;
  return (
    <AbsoluteFill style={{background: C.navy}}>
      <Bg />
      {f < 480 && (
        <>
          {/* headline zone */}
          <div style={{position: 'absolute', top: 250, left: 70, right: 70, height: 300}}>
            {f < 110 && (
              <div style={{opacity: fade(f, 0, 112, 6)}}>
                <Words text="One prompt." size={118} start={2} hl={[1]} />
                <Words text="A website that moves as you scroll." size={72} start={14} color={C.sky} hl={[3, 6]} hlColor={C.orange} stagger={3} />
              </div>
            )}
            {f >= 110 && f < 225 && (
              <div style={{opacity: fade(f, 110, 226, 6)}}>
                <Words text="Scroll. It comes apart." size={112} start={112} hl={[0]} hlColor={C.orange} />
              </div>
            )}
            {f >= 225 && f < 305 && (
              <div style={{opacity: fade(f, 225, 305, 6)}}>
                <Words text="Every part has its place." size={118} start={227} hl={[4]} hlColor={C.orange} />
              </div>
            )}
            {f >= 305 && f < 375 && (
              <div style={{opacity: fade(f, 305, 376, 6)}}>
                <Words text="Zoom into every detail." size={112} start={307} hl={[3]} hlColor={C.orange} />
              </div>
            )}
            {f >= 375 && f < 436 && (
              <div style={{opacity: fade(f, 375, 437, 6)}}>
                <Words text="Links that stretch across the page." size={96} start={377} hl={[3]} hlColor={C.orange} />
              </div>
            )}
            {f >= 436 && (
              <div style={{opacity: fade(f, 436, 482, 6)}}>
                <Words text="Back to hero. Smooth." size={112} start={438} hl={[3]} hlColor={C.orange} />
              </div>
            )}
          </div>
          {!strapIn && (
            <div style={{opacity: intro * (f >= 375 && f < 440 ? 0 : 1)}}>
              <Frame scroll={scroll}>
                <div style={{transform: `translateY(${hero ? heroFloat : 0}px) scale(${0.8 + 0.25 * (1 - (f >= 436 ? 1 - prog(f, 438, 30) : explode))})`}}>
                  <Product explode={f >= 436 ? 1 - prog(f, 438, 30) : explode} showLabels={labels} zoom={zoom} />
                </div>
                {hero && (
                  <div style={{position: 'absolute', bottom: 195, left: 0, right: 0, textAlign: 'center', fontFamily: HEAD, fontSize: 64, color: C.navy, letterSpacing: 4, opacity: 1 - explode}}>
                    MODEL 01
                  </div>
                )}
              </Frame>
              <ScrollCue o={f > 20 && f < 130 ? clamp01((f - 20) / 10) * (1 - prog(f, 120, 10)) : 0} />
              {f >= 110 && f < 160 && <ScrollCue o={prog(f, 112, 10) * (1 - prog(f, 150, 8))} />}
            </div>
          )}
          {f >= 375 && f < 440 && (
            <div style={{opacity: prog(f, 375, 8) * (1 - prog(f, 430, 8))}}>
              <Strap f={f - 375} />
            </div>
          )}
        </>
      )}
      <Sequence from={480}>
        <EndCard keyword="SCROLL" sub="I'll send you the prompt" start={0} />
      </Sequence>
    </AbsoluteFill>
  );
};
