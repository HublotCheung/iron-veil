<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# V5.0.0 — A Signal in the Ash / 灰烬中的信号

2026-12-11 · **[Play in English](https://hublotcheung.github.io/iron-veil/?lang=en)** · **[简体中文](https://hublotcheung.github.io/iron-veil/?lang=zh-CN)** · **[繁體中文](https://hublotcheung.github.io/iron-veil/?lang=zh-TW)**

## English

- **Combat:** five chassis-specific attack rhythms, three-hit chains, a 140 ms input buffer, 120 ms perfect guard, impact buildup and 0.8 s stagger with 25% extra incoming damage. Boost timing can evade ordinary attacks; simultaneous melee contacts resolve fairly.
- **Gameplay and story:** three connected chapters, radio briefings, persistent chapter progress, two recovery decisions and two endings. Three core loadouts trade durability, mobility, energy and impact. Training targets can idle, guard or attack.
- **Art and sound:** staged weapon poses, clearer windups, boost trails, directional debris, distinct projectiles, damaged armor smoke and renewed wasteland landmarks. Six editable Aseprite impact frames ship with author/export scripts. Layered synthesized metal impacts remain fully offline.
- **UI and architecture:** a field-terminal interface, mission route, impact HUD, combat statistics and recovery journal. Separate combat configuration, battle simulation, operation state and localization modules keep mechanics independently testable.
- **Preserved:** five mechs, three maps, three languages, keyboard/gamepad remapping, multitouch joystick, per-orientation touch layouts and direct offline HTML play.

Design references: the impact/loadout decisions of *ARMORED CORE VI*, readable combat of *Dead Cells*, and 2D mech handling/campaign framing of *HARDCORE MECHA*. See [design research](https://github.com/HublotCheung/iron-veil/blob/main/docs/REDESIGN-v5.md) for official sources and scope; all game art, story and implementation are original.

Validation: **51 logic checks**, browser regression for controls/languages/layouts, and all three chapters won through browser keyboard input on Easy with Boreal/Siege. Recovery and refresh-resume were exercised. This is one tested route, not a claim that all loadouts and difficulties have been balanced through play. Physical phones/controllers and Safari/Firefox remain untested.

## 简体中文

- **动作与战斗：**五机体独立动作节奏、三段连招、140 ms 输入缓冲、120 ms 精准格挡、冲击积累及 0.8 秒失衡；失衡时受到伤害提高 25%。冲刺窗口可闪避普通攻击，同时命中的近战公平结算。
- **玩法与剧情：**三章节远征、无线电简报、章节存档、两次战间整备与两个结局。三种核心提供耐久、机动、能量和冲击的取舍；训练场新增静止、防御、进攻靶机。
- **美术与音效：**分阶段武器动作、起手提示、推进残影、方向碎屑、差异化弹体、受损烟雾及废土地标。新增 Aseprite 六帧接触火花，附可编辑源文件及生成／导出脚本；分层金属合成音效支持离线。
- **UI 与架构：**战地终端界面、章节路线、冲击 HUD、战斗统计与整备日志；战斗配置、模拟、远征状态机及翻译独立分层。
- **继续支持：**五机甲、三地图、三语言、自定义键盘／手柄、多指触控、横竖屏独立布局和直接离线游玩。

以《装甲核心 VI》《死亡细胞》《硬核机甲》的可核查机制为参考，具体依据和本作边界见设计研究。验证包括 **51 项逻辑检查**、操作与多语言浏览器回归，以及简单难度下使用霜脊／攻城核心通过键盘输入打通三章；已验证整备和刷新续玩。实体手机、实体手柄、Safari、Firefox 尚未实测。

## Offline / 离线

Download `mech-duel-demo.zip`, extract it, then open `iron-veil/index.html`. No install or internet connection is required. 下载附件并解压，打开 `iron-veil/index.html` 即可。

© 2026 **Hublot Cheung**. Noncommercial learning and exchange only. 仅供非商业交流学习；保留署名及水印，侵权必究。Third-party Phaser retains its MIT license.
