import React from 'react';
import {AbsoluteFill, Audio, continueRender, delayRender, Easing, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import WORDS from './words.json';
import EV from './events.json';

const POP = 'PopLocal';
const SERIF = 'SerifLocal';
const MONO = 'MonoLocal';
const fontHandle = delayRender('fonts');
Promise.all(
  [
    [POP, 'fonts/pop600.woff2', '600'],
    [POP, 'fonts/pop700.woff2', '700'],
    [POP, 'fonts/pop800.woff2', '800'],
    [SERIF, 'fonts/serif.woff2', '400', 'italic'],
    [MONO, 'fonts/mono.woff2', '500'],
  ].map(async ([fam, file, weight, style]) => {
    const ff = new FontFace(fam, `url(${staticFile(file)}) format('woff2')`, {weight, style: style ?? 'normal'});
    await ff.load();
    document.fonts.add(ff);
  }),
).then(() => continueRender(fontHandle));

const FPS = 30;
export const DURATION = Math.round(EV.END * FPS);
const sec = (s: number) => Math.round(s * FPS);

const C = {
  ink: '#0E1B33', grey: '#9AA6B8', line: '#C9D3E1', blue: '#2563EB', sky: '#E8F0FF', teal: '#0EA5A4', violet: '#7C3AED', orange: '#F97316',
  green: '#16A34A', pink: '#EC4899', dark: '#0F172A', soft: '#F6F8FB', claude: '#D97757',
};
const MODS = [
  {n: 1, title: 'Research', color: C.blue, rows: [['Competitor finder', ['ig', 'tt']], ['Account tracker', ['ig', 'fb']], ['Comment miner', ['ig']], ['Trend watcher', ['tt', 'yt']], ['Hashtag scout', ['ig']]]},
  {n: 2, title: 'Find viral reels', color: C.teal, rows: [['Reel collector', ['ig', 'tt']], ['View ranker', ['claude']], ['Top viral filter', ['claude']], ['Hook clipper', ['yt']], ['Swipe library', ['gm']]]},
  {n: 3, title: 'Why it went viral', color: C.violet, rows: [['Hook analyzer', ['claude']], ['Structure mapper', ['claude']], ['Emotion check', ['claude']], ['CTA spotter', ['ig']], ['Pattern notes', ['gm']]]},
  {n: 4, title: 'Recreate + post', color: C.orange, rows: [['Script writer', ['claude']], ['Voice + edit', ['claude']], ['Caption maker', ['ig', 'fb']], ['Your approval', ['lock']], ['Scheduler', ['ig', 'tt']]]},
] as const;

const LOGO: Record<string, string> = {
  ig: 'logos/fp_instagram.png', fb: 'logos/fp_facebook.png', yt: 'logos/fp_youtube.png', wa: 'logos/fp_whatsapp.png', ms: 'logos/fp_messenger.png',
  li: 'logos/fp_linkedin.png', tt: 'logos/social_tt.png', gm: 'logos/gmail.png', tg: 'logos/telegram.png', claude: 'logos/claude_t.png',
};
const LCOL: Record<string, string> = {ig: '#D63AAF', fb: '#1E5BD8', yt: '#EF2B2B', wa: '#22C55E', ms: '#3B82F6', li: '#0A66C2', tt: '#111111', gm: '#EA4335', tg: '#229ED9'};

const ease = Easing.bezier(0.45, 0, 0.2, 1);
const prog = (f: number, start: number, dur: number) => interpolate(f, [start, start + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
const pop = (f: number, start: number) => {
  const p = interpolate(f, [start, start + 5, start + 9], [0, 1.12, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return {transform: `scale(${p})`, opacity: Math.min(1, p * 2)};
};

// ---------- small parts ----------
const Logo: React.FC<{k: string; size: number; ring?: boolean}> = ({k, size, ring}) => {
  if (k === 'lock')
    return (
      <svg width={size} height={size} viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="3" fill={C.ink} /><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke={C.ink} strokeWidth="2.4" fill="none" /></svg>
    );
  return (
    <div style={{width: size, height: size, borderRadius: size, background: '#fff', boxShadow: ring ? `0 0 0 3px ${LCOL[k] ?? C.claude}33, 0 4px 10px #0E1B3320` : undefined, display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
      <Img src={staticFile(LOGO[k])} style={{width: k === 'gm' || k === 'tg' || k === 'claude' ? size * 0.7 : size, height: k === 'gm' || k === 'tg' || k === 'claude' ? size * 0.7 : size, objectFit: 'contain'}} />
    </div>
  );
};

// Live Claude logo: rotating star, bob, pulse, dashed orbit ring, glow
const LiveClaude: React.FC<{size: number; f: number}> = ({size, f}) => {
  const bob = Math.sin(f / 9) * 6;
  const pulse = 1 + Math.sin(f / 6) * 0.04;
  return (
    <div style={{position: 'relative', width: size, height: size, transform: `translateY(${bob}px)`}}>
      <div style={{position: 'absolute', inset: -size * 0.28, borderRadius: '50%', background: `radial-gradient(circle, ${C.claude}55 0%, ${C.claude}00 65%)`, transform: `scale(${pulse * 1.05})`}} />
      <svg style={{position: 'absolute', inset: -size * 0.18, transform: `rotate(${f * 1.2}deg)`}} width={size * 1.36} height={size * 1.36} viewBox="0 0 100 100">
        <circle cx="50" cy="50" r="47" fill="none" stroke={C.claude} strokeWidth="1.6" strokeDasharray="5 6" />
        <circle cx="50" cy="3" r="3.2" fill={C.claude} />
      </svg>
      <div style={{position: 'absolute', inset: 0, borderRadius: '50%', background: '#FFF4EE', border: `3px solid ${C.claude}55`, transform: `scale(${pulse})`}} />
      <Img src={staticFile(LOGO.claude)} style={{position: 'absolute', left: size * 0.14, top: size * 0.14, width: size * 0.72, height: size * 0.72, transform: `rotate(${f * 2.2}deg)`}} />
    </div>
  );
};

// Cartoon clinic owner (flat American woman, white coat)
const Woman: React.FC<{size: number; f: number; smile?: boolean}> = ({size, f, smile = true}) => {
  const blink = f % 90 < 4 ? 0.15 : 1;
  const wave = Math.sin(f / 7) * 6;
  return (
    <svg width={size} height={size * 1.35} viewBox="0 0 200 270">
      <ellipse cx="100" cy="262" rx="62" ry="7" fill="#0E1B3314" />
      {/* hair back */}
      <path d="M48 92 C40 30 160 30 152 92 L158 150 C140 160 60 160 42 150 Z" fill="#8B4A2B" />
      {/* body coat */}
      <path d="M38 262 C38 200 60 176 100 176 C140 176 162 200 162 262 Z" fill="#FFFFFF" stroke="#D5DEEA" strokeWidth="3" />
      <path d="M86 178 L100 214 L114 178 Z" fill="#5EC8C3" />
      <path d="M100 214 L100 262" stroke="#D5DEEA" strokeWidth="3" />
      <rect x="122" y="214" width="22" height="16" rx="3" fill="#E8F0FF" stroke="#BFD0EA" />
      {/* arm waving */}
      <g transform={`rotate(${wave} 156 200)`}>
        <path d="M150 196 C170 180 178 160 176 140" stroke="#FFFFFF" strokeWidth="20" strokeLinecap="round" fill="none" />
        <circle cx="176" cy="134" r="11" fill="#F4C7A6" />
      </g>
      {/* neck + head */}
      <rect x="88" y="150" width="24" height="30" rx="10" fill="#EBB894" />
      <ellipse cx="100" cy="104" rx="46" ry="52" fill="#F4C7A6" />
      {/* hair front */}
      <path d="M54 96 C56 50 92 44 112 52 C130 58 148 70 148 98 C130 80 106 72 84 76 C70 80 60 88 54 96 Z" fill="#9C5631" />
      {/* face */}
      <ellipse cx="82" cy="108" rx="5" ry={6 * blink} fill="#1F2937" />
      <ellipse cx="118" cy="108" rx="5" ry={6 * blink} fill="#1F2937" />
      <ellipse cx="72" cy="124" rx="8" ry="5" fill="#F59E9E" opacity="0.55" />
      <ellipse cx="128" cy="124" rx="8" ry="5" fill="#F59E9E" opacity="0.55" />
      {smile ? <path d="M86 132 Q100 146 114 132" stroke="#B4533A" strokeWidth="4" fill="none" strokeLinecap="round" /> : <path d="M88 138 Q100 130 112 138" stroke="#B4533A" strokeWidth="4" fill="none" strokeLinecap="round" />}
    </svg>
  );
};

// Serum bottle prop
const Serum: React.FC<{size: number}> = ({size}) => (
  <svg width={size} height={size * 1.6} viewBox="0 0 100 160">
    <rect x="38" y="6" width="24" height="26" rx="6" fill="#0E1B33" />
    <rect x="30" y="30" width="40" height="12" rx="4" fill="#F9A8D4" />
    <rect x="18" y="40" width="64" height="110" rx="18" fill="#FCE7F3" stroke="#F472B6" strokeWidth="4" />
    <rect x="28" y="78" width="44" height="40" rx="8" fill="#fff" />
    <text x="50" y="104" fontSize="16" fontWeight="800" textAnchor="middle" fill="#DB2777" fontFamily="sans-serif">C+</text>
    <circle cx="30" cy="58" r="5" fill="#fff" opacity="0.8" />
  </svg>
);

const Check: React.FC<{size?: number}> = ({size = 30}) => (
  <div style={{width: size, height: size, borderRadius: size, background: C.green, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: size * 0.62, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>✓</div>
);

// ---------- data streams ----------
type Pt = [number, number];
const pathLen = (p: Pt[]) => p.slice(1).reduce((a, q, i) => a + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0);
const pointAt = (p: Pt[], d: number): Pt => {
  for (let i = 1; i < p.length; i++) {
    const seg = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]);
    if (d <= seg) {
      const t = seg === 0 ? 0 : d / seg;
      return [p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t];
    }
    d -= seg;
  }
  return p[p.length - 1];
};
const Stream: React.FC<{p: Pt[]; color: string; f: number; speed?: number; gap?: number; dash?: boolean; width?: number; seed?: number; on?: number}> = ({p, color, f, speed = 190, gap = 170, dash, width = 3, seed = 0, on = 1}) => {
  const L = pathLen(p);
  const n = Math.max(1, Math.round(L / gap));
  const base = (f / FPS) * speed + seed * 37;
  const dots: React.ReactNode[] = [];
  for (let k = 0; k < n; k++) {
    for (let tr = 0; tr < 4; tr++) {
      const d = (((base + (k * L) / n - tr * 9) % L) + L) % L;
      const [x, y] = pointAt(p, d);
      dots.push(<circle key={`${k}-${tr}`} cx={x} cy={y} r={(6 - tr * 1.2) * on} fill={color} opacity={(1 - tr * 0.24) * on} />);
    }
  }
  return (
    <g>
      <polyline points={p.map((q) => q.join(',')).join(' ')} fill="none" stroke={dash ? color : C.line} strokeWidth={width} strokeDasharray={dash ? '2 10' : undefined} strokeLinecap="round" opacity={dash ? 0.6 : 1} />
      {dots}
    </g>
  );
};

const Char: React.FC<{src: string; h: number; f: number; at?: number; bob?: number; style?: React.CSSProperties}> = ({src, h, f, at = -20, bob = 0, style}) => {
  const p = interpolate(f, [at, at + 6, at + 10], [0, 1.08, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return <Img src={staticFile('chars/' + src + '.png')} style={{position: 'absolute', height: h, transform: `translateY(${Math.sin(f / 10 + bob) * 5}px) scale(${p})`, transformOrigin: 'bottom center', opacity: Math.min(1, p * 2), ...style}} />;
};

// ---------- flow map in the style of Maruf's older Make reel: 3D app tiles + dotted flow lines ----------
const CW = 2400;
const CH = 1700;
type Node = {id: string; x: number; y: number; label: string; kind: 'logo' | 'claude' | 'icon'; k?: string; icon?: string; size?: number; color?: string};
const NODES: Node[] = [
  {id: 'c1', x: 190, y: 560, label: 'Competitor A', kind: 'logo', k: 'ig'},
  {id: 'c2', x: 190, y: 860, label: 'Competitor B', kind: 'logo', k: 'tt'},
  {id: 'c3', x: 190, y: 1160, label: 'Competitor C', kind: 'logo', k: 'fb'},
  {id: 'viral', x: 560, y: 860, label: 'Viral reel finder', kind: 'icon', icon: 'flame', color: C.orange},
  {id: 'claude', x: 930, y: 860, label: 'Why it went viral', kind: 'claude', size: 200},
  {id: 'struct', x: 1290, y: 860, label: 'Same structure', kind: 'icon', icon: 'layers', color: C.violet},
  {id: 'make', x: 1620, y: 860, label: 'Recreate for you', kind: 'icon', icon: 'film', color: C.pink},
  {id: 'ok', x: 1620, y: 1240, label: 'Your approval', kind: 'icon', icon: 'lock', color: C.ink},
  {id: 'p1', x: 1960, y: 420, label: 'Instagram', kind: 'logo', k: 'ig'},
  {id: 'p2', x: 1960, y: 720, label: 'Facebook', kind: 'logo', k: 'fb'},
  {id: 'p3', x: 1960, y: 1020, label: 'TikTok', kind: 'logo', k: 'tt'},
  {id: 'p4', x: 1960, y: 1320, label: 'YouTube', kind: 'logo', k: 'yt'},
  {id: 'book', x: 2250, y: 860, label: 'New clients', kind: 'icon', icon: 'cal', color: C.green},
];
const N = Object.fromEntries(NODES.map((n) => [n.id, n]));
const EDGES: [string, string, string][] = [
  ['c1', 'viral', '#C13584'], ['c2', 'viral', '#111111'], ['c3', 'viral', '#1E5BD8'], ['viral', 'claude', C.orange], ['claude', 'struct', C.claude], ['struct', 'make', C.violet],
  ['make', 'ok', C.ink], ['ok', 'p1', '#C13584'], ['ok', 'p2', '#1E5BD8'], ['ok', 'p3', '#111111'], ['ok', 'p4', '#EF2B2B'],
  ['p1', 'book', C.green], ['p2', 'book', C.green], ['p3', 'book', C.green], ['p4', 'book', C.green],
];
const TILE = 150;
const bez = (a: Pt, b: Pt, n = 40): Pt[] => {
  const dx = (b[0] - a[0]) * 0.5;
  const pts: Pt[] = [];
  const vertical = Math.abs(b[0] - a[0]) < 40;
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    const c1: Pt = vertical ? [a[0], a[1] + (b[1] - a[1]) * 0.5] : [a[0] + dx, a[1]];
    const c2: Pt = vertical ? [b[0], a[1] + (b[1] - a[1]) * 0.5] : [b[0] - dx, b[1]];
    const x = (1 - t) ** 3 * a[0] + 3 * (1 - t) ** 2 * t * c1[0] + 3 * (1 - t) * t ** 2 * c2[0] + t ** 3 * b[0];
    const y = (1 - t) ** 3 * a[1] + 3 * (1 - t) ** 2 * t * c1[1] + 3 * (1 - t) * t ** 2 * c2[1] + t ** 3 * b[1];
    pts.push([x, y]);
  }
  return pts;
};
const edgePts = (a: Node, b: Node): Pt[] => {
  const ra = (a.size ?? TILE) / 2 + 14;
  const rb = (b.size ?? TILE) / 2 + 22;
  if (Math.abs(a.x - b.x) < 40) return bez([a.x, a.y + ra + 40], [b.x, b.y - rb]);
  return bez([a.x + ra, a.y], [b.x - rb, b.y]);
};

const TileIcon: React.FC<{icon: string; color: string; size: number}> = ({icon, color, size}) => {
  const s = size;
  if (icon === 'flame') return <svg width={s} height={s} viewBox="0 0 24 24"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-3 2-4 2-7 2 1 3 3 3 5 1-2 1-5 0-9z" fill={color} /><path d="M12 13c1 1.5 2 2.5 2 4a2 2 0 0 1-4 0c0-1.5 1-2 2-4z" fill="#FDE68A" /></svg>;
  if (icon === 'layers') return <svg width={s} height={s} viewBox="0 0 24 24"><path d="M12 3 2 8l10 5 10-5z" fill={color} /><path d="m2 12 10 5 10-5" stroke={color} strokeWidth="2" fill="none" opacity="0.7" /><path d="m2 16 10 5 10-5" stroke={color} strokeWidth="2" fill="none" opacity="0.45" /></svg>;
  if (icon === 'film') return <svg width={s} height={s} viewBox="0 0 24 24"><rect x="5" y="2" width="14" height="20" rx="3" fill={color} /><path d="M10 8.5v7l6-3.5z" fill="#fff" /></svg>;
  if (icon === 'lock') return <svg width={s} height={s} viewBox="0 0 24 24"><rect x="4" y="10" width="16" height="11" rx="3" fill={color} /><path d="M8 10V7a4 4 0 0 1 8 0v3" stroke={color} strokeWidth="2.4" fill="none" /><circle cx="12" cy="15.5" r="1.8" fill="#fff" /></svg>;
  return <svg width={s} height={s} viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="17" rx="3" fill="#fff" stroke={color} strokeWidth="2" /><rect x="3" y="4" width="18" height="5" rx="2" fill={color} /><path d="m8 14 3 3 5-6" stroke={color} strokeWidth="2.4" fill="none" strokeLinecap="round" /></svg>;
};

const Tile: React.FC<{n: Node; f: number; lit: number; appear: number}> = ({n, f, lit, appear}) => {
  const size = n.size ?? TILE;
  const p = interpolate(f, [appear, appear + 6, appear + 10], [0, 1.1, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const done = lit > 0 ? prog(f, NODES.indexOf(n) * 2, 6) : 0;
  return (
    <div style={{position: 'absolute', left: n.x - size / 2, top: n.y - size / 2, width: size, transform: `scale(${p})`, opacity: Math.min(1, p * 2)}}>
      {n.kind === 'claude' ? (
        <div style={{width: size, height: size, borderRadius: 48, background: '#fff', boxShadow: '0 18px 30px #0E1B3326, 0 3px 0 #E5E9F0', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <LiveClaude size={size * 0.72} f={f} />
        </div>
      ) : (
        <div style={{width: size, height: size, borderRadius: 38, background: '#fff', boxShadow: '0 18px 30px #0E1B3326, 0 3px 0 #E5E9F0', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          {n.kind === 'logo' ? <Logo k={n.k!} size={size * 0.62} /> : <TileIcon icon={n.icon!} color={n.color!} size={size * 0.58} />}
        </div>
      )}
      {done > 0 && <div style={{position: 'absolute', right: -10, top: -10, transform: `scale(${done})`}}><Check size={46} /></div>}
      <div style={{position: 'absolute', left: -80, right: -80, top: size + 14, textAlign: 'center', fontFamily: POP, fontWeight: 600, fontSize: 30, color: C.ink, whiteSpace: 'nowrap'}}>{n.label}</div>
    </div>
  );
};

const FlowEdge: React.FC<{pts: Pt[]; color: string; f: number; on: number}> = ({pts, color, f, on}) => {
  const d = 'M' + pts.map((q) => q.map((v) => v.toFixed(1)).join(' ')).join(' L');
  const L = pathLen(pts);
  const end = pts[pts.length - 1];
  const prev = pts[pts.length - 3];
  const ang = Math.atan2(end[1] - prev[1], end[0] - prev[0]) * (180 / Math.PI);
  const pulse: Pt = pointAt(pts, ((f / FPS) * 260) % L);
  return (
    <g opacity={on}>
      <path d={d} fill="none" stroke="#9AA3AF" strokeWidth={8} strokeLinecap="round" strokeDasharray="0 20" strokeDashoffset={-f * 2.2} />
      <circle cx={pts[0][0]} cy={pts[0][1]} r={11} fill={color} opacity={0.85} />
      <g transform={`translate(${end[0]} ${end[1]}) rotate(${ang})`}><path d="M-6 -12 L12 0 L-6 12 Z" fill="#7B8494" /></g>
      <circle cx={pulse[0]} cy={pulse[1]} r={10} fill={color} />
      <circle cx={pulse[0]} cy={pulse[1]} r={18} fill={color} opacity={0.18} />
    </g>
  );
};

const FlowMap: React.FC<{f: number; lit: number; build: boolean}> = ({f, lit, build}) => (
  <div style={{position: 'absolute', left: 0, top: 0, width: CW, height: CH, background: '#fff'}}>
    <svg width={CW} height={CH} style={{position: 'absolute', inset: 0}}>
      <defs><pattern id="gf" width="40" height="40" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="2" fill="#E8ECF2" /></pattern></defs>
      <rect width={CW} height={CH} fill="url(#gf)" />
      {EDGES.map(([a, b, col], i) => (
        <FlowEdge key={i} pts={edgePts(N[a], N[b])} color={col} f={f} on={build ? 1 : 1} />
      ))}
    </svg>
    {NODES.map((n) => <Tile key={n.id} n={n} f={f} lit={lit} appear={-20} />)}
    {/* Maruf's characters (element only, white background) */}
    <Char src="man_surprised" h={400} f={f} style={{left: 300, top: 1000}} />
    <Char src="robot_wave" h={250} f={f} bob={1} style={{left: 830, top: 1050}} />
    <Char src="man_blazer" h={380} f={f} bob={2} style={{left: 1385, top: 1090}} />
    <Char src="coins" h={210} f={f} bob={3} style={{left: 2150, top: 520}} />
    <Char src="owner_woman" h={430} f={f} bob={4} style={{left: 2185, top: 1010}} />
  </div>
);

// camera: focus point in canvas coords + scale; viewport is 1080 x 1700
type Key = {t: number; x: number; s: number; y?: number};
const OV = 1080 / CW;
const CAM: Key[] = [
  {t: 0, x: 420, s: 1.25},
  {t: 1.2, x: 470, s: 1.25},
  {t: 2.4, x: 930, s: 1.25},
  {t: 3.9, x: 1000, s: 1.25},
  {t: 5.0, x: 1450, s: 1.25},
  {t: 6.2, x: 1700, s: 1.25},
  {t: 7.3, x: 1980, s: 1.25},
  {t: 7.9, x: 1980, s: 1.25},
  {t: 8.6, x: CW / 2, s: OV},
];
const camAt = (t: number) => {
  let i = 0;
  while (i < CAM.length - 1 && CAM[i + 1].t <= t) i++;
  if (i >= CAM.length - 1) return CAM[CAM.length - 1];
  const a = CAM[i], b = CAM[i + 1];
  const k = ease(Math.min(1, Math.max(0, (t - a.t) / (b.t - a.t))));
  return {t, x: a.x + (b.x - a.x) * k, s: a.s + (b.s - a.s) * k};
};

const TITLES: [number, number, string, string][] = [
  [0, 3.85, 'Stop making clinic content', 'by hand'],
  [3.85, 9.2, 'Grow your clinic', 'on autopilot'],
];

const MapScene: React.FC<{tour: boolean; lit?: boolean}> = ({tour, lit}) => {
  const f = useCurrentFrame();
  const t = f / FPS;
  const c = tour ? camAt(t) : {x: interpolate(t, [0, 3], [760, 1640], {extrapolateRight: 'clamp'}), s: 0.66};
  const punch = tour ? interpolate(f, [0, 5], [1.15, 1], {extrapolateRight: 'clamp', easing: ease}) : 1;
  const s = c.s * punch;
  const tx = Math.min(0, Math.max(1080 - CW * s, 540 - c.x * s));
  const ty = 960 - (CH / 2) * s;
  const title = TITLES.find(([a, b]) => t >= a && t < b);
  const tf = title ? f - sec(title[0]) : 0;
  return (
    <AbsoluteFill style={{background: '#fff'}}>
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1700, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 0, top: 0, transformOrigin: '0 0', transform: `translate(${tx}px, ${ty}px) scale(${s})`}}>
          <FlowMap f={f} lit={lit ? 1 : 0} build={tour} />
        </div>
        {tour && title && (
          <div key={title[2]} style={{position: 'absolute', left: 0, right: 0, top: 120, textAlign: 'center', ...pop(f, sec(title[0]) + (title[0] === 0 ? -9 : 0))}}>
            <div style={{display: 'inline-block', background: '#ffffffee', borderRadius: 30, padding: '18px 34px', boxShadow: '0 14px 40px #0E1B3318'}}>
              <div style={{fontFamily: POP, fontWeight: 800, fontSize: 66, color: C.ink, lineHeight: 1.05, letterSpacing: -1}}>{title[2]}</div>
              <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 90, color: C.blue, lineHeight: 1.0}}>{title[3]}</div>
            </div>
          </div>
        )}
        {lit && (
          <>
            <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...pop(f, 2)}}>
              <div style={{fontFamily: POP, fontWeight: 800, fontSize: 64, color: C.ink, lineHeight: 1.05}}>Skin care clinic</div>
              <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 92, color: C.blue, lineHeight: 1.0}}>social media engine</div>
            </div>
            <Char src="coins" h={200} f={f} at={14} style={{left: 50, top: 1130}} />
            <div style={{position: 'absolute', left: 0, right: 0, top: 1380, display: 'flex', justifyContent: 'center'}}>
              <div style={{...pop(f, 10), background: '#fff', border: `3px solid ${C.green}`, borderRadius: 26, padding: '16px 30px', boxShadow: '0 20px 50px #0E1B3333', display: 'flex', alignItems: 'center', gap: 16}}>
                <Check size={44} />
                <div style={{fontFamily: POP, fontWeight: 800, fontSize: 36, color: C.ink}}>Same automation. <span style={{color: C.green}}>My own pages.</span></div>
              </div>
            </div>
          </>
        )}
      </div>
    </AbsoluteFill>
  );
};

// ---------- module scenes ----------
const ModHeader: React.FC<{n: number; color: string; a: string; b: string; f: number}> = ({n, color, a, b, f}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center', opacity: prog(f, 0, 6), transform: `translateY(${(1 - prog(f, 0, 8)) * 40}px)`}}>
    <div style={{display: 'inline-block', background: color, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 30, letterSpacing: 2, padding: '10px 28px', borderRadius: 40}}>MODULE {n} / 4</div>
    <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 104, color: C.ink, marginTop: 18, lineHeight: 1.02}}>
      {a} <span style={{background: `${color}22`, color, padding: '0 14px', borderRadius: 14}}>{b}</span>
    </div>
    <div style={{display: 'inline-block', marginTop: 14, fontFamily: POP, fontWeight: 700, fontSize: 20, letterSpacing: 2, color: C.grey, border: `2px dashed ${C.line}`, borderRadius: 10, padding: '4px 12px'}}>SAMPLE TEXT</div>
  </div>
);

const ModuleFrame: React.FC<{n: number; color: string; a: string; b: string; inputs: [string, string][]; children: React.ReactNode}> = ({n, color, a, b, inputs, children}) => {
  const f = useCurrentFrame();
  const claudeC: Pt = [540, 720];
  const inPts = inputs.map((_, i) => 540 + (i - (inputs.length - 1) / 2) * 330);
  return (
    <AbsoluteFill style={{background: '#fff'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs><pattern id="g2" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#F1F4F8" strokeWidth="1.2" /></pattern></defs>
        <rect width="1080" height="1920" fill="url(#g2)" />
        {inPts.map((x, i) => <Stream key={i} p={[[x, 560], [x, 610], [claudeC[0], 610], [claudeC[0], 650]]} color={color} f={f} gap={90} seed={i} on={prog(f, 3 + i * 2, 6)} />)}
        <Stream p={[[540, 800], [540, 900]]} color={C.claude} f={f} gap={60} on={prog(f, 8, 6)} />
      </svg>
      <ModHeader n={n} color={color} a={a} b={b} f={f} />
      {inputs.map(([k, t], i) => (
        <div key={t} style={{position: 'absolute', left: inPts[i] - 150, top: 488, width: 300, display: 'flex', justifyContent: 'center', ...pop(f, 2 + i * 2)}}>
          <div style={{background: '#fff', border: `2.5px solid ${color}`, borderRadius: 40, padding: '10px 18px', display: 'flex', alignItems: 'center', gap: 10, boxShadow: '0 8px 20px #0E1B3315'}}>
            <Logo k={k} size={42} />
            <span style={{fontFamily: POP, fontWeight: 700, fontSize: 25, color: C.ink, whiteSpace: 'nowrap'}}>{t}</span>
          </div>
        </div>
      ))}
      <div style={{position: 'absolute', left: claudeC[0] - 75, top: claudeC[1] - 75}}><LiveClaude size={150} f={f} /></div>
      {children}
    </AbsoluteFill>
  );
};

const at = (abs: number, sceneStart: number) => sec(abs - sceneStart);

const M1: React.FC = () => {
  const f = useCurrentFrame();
  const S = EV.MAP_END;
  const accs: [string, string, string][] = [['@glowskin.clinic', 'ig', 'Tracked'], ['@derma.studio', 'tt', 'Tracked'], ['@clearface.co', 'fb', 'Tracked']];
  return (
    <ModuleFrame n={1} color={C.blue} a="Research" b="competitors" inputs={[['ig', 'Your clinic'], ['tt', 'Skin care'], ['fb', 'Your city']]}>
      <Char src="man_headphones" h={290} f={f} at={4} style={{left: 820, top: 610}} />
      <Char src="robot_small" h={200} f={f} at={6} bob={2} style={{left: 120, top: 660}} />
      <div style={{position: 'absolute', left: 120, top: 920, width: 840}}>
        {accs.map(([h, k, tag], i) => (
          <div key={h} style={{...pop(f, at(EV.pops[i + 1], S)), display: 'flex', alignItems: 'center', gap: 18, background: '#fff', border: `2.5px solid ${C.line}`, borderRadius: 22, padding: '14px 22px', marginBottom: 16, boxShadow: '0 10px 24px #0E1B3314'}}>
            <Logo k={k} size={58} />
            <div style={{flex: 1, fontFamily: POP, fontWeight: 700, fontSize: 34, color: C.ink}}>{h}</div>
            <div style={{fontFamily: POP, fontWeight: 700, fontSize: 24, color: C.green, display: 'flex', alignItems: 'center', gap: 8}}><Check size={30} />{tag}</div>
          </div>
        ))}
      </div>
    </ModuleFrame>
  );
};

const Thumb: React.FC<{g: string; top?: boolean; label: string; img: string}> = ({g, top, label, img}) => (
  <div style={{position: 'relative', width: 230, height: 380, borderRadius: 24, background: g, boxShadow: top ? `0 0 0 6px ${C.orange}, 0 18px 40px #0E1B3333` : '0 12px 30px #0E1B3322', overflow: 'hidden'}}>
    <Img src={staticFile('chars/' + img + '.png')} style={{position: 'absolute', left: 0, top: 20, width: 230, height: 230, objectFit: 'contain'}} />
    <div style={{position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: POP, fontWeight: 800, fontSize: 26, color: '#fff', textShadow: '0 2px 8px #0008'}}>{label}</div>
    <div style={{position: 'absolute', left: 85, top: 290, width: 60, height: 60, borderRadius: 60, background: '#ffffffcc', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <svg width="26" height="26" viewBox="0 0 10 10"><path d="M2 1 L9 5 L2 9 Z" fill={C.ink} /></svg>
    </div>
    {top && <div style={{position: 'absolute', left: 12, top: 12, background: C.orange, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 20, padding: '6px 12px', borderRadius: 20}}>🔥 TOP VIRAL</div>}
  </div>
);

const M2: React.FC = () => {
  const f = useCurrentFrame();
  const S = EV.M1_END;
  const th: [string, string, boolean, string][] = [['linear-gradient(160deg,#F9A8D4,#DB2777)', 'Glass skin?', false, 'woman_curly_phone'], ['linear-gradient(160deg,#FDBA74,#EA580C)', '3 acne myths', true, 'man_glasses_phone'], ['linear-gradient(160deg,#93C5FD,#2563EB)', 'Before / after', false, 'man_green_phone']];
  return (
    <ModuleFrame n={2} color={C.teal} a="Find" b="viral reels" inputs={[['ig', 'Reels'], ['tt', 'TikToks'], ['yt', 'Shorts']]}>
      <Char src="robot_wave" h={230} f={f} at={4} style={{left: 790, top: 640}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 930, display: 'flex', justifyContent: 'center', gap: 26}}>
        {th.map(([g, l, top, img], i) => (
          <div key={l} style={{...pop(f, at(EV.pops[4 + i], S)), transform: `${pop(f, at(EV.pops[4 + i], S)).transform} translateY(${top ? -20 : 0}px)`}}>
            <Thumb g={g} label={l} img={img} top={top && f >= at(EV.pops[7], S)} />
          </div>
        ))}
      </div>
    </ModuleFrame>
  );
};

const M3: React.FC = () => {
  const f = useCurrentFrame();
  const S = EV.M2_END;
  const rows: [string, string][] = [['Hook', 'first 3 seconds'], ['Structure', 'problem → result'], ['Format', 'before / after'], ['CTA', 'comment a keyword']];
  return (
    <ModuleFrame n={3} color={C.violet} a="Why it went" b="viral" inputs={[['ig', 'Top reel'], ['claude', 'Transcript'], ['gm', 'Comments']]}>
      <Char src="man_surprised" h={280} f={f} at={4} style={{left: 830, top: 620}} />
      <Char src="robot_small" h={200} f={f} at={6} bob={2} style={{left: 120, top: 660}} />
      <div style={{position: 'absolute', left: 130, top: 925, width: 820, background: '#fff', border: `3px solid ${C.violet}`, borderRadius: 28, padding: '22px 30px', boxSizing: 'border-box', boxShadow: '0 18px 40px #7C3AED22', ...pop(f, 2)}}>
        <div style={{fontFamily: POP, fontWeight: 800, fontSize: 24, letterSpacing: 2, color: C.violet, marginBottom: 8}}>VIRAL BREAKDOWN</div>
        {rows.map(([k, v], i) => {
          const p = prog(f, at(EV.pops[8 + i], S), 7);
          return (
            <div key={k} style={{display: 'flex', alignItems: 'center', gap: 18, padding: '12px 0', borderTop: i ? `2px solid #EEF2F7` : 'none', opacity: 0.25 + p * 0.75}}>
              <div style={{transform: `scale(${p})`}}><Check size={38} /></div>
              <div style={{fontFamily: POP, fontWeight: 800, fontSize: 34, color: C.ink, width: 200}}>{k}</div>
              <div style={{fontFamily: POP, fontWeight: 600, fontSize: 32, color: '#475569'}}>{v}</div>
            </div>
          );
        })}
      </div>
    </ModuleFrame>
  );
};

const M4: React.FC = () => {
  const f = useCurrentFrame();
  const S = EV.M3_END;
  const tStruct = at(EV.pops[12], S);
  const tNew = at(EV.pops[13], S);
  const tPost = at(EV.pops[14], S);
  const tClick = at(EV.pops[15], S);
  const clicked = f >= tClick;
  const cur = interpolate(f, [tPost + 2, tClick], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: ease});
  return (
    <ModuleFrame n={4} color={C.orange} a="Recreate for" b="your clinic" inputs={[['claude', 'Viral structure'], ['gm', 'Brand voice'], ['ig', 'Your offer']]}>
      <Char src="couple_phones" h={250} f={f} at={tPost} style={{left: 760, top: 620}} />
      {/* structure card */}
      <div style={{position: 'absolute', left: 60, top: 930, width: 400, background: '#fff', border: `2.5px solid ${C.line}`, borderRadius: 24, padding: 20, boxSizing: 'border-box', boxShadow: '0 12px 30px #0E1B3318', ...pop(f, tStruct)}}>
        <div style={{fontFamily: POP, fontWeight: 800, fontSize: 21, letterSpacing: 2, color: C.violet, marginBottom: 10}}>SAME STRUCTURE</div>
        {[['Hook', C.pink], ['Problem', C.blue], ['Proof', C.teal], ['CTA', C.orange]].map(([t, c], i) => (
          <div key={t} style={{background: `${c}1A`, borderLeft: `8px solid ${c}`, borderRadius: 12, padding: '10px 16px', marginBottom: 10, fontFamily: POP, fontWeight: 700, fontSize: 28, color: C.ink, opacity: prog(f, tStruct + i * 3, 5)}}>{t}</div>
        ))}
      </div>
      {/* arrow */}
      <svg width="120" height="60" style={{position: 'absolute', left: 470, top: 1090, opacity: prog(f, tNew - 4, 6)}} viewBox="0 0 120 60"><path d="M6 30 H96" stroke={C.orange} strokeWidth="8" strokeLinecap="round" /><path d="M86 12 L112 30 L86 48" fill="none" stroke={C.orange} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" /></svg>
      {/* new reel phone */}
      <div style={{position: 'absolute', left: 610, top: 900, width: 300, height: 500, borderRadius: 40, border: `10px solid ${C.dark}`, background: 'linear-gradient(170deg,#FDF2F8,#FCE7F3 55%,#FBCFE8)', boxShadow: '0 22px 50px #0E1B3333', overflow: 'hidden', ...pop(f, tNew)}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 18, textAlign: 'center', fontFamily: POP, fontWeight: 800, fontSize: 22, color: '#BE185D', letterSpacing: 1}}>YOUR CLINIC</div>
        <Img src={staticFile('chars/owner_woman.png')} style={{position: 'absolute', left: 95, top: 52, height: 270}} />
        <div style={{position: 'absolute', left: 14, right: 14, top: 336, textAlign: 'center', fontFamily: POP, fontWeight: 800, fontSize: 27, color: C.ink, lineHeight: 1.15}}>3 skin myths<br />we fix every day</div>
        <div style={{position: 'absolute', left: 0, right: 0, top: 418, display: 'flex', justifyContent: 'center', gap: 8, opacity: prog(f, tPost, 6)}}>
          {['ig', 'fb', 'tt'].map((k) => <Logo key={k} k={k} size={40} />)}
        </div>
      </div>
      {/* approve button */}
      <div style={{position: 'absolute', left: 150, top: 1410, ...pop(f, tPost)}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 14, background: clicked ? C.green : C.dark, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 32, padding: '16px 34px', borderRadius: 40, transform: `scale(${clicked ? interpolate(f, [tClick, tClick + 3, tClick + 6], [1, 0.92, 1], {extrapolateRight: 'clamp'}) : 1})`}}>
          {clicked ? <>✓ Approved. Posting</> : <><Logo k="lock" size={30} /> Approve reel</>}
        </div>
      </div>
      {/* cursor */}
      <svg width="54" height="54" viewBox="0 0 24 24" style={{position: 'absolute', left: 520 - cur * 120, top: 1560 - cur * 100, opacity: prog(f, tPost + 2, 4) * (f > tClick + 14 ? 0 : 1)}}>
        <path d="M4 2 L4 20 L9 15 L12 22 L15 21 L12 14 L19 14 Z" fill="#fff" stroke={C.ink} strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    </ModuleFrame>
  );
};

// ---------- CTA ----------
const CTA: React.FC = () => {
  const f = useCurrentFrame();
  const S = EV.LIT_END;
  const tComment = at(22.8, S);
  const tBox = at(23.0, S);
  const kw = 'SOCIAL MEDIA';
  const typed = kw.slice(0, Math.max(0, Math.floor((f - at(23.15, S)) / 1.6)));
  const tPhoto = at(23.9, S);
  const tSend = at(24.3, S);
  return (
    <AbsoluteFill style={{background: '#fff'}}>
      <svg width={1080} height={1920} style={{position: 'absolute', inset: 0}}>
        <defs><pattern id="g3" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#F1F4F8" strokeWidth="1.2" /></pattern></defs>
        <rect width="1080" height="1920" fill="url(#g3)" />
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 220, textAlign: 'center', ...pop(f, 2)}}>
        <div style={{fontFamily: POP, fontWeight: 700, fontSize: 40, color: '#475569'}}>Want the</div>
        <div style={{fontFamily: POP, fontWeight: 800, fontSize: 70, color: C.ink, lineHeight: 1.05, marginTop: 6}}>Social Media<br /><span style={{color: C.blue}}>Automation Template?</span></div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 150, color: C.ink, ...pop(f, tComment)}}>Comment</div>
      <Char src="padlock_open" h={190} f={f} at={tComment + 2} style={{left: 830, top: 560}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 790, display: 'flex', justifyContent: 'center', ...pop(f, tBox)}}>
        <div style={{background: C.blue, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: 104, padding: '18px 46px', borderRadius: 34, boxShadow: '0 22px 50px #2563EB55', letterSpacing: 1}}>"{kw}"</div>
      </div>
      <div style={{position: 'absolute', left: 140, top: 1030, width: 800, height: 96, borderRadius: 48, background: '#fff', border: `3px solid ${C.line}`, display: 'flex', alignItems: 'center', padding: '0 34px', boxSizing: 'border-box', boxShadow: '0 12px 30px #0E1B3315', ...pop(f, tBox + 3)}}>
        <span style={{fontFamily: POP, fontWeight: 700, fontSize: 38, color: typed ? C.ink : C.grey}}>{typed || 'Add a comment…'}</span>
        <span style={{width: 4, height: 44, background: C.blue, marginLeft: 6, opacity: f % 16 < 8 ? 1 : 0}} />
        <div style={{marginLeft: 'auto', fontFamily: POP, fontWeight: 800, fontSize: 32, color: typed.length === kw.length ? C.blue : C.grey}}>Post</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1180, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 74, color: C.ink, ...pop(f, tSend)}}>and I'll send it to you</div>
      <div style={{position: 'absolute', left: 390, top: 1340, ...pop(f, tPhoto)}}>
        <Img src={staticFile('logos/maruf_photo_round.png')} style={{width: 300, height: 300, borderRadius: 300, boxShadow: `0 0 0 8px #fff, 0 0 0 12px ${C.blue}, 0 22px 50px #0E1B3333`}} />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1700, textAlign: 'center', fontFamily: POP, fontWeight: 700, fontSize: 30, color: C.ink, opacity: prog(f, tPhoto + 4, 8)}}>Maruf · AI Automation Expert</div>
    </AbsoluteFill>
  );
};

