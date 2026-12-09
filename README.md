<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# IRON VEIL / 铁幕决斗

**五种钢铁意志，一座沉默的铸造厂。**

原创像素机甲竞技场，由 Hublot Cheung 发布。纯前端、无需构建、无需联网。五台不同风格的机甲，五种独立终结技，支持键盘和触屏。

![铁幕决斗：五台原创机甲与深潮铸造厂](docs/arena-preview.png)

## 立即游玩

下载 [v2.0.0 离线包](https://github.com/HublotCheung/iron-veil/releases/tag/v2.0.0)，解压后直接双击 `index.html`。

也可克隆仓库并启动本地预览：

```bash
git clone https://github.com/HublotCheung/iron-veil.git
cd iron-veil
npm start
```

打开 <http://127.0.0.1:8765>。`npm start` 和测试需要 Node.js 20+；直接打开 HTML 无需 Node.js。项目不需要 `npm install`。

## 玩法设计

- 单人对战电脑，三档 AI：新兵、标准、精英。双方可从机库独立选择机甲。
- 每局 90 秒。击毁对手即获胜；超时比较**剩余生命百分比**，避免重甲天然占优；相同则平局。
- 自动朝向对手。斩击有起手和冷却，射击消耗 12 EN，冲刺消耗 22 EN，无无敌帧。
- 正面护盾减伤 80%，持续消耗能量；耗尽时破盾并短暂硬直。停止防御后恢复 EN。
- 终结技使用独立能量：开局 20%，每秒增加 2.8，普通攻击造成伤害和承受伤害也会充能。达到 100% 按 Q 释放。
- 训练场：静止靶机、无时间限制，生命耗尽自动恢复；玩家终结技开局可用，之后约 3.4 秒充满，适合体验特效。
- 战斗过程中更换机甲、对手、难度或模式会重置当前回合。战绩只在本次页面会话中保留。

| 机甲 | 生命 | 机动（像素/秒） | 斩击 / 射击 | 终结协议 |
|---|---:|---:|---:|---|
| 苍隼 KESTREL | 100 | 195 | 13 / 7 | **瞬影·四连斩**：向当前朝向连续突进，最多四次 10 点伤害 |
| 赤獒 HOUND | 140 | 125 | 20 / 11 | **炼狱·弹幕轰炸**：五个预警落点依次爆炸，每次 15 点伤害 |
| 夜魇 WRAITH | 95 | 180 | 12 / 9 | **奇点·事件视界**：牵引附近敌人，周期造成 5 点伤害 |
| 炽天使 SERAPH | 105 | 160 | 11 / 12 | **天罚·轨道光矛**：锁定位置，0.9 秒后垂直光束造成 42 点伤害 |
| 霜脊 BOREAL | 130 | 135 | 17 / 8 | **零域·冰川脉冲**：范围伤害 28，短暂冻结与 3 秒减速 |

所有攻击仍遵循正面防御规则；范围、距离、高度和位移会影响命中。表中为防御前数值，不代表每次释放必然命中。平衡性属于学习 Demo 阶段。

## 操作

| 输入 | 行为 |
|---|---|
| A / D，或 ← / → | 移动 |
| W / ↑ / 空格 | 跳跃 |
| J | 斩击 |
| K | 射击 |
| L | 按住防御 |
| Shift | 冲刺 |
| **Q** | 终结技 |
| Enter | 开始 / 继续 / 再战 |
| P / Esc | 暂停 / 继续 |
| R | 重开 |

手机使用竞技场下方的八枚触摸按钮，可多指同时操作。离开页面或切换窗口会自动暂停。音效默认关闭，点击「音效 OFF」启用。系统设置支持音量、粒子密度与震动开关，存储在浏览器本地；禁用存储时也可正常游玩。

## 美术设计与基础素材方案

960 × 420 原生像素画布，比初版 480 × 240 提供更细的造型空间。以冷青工业阴影、暖橙炉火、低饱和紫红远景、发光核心形成明暗层次。视觉研究参考《死亡细胞》的冷暖配色与像素光照思路，**未使用该游戏的角色、场景、贴图、音频、代码或标识**。

- **原创程序化 2D 机甲模型**：切面装甲、活塞、关节轴、光学目镜、散热格栅、表面划痕、推进器；按运动状态分层绘制，包含行走、跳跃、斩击、防御、冲刺、受击和损毁表现。
- **五种轮廓语言**：苍隼的锋利翼片；赤獒的导弹仓；夜魇的破碎披风与引力环；炽天使的六片光翼；霜脊的冰晶背甲与重盾。
- **深潮铸造厂**：远景尖顶建筑、石质拱廊、电缆、管线、反应堆、炉门、平台碎屑、细雨、微粒与地面反光。
- **终结特效**：斩击残光、落点环与火花、旋转引力环、垂直光束、扩张冰环与冰晶；伤害数字与粒子均由代码生成。
- **音效**：Web Audio 合成；没有外部音频素材。
- **UI**：克制的深色整备界面、独立 HP/EN/ULT 条、机库、对手选择、训练场、手册与偏好设置。

详见 [美术与实现说明](docs/DESIGN.md)。本项目为 2D 分层程序化绘制，不包含三维模型或外部素材下载。

## 核心代码结构

```text
index.html             页面、HUD、对话框与触屏按键
style.css              响应式 UI、焦点状态与减少动态效果
src/roster.js          五台机甲参数、配色与技能说明
src/model.js           纯战斗模拟：移动、碰撞、AI、伤害、终结技、胜负
src/art.js             场景与机甲分层绘制、技能特效、肖像
src/audio.js           原创合成音效
src/main.js            Phaser 场景、固定步进、输入缓冲、UI 与粒子
vendor/                本地 Phaser 3.90.0 及原始 MIT 许可
scripts/serve.cjs       无依赖本地静态服务器
tests/combat.test.cjs   确定性战斗回归测试
docs/                  美术说明、验证记录与截图
.github/               反馈模板与 PR 模板
```

模拟层不依赖 DOM 或 Phaser；主循环以 60 Hz 固定步长执行。渲染使用 Phaser 的 Canvas 纹理，由原生 Canvas 2D 绘制。背景缓存一次，粒子上限高档 850 / 低档 180，HUD 以 20 Hz 更新。短按键缓冲至下一模拟步，避免快速点击丢失。工程采用普通脚本标签，保留 `file://` 离线兼容。

## 验证

```bash
npm test
```

23 项自动化检查涵盖五种终结技、格挡与破盾、跳跃、冲刺、弹体扫掠碰撞、技能可规避性、训练场、超时判定以及 25 种机甲配对的 AI 模拟。另做桌面浏览器对战、手机触屏、多角色技能和直接离线打开验证，见 [验证记录](docs/VALIDATION.md)。

建议使用近期版本 Chrome、Edge、Firefox 或 Safari。全屏与音频启用方式受浏览器限制；目前实测环境详见验证记录。

CI 配置保存在 [docs/ci-template.yml](docs/ci-template.yml)。首次发布所用 GitHub 授权不包含 `workflow` 权限，因此未启用远端自动测试。获得该权限后，将模板复制为 `.github/workflows/ci.yml` 并提交即可启用；本地 `npm test` 不受影响。

## 版权与使用

**© 2026 Hublot Cheung。原创作品，保留所有权利。非商业交流学习，侵权必究。**

原创代码、美术、UI、文档和合成音效按本仓库 [LICENSE](LICENSE) 许可，仅允许规定范围内的非商业学习、研究与交流；不得移除署名、水印和许可，不得冒充原创作者。商业使用、付费分发和素材再授权须获得作者另行书面许可。

每个原创文本文件包含署名或版权字段；游戏画面、机库肖像、图标及截图附带专属标识；离线包包含同样的文件声明。水印是归属标记，不是防复制或法律登记机制。

Phaser 属于第三方作品，继续适用其 MIT 许可；项目水印不改变第三方所有权与许可。参见 [NOTICE](NOTICE) 和 [第三方声明](THIRD_PARTY_NOTICES.md)。

贡献前请阅读 [CONTRIBUTING.md](CONTRIBUTING.md)。问题反馈请使用 Issues；安全问题按 [SECURITY.md](SECURITY.md) 处理。

---

**English:** Original offline pixel mech arena with five playable frames, five distinct ultimates, CPU opponents, training mode and touch controls. Open `index.html` or run `npm start`; run deterministic tests with `npm test`. Original project content © 2026 Hublot Cheung, noncommercial learning and sharing only under the included license. Phaser remains MIT licensed. No Dead Cells assets are included.
