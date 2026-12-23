#!/usr/bin/env python3
"""Build web-ready photos, posters and videos for Sharifa's birthday site.

Source files stay untouched in public/images and public/videos. Everything the
site actually serves is written to public/media and described in
app/data/media.json so the UI has exact dimensions and responsive sources.
"""

from __future__ import annotations

import base64
import io
import json
import shutil
import subprocess
import tempfile
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parent.parent
IMAGES_DIR = ROOT / "public" / "images"
VIDEOS_DIR = ROOT / "public" / "videos"
OUT_DIR = ROOT / "public" / "media"
DATA_FILE = ROOT / "app" / "data" / "media.json"

PHOTO_WIDTHS = (480, 960, 1600)
POSTER_WIDTHS = (480, 960)
PHOTO_QUALITY = {480: 78, 960: 80, 1600: 82}

# The order here is the order of the "All" filter: portraits and landscapes
# are mixed so the masonry grid feels balanced from the first screen.
PHOTOS = [
    # slug, source stem, category, caption, alt
    ("cake-besties", "IMG_6540", "squad", "Cake tastes better with your people.", "Three friends sharing a warm smile behind a birthday cake at a bright cafe."),
    ("grad-trio", "e718b084-50cc-4d32-be9d-7d9066275ab1", "big-days", "Caps off to the graduate!", "Three graduates in royal blue and white gowns smiling together on graduation day."),
    ("globe-girls", "IMG_7811", "squad", "Golden hour with the girls.", "Three friends in colourful outfits smiling and posing in front of a glowing globe backdrop."),
    ("squad-goals", "IMG_7815", "squad", "The whole squad, one frame.", "A big group of friends posing together in front of a painted globe wall."),
    ("mirror-selfie", "IMG_0638", "candid", "Mirror, mirror, best day ever.", "A playful mirror selfie of friends squeezed together during a day out."),
    ("grad-handshake", "IMG_5143", "big-days", "That congratulatory handshake.", "A graduate in a blush hijab and brown abaya laughing through a handshake with a young man in a suit."),
    ("cake-laughs", "IMG_6144", "squad", "Laughing until our cheeks hurt.", "Three friends laughing joyfully at a cafe table with a cake and a bright orange gift box."),
    ("globe-lean", "IMG_7822", "squad", "Leaning in for the good stuff.", "Four friends leaning together and smiling in front of a colourful globe mural."),
    ("surprise-selfie", "IMG_6315", "squad", "Surprises look good on you.", "A group of friends taking a lively selfie in a hallway while holding a gift box."),
    ("grad-playful", "IMG_5196", "big-days", "Scholars and smiles.", "Three graduates in blue and white gowns sharing a playful laugh outdoors."),
    ("globe-trio", "IMG_1647", "squad", "Three of a kind.", "Three friends posing close together in front of a globe backdrop, all smiles."),
    ("squad-outside", "IMG_7824", "squad", "Outside plans, inside jokes.", "A group of friends huddled together outdoors in front of the globe wall."),
    ("globe-four", "IMG_7810", "squad", "A little chaos, a lot of love.", "Four friends leaning into the camera with playful expressions in front of the globe wall."),
    ("pose-queen", "IMG_5140", "candid", "Strike a pose!", "A woman in a blush hijab and flowing brown abaya sharing a playful pose with a friend."),
    ("framed-friends", "67bee10c-7eb1-4beb-9edf-06060d207621", "squad", "Framed by friendship.", "Five friends standing arm in arm in front of a modern building on a bright day."),
    ("handshake-laugh", "IMG_5145", "candid", "Pure, unfiltered celebration.", "A woman in a blush hijab shaking hands with a smiling young man in a sharp suit."),
    ("grad-classic", "8708ffe6-2d9d-490c-8e3e-0604a5f1841e", "big-days", "A milestone worth framing.", "Graduates in vivid blue and white gowns posing confidently for a graduation portrait."),
    ("globe-crew", "IMG_1637", "squad", "A group chat come to life.", "A large group of friends posing shoulder to shoulder in front of a globe backdrop."),
    ("cafe-candid", "IMG_6137", "squad", "Candid, joyful, unmistakably us.", "Three friends in colourful hijabs laughing candidly at a cafe table with cake and a gift box."),
    ("grad-family", "IMG_2476", "big-days", "Proud faces, full hearts.", "A graduate in a blue gown posing with two beaming family members."),
    ("cake-sweet", "IMG_6532", "squad", "Sweet moments, sweeter company.", "Three friends sitting close with a birthday cake at a cafe."),
    ("globe-hug", "IMG_7823", "squad", "So many reasons to smile.", "A large group of friends standing closely together in front of the globe wall."),
    ("hallway-selfie", "IMG_6312", "candid", "Gift in hand, friends in frame.", "A cheerful group selfie in a hallway, with friends making playful faces around a gift box."),
    ("close-knit", "IMG_1648", "squad", "Close together, always.", "Friends squeezing in for a close, happy group photo in front of the globe backdrop."),
    ("grad-elegant", "IMG_5142", "big-days", "Elegance with a side of joy.", "A woman in a blush hijab and brown abaya standing beside a friend in a dark suit, both smiling."),
    ("globe-everyone", "IMG_7819", "squad", "The more, the merrier.", "A cheerful group of friends posing together in front of a globe mural with yellow accents."),
    ("grad-cheers", "IMG_5146", "big-days", "Moments worth celebrating.", "A woman in a blush hijab and a young man in a suit smiling during a celebratory handshake."),
]

