import React from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, Img, staticFile} from 'remotion';
import '@fontsource/poppins/500.css';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/instrument-serif/400.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';

export const INK = '#0B0F1A', BLUE = '#2E9BFF', BLUE_D = '#1677D6', GREY = '#6B7A90', LINE = '#D5E6F7', GREEN = '#22C55E', RED = '#EF4444';
export const POP = "'Poppins', sans-serif", SERIF = "'Instrument Serif', serif", MONO = "'JetBrains Mono', monospace";
export type W = {w: string; s: number; e: number};

export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const ease = Easing.bezier(0.2, 0.8, 0.2, 1);
const back = (p: number) => { const c = 1.70158, q = p - 1; return 1 + (c + 1) * q * q * q + c * q * q; };
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;
/** pop-in value: scale (with overshoot) and opacity */
export const pop = (t: number, at: number, d = 0.36) => {
  const p = clamp01((t - at) / d);
  return {sc: p <= 0 ? 0 : back(p), op: clamp01(p * 4), p};
};
export const grow = (t: number, at: number, d = 0.5) => ease(clamp01((t - at) / d));
export const typed = (text: string, t: number, start: number, cps = 16) =>
  text.slice(0, Math.max(0, Math.min(text.length, Math.floor((t - start) * cps))));

export const useFonts = () => {
  const [h] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    Promise.all([
      document.fonts.load("800 40px 'Poppins'"), document.fonts.load("700 40px 'Poppins'"),
      document.fonts.load("600 40px 'Poppins'"), document.fonts.load("500 40px 'Poppins'"),
      document.fonts.load("italic 400 40px 'Instrument Serif'"), document.fonts.load("400 40px 'Instrument Serif'"),
      document.fonts.load("500 20px 'JetBrains Mono'"), document.fonts.load("700 20px 'JetBrains Mono'"),
    ]).then(() => continueRender(h), () => continueRender(h));
  }, [h]);
};

/* ---------- background + footer ---------- */
export const Bg: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#FFFFFF 0%,#EAF6FF 35%,#BFE3FF 72%,#8CCBFF 100%)'}}>
    <AbsoluteFill style={{backgroundImage: 'radial-gradient(rgba(46,155,255,0.22) 2px, transparent 2.5px)', backgroundSize: '44px 44px', opacity: 0.75}} />
  </AbsoluteFill>
);
export const Footer: React.FC = () => (
  <div style={{position: 'absolute', left: 0, width: 1080, top: 1838, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: BLUE_D}}>
    MARUF . AI AUTOMATION EXPERT
  </div>
);

