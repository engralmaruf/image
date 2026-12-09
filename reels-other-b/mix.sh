#!/bin/bash
# usage: mix.sh RANK OUT.mp4   (needs out/RANK-silent.mp4, audio/rankRANK.mp3, out/sfx-RANK.wav)
R=$1; O=$2
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 audio/rank$R.mp3)
F="[1:a]volume=1.0,apad[v];[2:a]volume=0.2,apad[s];[v][s]amix=inputs=2:normalize=0:duration=longest,atrim=0:$DUR"
# pass 1: measure
M=$(ffmpeg -v info -i out/$R-silent.mp4 -i audio/rank$R.mp3 -i out/sfx-$R.wav -filter_complex "$F,loudnorm=I=-14:TP=-1:LRA=9:print_format=json[a]" -map "[a]" -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$M" | python3 -c "import sys,json;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i out/$R-silent.mp4 -i audio/rank$R.mp3 -i out/sfx-$R.wav -filter_complex "$F,loudnorm=I=-14:TP=-1:LRA=9:measured_I=$(g input_i):measured_LRA=$(g input_lra):measured_TP=$(g input_tp):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true[a]" \
 -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 44100 -t $DUR $O
