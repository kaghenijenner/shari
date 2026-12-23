# Sharifa's Birthday

A candle-lit, mobile-first birthday celebration from Maxim for Sharifa on **December 24** — built with Next.js 16, React 19, TypeScript, and Tailwind CSS 4. No animation or audio libraries: all motion, confetti, and sound effects are hand-built.

## The experience

- **Gift-opening intro** with a confetti pop and original music-box soundtrack.
- **Hero** with a live countdown to December 24 (East Africa Time, UTC+3) and a floating photo collage.
- **Memory lane** — 27 curated photos with mood filters, lazy “reveal more” loading, and a keyboard- and swipe-friendly lightbox.
- **Film reel** — two portrait films with custom posters, progress bars, and automatic music ducking.
- **Make a wish** — an interactive cake with three candles to blow out, smoke wisps, confetti, and a relight option.
- **A letter for you** — a wax-sealed envelope that opens into a personal note.
- **Extras** — music toggle, mobile dock, desktop navigation, scroll progress, sparkle pointer trail, share/replay actions, reduced-motion support, and a social share image.

## Getting started

```bash
bun install
bun dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
bun run lint      # ESLint
bun run build     # production build
bun run start     # serve the production build
bun run media     # rebuild optimized photos, posters, and films from public/images + public/videos
bun run music     # re-synthesize public/sounds/birthday-dreams.mp3 (needs numpy + ffmpeg)
```

`bun run media` reads the original files in `public/images/` and `public/videos/` without changing them, and writes browser-friendly derivatives to `public/media/` plus `app/data/media.json`. Pick different photos, captions, or videos in `scripts/prepare_media.py`.

## Where things live

| What | Where |
| --- | --- |
| Page composition | `app/page.tsx`, `app/components/BirthdayExperience.tsx` |
| Sections | `app/components/` (`Hero`, `Gallery`, `VideoReel`, `WishCake`, `Letter`, `SiteFooter`, `Intro`, `Chrome`) |
| Styles | `app/globals.css` + `app/styles/*.css` |
| Copy, captions, filters | `app/components/*`, `scripts/prepare_media.py`, `app/data/media.json` |
| Optimized media | `public/media/` (generated) |
| Soundtrack and SFX | `public/sounds/birthday-dreams.mp3`, `app/lib/sfx.ts`, `app/lib/celebrate.ts` |
| Fonts | `app/fonts/` (self-hosted Playfair Display, Manrope, Great Vibes) |

## Deploying

Set `NEXT_PUBLIC_SITE_URL` to the public site origin at build time so canonical and social-share URLs resolve to your domain:

```bash
NEXT_PUBLIC_SITE_URL=https://your-domain.example bun run build
```

The soundtrack in `public/sounds/` is synthesized from scratch by `scripts/make_music.py`; no third-party recordings are used. All original photos and videos remain in `public/images/` and `public/videos/`.
