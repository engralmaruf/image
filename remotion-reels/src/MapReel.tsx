import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Bed, Bg, C, Dot, DUR, FONT, Footer, Icon, IconName, Pt, Sfx, along, clamp, fade, popS, useFonts } from "./kit";

// Reel 03: "AI Marketing System For Law Firm" (system map). Original has no Comment CTA.
const Box: React.FC<{ x: number; y: number; w: number; h: number; at: number; f: number; glow?: number; children: React.ReactNode }> = ({ x, y, w, h, at, f, glow = 0, children }) => {
  const a = fade(f, at, at + 12);
  return (
    <div
      style={{
        position: "absolute", left: x, top: y + (1 - a) * 24, width: w, height: h, opacity: a, borderRadius: 24,
        background: "rgba(8,22,78,.82)", border: `2.5px solid ${glow > 0.1 ? C.cyan : "#2d4d9a"}`,
        boxShadow: `0 0 ${glow * 40}px rgba(70,198,255,${0.6 * glow})`, padding: "14px 18px", boxSizing: "border-box",
      }}
    >
      {children}
    </div>
  );
};
const Lbl: React.FC<{ children: React.ReactNode; size?: number; color?: string }> = ({ children, size = 26, color = C.white }) => (
  <div style={{ fontWeight: 700, fontSize: size, color, lineHeight: 1.15 }}>{children}</div>
);
const Row: React.FC<{ icons: IconName[]; size?: number }> = ({ icons, size = 46 }) => (
  <div style={{ display: "flex", gap: 12, marginTop: 12 }}>
    {icons.map((n, i) => (
      <div key={i} style={{ width: size, height: size, borderRadius: 12, background: "#12296b", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon name={n} size={size * 0.62} />
      </div>
    ))}
  </div>
);

const DEPTS: { n: string; t: string; icon: IconName }[] = [
  { n: "01", t: "Lead\nGeneration", icon: "search" },
  { n: "02", t: "Customer\nSupport", icon: "chat" },
  { n: "03", t: "Content\nCreation", icon: "doc" },
  { n: "04", t: "Missed Call\nRecovery", icon: "whatsapp" },
  { n: "05", t: "Follow-Up", icon: "mail" },
  { n: "06", t: "Reviews", icon: "bolt" },
  { n: "07", t: "Document\nCreation", icon: "folder" },
];
const dx = (i: number) => (i < 4 ? 60 + i * 245 : 182 + (i - 4) * 245);
const dy = (i: number) => (i < 4 ? 890 : 1040);

export const MapReel: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  const hl = (i: number) => {
    const s = 150 + i * 16;
    return f >= s && f < s + 40 ? interpolate(f, [s, s + 8, s + 40], [0, 1, 0], clamp) : 0;
  };
  const tile = (n: number) => {
    const s = 160 + n * 14;
    return f >= s ? interpolate((f - s) % 56, [0, 8, 50], [0, 1, 0], clamp) : 0;
  };

  // connector polylines (faint) + travelling dots
  const lines: Pt[][] = [
    [[710, 510], [710, 525], [560, 525], [560, 540]],
    [[400, 670], [420, 670]],
    [[700, 670], [720, 670]],
    [[560, 800], [560, 850]],
    [[172, 850], [948, 850]],
    ...[0, 1, 2, 3].map((i) => [[dx(i) + 112, 850], [dx(i) + 112, 890]] as Pt[]),
  ];
  const paths: Pt[][] = [0, 1, 2, 3].map((i) => [[560, 800], [560, 850], [dx(i) + 112, 850], [dx(i) + 112, 890]]);

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Bg />
      <Bed vol={0.09} />
      <Sfx at={2} name="swish" vol={0.25} />

      {/* header */}
      <div style={{ position: "absolute", left: 60, top: 92, display: "flex", gap: 14, opacity: fade(f, 0, 12) }}>
        {[{ t: "Claude", i: "claude" as IconName }, { t: "Make", i: "chip" as IconName }].map((c) => (
          <div key={c.t} style={{ display: "flex", alignItems: "center", gap: 10, background: "rgba(8,22,78,.82)", border: "2px solid #2d4d9a", borderRadius: 30, padding: "8px 20px 8px 12px", fontWeight: 700, fontSize: 26, color: C.white }}>
            <Icon name={c.i} size={34} />
            {c.t}
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 60, top: 160, opacity: fade(f, 2, 16), transform: `translateY(${(1 - fade(f, 2, 16)) * -24}px)` }}>
        <div style={{ fontWeight: 800, fontSize: 68, lineHeight: 1.05, color: C.white }}>AI Marketing System</div>
        <div style={{ fontWeight: 800, fontSize: 68, lineHeight: 1.05, color: C.cyan }}>For Law Firm</div>
      </div>
      <div style={{ position: "absolute", right: 60, top: 170, width: 120, height: 120, borderRadius: 60, background: "#12296b", border: `3px solid ${C.cyan}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${popS(f, 8)})` }}>
        <Icon name="scale" size={70} />
      </div>

      {/* connectors */}
      <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0 }}>
        {lines.map((l, i) => (
          <polyline key={i} points={l.map((p) => p.join(",")).join(" ")} fill="none" stroke={C.cyan} strokeWidth={3} opacity={0.5 * fade(f, 70, 90)} />
        ))}
        {f > 100 && paths.map((pp, i) => {
          const t = ((f - 100 - i * 10) % 60) / 38;
          return t > 0 && t < 1 ? <Dot key={i} p={along(pp, t)} r={7} /> : null;
        })}
        {f > 100 && (() => { const t = ((f - 100) % 50) / 30; return t < 1 ? <Dot p={along(lines[0], t)} r={7} /> : null; })()}
      </svg>

      {/* row 1 */}
      <Box x={60} y={340} w={200} h={170} at={12} f={f}><Lbl size={24} color={C.sky}>01 · Goals</Lbl><Row icons={["bolt", "board"]} /></Box>
      <Box x={275} y={340} w={300} h={170} at={20} f={f}><Lbl size={24} color={C.sky}>02 · Systems of Record</Lbl><Row icons={["sheets", "gmail", "whatsapp"]} /></Box>
      <Box x={590} y={340} w={240} h={170} at={28} f={f}><Lbl size={24}>Owner Input</Lbl><Lbl size={20} color={C.sky}>Human Led, Not Counted</Lbl><Row icons={["userplus"]} /></Box>
      <Box x={845} y={340} w={175} h={170} at={36} f={f}><Lbl size={24} color={C.sky}>03 · The Brain</Lbl><Row icons={["chip"]} /></Box>

      {/* row 2 */}
      <Box x={60} y={540} w={340} h={260} at={44} f={f}>
        <Lbl size={24} color={C.sky}>04 · Knowledge Layer &amp; Access</Lbl>
        <div style={{ marginTop: 8, fontWeight: 600, fontSize: 23, color: C.white, lineHeight: 1.32 }}>
          Marketing OS file system<br />Research · Pricing<br />Scripts · Workflows<br />Reporting<br />Access Control Plane
        </div>
      </Box>
      <Box x={420} y={540} w={280} h={260} at={52} f={f} glow={f > 120 ? 0.5 + 0.5 * Math.sin(f / 8) : 0}>
        <Lbl size={24} color={C.sky}>05 · Orchestrator</Lbl>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 40 }}><Icon name="chip" size={110} /></div>
      </Box>
      <Box x={720} y={540} w={300} h={260} at={60} f={f}>
        <Lbl size={24} color={C.sky}>06 · Engage</Lbl>
        <div style={{ display: "flex", justifyContent: "center", marginTop: 20 }}><Icon name="chat" size={80} /></div>
        <div style={{ marginTop: 14, textAlign: "center", background: "#12296b", borderRadius: 20, padding: "8px 10px", fontWeight: 700, fontSize: 23, color: C.white }}>Prospects &amp; Clients</div>
      </Box>

      {/* departments */}
      <div style={{ position: "absolute", left: 0, width: 1080, top: 812, textAlign: "center", fontWeight: 800, fontSize: 38, color: C.white, opacity: fade(f, 70, 84), display: "none" }}>Departments</div>
      <div style={{ position: "absolute", left: 60, top: 822, fontWeight: 800, fontSize: 36, color: C.white, opacity: fade(f, 70, 84) }}>Departments</div>
      {DEPTS.map((d, i) => (
        <Box key={i} x={dx(i)} y={dy(i)} w={225} h={130} at={76 + i * 6} f={f} glow={hl(i)}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <Lbl size={22} color={C.sky}>{d.n}</Lbl>
            <Icon name={d.icon} size={38} />
          </div>
          <div style={{ marginTop: 6, fontWeight: 700, fontSize: 26, color: C.white, lineHeight: 1.1, whiteSpace: "pre-line" }}>{d.t}</div>
        </Box>
      ))}

      {/* bottom panels */}
      <Box x={60} y={1200} w={390} h={340} at={120} f={f}>
        <Lbl size={24} color={C.sky}>ACCESS · CONTROL PLANE</Lbl>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12, marginTop: 14 }}>
          {([["Intake", "userplus"], ["Follow-Up", "mail"], ["Reviews", "bolt"], ["Reporting", "board"]] as [string, IconName][]).map(([t, ic], i) => (
            <div key={t} style={{ background: "#12296b", border: `2.5px solid ${tile(i) > 0.1 ? C.cyan : "transparent"}`, boxShadow: `0 0 ${tile(i) * 24}px rgba(70,198,255,.6)`, borderRadius: 18, padding: "14px 6px", textAlign: "center", fontWeight: 700, fontSize: 23, color: C.white }}>
              <div style={{ display: "flex", justifyContent: "center", marginBottom: 6 }}><Icon name={ic} size={48} /></div>
              {t}
            </div>
          ))}
        </div>
      </Box>
      <Box x={470} y={1200} w={550} h={340} at={130} f={f}>
        <Lbl size={26}>What Interrupts The Loop</Lbl>
        <div style={{ marginTop: 12 }}>
          {["Competitor Launches New Campaign", "Negative Review Comes In", "Budget Shift Mid-Month", "High-Intent Lead Books A Call", "Google Updates Ranking Factors"].map((t, i) => {
            const on = f >= 200 + i * 14 ? interpolate(f - (200 + i * 14), [0, 8], [0, 1], clamp) : 0;
            return (
              <div key={t} style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 12, fontWeight: 600, fontSize: 25, color: on > 0.1 ? C.white : C.sky }}>
                <div style={{ width: 30, height: 30, borderRadius: 8, background: on > 0.1 ? C.orange : "#12296b", color: C.navy, fontWeight: 800, fontSize: 22, textAlign: "center", lineHeight: "30px", transition: "none" }}>!</div>
                {t}
              </div>
            );
          })}
        </div>
      </Box>

      <Footer />

      {[12, 20, 28, 36, 44, 52, 60].map((a) => <Sfx key={a} at={a} name="pop" vol={0.3} />)}
      {DEPTS.map((_, i) => <Sfx key={`d${i}`} at={76 + i * 6} name="tick" vol={0.3} />)}
      <Sfx at={120} name="pop" vol={0.4} />
      <Sfx at={130} name="pop" vol={0.4} />
      <Sfx at={100} name="thump" vol={0.35} />
      {DEPTS.map((_, i) => <Sfx key={`h${i}`} at={150 + i * 16} name="tick" vol={0.25} />)}
      {[0, 1, 2, 3].map((i) => <Sfx key={`a${i}`} at={160 + i * 14} name="tick" vol={0.2} />)}
    </AbsoluteFill>
  );
};
