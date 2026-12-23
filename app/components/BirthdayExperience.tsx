"use client";

import { useCallback, useEffect, useState } from "react";
import { REPLAY_EVENT } from "@/lib/events";
import { CelebrationLayer } from "./CelebrationLayer";
import { Header, MobileDock, ScrollProgress } from "./Chrome";
import { Gallery } from "./Gallery";
import { Hero } from "./Hero";
import { Intro } from "./Intro";
import { Letter } from "./Letter";
import { Marquee } from "./Marquee";
import { MusicProvider, useMusic } from "./MusicProvider";
import { SiteFooter } from "./SiteFooter";
import { VideoReel } from "./VideoReel";
import { WishCake } from "./WishCake";

function ExperienceContent() {
  const { start, pause } = useMusic();
  const [introVisible, setIntroVisible] = useState(true);
  const [introKey, setIntroKey] = useState(0);
  const [replayKey, setReplayKey] = useState(0);
  const [isReady, setIsReady] = useState(false);

  // Keep the page still while the gift overlay is on screen.
  useEffect(() => {
    if (!introVisible) return;
    document.body.classList.add("is-locked");
    return () => document.body.classList.remove("is-locked");
  }, [introVisible]);

  // Once the gift is open, move focus into the page so keyboard and
  // screen-reader visitors land on the birthday message, not on <body>.
  useEffect(() => {
    if (introVisible) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById("hero-heading")?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [introVisible, introKey]);

  const handleIntroOpen = useCallback(() => {
    setIsReady(true);
    void start();
  }, [start]);

  const handleIntroExited = useCallback(() => {
    setIntroVisible(false);
  }, []);

  const handleReplay = useCallback(() => {
    // Let sections with shared audio state (the film reel) wind down before the
    // page scene is remounted fresh.
    window.dispatchEvent(new Event(REPLAY_EVENT));
    pause();
    setIsReady(false);
    setIntroKey((key) => key + 1);
    setReplayKey((key) => key + 1);
    setIntroVisible(true);
    // Jump straight to the top, even though the page uses smooth scrolling.
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pause]);

  return (
    <>
      <div className={`experience ${isReady ? "is-ready" : ""}`} inert={introVisible}>
        <a className="skip-link" href="#memories">
          Skip to the memories
        </a>

        <ScrollProgress />
        <Header visible={!introVisible} />

        <main key={replayKey}>
          <Hero />
          <Marquee />
          <Gallery />
          <VideoReel />
          <WishCake />
          <Letter />
        </main>

        <SiteFooter onReplay={handleReplay} />
        <MobileDock visible={!introVisible} />
      </div>

      <div className="site-grain" aria-hidden="true" />
      <CelebrationLayer />

      {introVisible ? (
        <Intro
          key={introKey}
          onOpen={handleIntroOpen}
          onExited={handleIntroExited}
        />
      ) : null}
    </>
  );
}

export function BirthdayExperience() {
  return (
    <MusicProvider>
      <ExperienceContent />
    </MusicProvider>
  );
}
