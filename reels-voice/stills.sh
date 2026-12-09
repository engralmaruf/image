#!/bin/bash
# usage: stills.sh COMP frame... -> out/s<COMP>-<frame>.png
C=$1; shift
for f in "$@"; do npx remotion still src/index.ts $C out/s$C-$f.png --frame=$f --browser-executable=/opt/pw-browsers/chromium --log=error 2>&1 | grep -v "^$" | head -3; done
