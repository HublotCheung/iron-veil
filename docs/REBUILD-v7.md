<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# V7 · Weathered Steel / 风蚀钢铁

本轮按用户修正后的要求重建美术和 UI 呈现层，保留 V6 的玩法、剧情、关卡路线和战斗规则。五机体、三核心、三章探索、六次救援、中继站、两阶段首领、双结局、竞技、训练、远征和三语言均继续可用。

## 重建内容

| 层次 | V7 实现 |
|---|---|
| 主机体 | Aseprite 重画五种轮廓：披带轻剑士、履带火炮、悬浮反应堆、六翼光矛、巨盾冷却堡垒 |
| 动画 | 800×176 画布，5 个 160×176 单元，12 帧；8 帧行走、起手／攻击／收招、格挡；机械、装甲、标记三层 |
| 敌军 | 重画 192×96 双单元图集，8 帧巡逻／炮台后坐；机械与装甲双层 |
| 环境 | 新建 Blender 断桥、铸造厂、终点尖塔，共 100 个对象，导出 500 个投影面 |
| 场景 | 新的共用材质和三层缓存视差，断桥缆线、梯架、锈蚀垂带、管道齿轮、环形遗迹、尖塔、碎石、粒子与医疗信标 |
| UI | 整体重写样式，深墨蓝／氧化铜／暖色信号；左对齐出击简报、分层机库、统一对话框与设置 |
| HUD | 战役保留本机状态与小型章节标记；敌人血量直接在场景内显示，删去重复的整组敌方 HUD |
| 适配 | 竖屏战役镜头放大，减少空天空；横屏暂停时隐藏输入控件，避免挡住继续按钮 |
| 文件结构 | 拆出 `world-art.js`、`frame-atlas.js`、`world-mesh.js`、`input.css`；替换旧的大型程序化机体绘制器与叠加样式 |

## 美术原则

主体和危险信息比背景更亮。背景以低饱和蓝灰和带雾的轮廓形成深度，机甲以亮边、两三像素刮痕、装甲接缝、机械活塞和清晰武器区分。救援信标保留医疗十字，敌军预警保留形状与线条提示。三章分别使用断桥日轮、熔炉齿轮、冷色尖塔与环形遗迹，不能只靠换色区分。

像素资产在 Aseprite 按单像素制作；浏览器关闭插值绘制。页面不下载图片、字体或音频，直接打开 HTML 仍能运行。动画帧按状态选择，不参与伤害和碰撞计算。

## 实际使用的技能与 MCP

- `frontend-design`：工业终端的字体、配色、排版、状态层次与响应式实现。
- `game-art`：轮廓、像素尺度、色阶、资产分层与动画源文件。
- `game-ui-frontend`：减少常驻战斗信息，场景优先，文本留在 DOM。
- `game-playtest`：实际浏览器操作、截图审查、输入与暂停回归。
- **Aseprite MCP**：成功执行 `scripts/build-frames-v7.lua` 与重写后的 `scripts/build-enemies.lua`，产出源文件、图集预览及离线像素数据。
- **Blender MCP**：成功创建三个环境构件组，保存 `assets/environment/ruins-v7.blend`，返回投影数据并由 `scripts/import-world.py` 导入。复现配方为 `scripts/build-ruins.py`。

本轮未把“已连接工具”当成“已使用”。Unity 未参与；现有浏览器架构继续承担即玩和离线交付。

## 兼容边界

`model.js`、`combat.js`、`campaign.js`、`campaign-data.js`、`campaign-session.js`、`operation.js`、`input.js` 和 `controls.js` 的玩法与输入实现保持不变。存档键和 schema 未改变，V6 检查点、核心、已救援者、语言和按键设置直接沿用。

重建呈现层不等于删除关卡内容或更换伤害规则。竞技仍为 90 秒，战役仍无倒计时；救援仍通过靠近并保持防御完成。V7 的相机变化仅影响取景，不改变平台、敌人激活范围或碰撞。

## English

V7 replaces the art and presentation architecture while preserving V6 gameplay and save schemas. Five Aseprite-authored chassis share twelve poses, redesigned sentinels have eight frames, and three Blender-authored structures contribute 500 projected faces. A shared world renderer supplies cached parallax, materials, platforms and atmosphere. The UI uses a rebuilt token system, compact campaign HUD, coherent hangar and dialogs, separate input geometry, and improved portrait framing.

The simulation, levels, input bindings, progression and EN / zh-CN / zh-TW support remain compatible. Editable sources, generation recipes, screenshots and an offline archive are included. See [validation](VALIDATION-v7.md), [release notes](RELEASE-v7.md), and [asset provenance](../assets/README.md).
