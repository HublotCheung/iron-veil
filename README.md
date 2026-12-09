<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# IRON VEIL / 铁幕决斗

**文明已逝，钢铁未熄。** 五种战争遗物，三片末日荒原。

[English](README.en.md) · [中文设计文档](docs/DESIGN.md) · [English design](docs/DESIGN.en.md) · [验证记录](docs/VALIDATION.md)

原创像素机甲对战游戏。V3 重绘五套独立机体骨架，加入三张废土地图，完整支持**简体中文、繁體中文、English**。纯前端、无需安装、键盘与多指触屏均可操作。

![简体中文实机：沙海残骸与五台独立机体](docs/gameplay-zh-CN.png)

## 点击即玩

**[▶ 立即游玩 · 无需下载](https://hublotcheung.github.io/iron-veil/?lang=zh-CN)**

[繁體中文](https://hublotcheung.github.io/iron-veil/?lang=zh-TW) · [English](https://hublotcheung.github.io/iron-veil/?lang=en) · [发布记录](docs/DEPLOYMENT.md)

由 GitHub Pages 托管，可通过公网浏览器访问，无需公司网络或下载安装。

语言选择器位于页面上方，地图和语言在手机上同样可选。切换语言将重新加载页面；切换地图、机甲、对手、难度或模式会重置本局。地图与语言偏好会自动保存。也可使用 URL 参数 `?lang=en`、`?lang=zh-TW`、`?lang=zh-CN` 分享指定语言。

下载 [v3.0.0 离线包](https://github.com/HublotCheung/iron-veil/releases/tag/v3.0.0)，解压并打开 `index.html`，无需 Node.js、账号或网络。开发预览：

```bash
git clone https://github.com/HublotCheung/iron-veil.git
cd iron-veil
npm start
```

打开 <http://127.0.0.1:8765>。启动开发服务器和运行测试需要 Node.js 20+；无需 `npm install`。

## 玩法与机甲

- 单人对电脑，三档 AI；双方可独立选择五台机甲。
- 每局 90 秒，击毁即胜；超时比较剩余生命**百分比**，相同则平局。
- 自动朝向对手。射击消耗 12 EN；冲刺消耗 22 EN，无无敌帧。
- 正面防御减伤 80%，耗能且可被打破。停止防御后恢复 EN。
- 终结技开局 20%，随时间和战斗充能，100% 按 Q 释放；所有攻击遵守防御规则。
- 训练场无倒计时，靶机静止、生命归零自动恢复；玩家终结技开局可用，消耗后快速充能。

| 机体 | 独立结构 | HP | 斩击 / 射击 | 终结协议 |
|---|---|---:|---:|---|
| 苍隼 Kestrel | 军绿轻装、反关节长腿、外露活塞与赤色披带 | 100 | 13 / 7 | 四连突进斩，每次 10 伤害 |
| 赤獒 Hound | 低矮履带、长炮、蜂巢导弹仓 | 140 | 20 / 11 | 五次延迟轰炸，每次 15 伤害 |
| 夜魇 Wraith | 无足悬浮核心、新月机械臂、导电触须 | 95 | 12 / 9 | 引力井牵引，周期造成 5 伤害 |
| 炽天使 Seraph | 鸟型骨架、六片铰接飞羽、超长光矛 | 105 | 11 / 12 | 0.9 秒预警后的轨道光束，42 伤害 |
| 霜脊 Boreal | 宽矮重装、非对称爆破门盾、低温核心 | 130 | 17 / 8 | 230 半径寒潮，28 伤害、冻结与减速 |

数值为防御前伤害；范围、高度和位移影响命中，不保证每次释放全部命中。平衡性处于学习 Demo 阶段。

| 操作 | 按键 |
|---|---|
| 移动 / 跳跃 | A、D / W；也支持方向键与空格 |
| 斩击 / 射击 / 防御 | J / K / 按住 L |
| 冲刺 / 终结技 | Shift / Q |
| 开始、继续、再战 | Enter |
| 暂停 / 重开 | P 或 Esc / R |

手机使用竞技场下方的八枚触控键；横屏更便于观察。切换窗口或打开设置、手册会自动暂停。音效默认关闭，可手动启用。设置支持音量、粒子密度和震动；尊重系统减少动态效果设置。

## 废土美术与基础素材

三张地图共享战斗尺寸与规则，切换主题不会影响平衡：

| 地图 | 色调与场景 |
|---|---|
| 沙海残骸 | 沙金、褪色军绿；断裂高架、沙丘、半埋运输残骸 |
| 铁锈墓场 | 氧化铁红、焦褐；烟囱、废弃吊机、锈蚀集装箱 |
| 灰烬荒原 | 骨白、灰绿；空洞楼群、枯树、废弃列车 |

960 × 420 像素画布，逐块装甲阴影、1–3 像素磨损、关节、散热栅、铆钉与活塞。五个独立绘制函数表达不同骨架；角色卡和实机使用同一模型。原创程序化 2D 美术与 Web Audio 合成音效，没有外部图片或音频下载，也不含《死亡细胞》的资产或代码。

技能保留四连斩残光、弹幕落点环、引力轨道、白金光柱和扩张冰晶。UI 使用炭灰、沙金与骨白，包含 HP / EN / ULT、机库、训练场、设置与操作手册。

### 多语言截图

![繁體中文實機](docs/gameplay-zh-TW.png)

![English gameplay](docs/gameplay-en.png)

地图截图：[沙海](docs/map-dunes.png) · [铁锈](docs/map-rust.png) · [灰烬](docs/map-ash.png) · [终结技](docs/ultimate-preview.png) · [手机版](docs/mobile-preview.png)。

## 核心代码结构

```text
index.html             页面、HUD、对话框、语言与地图入口
style.css              废土配色、响应式布局、焦点与减少动态效果
src/roster.js          机体属性、色板与技能说明
src/i18n.js            简中 / 繁中 / 英文字典、DOM 与机体文案
src/model.js           独立战斗模拟、AI、伤害、技能、胜负判定
src/chassis.js         五套独立机体、三张地图与像素材质绘制
src/art.js             技能特效、粒子、弹体与肖像渲染
src/main.js            Phaser 场景、输入、HUD、语言与地图偏好
src/audio.js           原创合成音效
vendor/                本地 Phaser 3.90.0 与原始 MIT 许可
scripts/serve.cjs       无依赖静态服务器
scripts/package.py     PNG 版权元数据和离线归档
tests/                 战斗逻辑回归检查
docs/                  中英设计、验证记录、多语言实机截图
```

模拟以固定 60 Hz 推进，HUD 以 20 Hz 更新；背景创建或切换时缓存，动态粒子上限为高档 850 / 低档 180。战斗模拟不依赖 DOM 或 Phaser，普通脚本标签保留 `file://` 兼容性。

## 验证

`npm test`：23 项战斗测试，涵盖 25 种机体配对、五种终结技、射击碰撞、防御破盾、胜负和训练模式。浏览器实测覆盖三语言、三地图、英文残留检查、五种技能、多指触摸、横竖屏、偏好保存和离线入口，见 [验证记录](docs/VALIDATION.md)。

目前实测桌面 Chrome 及其移动设备模拟；未宣称已验证所有浏览器或实体手机。无联网对战、存档进度或三维模型。

CI 模板保存在 [docs/ci-template.yml](docs/ci-template.yml)。当前 GitHub 授权缺少 `workflow` 权限，远端自动测试未启用，本地测试不受影响。

## 版权

**© 2026 Hublot Cheung。原创作品，保留所有权利。非商业交流学习，侵权必究。**

所有原创项目文件带专属署名，游戏画布、肖像和截图带水印，PNG 另含版权元数据。使用范围见 [LICENSE](LICENSE)，不得移除署名、冒充作者或擅自商业使用。第三方 Phaser 仍适用 MIT 许可，项目署名不改变第三方所有权。另见 [NOTICE](NOTICE)、[第三方声明](THIRD_PARTY_NOTICES.md)、[贡献说明](CONTRIBUTING.md) 和 [安全说明](SECURITY.md)。
