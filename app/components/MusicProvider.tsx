"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

type MusicContextValue = {
  isPlaying: boolean;
  start: () => Promise<void>;
  pause: () => void;
  resume: () => void;
  toggle: () => void;
  /** Pause for a video; returns whether music was playing so it can be restored. */
  duckForVideo: () => boolean;
  restoreAfterVideo: (wasPlaying: boolean) => void;
};

const MusicContext = createContext<MusicContextValue | null>(null);

const MUSIC_VOLUME = 0.56;
const MUSIC_SRC = "/sounds/birthday-dreams.mp3";

export function MusicProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const wantsToPlayRef = useRef(false);

  const start = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;
    wantsToPlayRef.current = true;
    audio.volume = MUSIC_VOLUME;
    try {
      await audio.play();
      setHasStarted(true);
    } catch {
      setIsPlaying(false);
    }
  }, []);

  const pause = useCallback(() => {
    wantsToPlayRef.current = false;
    audioRef.current?.pause();
  }, []);

  const resume = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    wantsToPlayRef.current = true;
    audio.volume = MUSIC_VOLUME;
    void audio.play().catch(() => {
      setIsPlaying(false);
    });
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) resume();
    else pause();
  }, [pause, resume]);

  const duckForVideo = useCallback(() => {
    const audio = audioRef.current;
    const wasPlaying = !!audio && !audio.paused;
    if (wasPlaying) {
      wantsToPlayRef.current = false;
      audio.pause();
    }
    return wasPlaying;
  }, []);

  const restoreAfterVideo = useCallback((wasPlaying: boolean) => {
    if (!wasPlaying) return;
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    wantsToPlayRef.current = true;
    audio.volume = MUSIC_VOLUME;
    if (document.hidden) {
      // Don't start music in a background tab; the visibility handler will resume it.
      audio.dataset.autoPaused = "true";
      return;
    }
    void audio.play().catch(() => {
      setIsPlaying(false);
    });
  }, []);

  const value = useMemo<MusicContextValue>(
    () => ({
      isPlaying,
      start,
      pause,
      resume,
      toggle,
      duckForVideo,
      restoreAfterVideo,
    }),
    [isPlaying, start, pause, resume, toggle, duckForVideo, restoreAfterVideo],
  );

  // Pause when the tab is hidden, then pick back up only if music was wanted.
  useEffect(() => {
    const onVisibility = () => {
      const audio = audioRef.current;
      if (!audio) return;
      if (document.hidden) {
        if (!audio.paused) {
          audio.dataset.autoPaused = "true";
          audio.pause();
        }
      } else if (audio.dataset.autoPaused === "true") {
        delete audio.dataset.autoPaused;
        if (wantsToPlayRef.current) {
          void audio.play().catch(() => {});
        }
      }
    };
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  // Friendly lock-screen details where the Media Session API is supported.
  useEffect(() => {
    if (!("mediaSession" in navigator) || typeof MediaMetadata === "undefined") return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: "Birthday Dreams",
        artist: "For Sharifa",
        album: "December 24",
      });
    } catch {
      /* Media Session is a nice-to-have. */
    }
  }, []);

  // Keep Media Session playback state in sync when available.
  useEffect(() => {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.playbackState = isPlaying ? "playing" : "paused";
    } catch {
      /* noop */
    }
  }, [isPlaying]);

  return (
    <MusicContext.Provider value={value}>
      {children}
      <audio
        ref={audioRef}
        src={MUSIC_SRC}
        loop
        preload={hasStarted ? "auto" : "metadata"}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        aria-hidden="true"
        tabIndex={-1}
      />
    </MusicContext.Provider>
  );
}

export function useMusic(): MusicContextValue {
  const context = useContext(MusicContext);
  if (!context) {
    throw new Error("useMusic must be used inside MusicProvider");
  }
  return context;
}
