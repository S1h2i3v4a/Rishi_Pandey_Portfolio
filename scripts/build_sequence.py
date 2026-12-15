import json
import os
import re
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path
from PIL import Image

ROOT = Path(r"c:\Users\Shivam Keshari\OneDrive\Desktop\Rishi 3D")
SRC_DIR = ROOT / "Rishi"
OUT_DIR = ROOT / "public" / "sequence"

TILE_W = 960
TILE_H = 540
GRID = 2
SHEET_W = TILE_W * GRID
SHEET_H = TILE_H * GRID


def numeric_key(path: Path) -> int:
    m = re.search(r"-(\d+)\.jpg$", path.name, re.IGNORECASE)
    return int(m.group(1)) if m else 0


def build_sheet(task):
    sheet_idx, frame_paths = task
    sheet = Image.new("RGB", (SHEET_W, SHEET_H), (3, 5, 10))
    coords = []
    for slot, fp in enumerate(frame_paths):
        col = slot % GRID
        row = slot // GRID
        x = col * TILE_W
        y = row * TILE_H
        with Image.open(fp) as im:
            resized = im.convert("RGB").resize((TILE_W, TILE_H), Image.Resampling.LANCZOS)
            sheet.paste(resized, (x, y))
        coords.append((x, y))
    out_path = OUT_DIR / f"sheet_{sheet_idx:03d}.webp"
    sheet.save(out_path, "WEBP", quality=78, method=4)
    return sheet_idx, coords


def main():
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    frames = sorted(SRC_DIR.glob("*.jpg"), key=numeric_key)
    total = len(frames)
    if total == 0:
        raise RuntimeError(f"No JPG frames found in {SRC_DIR}")

    # Save crisp hero_poster.webp from Frame 0
    with Image.open(frames[0]) as hero_im:
        hero_im.convert("RGB").resize((1280, 720), Image.Resampling.LANCZOS).save(
            OUT_DIR / "hero_poster.webp", "WEBP", quality=85, method=4
        )

    tasks = []
    for s_idx in range(0, (total + 3) // 4):
        chunk = frames[s_idx * 4 : s_idx * 4 + 4]
        tasks.append((s_idx, chunk))

    frame_map = [None] * total
    workers = min(8, os.cpu_count() or 4)
    with ProcessPoolExecutor(max_workers=workers) as ex:
        futures = [ex.submit(build_sheet, t) for t in tasks]
        for fut in as_completed(futures):
            s_idx, coords = fut.result()
            for slot, (x, y) in enumerate(coords):
                frame_idx = s_idx * 4 + slot
                frame_map[frame_idx] = {"s": s_idx, "x": x, "y": y}

    manifest = {
        "totalFrames": total,
        "tileWidth": TILE_W,
        "tileHeight": TILE_H,
        "sheetWidth": SHEET_W,
        "sheetHeight": SHEET_H,
        "grid": GRID,
        "sheetPattern": "/sequence/sheet_{index}.webp",
        "poster": "/sequence/hero_poster.webp",
        "frames": frame_map,
    }
    with open(OUT_DIR / "manifest.json", "w", encoding="utf-8") as f:
        json.dump(manifest, f, separators=(",", ":"))

    print(f"Generated {len(tasks)} sheets and manifest for {total} frames.")


if __name__ == "__main__":
    main()
