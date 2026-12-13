# PLEDGE (THREE.js r187 college game): read this first

Read `MAP.md` next (about 3k tokens). Open only the files you need. The whole game is about 1.5 MB (about 460k tokens), so never read it all.

## Build
- Edit only `src/`, then run `python3 build.py --check`. This builds `dist/PLEDGE.html`, one self-contained file that is the game, and syntax-checks the JavaScript.
- `dist/` isn't in this zip. Build once before testing.
- All `src/js/*.js` files are joined in `src/order.txt` order into one strict-mode `<script>`. They share one global scope:
  - A duplicate `function` name silently replaces the earlier one. A duplicate `const` breaks the build.
  - Check before adding a name: `grep -nw NAME src/js/*.js`.
  - A new file must be added to `order.txt` with its `js/` prefix.
- **Code style (since V566): Allman braces, 4-space indent, one statement per line.** `node tools/fmt/fmt.js` formats `src/js` (js-beautify `brace_style:expand`) and refuses any file whose syntax tree would change; `--check` lists unformatted files. `tools/ship.sh` runs it before the build. First use in a fresh clone: `(cd tools/fmt && npm i)`. Write new code in the same style; the formatter tidies the rest. Exact-string edits (Edit tool / python replace) must now match the multi-line text, so read the lines first.
- Avoid template literals nested inside `${…}` of another template: js-beautify mangles them (the AST check catches it and skips the file). Use string `+` for the inner part.
- **three.js r187 (since V538, was r128).** `vendor/three-r187.min.js` is three's module build bundled by esbuild into a global `THREE` (a plain object copy). The game keeps r128's look through two shims at the top of `01-core-audio-renderer.js`: colour management off with linear output, r128 light units (PI scale, linear point-light falloff) patched into `ShaderChunk.lights_pars_begin`, and every `onBeforeCompile` wrapped so `gl_FragColor = …` (now inside `#include <opaque_fragment>`) and `vUv` (now `vMapUv` for maps) still match. Write new shader tweaks against r187's chunk names.
- **WebGPU (since V540).** WebGPU is opt-in since V552 (Settings → Renderer, or `?webgpu`); WebGL is the default because the user's AMD logs showed it clearly faster. With it on, the game uses `THREE.WebGPURenderer` (`GPU` flag in 01; `?webgl` / `?webgpu` and the Renderer setting override it; if WebGPU can't start it reloads on WebGL). GLSL can't run there, so **every shader tweak needs a TSL twin** in `src/js/02g-gpu-nodes.js` (gpuChr, gpuGround, gpuTree, gpuWind, gpuDecal, gpuFacadeDetail, gpuOutline, gpuSkyMat, gpuEnvSkyMat, gpuConeMat, gpuDrift, gpuNexusDome) and the post chain is `ppGPUInit/ppGPUFrame` (GTAO, bloom, the same grade, FXAA). When you add an `onBeforeCompile` or `ShaderMaterial`, add its `if(GPU)` node version too. r128 light units on WebGPU come from a `Light.intensity` accessor (×PI) in 01. Headless WebGPU (`tools/gpucheck.js`, `LV_GPU=1 tools/lv start`) uses a software adapter that loses its device on the full scene, so check WebGPU visuals on the preview in the user's browser.
- The shared geometry cache `GC.*` and the material helpers `mt()`/`bm()` are caches. Prefix new `GC` keys with your feature name.

## Test
Testing runs in headless Chromium.

