<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# V6.0.0 · THE LONG WAY HOME / 归途

**[Play / English](https://hublotcheung.github.io/iron-veil/?lang=en)** · **[立即游玩 / 简体中文](https://hublotcheung.github.io/iron-veil/?lang=zh-CN)** · [繁體中文](https://hublotcheung.github.io/iron-veil/?lang=zh-TW)

V6 将默认体验重建为横向动作战役。玩家在三张长关卡中选择高台或地面路线，清除封锁、救援六名幸存者、连接中继站，再面对两阶段首领。竞技、训练和 V5 远征仍可从模式菜单进入。

- **动作与玩法：** 多实体战斗、单向平台、90 ms 离台宽限、130 ms 跳跃缓冲、受击保护、射击预警、首领地面预警与半血强化；复用原有连招、格挡、失衡和五机体协议。
- **剧情与进度：** 通讯随行进触发，救援计入结局；中继站恢复并保存敌军／救援状态，失败从检查点重试；两次整备升级和列车／档案双结局。
- **美术与音频：** Aseprite MCP 八帧巡逻机／炮台素材，Blender MCP 原创中继门及 200 面投影；三层视差场景、命中特效、探索／战斗／首领合成配乐。
- **UI 与架构：** 任务进度、救援数、检查点、通讯日志；关卡内容、战役模拟、存档会话、场景渲染与 DOM UI 分离。
- **交付：** EN／简体／繁体、自定义键盘／触屏／手柄、英文优先截图、公网 GitHub Pages、可直接打开 HTML 的离线包。

V6 rebuilds the main loop as a scrolling campaign with three explorable sectors, six optional rescues, relay checkpoints and multi-enemy combat. Original Aseprite sprites and a Blender-authored relay are included with editable sources. The campaign adds jump forgiveness, telegraphed wardens, rescue-aware endings, adaptive synthesized music and separate simulation/session/view/UI modules.

## Play notes

Choose a frame, core and difficulty before starting. Hold Guard near a rescue beacon for 0.85 s. Clear enemies before a relay and reach it to repair/save. Defeat all hostiles and reach the exit; there is no campaign countdown. Checkpoint restoration discards actions performed after that save. Configuration locks for a run; complete it to begin a new one.

## Verification and limits

68 logic tests; full keyboard campaign route and browser/device-emulation coverage are documented in [VALIDATION-v6.md](VALIDATION-v6.md). Physical phones/controllers and Safari/Firefox remain untested. Automated completion is not a claim of commercial-game production quality or exhaustive balance.

[Design](REBUILD-v6.md) · [Architecture](ARCHITECTURE.md) · [Editable assets](../assets/README.md) · [Offline release](https://github.com/HublotCheung/iron-veil/releases/tag/v6.0.0)

© 2026 Hublot Cheung. Noncommercial learning and exchange only. All rights reserved. 侵权必究。
