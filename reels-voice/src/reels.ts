import {Card, Reel, SMod, Stop, W} from './mtypes';
import r14 from './timings/rank14.json';
import r16 from './timings/rank16.json';
import r17 from './timings/rank17.json';
import r22 from './timings/rank22.json';
import r24 from './timings/rank24.json';

const BLUE = '#2E9BFF', TEAL = '#12B5A6', PURPLE = '#7A5CFF', PINK = '#E0489B';
const FULL = {s: 1, x: 540, y: 850};
const HUB = {s: 1.55, x: 540, y: 690}, CHIPS = {s: 1.75, x: 540, y: 330};
const ROW1 = {s: 1.75, x: 540, y: 1060}, ROW2 = {s: 1.75, x: 540, y: 1350}, RES = {s: 1.75, x: 540, y: 1570};
const ROW2R = {s: 1.7, x: 780, y: 1340};

/* real word timings from the json; only the DISPLAY text is tidied (joins like "24" + "-7", brand names) */
const disp = (raw: {w: string; s: number; e: number}[], fix: Record<string, string> = {}, drop: string[] = []): W[] => {
  const out: W[] = [];
  for (const x of raw) {
    if (drop.includes(x.w)) { out[out.length - 1].e = x.e; continue; }
    if (/^[,%-]/.test(x.w) && out.length) { out[out.length - 1].w += x.w; out[out.length - 1].e = x.e; continue; }
    out.push({w: fix[x.w] ?? x.w, s: x.s, e: x.e});
  }
  return out;
};
const mk = (rank: number, dur: number) => ({rank, id: String(rank).padStart(2, '0'), fps: 30, dur, frames: Math.round(dur * 30)});
const stops = (...s: [number, {s: number; x: number; y: number}][]): Stop[] => s.map(([t, v]) => ({t, ...v}));

/* ================= 14 : $1,000 barbershop website chatbot ================= */
const mods14: SMod[] = [
  {name: 'Replies', color: BLUE, title: ['Replies from your ', 'knowledge base', ''], flag: 'SAMPLE TEXT',
   chips: [{label: 'Customer question', at: 8.61}, {label: 'Knowledge base', at: 10.14}],
   cards: [
     {at: 9.2, w: 'full', h: 130, title: 'Replies to all questions', check: true, tone: 'blue'},
     {at: 10.44, w: 'full', h: 170, title: 'Answers come from the knowledge base', sub: 'SAMPLE: services, prices, opening hours', tone: 'good'},
   ]},
  {name: 'Leads + meetings', color: TEAL, title: ['Leads to ', 'CRM', ' + meetings'], flag: 'SAMPLE TEXT',
   chips: [{label: 'New lead', at: 11.3}, {label: 'Meeting', at: 12.82}, {label: 'Slots', at: 13.86}],
   cards: [
     {at: 11.76, w: 'half', h: 140, title: 'Lead added', sub: 'to your CRM', ph: 'CRM', tone: 'blue'},
     {at: 12.82, w: 'half', h: 140, title: 'Meeting booked', ph: 'CAL', tone: 'blue', check: true},
     {at: 13.86, w: 'full', h: 200, title: 'Checks available slots', items: [{t: 'Tue 10:00', at: 14.0}, {t: 'Wed 14:30', at: 14.3}, {t: 'Fri 16:00', at: 14.6}], tone: 'blue'},
     {at: 15.23, w: 'full', h: 100, title: 'Handling everything for you', check: true, tone: 'good'},
   ]},
];
export const REEL_14: Reel = {
  ...mk(14, 20.506122), slug: 'barbershop-website-chatbot', words: disp(r14.words),
  title: ['$1,000 BARBERSHOP', 'WEBSITE CHATBOT'], pill: 'TUTORIAL + TEMPLATE . SELL IT',
  chips: [{label: 'Website chat', ph: true}, {label: 'Messenger', init: 'MSG'}, {label: 'WhatsApp', init: 'WA'}, {label: 'Instagram', init: 'IG'}, {label: 'Facebook', init: 'FB'}],
  boxes: ['CUSTOMER QUESTION', 'RULES . BARBER INFO', 'KNOWLEDGE BASE'], hub: 'WEBSITE CHATBOT',
  nodes: [
    {label: 'Knowledge base', init: 'KB', color: BLUE}, {label: 'Leads', init: 'CRM', color: TEAL},
    {label: 'Your inbox', init: 'GM', color: '#EA4335'}, {label: 'Meetings', init: 'Calendar', color: PURPLE},
  ],
  mapMods: [
    {name: 'Replies', color: BLUE, rows: ['Reads customer question', 'Searches knowledge base', 'Replies to all questions']},
    {name: 'Leads to CRM', color: TEAL, rows: ['Captures every lead', 'Adds it to your CRM']},
    {name: 'Books meetings', color: PURPLE, rows: ['Checks available slots', 'Books the meeting', 'Handles everything']},
    {name: 'Sell it', color: PINK, rows: ['Tutorial with a template', 'Build it for a barbershop', 'Sell it to your clients']},
  ],
  mods: mods14,
  panelL: {head: 'report', lines: ['replies . leads . meetings', 'handled for you']},
  panelR: {head: 'GET THE TEMPLATE', lines: ['Comment: Website Chatbot', 'I send it to your inbox']},
  scenes: [
    {kind: 'map', start: 0, end: 7.55}, {kind: 'module', start: 7.55, end: 11.05, mod: 0},
    {kind: 'module', start: 11.05, end: 16.5, mod: 1}, {kind: 'cta', start: 16.5, end: 20.506},
  ],
  stops: stops([0, FULL], [0.8, CHIPS], [1.9, HUB], [3.4, ROW1], [4.5, ROW2], [5.4, RES], [5.9, FULL]),
  litFrom: 5.2, keyword: 'Website Chatbot', ctaLines: ['Comment', 'and I will send it to you'],
  cta: {comment: 16.71, kw: 17.48, typeFrom: 17.5, typeTo: 18.5, line: 18.61},
  flags: ['Text tiles (no logo supplied): Website chat, KB, CRM, Calendar, CAL', 'Messenger/WhatsApp/Instagram/Facebook chips are illustrative channels (script only says website)', 'SAMPLE cards: services/prices/hours, slot times', 'Hub agent shown as Claude per style brief'],
};