/* ---------- logos / tiles ---------- */
export type LogoName = 'claude' | 'fp_whatsapp' | 'fp_facebook' | 'fp_instagram' | 'fp_linkedin' | 'fp_youtube' | 'maruf_photo_round';
export const Logo: React.FC<{name: LogoName; size: number; round?: number; style?: React.CSSProperties}> = ({name, size, round, style}) => (
  <Img src={staticFile(`logos/${name}.png`)} style={{width: size, height: size, objectFit: 'contain', borderRadius: round ?? size * 0.22, ...style}} />
);
export const Card: React.FC<{style?: React.CSSProperties; children?: React.ReactNode}> = ({style, children}) => (
  <div style={{position: 'absolute', background: '#fff', borderRadius: 28, boxShadow: '0 14px 40px rgba(30,90,160,0.16), 0 2px 6px rgba(30,90,160,0.08)', ...style}}>{children}</div>
);
/** real-logo tile */
export const LogoTile: React.FC<{name: LogoName; label: string; x: number; y: number; w?: number; h?: number; at: number; t: number; logo?: number}> = ({name, label, x, y, w = 200, h = 200, at, t, logo = 96}) => {
  const p = pop(t, at);
  return (
    <Card style={{left: x, top: y, width: w, height: h, opacity: p.op, transform: `scale(${p.sc})`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12}}>
      <Logo name={name} size={logo} />
      <div style={{fontFamily: POP, fontWeight: 700, fontSize: 28, color: INK}}>{label}</div>
    </Card>
  );
};
/** clearly-labelled placeholder tile: NOT a logo, plain initials in a dashed box */
export const PlaceTile: React.FC<{label: string; mark: string; x: number; y: number; w?: number; h?: number; at: number; t: number; tag?: boolean; dim?: number}> = ({label, mark, x, y, w = 200, h = 200, at, t, tag = true, dim = 1}) => {
  const p = pop(t, at);
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, height: h, opacity: p.op * dim, transform: `scale(${p.sc})`, background: 'rgba(255,255,255,0.85)', border: `4px dashed ${BLUE}`, borderRadius: 28, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
      <div style={{fontFamily: POP, fontWeight: 800, fontSize: Math.min(60, w / 3.2), color: BLUE_D, lineHeight: 1}}>{mark}</div>
      <div style={{fontFamily: POP, fontWeight: 700, fontSize: 26, color: INK}}>{label}</div>
      {tag && <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 16, letterSpacing: 2, color: GREY}}>PLACEHOLDER</div>}
    </div>
  );
};
export const Tag: React.FC<{text: string; x: number; y: number; at: number; t: number; color?: string; size?: number; bg?: string; fg?: string}> = ({text, x, y, at, t, color = BLUE, size = 24, bg, fg}) => {
  const p = pop(t, at);
  return (
    <div style={{position: 'absolute', left: x, top: y, opacity: p.op, transform: `scale(${p.sc})`, transformOrigin: 'left center', background: bg ?? 'transparent', border: bg ? 'none' : `3px solid ${color}`, color: fg ?? color, borderRadius: 999, padding: '6px 20px', fontFamily: MONO, fontWeight: 700, fontSize: size, letterSpacing: 2, whiteSpace: 'nowrap'}}>{text}</div>
  );
};
export const Bubble: React.FC<{text: string; x: number; y: number; w?: number; at: number; t: number; me?: boolean; typeCps?: number; caret?: boolean}> = ({text, x, y, w = 560, at, t, me, typeCps, caret}) => {
  const p = pop(t, at, 0.3);
  const shown = typeCps ? typed(text, t, at, typeCps) : text;
  return (
    <div style={{position: 'absolute', left: x, top: y, width: w, opacity: p.op, transform: `scale(${0.85 + 0.15 * p.sc})`, transformOrigin: me ? 'right center' : 'left center'}}>
      <div style={{background: me ? '#DCF8C6' : '#fff', borderRadius: 26, borderTopRightRadius: me ? 6 : 26, borderTopLeftRadius: me ? 26 : 6, padding: '18px 26px', fontFamily: POP, fontWeight: 600, fontSize: 32, color: INK, boxShadow: '0 8px 24px rgba(30,90,160,0.14)', minHeight: 40}}>
        {shown}{caret && Math.floor(t * 2.2) % 2 === 0 ? <span style={{color: BLUE}}>|</span> : null}
      </div>
    </div>
  );
};

/* ---------- cursor ---------- */
export type CK = {t: number; x: number; y: number};
export const Cursor: React.FC<{path: CK[]; clicks: number[]; t: number; hide?: [number, number][]}> = ({path, clicks, t, hide = []}) => {
  if (!path.length || t < path[0].t - 0.4) return null;
  if (hide.some(([a, b]) => t >= a && t < b)) return null;
  let x = path[0].x, y = path[0].y;
  for (let i = 1; i < path.length; i++) {
    if (t >= path[i - 1].t && t < path[i].t) {
      const p = ease(clamp01((t - path[i - 1].t) / (path[i].t - path[i - 1].t)));
      x = lerp(path[i - 1].x, path[i].x, p); y = lerp(path[i - 1].y, path[i].y, p);
    } else if (t >= path[i].t) { x = path[i].x; y = path[i].y; }
  }
  const op = clamp01((t - (path[0].t - 0.4)) / 0.3);
  const last = clicks.filter((c) => t >= c).pop();
  const cp = last === undefined ? 1 : clamp01((t - last) / 0.4);
  const press = last !== undefined && t - last < 0.14 ? 0.88 : 1;
  return (
    <>
      {last !== undefined && cp < 1 && (
        <div style={{position: 'absolute', left: x - 50, top: y - 50, width: 100, height: 100, borderRadius: 50, border: `5px solid ${BLUE}`, opacity: 1 - cp, transform: `scale(${0.3 + cp})`}} />
      )}
      <svg width={54} height={66} viewBox="0 0 30 44" style={{position: 'absolute', left: x - 3, top: y - 3, opacity: op, transform: `scale(${press})`, transformOrigin: '3px 3px', filter: 'drop-shadow(0 4px 6px rgba(0,0,0,0.3))'}}>
        <path d="M2 2 L2 34 L10 27 L16 41 L22 38.5 L16 25 L27 25 Z" fill="#fff" stroke={INK} strokeWidth={2.4} strokeLinejoin="round" />
      </svg>
    </>
  );
};

