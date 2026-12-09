#!/bin/bash
# usage: mix.sh A  -> out/final-A.mp4
R=$1
ffmpeg -v error -y -i out/$R-silent.mp4 -i audio/voice-$R.mp3 -i out/sfx-$R.wav -filter_complex \
"[1:a]volume=1.0,apad[v];[2:a]volume=0.2,apad[s];[v][s]amix=inputs=2:normalize=0:duration=longest,loudnorm=I=-14:TP=-1:LRA=11,atrim=0:$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/$R-silent.mp4)[a]" \
-map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 44100 -shortest out/final-$R.mp4
