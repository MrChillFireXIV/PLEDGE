#!/usr/bin/env python3
"""Build index.html for the PLEDGE campus walkaround: one self-contained page (THREE.js, styles and every script inlined).

Usage:  python3 build.py [--check]
The scripts are joined in src/order.txt order into one strict-mode <script>, like the game itself. --check syntax-checks them with node.
"""
import os, sys, subprocess, tempfile
ROOT = os.path.dirname(os.path.abspath(__file__))
rd = lambda p: open(os.path.join(ROOT, p), encoding='utf-8', newline='').read()
names = [l.strip() for l in rd('src/order.txt').split('\n') if l.strip() and not l.startswith('#')]
js = '\n'.join(rd('src/' + n).rstrip('\n') for n in names)
ver = rd('src/VERSION').strip() if os.path.exists(os.path.join(ROOT, 'src/VERSION')) else '?'
js = "const PLEDGEV='" + ver + "';\n" + js
out = rd('src/campus/template.html').replace('{{THREE}}', '<script>\n' + rd('vendor/three-r187.min.js') + '\n</script>') \
    .replace('{{CSS}}', '<style>\n' + rd('src/campus/campus.css') + '\n</style>') \
    .replace('{{JS}}', '<script>\n"use strict";\n' + js + '\n</script>')
open(os.path.join(ROOT, 'index.html'), 'w', encoding='utf-8', newline='').write(out)
print(f'built index.html  ({len(out):,} bytes, {len(names)} scripts)')
if '--check' in sys.argv:
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as f:
        f.write('"use strict";\n' + js)
    r = subprocess.run(['node', '--check', f.name], capture_output=True, text=True)
    os.unlink(f.name)
    print('syntax OK' if r.returncode == 0 else r.stderr[:2000])
    sys.exit(r.returncode)
