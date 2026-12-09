import React from "react";
import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Bed, Bg, Burst, C, CtaBar, FONT, Footer, Icon, IconName, Packets, Particles, Sfx, clamp, edge, fade, popS, useFonts } from "./kit";

// Reel 68: "5 Automation High Demand in USA" (19 s). Original is a selfie-style video with Make scenarios;
// rebuilt here as graphics (no original frames). Set PHOTO to a file in /public to show the presenter's cutout at the end.
export const LIST_FRAMES = 580;
const PHOTO: string | null = "me.jpg";

type MN = { x: number; y: number; icon: IconName; bg?: string; r?: number };
type Scene = { name: string; sub?: string; nodes: MN[]; edges: [number, number][]; phone?: boolean };
const P = "#7c3aed";
const SCENES: Scene[] = [
  {
    name: "Social Media Agent",
    nodes: [{ x: 110, y: 330, icon: "sheets" }, { x: 290, y: 330, icon: "openai" }, { x: 470, y: 330, icon: "doc" }, { x: 650, y: 330, icon: "bolt", bg: P, r: 34 }, { x: 870, y: 150, icon: "globe" }, { x: 870, y: 330, icon: "instagram" }, { x: 870, y: 510, icon: "facebook" }],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [3, 6]],
  },
  {
    name: "Cold Email Agent",
    nodes: [{ x: 110, y: 330, icon: "sheets" }, { x: 275, y: 330, icon: "globe" }, { x: 440, y: 330, icon: "openai" }, { x: 610, y: 330, icon: "bolt", bg: P, r: 34 }, { x: 870, y: 150, icon: "gmail" }, { x: 870, y: 330, icon: "gmail" }, { x: 870, y: 510, icon: "gmail" }, { x: 610, y: 560, icon: "sheets" }],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5], [3, 6], [3, 7]],
  },
  { name: "Website Chatbot Agent", nodes: [{ x: 230, y: 330, icon: "chip", bg: P, r: 96 }], edges: [], phone: true },
  {
    name: "Instagram Carousel Agent",
    nodes: [{ x: 110, y: 330, icon: "sheets" }, { x: 280, y: 330, icon: "openai" }, { x: 450, y: 330, icon: "doc" }, { x: 620, y: 330, icon: "video" }, { x: 870, y: 200, icon: "instagram" }, { x: 870, y: 460, icon: "facebook" }],
    edges: [[0, 1], [1, 2], [2, 3], [3, 4], [3, 5]],
  },
  {
    name: "Facebook Comment Reply Agent",
    nodes: [{ x: 120, y: 330, icon: "facebook" }, { x: 330, y: 330, icon: "openai" }, { x: 540, y: 330, icon: "bolt", bg: P, r: 34 }, { x: 870, y: 200, icon: "facebook" }, { x: 870, y: 460, icon: "sheets" }],
    edges: [[0, 1], [1, 2], [2, 3], [2, 4]],
  },
];
const S0 = 84, SL = 80, END0 = S0 + SL * 5;

const Phone: React.FC<{ f: number }> = ({ f }) => {
  const bubbles = [
    { me: false, t: "Hello!", at: 12 },
    { me: true, t: "Hi there! How can I assist you today?", at: 24 },
    { me: false, t: "I have a question about your services", at: 40 },
    { me: true, t: "Sure, I'm here to help!", at: 56 },
  ];
  return (
    <div style={{ position: "absolute", left: 560, top: 70, width: 360, height: 560, borderRadius: 44, background: "#0b1230", border: "4px solid #2d4d9a", boxShadow: "0 0 40px rgba(70,198,255,.35)", padding: 20, boxSizing: "border-box", overflow: "hidden" }}>
      <div style={{ fontWeight: 700, fontSize: 24, color: C.white, display: "flex", alignItems: "center", gap: 10, marginBottom: 16 }}><Icon name="chat" size={30} />Chatbot</div>
      {bubbles.map((b, i) => {
        const a = popS(f, b.at);
        return (
          <div key={i} style={{ display: "flex", justifyContent: b.me ? "flex-end" : "flex-start", marginBottom: 12, transform: `scale(${a})`, transformOrigin: b.me ? "100% 100%" : "0 100%", opacity: Math.min(1, a * 1.5) }}>
            <div style={{ maxWidth: 250, padding: "10px 16px", borderRadius: 20, background: b.me ? C.blue : "#fff", color: b.me ? "#fff" : "#0a1745", fontWeight: 600, fontSize: 21, lineHeight: 1.2 }}>{b.t}</div>
          </div>
        );
      })}
      {f > 64 && f < 80 && <div style={{ color: C.cyan, fontWeight: 800, fontSize: 30, letterSpacing: 4 }}>{".".repeat(1 + (Math.floor(f / 5) % 3))}</div>}
    </div>
  );
};

