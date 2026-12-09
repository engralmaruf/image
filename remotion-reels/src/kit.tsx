import React, { useEffect, useState } from "react";
import { Audio, Easing, interpolate, spring, staticFile, Sequence, delayRender, continueRender } from "remotion";

export const FPS = 30;
export const DUR = 300; // 10 s
export const C = {
  navy: "#02051c",
  navy2: "#0a2f8a",
  card: "#0d1f5c",
  sky: "#9fd6ff",
  blue: "#2E9BFF",
  cyan: "#46c6ff",
  n8n: "#ff6d5a",
  orange: "#46c6ff", // accent for keywords/CTA (brand cyan)
  white: "#FFFFFF",
  green: "#2FD27F",
  red: "#FF5C6C",
};
export const FONT = "Poppins, 'Helvetica Neue', Arial, sans-serif";

export const useFonts = () => {
  const [h] = useState(() => delayRender("fonts"));
  useEffect(() => {
    const faces = [600, 700, 800].map(
      (w) => new FontFace("Poppins", `url(${staticFile(`fonts/poppins-latin-${w}-normal.woff2`)})`, { weight: String(w) })
    );
    Promise.all(faces.map((f) => f.load()))
      .then((l) => {
        l.forEach((f) => (document.fonts as any).add(f));
        continueRender(h);
      })
      .catch(() => continueRender(h));
  }, [h]);
};

export const ease = Easing.out(Easing.cubic);
export const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
export const fade = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], { ...clamp, easing: ease });
export const popS = (f: number, start: number) =>
  f < start ? 0 : spring({ frame: f - start, fps: FPS, config: { damping: 11, stiffness: 170, mass: 0.6 } });

// ---------- sound helper: plays a short synthesized effect at a frame ----------
export const Sfx: React.FC<{ at: number; name: "pop" | "tick" | "click" | "swish" | "thump"; vol?: number }> = ({ at, name, vol = 0.5 }) => (
  <Sequence from={at} durationInFrames={30} layout="none">
    <Audio src={staticFile(`sfx/${name}.wav`)} volume={vol} />
  </Sequence>
);
export const Bed: React.FC<{ vol?: number; frames?: number }> = ({ vol = 0.1, frames = DUR }) => (
  <Audio
    src={staticFile("sfx/bed.wav")}
    volume={(f) => vol * interpolate(f, [0, 12, frames - 20, frames], [0, 1, 1, 0], clamp)}
  />
);

// ---------- background ----------
export const Bg: React.FC = () => (
  <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,#02051c 0%,#061a52 55%,#0a2f8a 100%)", overflow: "hidden" }}>
    <div style={{ position: "absolute", inset: 0, backgroundImage: "linear-gradient(rgba(255,255,255,.07) 1.5px,transparent 1.5px),linear-gradient(90deg,rgba(255,255,255,.07) 1.5px,transparent 1.5px)", backgroundSize: "60px 60px" }} />
    <div style={{ position: "absolute", inset: 0, background: "radial-gradient(ellipse 70% 30% at 50% 0%,rgba(70,198,255,.35),transparent 70%)" }} />
  </div>
);

export const Footer: React.FC = () => (
  <div style={{ position: "absolute", left: 0, right: 0, bottom: 90, textAlign: "center", fontFamily: FONT, fontWeight: 700, fontSize: 24, letterSpacing: 4, color: "rgba(255,255,255,.6)" }}>
    MARUF · AI AUTOMATION EXPERT
  </div>
);

// ---------- text segments ----------
export type Seg = { t: string; c?: "blue" | "orange" | "green" | "sky"; hl?: boolean };
const segColor = (c?: Seg["c"]) => (c === "blue" ? C.blue : c === "orange" ? C.orange : c === "green" ? C.green : c === "sky" ? C.sky : C.white);
export const SegLine: React.FC<{ line: Seg[] }> = ({ line }) => (
  <>
    {line.map((s, i) => (
      <span
        key={i}
        style={
          s.hl
            ? { background: C.blue, color: C.white, borderRadius: 18, padding: "0 20px", margin: "0 8px", display: "inline-block" }
            : { color: segColor(s.c) }
        }
      >
        {s.t}
      </span>
    ))}
  </>
);

