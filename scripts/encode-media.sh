#!/usr/bin/env bash
# Right-size one thumbnail asset for the index grid.
#
#   ./scripts/encode-media.sh image <src> <slug> [x,y,w,h]
#   ./scripts/encode-media.sh video <src> <slug> [x,y,w,h]
#
# Crop box is optional and in SOURCE pixels: x,y,w,h.
# Use it to cut away device mockups and baked-in backgrounds so the
# thumbnail is bare interface. Omit it to just resize.
#
# Output goes to public/<slug>/thumb.webp or public/<slug>/preview.mp4
# at 880px wide — 2x the 440px display width at a 1440px viewport.
#
# Examples (Fidelity, measured 2026-12-18):
#   ./scripts/encode-media.sh image public/fidelity/casestudy-thumbnail.png fidelity 624,511,4896,2754
#   ./scripts/encode-media.sh video public/fidelity/fid-thumbnail.mp4      fidelity 150,175,1287,724

set -euo pipefail

KIND="${1:?usage: encode-media.sh image|video <src> <slug> [x,y,w,h]}"
SRC="${2:?missing source file}"
SLUG="${3:?missing project slug}"
CROP="${4:-}"

WIDTH=880          # 2x display width
WEBP_QUALITY=88
H264_CRF=26

[ -f "$SRC" ] || { echo "no such file: $SRC" >&2; exit 1; }
OUT_DIR="public/$SLUG"
mkdir -p "$OUT_DIR"

before() { printf '%8.1f KB  %s\n' "$(echo "scale=2; $(stat -c%s "$1")/1024" | bc)" "$1"; }

case "$KIND" in
  image)
    OUT="$OUT_DIR/thumb.webp"
    python3 - "$SRC" "$OUT" "$CROP" "$WIDTH" "$WEBP_QUALITY" <<'PY'
import sys
from PIL import Image
src, out, crop, width, quality = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4]), int(sys.argv[5])
im = Image.open(src).convert('RGB')
if crop:
    x, y, w, h = (int(v) for v in crop.split(','))
    im = im.crop((x, y, x + w, y + h))
im.thumbnail((width, 10**6), Image.LANCZOS)
im.save(out, 'WEBP', quality=quality, method=6)
print(f'  {im.size[0]}x{im.size[1]}  aspect {im.size[0]/im.size[1]:.3f}')
PY
    ;;
  video)
    OUT="$OUT_DIR/preview.mp4"
    VF="scale=${WIDTH}:-2"
    if [ -n "$CROP" ]; then
      IFS=, read -r x y w h <<< "$CROP"
      VF="crop=${w}:${h}:${x}:${y},${VF}"
    fi
    ffmpeg -y -loglevel error -i "$SRC" -vf "$VF" \
      -c:v libx264 -crf "$H264_CRF" -preset slow -an -movflags +faststart "$OUT"
    ffprobe -v error -select_streams v:0 -show_entries stream=width,height \
      -of csv=p=0 "$OUT" | sed 's/^/  /'
    ;;
  *)
    echo "first argument must be 'image' or 'video'" >&2; exit 1 ;;
esac

echo "  before:"; before "$SRC"
echo "  after: "; before "$OUT"
