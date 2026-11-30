"use client";

import type { ReactNode } from "react";
import { MotionConfig, motion, useReducedMotion } from "framer-motion";

const EDITORIAL_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Subtle editorial scroll reveal. Matches SSR markup cleanly and forces immediate
 * visibility when `prefers-reduced-motion: reduce` is enabled.
 */
export function Reveal({ children, className, delay = 0 }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const isReduced = Boolean(prefersReducedMotion);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={isReduced ? { opacity: 1, y: 0 } : undefined}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={
        isReduced
          ? { duration: 0 }
          : { duration: 0.55, delay, ease: EDITORIAL_EASE }
      }
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface HeroRevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

/**
 * Gentle entrance for above-the-fold hero elements via CSS `@media (prefers-reduced-motion: no-preference)`.
 * Never hides SSR markup at `opacity: 0` when reduced motion is active or before hydration.
 */
export function HeroReveal({ children, className, delay = 0 }: HeroRevealProps) {
  return (
    <div
      style={delay === 0 ? undefined : { animationDelay: `${delay}s` }}
      className={className ? `hero-enter ${className}` : "hero-enter"}
    >
      {children}
    </div>
  );
}
