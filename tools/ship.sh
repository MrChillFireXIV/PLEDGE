#!/bin/bash
# tools/ship.sh VNNN "Commit title" "files: what changed (the docs/HISTORY.md line, without '- VNNN ')"
# The whole after-each-change routine in one command, from the next branch:
#   HISTORY line → build --check → commit (trailer lines from .git/ship-trailer, if present) → push next → tools/preview.sh
#   → tools/mergecons.sh (console) → back on next → ../PLEDGE.zip (no dist/.git/node_modules/shots).
# Then send the zip + dist/PLEDGE.html (+ screenshots) and write the summary.  SKIP_CONSOLE=1 skips the console merge.
set -e
cd "$(dirname "$0")/.."
V=$1; TITLE=$2; HIST=$3
[ -n "$V" ] && [ -n "$TITLE" ] || { echo 'usage: tools/ship.sh VNNN "Commit title" "files: history text"'; exit 1; }
[ "$(git branch --show-current)" = next ] || { echo "not on next"; exit 1; }
tools/lv stop >/dev/null 2>&1 || true          # one browser at a time; preview.sh may build
if [ -n "$HIST" ] && ! grep -q "^- $V " docs/HISTORY.md; then echo "- $V (${HIST%%: *}): ${HIST#*: }" >> docs/HISTORY.md; fi
[ -d tools/fmt/node_modules ] || (cd tools/fmt && npm i -s >/dev/null 2>&1) || true
[ -d tools/fmt/node_modules ] && node tools/fmt/fmt.js | tail -1
python3 build.py --check | tail -1
git add -A
git commit -q -m "$V: $TITLE" -m "$(cat .git/ship-trailer 2>/dev/null)"
git log --oneline -1
git -c push.negotiate=true push -q origin next 2>&1 | grep -v "negotiation\|acknowledg\|moved\|new location\|^remote: *$\|remote:   https" || true
tools/preview.sh 2>&1 | tail -1
[ -n "$SKIP_CONSOLE" ] || tools/mergecons.sh "$V" 2>&1 | tail -3
[ "$(git branch --show-current)" = next ] || git checkout -q next
(cd .. && rm -f PLEDGE.zip && zip -qr PLEDGE.zip PLEDGE -x 'PLEDGE/dist/*' 'PLEDGE/.git/*' '*/node_modules/*' 'PLEDGE/shots/*' 'PLEDGE/tools/campus/out/*' 'PLEDGE/.claude/*' && echo "zip: $(pwd)/PLEDGE.zip $(du -h PLEDGE.zip | cut -f1)")
