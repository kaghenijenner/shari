"use client";

import { useCallback, useEffect, useRef, useState, type AnimationEvent } from "react";
import { celebrateAt } from "@/lib/celebrate";
import { playChime, playTick } from "@/lib/sfx";
import { IconClose, IconEnvelope, IconHeartFilled, IconSparkle } from "./Icons";
import { Reveal } from "./Reveal";

export function Letter() {
  const [open, setOpen] = useState(false);
  const envelopeRef = useRef<HTMLButtonElement>(null);
  const paperRef = useRef<HTMLElement>(null);
  const hasInteractedRef = useRef(false);

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    if (open) {
      const frame = requestAnimationFrame(() => {
        paperRef.current?.focus({ preventScroll: true });
      });
      return () => cancelAnimationFrame(frame);
    }
    const frame = requestAnimationFrame(() => {
      envelopeRef.current?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [open]);

  const openLetter = () => {
    hasInteractedRef.current = true;
    playChime(659.25);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduce) {
      const rect = envelopeRef.current?.getBoundingClientRect();
      const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const y = rect ? rect.top + rect.height * 0.45 : window.innerHeight / 2;
      celebrateAt(x, y, 46);
    }
    setOpen(true);
  };

  const closeLetter = useCallback(() => {
    hasInteractedRef.current = true;
    playTick(480);
    setOpen(false);
  }, []);

  const handleReveal = (event: AnimationEvent<HTMLElement>) => {
    // Only react to the paper's own unfold animation, not bubbled child animations.
    if (event.target !== event.currentTarget || event.animationName !== "letter-unfold") {
      return;
    }
    // A little extra sparkle once the paper has settled.
    if (open) {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!reduce) celebrateAt(window.innerWidth / 2, window.innerHeight * 0.26, 28);
    }
  };

  return (
    <section id="letter" className="letter section" aria-labelledby="letter-heading">
      <div className="letter__bg" aria-hidden="true">
        <span className="letter__glow letter__glow--one" />
        <span className="letter__glow letter__glow--two" />
        <span className="letter__watermark">with love</span>
        <span className="letter__star letter__star--1">✦</span>
        <span className="letter__star letter__star--2">✧</span>
        <span className="letter__star letter__star--3">✦</span>
        <span className="letter__star letter__star--4">✧</span>
        <span className="letter__star letter__star--5">✦</span>
      </div>

      <div className="section__inner">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--center">04 — A Letter For You</p>
          <h2 className="section-title" id="letter-heading">
            A little note for your <em>big day</em>.
          </h2>
          <p className="section-lede">
            There&rsquo;s something tucked inside this envelope, sealed with wax and
            written just for you. Go on — open it.
          </p>
        </Reveal>

        <Reveal className="letter__stage" delay={120}>
          {!open ? (
            <div className="letter__closed">
              <button
                ref={envelopeRef}
                type="button"
                className="envelope"
                onClick={openLetter}
                aria-expanded={false}
                aria-controls="birthday-letter"
                aria-label="Open your birthday letter"
              >
                <span className="envelope__glow" aria-hidden="true" />
                <span className="envelope__back" aria-hidden="true" />
                <span className="envelope__peek" aria-hidden="true">
                  <span>Dear Sharifa</span>
                </span>
                <span className="envelope__front" aria-hidden="true">
                  <span className="envelope__fold envelope__fold--left" />
                  <span className="envelope__fold envelope__fold--right" />
                  <span className="envelope__fold envelope__fold--bottom" />
                </span>
                <span className="envelope__flap" aria-hidden="true" />
                <span className="envelope__stamp" aria-hidden="true">
                  24
                </span>
                <span className="envelope__seal" aria-hidden="true">
                  <span>S</span>
                </span>
                <span className="envelope__spark envelope__spark--one" aria-hidden="true">
                  ✦
                </span>
                <span className="envelope__spark envelope__spark--two" aria-hidden="true">
                  ✧
                </span>
                <span className="envelope__spark envelope__spark--three" aria-hidden="true">
                  ✦
                </span>
              </button>

              <p className="letter__hint">
                <IconEnvelope width={15} height={15} aria-hidden="true" />
                Tap the envelope to break the seal
              </p>
            </div>
          ) : (
            <div className="letter__opened">
              <article
                className="letter-paper"
                id="birthday-letter"
                ref={paperRef}
                tabIndex={-1}
                onAnimationEnd={handleReveal}
                aria-label="Birthday letter for Sharifa"
              >
                <span className="letter-paper__tape" aria-hidden="true" />
                <header className="letter-paper__head">
                  <span className="letter-paper__date">December 24</span>
                  <IconSparkle width={14} height={14} aria-hidden="true" />
                  <span>From Maxim, with love</span>
                </header>

                <p className="letter-paper__salutation">Dear Sharifa,</p>

                <p className="letter-paper__text">
                  Happy birthday to the woman who makes everyone else&rsquo;s birthday
                  feel like a big deal. I&rsquo;ve seen how much thought, effort and
                  love you pour into celebrating the people around you — and every
                  time we&rsquo;re out, you always end up ordering a drink for me.
                  It&rsquo;s such a small thing, but it&rsquo;s so perfectly you:
                  thoughtful, generous, and always looking out for everyone else.
                </p>
                <p className="letter-paper__text">
                  Today is your turn. So here&rsquo;s to you, Sharifa — may this new
                  year spoil you the way you spoil everyone else, with a thousand
                  reasons to smile, adventures worth retelling, and every dream
                  you&rsquo;ve been quietly wishing for finding its way to you.
                </p>
                <p className="letter-paper__text">
                  Thank you for the laughter, the memories, and for being exactly who
                  you are. I&rsquo;m so lucky I get to celebrate you.
                </p>
                <p className="letter-paper__text letter-paper__text--last">
                  Happy birthday, beautiful. Let&rsquo;s make it a big one.
                </p>

                <div className="letter-paper__foot">
                  <div className="letter-paper__signoff">
                    <span className="letter-paper__closing">Always &amp; always,</span>
                    <strong className="letter-paper__signature">Maxim</strong>
                    <span className="letter-paper__hearts" aria-hidden="true">
                      <IconHeartFilled width={12} height={12} />
                      <IconHeartFilled width={9} height={9} />
                      <IconHeartFilled width={12} height={12} />
                    </span>
                  </div>

                  <button
                    type="button"
                    className="letter-paper__close"
                    onClick={closeLetter}
                  >
                    <IconClose width={13} height={13} aria-hidden="true" />
                    Seal it back
                  </button>
                </div>

                <span className="letter-paper__mini-seal" aria-hidden="true">
                  S
                </span>
                <span className="letter-paper__corner letter-paper__corner--tl" aria-hidden="true" />
                <span className="letter-paper__corner letter-paper__corner--br" aria-hidden="true" />
              </article>
            </div>
          )}
        </Reveal>
      </div>
    </section>
  );
}
