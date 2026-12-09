import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import {
  Bed, Bg, Burst, C, CtaBar, Dot, DUR, FONT, Firework, Footer, Icon, IconName, N8nMark, Packets, Particles, Seg, SegLine, Sfx, Tile,
  clamp, edge, fade, popS, useFonts,
} from "./kit";

export type NodeCfg = { icon: IconName; label: string; sub?: string };
export type AgentCfg = {
  titleLines: Seg[][];
  titleSize: number;
  n8nLogo?: boolean; // show n8n mark above the title
  running?: boolean; // "Running scenario" pill
  trigger: NodeCfg;
  agent: { label: string; sub?: string };
  brain?: NodeCfg[]; // chat model / memory (above the agent)
  tools: NodeCfg[];
  toolsB?: NodeCfg[]; // second tool set, swapped in at swapAt
  swapAt?: number;
  outs: NodeCfg[];
  cta?: { word: string; kw: string; tail?: string };
  bigLines?: Seg[][]; // hero text below the canvas (e.g. "Booking Agent!")
  endLine?: string; // small line near the end
  eq?: boolean; // animated equalizer below the canvas
  cardTop?: number; // canvas card top (default 520)
  frames?: number; // video length in frames (default 300)
  fx?: boolean; // extra data-transfer effects (packets, bursts, particles)
  zoom?: [number, number][]; // [frame, scale] keyframes for a camera zoom on the canvas
  pill?: string; // small tag at the top of the canvas
  finale?: "bubble" | "fireworks";
};

// card-local geometry (card is 1000 x 760)
const AG = { x: 370, y: 250, w: 260, h: 150 };
const TRIG: [number, number] = [110, 325];
const LOOP = 66;
const LOOP0 = 92;

