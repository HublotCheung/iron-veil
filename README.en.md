<!-- IRON VEIL · © 2026 Hublot Cheung · Noncommercial learning · All rights reserved · 侵权必究 -->
# IRON VEIL — Wasteland Chronicles

**Civilization fell. Steel endures.** Five relics of war. Three broken frontiers.

[简体中文](README.md) · [English design](docs/DESIGN.en.md) · [中文设计](docs/DESIGN.md) · [Validation](docs/VALIDATION.md)

An original pixel mech action game by Hublot Cheung. **V7: Weathered Steel** rebuilds the art and UI with five Aseprite-authored chassis, redesigned sentinels, Blender-authored ruins, new parallax scenery and a quieter interface. The Long Way Home's scrolling exploration, six rescues, relay checkpoints, two-phase wardens and endings remain intact. Arena, training, the operation, remappable inputs and **English, Simplified Chinese and Traditional Chinese** remain available.

[V7 visual rebuild and tool evidence](docs/REBUILD-v7.md) · [Architecture](docs/ARCHITECTURE.md) · [V7 release notes](docs/RELEASE-v7.md) · [Gameplay design](docs/REBUILD-v6.md)

![V7 English campaign gameplay](docs/v7-playing-en.png)

## Play instantly

**[▶ Play now — no download](https://hublotcheung.github.io/iron-veil/?lang=en)**

[简体中文](https://hublotcheung.github.io/iron-veil/?lang=zh-CN) · [繁體中文](https://hublotcheung.github.io/iron-veil/?lang=zh-TW) · [Deployment record](docs/DEPLOYMENT.md)

Hosted publicly on GitHub Pages. No company network, download or installation is required.

Choose a language and battlefield above the arena. Share a language-specific URL with `?lang=en`, `?lang=zh-CN` or `?lang=zh-TW`. Language changes reload the page. Map, chassis, opponent, mode or difficulty changes reset the round.

For offline play, download the [v7.0.0 release](https://github.com/HublotCheung/iron-veil/releases/tag/v7.0.0), extract everything and open `iron-veil/index.html`. No account, installation or connection is required.

```bash
git clone https://github.com/HublotCheung/iron-veil.git
cd iron-veil
npm start
```

Visit <http://127.0.0.1:8765>. The development server and tests need Node.js 20+; direct HTML play does not. No `npm install` is needed.

## Combat

**Choose a frame, core and difficulty, then select Begin campaign.** Explore sectors spanning 3200 / 3500 / 3800 logical pixels, each with two elevated rescue signals, a relay and a warden. Hold Guard for 0.85 seconds beside a beacon to rescue a survivor. Clear the relay approach and reach it to restore armor and save defeated enemies/rescues. Defeat or reload restores that checkpoint; actions after it must be repeated.

There is no campaign timer. Defeat every hostile and reach the exit to complete a sector. Two intermission upgrades carry forward; each new chapter restores armor. The train/archive ending preserves your actual rescue count. Frame/core/difficulty lock after starting. Finish the journey to begin a new loadout.

- Tap or hold melee for a three-hit chain. The finisher has more damage and impact, but longer recovery.
- Guard within 120 ms of a hit to deflect, recover EN and briefly empower your next melee hit.
- Filling impact exposes a fighter for 0.8 seconds with 25% extra damage taken. Recovery protection prevents immediate stagger chains.
- Standard, Skirmish and Siege cores trade health, mobility, energy recovery and impact.

**Arena mode:** fight the CPU on three difficulty levels. Destroy your opponent within 90 seconds. At timeout, the higher remaining health **percentage** wins; equal values draw. Mechs automatically face their nearest opponent. Campaign adds scout pursuit, sentry warnings, armored guards, warden phases, 90 ms coyote time, 130 ms jump buffering and player hit grace.

Firing costs 12 EN; boosting costs 22 EN. The middle of a boost briefly evades ordinary melee and projectiles, not ultimate fields. Frontal guarding reduces damage by 80%, drains energy and breaks at zero. Ultimate charge starts at 45% in campaign, 20% in arena, and builds with time and combat. Press I at 100%.

Training has no timer, selectable idle/guard/sparring targets, health restoration at zero and rapid player ultimate recharge.

| Chassis | Independent silhouette | HP | Strike / shot | Ultimate |
|---|---|---:|---:|---|
| Kestrel | Reverse knees, olive armor, exposed pistons, torn red sash | 100 | 13 / 7 | Four forward cuts, 10 damage each |
| Hound | Low tracks, long cannon, honeycomb missile rack | 140 | 20 / 11 | Five delayed bombardments, 15 damage each |
| Wraith | Floating core, crescent arms, conductive tendrils | 95 | 12 / 9 | Gravity well with 5-damage pulses |
| Seraph | Avian skeleton, six hinged feathers, extended lance | 105 | 11 / 12 | Orbital beam, 0.9-second warning, 42 damage |
| Boreal | Squat armor, asymmetric blast-door shield, cryo reactor | 130 | 17 / 8 | Radius-230 frost pulse, 28 damage, freeze and slow |

Values are for the arena's standard core and first strike, before guard/exposure modifiers. Campaign ultimates use separate multi-target damage values. Position and timing determine whether attacks connect. The arena timer measures active simulation time, excluding brief hitstop. This is a learning demo with provisional balance.

| Action | Input |
|---|---|
| Move / jump / crouch | A, D / W / S; or ←, → / ↑ / ↓ |
| Strike / fire / guard | J / K / hold L |
| Dash / ultimate | U (alternate: left Shift) / I |
| Start, resume, retry | Enter |
| Pause / restart | O or Esc / R |

Crouching lowers your core hitbox and firing height while slowing movement. It can avoid ordinary standing shots but does not evade melee or area attacks.

Mobile offers an analog joystick and seven action buttons with simultaneous input. Push the stick upward to jump or downward to crouch. Starting opens a screen-fitting battle view. Portrait adjusts the camera to keep both fighters visible; landscape overlays controls on the battlefield. Scenery and fighters retain their proportions.

Open **Controls** above the arena:

- Give each action two keyboard bindings and two gamepad button/axis bindings. Conflicts swap automatically. Reset defaults at any time.
- Choose **Edit touch layout** to drag controls or adjust position and size sliders. Reassign any action button; adjust touch opacity and visibility.
- Portrait and landscape layouts save separately. Save, cancel or reset the current orientation. Preferences stay in this browser.

**Xbox, Nintendo and PlayStation** controllers use the browser Gamepad API. Pair/connect a controller, then press a button to expose it to the browser. Choose the device, label style and stick deadzone in Controls. The left stick moves/jumps/crouches; D-pad left/right moves and D-pad down crouches.

| Action | Xbox | Nintendo | PlayStation |
|---|---|---|---|
| Jump / dash | A / B | B / A | × / ○ |
| Strike / ultimate | X / Y | Y / X | □ / △ |
| Fire / guard | RT / LT | ZR / ZL | R2 / L2 |
| Pause / resume / restart | Menu / View / LS | + / − / LS | Options / Share / L3 |

Nonstandard devices can remap individual buttons and axes. Disconnecting, switching windows, rotating the screen or opening a dialog pauses combat. Release inputs after reconnecting. Physical controllers and phones have not been tested; the browser must recognize the paired device.

Audio is initially off. Settings persist locally and include separate effect/music volume, particle density and camera shake. Campaign music changes its pulse for exploration, combat and wardens, then fades on pause. Reduced-motion preferences are respected.

## World and implementation

- **Dune Wreckage:** deep blue and weathered copper; sun, broken aqueduct, cables, ladders and torn pennants.
- **Rust Graveyard:** muted mauve and furnace orange; industrial tanks, chimneys and abandoned gears.
- **Ash Expanse:** cold blue and pale gray; spires, an enormous ring ruin and drifting ash.

Arena maps are visual themes with identical gameplay geometry. Campaign uses different scrolling routes, platforms and encounters within these palettes. Layered Aseprite sprites supply original silhouettes, armor wear, pistons, vents and rivets. Portraits share the in-game renderer. Effects include sword trails, impact sparks, gravity orbits, an orbital beam and expanding ice. No downloaded assets or Dead Cells assets are included.

`src/model.js` supplies shared 60 Hz combat; `campaign.js` adds multi-entity simulation; `campaign-data`, `campaign-session`, `campaign-view` and `campaign-ui` separate content, progression, rendering and presentation. V7 adds `world-art.js` for shared cached scenery and `frame-atlas.js` for twelve poses of five chassis. Aseprite MCP authored the chassis and redesigned eight enemy frames; Blender MCP authored 100 ruin components and 500 projected faces. [Editable sources and scripts](assets/README.md) are included. Phaser 3.90.0 is bundled locally under MIT; particles cap at 850 or 180; HUD updates at 20 Hz. Classic scripts preserve offline `file://` support. See [architecture](docs/ARCHITECTURE.md).

## Screenshots and checks

[English](docs/gameplay-en.png) · [Simplified Chinese](docs/gameplay-zh-CN.png) · [Controls](docs/controls-en.png) · [Portrait](docs/mobile-preview.png) · [Landscape](docs/mobile-landscape-en.png) · [Dunes](docs/map-dunes.png) · [Rust](docs/map-rust.png) · [Ash](docs/map-ash.png) · [Ultimate](docs/ultimate-preview.png)

[Operation](docs/operation-en.png) · [Recovery](docs/recovery-1-en.png) · [Ending](docs/ending-en.png)

[V7 interface / English](docs/v7-ready-en.png) · [简体中文](docs/v7-ready-zh-CN.png) · [Hangar](docs/v7-hangar-en.png) · [Portrait](docs/v7-mobile-390-en.png) · [Landscape](docs/v7-mobile-844-en.png) · [Chassis sheet](docs/frames-v7-sheet.png) · [Relay](docs/campaign-relay-en.png) · [Six-rescue ending](docs/campaign-ending-en.png)

Screenshots are English first and include only English and Simplified Chinese; the game still supports Traditional Chinese. All 68 simulation checks pass. V7 was replayed through all three chapters with six rescues; reload/retry, remapping, touch layouts, controller simulations and three languages pass. See [V7 validation](docs/VALIDATION-v7.md). Playwright is optional; gameplay has no added dependency. Physical phones/controllers and Safari/Firefox remain untested.

The current GitHub authorization lacks workflow scope. The optional CI template is in `docs/ci-template.yml`; remote CI is not enabled.

## Copyright

**© 2026 Hublot Cheung. Original work. Noncommercial learning and sharing only. All rights reserved. 侵权必究。**

Keep attribution, watermarks and license notices. Commercial use, paid distribution and asset relicensing require separate written permission. Original text files carry attribution; screenshots include visible watermarks and PNG metadata. Phaser remains owned by its original authors under MIT. See [LICENSE](LICENSE), [NOTICE](NOTICE) and [third-party notices](THIRD_PARTY_NOTICES.md).