/* ---------- window card (UI mock-up) ---------- */
export const WIN = {x: 70, y: 470, w: 940, h: 860, bar: 70};
export const Window: React.FC<{label: string; children?: React.ReactNode; flag?: string}> = ({label, children, flag = 'SAMPLE MOCK-UP'}) => (
  <div style={{position: 'absolute', left: WIN.x, top: WIN.y, width: WIN.w, height: WIN.h, background: '#fff', borderRadius: 34, boxShadow: '0 24px 70px rgba(30,90,160,0.24), 0 3px 8px rgba(30,90,160,0.1)', overflow: 'hidden'}}>
    <div style={{height: WIN.bar, background: '#F1F7FD', borderBottom: `2px solid ${LINE}`, display: 'flex', alignItems: 'center', padding: '0 28px', gap: 12}}>
      {['#FF6159', '#FFBD2E', '#28C940'].map((c) => <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />)}
      <div style={{flex: 1, textAlign: 'center', fontFamily: MONO, fontWeight: 500, fontSize: 22, color: GREY, letterSpacing: 1}}>{label}</div>
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 17, letterSpacing: 2, color: BLUE_D, background: '#E1F0FF', padding: '5px 12px', borderRadius: 8}}>{flag}</div>
    </div>
    <div style={{position: 'absolute', left: 0, top: WIN.bar, width: WIN.w, height: WIN.h - WIN.bar, backgroundImage: 'radial-gradient(rgba(46,155,255,0.16) 1.6px, transparent 2px)', backgroundSize: '32px 32px'}}>{children}</div>
  </div>
);
/** convert window-body coords to screen coords (for the cursor) */
export const sx = (x: number) => WIN.x + x;
export const sy = (y: number) => WIN.y + WIN.bar + y;

/* ---------- captions ---------- */
export type Phrase = {t: number; parts: [string, boolean?][]}; // [text, isAccent]
/** Look C: short phrase, no panel, one accent keyword */
export const PhraseCaption: React.FC<{phrases: Phrase[]; t: number; end: number; y?: number}> = ({phrases, t, end, y = 1440}) => {
  let i = -1;
  phrases.forEach((p, k) => { if (t >= p.t) i = k; });
  if (i < 0 || t > end) return null;
  const ph = phrases[i], p = pop(t, ph.t, 0.28);
  return (
    <div style={{position: 'absolute', left: 40, width: 1000, top: y, textAlign: 'center', fontFamily: POP, fontWeight: 800, fontSize: 70, lineHeight: '84px', color: INK, opacity: p.op, transform: `translateY(${(1 - p.p) * 22}px)`, whiteSpace: 'nowrap'}}>
      {ph.parts.map(([s, a], k) => <span key={k} style={{color: a ? BLUE : INK}}>{s}{' '}</span>)}
    </div>
  );
};

/** Look B: glass panel with spoken words highlighted */
export const DISP: Record<string, string> = {n8n: 'n8n', '8n': 'n8n'};
const disp = (w: string) => {
  const m = w.match(/^([A-Za-z0-9]+)(\W*)$/);
  if (m) { const k = m[1].toLowerCase(); if (DISP[k]) return DISP[k] + m[2]; }
  return w;
};
export const chunkWords = (words: W[], max = 6): W[][] => {
  const ch: W[][] = []; let cur: W[] = [];
  for (const w of words) {
    cur.push(w);
    const endS = /[.?!]$/.test(w.w), comma = /[,]$/.test(w.w);
    if (cur.length >= max || (endS && cur.length >= 2) || (comma && cur.length >= 4)) { ch.push(cur); cur = []; }
  }
  if (cur.length) ch.push(cur);
  return ch;
};
export const GlassCaption: React.FC<{chunks: W[][]; t: number; top: number; height?: number; end: number}> = ({chunks, t, top, height = 190, end}) => {
  let idx = -1;
  chunks.forEach((c, i) => { if (t >= c[0].s) idx = i; });
  if (idx < 0 || t > end) return null;
  const c = chunks[idx];
  return (
    <div style={{position: 'absolute', left: 50, width: 980, top, height, borderRadius: 40, background: 'rgba(255,255,255,0.62)', backdropFilter: 'blur(14px)', border: '3px solid rgba(255,255,255,0.9)', boxShadow: '0 14px 40px rgba(30,90,160,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 34px'}}>
      <div style={{textAlign: 'center', fontFamily: POP, fontWeight: 800, fontSize: 56, lineHeight: '72px'}}>
        {c.map((w, i) => {
          const nx = c[i + 1]?.s ?? 1e9;
          const active = t >= w.s && t < nx;
          const spoken = t >= nx;
          return <span key={i} style={{color: active ? BLUE : spoken ? INK : '#8AA0B8', marginRight: 14, display: 'inline-block', transform: active ? 'scale(1.06)' : 'none'}}>{disp(w.w)}</span>;
        })}
      </div>
    </div>
  );
};

