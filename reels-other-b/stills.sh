#!/bin/bash
# usage: stills.sh Comp prefix t1 t2 ...  (seconds) -> stills/prefix_<t>.png + sheet
C=$1; P=$2; shift 2
for t in "$@"; do f=$(python3 -c "print(round($t*30))"); npx remotion still src/index.ts $C stills/${P}_$t.png --frame=$f >/dev/null 2>&1 & 
  while [ $(jobs -r | wc -l) -ge 3 ]; do sleep 0.3; done; done; wait
