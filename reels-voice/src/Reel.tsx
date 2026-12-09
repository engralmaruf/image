import React from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, Img, staticFile, useCurrentFrame} from 'remotion';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import {Card, Mod, Reel, Scene} from './data';

const NAVY = '#0B1830', BLUE = '#2E9BFF', ORANGE = '#FF8A1F', GREY = '#9AA8BC', GREEN = '#22C55E';
const POP = "'Poppins', sans-serif", SERIF = "'Instrument Serif', serif", MONO = "'JetBrains Mono', monospace";
const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
const ease = Easing.bezier(0.2, 0.8, 0.2, 1);
const back = (p: number) => { const c = 1.70158, q = p - 1; return 1 + (c + 1) * q * q * q + c * q * q; };
const popAt = (t: number, at: number, d = 0.38) => {
  const p = clamp01((t - at) / d);
  return {sc: p <= 0 ? 0 : back(p), op: clamp01(p * 4)};
};
const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

const useFonts = () => {
  const [h] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    Promise.all([
      document.fonts.load("800 40px 'Poppins'"), document.fonts.load("700 40px 'Poppins'"),
      document.fonts.load("italic 400 40px 'Instrument Serif'"),
      document.fonts.load("500 20px 'JetBrains Mono'"), document.fonts.load("700 20px 'JetBrains Mono'"),
    ]).then(() => continueRender(h), () => continueRender(h));
  }, [h]);
};

/* ---------- streams ---------- */
type Pt = [number, number];
const polyLen = (p: Pt[]) => p.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
const polyAt = (p: Pt[], s: number): Pt => {
  for (let i = 1; i < p.length; i++) {
    const l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (s <= l) return [lerp(p[i - 1][0], p[i][0], s / l), lerp(p[i - 1][1], p[i][1], s / l)];
    s -= l;
  }
  return p[p.length - 1];
};
const Stream: React.FC<{pts: Pt[]; color: string; t: number; speed?: number; n?: number; vis?: number; line?: boolean}> = ({pts, color, t, speed = 150, n = 4, vis = 1, line = true}) => {
  const L = polyLen(pts), sp = L / n;
  const dots: React.ReactNode[] = [];
  for (let k = 0; k < n; k++) for (let tr = 0; tr < 4; tr++) {
    const s = ((t * speed + k * sp - tr * 9) % L + L) % L;
    const [x, y] = polyAt(pts, s);
    dots.push(<circle key={`${k}-${tr}`} cx={x} cy={y} r={5 - tr * 1.1} fill={color} opacity={vis * (1 - tr * 0.24)} />);
  }
  return (
    <g>
      {line && <polyline points={pts.map((p) => p.join(',')).join(' ')} fill="none" stroke={color} strokeOpacity={0.28 * vis} strokeWidth={2} strokeDasharray="3 7" />}
      {dots}
    </g>
  );
};

