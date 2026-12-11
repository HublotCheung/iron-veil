<!-- IRON VEIL · © 2026 Hublot Cheung · Noncommercial learning · All rights reserved · 侵权必究 -->
# IRON VEIL — Wasteland Chronicles

**Civilization fell. Steel endures.** Five relics of war. Three broken frontiers.

[简体中文](README.md) · [English design](docs/DESIGN.en.md) · [中文设计](docs/DESIGN.md) · [Validation](docs/VALIDATION.md)

An original pixel mech arena by Hublot Cheung. **V5: A Signal in the Ash** adds three-hit chains, perfect guard, impact stagger, core loadouts and a three-chapter story operation, with renewed combat feedback, wasteland art and field-terminal UI. Remappable keyboard/gamepad input, touch layouts and full **English, Simplified Chinese and Traditional Chinese** remain available.

[Architecture](docs/ARCHITECTURE.md) · [Design research / 中文](docs/REDESIGN-v5.md) · [V5 release notes](docs/RELEASE-v5.md)

![English gameplay and all five chassis](docs/gameplay-en.png)

## Play instantly

**[▶ Play now — no download](https://hublotcheung.github.io/iron-veil/?lang=en)**

[简体中文](https://hublotcheung.github.io/iron-veil/?lang=zh-CN) · [繁體中文](https://hublotcheung.github.io/iron-veil/?lang=zh-TW) · [Deployment record](docs/DEPLOYMENT.md)

Hosted publicly on GitHub Pages. No company network, download or installation is required.

Choose a language and battlefield above the arena. Share a language-specific URL with `?lang=en`, `?lang=zh-CN` or `?lang=zh-TW`. Language changes reload the page. Map, chassis, opponent, mode or difficulty changes reset the round.

For offline play, download the [v5.0.0 release](https://github.com/HublotCheung/iron-veil/releases/tag/v5.0.0), extract everything and open `index.html`. No account, installation or connection is required.

```bash
git clone https://github.com/HublotCheung/iron-veil.git
cd iron-veil
npm start
```

Visit <http://127.0.0.1:8765>. The development server and tests need Node.js 20+; direct HTML play does not. No `npm install` is needed.

## Combat

**Choose a frame and core, then select Begin operation.** Cross three defensive lines, choose recovery upgrades between battles and decide between the evacuation train and the lost city archive. Chapter boundaries save in this browser; losing lets you retry the current chapter with its starting health.

- Tap or hold melee for a three-hit chain. The finisher has more damage and impact, but longer recovery.
- Guard within 120 ms of a hit to deflect, recover EN and briefly empower your next melee hit.
- Filling impact exposes a fighter for 0.8 seconds with 25% extra damage taken. Recovery protection prevents immediate stagger chains.
- Standard, Skirmish and Siege cores trade health, mobility, energy recovery and impact.

Fight the CPU on three difficulty levels. Destroy your opponent within 90 seconds. At timeout, the higher remaining health **percentage** wins; equal values draw. Mechs automatically face their opponent.

Firing costs 12 EN; boosting costs 22 EN. The middle of a boost briefly evades ordinary melee and projectiles, not ultimate fields. Frontal guarding reduces damage by 80%, drains energy and breaks at zero. Ultimate charge starts at 20% and builds with time and combat. Press I at 100%.

Training has no timer, selectable idle/guard/sparring targets, health restoration at zero and rapid player ultimate recharge.

| Chassis | Independent silhouette | HP | Strike / shot | Ultimate |
|---|---|---:|---:|---|
| Kestrel | Reverse knees, olive armor, exposed pistons, torn red sash | 100 | 13 / 7 | Four forward cuts, 10 damage each |
| Hound | Low tracks, long cannon, honeycomb missile rack | 140 | 20 / 11 | Five delayed bombardments, 15 damage each |
| Wraith | Floating core, crescent arms, conductive tendrils | 95 | 12 / 9 | Gravity well with 5-damage pulses |
| Seraph | Avian skeleton, six hinged feathers, extended lance | 105 | 11 / 12 | Orbital beam, 0.9-second warning, 42 damage |
| Boreal | Squat armor, asymmetric blast-door shield, cryo reactor | 130 | 17 / 8 | Radius-230 frost pulse, 28 damage, freeze and slow |

Values are for the standard core and first strike, before guard/exposure modifiers. Position and timing determine whether attacks connect. The timer measures active simulation time, excluding brief hitstop. This is a learning demo with provisional balance.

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

Audio is initially off. Settings persist locally and include volume, particle density and camera shake. Reduced-motion preferences are respected.

## World and implementation

- **Dune Wreckage:** cool teal sky and weathered gold; relay antenna, collapsed motorway and buried transport hull.
- **Rust Graveyard:** oxidized red and scorched brown; furnace grilles, cranes and chimneys.
- **Ash Expanse:** bone white and gray green; evacuation gate, hollow towers and an abandoned train.

Maps are visual themes with identical gameplay geometry. Original 960 × 420 procedural pixel art uses separate chassis functions, clipped armor wear, pistons, vents, rivets and independent silhouettes. Portraits share the in-game renderer. Effects include sword trails, strike-zone rings, gravity orbits, an orbital beam and expanding ice. No external image/audio assets or Dead Cells assets are included.

`src/model.js` runs deterministic 60 Hz combat; `src/combat.js` owns action profiles and loadouts; `src/operation.js` owns chapter, reward and ending transitions. Rendering, input, translations and Web Audio stay separate. Aseprite MCP authored the six-frame impact source in `assets/fx/`; `src/impact-frames.js` supplies cached pixel data without image downloads. Phaser 3.90.0 is bundled locally under MIT. Backgrounds are cached; particles cap at 850 or 180; HUD updates at 20 Hz. Classic script tags preserve offline `file://` support. See [architecture](docs/ARCHITECTURE.md).

## Screenshots and checks

[English](docs/gameplay-en.png) · [Simplified Chinese](docs/gameplay-zh-CN.png) · [Controls](docs/controls-en.png) · [Portrait](docs/mobile-preview.png) · [Landscape](docs/mobile-landscape-en.png) · [Dunes](docs/map-dunes.png) · [Rust](docs/map-rust.png) · [Ash](docs/map-ash.png) · [Ultimate](docs/ultimate-preview.png)

[Operation](docs/operation-en.png) · [Recovery](docs/recovery-1-en.png) · [Ending](docs/ending-en.png)

Screenshots are English first and include only English and Simplified Chinese; the game still supports Traditional Chinese. `npm test` runs 51 checks, including 25 matchups, combo timing, parry, stagger, trade fairness, loadouts and operation saves. Browser checks cover the existing controls and offline entrypoint; `scripts/qa-v5.cjs` wins all three operation chapters using keyboard input and verifies recovery, reload-resume and an ending. See [validation](docs/VALIDATION.md). Playwright is optional; runtime gameplay has no added dependency.

The current GitHub authorization lacks workflow scope. The optional CI template is in `docs/ci-template.yml`; remote CI is not enabled.

## Copyright

**© 2026 Hublot Cheung. Original work. Noncommercial learning and sharing only. All rights reserved. 侵权必究。**

Keep attribution, watermarks and license notices. Commercial use, paid distribution and asset relicensing require separate written permission. Original text files carry attribution; screenshots include visible watermarks and PNG metadata. Phaser remains owned by its original authors under MIT. See [LICENSE](LICENSE), [NOTICE](NOTICE) and [third-party notices](THIRD_PARTY_NOTICES.md).