// ---------- geometry ----------
export type Pt = [number, number];
export const cubic = (p0: Pt, p1: Pt, p2: Pt, p3: Pt, t: number): Pt => {
  const u = 1 - t;
  return [
    u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
    u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1],
  ];
};
export const edge = (a: Pt, b: Pt, vertical = false) => {
  const c1: Pt = vertical ? [a[0], a[1] + (b[1] - a[1]) / 2] : [a[0] + (b[0] - a[0]) / 2, a[1]];
  const c2: Pt = vertical ? [b[0], b[1] - (b[1] - a[1]) / 2] : [b[0] - (b[0] - a[0]) / 2, b[1]];
  const d = `M${a[0]},${a[1]} C${c1[0]},${c1[1]} ${c2[0]},${c2[1]} ${b[0]},${b[1]}`;
  return { d, at: (t: number) => cubic(a, c1, c2, b, t) };
};
export const along = (pts: Pt[], t: number): Pt => {
  const lens = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  const total = lens.reduce((a, b) => a + b, 0);
  let d = Math.min(Math.max(t, 0), 1) * total;
  for (let i = 0; i < lens.length; i++) {
    if (d <= lens[i]) {
      const k = lens[i] ? d / lens[i] : 0;
      return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k];
    }
    d -= lens[i];
  }
  return pts[pts.length - 1];
};

export const Dot: React.FC<{ p: Pt; r?: number; color?: string; o?: number }> = ({ p, r = 9, color = C.white, o = 1 }) => (
  <g opacity={o}>
    <circle cx={p[0]} cy={p[1]} r={r * 2.4} fill={C.cyan} opacity={0.3} />
    <circle cx={p[0]} cy={p[1]} r={r} fill={color} />
  </g>
);

// ---------- icons (self-drawn, simplified; not official logo files) ----------
export type IconName =
  | "messenger" | "whatsapp" | "gmail" | "slack" | "sheets" | "openai" | "notion" | "calendar" | "globe"
  | "claude" | "memory" | "chat" | "robot" | "telegram" | "instagram" | "facebook" | "monday" | "tag"
  | "hubspot" | "shopify" | "webhook" | "home" | "bell" | "face" | "bottle" | "video" | "doc" | "mail" | "gavel" | "userplus" | "folder" | "invoice" | "scale" | "board" | "search" | "bolt" | "chip";

