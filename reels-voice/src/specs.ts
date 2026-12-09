import {Card, Chip, Mod, Reel, Scene, Section, Tile, W} from './data';
import w26 from './words/rank26.json';
import w36 from './words/rank36.json';
import w43 from './words/rank43.json';
import w47 from './words/rank47.json';
import w48 from './words/rank48.json';
import w52 from './words/rank52.json';

const FPS = 30;
const COLORS = ['#2E9BFF', '#12B5A6', '#7A5CFF', '#E0489B'];
const FB = 'fp_facebook.png', MSG = 'fp_messenger.png', IG = 'fp_instagram.png', YT = 'fp_youtube.png', WA = 'fp_whatsapp.png', GM = 'gmail.png';

const parse = (raw: {words: {w: string; s: number; e: number}[]}): W[] => {
  const out: W[] = [];
  for (const x of raw.words) {
    if ((x.w.startsWith('-') || x.w === '%') && out.length) { const p = out[out.length - 1]; p.w += x.w; p.e = x.e; }
    else out.push({w: x.w, s: x.s, e: x.e});
  }
  return out;
};
const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9$]/g, '');
const mkT = (words: W[]) => (word: string, nth = 1) => {
  let k = 0;
  for (const w of words) if (norm(w.w) === norm(word) && ++k === nth) return w.s;
  throw new Error(`word not found: ${word} #${nth}`);
};

type Spec = {
  rank: number; slug: string; dur: number; raw: {words: {w: string; s: number; e: number}[]};
  build: (T: (w: string, n?: number) => number) => Omit<Reel, 'rank' | 'slug' | 'fps' | 'frames' | 'words' | 'ctaLines' | 'scenes'> & {sc: number[][]; keyword: string};
};
const ck = (at: number, title: string, o: Partial<Card> = {}): Card => ({at, w: 'full', h: 112, title, check: true, tone: 'blue', ...o});
const ch = (label: string, at: number, o: Partial<Tile> = {}): Chip => ({label, at, ...o});
const mod = (i: number, name: string, title: [string, string, string], rows: string[], chips: Chip[], cards: Card[]): Mod => ({name, color: COLORS[i], title, rows, chips, cards});
const n8n: Tile = {label: 'n8n', ph: true};

