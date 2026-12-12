# PLEDGE · Campus

Walk the campus from **PLEDGE** in first person. This is the map only: there's no story, no people and no gameplay.

**Play it:** https://mrchillfirexiv.github.io/Campus/

## Controls

| Keys | What they do |
|---|---|
| Click | Capture the mouse and start walking |
| W A S D or arrow keys | Walk |
| Mouse | Look around |
| Shift | Run |
| Space | Jump (hold it while flying to go up) |
| F | Fly on or off (noclip). C goes down while flying |
| Esc | Release the mouse |

On a phone or tablet, drag on the left side of the screen to walk and on the right side to look. Double-tap on the right side to jump.

The **Time** slider (top left) sets the time of day, from sunrise and noon through sunset and night. The line under it names the building you're closest to.

### Link options

- `?at=X,Z,ANGLE` starts at a campus position, for example `?at=394,350,1.4` puts you on the field at Nippert Stadium.
- `&t=HOUR` sets the starting time, for example `&t=19.5`.
- `?webgpu` uses the WebGPU renderer. WebGL is the default.

## How it's made

The campus is built by the game's own world code. The files in `src/js` and `src/data` are copied unchanged from the PLEDGE repo:
- the renderer and post effects
- materials and building facades
- terrain, roads and paths
- the campus buildings, Nippert Stadium and the off-campus blocks
- trees and street dressing
- the statues and the character rig they use

`src/campus` adds the walkaround:
- `campus-pre.js` holds placeholders for the game state the world files read while they build.
- `campus.js` adds the first-person walker (it uses the game's collision, stairs, decks and ledges), the sky and day/night lighting, the time slider and the main loop.
- `campus.css` and `template.html` are the page's styles and layout.

## Build

```
python3 build.py --check
```

This writes `index.html`, one self-contained page with three.js, the styles and every script inlined, and `--check` syntax-checks the scripts with node. GitHub Pages serves `index.html` from the `gh-pages` branch, which is a copy of `main`.

## Updating from the game

This repo is generated. In the PLEDGE repo, run:

```
python3 tools/campus/export.py ../campus --check
```

This copies the current world files and the walkaround into this folder and rebuilds `index.html`. Then commit here and push both branches with `git push origin main main:gh-pages`.
