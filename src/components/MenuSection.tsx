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
import { Reveal } from "@/components/MotionPrimitives";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MENU_SECTION_CONTENT,
  type MenuCategory,
} from "@/data/menu";

const CAROUSEL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];
const AUTO_ADVANCE_MS = 5500;
const LOCK_DURATION_MS = 280;

const BACKGROUND_TITLE_TIERS = [
  {
    maxLength: 10,
    sizeClass:
      "text-[clamp(3.6rem,19.5vw,8rem)] lg:text-[clamp(2.85rem,17.2vw,16rem)] whitespace-nowrap",
  },
  {
    maxLength: 14,
    sizeClass:
      "text-[clamp(2.75rem,15.2vw,6.8rem)] lg:text-[clamp(2.25rem,14vw,13.25rem)] whitespace-nowrap",
  },
  {
    maxLength: 19,
    sizeClass:
      "text-[clamp(2.25rem,11.6vw,5.4rem)] lg:text-[clamp(1.85rem,11vw,10.5rem)] whitespace-nowrap",
  },
  {
    maxLength: Number.POSITIVE_INFINITY,
    sizeClass:
      "text-[clamp(1.95rem,10vw,4.6rem)] lg:text-[clamp(1.65rem,9.4vw,9rem)] whitespace-nowrap",
  },
] as const;

function getBackgroundTitleClass(name: string): string {
  const match = BACKGROUND_TITLE_TIERS.find(
    (tier) => name.length <= tier.maxLength
  );
  return match?.sizeClass ?? BACKGROUND_TITLE_TIERS[3].sizeClass;
}

