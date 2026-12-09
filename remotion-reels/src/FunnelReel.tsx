import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Bed, Burst, FONT, Icon, IconName, Packets, Sfx, clamp, edge, fade, popS, useFonts } from "./kit";

// Reel 74: "Online Fitness Coach Sales Funnel" (light brand look).
const INK = "#0B0F1A", BLUE = "#2E9BFF", GREEN = "#16A34A";
const cards: { n: string; t: string; sub?: string; icon: IconName; x: number; y: number }[] = [
  { n: "01", t: "Facebook\nReel Ad", icon: "video", x: 60, y: 760 },
  { n: "02", t: "Lead Form", icon: "doc", x: 305, y: 760 },
  { n: "03", t: "Chatbot", icon: "chat", x: 550, y: 760 },
  { n: "04", t: "Email +\nFree Guide", icon: "mail", x: 795, y: 760 },
  { n: "05", t: "AI Sort + CRM", icon: "memory", x: 60, y: 1030 },
  { n: "06", t: "Personalized\nWelcome Email", icon: "mail", x: 395, y: 1030 },
  { n: "07", t: "Booking Link", sub: "(only if interested)", icon: "calendar", x: 730, y: 1030 },
];
const CW = 225, CH = 230;
const AGENT: [number, number] = [540, 520];

