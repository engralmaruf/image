import React from 'react';
import {Composition} from 'remotion';
import {ReelComp} from './Reel';
import {REELS} from './specs';
export const Root: React.FC = () => (
  <>
    {REELS.map((r) => (
      <Composition key={r.rank} id={`Reel${r.rank}`} component={() => <ReelComp reel={r} />} width={1080} height={1920} fps={30} durationInFrames={r.frames} />
    ))}
  </>
);
