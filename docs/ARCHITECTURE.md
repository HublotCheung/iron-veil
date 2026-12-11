<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# V5 Architecture / 架构设计

The runtime stays browser-native and offline-capable. Phaser 3.90 owns the scene and display; gameplay state belongs to the independent simulation.

```mermaid
flowchart LR
  Devices[Keyboard / touch / gamepad] --> Controls[controls.js + input.js]
  Controls -->|semantic actions| Battle[model.js / Battle]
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
| `input.js` | Action definitions, binding validation, deadzone, layout bounds | Combat rules |
| `controls.js` | Hardware sampling, touch layout editing, remap UI, neutral gate, interruption | Hit detection or skill power |
| `main.js` | Fixed update loop, lifecycle, locale/preferences, expedition UI/save adapter, event fan-out | A second copy of damage rules |
| `chassis.js` | Chassis poses, pixel materials, cached map construction | Mutable simulation |
| `art.js` | Viewport composition, particles, projectile appearances, Aseprite frame cache | HP or progression |
| `audio.js` | Synth voices, metal transient layers, mixer compressor and rate limiting | Essential gameplay information available only by sound |
| `i18n.js`, `control-i18n.js`, `v5-i18n.js` | EN / zh-CN / zh-TW content | Mode-specific rules |

`main.js` remains the browser composition root, including expedition DOM events. New rules live outside it; further content growth should extract the DOM expedition presenter before adding another mode.

## Simulation and animation

The browser accumulates delta time and advances `Battle.step(1/60, semanticInput)`. Incoming frame delta is capped at 50 ms to avoid an unbounded catch-up spiral. The model caps arbitrary test deltas at 40 ms. Seeded AI uses an LCG, so equal seeds and inputs reproduce the same result.

Each melee action moves through `windup → active → recovery → idle`; the renderer derives pose, warning diamond and slash visibility from that phase. A single hit latch prevents repeated damage in one active window. The combo has a separate 420 ms continuation window and 140 ms input buffer. Damage resolution consumes only simulation state.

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

## Budgets and accessibility

- Simulation: 60 Hz; HUD: 20 Hz; static scenery cached.
- Particle cap: 850 high / 180 low, including flash/ring/damage labels.
- Impact cache: 6 × 48 × 48 RGBA surfaces; temporary render objects are not persisted.
- Audio: at most 16 concurrent tonal voices; 35 ms same-event throttle; per-event metal noise tail ≤130 ms.
- Sound defaults off. No attack information depends solely on audio or color.
- Reduced motion suppresses camera shake and defaults to low particles. Combat timing cues remain.
- Input dialogs interrupt combat, gamepad disconnect pauses, orientation changes pause; continuation requires fresh neutral input.
- Read-only `IRON_VEIL.snapshot()` includes version, fighters, combat counters and operation state. It offers no force-win or mutable debug API.

## Scope limits

This is a single-player 2D arena and three-chapter operation, not a network-authoritative game or general ECS engine. No remote accounts, analytics, cloud save or new package dependencies. Local simulation tests and browser QA are separate; simulated gamepads/viewports are not claims of physical hardware validation.