/* ================= 16 : five AI agents ================= */
export const REEL_16: Reel = {
  ...mk(16, 19.278367), slug: 'five-ai-agents-every-business-needs', words: disp(r16.words),
  title: ['FIVE AI AGENTS', 'EVERY BUSINESS NEEDS'], pill: '1 MAIN AGENT . 5 AGENTS',
  chips: [{label: 'Facebook', init: 'FB'}, {label: 'Instagram', init: 'IG'}, {label: 'LinkedIn', init: 'LI'}, {label: 'Gmail', init: 'GM'}, {label: 'WhatsApp', init: 'WA'}],
  boxes: ['YOUR BUSINESS', 'RULES . TONE', 'EXACT TEMPLATES'], hub: 'AI AGENT TEAM',
  nodes: [
    {label: 'Social media', init: 'FB', color: BLUE, num: 1}, {label: 'Booking', init: 'Booking', color: TEAL, num: 2},
    {label: 'Voice', init: 'Voice', color: PURPLE, num: 3},
    {label: 'Email', init: 'GM', color: '#EA4335', num: 4}, {label: 'Cold email', init: 'Cold', color: PINK, num: 5},
    {label: 'Your business', init: 'BOSS', color: BLUE},
  ],
  mapMods: [
    {name: 'Agents 1 + 2', color: BLUE, rows: ['1|Social media agent', '2|Booking agent']},
    {name: 'Agents 3 + 4', color: TEAL, rows: ['3|Voice receptionist', '4|Email receptionist']},
    {name: 'Agent 5', color: PURPLE, rows: ['5|Cold email agent', '+|Exact templates for each']},
  ],
  mods: [
    {name: 'Agents 1 + 2', color: BLUE, title: ['Social media ', '+ booking', ''],
     chips: [{label: 'Social media', at: 3.7, ic: 'FB'}, {label: 'Booking', at: 5.62}],
     cards: [
       {at: 4.17, w: 'full', h: 190, title: 'Social media agent', big: '1', ph: 'FB', tone: 'blue'},
       {at: 5.83, w: 'full', h: 190, title: 'Booking agent', big: '2', ph: 'BOOK', tone: 'blue'},
     ]},
    {name: 'Agents 3 + 4', color: TEAL, title: ['Voice + ', 'email', ' receptionists'],
     chips: [{label: 'Voice', at: 7.46}, {label: 'Email', at: 9.36, ic: 'GM'}],
     cards: [
       {at: 7.67, w: 'full', h: 190, title: 'Voice receptionist', big: '3', ph: 'VOICE', tone: 'blue'},
       {at: 9.62, w: 'full', h: 190, title: 'Email receptionist', big: '4', ph: 'GM', tone: 'blue'},
     ]},
    {name: 'Agent 5', color: PURPLE, title: ['Cold ', 'email', ' agent'],
     chips: [{label: 'Cold email', at: 11.48}],
     cards: [
       {at: 12.12, w: 'full', h: 190, title: 'Cold email agent', big: '5', ph: 'COLD', tone: 'blue'},
       {at: 13.63, w: 'full', h: 130, title: 'The exact templates', sub: 'one for each agent', check: true, tone: 'good'},
     ]},
  ],
  panelL: {head: 'report', lines: ['five agents', 'one main agent']},
  panelR: {head: 'GET THE TEMPLATES', lines: ['Comment: five', 'I send them to you']},
  scenes: [
    {kind: 'map', start: 0, end: 3.05}, {kind: 'module', start: 3.05, end: 6.65, mod: 0},
    {kind: 'module', start: 6.65, end: 10.55, mod: 1}, {kind: 'module', start: 10.55, end: 14.25, mod: 2},
    {kind: 'cta', start: 14.25, end: 19.278367},
  ],
  stops: stops([0, FULL], [0.7, {s: 1.4, x: 540, y: 700}], [2.0, FULL]),
  litFrom: 1.5, keyword: 'five', ctaLines: ['Comment', 'and I will send it to you'],
  cta: {comment: 14.35, kw: 14.47, typeFrom: 14.5, typeTo: 15.0, line: 15.08},
  flags: ['Text tiles (no logo supplied): Booking, Voice, Cold, BOOK, VOICE, COLD', 'Social media agent shown with the Facebook logo; email agents with Gmail', 'Boss cartoon cutout used as "Your business" node', 'Hub agent shown as Claude per style brief'],
};

