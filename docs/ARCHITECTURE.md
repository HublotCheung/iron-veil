<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# V7 Architecture / 架构设计

The runtime stays browser-native and offline-capable. Phaser 3.90 owns the scene and display; gameplay state belongs to the independent simulation.

```mermaid
flowchart LR
  Devices[Keyboard / touch / gamepad] --> Controls[controls.js + input.js]
  Controls -->|semantic actions| Battle[model.js / Battle]
  Controls -->|same semantic actions| Campaign[campaign.js / Campaign extends Battle]
  Levels[campaign-data.js] --> Campaign
  Session[campaign-session.js] -->|loadout / checkpoint| Campaign
  Campaign -->|events / snapshots| Presenter[campaign-ui.js]
  Presenter --> Session
  Campaign --> View[campaign-view.js]
  Campaign --> Audio
  View --> Art
  Campaign -.->|shared move / hit / cast| Battle
  Config[roster.js + combat.js] --> Battle
  Operation[operation.js / chapter state] -->|loadout and starting health| Battle
  Battle -->|state| Art[chassis.js + art.js]
  Battle -->|events| Audio[audio.js]
  Battle -->|result| Operation
  Battle -->|state| HUD[main.js / DOM HUD]
  Source[Aseprite impact source] --> Export[export-impact.lua]
  Export --> Frames[impact-frames.js]
  Frames --> Art
  Operation --> Save[validated localStorage snapshot]
```

## Ownership and contracts

| Module | Owns | Must not own |
|---|---|---|
| `roster.js` | Five chassis identities, base stats, palette and descriptions | Current combat HP or saved upgrades |
| `combat.js` | Action timings, projectile styles, core tradeoffs, pure loadout assembly | DOM, canvas, localStorage |
| `model.js` | Fighters, collisions, AI, damage, parry, combo, stagger, victory, bounded events | DOM / Phaser / audio resources |
| `operation.js` | Three mission records, reward choices, validated chapter transitions | Frame-level battle mutation |
| `campaign-data.js` | Sector geometry, enemies, rescue/relay locations, radio triggers | Frame-level mutation or DOM |
| `campaign.js` | Multi-entity simulation, platforms, boss AI, rescue/exit rules, checkpoint snapshots | DOM, storage or asset loading |
| `campaign-session.js` | Validated campaign schema, progression, upgrades and ending | Physics or DOM |
| `campaign-ui.js` | Campaign DOM, translated radio, save adapter, recovery/ending dialog | Damage and movement rules |
| `campaign-view.js` | Camera composition, parallax, sprites, geometry projection and warning overlays | Simulation mutation |
| `input.js` | Action definitions, binding validation, deadzone, layout bounds | Combat rules |
| `controls.js` | Hardware sampling, touch layout editing, remap UI, neutral gate, interruption | Hit detection or skill power |
| `main.js` | Fixed update loop, lifecycle, locale/preferences, expedition UI/save adapter, event fan-out | A second copy of damage rules |
| `chassis.js` | Select authored Aseprite poses, attack trails and visual state cues | Mutable simulation |
| `frame-atlas.js` | Twelve RLE sprite sheets, each with five chassis cells | Physics or DOM |
| `world-art.js` | Cached three-depth scenery, palette, platforms, ground, atmospheric particles | Collision or level geometry |
| `world-mesh.js` | 500 projected faces from Blender-authored ruins | Runtime 3D state |
| `style.css`, `input.css`, `campaign.css` | Design tokens / shell, input geometry, campaign-specific HUD | Simulation or storage |
| `art.js` | Viewport composition, particles, projectile appearances, Aseprite frame cache | HP or progression |
| `audio.js` | Synth voices, metallic transients, exploration/combat/boss music, separate gain controls | Essential gameplay information available only by sound |
| `i18n.js`, `control-i18n.js`, `v5-i18n.js`, `v6-i18n.js` | EN / zh-CN / zh-TW content | Mode-specific rules |

`main.js` remains the browser composition root. `campaign-ui.js` owns the campaign DOM/save adapter; legacy operation UI remains in `main.js`. V7 replaces the old procedural chassis and layered CSS overrides with authored sprite data and three focused style modules. Campaign and arena share `world-art.js`. `Campaign` still reuses `Battle.move/hit/cast`; its simulation and save schemas are unchanged.

## Campaign state and persistence

```mermaid
stateDiagram-v2
  [*] --> mission
  mission --> mission: relay save / defeat / reload
  mission --> recovery: sectors 1–2 cleared and exit reached
  recovery --> mission: choose unused upgrade
  mission --> decision: sector 3 cleared and exit reached
  decision --> complete: train or archive
  complete --> mission: new journey
```

`iron-veil-campaign-v1` is independent of the V5 operation save. A session stores schema version, player/core/difficulty, chapter, phase, unique upgrades, previous chapters' rescue count, current result, ending and optional checkpoint. Checkpoints contain relay X plus indices of defeated enemies and rescued survivors. They are captured at relay activation and after subsequent rescues, not continuously. Restoring spawns at the relay with full armor and removes saved enemies; unsaved movement/combat is replayed.

