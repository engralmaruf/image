#!/bin/bash
for id in 19 18 20; do npx remotion render src/index.ts R$id out/r$id-silent.mp4 --concurrency=2 --crf=18 --browser-executable=/opt/pw-browsers/chromium > out/r$id.log 2>&1; done
echo ALLDONE > out/chain.done