/* ================= 17 : social media content agent ================= */
const MOD17: SMod[] = [
  {name: 'Posts', color: BLUE, title: ['Creates your ', 'posts', ''], flag: 'SAMPLE TEXT',
   chips: [{label: 'Your business', at: 3.65}, {label: 'AI agent', at: 4.33}],
   cards: [
     {at: 4.85, w: 'full', h: 130, title: 'Posts created automatically', check: true, tone: 'blue'},
     {at: 5.93, w: 'full', h: 190, title: 'Your social media posts', items: [{t: 'SAMPLE post 1', at: 6.1}, {t: 'SAMPLE post 2', at: 6.43}], tone: 'blue'},
   ]},
  {name: 'Images + captions', color: TEAL, title: ['Images ', '+ captions', ''], flag: 'SAMPLE TEXT',
   chips: [{label: 'Your post', at: 7.13}, {label: 'Your brand', at: 9.11}],
   cards: [
     {at: 7.74, w: 'full', h: 170, title: 'High quality images', mini: ['IMG', 'IMG', 'IMG'], tone: 'blue'},
     {at: 9.46, w: 'full', h: 150, title: 'Engaging captions', sub: 'SAMPLE: your caption goes here', tone: 'good'},
   ]},
  {name: 'Publish', color: PURPLE, title: ['Publish across ', 'your channels', ''],
   chips: [{label: 'Everything', at: 10.89}, {label: 'Your channels', at: 11.69}],
   cards: [
     {at: 11.13, w: 'full', h: 120, title: 'Publishes everything', check: true, tone: 'blue'},
     {at: 12.16, w: 'full', h: 170, title: 'Across your social media channels', mini: ['FB', 'IG', 'LI', 'YT', 'TT'], tone: 'blue'},
     {at: 13.32, w: 'full', h: 110, title: 'Without lifting a finger', check: true, tone: 'good'},
   ]},
];
export const REEL_17: Reel = {
  ...mk(17, 30.197551), slug: 'social-media-content-agent', words: disp(r17.words),
  title: ['SOCIAL MEDIA', 'CONTENT AGENT'], pill: 'POSTS . IMAGES . CAPTIONS . PUBLISH',
  chips: [{label: 'Facebook', init: 'FB'}, {label: 'Instagram', init: 'IG'}, {label: 'LinkedIn', init: 'LI'}, {label: 'YouTube', init: 'YT'}, {label: 'TikTok', init: 'TT'}],
  boxes: ['YOUR BUSINESS', 'BRAND RULES . TONE', 'CONTENT IDEAS'], hub: 'CONTENT AGENT',
  nodes: [
    {label: 'Posts', init: 'Posts', color: BLUE}, {label: 'Images', init: 'Images', color: TEAL}, {label: 'Captions', init: 'Captions', color: PURPLE},
    {label: 'X', init: 'X', color: '#0B1830'}, {label: 'Telegram', init: 'TG', color: BLUE}, {label: 'WhatsApp', init: 'WA', color: TEAL},
  ],
  mapMods: [
    {name: 'Posts', color: BLUE, rows: ['Creates social posts', 'Automatically', 'For your business']},
    {name: 'Images', color: TEAL, rows: ['Generates images', 'High quality', 'For every post']},
    {name: 'Captions', color: PURPLE, rows: ['Writes captions', 'Engaging', 'Zero manual work']},
    {name: 'Publish', color: PINK, rows: ['Publishes everything', 'Across your channels', 'Works 24-7']},
  ],
  mods: MOD17,
  panelL: {head: 'report', lines: ['posts . images . captions', 'published for you']},
  panelR: {head: 'GET THE TEMPLATE', lines: ['Comment: social', 'I send it to you']},
  scenes: [
    {kind: 'map', start: 0, end: 3.3}, {kind: 'module', start: 3.3, end: 7.05, mod: 0},
    {kind: 'module', start: 7.05, end: 10.3, mod: 1}, {kind: 'module', start: 10.3, end: 14.4, mod: 2},
    {kind: 'map', start: 14.4, end: 24.85}, {kind: 'cta', start: 24.85, end: 30.197551},
  ],
  stops: stops([0, FULL], [0.8, CHIPS], [2.0, FULL], [14.4, FULL], [15.0, HUB], [17.0, ROW1], [19.4, ROW2], [21.4, RES], [23.2, FULL]),
  litFrom: 17.5, keyword: 'social', ctaLines: ['Comment', 'and I will send it to you'],
  cta: {comment: 24.97, kw: 25.22, typeFrom: 25.25, typeTo: 25.9, line: 25.95},
  flags: ['Text tiles (no logo supplied): Posts, Images, Captions, IMG', 'X/Telegram/WhatsApp/TikTok are illustrative channels (script says "your social media channels")', 'SAMPLE cards: post 1/2, caption text, image slots', 'Voice says "Networks 24-7"; caption shows exactly that, may be a transcription slip for "Works 24-7" (could not verify by listening); map card says "Works 24-7"', 'Voice says "comment higher" (likely "hire"); not shown on screen (CTA has no captions)', 'Hub agent shown as Claude per style brief'],
};