// ---------- captions ----------
type W = {w: string; s: number; e: number};
const ALL = WORDS as W[];
const CHUNKS: W[][] = (() => {
  const out: W[][] = [];
  let cur: W[] = [];
  ALL.forEach((w) => {
    cur.push(w);
    if (cur.length >= 7 || /[.?!]$/.test(w.w) || (/,$/.test(w.w) && cur.length >= 4)) {
      out.push(cur);
      cur = [];
    }
  });
  if (cur.length) out.push(cur);
  return out;
})();

const Captions: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / FPS;
  if (t >= EV.LIT_END) return null;
  const inModule = t >= EV.MAP_END && t < EV.M4_END;
  const y = inModule ? 1560 : 1730;
  const ci = CHUNKS.findIndex((c, i) => t < (CHUNKS[i + 1]?.[0].s ?? 99) && t >= c[0].s - 0.05);
  if (ci < 0) return null;
  const chunk = CHUNKS[ci];
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top: y, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', columnGap: 16, rowGap: 0}}>
      {chunk.map((w, i) => {
        const active = t >= w.s && t < w.e;
        const spoken = t >= w.e;
        return (
          <span key={i} style={{fontFamily: POP, fontWeight: 800, fontSize: 56, lineHeight: 1.22, color: active ? C.blue : spoken ? C.ink : '#B6C0CE', textDecoration: active ? 'underline' : 'none', textDecorationThickness: 6, textUnderlineOffset: 10, transform: `scale(${active ? 1.06 : 1})`, display: 'inline-block'}}>
            {w.w}
          </span>
        );
      })}
    </div>
  );
};

