export type W = {w: string; s: number; e: number};
export type Chip = {label: string; at: number; ic?: string};
export type Item = {t: string; at: number};
export type Card = {
  at: number; w: 'full' | 'half'; h: number; title: string; sub?: string;
  items?: Item[]; big?: string; tone?: 'good' | 'bad' | 'blue'; check?: boolean; mini?: string[]; ph?: string;
};
export type SMod = {name: string; color: string; title: [string, string, string]; chips: Chip[]; cards: Card[]; flag?: string};
export type MapMod = {name: string; color: string; rows: string[]};
export type Scene = {kind: 'map' | 'module' | 'cta'; start: number; end: number; mod?: number};
export type Stop = {t: number; s: number; x: number; y: number};
export type Node = {label: string; init: string; color: string; num?: number};
export type Reel = {
  rank: number; id: string; slug: string; fps: number; frames: number; dur: number;
  words: W[]; title: [string, string]; pill: string; chips: {label: string; init?: string; ph?: boolean}[];
  boxes: [string, string, string]; hub: string; nodes: Node[]; mapMods: MapMod[]; mods: SMod[];
  panelL: {head: string; lines: string[]}; panelR: {head: string; lines: string[]};
  scenes: Scene[]; stops: Stop[]; litFrom: number; keyword: string; ctaLines: [string, string];
  cta: {comment: number; kw: number; typeFrom: number; typeTo: number; line: number};
  flags: string[];
};
