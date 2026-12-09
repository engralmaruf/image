export type Sfx = {pops: number[]; ticks: number[]; swishes: number[]};
export const typeTicks = (start: number, len: number, cps: number, every = 3) => {
  const out: number[] = [];
  for (let k = 0; k < len; k += every) out.push(start + k / cps);
  return out;
};