export const AgentReel: React.FC<{ cfg: AgentCfg }> = ({ cfg }) => {
  useFonts();
  const f = useCurrentFrame();
  const FR = cfg.frames ?? DUR;
  const fx = !!cfg.fx;
  const swapAt = cfg.swapAt ?? 300;
  const inB = !!cfg.toolsB && f >= swapAt;
  const tools = inB ? cfg.toolsB! : cfg.tools;
  const tBase = inB ? swapAt : 0;

  const trigAt = 12, agentAt = 24;
  const brainAt = (i: number) => 34 + i * 4;
  const toolAt = (i: number) => tBase + 44 + i * 6;
  const outAt = (i: number) => 74 + i * 6;

  const nT = tools.length;
  const toolX = (i: number) => (nT === 1 ? 500 : 95 + (i * (1000 - 190)) / (nT - 1));
  const TY = 590;
  const outY = (i: number) => (cfg.outs.length === 1 ? 325 : 190 + i * 200);
  const brainX = (i: number) => 500 + (i - (cfg.brain!.length - 1) / 2) * 190;

  // loop phases
  const lf = f - LOOP0;
  const p = lf >= 0 ? lf % LOOP : -1;
  const seen = (ph: number) => lf >= 0 && (lf >= LOOP || p >= ph);
  const glowTrig = p >= 0 ? interpolate(p, [0, 6, 14], [0, 1, 0], clamp) : 0;
  const glowAgent = p >= 0 ? interpolate(p, [22, 28, 44], [0, 1, 0.2], clamp) : 0;
  const glowTools = p >= 0 ? interpolate(p, [40, 46, 58], [0, 1, 0], clamp) : 0;
  const glowOuts = p >= 0 ? interpolate(p, [56, 62, 66], [0, 1, 0.3], clamp) : 0;
  const nLoops = Math.max(1, Math.floor((FR - LOOP0 - 10) / LOOP));

  // edges
  const eTrig = edge([TRIG[0] + 70, TRIG[1]], [AG.x, TRIG[1]]);
  const eOut = cfg.outs.map((_, i) => edge([AG.x + AG.w, 325], [830, outY(i)]));
  const eTool = tools.map((_, i) => edge([500, AG.y + AG.h + (cfg.agent.sub ? 44 : 0)], [toolX(i), TY - 62], true));
  const eBrain = (cfg.brain ?? []).map((_, i) => edge([500, AG.y], [brainX(i), 150], true));

  const draw = (a: number, len = 14) => fade(f, a, a + len);

  const CT = cfg.cardTop ?? 520;
  const ctaTop = 1570;
  const showRun = cfg.running;

  // camera zoom on the canvas
  const zoom = cfg.zoom ? interpolate(f, cfg.zoom.map((z) => z[0]), cfg.zoom.map((z) => z[1]), clamp) : 1;

  // swap flash for the second tool set
  const swapK = cfg.toolsB ? Math.max(0, 1 - Math.abs(f - swapAt) / 10) : 0;

  return (
    <AbsoluteFill style={{ fontFamily: FONT }}>
      <Bg />
      {fx && <Particles f={f} />}
      <Bed vol={0.09} frames={FR} />
      <Sfx at={2} name="swish" vol={0.25} />

      {/* title block */}
      <div style={{ position: "absolute", left: 0, top: cfg.n8nLogo ? 70 : 120, width: 1080, textAlign: "center", opacity: fade(f, 0, 14), transform: `translateY(${(1 - fade(f, 0, 14)) * -30}px)` }}>
        {cfg.n8nLogo && (
          <div style={{ display: "inline-flex", alignItems: "center", gap: 14, marginBottom: 6 }}>
            <N8nMark size={50} />
            <span style={{ fontWeight: 700, fontSize: 64, color: C.white }}>n8n</span>
          </div>
        )}
        {cfg.titleLines.map((ln, i) => (
          <div key={i} style={{ fontWeight: 800, fontSize: cfg.titleSize, lineHeight: 1.12, color: C.white, padding: "0 40px" }}>
            <SegLine line={ln} />
          </div>
        ))}
      </div>

      {/* canvas card */}
      <div style={{ position: "absolute", left: 40, top: CT, width: 1000, height: 760, borderRadius: 36, background: "rgba(5,8,32,.72)", border: "1.5px solid rgba(255,255,255,.2)", overflow: "hidden", opacity: fade(f, 4, 16) }}>
        <div style={{ position: "absolute", inset: 0, transformOrigin: "500px 380px", transform: `scale(${zoom})` }}>
          <svg width={1000} height={760} style={{ position: "absolute", left: 0, top: 0 }}>
            {/* solid edges draw on */}
            <path d={eTrig.d} stroke={C.cyan} strokeWidth={5} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw(trigAt + 8, 14)} opacity={0.9} style={{ filter: `drop-shadow(0 0 6px ${C.cyan})` }} />
            {eOut.map((e, i) => (
              <path key={i} d={e.d} stroke={C.cyan} strokeWidth={5} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw(outAt(i) - 6, 14)} opacity={0.9} style={{ filter: `drop-shadow(0 0 6px ${C.cyan})` }} />
            ))}
            {/* dotted tool / brain edges fade in */}
            {eTool.map((e, i) => (
              <path key={i} d={e.d} stroke={C.cyan} strokeWidth={4} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="0.012 0.03" opacity={draw(toolAt(i) - 4, 10)} />
            ))}
            {eBrain.map((e, i) => (
              <path key={i} d={e.d} stroke={C.cyan} strokeWidth={4} fill="none" strokeLinecap="round" pathLength={1} strokeDasharray="0.012 0.03" opacity={draw(brainAt(i) - 4, 10)} />
            ))}

            {/* extra data-transfer effects */}
            {fx && (
              <>
                {[eTrig.d, ...eOut.map((e) => e.d)].map((d, i) => (
                  <path key={`m${i}`} d={d} stroke={C.white} strokeWidth={3} fill="none" strokeDasharray="6 26" strokeDashoffset={-f * 2.4} opacity={0.55 * fade(f, 40, 56)} />
                ))}
                {eTool.map((e, i) => (
                  <path key={`mt${i}`} d={e.d} stroke={C.white} strokeWidth={3} fill="none" strokeDasharray="5 22" strokeDashoffset={-f * 2} opacity={0.45 * draw(toolAt(i) + 6, 10)} />
                ))}
                <Packets at={eTrig.at} f={f} start={trigAt + 24} end={FR} n={2} period={46} r={5} o={0.8} />
                {eOut.map((e, i) => <Packets key={`po${i}`} at={e.at} f={f} start={outAt(i) + 12} end={FR} n={2} period={52} r={5} o={0.8} />)}
                {eTool.map((e, i) => <Packets key={`pt${i}`} at={e.at} f={f} start={toolAt(i) + 8} end={tBase ? FR : FR} n={1} period={58 + (i % 3) * 6} r={4.5} o={0.7} reverse={i % 2 === 1} />)}
                {eBrain.map((e, i) => <Packets key={`pb${i}`} at={e.at} f={f} start={brainAt(i) + 8} end={FR} n={1} period={54} r={4.5} o={0.7} reverse={i % 2 === 1} />)}
                {Array.from({ length: nLoops }).map((_, k) => {
                  const s = LOOP0 + k * LOOP;
                  return (
                    <React.Fragment key={k}>
                      <Burst x={500} y={325} f={f} t0={s + 24} size={90} sparks={12} />
                      {tools.map((_, i) => <Burst key={i} x={toolX(i)} y={TY} f={f} t0={s + 46 + (i % 3)} size={56} sparks={8} />)}
                      {cfg.outs.map((_, i) => <Burst key={`o${i}`} x={890} y={outY(i)} f={f} t0={s + 62} size={64} sparks={10} color={C.green} />)}
                    </React.Fragment>
                  );
                })}
              </>
            )}

            {/* travelling dots during the run loop */}
            {p >= 8 && p <= 24 && <Dot p={eTrig.at((p - 8) / 16)} />}
            {cfg.brain && p >= 26 && p <= 40 && eBrain.map((e, i) => <Dot key={i} p={e.at((p - 26) / 14)} r={7} />)}
            {p >= 30 && p <= 48 && eTool.map((e, i) => {
              const t = (p - 30 - (i % 3)) / 15;
              return t > 0 && t < 1 ? <Dot key={i} p={e.at(t)} r={7} /> : null;
            })}
            {p >= 50 && p <= 64 && eOut.map((e, i) => <Dot key={i} p={e.at((p - 50) / 14)} />)}
          </svg>

          {/* pill */}
          {cfg.pill && (
            <div style={{ position: "absolute", left: 0, width: 1000, top: 26, display: "flex", justifyContent: "center", opacity: fade(f, 20, 34) }}>
              <div style={{ background: "rgba(8,22,78,.85)", border: "2px solid #2d4d9a", borderRadius: 30, padding: "6px 22px", fontWeight: 600, fontSize: 24, color: C.sky, display: "flex", alignItems: "center", gap: 10 }}>
                <Icon name="bolt" size={26} />
                {cfg.pill}
              </div>
            </div>
          )}

          {/* trigger */}
          <Tile cx={TRIG[0]} cy={TRIG[1]} size={140} icon={cfg.trigger.icon} label={cfg.trigger.label} sub={cfg.trigger.sub} appear={popS(f, trigAt)} glow={glowTrig} check={seen(10) ? popS(f, LOOP0 + 12) : 0} labelSize={24} wide={190} />

          {/* agent */}
          <div style={{ position: "absolute", left: AG.x, top: AG.y, width: AG.w, height: AG.h, transform: `scale(${popS(f, agentAt)})`, opacity: Math.min(1, popS(f, agentAt) * 1.5) }}>
            <div style={{ width: AG.w, height: AG.h, borderRadius: 30, background: "linear-gradient(145deg,#12296b,#0a1745)", border: `3px solid ${glowAgent > 0.3 ? C.cyan : "#2d4d9a"}`, boxShadow: `0 0 ${14 + glowAgent * 46}px rgba(70,198,255,${0.3 + glowAgent * 0.6})`, display: "flex", alignItems: "center", justifyContent: "center", gap: 14 }}>
              <Icon name="robot" size={64} />
              <span style={{ fontWeight: 700, fontSize: 36, color: C.white }}>AI Agent</span>
            </div>
            {cfg.agent.sub && (
              <div style={{ position: "absolute", top: AG.h + 12, left: 0, width: AG.w, textAlign: "center", fontWeight: 600, fontSize: 22, color: C.sky }}>{cfg.agent.sub}</div>
            )}
          </div>

          {/* brain nodes */}
          {(cfg.brain ?? []).map((b, i) => (
            <Tile key={i} cx={brainX(i)} cy={95} size={100} icon={b.icon} label={b.label} labelAbove={false} appear={popS(f, brainAt(i))} glow={glowAgent} labelSize={20} wide={150} />
          ))}

          {/* tools */}
          {tools.map((t, i) => (
            <Tile key={`${inB}-${i}`} cx={toolX(i)} cy={TY} size={nT > 4 ? 112 : 124} icon={t.icon} label={t.label} sub={t.sub} appear={popS(f, toolAt(i))} glow={glowTools * (0.6 + 0.4 * ((i + 1) % 2)) + swapK * 0.6} check={inB ? (f >= swapAt + 100 ? popS(f, swapAt + 100 + (i % 3)) : 0) : seen(52) ? popS(f, LOOP0 + 54 + (i % 3)) : 0} labelSize={nT > 4 ? 20 : 22} wide={nT > 4 ? 180 : 210} />
          ))}

          {/* outputs */}
          {cfg.outs.map((o, i) => (
            <Tile key={i} cx={890} cy={outY(i)} size={cfg.outs.length === 1 ? 130 : 110} icon={o.icon} label={o.label} sub={o.sub} appear={popS(f, outAt(i))} glow={glowOuts} check={seen(64) ? popS(f, LOOP0 + 64) : 0} labelSize={22} wide={170} />
          ))}
        </div>
      </div>

      {/* running pill */}
      {showRun && (
        <div style={{ position: "absolute", left: 0, top: CT + 788, width: 1080, display: "flex", justifyContent: "center", opacity: fade(f, 70, 84) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, background: "rgba(5,8,32,.8)", border: `2px solid ${C.blue}`, borderRadius: 40, padding: "10px 30px", fontWeight: 600, fontSize: 30, color: C.white }}>
            <div style={{ width: 26, height: 26, borderRadius: 13, border: `4px solid ${C.cyan}`, borderTopColor: "transparent", transform: `rotate(${f * 12}deg)` }} />
            Running scenario…
          </div>
        </div>
      )}

      {/* equalizer */}
      {cfg.eq && (
        <div style={{ position: "absolute", left: 80, top: 1360, width: 920, height: 170, display: "flex", alignItems: "center", justifyContent: "space-between", opacity: fade(f, 60, 76) }}>
          {Array.from({ length: 46 }).map((_, i) => {
            const h = 14 + 120 * Math.abs(Math.sin(f / 5 + i * 0.55) * Math.cos(f / 11 + i * 0.21));
            return <div key={i} style={{ width: 9, height: h, borderRadius: 5, background: C.green, opacity: 0.9 }} />;
          })}
        </div>
      )}

      {/* hero text below canvas */}
      {cfg.bigLines && (
        <div style={{ position: "absolute", left: 0, top: 1330, width: 1080, textAlign: "center", opacity: fade(f, 8, 24) }}>
          {cfg.bigLines.map((ln, i) => (
            <div key={i} style={{ fontWeight: 800, fontSize: 130, lineHeight: 1.05, color: C.white }}>
              <SegLine line={ln} />
            </div>
          ))}
        </div>
      )}

      {/* end line */}
      {cfg.endLine && (
        <div style={{ position: "absolute", left: 60, top: 1405, width: 960, textAlign: "center", fontWeight: 600, fontSize: 38, color: C.white, lineHeight: 1.25, opacity: fade(f, FR - 72, FR - 56) }}>
          {cfg.endLine}
        </div>
      )}

      {/* finale effects */}
      {cfg.finale === "fireworks" && (
        <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, pointerEvents: "none" }}>
          {[
            [800, 760, "#46c6ff", 0], [250, 980, "#ff6d5a", 8], [700, 1080, "#34d17a", 16],
            [160, 720, "#ffd34d", 24], [540, 880, "#c77dff", 32], [900, 1000, "#ff6d5a", 44],
          ].map(([x, y, c, d], i) => (
            <Firework key={i} x={x as number} y={y as number} f={f} t0={FR - 120 + (d as number)} hue={c as string} />
          ))}
        </svg>
      )}
      {cfg.finale === "bubble" && (
        <div style={{ position: "absolute", left: 700, top: CT - 130, transform: `scale(${popS(f, FR - 100)}) rotate(${Math.sin(f / 5) * 4}deg)` }}>
          <div style={{ position: "relative", width: 200, height: 170, background: C.green, borderRadius: 40, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 0 50px rgba(47,210,127,.7)" }}>
            <Icon name="whatsapp" size={120} />
            <div style={{ position: "absolute", left: 30, bottom: -26, width: 0, height: 0, borderLeft: "26px solid transparent", borderRight: "26px solid transparent", borderTop: `34px solid ${C.green}` }} />
          </div>
        </div>
      )}

      {cfg.cta && <CtaBar frame={f} word={cfg.cta.word} kw={cfg.cta.kw} tail={cfg.cta.tail} top={ctaTop} />}
      <Footer />

      {/* sound: pops when things appear, ticks per run, click on CTA */}
      <Sfx at={trigAt} name="pop" vol={0.45} />
      <Sfx at={agentAt} name="pop" vol={0.5} />
      {(cfg.brain ?? []).map((_, i) => <Sfx key={`b${i}`} at={brainAt(i)} name="tick" vol={0.3} />)}
      {cfg.tools.map((_, i) => <Sfx key={`t${i}`} at={44 + i * 6} name="tick" vol={0.35} />)}
      {cfg.toolsB && <Sfx at={swapAt - 2} name="swish" vol={0.3} />}
      {cfg.toolsB && cfg.toolsB.map((_, i) => <Sfx key={`tb${i}`} at={swapAt + 44 + i * 6} name="tick" vol={0.35} />)}
      {cfg.outs.map((_, i) => <Sfx key={`o${i}`} at={outAt(i)} name="pop" vol={0.45} />)}
      {Array.from({ length: nLoops }).map((_, k) => {
        const s = LOOP0 + k * LOOP;
        return (
          <React.Fragment key={k}>
            <Sfx at={s + 8} name="tick" vol={0.3} />
            <Sfx at={s + 44} name="tick" vol={0.3} />
            <Sfx at={s + 60} name="pop" vol={0.35} />
          </React.Fragment>
        );
      })}
      {cfg.cta && <Sfx at={18} name="click" vol={0.4} />}
      {cfg.finale && <Sfx at={FR - 118} name="thump" vol={0.4} />}
      {cfg.finale === "fireworks" && [0, 8, 16, 24, 32, 44].map((d) => <Sfx key={d} at={FR - 120 + d} name="pop" vol={0.3} />)}
      {cfg.finale === "bubble" && <Sfx at={FR - 100} name="pop" vol={0.5} />}
      <Sfx at={FR - 74} name="thump" vol={0.35} />
    </AbsoluteFill>
  );
};
