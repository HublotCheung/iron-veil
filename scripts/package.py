"""IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究"""
from pathlib import Path
import struct
import zlib
import zipfile

ROOT = Path(__file__).resolve().parents[1]
NOTICE = "IRON VEIL · © 2026 Hublot Cheung · 非商业交流学习 · 侵权必究"


def stamp_png(path):
    raw = path.read_bytes()
    assert raw.startswith(b"\x89PNG\r\n\x1a\n"), path
    if NOTICE.encode() in raw:
        return
    end = raw.rfind(b"IEND") - 4
    content = b"Copyright\x00\x00\x00\x00\x00" + NOTICE.encode()
    chunk = struct.pack(">I", len(content)) + b"iTXt" + content
    chunk += struct.pack(">I", zlib.crc32(b"iTXt" + content) & 0xFFFFFFFF)
    path.write_bytes(raw[:end] + chunk + raw[end:])


for image in (ROOT / "docs").glob("*.png"):
    stamp_png(image)

files = [
    p for p in ROOT.rglob("*")
    if p.is_file()
    and not {".git", "node_modules", "__pycache__"}.intersection(p.relative_to(ROOT).parts)
    and p.name != ".DS_Store"
]
missing = [str(p.relative_to(ROOT)) for p in files if b"Hublot Cheung" not in p.read_bytes()]
if missing:
    raise SystemExit("Missing attribution: " + ", ".join(missing))
dest = ROOT.parent / "mech-duel-demo.zip"
with zipfile.ZipFile(dest, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as archive:
    archive.comment = NOTICE.encode()
    for p in sorted(files):
        archive.write(p, "iron-veil/" + p.relative_to(ROOT).as_posix())
with zipfile.ZipFile(dest) as archive:
    assert archive.testzip() is None
print(f"Verified attribution in {len(files)} files")
print(f"Archive: {dest} ({dest.stat().st_size:,} bytes)")
