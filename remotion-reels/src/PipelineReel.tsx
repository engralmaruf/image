import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Bed, Bg, Burst, C, CtaBar, FONT, Footer, Icon, IconName, Packets, Particles, Seg, SegLine, Sfx, clamp, edge, fade, popS, useFonts } from "./kit";

// Reel 40: "Social Media" content pipeline (idea -> calendar -> agent -> 5 AI tools -> combine -> published).
type N = { id: string; x: number; y: number; w: number; h: number; icon: IconName; label: string; sub?: string; accent: string; at: number; act: number };

const Social: React.FC<{ kind: "ig" | "tt" | "yt" | "x"; size: number }> = ({ kind, size }) => {
  const v = "0 0 48 48";
  const st = { width: size, height: size, display: "block" } as const;
  if (kind === "ig") return <Icon name="instagram" size={size} />;
  if (kind === "tt")
    return (
      <svg viewBox={v} style={st}><rect x="4" y="4" width="40" height="40" rx="11" fill="#0b0b0f" /><path d="M26 11v18a5 5 0 1 1-5-5" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" /><path d="M26 11c1 4 4 6 8 6" fill="none" stroke="#25f4ee" strokeWidth="4" strokeLinecap="round" /></svg>
    );
  if (kind === "yt")
    return (
      <svg viewBox={v} style={st}><rect x="3" y="10" width="42" height="28" rx="9" fill="#ff2d2d" /><path d="M20 17l11 7-11 7z" fill="#fff" /></svg>
    );
  return (
    <svg viewBox={v} style={st}><rect x="4" y="4" width="40" height="40" rx="11" fill="#0b0b0f" /><path d="M14 13l20 22M34 13L14 35" stroke="#fff" strokeWidth="4" strokeLinecap="round" /></svg>
  );
};

const nodes: N[] = [
  { id: "trig", x: 270, y: 340, w: 540, h: 112, icon: "bolt", label: "New Content Idea", sub: "Trigger", accent: "#ffa94d", at: 10, act: 52 },
  { id: "cal", x: 270, y: 520, w: 540, h: 112, icon: "sheets", label: "Content Calendar", sub: "Google Sheet", accent: "#34d17a", at: 22, act: 80 },
  { id: "agent", x: 250, y: 700, w: 580, h: 130, icon: "robot", label: "Social Media Agent", sub: "AI Agent", accent: "#46c6ff", at: 34, act: 108 },
  { id: "chat", x: 50, y: 930, w: 184, h: 160, icon: "openai", label: "ChatGPT", sub: "Hooks", accent: "#34d17a", at: 50, act: 134 },
  { id: "claude", x: 246, y: 930, w: 184, h: 160, icon: "claude", label: "Claude", sub: "Script Writer", accent: "#ff7a59", at: 56, act: 138 },
  { id: "veo", x: 442, y: 930, w: 184, h: 160, icon: "video", label: "Veo 3", sub: "Video Generation", accent: "#4d9bff", at: 62, act: 142 },
  { id: "kling", x: 638, y: 930, w: 184, h: 160, icon: "video", label: "Kling", sub: "Video Generation", accent: "#a98bff", at: 68, act: 146 },
  { id: "seed", x: 834, y: 930, w: 184, h: 160, icon: "video", label: "Seedance", sub: "Video Generation", accent: "#ff6fa6", at: 74, act: 150 },
  { id: "merge", x: 330, y: 1180, w: 420, h: 112, icon: "webhook", label: "Combine Assets", sub: "Merge", accent: "#9fb4d6", at: 86, act: 184 },
  { id: "pub", x: 270, y: 1350, w: 540, h: 124, icon: "globe", label: "Social Media", sub: "Published", accent: "#46c6ff", at: 98, act: 218 },
];
const byId = (id: string) => nodes.find((n) => n.id === id)!;
const top = (n: N): [number, number] => [n.x + n.w / 2, n.y];
const bot = (n: N): [number, number] => [n.x + n.w / 2, n.y + n.h];

const edges: { a: N; b: N; ea: [number, number]; eb: [number, number]; start: number }[] = [
  { a: byId("trig"), b: byId("cal"), ea: bot(byId("trig")), eb: top(byId("cal")), start: 52 },
  { a: byId("cal"), b: byId("agent"), ea: bot(byId("cal")), eb: top(byId("agent")), start: 80 },
  ...["chat", "claude", "veo", "kling", "seed"].map((id, i) => ({ a: byId("agent"), b: byId(id), ea: [440 + i * 40, 830] as [number, number], eb: top(byId(id)), start: 108 + i * 4 })),
  ...["chat", "claude", "veo", "kling", "seed"].map((id, i) => ({ a: byId(id), b: byId("merge"), ea: bot(byId(id)), eb: [470 + i * 35, 1180] as [number, number], start: 134 + i * 4 })),
  { a: byId("merge"), b: byId("pub"), ea: bot(byId("merge")), eb: top(byId("pub")), start: 184 },
];

