"use client";

import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";

interface StickyRecedingSheetProps {
  zIndexClass: string;
  anchorId?: string;
  anchorRef?: RefObject<HTMLDivElement | null>;
  incomingTriggerRef: RefObject<HTMLDivElement | null>;
  withFeather?: boolean;
  children: ReactNode;
}

/**
 * Keeps a section pinned once its bottom enters view while the next section
 * glides smoothly upward in front with a dark espresso veil and subtle scale.
 */
function StickyRecedingSheet({
  zIndexClass,
  anchorId,
  anchorRef,
  incomingTriggerRef,
  withFeather = false,
  children,
}: StickyRecedingSheetProps) {
  const sheetRef = useRef<HTMLDivElement>(null);
  const [stickyTop, setStickyTop] = useState(0);

  useEffect(() => {
    const el = sheetRef.current;
    if (!el) return;

    const updateStickyTop = () => {
      const topOffset = Math.min(0, window.innerHeight - el.offsetHeight);
      setStickyTop(topOffset);
    };

    updateStickyTop();
    const observer = new ResizeObserver(updateStickyTop);
    observer.observe(el);
    window.addEventListener("resize", updateStickyTop, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", updateStickyTop);
    };
  }, []);

  const { scrollYProgress: exitProgress } = useScroll({
    target: incomingTriggerRef,
    offset: ["start end", "start start"],
  });

  const smoothExit = useSpring(exitProgress, {
    stiffness: 130,
    damping: 26,
    mass: 0.35,
  });

  const scale = useTransform(smoothExit, [0, 1], [1, 0.96]);
  const dimOpacity = useTransform(smoothExit, [0, 1], [0, 0.72]);
  const contentY = useTransform(smoothExit, [0, 1], [0, -24]);
  const contentOpacity = useTransform(smoothExit, [0, 0.85], [1, 0.14]);

  return (
    <>
      {anchorId && (
        <div
          id={anchorId}
          ref={anchorRef}
          className="pointer-events-none scroll-mt-0"
          aria-hidden="true"
        />
      )}

      <div
        ref={sheetRef}
        style={{ top: `${stickyTop}px` }}
        className={`sticky ${zIndexClass} w-full bg-[#160B07]`}
      >
        {withFeather && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 -top-36 z-20 h-36 bg-gradient-to-t from-[#160B07] via-[#160B07]/75 to-transparent"
          />
        )}

        <motion.div
          style={{ scale }}
          className="relative origin-top will-change-transform"
        >
          <motion.div
            style={{ y: contentY, opacity: contentOpacity }}
            className="will-change-[opacity,transform]"
          >
            {children}
          </motion.div>

          {/* Soft dark espresso dimming veil as the next front sheet rises */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: dimOpacity }}
            className="pointer-events-none absolute inset-0 z-30 bg-[#160B07] will-change-[opacity]"
          />
        </motion.div>
      </div>
    </>
  );
}

interface ScrollSheetPipelineProps {
  heroBackground: ReactNode;
  heroForeground: ReactNode;
  aboutBackground: ReactNode;
  aboutForeground: ReactNode;
  menuSection: ReactNode;
  gallerySection: ReactNode;
  contactAndFooter: ReactNode;
}

/**
 * Coordinates matching front-sheet scroll transitions across every section:
 * Hero -> Our Story -> Menu -> Gallery -> Contact & Footer.
 */
export function ScrollSheetPipeline({
  heroBackground,
  heroForeground,
  aboutBackground,
  aboutForeground,
  menuSection,
  gallerySection,
  contactAndFooter,
}: ScrollSheetPipelineProps) {
  const aboutAnchorRef = useRef<HTMLDivElement>(null);
  const menuAnchorRef = useRef<HTMLDivElement>(null);
  const galleryAnchorRef = useRef<HTMLDivElement>(null);
  const contactAnchorRef = useRef<HTMLDivElement>(null);

  return (
    <div className="relative flex flex-col bg-[#160B07]">
      {/* Sheet 0: Hero */}
      <StickyRecedingSheet
        zIndexClass="z-0"
        incomingTriggerRef={aboutAnchorRef}
      >
        <section
          aria-labelledby="hero-heading"
          className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#160B07] pt-24 pb-16 sm:pt-28 sm:pb-20 lg:pt-32 lg:pb-24"
        >
          <div className="pointer-events-none absolute inset-0">
            {heroBackground}
          </div>
          <div className="relative z-10 w-full">{heroForeground}</div>
        </section>
      </StickyRecedingSheet>

      {/* Sheet 1: Our Story rising over Hero, then receding behind Menu */}
      <StickyRecedingSheet
        zIndexClass="z-10"
        anchorId="about"
        anchorRef={aboutAnchorRef}
        incomingTriggerRef={menuAnchorRef}
        withFeather
      >
        <section
          aria-labelledby="about-heading"
          className="relative flex min-h-[100svh] items-center overflow-hidden border-t border-[rgba(232,213,195,0.16)] bg-[#160B07] py-20 sm:py-24 lg:py-28"
        >
          {aboutBackground}
          <div className="relative z-10 w-full">{aboutForeground}</div>
        </section>
      </StickyRecedingSheet>

      {/* Sheet 2: Menu rising over Our Story, then receding behind Gallery */}
      <StickyRecedingSheet
        zIndexClass="z-20"
        anchorId="menu"
        anchorRef={menuAnchorRef}
        incomingTriggerRef={galleryAnchorRef}
        withFeather
      >
        {menuSection}
      </StickyRecedingSheet>

      {/* Sheet 3: Gallery rising over Menu, then receding behind Contact */}
      <StickyRecedingSheet
        zIndexClass="z-30"
        anchorId="gallery"
        anchorRef={galleryAnchorRef}
        incomingTriggerRef={contactAnchorRef}
        withFeather
      >
        {gallerySection}
      </StickyRecedingSheet>

      {/* Final Front Sheet: Contact & Footer rising cleanly over Gallery */}
      <div
        id="contact"
        ref={contactAnchorRef}
        className="pointer-events-none scroll-mt-0"
        aria-hidden="true"
      />
      <div className="relative z-40 flex min-h-[100svh] flex-col justify-between bg-[#160B07]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-36 z-20 h-36 bg-gradient-to-t from-[#160B07] via-[#160B07]/75 to-transparent"
        />
        {contactAndFooter}
      </div>
    </div>
  );
}