**Fast loop first: the live test server** (`tools/live.js`, header has details). One page stays loaded, so a check takes milliseconds:
- `tools/lv start` builds `dist/PLEDGE-fast.html` (no music, `?fast` = quarter crowd) and boots it once (~20 s). `--full` uses the real build.
- `tools/lv eval 'JS'` runs JS in the game (story drivers `T3` loaded; promises awaited). `chapJump('c1rival')` + clicking through takes <1 s.
- `tools/lv swap` after editing `src/js`: changed top-level functions are re-declared in the running page (~1 s, no rebuild). Changed `const X={…}`/`[…]` tables (like `DBMOVES`) are patched in place and brand-new top-level names are declared. It says when anything else changed outside a function: then `tools/lv reload` (~20 s).
- **Getting somewhere fast (V484):** `tools/lv js - <<'EOF' … EOF` (or `js FILE`) runs JS with no shell quoting. In the page, `await LT.quest('dojo',11)` jumps to a quest step and returns once it's playable (about 2 s). `LT.clear()` skips cutscenes and cards until play mode. Also `LT.adv(frames)`, `LT.until(()=>cond)`, `LT.at(x,z)` and `LT.st()` (state line). `tools/lv setup FILE|-` saves JS that re-runs after every start/reload, so a reload lands back at the same spot. `tools/lv grid OUT a b c` tiles labelled shots into `shots/live/OUT.png`.
- **Story / cutscene testing (V513): use this first for any story, dialogue or cutscene fix.**
  - `tools/lv film NAME [maxLines] [all] <<'EOF'` + `return await LT.play('dojo',12)` + `EOF` plays that quest step's cutscene LIVE (not skipped). At every new conversation line, subtitle or title card it finishes the typing, screenshots the game camera and answers with the first reply. Output: `shots/live/NAME.txt` (each line with speaker, replies, who is nearby with positions, `→D` = facing Danny, quest state) and `shots/live/NAME.png` (contact sheet, every frame captioned with its line). Stops when the quest ends (`all` keeps going). About 1 minute for a 15-line scene. Read the transcript, then look at the sheet: wrong order, wrong speaker, "Continue" where a Danny reply belongs, characters facing the wrong way or off screen all show up there.
  - In the page: `LT.play(id,i)` (start step i live), `LT.line()` (the conversation box now: who, text, replies), `await LT.next()` (play to the next new line, no click), `await LT.say(/regex/)` (click through to a line), `await LT.transcript()`, `LT.who('Ren')`, `LT.facing(a,b)` (degrees off; `'D'` = Danny). The helpers turn CSS transitions off so cards show their finished state.
  - Loop for a story fix: film it → edit `src/js` → `tools/lv swap` → film again → compare the two sheets.
- **Shipping (V484):** `tools/ship.sh VNNN "Commit title" "files: history text"` does the whole after-change routine: HISTORY line, build, commit (trailer from `.git/ship-trailer`), push `next`, `tools/preview.sh`, `tools/mergecons.sh` (console), back to `next`, `../PLEDGE.zip`. Write `.git/ship-trailer` once per session with the commit trailer lines. Check the console build line: a both-sides merge can duplicate a line.
- `tools/lv shot NAME x,y,z,lx,ly,lz` (3D view, `shots/live/NAME.png`); `tools/lv shotui NAME -` adds the HTML UI but can crash on busy outdoor frames. `tools/lv step N`, `tools/lv errors`, `tools/lv stop`. After a crash the next command reloads.
- The software renderer still can't handle busy fight frames or show real lighting. For those, use the GPU preview below.

**Real graphics card: the preview.** `tools/preview.sh` publishes the current working tree (committed or not) to the `preview` branch and re-runs the Pages workflow: about 2 min later it's at https://mrchillfirexiv.github.io/PLEDGE/preview/ . Open it in the user's built-in browser (`mcp__remote-devices__Claude_Browser__*`, preferred) or Chrome extension, then screenshot / `javascript_tool` there (`chapJump`, `S`, etc. are globals). The preview has its own save storage (`pages/preview-storage.js`: keys stored as `preview~…`), a PREVIEW badge and noindex, so it never touches the user's or players' real saves. Ask the user before opening tabs in their browser the first time in a session.

**Full loads** (one fresh load per run, ~25 s since V295):
- `tools/q.sh OUT "eval:(async()=>{…;return 'x'})()" "pcam:js:name"`
  - It loads the story drivers, runs your JavaScript, prints the result, and saves `OUT/name.png`.
  - Set `window.__cam=[x,y,z,lookX,lookY,lookZ]` in the eval before `pcam:js`. `pcam` screenshots include the HTML UI.
