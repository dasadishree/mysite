# Rebuild the smaller photos the site actually loads.
# Originals stay in public/projectphotos. Run from the 2027 folder:
#   .venv-dither/bin/python scripts/optimize-photos.py
from pathlib import Path
import re
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public" / "projectphotos"
WEB = ROOT / "public" / "projectphotos-web"
THUMBS = ROOT / "public" / "projectphotos-thumbs"
EXTS = {".png", ".jpg", ".jpeg", ".webp", ".gif", ".avif"}


def safe_stem(name: str) -> str:
    stem = Path(name).stem
    stem = re.sub(r"\s+", "-", stem)
    stem = re.sub(r"[^A-Za-z0-9._-]", "", stem)
    return stem or "photo"


def main() -> None:
    files = sorted(p for p in SRC.rglob("*") if p.is_file() and p.suffix.lower() in EXTS)
    used = {}
    for path in files:
        rel_parent = path.parent.relative_to(SRC)
        web_dir = WEB / rel_parent
        thumb_dir = THUMBS / rel_parent
        web_dir.mkdir(parents=True, exist_ok=True)
        thumb_dir.mkdir(parents=True, exist_ok=True)
        base = safe_stem(path.name)
        key = str(rel_parent / base)
        n = used.get(key, 0)
        used[key] = n + 1
        filename = f"{base}.jpg" if n == 0 else f"{base}-{n}.jpg"
        with Image.open(path) as im:
            im = ImageOps.exif_transpose(im)
            if im.mode != "RGB":
                im = im.convert("RGB")
            display = im.copy()
            display.thumbnail((1600, 1600), Image.Resampling.LANCZOS)
            display.save(web_dir / filename, "JPEG", quality=80, optimize=True, progressive=True)
            thumb = im.copy()
            thumb.thumbnail((480, 480), Image.Resampling.LANCZOS)
            thumb.save(thumb_dir / filename, "JPEG", quality=68, optimize=True, progressive=True)
    print(f"optimized {len(files)} photos")


if __name__ == "__main__":
    main()