/* ================= 22 : email agent ================= */
export const REEL_22: Reel = {
  ...mk(22, 26.435918), slug: 'email-agent-pinecone-knowledge-base',
  words: disp(r22.words, {ChargeGPT: 'ChatGPT', pine: 'Pinecone', N8N: 'n8n'}, ['cone']),
  title: ['AI EMAIL AGENT', 'DRAFTS THE REPLY'], pill: 'PINECONE KNOWLEDGE BASE . N8N',
  chips: [{label: 'New email', init: 'GM'}, {label: 'Support or not'}, {label: 'Vector knowledge base'}, {label: 'Draft reply'}, {label: 'n8n blueprint'}],
  boxes: ['NEW EMAIL', 'RULES . SUPPORT OR NOT', 'PINECONE KNOWLEDGE BASE'], hub: 'EMAIL AGENT',
  nodes: [
    {label: 'Classifies', init: 'ChatGPT', color: TEAL}, {label: 'Vector KB', init: 'Pinecone', color: PURPLE},
    {label: 'New email', init: 'GM', color: '#EA4335'}, {label: 'Blueprint', init: 'n8n', color: PINK},
  ],
  mapMods: [
    {name: 'New email', color: BLUE, rows: ['Activates when email lands', 'ChatGPT analyzes message', 'Support or not?']},
    {name: 'Knowledge', color: TEAL, rows: ['If support: searches', 'Pinecone vector knowledge base']},
    {name: 'Draft reply', color: PURPLE, rows: ['Generates a full draft', 'Automatically']},
    {name: 'n8n blueprint', color: PINK, rows: ['Download the blueprint', 'Three dots in n8n', 'Import to your workflow']},
  ],
  mods: [
    {name: 'Classify', color: BLUE, title: ['ChatGPT ', 'classifies', ' it'], flag: 'TEXT TILE: ChatGPT',
     chips: [{label: 'New email', at: 3.45, ic: 'GM'}, {label: 'Support or not?', at: 5.96}],
     cards: [
       {at: 3.83, w: 'full', h: 130, title: 'ChatGPT analyzes the message', ph: 'GPT', tone: 'blue'},
       {at: 5.96, w: 'full', h: 190, title: 'Customer support or not?', items: [{t: 'Support', at: 6.17}, {t: 'Not support', at: 6.75}], tone: 'blue'},
     ]},
    {name: 'Knowledge', color: TEAL, title: ['Searches your ', 'knowledge', ' base'], flag: 'TEXT TILE: Pinecone',
     chips: [{label: 'Support email', at: 7.57}, {label: 'Vector knowledge base', at: 9.3}],
     cards: [
       {at: 8.59, w: 'full', h: 130, title: 'The agent searches', sub: 'only if it is support', tone: 'blue'},
       {at: 9.9, w: 'full', h: 170, title: 'Pinecone vector knowledge base', ph: 'PC', tone: 'good'},
     ]},
    {name: 'Draft reply', color: PURPLE, title: ['Drafts the ', 'reply', ' for you'], flag: 'SAMPLE TEXT',
     chips: [{label: 'Knowledge', at: 11.0}, {label: 'Draft', at: 11.6}],
     cards: [
       {at: 11.6, w: 'full', h: 120, title: 'Generates a complete draft reply', tone: 'blue', check: true},
       {at: 12.8, w: 'full', h: 170, title: 'Draft reply', sub: 'SAMPLE: Hi, thanks for your email...', tone: 'good'},
       {at: 13.18, w: 'full', h: 100, title: 'Automatically', check: true, tone: 'good'},
     ]},
  ],
  panelL: {head: 'report', lines: ['email in . draft out', 'support replies ready']},
  panelR: {head: 'GET THE TEMPLATE', lines: ['Comment: email agent', 'I send it to your inbox']},
  scenes: [
    {kind: 'map', start: 0, end: 3.3}, {kind: 'module', start: 3.3, end: 7.35, mod: 0},
    {kind: 'module', start: 7.35, end: 10.95, mod: 1}, {kind: 'module', start: 10.95, end: 14.25, mod: 2},
    {kind: 'map', start: 14.25, end: 19.3}, {kind: 'cta', start: 19.3, end: 26.435918},
  ],
  stops: stops([0, FULL], [0.8, CHIPS], [2.0, FULL], [14.25, FULL], [14.8, ROW2R], [17.3, RES], [17.8, FULL]),
  litFrom: 15.0, keyword: 'email agent', ctaLines: ['Comment', 'and I will send it to you'],
  cta: {comment: 19.39, kw: 19.62, typeFrom: 19.65, typeTo: 20.5, line: 21.1},
  flags: ['Text tiles (no logo supplied): ChatGPT, Pinecone, n8n, GPT, PC', 'Voice says "ChargeGPT" and "pine cone"; captions show ChatGPT and Pinecone (display only, timings unchanged)', 'SAMPLE card: draft reply text', 'Hub agent shown as Claude per style brief (script says ChatGPT classifies; shown as tile)'],
};