const SPECS: Spec[] = [
  /* ---------------------------------------------------------------- 26 */
  {rank: 26, slug: 'facebook-comment-automation', dur: 32.835918, raw: w26, build: (T) => ({
    title: ['REPLY TO EVERY', 'FACEBOOK COMMENT'], pill: '100% FREE . FIVE MINUTES . NO API KEY',
    chips: [{label: 'Facebook page', file: FB}, {label: 'Page comments'}, {label: 'Messenger', file: MSG}, {label: 'Video tutorial'}, {label: 'Blueprint'}],
    boxes: ['EVERY PAGE COMMENT', 'REPLY RULES . SAMPLE', 'TUTORIAL + BLUEPRINT'], sys: 'COMMENT REPLY AGENT',
    nodes: [{label: 'Facebook', file: FB, color: '#1877F2'}, {label: 'Messenger', file: MSG, color: '#0A84FF'}, {label: 'Instagram', file: IG, color: '#E0489B'}, {label: 'YouTube', file: YT, color: '#FF3B30'}],
    mods: [
      mod(0, 'Auto replies', ['Reply to ', 'every', ' comment'], ['Reads every page comment', 'Writes the reply', 'Replies on its own', '100% free', 'No API key'],
        [ch('A new comment', T('agent')), ch('Facebook page', T('facebook', 2), {file: FB})],
        [ck(T('automatically'), 'Replies automatically'), ck(T('comment.'), 'Every Facebook page comment', {logo: FB, h: 130})]),
      mod(1, 'One-click connect', ['Connect in ', 'one click', ''], ['Click once', 'Connect your page', 'Linked to the automation', 'No technical setup', 'Done in five minutes'],
        [ch('Your Facebook page', T('connect'), {file: FB})],
        [{at: T('one'), w: 'full', h: 170, title: 'click to connect', big: '1', tone: 'blue'}, ck(T('automation.'), 'Page connected', {tone: 'good', logo: FB})]),
      mod(2, 'Tutorial + blueprint', ['Tutorial ', '+ blueprint', ''], ['Video tutorial', 'Shows how to do it', 'Blueprint included', 'For you or a client', 'Comment to get it'],
        [ch('Tutorial video', T('recorded', 2)), ch('Blueprint', T('blueprint'))],
        [ck(T('showing'), 'Shows how to do it', {sub: 'step by step video'}), ck(T('blueprint'), 'Blueprint available', {sub: 'if you need it', tone: 'good'})]),
      mod(3, 'Free setup', ['', 'Free', ' setup'], ['100% free', 'Five minutes', 'No API key', 'No technical setup', 'Build it yourself'], [], []),
    ],
    panelL: {head: 'report . SAMPLE', lines: ['comment -> reply sent', 'page -> connected']}, panelR: {head: 'RESULT . SAMPLE', lines: ['Every comment answered', 'Video + blueprint sent']},
    sc: [[0, 14.2], [14.2, 18.0, 0], [18.0, 21.8, 1], [21.8, 27.0, 2], [27.0, 0]],
    tour: [[0.6, 'input'], [3.4, 'hub'], [6.9, 'mods1'], [9.4, 'mods2'], [11.6, 'result']], keyword: 'comment',
  })},
  /* ---------------------------------------------------------------- 36 */
  {rank: 36, slug: 'website-chatbot-agent', dur: 29.64898, raw: w36, build: (T) => ({
    title: ['$500 WEBSITE', 'CHATBOT AI AGENT'], pill: 'VISITORS INTO CUSTOMERS',
    chips: [{label: 'Website visitor'}, {label: 'Customer question'}, {label: 'Gmail', file: GM}, {label: 'Calendly', ph: true}, {label: 'CRM', ph: true}],
    boxes: ['EVERY VISITOR', 'REPLY RULES . SAMPLE', 'BOOKING SLOTS'], sys: 'WEBSITE CHATBOT',
    nodes: [{label: 'Gmail', file: GM, color: '#EA4335'}, {label: 'Calendly', ph: true, color: '#2E9BFF'}, {label: 'CRM', ph: true, color: '#12B5A6'}, {label: 'WhatsApp', file: WA, color: '#22C55E'}],
    mods: [
      mod(0, 'Replies + books', ['Replies ', '+ books', ''], ['Replies to questions', 'Instantly', 'Books meetings', 'Through Calendly', 'No typing from you'],
        [ch('Customer question', T('questions.')), ch('Calendly', T('calendly.'), {ph: true})],
        [ck(T('instantly'), 'Replies instantly', {sub: 'to customer questions'}), ck(T('calendly.'), 'Meeting booked', {ph: 'Calendly', tone: 'good', h: 130})]),
      mod(1, 'Leads + follow-up', ['Leads ', '+ follow-up', ''], ['Captures leads', 'Adds them to your CRM', 'Sends follow-up emails', 'Shares booking slots', 'All automatic'],
        [ch('A new lead', T('captures')), ch('CRM', T('crm.'), {ph: true})],
        [ck(T('leads'), 'Lead captured', {h: 100}), ck(T('crm.'), 'Added to your CRM', {ph: 'CRM', h: 100}), ck(T('follow-up'), 'Follow-up emails sent', {logo: GM, h: 100}), ck(T('shares'), 'Booking slots shared', {sub: 'available times', h: 112})]),
      mod(2, 'Always on', ['Runs ', 'around the clock', ''], ['Runs around the clock', 'Zero manual work', 'Replies, books, follows up', 'Leads kept in the CRM', 'Your website works for you'],
        [ch('Your website', T('everything'))],
        [ck(T('around'), 'Around the clock', {sub: 'no days off'}), ck(T('zero'), 'Zero manual work', {tone: 'good'}), ck(T('blueprint'), 'Own this blueprint', {sub: 'for your business'})]),
      mod(3, 'Blueprint', ['', 'Blueprint', ''], ['Blueprint for your business', 'Comment chatbot', 'Sent to your inbox', 'AI automation setup', 'Check my bio'], [], []),
    ],
    panelL: {head: 'report . SAMPLE', lines: ['visitor -> reply sent', 'lead -> in CRM']}, panelR: {head: 'RESULT . SAMPLE', lines: ['Visitors turn into customers', 'Booked meetings in Calendly']},
    sc: [[0, 8.0], [8.0, 13.0, 0], [13.0, 19.8, 1], [19.8, 23.95, 2], [23.95, 0]],
    tour: [[0.6, 'input'], [2.9, 'hub'], [4.6, 'mods1'], [6.0, 'result']], keyword: 'chatbot',
  })},
  /* ---------------------------------------------------------------- 43 */
  {rank: 43, slug: 'facebook-posting-system-n8n', dur: 29.23102, raw: w43, build: (T) => ({
    title: ['FACEBOOK POSTING', 'ON AUTOPILOT'], pill: 'BUILT IN N8N . NO MANUAL WORK',
    chips: [{label: 'Schedule node'}, {label: 'Gemini', ph: true}, {label: 'Nano Banana', ph: true}, {label: 'Template'}, {label: 'Facebook', file: FB}],
    boxes: ['SCHEDULE . EVERY DAY', 'CAPTION + IMAGE PROMPT', 'BRAND TEMPLATE'], sys: 'FACEBOOK POSTING SYSTEM',
    nodes: [{label: 'n8n', ph: true, color: '#FF6D5A'}, {label: 'Gemini', ph: true, color: '#7A5CFF'}, {label: 'Nano Banana', ph: true, color: '#FFB000'}, {label: 'Facebook', file: FB, color: '#1877F2'}],
    mods: [
      mod(0, 'Schedule + Gemini', ['Schedule ', '+ Gemini', ''], ['Schedule node in n8n', 'Posts every day', 'Gemini writes the caption', 'Gemini writes the image prompt', 'Automatic'],
        [ch('Schedule node', T('schedule'), n8n), ch('Every day', T('every'))],
        [ck(T('schedule'), 'Schedule node', {ph: 'n8n', h: 100}), ck(T('posts'), 'Posts every day', {tone: 'good', h: 100}),
         {at: T('gemini.'), w: 'full', h: 190, title: 'Gemini writes', ph: 'Gemini', tone: 'blue', items: [{t: 'Caption', at: T('caption')}, {t: 'Image prompt', at: T('prompt.')}]}]),
      mod(1, 'Image + brand', ['Image ', '+ brand', ''], ['Nano Banana creates the image', 'A template brands it', 'Branded post', 'Step by step', 'Ready to post'],
        [ch('Image prompt', T('next')), ch('Template', T('template'))],
        [ck(T('nanobanana'), 'Creates the image', {ph: 'Nano Banana', h: 120}),
         {at: T('template'), w: 'full', h: 170, title: 'Template turns it into', tone: 'blue', items: [{t: 'Branded post', at: T('branded')}]}]),
      mod(2, 'On autopilot', ['All on ', 'autopilot', ''], ['Content', 'Image', 'Branding', 'Posted', 'All on autopilot'],
        [ch('Runs step by step', T('everything'))],
        [{at: T('everything'), w: 'full', h: 190, title: 'Step by step', tone: 'blue', items: [{t: 'Content', at: T('content,')}, {t: 'Image', at: T('image,')}, {t: 'Branding', at: T('branding,')}, {t: 'Posted', at: T('posted,')}]},
         ck(T('autopilot.'), 'All on autopilot', {tone: 'good', logo: FB, h: 130})]),
      mod(3, 'Blueprint', ['', 'Blueprint', ''], ['Blueprint of the system', 'Comment social media agent', 'Sent to your inbox', 'Built in n8n', 'No manual work'], [], []),
    ],
    panelL: {head: 'report . SAMPLE', lines: ['caption + image ready', 'post -> published']}, panelR: {head: 'RESULT . SAMPLE', lines: ['Branded post on Facebook', 'Posted on autopilot']},
    sc: [[0, 6.0], [6.0, 14.4, 0], [14.4, 19.4, 1], [19.4, 24.4, 2], [24.4, 0]],
    tour: [[0.6, 'input'], [2.6, 'hub'], [4.0, 'mods1']], keyword: 'social media agent',
  })},
  /* ---------------------------------------------------------------- 47 */
  {rank: 47, slug: 'n8n-booking-chatbot', dur: 24.790204, raw: w47, build: (T) => ({
    title: ['N8N WEBSITE', 'BOOKING CHATBOT'], pill: 'QUALIFY . ANSWER . BOOK',
    chips: [{label: 'Website visitor'}, {label: 'What they need'}, {label: 'Calendar', ph: true}, {label: 'Confirmation'}, {label: 'Reschedule link'}],
    boxes: ['EVERY VISITOR', 'QUESTIONS + ANSWERS', 'YOUR CALENDAR'], sys: 'BOOKING CHATBOT',
    nodes: [{label: 'n8n', ph: true, color: '#FF6D5A'}, {label: 'Calendar', ph: true, color: '#2E9BFF'}, {label: 'Gmail', file: GM, color: '#EA4335'}, {label: 'WhatsApp', file: WA, color: '#22C55E'}],
    mods: [
      mod(0, 'Qualify + answer', ['Qualify ', '+ answer', ''], ['Asks what they need first', 'Qualifies every visitor', 'Answers their questions', 'Without you typing', 'Instantly'],
        [ch('What they need', T('need')), ch('Their questions', T('questions'))],
        [ck(T('asks'), 'Asks what they need first', {h: 120}), ck(T('answers'), 'Answers their questions', {sub: 'instantly, without you typing', h: 140})]),
      mod(1, 'Book + confirm', ['Book ', '+ confirm', ''], ['Syncs to your calendar', 'Locks in the time', 'Sends the confirmation', 'Sends the reschedule link', 'Automatically'],
        [ch('Your calendar', T('calendar'), {ph: true, label: 'Calendar'})],
        [ck(T('syncs'), 'Syncs to your calendar', {ph: 'Calendar', h: 110}), ck(T('locks'), 'Time locked in', {h: 96}), ck(T('confirmation'), 'Confirmation sent', {h: 96}), ck(T('reschedule'), 'Reschedule link sent', {h: 96}), ck(T('book'), 'Books calls while you sleep', {tone: 'good', h: 100})]),
      mod(2, 'While you sleep', ['Books ', 'while you sleep', ''], ['Traffic comes in', 'Visitors qualified', 'Calls booked', 'Confirmed', 'While you sleep'], [], []),
      mod(3, 'Template', ['', 'Template', ''], ['Template for your business', 'Comment chatbot', 'Sent to your inbox', 'Built in n8n', 'AI automation setup'], [], []),
    ],
    panelL: {head: 'report . SAMPLE', lines: ['visitor -> qualified', 'call -> booked']}, panelR: {head: 'RESULT . SAMPLE', lines: ['Booked calls on your calendar', 'Confirmation + reschedule sent']},
    sc: [[0, 6.5], [6.5, 10.6, 0], [10.6, 18.2, 1], [18.2, 0]],
    tour: [[0.6, 'input'], [2.4, 'hub'], [4.2, 'mods1']], keyword: 'chatbot',
  })},
  /* ---------------------------------------------------------------- 48 */
  {rank: 48, slug: 'hotel-retreat-booking-agent', dur: 28.26449, raw: w48, build: (T) => ({
    title: ['HOTEL BOOKING', 'AGENT 24/7'], pill: 'RETREAT BUSINESS . CALIFORNIA',
    chips: [{label: 'Guest message'}, {label: 'WhatsApp', file: WA}, {label: 'Messenger', file: MSG}, {label: 'Availability'}, {label: 'Calendar', ph: true}],
    boxes: ['GUEST MESSAGES AT NIGHT', 'ANSWER RULES . SAMPLE', 'AVAILABILITY'], sys: 'HOTEL BOOKING AGENT',
    nodes: [{label: 'WhatsApp', file: WA, color: '#22C55E'}, {label: 'Messenger', file: MSG, color: '#0A84FF'}, {label: 'Gmail', file: GM, color: '#EA4335'}, {label: 'Calendar', ph: true, color: '#2E9BFF'}],
    mods: [
      mod(0, 'AI answers', ['The AI ', 'answers', ' instantly'], ['A visitor asks a question', 'AI answers instantly', 'Built for a retreat business', 'In California', 'No one waiting'],
        [ch('Guest question', T('visitor')), ch('At night', T('night', 2))],
        [ck(T('retreat'), 'Built for a retreat business', {sub: 'in California', h: 130}), ck(T('answers'), 'AI answers instantly', {tone: 'good', h: 110})]),
      mod(1, 'Checks + books', ['Checks ', '+ books', ''], ['Checks availability', 'Books into the calendar', '24/7', 'No one on the other end', 'Zero manual work'],
        [ch('Availability', T('availability.'))],
        [ck(T('checks'), 'Checks availability', {h: 110}), ck(T('calendar.'), 'Booked into the calendar', {ph: 'Calendar', tone: 'good', h: 130}), {at: T('24'), w: 'full', h: 190, title: 'no one on the other end', big: '24/7', tone: 'blue'}]),
      mod(2, 'Fully booked', ['Fully ', 'booked', ''], ['Calendar fully booked', 'Zero manual work', 'Day and night', 'Guests get answers', 'You keep the bookings'],
        [ch('Your calendar', T('calendar', 2), {ph: true, label: 'Calendar'})],
        [ck(T('fully'), 'Calendar fully booked', {ph: 'Calendar', tone: 'good', h: 130}), ck(T('zero'), 'Zero manual work', {h: 110})]),
      mod(3, 'The night problem', ['The ', 'night', ' problem'], ['Guest messages at night', 'Asks about availability', 'No one replies', 'Booked elsewhere by morning', 'Lost booking'], [], []),
    ],
    panelL: {head: 'report . SAMPLE', lines: ['guest msg -> answered', 'dates -> booked']}, panelR: {head: 'RESULT . SAMPLE', lines: ['Calendar fully booked', 'Zero manual work']},
    sc: [[0, 9.5], [9.5, 15.6, 0], [15.6, 20.9, 1], [20.9, 24.0, 2], [24.0, 0]],
    tour: [[0.6, 'input'], [3.3, 'hub'], [5.8, 'mods2'], [7.4, 'result']], keyword: 'hire',
  })},
  /* ---------------------------------------------------------------- 52 */
  {rank: 52, slug: 'email-reply-agent', dur: 25.260408, raw: w52, build: (T) => ({
    title: ['YOUR EMAIL AGENT', 'REPLIES IN YOUR VOICE'], pill: 'OPENS . DRAFTS . FLAGS . SUMMARISES',
    chips: [{label: 'Gmail', file: GM}, {label: 'Every message'}, {label: 'Your writing style'}, {label: 'Priority emails'}, {label: 'Summaries'}],
    boxes: ['EVERY CLIENT EMAIL', 'YOUR VOICE . STYLE', 'OUT OF SCOPE RULES'], sys: 'EMAIL REPLY AGENT',
    nodes: [{label: 'Gmail', file: GM, color: '#EA4335'}, {label: 'n8n', ph: true, color: '#FF6D5A'}, {label: 'Priority', color: '#E0489B'}, {label: 'Summary', color: '#12B5A6'}],
    mods: [
      mod(0, 'Read + draft', ['Read ', '+ draft', ''], ['Opens every message', 'Understands the ask', 'Drafts personalised replies', 'Instantly', 'In your voice'],
        [ch('Your inbox', T('opens'), {file: GM}), ch('Their question', T('asking,'))],
        [ck(T('opens'), 'Opens every message', {logo: GM, h: 100}), ck(T('understands'), 'Understands the ask', {h: 100}), ck(T('drafts'), 'Drafts replies in your voice', {sub: 'personalised, instantly', tone: 'good', h: 140})]),
      mod(1, 'Learns + prioritises', ['Learns ', '+ prioritises', ''], ['Learns your writing style', 'Catches high priority emails', 'Flags out-of-scope emails', 'Sends summaries', 'You stay in control'],
        [ch('Your writing style', T('writing'))],
        [ck(T('learns'), 'Learns your writing style', {h: 120}), ck(T('high'), 'High priority first', {tone: 'good', h: 120})]),
      mod(2, 'Flags + summaries', ['Flags ', '+ summaries', ''], ['Flags anything out of scope', 'Outside your wheelhouse', 'Sends summaries', 'Always in control', 'Less backlog'],
        [ch('Out of scope', T('outside'))],
        [ck(T('flags'), 'Flags what is out of scope', {sub: 'outside your wheelhouse', h: 130}), ck(T('summaries'), 'Sends summaries', {h: 110}), ck(T('always'), 'You are always in control', {tone: 'good', h: 110})]),
      mod(3, 'Your voice', ['Your ', 'voice', ''], ['Personalised replies', 'Learns your style', 'Template for your inbox', 'Comment email agent', 'Check my bio'], [], []),
    ],
    panelL: {head: 'report . SAMPLE', lines: ['email -> draft ready', 'urgent -> flagged']}, panelR: {head: 'RESULT . SAMPLE', lines: ['Replies drafted in your voice', 'Summary of the inbox']},
    sc: [[0, 4.6], [4.6, 10.3, 0], [10.3, 14.0, 1], [14.0, 18.4, 2], [18.4, 0]],
    tour: [[0.5, 'input'], [2.1, 'hub'], [3.1, 'mods1']], keyword: 'email agent',
  })},
];

export const REELS: Reel[] = SPECS.map((s) => {
  const words = parse(s.raw), T = mkT(words);
  const b = s.build(T);
  const frames = Math.round(s.dur * FPS);
  const total = frames / FPS;
  const scenes: Scene[] = b.sc.map((x, i) => {
    if (i === 0) return {kind: 'map', start: 0, end: x[1]};
    if (x.length === 3) return {kind: 'module', start: x[0], end: x[1], mod: x[2]};
    return {kind: 'cta', start: x[0], end: total};
  });
  const {sc, ...rest} = b;
  return {rank: s.rank, slug: s.slug, fps: FPS, frames, words, ctaLines: ['Comment', 'and I will send it to you'], scenes, ...rest};
});