# slug, source filename, title, subtitle, poster timestamp (seconds), crop top bias
VIDEOS = [
    ("golden-hour", "IMG_1642.MOV", "Golden Hour, Full Hearts", "The squad, the globe, and a whole lot of joy.", 3.4, 0.5),
    ("twirl-and-shine", "IMG_5301.MOV", "Twirl & Shine", "A little spin, a lot of grace, all main-character energy.", 0.5, 0.45),
]

HERO = {
    "main": "globe-girls",
    "secondary": "cake-besties",
    "tertiary": "grad-playful",
}


def find_image(stem: str) -> Path:
    matches = [p for p in IMAGES_DIR.iterdir() if p.stem.lower() == stem.lower()]
    if not matches:
        raise FileNotFoundError(f"No source image for {stem}")
    return matches[0]


def load_oriented(path: Path) -> Image.Image:
    if path.suffix.lower() == ".heic":
        tmp = Path(tempfile.mkdtemp(prefix="shari-heic-")) / "frame.jpg"
        try:
            subprocess.run(["heif-convert", "-q", "95", str(path), str(tmp)], check=True, capture_output=True)
            img = Image.open(tmp)
            img.load()
        finally:
            shutil.rmtree(tmp.parent, ignore_errors=True)
    else:
        img = Image.open(path)
        img.load()
    img = ImageOps.exif_transpose(img)
    if img.mode in ("RGBA", "LA", "P"):
        background = Image.new("RGB", img.size, (255, 245, 233))
        rgba = img.convert("RGBA")
        background.paste(rgba, mask=rgba.getchannel("A"))
        img = background
    return img.convert("RGB")


def resize_width(img: Image.Image, width: int) -> Image.Image:
    if img.width <= width:
        return img.copy()
    height = round(img.height * width / img.width)
    return img.resize((width, height), Image.Resampling.LANCZOS)


def make_lqip(img: Image.Image) -> str:
    tiny = resize_width(img, 24)
    buffer = io.BytesIO()
    tiny.save(buffer, "WEBP", quality=38, method=4)
    return "data:image/webp;base64," + base64.b64encode(buffer.getvalue()).decode("ascii")


def build_photos() -> list[dict]:
    photos_dir = OUT_DIR / "photos"
    photos_dir.mkdir(parents=True, exist_ok=True)
    records = []
    for slug, stem, category, caption, alt in PHOTOS:
        source = find_image(stem)
        img = load_oriented(source)
        sources = []
        base_width = base_height = 0
        for width in PHOTO_WIDTHS:
            resized = resize_width(img, width)
            out = photos_dir / f"{slug}-{width}.webp"
            resized.save(out, "WEBP", quality=PHOTO_QUALITY[width], method=6)
            sources.append({"width": resized.width, "height": resized.height, "url": f"/media/photos/{out.name}"})
            if width == 1600 or (resized.width < 1600 and width == PHOTO_WIDTHS[-1]):
                base_width, base_height = resized.width, resized.height
        # If the original is smaller than 1600, the final source is the true base size.
        base_width, base_height = sources[-1]["width"], sources[-1]["height"]
        records.append({
            "slug": slug,
            "category": category,
            "caption": caption,
            "alt": alt,
            "width": base_width,
            "height": base_height,
            "lqip": make_lqip(img),
            "sources": sources,
        })
        print(f"photo  {slug:<18} {img.width}x{img.height} -> {base_width}x{base_height}")
    return records


