#!/bin/bash
# usage: sheet.sh prefix out frames...
p=$1; o=$2; shift 2
args=(); for f in "$@"; do args+=(-i stills/${p}_$f.png); done
n=$#
ffmpeg -v error -y "${args[@]}" -filter_complex "hstack=inputs=$n,scale=2400:-1" -frames:v 1 $o
