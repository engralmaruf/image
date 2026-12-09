#!/bin/bash
for R in "$@"; do
 f=out/final-$R.mp4; v=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f); a=$(ffprobe -v error -show_entries format=duration -of csv=p=0 ../reels-batch/rank$R.mp3)
 s=$(ffprobe -v error -select_streams a -show_entries stream=codec_name -of csv=p=0 $f)
 vd=$(ffmpeg -hide_banner -i $f -af volumedetect -vn -f null - 2>&1 | grep -E "mean_volume|max_volume" | tr -s ' ' | tr '\n' ' ')
 echo "$R video=$v mp3=$a audio=$s $vd"
done
