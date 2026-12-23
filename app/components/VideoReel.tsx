/* eslint-disable @next/next/no-img-element */
"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { buildSrcSet, videos } from "@/app/data/content";
import { useMusic } from "./MusicProvider";
import { Reveal } from "./Reveal";
import { IconPause, IconPlay, IconSparkle } from "./Icons";
import { REPLAY_EVENT } from "@/lib/events";
import { playTick } from "@/lib/sfx";

type ReelCardProps = {
  video: (typeof videos)[number];
  index: number;
  mounted: boolean;
  isPlaying: boolean;
  onRequestPlay: (slug: string) => void;
  onRequestPause: () => void;
  onEnded: (slug: string) => void;
};

function ReelCard({
  video,
  index,
  mounted,
  isPlaying,
  onRequestPlay,
  onRequestPause,
  onEnded,
}: ReelCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    let active = true;
    if (isPlaying) {
      const attempt = el.play();
      if (attempt) {
        attempt.catch(() => {
          if (!active || !el.paused) return;
          // Playback was interrupted or refused: recover the reel and restore the music.
          if (el.error) setBlocked(true);
          onEnded(video.slug);
        });
      }
    } else {
      el.pause();
    }
    return () => {
      active = false;
    };
  }, [isPlaying, mounted, onEnded, video.slug]);

  const handleTimeUpdate = () => {
    const el = videoRef.current;
    if (!el || !Number.isFinite(el.duration) || el.duration <= 0) return;
    setProgress(Math.min(1, el.currentTime / el.duration));
  };

  const fallbackPoster = video.posterSources[0];

  return (
    <Reveal className="reel-card-wrap" delay={index * 110}>
      <article className={`reel-card ${isPlaying ? "is-playing" : ""}`}>
        <div
          className="reel-card__frame"
          onClick={() => {
            if (isPlaying) onRequestPause();
            else if (!blocked) {
              playTick(700);
              onRequestPlay(video.slug);
            }
          }}
        >
          <img
            className="reel-card__poster"
            src={fallbackPoster.url}
            srcSet={buildSrcSet(video.posterSources)}
            sizes="(max-width: 759px) 74vw, 30vw"
            width={video.width}
            height={video.height}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            style={{ backgroundImage: `url("${video.lqip}")` }}
          />

          {mounted ? (
            <video
              ref={videoRef}
              className="reel-card__video"
              src={video.src}
              playsInline
              preload="auto"
              onTimeUpdate={handleTimeUpdate}
              onEnded={() => {
                setProgress(0);
                onEnded(video.slug);
              }}
              onError={() => {
                setBlocked(true);
                onEnded(video.slug);
              }}
            />
          ) : null}

          <span className="reel-card__shade" aria-hidden="true" />

          <span className="reel-card__badge reel-card__badge--duration">
            <IconPlay width={9} height={9} aria-hidden="true" />
            {video.durationLabel}
          </span>

          <span className="reel-card__badge reel-card__badge--status" aria-hidden="true">
            <span className="reel-card__eq">
              <i />
              <i />
              <i />
              <i />
            </span>
            Now playing
          </span>

          <button
            type="button"
            className="reel-card__play"
            onClick={(event) => {
              event.stopPropagation();
              if (isPlaying) {
                onRequestPause();
              } else if (!blocked) {
                playTick(700);
                onRequestPlay(video.slug);
              }
            }}
            aria-label={
              isPlaying
                ? `Pause ${video.title}`
                : mounted
                  ? `Resume ${video.title}`
                  : `Play ${video.title}`
            }
            aria-pressed={isPlaying}
            disabled={blocked}
          >
            <span className="reel-card__play-ring" aria-hidden="true" />
            {isPlaying ? (
              <IconPause width={24} height={24} />
            ) : (
              <IconPlay width={26} height={26} />
            )}
          </button>

          <span className="reel-card__hint" aria-hidden="true">
            {blocked
              ? "This film could not load — please try again"
              : isPlaying
                ? "Tap to pause"
                : mounted
                  ? "Tap to resume"
                  : "Tap to play film"}
          </span>

          <span className="reel-card__progress" aria-hidden="true">
            <span style={{ transform: `scaleX(${progress})` }} />
          </span>
        </div>

        <div className="reel-card__meta">
          <span className="reel-card__num">0{index + 1}</span>
          <div>
            <h3 className="reel-card__title">{video.title}</h3>
            <p className="reel-card__subtitle">{video.subtitle}</p>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

const CARDS = videos.map((_, index) => index);

export function VideoReel() {
  const { duckForVideo, restoreAfterVideo } = useMusic();
  const [mounted, setMounted] = useState<Record<string, boolean>>({});
  const [playingSlug, setPlayingSlug] = useState<string | null>(null);
  const playingRef = useRef<string | null>(null);
  const restoreMusicRef = useRef(false);

  const stopPlayback = useCallback(
    (restoreMusic: boolean) => {
      if (!playingRef.current) return;
      playingRef.current = null;
      setPlayingSlug(null);
      if (restoreMusic && restoreMusicRef.current) {
        restoreMusicRef.current = false;
        restoreAfterVideo(true);
      }
    },
    [restoreAfterVideo],
  );

  const requestPlay = useCallback(
    (slug: string) => {
      if (playingRef.current === slug) return;
      if (!playingRef.current) {
        restoreMusicRef.current = duckForVideo();
      }
      playingRef.current = slug;
      setMounted((current) => (current[slug] ? current : { ...current, [slug]: true }));
      setPlayingSlug(slug);
    },
    [duckForVideo],
  );

  const requestPause = useCallback(() => {
    playingRef.current = null;
    setPlayingSlug(null);
    if (restoreMusicRef.current) {
      restoreMusicRef.current = false;
      restoreAfterVideo(true);
    }
  }, [restoreAfterVideo]);

  const handleEnded = useCallback(
    (slug: string) => {
      if (playingRef.current !== slug) return;
      stopPlayback(true);
    },
    [stopPlayback],
  );

  // Replaying the experience should also stop and reset any film that is playing.
  useEffect(() => {
    const onReplay = () => {
      playingRef.current = null;
      restoreMusicRef.current = false;
      setPlayingSlug(null);
      setMounted({});
    };
    window.addEventListener(REPLAY_EVENT, onReplay);
    return () => window.removeEventListener(REPLAY_EVENT, onReplay);
  }, []);

  // Pause any film if the visitor navigates away or leaves the tab.
  useEffect(() => {
    const onVisibility = () => {
      if (document.hidden) requestPause();
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      document.removeEventListener("visibilitychange", onVisibility);
      // Never leave the music paused if the section unmounts mid-film.
      if (restoreMusicRef.current) {
        restoreMusicRef.current = false;
        restoreAfterVideo(true);
      }
    };
  }, [requestPause, restoreAfterVideo]);

  return (
    <section id="reel" className="reel section" aria-labelledby="reel-heading">
      <div className="reel__bg" aria-hidden="true">
        <span className="reel__glow reel__glow--one" />
        <span className="reel__glow reel__glow--two" />
        <span className="reel__filmstrip" />
      </div>

      <div className="section__inner">
        <Reveal className="section-head">
          <p className="eyebrow eyebrow--center">02 — Film Reel</p>
          <h2 className="section-title" id="reel-heading">
            Moments that <em>move</em> us.
          </h2>
          <p className="section-lede">
            A couple of our favourite clips, saved here so we can relive the
            laughter whenever we need it. Tap a film to roll the tape — the music
            takes a little bow while it plays.
          </p>
        </Reveal>

        <div className="reel__grid">
          {CARDS.map((index) => {
            const video = videos[index];
            return (
              <ReelCard
                key={video.slug}
                video={video}
                index={index}
                mounted={!!mounted[video.slug]}
                isPlaying={playingSlug === video.slug}
                onRequestPlay={requestPlay}
                onRequestPause={requestPause}
                onEnded={handleEnded}
              />
            );
          })}
        </div>

        <p className="reel__hint">
          <IconSparkle width={13} height={13} aria-hidden="true" />
          <span>Swipe through the reel &middot; turn your sound on</span>
          <IconSparkle width={13} height={13} aria-hidden="true" />
        </p>
      </div>
    </section>
  );
}
