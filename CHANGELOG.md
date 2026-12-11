<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# 更新记录

## 6.0.0 — 2026-12-11

- 重建主体验为「归途」横向探索战役：三张不同路线、六次可选救援、中途恢复与检查点、出口条件、两次升级及双结局。
- 新增多敌人模拟、追击兵／预警炮台／重装守卫、两阶段首领、受击保护、离台宽限与跳跃缓冲。
- 实际使用 Aseprite MCP 制作八帧敌军图集、Blender MCP 制作中继门并导出 2D 投影；保留可编辑源文件和制作脚本。
- 新增视差场景、任务与救援 HUD、通讯日志、探索／交战／首领配乐；三语言与原有自定义输入保留。
- 拆分关卡内容、战役模拟、会话存档、渲染及 UI；新增 17 项逻辑检查。验证和已知限制见 [V6 验证记录](docs/VALIDATION-v6.md)。

English: Three scrolling campaign sectors, six rescues, relay checkpoints, multi-enemy combat, two-phase wardens, original Aseprite/Blender production assets, adaptive music and modular campaign architecture. See [V6 release notes](docs/RELEASE-v6.md).

## 5.0.0 — 2026-12-11

- 三段连招、输入缓冲、精准格挡、冲击失衡与冲刺闪避；五机体动作和弹速差异化，同时命中的近战公平结算。
- 三种核心配置、三章剧情远征、战间整备、章节存档与双结局；训练靶机支持静止／防御／进攻。
- 重做动作反馈、废土地标、战地终端 UI 和金属合成音效；新增可编辑 Aseprite 六帧火花素材与导出管线。
- 拆分战斗配置与远征状态机，补齐宏观架构和微观设计文档、官方同类作品参考。
- 保留三语言与全部自定义操作；更新英文优先的英文／简中截图及离线包。
- 51 项逻辑检查及浏览器回归；键盘输入完成三章远征、整备与刷新续玩验证。

English: Three-hit chains, perfect guard, impact stagger, three loadout cores and a three-chapter operation with recovery, saves and two endings. Renewed art, audio, UI, Aseprite asset pipeline, modular architecture and bilingual documentation. See [V5 release notes](docs/RELEASE-v5.md).

## 4.0.0 — 2026-12-09

- PC：WASD／方向键移动、跳跃和下蹲；J/K/L/U/I/O 战斗与暂停；所有动作可重新绑定。
- 新增下蹲核心碰撞和低位射击；保留五机甲、三地图、三语言。
- 手机模拟摇杆、多指动作按钮；拖动／滑块调整位置和大小，动作重分配，横竖屏独立保存。
- Xbox、Nintendo、PlayStation 标准手柄映射、按钮／轴自定义、死区、设备选择与断连暂停。
- 自适应战斗视口、等比机体与场景、旋转暂停、安全区、退出战斗视图。
- 更新中英说明、设计与验证记录；截图仅英文与简中，英文优先。

English: Remappable keyboard/gamepad controls, crouch and low shots, multitouch joystick, per-orientation layout editor and adaptive battle view. Refresh bilingual docs and EN-first EN/CN screenshots.

## 3.0.0 发布入口修正 — 2026-12-09

- 在线版迁移至 GitHub Pages 公网地址 `https://hublotcheung.github.io/iron-veil/`。
- 撤下此前站点，同步修正中英文 README、发布说明、仓库网站入口和离线包内文档。
- 配置 `main` 根目录自动发布与 `.nojekyll`。

English: Move instant play to public GitHub Pages, remove the previous site, and update repository/release/archive links.

## 3.0.0 — 2026-12-09

- 重绘五套独立机体：反关节剑士、履带炮台、悬浮异形、鸟型长枪机、重盾堡垒。
- 全新沙海残骸、铁锈墓场、灰烬荒原三种废土地图。
- 每块装甲加入像素磨损、分面阴影、细节与独立轮廓。
- 完整简体中文、繁體中文、English，覆盖动态战斗、手册、设置与无障碍标签。
- 手机可直接切换语言和地图，浏览器保存偏好。
- 在线即玩入口、完整中英文 README 与设计文档、多语言实机截图。
- 23 项战斗回归测试；三语言、三地图、五种技能、多指触屏、离线检查。

English: Five independent chassis silhouettes, three wasteland maps, full English/Simplified/Traditional Chinese localization, public instant play, bilingual documentation and actual gameplay screenshots.

## 2.0.0 — 2026-12-09

- 画布升级至 960 × 420，重绘原创机甲模型与深潮铸造厂。
- 苍隼、赤獒重设计；新增夜魇、炽天使、霜脊，各有独立终结技与特效。
- 加入 Q 终结协议、独立充能、落点预警、引力牵引与冰霜减速。
- 全新机库、当前机甲详情、独立对手选择、训练场和系统设置。
- 高低粒子密度、合成音量、震动偏好、快速输入缓冲与多指触屏支持。
- 90 秒对战，超时按剩余生命百分比判定胜负。
- 完善项目水印、非商业许可、第三方声明、贡献说明、反馈模板和可启用的 CI 模板。
- 23 项战斗测试及桌面、窄屏、离线验证。

## 1.0.0 — 2026-12-09

- 初版双机甲 Demo、60 秒对战、三档 AI 与基础动作。
- 480 × 240 暖色余晖铸造厂，纯前端离线运行。
