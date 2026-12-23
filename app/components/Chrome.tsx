"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { useMusic } from "./MusicProvider";
import {
  IconCake,
  IconEnvelope,
  IconFilm,
  IconGallery,
  IconHome,
  IconMusic,
  IconMute,
} from "./Icons";
import { playTick } from "@/lib/sfx";

export const SECTION_IDS = ["home", "memories", "reel", "wish", "letter"] as const;
export type SectionId = (typeof SECTION_IDS)[number];

const NAV_LINKS: { id: SectionId; label: string; short: string; Icon: typeof IconHome }[] = [
  { id: "home", label: "Home", short: "Home", Icon: IconHome },
  { id: "memories", label: "Memories", short: "Memories", Icon: IconGallery },
  { id: "reel", label: "Film Reel", short: "Reel", Icon: IconFilm },
  { id: "wish", label: "Make a Wish", short: "Wish", Icon: IconCake },
  { id: "letter", label: "Your Letter", short: "Letter", Icon: IconEnvelope },
];

function useActiveSection(): SectionId {
  const [active, setActive] = useState<SectionId>("home");

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const marker = window.scrollY + window.innerHeight * 0.38;
      let current: SectionId = "home";
      SECTION_IDS.forEach((id) => {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= marker) current = id;
      });
      // Near the very bottom, the letter/footer is the destination.
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        current = "letter";
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return active;
}

export function ScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

export function Header({ visible }: { visible: boolean }) {
  const { isPlaying, toggle } = useMusic();
  const [scrolled, setScrolled] = useState(false);
  const active = useActiveSection();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNav = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    playTick(620);
    const target = document.getElementById(id);
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <header
      className={`site-header ${scrolled ? "is-scrolled" : ""} ${
        visible ? "is-visible" : ""
      }`}
    >
      <a
        href="#home"
        className="brand"
        aria-label="Sharifa's birthday — back to the top"
        onClick={(event) => handleNav(event, "home")}
      >
        <span className="brand__mark" aria-hidden="true">
          S
        </span>
        <span className="brand__text">
          <span className="brand__name">Sharifa</span>
          <span className="brand__date">December 24</span>
        </span>
      </a>

      <nav className="site-nav" aria-label="Birthday sections">
        {NAV_LINKS.filter((link) => link.id !== "home").map(({ id, label }) => (
          <a
            key={id}
            href={`#${id}`}
            className={`site-nav__link ${active === id ? "is-active" : ""}`}
            aria-current={active === id ? "true" : undefined}
            onClick={(event) => handleNav(event, id)}
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="site-header__actions">
        <button
          type="button"
          className={`sound-pill ${isPlaying ? "is-playing" : ""}`}
          onClick={toggle}
          aria-pressed={isPlaying}
          aria-label={isPlaying ? "Pause birthday music" : "Play birthday music"}
        >
          <span className="sound-pill__icon" aria-hidden="true">
            {isPlaying ? <IconMusic width={17} height={17} /> : <IconMute width={17} height={17} />}
          </span>
          <span className="sound-pill__bars" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="sound-pill__text">{isPlaying ? "Music on" : "Music off"}</span>
        </button>
      </div>
    </header>
  );
}

export function MobileDock({ visible }: { visible: boolean }) {
  const active = useActiveSection();

  const handleNav = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    playTick(620);
    const target = document.getElementById(id);
    if (!target) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  return (
    <nav
      className={`mobile-dock ${visible ? "is-visible" : ""}`}
      aria-label="Quick birthday navigation"
      aria-hidden={!visible}
    >
      {NAV_LINKS.map(({ id, short, Icon }) => (
        <a
          key={id}
          href={`#${id}`}
          className={`mobile-dock__item ${active === id ? "is-active" : ""}`}
          aria-current={active === id ? "true" : undefined}
          tabIndex={visible ? 0 : -1}
          onClick={(event) => handleNav(event, id)}
        >
          <span className="mobile-dock__icon">
            <Icon width={20} height={20} />
          </span>
          <span className="mobile-dock__label">{short}</span>
        </a>
      ))}
    </nav>
  );
}