/* ---------- real logos (files in public/logos only; nothing drawn) ---------- */
const LOGO: Record<string, string> = {YT: 'fp_youtube.png', LI: 'fp_linkedin.png', X: 'social_x.png', IG: 'fp_instagram.png', FB: 'fp_facebook.png'};
const Logo: React.FC<{file: string; d: number}> = ({file, d}) => (
  <Img src={staticFile('logos/' + file)} style={{width: d, height: d, objectFit: 'contain', flexShrink: 0, display: 'block'}} />
);
/* generic dashed labelled tile for anything WITHOUT a supplied logo (e.g. Buffer) */
const PH: React.FC<{init: string; d: number; color?: string}> = ({init, d, color = NAVY}) => (
  <div style={{width: d, height: d, borderRadius: d, border: `${Math.max(2, d / 22)}px dashed ${color}`, background: '#ffffffd9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: d * 0.34, color, flexShrink: 0}}>{init}</div>
);
/* brand logo if supplied, else plain function tile (not a logo) */
const Icon: React.FC<{init: string; d: number; color: string}> = ({init, d, color}) =>
  LOGO[init] ? <Logo file={LOGO[init]} d={d} /> : (
    <div style={{width: d, height: d, borderRadius: d * 0.24, background: color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: POP, fontWeight: 800, fontSize: d * 0.36, flexShrink: 0}}>{init}</div>
  );
const Num: React.FC<{n: number; d: number; color: string}> = ({n, d, color}) => (
  <div style={{width: d, height: d, borderRadius: d, background: color, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: POP, fontWeight: 800, fontSize: d * 0.55, flexShrink: 0}}>{n}</div>
);
const ClaudeLogo: React.FC<{d: number; t: number}> = ({d, t}) => {
  const pulse = 1 + 0.035 * Math.sin(t * 3);
  return (
    <div style={{position: 'relative', width: d, height: d, transform: `scale(${pulse})`}}>
      <div style={{position: 'absolute', inset: -d * 0.35, borderRadius: d, background: `radial-gradient(${ORANGE}55, transparent 65%)`}} />
      <div style={{position: 'absolute', inset: -d * 0.12, borderRadius: d, border: `${Math.max(2, d / 45)}px dashed ${ORANGE}`, transform: `rotate(${t * 40}deg)`}} />
      <div style={{position: 'absolute', inset: 0, borderRadius: d, background: '#fff', border: `${Math.max(3, d / 40)}px solid ${ORANGE}`, overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 24px #0b183033'}}>
        <Img src={staticFile('logos/claude.png')} style={{width: d * 0.7, height: d * 0.7, objectFit: 'contain'}} />
      </div>
    </div>
  );
};
/* Maruf's business-owner cartoon: transparent cutout, small helper */
const Boss: React.FC<{h: number; at: number; t: number; x: number; y: number}> = ({h, at, t, x, y}) => {
  const p = popAt(t, at, 0.45);
  if (p.op <= 0) return null;
  return <Img src={staticFile('logos/boss_cartoon_cutout.png')} style={{position: 'absolute', left: x, top: y + Math.sin(t * 2.2) * 4, height: h, width: h * 283 / 461, transform: `scale(${p.sc})`, transformOrigin: '50% 100%', opacity: p.op, filter: 'drop-shadow(0 8px 10px #0b183033)'}} />;
};

/* ---------- background / footer ---------- */
const Bg: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#EAF5FF 0%,#CFE8FB 55%,#B9DCF8 100%)'}}>
    <AbsoluteFill style={{opacity: 0.35, backgroundImage: `radial-gradient(${BLUE} 2px, transparent 2.5px)`, backgroundSize: '54px 54px'}} />
  </AbsoluteFill>
);
const Footer: React.FC<{y: number}> = ({y}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, textAlign: 'center', fontFamily: POP, fontWeight: 700, fontSize: 24, letterSpacing: 4, color: NAVY, opacity: 0.8}}>MARUF . AI AUTOMATION EXPERT</div>
);

/* ---------- MAP ---------- */
const ROW_Y = [925, 1215], COL_X = [30, 550];
const Map: React.FC<{reel: Reel; t: number; lit: number}> = ({reel, t, lit}) => {
  const streams: {pts: Pt[]; color: string; n?: number; speed?: number}[] = [];
  reel.chips.forEach((_, i) => { const x = 132 + i * 204; streams.push({pts: [[x, 345], [x, 365], [540, 365], [540, 590]], color: BLUE}); });
  [195, 885].forEach((x) => streams.push({pts: [[x, 470], [x, 500], [540, 500], [540, 590]], color: BLUE}));
  reel.nodes.forEach((n, i) => {
    const left = i % 2 === 0, y = i < 2 ? 620 : 760, nx = left ? 130 : 950;
    streams.push({pts: [[540, 690], [left ? 300 : 780, 690], [left ? 300 : 780, y], [nx + (left ? 45 : -45), y]], color: n.color});
  });
  reel.mods.forEach((m, i) => {
    const cx = COL_X[i % 2] + 250, r = Math.floor(i / 2);
    const pts: Pt[] = r === 0 ? [[540, 790], [540, 895], [cx, 895], [cx, ROW_Y[0]]] : [[540, 790], [540, 1250], [i % 2 ? 550 : 530, 1250]];
    streams.push({pts, color: m.color});
  });
  streams.push({pts: [[14, 300], [14, 1650]], color: BLUE, n: 8, speed: 120}, {pts: [[1066, 300], [1066, 1650]], color: ORANGE, n: 8, speed: 120});
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1700}}>
      <svg width={1080} height={1700} style={{position: 'absolute', left: 0, top: 0}}>
        {streams.map((s, i) => <Stream key={i} pts={s.pts} color={s.color} t={t} n={s.n ?? 4} speed={s.speed ?? 150} />)}
      </svg>
      {/* title */}
      <div style={{position: 'absolute', top: 28, width: 1080, textAlign: 'center', fontFamily: POP, fontWeight: 800, fontSize: 70, lineHeight: '78px', color: NAVY}}>
        {reel.title[0]}<br /><span style={{color: BLUE}}>{reel.title[1]}</span>
      </div>
      <div style={{position: 'absolute', top: 205, width: 1080, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: NAVY, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 24, padding: '8px 26px', borderRadius: 40, letterSpacing: 2}}>{reel.pill}</div>
      </div>
      {/* chips */}
      {reel.chips.map((c, i) => (
        <div key={i} style={{position: 'absolute', left: 132 + i * 204 - 96, top: 265, width: 192, height: 80, borderRadius: 22, background: '#fff', border: `2px dashed ${BLUE}`, display: 'flex', alignItems: 'center', gap: 10, padding: '0 12px', boxSizing: 'border-box', justifyContent: 'center'}}>
          {LOGO[c.init] && <Logo file={LOGO[c.init]} d={44} />}
          <div style={{fontFamily: POP, fontWeight: 700, fontSize: 19, lineHeight: '22px', color: NAVY}}>{c.label}</div>
        </div>
      ))}
      {/* boxes */}
      {reel.boxes.map((b, i) => (
        <div key={i} style={{position: 'absolute', left: 30 + i * 345, top: 380, width: 330, height: 90, borderRadius: 20, background: i === 2 ? NAVY : '#fff', color: i === 2 ? '#fff' : NAVY, border: `2px solid ${i === 2 ? NAVY : '#cfe0f3'}`, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 21, padding: '0 10px', boxSizing: 'border-box'}}>{b}</div>
      ))}
      {/* hub */}
      <div style={{position: 'absolute', left: 140, top: 540, width: 800, height: 300, borderRadius: 400, border: `3px dashed ${BLUE}88`, background: '#ffffff55'}} />
      {reel.nodes.map((n, i) => {
        const left = i % 2 === 0, y = i < 2 ? 620 : 760;
        return (
          <div key={i} style={{position: 'absolute', left: (left ? 130 : 950) - 45, top: y - 45, width: 90, textAlign: 'center'}}>
            <Icon init={n.init} d={90} color={n.color} />
            <div style={{fontFamily: POP, fontWeight: 700, fontSize: 18, color: NAVY, marginTop: 4}}>{n.label}</div>
          </div>
        );
      })}
      <div style={{position: 'absolute', left: 540 - 100, top: 690 - 100}}><ClaudeLogo d={200} t={t} /></div>
      <div style={{position: 'absolute', top: 828, width: 1080, display: 'flex', justifyContent: 'center'}}>
        <div style={{background: NAVY, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 22, padding: '8px 24px', borderRadius: 30, letterSpacing: 2}}>CLAUDE . MAIN AGENT</div>
      </div>
      {/* modules */}
      {reel.mods.map((m, i) => {
        const x = COL_X[i % 2], y = ROW_Y[Math.floor(i / 2)];
        return (
          <div key={i} style={{position: 'absolute', left: x, top: y, width: 500, height: 270, borderRadius: 24, background: '#fff', border: `3px solid ${m.color}`, boxShadow: `0 0 ${30 * lit}px ${m.color}${lit > 0.5 ? 'aa' : '00'}, 0 6px 18px #0b183022`, overflow: 'hidden'}}>
            <div style={{background: m.color, color: '#fff', height: 52, display: 'flex', alignItems: 'center', padding: '0 18px', fontFamily: POP, fontWeight: 800, fontSize: 24, gap: 10}}>
              <span style={{fontFamily: MONO, fontSize: 18, opacity: 0.9}}>MODULE {i + 1}</span> {m.name}
            </div>
            {m.rows.map((r, j) => (
              <div key={j} style={{display: 'flex', alignItems: 'center', gap: 10, height: 43, padding: '0 16px'}}>
                <Num n={j + 1} d={28} color={m.color} />
                <div style={{fontFamily: POP, fontWeight: 700, fontSize: 21, color: NAVY, flex: 1}}>{r}</div>
                <div style={{fontFamily: POP, fontWeight: 800, fontSize: 22, color: GREEN, opacity: lit}}>{'✓'}</div>
              </div>
            ))}
          </div>
        );
      })}
      {/* bottom panels */}
      <div style={{position: 'absolute', left: 30, top: 1505, width: 500, height: 135, borderRadius: 20, background: NAVY, padding: '16px 22px', boxSizing: 'border-box', fontFamily: MONO, color: '#fff'}}>
        <div style={{fontWeight: 700, fontSize: 22, color: BLUE}}>{'$ ' + reel.panelL.head}</div>
        {reel.panelL.lines.map((l, i) => <div key={i} style={{fontSize: 22, marginTop: 6, fontWeight: 500}}>{l}</div>)}
      </div>
      <div style={{position: 'absolute', left: 550, top: 1505, width: 500, height: 135, borderRadius: 20, background: '#fff', border: `3px solid ${ORANGE}`, padding: '16px 22px', boxSizing: 'border-box', fontFamily: MONO}}>
        <div style={{fontWeight: 700, fontSize: 20, color: ORANGE}}>{reel.panelR.head}</div>
        {reel.panelR.lines.map((l, i) => <div key={i} style={{fontSize: 21, marginTop: 6, fontWeight: 500, color: NAVY}}>{l}</div>)}
      </div>
      <Footer y={1655} />
    </div>
  );
};

