<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# V7 verification / 验证记录

2026-12-13 · macOS · Google Chrome + Playwright. Browser interaction is performed through real keyboard, pointer and form actions. Checkpoint fixtures are explicitly identified below.

| Check | Result and scope |
|---|---|
| `npm test` | 68/68 pass; combat, AI, 25 chassis pairings, inputs, campaign platforms, rescue/checkpoint and progression |
| `qa-visual-v7.cjs` | EN / zh-CN / zh-TW; new HUD visibility, 48 binding buttons, 3 theme previews, 4 mobile viewport sizes; no horizontal overflow or JS/request errors |
| `qa-browser.cjs` | Key remap/conflict swap/persistence; 3 simulated controller families; axis mapping and disconnect pause; simultaneous pointer movement/jump; layout drag/resize/reassign/save/cancel/reset; 5 screen sizes; all locales |
| `qa-campaign.cjs` | Actual keyboard playthrough: all 3 chapters, 6 rescues, 2 upgrades, saved train ending; relay refresh preserves cleared enemies and rescued survivor; no JS errors |
| `qa-campaign-ui.cjs` | All 3 locales, English manual, keyboard dialog dismissal, 4 focused layouts; actual defeat and retry from a schema-valid seeded checkpoint restores armor and saved state |
| `qa-public.cjs` local HTTP | V7.0.0, 26 local scripts, campaign start/movement, training crouch/ultimate, synthesized music scheduling, 48 input bindings; no JS/request errors |

## Visual review

Reviewed actual screenshots of the desktop interface, English and Simplified Chinese campaign play, five-frame hangar, portrait and landscape touch views, foundry scenery and the completed six-rescue ending. Source sheets retain editable layers and copyright notices.

Two issues found during rebuilding were corrected and retested:

1. Portrait campaign view showed excessive empty sky and undersized characters. Presentation-only zoom now increases at tall aspect ratios and tracks the player without altering collision or encounter logic.
2. Landscape touch controls could intercept the paused overlay's Continue button. Focused touch controls are now hidden while a start/pause overlay is open; layout editing remains available. The existing input regression passes after this correction.

Screenshots are English first and only EN / zh-CN. Traditional Chinese is tested as a working interface language without adding a third screenshot set.

## Production evidence

Aseprite MCP successfully ran `build-frames-v7.lua` and `build-enemies.lua`: five 160×176 chassis cells, twelve poses, three layers; two sentinel cells, eight 192×96 frames, two layers. Runtime pixel exports and editable `.aseprite` files are included.

Blender MCP successfully authored `ruins-v7.blend`, containing 100 objects. Its actual returned faces were imported by `import-world.py`: causeway 210, foundry 205, terminus 85. The browser draws these 500 polygons from a local file. `build-ruins.py` preserves the recipe.

## Delivery

`python3 scripts/package.py` verified attribution in all 127 included files and PNG metadata, then validated the ZIP contents. The extracted archive passed `qa-public.cjs` through a `file://` URL: V7.0.0, 26 scripts, campaign movement, training crouch/ultimate, music scheduling and 48 bindings, with **zero HTTP requests**, zero failed requests and zero JS errors.

GitHub Pages deployment [49058792925](https://github.com/HublotCheung/iron-veil/actions/runs/49058792925) succeeded for implementation commit `cdf5ccb810c3b946005fbe69188d49366a4a7ab8`. A fresh anonymous Chrome context then passed `qa-public.cjs` at **https://hublotcheung.github.io/iron-veil/?lang=en**: HTTP 200, V7.0.0, all 26 scripts HTTP 200, campaign movement, training crouch/ultimate, audio scheduling and 48 bindings. Zero JS errors and zero failed requests.

All 109 local Markdown links were also checked and resolve. Subsequent release-documentation changes do not alter the verified runtime.

## Limits

Physical phones and physical gamepads were not tested. Mobile results use viewport and Pointer Events emulation; controller results use simulated Gamepad API objects. Safari and Firefox were not tested. The complete browser playthrough uses Boreal + siege core on easy; it does not claim every loadout can complete every difficulty. Baseline combat matchups are covered separately by simulation tests.

The gameplay simulation, level data, input contracts and save schema are unchanged from V6. This release verifies the rebuilt presentation against the existing gameplay rather than adding new rules.
