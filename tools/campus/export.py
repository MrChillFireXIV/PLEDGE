#!/usr/bin/env python3
"""Export UC Tour (the campus map only: no story, people or gameplay) as a standalone site.

Usage:  python3 tools/campus/export.py [DEST] [--check]      (DEST defaults to tools/campus/out/site)
Copies the game's world files (src/js from 01 up to 13-characters-rig-statues, the map and terrain data; the music, crowd and photo
data are left out) plus this folder's first-person viewer into DEST in the campus repo's layout, then builds DEST/index.html.
The campus repo (github.com/MrChillFireXIV/Campus) is this folder's output: re-run the export there and commit to update it.
"""
import os, sys, re, shutil, subprocess, json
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
for f in ('campus-pre.js', 'tour-map.js', 'tour-terrain.js', 'campus.js', 'campus.css', 'template.html'):
    shutil.copyfile(os.path.join(HERE, f), os.path.join(DEST, 'src', 'campus', f))
os.makedirs(os.path.join(DEST, 'vendor'), exist_ok=True)
open(os.path.join(DEST, 'vendor', 'three-r187.min.js'), 'w', encoding='utf-8', newline='').write(rd(os.path.join(ROOT, 'vendor', 'three-r187.min.js')).replace(' for PLEDGE (V540, FSR 1 since V541)', ''))
shutil.copyfile(os.path.join(HERE, 'site-build.py'), os.path.join(DEST, 'build.py'))
shutil.copyfile(os.path.join(HERE, 'README.md'), os.path.join(DEST, 'README.md'))
open(os.path.join(DEST, '.nojekyll'), 'w').close()
order = ['# load order: the tour\'s stand-ins, the world files, the map drawing and building notes, then the tour', 'campus/campus-pre.js'] + names + ['campus/map-game.js', 'campus/tour-map.js', 'campus/tour-terrain.js', 'campus/campus.js']
open(os.path.join(DEST, 'src', 'order.txt'), 'w').write('\n'.join(order) + '\n')
hv = re.findall(r'^- (V\d+)', rd(os.path.join(ROOT, 'docs', 'HISTORY.md')), re.M)
open(os.path.join(DEST, 'src', 'VERSION'), 'w').write((hv[-1] if hv else '?') + '\n')
# the map drawing (MAPLBL, prerenderMap) and the building notes (HBTYP, BLDINFO), cut from the game's map files
def cut(f, a, b):
    s = rd(os.path.join(ROOT, 'src', 'js', f))
    i = s.index(a)
    j = s.index(b, i) + len(b)
    return s[i:j]
mg = '/* cut from the game files 22-events-minigames-maps.js and 23-campus-map.js by export.py */\n' + cut('22-events-minigames-maps.js', 'const MAPLBL = [', '    return c\n}\n') + '\n' + cut('23-campus-map.js', 'const HBTYP = {', '\n};\n') + cut('23-campus-map.js', 'const BLDINFO = {', '\n};\n')
mg = mg.replace("    ['GREEK ROW', 70, 6],\n", '')
mg = '\n'.join(l for l in mg.split('\n') if "'Hughes Correctional Institute'" not in l)
open(os.path.join(DEST, 'src', 'campus', 'map-game.js'), 'w', encoding='utf-8', newline='').write(mg)
# the tour's own changes to the world files (each must still match, or the export stops)
PATCHES = [
    ('js/04-world-geometry.js', 'function bld(id, x0, z0, x1, z1, h, kind, o = {})\n{\n', 'function bld(id, x0, z0, x1, z1, h, kind, o = {})\n{\n    o = tourBld(id, o);\n'),
    ('js/11-offcampus-trees-dressing.js', "const sg = signMesh('GREEK ROW', 6.4, 1.1, '#2b2620', '#e2c27a');", 'const sg = new THREE.Group();'),
    ('js/11-offcampus-trees-dressing.js', 'function buildFratYards()\n{\n    for (const id in YDEF) frYard(id, YDEF[id])\n}', 'function buildFratYards()\n{}'),
    ('js/11b-hughes.js', "signMesh('HUGHES DETENTION CENTER'", "signMesh('HUGHES HIGH SCHOOL'"),
    ('js/11b-hughes.js', "q.fillText('Hughes Correctional Institute', w / 2 + 2, h / 2 + 3, w - 60);", "q.fillText('Hughes High School', w / 2 + 2, h / 2 + 3, w - 60);"),
    ('js/11b-hughes.js', "q.fillText('Hughes Correctional Institute', w / 2, h / 2, w - 60)", "q.fillText('Hughes High School', w / 2, h / 2, w - 60)"),
    ('js/11b-hughes.js', "        name: 'Hughes Correctional Institute',", "        name: 'Hughes High School',"),
    ('js/10-world-build.js', '        g.position.set(127, 0, 70);\n        sc.add(g);\n        markR(125.6, 69.2, 128.4, 70.8, 1.1);\n', '        g.position.set(127, 0, 70);\n'),
    ('js/10-world-build.js', '    box(59.5, .6, 24, 1.6, 1.2, 2.4, 0xb9ad92);\n    markC(59.5, 24, 1.3, 2.5);\n    ram = mkRam();\n    ram.position.set(59.5, 1.2, 24);\n    sc.add(ram);', '    ram = mkRam();\n    ram.position.set(59.5, 1.2, 24);'),
]
# UC Tour: the LiDAR fixes from the accuracy report (tools/campus/lidar-fixes.json, made from the 2021 USGS LiDAR):
# measured roof heights for the campus buildings, and the real buildings the map was missing, added as map-data buildings
LF = json.load(open(os.path.join(HERE, 'lidar-fixes.json')))
up = os.path.join(DEST, 'src', 'data', 'ucd.js')
s = rd(up)
i = s.index('{'); j = s.rindex('}') + 1
U = json.loads(s[i:j])
for k, h in LF['heights'].items():
    U['B'][int(k)]['h'] = h
U['B'].extend(LF['add'])
open(up, 'w', encoding='utf-8', newline='').write(s[:i] + json.dumps(U, separators=(',', ':')) + s[j:])
PATCHES += [
    ('js/06-campus-tuc-paving.js', "h = b.k === 'zimmer' ? 6.6 : b.k === 'memorial' ? 14.5 : b.h,", 'h = b.h,'),
    ('js/06-campus-tuc-paving.js', '            b.v121 = 1;\n            b.h = 16;\n', '            b.v121 = 1;\n'),
]
for f, a, b in PATCHES:
    p = os.path.join(DEST, 'src', f)
    s = rd(p)
    if s.count(a) != 1: sys.exit(f'patch no longer matches in {f}: {a[:60]!r}')
    open(p, 'w', encoding='utf-8', newline='').write(s.replace(a, b))
print(f'exported {len(names)} game files to {DEST} ({len(PATCHES)} tour patches)')
sys.exit(subprocess.run([sys.executable, os.path.join(DEST, 'build.py')] + (['--check'] if '--check' in sys.argv else [])).returncode)