const camAt = (reel: Reel, t: number) => {
  const st = reel.stops;
  let i = 0;
  for (let k = 0; k < st.length; k++) if (st[k].t <= t) i = k;
  if (i === 0) return st[0];
  const p = ease(clamp01((t - st[i].t) / 0.55)), a = st[i - 1], b = st[i];
  return {s: lerp(a.s, b.s, p), x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p)};
};

const MapScene: React.FC<{reel: Reel; t: number; sc: Scene}> = ({reel, t, sc}) => {
  const c = camAt(reel, t);
  let s = c.s;
  if (sc.start === 0) s *= 1 + 0.02 * (1 - ease(clamp01(t / 0.25)));
  const tx = clamp(-(c.x * s - 540), 1080 - 1080 * s, 0), ty = clamp(-(c.y * s - 850), 1700 - 1700 * s, 0);
  const lit = clamp01((t - reel.litFrom) / 0.5);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1700, overflow: 'hidden'}}>
        <div style={{transformOrigin: '0 0', transform: `translate(${tx}px,${ty}px) scale(${s})`, width: 1080, height: 1700}}>
          <Map reel={reel} t={t} lit={lit} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
const clamp = (v: number, a: number, b: number) => Math.min(b, Math.max(a, v));

/* ---------- MODULE ---------- */
const slot = (cards: Card[]) => {
  let y = 940, col = 0; const out: {x: number; y: number; w: number}[] = [];
  let rowH = 0;
  for (const c of cards) {
    if (c.w === 'full') { if (col === 1) { y += rowH + 14; col = 0; } out.push({x: 90, y, w: 900}); y += c.h + 20; }
    else { out.push({x: col === 0 ? 90 : 546, y, w: 444}); rowH = c.h; if (col === 1) { y += c.h + 14; col = 0; } else col = 1; }
  }
  return out;
};
const CardView: React.FC<{c: Card; t: number; color: string; pos: {x: number; y: number; w: number}}> = ({c, t, color, pos}) => {
  const {sc, op} = popAt(t, c.at);
  if (op <= 0) return null;
  const tone = c.tone === 'good' ? GREEN : c.tone === 'bad' ? GREY : color;
  const clicked = c.approve ? t >= c.approve.click : false;
  const cur = c.approve ? clamp01((t - (c.approve.click - 0.7)) / 0.6) : 0;
  return (
    <div style={{position: 'absolute', left: pos.x, top: pos.y, width: pos.w, height: c.h, transform: `scale(${sc})`, opacity: op, borderRadius: 26, background: '#fff', border: `4px solid ${tone}`, boxShadow: '0 8px 22px #0b183026', padding: '14px 24px', boxSizing: 'border-box', fontFamily: POP, display: 'flex', flexDirection: 'column', justifyContent: 'center'}}>
      <div style={{display: 'flex', alignItems: 'center', gap: 14}}>
        {c.ph && <Icon init={c.ph} d={64} color={tone} />}
        {c.big && <div style={{fontWeight: 800, fontSize: 120, lineHeight: '120px', color: tone}}>{c.big}</div>}
        <div style={{flex: 1}}>
          <div style={{fontWeight: 800, fontSize: c.big ? 40 : 38, lineHeight: '44px', color: NAVY}}>{c.title}</div>
          {c.sub && <div style={{fontFamily: c.sub.startsWith('SAMPLE') ? MONO : POP, fontWeight: 700, fontSize: c.sub.startsWith('SAMPLE') ? 22 : 28, color: c.tone === 'bad' ? '#6b7a90' : '#3b4a63', marginTop: 4}}>{c.sub}</div>}
        </div>
        {c.check && <div style={{width: 56, height: 56, borderRadius: 56, background: GREEN, color: '#fff', fontSize: 34, fontWeight: 800, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>{'✓'}</div>}
      </div>
      {c.items && (
        <div style={{display: 'flex', gap: 12, marginTop: 12, flexWrap: 'wrap'}}>
          {c.items.map((it, i) => { const p = popAt(t, it.at, 0.3); return <div key={i} style={{transform: `scale(${p.sc})`, opacity: p.op, background: tone, color: '#fff', fontWeight: 800, fontSize: 30, padding: '6px 22px', borderRadius: 40}}>{it.t}</div>; })}
        </div>
      )}
      {c.mini && <div style={{display: 'flex', gap: 14, marginTop: 10}}>{c.mini.map((m, i) => <Icon key={i} init={m} d={52} color={color} />)}</div>}
      {c.approve && (
        <div style={{position: 'absolute', right: 26, top: 36, width: 250, height: 78, borderRadius: 40, background: clicked ? GREEN : BLUE, color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: clicked ? 28 : 34, transform: `scale(${clicked && t - c.approve.click < 0.15 ? 0.92 : 1})`}}>
          {clicked ? 'Approved. Go.' : 'Approve'}
          <div style={{position: 'absolute', left: lerp(230, 150, ease(cur)), top: lerp(120, 40, ease(cur)), width: 0, height: 0, borderLeft: '16px solid transparent', borderRight: '16px solid transparent', borderBottom: `30px solid ${NAVY}`, transform: 'rotate(-25deg)', opacity: cur, filter: 'drop-shadow(0 2px 2px #0006)'}} />
        </div>
      )}
      {c.publish && (
        <div style={{display: 'flex', alignItems: 'center', gap: 18, marginTop: 10}}>
          <div style={{width: 150, height: 70, borderRadius: 16, border: `3px dashed ${NAVY}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 17, textAlign: 'center', lineHeight: '19px', color: NAVY}}>BUFFER<br />LOGO PLACEHOLDER</div>
          {c.publish.labels.map((l, i) => { const live = t >= c.at + 0.5 + i * 0.25; return (
            <div key={i} style={{textAlign: 'center'}}><div style={{opacity: live ? 1 : 0.4, filter: live ? 'none' : 'grayscale(1)'}}><Icon init={l} d={60} color={GREY} /></div>
              <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 15, color: live ? GREEN : GREY, marginTop: 2}}>{live ? 'LIVE' : 'WAIT'}</div></div>
          ); })}
        </div>
      )}
    </div>
  );
};

const ModuleScene: React.FC<{reel: Reel; t: number; sc: Scene}> = ({reel, t, sc}) => {
  const mod: Mod = reel.mods[sc.mod!], color = mod.color;
  const n = mod.chips.length, cw = n === 1 ? 560 : 290, gap = 16;
  const total = n * cw + (n - 1) * gap, x0 = 540 - total / 2;
  const pos = slot(mod.cards);
  const lt = t - sc.start;
  const title = popAt(lt, 0.05, 0.4);
  const streams: React.ReactNode[] = mod.chips.map((c, i) => {
    const cx = x0 + i * (cw + gap) + cw / 2, v = popAt(t, c.at).op;
    return <Stream key={i} pts={[[cx, 568], [cx, 610], [540, 610], [540, 650]]} color={color} t={t} n={3} vis={v} />;
  });
  mod.cards.forEach((c, i) => streams.push(<Stream key={'c' + i} pts={[[540, 840], [540, 880], [pos[i].x + pos[i].w / 2, 880]]} color={ORANGE} t={t} n={2} vis={popAt(t, c.at).op * 0.9} />));
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
        {streams}
        <Stream pts={[[14, 100], [14, 1850]]} color={BLUE} t={t} n={9} speed={120} />
        <Stream pts={[[1066, 100], [1066, 1850]]} color={ORANGE} t={t} n={9} speed={120} />
      </svg>
      <div style={{position: 'absolute', top: 70, width: 1080, display: 'flex', justifyContent: 'center', gap: 16, alignItems: 'center', transform: `scale(${title.sc})`, opacity: title.op}}>
        <div style={{background: NAVY, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 30, padding: '10px 30px', borderRadius: 40, letterSpacing: 3}}>MODULE {sc.mod! + 1} / 4</div>
        <div style={{border: `2px dashed ${NAVY}`, color: NAVY, fontFamily: MONO, fontWeight: 700, fontSize: 20, padding: '6px 14px', borderRadius: 12}}>SAMPLE TEXT</div>
      </div>
      <div style={{position: 'absolute', top: 160, width: 1080, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: mod.name.length > 14 ? 118 : 150, lineHeight: 1.02, color: NAVY, opacity: title.op, transform: `translateY(${(1 - title.sc) * 30}px)`}}>
        {mod.title[0]}<span style={{color: BLUE, background: `linear-gradient(transparent 62%, ${BLUE}33 62%)`, padding: '0 8px'}}>{mod.title[1]}</span>{mod.title[2]}
      </div>
      {mod.chips.map((c, i) => { const p = popAt(t, c.at); return (
        <div key={i} style={{position: 'absolute', left: x0 + i * (cw + gap), top: 480, width: cw, height: 88, borderRadius: 26, background: '#fff', border: `3px dashed ${color}`, transform: `scale(${p.sc})`, opacity: p.op, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: POP, fontWeight: 800, fontSize: n === 1 ? 32 : 27, color: NAVY, textAlign: 'center', padding: '0 12px', boxSizing: 'border-box', lineHeight: '30px'}}>{c.label}</div>
      ); })}
      <div style={{position: 'absolute', left: 540 - 105, top: 735 - 105 + 5}}><ClaudeLogo d={170} t={t} /></div>
      {reel.id === 'A' && mod.name === 'Setup' && <Boss h={230} at={11.6} t={t} x={770} y={595} />}
      {reel.id === 'B' && mod.name === 'Approve and publish' && <Boss h={270} at={52.3} t={t} x={760} y={560} />}
      {mod.cards.map((c, i) => <CardView key={i} c={c} t={t} color={color} pos={pos[i]} />)}
      <Footer y={1855} />
    </AbsoluteFill>
  );
};

/* ---------- CTA ---------- */
const CtaScene: React.FC<{reel: Reel; t: number; sc: Scene}> = ({reel, t, sc}) => {
  const lt = t - sc.start;
  const a = popAt(lt, 0.1, 0.5), b = popAt(lt, 0.4, 0.5), c = popAt(lt, 0.8, 0.5);
  const typed = reel.keyword.slice(0, Math.max(0, Math.floor((lt - 1.0) / 0.25)));
  const kb = reel.keyword.length > 1 ? 280 : 300;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 360, width: 1080, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 230, color: NAVY, transform: `scale(${a.sc})`, opacity: a.op}}>{reel.ctaLines[0]}</div>
      <div style={{position: 'absolute', top: 680, width: 1080, display: 'flex', justifyContent: 'center', transform: `scale(${b.sc})`, opacity: b.op}}>
        <div style={{background: BLUE, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 210, minWidth: 420, height: 290, padding: '0 70px', borderRadius: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 0 #1a74c4, 0 30px 50px #2e9bff55', lineHeight: 1}}>{reel.keyword}</div>
      </div>
      <div style={{position: 'absolute', top: 1060, width: 1080, textAlign: 'center', fontFamily: POP, fontWeight: 800, fontSize: 58, color: NAVY, opacity: c.op}}>{reel.ctaLines[1]}</div>
      <div style={{position: 'absolute', top: 1220, left: 140, width: 800, height: 110, borderRadius: 60, background: '#fff', border: `4px solid ${BLUE}`, display: 'flex', alignItems: 'center', padding: '0 40px', boxSizing: 'border-box', fontFamily: POP, fontWeight: 700, fontSize: 46, color: NAVY, opacity: c.op}}>
        {typed || <span style={{color: GREY}}>Write a comment...</span>}
        <span style={{width: 4, height: 54, background: BLUE, marginLeft: 6, opacity: Math.floor(t * 2.5) % 2}} />
      </div>
      {(() => { const ph = popAt(lt, Math.max(0.5, sc.end - sc.start - 2.4), 0.5); return ph.op > 0 && (
        <div style={{position: 'absolute', top: 1400, width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${ph.sc})`, opacity: ph.op}}>
          <Img src={staticFile('logos/maruf_photo_round.png')} style={{width: 300, height: 300, borderRadius: 300, border: `8px solid ${BLUE}`, boxShadow: '0 12px 30px #0b183033', objectFit: 'cover'}} />
          <div style={{fontFamily: POP, fontWeight: 800, fontSize: 40, color: NAVY, marginTop: 14}}>Maruf</div>
        </div>); })()}
      <Footer y={1855} />
    </AbsoluteFill>
  );
};

