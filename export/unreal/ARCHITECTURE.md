# PLEDGE in Unreal Engine 5: architecture map

How each part of the web game (`src/js`, about 1.5 MB of JavaScript) maps to Unreal. Nothing here is built yet. Where the web game keeps data, the export pack already has it as a DataTable; where it keeps code, this says what the Unreal equivalent is.

## The main loop

| Web game | Unreal |
|---|---|
| `update(dt)` in 24, one function ticking everything | Actors and components tick on their own; `UWorld` drives them |
| `mode` (`play`, `card`, `wheel`, `cine`, `title`, …) | `APledgeGameMode` + a game-state enum on `APledgeGameState`; input mapping contexts swap per mode (Enhanced Input) |
| `S` (the whole save state, one object) | `UPledgeSaveGame : USaveGame` with the fields in `Data/SaveSchema.json`; live copy on `UPledgeGameInstance` |
| `TT`, `S.gt` (time of day), `S.day` | `UPledgeTimeSubsystem` (world subsystem): game hours, day counter, day/night events |
| Lighting by time (`envUpdate_`, sky, sun) | Directional light + Sky Atmosphere + Volumetric Clouds driven by the time subsystem; Lumen for global illumination |
| Post FX (`renderPost`: bloom, GTAO, grade, FXAA) | Post Process Volume (bloom, Lumen GI/AO, colour grading LUT, TSR anti-aliasing) |

## World

| Web game | Unreal |
|---|---|
| Campus built from code (`buildCampus`, `bld`, `B` building list, `UCD.B` map data) | One open-world map with World Partition. Use the building list positions as blockout, then replace with modular kits / scanned assets |
| `terrH(x,z)` heightmap (`data/uct.js`) | Landscape actor (export the heightmap to a 16-bit PNG and import it) |
| Interiors (`INT`, `goIn`/`goOut`) at z ≈ 1360+ | Level Instances streamed in on door use, or real interiors inside the buildings (seamless) |
| Collision grid (`markR`, `freeAt`) | Real collision on meshes; Navigation Mesh for AI |
| Trees, dressing, crowd stands | Foliage tool / PCG framework; stadium crowd as instanced skeletal meshes (or Niagara impostors) |
| Day crowd streaming (`CROWD`, `spawnAll`) | Mass Entity (MassAI) crowds for the ambient students; full actors only near the player |

## Characters

| Web game | Unreal |
|---|---|
| `mkPerson`, `buildBody`, procedural heads and hair | MetaHuman characters (Danny + named cast), modular clothing per clique (`DT_Cliques` colours) |
| `animP` (procedural animation states) | Animation Blueprint with a locomotion state machine + montages; mocap or Mixamo clips |
| Ragdoll on knockout | Physics Asset + `SetSimulatePhysics` on knockout; blend back with physical animation |
| `S.look` character creator | MetaHuman Creator presets or a morph-target creator |
| `NP` NPC list, `npcUpd` AI | `APledgeNPC : ACharacter` + AIController with a Behavior Tree (wander, chat, fight, flee) and StateTree for ambient life |
| `CL` cliques, `S.rep` reputation | `DT_Cliques` + a reputation component on the player; AI reads it for attitude |

## Story

