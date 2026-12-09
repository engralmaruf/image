import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Bg, BottomCta, ChipRow, CK, CtaCfg, CtaScene, Cursor, Footer, GlassCaption, Phrase, PhraseCaption, SceneFade, TitleB, W, chunkWords, useFonts} from './kit';

export type ScB = {s: number; e: number; body: (t: number) => React.ReactNode};
export type ReelBProps = {
  fps: number; dur: number; words: W[]; title: [string, string]; accent: string; pill: string; chips: {t: number; text: string}[];
  scenes: ScB[]; keyword: string; sub: string; cta: CtaCfg; ctaFill?: (t: number) => React.ReactNode; ctaPhrases: Phrase[];
  path?: CK[]; clicks?: number[];
};
/** Look B: persistent title, glass caption, chips, bottom CTA panel, cards popping on spoken words */
export const ShellB: React.FC<ReelBProps> = (p) => {
  useFonts();
  const t = useCurrentFrame() / p.fps;
  const chunks = React.useMemo(() => chunkWords(p.words), [p.words]);
  const inCta = t >= p.cta.start;
  return (
    <AbsoluteFill>
      <Bg />
      {!inCta && <TitleB lines={p.title} accent={p.accent} pill={p.pill} t={t} />}
      {p.scenes.map((sc, i) => (
        <SceneFade key={i} t={t} s={sc.s} e={sc.e} first={i === 0}>{sc.body(t)}</SceneFade>
      ))}
      {!inCta && <ChipRow chips={p.chips} t={t} y={1215} end={p.cta.start} />}
      {!inCta && <GlassCaption chunks={chunks} t={t} top={1320} end={p.cta.start} />}
      {!inCta && <BottomCta keyword={p.keyword} sub={p.sub} />}
      <SceneFade t={t} s={p.cta.start} e={p.dur + 1} last>
        {p.ctaFill && <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: t >= p.cta.tPhoto ? Math.max(0, 1 - (t - p.cta.tPhoto) / 0.2) : 1}}>{p.ctaFill(t)}</div>}
        <CtaScene c={p.cta} t={t} />
        <PhraseCaption phrases={p.ctaPhrases} t={t} end={p.dur} />
      </SceneFade>
      {p.path && !inCta && <Cursor path={p.path} clicks={p.clicks ?? []} t={t} />}
      <Footer />
    </AbsoluteFill>
  );
};
