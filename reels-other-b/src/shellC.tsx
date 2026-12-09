import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {Bg, BigHeading, CK, CtaCfg, CtaScene, Cursor, Footer, Phrase, PhraseCaption, SceneFade, StepPill, Tok, Window, useFonts} from './kit';

export type StepDef = {s: number; e: number; pill?: string; n: number; heading: Tok[]; label: string; body: (t: number) => React.ReactNode};
export type ReelCProps = {
  fps: number; dur: number; total: number; steps: StepDef[]; phrases: Phrase[];
  cta: CtaCfg; ctaFill?: (t: number) => React.ReactNode; path: CK[]; clicks: number[]; hide?: [number, number][];
};
/** Look C: step pill + progress dots, big heading w/ marker word, centre UI window, short caption phrase, cursor */
export const ShellC: React.FC<ReelCProps> = ({fps, dur, total, steps, phrases, cta, ctaFill, path, clicks, hide}) => {
  useFonts();
  const t = useCurrentFrame() / fps;
  return (
    <AbsoluteFill>
      <Bg />
      {steps.map((st, i) => (
        <SceneFade key={i} t={t} s={st.s} e={st.e} first={i === 0}>
          <StepPill n={st.n} total={total} label={st.pill} />
          <BigHeading toks={st.heading} t={t} at={st.s + 0.04} />
          <Window label={st.label}>{st.body(t)}</Window>
        </SceneFade>
      ))}
      <SceneFade t={t} s={cta.start} e={dur + 1} last>
        {ctaFill && <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, opacity: t >= cta.tPhoto ? Math.max(0, 1 - (t - cta.tPhoto) / 0.2) : 1}}>{ctaFill(t)}</div>}
        <CtaScene c={cta} t={t} />
      </SceneFade>
      {t < cta.start && <Cursor path={path} clicks={clicks} t={t} hide={hide} />}
      <PhraseCaption phrases={phrases} t={t} end={dur} />
      <Footer />
    </AbsoluteFill>
  );
};
