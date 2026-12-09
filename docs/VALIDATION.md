<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# V4 Validation / 验证记录

2026-12-09 · macOS · headless desktop Chrome driven by Playwright. Mobile uses viewport/Pointer Events emulation; controllers use simulated Gamepad API objects.

## Logic / 逻辑

`npm test`: **35 checks** (26 combat + 9 input), including all 25 chassis matchups, five ultimates, blocking, projectile sweep, crouch hitbox/low shots, jump/landing, movement, energy, timeout and training. Input checks cover defaults, conflict swaps, deadzones, controller labels, invalid storage, touch placement and orientation layouts.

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

## Delivery / 交付

English screenshots precede Simplified Chinese screenshots. Traditional Chinese remains available in the game; no Traditional Chinese screenshot is shipped in the V4 tree/archive. Visible canvas/portrait attribution and PNG copyright metadata are included. `scripts/package.py` verifies attribution in every project file and ZIP integrity.

Public entry: **https://hublotcheung.github.io/iron-veil/**. Pages deployment and anonymous public-browser checks are performed after publishing.

## Limits / 实测范围

实体 iOS／Android、Xbox／Nintendo／PlayStation 手柄、Safari 和 Firefox 尚未实测。手柄必须先由操作系统配对并被浏览器识别；非标准映射可手动重新绑定。模拟验证不代表所有硬件兼容性认证。

Physical phones/controllers and Safari/Firefox remain untested. Performance varies with device and viewport; low-particle mode is available. Layouts and preferences are local to each browser. GitHub's optional test CI remains disabled because the current authorization lacks workflow scope; the Pages deployment workflow is separate.
