"use client";

import { useEffect, useRef, useState } from "react";
import { celebrateAt, celebrateBig } from "@/lib/celebrate";
import { playChime, playPuff } from "@/lib/sfx";
import { IconSparkle } from "./Icons";
import { Reveal } from "./Reveal";

const CANDLE_COUNT = 3;
const CANDLES = Array.from({ length: CANDLE_COUNT }, (_, index) => index);

export function WishCake() {
  const [blown, setBlown] = useState<boolean[]>(() =>
    Array.from({ length: CANDLE_COUNT }, () => false),
  );
  const remaining = blown.filter((isOut) => !isOut).length;
  const allOut = remaining === 0;
  const previousRemaining = useRef(remaining);
  const grantedRef = useRef<HTMLDivElement>(null);
  const cakeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = previousRemaining.current;
    previousRemaining.current = remaining;
    if (previous > 0 && remaining === 0) {
      playChime(783.99);
      celebrateBig();
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const timer = window.setTimeout(() => {
        grantedRef.current?.scrollIntoView({
          behavior: reduce ? "auto" : "smooth",
          block: "center",
        });
      }, 520);
      return () => window.clearTimeout(timer);
    }
  }, [remaining]);

  const blowCandle = (index: number, button: HTMLButtonElement) => {
    if (blown[index]) return;
    const rect = button.getBoundingClientRect();
    playPuff();
    celebrateAt(rect.left + rect.width / 2, rect.top + 14, 26);
    setBlown((current) => {
      if (current[index]) return current;
      const next = [...current];
      next[index] = true;
      return next;
    });
  };

  const relight = () => {
    playChime(523.25);
    setBlown(Array.from({ length: CANDLE_COUNT }, () => false));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(() => {
      cakeRef.current?.scrollIntoView({
        behavior: reduce ? "auto" : "smooth",
        block: "center",
      });
      cakeRef.current
        ?.querySelector<HTMLButtonElement>(".candle--1")
        ?.focus({ preventScroll: true });
    }, 120);
  };

  return (
    <section id="wish" className="wish section" aria-labelledby="wish-heading">
      <div className="wish__bg" aria-hidden="true">
        <span className="wish__blob wish__blob--one" />
        <span className="wish__blob wish__blob--two" />
        <span className="wish__bit wish__bit--1" />
        <span className="wish__bit wish__bit--2" />
        <span className="wish__bit wish__bit--3" />
        <span className="wish__bit wish__bit--4" />
        <span className="wish__bit wish__bit--5" />
        <span className="wish__bit wish__bit--6" />
        <span className="wish__bit wish__bit--7" />
        <span className="wish__bit wish__bit--8" />
        <span className="wish__bit wish__bit--9" />
        <span className="wish__bit wish__bit--10" />
      </div>

      <div className="section__inner">
        <Reveal className="section-head wish__head">
          <p className="eyebrow eyebrow--center eyebrow--ink">03 — Make a Wish</p>
          <h2 className="section-title wish__title" id="wish-heading">
            Close your eyes and make a <em>wish</em>.
          </h2>
          <p className="section-lede wish__lede">
            Three little flames, one big dream. Tap each candle to blow it out —
            then watch the magic do its thing.
          </p>
        </Reveal>

        <Reveal className="wish__stage" delay={120}>
          <div className="wish__scene">
            <div className={`wish__cake-wrap ${allOut ? "is-wished" : ""}`}>
              <div className="cake" ref={cakeRef}>
                <span className="cake__glow" aria-hidden="true" />

                <div className="cake__candles">
                  {CANDLES.map((index) => {
                    const isOut = blown[index];
                    return (
                      <button
                        key={index}
                        type="button"
                        className={`candle candle--${index + 1} ${isOut ? "is-out" : ""}`}
                        onClick={(event) => blowCandle(index, event.currentTarget)}
                        aria-disabled={isOut || undefined}
                        aria-label={
                          isOut
                            ? `Candle ${index + 1} is blown out`
                            : `Blow out candle ${index + 1}`
                        }
                      >
                        <span className="candle__flame-wrap" aria-hidden="true">
                          <span className="candle__flame" />
                          <span className="candle__smoke" />
                        </span>
                        <span className="candle__wick" aria-hidden="true" />
                        <span className="candle__body" aria-hidden="true" />
                      </button>
                    );
                  })}
                </div>

                <div className="cake__tier cake__tier--top" aria-hidden="true">
                  <span className="cake__berry cake__berry--1" />
                  <span className="cake__berry cake__berry--2" />
                  <span className="cake__berry cake__berry--3" />
                </div>

                <div className="cake__tier cake__tier--bottom" aria-hidden="true">
                  <span className="cake__sprinkle cake__sprinkle--1" />
                  <span className="cake__sprinkle cake__sprinkle--2" />
                  <span className="cake__sprinkle cake__sprinkle--3" />
                  <span className="cake__sprinkle cake__sprinkle--4" />
                  <span className="cake__sprinkle cake__sprinkle--5" />
                  <span className="cake__sprinkle cake__sprinkle--6" />
                  <span className="cake__sprinkle cake__sprinkle--7" />
                  <span className="cake__sprinkle cake__sprinkle--8" />
                </div>

                <div className="cake__plate" aria-hidden="true" />
              </div>

              <span className="cake__spark cake__spark--one" aria-hidden="true">
                ✦
              </span>
              <span className="cake__spark cake__spark--two" aria-hidden="true">
                ✧
              </span>
              <span className="cake__spark cake__spark--three" aria-hidden="true">
                ✦
              </span>
              <span className="cake__spark cake__spark--four" aria-hidden="true">
                ✧
              </span>
            </div>
          </div>

          <div className="wish__status">
            {allOut ? (
              <div className="wish__granted" role="status" ref={grantedRef}>
                <p className="wish__granted-title">Wish granted, Sharifa!</p>
                <p className="wish__granted-copy">
                  May every beautiful thing you asked for find its way to you this year.
                </p>
                <button type="button" className="btn btn--wine wish__relight" onClick={relight}>
                  <IconSparkle width={15} height={15} />
                  <span>Light them again</span>
                </button>
              </div>
            ) : (
              <div className="wish__instruction" role="status">
                <span className="wish__instruction-icon" aria-hidden="true">
                  <span />
                </span>
                <p>
                  <strong>{remaining}</strong>{" "}
                  {remaining === 1 ? "candle" : "candles"} still glowing — tap a flame
                  to blow it out.
                </p>
              </div>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
