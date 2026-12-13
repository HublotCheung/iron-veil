<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# Original production assets / 原创制作资产

V7 uses the connected Aseprite and Blender MCPs for actual source asset production. Neither editor is needed to play; local JavaScript carries the exported geometry and pixels.

| Editable source | Production evidence | Runtime export |
|---|---|---|
| `characters/frames-v7.aseprite` | Aseprite MCP executed `scripts/build-frames-v7.lua`; 5 chassis × 12 poses, 800×176 sheet, 3 layers, tagged walk/attack/guard | `src/frame-atlas.js`, horizontal RLE; `docs/frames-v7-sheet.png` |
| `characters/sentinels.aseprite` | Aseprite MCP executed rewritten `scripts/build-enemies.lua`; scout/turret halves, 8 × 192×96 frames, 2 layers | `src/enemy-frames.js`; `docs/sentinels-sheet.png` |
| `environment/ruins-v7.blend` | Blender MCP authored 100 objects in a separate scene: causeway / foundry / terminus | `src/world-mesh.js`: 210 / 205 / 85 projected faces |
| `environment/relay.blend` | V6 Blender MCP source; 40 relay components | `src/relay-mesh.js`: 200 projected faces |
| `fx/impact.aseprite` | Existing Aseprite contact-spark source | `src/impact-frames.js`: 6 frames |

The playable chassis now use authored raster frames, replacing the previous procedural chassis functions. `src/chassis.js` chooses poses from gameplay state and adds trails / shield cues. Portraits reuse the same assets. `src/world-art.js` caches scenery shared by campaign and arena.

Run Aseprite with `--batch --script-param root="$PWD" --script scripts/build-frames-v7.lua`, or use `scripts/build-enemies.lua` for enemies. Run Blender with `--background --python scripts/build-ruins.py` to reproduce the architecture. `scripts/import-world.py` accepts a captured Blender MCP response containing `WORLD_DATA=` and writes the offline mesh data. These recipes overwrite their generated outputs; preserve manual edits first.

`.blend` files include their isolated authored scenes alongside the original starter scene. No downloaded model, commercial-game texture or external font is included. PNG previews are documentation, not runtime dependencies.

© 2026 Hublot Cheung. Noncommercial learning and exchange only. All rights reserved. 侵权必究。
