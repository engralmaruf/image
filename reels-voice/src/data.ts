export type W = {w: string; s: number; e: number};
/** brand tile: file = real logo from public/logos; ph = brand without a supplied logo (labelled placeholder); neither = plain function tile */
export type Tile = {label: string; file?: string; ph?: boolean; color?: string};
export type Chip = Tile & {at: number};
export type Item = {t: string; at: number};
export type Card = {
  at: number; w: 'full' | 'half'; h: number; title: string; sub?: string;
  items?: Item[]; big?: string; tone?: 'good' | 'blue'; check?: boolean;
  logo?: string; ph?: string; // real logo file / placeholder brand label
};
export type Mod = {name: string; color: string; title: [string, string, string]; rows: string[]; chips: Chip[]; cards: Card[]};
export type Scene = {kind: 'map' | 'module' | 'cta'; start: number; end: number; mod?: number};
export type Section = 'input' | 'hub' | 'mods1' | 'mods2' | 'result' | 'full';
export type Reel = {
  rank: number; slug: string; fps: number; frames: number; words: W[];
  title: [string, string]; pill: string; chips: Tile[]; boxes: [string, string, string]; sys: string;
  nodes: (Tile & {color: string})[]; mods: Mod[];
  panelL: {head: string; lines: string[]}; panelR: {head: string; lines: string[]};
  scenes: Scene[]; tour: [number, Section][]; keyword: string; ctaLines: [string, string];
};
