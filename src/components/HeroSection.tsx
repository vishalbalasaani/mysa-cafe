import { ArrowRight } from "lucide-react";
import { HeroBackgroundVideo } from "@/components/HeroBackgroundVideo";
import { HeroReveal } from "@/components/MotionPrimitives";
import { SmoothScrollLink } from "@/components/SmoothScrollLink";
import { HERO_CONTENT } from "@/data/site";

export function HeroBackground() {
  return (
    <>
      <HeroBackgroundVideo
        src="/videos/hero-coffee.mp4"
        poster="/images/posters/hero-coffee.jpg"
        preload="auto"
      />

      {/* Top edge vignette for floating navbar contrast */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#160B07]/70 to-transparent"
      />

      {/* Left-weighted espresso scrim for headline & CTA contrast without blurring the video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#160B07]/30 sm:bg-transparent sm:bg-gradient-to-r sm:from-[#160B07]/80 sm:via-[#160B07]/35 sm:to-transparent"
      />

      {/* Seamless bottom fade */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#160B07] via-[#160B07]/55 to-transparent"
      />
    </>
  );
}

export function HeroForeground() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          <HeroReveal delay={0}>
            <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.26em] text-[#E8D5C3] [text-shadow:0_2px_12px_rgba(22,11,7,0.9)]">
              {HERO_CONTENT.eyebrow}
            </p>
          </HeroReveal>

          <HeroReveal delay={0.06}>
            <h1
              id="hero-heading"
              className="mt-4 sm:mt-5 text-[36px] min-[390px]:text-[42px] sm:text-[52px] md:text-[62px] lg:text-[70px] xl:text-[80px] font-semibold leading-[1.03] tracking-[-0.03em] [text-shadow:0_4px_24px_rgba(22,11,7,0.9),0_1px_4px_rgba(22,11,7,0.95)]"
            >
              <span className="block text-[#F8F3ED]">
                {HERO_CONTENT.headlineLines.first}
              </span>
              <span className="block text-[#F8F3ED]">
                {HERO_CONTENT.headlineLines.second}
              </span>
              <span className="block text-[#C58B62]">
                {HERO_CONTENT.headlineLines.third}
              </span>
            </h1>
          </HeroReveal>

          <HeroReveal delay={0.12}>
            <p className="mt-5 sm:mt-6 max-w-[36ch] text-[15px] sm:text-[16px] font-medium leading-[1.68] text-[#E8D5C3] [text-shadow:0_2px_14px_rgba(22,11,7,0.92)]">
              {HERO_CONTENT.description}
            </p>
          </HeroReveal>

          <HeroReveal delay={0.18}>
            <div className="mt-7 sm:mt-8 flex flex-wrap items-center gap-5 sm:gap-7">
              <SmoothScrollLink
                href={HERO_CONTENT.primaryCta.href}
                className="group inline-flex items-center gap-2.5 rounded-full bg-[#F8F3ED] px-6 py-3.5 text-[13px] font-semibold tracking-[0.03em] text-[#160B07] shadow-[0_10px_28px_-6px_rgba(0,0,0,0.85)] transition-[background-color,box-shadow,transform] duration-200 hover:-translate-y-0.5 hover:bg-[#D6A17A] hover:shadow-[0_14px_32px_-6px_rgba(0,0,0,0.9)]"
              >
                <span>{HERO_CONTENT.primaryCta.label}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </SmoothScrollLink>

              <SmoothScrollLink
                href={HERO_CONTENT.secondaryCta.href}
                className="border-b border-[rgba(232,213,195,0.55)] pb-1 text-[13px] font-medium tracking-[0.03em] text-[#F8F3ED] [text-shadow:0_2px_12px_rgba(22,11,7,0.92)] transition-colors duration-200 hover:border-[#D6A17A] hover:text-[#D6A17A]"
              >
                {HERO_CONTENT.secondaryCta.label}
              </SmoothScrollLink>
            </div>
          </HeroReveal>
        </div>

        <div className="hidden lg:block lg:col-span-4" aria-hidden="true" />
      </div>
    </div>
  );
}
