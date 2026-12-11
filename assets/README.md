<!-- IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 -->
# Original production assets / 原创制作资产

V6 uses the connected Aseprite and Blender MCPs for actual source asset production. Neither editor is required by the player; all exported geometry and pixels ship as local JavaScript data.

| Source | Production | Runtime export |
|---|---|---|
| `characters/sentinels.aseprite` | Aseprite MCP executed `scripts/build-enemies.lua`: 128×72 sheet, eight frames, scout and sentry halves | `src/enemy-frames.js`; preview `docs/sentinels-sheet.png` |
| `environment/relay.blend` | Blender MCP created 40 original gate components in a separate scene, saved the editable file and returned 200 projected faces | `src/relay-mesh.js`, drawn as Canvas2D polygons |
| `fx/impact.aseprite` | V5 Aseprite contact-spark animation | `src/impact-frames.js` |

`scripts/build-relay.py` preserves the Blender authoring recipe; `scripts/import-relay.py` converts the captured MCP response into runtime geometry. The `.blend` includes the original empty starter scene (default cube/camera/light) alongside the authored relay scene. No downloaded model, texture or commercial-game asset is included.

To regenerate from the repository root, run Aseprite with `--batch --script-param root="$PWD" --script scripts/build-enemies.lua`, or Blender with `--background --python scripts/build-relay.py`. These authoring scripts overwrite their generated source/export files; preserve manual edits first. The relay importer accepts the MCP text-response JSON format containing a `RELAY_DATA=` line.

The scout and sentry use hand-authored pixel frames. The existing five playable mechs remain independently drawn procedural 2D chassis. The relay is a 3D authoring source projected into 2D; the shipped game does not use a 3D runtime.

© 2026 Hublot Cheung. Noncommercial learning and exchange only. All rights reserved. 侵权必究。
