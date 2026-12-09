import React from 'react';
import {Composition} from 'remotion';
import {MapReel} from './MapReel';
import {REELS} from './reels';
export const Root: React.FC = () => (
  <>
    {REELS.map((r) => (
      <Composition key={r.id} id={`Map${r.id}`} component={() => <MapReel reel={r} />} width={1080} height={1920} fps={30} durationInFrames={r.frames} />
    ))}
  </>
);
