# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- A full birthday celebration experience from Maxim for Sharifa (December 24): a gift-opening intro, animated hero with live countdown, memory gallery, portrait film reel, interactive wish cake, wax-sealed letter, and celebratory footer.
- Memory gallery with mood filters, keyboard- and swipe-friendly lightbox, lazy-loaded responsive photos, and "reveal more" loading.
- Film reel with two portrait films, custom posters, on-demand playback, and progress indicator; background music pauses during a film and resumes afterwards.
- Interactive birthday cake with three blow-out candles, smoke wisps, confetti, a wish-granted moment, and a relight option.
- Personalised letter and copy from Maxim, celebrating how Sharifa puts her heart into everyone else's birthday and always orders his drink when they are out.
- Original looping music-box soundtrack with a header music toggle and equalizer, plus soft chime, tick, and candle-puff sound effects.
- Playful touches throughout: confetti bursts, sparkle pointer trail, animated marquee, floating collage, sticky mobile dock, desktop navigation, and scroll progress bar.
- Reduced-motion support, visible focus states, keyboard navigation, and screen-reader announcements for key interactions.
- Self-hosted Playfair Display, Manrope, and Great Vibes fonts, updated page metadata, and a custom birthday favicon.
- A custom 1200×630 social share image and Open Graph/Twitter metadata for link previews.
- Vercel Web Analytics and Speed Insights on Vercel deployments, wrapped in Suspense so the site stays statically prerendered under Cache Components.

### Changed

- Replaced the starter home page and layout with the Sharifa birthday experience and a mobile-first responsive visual system.

### Removed

- Removed the default starter home content and starter favicon.

## [0.1.0] - 2026-12-23

### Added

- Initial Next.js 16.5 application scaffold with React 19 and Tailwind CSS 4.
- App Router layout (`app/layout.tsx`) with Geist fonts and global styles.
- Starter home page (`app/page.tsx`).
- TypeScript, ESLint, and Turbopack configuration.
- `package.json` with Next.js, React, and Tailwind dependencies, managed with Bun.
