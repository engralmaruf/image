import React from 'react';
import {Composition, useCurrentFrame} from 'remotion';
import r10 from '../../public/rank10.json';
import {R10} from './R10';
import {R19} from './R19';
import {R12} from './R12';
import {R18} from './R18';
import {R20} from './R20';
import r18 from '../../public/rank18.json';
import r20 from '../../public/rank20.json';
import r12 from '../../public/rank12.json';
import r19 from '../../public/rank19.json';

const Wrap: React.FC<{C: React.FC<{t: number}>}> = ({C}) => { const f = useCurrentFrame(); return <C t={f / 30} />; };
export const OtherRoot: React.FC = () => (
  <>
    <Composition id="R10" component={() => <Wrap C={R10} />} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(r10.duration * 30)} />
    <Composition id="R19" component={() => <Wrap C={R19} />} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(r19.duration * 30)} />
    <Composition id="R12" component={() => <Wrap C={R12} />} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(r12.duration * 30)} />
    <Composition id="R18" component={() => <Wrap C={R18} />} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(r18.duration * 30)} />
    <Composition id="R20" component={() => <Wrap C={R20} />} width={1080} height={1920} fps={30} durationInFrames={Math.ceil(r20.duration * 30)} />
  </>
);
