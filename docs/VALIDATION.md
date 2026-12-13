<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# Validation / 验证记录

**当前版本 V7「风蚀钢铁」：[完整验证记录](VALIDATION-v7.md)。** 包含呈现重建后的逻辑回归、三章六救援通关、检查点恢复、三语言、输入与移动布局验证。此前的 [V6 验证](VALIDATION-v6.md) 与以下 V5 历史记录保留原始范围；脚本已随当前版本更新。

## V5 historical record / 历史记录

2026-12-11 · macOS · headless desktop Chrome driven by Playwright. Mobile uses viewport/Pointer Events emulation; controllers use simulated Gamepad API objects.

## Logic / 逻辑

`npm test`: **51 checks** (26 original combat + 9 input + 16 V5), including all 25 chassis matchups, five ultimates, blocking, projectile sweep, crouch hitbox/low shots, jump/landing, movement, energy, timeout and training. Input checks cover defaults, conflict swaps, deadzones, controller labels, invalid storage, touch placement and orientation layouts. V5 checks cover loadout tradeoffs, combo phases, buffering, guard timing, impact/stagger, evasion, simultaneous melee contacts, deterministic replay, operation progression, rewards, both endings and invalid saves.

## Browser / 浏览器

Reproducible harness: `scripts/qa-browser.cjs`. Install Playwright separately; expose it through `NODE_PATH`. Set `CHROME_PATH` if Chrome is elsewhere. Start `npm start`, then run `node scripts/qa-browser.cjs`. Optional `QA_URL` overrides the local URL. It refreshes screenshots under `docs/`.

| Check / 检查 | Coverage / 覆盖 |
|---|---|
| Keyboard / 键盘 | Arrow crouch/jump, remap, conflict swap, hints, reload persistence, reset |
| Gamepad / 手柄 | Simulated Xbox/Nintendo/PlayStation: detection, family labels, crouch, guard, pause/resume |
| Gamepad capture / 绑定 | Axis capture and saved mapping; neutral gating; disconnection pauses |
| Touch / 触控 | CDP simultaneous joystick movement + jump, release stops movement |
| Editor / 编辑器 | Drag, size slider, action reassignment, save/cancel/reset |
| Responsive / 自适应 | 320×568, 390×844, 768×1024, 844×390, 1024×768; no horizontal overflow |
| Rotation / 旋转 | Separate orientation layouts, automatic pause |
| Language / 语言 | EN, zh-CN, zh-TW; no Chinese text leakage into EN except language selector/noscript |
| Art / 美术 | Three maps, ultimate frame, desktop/portrait/landscape screenshots inspected |
| Offline / 离线 | `file://` loads and starts training with locally bundled scripts |
| Runtime / 运行 | No uncaught JavaScript errors |

Keyboard and gamepad logic tests run independently of the browser. The browser harness uses read-only `IRON_VEIL.snapshot()` diagnostics, ordinary UI interactions and synthetic device input; no combat-state injection.

## V5 expedition / 远征

`scripts/qa-v5.cjs` uses visible buttons and keyboard input to win all three chapters with Boreal + Siege on Easy. It verifies locked loadouts, both recovery screens, chapter-boundary reload/resume, the evacuation ending and the journal in all three languages. It also checks active training targets, pause, module HP differences and 390×844 / 844×390 / 768×1024 / 320×640 layouts. This is an automated QA pilot route, not exhaustive balance testing of every chassis/core/difficulty. The archive ending is covered by the pure model test; it has not been played through in this browser route.

`scripts/qa-public.cjs` checks V5 runtime identity, all 15 bundled scripts, starting training, crouch, ultimate activation and 48 remapping slots. Run against the public URL after deployment or an extracted `file://` archive; the archive check also rejects any HTTP requests.

截图由实际浏览器运行生成，包含远征简报、战斗、两次整备、结局与移动端视图。逻辑验证与模拟设备检查不能代替真机手感评价。

## Delivery / 交付

English screenshots precede Simplified Chinese screenshots. Traditional Chinese remains available in the game; no Traditional Chinese screenshot is shipped in the V5 tree/archive. Visible canvas/portrait attribution and PNG copyright metadata are included. `scripts/package.py` verifies attribution in every project file and ZIP integrity.

Public entry: **https://hublotcheung.github.io/iron-veil/**. Pages deployment and anonymous public-browser checks are performed after publishing.

## Limits / 实测范围

实体 iOS／Android、Xbox／Nintendo／PlayStation 手柄、Safari 和 Firefox 尚未实测。手柄必须先由操作系统配对并被浏览器识别；非标准映射可手动重新绑定。模拟验证不代表所有硬件兼容性认证。

Physical phones/controllers and Safari/Firefox remain untested. Performance varies with device and viewport; low-particle mode is available. Layouts and preferences are local to each browser. GitHub's optional test CI remains disabled because the current authorization lacks workflow scope; the Pages deployment workflow is separate.
