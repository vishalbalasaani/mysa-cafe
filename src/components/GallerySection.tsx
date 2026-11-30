"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type TouchEvent,
} from "react";
import Image from "next/image";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { GALLERY_SLIDES } from "@/data/gallery";

const LOOP_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];
const SLIDE_INTERVAL_MS = 5500;
const LOCK_DURATION_MS = 450;

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [hasMounted, setHasMounted] = useState(false);

  const isLockedRef = useRef(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const ignoreNextClickRef = useRef(false);

  const total = GALLERY_SLIDES.length;
  const activeSlide = GALLERY_SLIDES[activeIndex] ?? GALLERY_SLIDES[0];

  useEffect(() => {
    setHasMounted(true);
    return () => {
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, []);

  // Continuous seamless auto-loop across the 4K video and three 4K interior views
  useEffect(() => {
    if (total <= 1) return;

    const timer = setTimeout(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, SLIDE_INTERVAL_MS);

    return () => clearTimeout(timer);
  }, [activeIndex, total]);

  const triggerLock = useCallback(() => {
    isLockedRef.current = true;
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      isLockedRef.current = false;
    }, LOCK_DURATION_MS);
  }, []);

  const goToIndex = useCallback(
    (nextIndex: number) => {
      if (total <= 1 || isLockedRef.current) return;
      const normalized = ((nextIndex % total) + total) % total;
      if (normalized === activeIndex) return;
      triggerLock();
      setDirection(normalized > activeIndex ? 1 : -1);
      setActiveIndex(normalized);
    },
    [activeIndex, total, triggerLock]
  );

  const stepBy = useCallback(
    (delta: 1 | -1) => {
      if (total <= 1 || isLockedRef.current) return;
      triggerLock();
      setDirection(delta);
      setActiveIndex((prev) => (((prev + delta) % total) + total) % total);
    },
    [total, triggerLock]
  );

  const handleSectionClick = (event: MouseEvent<HTMLElement>) => {
    if (ignoreNextClickRef.current) {
      ignoreNextClickRef.current = false;
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const tapX = event.clientX - rect.left;
    if (tapX < rect.width / 2) {
      stepBy(-1);
    } else {
      stepBy(1);
    }
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepBy(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepBy(1);
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) {
      return;
    }
    const touch = event.changedTouches[0];
    if (!touch) return;

    const deltaX = touch.clientX - touchStartXRef.current;
    const deltaY = touch.clientY - touchStartYRef.current;
    touchStartXRef.current = null;
    touchStartYRef.current = null;

    if (Math.abs(deltaX) > 40 && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      ignoreNextClickRef.current = true;
      setTimeout(() => {
        ignoreNextClickRef.current = false;
      }, 300);
      if (deltaX < 0) stepBy(1);
      else stepBy(-1);
    }
  };

  return (
    <MotionConfig reducedMotion="never">
      <section
        aria-labelledby="gallery-heading"
        aria-roledescription="carousel"
        aria-label="MYSA CAFÉ space showcase — tap left or right to switch views"
        tabIndex={0}
        onClick={handleSectionClick}
        onKeyDown={handleKeyDown}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="relative z-10 flex min-h-[100svh] w-full cursor-pointer touch-pan-y select-none items-end overflow-hidden border-t border-[rgba(232,213,195,0.18)] bg-[#160B07] pt-28 pb-12 sm:pt-32 sm:pb-16 lg:pb-20 focus:outline-none"
      >
        {/* Full-Page Looping 4K Media Stage */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <AnimatePresence initial={false} custom={direction}>
            <motion.div
              key={activeSlide.id}
              custom={direction}
              initial={
                hasMounted
                  ? { x: `${direction * 100}%`, opacity: 0.7 }
                  : { x: "0%", opacity: 1 }
              }
              animate={{ x: "0%", opacity: 1 }}
              exit={{ x: `${-direction * 100}%`, opacity: 0.7 }}
              transition={{ duration: 0.95, ease: LOOP_EASE }}
              className="absolute inset-0 will-change-[transform,opacity]"
            >
              {activeSlide.mediaType === "video" ? (
                <video
                  src={activeSlide.src}
                  poster="/images/posters/gallery-exterior.jpg"
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  aria-label={activeSlide.alt}
                  className="h-full w-full select-none object-cover object-center"
                />
              ) : (
                <motion.div
                  initial={{ scale: 1.04 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 5.5, ease: "easeOut" }}
                  className="relative h-full w-full"
                >
                  <Image
                    src={activeSlide.src}
                    alt={activeSlide.alt}
                    fill
                    unoptimized
                    priority
                    sizes="100vw"
                    className="select-none object-cover object-center"
                  />
                </motion.div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Subtle Top Blend */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-[5] h-28 bg-gradient-to-b from-[#160B07]/75 to-transparent"
        />

        {/* Subtle Bottom & Left Espresso Contrast Scrims */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-t from-[#160B07]/90 via-[#160B07]/25 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-[5] bg-gradient-to-r from-[#160B07]/75 via-[#160B07]/20 to-transparent"
        />

        {/* Per-Slide Dynamic Text & Minimal Dot Progress (No Arrow Buttons or Label Text) */}
        <div className="relative z-10 mx-auto flex w-full max-w-[1200px] flex-col justify-between gap-6 px-6 sm:flex-row sm:items-end sm:px-8 lg:px-12">
          <div aria-live="polite" className="max-w-[44ch]">
            <AnimatePresence mode="wait">
              <motion.div
                key={`copy-${activeSlide.id}`}
                initial={
                  hasMounted ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }
                }
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.45, ease: LOOP_EASE }}
              >
                <p className="text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.24em] text-[#D6A17A] [text-shadow:0_2px_12px_rgba(22,11,7,0.92)]">
                  {activeSlide.eyebrow}
                </p>

                <h2
                  id="gallery-heading"
                  className="mt-3 sm:mt-4 text-[clamp(2rem,4.5vw,3.35rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F8F3ED] [text-shadow:0_4px_24px_rgba(22,11,7,0.92),0_1px_4px_rgba(22,11,7,0.95)]"
                >
                  {activeSlide.title}
                </h2>

                <p className="mt-3 sm:mt-4 max-w-[42ch] text-[15px] sm:text-[17px] font-normal leading-[1.65] text-[#E8D5C3] [text-shadow:0_2px_14px_rgba(22,11,7,0.95)]">
                  {activeSlide.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Quiet Minimal Progress Dots */}
          <div
            role="tablist"
            aria-label="Gallery showcase slides"
            onClick={(event) => event.stopPropagation()}
            className="flex self-start sm:self-end items-center gap-2 rounded-full border border-[rgba(232,213,195,0.2)] bg-[#160B07]/60 px-3.5 py-2 backdrop-blur-sm"
          >
            {GALLERY_SLIDES.map((slide, index) => {
              const isCurrent = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  aria-label={`View ${slide.title}`}
                  onClick={() => goToIndex(index)}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    isCurrent
                      ? "w-6 bg-[#D6A17A]"
                      : "w-2 bg-[#E8D5C3]/40 hover:bg-[#E8D5C3]/75"
                  }`}
                />
              );
            })}
          </div>
        </div>
      </section>
    </MotionConfig>
  );
}
