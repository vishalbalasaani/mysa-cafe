"use client";

import { useEffect, useRef } from "react";

interface HeroBackgroundVideoProps {
  src: string;
  poster?: string;
  preload?: "auto" | "metadata";
  objectPositionClassName?: string;
}

export function HeroBackgroundVideo({
  src,
  poster,
  preload = "auto",
  objectPositionClassName = "object-[68%_center] sm:object-center",
}: HeroBackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.defaultMuted = true;
    video.loop = true;

    const attemptPlay = () => {
      if (video.paused) {
        const playPromise = video.play();
        if (playPromise !== undefined) {
          playPromise.catch(() => {
            // Ignore autoplay restriction errors in headless or strict environments.
          });
        }
      }
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        attemptPlay();
      }
    };

    attemptPlay();
    video.addEventListener("canplay", attemptPlay);
    video.addEventListener("stalled", attemptPlay);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      video.removeEventListener("canplay", attemptPlay);
      video.removeEventListener("stalled", attemptPlay);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, []);

  return (
    <video
      ref={videoRef}
      src={src}
      poster={poster}
      autoPlay
      loop
      muted
      playsInline
      preload={preload}
      onEnded={(event) => {
        const el = event.currentTarget;
        el.currentTime = 0;
        el.play().catch(() => {});
      }}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full select-none object-cover ${objectPositionClassName}`}
    />
  );
}