/* ---------- step header (Look C) ---------- */
export const StepPill: React.FC<{n: number; total: number; label?: string}> = ({n, total, label}) => (
  <div style={{position: 'absolute', left: 60, top: 78, display: 'flex', alignItems: 'center', gap: 26}}>
    <div style={{background: BLUE, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 32, letterSpacing: 2, padding: '12px 28px', borderRadius: 999, boxShadow: '0 8px 20px rgba(46,155,255,0.4)'}}>
      {label ?? `STEP ${String(n).padStart(2, '0')} / ${String(total).padStart(2, '0')}`}
    </div>
    <div style={{display: 'flex', gap: 12}}>
      {Array.from({length: total}).map((_, i) => (
        <div key={i} style={{width: i === n - 1 ? 44 : 16, height: 16, borderRadius: 8, background: i < n ? BLUE : '#fff', border: `2px solid ${BLUE}`, opacity: i < n ? 1 : 0.8}} />
      ))}
    </div>
  </div>
);
export type Tok = [string, boolean?];
export const BigHeading: React.FC<{toks: Tok[]; t: number; at: number; y?: number; size?: number}> = ({toks, t, at, y = 190, size = 92}) => {
  const p = pop(t, at, 0.34);
  const hl = grow(t, at + 0.25, 0.5);
  return (
    <div style={{position: 'absolute', left: 60, width: 960, top: y, fontFamily: POP, fontWeight: 800, fontSize: size, lineHeight: `${size * 1.16}px`, color: INK, opacity: p.op, transform: `translateY(${(1 - p.p) * 30}px)`, letterSpacing: -1.5}}>
      {toks.map(([s, h], i) => h ? (
        <span key={i} style={{display: 'inline-block', backgroundImage: 'linear-gradient(#8CCBFF,#8CCBFF)', backgroundRepeat: 'no-repeat', backgroundPosition: '0 88%', backgroundSize: `${hl * 100}% 38%`, padding: '0 8px', margin: '0 14px 0 -2px'}}>{s}</span>
      ) : s === '\n' ? <br key={i} /> : <span key={i}>{s} </span>)}
    </div>
  );
};

/* ---------- persistent Look B parts ---------- */
export const TitleB: React.FC<{lines: [string, string]; accent: string; pill: string; t: number}> = ({lines, accent, pill, t}) => {
  const p = pop(t, 0.05, 0.4);
  return (
    <div style={{position: 'absolute', left: 0, width: 1080, top: 66, textAlign: 'center', opacity: p.op, transform: `translateY(${(1 - p.p) * 24}px)`}}>
      <div style={{display: 'inline-block', background: BLUE, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 3, padding: '10px 26px', borderRadius: 999}}>{pill}</div>
      <div style={{fontFamily: POP, fontWeight: 800, fontSize: 84, lineHeight: '92px', color: INK, letterSpacing: -2, marginTop: 22}}>
        {lines[0]}<br />{lines[1]}
      </div>
      <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 78, lineHeight: '80px', color: BLUE, marginTop: 4}}>{accent}</div>
    </div>
  );
};
export const ChipRow: React.FC<{chips: {t: number; text: string}[]; t: number; y: number; end: number}> = ({chips, t, y, end}) => {
  let i = -1;
  chips.forEach((c, k) => { if (t >= c.t) i = k; });
  if (i < 0 || t > end) return null;
  const c = chips[i], p = pop(t, c.t, 0.3);
  const prev = i > 0 ? chips[i - 1] : null;
  return (
    <div style={{position: 'absolute', left: 0, width: 1080, top: y, display: 'flex', justifyContent: 'center', gap: 16, alignItems: 'center'}}>
      {prev && <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 26, letterSpacing: 2, color: GREY, background: 'rgba(255,255,255,0.7)', border: `2px solid ${LINE}`, borderRadius: 999, padding: '10px 22px', opacity: 0.8}}>{prev.text}</div>}
      <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 32, letterSpacing: 2, color: '#fff', background: BLUE, borderRadius: 999, padding: '12px 30px', opacity: p.op, transform: `scale(${p.sc})`, boxShadow: '0 8px 22px rgba(46,155,255,0.4)'}}>{c.text}</div>
    </div>
  );
};
/** bottom CTA panel, visible the whole time (Look B) */
export const BottomCta: React.FC<{keyword: string; sub: string; y?: number}> = ({keyword, sub, y = 1590}) => (
  <div style={{position: 'absolute', left: 50, width: 980, top: y, height: 200, borderRadius: 40, background: 'rgba(255,255,255,0.8)', border: '3px solid #fff', boxShadow: '0 14px 40px rgba(30,90,160,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28}}>
    <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 92, color: INK, lineHeight: 1}}>Comment</div>
    <div style={{background: `linear-gradient(135deg,${BLUE},${BLUE_D})`, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: keyword.length > 9 ? 58 : 72, lineHeight: 1, padding: '22px 36px', borderRadius: 26, boxShadow: '0 10px 26px rgba(46,155,255,0.45)', whiteSpace: 'nowrap'}}>{keyword}</div>
    <div style={{position: 'absolute', bottom: 14, fontFamily: MONO, fontWeight: 700, fontSize: 20, letterSpacing: 2, color: GREY}}>{sub}</div>
  </div>
);

