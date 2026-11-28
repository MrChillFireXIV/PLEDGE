#!/bin/bash
# tools/mergecons.sh VNNN: merge next into console, keep both sides of any conflict, build, commit, push, publish the console test server, back to next.
# Check the build line: a both-sides merge can duplicate a line (it says so with a syntax error); fix it on console and run tools/console.sh.
set -e
cd "$(dirname "$0")/.."
git checkout -q console
git merge -q next -m "Merge next ($1) into console" >/dev/null 2>&1 || true
python3 - <<'PY'
import re,subprocess
files=subprocess.run(['git','diff','--name-only','--diff-filter=U'],capture_output=True,text=True).stdout.split()
for p in files:
    s=open(p).read()
    s=re.sub(r'<<<<<<< [^\n]*\n(.*?)=======\n(.*?)>>>>>>> [^\n]*\n',lambda m:m.group(1)+m.group(2),s,flags=re.S)
    open(p,'w').write(s);print('resolved',p)
PY
if grep -rlq "^<<<<<<< \|^>>>>>>> " src docs tools pages build.py 2>/dev/null; then echo "MARKERS LEFT"; exit 1; fi
python3 build.py --check | tail -1
git add -A src docs tools pages build.py CLAUDE.md MAP.md 2>/dev/null
git diff --cached --quiet || git commit -q -m "Merge next ($1) into console" -m "$(cat .git/ship-trailer 2>/dev/null)"
git log --oneline -1
git -c push.negotiate=true push -q origin console 2>&1 | grep -v "negotiation\|acknowledg\|moved\|new location\|^remote: *$\|remote:   https" || true
tools/console.sh 2>&1 | tail -1
git checkout -q next
