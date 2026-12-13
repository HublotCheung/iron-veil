<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# GitHub Pages 在线发布 / Public deployment

**[https://hublotcheung.github.io/iron-veil/](https://hublotcheung.github.io/iron-veil/)**

- [English](https://hublotcheung.github.io/iron-veil/?lang=en)
- [简体中文](https://hublotcheung.github.io/iron-veil/?lang=zh-CN)
- [繁體中文](https://hublotcheung.github.io/iron-veil/?lang=zh-TW)

游戏通过 GitHub Pages 在公网托管，无需公司网络、账号或下载。此前的站点已撤下，不再作为游玩入口。

当前版本：**V7.0.0「风蚀钢铁」**。重建五机体、敌军、场景、UI 与 HUD，实际使用 Aseprite／Blender MCP 制作新资产；保留「归途」的玩法、存档、三语言与自定义操作。[发布说明 / Release notes](RELEASE-v7.md)。

## 发布配置

- 仓库：`HublotCheung/iron-veil`
- 托管：GitHub Pages，HTTPS
- 发布来源：`main` 分支根目录 `/`
- 入口：`index.html`
- `.nojekyll` 保证静态文件直接发布，无需 Jekyll 构建
- 游戏资源使用相对路径，兼容 `/iron-veil/` 子路径与离线打开

推送 `main` 后，GitHub 自动执行 Pages 部署。可在仓库 Settings → Pages 查看配置，在 Actions 的 `pages build and deployment` 查看发布状态。此流程与 `docs/ci-template.yml` 中尚未启用的战斗测试 CI 相互独立。

## English

The game is hosted publicly on GitHub Pages over HTTPS. No company network, account or download is required. The previous site has been removed.

Pages publishes the root of the `main` branch in `HublotCheung/iron-veil`. The entrypoint is `index.html`; `.nojekyll` enables direct static publishing. Relative asset paths support both the `/iron-veil/` project path and offline play.

Pushing `main` triggers Pages deployment. Check Settings → Pages for configuration and the `pages build and deployment` workflow for progress. This hosting workflow is separate from the optional combat-test CI template.