/* ---------- captions ---------- */
const chunkWords = (words: Reel['words']) => {
  const ch: Reel['words'][] = []; let cur: Reel['words'] = [];
  for (const w of words) {
    cur.push(w);
    const endS = /[.?!]$/.test(w.w);
    if (cur.length >= 7 || (endS && cur.length >= 3)) { ch.push(cur); cur = []; }
  }
  if (cur.length) ch.push(cur);
  return ch;
};
const Captions: React.FC<{reel: Reel; t: number; y: number; chunks: Reel['words'][]}> = ({t, y, chunks}) => {
  let idx = -1;
  chunks.forEach((c, i) => { if (t >= c[0].s) idx = i; });
  if (idx < 0) return null;
  const c = chunks[idx], nextStart = chunks[idx + 1]?.[0].s ?? 1e9;
  if (t > c[c.length - 1].e + 0.45 && nextStart - c[c.length - 1].e > 0.9) return null;
  return (
    <div style={{position: 'absolute', left: 60, width: 960, top: y, textAlign: 'center', fontFamily: POP, fontWeight: 800, fontSize: 56, lineHeight: '70px'}}>
      {c.map((w, i) => {
        const nx = c[i + 1]?.s ?? 1e9;
        const active = t >= w.s && t < nx && t <= w.e + 0.6;
        const spoken = t >= w.s && !active;
        return <span key={i} style={{color: active ? BLUE : spoken ? NAVY : GREY, borderBottom: active ? `6px solid ${BLUE}` : '6px solid transparent', marginRight: 14, display: 'inline-block'}}>{w.w}</span>;
      })}
    </div>
  );
};

