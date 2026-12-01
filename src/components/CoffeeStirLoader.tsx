"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MotionConfig, motion } from "framer-motion";

let hasPlayedSplash = false;

const SPLASH_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const LETTER_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const BRAND_CHARS = Array.from("MYSA CAFÉ");

export function CoffeeStirLoader() {
  const [shouldRender, setShouldRender] = useState(!hasPlayedSplash);
  const [media, setMedia] = useState<{ src: string; poster: string } | null>(
    null
  );
  const [isExiting, setIsExiting] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const hasTriggeredExitRef = useRef(false);
  const hasStartedPlayingRef = useRef(false);
  const mountedAtRef = useRef<number>(Date.now());
  const holdTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stallTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fallbackExitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(
    null
  );

  const beginExitToHome = useCallback(() => {
    if (hasTriggeredExitRef.current || hasPlayedSplash) return;
    hasTriggeredExitRef.current = true;
    hasPlayedSplash = true;

    if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
    holdTimerRef.current = setTimeout(() => {
      setIsExiting(true);
    }, 450);
  }, []);

  const scheduleFallbackExit = useCallback(
    (minTotalMs = 4600) => {
      if (fallbackExitTimerRef.current || hasTriggeredExitRef.current) return;
      const elapsed = Date.now() - mountedAtRef.current;
      const remaining = Math.max(400, minTotalMs - elapsed);
      fallbackExitTimerRef.current = setTimeout(beginExitToHome, remaining);
    },
    [beginExitToHome]
  );

  useEffect(() => {
    if (hasPlayedSplash) {
      setShouldRender(false);
      return;
    }

    mountedAtRef.current = Date.now();
    const isPortraitOrMobile =
      window.innerWidth < 768 || window.innerHeight > window.innerWidth;
    setMedia(
      isPortraitOrMobile
        ? {
            src: "/videos/splash-beans-mobile.mp4",
            poster: "/images/posters/splash-beans-mobile.jpg",
          }
        : {
            src: "/videos/splash-beans.mp4",
            poster: "/images/posters/splash-beans.jpg",
          }
    );

    stallTimerRef.current = setTimeout(() => {
      const v = videoRef.current;
      if (
        !hasStartedPlayingRef.current &&
        (!v || (v.paused && v.currentTime < 0.25))
      ) {
        beginExitToHome();
      }
    }, 4800);

    const maxTimeoutTimer = setTimeout(beginExitToHome, 8500);

    return () => {
      if (stallTimerRef.current) clearTimeout(stallTimerRef.current);
      if (fallbackExitTimerRef.current) clearTimeout(fallbackExitTimerRef.current);
      if (holdTimerRef.current) clearTimeout(holdTimerRef.current);
      clearTimeout(maxTimeoutTimer);
    };
  }, [beginExitToHome]);

  useEffect(() => {
    if (!shouldRender || !media) return;
    const video = videoRef.current;
    if (!video) return;

    video.defaultMuted = true;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "true");

    const attemptPlay = () => {
      if (hasTriggeredExitRef.current) return;
      const playPromise = video.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // If autoplay is temporarily deferred before metadata settles or blocked
          // by device battery saver, let the letter cadence finish cleanly.
          scheduleFallbackExit(4600);
        });
      }
    };

    attemptPlay();
    video.addEventListener("canplay", attemptPlay, { once: true });

    return () => {
      video.removeEventListener("canplay", attemptPlay);
    };
  }, [media, shouldRender, scheduleFallbackExit]);

  if (!shouldRender) {
    return null;
  }

  return (
    <MotionConfig reducedMotion="never">
      <motion.div
        role="status"
        aria-live="polite"
        aria-label="Loading MYSA CAFÉ"
        aria-hidden={isExiting}
        initial={{ y: "0%", opacity: 1 }}
        animate={isExiting ? { y: "-105%", opacity: 0.96 } : { y: "0%", opacity: 1 }}
        transition={{ duration: 0.95, ease: SPLASH_EASE }}
        onAnimationComplete={() => {
          if (isExiting) {
            setShouldRender(false);
          }
        }}
        className={`fixed inset-0 z-[100] flex items-center justify-center bg-[#160B07] will-change-[transform,opacity] ${
          isExiting ? "pointer-events-none" : ""
        }`}
      >
        {/* Clipped stage housing the falling beans video */}
        <div className="relative flex h-full w-full items-center justify-center overflow-hidden">
          {media && (
            <video
              ref={videoRef}
              src={media.src}
              poster={media.poster}
              autoPlay
              muted
              playsInline
              preload="auto"
              onPlaying={() => {
                hasStartedPlayingRef.current = true;
                if (stallTimerRef.current) {
                  clearTimeout(stallTimerRef.current);
                  stallTimerRef.current = null;
                }
              }}
              onEnded={beginExitToHome}
              onError={() => scheduleFallbackExit(4400)}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover object-center"
            />
          )}

          {/* Subtle center depth scrim for letter clarity */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(22,11,7,0.52)_0%,rgba(22,11,7,0.18)_55%,rgba(22,11,7,0.38)_100%)]"
          />

          {/* Falling & Settling Synchronized Typography */}
          <div className="relative z-10 -mt-12 flex flex-col items-center px-6 text-center select-none sm:-mt-16">
            <p
              aria-label="MYSA CAFÉ"
              className="flex items-center justify-center font-sans text-[clamp(1.85rem,5.5vw,3.5rem)] font-semibold uppercase leading-[1.1] tracking-[0.26em] text-[#F8F3ED] [text-shadow:0_6px_28px_rgba(22,11,7,0.95)]"
            >
              {BRAND_CHARS.map((char, index) => {
                if (char === " ") {
                  return (
                    <span
                      key={`space-${index}`}
                      className="inline-block w-[0.45em]"
                      aria-hidden="true"
                    />
                  );
                }

                return (
                  <motion.span
                    key={`${char}-${index}`}
                    aria-hidden="true"
                    initial={{
                      opacity: 0,
                      y: -38,
                      rotate: index % 2 === 0 ? -5 : 5,
                    }}
                    animate={{
                      opacity: 1,
                      y: 0,
                      rotate: 0,
                    }}
                    transition={{
                      duration: 0.9,
                      delay: 0.18 + index * 0.14,
                      ease: LETTER_EASE,
                    }}
                    className="inline-block will-change-[transform,opacity]"
                  >
                    {char}
                  </motion.span>
                );
              })}
            </p>

            {/* Subtle warm caramel hairline resting neatly below settled lettering */}
            <motion.span
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              animate={{ scaleX: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 2.35, ease: SPLASH_EASE }}
              className="mt-4 block h-[1px] w-14 origin-center bg-gradient-to-r from-transparent via-[#D6A17A]/80 to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 2.75, ease: SPLASH_EASE }}
              className="mt-3 pl-[0.26em] text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.34em] text-[#E8D5C3]/85 [text-shadow:0_2px_12px_rgba(22,11,7,0.95)]"
            >
              SPECIALTY COFFEE
            </motion.p>
          </div>
        </div>

        {/* Velvety bottom feather trailing cleanly behind the rising splash sheet into Home */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-28 h-28 bg-gradient-to-b from-[#160B07] via-[#160B07]/80 to-transparent"
        />
      </motion.div>
    </MotionConfig>
  );
}
