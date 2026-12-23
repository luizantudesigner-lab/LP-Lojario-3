#!/usr/bin/env bash
set -euo pipefail
film=${1:?loja ou lio}
layout=${2:-wide}
id=$film
width=1280
if [[ $layout = phone ]]; then id="$film-m"; width=720; fi
crf=21
if [[ $film = loja ]]; then crf=22; fi
name=um-motivo-para-voltar
if [[ $film = loja ]]; then name=sua-loja-em-ordem; fi
if [[ $layout = phone ]]; then name="$name-m"; fi
node motion/render.cjs "$film" "$layout"
ffmpeg -y -v error -i "motion/tmp/$id.mp4" -vf "scale=$width:-2:flags=lanczos" -pix_fmt yuv420p -c:v libx264 -crf "$crf" -preset medium -threads 3 -g 96 -movflags +faststart -c:a aac -b:a 88k "videos/$name.mp4"
ffmpeg -y -v error -ss 2 -i "videos/$name.mp4" -frames:v 1 -c:v libwebp -quality 90 "assets/$name-poster.webp"
du -h "videos/$name.mp4"