const SceneView: React.FC<{ sc: Scene; lf: number; idx: number }> = ({ sc, lf, idx }) => {
  const enter = fade(lf, 0, 10), exit = 1 - fade(lf, SL - 8, SL);
  const o = Math.min(enter, exit);
  const pos = (n: MN): [number, number] => [n.x, n.y];
  return (
    <div style={{ position: "absolute", left: 40, top: 430, width: 1000, height: 700, borderRadius: 36, background: "rgba(5,8,32,.72)", border: "1.5px solid rgba(255,255,255,.2)", overflow: "hidden", opacity: o, transform: `translateX(${(1 - enter) * 120 - (1 - exit) * 120}px)` }}>
      <svg width={1000} height={700} style={{ position: "absolute", left: 0, top: 0 }}>
        {sc.edges.map(([a, b], i) => {
          const e = edge(pos(sc.nodes[a]), pos(sc.nodes[b]));
          const v = fade(lf, 8 + i * 3, 18 + i * 3);
          return (
            <g key={i}>
              <path d={e.d} stroke={C.cyan} strokeWidth={5} fill="none" opacity={0.7 * v} />
              <path d={e.d} stroke={C.white} strokeWidth={3} fill="none" strokeDasharray="6 24" strokeDashoffset={-lf * 2.6} opacity={0.5 * v} />
              <Packets at={e.at} f={lf} start={14 + i * 3} end={SL} n={2} period={26} r={6} />
            </g>
          );
        })}
        {sc.nodes.map((n, i) => <Burst key={i} x={n.x} y={n.y} f={lf} t0={14 + i * 5} size={(n.r ?? 46) + 24} sparks={8} />)}
        {sc.phone && <Packets at={(t) => [330 + 230 * t, 330 + Math.sin(t * Math.PI * 2) * 30]} f={lf} start={8} end={SL} n={4} period={30} r={7} />}
      </svg>
      {sc.nodes.map((n, i) => {
        const a = popS(lf, 4 + i * 3), r = n.r ?? 46;
        return (
          <div key={i} style={{ position: "absolute", left: n.x - r, top: n.y - r, width: r * 2, height: r * 2, borderRadius: r, transform: `scale(${a})`, background: n.bg ?? "linear-gradient(145deg,#12296b,#0a1745)", border: `3px solid ${C.cyan}`, boxShadow: `0 0 ${14 + 10 * Math.sin(lf / 5 + i)}px rgba(70,198,255,.65)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon name={n.icon} size={r * 1.1} />
          </div>
        );
      })}
      {sc.phone && <Phone f={lf} />}
    </div>
  );
};

export const ListReel: React.FC = () => {
  useFonts();
  const f = useCurrentFrame();
  const FR = LIST_FRAMES;
  const idx = Math.min(4, Math.max(0, Math.floor((f - S0) / SL)));
  const inScenes = f >= S0 && f < END0;
  const lf = f - (S0 + idx * SL);
  const sc = SCENES[idx];

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Bg />
      <Particles f={f} n={40} />
      <Bed vol={0.09} frames={FR} />
      <Sfx at={2} name="swish" vol={0.25} />

      {/* persistent top CTA text */}
      <div style={{ position: "absolute", left: 0, top: 96, width: 1080, textAlign: "center", fontWeight: 800, fontSize: 64, lineHeight: 1.15, color: C.white, opacity: fade(f, 0, 12) }}>
        Comment <span style={{ color: C.cyan }}>“Make 5”</span><br />to get Template
      </div>

      {/* intro */}
      {f < S0 + 6 && (
        <div style={{ position: "absolute", left: 0, top: 420, width: 1080, textAlign: "center", opacity: Math.min(fade(f, 4, 18), 1 - fade(f, S0 - 8, S0 + 4)), transform: `scale(${0.92 + 0.08 * fade(f, 4, 20)})` }}>
          <div style={{ fontWeight: 800, fontSize: 380, lineHeight: 0.95, color: C.cyan, textShadow: "0 0 60px rgba(70,198,255,.6)" }}>5</div>
          <div style={{ fontWeight: 800, fontSize: 96, color: C.white, lineHeight: 1.1 }}>Automation</div>
          <div style={{ display: "inline-block", marginTop: 14, background: C.blue, borderRadius: 26, padding: "6px 36px", fontWeight: 800, fontSize: 70, color: C.white }}>High Demand in USA</div>
        </div>
      )}

      {/* scenes */}
      {inScenes && <SceneView sc={sc} lf={lf} idx={idx} />}
      {inScenes && (
        <>
          <div style={{ position: "absolute", left: 40, top: 1170, width: 1000, textAlign: "center", opacity: Math.min(fade(lf, 4, 14), 1 - fade(lf, SL - 8, SL)) }}>
            {idx === 4 && <div style={{ fontWeight: 800, fontSize: 44, color: C.white, letterSpacing: 6, marginBottom: 6 }}>FACEBOOK</div>}
            <div style={{ display: "inline-block", background: idx === 4 ? "#1f9d55" : C.blue, color: C.white, borderRadius: 28, padding: "10px 40px", fontWeight: 800, fontSize: idx === 4 ? 46 : 62, lineHeight: 1.12 }}>{idx === 4 ? "COMMENT REPLY AGENT" : sc.name}</div>
          </div>
          <div style={{ position: "absolute", left: 0, top: 1400, width: 1080, display: "flex", justifyContent: "center", gap: 16 }}>
            {SCENES.map((_, i) => <div key={i} style={{ width: i === idx ? 58 : 18, height: 18, borderRadius: 9, background: i === idx ? C.cyan : "rgba(255,255,255,.3)" }} />)}
          </div>
        </>
      )}

      {/* final */}
      {f >= END0 - 4 && (
        <div style={{ position: "absolute", left: 40, top: 430, width: 1000, textAlign: "center", opacity: fade(f, END0, END0 + 12) }}>
          <div style={{ display: "inline-block", background: C.blue, borderRadius: 34, padding: "22px 40px", fontWeight: 800, fontSize: 80, lineHeight: 1.15, color: C.white, boxShadow: "0 0 50px rgba(46,155,255,.55)", transform: `scale(${popS(f, END0)})` }}>
            If You Need<br />Template Comment<br /><span style={{ color: C.cyan }}>Make 5</span> I will send
          </div>
          <div style={{ marginTop: 30, display: "flex", justifyContent: "center", gap: 26 }}>
            {(["sheets", "openai", "instagram", "facebook", "gmail"] as IconName[]).map((ic, i) => (
              <div key={i} style={{ transform: `scale(${popS(f, END0 + 14 + i * 5)})`, width: 120, height: 120, borderRadius: 60, background: "linear-gradient(145deg,#12296b,#0a1745)", border: `3px solid ${C.cyan}`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon name={ic} size={66} />
              </div>
            ))}
          </div>
          {PHOTO && <div style={{ position: "absolute", left: 290, top: 520, width: 420, height: 520, borderRadius: 40, overflow: "hidden", border: `4px solid ${C.cyan}`, boxShadow: "0 0 50px rgba(70,198,255,.5)", opacity: fade(f, END0 + 24, END0 + 40), transform: `scale(${0.9 + 0.1 * fade(f, END0 + 24, END0 + 44)})` }}><Img src={staticFile(PHOTO)} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "40% 30%", transform: "scale(1.7)", transformOrigin: "40% 33%" }} /></div>}
        </div>
      )}
      {f >= END0 && <CtaBar frame={f - END0} word="Comment" kw="Make 5" tail="to get Template" top={1570} start={10} />}
      <Footer />

      {Array.from({ length: 5 }).map((_, i) => <Sfx key={`s${i}`} at={S0 + i * SL} name="swish" vol={0.25} />)}
      {SCENES.map((sc2, si) => sc2.nodes.map((_, ni) => <Sfx key={`${si}-${ni}`} at={S0 + si * SL + 4 + ni * 3} name="tick" vol={0.25} />))}
      {[0, 1, 2, 3].map((i) => <Sfx key={`c${i}`} at={S0 + 2 * SL + 12 + [0, 12, 28, 44][i]} name="pop" vol={0.3} />)}
      <Sfx at={END0} name="pop" vol={0.5} />
      <Sfx at={END0 + 10} name="click" vol={0.35} />
      <Sfx at={END0 + 14} name="thump" vol={0.3} />
    </AbsoluteFill>
  );
};
