"use client";

import { useEffect, useRef, useState, type MouseEvent } from "react";
import { playTick } from "@/lib/sfx";
import { IconArrowDown, IconHeartFilled, IconReplay, IconShare, IconSparkle } from "./Icons";

type ShareState = "idle" | "copied" | "shared" | "error";

const STATUS_COPY: Record<ShareState, string> = {
  idle: "",
  copied: "Link copied — send it to someone who loves her.",
  shared: "Thank you for sharing the celebration.",
  error: "Couldn't share automatically — copy the link from your address bar.",
};

export function SiteFooter({ onReplay }: { onReplay: () => void }) {
  const [shareState, setShareState] = useState<ShareState>("idle");
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const queueReset = () => {
    if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    resetTimer.current = window.setTimeout(() => setShareState("idle"), 3200);
  };

  const copyWithFallback = async (text: string) => {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand("copy");
    area.remove();
    if (!ok) throw new Error("Copy failed");
  };

  const handleShare = async () => {
    playTick(680);
    const url = window.location.href;
    const shareData = {
      title: "Happy Birthday, Sharifa!",
      text: "Come celebrate Sharifa's birthday - December 24 ✨",
      url,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        setShareState("shared");
      } else {
        await copyWithFallback(url);
        setShareState("copied");
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") return;
      try {
        await copyWithFallback(url);
        setShareState("copied");
      } catch {
        setShareState("error");
      }
    }
    queueReset();
  };

  const handleReplay = () => {
    playTick(560);
    onReplay();
  };

  const handleBackToTop = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    playTick(640);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, left: 0, behavior: reduce ? "auto" : "smooth" });
  };

  const shareLabel =
    shareState === "copied"
      ? "Link copied!"
      : shareState === "shared"
        ? "Shared with love"
        : "Share the celebration";

  return (
    <footer className="site-footer">
      <div className="site-footer__bg" aria-hidden="true">
        <span className="site-footer__glow site-footer__glow--one" />
        <span className="site-footer__glow site-footer__glow--two" />
        <span className="site-footer__ring site-footer__ring--one" />
        <span className="site-footer__ring site-footer__ring--two" />
        <span className="site-footer__star site-footer__star--1">✦</span>
        <span className="site-footer__star site-footer__star--2">✧</span>
        <span className="site-footer__star site-footer__star--3">✦</span>
        <span className="site-footer__star site-footer__star--4">✧</span>
        <span className="site-footer__heart site-footer__heart--1">
          <IconHeartFilled width={16} height={16} />
        </span>
        <span className="site-footer__heart site-footer__heart--2">
          <IconHeartFilled width={11} height={11} />
        </span>
      </div>

      <div className="site-footer__inner">
        <p className="site-footer__eyebrow">
          <IconSparkle width={12} height={12} aria-hidden="true" />
          December 24 · From Maxim, with love
          <IconSparkle width={12} height={12} aria-hidden="true" />
        </p>

        <p className="site-footer__script">Happy birthday,</p>
        <p className="site-footer__name gold-text">Sharifa</p>

        <p className="site-footer__copy">
          Here&rsquo;s to more laughter, more adventures, and a thousand more golden
          memories together. Your day has only just begun.
        </p>

        <div className="site-footer__actions">
          <button type="button" className="btn btn--gold" onClick={handleReplay}>
            <IconReplay width={17} height={17} aria-hidden="true" />
            <span>Replay the magic</span>
          </button>
          <button type="button" className="btn btn--ghost" onClick={handleShare}>
            <IconShare width={16} height={16} aria-hidden="true" />
            <span>{shareLabel}</span>
          </button>
        </div>

        <p
          className={`site-footer__status ${shareState !== "idle" ? "is-visible" : ""}`}
          role="status"
          aria-live="polite"
        >
          {STATUS_COPY[shareState]}
        </p>

        <div className="site-footer__bottom">
          <a href="#home" className="site-footer__top" onClick={handleBackToTop}>
            <span>Back to the top</span>
            <IconArrowDown
              width={14}
              height={14}
              aria-hidden="true"
              style={{ transform: "rotate(180deg)" }}
            />
          </a>
          <span className="site-footer__note">
            A little corner of the internet, built just for you.
          </span>
          <span className="site-footer__note">
            <IconHeartFilled width={10} height={10} aria-hidden="true" /> Always
          </span>
        </div>
      </div>
    </footer>
  );
}
