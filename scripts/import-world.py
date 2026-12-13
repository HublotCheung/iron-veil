"""IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究
Import Blender MCP's authored V7 meshes as offline canvas polygon data.
"""
import json
import re
import sys
from pathlib import Path

raw = Path(sys.argv[1]).read_text()
entries = json.loads(raw.removeprefix("The MCP server responded with: "))
text = "\n".join(x.get("text", "") for x in entries if isinstance(x, dict))
match = re.search(r"^WORLD_DATA=(.+)$", text, re.M)
if not match:
    raise SystemExit("Blender result has no WORLD_DATA")
assets = json.loads(match[1])
assert set(assets) == {"causeway", "foundry", "terminus"}
for faces in assets.values():
    assert len(faces) > 50
    assert all(len(p) == 4 and re.fullmatch(r"#[0-9a-f]{6}", c) for c, p in faces)
dest = Path(__file__).resolve().parents[1] / "src/world-mesh.js"
dest.write_text("/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */\n"
                + "globalThis.MechWorldMesh=" + json.dumps(assets, separators=(",", ":")) + ";\n")
print({key: len(value) for key, value in assets.items()})
