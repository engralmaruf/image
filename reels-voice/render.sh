#!/bin/bash
# usage: render.sh RANK SLUG
R=$1; S=$2
npx remotion render src/index.ts Map$R out/map$R-silent.mp4 --concurrency=2 --crf=18 --browser-executable=/opt/pw-browsers/chromium --log=error --muted && ./mix2.sh $R $S
