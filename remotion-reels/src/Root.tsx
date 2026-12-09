import React from "react";
import { Composition } from "remotion";
import { AgentReel } from "./AgentReel";
import { AGENT_REELS } from "./configs";
import { MapReel } from "./MapReel";
import { DashReel } from "./DashReel";
import { DUR, FPS } from "./kit";

export const Root: React.FC = () => (
  <>
    {Object.values(AGENT_REELS).map((r) => (
      <Composition key={r.id} id={r.id} component={AgentReel} durationInFrames={DUR} fps={FPS} width={1080} height={1920} defaultProps={{ cfg: r.cfg }} />
    ))}
    <Composition id="r03-1815006339499056" component={MapReel} durationInFrames={DUR} fps={FPS} width={1080} height={1920} />
    <Composition id="r21-2145443739387236" component={DashReel} durationInFrames={DUR} fps={FPS} width={1080} height={1920} />
  </>
);
