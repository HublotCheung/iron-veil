<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# IRON VEIL / 铁幕决斗

**文明已逝，钢铁未熄。** 五种战争遗物，三片末日荒原。

[English](README.en.md) · [中文设计文档](docs/DESIGN.md) · [English design](docs/DESIGN.en.md) · [验证记录](docs/VALIDATION.md)

原创像素机甲动作游戏。**V7「风蚀钢铁」**重建五台机甲、敌军、三章场景、机库、HUD 与整套 UI，实际使用 Aseprite MCP 和 Blender MCP 制作可编辑资产。沿用「归途」的横向探索、救援、中继存档、两阶段首领与双结局。保留竞技、训练、远征、自定义键盘／触屏／手柄及 **English、简体中文、繁體中文**。纯前端、无需安装。

[V7 美术与 UI 重建 / 工具记录](docs/REBUILD-v7.md) · [架构设计](docs/ARCHITECTURE.md) · [V7 发布说明](docs/RELEASE-v7.md) · [玩法设计](docs/REBUILD-v6.md)

![V7 English campaign gameplay](docs/v7-playing-en.png)

## 点击即玩

**[▶ 立即游玩 · 无需下载](https://hublotcheung.github.io/iron-veil/?lang=zh-CN)**

[繁體中文](https://hublotcheung.github.io/iron-veil/?lang=zh-TW) · [English](https://hublotcheung.github.io/iron-veil/?lang=en) · [发布记录](docs/DEPLOYMENT.md)

由 GitHub Pages 托管，可通过公网浏览器访问，无需公司网络或下载安装。

语言选择器位于页面上方，地图和语言在手机上同样可选。切换语言将重新加载页面；切换地图、机甲、对手、难度或模式会重置本局。地图与语言偏好会自动保存。也可使用 URL 参数 `?lang=en`、`?lang=zh-TW`、`?lang=zh-CN` 分享指定语言。

下载 [v7.0.0 离线包](https://github.com/HublotCheung/iron-veil/releases/tag/v7.0.0)，解压并打开 `iron-veil/index.html`，无需 Node.js、账号或网络。开发预览：

```bash
git clone https://github.com/HublotCheung/iron-veil.git
cd iron-veil
npm start
```

打开 <http://127.0.0.1:8765>。启动开发服务器和运行测试需要 Node.js 20+；无需 `npm install`。

## 玩法与机甲

**先在机库选机体、核心和难度，再点击「启动归途」。** 三张关卡宽度分别为 3200／3500／3800 逻辑像素，每章两处高台救援点、一座中继站和一名首领。靠近信标并持续防御 0.85 秒完成救援；清除中继站前的敌军并抵达中继站，恢复装甲、保存已击败敌军和救援记录。失败或刷新从该检查点继续；检查点之后的行动需重做。

战役无倒计时，清除全部守军并到达出口才会通关。两次战间升级延续至后续章节，下一章回满装甲。最后选择撤离列车或档案广播，两种结局都保留实际救援记录。启动后锁定配置；完成后可在战役记录中重新开始。

- 连按或按住 J 衔接三段近战；第三段伤害与冲击更高，收招更长。
- 防御开始的 120 ms 内成功挡住攻击可精准格挡，返还能量并短暂强化下一次近战。
- 冲击条积满使目标失衡 0.8 秒，期间受伤提高 25%；失衡结束后有再次积累保护。
- 标准／游击／攻坚三种核心提供生命、机动、能量恢复和冲击的取舍。

- 战役包含追击兵、预警炮台、重装守卫和两阶段首领；90 ms 离台宽限、130 ms 跳跃缓冲及受击保护帮助应对平台与夹击。
- **竞技模式**为单人对电脑，三档 AI；双方可独立选择五台机甲。每局 90 秒，击毁即胜；超时比较剩余生命**百分比**，相同则平局。
- 自动朝向对手。射击消耗 12 EN；冲刺消耗 22 EN，中段可短暂闪避普通弹体与近战，不能躲避终结技范围场。
- 正面防御减伤 80%，耗能且可被打破。停止防御后恢复 EN。
- 终结技战役开局 45%，竞技开局 20%，随时间和战斗充能，100% 按 I 释放；所有攻击遵守防御规则。
- 训练场无倒计时，可选静止、防御或近战练习靶机，生命归零自动恢复；玩家终结技开局可用，消耗后快速充能。

| 机体 | 独立结构 | HP | 斩击 / 射击 | 终结协议 |
|---|---|---:|---:|---|
| 苍隼 Kestrel | 军绿轻装、反关节长腿、外露活塞与赤色披带 | 100 | 13 / 7 | 四连突进斩，每次 10 伤害 |
| 赤獒 Hound | 低矮履带、长炮、蜂巢导弹仓 | 140 | 20 / 11 | 五次延迟轰炸，每次 15 伤害 |
| 夜魇 Wraith | 无足悬浮核心、新月机械臂、导电触须 | 95 | 12 / 9 | 引力井牵引，周期造成 5 伤害 |
| 炽天使 Seraph | 鸟型骨架、六片铰接飞羽、超长光矛 | 105 | 11 / 12 | 0.9 秒预警后的轨道光束，42 伤害 |
| 霜脊 Boreal | 宽矮重装、非对称爆破门盾、低温核心 | 130 | 17 / 8 | 230 半径寒潮，28 伤害、冻结与减速 |

表格为竞技模式标准核心、第一段近战及防御／失衡修正前数值；战役终结技按多目标遭遇单独配置。范围、高度和位移影响命中，不保证每次释放全部命中。竞技的 90 秒为扣除短暂命中停顿的模拟战斗时间。平衡性处于学习 Demo 阶段。

| 操作 | 按键 |
|---|---|
| 移动 / 跳跃 / 下蹲 | A、D / W / S；或 ←、→ / ↑ / ↓ |
| 斩击 / 射击 / 防御 | J / K / 按住 L |
| 冲刺 / 终结技 | U（备用左 Shift）/ I |
| 开始、继续、再战 | Enter |
| 暂停 / 重开 | O 或 Esc / R |

下蹲减小核心受击高度，允许低位射击并降低移动速度；可躲过普通站立射击，不能躲避近战和范围技能。

手机提供模拟摇杆与七枚动作按钮，支持同时移动、跳跃和攻击。摇杆上推跳跃、下推下蹲。开始后进入自适应战斗视图；竖屏调整镜头以容纳双方，横屏把触控覆盖在战场两侧，机体和场景保持比例。可退出战斗视图回到机库。

进入竞技场顶部的 **控制设置**：

- 每个动作支持两组键盘绑定、两组手柄按钮／轴绑定；重复输入自动交换，可恢复默认设置。
- **编辑触屏布局**中拖动控件，或调节位置和大小滑块；动作按钮可重新指定功能，也可调节整体透明度与显示方式。
- 横竖屏分别保存布局；编辑后选择保存、取消或恢复当前方向默认布局。设置只保存在当前浏览器。

支持浏览器 Gamepad API 识别的 **Xbox、Nintendo、PlayStation** 手柄。连接后按任意键激活，控制设置可选择设备、按键标识和摇杆死区。默认左摇杆移动／上跳／下蹲，方向键左右移动、向下下蹲；面键与扳机如下：

| 动作 | Xbox | Nintendo | PlayStation |
|---|---|---|---|
| 跳跃 / 冲刺 | A / B | B / A | × / ○ |
| 斩击 / 终结技 | X / Y | Y / X | □ / △ |
| 射击 / 防御 | RT / LT | ZR / ZL | R2 / L2 |
| 暂停 / 开始继续 / 重开 | Menu / View / LS | + / − / LS | Options / Share / L3 |

非标准映射可逐项重新绑定。手柄断开、切换窗口、旋转屏幕或打开设置／手册会暂停；重连后先松开按键再继续。实体手柄与手机尚未实测，浏览器须先识别已配对设备。

声音默认关闭；设置分别控制音效和配乐音量、粒子密度与震动，并尊重系统减少动态效果设置。战役配乐随探索／交战／首领遭遇改变节拍，暂停淡出。

## 废土美术与基础素材

竞技模式三张地图共享战斗尺寸与规则；战役在这三种环境中设置不同平台、敌群与路线：

| 地图 | 色调与场景 |
|---|---|
| 沙海残骸 | 深蓝与旧铜；日轮、断桥、高架缆线、梯架与锈蚀垂带 |
| 铁锈墓场 | 冷紫灰与炉火橙；铸造厂、烟囱、储罐、废弃齿轮 |
| 灰烬荒原 | 冷蓝与灰白；高耸尖塔、环形遗迹与飘落灰雪 |

960 × 420 基础逻辑场地、自适应取景，单像素装甲阴影、磨损、关节、散热栅、铆钉与活塞。五台机甲改为 Aseprite 分层像素图集；角色卡和实机使用同一资产。原创 2D 美术与 Web Audio 合成音效，没有外部图片或音频下载，也不含《死亡细胞》的资产或代码。

V7 实际通过 Aseprite MCP 制作五机体十二帧图集、重画八帧巡逻机／炮台；通过 Blender MCP 制作 100 个构件、500 个投影面的断桥／铸造厂／尖塔。可编辑源文件与复现脚本见 [资产记录](assets/README.md)。保留接触火花、分阶段武器动作、残影与碎屑。所有资源随包交付，运行时无需 Blender、Aseprite 或网络。UI 整体重写为深墨蓝、氧化铜与暖信号色，战役只保留一组主要状态信息。

### 截图：英文优先、仅英文与简中

![V7 简体中文战役实机](docs/v7-playing-zh-CN.png)

V7：[完整界面 / EN](docs/v7-ready-en.png) · [简中界面](docs/v7-ready-zh-CN.png) · [机库](docs/v7-hangar-en.png) · [竖屏](docs/v7-mobile-390-en.png) · [横屏](docs/v7-mobile-844-en.png) · [机体图集](docs/frames-v7-sheet.png) · [敌军图集](docs/sentinels-sheet.png)。

本轮通关：[中继站](docs/campaign-relay-en.png) · [六人救援结局](docs/campaign-ending-en.png)。

英文截图：[控制设置](docs/controls-en.png) · [竖屏](docs/mobile-preview.png) · [横屏](docs/mobile-landscape-en.png) · [沙海](docs/map-dunes.png) · [铁锈](docs/map-rust.png) · [灰烬](docs/map-ash.png) · [终结技](docs/ultimate-preview.png)。

V5：[远征简报](docs/operation-en.png) · [战间整备](docs/recovery-1-en.png) · [结局记录](docs/ending-en.png)。

## 核心代码结构

```text
index.html             页面、HUD、对话框、语言与地图入口
style.css              废土配色、响应式布局、焦点与减少动态效果
input.css              触屏控件、改键面板与战斗视图几何
campaign.css           单组战役 HUD、任务与通讯布局
src/roster.js          机体属性、色板与技能说明
src/combat.js          动作时序、弹体风格与核心配置
src/operation.js       三章节内容、整备与结局状态机、存档校验
src/campaign-data.js   三张探索关卡、敌群、救援点与通讯
src/campaign.js        多实体战役模拟、平台、首领与检查点
src/campaign-session.js 战役存档校验、升级与结局
src/campaign-ui.js     任务 HUD、通讯日志、整备与存储适配
src/campaign-view.js   镜头、视差、平台、敌军动画、中继门
src/v6-i18n.js         战役三语言文案
src/v5-i18n.js         新战斗、远征与结局的三语言文案
src/i18n.js            简中 / 繁中 / 英文字典、DOM 与机体文案
src/control-i18n.js    控制设置、布局编辑三语言文案
src/input.js           输入映射、死区、绑定交换与布局校验
src/controls.js        键盘、摇杆、手柄、绑定与触屏布局编辑
src/model.js           独立战斗模拟、AI、伤害、技能、胜负判定
src/chassis.js         Aseprite 动作选帧、武器拖尾与状态反馈
src/frame-atlas.js     五机体十二帧 RLE 像素数据
src/world-art.js       共用世界材质、三层缓存视差、平台与气氛
src/world-mesh.js      Blender 三组场景构件的 500 面投影
src/art.js             技能特效、粒子、弹体与肖像渲染
src/main.js            Phaser 场景、输入、HUD、语言与地图偏好
src/audio.js           原创合成音效
assets/fx/            Aseprite 可编辑接触火花源文件
assets/characters/    Aseprite 五机体与巡逻机／炮台分层源文件
assets/environment/   Blender 中继门与三组遗迹源文件
src/impact-frames.js   从 Aseprite 导出的六帧像素数据
vendor/                本地 Phaser 3.90.0 与原始 MIT 许可
scripts/serve.cjs       无依赖静态服务器
scripts/package.py     PNG 版权元数据和离线归档
scripts/qa-browser.cjs 可选 Playwright 浏览器回归与截图
tests/                 战斗与输入逻辑回归检查
docs/                  中英设计、验证记录、多语言实机截图
```

模拟以固定 60 Hz 推进，HUD 以 20 Hz 更新；竞技背景缓存，战役视差逐帧绘制并裁去屏幕外物体，动态粒子上限为高档 850 / 低档 180。战斗模拟不依赖 DOM 或 Phaser，普通脚本标签保留 `file://` 兼容性。

## 验证

`npm test`：68 项测试全部通过，覆盖战斗、输入、平台、离台宽限、跳跃缓冲、多目标伤害、预警、首领阶段、救援、检查点、出口及存档推进。V7 已再次完成浏览器三章六救援通关、真实失败重试和输入回归，见 [V7 验证记录](docs/VALIDATION-v7.md)。

目前实测桌面 Chrome 及其移动设备模拟；实体手机和实体手柄尚未实测。进度仅保存在当前浏览器，无云存档或联网对战。Blender 模型仅用于离线美术制作，游戏仍为 2D。

CI 模板保存在 [docs/ci-template.yml](docs/ci-template.yml)。当前 GitHub 授权缺少 `workflow` 权限，远端自动测试未启用，本地测试不受影响。

## 版权

**© 2026 Hublot Cheung。原创作品，保留所有权利。非商业交流学习，侵权必究。**

所有原创项目文件带专属署名，游戏画布、肖像和截图带水印，PNG 另含版权元数据。使用范围见 [LICENSE](LICENSE)，不得移除署名、冒充作者或擅自商业使用。第三方 Phaser 仍适用 MIT 许可，项目署名不改变第三方所有权。另见 [NOTICE](NOTICE)、[第三方声明](THIRD_PARTY_NOTICES.md)、[贡献说明](CONTRIBUTING.md) 和 [安全说明](SECURITY.md)。