/* ---------- CTA scene (all reels) ---------- */
export type CtaCfg = {
  start: number; end: number; keyword: string; tComment: number; tType: number; tTypeEnd: number; tPhoto: number;
  pre: [string, string]; preAt: number; followAt?: number; note: string; noteAt: number;
  extra?: {keyword: string; tShow: number; tType: number; tTypeEnd: number; label: string};
};
export const CtaScene: React.FC<{c: CtaCfg; t: number}> = ({c, t}) => {
  const preOp = 1 - clamp01((t - c.tComment) / 0.25);
  const pp = pop(t, c.preAt, 0.4);
  const cm = pop(t, c.tComment, 0.42);
  const kb = pop(t, c.tComment + 0.18, 0.45);
  const typedKw = typed(c.keyword, t, c.tType, c.keyword.length / Math.max(0.3, c.tTypeEnd - c.tType));
  const done = t >= c.tTypeEnd;
  const sendFlash = done && t - c.tTypeEnd < 0.5;
  const photo = pop(t, c.tPhoto, 0.5);
  const note = pop(t, c.noteAt, 0.4);
  const kwSize = c.keyword.length > 10 ? 104 : c.keyword.length > 7 ? 128 : 160;
  const fol = c.followAt === undefined ? null : pop(t, c.followAt, 0.35);
  return (
    <AbsoluteFill>
      {/* pre-heading (before the word "comment") */}
      <div style={{position: 'absolute', left: 0, width: 1080, top: 250, textAlign: 'center', opacity: pp.op * preOp, transform: `scale(${0.9 + 0.1 * pp.sc})`}}>
        <div style={{fontFamily: POP, fontWeight: 800, fontSize: 104, lineHeight: '116px', color: INK, letterSpacing: -2}}>{c.pre[0]}</div>
        <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 112, lineHeight: '120px', color: BLUE}}>{c.pre[1]}</div>
      </div>
      {fol && (
        <div style={{position: 'absolute', left: 0, width: 1080, top: 640, display: 'flex', justifyContent: 'center', opacity: fol.op * preOp, transform: `scale(${fol.sc})`}}>
          <div style={{background: INK, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 38, letterSpacing: 3, padding: '18px 40px', borderRadius: 999}}>+ FOLLOW ME FIRST</div>
        </div>
      )}
      {/* Comment + keyword box */}
      <div style={{position: 'absolute', left: 0, width: 1080, top: 150, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 190, lineHeight: '200px', color: INK, opacity: cm.op, transform: `scale(${0.8 + 0.2 * cm.sc})`}}>Comment</div>
      <div style={{position: 'absolute', left: 90, width: 900, top: 390, height: 300, borderRadius: 56, background: `linear-gradient(135deg,${BLUE},${BLUE_D})`, boxShadow: '0 24px 60px rgba(46,155,255,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: kb.op, transform: `scale(${kb.sc})`}}>
        <div style={{fontFamily: POP, fontWeight: 800, fontSize: kwSize, color: '#fff', letterSpacing: -2, whiteSpace: 'nowrap'}}>{c.keyword}</div>
      </div>
      {/* comment input pill */}
      <div style={{position: 'absolute', left: 90, width: 900, top: 760, height: 120, borderRadius: 60, background: '#fff', boxShadow: '0 14px 40px rgba(30,90,160,0.2)', display: 'flex', alignItems: 'center', padding: '0 20px 0 44px', opacity: kb.op, transform: `scale(${kb.sc})`}}>
        <div style={{flex: 1, fontFamily: POP, fontWeight: 600, fontSize: 48, color: typedKw ? INK : '#9BB0C6', whiteSpace: 'nowrap'}}>
          {typedKw || 'Add a comment...'}{t >= c.tType - 0.4 && !done && Math.floor(t * 2.4) % 2 === 0 ? <span style={{color: BLUE}}>|</span> : null}
        </div>
        <div style={{width: 84, height: 84, borderRadius: 42, background: done ? BLUE : '#C9DDF2', display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${sendFlash ? 1.18 : 1})`}}>
          <svg width={40} height={40} viewBox="0 0 24 24"><path d="M3 11.5 21 3l-6.5 18-3.2-7.3z" fill="#fff" /></svg>
        </div>
      </div>
      {/* second keyword (rank 38: hire) */}
      {c.extra && (() => {
        const e = c.extra, ep = pop(t, e.tShow, 0.4), et = typed(e.keyword, t, e.tType, e.keyword.length / Math.max(0.3, e.tTypeEnd - e.tType));
        return (
          <div style={{position: 'absolute', left: 90, width: 900, top: 930, opacity: ep.op, transform: `scale(${ep.sc})`}}>
            <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 28, letterSpacing: 2, color: BLUE_D, textAlign: 'center', marginBottom: 12}}>{e.label}</div>
            <div style={{height: 100, borderRadius: 50, background: '#fff', border: `3px solid ${BLUE}`, display: 'flex', alignItems: 'center', padding: '0 40px', fontFamily: POP, fontWeight: 600, fontSize: 44, color: et ? INK : '#9BB0C6'}}>{et || 'Add a comment...'}</div>
          </div>
        );
      })()}
      {/* inbox note (before photo) + photo (last ~2.4 s only) */}
      {!c.extra && c.noteAt < c.tPhoto && (
        <div style={{position: 'absolute', left: 140, width: 800, top: 1000, height: 330, opacity: note.op * (1 - photo.p), transform: `scale(${0.9 + 0.1 * note.sc})`}}>
          <Card style={{left: 0, top: 0, width: 800, height: 330, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18}}>
            <svg width={120} height={90} viewBox="0 0 120 90"><rect x={4} y={8} width={112} height={74} rx={12} fill="#EAF6FF" stroke={BLUE} strokeWidth={5} /><path d="M10 16 60 54 110 16" fill="none" stroke={BLUE} strokeWidth={5} strokeLinejoin="round" /></svg>
            <div style={{fontFamily: POP, fontWeight: 800, fontSize: 46, color: INK, textAlign: 'center', lineHeight: '56px'}}>{c.note}</div>
          </Card>
        </div>
      )}
      {t >= c.tPhoto - 0.05 && (
        <div style={{position: 'absolute', left: 0, width: 1080, top: c.extra ? 1110 : 985, display: 'flex', justifyContent: 'center', opacity: photo.op, transform: `scale(${photo.sc})`}}>
          <div style={{width: c.extra ? 300 : 360, height: c.extra ? 300 : 360, borderRadius: 999, padding: 10, background: '#fff', boxShadow: '0 20px 60px rgba(30,90,160,0.3)', border: `6px solid ${BLUE}`}}>
            <Logo name="maruf_photo_round" size={c.extra ? 268 : 328} round={999} />
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- scene wrapper ---------- */
export const SceneFade: React.FC<{t: number; s: number; e: number; first?: boolean; last?: boolean; children: React.ReactNode}> = ({t, s, e, first, last, children}) => {
  if (t < s - 0.001 || (!last && t >= e + 0.3)) return null;
  const pin = first ? 1 : ease(clamp01((t - s) / 0.3));
  const pout = last ? 1 : 1 - clamp01((t - e) / 0.3);
  return <AbsoluteFill style={{opacity: pin * pout, transform: `translateY(${(1 - pin) * 40}px)`}}>{children}</AbsoluteFill>;
};

/** find the start time of the nth (0-based) word matching a regex */
export const findWord = (words: W[], re: RegExp, nth = 0): number => {
  let k = 0;
  for (const w of words) if (re.test(w.w)) { if (k === nth) return w.s; k++; }
  throw new Error('word not found ' + re);
};
