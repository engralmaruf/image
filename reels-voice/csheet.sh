#!/bin/bash
# usage: csheet.sh COMP out.png frame...  (contact sheet, 1 row, small)
C=$1; O=$2; shift 2; L=""
for f in "$@"; do L="$L out/s$C-$f.png"; done
ffmpeg -v error -y $(for i in $L; do echo -i $i; done) -filter_complex "$(i=0; for f in $L; do printf "[$i:v]scale=360:-1[a$i];"; i=$((i+1)); done)$(for j in $(seq 0 $((i-1))); do printf "[a$j]"; done)hstack=inputs=$#" $O
