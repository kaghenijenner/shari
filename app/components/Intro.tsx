"use client";

import { useEffect, useRef, useState } from "react";
import { IconGift, IconSparkle } from "./Icons";
import { fireConfetti } from "@/lib/celebrate";
import { playChime } from "@/lib/sfx";

type IntroProps = {
  /** Called the moment the visitor opens the gift. */
  onOpen: () => void;
  /** Called after the exit animation has finished. */
  onExited: () => void;
};

export function Intro({ onOpen, onExited }: IntroProps) {
  const [leaving, setLeaving] = useState(false);
  const openButtonRef = useRef<HTMLButtonElement>(null);
  const exitingRef = useRef(false);

  useEffect(() => {
    const button = openButtonRef.current;
    if (button) button.focus({ preventScroll: true });
  }, []);

  const handleOpen = () => {
    if (exitingRef.current) return;
    exitingRef.current = true;
    setLeaving(true);

    const rect = openButtonRef.current?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

    playChime(523.25);
    fireConfetti({
      x,
      y,
      count: window.innerWidth < 640 ? 34 : 50,
      angle: -90,
      spread: 110,
      power: 15,
      scalar: 0.85,
    });
    onOpen();

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.setTimeout(onExited, reduce ? 120 : 1050);
  };

  return (
    <div
      className={`intro ${leaving ? "is-leaving" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="intro-name"
      aria-describedby="intro-desc"
    >
      <div className="intro__bg" aria-hidden="true">
        <span className="intro__orb intro__orb--one" />
        <span className="intro__orb intro__orb--two" />
        <span className="intro__orb intro__orb--three" />
        <span className="intro__beam" />
        <span className="intro__star intro__star--1">✦</span>
        <span className="intro__star intro__star--2">✧</span>
        <span className="intro__star intro__star--3">✦</span>
        <span className="intro__star intro__star--4">✧</span>
        <span className="intro__star intro__star--5">✦</span>
        <span className="intro__star intro__star--6">✧</span>
      </div>

      <div className="intro__content">
        <p className="intro__kicker">
          <span>December 24</span>
          <span className="intro__kicker-dot" aria-hidden="true" />
          <span>A little something from Maxim for</span>
        </p>

        <p className="intro__name" id="intro-name">
          Sharifa
        </p>

        <div className="gift" aria-hidden="true">
          <span className="gift__halo" />
          <div className="gift__box">
            <span className="gift__ribbon-v" />
            <span className="gift__ribbon-h" />
            <span className="gift__shine" />
          </div>
          <div className="gift__lid">
            <span className="gift__lid-ribbon" />
            <span className="gift__bow">
              <span className="gift__loop gift__loop--left" />
              <span className="gift__loop gift__loop--right" />
              <span className="gift__knot" />
            </span>
          </div>
          <span className="gift__spark gift__spark--one">✦</span>
          <span className="gift__spark gift__spark--two">✧</span>
          <span className="gift__spark gift__spark--three">✦</span>
          <span className="gift__spark gift__spark--four">✧</span>
        </div>

        <p className="intro__desc" id="intro-desc">
          A tiny birthday celebration from Maxim, wrapped with all the love in the
          world.
        </p>

        <button
          ref={openButtonRef}
          type="button"
          className="intro__button"
          onClick={handleOpen}
          disabled={leaving}
        >
          <span className="intro__button-ring" aria-hidden="true" />
          <IconGift width={19} height={19} />
          <span>{leaving ? "Unwrapping the magic…" : "Tap to open your gift"}</span>
          <IconSparkle width={15} height={15} />
        </button>

        <p className="intro__note">
          <span aria-hidden="true">♪</span> Best experienced with sound on
        </p>
      </div>
    </div>
  );
}
