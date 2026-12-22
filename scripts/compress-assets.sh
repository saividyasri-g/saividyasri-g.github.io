#!/usr/bin/env bash
# Shrink oversized assets in public/ IN PLACE, keeping every filename and
# extension so no src reference changes.
#
#   ./scripts/compress-assets.sh --dry-run    # report only, change nothing
#   ./scripts/compress-assets.sh              # do it
#
# Targets anything over MIN_KB. Caps the long edge at MAX_W — these are web
# assets displayed at most ~900px wide, so 1600 is already 2x.
# Never upscales. Originals are recoverable with `git checkout -- public/`.

set -euo pipefail

MAX_W=1600         # cap long edge; ~2x the widest display size on the site
MIN_KB=400         # leave anything already under this alone
JPEG_QUALITY=82
PNG_COLORS=256     # palette-quantise screenshots — big win, no visible loss
H264_CRF=28

DRY=0
[ "${1:-}" = "--dry-run" ] && DRY=1

kb() { echo $(( $(stat -c%s "$1") / 1024 )); }
total_before=0
total_after=0
changed=0

while IFS= read -r -d '' f; do
  before=$(kb "$f")
  [ "$before" -lt "$MIN_KB" ] && continue

  case "${f,,}" in
    *.png|*.jpg|*.jpeg) kind=image ;;
    *.mp4)              kind=video ;;
    # .webm is skipped: re-encoding it means VP9, which is an order of
    # magnitude slower than x264 for a negligible saving at these sizes.
    *)                  continue ;;
  esac

  if [ "$DRY" = 1 ]; then
    printf '%7d KB  %s\n' "$before" "$f"
    total_before=$(( total_before + before ))
    continue
  fi

  # Keep the real extension on the temp file — ffmpeg infers the container
  # from it, and Pillow infers the encoder the same way.
  tmp="${f%.*}.__tmp__.${f##*.}"
  if [ "$kind" = image ]; then
    python3 - "$f" "$tmp" "$MAX_W" "$JPEG_QUALITY" "$PNG_COLORS" <<'PY'
import sys, os
from PIL import Image
src, tmp, max_w, q, colors = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), int(sys.argv[5])
im = Image.open(src)
if im.width > max_w:
    im = im.resize((max_w, round(im.height * max_w / im.width)), Image.LANCZOS)
ext = os.path.splitext(src)[1].lower()
if ext == '.png':
    has_alpha = im.mode in ('RGBA', 'LA') or (im.mode == 'P' and 'transparency' in im.info)
    im = im.convert('RGBA' if has_alpha else 'RGB')
    # MEDIANCUT gives better palettes but refuses RGBA; FASTOCTREE handles alpha.
    method = Image.FASTOCTREE if has_alpha else Image.MEDIANCUT
    im = im.quantize(colors=colors, method=method)
    im.save(tmp, 'PNG', optimize=True)
else:
    im.convert('RGB').save(tmp, 'JPEG', quality=q, optimize=True, progressive=True)
PY
  else
    ffmpeg -nostdin -y -loglevel error -i "$f" \
      -vf "scale='min($MAX_W,iw)':-2" \
      -c:v libx264 -crf "$H264_CRF" -preset medium -an -movflags +faststart "$tmp"
  fi

  after=$(kb "$tmp")
  if [ "$after" -lt "$before" ]; then
    mv "$tmp" "$f"
    printf '%7d KB → %6d KB  (-%2d%%)  %s\n' \
      "$before" "$after" $(( 100 - after * 100 / before )) "$f"
    total_before=$(( total_before + before ))
    total_after=$(( total_after + after ))
    changed=$(( changed + 1 ))
  else
    rm -f "$tmp"
    printf '%7d KB     kept (already optimal)  %s\n' "$before" "$f"
  fi
done < <(find public -type f \( -iname '*.png' -o -iname '*.jpg' -o -iname '*.jpeg' \
         -o -iname '*.mp4' -o -iname '*.webm' \) -print0 | sort -z)

echo "────────────────────────────────────────────"
if [ "$DRY" = 1 ]; then
  echo "would process ${total_before} KB"
else
  echo "$changed files: ${total_before} KB → ${total_after} KB"
  echo "public/ now $(du -sh public | cut -f1)"
fi
