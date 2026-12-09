import React from 'react';
import {Composition} from 'remotion';
import {Reel28} from './Reel28';
import {D as D28} from './t28';
import {Reel38} from './Reel38';
import {D as D38} from './t38';
import {Reel42} from './Reel42';
import {D as D42} from './t42';
import {Reel23} from './Reel23';
import {D as D23} from './t23';
const F = (d: number) => Math.round(d * 30);
export const Root: React.FC = () => (
  <>
    <Composition id="Reel28" component={Reel28} width={1080} height={1920} fps={30} durationInFrames={F(D28)} />
    <Composition id="Reel23" component={Reel23} width={1080} height={1920} fps={30} durationInFrames={F(D23)} />
    <Composition id="Reel42" component={Reel42} width={1080} height={1920} fps={30} durationInFrames={F(D42)} />
    <Composition id="Reel38" component={Reel38} width={1080} height={1920} fps={30} durationInFrames={F(D38)} />
  </>
);
