"""Run before serving or packaging web."""
import json
import re
import struct
from pathlib import Path

SITE = Path(__file__).resolve().parents[1] / "web"


def build(site=SITE):
    ids = {str(p["id"]).zfill(4) for p in json.loads((site / "data/species.json").read_text("utf8"))}
    root = site / "community"
    root.mkdir(exist_ok=True)
    entries = []
    for file in sorted(root.rglob("model.json")):
        directory = file.parent.relative_to(root).as_posix()
        if not re.fullmatch(r"[0-9]{4}/[a-z0-9][a-z0-9-]*", directory) or directory[:4] not in ids:
            raise ValueError(directory)
        data = json.loads(file.read_text("utf8"))
        fields = ("title", "author", "license", "source")
        if not all(isinstance(data.get(k), str) and data[k].strip() for k in fields):
            raise ValueError(file)
        source = data["source"]
        if not re.fullmatch(r"[\w-]+\.(scad|sculta|blend|step|stp|fcstd|rs|py|js)", source, re.I):
            raise ValueError(source)
        if not (file.parent / source).stat().st_size:
            raise ValueError(source)
        preview = file.with_name("preview.glb")
        with preview.open("rb") as stream:
            magic, version, size, length, kind = struct.unpack("<4sIII4s", stream.read(20))
            if (magic, version, size, kind) != (b"glTF", 2, preview.stat().st_size, b"JSON") or length > size-20:
                raise ValueError(preview)
            doc = json.loads(stream.read(length))
            if not doc.get("meshes") or any("uri" in obj for key in ("buffers","images") for obj in doc.get(key, [])):
                raise ValueError(preview)
        entries.append(dict(id=int(directory[:4]), directory=directory, **{k:data[k] for k in fields}))
    (root / "index.json").write_text(json.dumps(entries, ensure_ascii=False, indent=2)+"\n", encoding="utf8")
    return entries


if __name__ == "__main__":
    print(len(build()), "community models")
