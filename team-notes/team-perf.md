# team-perf notes

Baseline (V582, headless ?fast build, 480x270, software GL; CPU ms are headless and ~3x slower than a real PC):
- Greek Row day: update() 10.4 ms, 297 draws / 1.27 M tris (558 draws / 2.15 M tris on the frames that redraw the sun shadow, every 3rd frame)
- ASR living room: update() 4.5 ms, 162 draws (250 on shadow frames)
- Campus centre (300,300): update() 3.9 ms
- Homecoming party (c4party step 3): update() 8.4 ms, 896 NPCs
- Hughes war zone (c5incident step 3): update() 16-17 ms, 518 draws / 0.83 M tris (763 / 1.53 M on shadow frames), 950-966 NPCs
- Biggest JS costs: npcSafe/npcUpd 1.5-7.6 ms (animP inside it 0.8-4.8 ms for 14-83 visible people), chapter ticks (c1Tick) 4.7 ms in the war zone, drawMini 0.4-0.9 ms on its frames.

- HUD writes only when changed (01 domTx/domSt, 24 hud(), 16 updObj): the HUD text/bars/vignette were re-written every 0.1 s (vignette every frame) even when nothing changed, which makes the browser redo style/layout each time. Now each one is written only when its text or value changes. Checked: build, HUD still updates (time, cash, quest text) in the live server.
