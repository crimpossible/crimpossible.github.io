# Films 4 to 6: puts the sound on, makes a copy under 9 MB for the upload tool, and checks it against the full-size one. Run it after node shoot.cjs 4 (and 5, 6).
set -e; cd "$(dirname "$0")"
one() { s=$1; o=out/$2.mp4; f=out/$s.full.mp4; python3 sound.py $s $f
 rate=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $f | awk '{print int(8700000*8/$1-200000)}')
 X="-c:v libx264 -preset slower -b:v $rate -maxrate $((rate*2)) -bufsize $((rate*3)) -profile:v high -pix_fmt yuv420p -threads 2 -passlogfile out/$s.pass"
 ffmpeg -y -loglevel error -i $f $X -pass 1 -an -f null - ; ffmpeg -y -loglevel error -i $f $X -pass 2 -c:a copy -movflags +faststart $o
 [ $(stat -c %s $o) -lt 9000000 ] || { echo "$o is too big"; exit 1; }
 { echo "$o $(stat -c %s $o) bytes"; ffprobe -v error -show_entries stream=codec_name,width,height,pix_fmt,avg_frame_rate,nb_frames,duration,color_space -of csv=p=0 $o
 echo "frames the same as the one before: $(ffmpeg -loglevel error -i $f -map 0:v -f framemd5 - | grep -v '^#' | awk -F, '{if($6==p)n++;p=$6}END{print n+0}')"
 ffmpeg -i $o -i $f -lavfi "ssim=stats_file=out/$s.ssim" -f null - 2>&1 | grep -o 'All:.*'; sed 's/.*All:\([0-9.]*\).*/\1/' out/$s.ssim | sort -n | head -1 | sed 's/^/worst frame: /'; python3 sound.py check $o; } > out/$s.report; }
if [ "$1" ]; then one $1 $1-final; cat out/$1.report; exit; fi # the recap
one 4 4-which-scores-100 & one 5 5-does-it-count & one 6 6-first-session & for j in $(jobs -p); do wait $j; done; cat out/[456].report