| Web game | Unreal |
|---|---|
| Quest list `M` and step types (`go`, `card`, `cond`, `cine`, `fx`, `fight`) | `UPledgeQuestSubsystem` (game-instance subsystem) reading `DT_Quests` / `DT_QuestSteps`; each step type is a small `UPledgeQuestStep` class. `cond` / `fx` logic (the `Logic` column) is rebuilt per step in Blueprint |
| `startMission`, `nextStep`, objectives HUD, trail studs | Quest subsystem events → UMG objective widget; a spline-based guide trail or a waypoint marker |
| Cards (`C_`, `card`) with reply buttons | A UMG dialogue widget fed by `DT_Dialogue` rows (Kind = card); reply buttons from `Replies` |
| Conversation box (`c1Line`, `c8Lines`), bubbles, subtitles | Same dialogue widget + world-space speech bubbles (Widget Component); subtitles through the subtitle system; voice lines as Sound Waves keyed by dialogue row name |
| Cutscenes (`c6Cine`, `c4Shot`, `c4To`, `c4DanAt`, …) | One Level Sequence per `Data/Cutscenes/*.json`: camera cuts for `c4Shot`, transform tracks for `c4To`/`c4DanTo`, event tracks for lines/sounds, fades for `c4Fade`. The beats keep source order |
| Chapter state (`S.ch`, `CHN`, chapter guards) | Chapter enum on the save game; chapter-specific level streaming and data layers |
| Pledge jobs (`PR`, `prApply`), quotas, trials | Gameplay Ability System abilities per job + a quota component; trials as small game modes |
| Minigames (beer pong, beer die, kart, radio, tug-of-war, relay) | Separate gameplay modes or UMG minigames; the relay and tug-of-war become physics + input-mash components |

## Combat

| Web game | Unreal |
|---|---|
| `punch`, `atkPick`, `ATK` moves | Gameplay Ability System: one ability per attack (montage + damage gameplay effect); `DT_Attacks` gives duration, damage multiplier, reach, knockback |
| `hitNPC`, `hitPlayer`, levels (`LVM`), stun, KO | Gameplay Effects for damage; attributes (Health, Stamina, Level) in an AttributeSet; KO = ragdoll + state tag |
| Block (`blkHit`), roll, dodge | Abilities with i-frames (tag `State.Invulnerable`) and a parry window |
| Fight feel (`FEEL`: hit-stop, shake, sparks, rumble) | `DT_HitFeel` drives: `UGameplayStatics::SetGlobalTimeDilation` for hit-stop, Camera Shake assets scaled by trauma, FOV punch on the camera component, Niagara impact bursts, Force Feedback effects (strong/weak motors) |
| Lock-on ring, enemy wind-up glint, lunge | A targeting component (nearest hostile), a decal or Niagara ring, an anim notify that fires the glint, motion warping for the lunge |
| Sensei boss (`DBMOVES` elements) | Boss Behavior Tree + one ability per `DT_BossMoves` row, Niagara effects per element |

## Audio

| Web game | Unreal |
|---|---|
| Synth `tone`/`noise` effects, `sfx` table | MetaSounds (procedural, so the web synth recipes port over) or recorded SFX through Sound Cues |
| Music (base64 tracks in `data/music.js`) | Licensed/composed stems in MetaSounds or Wwise/FMOD with intensity layers (explore → fight → chase) |
| Crowd roar, footsteps, voices (`voxOof`, `voxOuch`) | Attenuated 3D sounds, surface-based footstep notifies, voice lines per dialogue row |

## Save and platforms

- Web saves stay in localStorage under `pledge.save.v1`, `.s2`, `.s3` and `pledge.slot`; never rename those. The Unreal game gets its own `USaveGame` slots; a one-time importer can read an exported web save JSON (`24a-bug-report` already exports saves) and fill the `USaveGame` fields from `SaveSchema.json`.
- Controller support (the console build's `24g-gamepad`) maps to Enhanced Input with gamepad mappings; rumble goes through Force Feedback.

## Suggested build order for the vertical slice

1. Greybox the Greek Row block (the ΑΣΡ house, two neighbours, the street) from the building positions; MetaHuman Danny walking around it.
2. Quest subsystem + dialogue widget reading the DataTables; play Chapter 1's first quests (`c1arrive`, `c1meet`) with placeholder cutscenes.
3. Combat: punch / kick / block / roll abilities, one enemy Behavior Tree, the `DT_HitFeel` impact layer.
4. One real cutscene in Sequencer from its `Data/Cutscenes` file (the Chapter 1 intro truck arrival is a good first one).
5. Art and audio pass on just that block, then capture trailer footage.