/* ================= 24 : social media agent in Make ================= */
export const REEL_24: Reel = {
  ...mk(24, 29.283265), slug: 'social-media-agent-in-make', words: disp(r24.words, {}, []),
  title: ['SOCIAL MEDIA AGENT', 'IN MAKE'], pill: 'AI IMAGES . CAPTIONS . AUTO POST',
  chips: [{label: 'Facebook', init: 'FB'}, {label: 'Instagram', init: 'IG'}, {label: 'LinkedIn', init: 'LI'}, {label: 'YouTube', init: 'YT'}, {label: 'TikTok', init: 'TT'}],
  boxes: ['YOUR BUSINESS', 'BRAND RULES . TONE', 'THE MAKE TEMPLATE'], hub: 'MAKE AGENT',
  nodes: [
    {label: 'Automation', init: 'Make', color: PURPLE}, {label: 'AI images', init: 'AI IMG', color: BLUE}, {label: 'Captions', init: 'Captions', color: TEAL},
    {label: 'X', init: 'X', color: '#0B1830'}, {label: 'Telegram', init: 'TG', color: BLUE}, {label: 'WhatsApp', init: 'WA', color: TEAL},
  ],
  mapMods: [
    {name: 'AI images', color: BLUE, rows: ['Generates AI images', '100% automated', 'No design work']},
    {name: 'Captions', color: TEAL, rows: ['Writes captions', 'Zero manual work']},
    {name: 'Auto post', color: PURPLE, rows: ['Auto posts', 'To your social media', 'Works 24-7']},
    {name: 'Template', color: PINK, rows: ['Download the template', 'Import it', 'Set it up for your business']},
  ],
  mods: [
    {name: 'AI images', color: BLUE, title: ['Generates AI ', 'images', ''], flag: 'SAMPLE TEXT',
     chips: [{label: 'Make agent', at: 6.96}, {label: '100% automated', at: 7.72}],
     cards: [
       {at: 7.72, w: 'full', h: 120, title: '100% automated agent', check: true, tone: 'good'},
       {at: 9.06, w: 'full', h: 190, title: 'AI images', mini: ['IMG', 'IMG', 'IMG'], tone: 'blue'},
     ]},
    {name: 'Captions + auto post', color: TEAL, title: ['Captions + ', 'auto post', ''], flag: 'SAMPLE TEXT',
     chips: [{label: 'AI image', at: 10.23}, {label: 'Your accounts', at: 12.24}],
     cards: [
       {at: 10.4, w: 'full', h: 130, title: 'Writes captions', sub: 'SAMPLE: your caption goes here', tone: 'blue'},
       {at: 11.7, w: 'full', h: 170, title: 'Auto posts to your social media', mini: ['FB', 'IG', 'LI', 'YT'], tone: 'blue'},
       {at: 13.25, w: 'full', h: 100, title: 'Zero manual work', check: true, tone: 'good'},
     ]},
    {name: 'Template', color: PURPLE, title: ['Download, ', 'import', ' + set up'], flag: 'TEXT TILE: Make',
     chips: [{label: 'Template', at: 15.98}, {label: 'Import', at: 17.23}, {label: 'Your business', at: 18.33}],
     cards: [
       {at: 16.38, w: 'full', h: 120, title: 'Download the template', ph: 'Make', check: true, tone: 'blue'},
       {at: 17.51, w: 'full', h: 110, title: 'Import it', check: true, tone: 'blue'},
       {at: 18.1, w: 'full', h: 110, title: 'Set it up for your business', check: true, tone: 'good'},
     ]},
  ],
  panelL: {head: 'report', lines: ['images . captions . posts', 'zero manual work']},
  panelR: {head: 'GET THE TEMPLATE', lines: ['Comment: automate', 'I send it to your DMs']},
  scenes: [
    {kind: 'map', start: 0, end: 6.75}, {kind: 'module', start: 6.75, end: 10.2, mod: 0},
    {kind: 'module', start: 10.2, end: 14.85, mod: 1}, {kind: 'module', start: 14.85, end: 19.2, mod: 2},
    {kind: 'map', start: 19.2, end: 21.45}, {kind: 'cta', start: 21.45, end: 29.283265},
  ],
  stops: stops([0, FULL], [0.9, CHIPS], [2.3, HUB], [3.9, ROW1], [5.0, FULL], [19.2, FULL], [19.4, {s: 1.3, x: 540, y: 800}], [20.0, FULL]),
  litFrom: 19.2, keyword: 'automate', ctaLines: ['Comment', 'and I will send it to you'],
  cta: {comment: 21.58, kw: 22.28, typeFrom: 22.3, typeTo: 23.0, line: 23.36},
  flags: ['Text tiles (no logo supplied): Make, AI IMG, Captions, IMG', 'X/Telegram/WhatsApp/TikTok are illustrative channels', 'SAMPLE cards: caption text, image slots', 'Hub agent shown as Claude per style brief'],
};
export const REELS = [REEL_14, REEL_16, REEL_17, REEL_22, REEL_24];
