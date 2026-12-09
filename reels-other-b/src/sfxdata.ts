import {SFX28, D as D28} from './t28';
import {SFX23, D as D23} from './t23';
import {SFX42, D as D42} from './t42';
import {SFX38, D as D38} from './t38';
export const ALL: Record<string, {dur: number; sfx: import('./sfxutil').Sfx}> = {
  '23': {dur: D23, sfx: SFX23},
  '42': {dur: D42, sfx: SFX42},
  '38': {dur: D38, sfx: SFX38},
  '28': {dur: D28, sfx: SFX28},
};
