#!/bin/bash
set -e
mkdir -p tmp/voz11 public/audio audio
declare -A OBJ=( [01]=24 [02]=33 [03]=32 [04]=37 [05]=34 [06]=35 [07]=37 [08]=36 [09]=34 [10]=41 )
LISTA=tmp/voz11/lista.txt
> $LISTA
for n in 01 02 03 04 05 06 07 08 09 10; do
  DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 audio/bloques-elevenlabs/$n.mp3)
  TEMPO=$(python3 -c "print(round($DUR/${OBJ[$n]},4))")
  ffmpeg -nostdin -y -loglevel error -i audio/bloques-elevenlabs/$n.mp3 -af "atempo=$TEMPO,loudnorm=I=-16:TP=-1.5:LRA=11,apad,atrim=0:${OBJ[$n]}" -ar 48000 -ac 2 tmp/voz11/$n.wav
  echo "file '$PWD/tmp/voz11/$n.wav'" >> $LISTA
  echo "$n tempo $TEMPO -> ${OBJ[$n]}s"
done
ffmpeg -nostdin -y -loglevel error -f concat -safe 0 -i $LISTA -t 343 -c:a libmp3lame -b:a 192k audio/narracion-sin-musica.mp3
echo "sin musica:"; ffprobe -v error -show_entries format=duration -of csv=p=0 audio/narracion-sin-musica.mp3
# Musica en bucle con crossfades de 2s, al 11%, fade in 2 / out 4
ffmpeg -nostdin -y -loglevel error -i ~/workspace/kpop-iceberg/audio/musica-fondo.mp3 -i ~/workspace/kpop-iceberg/audio/musica-fondo.mp3 -i ~/workspace/kpop-iceberg/audio/musica-fondo.mp3 -filter_complex "[0:a][1:a]acrossfade=d=2:c1=tri:c2=tri[x1];[x1][2:a]acrossfade=d=2:c1=tri:c2=tri,atrim=0:343,volume=0.11,afade=t=in:st=0:d=2,afade=t=out:st=339:d=4[mus]" -map "[mus]" -ar 48000 -ac 2 tmp/voz11/musica-loop.wav
ffmpeg -nostdin -y -loglevel error -i audio/narracion-sin-musica.mp3 -i tmp/voz11/musica-loop.wav -filter_complex "[0:a][1:a]amix=inputs=2:duration=first:dropout_transition=0:normalize=0[a]" -map "[a]" -t 343 -c:a libmp3lame -b:a 192k public/audio/narracion.mp3
echo "con musica:"; ffprobe -v error -show_entries format=duration -of csv=p=0 public/audio/narracion.mp3
