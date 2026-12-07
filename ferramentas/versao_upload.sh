#!/bin/bash
# Gera a versão para upload pelo Chrome (limite de 3,8 MB por envio da extensão).
# Uso: bash versao_upload.sh entrada.mp4 saida.mp4   (a saída deve ficar dentro de /home/claude)
set -e
E="$(realpath "$1")"; S="$(realpath -m "$2")"; ALVO_BYTES=3400000
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$E")
VB=$(python3 -c "print(int(($ALVO_BYTES*8/$D - 64000)/1000))")
cd "$(mktemp -d)"
ffmpeg -loglevel error -y -i "$E" -c:v libx264 -preset slow -b:v ${VB}k -maxrate $((VB*2))k -bufsize $((VB*2))k -pass 1 -an -f null /dev/null
ffmpeg -loglevel error -y -i "$E" -c:v libx264 -preset slow -b:v ${VB}k -maxrate $((VB*2))k -bufsize $((VB*2))k -pass 2 -c:a aac -b:a 64k -movflags +faststart "$S"
T=$(stat -c %s "$S"); echo "$S: $T bytes"
[ "$T" -lt 3800000 ] || { echo "ainda acima de 3,8 MB"; exit 1; }
