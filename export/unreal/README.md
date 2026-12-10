# PLEDGE: Unreal Engine 5 export pack

Everything the web game knows about its story and rules, in formats Unreal reads directly. **Nothing here is wired into an Unreal project yet**; this is the hand-off pack for when the Unreal version starts. The web game stays the source of truth: regenerate this folder after story changes with

```
tools/ue-export/run.sh
```

(about two minutes: it builds the game, boots it headless to read the live quest/character tables, parses `src/js` for every written line and cutscene beat, and rewrites `export/unreal/Data`, `STORY.md` and the manifest.)

## What's in it

| Path | What | Rows (V559) |
|---|---|---|
| `STORY.md` | The whole story as a readable script: chapter → quest → step, every line in play order, Danny's reply buttons. For writers, voice casting and Sequencer planning. | |
| `Data/DT_Quests` | Quests: chapter, main/side, title, giver, prerequisites | 82 |
| `Data/DT_QuestSteps` | Every step: type (go / card / cond / cine / fx / fight), HUD objective, card text and choices, target location (Unreal cm), radius, time window, linked cutscene, and the web logic as source text | 650 |
| `Data/DT_Dialogue` | Every written line (conversation lines, cards, bubbles, subtitles, title drops, checklists) with speaker id, replies, quest, step, scene and `file:line` | ~1,280 |
| `Data/DT_Cutscenes` + `Data/Cutscenes/*.json` | One file per cutscene: the ordered beats (camera shots with position / look-at / blend, waits, actor moves, spawns, lines, sounds, fades) | ~229 |
| `Data/DT_Characters` | Named characters and the story cast (title, clique, level, home) | ~67 |
| `Data/DT_Cliques`, `DT_CliqueBarks` | The 13 social groups (colours, level range) and their passing one-liners | 13 / ~356 |
| `Data/DT_AmbientChat` + `AmbientChatSlots.json` | Background conversations and reactions; `{slot}` words filled from the slots file | ~1,182 |
| `Data/DT_Interiors` | Every enterable building: origin and size in cm | 90 |
| `Data/DT_Attacks`, `DT_HitFeel`, `DT_BossMoves` | Combat: Danny's moves, the hit-stop / shake / rumble tuning per hit kind, the Sensei's elemental moves | 13 / 8 / 12 |
| `Data/SaveSchema.json` | Every field of the saved game state, with its type (for a `USaveGame` subclass) | |
| `Data/manifest.json` | Game version, row counts, coordinate rule | |
| `Source/PledgeData/Public/PledgeDataTypes.h` | One `USTRUCT` row type per table; property names match the JSON keys | |
| `ARCHITECTURE.md` | How each web-game system maps to Unreal (classes, subsystems, Sequencer, Behavior Trees) | |

Every table comes as `DT_*.json` (Unreal's DataTable JSON: keeps arrays and line breaks; use this one) and `DT_*.csv` (for spreadsheets; line breaks written as `\n`, arrays as `("a","b")`).

## Importing (when the Unreal project exists)

1. Copy `Source/PledgeData` into the project's `Source/` folder as a module (or add the header to the game module). Add `"Engine", "CoreUObject"` to its `Build.cs` dependencies and compile.
2. In the Content Browser: **Import** → pick `Data/DT_Quests.json` → choose *DataTable* → Row Type `PledgeQuestRow`. Repeat per table (`DT_QuestSteps` → `PledgeQuestStepRow`, `DT_Dialogue` → `PledgeDialogueRow`, and so on; each header comment names its file).
3. Re-import after regenerating: right-click the DataTable → **Reimport**.
4. Text fields are `FText`, so the String Table / localization pipeline can pick them up later.

## Coordinates

The web game uses metres, Y up, right-handed. Unreal uses centimetres, Z up, left-handed. Every location in the tables is already converted:

- Unreal **X = x × 100**, **Y = z × 100**, **Z = y × 100** (swapping two axes flips the handedness, so no sign changes are needed).
- Facing: the web game's `face` angle is `atan2(dx, dz)` in radians (0 = +z). Unreal **yaw (degrees) = 90 − face × 180/π**.
- Cutscene beats keep the web expressions as written (e.g. `[kx+3.6,1.9,kz-3.4]`); convert with the same rule when building the Level Sequence.
- The campus is one map about 900 × 1000 m; interiors sit far away at z ≈ 1360 m and up. In Unreal they become their own sub-levels (World Partition / level instances) placed anywhere.

## Things the export can't carry

- **Logic.** Conditions, quest-step start/finish rules and minigames are code. Their source text is in `Logic` (quest steps) and in the cutscene beats so the Unreal versions can be rebuilt one by one. See `ARCHITECTURE.md`.
- **Art, animation and music.** The web game draws everything from code (procedural buildings, bodies and music), so there are no meshes to export. The tables give the names, sizes, colours and positions to build or buy art against.
- **Some speakers.** About 40% of lines (mostly passing bubbles) are said by a generic person (an ambient NPC in a variable such as `n`); those keep `SpeakerRaw` and an empty `SpeakerId`.
- **Real-world names.** The campus layout and some building names follow the University of Cincinnati. A commercial Unreal release should rename those, or get permission.