export function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>("All");
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [hasMounted, setHasMounted] = useState(false);

  const isLockedRef = useRef(false);
  const lockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  const ignoreNextClickRef = useRef(false);

  const filteredItems =
    selectedCategory === "All"
      ? MENU_ITEMS
      : MENU_ITEMS.filter((item) => item.categories.includes(selectedCategory));

  const total = filteredItems.length;
  const safeActiveIndex = total > 0 ? Math.min(activeIndex, total - 1) : 0;
  const activeItem = filteredItems[safeActiveIndex];

  useEffect(() => {
    setHasMounted(true);
    return () => {
      if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    };
  }, []);

  // Auto-advance every 5.5 seconds in a continuous loop
  useEffect(() => {
    if (total <= 1) return;

    const timer = setTimeout(() => {
      setDirection(1);
      setActiveIndex((prev) => (prev + 1) % total);
    }, AUTO_ADVANCE_MS);

    return () => clearTimeout(timer);
  }, [selectedCategory, safeActiveIndex, total]);

  const triggerLock = useCallback(() => {
    isLockedRef.current = true;
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      isLockedRef.current = false;
    }, LOCK_DURATION_MS);
  }, []);

  const stepBy = useCallback(
    (delta: 1 | -1) => {
      if (total <= 1 || isLockedRef.current) return;
      triggerLock();
      setDirection(delta);
      setActiveIndex((prev) => (((prev + delta) % total) + total) % total);
    },
    [total, triggerLock]
  );

  const goPrev = useCallback(() => {
    stepBy(-1);
  }, [stepBy]);

  const goNext = useCallback(() => {
    stepBy(1);
  }, [stepBy]);

  const handleCategoryChange = (category: MenuCategory) => {
    if (category === selectedCategory) return;
    isLockedRef.current = false;
    if (lockTimerRef.current) clearTimeout(lockTimerRef.current);
    setDirection(1);
    setSelectedCategory(category);
    setActiveIndex(0);
  };

  const handleCarouselKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (event: TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartXRef.current = touch.clientX;
    touchStartYRef.current = touch.clientY;
  };

  const handleTouchEnd = (event: TouchEvent<HTMLDivElement>) => {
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
      if (deltaX < 0) goNext();
      else goPrev();
    }
  };

  const handleCarouselClick = (event: MouseEvent<HTMLDivElement>) => {
    if (ignoreNextClickRef.current) {
      ignoreNextClickRef.current = false;
      return;
    }
    const rect = event.currentTarget.getBoundingClientRect();
    const tapX = event.clientX - rect.left;
    if (tapX < rect.width / 2) {
      goPrev();
    } else {
      goNext();
    }
  };

  const goToIndex = useCallback(
    (nextIndex: number) => {
      if (total <= 1 || isLockedRef.current) return;
      const normalized = ((nextIndex % total) + total) % total;
      if (normalized === safeActiveIndex) return;
      triggerLock();
      setDirection(normalized > safeActiveIndex ? 1 : -1);
      setActiveIndex(normalized);
    },
    [safeActiveIndex, total, triggerLock]
  );

  return (
    <section
      aria-labelledby="menu-heading"
      className="relative z-10 border-t border-[rgba(232,213,195,0.18)] bg-[#160B07]"
    >
      {/* Café Interior Scene with Walnut Table */}
      <MotionConfig reducedMotion="never">
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Coffee Collection Carousel — tap left or right to switch coffees"
          tabIndex={0}
          onClick={handleCarouselClick}
          onKeyDown={handleCarouselKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="relative flex min-h-[640px] w-full cursor-pointer touch-pan-y select-none flex-col justify-between overflow-hidden sm:min-h-[680px] lg:h-[740px] lg:min-h-0 focus:outline-none"
        >
          {/* Layer 1: Existing Café Interior Background */}
          <Image
            src="/images/menu-cafe-bg.jpg"
            alt=""
            fill
            sizes="100vw"
            priority
            aria-hidden="true"
            className="pointer-events-none select-none object-cover object-bottom"
          />

          {/* Top & left-weighted scrim for header and crisp left text contrast */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#160B07]/90 via-[#160B07]/45 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-r from-[#160B07]/85 via-[#160B07]/35 to-transparent"
          />

          {/* Layer 2: Full-Width Glacé-inspired Serif Background Typography (positioned below white text on mobile, upper-mid on desktop) */}
          {activeItem && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-[61%] z-[4] flex -translate-y-1/2 select-none items-center justify-center px-3 sm:top-[60%] sm:px-6 lg:top-[44%]"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={`bg-serif-${activeItem.id}`}
                  initial={
                    hasMounted ? { opacity: 0, y: 12 } : { opacity: 1, y: 0 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5, ease: CAROUSEL_EASE }}
                  className={`block max-w-[96vw] text-center font-serif font-normal leading-[0.95] tracking-[-0.02em] text-[#D6A17A]/[0.09] lg:text-[#D6A17A]/[0.06] ${getBackgroundTitleClass(
                    activeItem.name
                  )}`}
                >
                  {activeItem.name}
                </motion.span>
              </AnimatePresence>
            </div>
          )}

          {/* Hairline bottom edge blend */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] h-4 bg-gradient-to-t from-[#160B07] to-transparent"
          />

          {/* Header & Category Filters */}
          <div className="relative z-20 mx-auto w-full max-w-[1200px] px-6 pt-8 sm:px-8 sm:pt-10 lg:px-12 lg:pt-12">
            <Reveal>
              <div className="max-w-[58ch]">
                <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-[#C58B62] [text-shadow:0_2px_10px_rgba(22,11,7,0.9)]">
                  {MENU_SECTION_CONTENT.eyebrow}
                </p>

                <h2
                  id="menu-heading"
                  className="mt-2 sm:mt-2.5 text-[clamp(1.75rem,4vw,2.85rem)] font-medium leading-[1.12] tracking-[-0.025em] text-[#F8F3ED] [text-shadow:0_4px_20px_rgba(22,11,7,0.92)]"
                >
                  {MENU_SECTION_CONTENT.heading}
                </h2>

                <p className="mt-2 sm:mt-2.5 text-[14px] sm:text-[15px] font-normal leading-[1.55] text-[#E8D5C3]/90 [text-shadow:0_2px_12px_rgba(22,11,7,0.92)]">
                  {MENU_SECTION_CONTENT.supportingText}
                </p>
              </div>
            </Reveal>

            <div
              role="group"
              aria-label="Filter coffee menu by category"
              onClick={(event) => event.stopPropagation()}
              className="mt-4 sm:mt-5 -mx-6 flex flex-nowrap items-center gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
            >
              {MENU_CATEGORIES.map((category) => {
                const isSelected = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleCategoryChange(category)}
                    className={`shrink-0 rounded-full border px-4 py-2 text-[12px] sm:px-5 sm:py-2 sm:text-[13px] tracking-[0.03em] transition-colors duration-200 ${
                      isSelected
                        ? "border-[#C58B62] bg-[#2A1710] font-medium text-[#F8F3ED]"
                        : "border-[rgba(232,213,195,0.22)] bg-[#21110B]/90 font-normal text-[#C5B4A5] hover:border-[#D6A17A] hover:text-[#F8F3ED]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Stage: Larger Left-Aligned Text + Dead-Center Hero Coffee Cup/Glass */}
          {activeItem ? (
            <div className="relative z-20 mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-between px-6 pt-5 pb-[18px] sm:px-8 sm:pt-7 sm:pb-[22px] lg:flex-row lg:items-end lg:px-12 lg:pt-8 lg:pb-[28px]">
              {/* Left Text Block: Stacked Above Centered Cup on Mobile/Tablet, Beside Centered Cup on Desktop */}
              <div
                aria-live="polite"
                className="relative z-30 min-h-[120px] max-w-[44ch] lg:mb-14 lg:max-w-[295px] xl:max-w-[360px]"
              >
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`info-${activeItem.id}`}
                    initial={
                      hasMounted ? { opacity: 0, y: 14 } : { opacity: 1, y: 0 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45, ease: CAROUSEL_EASE }}
                    className="flex flex-col items-start text-left"
                  >
                    <h3 className="text-[clamp(1.85rem,4.4vw,3.75rem)] font-semibold leading-[1.06] tracking-[-0.025em] text-[#F8F3ED] [text-shadow:0_6px_28px_rgba(22,11,7,0.98),0_2px_8px_rgba(22,11,7,0.98)]">
                      {activeItem.name}
                    </h3>

                    <p className="mt-2.5 sm:mt-3 text-[15px] sm:text-[17px] lg:text-[19px] font-medium leading-[1.5] text-[#F2E4D6] [text-shadow:0_3px_16px_rgba(22,11,7,0.98)]">
                      {activeItem.description}
                    </p>

                    <p className="mt-3 sm:mt-3.5 text-[22px] sm:text-[26px] lg:text-[30px] font-semibold tracking-[0.02em] text-[#D6A17A] [text-shadow:0_3px_16px_rgba(22,11,7,0.98)]">
                      {`₹${activeItem.samplePriceInr}`}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Dead-Center Hero Coffee Cup / Glass Resting on Walnut Table (~10% overlap at rim with background serif) */}
              <div className="relative mt-14 flex h-[220px] w-full items-end justify-center sm:mt-16 sm:h-[265px] lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-[28px] lg:mt-0 lg:h-[355px]">
                <AnimatePresence initial={false} mode="popLayout" custom={direction}>
                  <motion.div
                    key={activeItem.id}
                    custom={direction}
                    initial={
                      hasMounted
                        ? {
                            x: direction * 90,
                            y: 12,
                            scale: 0.92,
                            opacity: 0,
                          }
                        : false
                    }
                    animate={{
                      x: 0,
                      y: 0,
                      scale: 1,
                      opacity: 1,
                    }}
                    exit={{
                      x: -direction * 90,
                      y: -8,
                      scale: 0.94,
                      opacity: 0,
                    }}
                    transition={{
                      duration: 0.62,
                      ease: CAROUSEL_EASE,
                    }}
                    className="relative flex origin-bottom items-end justify-center will-change-[transform,opacity]"
                  >
                    <div className="relative flex items-end justify-center">
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute -bottom-2 h-4 rounded-full bg-black/65 blur-[8px] ${
                          activeItem.vessel === "cup" ? "w-[74%]" : "w-[84%]"
                        }`}
                      />
                      <span
                        aria-hidden="true"
                        className={`pointer-events-none absolute -bottom-[2px] h-2.5 rounded-full bg-black/95 blur-[3px] ${
                          activeItem.vessel === "cup" ? "w-[58%]" : "w-[72%]"
                        }`}
                      />

                      <Image
                        src={activeItem.imageSrc}
                        alt={activeItem.imageAlt}
                        width={activeItem.width}
                        height={activeItem.height}
                        priority
                        className={`relative w-auto object-contain object-bottom ${
                          activeItem.vessel === "cup" ? "translate-x-[6%]" : ""
                        } ${
                          activeItem.vessel === "glass"
                            ? "h-[212px] sm:h-[258px] lg:h-[345px]"
                            : "h-[196px] sm:h-[238px] lg:h-[320px]"
                        }`}
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          ) : (
            <div className="relative z-20 mx-auto mb-16 w-full max-w-[1200px] px-6 sm:px-8 lg:px-12">
              <p className="inline-block rounded-full border border-[rgba(232,213,195,0.22)] bg-[#160B07]/90 px-6 py-3 text-[14px] text-[#E8D5C3]">
                {MENU_SECTION_CONTENT.emptyCategoryNote}
              </p>
            </div>
          )}
        </div>
      </MotionConfig>

      {/* Minimal Dot Progress Below the Walnut Table (No Arrow Buttons) */}
      {activeItem && total > 1 && (
        <div className="bg-[#160B07] px-6 py-3.5 sm:px-8 sm:py-4 lg:px-12">
          <div className="mx-auto flex max-w-[1200px] items-center justify-center">
            <div
              role="tablist"
              aria-label="Coffee collection slides"
              onClick={(event) => event.stopPropagation()}
              className="flex items-center gap-2 rounded-full border border-[rgba(232,213,195,0.18)] bg-[#21110B]/80 px-3.5 py-2"
            >
              {filteredItems.map((item, index) => {
                const isCurrent = index === safeActiveIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isCurrent}
                    aria-label={`View ${item.name}`}
                    onClick={() => goToIndex(index)}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      isCurrent
                        ? "w-6 bg-[#D6A17A]"
                        : "w-2 bg-[#E8D5C3]/35 hover:bg-[#E8D5C3]/75"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
