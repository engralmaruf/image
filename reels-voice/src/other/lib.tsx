import React from 'react';
import {AbsoluteFill, continueRender, delayRender, Easing, Img, staticFile} from 'remotion';
import '@fontsource/poppins/600.css';
import '@fontsource/poppins/700.css';
import '@fontsource/poppins/800.css';
import '@fontsource/instrument-serif/400-italic.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';

export const INK = '#0B0F1A', BLUE = '#2E9BFF', GREY = '#8A97AA', GREEN = '#16A34A', RED = '#E5484D';
export const POP = "'Poppins', sans-serif", SERIF = "'Instrument Serif', serif", MONO = "'JetBrains Mono', monospace";
export const clamp01 = (x: number) => Math.min(1, Math.max(0, x));
export const ease = Easing.bezier(0.2, 0.8, 0.2, 1);
export const inOut = Easing.inOut(Easing.cubic);
const back = (p: number) => { const c = 1.70158, q = p - 1; return 1 + (c + 1) * q * q * q + c * q * q; };
export const popAt = (t: number, at: number, d = 0.38) => { const p = clamp01((t - at) / d); return {sc: p <= 0 ? 0 : back(p), op: clamp01(p * 4), p}; };
export const lerp = (a: number, b: number, p: number) => a + (b - a) * p;

export type W = {w: string; s: number; e: number};
export type Spec = {rank: number; duration: number; words: W[]};

/* merge split tokens (",000", "-by", "%", ".com") and normalise a few display names */
export const cleanWords = (raw: {w: string; s: number; e: number}[]): W[] => {
  const out: W[] = [];
  for (const r of raw) {
    if (/^[,\-%]/.test(r.w) || (/^\.com/i.test(r.w))) { if (out.length) { const p = out[out.length - 1]; p.w += r.w; p.e = r.e; continue; } }
    out.push({w: r.w, s: r.s, e: r.e});
  }
  return out.map((o) => ({...o, w: o.w.replace(/^(and )?/, '').replace(/^8n/i, 'n8n').replace(/^n8n/i, 'n8n').replace(/^make\.com/i, 'Make.com').replace(/^github/i, 'GitHub').replace(/^7\s*,/, '7,').replace(/^N8N/, 'n8n')}));
};

export const useFonts = () => {
  const [h] = React.useState(() => delayRender('fonts'));
  React.useEffect(() => {
    Promise.all([
      document.fonts.load("800 40px 'Poppins'"), document.fonts.load("700 40px 'Poppins'"), document.fonts.load("600 40px 'Poppins'"),
      document.fonts.load("italic 400 40px 'Instrument Serif'"),
      document.fonts.load("500 20px 'JetBrains Mono'"), document.fonts.load("700 20px 'JetBrains Mono'"),
    ]).then(() => continueRender(h), () => continueRender(h));
  }, [h]);
};

export const Bg: React.FC = () => (
  <AbsoluteFill style={{background: 'linear-gradient(180deg,#FFFFFF 0%,#EAF6FF 35%,#BFE3FF 72%,#8CCBFF 100%)'}}>
    <AbsoluteFill style={{opacity: 0.28, backgroundImage: `radial-gradient(${BLUE} 2px, transparent 2.6px)`, backgroundSize: '54px 54px'}} />
  </AbsoluteFill>
);
export const Footer: React.FC = () => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 1850, textAlign: 'center', fontFamily: POP, fontWeight: 700, fontSize: 24, letterSpacing: 4, color: INK, opacity: 0.75}}>MARUF . AI AUTOMATION EXPERT</div>
);

