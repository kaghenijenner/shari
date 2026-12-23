/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";
import {
  buildLqip,
  buildSrcSet,
  getPhoto,
  heroSlugs,
} from "@/app/data/content";
import { Countdown } from "./Countdown";
import { IconArrowDown, IconHeartFilled, IconSparkle } from "./Icons";

const STARS: { left: number; top: number; size: number; delay: number; duration: number }[] = [
  { left: 6, top: 18, size: 8, delay: 0.2, duration: 3.8 },
  { left: 13, top: 62, size: 5, delay: 1.4, duration: 4.6 },
  { left: 22, top: 32, size: 4, delay: 2.1, duration: 3.4 },
  { left: 29, top: 8, size: 6, delay: 0.8, duration: 5.2 },
  { left: 36, top: 74, size: 4, delay: 1.9, duration: 4.1 },
  { left: 44, top: 22, size: 7, delay: 2.7, duration: 4.9 },
  { left: 51, top: 91, size: 5, delay: 0.5, duration: 3.9 },
  { left: 58, top: 12, size: 5, delay: 1.2, duration: 4.4 },
  { left: 66, top: 54, size: 8, delay: 2.4, duration: 5.1 },
  { left: 73, top: 28, size: 4, delay: 0.9, duration: 3.6 },
  { left: 81, top: 72, size: 6, delay: 1.7, duration: 4.8 },
  { left: 88, top: 16, size: 5, delay: 2.9, duration: 4.2 },
  { left: 94, top: 46, size: 7, delay: 0.4, duration: 5.4 },
  { left: 9, top: 86, size: 4, delay: 2.2, duration: 4.0 },
  { left: 69, top: 86, size: 5, delay: 3.1, duration: 4.7 },
  { left: 18, top: 44, size: 4, delay: 1.1, duration: 3.7 },
];

export function Hero() {
  const main = getPhoto(heroSlugs.main);
  const secondary = getPhoto(heroSlugs.secondary);
  const tertiary = getPhoto(heroSlugs.tertiary);

  return (
    <section id="home" className="hero" aria-labelledby="hero-heading">
      <div className="hero__bg" aria-hidden="true">
        <span className="hero__glow hero__glow--rose" />
        <span className="hero__glow hero__glow--gold" />
        <span className="hero__glow hero__glow--violet" />
        <span className="hero__watermark">24</span>
        <div className="hero__stars">
          {STARS.map((star, index) => (
            <span
              key={index}
              className="hero__star"
              style={
                {
                  left: `${star.left}%`,
                  top: `${star.top}%`,
                  width: `${star.size}px`,
                  height: `${star.size}px`,
                  animationDelay: `${star.delay}s`,
                  animationDuration: `${star.duration}s`,
                } satisfies CSSProperties
              }
            />
          ))}
        </div>
      </div>

      <div className="hero__inner">
        <div className="hero__copy">
          <p className="eyebrow hero-anim hero-anim--1">
            December 24 · A celebration of you
          </p>

          <h1 className="hero__title" id="hero-heading" tabIndex={-1}>
            <span className="hero__script-wrap hero-anim hero-anim--2">
              <span className="hero__script">Happy Birthday,</span>
            </span>
            <span className="hero__name-wrap hero-anim hero-anim--3">
              <span className="hero__name gold-text">Sharifa</span>
            </span>
          </h1>

          <p className="hero__lede hero-anim hero-anim--4">
            To the woman who puts so much love into celebrating everyone else&rsquo;s
            birthday — and always orders my drink whenever we&rsquo;re out. May this
            year be your brightest, boldest, most beautiful chapter yet.
          </p>

          <div className="hero__actions hero-anim hero-anim--5">
            <a href="#memories" className="btn btn--gold">
              <span>Explore your memories</span>
              <IconArrowDown width={17} height={17} />
            </a>
            <a href="#wish" className="btn btn--ghost">
              <IconSparkle width={15} height={15} />
              <span>Make a wish</span>
            </a>
          </div>

          <div className="hero__countdown hero-anim hero-anim--6">
            <Countdown />
          </div>
        </div>

        <div className="hero__visual hero-anim hero-anim--visual">
          <span className="hero__orbit hero__orbit--outer" aria-hidden="true">
            <IconSparkle width={16} height={16} />
          </span>
          <span className="hero__orbit hero__orbit--inner" aria-hidden="true" />

          <figure className="hero-card hero-card--main">
            <div className="hero-card__frame">
              <img
                src={main.sources[1].url}
                srcSet={buildSrcSet(main.sources)}
                sizes="(max-width: 899px) 56vw, 360px"
                width={main.width}
                height={main.height}
                alt={main.alt}
                fetchPriority="high"
                decoding="async"
                style={{ backgroundImage: buildLqip(main) }}
              />
            </div>
            <span className="hero__seal" aria-hidden="true">
              <span className="hero__seal-small">Dec</span>
              <strong className="hero__seal-big">24</strong>
              <span className="hero__seal-star">✦</span>
            </span>
          </figure>

          <figure className="hero-card hero-card--secondary">
            <img
              src={secondary.sources[1].url}
              srcSet={buildSrcSet(secondary.sources)}
              sizes="(max-width: 899px) 34vw, 220px"
              width={secondary.width}
              height={secondary.height}
              alt={secondary.alt}
              decoding="async"
              style={{ backgroundImage: buildLqip(secondary) }}
            />
            <figcaption>
              sweetest company
              <IconHeartFilled width={13} height={13} aria-hidden="true" />
            </figcaption>
          </figure>

          <figure className="hero-card hero-card--tertiary">
            <img
              src={tertiary.sources[1].url}
              srcSet={buildSrcSet(tertiary.sources)}
              sizes="(max-width: 899px) 30vw, 200px"
              width={tertiary.width}
              height={tertiary.height}
              alt={tertiary.alt}
              decoding="async"
              style={{ backgroundImage: buildLqip(tertiary) }}
            />
          </figure>

          <span className="hero__sticker" aria-hidden="true">
            main character energy <span>✦</span>
          </span>

          <span className="hero__twinkle hero__twinkle--one" aria-hidden="true">
            ✦
          </span>
          <span className="hero__twinkle hero__twinkle--two" aria-hidden="true">
            ✧
          </span>
          <span className="hero__twinkle hero__twinkle--three" aria-hidden="true">
            ✦
          </span>
        </div>
      </div>

      <a href="#memories" className="hero__scroll" aria-label="Scroll to memory lane">
        <span>Scroll to explore</span>
        <i aria-hidden="true">
          <IconArrowDown width={15} height={15} />
        </i>
      </a>
    </section>
  );
}