export const PipelineReel: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  const title: Seg[][] = [[{ t: "Comment " }, { t: "“Social Media”", c: "orange" }], [{ t: "To Get Template" }]];
  const burst = interpolate(f, [220, 232, 300], [0, 1, 0.55], clamp);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Bg />
      <Particles f={f} n={44} />
      <Bed vol={0.09} />
      <Sfx at={2} name="swish" vol={0.25} />

      <div style={{ position: "absolute", left: 0, top: 120, width: 1080, textAlign: "center", opacity: fade(f, 0, 14), transform: `translateY(${(1 - fade(f, 0, 14)) * -30}px)` }}>
        {title.map((ln, i) => (
          <div key={i} style={{ fontWeight: 800, fontSize: 70, lineHeight: 1.15, color: C.white }}><SegLine line={ln} /></div>
        ))}
      </div>

      {/* golden burst behind the published card */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        <defs><radialGradient id="gold"><stop offset="0" stopColor="#ffd34d" stopOpacity=".9" /><stop offset="1" stopColor="#ffd34d" stopOpacity="0" /></radialGradient></defs>
        {burst > 0 && (
          <g opacity={burst * 0.9}>
            <circle cx={540} cy={1412} r={380 * burst} fill="url(#gold)" />
            {Array.from({ length: 26 }).map((_, i) => {
              const a = (i / 26) * Math.PI * 2 + f / 90;
              return <line key={i} x1={540 + Math.cos(a) * 180} y1={1412 + Math.sin(a) * 180} x2={540 + Math.cos(a) * (300 + 120 * ((i * 5) % 3)) * burst} y2={1412 + Math.sin(a) * (300 + 120 * ((i * 5) % 3)) * burst} stroke="#ffd34d" strokeWidth={4} strokeLinecap="round" opacity={0.7} />;
            })}
          </g>
        )}

        {/* edges */}
        {edges.map((e, i) => {
          const ed = edge(e.ea, e.eb, true);
          const vis = fade(f, e.start - 30, e.start - 14);
          return (
            <g key={i}>
              <path d={ed.d} stroke={C.cyan} strokeWidth={4} fill="none" opacity={0.55 * vis} />
              <path d={ed.d} stroke={C.white} strokeWidth={3} fill="none" strokeDasharray="6 24" strokeDashoffset={-f * 2.2} opacity={0.5 * vis} />
              <Packets at={ed.at} f={f} start={e.start} end={300} n={2} period={34} r={6} />
            </g>
          );
        })}
        {nodes.map((n) => <Burst key={n.id} x={n.x + n.w / 2} y={n.y + n.h / 2} f={f} t0={n.act} size={n.w > 300 ? 120 : 70} color={n.accent} />)}
      </svg>

      {/* nodes */}
      {nodes.map((n) => {
        const a = popS(f, n.at);
        const g = interpolate(f, [n.act, n.act + 6, n.act + 40], [0, 1, 0.25], clamp);
        const small = n.w < 250;
        return (
          <div key={n.id} style={{ position: "absolute", left: n.x, top: n.y, width: n.w, height: n.h, transform: `scale(${a})`, opacity: Math.min(1, a * 1.5), borderRadius: 26, background: "linear-gradient(145deg,#12296b,#0a1745)", border: `3px solid ${g > 0.15 ? n.accent : "#2d4d9a"}`, boxShadow: `0 0 ${g * 44}px ${n.accent}88`, display: "flex", flexDirection: small ? "column" : "row", alignItems: "center", justifyContent: "center", gap: small ? 6 : 22, padding: 10, boxSizing: "border-box", textAlign: small ? "center" : "left" }}>
            <Icon name={n.icon} size={small ? 62 : n.id === "agent" ? 84 : 66} />
            <div>
              <div style={{ fontWeight: 700, fontSize: small ? 28 : n.id === "agent" ? 42 : 38, color: C.white, lineHeight: 1.1 }}>{n.label}</div>
              {n.sub && <div style={{ fontWeight: 600, fontSize: small ? 19 : 25, color: C.sky, opacity: 0.85 }}>{n.sub}</div>}
            </div>
          </div>
        );
      })}

      {/* social icons under the published card */}
      <div style={{ position: "absolute", left: 0, top: 1490, width: 1080, display: "flex", justifyContent: "center", gap: 26 }}>
        {(["ig", "tt", "yt", "x"] as const).map((k, i) => (
          <div key={k} style={{ transform: `scale(${popS(f, 226 + i * 5)})` }}><Social kind={k} size={66} /></div>
        ))}
      </div>

      <CtaBar frame={f} word="Comment" kw="SOCIAL" tail="to get this template" top={1590} start={30} />
      <Footer />

      {nodes.map((n) => <Sfx key={`p${n.id}`} at={n.at} name="pop" vol={0.3} />)}
      {nodes.map((n) => <Sfx key={`t${n.id}`} at={n.act} name="tick" vol={0.3} />)}
      <Sfx at={30} name="click" vol={0.35} />
      <Sfx at={220} name="thump" vol={0.45} />
      {[0, 1, 2, 3].map((i) => <Sfx key={i} at={226 + i * 5} name="pop" vol={0.25} />)}
    </AbsoluteFill>
  );
};
