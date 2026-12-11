"""IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究
Convert the Blender MCP text response into the offline polygon asset.
Usage: python3 scripts/import-relay.py /path/to/mcp-result.txt
"""
import json
import re
import sys
from pathlib import Path

raw = Path(sys.argv[1]).read_text()
entries = json.loads(raw.removeprefix("The MCP server responded with: "))
text = "\n".join(x.get("text", "") for x in entries if isinstance(x, dict))
match = re.search(r"^RELAY_DATA=(.+)$", text, re.M)
if not match:
    raise SystemExit("Blender response has no RELAY_DATA")
faces = json.loads(match[1])
assert len(faces) > 100
assert all(len(p) == 4 and re.fullmatch(r"#[0-9a-f]{6}", c) for c, p in faces)
dest = Path(__file__).resolve().parents[1] / "src/relay-mesh.js"
dest.write_text("/* IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究 */\n"
                + "globalThis.MechRelayMesh=" + json.dumps(faces, separators=(",", ":")) + ";\n")
print(f"Imported {len(faces)} actual Blender faces to {dest}")
