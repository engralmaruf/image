import {parseWords, WORDS_A, WORDS_B, W} from './words';

export type Chip = {label: string; at: number};
export type Item = {t: string; at: number};
export type Card = {
  at: number; w: 'full' | 'half'; h: number; title: string; sub?: string;
  items?: Item[]; big?: string; tone?: 'good' | 'bad' | 'blue'; check?: boolean;
  approve?: {click: number}; publish?: {labels: string[]}; mini?: string[]; ph?: string;
};
export type Mod = {
  name: string; color: string; title: [string, string, string];
  rows: string[]; chips: Chip[]; cards: Card[];
};
export type Scene = {kind: 'map' | 'module' | 'cta'; start: number; end: number; mod?: number};
export type Stop = {t: number; s: number; x: number; y: number};
export type Reel = {
  id: string; slug: string; fps: number; frames: number; audio: string;
  words: W[]; title: [string, string]; pill: string; chips: {label: string; init: string}[];
  boxes: [string, string, string]; nodes: {label: string; init: string; color: string}[];
  mods: Mod[]; panelL: {head: string; lines: string[]}; panelR: {head: string; lines: string[]};
  scenes: Scene[]; stops: Stop[]; litFrom: number; keyword: string; ctaLines: [string, string];
  note?: string;
};

export const COLORS = ['#2E9BFF', '#12B5A6', '#7A5CFF', '#E0489B'];
const FULL = {s: 1, x: 540, y: 850};

export const REEL_A: Reel = {
  id: 'A', slug: 'claude-youtube-agent-skill-pack', fps: 30, frames: 1731, audio: 'voice-A.mp3',
  words: parseWords(WORDS_A),
  title: ['CLAUDE RUNS YOUR', 'YOUTUBE CHANNEL'],
  pill: 'FREE SKILL PACK . 11 SKILLS',
  chips: [
    {label: 'YouTube', init: 'YT'}, {label: 'Your channel', init: 'CH'}, {label: 'Your week', init: 'WK'},
    {label: 'Comments', init: 'CM'}, {label: 'Top videos', init: 'TV'},
  ],
  boxes: ['YOUR CHANNEL', 'THE LINK . PASTE IT', 'CLAUDE SKILL PACK'],
  nodes: [
    {label: 'YouTube', init: 'YT', color: '#FF3B30'}, {label: 'Comments', init: 'CM', color: '#2E9BFF'},
    {label: 'Thumbnail', init: 'TN', color: '#7A5CFF'}, {label: 'Script', init: 'SC', color: '#12B5A6'},
  ],
  mods: [
    {name: 'Setup', color: COLORS[0], title: ['Setup in a ', 'minute', ''],
     rows: ['Open Claude', 'Paste the link', 'Ask it to install', 'Free pack', '11 skills'],
     chips: [{label: 'Open Claude', at: 9.2}, {label: 'Paste the link', at: 10.14}, {label: 'Ask it to install', at: 11.12}],
     cards: [
       {at: 11.6, w: 'full', h: 110, title: 'Skill pack installed', check: true, tone: 'good'},
       {at: 13.64, w: 'full', h: 110, title: 'It is a free pack', sub: 'Not just one skill', tone: 'blue'},
       {at: 15.8, w: 'full', h: 200, title: 'skills in one pack', big: '11', tone: 'blue'},
     ]},
    {name: 'Plan + Engage', color: COLORS[1], title: ['Plan ', '+ Engage', ''],
     rows: ['Plans your whole week', 'What to post', 'When to post', 'Who to engage with', 'Manages comments'],
     chips: [{label: 'Your channel', at: 21.82}, {label: 'Your week', at: 22.68}, {label: 'Your comments', at: 28.5}],
     cards: [
       {at: 22.68, w: 'full', h: 190, title: 'Plans your whole week', items: [{t: 'What to post', at: 23.76}, {t: 'When to post', at: 24.7}, {t: 'Who to engage with', at: 25.6}]},
       {at: 27.1, w: 'full', h: 100, title: 'No more guessing', check: true, tone: 'good'},
       {at: 28.9, w: 'full', h: 110, title: 'Manages your comments', check: true, tone: 'blue'},
     ]},
    {name: 'Create', color: COLORS[2], title: ['', 'Create', ''],
     rows: ['Helps edit the video', 'Designs thumbnail', 'Designs title', 'Writes your script', '21 hook formulas'],
     chips: [{label: 'Your video', at: 30.5}, {label: 'Your thumbnail', at: 32.18}, {label: 'Your script', at: 35.08}],
     cards: [
       {at: 30.84, w: 'full', h: 110, title: 'Helps edit the video', check: true, tone: 'blue'},
       {at: 32.84, w: 'full', h: 150, title: 'Designs thumbnail + title', items: [{t: 'Thumbnail', at: 32.84}, {t: 'Title', at: 33.2}]},
       {at: 35.76, w: 'full', h: 200, title: 'hook formulas for your script', big: '21', tone: 'blue'},
     ]},
    {name: 'Virality skill', color: COLORS[3], title: ['The ', 'virality', ' skill'],
     rows: ['Scans top videos', 'Breaks down titles', 'Breaks down hooks', 'Breaks down structure', 'Reworks in your voice'],
     chips: [{label: 'Top videos in your niche', at: 41.38}],
     cards: [
       {at: 40.6, w: 'full', h: 100, title: 'Scans the top videos', sub: 'in your niche', tone: 'blue'},
       {at: 42.64, w: 'full', h: 150, title: 'Breaks down their', items: [{t: 'Titles', at: 43.36}, {t: 'Hooks', at: 44.16}, {t: 'Structure', at: 44.66}]},
       {at: 46.18, w: 'full', h: 150, title: 'Reworks the ideas for', items: [{t: 'Your audience', at: 47.84}, {t: 'In your voice', at: 48.76}]},
     ]},
  ],
  panelL: {head: 'FREE PACK . 11 SKILLS', lines: ['one small crew', 'living inside Claude']},
  panelR: {head: 'GET THE LINK', lines: ['Follow + comment YT', 'I send it to your DMs']},
  scenes: [
    {kind: 'map', start: 0, end: 8.94},
    {kind: 'module', start: 8.94, end: 17.0, mod: 0},
    {kind: 'map', start: 17.0, end: 21.5},
    {kind: 'module', start: 21.5, end: 29.8, mod: 1},
    {kind: 'module', start: 29.8, end: 37.7, mod: 2},
    {kind: 'module', start: 37.7, end: 50.0, mod: 3},
    {kind: 'map', start: 50.0, end: 53.5},
    {kind: 'cta', start: 53.5, end: 57.7},
  ],
  stops: [
    {t: 0, ...FULL}, {t: 0.7, s: 1.75, x: 540, y: 330}, {t: 2.3, s: 1.55, x: 540, y: 690},
    {t: 4.4, s: 1.75, x: 540, y: 1060}, {t: 6.3, s: 1.75, x: 540, y: 1350}, {t: 7.9, ...FULL},
    {t: 17.0, s: 1.3, x: 540, y: 1100}, {t: 19.2, s: 1.6, x: 540, y: 700}, {t: 21.0, ...FULL},
    {t: 49.9, ...FULL},
  ],
  litFrom: 50.0, keyword: 'YT', ctaLines: ['Comment', 'and I will send it to you'],
};

