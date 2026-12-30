"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import { ArrowUpRight, Pause, Play, Volume2, VolumeX } from "lucide-react";
import { BOOK_DEMO_LINK } from "@/lib/booking";
import "./demo-video.css";

/**
 * One demo film, shown inside DemoShowcase. Plays silently (browsers only autoplay muted video) until
 * the visitor turns the sound on. Pause sits bottom left and sound bottom right, always visible; the
 * time, the shade under it and "Book a demo" show on hover, on keyboard focus, or after a tap.
 */

export type Film = {
  src: string;
  /** Smaller file for phones, held upright or sideways. */
  srcSmall: string;
  poster: string;
  /** Seconds, shown until the browser has read the file. */
  length: number;
  /** What happens in the film, for people who can't see it. */
  description: string;
};

const clock = (s: number) =>
  `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;

export default function DemoVideo({
  film,
  soundRef,
  onProgress,
  onEnded,
}: {
  film: Film;
  /** Whether the visitor has turned the sound on; kept by the parent so it carries from film to film. */
  soundRef: { current: boolean };
  /** Share of the film played, 0 to 1. */
  onProgress?: (share: number) => void;
  /** Called at the end. Without it the film loops. */
  onEnded?: () => void;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  /** True once the visitor paused it (or asked for reduced motion): never restart it for them. */
  const held = useRef(false);
  const hideTimer = useRef<number | undefined>(undefined);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(film.length);
  const [tapped, setTapped] = useState(false);

  // Carry the sound over from the last film, unless the browser refuses to start with sound.
  const start = useCallback((v: HTMLVideoElement) => {
    v.play().catch((e: DOMException) => {
      if (e.name !== "NotAllowedError" || v.muted) return;
      v.muted = true;
      v.play().catch(() => {});
    });
  }, []);

  // Play only while on screen, so the sound never carries on after scrolling away.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !soundRef.current;
    held.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) v.pause();
        else if (!held.current) start(v);
      },
      { threshold: 0.15 },
    );
    io.observe(v);
    // Load the film a little before it scrolls into view, so it starts without a wait.
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        v.preload = "auto";
        near.disconnect();
      },
      { rootMargin: "900px 0px" },
    );
    near.observe(v);
    return () => {
      io.disconnect();
      near.disconnect();
      window.clearTimeout(hideTimer.current);
    };
  }, [soundRef, start]);

  const togglePlay = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    held.current = !v.paused;
    if (v.paused) v.play().catch(() => {});
    else v.pause();
  }, []);

  const toggleSound = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    v.muted = !v.muted;
    soundRef.current = !v.muted;
    if (!v.muted && v.paused) {
      held.current = false;
      v.play().catch(() => {});
    }
  }, [soundRef]);

  // Mouse: click the picture to pause or play. Touch: a tap brings up the time and the button.
  const onPicture = (e: PointerEvent<HTMLVideoElement>) => {
    if (e.pointerType === "mouse") {
      if (e.button === 0) togglePlay();
      return;
    }
    window.clearTimeout(hideTimer.current);
    setTapped((on) => !on);
    hideTimer.current = window.setTimeout(() => setTapped(false), 3500);
  };

  return (
    <div className="dv" data-show={tapped}>
      <video
        ref={videoRef}
        poster={film.poster}
        width={1920}
        height={1080}
        muted
        loop={!onEnded}
        playsInline
        preload="metadata"
        aria-label={film.description}
        onPointerUp={onPicture}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
        onLoadedMetadata={(e) => setLength(e.currentTarget.duration)}
        onTimeUpdate={(e) => {
          const v = e.currentTarget;
          setTime(Math.floor(v.currentTime)); // whole seconds, so it redraws once a second
          if (v.duration) onProgress?.(v.currentTime / v.duration);
        }}
        onEnded={onEnded}
      >
        <source src={film.srcSmall} type="video/mp4" media="(max-width: 767px), (pointer: coarse) and (max-height: 500px)" />
        <source src={film.src} type="video/mp4" />
      </video>

      <div className="dv-shade" aria-hidden="true" />

      <Link {...BOOK_DEMO_LINK} className="dv-book mh-btn mh-btn-violet">
        Book a demo <ArrowUpRight size={16} />
      </Link>

      <button
        type="button"
        className="dv-btn dv-play"
        onClick={togglePlay}
        aria-label={playing ? "Pause video" : "Play video"}
      >
        {playing ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
      </button>
      <span className="dv-time" aria-hidden="true">
        {clock(time)} / {clock(length)}
      </span>
      <button
        type="button"
        className="dv-btn dv-sound"
        onClick={toggleSound}
        aria-label={muted ? "Turn sound on" : "Mute video"}
      >
        {muted ? <VolumeX /> : <Volume2 />}
      </button>
    </div>
  );
}