export const Icon: React.FC<{ name: IconName; size: number }> = ({ name, size }) => {
  const s = { width: size, height: size, display: "block" } as const;
  const v = "0 0 48 48";
  const W = C.white;
  switch (name) {
    case "messenger":
      return (
        <svg viewBox={v} style={s}>
          <defs><linearGradient id="gm" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#FF6968" /><stop offset=".5" stopColor="#A334FA" /><stop offset="1" stopColor="#0A7CFF" /></linearGradient></defs>
          <path d="M24 5C13.5 5 5.5 12.7 5.5 22.6c0 5.2 2.2 9.7 5.8 12.8V43l6.9-3.8c1.9.5 3.9.8 5.8.8 10.500 0 18.500-7.700 18.500-17.600S34.500 5 24 5z" fill="url(#gm)" />
          <path d="M11.500 28l7.300-11.500 5.500 5.700 5.500-5.700L36.500 28l-7.200-3.900-5.200 5.400-5.600-5.400z" fill={W} />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox={v} style={s}>
          <circle cx="24" cy="24" r="21" fill="#25D366" />
          <path d="M24 9.500a14.500 14.500 0 0 0-12.400 22L9.500 38.500l7.200-2.100A14.500 14.500 0 1 0 24 9.500z" fill="none" stroke={W} strokeWidth="3" strokeLinejoin="round" />
          <path d="M18.500 17.500c.6-.9 1.300-.8 1.800 0l1.200 2.300c.3.700-.5 1.500-1 2 .9 1.800 2.400 3.200 4.300 4.200.6-.6 1.300-1.400 2-1.100l2.300 1.200c.8.500.8 1.200.1 2-1 1.100-2.600 1.500-4 1-4.100-1.400-7.600-4.800-8.600-8.600-.3-1.100.1-2.200 1.200-3z" fill={W} />
        </svg>
      );
    case "gmail":
      return (
        <svg viewBox={v} style={s}>
          <rect x="5" y="9" width="38" height="30" rx="4" fill={W} />
          <path d="M5 13v22a4 4 0 0 0 4 4h4V19z" fill="#4285F4" />
          <path d="M43 13v22a4 4 0 0 1-4 4h-4V19z" fill="#34A853" />
          <path d="M5 13a4 4 0 0 1 4-4h2l13 10L37 9h2a4 4 0 0 1 4 4l-19 14.500z" fill="#EA4335" />
          <path d="M13 19v20M35 19v20" stroke="none" />
        </svg>
      );
    case "slack":
      return (
        <svg viewBox={v} style={s}>
          <rect x="20" y="5" width="8" height="19" rx="4" fill="#36C5F0" />
          <rect x="24" y="20" width="19" height="8" rx="4" fill="#2EB67D" />
          <rect x="20" y="24" width="8" height="19" rx="4" fill="#ECB22E" />
          <rect x="5" y="20" width="19" height="8" rx="4" fill="#E01E5A" />
        </svg>
      );
    case "sheets":
      return (
        <svg viewBox={v} style={s}>
          <path d="M10 4h20l10 10v28a2 2 0 0 1-2 2H10a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#0F9D58" />
          <path d="M30 4l10 10H32a2 2 0 0 1-2-2z" fill="#87CEAC" />
          <rect x="14" y="21" width="20" height="16" rx="1.500" fill={W} />
          <path d="M14 26.500h20M14 32h20M22 21v16" stroke="#0F9D58" strokeWidth="2" />
        </svg>
      );
    case "openai":
      return (
        <svg viewBox={v} style={s}>
          <circle cx="24" cy="24" r="21" fill="#0E1A33" stroke={C.sky} strokeWidth="1.500" />
          {[0, 60, 120].map((r) => (
            <rect key={r} x="13" y="19" width="22" height="10" rx="5" fill="none" stroke={W} strokeWidth="2.600" transform={`rotate(${r} 24 24)`} />
          ))}
        </svg>
      );
    case "notion":
      return (
        <svg viewBox={v} style={s}>
          <rect x="7" y="6" width="34" height="36" rx="5" fill={W} />
          <path d="M16 33V15l16 18V15" fill="none" stroke="#111" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round" />
        </svg>
      );
    case "calendar":
      return (
        <svg viewBox={v} style={s}>
          <rect x="6" y="8" width="36" height="34" rx="5" fill={W} />
          <path d="M6 13a5 5 0 0 1 5-5h26a5 5 0 0 1 5 5v5H6z" fill="#4285F4" />
          <rect x="14" y="4" width="4" height="9" rx="2" fill="#1A56B8" />
          <rect x="30" y="4" width="4" height="9" rx="2" fill="#1A56B8" />
          <text x="24" y="38" textAnchor="middle" fontSize="17" fontWeight="800" fill="#1A56B8" fontFamily="Poppins, Arial">31</text>
        </svg>
      );
    case "globe":
      return (
        <svg viewBox={v} style={s}>
          <circle cx="24" cy="24" r="20" fill="#1E6FD9" />
          <ellipse cx="24" cy="24" rx="8" ry="20" fill="none" stroke={W} strokeWidth="2" />
          <path d="M4.500 24h39M7 14h34M7 34h34" stroke={W} strokeWidth="2" />
        </svg>
      );
    case "claude":
      return (
        <svg viewBox={v} style={s}>
          <rect x="3" y="3" width="42" height="42" rx="10" fill="#D97757" />
          {Array.from({ length: 8 }).map((_, i) => (
            <rect key={i} x="22" y="8" width="4" height="13" rx="2" fill="#FFF3EA" transform={`rotate(${i * 45} 24 24)`} />
          ))}
        </svg>
      );
    case "memory":
      return (
        <svg viewBox={v} style={s}>
          <ellipse cx="24" cy="12" rx="14" ry="6" fill="none" stroke={W} strokeWidth="3" />
          <path d="M10 12v24c0 3.300 6.300 6 14 6s14-2.700 14-6V12" fill="none" stroke={W} strokeWidth="3" />
          <path d="M10 24c0 3.300 6.300 6 14 6s14-2.700 14-6" fill="none" stroke={W} strokeWidth="3" />
        </svg>
      );
    case "chat":
      return (
        <svg viewBox={v} style={s}>
          <path d="M8 10h32a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H24l-9 8v-8H8a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z" fill="none" stroke={W} strokeWidth="3" strokeLinejoin="round" />
          <path d="M14 20h20M14 26h12" stroke={W} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "robot":
      return (
        <svg viewBox={v} style={s}>
          <rect x="9" y="14" width="30" height="24" rx="7" fill="none" stroke={W} strokeWidth="3" />
          <path d="M24 14V7" stroke={W} strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="6" r="2.800" fill={C.blue} />
          <circle cx="18" cy="26" r="3.200" fill={W} />
          <circle cx="30" cy="26" r="3.200" fill={W} />
          <path d="M19 33h10" stroke={C.blue} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "telegram":
      return (
        <svg viewBox={v} style={s}>
          <circle cx="24" cy="24" r="21" fill="#2AABEE" />
          <path d="M11 23.500l24-9.500-4 20-7-5.500-4 4-1-7 13-10-16 8.500z" fill={W} />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox={v} style={s}>
          <defs><linearGradient id="gi" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="#FEDA75" /><stop offset=".35" stopColor="#FA7E1E" /><stop offset=".65" stopColor="#D62976" /><stop offset="1" stopColor="#4F5BD5" /></linearGradient></defs>
          <rect x="4" y="4" width="40" height="40" rx="12" fill="url(#gi)" />
          <rect x="12" y="12" width="24" height="24" rx="8" fill="none" stroke={W} strokeWidth="3" />
          <circle cx="24" cy="24" r="6" fill="none" stroke={W} strokeWidth="3" />
          <circle cx="32" cy="16" r="2" fill={W} />
        </svg>
      );
    case "facebook":
      return (
        <svg viewBox={v} style={s}>
          <circle cx="24" cy="24" r="21" fill="#1877F2" />
          <path d="M26.500 42V27h5l1-6h-6v-3.500c0-1.700.700-2.800 2.900-2.800H33V9.500c-.800-.1-2.300-.3-4.200-.3-4.300 0-6.800 2.500-6.800 6.800V21h-5v6h5v15z" fill={W} />
        </svg>
      );
    case "monday":
      return (
        <svg viewBox={v} style={s}>
          <rect x="3" y="3" width="42" height="42" rx="10" fill={W} />
          <circle cx="13" cy="30" r="5" fill="#F62B54" />
          <circle cx="24" cy="30" r="5" fill="#FFCC00" />
          <circle cx="35" cy="30" r="5" fill="#00CA72" />
          <path d="M8 28l5-12M19 28l5-12" stroke="#F62B54" strokeWidth="0" />
        </svg>
      );
    case "hubspot":
      return (
        <svg viewBox={v} style={s}>
          <circle cx="24" cy="24" r="21" fill={W} />
          <circle cx="26" cy="27" r="7" fill="none" stroke="#FF7A59" strokeWidth="3.500" />
          <path d="M26 20v-7M18 14l6 8M33 18l4-4M20 34l-5 5" stroke="#FF7A59" strokeWidth="3.500" strokeLinecap="round" />
          <circle cx="26" cy="11" r="3" fill="#FF7A59" /><circle cx="15" cy="12" r="3" fill="#FF7A59" /><circle cx="38" cy="13" r="3" fill="#FF7A59" />
        </svg>
      );
    case "shopify":
      return (
        <svg viewBox={v} style={s}>
          <path d="M11 12h26l3 28H8z" fill="#95BF47" />
          <path d="M17 12a7 7 0 0 1 14 0" fill="none" stroke="#5E8E3E" strokeWidth="3.500" />
          <text x="24" y="35" textAnchor="middle" fontSize="20" fontWeight="800" fill={W} fontFamily="Poppins, Arial">S</text>
        </svg>
      );
    case "webhook":
      return (
        <svg viewBox={v} style={s}>
          <circle cx="16" cy="32" r="6" fill="none" stroke="#7AA2FF" strokeWidth="3.500" />
          <circle cx="32" cy="32" r="6" fill="none" stroke="#7AA2FF" strokeWidth="3.500" />
          <circle cx="24" cy="14" r="6" fill="none" stroke="#7AA2FF" strokeWidth="3.500" />
          <path d="M24 20l-6 9M22 32h4M30 26l-4-6" stroke="#7AA2FF" strokeWidth="3.500" strokeLinecap="round" />
        </svg>
      );
    case "home":
      return (
        <svg viewBox={v} style={s}>
          <path d="M6 23L24 7l18 16" fill="none" stroke={W} strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11 21v20h26V21" fill="none" stroke={W} strokeWidth="3.500" strokeLinejoin="round" />
          <rect x="20" y="28" width="8" height="13" rx="1.500" fill={C.blue} />
        </svg>
      );
    case "bell":
      return (
        <svg viewBox={v} style={s}>
          <path d="M12 34V22a12 12 0 0 1 24 0v12l4 4H8z" fill="none" stroke={W} strokeWidth="3.500" strokeLinejoin="round" />
          <path d="M20 42a4 4 0 0 0 8 0" fill="none" stroke={C.blue} strokeWidth="3.500" strokeLinecap="round" />
        </svg>
      );
    case "face":
      return (
        <svg viewBox={v} style={s}>
          <circle cx="24" cy="24" r="17" fill="none" stroke={W} strokeWidth="3.500" />
          <circle cx="18" cy="21" r="2.500" fill={W} /><circle cx="30" cy="21" r="2.500" fill={W} />
          <path d="M17 29c3 4 11 4 14 0" fill="none" stroke={C.blue} strokeWidth="3.500" strokeLinecap="round" />
        </svg>
      );
    case "bottle":
      return (
        <svg viewBox={v} style={s}>
          <rect x="19" y="4" width="10" height="7" rx="2" fill={C.blue} />
          <path d="M20 11h8v5l5 5v19a3 3 0 0 1-3 3H18a3 3 0 0 1-3-3V21l5-5z" fill="none" stroke={W} strokeWidth="3.500" strokeLinejoin="round" />
          <path d="M20 28h8" stroke={C.blue} strokeWidth="3.500" strokeLinecap="round" />
        </svg>
      );
    case "video":
      return (
        <svg viewBox={v} style={s}>
          <rect x="5" y="11" width="28" height="26" rx="5" fill="none" stroke={W} strokeWidth="3.500" />
          <path d="M33 21l10-6v18l-10-6z" fill={C.blue} />
        </svg>
      );
    case "tag":
      return (
        <svg viewBox={v} style={s}>
          <path d="M6 8h18l18 18-14 14L10 22z" fill="none" stroke={W} strokeWidth="3" strokeLinejoin="round" />
          <circle cx="17" cy="17" r="3" fill={C.blue} />
        </svg>
      );
    case "doc":
      return (
        <svg viewBox={v} style={s}>
          <path d="M11 5h18l10 10v28H11z" fill="none" stroke={W} strokeWidth="3" strokeLinejoin="round" />
          <path d="M17 24h14M17 31h14M17 17h6" stroke={C.blue} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "mail":
      return (
        <svg viewBox={v} style={s}>
          <rect x="5" y="10" width="38" height="28" rx="5" fill="none" stroke={W} strokeWidth="3" />
          <path d="M7 14l17 13 17-13" fill="none" stroke={C.blue} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case "gavel":
      return (
        <svg viewBox={v} style={s}>
          <rect x="18" y="7" width="20" height="9" rx="2" fill={W} transform="rotate(45 28 11.500)" />
          <rect x="11" y="17" width="20" height="9" rx="2" fill={W} transform="rotate(45 21 21.500)" />
          <path d="M20 26L9 37" stroke={C.sky} strokeWidth="4.500" strokeLinecap="round" />
          <path d="M8 43h22" stroke={C.sky} strokeWidth="3.500" strokeLinecap="round" />
        </svg>
      );
    case "userplus":
      return (
        <svg viewBox={v} style={s}>
          <circle cx="20" cy="15" r="8" fill={W} />
          <path d="M5 41c0-9 6.500-14 15-14s15 5 15 14z" fill={W} />
          <circle cx="37" cy="33" r="9" fill={C.navy} stroke={C.blue} strokeWidth="2.500" />
          <path d="M37 28v10M32 33h10" stroke={C.blue} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "folder":
      return (
        <svg viewBox={v} style={s}>
          <path d="M4 12a3 3 0 0 1 3-3h12l5 5h17a3 3 0 0 1 3 3v21a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill={C.sky} />
          <path d="M4 20h40v16a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3z" fill={W} opacity="0.92" />
        </svg>
      );
    case "invoice":
      return (
        <svg viewBox={v} style={s}>
          <path d="M10 4h28v40l-5-3-4.500 3-4.500-3-4.500 3-4.500-3-5 3z" fill={W} />
          <path d="M16 15h16M16 22h16" stroke={C.navy2} strokeWidth="3" strokeLinecap="round" />
          <circle cx="32" cy="32" r="5.500" fill={C.blue} />
          <text x="32" y="36" textAnchor="middle" fontSize="9" fontWeight="800" fill={W} fontFamily="Poppins, Arial">$</text>
        </svg>
      );
    case "scale":
      return (
        <svg viewBox={v} style={s}>
          <path d="M24 6v34M14 40h20M10 14h28" stroke={W} strokeWidth="3" strokeLinecap="round" />
          <path d="M10 14l-6 14a6 6 0 0 0 12 0zM38 14l-6 14a6 6 0 0 0 12 0z" fill="none" stroke={W} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case "board":
      return (
        <svg viewBox={v} style={s}>
          <rect x="6" y="8" width="36" height="32" rx="5" fill="none" stroke={W} strokeWidth="3" />
          <path d="M6 18h36M18 18v22" stroke={W} strokeWidth="3" />
          <path d="M24 26h12M24 33h8" stroke={C.blue} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case "search":
      return (
        <svg viewBox={v} style={s}>
          <circle cx="21" cy="21" r="13" fill="none" stroke={W} strokeWidth="3.500" />
          <path d="M31 31l11 11" stroke={C.blue} strokeWidth="4.500" strokeLinecap="round" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox={v} style={s}>
          <path d="M27 3L10 27h11l-3 18 20-26H26z" fill={C.orange} />
        </svg>
      );
    case "chip":
      return (
        <svg viewBox={v} style={s}>
          <rect x="12" y="12" width="24" height="24" rx="5" fill="none" stroke={W} strokeWidth="3" />
          <circle cx="24" cy="24" r="5" fill={C.blue} />
          <path d="M18 5v7M30 5v7M18 36v7M30 36v7M5 18h7M5 30h7M36 18h7M36 30h7" stroke={W} strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
};

// n8n-style mark (self-drawn): three linked circles
export const N8nMark: React.FC<{ size?: number }> = ({ size = 56 }) => (
  <svg viewBox="0 0 60 36" style={{ width: size * 1.6, height: size, display: "block" }}>
    <path d="M13 18h14M33 18c6 0 6-9 14-9M33 18c6 0 6 9 14 9" stroke="#ff6d5a" strokeWidth="4" fill="none" strokeLinecap="round" />
    <circle cx="9" cy="18" r="7" fill="none" stroke="#ff6d5a" strokeWidth="4" />
    <circle cx="50" cy="9" r="6" fill="none" stroke="#ff6d5a" strokeWidth="4" />
    <circle cx="50" cy="27" r="6" fill="none" stroke="#ff6d5a" strokeWidth="4" />
  </svg>
);

// ---------- node tile ----------
export const Tile: React.FC<{
  cx: number; cy: number; size: number; icon: IconName; label?: string; sub?: string;
  appear: number; glow?: number; check?: number; labelSize?: number; labelAbove?: boolean; wide?: number;
}> = ({ cx, cy, size, icon, label, sub, appear, glow = 0, check = 0, labelSize = 22, labelAbove = false, wide = 200 }) => {
  const sc = appear;
  return (
    <div style={{ position: "absolute", left: cx - size / 2, top: cy - size / 2, width: size, height: size, transform: `scale(${sc})`, opacity: Math.min(1, sc * 1.5) }}>
      <div
        style={{
          width: size, height: size, borderRadius: size * 0.26, background: "linear-gradient(145deg,#12296b,#0a1745)",
          border: `3px solid ${glow > 0.05 ? C.cyan : "#2d4d9a"}`,
          boxShadow: `0 0 ${glow * 46}px ${glow * 6}px rgba(70,198,255,${0.6 * glow}), 0 8px 24px rgba(0,0,0,.35)`,
          display: "flex", alignItems: "center", justifyContent: "center",
        }}
      >
        <Icon name={icon} size={size * 0.56} />
      </div>
      {check > 0 && (
        <div style={{ position: "absolute", right: -10, top: -10, width: 34, height: 34, borderRadius: 17, background: C.green, transform: `scale(${check})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg viewBox="0 0 24 24" width="20" height="20"><path d="M5 12.500l4.500 4.500L19 7.500" fill="none" stroke="#06231A" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
      )}
      {label && (
        <div
          style={{
            position: "absolute", left: size / 2 - wide / 2, width: wide, textAlign: "center", fontFamily: FONT, fontWeight: 600, fontSize: labelSize, lineHeight: 1.15, color: C.white, whiteSpace: "pre-line",
            ...(labelAbove ? { bottom: size + 10 } : { top: size + 10 }),
          }}
        >
          {label}
          {sub && <div style={{ fontWeight: 600, fontSize: labelSize - 4, color: C.sky, opacity: 0.8, marginTop: 2 }}>{sub}</div>}
        </div>
      )}
    </div>
  );
};

export const CtaBar: React.FC<{ frame: number; word: string; kw: string; tail?: string; top: number; start?: number }> = ({ frame, word, kw, tail = "to get template", top, start = 18 }) => {
  const a = popS(frame, start);
  const n = word.length + kw.length + tail.length + 4;
  const fs = n >= 36 ? 32 : n >= 30 ? 36 : 40;
  return (
    <div style={{ position: "absolute", left: 60, top, width: 960, height: 130, borderRadius: 65, background: "rgba(5,8,32,.85)", border: `3px solid ${C.cyan}`, boxShadow: `0 0 ${20 + 12 * Math.sin(frame / 6)}px rgba(70,198,255,.6)`, display: "flex", alignItems: "center", justifyContent: "center", gap: 20, transform: `scale(${a})`, fontFamily: FONT, fontWeight: 700, fontSize: fs, whiteSpace: "nowrap", color: C.white }}>
      <div style={{ width: 70, height: 70, borderRadius: 35, background: C.blue, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
        <svg viewBox="0 0 48 48" width="38" height="38"><path d="M8 10h32a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H24l-9 8v-8H8a3 3 0 0 1-3-3V13a3 3 0 0 1 3-3z" fill="none" stroke="#fff" strokeWidth="3.500" strokeLinejoin="round" /></svg>
      </div>
      <span>
        {word} <span style={{ color: C.cyan }}>“{kw}”</span>{tail ? ` ${tail}` : ""}
      </span>
    </div>
  );
};


// ---------- data-transfer effects ----------
// Little data packets with a glowing trail travelling along a path function.
export const Packets: React.FC<{
  at: (t: number) => Pt; f: number; start: number; end: number; n?: number; period?: number;
  r?: number; color?: string; trail?: string; reverse?: boolean; o?: number;
}> = ({ at, f, start, end, n = 3, period = 44, r = 6, color = C.white, trail = C.cyan, reverse = false, o = 1 }) => {
  if (f < start || f > end) return null;
  const fadeIO = Math.min(1, (f - start) / 8, (end - f) / 8);
  const out: React.ReactNode[] = [];
  for (let i = 0; i < n; i++) {
    const ph = ((((f - start) / period - i / n) % 1) + 1) % 1;
    for (let k = 4; k >= 0; k--) {
      const tt = reverse ? 1 - (ph - k * 0.028) : ph - k * 0.028;
      if (tt < 0 || tt > 1) continue;
      const p = at(Math.min(1, Math.max(0, reverse ? 1 - (ph - k * 0.028) : tt)));
      const sz = k === 0 ? r : r * (1 - k * 0.16);
      out.push(
        <rect key={`${i}-${k}`} x={p[0] - sz} y={p[1] - sz} width={sz * 2} height={sz * 2} rx={sz * 0.4}
          fill={k === 0 ? color : trail} opacity={(k === 0 ? 1 : 0.5 - k * 0.09) * fadeIO * o}
          transform={`rotate(45 ${p[0]} ${p[1]})`} />
      );
      if (k === 0) out.push(<circle key={`g${i}`} cx={p[0]} cy={p[1]} r={r * 2.6} fill={trail} opacity={0.22 * fadeIO * o} />);
    }
  }
  return <>{out}</>;
};

// Ring + spark burst, e.g. when data arrives at a node.
export const Burst: React.FC<{ x: number; y: number; f: number; t0: number; color?: string; size?: number; sparks?: number }> = ({ x, y, f, t0, color = C.cyan, size = 70, sparks = 10 }) => {
  const a = f - t0;
  if (a < 0 || a > 22) return null;
  const k = a / 22;
  return (
    <g opacity={1 - k}>
      <circle cx={x} cy={y} r={size * 0.35 + size * k} fill="none" stroke={color} strokeWidth={4 * (1 - k) + 1} />
      {Array.from({ length: sparks }).map((_, i) => {
        const ang = (i / sparks) * Math.PI * 2 + 0.3;
        const d = size * (0.5 + 1.1 * k);
        return <circle key={i} cx={x + Math.cos(ang) * d} cy={y + Math.sin(ang) * d} r={4 * (1 - k) + 1.5} fill={i % 2 ? C.white : color} />;
      })}
    </g>
  );
};

// Firework: bigger, multi-colour burst.
export const Firework: React.FC<{ x: number; y: number; f: number; t0: number; hue: string; size?: number }> = ({ x, y, f, t0, hue, size = 190 }) => {
  const a = f - t0;
  if (a < 0 || a > 34) return null;
  const k = a / 34, e = 1 - Math.pow(1 - k, 3);
  return (
    <g opacity={Math.max(0, 1 - k * k)}>
      {Array.from({ length: 22 }).map((_, i) => {
        const ang = (i / 22) * Math.PI * 2;
        const d = size * e * (0.7 + 0.3 * ((i * 7) % 3) / 2);
        const px = x + Math.cos(ang) * d, py = y + Math.sin(ang) * d + 30 * k * k * 3;
        return (
          <g key={i}>
            <circle cx={px} cy={py} r={5 * (1 - k) + 1.5} fill={i % 3 === 0 ? C.white : hue} />
            <line x1={px} y1={py} x2={x + Math.cos(ang) * d * 0.82} y2={y + Math.sin(ang) * d * 0.82 + 24 * k * k * 3} stroke={hue} strokeWidth={2.5 * (1 - k)} opacity={0.6} />
          </g>
        );
      })}
    </g>
  );
};

// Drifting background particles.
export const Particles: React.FC<{ f: number; n?: number; top?: number; height?: number }> = ({ f, n = 34, top = 0, height = 1920 }) => (
  <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
    {Array.from({ length: n }).map((_, i) => {
      const x = (i * 211 + Math.sin(f / 40 + i) * 26) % 1080;
      const y = top + (height - ((f * (0.7 + (i % 5) * 0.35) + i * 97) % height));
      return <circle key={i} cx={x} cy={y} r={1.5 + (i % 3)} fill={i % 4 === 0 ? C.cyan : C.white} opacity={0.12 + 0.16 * ((i % 5) / 5)} />;
    })}
  </svg>
);