export const REEL_B: Reel = {
  id: 'B', slug: 'my-social-media-runs-on-claude', fps: 30, frames: 1976, audio: 'voice-B.mp3',
  words: parseWords(WORDS_B),
  title: ['MY SOCIAL MEDIA', 'RUNS ON CLAUDE'],
  pill: 'ONE IDEA IN',
  chips: [
    {label: 'Video link', init: 'VL'}, {label: 'Voice note', init: 'VN'}, {label: 'Rough thought', init: 'RT'},
    {label: 'Style notes', init: 'SN'}, {label: 'Your idea', init: 'ID'},
  ],
  boxes: ['ONE IDEA', 'YOUR TONE . STYLE NOTES', 'APPROVAL QUEUE'],
  nodes: [
    {label: 'LinkedIn', init: 'LI', color: '#0A66C2'}, {label: 'X', init: 'X', color: '#0B1830'},
    {label: 'Instagram', init: 'IG', color: '#E0489B'}, {label: 'Facebook', init: 'FB', color: '#1877F2'},
  ],
  mods: [
    {name: 'Capture', color: COLORS[0], title: ['', 'Capture', ''],
     rows: ['Video link', 'Voice note', 'Rough thought', 'Best angles', 'Hooks + outline'],
     chips: [{label: 'Video link', at: 17.84}, {label: 'Voice note', at: 18.78}, {label: 'Rough thought', at: 19.84}],
     cards: [
       {at: 22.44, w: 'half', h: 130, title: 'Best angles', tone: 'blue', check: true},
       {at: 23.74, w: 'half', h: 130, title: 'Hooks', tone: 'blue', check: true},
       {at: 24.44, w: 'half', h: 130, title: 'Quotable lines', tone: 'blue', check: true},
       {at: 25.76, w: 'half', h: 130, title: 'Carousel outline', tone: 'blue', check: true},
     ]},
    {name: 'Your tone', color: COLORS[1], title: ['Your ', 'tone', ''],
     rows: ['Saved style notes', 'Writes in your tone', 'Sounds like you', 'Not like a robot', 'Every caption'],
     chips: [{label: 'Your saved style notes', at: 30.52}],
     cards: [
       {at: 30.96, w: 'full', h: 110, title: 'Claude writes from your style notes', tone: 'blue', check: true},
       {at: 32.82, w: 'full', h: 150, title: 'Sounds like you', sub: 'SAMPLE: "One idea, said the way I would say it."', tone: 'good', check: true},
       {at: 34.4, w: 'full', h: 150, title: 'Not like a robot', sub: 'SAMPLE: "Leveraging synergies to optimize engagement."', tone: 'bad'},
     ]},
    {name: 'Every channel', color: COLORS[2], title: ['Every ', 'channel', ''],
     rows: ['LinkedIn', 'X', 'Instagram', 'Facebook', 'Image or video each'],
     chips: [{label: 'The same idea', at: 38.6}],
     cards: [
       {at: 40.58, w: 'half', h: 130, title: 'LinkedIn', sub: 'reshaped', ph: 'LI'},
       {at: 41.36, w: 'half', h: 130, title: 'X', sub: 'reshaped', ph: 'X'},
       {at: 41.96, w: 'half', h: 130, title: 'Instagram', sub: 'reshaped', ph: 'IG'},
       {at: 42.7, w: 'half', h: 130, title: 'Facebook', sub: 'reshaped', ph: 'FB'},
       {at: 44.56, w: 'full', h: 140, title: 'Image or video for each one', mini: ['LI', 'X', 'IG', 'FB'], tone: 'blue'},
     ]},
    {name: 'Approve and publish', color: COLORS[3], title: ['Approve and ', 'publish', ''],
     rows: ['One queue', 'You read it', 'You say yes', 'Then Claude publishes', 'Through Buffer'],
     chips: [{label: 'Draft 1', at: 50.24}, {label: 'Draft 2', at: 50.56}, {label: 'Draft 3', at: 50.92}],
     cards: [
       {at: 50.92, w: 'full', h: 130, title: 'Every draft waits in one queue', sub: 'SAMPLE queue', tone: 'blue'},
       {at: 52.3, w: 'full', h: 150, title: 'You read it. You say yes.', approve: {click: 53.3}},
       {at: 54.74, w: 'full', h: 200, title: 'Only then Claude publishes', publish: {labels: ['LI', 'X', 'IG', 'FB']}},
     ]},
  ],
  panelL: {head: 'ONE IDEA IN', lines: ['posts for every', 'channel out']},
  panelR: {head: 'WHAT STOPS AND ASKS YOU', lines: ['Every draft waits in one queue', 'You say yes, then it publishes']},
  scenes: [
    {kind: 'map', start: 0, end: 15.3},
    {kind: 'module', start: 15.3, end: 27.1, mod: 0},
    {kind: 'module', start: 27.1, end: 35.75, mod: 1},
    {kind: 'module', start: 35.75, end: 47.0, mod: 2},
    {kind: 'module', start: 47.0, end: 56.4, mod: 3},
    {kind: 'map', start: 56.4, end: 63.7},
    {kind: 'cta', start: 63.7, end: 65.84},
  ],
  stops: [
    {t: 0, ...FULL}, {t: 1.2, s: 1.75, x: 540, y: 330}, {t: 3.6, s: 1.55, x: 540, y: 690},
    {t: 6.4, s: 1.75, x: 540, y: 1060}, {t: 9.0, s: 1.75, x: 540, y: 1350}, {t: 11.4, s: 1.75, x: 300, y: 1560},
    {t: 13.2, s: 1.75, x: 780, y: 1560}, {t: 14.5, ...FULL}, {t: 56.4, ...FULL},
  ],
  litFrom: 56.4, keyword: 'S', ctaLines: ['Comment', 'and I will send it to you'],
};
export const REELS = [REEL_A, REEL_B];
