#!/bin/bash
# usage: build.sh RANK  (silent render -> sfx -> mix)
set -e; R=$1
node chk.mjs >/dev/null; node sfx.mjs $R
npx remotion render src/index.ts Reel$R out/$R-silent.mp4 --concurrency=2 --crf=18 --codec=h264 --log=error
./mix.sh $R
echo BUILD_DONE $R