export const FunnelReel: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  const hit = (i: number) => 96 + i * 18;
  const finalAt = 96 + 7 * 18;

  const cardTop = (i: number): [number, number] => [cards[i].x + CW / 2, cards[i].y];
  const edgesDown = cards.slice(0, 4).map((_, i) => edge([AGENT[0], 625], cardTop(i), true));
  // row 2 gets fed from the agent trunk through the row-1 gaps
  const edgesRow2 = cards.slice(4).map((_, k) => edge([AGENT[0], 625], [cards[4 + k].x + CW / 2, cards[4 + k].y], true));
  const toFinal = cards.slice(4).map((c) => edge([c.x + CW / 2, c.y + CH], [540, 1330], true));

  return (
    <AbsoluteFill style={{ fontFamily: FONT, background: "linear-gradient(180deg,#FFFFFF 0%,#EAF6FF 35%,#BFE3FF 72%,#8CCBFF 100%)" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "radial-gradient(rgba(46,155,255,.22) 2px, transparent 2.2px)", backgroundSize: "48px 48px" }} />
      <Bed vol={0.08} />
      <Sfx at={2} name="swish" vol={0.2} />

      <div style={{ position: "absolute", left: 0, top: 92, width: 1080, textAlign: "center", fontWeight: 700, fontSize: 26, letterSpacing: 4, color: BLUE, opacity: fade(f, 0, 12) }}>MARUF AI AUTOMATION EXPERT</div>
      <div style={{ position: "absolute", left: 0, top: 150, width: 1080, textAlign: "center", opacity: fade(f, 2, 16), transform: `translateY(${(1 - fade(f, 2, 16)) * -24}px)` }}>
        <div style={{ fontWeight: 700, fontSize: 84, lineHeight: 1.08, color: INK }}>Online Fitness Coach</div>
        <div style={{ fontWeight: 700, fontSize: 84, lineHeight: 1.08, color: BLUE }}>Sales Funnel</div>
      </div>

      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {[...edgesDown, ...edgesRow2].map((e, i) => {
          const vis = fade(f, 36 + i * 3, 50 + i * 3);
          return (
            <g key={i}>
              <path d={e.d} stroke={BLUE} strokeWidth={3.5} fill="none" strokeDasharray="3 12" strokeLinecap="round" opacity={0.65 * vis} />
              <Packets at={e.at} f={f} start={60 + i * 3} end={300} n={1} period={52} r={6} color={BLUE} trail={BLUE} o={0.9} />
            </g>
          );
        })}
        {toFinal.map((e, i) => (
          <g key={i}>
            <path d={e.d} stroke={BLUE} strokeWidth={3.5} fill="none" strokeDasharray="3 12" strokeLinecap="round" opacity={0.6 * fade(f, 70, 84)} />
            <Packets at={e.at} f={f} start={110 + i * 6} end={300} n={1} period={46} r={6} color={BLUE} trail={BLUE} o={0.9} />
          </g>
        ))}
        {cards.map((c, i) => <Burst key={i} x={c.x + CW / 2} y={c.y + CH / 2} f={f} t0={hit(i)} size={90} sparks={10} color={BLUE} />)}
        <Burst x={540} y={1385} f={f} t0={finalAt} size={150} sparks={14} color={GREEN} />
      </svg>

      {/* AI sales agent */}
      <div style={{ position: "absolute", left: AGENT[0] - 105, top: AGENT[1] - 105, width: 210, height: 210, borderRadius: 40, background: `linear-gradient(160deg,#4FB0FF,${BLUE})`, boxShadow: `0 14px 40px rgba(46,155,255,.45), 0 0 ${24 + 14 * Math.sin(f / 7)}px rgba(46,155,255,.6)`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, transform: `scale(${popS(f, 14)})` }}>
        <Icon name="robot" size={104} />
        <div style={{ fontWeight: 700, fontSize: 28, color: "#fff" }}>AI Sales Agent</div>
      </div>

      {cards.map((c, i) => {
        const a = popS(f, 30 + i * 6);
        const g = interpolate(f, [hit(i), hit(i) + 5, hit(i) + 30], [0, 1, 0], clamp);
        return (
          <div key={i} style={{ position: "absolute", left: c.x, top: c.y, width: CW, height: CH, transform: `scale(${a})`, opacity: Math.min(1, a * 1.4), borderRadius: 26, background: "#fff", border: `4px solid ${g > 0.15 ? BLUE : "rgba(46,155,255,.18)"}`, boxShadow: `0 10px 28px rgba(20,60,120,.14), 0 0 ${g * 40}px rgba(46,155,255,.65)`, padding: "14px 16px", boxSizing: "border-box", textAlign: "center" }}>
            <div style={{ textAlign: "left", fontWeight: 700, fontSize: 22, color: BLUE }}>{c.n}</div>
            <div style={{ display: "flex", justifyContent: "center", marginTop: 4, filter: "drop-shadow(0 0 0 #000)" }}>
              <div style={{ width: 84, height: 84, borderRadius: 22, background: "linear-gradient(145deg,#12296b,#0a1745)", display: "flex", alignItems: "center", justifyContent: "center" }}><Icon name={c.icon} size={50} /></div>
            </div>
            <div style={{ marginTop: 10, fontWeight: 700, fontSize: 28, color: INK, lineHeight: 1.1, whiteSpace: "pre-line" }}>{c.t}</div>
            {c.sub && <div style={{ fontWeight: 600, fontSize: 20, color: "#5b6b86" }}>{c.sub}</div>}
          </div>
        );
      })}

      {/* result pill */}
      {(() => {
        const a = popS(f, 84);
        const g = interpolate(f, [finalAt, finalAt + 6, finalAt + 40], [0, 1, 0.8], clamp);
        return (
          <div style={{ position: "absolute", left: 190, top: 1330, width: 700, height: 110, transform: `scale(${a})`, borderRadius: 24, background: "#fff", border: `5px solid ${g > 0.2 ? GREEN : "rgba(46,155,255,.18)"}`, boxShadow: `0 10px 28px rgba(20,60,120,.14), 0 0 ${g * 40}px rgba(22,163,74,.6)`, display: "flex", alignItems: "center", justifyContent: "center", gap: 18, fontWeight: 700, fontSize: 38, color: INK }}>
            <div style={{ width: 50, height: 50, borderRadius: 25, background: GREEN, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <svg viewBox="0 0 24 24" width="30" height="30"><path d="M5 12.500l4.500 4.500L19 7.500" fill="none" stroke="#fff" strokeWidth="3.500" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            Booked Call → Paying Client
          </div>
        );
      })()}

      {/* CTA */}
      <div style={{ position: "absolute", left: 90, top: 1560, width: 900, height: 120, borderRadius: 60, background: BLUE, color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 42, boxShadow: `0 12px 34px rgba(46,155,255,.5), 0 0 ${16 + 10 * Math.sin(f / 6)}px rgba(46,155,255,.6)`, transform: `scale(${popS(f, 40)})` }}>
        Comment “fitness” to get template
      </div>

      {cards.map((_, i) => <Sfx key={`p${i}`} at={30 + i * 6} name="pop" vol={0.28} />)}
      {cards.map((_, i) => <Sfx key={`h${i}`} at={hit(i)} name="tick" vol={0.3} />)}
      <Sfx at={14} name="pop" vol={0.4} />
      <Sfx at={40} name="click" vol={0.35} />
      <Sfx at={finalAt} name="pop" vol={0.5} />
      <Sfx at={226} name="thump" vol={0.3} />
    </AbsoluteFill>
  );
};
