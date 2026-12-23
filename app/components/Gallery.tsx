/* eslint-disable @next/next/no-img-element */
"use client";

import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type TouchEvent,
} from "react";
import { createPortal } from "react-dom";
import {
  buildLqip,
  buildSrcSet,
  categoryMeta,
  photoFilters,
  photos,
  type Photo,
  type PhotoFilter,
} from "@/app/data/content";
import {
  IconChevronLeft,
  IconChevronRight,
  IconClose,
  IconExpand,
  IconSparkle,
} from "./Icons";
import { Reveal } from "./Reveal";
import { playChime, playTick } from "@/lib/sfx";

const INITIAL_COUNT = 12;
const LOAD_STEP = 12;

function formatCount(value: number): string {
  return value.toString().padStart(2, "0");
}

type LightboxProps = {
  items: Photo[];
  index: number;
  direction: -1 | 0 | 1;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
};

function Lightbox({
  items,
  index,
  direction,
  onClose,
  onPrev,
  onNext,
}: LightboxProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchRef = useRef<{ x: number; y: number } | null>(null);
  const photo = items[index];
  const total = items.length;

  // Lock page scroll while the viewer is open.
  useEffect(() => {
    document.body.classList.add("is-locked");
    return () => document.body.classList.remove("is-locked");
  }, []);

  // Move focus into the dialog, and restore it when closing.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      previous?.focus?.({ preventScroll: true });
    };
  }, []);

  // Keyboard controls: arrows, escape and a simple tab loop.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key === "ArrowRight") {
        event.preventDefault();
        onNext();
        return;
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        onPrev();
        return;
      }
      if (event.key === "Tab") {
        const nodes = dialogRef.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])',
        );
        if (!nodes || nodes.length === 0) return;
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        const active = document.activeElement;
        if (event.shiftKey && (active === first || !dialogRef.current?.contains(active))) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose, onNext, onPrev]);

  // Quietly preload the neighbouring photos for instant swiping.
  useEffect(() => {
    if (total < 2) return;
    const neighbours = [items[(index + 1) % total], items[(index - 1 + total) % total]];
    neighbours.forEach((item) => {
      const img = new Image();
      img.src = (item.sources[2] ?? item.sources[1] ?? item.sources[0]).url;
    });
  }, [index, items, total]);

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.changedTouches[0];
    touchRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
    const start = touchRef.current;
    touchRef.current = null;
    if (!start) return;
    const touch = event.changedTouches[0];
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) < 46 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
    if (dx < 0) onNext();
    else onPrev();
  };

  const fallback = photo.sources[1] ?? photo.sources[0];

  return (
    <div
      className="lightbox"
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${total}: ${photo.caption}`}
      onClick={(event) => {
        const target = event.target as HTMLElement;
        if (target === event.currentTarget || target.classList.contains("lightbox__backdrop")) {
          onClose();
        }
      }}
    >
      <div className="lightbox__backdrop" aria-hidden="true" />
      <div className="lightbox__shell">
        <div className="lightbox__top">
          <span className="lightbox__brand">
            <IconSparkle width={14} height={14} />
            Memory lane
          </span>
          <button
            ref={closeRef}
            type="button"
            className="lightbox__close"
            onClick={onClose}
            aria-label="Close photo viewer"
          >
            <IconClose width={20} height={20} />
          </button>
        </div>

        <div
          className="lightbox__stage"
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={onPrev}
            aria-label="Previous photo"
          >
            <IconChevronLeft width={22} height={22} />
          </button>

          <figure
            className="lightbox__figure"
            key={photo.slug}
            data-dir={direction === 0 ? "in" : direction > 0 ? "next" : "prev"}
          >
            <img
              src={fallback.url}
              srcSet={buildSrcSet(photo.sources)}
              sizes="(max-width: 900px) 92vw, 82vw"
              width={photo.width}
              height={photo.height}
              alt={photo.alt}
              draggable={false}
              style={{ backgroundImage: buildLqip(photo) }}
            />
          </figure>

          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={onNext}
            aria-label="Next photo"
          >
            <IconChevronRight width={22} height={22} />
          </button>
        </div>

        <div className="lightbox__bar">
          <div className="lightbox__meta" key={`meta-${photo.slug}`}>
            <span className="lightbox__tag">{categoryMeta[photo.category].label}</span>
            <p className="lightbox__caption">{photo.caption}</p>
          </div>
          <div className="lightbox__counter" aria-hidden="true">
            <strong>{formatCount(index + 1)}</strong>
            <span>/</span>
            {formatCount(total)}
          </div>
          <p className="sr-only" aria-live="polite">
            Showing photo {index + 1} of {total}. {photo.alt}
          </p>
        </div>
      </div>
    </div>
  );
}

export function Gallery() {
  const [filter, setFilter] = useState<PhotoFilter>("all");
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [direction, setDirection] = useState<-1 | 0 | 1>(0);

  const filtered = useMemo(
    () => (filter === "all" ? photos : photos.filter((item) => item.category === filter)),
    [filter],
  );
  const displayed = filtered.slice(0, visibleCount);
  const remaining = Math.max(0, filtered.length - displayed.length);
  const activePhoto = activeIndex === null ? null : filtered[activeIndex];

  const changeFilter = (next: PhotoFilter) => {
    if (next === filter) return;
    playTick(580);
    setFilter(next);
    setVisibleCount(INITIAL_COUNT);
    setActiveIndex(null);
  };

  const openPhoto = (photo: Photo) => {
    const index = filtered.findIndex((item) => item.slug === photo.slug);
    if (index < 0) return;
    playTick(720);
    setDirection(0);
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
  }, []);

  const showPrev = useCallback(() => {
    setDirection(-1);
    setActiveIndex((current) =>
      current === null ? current : (current - 1 + filtered.length) % filtered.length,
    );
  }, [filtered.length]);

  const showNext = useCallback(() => {
    setDirection(1);
    setActiveIndex((current) =>
      current === null ? current : (current + 1) % filtered.length,
    );
  }, [filtered.length]);

  const showMore = () => {
    playChime(587.33);
    setVisibleCount((count) => Math.min(filtered.length, count + LOAD_STEP));
  };

  return (
    <section id="memories" className="memories section" aria-labelledby="memories-heading">
      <div className="memories__bg" aria-hidden="true">
        <span className="memories__glow memories__glow--one" />
        <span className="memories__glow memories__glow--two" />
        <span className="memories__script">memories</span>
      </div>

      <div className="section__inner">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--center">01 — Memory Lane</p>
          <h2 className="section-title" id="memories-heading">
            A thousand words couldn&rsquo;t do <em>you</em> justice.
          </h2>
          <p className="section-lede">
            A handful of our favourite frames: the big milestones, the loud laughs,
            and all the golden in-between. Tap any photo to step inside the moment.
          </p>
        </Reveal>

        <Reveal className="gallery__controls" delay={90}>
          <div className="gallery__filters" role="group" aria-label="Filter memories by mood">
            {photoFilters.map((item) => (
              <button
                key={item}
                type="button"
                className={`filter-pill ${filter === item ? "is-active" : ""}`}
                aria-pressed={filter === item}
                onClick={() => changeFilter(item)}
              >
                {categoryMeta[item].label}
              </button>
            ))}
          </div>
          <p className="gallery__count" aria-live="polite">
            Showing <strong>{displayed.length}</strong> of <strong>{filtered.length}</strong>{" "}
            {filtered.length === 1 ? "moment" : "moments"}
          </p>
        </Reveal>

        <div className="memory-grid" key={filter}>
          {displayed.map((photo, index) => (
            <Reveal
              key={photo.slug}
              className="memory-grid__item"
              delay={Math.min(index, 7) * 55}
              variant="up"
            >
              <button
                type="button"
                className="memory-card"
                style={{ aspectRatio: `${photo.width} / ${photo.height}` }}
                onClick={() => openPhoto(photo)}
                aria-label={`Open photo: ${photo.caption}`}
              >
                <img
                  className="memory-card__img"
                  src={photo.sources[1].url}
                  srcSet={buildSrcSet(photo.sources)}
                  sizes="(max-width: 599px) 49vw, (max-width: 1024px) 32vw, 300px"
                  width={photo.width}
                  height={photo.height}
                  alt={photo.alt}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  style={{ backgroundImage: buildLqip(photo) }}
                />
                <span className="memory-card__shade" aria-hidden="true" />
                <span className="memory-card__tag">{categoryMeta[photo.category].short}</span>
                <span className="memory-card__expand" aria-hidden="true">
                  <IconExpand width={15} height={15} />
                </span>
                <span className="memory-card__caption">{photo.caption}</span>
              </button>
            </Reveal>
          ))}
        </div>

        {remaining > 0 ? (
          <div className="gallery__more">
            <button type="button" className="btn btn--ghost" onClick={showMore}>
              <span>Reveal more memories</span>
              <span className="gallery__more-count">+{remaining}</span>
            </button>
          </div>
        ) : (
          <div className="gallery__more">
            <p className="gallery__end">
              <IconSparkle width={13} height={13} aria-hidden="true" />
              And the best is yet to come
              <IconSparkle width={13} height={13} aria-hidden="true" />
            </p>
          </div>
        )}
      </div>

      {activePhoto &&
        activeIndex !== null &&
        typeof document !== "undefined" &&
        createPortal(
          <Lightbox
            items={filtered}
            index={activeIndex}
            direction={direction}
            onClose={closeLightbox}
            onPrev={showPrev}
            onNext={showNext}
          />,
          document.body,
        )}
    </section>
  );
}
