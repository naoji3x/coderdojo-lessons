from __future__ import annotations

from pathlib import Path

import cv2
import numpy as np
from PIL import Image
from rembg import new_session, remove


SRC_DIR = Path("assets/images")
OUT_DIR = Path("assets/images/dog")


def dog_color_support(rgb: np.ndarray) -> np.ndarray | None:
    hsv = cv2.cvtColor(rgb, cv2.COLOR_RGB2HSV)
    h, s, v = cv2.split(hsv)

    seed = (h >= 2) & (h <= 30) & (s >= 28) & (s <= 190) & (v >= 90)
    seed = cv2.morphologyEx(seed.astype(np.uint8) * 255, cv2.MORPH_OPEN, np.ones((5, 5), np.uint8))
    count, labels, stats, _ = cv2.connectedComponentsWithStats(seed, 8)
    if count <= 1:
        return None

    label = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
    dog_seed = labels == label
    wide = cv2.dilate(dog_seed.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (17, 17)), iterations=5) > 0
    tight = cv2.dilate(dog_seed.astype(np.uint8), cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)), iterations=2) > 0

    colored = (h >= 0) & (h <= 34) & (s >= 8) & (s <= 195) & (v >= 65)
    pale = (h >= 4) & (h <= 38) & (s >= 6) & (s <= 105) & (v >= 125)
    white = (s <= 45) & (v >= 168)
    not_green = ~((h >= 30) & (h <= 110) & (s >= 12))
    not_black = v >= 55

    return (((colored | pale) & wide) | (white & tight)) & not_green & not_black


def crop_largest_foreground(rgba: np.ndarray) -> np.ndarray:
    alpha = rgba[:, :, 3]
    mask = (alpha > 24).astype(np.uint8) * 255
    mask = cv2.morphologyEx(mask, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8))

    count, labels, stats, _ = cv2.connectedComponentsWithStats(mask, 8)
    if count <= 1:
        raise ValueError("no foreground")

    label = 1 + np.argmax(stats[1:, cv2.CC_STAT_AREA])
    keep = labels == label

    ys, xs = np.where(keep)
    h, w = alpha.shape
    x1, x2 = xs.min(), xs.max()
    y1, y2 = ys.min(), ys.max()
    pad = 12
    x1 = max(0, x1 - pad)
    x2 = min(w - 1, x2 + pad)
    y1 = max(0, y1 - pad)
    y2 = min(h - 1, y2 + pad)

    cleaned = np.zeros_like(rgba)
    cleaned[:, :, :3] = rgba[:, :, :3]
    cleaned[:, :, 3] = np.where(keep, alpha, 0).astype(np.uint8)
    return cleaned[y1 : y2 + 1, x1 : x2 + 1]


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    session = new_session("u2net")
    written = 0

    for src in sorted(SRC_DIR.glob("dog_*.jpg")):
        try:
            image = Image.open(src).convert("RGBA")
            removed = remove(image, session=session)
            rgba = np.array(removed)
            support = dog_color_support(np.array(image.convert("RGB")))
            if support is not None:
                supported = rgba.copy()
                supported[:, :, 3] = np.where(support, supported[:, :, 3], 0).astype(np.uint8)
                try:
                    cropped = crop_largest_foreground(supported)
                except ValueError:
                    cropped = crop_largest_foreground(rgba)
            else:
                cropped = crop_largest_foreground(rgba)
        except Exception as error:
            print(f"skip {src.name}: {error}")
            continue

        out = OUT_DIR / f"{src.stem}.png"
        Image.fromarray(cropped).save(out)
        written += 1

    print(f"wrote {written} images to {OUT_DIR}")


if __name__ == "__main__":
    main()
