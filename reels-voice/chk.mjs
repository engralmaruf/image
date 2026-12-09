import {build} from 'esbuild';await build({entryPoints:['src/specs.ts'],bundle:true,format:'esm',outfile:'out/specs.mjs',logLevel:'error',loader:{'.json':'json'}});
const {REELS}=await import('./out/specs.mjs?'+Date.now());for(const r of REELS)console.log(r.rank,r.frames,r.scenes.map(s=>s.kind[0]+s.start+'-'+s.end.toFixed(1)).join(' '));
