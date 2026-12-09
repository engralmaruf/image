#!/bin/bash
# usage: mix2.sh RANK SLUG  -> ../reels-map-a/reel-NN-slug.mp4  (voice 1.0 + sfx 0.2, two-pass loudnorm I=-14 TP=-1 LRA=9)
R=$1; S=$2; set -e
V=public/audio/rank$R.mp3; SIL=out/map$R-silent.mp4; SFX=out/sfx-$R.wav
OUT=../reels-map-a/reel-$R-$S.mp4; mkdir -p ../reels-map-a
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $V)
MIXF="[1:a]volume=1.0,apad[v];[2:a]volume=0.2,apad[s];[v][s]amix=inputs=2:normalize=0:duration=longest,atrim=0:$D[m]"
M=$(ffmpeg -hide_banner -i $SIL -i $V -i $SFX -filter_complex "$MIXF;[m]loudnorm=I=-14:TP=-1:LRA=9:print_format=json[o]" -map "[o]" -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$M" | python3 -c "import sys,json;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i $SIL -i $V -i $SFX -filter_complex "$MIXF;[m]loudnorm=I=-14:TP=-1:LRA=9:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 44100 -t $D $OUT
echo done $OUT
