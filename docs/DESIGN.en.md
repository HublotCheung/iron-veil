<!-- IRON VEIL · © 2026 Hublot Cheung · Noncommercial learning · All rights reserved · 侵权必究 -->
# V7 Game Design — The Long Way Home / Weathered Steel

[中文版](DESIGN.md)

[Architecture and state machines](ARCHITECTURE.md) · [Research and detailed timing / 中文](REDESIGN-v5.md) · [Validation](VALIDATION.md)

V7 preserves the gameplay below while rebuilding its art and UI presentation. Layered Aseprite chassis replace procedural characters; Blender-authored architecture and cached parallax replace scenery; a new design system unifies the hangar, HUD and dialogs. See [V7 presentation design and tool evidence](REBUILD-v7.md) and [V7 validation](VALIDATION-v7.md) for the current implementation.

## Combat and operation loop

Scout the route → fight → climb to rescue → repair/save at a relay → defeat the warden → carry rescue results onward. V6 spans three scrolling sectors (3200 / 3500 / 3800 logical pixels), six rescues, two upgrades and two endings. Clearing every hostile and reaching the exit completes a sector, without a timer. Arena, training and the V5 operation remain separate modes.

Campaign adds multi-target melee, swept projectiles, 0.38 s unguarded damage grace, 90 ms coyote time and 130 ms jump buffering. Scouts pursue, sentries warn for 0.75 s before firing, and wardens mark ground attacks for 0.95 s. Half-health wardens attack faster. All three wardens currently share a two-phase AI pattern with different chassis; they are not three wholly distinct boss behaviors.

- Five action profiles separate windup, active frames and recovery. Tap or hold melee to chain three attacks. Strike two has 85% damage and a faster startup; strike three has 140% damage, 150% impact, extra reach and longer recovery. Melee buffers for 140 ms.
- A fresh guard has a 120 ms deflection window and a 550 ms reactivation cooldown. Success prevents damage, restores 14 EN, adds 8 ultimate charge and empowers the next melee hit by 20% for up to 1.2 s. Gravity ticks cannot be deflected.
- Impact reaches 100 to expose a fighter for 0.8 s with 25% extra incoming damage. Impact decays at 26/s after 1.8 s without a new hit. A 1 s recovery grace period prevents consecutive stagger locks.
- Boosting costs 22 EN and evades ordinary melee/projectiles during its middle 100 ms, not ultimate fields. Brief hitstop is quantized to the fixed 60 Hz simulation.
- Standard core has no modifiers. Skirmish trades 12% max HP for 12% speed and 20% EN recovery. Siege gains 15% max HP and 20% impact for 12% less speed and 15% less EN recovery.

The courier Eve follows a lost convoy beacon; archivist Noor identifies an old rescue channel. Hound guards the dune relay, Wraith enforces a forgotten quarantine in the rust district, and Seraph seals the evacuation gate. At the end, the pilot can power the last train or broadcast the city's archive.

Hold Guard for 0.85 s beside an elevated beacon to rescue. Clear a relay's approach and reach it to repair armor and save defeated enemies/rescues. Further rescues after relay activation update the snapshot. Failure restores the last checkpoint; unsaved actions are repeated. Each of the first two victories offers an unused upgrade: 10% damage reduction, 25% EN regeneration or 25% impact; every new chapter restores armor. Frame/core/difficulty lock for the run. Both ending choices preserve the people already rescued. The V5 operation retains its original repair percentages and chapter-boundary saves.

