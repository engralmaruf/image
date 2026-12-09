import React from 'react';
import {Composition, useCurrentFrame} from 'remotion';
import r10 from '../../public/rank10.json';
import {R10} from './R10';
import {R19} from './R19';
import r19 from '../../public/rank19.json';

const Wrap: React.FC<{C: React.FC<{t: number}>}> = ({C}) => { const f = useCurrentFrame(); return <C t={f / 30} />; };
export const OtherRoot: React.FC = () => (
  <>
    <Composition id="R10" component={() => <Wrap C={R10} />} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(r10.duration * 30)} />
    <Composition id="R19" component={() => <Wrap C={R19} />} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(r19.duration * 30)} />
  </>
);