export const Logo: React.FC<{file: string; d: number}> = ({file, d}) => (
  <Img src={staticFile('logos/' + file)} style={{width: d, height: d, objectFit: 'contain', flexShrink: 0, display: 'block'}} />
);
/* plain labelled tile for an app with NO supplied logo (placeholder, nothing drawn to imitate a brand) */
export const Tile: React.FC<{label: string; w?: number; h?: number; fs?: number; muted?: boolean; sub?: string}> = ({label, w = 240, h = 160, fs = 44, muted, sub}) => (
  <div style={{width: w, height: h, borderRadius: 28, background: '#fff', border: `4px dashed ${muted ? '#B8C4D4' : INK}`, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', boxSizing: 'border-box', fontFamily: POP, fontWeight: 800, fontSize: fs, color: muted ? '#B8C4D4' : INK, lineHeight: 1.1, flexShrink: 0}}>
    {label}
    {sub && <span style={{fontFamily: MONO, fontWeight: 700, fontSize: 18, letterSpacing: 2, marginTop: 8, color: GREY}}>{sub}</span>}
  </div>
);
export const Boss: React.FC<{h: number; t: number; at: number; style?: React.CSSProperties}> = ({h, t, at, style}) => {
  const p = popAt(t, at, 0.45);
  if (p.op <= 0) return null;
  return <Img src={staticFile('logos/boss_cartoon_cutout.png')} style={{position: 'absolute', height: h, width: h * 283 / 461, transform: `scale(${p.sc})`, transformOrigin: '50% 100%', opacity: p.op, filter: 'drop-shadow(0 8px 10px #0b183033)', ...style}} />;
};

/* absolutely positioned pop-in card; hidden before `at`, optional fade-out at `out` */
export const Pop: React.FC<{t: number; at: number; out?: number; x: number; y: number; w?: number; h?: number; origin?: string; d?: number; style?: React.CSSProperties; children?: React.ReactNode}> = ({t, at, out, x, y, w, h, origin = '50% 50%', d = 0.38, style, children}) => {
  const a = popAt(t, at, d);
  if (a.op <= 0) return null;
  const o = out !== undefined ? 1 - clamp01((t - out) / 0.25) : 1;
  if (o <= 0) return null;
  return <div style={{position: 'absolute', left: x, top: y, width: w, height: h, transform: `scale(${a.sc})`, transformOrigin: origin, opacity: a.op * o, ...style}}>{children}</div>;
};
export const Card: React.FC<{style?: React.CSSProperties; children?: React.ReactNode}> = ({style, children}) => (
  <div style={{background: '#fff', borderRadius: 30, boxShadow: '0 14px 40px rgba(30,100,170,0.22)', boxSizing: 'border-box', ...style}}>{children}</div>
);
export const Check: React.FC<{d: number; color?: string; fg?: string}> = ({d, color = GREEN, fg = '#fff'}) => (
  <svg width={d} height={d} viewBox="0 0 40 40" style={{flexShrink: 0}}><circle cx="20" cy="20" r="20" fill={color} /><path d="M11 21 L17.5 27.5 L29 14" stroke={fg} strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
);
export const Cross: React.FC<{d: number; color?: string}> = ({d, color = RED}) => (
  <svg width={d} height={d} viewBox="0 0 40 40" style={{flexShrink: 0}}><circle cx="20" cy="20" r="20" fill={color} /><path d="M13 13 L27 27 M27 13 L13 27" stroke="#fff" strokeWidth="4.5" fill="none" strokeLinecap="round" /></svg>
);
export const Pill: React.FC<{children: React.ReactNode; bg?: string; color?: string; fs?: number; style?: React.CSSProperties}> = ({children, bg = BLUE, color = '#fff', fs = 28, style}) => (
  <div style={{background: bg, color, fontFamily: POP, fontWeight: 800, fontSize: fs, padding: '8px 26px', borderRadius: 60, display: 'inline-block', whiteSpace: 'nowrap', ...style}}>{children}</div>
);
export const Skel: React.FC<{w: number | string; h?: number; color?: string}> = ({w, h = 16, color = '#DCE8F5'}) => <div style={{width: w, height: h, borderRadius: h, background: color}} />;

/* ---------- cursor ---------- */
export type WP = {t: number; x: number; y: number; click?: boolean};
export const Cursor: React.FC<{t: number; wps: WP[]}> = ({t, wps}) => {
  if (!wps.length || t < wps[0].t - 0.6) return null;
  let i = wps.findIndex((w) => w.t >= t); if (i < 0) i = wps.length - 1;
  const to = wps[i];
  const from = i === 0 ? {t: to.t - 0.6, x: to.x + 200, y: to.y + 160} : wps[i - 1];
  const dur = Math.max(0.12, Math.min(0.55, to.t - from.t));
  const p = inOut(clamp01((t - (to.t - dur)) / dur));
  const x = lerp(from.x, to.x, p), y = lerp(from.y, to.y, p);
  const op = clamp01((t - (wps[0].t - 0.6)) / 0.2);
  const press = wps.some((w) => w.click && t >= w.t - 0.06 && t < w.t + 0.12);
  const rip = wps.find((w) => w.click && t >= w.t && t < w.t + 0.5);
  return (
    <>
      {rip && (() => { const q = (t - rip.t) / 0.5; return <div style={{position: 'absolute', left: rip.x - 50 * q - 6, top: rip.y - 50 * q - 6, width: 100 * q + 12, height: 100 * q + 12, borderRadius: 200, border: `5px solid ${BLUE}`, opacity: 1 - q, pointerEvents: 'none'}} />; })()}
      <svg width="44" height="54" viewBox="-2 -2 32 44" style={{position: 'absolute', left: x, top: y, opacity: op, transform: `scale(${press ? 0.86 : 1})`, transformOrigin: '0 0', filter: 'drop-shadow(0 6px 6px rgba(11,15,26,.35))', overflow: 'visible'}}>
        <path d="M0 0 L0 34 L9 26 L15 40 L21 37 L15 24 L27 24 Z" fill="#fff" stroke={INK} strokeWidth="2.6" strokeLinejoin="round" />
      </svg>
    </>
  );
};
export const typed = (s: string, t: number, a: number, b: number) => s.slice(0, Math.round(s.length * clamp01((t - a) / Math.max(0.01, b - a))));
export const Caret: React.FC<{t: number; h?: number}> = ({t, h = 40}) => <span style={{display: 'inline-block', width: 4, height: h, background: BLUE, marginLeft: 4, verticalAlign: 'middle', opacity: Math.floor(t * 2.6) % 2}} />;

/* ---------- Look C pieces ---------- */
export const StepHead: React.FC<{n: number; total: number; parts: [string, string, string]; markAt: number; t: number; t0: number}> = ({n, total, parts, markAt, t, t0}) => {
  const a = ease(clamp01((t - t0) / 0.3));
  const wipe = ease(clamp01((t - markAt) / 0.35));
  return (
    <>
      <div style={{position: 'absolute', left: 60, top: 96, background: INK, color: '#fff', fontFamily: MONO, fontWeight: 700, fontSize: 28, padding: '10px 26px', borderRadius: 50, letterSpacing: 2}}>{`STEP ${String(n).padStart(2, '0')} / ${String(total).padStart(2, '0')}`}</div>
      <div style={{position: 'absolute', right: 60, top: 118, display: 'flex', gap: 10}}>
        {Array.from({length: total}).map((_, i) => <div key={i} style={{width: i + 1 === n ? 46 : 16, height: 16, borderRadius: 16, background: i + 1 <= n ? BLUE : '#fff', border: `2px solid ${i + 1 <= n ? BLUE : '#9CC8EE'}`, boxSizing: 'border-box'}} />)}
      </div>
      <div style={{position: 'absolute', left: 60, top: 200, width: 960, fontFamily: POP, fontWeight: 800, fontSize: 90, lineHeight: '102px', color: INK, opacity: a, transform: `translateY(${(1 - a) * 30}px)`}}>
        {parts[0]}
        <span style={{position: 'relative', display: 'inline-block'}}>
          <span style={{position: 'absolute', left: -8, right: -8, bottom: 8, height: '50%', background: 'rgba(46,155,255,0.42)', borderRadius: 8, transformOrigin: 'left', transform: `scaleX(${wipe})`}} />
          <span style={{position: 'relative'}}>{parts[1]}</span>
        </span>
        {parts[2]}
      </div>
    </>
  );
};
export const Win: React.FC<{title: string; children: React.ReactNode}> = ({title, children}) => (
  <div style={{position: 'absolute', left: 60, top: 560, width: 960, height: 780, borderRadius: 36, background: '#fff', boxShadow: '0 30px 70px rgba(30,100,170,0.30)', overflow: 'hidden'}}>
    <div style={{height: 64, background: '#EDF4FB', display: 'flex', alignItems: 'center', padding: '0 26px', gap: 12, borderBottom: '2px solid #DCE8F5'}}>
      {['#FF6B6B', '#FFC247', '#3DD68C'].map((c) => <div key={c} style={{width: 16, height: 16, borderRadius: 16, background: c}} />)}
      <div style={{marginLeft: 18, fontFamily: MONO, fontWeight: 700, fontSize: 20, color: INK, letterSpacing: 1}}>{title}</div>
      <div style={{marginLeft: 'auto', fontFamily: MONO, fontWeight: 700, fontSize: 16, color: BLUE, border: `2px solid ${BLUE}`, borderRadius: 8, padding: '3px 10px', letterSpacing: 1}}>SAMPLE SCREEN</div>
    </div>
    <div style={{position: 'absolute', top: 64, left: 0, width: 960, height: 716}}>{children}</div>
  </div>
);
export type Phrase = {text: string; hi: string; s: number; e: number};
export const PhraseCap: React.FC<{t: number; list: Phrase[]; y?: number}> = ({t, list, y = 1440}) => {
  const p = list.find((q) => t >= q.s && t < q.e);
  if (!p) return null;
  const a = ease(clamp01((t - p.s) / 0.2));
  const parts = p.text.split(' ');
  return (
    <div style={{position: 'absolute', left: 40, width: 1000, top: y, textAlign: 'center', fontFamily: POP, fontWeight: 800, fontSize: 74, lineHeight: '90px', color: INK, opacity: a, transform: `translateY(${(1 - a) * 16}px)`}}>
      {parts.map((w, i) => <span key={i} style={{color: w.replace(/[.,!?]/g, '') === p.hi ? BLUE : INK, marginRight: 18, display: 'inline-block'}}>{w}</span>)}
    </div>
  );
};
export type Step = {start: number; end: number; parts: [string, string, string]; markAt: number; win: string; phrases: Phrase[]; cursor: WP[]; body: (t: number, lt: number) => React.ReactNode};

export const StepScene: React.FC<{t: number; steps: Step[]; shift?: number}> = ({t, steps, shift = 0}) => {
  const i = steps.findIndex((s) => t >= s.start && t < s.end);
  if (i < 0) return null;
  const s = steps[i];
  const a = i === 0 ? 1 : ease(clamp01((t - s.start) / 0.28));
  return (
    <AbsoluteFill>
      <StepHead n={i + 1} total={steps.length} parts={s.parts} markAt={s.markAt} t={t} t0={i === 0 ? -1 : s.start} />
      <div style={{opacity: a, transform: `translateY(${(1 - a) * 40}px)`}}>
        <Win title={s.win}>
          <div style={{position: 'absolute', left: 0, top: shift, width: 960, height: 716}}>
            {s.body(t, t - s.start)}
            <Cursor t={t} wps={s.cursor} />
          </div>
        </Win>
      </div>
      <PhraseCap t={t} list={s.phrases} />
    </AbsoluteFill>
  );
};

/* ---------- CTA scene (shared) ---------- */
export type CtaProps = {start: number; end: number; lead: string; commentAt: number; kwAt: number; typeS: number; typeE: number; subAt: number; sub: string; keyword: string; capPhrases?: Phrase[]};
export const CtaScene: React.FC<{t: number; c: CtaProps}> = ({t, c}) => {
  const lt = t - c.start;
  const lead = popAt(t, c.start + 0.05, 0.4), cm = popAt(t, c.commentAt, 0.5), kw = popAt(t, c.kwAt, 0.5), sb = popAt(t, c.subAt, 0.45);
  const typedTxt = typed(c.keyword, t, c.typeS, c.typeE);
  const fs = Math.min(210, Math.floor(800 / (c.keyword.length * 0.64)));
  const photoAt = c.end - 2.4;
  const ph = popAt(t, photoAt, 0.5);
  const sent = t > c.typeE + 0.25;
  const out = clamp01(lt / 0.25);
  return (
    <AbsoluteFill style={{opacity: out}}>
      <div style={{position: 'absolute', top: 220, left: 0, width: 1080, textAlign: 'center', fontFamily: MONO, fontWeight: 700, fontSize: 34, letterSpacing: 3, color: BLUE, opacity: lead.op * (1 - clamp01((t - c.commentAt + 0.1) / 0.2)), transform: `scale(${lead.sc})`}}>{c.lead.toUpperCase()}</div>
      <div style={{position: 'absolute', top: 290, width: 1080, textAlign: 'center', fontFamily: SERIF, fontStyle: 'italic', fontSize: 240, lineHeight: '260px', color: INK, transform: `scale(${cm.sc})`, opacity: cm.op}}>Comment</div>
      <div style={{position: 'absolute', top: 620, width: 1080, display: 'flex', justifyContent: 'center', transform: `scale(${kw.sc})`, opacity: kw.op}}>
        <div style={{background: BLUE, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: fs, minWidth: 420, height: 280, padding: '0 64px', borderRadius: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 16px 0 #1a74c4, 0 30px 50px #2e9bff55', lineHeight: 1, whiteSpace: 'nowrap'}}>{c.keyword}</div>
      </div>
      <div style={{position: 'absolute', top: 960, width: 1080, textAlign: 'center', fontFamily: POP, fontWeight: 800, fontSize: 50, color: INK, opacity: sb.op, transform: `translateY(${(1 - sb.op) * 20}px)`}}>{c.sub}</div>
      <div style={{position: 'absolute', top: 1070, left: 110, width: 860, height: 112, borderRadius: 60, background: '#fff', border: `4px solid ${BLUE}`, boxShadow: '0 12px 30px rgba(30,100,170,.22)', display: 'flex', alignItems: 'center', padding: '0 24px 0 44px', boxSizing: 'border-box', fontFamily: POP, fontWeight: 700, fontSize: 46, color: INK, opacity: kw.op}}>
        {typedTxt || <span style={{color: GREY, fontWeight: 600}}>Write a comment...</span>}
        {!sent && <Caret t={t} />}
        <div style={{marginLeft: 'auto', width: 74, height: 74, borderRadius: 74, background: sent ? GREEN : BLUE, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width="34" height="34" viewBox="0 0 24 24"><path d="M3 12 L21 4 L15 21 L12 14 Z" fill="#fff" /></svg>
        </div>
      </div>
      {ph.op > 0 && (
        <div style={{position: 'absolute', top: 1260, width: 1080, display: 'flex', flexDirection: 'column', alignItems: 'center', transform: `scale(${ph.sc})`, opacity: ph.op}}>
          <Img src={staticFile('logos/maruf_photo_round.png')} style={{width: 290, height: 290, borderRadius: 290, border: `8px solid ${BLUE}`, boxShadow: '0 12px 30px #0b183033', objectFit: 'cover'}} />
          <div style={{fontFamily: POP, fontWeight: 800, fontSize: 40, color: INK, marginTop: 12}}>Maruf</div>
        </div>
      )}
      {c.capPhrases && <PhraseCap t={t} list={c.capPhrases} y={1715} />}
    </AbsoluteFill>
  );
};

/* ---------- Look B frame ---------- */
const chunk = (words: W[]) => {
  const ch: W[][] = []; let cur: W[] = [];
  for (const w of words) { cur.push(w); if (cur.length >= 6 || (/[.?!]$/.test(w.w) && cur.length >= 3)) { ch.push(cur); cur = []; } }
  if (cur.length) ch.push(cur);
  return ch;
};
const GlassCaption: React.FC<{t: number; chunks: W[][]}> = ({t, chunks}) => {
  let idx = -1; chunks.forEach((c, i) => { if (t >= c[0].s) idx = i; });
  if (idx < 0) return null;
  const c = chunks[idx];
  return (
    <div style={{position: 'absolute', left: 60, top: 1235, width: 960, height: 180, borderRadius: 40, background: 'rgba(255,255,255,0.72)', border: '2px solid rgba(255,255,255,0.95)', boxShadow: '0 10px 34px rgba(30,100,170,0.20)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 30px', boxSizing: 'border-box'}}>
      <div style={{textAlign: 'center', fontFamily: POP, fontWeight: 800, fontSize: 52, lineHeight: '64px'}}>
        {c.map((w, i) => {
          const nx = c[i + 1]?.s ?? 1e9;
          const active = t >= w.s && t < nx;
          return <span key={i} style={{color: active ? BLUE : t >= w.s ? INK : '#9AA8BC', marginRight: 14, display: 'inline-block'}}>{w.w}</span>;
        })}
      </div>
    </div>
  );
};
export type BProps = {t: number; words: W[]; title: [string, string]; chips: {label: string; at: number}[]; keyword: string; subline: string; ctaStart: number; children?: React.ReactNode};
export const LookB: React.FC<BProps> = ({t, words, title, chips, keyword, subline, ctaStart, children}) => {
  const chunks = React.useMemo(() => chunk(words.filter((w) => w.s < ctaStart + 0.01)), [words, ctaStart]);
  const gone = ease(clamp01((t - ctaStart) / 0.25));
  if (gone >= 1) return null;
  const a = popAt(t, 0.05, 0.4);
  const fs = Math.min(100, Math.floor(330 / (keyword.length * 0.64)));
  return (
    <AbsoluteFill style={{opacity: 1 - gone}}>
      <div style={{position: 'absolute', top: 86, width: 1080, textAlign: 'center', opacity: a.op}}>
        <div style={{fontFamily: POP, fontWeight: 800, fontSize: 76, lineHeight: '86px', color: INK}}>{title[0]}</div>
        <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 104, lineHeight: '100px', color: BLUE}}>{title[1]}</div>
      </div>
      <div style={{position: 'absolute', top: 322, left: 0, width: 1080, display: 'flex', justifyContent: 'center', gap: 16}}>
        {chips.map((c, i) => { const p = popAt(t, c.at, 0.35); return p.op > 0 ? <div key={i} style={{transform: `scale(${p.sc})`, opacity: p.op, background: '#fff', border: `3px dashed ${BLUE}`, borderRadius: 24, padding: '10px 22px', fontFamily: POP, fontWeight: 700, fontSize: 27, color: INK, whiteSpace: 'nowrap'}}>{c.label}</div> : null; })}
      </div>
      <div style={{position: 'absolute', left: 60, top: 420, width: 960, height: 790}}>{children}</div>
      <GlassCaption t={t} chunks={chunks} />
      <div style={{position: 'absolute', left: 60, top: 1450, width: 960, height: 270, borderRadius: 44, background: 'rgba(255,255,255,0.92)', boxShadow: '0 14px 40px rgba(30,100,170,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 34, boxSizing: 'border-box'}}>
        <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
          <div style={{fontFamily: SERIF, fontStyle: 'italic', fontSize: 116, lineHeight: '120px', color: INK}}>Comment</div>
          <div style={{fontFamily: MONO, fontWeight: 700, fontSize: 21, letterSpacing: 2, color: GREY, marginTop: 6}}>{subline}</div>
        </div>
        <div style={{background: BLUE, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: fs, height: 150, minWidth: 220, padding: '0 40px', borderRadius: 30, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 9px 0 #1a74c4', whiteSpace: 'nowrap'}}>{keyword}</div>
      </div>
    </AbsoluteFill>
  );
};

/* ---------- root wrapper ---------- */
export const Frame: React.FC<{children: React.ReactNode}> = ({children}) => {
  useFonts();
  return <AbsoluteFill style={{background: '#EAF6FF'}}><Bg />{children}<Footer /></AbsoluteFill>;
};

/* ---------- Look B list row ---------- */
export const Row: React.FC<{t: number; at: number; out?: number; y: number; label: string; n?: number | string; h?: number; fs?: number; left?: React.ReactNode; right?: React.ReactNode; accent?: string; x?: number; w?: number; tone?: 'plain' | 'good' | 'bad'}> = ({t, at, out, y, label, n, h = 112, fs = 40, left, right, accent = BLUE, x = 0, w = 960, tone = 'plain'}) => (
  <Pop t={t} at={at} out={out} x={x} y={y} w={w} h={h} origin="0% 50%">
    <Card style={{height: h, display: 'flex', alignItems: 'center', padding: '0 30px', gap: 26, border: tone === 'good' ? `4px solid ${GREEN}` : tone === 'bad' ? `4px solid ${RED}` : '4px solid transparent'}}>
      {left ?? (n !== undefined && <div style={{width: h * 0.62, height: h * 0.62, borderRadius: h, background: accent, color: '#fff', fontFamily: POP, fontWeight: 800, fontSize: h * 0.34, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>{n}</div>)}
      <div style={{fontFamily: POP, fontWeight: 800, fontSize: fs, color: INK, lineHeight: 1.1}}>{label}</div>
      <div style={{marginLeft: 'auto', display: 'flex', gap: 12, alignItems: 'center'}}>{right}</div>
    </Card>
  </Pop>
);
