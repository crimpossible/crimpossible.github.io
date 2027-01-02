# After the films are rendered: puts the sound on and checks the finished files. Run it from this folder.
set -e; cd "$(dirname "$0")"
for f in a:A-play-along-v2 b:B-the-rule-v2 c:C-tense-round-v2; do s=${f%%:*}; o=out/crimpossible-${f##*:}.mp4; python3 sound.py $s $o
 ffprobe -v error -show_entries stream=codec_name,width,height,pix_fmt,avg_frame_rate,nb_frames,duration -of csv=p=0 $o
 echo "frames the same as the one before: $(ffmpeg -loglevel error -i $o -map 0:v -f framemd5 - | grep -v '^#' | awk -F, '{if($6==p)n++;p=$6}END{print n+0}')"; done
python3 sound.py check out/crimpossible-*-v2.mp4
