<!-- IRON VEIL · © 2026 Hublot Cheung · Noncommercial learning · All rights reserved · 侵权必究 -->
# V4 Art and Technical Design — Wasteland Controls

[中文版](DESIGN.md)

## Visual direction

Wind erosion, salvaged steel, faded military paint and relics of war define the world. Backgrounds use sand gold, oxidized red or bone-white gray green. Dark foreground silhouettes separate the battlefield from the horizon; brighter armor edges keep fighters legible. UI colors are charcoal `#201f1b`, sand gold `#e2bc77` and bone white `#eee4cf`.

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

These are layered procedural **2D** models, not 3D meshes. Combat uses simplified core hitboxes: wings, lances, antennae and track edges are decorative and do not participate in per-pixel collision. This preserves predictable combat across different silhouettes.

## Three environments

- **Dune Wreckage:** sand-gold sky, hollow towers, collapsed motorway, buried transport hull and faded hazard signs.
- **Rust Graveyard:** oxidized sky, chimneys, cranes, overlapping containers and metal debris.
- **Ash Expanse:** bone-white light, gray-green ruins, dead trees and an abandoned train.

Each map includes distant, middle and foreground layers, windborne dust, wrecked vehicles, gravel and fractured ground. Backgrounds are cached at creation and on map changes. All maps share floor y=348 and identical collision, AI and damage rules.

## Simulation, effects and input

Combat runs at a fixed 60 Hz and HUD updates at 20 Hz. Effects do not determine damage. High quality allows 850 particles; low quality allows 180. Old particles are discarded at the cap. Short keyboard taps persist until the next simulation step. Pointer IDs allow simultaneous touch inputs.

Ultimates have separate charge and visible warnings. Training offers rapid recharge. Window blur and dialogs pause combat. Reduced-motion preferences lower particles and disable camera shake by default.

## Localization

`src/i18n.js` owns Simplified Chinese, Traditional Chinese and English dictionaries for navigation, settings, the manual, skills, results, status, accessible labels and canvas copyright text. Language changes reload the page to keep battle state and text consistent. The `lang` URL parameter takes priority over saved preferences. Gameplay settings and map choice persist separately. Denied storage does not block play.

Chinese variants use distinct written forms and selected regional vocabulary. English long skill names wrap naturally; repeated English chassis subtitles are hidden. Mobile retains map, language and manual controls.

## Assets and delivery

Phaser is bundled locally. No remote images, fonts or audio are required. Sound is synthesized with Web Audio. Locale screenshots live in `docs/gameplay-*.png`; maps, mobile and an ultimate frame have separate images. Original text files include attribution. Canvas and portraits have visible watermarks, and PNGs include copyright metadata. Third-party licenses retain their original ownership.

## Extension and limits

New chassis require roster data, a dedicated drawing function, a `Battle.updateField()` ability, three-language copy and hit/evasion checks. New maps require a background branch and translated names.

This is single-player CPU combat on a fixed 2D plane. There is no online matchmaking, progression save or background music. Controllers use the browser Gamepad API; physical compatibility remains unverified.

## V4 input and adaptive rendering

`src/input.js` supplies pure mapping, conflict-swap, storage-validation, deadzone, device-label and layout-boundary functions. `src/controls.js` combines keyboard, multitouch Pointer Events and Gamepad API polling into the same combat intent. Each action has two keyboard slots and two gamepad button/axis slots. Touch buttons can invoke any action, including start, pause and restart.

Defaults are WASD/arrows to move, jump and crouch; J/K/L to strike/fire/guard; U to dash, I for ultimate and O to pause. Crouch reduces core height from 93 to 45, muzzle height from 56 to 28 and movement speed to 40. Jumping, dashing and ultimates exit crouch. The compressed chassis pose is cosmetic; decorative limbs do not affect collision.

The joystick uses radial clamping and a center deadzone. Layouts store percentage positions and CSS-pixel sizes: stick 80–180px, buttons 44–100px, bounded inside the touch area. Portrait and landscape have separate editable drafts with drag, sliders, save, cancel, reset and opacity. Preferences use `iron-veil-controls-v4`; denied storage does not block play.

Simulation stays on a 960 × 420 field. ResizeObserver adjusts the rendering viewport to its container. Portrait framing follows fighter separation and extends sky/ground; landscape uniformly scales fighters and overlays controls. Scenery also retains its proportions. Small screens enter a focused battle view using dynamic viewport units and safe-area insets.

Dialogs, editing, blur, orientation changes and controller disconnection clear input and pause. Gamepads must return to neutral after connecting, switching or resuming to prevent held-input activation. Players can select among connected devices and rebind nonstandard buttons/axes. Screenshots are maintained in English and Simplified Chinese only, English first.
