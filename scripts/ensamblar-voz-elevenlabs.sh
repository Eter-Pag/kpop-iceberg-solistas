#!/bin/bash
# PROVISIONAL: objetivos estimados; ajustar tras medir la voz real.
set -e
mkdir -p tmp/voz11
declare -A OBJ=( [01-intro]=25 [02-nivel1]=33 [03-nivel2]=33 [04-nivel3]=38 [05-nivel4]=33 [06-nivel5]=36 [07-nivel6]=42 [08-nivel7]=35 [09-nivel8]=35 [10-nivel9]=40 )
ORDEN="01-intro 02-nivel1 03-nivel2 04-nivel3 05-nivel4 06-nivel5 07-nivel6 08-nivel7 09-nivel8 10-nivel9"
LISTA=tmp/voz11/lista.txt
> $LISTA
for n in $ORDEN; do
  DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 audio/bloques-elevenlabs/$n.mp3)
  TEMPO=$(python3 -c "print(round($DUR/${OBJ[$n]},4))")
  ffmpeg -nostdin -y -loglevel error -i audio/bloques-elevenlabs/$n.mp3 -af "atempo=$TEMPO,loudnorm=I=-16:TP=-1.5:LRA=11,apad,atrim=0:${OBJ[$n]}" -ar 48000 -ac 2 tmp/voz11/$n.wav
  echo "file '$PWD/tmp/voz11/$n.wav'" >> $LISTA
  echo "$n tempo $TEMPO -> ${OBJ[$n]}s"
done
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i $LISTA -t 350 -c:a libmp3lame -b:a 192k public/audio/narracion.mp3
ffprobe -v error -show_entries format=duration -of csv=p=0 public/audio/narracion.mp3
