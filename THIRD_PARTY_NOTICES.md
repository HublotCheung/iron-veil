<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# 第三方软件与素材来源

| 组件 | 版本 | 来源 | 许可 | 文件 |
|---|---|---|---|---|
| Phaser | 3.90.0 | https://github.com/phaserjs/phaser/tree/v3.90.0 | MIT | `vendor/phaser.min.js` |

原始 MIT 许可完整保存在 `vendor/PHASER-LICENSE.txt`。引擎实现未修改，仅在文件首部添加发行归属说明。发行水印不代表 Hublot Cheung 拥有 Phaser，不改变 MIT 授予的权利。

游戏场景、机甲、肖像、图标、技能特效均为本项目程序化原创绘制；音效使用 Web Audio 合成。没有网络图片、商业游戏素材或外部字体依赖。字体使用设备已有字体，不随仓库再分发。

截图来自本项目本地运行。开发验证使用 Node.js 与 Playwright；Playwright 不打包到游戏。GitHub Actions 中使用 GitHub 官方 `actions/checkout` 与 `actions/setup-node`，在 CI 环境按各自许可运行。
