#!/bin/bash
# usage: mix.sh RANK SLUG  -> out/final-RANK.mp4 ; voice 1.0 + sfx 0.2, two-pass loudnorm I=-14
set -e
R=$1; V=../reels-batch/rank$R.mp3; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/$R-silent.mp4)
MIX="[1:a]volume=1.0,apad[v];[2:a]volume=0.2,apad[s];[v][s]amix=inputs=2:normalize=0:duration=longest,atrim=0:$D"
M=$(ffmpeg -hide_banner -i out/$R-silent.mp4 -i $V -i out/sfx-$R.wav -filter_complex "$MIX,loudnorm=I=-14:TP=-1:LRA=9:print_format=json[a]" -map "[a]" -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$M" | python3 -c "import sys,json;print(json.load(sys.stdin)['$1'])"; }
LN="loudnorm=I=-14:TP=-1:LRA=9:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true"
ffmpeg -v error -y -i out/$R-silent.mp4 -i $V -i out/sfx-$R.wav -filter_complex "$MIX,$LN,aresample=44100[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t $D out/final-$R.mp4
