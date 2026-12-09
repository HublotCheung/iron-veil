<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# V3 验证记录 / Validation

日期：2026-12-09。macOS、桌面 Chrome，Playwright 驱动。桌面 1440 × 1100；手机模拟 390 × 844；横屏 844 × 390。触控为浏览器模拟，不是实体手机。

## 战斗回归 / Combat regression

`npm test`：**23 / 23 通过**。包括五种独立技能、护盾与破盾、跳跃落地、冲刺能量、短按行为、弹体扫掠碰撞、攻击距离、技能规避、冰霜减速、训练恢复、击毁与超时百分比判定，以及 25 种机体配对的确定性 AI 模拟。V3 保留 V2 的战斗规则。

## V3 浏览器检查 / Browser checks

| 检查 / Check | 结果 / Result |
|---|---|
| 简体、繁体、英文入口和语言选择器 | 通过：文档语言、机体文案与 UI 对应 / Pass |
| 英文全部文本节点检查 | 无中文残留（语言选项和 noscript 除外）/ No Chinese leakage |
| 三地图切换、重开与偏好保存 | 通过 / Pass |
| 五台机甲分别进入训练场并释放 Q | 五种对应技能状态均出现 / All five ultimate states observed |
| 打开手册自动暂停、关闭后继续 | 通过 / Pass |
| 粒子设置与关闭震动，刷新后恢复 | 通过 / Pass |
| 390px 手机语言与地图入口 | 均可访问 / Both available |
| 手机页面横向溢出 | 未发现 / None |
| 两指同时移动和跳跃 | 两种输入同时生效 / Both inputs active |
| 844px 横屏 | 无页面横向溢出 / No page overflow |
| `file://` 直接打开并启动对战 | 通过 / Pass |
| 页面 JavaScript 错误 | 验证期间 0 条 / Zero observed |

## 视觉与截图 / Visual review

检查了桌面英文全页与手机全页的渲染结果。五种机体有不同结构，场景改为废土色调；之后补充装甲逐块磨损及前景残骸，并修正英文标题间距与重复机体名称。

交付文件：

- `gameplay-zh-CN.png`：简体中文实机。
- `gameplay-zh-TW.png`：繁體中文實機。
- `gameplay-en.png`：English gameplay.
- `map-dunes.png`、`map-rust.png`、`map-ash.png`：三种地图。
- `ultimate-preview.png`：轨道光束实际释放帧。
- `mobile-preview.png`：390px 英文手机布局。

截图来自本地运行，不是效果概念图。画布与肖像带可见署名，PNG 包含版权元数据。归档脚本检查所有项目文件的 Hublot Cheung 署名，并执行 ZIP 完整性校验。

Screenshots show the running local game, not concept mockups. Visible attribution and PNG copyright metadata are included. The packaging script checks file attribution and ZIP integrity.

## 边界 / Limits

未在实体 iOS / Android、Firefox、Safari 或手柄上实测；无联网对战。性能随设备与显示比例变化，可降低粒子密度。缩放后的像素线条可能出现粗细差异。

当前 GitHub 授权缺少 `workflow` scope；CI 模板保留于 `docs/ci-template.yml`，本地通过不代表远端 CI 已运行。

Physical phones, Firefox, Safari and gamepads were not tested. Local results are not remote CI results. The current GitHub authorization lacks workflow scope; the optional CI template remains in the repository.