- Each `q.sh`/`run.js` load takes ~25 s. Put all checks in one command, and never run two browsers at once (stop the live server first).
- Jump to a quest with `chapJump('c3house')`. Since V415 a task with a giver or a talk-first gold star is NOT started by the jump (Danny is set down nearby): start it with `startMission(M.find(m=>m.id==='c3house'))` if `!AM`. Then:
  - click through cards with `for(…){if(mode==='card'||mode==='wheel')T3.click(0);RT.step(4);await W(8)}` and `C4.auto=1`
  - step the game with `RT.step(n)`.
- The software renderer sometimes crashes ("Target crashed") on busy gameplay frames. Screenshot inside a held cutscene instead: `c6Cine(async()=>{await c4Wt(999)},()=>{})`, then retry.
- `S.pledged=1` with no job opens the Pledge Machine. Also set `S.prole='pouch'`.
- DOM minigames need a stepped clock in headless mode. Do this before starting one:
  `let T=0;Object.defineProperty(performance,'now',{value:()=>T,configurable:true});requestAnimationFrame=f=>setTimeout(()=>{T+=20;f(T)},5)`
- **Xbox memory test:** `tools/xbox/cage.sh 900` runs the game in a 900 MB memory cage with an Edge-on-Xbox identity (LITE turns on by itself); `PLAY=1 tools/xbox/cage.sh 900` also plays a bit. Since V442 the title screen fits in 700 MB and the play route in 750 MB (peak ~725 MB, test driver included; it was 850 / over 1,000 before). `tools/xbox/watch.sh` shows each browser process's memory step by step (also inside a cage, `LIM=900`), `tools/xbox/memdump.js` asks Chromium what holds the memory (v8, blink_gc, canvas, malloc...). `?nonudge` turns off the clean-up nudges (V442) to compare.
- More test options are in the header of `tools/run.js`: `--compare` baseline diffs, `perf`, `views`, `room:ID`.

## Game API cheat sheet
- **Quests:** a quest is `{id,ch,main|side,name,who|at,pre,steps:()=>[…],fin,reset}` in `M`. Step types:
  - `card` via `C_(title,speaker,text,choices)`
  - `go` via `go([x,z],label,{press,act})`, which needs an E press
  - `cond` `{lab,ok,goal,start}`
  - `cine` `{run:done=>…}`
  - `fight`, `event`
  - `c5List(title,items)` for checklists
- **Dialogue (user rule: all speech uses the in-game conversation box):**
  - `c1Line(npc,text,ack)` shows one box.
  - `c8Lines([[npc,text],[DANNY,text],[null,narration,secs],secondsToWait,fn])` runs a scene.
  - `c1Card`, `c1Sub` (subtitle), `bubble(n,text,secs)` (overhead bubble).
- **Cutscenes:** `c6Cine(async fn,done)` / `c8Cine`. Inside one:
  - camera: `c4Shot(pos,look,k)`
  - waiting: `c4Wt(s)`
  - puppets: `c4Dup(id,x,z,a,{pup:1,tag,int})`, `c4To(n,x,z)`, `c4Off(tag)`, `c4DanAt(x,z,face)`
  - fades: `c4Fade(fn)`
- **World:**
  - `goIn(interiorId,localX,localZ)` / `goOut(x,z)`
  - `INT[id]` gives `{x0,z0,w,d,g,objs}`
  - `iobj(I,lx,lz,label,fn,r)` adds an E-prompt object inside an interior
  - `freeAt(x,z,r)`, `nearFree`, `markR(x0,z0,x1,z1,h)` (collision)
  - The world grids `WG` (walls), `HG` (heights), `SH` (step heights), `RG` (roads), `DIST` (route distances) and the car-lane grid are block grids since V438: read with `grGet(WG,k)`, write with `grSet(WG,k,v)`, never `WG[k]` (that silently reads nothing). `PW`/`WT` are still plain arrays.
- **NPCs:**
  - `spawn(clique,zone,opts)`; `NN.grant` and similar are the named characters; `NP` is all NPCs.
  - Flags: `n.temp`, `n.actor`, `n.foe`, `n.ally`, `n.follow`.
- **Saves:** `saveGame()` writes `{S,px,pz,meta}` to `SAVEK`, the current slot (`pledge.save.v1`, `.s2`, `.s3`).

