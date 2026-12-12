#!/usr/bin/env python3
"""Export the PLEDGE campus walkaround (the map only: no story, people or gameplay) as a standalone site.

Usage:  python3 tools/campus/export.py [DEST] [--check]      (DEST defaults to tools/campus/out/site)
Copies the game's world files (src/js from 01 up to 13-characters-rig-statues, the map and terrain data; the music, crowd and photo
data are left out) plus this folder's first-person viewer into DEST in the campus repo's layout, then builds DEST/index.html.
The campus repo (github.com/MrChillFireXIV/campus) is this folder's output: re-run the export there and commit to update it.
"""
import os, sys, re, shutil, subprocess
HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
args = [a for a in sys.argv[1:] if not a.startswith('--')]
DEST = os.path.abspath(args[0]) if args else os.path.join(HERE, 'out', 'site')
rd = lambda p: open(p, encoding='utf-8', newline='').read()
SKIP = {'data/music.js', 'data/crowd.js', 'data/edphoto.js'}
LAST = 'js/13-characters-rig-statues.js'
names = []
for l in rd(os.path.join(ROOT, 'src', 'order.txt')).split('\n'):
    l = l.strip()
    if not l: continue
    if l not in SKIP: names.append(l)
    if l == LAST: break
# fresh copies of everything the export owns (other files in DEST, like .git, are left alone)
for d in ('src', 'vendor'):
    shutil.rmtree(os.path.join(DEST, d), ignore_errors=True)
for n in names:
    os.makedirs(os.path.dirname(os.path.join(DEST, 'src', n)), exist_ok=True)
    shutil.copyfile(os.path.join(ROOT, 'src', n), os.path.join(DEST, 'src', n))
os.makedirs(os.path.join(DEST, 'src', 'campus'), exist_ok=True)
for f in ('campus-pre.js', 'campus.js', 'campus.css', 'template.html'):
    shutil.copyfile(os.path.join(HERE, f), os.path.join(DEST, 'src', 'campus', f))
os.makedirs(os.path.join(DEST, 'vendor'), exist_ok=True)
shutil.copyfile(os.path.join(ROOT, 'vendor', 'three-r187.min.js'), os.path.join(DEST, 'vendor', 'three-r187.min.js'))
shutil.copyfile(os.path.join(HERE, 'site-build.py'), os.path.join(DEST, 'build.py'))
shutil.copyfile(os.path.join(HERE, 'README.md'), os.path.join(DEST, 'README.md'))
open(os.path.join(DEST, '.nojekyll'), 'w').close()
order = ['# load order: the viewer\'s game-state stand-ins, the game\'s world files, then the viewer', 'campus/campus-pre.js'] + names + ['campus/campus.js']
open(os.path.join(DEST, 'src', 'order.txt'), 'w').write('\n'.join(order) + '\n')
hv = re.findall(r'^- (V\d+)', rd(os.path.join(ROOT, 'docs', 'HISTORY.md')), re.M)
open(os.path.join(DEST, 'src', 'VERSION'), 'w').write((hv[-1] if hv else '?') + '\n')
print(f'exported {len(names)} game files to {DEST}')
sys.exit(subprocess.run([sys.executable, os.path.join(DEST, 'build.py')] + (['--check'] if '--check' in sys.argv else [])).returncode)