def run(cmd: list[str]) -> None:
    subprocess.run(cmd, check=True)


def build_videos() -> list[dict]:
    videos_out = OUT_DIR / "videos"
    posters_out = OUT_DIR / "posters"
    videos_out.mkdir(parents=True, exist_ok=True)
    posters_out.mkdir(parents=True, exist_ok=True)
    records = []
    for slug, filename, title, subtitle, poster_time, top_bias in VIDEOS:
        source = VIDEOS_DIR / filename
        if not source.exists():
            raise FileNotFoundError(source)
        target = videos_out / f"{slug}.mp4"
        # Re-encode HEVC / rotated / phone videos into widely compatible H.264.
        run([
            "ffmpeg", "-y", "-v", "error", "-i", str(source),
            "-map", "0:v:0", "-map", "0:a:0?",
            "-vf", "scale=-2:960,fps=30",
            "-c:v", "libx264", "-preset", "slow", "-crf", "28",
            "-profile:v", "high", "-level", "4.0", "-pix_fmt", "yuv420p",
            "-c:a", "aac", "-b:a", "96k", "-ac", "2",
            "-movflags", "+faststart", str(target),
        ])
        probe = json.loads(subprocess.check_output([
            "ffprobe", "-v", "error", "-select_streams", "v:0",
            "-show_entries", "stream=width,height:format=duration",
            "-of", "json", str(target),
        ]))
        vw = int(probe["streams"][0]["width"])
        vh = int(probe["streams"][0]["height"])
        duration = float(probe["format"]["duration"])

        # Grab a clean 9:16 poster at the chosen moment.
        raw_frame = Path(tempfile.mkdtemp(prefix="shari-poster-")) / "frame.png"
        try:
            run([
                "ffmpeg", "-y", "-v", "error", "-ss", str(poster_time), "-i", str(target),
                "-frames:v", "1", str(raw_frame),
            ])
            frame = Image.open(raw_frame).convert("RGB")
        finally:
            shutil.rmtree(raw_frame.parent, ignore_errors=True)

        target_ratio = 9 / 16
        crop_h = round(frame.width / target_ratio)
        if crop_h <= frame.height:
            max_top = frame.height - crop_h
            top = round(max_top * top_bias)
            frame = frame.crop((0, top, frame.width, top + crop_h))
        else:
            crop_w = round(frame.height * target_ratio)
            left = (frame.width - crop_w) // 2
            frame = frame.crop((left, 0, left + crop_w, frame.height))
        sources = []
        for width in POSTER_WIDTHS:
            resized = resize_width(frame, width)
            out = posters_out / f"{slug}-{width}.webp"
            resized.save(out, "WEBP", quality=80, method=6)
            sources.append({"width": resized.width, "height": resized.height, "url": f"/media/posters/{out.name}"})
        size_mb = target.stat().st_size / (1024 * 1024)
        records.append({
            "slug": slug,
            "title": title,
            "subtitle": subtitle,
            "duration": round(duration, 2),
            "durationLabel": f"0:{round(duration)}" if duration < 59.5 else f"{int(duration // 60)}:{round(duration % 60):02d}",
            "width": vw,
            "height": vh,
            "lqip": make_lqip(frame),
            "posterSources": sources,
            "src": f"/media/videos/{target.name}",
        })
        print(f"video  {slug:<18} {vw}x{vh} {duration:.1f}s {size_mb:.2f} MB")

    # Keep generated video/poster folders in sync when a source clip is removed.
    expected_videos = {f"{slug}.mp4" for slug, *_ in VIDEOS}
    expected_posters = {f"{slug}-{width}.webp" for slug, *_ in VIDEOS for width in POSTER_WIDTHS}
    for folder, expected in ((videos_out, expected_videos), (posters_out, expected_posters)):
        for child in folder.iterdir():
            if child.is_file() and child.name not in expected:
                child.unlink()
                print(f"removed stale {child.relative_to(ROOT)}")
    return records


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    photos = build_photos()
    videos = build_videos()
    DATA_FILE.parent.mkdir(parents=True, exist_ok=True)
    DATA_FILE.write_text(json.dumps({"photos": photos, "videos": videos, "hero": HERO}, indent=2) + "\n")
    print(f"wrote {DATA_FILE.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
