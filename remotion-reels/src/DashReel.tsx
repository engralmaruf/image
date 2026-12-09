import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Bed, Bg, C, CtaBar, Dot, DUR, FONT, Footer, Icon, IconName, Pt, Sfx, clamp, ease, fade, popS, useFonts } from "./kit";

// Reel 21: "CUSTOMER SUPPORT AGENT · REPLIES 24/7" dashboard. Numbers are decorative ("Illustrative example").
const CH: { icon: IconName; at: Pt; name: string }[] = [
  { icon: "gmail", at: [270, 60], name: "Email" },
  { icon: "telegram", at: [70, 190], name: "Telegram" },
  { icon: "whatsapp", at: [470, 190], name: "WhatsApp" },
  { icon: "instagram", at: [130, 360], name: "Instagram" },
  { icon: "facebook", at: [410, 360], name: "Facebook" },
];
const HUB: Pt = [270, 215];
const SKILLS = ["After-hours reply", "24/7 coverage", "FAQ answers", "Order status", "Booking links", "Human handoff"];

export const DashReel: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  const count = Math.round(248 * interpolate(f, [40, 200], [0, 1], { ...clamp, easing: ease }));
  const ring = count / 248;
  const R = 105, circ = 2 * Math.PI * R;

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Bg />
      <Bed vol={0.09} />
      <Sfx at={2} name="swish" vol={0.25} />

      {/* title */}
      <div style={{ position: "absolute", left: 0, top: 100, width: 1080, textAlign: "center", opacity: fade(f, 0, 14), transform: `translateY(${(1 - fade(f, 0, 14)) * -26}px)` }}>
        <div style={{ fontWeight: 800, fontSize: 74, color: C.white, letterSpacing: 2, lineHeight: 1.05 }}>CUSTOMER SUPPORT</div>
        <div style={{ fontWeight: 800, fontSize: 168, color: C.blue, lineHeight: 0.95, textShadow: "0 0 40px rgba(46,155,255,.55)" }}>AGENT</div>
        <div style={{ display: "inline-block", marginTop: 14, background: "rgba(5,8,32,.8)", border: `3px solid ${C.cyan}`, borderRadius: 40, padding: "6px 34px", fontWeight: 800, fontSize: 46, color: C.cyan, opacity: fade(f, 10, 24) }}>REPLIES 24/7</div>
      </div>

      {/* panel */}
      <div style={{ position: "absolute", left: 40, top: 610, width: 1000, height: 900, borderRadius: 36, background: "rgba(5,8,32,.72)", border: "1.5px solid rgba(255,255,255,.2)", overflow: "hidden", opacity: fade(f, 6, 20) }}>
        {/* network */}
        <svg width={1000} height={470} style={{ position: "absolute", left: 20, top: 20 }}>
          <circle cx={HUB[0]} cy={HUB[1]} r={90 + 6 * Math.sin(f / 9)} fill="none" stroke={C.cyan} strokeWidth={2} opacity={0.25} />
          {CH.map((c, i) => (
            <line key={i} x1={HUB[0]} y1={HUB[1]} x2={c.at[0]} y2={c.at[1] + 40} stroke={C.cyan} strokeWidth={3} strokeDasharray="8 10" opacity={fade(f, 34 + i * 6, 44 + i * 6) * 0.8} />
          ))}
          {f > 80 && CH.map((c, i) => {
            const t = ((f - 80 + i * 14) % 54) / 36;
            const out = i % 2 === 0;
            const a: Pt = [c.at[0], c.at[1] + 40];
            const p: Pt = out ? [a[0] + (HUB[0] - a[0]) * t, a[1] + (HUB[1] - a[1]) * t] : [HUB[0] + (a[0] - HUB[0]) * t, HUB[1] + (a[1] - HUB[1]) * t];
            return t < 1 ? <Dot key={i} p={p} r={7} /> : null;
          })}
        </svg>
        <div style={{ position: "absolute", left: 20 + HUB[0] - 62, top: 20 + HUB[1] - 62, width: 124, height: 124, borderRadius: 62, background: "#12296b", border: `4px solid ${C.cyan}`, boxShadow: `0 0 ${24 + 14 * Math.sin(f / 7)}px rgba(70,198,255,.7)`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${popS(f, 18)})` }}>
          <Icon name="robot" size={76} />
        </div>
        {CH.map((c, i) => (
          <div key={i} style={{ position: "absolute", left: 20 + c.at[0] - 40, top: 20 + c.at[1] - 40 + 40, width: 80, textAlign: "center", transform: `scale(${popS(f, 30 + i * 6)})` }}>
            <div style={{ width: 80, height: 80 }}><Icon name={c.icon} size={80} /></div>
          </div>
        ))}

        {/* live feed bars */}
        <div style={{ position: "absolute", left: 590, top: 26, width: 380 }}>
          <div style={{ fontWeight: 700, fontSize: 22, color: C.sky, letterSpacing: 2 }}>LIVE TICKET FEED</div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 6, height: 120, marginTop: 12 }}>
            {Array.from({ length: 24 }).map((_, i) => (
              <div key={i} style={{ flex: 1, height: 14 + 100 * Math.abs(Math.sin(f / 6 + i * 0.7) * Math.cos(f / 13 + i * 0.3)), borderRadius: 4, background: C.blue, opacity: fade(f, 40, 56) }} />
            ))}
          </div>
          <div style={{ fontWeight: 700, fontSize: 22, color: C.sky, letterSpacing: 2, marginTop: 26 }}>TICKETS BY CHANNEL</div>
          {CH.map((c, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginTop: 10 }}>
              <div style={{ width: 120, fontWeight: 600, fontSize: 21, color: C.white }}>{c.name}</div>
              <div style={{ flex: 1, height: 14, borderRadius: 7, background: "#12296b" }}>
                <div style={{ width: `${(30 + ((i * 37) % 60)) * fade(f, 50 + i * 6, 90 + i * 6)}%`, height: 14, borderRadius: 7, background: C.cyan }} />
              </div>
            </div>
          ))}
        </div>

        {/* ring counter */}
        <div style={{ position: "absolute", left: 40, top: 520, width: 290, height: 290, opacity: fade(f, 36, 50) }}>
          <svg width={290} height={290}>
            <circle cx={145} cy={145} r={R} fill="none" stroke="#12296b" strokeWidth={26} />
            <circle cx={145} cy={145} r={R} fill="none" stroke={C.blue} strokeWidth={26} strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - ring * 0.85)} transform="rotate(-90 145 145)" />
          </svg>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
            <div style={{ fontWeight: 800, fontSize: 84, color: C.white, lineHeight: 1 }}>{count}</div>
            <div style={{ fontWeight: 700, fontSize: 22, color: C.sky, letterSpacing: 3 }}>TICKETS</div>
          </div>
        </div>

        {/* skills */}
        <div style={{ position: "absolute", left: 380, top: 510, width: 590 }}>
          <div style={{ fontWeight: 700, fontSize: 22, color: C.sky, letterSpacing: 2, marginBottom: 6 }}>AGENT SKILLS · STATUS</div>
          {SKILLS.map((s, i) => {
            const on = fade(f, 90 + i * 14, 100 + i * 14);
            return (
              <div key={s} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", height: 48, borderBottom: "1.5px solid rgba(255,255,255,.12)", fontWeight: 600, fontSize: 27, color: C.white }}>
                {s}
                <div style={{ width: 70, height: 34, borderRadius: 17, background: on > 0.5 ? C.green : "#12296b", position: "relative" }}>
                  <div style={{ position: "absolute", top: 4, left: 4 + 36 * on, width: 26, height: 26, borderRadius: 13, background: C.white }} />
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ position: "absolute", left: 0, right: 0, bottom: 12, textAlign: "center", fontWeight: 600, fontSize: 22, color: C.sky, opacity: 0.85 }}>Illustrative example numbers</div>
      </div>

      <CtaBar frame={f} word="Comment" kw="email" tail="to get template" top={1570} start={28} />
      <Footer />

      {CH.map((_, i) => <Sfx key={i} at={30 + i * 6} name="pop" vol={0.35} />)}
      <Sfx at={18} name="pop" vol={0.5} />
      {SKILLS.map((_, i) => <Sfx key={`s${i}`} at={92 + i * 14} name="tick" vol={0.35} />)}
      {[0, 1, 2, 3, 4, 5].map((k) => <Sfx key={`c${k}`} at={44 + k * 28} name="tick" vol={0.15} />)}
      <Sfx at={28} name="click" vol={0.4} />
      <Sfx at={226} name="thump" vol={0.35} />
    </AbsoluteFill>
  );
};
