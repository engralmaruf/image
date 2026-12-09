import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Bed, Bg, Burst, C, CtaBar, FONT, Footer, Icon, IconName, Packets, Particles, Sfx, clamp, fade, popS, useFonts } from "./kit";

// Reel 57: "Law Firm Full Business workflow" (6 workflow lanes). Step names in the original are too small to read,
// so steps are drawn as unlabeled icons; only the lane titles are real.
const LANES: { t: string; color: string; steps: IconName[] }[] = [
  { t: "Client Onboarding", color: "#46c6ff", steps: ["chat", "doc", "userplus", "sheets", "invoice", "mail", "calendar"] },
  { t: "Billing & Invoicing", color: "#ff6d9a", steps: ["webhook", "sheets", "invoice", "doc", "mail", "board", "bell", "gmail"] },
  { t: "Employee Onboarding", color: "#34d17a", steps: ["userplus", "doc", "calendar", "mail", "folder", "chat", "slack"] },
  { t: "Document Translation", color: "#8aa0ff", steps: ["folder", "doc", "globe", "openai", "doc", "mail"] },
  { t: "Compliance & Deadline Reminders", color: "#c77dff", steps: ["calendar", "bell", "doc", "mail", "board", "bolt", "chat"] },
  { t: "Client Feedback Collection", color: "#ffb84d", steps: ["mail", "chat", "board", "sheets", "bolt"] },
];
const LH = 176, L0 = 360, GAP = 14;

export const LanesReel: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Bg />
      <Particles f={f} n={36} />
      <Bed vol={0.09} />
      <Sfx at={2} name="swish" vol={0.25} />

      <div style={{ position: "absolute", left: 0, top: 110, width: 1080, textAlign: "center", opacity: fade(f, 0, 14), transform: `translateY(${(1 - fade(f, 0, 14)) * -30}px)` }}>
        <div style={{ fontWeight: 800, fontSize: 74, lineHeight: 1.12, color: C.white }}>Law Firm Full Business</div>
        <div style={{ fontWeight: 800, fontSize: 92, lineHeight: 1.05, color: C.cyan }}>workflow</div>
      </div>

      {LANES.map((ln, li) => {
        const y = L0 + li * (LH + GAP);
        const at = 12 + li * 12;
        const a = fade(f, at, at + 14);
        const n = ln.steps.length;
        const sx = (i: number) => 90 + (i * (900 - 90)) / (n - 1);
        const cy = LH - 62;
        const run = 104 + li * 24; // orb runs along this lane
        const dur = 46;
        const orb = interpolate(f, [run, run + dur], [0, 1], clamp);
        const laneGlow = interpolate(f, [run - 6, run, run + dur + 10, run + dur + 40], [0, 1, 1, 0.3], clamp);
        const path = (t: number): [number, number] => [sx(0) + (sx(n - 1) - sx(0)) * t, y + cy];
        return (
          <React.Fragment key={ln.t}>
            <div style={{ position: "absolute", left: 40, top: y + (1 - a) * 22, width: 1000, height: LH, borderRadius: 28, opacity: a, background: "rgba(8,22,78,.82)", border: `2.5px solid ${laneGlow > 0.2 ? ln.color : "#2d4d9a"}`, boxShadow: `0 0 ${laneGlow * 34}px ${ln.color}66` }}>
              <div style={{ position: "absolute", left: 22, top: 14, display: "flex", alignItems: "center", gap: 12, fontWeight: 700, fontSize: 31, color: C.white }}>
                <div style={{ width: 16, height: 16, borderRadius: 8, background: ln.color }} />
                {ln.t}
              </div>
            </div>
            <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }} opacity={a}>
              <line x1={sx(0) + 40} y1={y + cy} x2={sx(n - 1) - 40} y2={y + cy} stroke={ln.color} strokeWidth={4} opacity={0.5} />
              <line x1={sx(0) + 40} y1={y + cy} x2={sx(n - 1) - 40} y2={y + cy} stroke={C.white} strokeWidth={3} strokeDasharray="6 24" strokeDashoffset={-f * 2} opacity={0.5} />
              <Packets at={path} f={f} start={at + 20} end={300} n={2} period={60 + li * 5} r={5} o={0.75} trail={ln.color} />
              {f >= run && f <= run + dur + 4 && (
                <g>
                  <circle cx={path(orb)[0]} cy={path(orb)[1]} r={34} fill={ln.color} opacity={0.3} />
                  <circle cx={path(orb)[0]} cy={path(orb)[1]} r={13} fill={C.white} />
                </g>
              )}
              {ln.steps.map((_, i) => <Burst key={i} x={sx(i)} y={y + cy} f={f} t0={Math.round(run + (i / (n - 1)) * dur)} size={40} sparks={6} color={ln.color} />)}
            </svg>
            {ln.steps.map((ic, i) => {
              const sa = popS(f, at + 6 + i * 3);
              const hit = Math.round(run + (i / (n - 1)) * dur);
              const g = interpolate(f, [hit, hit + 5, hit + 26], [0, 1, 0.15], clamp);
              return (
                <div key={i} style={{ position: "absolute", left: sx(i) - 38, top: y + cy - 38, width: 76, height: 76, borderRadius: 20, transform: `scale(${sa})`, background: "linear-gradient(145deg,#12296b,#0a1745)", border: `2.5px solid ${g > 0.3 ? ln.color : "#2d4d9a"}`, boxShadow: `0 0 ${g * 28}px ${ln.color}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon name={ic} size={44} />
                </div>
              );
            })}
          </React.Fragment>
        );
      })}

      <CtaBar frame={f} word="Comment" kw="Law" tail="to get detail" top={1570} start={30} />
      <Footer />

      {LANES.map((_, li) => <Sfx key={`a${li}`} at={12 + li * 12} name="pop" vol={0.3} />)}
      {LANES.map((l, li) => {
        const run = 104 + li * 24;
        return [0, 1, 2, 3].map((k) => <Sfx key={`${li}-${k}`} at={run + k * 12} name="tick" vol={0.18} />);
      })}
      <Sfx at={30} name="click" vol={0.35} />
      <Sfx at={226} name="thump" vol={0.35} />
    </AbsoluteFill>
  );
};
