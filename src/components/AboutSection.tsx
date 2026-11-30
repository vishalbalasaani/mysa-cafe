import { HeroBackgroundVideo } from "@/components/HeroBackgroundVideo";
import { ABOUT_CONTENT } from "@/data/site";

export function AboutBackground() {
  return (
    <>
      <HeroBackgroundVideo
        src="/videos/about-coffee.mp4"
        poster="/images/posters/about-coffee.jpg"
        preload="metadata"
        objectPositionClassName="object-center"
      />

      {/* Top edge vignette for navbar legibility */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#160B07]/75 to-transparent"
      />

      {/* Espresso scrim for crisp foreground text visibility over video */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#160B07]/60 sm:bg-transparent sm:bg-gradient-to-r sm:from-[#160B07]/90 sm:via-[#160B07]/65 sm:to-[#160B07]/20"
      />

      {/* Seamless bottom blend into #160B07 Gallery section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#160B07] to-transparent"
      />
    </>
  );
}

export function AboutForeground() {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 sm:px-8 lg:px-12">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <p className="text-[11px] sm:text-[12px] font-semibold uppercase tracking-[0.24em] text-[#D6A17A] [text-shadow:0_2px_12px_rgba(22,11,7,0.92)]">
            {ABOUT_CONTENT.eyebrow}
          </p>

          <h2
            id="about-heading"
            className="mt-4 sm:mt-5 text-[clamp(2rem,4.5vw,3.35rem)] font-semibold leading-[1.1] tracking-[-0.025em] text-[#F8F3ED] [text-shadow:0_4px_24px_rgba(22,11,7,0.92),0_1px_4px_rgba(22,11,7,0.95)]"
          >
            {ABOUT_CONTENT.heading}
          </h2>

          <p className="mt-6 sm:mt-8 max-w-[54ch] text-[16px] sm:text-[17px] font-medium leading-[1.75] text-[#E8D5C3] [text-shadow:0_2px_14px_rgba(22,11,7,0.95)]">
            {ABOUT_CONTENT.description}
          </p>
        </div>
      </div>
    </div>
  );
}
