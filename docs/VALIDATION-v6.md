<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# V6 Validation / 归途验证记录

2026-12-11 · macOS · desktop Chrome driven by Playwright. Tests distinguish pure simulation, real browser keyboard events, seeded save fixtures and device emulation.

## Logic

`npm test`: **68 tests** (the previous 51 plus 17 campaign cases). New coverage includes scrolling bounds/no timer, shared knockback beyond arena bounds, one-way landing, coyote time, jump buffering, guard/jump interaction, one hit per target per swing, overlapping damage grace, offscreen attack suppression, sentry warnings, warden phases and warning delay, height-correct sustained rescue, checkpoint clearance/repair/restore, exit requirements, malformed saves, both endings and platform reachability.

The pure-simulation pilot completed all three sectors with Boreal / Siege / Easy, rescued all six survivors and activated every relay. This checks a reproducible route, not every chassis/core/difficulty combination.

## Browser

- `scripts/qa-browser.cjs`: passed keyboard remapping/conflict exchange/persistence, three simulated controller families, axis mapping/disconnection pause, simultaneous touch movement/jump, touch editing/save/cancel/reset, five viewport sizes, three locales, English text, arena maps/ultimate and offline training. No uncaught JavaScript errors.
- `scripts/qa-campaign.cjs`: **passed** all three chapters with Boreal / Siege / Easy, all six rescues, all three relays, both upgrades, chapter-one checkpoint browser refresh and persisted train ending. Final HP by chapter: 137.5 / 141.3 / 144.6 (150 max). No uncaught JavaScript errors.
- `scripts/qa-campaign-ui.cjs`: **passed** three campaign locales, English manual text coverage, keyboard pause/dialog dismissal, focused layouts at 390×844 / 844×390 / 320×568 / 768×1024, and actual defeat/retry from a seeded valid relay save. Retry restored full armor, defeated approach enemies and the saved survivor. No uncaught JavaScript errors.

Browser campaign automation only reads `IRON_VEIL.snapshot()` and drives normal buttons/keyboard. It does not inject health, damage, position or victories. The separate failure test seeds localStorage to isolate relay recovery, then takes actual enemy damage and clicks the normal retry button.

Reproduce with a separate Playwright installation available through `NODE_PATH`, Chrome via `CHROME_PATH` if needed, and `npm start`. `QA_URL` can override `http://127.0.0.1:8765/`. Scripts refresh the actual EN/CN screenshots under `docs/`.

## Actual production tools

- **Aseprite MCP:** successfully executed the authored Lua pipeline; saved the editable eight-frame scout/sentry source and runtime pixel export. Sprite sheet visually inspected.
- **Blender MCP:** successfully created 40 original relay components, saved the editable `.blend` and returned 200 projected faces; imported the returned geometry into the browser renderer.
- **Skills applied:** core-loop-extractor, emotional-canvas, fairness-frustration-audit, gamedev-vfx-impact, game-art, game-audio, web-game-foundations, phaser-2d-game, game-playtest and frontend-design. Design decisions and limitations are traceable in [REBUILD-v6.md](REBUILD-v6.md).
- Unity was not used. The browser runtime remains Phaser/Canvas2D; Blender is an offline asset authoring tool.

## Delivery checks

`scripts/package.py` **passed** attribution verification across 102 packaged files and ZIP integrity. It stamps PNG copyright metadata. The extracted archive **passed** `scripts/qa-public.cjs`: V6.0.0, all 23 local scripts, default campaign start/movement, training/crouch/ultimate, 48 binding slots, sound-enabled oscillator scheduling, zero HTTP requests, zero failed loads and zero JavaScript errors. Oscillator scheduling confirms the browser synthesis path runs; it is not an auditory quality evaluation.

Public entry: **https://hublotcheung.github.io/iron-veil/**. The same anonymous smoke check is run after GitHub Pages deployment; its publication result accompanies the GitHub release.

Visual inspection: actual desktop campaign, Blender relay, Aseprite enemy sheet, six-rescue ending and portrait screenshot reviewed. Full-page capture initially triggered the game's orientation-change pause; campaign overview screenshots now use a fixed tall viewport. This was a capture artifact, not a player pause-key defect.

## Limits

实体手机、实体 Xbox／Nintendo／PlayStation 手柄、Safari 和 Firefox 尚未实测。模拟触控与手柄不能代替硬件兼容性认证。浏览器通关使用一套 Easy 配装，不能证明全部难度、机体和核心已完整平衡。配乐为原创合成节拍，没有真人试听评估。三名首领目前共用两阶段攻击机制；美术轮廓和关卡布置不同。

The archive ending is covered by the session model; the full browser route chooses the train. No cloud save or network multiplayer. Radio logs are transient, while checkpoint/progression state persists in the current browser. Optional test CI is not enabled; GitHub Pages deployment is a separate workflow.
