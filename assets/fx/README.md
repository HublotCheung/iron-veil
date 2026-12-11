<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# Contact impact / 接触火花

`impact.aseprite` 是可编辑源文件：48 × 48、6 帧、190 ms，最亮的白色核心出现在最前两帧，碎屑沿受击方向衰减。通过 Aseprite MCP 制作并导出，无第三方素材。

运行时使用从源文件导出的 `src/impact-frames.js`，首次渲染时缓存成六张 Canvas。无需加载图片、网络或文件读取权限，离线 `file://` 仍可用。

重新生成 / regenerate:

```bash
"/Applications/Aseprite.app/Contents/MacOS/aseprite" --batch --script-param root="$PWD" --script scripts/build-impact.lua
"/Applications/Aseprite.app/Contents/MacOS/aseprite" --batch assets/fx/impact.aseprite --script-param root="$PWD" --script scripts/export-impact.lua
```

手动修改 `.aseprite` 后只运行第二条命令，避免重新生成覆盖绘制。原创版权属于 Hublot Cheung；非商业交流学习，侵权必究。