Official design references are AC6's [impact and assembly guide](https://www.bandainamcoent.com/news/armored-core-6-fires-of-rubicon-beginners-guide), [Dead Cells' pattern-based combat](https://deadcells.com/), and [HARDCORE MECHA's 2D handling/campaign description](https://store.steampowered.com/app/746580/HARDCORE_MECHA/), accessed 2026-12-11. These are feature references, not evidence of equivalent production quality or player retention. All assets and story remain original.

## Visual direction

Wind erosion, salvaged steel, faded military paint and relics of war define the world. The emotional promise is to win one dawn for the survivors. Backgrounds use cool teal and sand gold, oxidized red or bone-white gray green. Dark foreground silhouettes separate the battlefield from the horizon; brighter armor edges keep fighters legible. UI colors are charcoal `#171c1d`, aged brass `#d8bd88` and bone white `#eee9dc`.

The original art studies pixel silhouette, faceted light and material wear. It does not use another game's characters, images, sound or code.

## Five independent structures

| Chassis | Structure, material and movement | Ultimate effects |
|---|---|---|
| Kestrel | Reverse-knee legs, forward torso, exposed pistons, olive plates and torn red sash; alternating stride and extended blade | Four directional sword trails with gold debris |
| Hound | No humanoid legs; wide tracks, low turret, long barrel and rear missile rack; rolling track teeth | Five warning rings, falling shells and orange explosions |
| Wraith | No feet; floating core, crescent manipulators and conductive tendrils; bobbing core and swaying cables | Inward particles, rotating gravity orbits and a dark singularity |
| Seraph | Slender avian torso, six separately hinged metal feathers and a long lance; ivory ceramic and aged metal | Vertical lock lines and a white-gold orbital beam |
| Boreal | Squat heavy skeleton, asymmetric salvaged blast-door shield and cryogenic reactor | Expanding shock ring, faceted ice and a short freeze |

Five separate functions in `src/chassis.js` define each chassis's joints, proportions, weapons and armor polygons. Only low-level drawing primitives are shared. Each armor plate clips its own 1–3-pixel wear pattern, shadow facets and bolts. Portraits and gameplay use the same renderer.

Playable chassis remain layered procedural **2D** models. New enemies use eight-frame Aseprite sprites; the relay uses a Blender source model projected into Canvas2D polygons. Combat uses simplified core hitboxes: wings, lances, antennae and track edges are decorative and do not participate in per-pixel collision.

## Three environments

- **Dune Wreckage:** cool teal sky, gold ground, broken relay antenna, collapsed motorway and buried transport hull.
- **Rust Graveyard:** oxidized sky, furnace grilles, chimneys, cranes and metal debris.
- **Ash Expanse:** bone-white light, evacuation gate, gray-green ruins and an abandoned train.

Arena maps retain cached scenery and identical gameplay geometry. Campaign rebuilds the same palettes into three parallax skyline layers, one-way platforms, rescue beacons and relay gates. Each chapter has different platform/enemy placement; the camera follows the player, with world floor y=348.

## Simulation, effects and input

Combat runs at a fixed 60 Hz and HUD updates at 20 Hz. Effects do not determine damage. High quality allows 850 particles; low quality allows 180. Old particles are discarded at the cap. Short keyboard taps persist until the next simulation step. Pointer IDs allow simultaneous touch inputs.

Ultimates have separate charge and visible warnings. Training offers rapid recharge. Window blur and dialogs pause combat. Reduced-motion preferences lower particles and disable camera shake by default.

## Localization

`src/i18n.js` owns Simplified Chinese, Traditional Chinese and English dictionaries for navigation, settings, the manual, skills, results, status, accessible labels and canvas copyright text. Language changes reload the page to keep battle state and text consistent. The `lang` URL parameter takes priority over saved preferences. Gameplay settings and map choice persist separately. Denied storage does not block play.

Chinese variants use distinct written forms and selected regional vocabulary. English long skill names wrap naturally; repeated English chassis subtitles are hidden. Mobile retains map, language and manual controls.

## Assets and delivery

Phaser is bundled locally; no remote images, fonts or audio are required. Web Audio supplies layered effects and exploration/combat/warden music, with separate volume controls and pause fade-out. Aseprite MCP authored eight enemy frames and six 48×48 impact frames. Blender MCP authored a 40-component relay and exported 200 projected faces. [Editable sources and scripts](../assets/README.md) ship alongside runtime data. Campaign screenshots are `docs/campaign-en.png` and `docs/campaign-zh-CN.png`; no Traditional Chinese screenshots are maintained. Original text files, canvases and PNG metadata carry attribution.

## Extension and limits

New chassis require roster data, a dedicated renderer, arena/campaign ability behavior, three-language copy and hit/evasion checks. New campaign levels belong in `campaign-data.js`; also extend the session chapter bound, ending conditions and route UI rather than adding unvalidated content.

This is a single-player scrolling 2D campaign with independent arena/training/V5 operation modes. Saves are local, with no matchmaking or cloud save. Platforms are one-way landing surfaces; drop-through input, destructible terrain, procedural generation and per-pixel collision are not implemented. Physical controller compatibility remains unverified.

## Preserved input and adaptive rendering

`src/input.js` supplies pure mapping, conflict-swap, storage-validation, deadzone, device-label and layout-boundary functions. `src/controls.js` combines keyboard, multitouch Pointer Events and Gamepad API polling into the same combat intent. Each action has two keyboard slots and two gamepad button/axis slots. Touch buttons can invoke any action, including start, pause and restart.

Defaults are WASD/arrows to move, jump and crouch; J/K/L to strike/fire/guard; U to dash, I for ultimate and O to pause. Crouch reduces core height from 93 to 45, muzzle height from 56 to 28 and movement speed to 40. Jumping, dashing and ultimates exit crouch. The compressed chassis pose is cosmetic; decorative limbs do not affect collision.

The joystick uses radial clamping and a center deadzone. Layouts store percentage positions and CSS-pixel sizes: stick 80–180px, buttons 44–100px, bounded inside the touch area. Portrait and landscape have separate editable drafts with drag, sliders, save, cancel, reset and opacity. Preferences use `iron-veil-controls-v4`; denied storage does not block play.

The base viewport is 960 × 420; campaign extends world width. ResizeObserver adjusts the rendering viewport to its container. Arena framing follows fighter separation; campaign follows the player. Landscape uniformly scales fighters and overlays controls. Scenery retains its proportions. Small screens enter a focused battle view using dynamic viewport units and safe-area insets.

Dialogs, editing, blur, orientation changes and controller disconnection clear input and pause. Gamepads must return to neutral after connecting, switching or resuming to prevent held-input activation. Players can select among connected devices and rebind nonstandard buttons/axes. Screenshots are maintained in English and Simplified Chinese only, English first.
