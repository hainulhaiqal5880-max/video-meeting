#!/usr/bin/env bash
# Extract selected clips from the source footage as 24fps JPG sequences.
# Usage: scripts/extract-clips.sh /path/to/source.mp4
set -euo pipefail
SRC="$1"; OUT="$(dirname "$0")/../assets/clips"
mkdir -p "$OUT"
# name start duration orientation(l|v)
CLIPS="
wide 3.0 4.5 l
trainer 177.5 5.5 v
laptop1 126.0 5.0 l
laptop2 255.0 5.0 l
disc1 282.0 3.5 l
disc2 99.5 3.5 l
smile 110.5 3.5 l
laugh 29.5 3.5 l
qa 47.0 2.5 l
help1 264.0 2.5 l
stand 140.5 2.5 l
help2 303.5 2.5 l
reveal 309.0 3.7 l
"
echo "$CLIPS" | while read -r name ss dur o; do
  [ -z "$name" ] && continue
  rm -rf "$OUT/$name"; mkdir -p "$OUT/$name"
  if [ "$o" = v ]; then VF="crop=202:360:219:0,scale=606:1080:flags=lanczos,unsharp=5:5:0.6"
  else VF="scale=1280:720:flags=lanczos,unsharp=5:5:0.5"; fi
  ffmpeg -nostdin -v error -y -ss "$ss" -i "$SRC" -t "$dur" -an -vf "fps=24,$VF" -q:v 3 "$OUT/$name/%04d.jpg"
  echo "$name $(ls "$OUT/$name" | wc -l)"
done