// ---------- scene wrapper with 0.28 s fade + slide ----------
const In: React.FC<{children: React.ReactNode; first?: boolean}> = ({children, first}) => {
  const f = useCurrentFrame();
  if (first) return <AbsoluteFill>{children}</AbsoluteFill>;
  const p = prog(f, 0, 8);
  return <AbsoluteFill style={{opacity: p, transform: `translateX(${(1 - p) * 60}px)`}}>{children}</AbsoluteFill>;
};

export const Reel: React.FC = () => {
  const b = [0, EV.MAP_END, EV.M1_END, EV.M2_END, EV.M3_END, EV.M4_END, EV.LIT_END, EV.END].map(sec);
  const scenes = [<MapScene tour />, <M1 />, <M2 />, <M3 />, <M4 />, <MapScene tour={false} lit />, <CTA />];
  return (
    <AbsoluteFill style={{background: '#fff'}}>
      {scenes.map((el, i) => (
        <Sequence key={i} from={b[i]} durationInFrames={b[i + 1] - b[i] + (i < scenes.length - 1 ? 8 : 0)}>
          <In first={i === 0}>{el}</In>
        </Sequence>
      ))}
      <Captions />
      <Audio src={staticFile('audio/mix.wav')} />
    </AbsoluteFill>
  );
};
