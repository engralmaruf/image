import {bundle} from '@remotion/bundler';
import {renderStill, selectComposition} from '@remotion/renderer';
import {REELS} from './out/specs.mjs';
const ranks = process.argv.slice(2).map(Number);
const url = await bundle({entryPoint: 'src/index.ts', webpackOverride: (c) => c});
for (const r of REELS.filter((x) => !ranks.length || ranks.includes(x.rank))) {
  const comp = await selectComposition({serveUrl: url, id: `Reel${r.rank}`});
  const fr = [1, ...r.scenes.slice(1).flatMap((s) => [Math.round((s.start + Math.min(s.end - s.start, 6) * 0.85) * 30)]), r.frames - 2];
  // map mid-tour + map end
  fr.splice(1, 0, Math.round((r.scenes[0].end - 0.7) * 30), Math.round(2.5 * 30));
  for (const f of fr) await renderStill({composition: comp, serveUrl: url, output: `stills/${r.rank}_${String(f).padStart(4, '0')}.png`, frame: Math.min(f, r.frames - 1), scale: 0.5});
  console.log('done', r.rank, fr.join(','));
}
