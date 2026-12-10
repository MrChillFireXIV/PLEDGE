#!/bin/bash
# Regenerate export/unreal from the current game: build → runtime dump (headless, ~1 min) → static parse → assemble.
# Usage: tools/ue-export/run.sh      (needs: npm install once in tools/ue-export for acorn)
set -e
cd "$(dirname "$0")/../.."
[ -d tools/ue-export/node_modules/acorn ] || (cd tools/ue-export && npm install --silent)
python3 build.py --check >/dev/null
W=$(mktemp -d)
node tools/ue-export/runtime.js "$W"
node tools/ue-export/static.js "$W"
rm -rf export/unreal/Data
node tools/ue-export/build.js "$W"
rm -rf "$W"
