import React from 'react';
import {Composition} from 'remotion';
import {ReelComp} from './Reel';
import {REEL_A, REEL_B} from './data';
export const Root: React.FC = () => (
  <>
    {[REEL_A, REEL_B].map((r) => (
      <Composition key={r.id} id={`Reel${r.id}`} component={() => <ReelComp reel={r} />} width={1080} height={1920} fps={30} durationInFrames={r.frames} />
    ))}
  </>
);
