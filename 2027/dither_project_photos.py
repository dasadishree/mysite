# script to dither photos autmatedly isntead of manually using ditherit.com
from pathlib import Path
import numpy as np
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "public" / "projectphotos"
DEST = ROOT / "public" / "projectphotos-dithered"
SUPPORTED = {".jpg", ".jpeg", ".png", ".webp", ".bmp"}

BAYER = np.array([
    [8, 136, 40, 168],
    [200, 72, 232, 104],
    [56, 184, 24, 152], 
    [248, 120, 216, 88],
], dtype=np.int16)

def rgb_to_oklab(rgb):
    rgb = np.asarray(rgb, dtype=np.float64) / 255.0
    linear = np.where(
        rgb<=0.04045,
        rgb/12.92,
        ((rgb+0.055) / 1.055) ** 2.4
    )
    r, g, b = linear[..., 0], linear[..., 1], linear[..., 2]
    l = 0.4122214708*r + 0.5363325363*g + 0.0514459929*b
    m = 0.2119034982*r + 0.6806995451*g + 0.1073969566*b
    s = 0.0883024619*r + 0.2817188376*g + 0.6299787005*b
    l_, m_, s_ = np.cbrt(l), np.cbrt(m), np.cbrt(s)
    return np.stack((
        0.2104542553*l_ + 0.7936177850*m_ - 0.0040720468*s_,
        1.9779984951*l_ - 2.4285922050*m_ + 0.4505937099*s_,
        0.0259040371*l_ + 0.7827717662*m_ - 0.8086757660*s_
    ), axis=-1)

def make_popularity_palette(image, count=32):
    sample = image.copy()
    sample.thumbnail((256, 256), Image.Resampling.LANCZ0S)
    rgba = np.asarray(sample.convert("RGBA"), dtype=np.uint8)
    pixels = rgba.reshape(-1, 4)
    pixels = pixels[pixels[:, 3] > 127, :3]
    if len(pixels) == 0:
        return np.array([[0,0,0],[255,255,255]], dtype=np.uint8)
    keys = ((pixels[:, 0] >> 3) << 10) | ((pixels[:, 1] >> 3) << 5) | (pixels[:, 2] >> 3)
    counts = np.bincount(keys, minlength=32768)
    sums=np.stack([
        np.bincount(keys, weights=pixels[:, channel], minlength=32768)
        for channel in range(3)
    ], axis=1)
    occupied=np.flatnonzero(counts)
    bins=sums[occupied]/counts[occupied, None]
    weights=counts[occupied]
    order=np.argsort(-weights, kind="stable")
    bins=bins[order]
    weights=weights[order]
    labs=rgb_to_oklab(bins)
    picked=[]
    min_dist = 0.08
    while len(picked) < count and len(picked) < len(bins):
        min_dist_sq = min_dist * min_dist
        for i in range(len(bins)):
            if len(picked) >= count:
                break
            if i in picked:
                continue
            if all(np.sum((labs[i] - labs[j])**2) >= min_dist_sq for j in picked):
                picked.append(i)
        min_dist /= 2
        if min_dist < 1e-4:
            break
    palette=np.rint(bins[picked]).clip(0,255).astype(np.uint8)
    palette=np.unique(palette, axis=0)
    lightness=rgb_to_oklab(palette)[:, 0]
    return palette[np.argsort(lightness, kind="stable")]

def bayer_dither(image, palette):
    rgba=np.asarray(image.convert("RGBA"), dtype=np.uint8).copy()
    height, width = rgba.shape[:2]
    x_thresholds = BAYER[np.arrange(height)[:, None] % 4, np.arrange(width)[None, :] % 4]
    for y in range(height):
        rgb = rgba[y, :, :3].astype(np.int16)
        adjusted = np.clip(rgb + 128 - x_thresholds[y, :, None], 0, 255)
        distances = ((adjusted[:, None, :] - palette[None, :, :].astype(np.int16)) ** 2).sum(axis=2)
        nearest=palette[np.argmin(distances, axis=1)]
        opaque=rgba[y, :, 3] > 0
        rgba[y, opaque, :3] = nearest[opaque]
    return Image.fromarray(rgba, "RGBA")

def main():
    if not SOURCE.exists():
        raise SystemExit(f"Couldn't find input folder: {SOURCE}")
    files = sorted(
        p for p in SOURCE.rglob("*")
        if p.is_file() and p.suffix.lower() in SUPPORTED
    )
    if not files:
        raise SystemExit(f"No supported images found in {SOURCE}")
    print(f"Found {len(files)} images.")
    for index, source_path in enumerate(files, start=1):
        relative = source_path.relative_to(SOURCE)
        destination = DEST / relative
        destination.parent.mkdir(parents=True, exist_ok=True)

        try:
            with Image.open(source_path) as opened:
                original = ImageOps.exif_transpose(opened).convert("RGBA")
                palette = make_popularity_palette(original, 32)
                result = bayer_dither(original, palette)
                suffix = destination.suffix.lower()
                if suffix in {".jpg", ".jpeg"}:
                    result.convert("RGB").save(destination, quality=95, optimize=True)
                elif suffix == ".webp":
                    result.save(destination, quality=95, method=6)
                else:
                    result.save(destination, optimize=True)
            print(f"[{index}/{len(files)}] {relative}")
        except Exception as error:
            print(f"[SKIPPED] {relative}: {error}")
    print(f"\nFinished. Dithered images are in:\n{DEST}")

if __name__ == "__main__":
    main()