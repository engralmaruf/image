import React from "react";
import { Composition } from "remotion";
import { AgentReel } from "./AgentReel";
import { AGENT_REELS } from "./configs";
import { MapReel } from "./MapReel";
import { DashReel } from "./DashReel";
import { PipelineReel } from "./PipelineReel";
import { LanesReel } from "./LanesReel";
import { FunnelReel } from "./FunnelReel";
import { ListReel, LIST_FRAMES } from "./ListReel";
import { DUR, FPS } from "./kit";

export const Root: React.FC = () => (
  <>
    {Object.values(AGENT_REELS).map((r) => (
      <Composition key={r.id} id={r.id} component={AgentReel} durationInFrames={r.cfg.frames ?? DUR} fps={FPS} width={1080} height={1920} defaultProps={{ cfg: r.cfg }} />
    ))}
    <Composition id="r03-1815006339499056" component={MapReel} durationInFrames={DUR} fps={FPS} width={1080} height={1920} />
    <Composition id="r21-2145443739387236" component={DashReel} durationInFrames={DUR} fps={FPS} width={1080} height={1920} />
    <Composition id="r40-1453625123496401" component={PipelineReel} durationInFrames={DUR} fps={FPS} width={1080} height={1920} />
    <Composition id="r57-2729935347441821" component={LanesReel} durationInFrames={DUR} fps={FPS} width={1080} height={1920} />
    <Composition id="r68-1514589196880908" component={ListReel} durationInFrames={LIST_FRAMES} fps={FPS} width={1080} height={1920} />
    <Composition id="r74-1864630154691246" component={FunnelReel} durationInFrames={DUR} fps={FPS} width={1080} height={1920} />
  </>
);