Restore validates chapter bounds, upgrade count, allowed IDs, unique enemy/rescue indices and relay approach clearance. Damage, renderer objects, audio nodes and DOM are never serialized. Invalid data falls back to a new campaign; denied localStorage keeps the session in memory and displays a warning. Chapter victory, upgrade and ending transitions are phase-guarded against duplicate application.

## Simulation and animation

The browser accumulates delta time and advances `Battle.step(1/60, semanticInput)`. Incoming frame delta is capped at 50 ms to avoid an unbounded catch-up spiral. The model caps arbitrary test deltas at 40 ms. Seeded AI uses an LCG, so equal seeds and inputs reproduce the same result.

Each melee action moves through `windup → active → recovery → idle`; the renderer derives pose, warning diamond and slash visibility from that phase. Arena uses a hit latch; campaign uses a per-swing target set to allow one contact per enemy. Active contacts are captured before resolution to preserve simultaneous trades. The combo has a separate 420 ms continuation window and 140 ms input buffer. Damage resolution consumes only simulation state.

Combat emits plain objects, e.g. `{type:"hit", id, source, x, y, damage, kind, exposed, direction}`. Rendering and audio consume them once per fixed step, then clear the queue. `hitstop` freezes combat timers, physics and the round clock for a short number of simulation ticks; particles continue settling. Thus “90 seconds” means active simulated combat time, not a strict wall-clock deadline.

Parry/stagger/evade also emit explicit events. All health damage routes through `Battle.hit`; frost status is applied only if that hit succeeds. Stagger recovery protection prevents immediately accumulating another full bar during recovery.

## Operation state and persistence

```mermaid
stateDiagram-v2
  [*] --> briefing
  briefing --> briefing: loss / draw / retry
  briefing --> salvage: win chapter 1 or 2
  salvage --> briefing: choose unused reward
  briefing --> decision: win chapter 3
  decision --> complete: train or archive
  complete --> briefing: new operation
```

`operation.js` exports pure `create`, `restore`, `victory`, `salvage`, `finish`. An operation contains version, player, core, difficulty, chapter, phase, chapter-start HP, cleared count, upgrades and ending. Repeated victory/reward/ending calls do not advance twice.

`iron-veil-operation-v1` stores chapter boundaries, not in-progress combat frames. `iron-veil-endings-v1` stores only the two known ending IDs. Restore validates schema version, finite values, enum allowlists, unique upgrades, chapter/reward counts and phase consistency. Corrupt saves fall back to a new run; storage failures leave play functional and surface a message. Switching out of operation mode preserves the run, while removing run upgrades from other modes.

Existing `iron-veil-v2`, language and control preference keys stay compatible. `?lang=en|zh-CN|zh-TW` takes precedence for shared links. Language reloads preserve the last saved chapter boundary.

## Art source pipeline

`scripts/build-impact.lua → assets/fx/impact.aseprite → scripts/export-impact.lua → src/impact-frames.js`.

The six 48×48 frames are rasterized once to offscreen canvases and reused for each impact. No PNG network fetch or CORS dependency is added to the runtime. PNG sprite-sheet documentation is not loaded by the game. Pixel data and source files are original and attributed.

V7 uses `build-frames-v7.lua → frames-v7.aseprite → frame-atlas.js` (twelve 800×176 sheets, each containing five 160×176 cells, three editable layers). The data uses horizontal RLE runs and is decoded once into canvas surfaces.

`build-enemies.lua → sentinels.aseprite → enemy-frames.js` now produces eight 192×96 frames with two layers. `build-ruins.py → ruins-v7.blend → captured MCP faces → import-world.py → world-mesh.js` supplies causeway, foundry and terminus assets: 100 components, 500 faces. The V6 relay (40 components / 200 faces) and impact sprites remain compatible. See [asset provenance](../assets/README.md).

## Budgets and accessibility

- Simulation: 60 Hz; HUD: 20 Hz; three 1920×420 cached parallax layers per visited theme, culled and composited each frame.
- Chassis cache: twelve 800×176 RGBA canvases (~6.4 MiB pixels). Scenery is built lazily once per theme. No animation-frame network requests.
- Particle cap: 850 high / 180 low, including flash/ring/damage labels.
- Impact cache: 6 × 48 × 48 RGBA surfaces; temporary render objects are not persisted.
- Effects: at most 16 concurrent tonal voices, 35 ms same-event throttle, metallic tail ≤130 ms. Music uses separately enveloped short notes scheduled one beat at a time; exploration/combat/boss beat intervals are 650/400/310 ms.
- Sound defaults off. No attack information depends solely on audio or color.
- Reduced motion suppresses camera shake and defaults to low particles. Combat timing cues remain.
- Input dialogs interrupt combat, gamepad disconnect pauses, orientation changes pause; continuation requires fresh neutral input.
- Read-only `IRON_VEIL.snapshot()` includes version, fighters, combat counters, operation and campaign state. It offers no force-win or mutable debug API.

## Scope limits

This is a single-player scrolling 2D campaign with legacy arena/operation modes, not a network-authoritative game or general ECS engine. No remote accounts, analytics, cloud save or new package dependencies. Local simulation tests and browser QA are separate; simulated gamepads/viewports are not claims of physical hardware validation.
