<!-- IRON VEIL · © 2026 Hublot Cheung · Noncommercial learning · All rights reserved · 侵权必究 -->
# IRON VEIL — Wasteland Chronicles

**Civilization fell. Steel endures.** Five relics of war. Three broken frontiers.

[简体中文](README.md) · [English design](docs/DESIGN.en.md) · [中文设计](docs/DESIGN.md) · [Validation](docs/VALIDATION.md)

An original pixel mech arena by Hublot Cheung. V3 introduces five independently drawn chassis, three wasteland environments and full **English, Simplified Chinese and Traditional Chinese** interfaces. Play with a keyboard or multitouch controls.

![English gameplay and all five chassis](docs/gameplay-en.png)

## Play instantly

**[▶ Play now — no download](https://hublotcheung.github.io/iron-veil/?lang=en)**

[简体中文](https://hublotcheung.github.io/iron-veil/?lang=zh-CN) · [繁體中文](https://hublotcheung.github.io/iron-veil/?lang=zh-TW) · [Deployment record](docs/DEPLOYMENT.md)

Hosted publicly on GitHub Pages. No company network, download or installation is required.

Choose a language and battlefield above the arena. Share a language-specific URL with `?lang=en`, `?lang=zh-CN` or `?lang=zh-TW`. Language changes reload the page. Map, chassis, opponent, mode or difficulty changes reset the round.

For offline play, download the [v3.0.0 release](https://github.com/HublotCheung/iron-veil/releases/tag/v3.0.0), extract everything and open `index.html`. No account, installation or connection is required.

```bash
git clone https://github.com/HublotCheung/iron-veil.git
cd iron-veil
npm start
```

Visit <http://127.0.0.1:8765>. The development server and tests need Node.js 20+; direct HTML play does not. No `npm install` is needed.

## Combat

Fight the CPU on three difficulty levels. Destroy your opponent within 90 seconds. At timeout, the higher remaining health **percentage** wins; equal values draw. Mechs automatically face their opponent.

Firing costs 12 EN; dashing costs 22 EN and grants no invincibility. Frontal guarding reduces damage by 80%, drains energy and breaks at zero. Ultimate charge starts at 20% and builds with time and combat. Press Q at 100%.

Training has no timer, a stationary target, health restoration at zero and rapid player ultimate recharge.

| Chassis | Independent silhouette | HP | Strike / shot | Ultimate |
|---|---|---:|---:|---|
| Kestrel | Reverse knees, olive armor, exposed pistons, torn red sash | 100 | 13 / 7 | Four forward cuts, 10 damage each |
| Hound | Low tracks, long cannon, honeycomb missile rack | 140 | 20 / 11 | Five delayed bombardments, 15 damage each |
| Wraith | Floating core, crescent arms, conductive tendrils | 95 | 12 / 9 | Gravity well with 5-damage pulses |
| Seraph | Avian skeleton, six hinged feathers, extended lance | 105 | 11 / 12 | Orbital beam, 0.9-second warning, 42 damage |
| Boreal | Squat armor, asymmetric blast-door shield, cryo reactor | 130 | 17 / 8 | Radius-230 frost pulse, 28 damage, freeze and slow |

Damage values are before guarding. Position and timing determine whether attacks connect. This is a learning demo with provisional balance.

| Action | Input |
|---|---|
| Move / jump | A, D / W; arrows and Space also work |
| Strike / fire / guard | J / K / hold L |
| Dash / ultimate | Shift / Q |
| Start, resume, retry | Enter |
| Pause / restart | P or Esc / R |

Touch buttons support simultaneous inputs. Switching windows or opening a dialog pauses combat. Audio is initially off. Settings persist locally and include volume, particle density and camera shake. Reduced-motion preferences are respected.

## World and implementation

- **Dune Wreckage:** sand, olive and sun-bleached metal; collapsed motorway and buried transport hull.
- **Rust Graveyard:** oxidized red and scorched brown; cranes, chimneys and ruined containers.
- **Ash Expanse:** bone white and gray green; hollow towers, dead trees and an abandoned train.

Maps are visual themes with identical gameplay geometry. Original 960 × 420 procedural pixel art uses separate chassis functions, clipped armor wear, pistons, vents, rivets and independent silhouettes. Portraits share the in-game renderer. Effects include sword trails, strike-zone rings, gravity orbits, an orbital beam and expanding ice. No external image/audio assets or Dead Cells assets are included.

`src/model.js` runs deterministic combat at 60 Hz. `src/chassis.js` draws chassis and maps; `src/art.js` composes effects; `src/i18n.js` owns the three language dictionaries; `src/main.js` connects input, UI and Phaser. Phaser 3.90.0 is bundled locally under MIT. Backgrounds are cached; particles cap at 850 or 180; HUD updates at 20 Hz. Classic script tags preserve offline `file://` support.

## Screenshots and checks

[Simplified Chinese](docs/gameplay-zh-CN.png) · [Traditional Chinese](docs/gameplay-zh-TW.png) · [Dunes](docs/map-dunes.png) · [Rust](docs/map-rust.png) · [Ash](docs/map-ash.png) · [Ultimate](docs/ultimate-preview.png) · [Mobile](docs/mobile-preview.png)

Run `npm test` for 23 combat checks, including all 25 chassis matchups. Browser checks cover locales, English text leakage, maps, five ultimates, multitouch, portrait/landscape layouts, saved preferences and offline play. See [validation](docs/VALIDATION.md). Physical mobile devices and every browser have not been tested.

The current GitHub authorization lacks workflow scope. The optional CI template is in `docs/ci-template.yml`; remote CI is not enabled.

## Copyright

**© 2026 Hublot Cheung. Original work. Noncommercial learning and sharing only. All rights reserved. 侵权必究。**

Keep attribution, watermarks and license notices. Commercial use, paid distribution and asset relicensing require separate written permission. Original text files carry attribution; screenshots include visible watermarks and PNG metadata. Phaser remains owned by its original authors under MIT. See [LICENSE](LICENSE), [NOTICE](NOTICE) and [third-party notices](THIRD_PARTY_NOTICES.md).