## Campus walkaround (separate repo, since V570)
- https://github.com/MrChillFireXIV/Campus (live at https://mrchillfirexiv.github.io/Campus/) is "UC Tour": the campus map alone in first person, with no story, people, gameplay, interiors or PLEDGE branding; Greek houses are plain houses (export.py PATCHES + tourBld in campus-pre.js). Since the LiDAR accuracy report (Dec 2026) the tour is life-size: `tourWarp` in campus.js redraws the built world 1.46x wider (map unit = 1.46 m; the player moves in map units, the camera is placed in metres) and adds the campus-wide slope `tourR` (tour-terrain.js); `lidar-fixes.json` holds measured roof heights and 55 added real buildings, written into the exported ucd.js; `tourStrip` removes the invented fraternity row and south shops. The game itself is unchanged by these. It is generated from this repo by `tools/campus/`: `campus-pre.js` (stand-ins for game state), `campus.js` (walker, lighting, loop), `campus.css`, `template.html`, `site-build.py`, `README.md`.
- Update it after world changes: `python3 tools/campus/export.py ../campus --check`, then commit and push in `../campus` (attach the repo with add_repo first). It copies src/js 01 to 13 plus the map data; a new world file earlier in order.txt is picked up automatically, and a name the world files now need from a later file must get a stand-in in `campus-pre.js`.

## How the user works
- **Two test servers (user rule since V440):**
  - **PC test server** https://mrchillfirexiv.github.io/PLEDGE/preview/ is built from the `next` branch (`tools/preview.sh`). It must never get console work: no Xbox / Edge low-memory (LITE) work, no game-controller work, no console diagnostics, until it is live.
  - **Console test server** https://mrchillfirexiv.github.io/PLEDGE/console/ is built from the `console` branch (`tools/console.sh`, which refuses to run on any other branch; `tools/preview.sh` refuses to run on `console`). It has its own saves (`console~` keys) and a green CONSOLE TEST badge.
  - `console` = `next` + console-only commits. Story/gameplay/PC work goes on `next` (then `git checkout console && git merge next` and `tools/console.sh` so consoles get it too). Console-only work is committed on `console` only.
  - "push" merges `next` into `main` as before. The console work goes live only when the user asks for the console work to be pushed.
- After each change:
  - build
  - verify with a screenshot when it's visual
  - zip the project, excluding `dist/`
  - send the zip plus `dist/PLEDGE.html` and the screenshots
  - write a short plain-language summary of what changed, what was tested and what wasn't
  - commit to the `next` branch, push it, and run `tools/preview.sh` so the change is on the preview (https://mrchillfirexiv.github.io/PLEDGE/preview/). **Every change goes to the preview first (user rule since V317).** Only when the user says "push it" / "push everything": merge `next` into `main` and push `main`, which rebuilds the live game at https://mrchillfirexiv.github.io/PLEDGE/ (see README.md). Never rename the save keys (`pledge.save.v1`, `.s2`, `.s3`, `pledge.slot`): the publish check stops if they change.
- Every story beat should be visualized and animated, not just a text card. Talking uses conversation boxes.
- Keep `docs/HISTORY.md` growing: add one line per version (`- V212 (files): what changed`).
- Earlier, the user asked for a correctional-facility crowd that was 80% dark-skinned. That was declined, so don't reintroduce it.

## Standing rules (for any new Claude session picking this up)
- Start by reading this file and `MAP.md`. Write `.git/ship-trailer` (your commit trailer lines) once, then use `tools/ship.sh` for every change.
- Every change goes to the test servers first (`next` → PC preview, merged into `console` → console preview). "Push" means merge `next` into `main`: only when the user says so. No force pushes.
- Never put console / LITE / controller work on the PC preview.
- Never rename the save keys.
- The developer password exists only as its hash (`DEVH`); never write the plain word anywhere.
- The owner's email address is private: never put it in the repo or share it.
- Don't copy protected characters or brands (draw original ones). The declined correctional-facility crowd stays declined.
- Never lower graphics quality automatically when the frame rate drops (user rule since V546): upscaling defaults to Off; Auto exists only as a setting the player picks.
- All speech uses the conversation box; Danny's answers are reply buttons; story beats are animated, not text cards.
- For story / cutscene fixes, film the scene first (`tools/lv film`), fix, film again.