/* ---------- root ---------- */
export const ReelComp: React.FC<{reel: Reel}> = ({reel}) => {
  useFonts();
  const frame = useCurrentFrame();
  const t = frame / reel.fps;
  const chunks = React.useMemo(() => chunkWords(reel.words), [reel]);
  return (
    <AbsoluteFill style={{background: '#EAF5FF'}}>
      <Bg />
      {reel.scenes.map((sc, i) => {
        const last = i === reel.scenes.length - 1;
        if (t < sc.start || (!last && t >= sc.end + 0.28)) return null;
        const p = i === 0 ? 1 : ease(clamp01((t - sc.start) / 0.28));
        const out = !last && t >= sc.end ? 1 - clamp01((t - sc.end) / 0.28) : 1;
        return (
          <AbsoluteFill key={i} style={{opacity: p * (i === 0 ? 1 : 1) * (t >= sc.end ? out : 1), transform: `translateY(${(1 - p) * 60}px)`}}>
            {sc.kind === 'map' && <MapScene reel={reel} t={t} sc={sc} />}
            {sc.kind === 'module' && <ModuleScene reel={reel} t={t} sc={sc} />}
            {sc.kind === 'cta' && <CtaScene reel={reel} t={t} sc={sc} />}
          </AbsoluteFill>
        );
      })}
      {(() => { const cur = reel.scenes.find((s) => t >= s.start && t < s.end) ?? reel.scenes[reel.scenes.length - 1]; return cur.kind === 'cta' ? null : <Captions reel={reel} t={t} y={cur.kind === 'map' ? 1745 : 1500} chunks={chunks} />; })()}
    </AbsoluteFill>
  );
};
