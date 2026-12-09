#!/bin/bash
# usage: mix2.sh <rank> <outfile>   voice 1.0 + sfx 0.2, two-pass loudnorm I=-14 TP=-1 LRA=9
R=$1; O=$2
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 public/rank$R.mp3)
VD=$(ffprobe -v error -show_entries format=duration -of csv=p=0 out/r$R-silent.mp4)
F="[1:a]volume=1.0,apad[v];[2:a]volume=0.2,apad[s];[v][s]amix=inputs=2:normalize=0:duration=longest,atrim=0:$VD"
J=$(ffmpeg -hide_banner -y -i out/r$R-silent.mp4 -i public/rank$R.mp3 -i out/sfx-$R.wav -filter_complex "$F,loudnorm=I=-14:TP=-1:LRA=9:print_format=json[a]" -map "[a]" -f null - 2>&1 | sed -n '/^{/,/^}/p')
g(){ echo "$J" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
ffmpeg -v error -y -i out/r$R-silent.mp4 -i public/rank$R.mp3 -i out/sfx-$R.wav -filter_complex "$F,loudnorm=I=-14:TP=-1:LRA=9:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset):linear=true[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 44100 $O
echo "mp3 $D  video $(ffprobe -v error -show_entries format=duration -of csv=p=0 $O)"; ffmpeg -hide_banner -i $O -af volumedetect -f null - 2>&1 | grep -E "mean_volume|max_volume"
