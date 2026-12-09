#!/bin/bash
# usage: st.sh R10 sheet.png t1 t2 ...   (times in seconds)
id=$1; out=$2; shift 2
ins=(); i=0
for t in "$@"; do f=$(python3 -c "print(round($t*30))"); npx remotion still src/index.ts $id stills/${id}_$i.png --frame=$f --browser-executable=/opt/pw-browsers/chromium >/dev/null 2>&1; ins+=(-i stills/${id}_$i.png); i=$((i+1)); done
ffmpeg -v error -y "${ins[@]}" -filter_complex "hstack=inputs=$i,scale=3000:-1" -frames:v 1 $out
